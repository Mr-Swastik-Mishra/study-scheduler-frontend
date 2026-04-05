"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Flame, Clock, CheckCircle2, Target, Calendar, 
  Plus, ChevronRight, BookOpen, Search, Bell
} from 'lucide-react';
import { Card } from "../../components/ui/Card";

export default function Dashboard() {
  return (
    <div className="max-w-[1600px] mx-auto space-y-8 p-6 bg-white min-h-screen">
      
      {/* --- TOP NAV / HEADER --- */}
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em]">Friday, 3 April 2026</h2>
          <h1 className="text-4xl font-[1000] tracking-tighter text-slate-950 mt-1">
            Your study <span className="text-blue-600 italic">overview</span>
          </h1>
        </div>
        <div className="flex gap-4 items-center">
          <div className="relative group hidden md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              placeholder="Search subjects, events..." 
              className="pl-12 pr-6 py-3 bg-slate-50 border border-slate-100 rounded-2xl w-64 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none" 
            />
          </div>
          <button className="p-3 bg-slate-50 border border-slate-100 rounded-2xl text-slate-600 hover:bg-white transition-all">
            <Bell size={20} />
          </button>
        </div>
      </header>

      {/* --- STATS ROW --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard icon={<Flame className="text-orange-500" />} label="Study Streak" value="12" subValue="+3 this week" unit="days in a row" />
        <StatsCard icon={<Clock className="text-blue-500" />} label="Hours This Week" value="23.5" subValue="78% complete" unit="of 30h target" />
        <StatsCard icon={<CheckCircle2 className="text-emerald-500" />} label="Sessions Done" value="8" subValue="2 missed" unit="this week" />
        <StatsCard icon={<Target className="text-purple-500" />} label="Avg Focus Score" value="87" subValue="+5 vs last week" unit="out of 100" />
      </div>

      {/* --- MAIN GRID --- */}
      <div className="grid lg:grid-cols-[1fr_380px] gap-8">
        
        {/* LEFT COLUMN: SCHEDULE & PROGRESS */}
        <div className="space-y-8">
          <Card className="p-0 overflow-hidden border-slate-100 shadow-sm">
            <div className="p-8 flex justify-between items-center border-b border-slate-50">
              <h3 className="text-xl font-black flex items-center gap-3">
                <Calendar className="text-blue-600" size={22} /> Today's Schedule
              </h3>
              <button className="text-blue-600 font-bold text-sm flex items-center gap-1 hover:underline">
                View Scheduler <ChevronRight size={16} />
              </button>
            </div>
            <div className="p-4 space-y-3">
              <ScheduleItem time="08:00 - 09:30" subject="Mathematics" topic="Calculated Integration by Parts" color="bg-orange-500" duration="1h 30m" status="done" />
              <ScheduleItem time="10:00 - 11:00" subject="Computer Science" topic="Data Structures — Trees & Graphs" color="bg-blue-500" duration="1h" status="active" />
              <ScheduleItem time="14:00 - 15:30" subject="Physics" topic="Electromagnetism — Maxwell's Equations" color="bg-purple-500" duration="1h 30m" />
            </div>
          </Card>

          <Card className="p-8">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-black">Subject Progress</h3>
              <button className="text-slate-400 font-bold text-sm hover:text-blue-600 transition-colors">View All</button>
            </div>
            <div className="space-y-8">
              <ProgressItem label="Mathematics" percent={74} color="bg-orange-400" />
              <ProgressItem label="Computer Science" percent={91} color="bg-blue-400" />
              <ProgressItem label="Physics" percent={58} color="bg-purple-400" />
            </div>
          </Card>
        </div>

        {/* RIGHT COLUMN: CALENDAR & TASKS */}
        {/* --- RIGHT COLUMN: CALENDAR & TASKS --- */}
<aside className="space-y-8">
  {/* Calendar Card */}
  <Card className="p-8 bg-slate-50/50 border-none">
     <div className="flex justify-between items-center mb-6">
        <h3 className="font-black text-lg">April 2026</h3>
        <div className="flex gap-2">
           <button className="p-2 bg-white rounded-lg border border-slate-100"><ChevronRight size={14} className="rotate-180"/></button>
           <button className="p-2 bg-white rounded-lg border border-slate-100"><ChevronRight size={14}/></button>
        </div>
     </div>
     <div className="grid grid-cols-7 gap-2 text-center">
        {['M','T','W','T','F','S','S'].map(d => <span key={d} className="text-[10px] font-black text-slate-300">{d}</span>)}
        {Array.from({length: 30}).map((_, i) => (
          <div key={i} className={`py-2 text-sm font-bold rounded-lg ${i+1 === 3 ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-600'}`}>
            {i+1}
          </div>
        ))}
     </div>
  </Card>

  {/* Tasks Card - MOVED INSIDE THE ASIDE TAG */}
  <Card className="p-8">
    <div className="flex justify-between items-center mb-6">
      <h3 className="text-xl font-black">Upcoming Tasks</h3>
      <button className="flex items-center gap-1 text-blue-600 font-bold text-sm">
        <Plus size={16}/> Add Task
      </button>
    </div>
    <div className="space-y-4">
      <TaskItem title="Implement Binary Search Tree" tag="CS" date="Today" checked={false} />
      <TaskItem title="Review Maxwell's Equations" tag="Physics" date="Tomorrow" checked={false} />
    </div>
  </Card>
</aside>
      </div>
    </div>
  );
}

// Sub-components for cleaner structure
function StatsCard({ icon, label, value, subValue, unit }: any) {
  return (
    <Card className="p-6 border-slate-100">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-slate-50 rounded-2xl">{icon}</div>
        <div className="text-[10px] font-black text-emerald-500 uppercase bg-emerald-50 px-2 py-1 rounded-lg">{subValue}</div>
      </div>
      <div className="space-y-1">
        <h4 className="text-3xl font-black text-slate-900">{value}</h4>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{unit}</p>
        <p className="text-[10px] text-slate-400 font-medium pt-2">{label}</p>
      </div>
    </Card>
  );
}

function ScheduleItem({ time, subject, topic, color, duration, status }: any) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/50 hover:bg-white border border-transparent hover:border-slate-100 transition-all group">
      <div className={`w-1 h-12 rounded-full ${color}`} />
      <div className="flex-1">
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-black text-slate-400">{time}</span>
          <span className="text-[10px] font-bold text-slate-400 bg-white px-2 py-0.5 rounded-full border border-slate-100">{duration}</span>
        </div>
        <h4 className="font-bold text-slate-900">{subject}</h4>
        <p className="text-xs text-slate-500">{topic}</p>
      </div>
      {status === 'done' && <CheckCircle2 className="text-emerald-500" size={18} />}
      {status === 'active' && <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity }} className="w-2 h-2 rounded-full bg-blue-600" />}
    </div>
  );
}

function ProgressItem({ label, percent, color }: any) {
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-end">
        <span className="font-bold text-slate-900">{label}</span>
        <span className="text-sm font-black text-slate-400">{percent}%</span>
      </div>
      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }} 
          whileInView={{ width: `${percent}%` }}
          className={`h-full ${color}`} 
        />
      </div>
    </div>
  );
}

function TaskItem({ title, tag, date, checked }: any) {
  return (
    <div className="flex items-start gap-4 p-4 bg-slate-50/50 rounded-2xl group border border-transparent hover:border-slate-100 transition-all">
      <input type="checkbox" className="mt-1 w-5 h-5 rounded-lg border-slate-200 accent-blue-600" defaultChecked={checked} />
      <div className="flex-1">
        <h4 className={`text-sm font-bold text-slate-900 ${checked ? 'line-through text-slate-400' : ''}`}>{title}</h4>
        <div className="flex items-center gap-3 mt-2">
          <span className="text-[10px] font-black px-2 py-0.5 bg-white border border-slate-100 rounded text-slate-400">{tag}</span>
          <span className="text-[10px] font-bold text-slate-300 uppercase">{date}</span>
        </div>
      </div>
    </div>
  );
}