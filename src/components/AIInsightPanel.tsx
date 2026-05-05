import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, MessageCircle, AlertCircle } from 'lucide-react';
import { Goal } from '../types';

interface AIInsightPanelProps {
  summary: string;
  isLoading: boolean;
  onRefresh: () => void;
  goalsCount: number;
}

export const AIInsightPanel: React.FC<AIInsightPanelProps> = ({ summary = "", isLoading = false, onRefresh = () => {}, goalsCount = 0 }) => {
  return (
    <div className="bg-white/5 backdrop-blur-xl rounded-[2.5rem] p-10 text-white relative overflow-hidden group shadow-2xl shadow-blue-900/10 border border-white/10">
      {/* Decorative background sparks */}
      <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-all duration-1000 group-hover:rotate-12">
        <Sparkles size={160} />
      </div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-blue-500/20 p-2.5 rounded-2xl backdrop-blur-md border border-blue-500/30">
              <MessageCircle size={20} className="text-blue-400" />
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight leading-none mb-1">AI Mentorship</h2>
              <p className="text-[10px] font-black uppercase tracking-widest text-blue-400/60">Trajectory Analysis</p>
            </div>
          </div>
          {goalsCount > 0 && !isLoading && (
            <button 
              onClick={onRefresh}
              className="p-2 hover:bg-white/5 rounded-xl transition-colors text-gray-500 hover:text-white"
              title="Refresh Strategy"
            >
              <Sparkles size={16} />
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <div className="h-4 bg-white/5 rounded-full w-full animate-pulse" />
              <div className="h-4 bg-white/5 rounded-full w-5/6 animate-pulse" />
              <div className="h-4 bg-white/5 rounded-full w-4/6 animate-pulse" />
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              {goalsCount === 0 ? (
                <div className="flex flex-col items-center justify-center py-4 gap-4 text-gray-500 text-center">
                  <AlertCircle size={32} className="opacity-20" />
                  <p className="text-sm font-medium italic px-4 leading-relaxed">
                    "Your path is not yet written. Define your milestones to begin the analysis."
                  </p>
                </div>
              ) : (
                <p className="text-gray-300 leading-relaxed text-lg font-medium selection:bg-blue-500/30">
                  {summary || "Architecting your path based on your current vision..."}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-10 pt-6 border-t border-white/5 flex items-center justify-between">
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-6 h-6 rounded-full border-2 border-gray-900 bg-gray-800 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
              </div>
            ))}
          </div>
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">Live Simulation Active</p>
        </div>
      </div>
    </div>
  );
};
