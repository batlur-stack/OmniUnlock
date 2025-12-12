import React, { useState, useEffect } from 'react';
import { Brand } from '../types';
import { Search, Trash2, ShieldAlert, ShieldCheck, Box, Smartphone, X, AlertTriangle, Layers, Save } from 'lucide-react';

interface AppManagerModalProps {
  brand: Brand;
  onConfirm: (pkg: string) => void;
  onBackup: (pkg: string) => void;
  onCancel: () => void;
}

interface AppPackage {
  name: string;
  package: string;
  type: 'BLOAT' | 'USER' | 'SYSTEM' | 'CRITICAL' | 'MALWARE';
  size: string;
  icon: any;
}

const AppManagerModal: React.FC<AppManagerModalProps> = ({ brand, onConfirm, onBackup, onCancel }) => {
  const [loading, setLoading] = useState(true);
  const [apps, setApps] = useState<AppPackage[]>([]);
  const [search, setSearch] = useState('');
  const [selectedPkg, setSelectedPkg] = useState<string | null>(null);

  useEffect(() => {
    // Simulate ADB Package Scan
    const timer = setTimeout(() => {
      const generatedApps: AppPackage[] = [
        // Common Bloatware
        { name: 'Facebook', package: 'com.facebook.katana', type: 'BLOAT', size: '145 MB', icon: Box },
        { name: 'Facebook App Manager', package: 'com.facebook.appmanager', type: 'BLOAT', size: '12 MB', icon: Layers },
        { name: 'Netflix stub', package: 'com.netflix.mediaclient', type: 'BLOAT', size: '2 MB', icon: Box },
        { name: 'Google Chrome', package: 'com.android.chrome', type: 'USER', size: '180 MB', icon: Box },
        { name: 'YouTube', package: 'com.google.android.youtube', type: 'USER', size: '120 MB', icon: Box },
        
        // Critical System
        { name: 'System UI', package: 'com.android.systemui', type: 'CRITICAL', size: '45 MB', icon: ShieldAlert },
        { name: 'Android Settings', package: 'com.android.settings', type: 'CRITICAL', size: '30 MB', icon: ShieldAlert },
        { name: 'Google Play Services', package: 'com.google.android.gms', type: 'SYSTEM', size: '250 MB', icon: ShieldCheck },
        
        // Malware / Targets
        { name: 'M-KOPA Policy', package: 'com.mkopa.policy.client', type: 'MALWARE', size: '8 MB', icon: AlertTriangle },
      ];

      // Brand Specifics
      if (brand === Brand.SAMSUNG) {
        generatedApps.push(
          { name: 'Bixby Voice', package: 'com.samsung.android.bixby.agent', type: 'BLOAT', size: '85 MB', icon: Box },
          { name: 'Samsung Pay', package: 'com.samsung.android.spay', type: 'BLOAT', size: '110 MB', icon: Box },
          { name: 'Knox Guard', package: 'com.samsung.android.kgclient', type: 'SYSTEM', size: '15 MB', icon: ShieldCheck },
          { name: 'Samsung Push Service', package: 'com.sec.spp.push', type: 'BLOAT', size: '5 MB', icon: Box }
        );
      } else if (brand === Brand.XIAOMI) {
        generatedApps.push(
          { name: 'MIUI MSA (Ads)', package: 'com.miui.msa.global', type: 'BLOAT', size: '4 MB', icon: Box },
          { name: 'Mi Video', package: 'com.miui.videoplayer', type: 'BLOAT', size: '45 MB', icon: Box },
          { name: 'Joyose', package: 'com.xiaomi.joyose', type: 'SYSTEM', size: '12 MB', icon: ShieldCheck }
        );
      }

      // Sort: Malware -> Bloat -> System -> Critical
      const order = { MALWARE: 0, BLOAT: 1, USER: 2, SYSTEM: 3, CRITICAL: 4 };
      generatedApps.sort((a, b) => order[a.type] - order[b.type]);

      setApps(generatedApps);
      setLoading(false);
    }, 1500); // 1.5s simulated scan time

    return () => clearTimeout(timer);
  }, [brand]);

  const filteredApps = apps.filter(app => 
    app.name.toLowerCase().includes(search.toLowerCase()) || 
    app.package.toLowerCase().includes(search.toLowerCase())
  );

  const getBadgeColor = (type: string) => {
    switch (type) {
      case 'BLOAT': return 'bg-orange-900/40 text-orange-400 border-orange-800';
      case 'MALWARE': return 'bg-red-900/40 text-red-400 border-red-800 animate-pulse';
      case 'CRITICAL': return 'bg-red-950 text-red-600 border-red-900 font-bold';
      case 'SYSTEM': return 'bg-slate-700 text-slate-400 border-slate-600';
      default: return 'bg-blue-900/30 text-blue-400 border-blue-800';
    }
  };

  const getSelectedApp = () => apps.find(a => a.package === selectedPkg);

  return (
    <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#1e293b] rounded-lg border border-slate-600 w-[700px] h-[600px] shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-700 bg-[#0f172a] flex justify-between items-center">
          <div className="flex items-center gap-3">
             <div className="bg-rose-600/20 p-2 rounded text-rose-500">
               <Trash2 size={20} />
             </div>
             <div>
               <h3 className="font-bold text-slate-200 text-sm">App Manager & Debloater</h3>
               <p className="text-[10px] text-slate-500 font-mono">ADB SHELL ACCESS // PM LIST PACKAGES</p>
             </div>
          </div>
          <button onClick={onCancel} className="text-slate-500 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col bg-[#0b101b] min-h-0">
           
           {/* Search Bar */}
           <div className="p-3 border-b border-slate-800 flex gap-2">
              <div className="flex-1 bg-slate-800/50 border border-slate-700 rounded flex items-center px-3">
                 <Search size={14} className="text-slate-500 mr-2" />
                 <input 
                    type="text" 
                    placeholder="Filter by package name or label..." 
                    className="bg-transparent w-full py-2 text-xs text-white outline-none placeholder:text-slate-600 font-mono"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                 />
              </div>
           </div>

           {/* List */}
           <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {loading ? (
                 <div className="h-full flex flex-col items-center justify-center space-y-4 text-slate-500">
                    <Smartphone className="animate-pulse text-blue-500" size={40} />
                    <div className="text-xs font-mono">Reading package list from device...</div>
                    <div className="text-[10px] text-slate-600 font-mono">Parsing /data/system/packages.xml</div>
                 </div>
              ) : (
                 filteredApps.map((app) => (
                    <button 
                       key={app.package}
                       onClick={() => setSelectedPkg(app.package)}
                       className={`
                          w-full flex items-center justify-between p-3 rounded border text-left group transition-all
                          ${selectedPkg === app.package 
                             ? 'bg-blue-900/20 border-blue-500/50' 
                             : 'bg-slate-800/30 border-slate-800 hover:bg-slate-800 hover:border-slate-700'}
                       `}
                    >
                       <div className="flex items-center gap-3">
                          <div className={`p-2 rounded ${selectedPkg === app.package ? 'bg-blue-500 text-white' : 'bg-slate-700 text-slate-400'}`}>
                             <app.icon size={16} />
                          </div>
                          <div>
                             <div className="text-sm font-semibold text-slate-200">{app.name}</div>
                             <div className="text-[10px] font-mono text-slate-500">{app.package}</div>
                          </div>
                       </div>
                       <div className="flex items-center gap-3">
                          <span className="text-[10px] text-slate-600 font-mono">{app.size}</span>
                          <span className={`text-[9px] px-1.5 py-0.5 rounded border ${getBadgeColor(app.type)}`}>
                             {app.type}
                          </span>
                       </div>
                    </button>
                 ))
              )}
           </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#0f172a] border-t border-slate-700">
           {selectedPkg ? (
              <div className="flex items-center justify-between animate-in slide-in-from-bottom-2 fade-in">
                 <div className="flex items-center gap-2">
                    {getSelectedApp()?.type === 'CRITICAL' && (
                       <AlertTriangle size={16} className="text-red-500" />
                    )}
                    <div className="text-xs">
                       <span className="text-slate-400">Selected: </span>
                       <span className="text-white font-mono">{selectedPkg}</span>
                       {getSelectedApp()?.type === 'CRITICAL' && (
                          <div className="text-[10px] text-red-500 font-bold mt-0.5">WARNING: Removing this may brick the OS!</div>
                       )}
                       {getSelectedApp()?.type === 'BLOAT' && (
                          <div className="text-[10px] text-green-500 font-bold mt-0.5">SAFE TO REMOVE</div>
                       )}
                    </div>
                 </div>
                 <div className="flex gap-2">
                    <button onClick={onCancel} className="px-4 py-2 rounded text-xs font-bold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
                       Cancel
                    </button>
                    <button 
                       onClick={() => selectedPkg && onBackup(selectedPkg)}
                       className="px-4 py-2 rounded text-xs font-bold text-slate-200 bg-slate-700 hover:bg-slate-600 hover:text-white flex items-center gap-2 transition-colors border border-slate-600"
                    >
                       <Save size={14} />
                       BACKUP
                    </button>
                    <button 
                       onClick={() => selectedPkg && onConfirm(selectedPkg)}
                       className={`
                          px-4 py-2 rounded text-xs font-bold text-white flex items-center gap-2 transition-all
                          ${getSelectedApp()?.type === 'CRITICAL' 
                             ? 'bg-red-900 hover:bg-red-800 ring-1 ring-red-500' 
                             : 'bg-rose-600 hover:bg-rose-500 shadow-lg shadow-rose-900/20'}
                       `}
                    >
                       <Trash2 size={14} />
                       {getSelectedApp()?.type === 'CRITICAL' ? 'FORCE UNINSTALL' : 'UNINSTALL APP'}
                    </button>
                 </div>
              </div>
           ) : (
              <div className="flex justify-between items-center text-slate-500 text-xs">
                 <span>Select an application from the list to manage.</span>
                 <button onClick={onCancel} className="px-4 py-2 rounded text-xs font-bold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
                    Close
                 </button>
              </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default AppManagerModal;