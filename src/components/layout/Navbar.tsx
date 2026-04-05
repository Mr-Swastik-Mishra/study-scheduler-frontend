"use client";
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Zap, Menu, X } from 'lucide-react';

export const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-[100] p-6 pointer-events-none">
      <motion.div 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-7xl mx-auto bg-white/70 backdrop-blur-xl border border-white/50 rounded-3xl p-4 flex justify-between items-center shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] pointer-events-auto"
      >
        {/* --- Logo: Links to Home --- */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
            <Zap className="text-white fill-white" size={20} />
          </div>
          <span className="text-2xl font-[1000] tracking-tighter text-slate-950">StudySync</span>
        </Link>

        {/* --- Navigation Links --- */}
        <div className="hidden md:flex gap-8 items-center text-sm font-bold text-slate-600 uppercase tracking-widest">
          <Link href="/" className="hover:text-blue-600 transition">Home</Link>
          <Link href="/solver" className="hover:text-blue-600 transition">Solver</Link>
          <Link href="/logic" className="hover:text-blue-600 transition">Math</Link>
          
          

          <Link href="/auth/login" className="bg-slate-950 hover:bg-blue-600 text-white px-6 py-2.5 rounded-xl transition-all active:scale-95 text-[10px] font-black tracking-[0.2em]">
            GET STARTED
          </Link>
        </div>

        {/* Mobile Menu Icon (Visual Only for now) */}
        <div className="md:hidden text-slate-900">
          <Menu size={24} />
        </div>
      </motion.div>
    </nav>
  );
};