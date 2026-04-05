"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, Calendar, Clock, CheckCircle2, 
  AlertCircle, ChevronLeft, ChevronRight, Search, Bell 
} from 'lucide-react';
import { Card } from "../../components/ui/Card";

const DAYS = ['MON 31', 'TUE 1', 'WED 2', 'THU 3', 'FRI 4'];
const HOURS = Array.from({ length: 12 }, (_, i) => i + 8); // 8 AM to 7 PM

export default function SmartScheduler() {
  return (
    <div className="max-w-[1600px] mx-auto space-y-8 p-8 bg-white min-h-screen">
      
      {/* --- HEADER --- */}
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-[1000] tracking-tighter text-slate-950">
            Smart <span className="text-blue-600 italic">Scheduler</span>
          </h1>
          <p className="text-sm font-medium text-slate-500 mt-1">
            AI-powered slot recommendations based on your calendar & energy levels.
          </p>
        </div>
        <div className="flex gap-4">
           <div className="relative group hidden md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              placeholder="Search subjects, events..." 
              className="pl-12 pr-6 py-3 bg-slate-50 border border-slate-100 rounded-2xl w-64 outline-none focus:ring-4 focus:ring-blue-500/10 transition-all" 
            />
          </div>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-2xl font-black text-sm flex items-center gap-2 shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all">
            <Sparkles size={18} className="fill-white" /> Run AI Scheduler
          </button>
        </div>
      </header>

      {/* --- MAIN GRID --- */}
      <div className="grid lg:grid-cols-[1fr_400px] gap-8">
        
        {/* LEFT: WEEKLY CALENDAR GRID */}
        <Card className="p-8 overflow-hidden border-slate-100">
          <div className="grid grid-cols-[60px_1fr_1fr_1fr_1fr_1fr] gap-4">
            <div /> {/* Top-left empty spacer */}
            {DAYS.map(day => (
              <div key={day} className="text-center pb-6 border-b border-slate-50">
                <span className="text-[10px] font-black text-slate-400 tracking-widest block mb-1">
                  {day.split(' ')[0]}
                </span>
                <span className="text-xl font-black text-slate-900">{day.split(' ')[1]}</span>
              </div>
            ))}

            {/* Time Rows */}
            {HOURS.map(hour => (
              <React.Fragment key={hour}>
                <div className="text-[10px] font-bold text-slate-300 py-4 border-t border-slate-50">
                  {hour < 10 ? `0${hour}:00` : `${hour}:00`}
                </div>
                {/* Visual Placeholder for Blocks */}
                <div className="col-span-5 grid grid-cols-5 gap-4 relative border-t border-slate-50">
                  {hour === 8 && <ScheduleBlock col={1} span={1.5} label="Math" color="bg-orange-100 text-orange-700 border-orange-200" />}
                  {hour === 9 && <ScheduleBlock col={3} span={1.5} label="CS Lab" color="bg-emerald-100 text-emerald-700 border-emerald-200" />}
                  {hour === 10 && <ScheduleBlock col={1} span={1} label="CS Study" color="bg-blue-100 text-blue-700 border-blue-200" />}
                </div>
              </React.Fragment>
            ))}
          </div>
        </Card>

        {/* RIGHT: AI INSIGHTS SIDEBAR */}
        <aside className="space-y-6">
          
          {/* AI SUGGESTIONS */}
          <Card className="bg-slate-950 text-white border-none p-8 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10"><Sparkles size={80} /></div>
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-[9px] font-black uppercase tracking-widest mb-6 border border-blue-500/30">
               <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" /> AI Suggestion
             </div>
             <h3 className="text-xl font-black mb-2 leading-tight">Optimal study windows found</h3>
             <p className="text-xs text-slate-400 mb-8 leading-relaxed">Based on your calendar gaps and historical focus patterns, here are your best slots.</p>
             
             <div className="space-y-3 mb-8">
               <SlotResult time="08:00-10:00" date="Thu, Apr 3" score={96} best />
               <SlotResult time="09:00-11:00" date="Fri, Apr 4" score={81} />
               <SlotResult time="14:00-16:00" date="Wed, Apr 2" score={74} />
             </div>

             <button className="w-full py-4 bg-blue-600 text-white rounded-xl font-black text-sm hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/30">
               Book Best Slot
             </button>
          </Card>

          {/* CONFLICT CHECK */}
          <Card className="p-8 border-slate-100 space-y-6">
             <h4 className="font-black text-slate-900 tracking-tight flex justify-between">
               Conflict Check 
               <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Live</span>
             </h4>
             <div className="space-y-3">
               <ConflictItem type="free" title="Thu 08:00-10:00 is free" sub="No conflicts detected" />
               <ConflictItem type="alert" title="Wed 15:30 - Lecture" sub="Overlaps with suggested slot" />
             </div>
          </Card>

          {/* WEEKLY AVAILABILITY */}
          <Card className="p-8 border-slate-100">
             <h4 className="font-black text-slate-900 mb-6">Weekly Availability</h4>
             <div className="flex items-end justify-between h-24 gap-2">
                {[40, 30, 60, 70, 50, 90, 80].map((h, i) => (
                  <div key={i} className={`flex-1 rounded-md transition-all ${i > 4 ? 'bg-blue-600' : 'bg-slate-100 hover:bg-blue-100'}`} style={{ height: `${h}%` }} />
                ))}
             </div>
             <div className="flex justify-between mt-4 text-[10px] font-black text-slate-300">
                <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
             </div>
          </Card>

        </aside>
      </div>
    </div>
  );
}

// Sub-components
function ScheduleBlock({ col, span, label, color }: any) {
  return (
    <div 
      className={`absolute top-2 bottom-2 rounded-xl border p-3 flex flex-col justify-between font-bold text-[11px] ${color}`}
      style={{ gridColumnStart: col, width: 'calc(100% - 1rem)' }}
    >
      <span>{label}</span>
      <div className="flex justify-end opacity-40"><Clock size={12} /></div>
    </div>
  );
}

function SlotResult({ time, date, score, best }: any) {
  return (
    <div className={`p-4 rounded-xl flex items-center justify-between border ${best ? 'bg-blue-600/20 border-blue-500/50' : 'bg-white/5 border-white/10'}`}>
      <div>
        <div className="flex items-center gap-2">
          {best && <span className="px-2 py-0.5 bg-blue-600 rounded text-[8px] font-black uppercase">Best</span>}
          <span className="text-xs font-bold">{date} • {time}</span>
        </div>
      </div>
      <span className={`text-xs font-black ${best ? 'text-blue-400' : 'text-slate-500'}`}>{score}%</span>
    </div>
  );
}

function ConflictItem({ type, title, sub }: any) {
  const isFree = type === 'free';
  return (
    <div className={`p-4 rounded-xl flex gap-3 border ${isFree ? 'bg-emerald-50/50 border-emerald-100' : 'bg-red-50/50 border-red-100'}`}>
      {isFree ? <CheckCircle2 className="text-emerald-500 shrink-0" size={18} /> : <AlertCircle className="text-red-500 shrink-0" size={18} />}
      <div>
        <h5 className={`text-xs font-black ${isFree ? 'text-emerald-700' : 'text-red-700'}`}>{title}</h5>
        <p className="text-[10px] font-medium text-slate-400">{sub}</p>
      </div>
    </div>
  );
}