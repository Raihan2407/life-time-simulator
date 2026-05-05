import React from 'react';
import { motion } from 'motion/react';
import { Goal } from '../types';
import { cn } from '../lib/utils';
import { Sparkles, CheckCircle2, Circle } from 'lucide-react';

interface TimelineViewProps {
  goals: Goal[];
  layout: 'horizontal' | 'vertical';
  currentAge: number;
}

export const TimelineView: React.FC<TimelineViewProps> = ({ goals = [], layout = 'vertical', currentAge = 20 }) => {
  const safeGoals = Array.isArray(goals) ? goals : [];
  const sortedGoals = [...safeGoals].sort((a, b) => (a.targetAge || 0) - (b.targetAge || 0));

  if (sortedGoals.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-20 text-gray-500 bg-white/5 rounded-[2.5rem] border border-white/10 backdrop-blur-xl text-center w-full shadow-2xl shadow-black/50">
        <Sparkles size={48} className="mb-4 opacity-30 text-blue-400" />
        <p className="text-lg font-medium text-gray-300 mb-2">Your future is a blank canvas.</p>
        <p className="text-sm text-gray-500">Start by adding your first life goal.</p>
      </div>
    );
  }

  return (
    <div className={cn(
      "relative pb-10 w-full",
      layout === 'vertical' ? "flex flex-col items-center" : "min-h-[500px] flex items-center justify-start overflow-x-auto px-12"
    )}>
      {/* Background Line with Animation */}
      <motion.div 
        initial={layout === 'vertical' ? { height: 0 } : { width: 0 }}
        animate={layout === 'vertical' ? { height: '100%' } : { width: '100%' }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className={cn(
          "absolute bg-gradient-to-b from-blue-500/30 via-purple-500/30 to-blue-500/30 rounded-full",
          layout === 'vertical' 
            ? "w-0.5 left-1/2 -translate-x-1/2 top-0" 
            : "h-0.5 left-0 top-1/2 -translate-y-1/2 min-w-full"
        )} 
      />

      <div className={cn(
        "relative flex w-full",
        layout === 'vertical' ? "flex-col gap-24 py-12" : "flex-row gap-20"
      )}>
        {sortedGoals.map((goal, index) => (
          <motion.div
            key={goal.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className={cn(
              "relative flex items-center",
              layout === 'vertical' ? "w-full" : "flex-col"
            )}
          >
            {/* Timeline Marker */}
            <div className={cn(
              "absolute z-10 w-6 h-6 rounded-full border-4 bg-gray-950 transition-all duration-700 shadow-sm",
              goal.status === 'achieved' ? "border-green-400 scale-110 shadow-[0_0_15px_rgba(74,222,128,0.5)]" : "border-gray-700",
              layout === 'vertical' ? "left-1/2 -translate-x-1/2" : "top-1/2 -translate-y-1/2"
            )}>
              {goal.status === 'achieved' && (
                <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-20" />
              )}
            </div>

            {/* Age Label */}
            <div className={cn(
              "absolute z-20 font-mono text-[9px] font-black uppercase tracking-widest bg-gray-800 text-gray-200 px-2 py-1 rounded-md shadow-lg border border-gray-700",
              layout === 'vertical' 
                ? "left-1/2 -translate-x-1/2 -translate-y-8" 
                : "top-1/2 -translate-y-1/2 -translate-x-12"
            )}>
              Age {goal.targetAge}
            </div>

            {/* Card Content */}
            <motion.div 
              whileHover={{ y: -5, scale: 1.02 }}
              className={cn(
                "bg-white/5 backdrop-blur-md p-6 rounded-3xl border border-white/10 shadow-xl shadow-black/50 w-[320px] transition-all group relative",
                layout === 'vertical' ? (index % 2 === 0 ? "ml-auto mr-[10%]" : "mr-auto ml-[10%]") : "",
                layout === 'horizontal' ? (index % 2 === 0 ? "mt-56" : "mb-56") : ""
              )}
            >
              {/* Connector line from card to marker (Vertical only) */}
              {layout === 'vertical' && (
                <div className={cn(
                  "absolute top-1/2 -translate-y-1/2 w-8 h-px bg-white/10",
                  index % 2 === 0 ? "-left-8" : "-right-8"
                )} />
              )}

              <div className="flex items-start justify-between gap-4 mb-4">
                <h4 className={cn("font-extrabold text-lg leading-tight", goal.status === 'achieved' ? "text-gray-400 line-through" : "text-gray-100")}>
                  {goal.title}
                </h4>
                <div className={cn(
                  "flex-shrink-0 p-1.5 rounded-full transition-colors",
                  goal.status === 'achieved' ? "bg-green-500/10 text-green-400" : "bg-white/5 text-gray-500"
                )}>
                  {goal.status === 'achieved' ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                </div>
              </div>

              {goal.aiInsight && (
                <div className="relative group/insight bg-blue-500/10 rounded-2xl p-4 border border-blue-500/20">
                  <div className="flex items-center gap-1.5 text-blue-400 mb-2">
                    <Sparkles size={14} className="animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-blue-300">Mentor Guidance</span>
                  </div>
                  <p className="text-xs text-blue-100/70 leading-relaxed font-medium">
                    {goal.aiInsight}
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
