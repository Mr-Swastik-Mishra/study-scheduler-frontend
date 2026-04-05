"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { 
  BrainCircuit, 
  DatabaseZap, 
  Clock3, 
  Zap, 
  CheckCircle2, 
  Layers, 
  Cpu, 
  AlertCircle, 
  Terminal,
  Divide, 
  Calculator, 
  Network, 
  Target // Add this icon to the list
} from 'lucide-react';
import { Card } from "../../components/ui/Card";

export default function LogicPage() {
  return (
    <div className="max-w-[1400px] mx-auto space-y-12 p-8 bg-white min-h-screen">
      
      {/* --- HEADER SECTION --- */}
      <header className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest border border-blue-100">
          <Calculator size={12} /> Technical Documentation
        </div>
        <h1 className="text-6xl font-[1000] tracking-tighter text-slate-950 leading-none">
          The <span className="text-blue-600">Math</span> Behind the Sync.
        </h1>
        <p className="text-slate-500 font-medium max-w-2xl text-lg">
          Understanding how our Constraint Satisfaction Problem (CSP) Kernel resolves group-wide scheduling friction in under 50ms.
        </p>
      </header>

      {/* --- ALGORITHM OVERVIEW --- */}
      <section className="grid lg:grid-cols-2 gap-8">
        <Card className="bg-slate-950 text-white border-none p-10 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-8 opacity-10">
              <Network size={200} />
           </div>
           <div className="relative z-10">
             <h2 className="text-3xl font-black mb-6">Algorithm: CSP Kernel</h2>
             <p className="text-slate-400 leading-relaxed mb-8">
               A Constraint Satisfaction Problem is an AI technique where a solution must satisfy a set of variables. In our system, the variables are time slots, and the constraints are your PIEMR schedules.
             </p>
             <div className="bg-black/50 rounded-2xl p-6 border border-white/10 font-mono text-emerald-400 text-sm">
                <p className="mb-2"># Formula v1.1</p>
                <p className="text-xl font-bold">{`$$ S_{optimal} = \max \sum (V_{vibe} \cdot W) - \sum C_{hard} $$`}</p>
             </div>
           </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <ConstraintCard 
              icon={<ShieldCircle className="text-red-500" />} 
              title="Hard Constraints" 
              desc="Fixed commitments like PIEMR classes, exams, or jobs. If a slot overlaps here, it is rejected instantly." 
           />
           <ConstraintCard 
              icon={<Zap className="text-blue-500" />} 
              title="Soft Constraints" 
              desc="Personal preferences (Morning/Night vibes). These influence the scoring rather than blocking the slot." 
           />
        </div>
      </section>

      {/* --- THE FOUR-STEP RESOLUTION --- */}
      <section className="space-y-10">
        <h3 className="text-3xl font-black tracking-tight">The Resolution Process</h3>
        <div className="grid md:grid-cols-4 gap-6">
          <ProcessStep 
            step="01" icon={<DatabaseZap />} 
            title="Data Ingestion" 
            desc="Collects calendar data via Google API or iCal to identify busy windows." 
          />
          <ProcessStep 
            step="02" icon={<Layers />} 
            title="Candidate Gen" 
            desc="Generates recursive 2-hour windows (e.g., 08:00, 08:30) as potential matches." 
          />
          <ProcessStep 
            step="03" icon={<Divide />} 
            title="Constraint Check" 
            desc="Evaluates every slot against Hard Constraints. Invalid slots are pruned from the tree." 
          />
          <ProcessStep 
            step="04" icon={<Target className="text-blue-600" />} 
            title="Vibe Scoring" 
            desc="Remaining slots are ranked based on how well they satisfy user preferences." 
          />
        </div>
      </section>

      {/* --- EDGE CASE & PRESENTATION SUMMARY --- */}
      <div className="grid lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 bg-slate-50 border-none p-10">
           <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-orange-100 text-orange-600 rounded-2xl"><AlertCircle size={24} /></div>
              <h3 className="text-2xl font-black">Edge Case Handling</h3>
           </div>
           <p className="text-slate-600 leading-relaxed font-medium mb-6">
             If no perfect slot exists, the system doesn't fail. It calculates the **Least Conflicting Slot** or suggests splitting the group into smaller study nodes to ensure progress continues.
           </p>
           <div className="flex flex-wrap gap-3">
              {['Least-Bad Logic', 'Group Splitting', 'Alternative Suggestion'].map(t => (
                <span key={t} className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-500 uppercase tracking-widest">{t}</span>
              ))}
           </div>
        </Card>

        <Card className="bg-blue-600 text-white border-none p-10 flex flex-col justify-between">
           <div>
             <Terminal className="mb-4 opacity-50" />
             <h4 className="text-xl font-black mb-4 italic">Short Pitch</h4>
             <p className="text-blue-100 text-sm leading-relaxed font-medium">
               "Our system uses a CSP algorithm to analyze calendars, eliminate conflicts, and evaluate vibes to calculate the optimal group study time."
             </p>
           </div>
           <button className="mt-8 flex items-center justify-between w-full p-4 bg-white/10 rounded-2xl font-bold hover:bg-white/20 transition-all">
              Copy Pitch <CheckCircle2 size={18} />
           </button>
        </Card>
      </div>
    </div>
  );
}

// Internal UI Components
function ConstraintCard({ icon, title, desc }: any) {
  return (
    <Card className="p-8 border-slate-100 flex flex-col items-start gap-4">
      <div className="p-3 bg-slate-50 rounded-2xl">{icon}</div>
      <h4 className="text-xl font-black tracking-tight">{title}</h4>
      <p className="text-xs text-slate-500 leading-relaxed font-medium">{desc}</p>
    </Card>
  );
}

function ProcessStep({ step, title, desc, icon }: any) {
  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between">
        <div className="p-4 bg-slate-50 rounded-2xl text-blue-600 border border-slate-100">{icon}</div>
        <span className="text-4xl font-black text-slate-100">{step}</span>
      </div>
      <h4 className="font-bold text-slate-900">{title}</h4>
      <p className="text-xs text-slate-500 leading-relaxed font-medium">{desc}</p>
    </div>
  );
}

function ShieldCircle({ className, size = 20 }: any) {
   return <div className={className}><CheckCircle2 size={size} /></div>;
}