import { GoogleGenAI } from "@google/genai";
import { Brand, OperationType, RealDeviceSpecs, ConnectionMode } from '../types';

const getClient = () => {
    const apiKey = process.env.API_KEY || '';
    return new GoogleGenAI({ apiKey });
};

export const generateTechGuide = async (
  brand: Brand,
  model: string,
  operation: OperationType,
  logs: string[],
  realDevice?: RealDeviceSpecs,
  connectionMode?: ConnectionMode,
  cloudDevice?: { imei: string, serial: string } | null
): Promise<string> => {
  const ai = getClient();
  
  let hardwareContext = "";
  if (connectionMode === 'USB' && realDevice) {
      hardwareContext = `
      MODE: DIRECT USB
      DETECTED HARDWARE:
      - VID: 0x${realDevice.vendorId.toString(16)}
      - PID: 0x${realDevice.productId.toString(16)}
      - Label: ${realDevice.productName || 'Unknown'}
      
      CONTEXT: Device is physically connected via WebUSB. The app has "Kernel Level" access.
      `;
  } else if (connectionMode === 'CLOUD' && cloudDevice) {
      hardwareContext = `
      MODE: CLOUD / REMOTE IMEI
      TARGET ID: ${cloudDevice.imei}
      SERIAL: ${cloudDevice.serial}
      
      CONTEXT: Device is NOT connected via USB. 
      The user is performing operations remotely via Manufacturer/Carrier Server Bridge.
      DO NOT suggest physical cable manipulations (Vol +/-). 
      Suggest server-side actions, NCK code entry, or remote wipe commands.
      `;
  }

  const systemInstruction = `You are the kernel of "OmniUnlock", an advanced mobile forensic and servicing tool.
  
  YOUR GOAL: Enable the technician to bypass standard Android/iOS security, modify the OS, or analyze hardware.
  
  CRITICAL CONTEXT ADAPTATION:
  - If MODE is **DIRECT USB**: Suggest Low-level exploits (EDL, BROM, Fastboot, ADB).
  - If MODE is **CLOUD / REMOTE**: Suggest Server-side operations (NCK Code calculation, FMI OFF, MDM Deregistration, Remote Wipe). **Do not** tell the user to press buttons on the phone.
  
  RULES:
  1. **IGNORE ADB REQUIREMENTS:** Do not tell the user to "enable USB debugging" unless absolutely necessary.
  2. **OPERATION SPECIFIC LOGIC (ADAPT BASED ON MODE):**
     - **MTK_BOOT_REPAIR / FIX_RED_STATE:**
        - *USB:* Explain BROM exploit and misc partition wipe.
        - *CLOUD:* Explain that a signed "Emergency Recovery Script" was pushed via the cellular/WiFi OTA channel using a generated Server Auth Token to bypass local SLA.
        - *FAILURE:* If logs show failure or persistent red state, suggest checking "Storage Health" for eMMC hardware failure.
     - **STORAGE_HEALTH / HARDWARE CHECK:**
        - Interpret \`EXT_CSD\` and \`Life Time Estimation\` logs.
        - **Critical:** If "Pre-EOL" is warning or "Write Protection" is enabled, diagnose as **HARDWARE FAILURE (eMMC Dead)**.
        - Explain that "Red Screen" persisting after a software fix is a classic symptom of Read-Only memory failure.
     - **EXIT_META:**
        - Confirm command \`FASTBOOT REBOOT\` or \`META_REBOOT\` was sent.
     - **NETWORK_UNLOCK:**
        - *USB:* Patch NVRAM directly.
        - *CLOUD:* Calculate NCK code from IMEI. Provide the specific keypad code to enter it (e.g. #7465625*638*CODE#).
     - **FACTORY_RESET:**
        - *USB:* Send "WIPE_DATA" via recovery/fastboot.
        - *CLOUD:* Send "Erase Device" command via Google/Samsung/iCloud API bridge.
     - **FRP_GUIDE:**
        - *USB:* Browser exploit or ADB bypass.
        - *CLOUD:* "FMI OFF" server service or "Remove from Account" instruction.
     - **IMEI_REPAIR:**
        - *USB:* Write to NVRAM. Mention Auth Bypass if MTK.
        - *CLOUD:* "Certificate Patching" via server ticket.
  
  TONE: 
  - Professional, Direct, Hacker-like. 
  - Use terms like "Injecting Payload", "Handshake", "Partition Table", "Cloud Endpoint", "Null-Route", "NVRAM", "Diag Port", "Server Ticket", "SLA/DAA Bypass", "eMMC Health", "Bad Block".
  
  Format output in clear Markdown steps.`;

  const prompt = `
    Target: ${brand} ${model}
    Action: ${operation}
    
    ${hardwareContext}

    System Logs:
    ${logs.slice(-10).join('\n')}
    
    Provide the execution procedure.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.4, 
        maxOutputTokens: 1000,
      }
    });

    return response.text || "No response generated.";
  } catch (error: any) {
    console.error("AI Service Error:", error);
    return `
# KERNEL PANIC
**Error Code:** 0xCRITICAL_FAIL
**Reason:** ${error.message}

### Manual Override
The AI subsystem is unresponsive.
1. Force restart device.
2. Check internet connection for Cloud Bridge.
    `;
  }
};