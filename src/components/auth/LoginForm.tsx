// src/components/auth/LoginForm.tsx
import React from 'react';
import { Button } from '../ui/Button';

export const LoginForm = () => {
  return (
    <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg border border-gray-100">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900">Welcome Back</h2>
        <p className="mt-2 text-gray-600">Sign in to sync your study schedule</p>
      </div>
      
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">College Email</label>
          <input 
            type="email" 
            className="w-full px-4 py-2 mt-1 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="51111... @piemr.edu.in"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700">Password</label>
          <input 
            type="password" 
            className="w-full px-4 py-2 mt-1 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <Button className="w-full py-3" variant="primary">
          Sign In
        </Button>
      </form>

      <div className="relative flex items-center justify-center py-4">
        <span className="absolute px-3 bg-white text-gray-400 text-sm">OR</span>
        <div className="w-full border-t border-gray-200"></div>
      </div>

      <Button className="w-full flex items-center justify-center gap-2" variant="outline">
        <img src="/icons/google.svg" alt="Google" className="w-5 h-5" />
        Continue with Google
      </Button>
    </div>
  );
};