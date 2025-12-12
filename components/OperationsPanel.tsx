import React from 'react';
import { OperationType, Brand } from '../types';
import { RefreshCw, Unlock, Shield, FileTerminal, Activity, Smartphone, Play, Zap, HardDrive, Binary, DownloadCloud, Skull, Lock, CreditCard, Trash2, AlertTriangle, PenTool, Radio, Wifi, Cast, Power, Wrench, Microscope } from 'lucide-react';

interface OperationsPanelProps {
  brand: Brand;
  selectedModel: string | null;
  isProcessing: boolean;
  onOperation: (op: OperationType) => void;
}

const OperationsPanel: React.FC<OperationsPanelProps> = ({ brand, selectedModel, isProcessing, onOperation }) => {
  // We now allow operations even without a specific model selected if the user is in "Direct Mode" (implied by connection)
  const disabled = isProcessing; 
  
  // Identify MTK-likely brands (Added Nokia as requested)
  const isMtkCompatible = [Brand.OPPO, Brand.VIVO, Brand.XIAOMI, Brand.TECNO, Brand.GENERIC_MTK, Brand.NOKIA].includes(brand);

  const btnClass = `
    flex flex-col items-center justify-center p-4 bg-[#1e293b] border border-slate-700 
    rounded hover:bg-slate-700 hover:border-slate-500 transition-all active:scale-95
    disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100
    group relative overflow-hidden
  `;

  return (
    <div className="p-4 bg-[#0f172a] h-full overflow-y-auto">
      <div className="mb-4 flex justify-between items-center">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">
          {brand} Service Functions
        </h3>
        <span className="text-[10px] bg-red-900/30 text-red-400 border border-red-900/50 px-2 py-0.5 rounded font-mono">
          KERNEL MODE: READY
        </span>
      </div>
      <div className="h-px bg-slate-800 w-full mb-4"></div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <button
          className={btnClass}
          onClick={() => onOperation(OperationType.READ_INFO)}
          disabled={isProcessing}
        >
          <Activity className="text-blue-400 mb-2 group-hover:text-blue-300" size={24} />
          <span className="text-xs font-semibold text-slate-200">Read Info</span>
          <span className="text-[10px] text-slate-500 mt-1">Direct Hardware ID</span>
        </button>

        <button
          className={`${btnClass} border-red-900/30 bg-red-900/10 hover:border-red-500 hover:bg-red-900/20`}
          onClick={() => onOperation(OperationType.EXIT_META)}
          disabled={isProcessing}
        >
          <Power className="text-red-500 mb-2 group-hover:text-red-400" size={24} />
          <span className="text-xs font-semibold text-red-100">Exit META Mode</span>
          <span className="text-[10px] text-red-400/80 mt-1">Force Reboot</span>
        </button>

        {isMtkCompatible && (
             <button
              className={`${btnClass} border-orange-900/30 bg-orange-900/10 hover:border-orange-500 hover:bg-orange-900/20`}
              onClick={() => onOperation(OperationType.MTK_BOOT_REPAIR)}
              disabled={isProcessing}
            >
              <Wrench className="text-orange-500 mb-2 group-hover:text-orange-400" size={24} />
              <span className="text-xs font-semibold text-orange-100">Fix Red State</span>
              <span className="text-[10px] text-orange-400/80 mt-1">Wipe Para/Misc</span>
            </button>
        )}

        <button
          className={btnClass}
          onClick={() => onOperation(OperationType.FLASH_FIRMWARE)}
          disabled={disabled}
        >
          <HardDrive className="text-orange-500 mb-2 group-hover:text-orange-400" size={24} />
          <span className="text-xs font-semibold text-slate-200">Flash Firmware</span>
          <span className="text-[10px] text-slate-500 mt-1">Write Partition</span>
          <div className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </button>

        <button
          className={btnClass}
          onClick={() => onOperation(OperationType.INSTALL_OS)}
          disabled={isProcessing || !selectedModel}
        >
          <DownloadCloud className="text-cyan-400 mb-2 group-hover:text-cyan-300" size={24} />
          <span className="text-xs font-semibold text-slate-200">Install OS</span>
          <span className="text-[10px] text-slate-500 mt-1">Upgrade / Custom ROM</span>
        </button>

        <button
          className={btnClass}
          onClick={() => onOperation(OperationType.FACTORY_RESET)}
          disabled={disabled}
        >
          <RefreshCw className="text-yellow-500 mb-2 group-hover:text-yellow-400" size={24} />
          <span className="text-xs font-semibold text-slate-200">Factory Reset</span>
          <span className="text-[10px] text-slate-500 mt-1">Wipe Userdata</span>
        </button>

        <button
          className={btnClass}
          onClick={() => onOperation(OperationType.FRP_GUIDE)}
          disabled={disabled}
        >
          <Shield className="text-purple-500 mb-2 group-hover:text-purple-400" size={24} />
          <span className="text-xs font-semibold text-slate-200">FRP Bypass</span>
          <span className="text-[10px] text-slate-500 mt-1">Remove Google Lock</span>
        </button>
        
        {/* NCK Module Button */}
        <button
          className={`${btnClass} border-yellow-600/30 hover:border-yellow-500 bg-yellow-900/10 hover:bg-yellow-900/20`}
          onClick={() => onOperation(OperationType.NETWORK_UNLOCK)}
          disabled={disabled}
        >
          <Radio className="text-yellow-500 mb-2 group-hover:text-yellow-400" size={24} />
          <span className="text-xs font-bold text-yellow-100">NCK Service Tool</span>
          <span className="text-[10px] text-yellow-600/80 mt-1">Unlock / IMEI / NVRAM</span>
        </button>

        {brand === Brand.SAMSUNG && (
          <button
            className={btnClass}
            onClick={() => onOperation(OperationType.KG_BYPASS)}
            disabled={isProcessing}
          >
            <Lock className="text-pink-500 mb-2 group-hover:text-pink-400" size={24} />
            <span className="text-xs font-semibold text-slate-200">KG / Knox Bypass</span>
            <span className="text-[10px] text-slate-500 mt-1">Remove Payment Lock</span>
          </button>
        )}

        <button
          className={btnClass}
          onClick={() => onOperation(OperationType.DEBLOAT_SYSTEM_APP)}
          disabled={disabled}
        >
          <Trash2 className="text-rose-500 mb-2 group-hover:text-rose-400" size={24} />
          <span className="text-xs font-semibold text-slate-200">App Wiper</span>
          <span className="text-[10px] text-slate-500 mt-1">Deep Debloat / Delete</span>
        </button>
        
        {/* Hardware Health Check - Specific for diagnosing Red State */}
        <button
          className={`${btnClass} border-cyan-800/30 bg-cyan-900/10 hover:border-cyan-500 hover:bg-cyan-900/20`}
          onClick={() => onOperation(OperationType.STORAGE_HEALTH)}
          disabled={disabled}
        >
          <Microscope className="text-cyan-400 mb-2 group-hover:text-cyan-300" size={24} />
          <span className="text-xs font-semibold text-slate-200">Storage Life Check</span>
          <span className="text-[10px] text-cyan-500/80 mt-1">eMMC / UFS Smart Report</span>
        </button>

        <button
          className={btnClass}
          onClick={() => onOperation(OperationType.UNLOCK_BOOTLOADER)}
          disabled={disabled}
        >
          <Unlock className="text-red-500 mb-2 group-hover:text-red-400" size={24} />
          <span className="text-xs font-semibold text-slate-200">Unlock Bootloader</span>
          <span className="text-[10px] text-slate-500 mt-1">Patch Seccfg</span>
        </button>
        
        <button
          className={btnClass}
          onClick={() => onOperation(OperationType.ROOT_JAILBREAK)}
          disabled={disabled}
        >
          <Skull className="text-pink-600 mb-2 group-hover:text-pink-500" size={24} />
          <span className="text-xs font-semibold text-slate-200">Root / Jailbreak</span>
          <span className="text-[10px] text-slate-500 mt-1">Inject SU / Cydia</span>
        </button>

        <button
          className={btnClass}
          onClick={() => onOperation(OperationType.NFC_TOOL)}
          disabled={disabled}
        >
          <Wifi className="text-indigo-400 mb-2 group-hover:text-indigo-300 rotate-90" size={24} />
          <span className="text-xs font-semibold text-slate-200">NFC Tool</span>
          <span className="text-[10px] text-slate-500 mt-1">Read / Write / Diag</span>
        </button>

        <button
          className={btnClass}
          onClick={() => onOperation(OperationType.REMOTE_ASSIST)}
          disabled={disabled}
        >
          <Cast className="text-violet-400 mb-2 group-hover:text-violet-300" size={24} />
          <span className="text-xs font-semibold text-slate-200">Remote Assist</span>
          <span className="text-[10px] text-slate-500 mt-1">Expert Screen Share</span>
        </button>

        <button
          className={btnClass}
          onClick={() => onOperation(OperationType.REVERSE_ENGINEER)}
          disabled={disabled}
        >
          <Binary className="text-emerald-500 mb-2 group-hover:text-emerald-400" size={24} />
          <span className="text-xs font-semibold text-slate-200">Reverse Engineer</span>
          <span className="text-[10px] text-slate-500 mt-1">Dump & Analyze</span>
        </button>

        <button
          className={btnClass}
          onClick={() => onOperation(OperationType.DIAGNOSTIC)}
          disabled={disabled}
        >
          <FileTerminal className="text-slate-400 mb-2 group-hover:text-slate-300" size={24} />
          <span className="text-xs font-semibold text-slate-200">Deep Diagnostic</span>
          <span className="text-[10px] text-slate-500 mt-1">Kernel Logs</span>
        </button>
      </div>

      {/* Endpoint Security / M-KOPA Section */}
      {brand !== Brand.APPLE && (
        <div className="mt-6 mb-2">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Shield className="text-emerald-500" size={16} />
                Endpoint Security / MDM
            </h3>
            <div className="bg-[#0b101b] border border-red-900/30 p-4 rounded flex flex-col md:flex-row gap-4 items-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-red-900/5 pointer-events-none"></div>
                
                <div className="flex-1 z-10">
                     <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                        <CreditCard size={16} className="text-emerald-400"/>
                        M-KOPA / Finance Guard Removal
                     </h4>
                     <div className="mt-2 text-[11px] text-slate-500 leading-relaxed">
                        <div className="flex items-start gap-2 mb-1">
                            <AlertTriangle size={12} className="text-red-400 shrink-0 mt-0.5" />
                            <span>
                                <strong className="text-red-400">CRITICAL WARNING:</strong> This operation targets the <code className="bg-slate-800 px-1 rounded text-slate-300">persist</code> partition and null-routes the cloud management endpoint.
                            </span>
                        </div>
                        <ul className="list-disc pl-4 space-y-0.5 opacity-80">
                            <li>Removes device admin privileges from <code className="text-slate-400">com.mkopa.policy.client</code>.</li>
                            <li>May result in loss of IMEI/Calibration data if NVRAM is not backed up.</li>
                            <li>Only use for legitimate repair purposes.</li>
                        </ul>
                     </div>
                </div>
                
                <button 
                    onClick={() => onOperation(OperationType.MKOPA_UNLOCK)}
                    disabled={isProcessing}
                    className="z-10 bg-red-900/20 hover:bg-red-900/40 text-red-400 border border-red-900/50 px-4 py-2 rounded text-xs font-bold flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap shadow-lg shadow-red-900/10"
                >
                    <Skull size={14} />
                    Initiate M-KOPA Wipe
                </button>
            </div>
        </div>
      )}

      {/* Advanced Flashing Section */}
      <div className="mt-6">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">
          Advanced Flash Configuration
        </h3>
        <div className="h-px bg-slate-800 w-full mb-4"></div>
        
        <div className="bg-[#0b101b] border border-slate-800 p-4 rounded text-xs text-slate-400">
          <div className="flex items-center gap-4 mb-3">
             <div className="flex-1 bg-slate-800 p-2 rounded border border-slate-700 truncate font-mono">
                AUTO://{brand}/{selectedModel || 'DETECTED_DEVICE'}/partition_table.xml
             </div>
             <button className="bg-slate-700 px-3 py-2 rounded hover:bg-slate-600 text-white border border-slate-600">Load Scatter/Ops/Payload</button>
          </div>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer hover:text-slate-200">
              <input type="checkbox" className="accent-blue-500" defaultChecked />
              <span>Reboot after Flash</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:text-slate-200">
              <input type="checkbox" className="accent-blue-500" defaultChecked />
              <span>Skip Preloader (Safe Mode)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:text-slate-200">
              <input type="checkbox" className="accent-red-500" />
              <span className="text-red-400">Erase EFS/NVRAM</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OperationsPanel;