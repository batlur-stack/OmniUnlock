
export enum Brand {
  SAMSUNG = 'SAMSUNG',
  APPLE = 'APPLE',
  XIAOMI = 'XIAOMI',
  HUAWEI = 'HUAWEI',
  OPPO = 'OPPO',
  VIVO = 'VIVO',
  NOKIA = 'NOKIA',
  TECNO = 'TECNO',
  SPD = 'SPD / UNISOC',
  GENERIC_MTK = 'MTK UNIVERSAL',
  GENERIC_QUALCOMM = 'QUALCOMM'
}

export enum OperationType {
  READ_INFO = 'READ_INFO',
  FACTORY_RESET = 'FACTORY_RESET',
  FRP_GUIDE = 'FRP_GUIDE',
  UNLOCK_BOOTLOADER = 'UNLOCK_BOOTLOADER',
  FLASH_FIRMWARE = 'FLASH_FIRMWARE',
  DIAGNOSTIC = 'DIAGNOSTIC',
  REVERSE_ENGINEER = 'REVERSE_ENGINEER',
  INSTALL_OS = 'INSTALL_OS',
  ROOT_JAILBREAK = 'ROOT_JAILBREAK',
  KG_BYPASS = 'KG_BYPASS',
  MKOPA_UNLOCK = 'MKOPA_UNLOCK',
  DEBLOAT_SYSTEM_APP = 'DEBLOAT_SYSTEM_APP',
  NETWORK_UNLOCK = 'NETWORK_UNLOCK',
  IMEI_REPAIR = 'IMEI_REPAIR',
  NFC_TOOL = 'NFC_TOOL',
  REMOTE_ASSIST = 'REMOTE_ASSIST',
  EXIT_META = 'EXIT_META',
  MTK_BOOT_REPAIR = 'MTK_BOOT_REPAIR',
  STORAGE_HEALTH = 'STORAGE_HEALTH'
}

export type ConnectionMode = 'USB' | 'CLOUD' | 'NONE';

export interface LogEntry {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'error' | 'warning' | 'process' | 'progress';
  progress?: number;
}

export interface DeviceModel {
  name: string;
  chipset: string;
}

export interface RealDeviceSpecs {
  vendorId: number;
  productId: number;
  manufacturerName?: string;
  productName?: string;
  serialNumber?: string;
}

export interface AIResponse {
  text: string;
  steps?: string[];
}

export interface FirmwarePackage {
  id: string;
  name: string;
  version: string;
  size: string;
  type: 'OFFICIAL' | 'CUSTOM' | 'GSI' | 'DEVELOPER';
  description: string;
  filename: string;
  securityPatch?: string;
}
