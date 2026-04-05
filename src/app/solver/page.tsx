"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { 
  BrainCircuit, Target, Zap, Shield, Database, Layout, 
  Brain, Code, Cpu,  Globe, Sparkles, AlertCircle
} from 'lucide-react';

export default function SolverPage() {
  const team = [
    { name: "Swastik Mishra", role: "Lead Frontend Developer", desc: "Architect of the StudySync UI/UX and KSMH Design System.", icon: <Layout className="text-blue-500" />, color: "from-blue-500/20 to-transparent" },
    { name: "Manthan Sachdev", role: "Backend Developer", desc: "Engineers the CSP Solver Kernel and API orchestration.", icon: <Database className="text-emerald-500" />, color: "from-emerald-500/20 to-transparent" },
    { name: "Divya Shukla", role: "System Analyst", desc: "Translating academic constraints into mathematical logic.", icon: <Brain className="text-purple-500" />, color: "from-purple-500/20 to-transparent" },
    { name: "Abhijeet Singh", role: "Security Engineer", desc: "Ensures data integrity and secure calendar ingestion.", icon: <Shield className="text-red-500" />, color: "from-red-500/20 to-transparent" },
    { name: "Mansi Kumawat", role: "QA & Logic Tester", desc: "Stress-testing the kernel against edge cases.", icon: <Code className="text-orange-500" />, color: "from-orange-500/20 to-transparent" },
    { name: "Hasan Mallubhaiwala", role: "Database Architect", desc: "Optimizing the database for sub-50ms latency.", icon: <Cpu className="text-cyan-500" />, color: "from-cyan-500/20 to-transparent" }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 pb-20 selection:bg-blue-600 selection:text-white">
      
      {/* --- SECTION 1: THE PROBLEM (Brief Description) --- */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-600 text-[10px] font-black uppercase tracking-widest mb-6 border border-red-100">
              <AlertCircle size={14} /> The Friction Point
            </div>
            <h1 className="text-5xl md:text-7xl font-[1000] tracking-tighter leading-[0.9] mb-8 text-slate-950">
              The Chaos of <br />Manual Sync.
            </h1>
            <p className="text-lg text-slate-500 font-medium leading-relaxed">
              Coordinating a 2-hour study window at **PIEMR** currently requires parsing 5 different student schedules manually. This results in "WhatsApp Fatigue"—dozens of messages just to find a single conflict-free hour.
            </p>
          </div>
          
          <div className="bg-slate-50 rounded-[3rem] p-10 border border-slate-100 shadow-inner">
            <h3 className="font-black text-slate-400 uppercase text-xs tracking-[0.2em] mb-6">Current Inefficiencies</h3>
            <ul className="space-y-4 font-bold text-slate-700">
              <li className="flex gap-3"> <span className="text-red-500">✕</span> 45min average decision time</li>
              <li className="flex gap-3"> <span className="text-red-500">✕</span> Unchecked Timezone/Vibe conflicts</li>
              <li className="flex gap-3"> <span className="text-red-500">✕</span> High mental overhead per student</li>
            </ul>
          </div>
        </motion.div>
      </section>

      {/* --- SECTION 2: THE SOLUTION (The CSP Kernel) --- */}
      <section className="py-24 px-6 bg-slate-950 rounded-[4rem] mx-4 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/10 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <div className="order-2 lg:order-1">
             <div className="bg-black/40 backdrop-blur-md rounded-[2.5rem] p-8 border border-white/10 font-mono text-sm">
                <div className="flex gap-2 mb-6">
                   <div className="w-3 h-3 rounded-full bg-red-500/50" />
                   <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                   <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
                </div>
                <p className="text-blue-400"># Initializing KSMH Solver...</p>
                <p className="text-emerald-400 mt-2 font-bold">[SUCCESS] Optimal Slot Found</p>
                <div className="mt-8 pt-8 border-t border-white/5">
                   <p className="text-2xl md:text-3xl font-black">
                     {`$$ S_{opt} = \Omega(W, P) - \delta $$`}
                   </p>
                   <p className="text-[10px] text-white/30 mt-4 uppercase tracking-[0.3em]">Constraint Satisfaction Kernel</p>
                </div>
             </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-widest mb-6 border border-blue-500/30">
              <Sparkles size={14} /> The Innovation
            </div>
            <h2 className="text-5xl font-black tracking-tighter mb-6">Automated <br />Logic Inversion.</h2>
            <p className="text-slate-400 text-lg font-medium leading-relaxed mb-8">
              StudySync treats group schedules as a **Constraint Satisfaction Problem (CSP)**. Instead of asking "Are you free?", we invert the logic to calculate the mathematically perfect intersection of all 5 student calendars instantly.
            </p>
            <button className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-500 transition-all shadow-xl shadow-blue-500/20">
              View Whitepaper
            </button>
          </div>
        </div>
      </section>

      {/* --- SECTION 3: THE REGISTRY (The Team) --- */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="mb-20 space-y-4">
          <h2 className="text-5xl md:text-7xl font-[1000] text-slate-950 tracking-tighter leading-none text-center">
            The <span className="text-blue-600">Core</span> Registry.
          </h2>
          <p className="text-slate-500 font-medium text-center max-w-xl mx-auto">
            A diverse collective of PIEMR engineers building the future of academic coordination.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              whileHover={{ y: -10 }}
              className="group p-8 rounded-[3rem] bg-white border border-slate-100 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-8 border border-slate-100 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                {member.icon}
              </div>
              <h3 className="text-2xl font-black text-slate-950 tracking-tight">{member.name}</h3>
              <p className="text-blue-600 text-[10px] font-black uppercase tracking-widest mt-1 mb-6">{member.role}</p>
              <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8">{member.desc}</p>
              <div className="flex gap-4 text-slate-300">
                <Globe size={18} className="hover:text-slate-900 cursor-pointer" />
                <Globe size={18} className="hover:text-blue-600 cursor-pointer" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}