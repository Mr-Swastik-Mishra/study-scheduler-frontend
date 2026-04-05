"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, DatabaseZap, Clock3, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

// Container Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.3,
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

export default function UniqueLandingPage() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const features = [
    { id: 'cal', icon: <DatabaseZap />, title: "Live Calendar Sync", desc: "Instantly ingests Google/iCal data. We handle the parsing logic.", border: "hover:border-blue-300", link: "/calendar" },
    { id: 'score', icon: <Clock3 />, title: "Weighted Vibe Scoring", desc: "The engine weighs 'Morning Person' vs 'Night Owl' preferences.", border: "hover:border-purple-300", link: "/preferences" },
    { id: 'solve', icon: <BrainCircuit />, title: "CSP Solver Kernel", desc: "Our formal solver calculates the mathematically optimal 2hr window.", border: "hover:border-emerald-300", link: "/scheduler" }
  ];

  return (
    <div className="bg-white text-slate-900 selection:bg-blue-100 overflow-x-hidden">
      
      

      {/* --- Massive Hero & Animation Vibe --- */}
      <section className="relative pt-48 pb-32 px-6 bg-slate-50/50">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-100/30 blur-[150px] rounded-full -z-10" />
        <div className="absolute -bottom-20 left-0 w-[600px] h-[600px] bg-purple-100/20 blur-[120px] rounded-full -z-10" />
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border border-blue-200 bg-white text-blue-600 text-xs font-bold uppercase tracking-widest shadow-inner"
          >
            Powered by KSMH Kernel Stack v1.0
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} 
            className="text-7xl md:text-9xl font-black mb-10 tracking-tighter text-slate-950 leading-[0.9]"
          >
            The Perfect Slot.<br />
            <motion.span 
              className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-500 to-emerald-500"
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              style={{ backgroundSize: "200% auto" }}
            >
              Mathematically Found.
            </motion.span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto mb-14 leading-relaxed font-medium"
          >
            Stop the WhatsApp polls. Our CSP engine parses 5 different schedules and syllabi to calculate the mathematically optimal 2-hour study window in seconds.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-5 justify-center"
          >
            <Link href="/dashboard">
              <button className="px-12 py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:shadow-[0_15px_40px_rgba(37,99,235,0.4)] transition-all active:scale-95">
                Launch Group Matchmaking
              </button>
            </Link>
            <Link href="/scheduler">
              <button className="px-12 py-5 bg-white text-slate-800 border-2 border-slate-200/80 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all shadow-sm">
                See the Math
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* --- Interactive, Tilted Feature Section --- */}
      <section className="py-32 px-6 bg-white relative">
        <motion.div 
          variants={containerVariants} initial="hidden" whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8"
        >
          {features.map((feature, i) => (
            <Link href={feature.link} key={i}>
              <motion.div 
                variants={itemVariants}
                whileHover={{ y: -15, rotateX: 5, rotateY: -5, transition: { duration: 0.2 } }}
                onHoverStart={() => setHoveredId(feature.id)}
                onHoverEnd={() => setHoveredId(null)}
                className={`p-10 rounded-3xl bg-white border border-slate-100 hover:shadow-[0_25px_60px_-10px_rgba(37,99,235,0.15)] transition-all duration-300 relative h-full ${feature.border}`}
                style={{ perspective: "1000px" }}
              >
                <div className={`w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 shadow-inner border border-slate-100 text-blue-600`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-950 mb-4">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed font-medium">{feature.desc}</p>
                
                <AnimatePresence>
                  {hoveredId === feature.id && (
                    <motion.div 
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className={`absolute inset-0 -z-10 blur-xl ${feature.border.replace('border', 'bg').replace('hover:', '')}/10`}
                    />
                  )}
                </AnimatePresence>
              </motion.div>
            </Link>
          ))}
        </motion.div>
      </section>

      {/* --- The "Kernel Room" Algorithm Vibe --- */}
      <section className="py-32 px-6 bg-slate-950 text-white rounded-[3rem] mx-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center relative z-10">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-5xl font-black mb-8 tracking-tighter text-white">CSP Solver Stack Kernel</h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed font-medium">
              We implemented a formal **Constraint Satisfaction Problem (CSP)** algorithm. It mathematically weights hard constraints (classes) against soft constraints to find the "least-bad" alternative instantly.
            </p>
            <div className="grid grid-cols-2 gap-5">
              {['Backtracking Search', 'Forward Checking', 'Least-Bad Handling', 'Timezone Utility'].map((tech) => (
                <div key={tech} className="flex items-center gap-3 bg-slate-800 p-4 rounded-xl border border-slate-700">
                  <CheckCircle2 className="text-emerald-400" size={20} />
                  <span className="font-mono text-sm">{tech}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 50 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1 }}
            className="relative p-8 bg-black rounded-3xl border border-slate-800 shadow-[0_0_60px_rgba(110,231,183,0.1)] font-mono text-sm text-emerald-300"
          >
            <div className="absolute top-4 right-4 flex gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
              <div className="w-3 h-3 rounded-full bg-slate-700" />
            </div>
            <pre className="leading-relaxed overflow-x-auto pt-6">
{`// CSP Kernel Score v1.1
[Data] Ingesting 5 Calendars...
[HardCon] Class clash @ 10:00 (U1)
[SoftCon] Morning Preference (U3,U4)
[Scoring] Slot 18:00 (Evening Vibe)
-------------------------------
>> Optimal 2hr Window Found! 
>> Friday 18:00 (Evening Match)
[Engine] Latency: 44ms`}
            </pre>
          </motion.div>
        </div>
      </section>

      {/* --- Simple Unique Footer --- */}
      <footer className="py-24 px-6 text-center bg-white mt-16 relative">
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-emerald-100/30 blur-[100px] rounded-full" />
        <p className="text-sm font-bold tracking-widest uppercase text-slate-400 mb-2">Developed by Students for Students</p>
        <p className="text-xl font-black text-slate-900 mb-6">Part of the KSMH Meta Hub</p>
        <p className="text-slate-500 font-medium">© 2026 Kernel Stack Meta Hub. Built at PIEMR, Indore.</p>
      </footer>
    </div>
  );
}