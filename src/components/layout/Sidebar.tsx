"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Calendar, BrainCircuit, Settings, LogOut, Zap } from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();

  return (
    /* Key Changes:
      1. sticky top-0: Keeps it at the top of the viewport.
      2. h-screen: Ensures it takes the full height of your G15 display.
      3. flex-shrink-0: Prevents the sidebar from getting squashed.
    */
    <aside className="w-72 h-screen sticky top-0 flex-shrink-0 bg-white border-r border-slate-100 p-8 flex flex-col z-40">
      
      {/* Brand Section */}
      <div className="flex items-center gap-3 mb-12">
        <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
          <Zap className="text-white fill-white" size={20} />
        </div>
        <span className="text-2xl font-[1000] tracking-tighter text-slate-950">StudySync</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-3">
        <SidebarLink href="/dashboard" icon={<LayoutDashboard size={20} />} label="Dashboard" active={pathname === '/dashboard'} />
        <SidebarLink href="/scheduler" icon={<BrainCircuit size={20} />} label="Scheduler" active={pathname === '/scheduler'} />
        <SidebarLink href="/calendar" icon={<Calendar size={20} />} label="Calendar" active={pathname === '/calendar'} />
        <SidebarLink href="/config" icon={<Settings size={20} />} label="CSP Config" active={pathname === '/config'} />
        <SidebarLink href="/preferences" icon={<Settings size={20} />} label="Preferences" active={pathname === '/preferences'} />
      </nav>

      {/* User / Logout Section */}
      <div className="pt-8 border-t border-slate-50 mt-auto">
        <button className="flex items-center gap-3 p-4 w-full text-slate-400 hover:text-red-500 font-bold transition-colors group">
          <div className="p-2 rounded-lg group-hover:bg-red-50 transition-colors">
            <LogOut size={20} />
          </div>
          Logout
        </button>
      </div>
    </aside>
  );
}

function SidebarLink({ href, icon, label, active }: any) {
  return (
    <Link 
      href={href} 
      className={`flex items-center gap-4 p-4 rounded-2xl font-bold transition-all duration-300 ${
        active 
          ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30 scale-[1.02]' 
          : 'text-slate-400 hover:bg-slate-50 hover:text-slate-900'
      }`}
    >
      {icon}
      <span className="tracking-tight">{label}</span>
    </Link>
  );
}