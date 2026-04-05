"use client";
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const HOURS = Array.from({ length: 12 }, (_, i) => i + 8); // 8 AM to 8 PM

export const AvailabilityChart = () => {
  // Initialize with null to ensure Server and Client match on first pass
  const [data, setData] = useState<number[][] | null>(null);

  useEffect(() => {
    // This only runs on the client after the component is mounted
    const mockData = Array.from({ length: 7 }, () => 
      Array.from({ length: 12 }, () => Math.floor(Math.random() * 6))
    );
    setData(mockData);
  }, []);

  // Show a loading skeleton or empty container while waiting for client-side data
  if (!data) {
    return <div className="h-[500px] w-full bg-slate-50 animate-pulse rounded-[2.5rem]" />;
  }

  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h3 className="text-2xl font-black text-slate-950">Group Pulse</h3>
          <p className="text-slate-500 font-medium text-sm">Conflict intensity across 5 synced calendars.</p>
        </div>
        <div className="flex gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
          <span>Free</span>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className={`w-3 h-3 rounded-sm bg-blue-600`} style={{ opacity: i * 0.2 }} />
            ))}
          </div>
          <span>Busy</span>
        </div>
      </div>

      <div className="grid grid-cols-[auto_1fr] gap-4">
        {/* Y-Axis: Hours */}
        <div className="flex flex-col justify-between py-2 text-[10px] font-bold text-slate-400">
          {HOURS.map(h => <span key={h}>{h}:00</span>)}
        </div>

        {/* Heatmap Grid */}
        <div className="grid grid-cols-7 gap-2">
          {data.map((day, dIdx) => (
            <div key={dIdx} className="space-y-2">
              <span className="block text-center text-xs font-black text-slate-900 mb-2">{DAYS[dIdx]}</span>
              {day.map((intensity, hIdx) => (
                <motion.div
                  key={hIdx}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: (dIdx * hIdx) * 0.005 }}
                  whileHover={{ scale: 1.1, zIndex: 10 }}
                  className="h-10 rounded-lg border border-white shadow-sm cursor-help relative group"
                  style={{ 
                    backgroundColor: intensity === 0 ? '#f1f5f9' : '#2563eb',
                    opacity: intensity === 0 ? 1 : intensity * 0.2
                  }}
                >
                  {/* Hover Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    {intensity} students busy
                  </div>
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};