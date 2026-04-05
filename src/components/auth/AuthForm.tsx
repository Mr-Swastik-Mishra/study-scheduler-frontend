"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Zap, Globe } from 'lucide-react';
// Step 1: Import the router
import { useRouter } from 'next/navigation';

export const AuthForm = () => {
  const [isLogin, setIsLogin] = useState(true);
  // Step 2: Initialize the router
  const router = useRouter();

  // Step 3: Create a redirect handler
  const handleRedirect = () => {
    router.push('/dashboard');
  };

  return (
    <div className="perspective-2000 w-full flex justify-center items-center p-4">
      
      <motion.div 
        animate={{ 
          rotateY: isLogin ? 0 : -5,
          scale: isLogin ? 1 : 0.98
        }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        className="relative w-full max-w-[1000px] min-h-[600px] bg-white/90 backdrop-blur-2xl rounded-[3rem] 
                   shadow-[0_20px_50px_rgba(0,0,0,0.1),0_32px_64px_-16px_rgba(37,99,235,0.2)] 
                   flex border border-white/50 overflow-hidden transition-all duration-500"
      >
        
        {/* --- Animated Sliding Overlay --- */}
        <motion.div 
          initial={false}
          animate={{ 
            x: isLogin ? '100%' : '0%',
            rotateY: isLogin ? 0 : 5, 
            borderTopLeftRadius: isLogin ? "0rem" : "3rem",
            borderBottomLeftRadius: isLogin ? "0rem" : "3rem",
            borderTopRightRadius: isLogin ? "3rem" : "0rem",
            borderBottomRightRadius: isLogin ? "3rem" : "0rem",
          }}
          transition={{ type: "spring", stiffness: 80, damping: 15 }}
          className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 z-50 hidden md:flex flex-col items-center justify-center p-16 text-white text-center shadow-[10px_0_30px_rgba(0,0,0,0.15)]"
        >
          <motion.div 
            key={isLogin ? 'login-txt' : 'reg-txt'}
            initial={{ opacity: 0, scale: 0.8, rotateY: isLogin ? 20 : -20 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/30 shadow-xl">
              <Zap size={32} className="fill-white" />
            </div>
            <h2 className="text-5xl font-black tracking-tighter leading-none">
              {isLogin ? "Hello, User!" : "Welcome Back!"}
            </h2>
            <p className="text-blue-100 font-medium max-w-[280px] mx-auto leading-relaxed">
              {isLogin 
                ? "Join the next generation of student productivity at PIEMR." 
                : "Sync your group schedules and crush your academic goals."}
            </p>
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="group flex items-center gap-3 px-10 py-4 bg-white text-blue-700 rounded-2xl font-bold shadow-[0_10px_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_40px_rgba(255,255,255,0.6)] transition-all active:scale-95 mx-auto"
            >
              {isLogin ? "SIGN IN NOW" : "CREATE ACCOUNT"}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </motion.div>

        {/* --- Forms Container --- */}
        <div className="w-full flex relative min-h-full">
          
          {/* Sign Up Form */}
          <div className="w-full md:w-1/2 p-12 lg:p-20 flex flex-col justify-center bg-white/50">
            <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">Register</h2>
            <p className="text-slate-500 mb-10 font-medium italic">Part of the KSMH Stack</p>
            
            <div className="space-y-5">
              <InputGroup icon={<User size={18}/>} placeholder="Full Name" type="text" />
              <InputGroup icon={<Mail size={18}/>} placeholder="College Email" type="email" />
              <InputGroup icon={<Lock size={18}/>} placeholder="Password" type="password" />
              {/* Step 4: Add onClick handler to Get Started */}
              <button 
                onClick={handleRedirect}
                className="w-full py-5 bg-blue-600 text-white rounded-2xl font-bold shadow-[0_12px_24px_rgba(37,99,235,0.35)] hover:bg-blue-700 transition-all active:scale-[0.98]"
              >
                Get Started
              </button>
            </div>
          </div>

          {/* Sign In Form */}
          <div className="w-full md:w-1/2 p-12 lg:p-20 flex flex-col justify-center bg-white/50">
            <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">Welcome</h2>
            <p className="text-slate-500 mb-10 font-medium italic">Log in to your StudySync portal</p>
            
            <div className="space-y-5">
              <InputGroup icon={<Mail size={18}/>} placeholder="Email Address" type="email" />
              <InputGroup icon={<Lock size={18}/>} placeholder="Password" type="password" />
              <div className="flex justify-between items-center text-xs">
                <label className="flex items-center gap-2 font-bold text-slate-400 cursor-pointer">
                  <input type="checkbox" className="accent-blue-600 rounded" /> Remember Me
                </label>
                <span className="font-bold text-blue-600 cursor-pointer hover:underline">Forgot?</span>
              </div>
              {/* Step 5: Add onClick handler to Sign In */}
              <button 
                onClick={handleRedirect}
                className="w-full py-5 bg-blue-600 text-white rounded-2xl font-bold shadow-[0_12px_24px_rgba(37,99,235,0.35)] hover:bg-blue-700 transition-all active:scale-[0.98]"
              >
                Sign In
              </button>
              <div className="pt-6 flex flex-col gap-3">
                 <button className="w-full py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-600 text-sm flex items-center justify-center gap-3 hover:bg-slate-50 shadow-sm transition-all">
                   <Globe size={18} /> Continue with GitHub
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const InputGroup = ({ icon, ...props }: any) => (
  <div className="relative group">
    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
      {icon}
    </div>
    <input 
      {...props}
      className="w-full pl-14 pr-6 py-4 bg-slate-50/50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all text-slate-800 font-semibold placeholder:text-slate-400 shadow-[0_2px_4px_rgba(0,0,0,0.02)]"
    />
  </div>
);