// src/components/ui/Card.tsx
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}

export const Card = ({ children, className, hoverable = true }: any) => {
  return (
    <div className={`
      bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-[2.5rem] p-8
      shadow-[0_8px_40px_rgba(0,0,0,0.02)]
      ${hoverable ? 'hover:shadow-[0_32px_64px_-16px_rgba(37,99,235,0.12)] hover:-translate-y-1.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]' : ''}
      ${className}
    `}>
      {children}
    </div>
  );
};