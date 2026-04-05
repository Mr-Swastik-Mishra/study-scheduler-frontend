"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, CloudSun, Moon, Star, Save, Zap } from 'lucide-react';
import { Card } from '../../components/ui/Card'; // Fixed relative path
import { saveUserPreferences } from '../../services/preferenceService'; // Fixed relative path

const vibes = [
  { id: 'morning', title: 'Early Bird', icon: <Sun />, time: '6:00 AM - 11:00 AM', color: 'text-orange-400' },
  { id: 'afternoon', title: 'Day Seeker', icon: <CloudSun />, time: '12:00 PM - 5:00 PM', color: 'text-blue-400' },
  { id: 'evening', title: 'Night Owl', icon: <Moon />, time: '6:00 PM - 12:00 AM', color: 'text-indigo-400' },
];

export default function PreferencesPage() {
  const [selectedVibe, setSelectedVibe] = useState('afternoon');
  const [weight, setWeight] = useState(5);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await saveUserPreferences(selectedVibe, weight);
      alert("Preferences saved and synced with CSP Engine!");
    } catch (error) {
      console.error("Failed to save preferences:", error);
      alert("Error saving preferences. Please check your connection.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12 p-8">
      <header className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest border border-blue-100">
          <Zap size={12} className="fill-blue-600" /> Personal Weights
        </div>
        <h1 className="text-5xl font-[1000] tracking-tighter text-slate-950 leading-none">
          Study <span className="text-blue-600">Preferences.</span>
        </h1>
        <p className="text-slate-500 font-medium max-w-xl">
          Personalize your profile to help the CSP Kernel calculate the mathematically optimal window for your energy levels.
        </p>
      </header>

      {/* Vibe Selection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {vibes.map((vibe) => (
          <div key={vibe.id} onClick={() => setSelectedVibe(vibe.id)} className="cursor-pointer">
            <Card className={`relative overflow-hidden border-2 transition-all duration-300 ${
              selectedVibe === vibe.id ? 'border-blue-600 bg-blue-50/30 scale-105' : 'border-slate-100 hover:border-blue-200'
            }`}>
              {selectedVibe === vibe.id && (
                <div className="absolute top-4 right-4 text-blue-600">
                  <Star size={20} fill="currentColor" />
                </div>
              )}
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors ${
                selectedVibe === vibe.id ? 'bg-blue-600 text-white' : 'bg-slate-50 text-slate-400'
              }`}>
                {React.cloneElement(vibe.icon as React.ReactElement, { size: 28 })}
              </div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">{vibe.title}</h3>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">{vibe.time}</p>
            </Card>
          </div>
        ))}
      </div>

      {/* Importance Slider Section */}
      <div className="space-y-6">
        <h3 className="text-2xl font-black tracking-tight flex items-center gap-3">
           Priority Weight
        </h3>
        <Card className="bg-slate-50/50 border-dashed border-slate-200">
          <div className="flex justify-between items-end mb-8">
            <div>
              <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Intensity Level</p>
              <p className="text-xs text-slate-400">How strictly should the engine follow this preference?</p>
            </div>
            <span className="text-4xl font-black text-blue-600">{weight}<span className="text-lg text-slate-300">/10</span></span>
          </div>
          <input 
            type="range" min="1" max="10" value={weight} 
            onChange={(e) => setWeight(parseInt(e.target.value))}
            className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between mt-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <span>Flexible</span>
            <span>Critical</span>
          </div>
        </Card>
      </div>

      {/* Save Action */}
      <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm text-slate-400 font-medium italic text-center md:text-left">
          Changes are synced across the KSMH Core group instantly.
        </p>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="w-full md:w-auto flex items-center justify-center gap-3 px-12 py-5 bg-blue-600 text-white rounded-[2rem] font-black text-lg shadow-[0_20px_50px_rgba(37,99,235,0.3)] hover:bg-blue-700 disabled:opacity-50 transition-all active:scale-95"
        >
          {isSaving ? "Syncing Logic..." : <><Save size={22} /> Save Preferences</>}
        </button>
      </div>
    </div>
  );
}