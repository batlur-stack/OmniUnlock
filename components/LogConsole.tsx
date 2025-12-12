import React, { useEffect, useRef } from 'react';
import { LogEntry } from '../types';

interface LogConsoleProps {
  logs: LogEntry[];
}

const LogConsole: React.FC<LogConsoleProps> = ({ logs }) => {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="flex flex-col h-full bg-[#0b101b] border-t border-slate-700 font-mono text-xs">
      <div className="bg-slate-800 px-2 py-1 text-slate-400 text-xs flex justify-between select-none">
        <span>LOG OUTPUT</span>
        <span className="text-green-500">PORT: COM4 (Simulated)</span>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {logs.map((log) => {
          if (log.type === 'progress') {
            return (
              <div key={log.id} className="flex flex-col gap-1 py-1 group animate-in fade-in slide-in-from-left-2">
                <div className="flex justify-between items-center text-slate-400">
                  <span>[{log.timestamp}] {log.message}</span>
                  <span className="text-blue-400 font-bold">{log.progress}%</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden border border-slate-700/50">
                   <div 
                     className="bg-blue-500 h-full transition-all duration-100 ease-out shadow-[0_0_10px_rgba(59,130,246,0.5)]" 
                     style={{width: `${log.progress}%`}} 
                   />
                </div>
              </div>
            );
          }

          return (
            <div key={log.id} className="flex gap-2 animate-in fade-in slide-in-from-left-1 duration-100">
              <span className="text-slate-500 shrink-0">[{log.timestamp}]</span>
              <span
                className={`
                  break-all
                  ${log.type === 'error' ? 'text-red-500 font-bold' : ''}
                  ${log.type === 'success' ? 'text-green-400 font-bold' : ''}
                  ${log.type === 'warning' ? 'text-yellow-500' : ''}
                  ${log.type === 'process' ? 'text-blue-400' : ''}
                  ${log.type === 'info' ? 'text-slate-300' : ''}
                `}
              >
                {log.message}
              </span>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>
    </div>
  );
};

export default LogConsole;