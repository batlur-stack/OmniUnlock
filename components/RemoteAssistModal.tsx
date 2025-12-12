import React, { useState, useEffect } from 'react';
import { Cast, Users, ShieldCheck, X, Activity, Lock, Globe, MessageSquare, Mic, Video } from 'lucide-react';

interface RemoteAssistModalProps {
  onConnect: (sessionId: string) => void;
  onDisconnect: () => void;
  onCancel: () => void;
}

const RemoteAssistModal: React.FC<RemoteAssistModalProps> = ({ onConnect, onDisconnect, onCancel }) => {
  const [status, setStatus] = useState<'IDLE' | 'CONNECTING' | 'CONNECTED'>('IDLE');
  const [sessionId, setSessionId] = useState('');
  const [messages, setMessages] = useState<{user: string, text: string, type: 'sys' | 'chat'}[]>([]);

  useEffect(() => {
    // Generate pseudo-random session ID
    const randomId = Math.random().toString(36).substring(2, 6).toUpperCase() + '-' + 
                     Math.random().toString(36).substring(2, 6).toUpperCase() + '-' +
                     Math.floor(Math.random() * 999);
    setSessionId(randomId);
  }, []);

  const handleConnect = () => {
    setStatus('CONNECTING');
    setMessages(prev => [...prev, { user: 'System', text: 'Initializing Handshake...', type: 'sys' }]);
    
    setTimeout(() => {
        setMessages(prev => [...prev, { user: 'System', text: 'Allocating Relay Server (Region: EU-West)...', type: 'sys' }]);
    }, 800);

    setTimeout(() => {
        setStatus('CONNECTED');
        onConnect(sessionId);
        setMessages(prev => [...prev, { user: 'System', text: 'Secure Tunnel Established (AES-256).', type: 'sys' }]);
        setMessages(prev => [...prev, { user: 'System', text: 'Screen Casting: Active (1080p/30fps).', type: 'sys' }]);
        
        // Simulate expert joining
        setTimeout(() => {
            setMessages(prev => [...prev, { user: 'System', text: 'Expert_Admin has joined the session.', type: 'sys' }]);
            setMessages(prev => [...prev, { user: 'Expert_Admin', text: 'Hello. I can see your screen now. Please connect the device in BROM mode so I can inspect the partition table.', type: 'chat' }]);
        }, 2500);
    }, 2000);
  };

  const handleDisconnect = () => {
      setStatus('IDLE');
      onDisconnect();
      setMessages(prev => [...prev, { user: 'System', text: 'Session Terminated.', type: 'sys' }]);
  };

  return (
    <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#1e293b] rounded-lg border border-slate-600 w-[700px] shadow-2xl flex flex-col overflow-hidden h-[500px]">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-700 bg-[#0f172a] flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
             <div className={`p-2 rounded transition-colors ${status === 'CONNECTED' ? 'bg-green-600/20 text-green-500' : 'bg-indigo-600/20 text-indigo-500'}`}>
               <Cast size={20} className={status === 'CONNECTED' ? 'animate-pulse' : ''} />
             </div>
             <div>
               <h3 className="font-bold text-slate-200 text-sm">Remote Assistance Uplink</h3>
               <p className="text-[10px] text-slate-500 font-mono">SECURE P2P TUNNEL // SCREEN SHARE</p>
             </div>
          </div>
          <button onClick={onCancel} className="text-slate-500 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="flex flex-1 min-h-0">
           {/* Sidebar Controls */}
           <div className="w-64 bg-[#0f172a] border-r border-slate-700 p-4 flex flex-col gap-6">
              
              <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase block mb-2">Session ID</label>
                  <div className="bg-slate-800 border border-slate-600 rounded p-2 text-center">
                      <span className="text-xl font-mono text-white tracking-wider font-bold">{sessionId}</span>
                  </div>
                  <div className="text-[10px] text-slate-600 text-center mt-1">Share this code with your expert</div>
              </div>

              <div className="space-y-2">
                 <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-800/50 p-2 rounded">
                    <span className="flex items-center gap-2"><Lock size={12} /> Encryption</span>
                    <span className="text-green-400">AES-256</span>
                 </div>
                 <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-800/50 p-2 rounded">
                    <span className="flex items-center gap-2"><Globe size={12} /> Relay</span>
                    <span className="text-blue-400">omni-relay-04</span>
                 </div>
                 <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-800/50 p-2 rounded">
                    <span className="flex items-center gap-2"><Users size={12} /> Viewers</span>
                    <span className={status === 'CONNECTED' ? 'text-white' : 'text-slate-600'}>
                        {status === 'CONNECTED' ? '2 (Live)' : '0'}
                    </span>
                 </div>
              </div>

              <div className="mt-auto">
                 {status === 'IDLE' ? (
                     <button 
                        onClick={handleConnect}
                        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-900/20"
                     >
                        <Cast size={14} />
                        START SESSION
                     </button>
                 ) : (
                     <button 
                        onClick={handleDisconnect}
                        disabled={status === 'CONNECTING'}
                        className="w-full bg-red-900/50 hover:bg-red-900 border border-red-800 text-red-200 font-bold py-3 rounded text-xs flex items-center justify-center gap-2"
                     >
                        <X size={14} />
                        {status === 'CONNECTING' ? 'CONNECTING...' : 'END SESSION'}
                     </button>
                 )}
              </div>
           </div>

           {/* Chat / Log Area */}
           <div className="flex-1 bg-[#0b101b] flex flex-col relative">
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                 {messages.length === 0 && (
                     <div className="h-full flex flex-col items-center justify-center text-slate-600 opacity-30">
                        <Activity size={48} />
                        <p className="mt-2 font-bold text-sm">Waiting for connection...</p>
                     </div>
                 )}
                 {messages.map((msg, idx) => (
                    <div key={idx} className={`animate-in fade-in slide-in-from-bottom-2 ${msg.type === 'sys' ? 'text-center my-2' : 'flex gap-3'}`}>
                        {msg.type === 'sys' ? (
                            <span className="text-[10px] text-slate-500 font-mono bg-slate-900/50 px-2 py-1 rounded border border-slate-800">
                                {msg.text}
                            </span>
                        ) : (
                            <>
                                <div className="w-8 h-8 rounded bg-slate-700 flex items-center justify-center shrink-0">
                                    <Users size={14} className="text-indigo-400" />
                                </div>
                                <div>
                                    <div className="text-[10px] font-bold text-indigo-400 mb-0.5">{msg.user}</div>
                                    <div className="bg-slate-800 p-2 rounded-tr-lg rounded-br-lg rounded-bl-lg text-xs text-slate-200">
                                        {msg.text}
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                 ))}
              </div>

              {/* Chat Input Simulation */}
              <div className="p-3 bg-slate-800 border-t border-slate-700 flex gap-2">
                 <button className="p-2 hover:bg-slate-700 rounded text-slate-400"><Mic size={16}/></button>
                 <input 
                    type="text" 
                    placeholder="Type message to expert..." 
                    className="flex-1 bg-slate-900 border border-slate-600 rounded px-3 py-1.5 text-xs text-white outline-none focus:border-indigo-500"
                    disabled={status !== 'CONNECTED'}
                 />
                 <button className="p-2 hover:bg-slate-700 rounded text-slate-400"><Video size={16}/></button>
              </div>

              {status === 'CONNECTED' && (
                  <div className="absolute top-2 right-2 flex items-center gap-1.5 bg-red-900/80 text-white text-[10px] font-bold px-2 py-1 rounded animate-pulse shadow-lg pointer-events-none">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      LIVE STREAM
                  </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default RemoteAssistModal;