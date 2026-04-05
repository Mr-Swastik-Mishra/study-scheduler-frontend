"use client";
import React from 'react';
import { AuthForm } from "../../../components/auth/AuthForm";

export default function RegisterPage() {
  return (
    /* Added background logic and flex-centering to match the Login page design */
    <div className="min-h-screen w-full flex items-center justify-center bg-[url('/bg-pattern.jpg')] bg-cover bg-center bg-no-repeat px-6 relative">
      {/* Subtle overlay for better contrast */}
      <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px] pointer-events-none" />
      
      <div className="relative z-10 w-full flex justify-center">
        <AuthForm />
      </div>
    </div>
  );
}