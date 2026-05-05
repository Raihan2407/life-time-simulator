import React from 'react';
import { Plus, Trash2, CheckCircle2, Circle, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Goal, UserStats } from '../types';
import { cn } from '../lib/utils';

interface GoalFormProps {
  user: UserStats;
  onUpdateUser: (user: UserStats) => void;
  onAddGoal: (goal: Omit<Goal, 'id' | 'aiInsight'>) => void;
  onDeleteGoal: (id: string) => void;
  onToggleGoal: (id: string) => void;
  goals: Goal[];
  isLoading: boolean;
}

export const GoalForm: React.FC<GoalFormProps> = ({ 
  user, 
  onUpdateUser, 
  onAddGoal, 
  onDeleteGoal, 
  onToggleGoal,
  goals,
  isLoading
}) => {
  const safeUser = user || { name: 'Visionary', currentAge: 20 };
  const [goalTitle, setGoalTitle] = React.useState('');
  const [targetAge, setTargetAge] = React.useState<number>((safeUser.currentAge || 20) + 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalTitle || !targetAge) return;
    onAddGoal({ 
      title: goalTitle, 
      targetAge: Number(targetAge), 
      status: 'pending' 
    });
    setGoalTitle('');
  };

  return (
    <div className="space-y-10 bg-white/5 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10 shadow-2xl shadow-black/50">
      <section>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-1.5 h-4 bg-blue-500 rounded-full" />
          <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">User Identity</h3>
        </div>
        <div className="grid grid-cols-1 gap-5">
          <div className="group">
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-400 transition-colors" size={16} />
              <input 
                type="text" 
                value={safeUser.name || ''} 
                onChange={(e) => onUpdateUser({ ...safeUser, name: e.target.value })}
                className="w-full pl-11 pr-4 py-3 bg-gray-900/50 border border-white/5 rounded-2xl focus:bg-gray-900 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/20 transition-all outline-none font-medium text-gray-100 placeholder:text-gray-600"
                placeholder="Your Name"
              />
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Current Age</label>
            <input 
              type="number" 
              value={safeUser.currentAge || ''} 
              onChange={(e) => onUpdateUser({ ...safeUser, currentAge: Number(e.target.value) })}
              className="w-full px-4 py-3 bg-gray-900/50 border border-white/5 rounded-2xl focus:bg-gray-900 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/20 transition-all outline-none font-medium text-gray-100 placeholder:text-gray-600"
              placeholder="Age"
            />
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-1.5 h-4 bg-purple-500 rounded-full" />
          <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">Add Milestone</h3>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col gap-3">
            <input 
              type="text" 
              value={goalTitle} 
              onChange={(e) => setGoalTitle(e.target.value)}
              className="w-full px-4 py-3 bg-gray-900/50 border border-white/5 rounded-2xl focus:bg-gray-900 focus:border-purple-500/50 focus:ring-4 focus:ring-purple-500/20 transition-all outline-none font-medium text-gray-100 placeholder:text-gray-600"
              placeholder="e.g. Graduate University"
            />
            <div className="flex gap-3">
              <input 
                type="number" 
                value={targetAge} 
                onChange={(e) => setTargetAge(Number(e.target.value))}
                className="w-full px-4 py-3 bg-gray-900/50 border border-white/5 rounded-2xl focus:bg-gray-900 focus:border-purple-500/50 focus:ring-4 focus:ring-purple-500/20 transition-all outline-none font-medium text-gray-100 placeholder:text-gray-600"
                placeholder="Target Age"
              />
              <button 
                type="submit"
                disabled={isLoading || !goalTitle}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-bold hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-2 min-w-[100px]"
              >
                {isLoading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Plus size={20} />}
                Add
              </button>
            </div>
          </div>
        </form>
      </section>

      {goals && goals.length > 0 && (
        <section>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1.5 h-4 bg-gray-700 rounded-full" />
            <h3 className="text-xs font-black uppercase tracking-widest text-gray-500">History</h3>
          </div>
          <div className="space-y-3">
            <AnimatePresence initial={false}>
              {[...(goals || [])].sort((a, b) => a.targetAge - b.targetAge).map((goal) => (
                <motion.div 
                  key={goal.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex items-center justify-between p-4 bg-gray-900/30 border border-white/5 rounded-2xl hover:border-white/20 hover:bg-white/5 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => onToggleGoal(goal.id)}
                      className="transition-transform active:scale-90"
                    >
                      {goal.status === 'achieved' ? <CheckCircle2 className="text-green-400 drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]" size={22} /> : <Circle className="text-gray-600 group-hover:text-blue-400 transition-colors" size={22} />}
                    </button>
                    <div>
                      <span className={cn("font-bold block text-sm leading-tight", goal.status === 'achieved' ? "line-through text-gray-500" : "text-gray-200")}>
                        {goal.title}
                      </span>
                      <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Age {goal.targetAge}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => onDeleteGoal(goal.id)}
                    className="p-2 text-gray-600 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={16} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>
      )}
    </div>
  );
};
