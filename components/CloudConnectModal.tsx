import React, { useState } from 'react';
import { Cloud, Globe, Smartphone, QrCode, Shield, X, CheckCircle2, Server, Loader2 } from 'lucide-react';
import { Brand } from '../types';

interface CloudConnectModalProps {
  brand: Brand;
  onConnect: (imei: string, serial: string) => void;
  onCancel: () => void;
}

const CloudConnectModal: React.FC<CloudConnectModalProps> = ({ brand, onConnect, onCancel }) => {
  const [imei, setImei] = useState('');
  const [serial, setSerial] = useState('');
  const [status, setStatus] = useState<'INPUT' | 'CONNECTING' | 'SUCCESS'>('INPUT');
  const [log, setLog] = useState('');

  const handleConnect = () => {
    setStatus('CONNECTING');
    
    const sequence = [
      { msg: `Resolving ${brand} Authentication Server...`, delay: 500 },
      { msg: 'Handshake: TLS 1.3 / AES-256...', delay: 1200 },
      { msg: `Querying IMEI Database: ${imei}...`, delay: 2000 },
      { msg: 'Device Found: Status [LOCKED] / FMI [ON]', delay: 3000 },
      { msg: 'Establishing Remote RPC Bridge...', delay: 3800 },
    ];

    let currentStep = 0;

    const interval = setInterval(() => {
      if (currentStep >= sequence.length) {
        clearInterval(interval);
        setStatus('SUCCESS');
        setTimeout(() => {
             onConnect(imei, serial || 'UNKNOWN');
        }, 1000);
      } else {
        setLog(sequence[currentStep].msg);
        currentStep++;
      }
    }, 800);
  };

  return (
    <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#1e293b] rounded-lg border border-cyan-500/30 w-[500px] shadow-2xl flex flex-col overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-600"></div>

        {/* Header */}
        <div className="p-4 border-b border-slate-700 bg-[#0f172a] flex justify-between items-center">
          <div className="flex items-center gap-3">
             <div className="bg-cyan-900/20 p-2 rounded text-cyan-400">
               <Cloud size={20} />
             </div>
             <div>
               <h3 className="font-bold text-slate-200 text-sm">Cloud / IMEI Bridge</h3>
               <p className="text-[10px] text-slate-500 font-mono">SERVER-SIDE OPERATIONS</p>
             </div>
          </div>
          <button onClick={onCancel} className="text-slate-500 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 bg-[#0b101b] flex flex-col gap-6">
           
           {status === 'INPUT' && (
             <div className="space-y-4 animate-in slide-in-from-right-4">
                <div className="bg-slate-800/50 p-3 rounded border border-slate-700 flex gap-3 items-start">
                   <Globe className="text-cyan-500 mt-1" size={16} />
                   <p className="text-xs text-slate-400 leading-relaxed">
                      This module connects directly to the OEM (Original Equipment Manufacturer) servers using the unique device identifiers. 
                      <br/><strong className="text-cyan-400">USB cable is NOT required.</strong>
                   </p>
                </div>

                <div className="space-y-3">
                   <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase mb-1 block">Target IMEI (15 Digits)</label>
                      <div className="relative">
                         <input 
                            type="text" 
                            value={imei}
                            onChange={(e) => setImei(e.target.value.replace(/\D/g, '').slice(0, 15))}
                            className="w-full bg-slate-900 border border-slate-600 rounded p-2.5 pl-9 text-sm font-mono text-white outline-none focus:border-cyan-500 transition-colors"
                            placeholder="3584210..."
                         />
                         <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" size={14} />
                         {imei.length === 15 && <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500" size={14} />}
                      </div>
                   </div>

                   <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase mb-1 block">Serial Number (Optional)</label>
                      <div className="relative">
                         <input 
                            type="text" 
                            value={serial}
                            onChange={(e) => setSerial(e.target.value.toUpperCase())}
                            className="w-full bg-slate-900 border border-slate-600 rounded p-2.5 pl-9 text-sm font-mono text-white outline-none focus:border-cyan-500 transition-colors"
                            placeholder="R58M..."
                         />
                         <QrCode className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" size={14} />
                      </div>
                   </div>
                </div>

                <button 
                   onClick={handleConnect}
                   disabled={imei.length !== 15}
                   className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 rounded text-xs flex items-center justify-center gap-2 mt-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-cyan-900/20"
                >
                   <Server size={14} />
                   ESTABLISH SERVER LINK
                </button>
             </div>
           )}

           {status === 'CONNECTING' && (
              <div className="flex flex-col items-center justify-center py-8 space-y-4 animate-in fade-in">
                  <div className="relative">
                     <div className="w-16 h-16 rounded-full border-4 border-slate-700 border-t-cyan-500 animate-spin"></div>
                     <Cloud className="absolute inset-0 m-auto text-cyan-500 animate-pulse" size={24} />
                  </div>
                  <div className="text-center space-y-1">
                     <h4 className="text-slate-200 font-bold text-sm">Authenticating Device</h4>
                     <p className="text-xs font-mono text-cyan-400">{log}</p>
                  </div>
              </div>
           )}

           {status === 'SUCCESS' && (
              <div className="flex flex-col items-center justify-center py-8 space-y-4 animate-in zoom-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-green-900/20 border-2 border-green-500 flex items-center justify-center text-green-500">
                     <Shield size={32} />
                  </div>
                  <div className="text-center">
                     <h4 className="text-white font-bold text-lg">Remote Link Active</h4>
                     <p className="text-xs text-slate-400 mt-1">Ready to send server-side commands.</p>
                  </div>
              </div>
           )}

        </div>
      </div>
    </div>
  );
};

export default CloudConnectModal;