"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, Filter, Download } from 'lucide-react';
import { AvailabilityChart } from "../../components/scheduler/AvailabilityChart";

export default function GlobalCalendarPage() {
  return (
    <div className="space-y-8 p-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-[1000] tracking-tighter text-slate-950">Global Calendar</h1>
          <p className="text-slate-500 font-medium">Unified view of all 5 synced PIEMR nodes.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-slate-200 transition-all">
            <Filter size={16} /> Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:shadow-lg transition-all">
            <Download size={16} /> Export
          </button>
        </div>
      </header>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <AvailabilityChart />
      </motion.div>
    </div>
  );
}