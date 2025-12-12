import React, { useEffect, useState, useMemo } from 'react';
import { Brand, FirmwarePackage } from '../types';
import { Server, DownloadCloud, FileCode, ShieldCheck, Cpu, AlertTriangle, X, Search, Database, Globe, Link, RefreshCw } from 'lucide-react';

interface FirmwareModalProps {
  brand: Brand;
  model: string;
  onSelect: (fw: FirmwarePackage) => void;
  onCancel: () => void;
}

const FirmwareModal: React.FC<FirmwareModalProps> = ({ brand, model, onSelect, onCancel }) => {
  const [searching, setSearching] = useState(true);
  const [results, setResults] = useState<FirmwarePackage[]>([]);
  const [manualUrl, setManualUrl] = useState('');
  const [selectedSource, setSelectedSource] = useState<string>('Auto-Detect');

  // Determine realistic repository sources based on the brand
  const availableSources = useMemo(() => {
    switch (brand) {
      case Brand.SAMSUNG:
        return ['Auto-Detect', 'SamFW.com API', 'Frija / SamFirm', 'Samsung Developers (Official)'];
      case Brand.XIAOMI:
        return ['Auto-Detect', 'XiaomiFirmwareUpdater', 'MiFirm.net', 'HyperOS Updates Tracker'];
      case Brand.APPLE:
        return ['Auto-Detect', 'IPSW.me (Signed)', 'Apple Developer Portal'];
      case Brand.HUAWEI:
        return ['Auto-Detect', 'Huawei Firmware Finder', 'Easy-Firmware'];
      default:
        return ['Auto-Detect', 'NeedRom', 'XDA Developers', 'AndroidFileHost'];
    }
  }, [brand]);

  useEffect(() => {
    setSearching(true);
    setResults([]);

    const timer = setTimeout(() => {
      const generated: FirmwarePackage[] = [];
      const cleanModel = model.replace(/ /g, '_').toUpperCase();
      
      const isSamFW = selectedSource.includes('SamFW');
      const isFrija = selectedSource.includes('Frija');
      const isMiUpdate = selectedSource.includes('XiaomiFirmwareUpdater');
      const isIPSW = selectedSource.includes('IPSW');

      // 1. Repository Specific Logic
      
      // SAMSUNG Sources
      if (brand === Brand.SAMSUNG) {
        if (selectedSource === 'Auto-Detect' || isSamFW) {
           generated.push({
            id: 'samfw_eux',
            name: `SM-${cleanModel}_EUX_XXU4_FULL`,
            version: 'OneUI 6.1 / Android 14',
            size: '6.5 GB',
            type: 'OFFICIAL',
            description: 'Region: EUX (Europe) | Bit: 4 | Source: SamFW High Speed Mirror',
            filename: `AP_BL_CP_CSC_SM-${cleanModel}_EUX.zip`,
            securityPatch: '2024-03-01'
          });
          generated.push({
            id: 'samfw_ins',
            name: `SM-${cleanModel}_INS_XXU3_FULL`,
            version: 'OneUI 6.0',
            size: '6.4 GB',
            type: 'OFFICIAL',
            description: 'Region: INS (India) | Bit: 3 | Source: SamFW High Speed Mirror',
            filename: `AP_BL_CP_CSC_SM-${cleanModel}_INS.zip`
          });
        }
        
        if (selectedSource === 'Auto-Detect' || isFrija) {
           generated.push({
             id: 'frija_latest',
             name: 'Latest High-Speed Binary',
             version: 'Latest Available',
             size: 'Unknown',
             type: 'OFFICIAL',
             description: 'Direct check via FUS (Firmware Update Server). Decryption required.',
             filename: `SM-${cleanModel}_1_20240401092300_x3l2j.zip.enc4`
           });
        }
      } 
      
      // XIAOMI Sources
      else if (brand === Brand.XIAOMI) {
        if (selectedSource === 'Auto-Detect' || isMiUpdate) {
            generated.push({
              id: 'mi_fastboot',
              name: 'HyperOS 1.0.4.0 (Fastboot)',
              version: 'OS1.0.4.0.VNCMIXM',
              size: '4.8 GB',
              type: 'OFFICIAL',
              description: 'Branch: Stable | Type: Fastboot | Source: XiaomiFirmwareUpdater',
              filename: `${cleanModel.toLowerCase()}_global_images_OS1.0.4.0.tgz`
            });
            generated.push({
              id: 'mi_recovery',
              name: 'HyperOS 1.0.4.0 (Recovery)',
              version: 'OS1.0.4.0.VNCMIXM',
              size: '3.2 GB',
              type: 'OFFICIAL',
              description: 'Branch: Stable | Type: Recovery (OTA) | Source: XiaomiFirmwareUpdater',
              filename: `miui_HOUJI_OS1.0.4.0.zip`
            });
        }
      }
      
      // APPLE Sources
      else if (brand === Brand.APPLE) {
         if (selectedSource === 'Auto-Detect' || isIPSW) {
            generated.push({
               id: 'ipsw_1741',
               name: 'iOS 17.4.1 (Signed)',
               version: '21E236',
               size: '7.1 GB',
               type: 'OFFICIAL',
               description: 'Status: Signed ✅ | Source: IPSW.me',
               filename: `iPhone_${cleanModel}_17.4.1_21E236_Restore.ipsw`
            });
         }
      }

      // 2. Generic / Fallback / Custom ROMs (If Auto or specific generic sources)
      if (!isSamFW && !isMiUpdate && !isIPSW) {
          // Standard mock fallback
          generated.push({
            id: 'stock_generic',
            name: `Factory Image (${brand})`,
            version: 'Latest Stable',
            size: '3.5 GB',
            type: 'OFFICIAL',
            description: 'Standard factory firmware package.',
            filename: `${brand}_${cleanModel}_STOCK.zip`
          });

          if (brand !== Brand.APPLE) {
            generated.push({
              id: 'custom_lineage',
              name: 'LineageOS 21',
              version: 'Android 14',
              size: '1.2 GB',
              type: 'CUSTOM',
              description: 'Unofficial Build. Requires Unlocked Bootloader.',
              filename: `lineage-21.0-20240401-UNOFFICIAL-${cleanModel.toLowerCase()}.zip`
            });
          }
      }

      setResults(generated);
      setSearching(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, [brand, model, selectedSource]);

  return (
    <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#1e293b] rounded-lg border border-slate-600 w-[700px] h-[600px] shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-[#0f172a]">
          <div className="flex items-center gap-3">
             <div className="bg-blue-600/20 p-2 rounded text-blue-400">
               <Server size={20} />
             </div>
             <div>
               <h3 className="font-bold text-slate-200 text-sm">OmniUnlock Firmware Repository</h3>
               <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono">
                  <Globe size={10} />
                  <span>CONNECTED TO: dl.omniunlock.server (Global CDN)</span>
               </div>
             </div>
          </div>
          <button onClick={onCancel} className="text-slate-500 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 bg-[#0b101b] flex flex-col">
           
           {/* Controls */}
           <div className="flex flex-col gap-3 mb-4 bg-slate-800/50 p-3 rounded border border-slate-700">
             
             {/* Source Selector */}
             <div className="flex items-center gap-2">
               <span className="text-xs font-bold text-slate-400 w-24">REPOSITORY:</span>
               <div className="relative flex-1">
                 <select 
                    value={selectedSource}
                    onChange={(e) => setSelectedSource(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-600 rounded text-xs text-white px-3 py-1.5 outline-none focus:border-blue-500 appearance-none cursor-pointer hover:bg-slate-800"
                 >
                   {availableSources.map(src => (
                     <option key={src} value={src}>{src}</option>
                   ))}
                 </select>
                 <Database size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
               </div>
             </div>

             {/* Search Info */}
             <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-400 w-24">QUERY:</span>
                <div className="flex-1 flex items-center gap-2 bg-slate-900/50 px-2 py-1 rounded border border-slate-700/50">
                   <Search size={12} className="text-slate-500" />
                   <code className="text-[10px] text-green-400 font-mono truncate">
                      brand="{brand}" model="{model}" source="{selectedSource.split(' ')[0]}"
                   </code>
                </div>
             </div>
           </div>

           {/* Results List */}
           <div className="flex-1 min-h-0 overflow-y-auto space-y-3 pr-1">
             {searching ? (
               <div className="flex flex-col items-center justify-center h-full space-y-4">
                  <div className="relative">
                     <Database className="text-slate-700" size={48} />
                     <RefreshCw className="absolute -bottom-1 -right-1 text-blue-500 animate-spin" size={20} />
                  </div>
                  <div className="text-xs font-mono text-slate-400">Querying {selectedSource}...</div>
               </div>
             ) : (
               <>
                  {results.map((fw) => (
                    <div key={fw.id} className="bg-slate-800/50 border border-slate-700 hover:border-blue-500 hover:bg-slate-800 transition-all rounded p-3 group animate-in fade-in slide-in-from-bottom-2">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2">
                              {fw.type === 'OFFICIAL' && <ShieldCheck size={16} className="text-green-400" />}
                              {fw.type === 'CUSTOM' && <FileCode size={16} className="text-purple-400" />}
                              <span className="font-bold text-sm text-slate-200">{fw.name}</span>
                              <span className={`text-[9px] px-1.5 rounded border ${fw.type === 'OFFICIAL' ? 'bg-green-900/20 text-green-400 border-green-900/50' : 'bg-purple-900/20 text-purple-400 border-purple-900/50'}`}>
                                {fw.type}
                              </span>
                          </div>
                          <span className="text-xs font-mono text-slate-500 bg-slate-900 px-2 py-0.5 rounded">{fw.size}</span>
                        </div>
                        <p className="text-xs text-slate-400 mb-2 pl-6 border-l-2 border-slate-700">{fw.description}</p>
                        <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-700/50">
                            <span className="font-mono text-[10px] text-slate-500 truncate max-w-[300px]">{fw.filename}</span>
                            <button 
                              onClick={() => onSelect(fw)}
                              className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-3 py-1.5 rounded flex items-center gap-2 transition-all shadow-lg shadow-blue-900/20 active:scale-95"
                            >
                              <DownloadCloud size={12} />
                              Download & Flash
                            </button>
                        </div>
                    </div>
                  ))}
                  
                  {results.length === 0 && (
                      <div className="text-center py-8 text-slate-500 text-xs">
                          No results found in {selectedSource}. Try switching repositories.
                      </div>
                  )}
               </>
             )}
           </div>

           {/* Manual URL Input */}
           <div className="mt-4 pt-4 border-t border-slate-700">
             <div className="flex items-center gap-2 mb-2">
                <Link size={12} className="text-slate-400" />
                <label className="text-xs font-bold text-slate-500 uppercase">Direct Link Injector</label>
             </div>
             <div className="flex gap-2">
               <div className="flex-1 relative">
                 <input 
                   type="text" 
                   value={manualUrl}
                   onChange={(e) => setManualUrl(e.target.value)}
                   placeholder="Paste https:// link (MediaFire, GDrive, Mega)..."
                   className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-xs text-slate-300 font-mono focus:border-blue-500 outline-none pl-8"
                 />
                 <div className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-600 text-[10px] font-bold">URL</div>
               </div>
               <button 
                  onClick={() => onSelect({
                      id: 'manual_url',
                      name: 'User Provided Package',
                      version: 'Unknown',
                      size: 'Streamed',
                      type: 'CUSTOM',
                      description: `Direct Link: ${manualUrl}`,
                      filename: manualUrl.split('/').pop()?.split('?')[0] || 'package.zip'
                  })}
                  disabled={!manualUrl || manualUrl.length < 8}
                  className="bg-slate-700 hover:bg-slate-600 disabled:opacity-50 text-white px-4 rounded text-xs font-bold transition-colors"
               >
                  Verify & Load
               </button>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default FirmwareModal;