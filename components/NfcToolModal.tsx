import React, { useState } from 'react';
import { Wifi, Edit3, Activity, X, Search, Save, AlertCircle, Smartphone } from 'lucide-react';

interface NfcToolModalProps {
  onAction: (action: 'READ' | 'WRITE' | 'DIAG', data?: any) => void;
  onCancel: () => void;
}

const NfcToolModal: React.FC<NfcToolModalProps> = ({ onAction, onCancel }) => {
  const [activeTab, setActiveTab] = useState<'READ' | 'WRITE' | 'DIAG'>('READ');
  const [writeType, setWriteType] = useState('URL');
  const [writePayload, setWritePayload] = useState('');
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      onAction('READ');
    }, 2000);
  };

  return (
    <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#1e293b] rounded-lg border border-slate-600 w-[650px] shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-700 bg-[#0f172a] flex justify-between items-center">
          <div className="flex items-center gap-3">
             <div className="bg-blue-600/20 p-2 rounded text-blue-400">
               <Wifi size={20} className="rotate-90" />
             </div>
             <div>
               <h3 className="font-bold text-slate-200 text-sm">NFC Diagnostic & Writer Tool</h3>
               <p className="text-[10px] text-slate-500 font-mono">NDEF READER // TAG CLONER // CONTROLLER CHECK</p>
             </div>
          </div>
          <button onClick={onCancel} className="text-slate-500 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="flex flex-1 min-h-[350px]">
           {/* Sidebar */}
           <div className="w-36 bg-[#0f172a] border-r border-slate-700 flex flex-col p-2 gap-1">
              <button 
                onClick={() => setActiveTab('READ')}
                className={`p-3 rounded text-left text-xs font-bold flex items-center gap-2 transition-all ${activeTab === 'READ' ? 'bg-blue-600/20 text-blue-500 border border-blue-600/50' : 'text-slate-500 hover:bg-slate-800'}`}
              >
                 <Search size={16} />
                 Read Tag
              </button>
              <button 
                onClick={() => setActiveTab('WRITE')}
                className={`p-3 rounded text-left text-xs font-bold flex items-center gap-2 transition-all ${activeTab === 'WRITE' ? 'bg-blue-600/20 text-blue-500 border border-blue-600/50' : 'text-slate-500 hover:bg-slate-800'}`}
              >
                 <Edit3 size={16} />
                 Write Tag
              </button>
              <button 
                onClick={() => setActiveTab('DIAG')}
                className={`p-3 rounded text-left text-xs font-bold flex items-center gap-2 transition-all ${activeTab === 'DIAG' ? 'bg-blue-600/20 text-blue-500 border border-blue-600/50' : 'text-slate-500 hover:bg-slate-800'}`}
              >
                 <Activity size={16} />
                 Diagnostics
              </button>
           </div>

           {/* Main Content */}
           <div className="flex-1 bg-[#0b101b] p-4 flex flex-col">
              
              {activeTab === 'READ' && (
                 <div className="flex-1 flex flex-col items-center justify-center space-y-6 animate-in fade-in slide-in-from-bottom-2">
                    <div className={`relative w-32 h-32 rounded-full border-2 flex items-center justify-center transition-all ${isScanning ? 'border-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.3)]' : 'border-slate-700'}`}>
                       <Wifi size={48} className={`text-slate-500 ${isScanning ? 'text-blue-500 animate-pulse' : ''} rotate-90`} />
                       {isScanning && (
                          <div className="absolute inset-0 rounded-full border-t-2 border-blue-400 animate-spin"></div>
                       )}
                    </div>
                    
                    <div className="text-center">
                       <h4 className="text-slate-200 font-bold mb-1">{isScanning ? 'Scanning Field...' : 'Ready to Scan'}</h4>
                       <p className="text-xs text-slate-500 max-w-[200px]">Place device near tag or card. Supports Mifare, NTAG, Felica.</p>
                    </div>

                    <button 
                       onClick={handleScan}
                       disabled={isScanning}
                       className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded text-xs transition-all active:scale-95 disabled:opacity-50"
                    >
                       START READ
                    </button>
                 </div>
              )}

              {activeTab === 'WRITE' && (
                 <div className="flex-1 space-y-4 animate-in fade-in slide-in-from-right-4">
                    <div className="bg-slate-800/50 p-4 rounded border border-slate-700">
                       <label className="text-xs font-bold text-slate-400 mb-2 block">RECORD TYPE</label>
                       <div className="flex gap-2 mb-4">
                          {['URL', 'TEXT', 'WIFI'].map(type => (
                             <button
                                key={type}
                                onClick={() => setWriteType(type)}
                                className={`flex-1 py-1.5 rounded text-xs font-bold border transition-colors ${writeType === type ? 'bg-blue-600 text-white border-blue-500' : 'bg-slate-900 text-slate-500 border-slate-600 hover:border-slate-500'}`}
                             >
                                {type}
                             </button>
                          ))}
                       </div>

                       <label className="text-xs font-bold text-slate-400 mb-2 block">PAYLOAD DATA</label>
                       <textarea 
                          value={writePayload}
                          onChange={(e) => setWritePayload(e.target.value)}
                          className="w-full h-24 bg-slate-900 border border-slate-600 rounded p-2 text-xs text-white font-mono outline-none focus:border-blue-500 resize-none"
                          placeholder={writeType === 'URL' ? 'https://example.com' : 'Enter text content...'}
                       />
                       <div className="flex justify-end mt-2">
                           <span className="text-[10px] text-slate-600">{writePayload.length} bytes</span>
                       </div>
                    </div>

                    <button 
                       onClick={() => onAction('WRITE', { type: writeType, payload: writePayload })}
                       disabled={!writePayload}
                       className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded text-xs flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                    >
                       <Save size={14} />
                       WRITE NDEF MESSAGE
                    </button>
                 </div>
              )}

              {activeTab === 'DIAG' && (
                 <div className="flex-1 space-y-4 animate-in fade-in slide-in-from-right-4">
                    <div className="bg-slate-800/50 p-4 rounded border border-slate-700 flex items-start gap-4">
                        <div className="bg-slate-700 p-2 rounded text-slate-300">
                           <Smartphone size={24} />
                        </div>
                        <div>
                           <h4 className="text-sm font-bold text-slate-200">Controller Health Check</h4>
                           <p className="text-[10px] text-slate-500 mt-1">
                              Sends loopback packet to NXP/Broadcom controller to verify antenna integrity and Secure Element (SE) access.
                           </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                       <button 
                          onClick={() => onAction('DIAG', { type: 'SELF_TEST' })}
                          className="bg-slate-800 hover:bg-slate-700 border border-slate-700 p-3 rounded text-left group"
                       >
                          <div className="text-xs font-bold text-blue-400 mb-1 group-hover:text-blue-300">Antenna Self-Test</div>
                          <div className="text-[10px] text-slate-500">Verify RF Field Strength</div>
                       </button>

                       <button 
                          onClick={() => onAction('DIAG', { type: 'SE_RESET' })}
                          className="bg-slate-800 hover:bg-slate-700 border border-slate-700 p-3 rounded text-left group"
                       >
                           <div className="text-xs font-bold text-orange-400 mb-1 group-hover:text-orange-300">Reset NFC Service</div>
                           <div className="text-[10px] text-slate-500">Restart com.android.nfc</div>
                       </button>
                    </div>

                    <div className="bg-red-900/10 border border-red-900/30 p-3 rounded flex gap-2 items-start mt-auto">
                        <AlertCircle size={14} className="text-red-500 shrink-0 mt-0.5" />
                        <span className="text-[10px] text-red-400 leading-tight">
                           Warning: Hardware diagnostics may temporarily disrupt Google Pay or Wallet services until the next reboot.
                        </span>
                    </div>
                 </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default NfcToolModal;