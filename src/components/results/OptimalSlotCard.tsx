// src/components/results/OptimalSlotCard.tsx
import { Star, Zap, Users, Share2 } from 'lucide-react';
import { Card } from '../ui/Card';

export const OptimalSlotCard = ({ time, date, score }: { time: string, date: string, score: number }) => {
  return (
    <Card className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white border-none relative overflow-hidden">
      <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
      
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
            <Zap size={12} fill="white" /> CSP Optimal Match
          </div>
          <div className="text-4xl font-black">{score}%</div>
        </div>

        <h2 className="text-3xl font-bold mb-2">{date}</h2>
        <p className="text-blue-100 text-xl font-medium mb-8">{time}</p>

        <div className="flex items-center justify-between pt-6 border-t border-white/10">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-blue-600 bg-slate-200" />
            ))}
          </div>
          <button className="p-3 bg-white text-blue-600 rounded-xl hover:bg-blue-50 transition-colors">
            <Share2 size={20} />
          </button>
        </div>
      </div>
    </Card>
  );
};