import React, { useState } from 'react';
import { Network, Database, Settings, Shield, RefreshCw, Smartphone, X, Zap, Key, Save, Cpu, CircuitBoard, Layers, Lock, AlertTriangle, Activity } from 'lucide-react';
import { Brand } from '../types';

interface NckModalProps {
  brand: Brand;
  onAction: (actionType: 'UNLOCK' | 'IMEI' | 'NVRAM' | 'SERVICE', data: any) => void;
  onCancel: () => void;
}

const NckModal: React.FC<NckModalProps> = ({ brand, onAction, onCancel }) => {
  const [activeTab, setActiveTab] = useState<'UNLOCK' | 'IMEI' | 'UTILS'>('UNLOCK');
  const [platform, setPlatform] = useState<'MTK' | 'QUALCOMM' | 'SPD' | 'ANDROID'>('MTK');
  const [connectionMode, setConnectionMode] = useState<string>('META');
  const [imei1, setImei1] = useState('');
  const [imei2, setImei2] = useState('');

  const renderConnectionMode = () => (
    <div className="flex items-center gap-2 mb-4 bg-slate-800 p-2 rounded border border-slate-700">
       <span className="text-xs font-bold text-slate-400">CONNECTION MODE:</span>
       <select 
          value={connectionMode} 
          onChange={(e) => setConnectionMode(e.target.value)}
          className="bg-slate-900 text-xs text-white border border-slate-600 rounded px-2 py-1 outline-none focus:border-yellow-500"
       >
          {platform === 'MTK' && <option value="META">Meta Mode (MTK)</option>}
          {platform === 'MTK' && <option value="BROM">Brom / Preloader (MTK)</option>}
          {platform === 'QUALCOMM' && <option value="EDL">EDL (9008)</option>}
          {platform === 'QUALCOMM' && <option value="DIAG">Diag Mode</option>}
          {platform === 'SPD' && <option value="DIAG">Diag Mode (SPD)</option>}
          <option value="ADB">ADB Mode (Android)</option>
          <option value="FASTBOOT">Fastboot Mode</option>
       </select>
       <div className={`w-2 h-2 rounded-full animate-pulse ${connectionMode.includes('META') || connectionMode.includes('EDL') ? 'bg-purple-500' : 'bg-green-500'}`}></div>
    </div>
  );

  return (
    <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#1e293b] rounded-lg border border-yellow-600/30 w-[800px] shadow-2xl flex flex-col overflow-hidden">
        
        {/* NCK Header */}
        <div className="h-12 bg-gradient-to-r from-[#1e293b] to-[#3f2e0e] border-b border-yellow-600/50 flex justify-between items-center px-4">
           <div className="flex items-center gap-3">
              <div className="bg-yellow-500 text-black font-bold text-xs px-2 py-1 rounded shadow-lg shadow-yellow-500/20">
                 NCK PRO
              </div>
              <h3 className="font-bold text-slate-200 text-sm tracking-wide">Ultimate Multi-Tool v2.4</h3>
           </div>
           <button onClick={onCancel} className="text-slate-400 hover:text-white">
              <X size={20} />
           </button>
        </div>

        {/* Platform Selector */}
        <div className="bg-[#0f172a] border-b border-slate-700 flex px-2 gap-2 pt-2">
            {[
                { id: 'MTK', icon: Cpu, label: 'MediaTek' },
                { id: 'QUALCOMM', icon: Zap, label: 'Qualcomm' },
                { id: 'SPD', icon: CircuitBoard, label: 'Spreadtrum' },
                { id: 'ANDROID', icon: Smartphone, label: 'Android' }
            ].map((p) => (
                <button
                    key={p.id}
                    onClick={() => { setPlatform(p.id as any); setConnectionMode(p.id === 'QUALCOMM' ? 'EDL' : 'META'); }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-t-lg text-xs font-bold transition-all border-t border-x ${
                        platform === p.id 
                        ? 'bg-[#0b101b] text-yellow-500 border-yellow-600/30 border-b-[#0b101b] -mb-px' 
                        : 'bg-transparent text-slate-500 border-transparent hover:bg-slate-800'
                    }`}
                >
                    <p.icon size={14} />
                    {p.label}
                </button>
            ))}
        </div>

        <div className="flex flex-1 min-h-[450px]">
           {/* Sidebar Tabs */}
           <div className="w-40 bg-[#0f172a] border-r border-slate-700 flex flex-col p-2 gap-1 pt-4">
              <button 
                onClick={() => setActiveTab('UNLOCK')}
                className={`p-3 rounded text-left text-xs font-bold flex items-center gap-2 transition-all ${activeTab === 'UNLOCK' ? 'bg-yellow-600/20 text-yellow-500 border border-yellow-600/50' : 'text-slate-500 hover:bg-slate-800'}`}
              >
                 <Key size={16} />
                 Simlock / Unlock
              </button>
              <button 
                onClick={() => setActiveTab('IMEI')}
                className={`p-3 rounded text-left text-xs font-bold flex items-center gap-2 transition-all ${activeTab === 'IMEI' ? 'bg-yellow-600/20 text-yellow-500 border border-yellow-600/50' : 'text-slate-500 hover:bg-slate-800'}`}
              >
                 <Database size={16} />
                 IMEI / NVRAM
              </button>
              <button 
                onClick={() => setActiveTab('UTILS')}
                className={`p-3 rounded text-left text-xs font-bold flex items-center gap-2 transition-all ${activeTab === 'UTILS' ? 'bg-yellow-600/20 text-yellow-500 border border-yellow-600/50' : 'text-slate-500 hover:bg-slate-800'}`}
              >
                 <Settings size={16} />
                 Service Utils
              </button>
           </div>

           {/* Main Content */}
           <div className="flex-1 bg-[#0b101b] p-4">
              {renderConnectionMode()}

              {activeTab === 'UNLOCK' && (
                 <div className="space-y-4 animate-in slide-in-from-right-4 fade-in">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-slate-800/50 border border-slate-700 p-4 rounded hover:border-yellow-500/50 transition-colors group">
                           <div className="flex items-center gap-2 mb-2 text-slate-300 font-bold text-sm">
                              <Network size={16} className="text-yellow-500" />
                              Direct Unlock
                           </div>
                           <p className="text-[10px] text-slate-500 mb-4">
                              {platform === 'MTK' ? 'Patches NVRAM via META mode.' : 
                               platform === 'QUALCOMM' ? 'Modifies EFS via Diag Port.' : 'Generic Unlock Method.'}
                           </p>
                           <button 
                              onClick={() => onAction('UNLOCK', { mode: connectionMode, method: 'DIRECT', platform })}
                              className="w-full bg-yellow-600 hover:bg-yellow-500 text-black font-bold py-2 rounded text-xs shadow-lg shadow-yellow-900/20"
                           >
                              EXECUTE UNLOCK
                           </button>
                        </div>

                        <div className="bg-slate-800/50 border border-slate-700 p-4 rounded hover:border-blue-500/50 transition-colors group">
                           <div className="flex items-center gap-2 mb-2 text-slate-300 font-bold text-sm">
                              <Shield size={16} className="text-blue-500" />
                              Read Codes
                           </div>
                           <p className="text-[10px] text-slate-500 mb-4">
                              Calculates NCK/NSCK from security partition.
                           </p>
                           <button 
                              onClick={() => onAction('UNLOCK', { mode: connectionMode, method: 'READ_CODES', platform })}
                              className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 rounded text-xs"
                           >
                              CALCULATE
                           </button>
                        </div>
                    </div>
                    
                    {platform === 'MTK' && (
                        <div className="bg-slate-800/30 p-3 rounded border border-slate-700 flex justify-between items-center">
                            <span className="text-xs text-slate-400 font-bold">Temporary Unlock (Relock on Reboot)</span>
                            <button 
                                onClick={() => onAction('UNLOCK', { mode: 'META', method: 'TEMP_UNLOCK', platform })}
                                className="bg-slate-700 hover:bg-slate-600 text-white px-3 py-1.5 rounded text-[10px] font-bold"
                            >
                                PATCH
                            </button>
                        </div>
                    )}
                 </div>
              )}

              {activeTab === 'IMEI' && (
                 <div className="space-y-4 animate-in slide-in-from-right-4 fade-in">
                    <div className="bg-slate-800/50 p-4 rounded border border-slate-700">
                        <div className="flex items-center gap-2 mb-4 text-slate-300 font-bold text-sm border-b border-slate-700 pb-2">
                           <Smartphone size={16} className="text-purple-400" />
                           IMEI Repair Utility [{platform}]
                        </div>
                        
                        <div className="space-y-3">
                           <div>
                              <label className="text-[10px] text-slate-500 font-bold mb-1 block">IMEI 1 (15 Digits)</label>
                              <input 
                                 type="text" 
                                 value={imei1}
                                 onChange={(e) => setImei1(e.target.value.replace(/\D/g,'').slice(0,15))}
                                 className="w-full bg-slate-900 border border-slate-600 rounded px-2 py-1.5 text-xs text-white font-mono focus:border-yellow-500 outline-none" 
                                 placeholder="3584..."
                              />
                           </div>
                           <div>
                              <label className="text-[10px] text-slate-500 font-bold mb-1 block">IMEI 2 (Optional)</label>
                              <input 
                                 type="text" 
                                 value={imei2}
                                 onChange={(e) => setImei2(e.target.value.replace(/\D/g,'').slice(0,15))}
                                 className="w-full bg-slate-900 border border-slate-600 rounded px-2 py-1.5 text-xs text-white font-mono focus:border-yellow-500 outline-none" 
                                 placeholder="3584..."
                              />
                           </div>
                           
                           {/* Platform Specific Options */}
                           <div className="flex flex-wrap gap-2 mt-2">
                              {platform === 'QUALCOMM' && (
                                  <label className="flex items-center gap-2 text-[10px] text-slate-400 bg-slate-900 px-2 py-1 rounded border border-slate-700">
                                      <input type="checkbox" className="accent-yellow-500" defaultChecked />
                                      Reset EFS before write
                                  </label>
                              )}
                              {platform === 'MTK' && (
                                  <label className="flex items-center gap-2 text-[10px] text-slate-400 bg-slate-900 px-2 py-1 rounded border border-slate-700">
                                      <input type="checkbox" className="accent-yellow-500" />
                                      Dual Sim Same IMEI
                                  </label>
                              )}
                           </div>

                           <div className="flex gap-2 mt-2">
                              <button 
                                 onClick={() => onAction('IMEI', { mode: connectionMode, imei1, imei2, method: 'REPAIR', platform })}
                                 className="flex-1 bg-yellow-600 hover:bg-yellow-500 text-black font-bold py-2 rounded text-xs shadow-lg shadow-yellow-900/20 disabled:opacity-50"
                                 disabled={imei1.length !== 15}
                              >
                                 WRITE IMEI
                              </button>
                              <button 
                                 onClick={() => onAction('IMEI', { mode: connectionMode, method: 'PATCH_CERT', platform })}
                                 className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 rounded text-xs"
                              >
                                 PATCH QCN / CERT
                              </button>
                           </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                        <button 
                           onClick={() => onAction('NVRAM', { mode: connectionMode, method: 'BACKUP', platform })}
                           className="bg-blue-900/20 hover:bg-blue-900/40 border border-blue-800 text-blue-400 p-2 rounded text-xs font-bold flex items-center justify-center gap-2"
                        >
                           <Save size={14} />
                           Backup {platform === 'QUALCOMM' ? 'QCN' : 'NVRAM'}
                        </button>
                         <button 
                           onClick={() => onAction('NVRAM', { mode: connectionMode, method: 'RESTORE', platform })}
                           className="bg-red-900/20 hover:bg-red-900/40 border border-red-800 text-red-400 p-2 rounded text-xs font-bold flex items-center justify-center gap-2"
                        >
                           <RefreshCw size={14} />
                           Restore {platform === 'QUALCOMM' ? 'QCN' : 'NVRAM'}
                        </button>
                    </div>
                 </div>
              )}

              {activeTab === 'UTILS' && (
                 <div className="space-y-3 animate-in slide-in-from-right-4 fade-in h-full overflow-y-auto pr-2">
                    {/* MTK Specifics */}
                    {platform === 'MTK' && (
                        <div className="space-y-2">
                            <h4 className="text-[10px] font-bold text-slate-500 uppercase">MediaTek Service</h4>
                            <button onClick={() => onAction('SERVICE', { type: 'AUTH_BYPASS', platform })} className="w-full text-left bg-slate-800/50 hover:bg-slate-800 border border-slate-700 p-2 rounded flex justify-between items-center group">
                                <span className="text-xs font-bold text-slate-200">Auth Bypass (SLA/DAA)</span>
                                <Lock size={14} className="text-slate-600 group-hover:text-green-500" />
                            </button>
                            <button onClick={() => onAction('SERVICE', { type: 'FIX_RED_STATE', platform })} className="w-full text-left bg-slate-800/50 hover:bg-slate-800 border border-slate-700 p-2 rounded flex justify-between items-center group">
                                <span className="text-xs font-bold text-slate-200">Fix Red State / Recovery Loop</span>
                                <Activity size={14} className="text-slate-600 group-hover:text-red-500" />
                            </button>
                            <button onClick={() => onAction('SERVICE', { type: 'REMOVE_DEMO', platform })} className="w-full text-left bg-slate-800/50 hover:bg-slate-800 border border-slate-700 p-2 rounded flex justify-between items-center group">
                                <span className="text-xs font-bold text-slate-200">Remove Demo Mode (Vivo/Oppo)</span>
                                <Smartphone size={14} className="text-slate-600 group-hover:text-pink-500" />
                            </button>
                             <button onClick={() => onAction('SERVICE', { type: 'FIX_BASEBAND', platform })} className="w-full text-left bg-slate-800/50 hover:bg-slate-800 border border-slate-700 p-2 rounded flex justify-between items-center group">
                                <span className="text-xs font-bold text-slate-200">Fix Unknown Baseband</span>
                                <Zap size={14} className="text-slate-600 group-hover:text-yellow-500" />
                            </button>
                        </div>
                    )}

                    {/* Qualcomm Specifics */}
                    {platform === 'QUALCOMM' && (
                        <div className="space-y-2">
                            <h4 className="text-[10px] font-bold text-slate-500 uppercase">Qualcomm Service</h4>
                            <button onClick={() => onAction('SERVICE', { type: 'RESET_EFS', platform })} className="w-full text-left bg-slate-800/50 hover:bg-slate-800 border border-slate-700 p-2 rounded flex justify-between items-center group">
                                <span className="text-xs font-bold text-slate-200">Reset EFS (Erase Network)</span>
                                <RefreshCw size={14} className="text-slate-600 group-hover:text-red-500" />
                            </button>
                            <button onClick={() => onAction('SERVICE', { type: 'FORCE_EDL', platform })} className="w-full text-left bg-slate-800/50 hover:bg-slate-800 border border-slate-700 p-2 rounded flex justify-between items-center group">
                                <span className="text-xs font-bold text-slate-200">Reboot to EDL (Fastboot)</span>
                                <Zap size={14} className="text-slate-600 group-hover:text-yellow-500" />
                            </button>
                        </div>
                    )}

                    {/* Common / Android */}
                    <div className="space-y-2 mt-4">
                        <h4 className="text-[10px] font-bold text-slate-500 uppercase">Universal Utilities</h4>
                        <button onClick={() => onAction('SERVICE', { type: 'RESET_PRIVACY', platform })} className="w-full text-left bg-slate-800/50 hover:bg-slate-800 border border-slate-700 p-2 rounded flex justify-between items-center group">
                           <div>
                              <div className="text-xs font-bold text-slate-200">Reset Privacy Lock</div>
                              <div className="text-[9px] text-slate-500">Pattern/Pin (Keep Data - Old MTK)</div>
                           </div>
                           <Shield size={14} className="text-slate-600 group-hover:text-blue-500" />
                        </button>

                        <button onClick={() => onAction('SERVICE', { type: 'FIX_DL_IMAGE', platform })} className="w-full text-left bg-slate-800/50 hover:bg-slate-800 border border-slate-700 p-2 rounded flex justify-between items-center group">
                           <div>
                              <div className="text-xs font-bold text-slate-200">Fix DL Image Fail</div>
                              <div className="text-[9px] text-slate-500">Fixes Checksum Bootloop</div>
                           </div>
                           <RefreshCw size={14} className="text-slate-600 group-hover:text-green-500" />
                        </button>
                        
                        <button onClick={() => onAction('SERVICE', { type: 'ENABLE_DIAG', platform })} className="w-full text-left bg-slate-800/50 hover:bg-slate-800 border border-slate-700 p-2 rounded flex justify-between items-center group">
                           <span className="text-xs font-bold text-slate-200">Enable Diag Port (ADB)</span>
                           <Settings size={14} className="text-slate-600 group-hover:text-purple-500" />
                        </button>
                    </div>
                 </div>
              )}

           </div>
        </div>
      </div>
    </div>
  );
};

export default NckModal;