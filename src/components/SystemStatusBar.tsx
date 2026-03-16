import { Activity, ShieldCheck, Cpu } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function SystemStatusBar() {
  const [latency, setLatency] = useState(12);
  const [activeNodes, setActiveNodes] = useState(1442);

  // Simulate subtle live telemetry changes
  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(prev => prev + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 3));
      setActiveNodes(prev => prev + (Math.random() > 0.3 ? 1 : -1) * Math.floor(Math.random() * 5));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-[#020202] border-b border-[#0ff]/20 text-[10px] sm:text-xs text-gray-400 py-1.5 px-4 z-[60] relative flex items-center justify-between font-mono">
      <div className="flex items-center gap-4 sm:gap-6">
        <div className="flex items-center gap-1.5 text-[#0ff]">
          <div className="w-1.5 h-1.5 rounded-full bg-[#0ff] animate-pulse shadow-[0_0_5px_#0ff]"></div>
          <span className="tracking-widest hidden sm:inline">SYSTEM.OPERATIONAL</span>
          <span className="tracking-widest sm:hidden">SYS.OPT</span>
        </div>
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3 h-3 text-[#0ea5e9]" />
          <span>SECURITY.LOCKED</span>
        </div>
      </div>

      <div className="flex items-center gap-4 sm:gap-6">
        <div className="flex items-center gap-1.5">
          <Activity className="w-3 h-3 text-gray-500" />
          <span>LATENCY: {latency}ms</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Cpu className="w-3 h-3 text-gray-500" />
          <span className="hidden sm:inline">ACTIVE_NODES: {activeNodes.toLocaleString()}</span>
          <span className="sm:hidden">NODES: {activeNodes}</span>
        </div>
      </div>
    </div>
  );
}
