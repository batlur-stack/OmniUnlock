import React from 'react';
import { ShieldCheck, Skull, Zap, AlertTriangle, CheckCircle, X, Terminal, FileCode, RefreshCw } from 'lucide-react';

interface RootManagerModalProps {
  onAction: (action: 'CHECK' | 'MAGISK' | 'KERNELSU' | 'UNROOT') => void;
  onCancel: () => void;
}

const RootManagerModal: React.FC<RootManagerModalProps> = ({ onAction, onCancel }) => {
  return (
    <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#1e293b] rounded-lg border border-slate-600 w-[600px] shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-700 bg-[#0f172a] flex justify-between items-center">
          <div className="flex items-center gap-3">
             <div className="bg-pink-600/20 p-2 rounded text-pink-500">
               <Skull size={20} />
             </div>
             <div>
               <h3 className="font-bold text-slate-200 text-sm">Root Access Manager</h3>
               <p className="text-[10px] text-slate-500 font-mono">SU BINARY MANAGEMENT // KERNEL PATCHING</p>
             </div>
          </div>
          <button onClick={onCancel} className="text-slate-500 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 bg-[#0b101b] p-6 grid grid-cols-1 gap-4">
           
           {/* Check Status */}
           <button 
              onClick={() => onAction('CHECK')}
              className="bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-blue-500 p-4 rounded text-left transition-all group"
           >
              <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                      <div className="p-2 rounded bg-blue-900/20 text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          <ShieldCheck size={20} />
                      </div>
                      <div>
                          <div className="text-sm font-bold text-slate-200">Analyze Root Status</div>
                          <div className="text-[10px] text-slate-500">Check SU Binary, BusyBox & SafetyNet</div>
                      </div>
                  </div>
                  <Terminal size={16} className="text-slate-600 group-hover:text-blue-400" />
              </div>
           </button>

           <div className="grid grid-cols-2 gap-4">
               {/* Magisk */}
               <button 
                  onClick={() => onAction('MAGISK')}
                  className="bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-green-500 p-4 rounded text-left transition-all group flex flex-col justify-between h-32"
               >
                  <div className="flex items-center gap-3">
                      <div className="p-2 rounded bg-green-900/20 text-green-400 group-hover:bg-green-600 group-hover:text-white transition-colors">
                          <Zap size={20} />
                      </div>
                      <div className="text-sm font-bold text-slate-200">Flash Magisk</div>
                  </div>
                  <div className="text-[10px] text-slate-500 leading-relaxed">
                      Systemless root method. Patches <code className="bg-slate-900 px-1 rounded">boot.img</code>.
                      <br/>
                      <span className="text-green-500 font-mono mt-1 block">Recommended for Android 10+</span>
                  </div>
               </button>

               {/* KernelSU */}
               <button 
                  onClick={() => onAction('KERNELSU')}
                  className="bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-purple-500 p-4 rounded text-left transition-all group flex flex-col justify-between h-32"
               >
                  <div className="flex items-center gap-3">
                      <div className="p-2 rounded bg-purple-900/20 text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                          <FileCode size={20} />
                      </div>
                      <div className="text-sm font-bold text-slate-200">KernelSU</div>
                  </div>
                   <div className="text-[10px] text-slate-500 leading-relaxed">
                      Kernel-based root. Undetectable by most banking apps.
                      <br/>
                      <span className="text-purple-400 font-mono mt-1 block">Requires GKI Kernel</span>
                  </div>
               </button>
           </div>

           {/* Unroot */}
           <button 
              onClick={() => onAction('UNROOT')}
              className="bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-red-500 p-4 rounded text-left transition-all group mt-2"
           >
              <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                      <div className="p-2 rounded bg-red-900/20 text-red-400 group-hover:bg-red-600 group-hover:text-white transition-colors">
                          <RefreshCw size={20} />
                      </div>
                      <div>
                          <div className="text-sm font-bold text-slate-200">Full Unroot / Cleanup</div>
                          <div className="text-[10px] text-slate-500">Remove SU binaries & restore stock boot image</div>
                      </div>
                  </div>
                  <AlertTriangle size={16} className="text-red-900 group-hover:text-red-500" />
              </div>
           </button>
        </div>

        <div className="bg-[#0f172a] p-3 border-t border-slate-700 text-center">
            <span className="text-[10px] text-slate-600">
                Warning: Rooting voids warranty and may trip Knox/SafetyNet.
            </span>
        </div>
      </div>
    </div>
  );
};

export default RootManagerModal;