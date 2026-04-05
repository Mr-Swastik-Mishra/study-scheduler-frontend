"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Cpu, Zap, ShieldCheck, Activity, 
  Sliders, Info, RotateCcw, Save, 
  Terminal, Database, Network
} from 'lucide-react';
import { Card } from "../../components/ui/Card";

export default function ConfigPage() {
  const [threshold, setThreshold] = useState(85);
  const [isSaving, setIsSaving] = useState(false);

  return (
    <div className="max-w-[1400px] mx-auto space-y-10 p-8 bg-white min-h-screen">
      
      {/* --- HEADER --- */}
      <header className="flex justify-between items-end">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest border border-blue-100">
            <Cpu size={12} className="fill-blue-600" /> Kernel Tuning v1.1
          </div>
          <h1 className="text-5xl font-[1000] tracking-tighter text-slate-950 leading-none">
            Engine <span className="text-blue-600">Configuration.</span>
          </h1>
          <p className="text-slate-500 font-medium max-w-lg">
            Adjust the mathematical parameters of the Constraint Satisfaction Problem solver.
          </p>
        </div>
        
        <div className="flex gap-4">
          <button className="p-4 bg-slate-50 text-slate-400 rounded-2xl hover:bg-slate-100 transition-all">
            <RotateCcw size={20} />
          </button>
          <button 
            className="flex items-center gap-3 px-8 py-4 bg-blue-600 text-white rounded-2xl font-black shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all"
          >
            <Save size={20} /> Save Changes
          </button>
        </div>
      </header>

      <div className="grid lg:grid-cols-[1fr_400px] gap-10">
        
        {/* LEFT COLUMN: PRIMARY SOLVER SETTINGS */}
        <div className="space-y-8">
          <Card className="p-10 border-blue-100 bg-blue-50/20 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-10 opacity-5">
                <Network size={180} />
             </div>
             <div className="relative z-10 space-y-8">
                <div className="flex justify-between items-center">
                   <div>
                      <h3 className="text-2xl font-black text-slate-900">Optimization Threshold</h3>
                      <p className="text-sm text-slate-500">Minimum probability match required to suggest a slot.</p>
                   </div>
                   <span className="text-5xl font-[1000] text-blue-600 tracking-tighter">{threshold}%</span>
                </div>
                <input 
                  type="range" min="50" max="100" value={threshold} 
                  onChange={(e) => setThreshold(parseInt(e.target.value))}
                  className="w-full h-3 bg-blue-200 rounded-full appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest">
                   <span>Relaxed Search</span>
                   <span>Mathematically Perfect</span>
                </div>
             </div>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
             <ConfigModule 
                title="Backtracking Search" 
                desc="Enable deep-tree conflict resolution for complex overlaps." 
                icon={<Database className="text-blue-500" />}
                status="Active"
             />
             <ConfigModule 
                title="Forward Checking" 
                desc="Prune variable domains ahead of time to increase speed." 
                icon={<Zap className="text-orange-500" />}
                status="Active"
             />
             <ConfigModule 
                title="Edge-Case Splitting" 
                desc="Auto-suggest split-groups if no common 2hr window exists." 
                icon={<Activity className="text-emerald-500" />}
                status="Disabled"
             />
             <ConfigModule 
                title="Node Encryption" 
                desc="End-to-end encryption for synced PIEMR calendar nodes." 
                icon={<ShieldCheck className="text-purple-500" />}
                status="Active"
             />
          </div>
        </div>

        {/* RIGHT COLUMN: KERNEL HEALTH & LOGS */}
        <aside className="space-y-8">
          <Card className="bg-slate-950 text-white border-none p-8">
             <div className="flex items-center gap-3 mb-6">
                <Terminal className="text-blue-400" size={20} />
                <h4 className="font-black text-xs uppercase tracking-[0.2em]">Live Kernel Logs</h4>
             </div>
             <div className="font-mono text-[11px] space-y-2 opacity-80 overflow-hidden">
                <p className="text-blue-400">[09:21:04] Ingesting 5 PIEMR Nodes...</p>
                <p className="text-emerald-400">[09:21:04] Data Integrity: 100%</p>
                <p className="text-slate-500">[09:21:05] Running CSP Heuristics...</p>
                <p className="text-slate-500">[09:21:05] Variable Pruning: 42 blocks</p>
                <p className="text-blue-400">[09:21:06] Solving for ksmh-core...</p>
                <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity }} className="w-1 h-3 bg-white inline-block ml-1" />
             </div>
          </Card>

          <Card className="p-8 space-y-6">
             <div className="flex items-center gap-3">
                <Info className="text-blue-600" size={20} />
                <h4 className="font-black text-slate-950">Engine Stats</h4>
             </div>
             <div className="space-y-4">
                <StatRow label="Avg. Latency" value="44ms" />
                <StatRow label="Nodes Synced" value="05" />
                <StatRow label="Conflict Pruning" value="12k/s" />
             </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}

// Internal UI Components
function ConfigModule({ title, desc, icon, status }: any) {
  return (
    <Card className="p-8 border-slate-100 hover:border-blue-200 group transition-all">
       <div className="flex justify-between items-start mb-6">
          <div className="p-3 bg-slate-50 rounded-2xl group-hover:bg-blue-50 transition-colors">{icon}</div>
          <div className={`text-[9px] font-black uppercase px-2 py-1 rounded-lg ${status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
             {status}
          </div>
       </div>
       <h4 className="font-black text-slate-900 mb-2">{title}</h4>
       <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
    </Card>
  );
}

function StatRow({ label, value }: any) {
  return (
    <div className="flex justify-between items-center border-b border-slate-50 pb-3">
       <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{label}</span>
       <span className="text-sm font-black text-slate-900">{value}</span>
    </div>
  );
}