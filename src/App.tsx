import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layout, Maximize2, Minimize2, Sparkles, User, Github } from 'lucide-react';
import { Goal, UserStats, TimelineData } from './types';
import { GoalForm } from './components/GoalForm';
import { TimelineView } from './components/TimelineView';
import { AIInsightPanel } from './components/AIInsightPanel';
import { ExportMenu } from './components/ExportMenu';
import { getGoalInsight, getGeneralMentorship } from './services/geminiService';
import { cn } from './lib/utils';

const DEFAULT_USER: UserStats = {
  name: 'Visionary',
  currentAge: 20
};

export default function App() {
  const [user, setUser] = useState<UserStats>(DEFAULT_USER);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [layout, setLayout] = useState<'horizontal' | 'vertical'>('vertical');
  const [generalSummary, setGeneralSummary] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('timeline_data');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setUser(data?.user || DEFAULT_USER);
        setGoals(data?.goals || []);
      } catch (err) {
        console.error("Failed to parse saved data", err);
        setUser(DEFAULT_USER);
        setGoals([]);
      }
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    const data: TimelineData = { user, goals };
    localStorage.setItem('timeline_data', JSON.stringify(data));
  }, [user, goals]);

  const handleAddGoal = async (newGoal: Omit<Goal, 'id' | 'aiInsight'>) => {
    setIsLoading(true);
    const id = crypto.randomUUID();
    
    // Optimistic add
    const tempGoal: Goal = { ...newGoal, id, aiInsight: 'Generating mentor insight...' };
    setGoals(prev => [...prev, tempGoal]);
    
    try {
      const insight = await getGoalInsight(newGoal.title, newGoal.targetAge, user);
      setGoals(prev => prev.map(g => g.id === id ? { ...g, aiInsight: insight } : g));
    } catch (err) {
      setGoals(prev => prev.map(g => g.id === id ? { ...g, aiInsight: "Keep pursuing your dreams!" } : g));
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteGoal = (id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  };

  const handleToggleGoal = (id: string) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, status: g.status === 'achieved' ? 'pending' : 'achieved' } : g));
  };

  const handleRefreshSummary = async () => {
    if (goals.length === 0) return;
    setIsSummaryLoading(true);
    const summary = await getGeneralMentorship(goals, user);
    setGeneralSummary(summary);
    setIsSummaryLoading(false);
  };

  useEffect(() => {
    if (goals.length > 0 && !generalSummary) {
      handleRefreshSummary();
    }
  }, [goals.length]);

  if (!user || !goals) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center font-sans">
        <div className="w-8 h-8 border-2 border-white/20 border-t-blue-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030712] text-gray-50 font-sans selection:bg-blue-500/30 selection:text-white overflow-hidden relative">
      {/* Background Glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20 relative z-10">
        
        {/* Hero Section */}
        <header className="mb-24 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8 shadow-2xl"
          >
            <Sparkles size={14} className="text-blue-400" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-blue-300">Powered by AI Mentor</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-7xl font-black tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60"
          >
            Design Your Future <br /><span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">Timeline.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl text-gray-400 leading-relaxed mb-10 max-w-2xl mx-auto font-medium"
          >
            Visualize your life goals with clarity and direction. Architect your future journey with a supportive AI mentor guiding your every milestone.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button 
              onClick={() => document.getElementById('planner-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-white text-gray-950 rounded-2xl font-bold hover:scale-[1.02] hover:bg-gray-100 transition-all shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]"
            >
              Start Planning
            </button>
            <ExportMenu elementId="timeline-export-target" filename="my-life-timeline" />
          </motion.div>
        </header>

        {/* Main Content Grid */}
        <div id="planner-section" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Form and Mentorship */}
          <div className="lg:col-span-4 space-y-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <GoalForm 
                user={user || DEFAULT_USER}
                onUpdateUser={setUser}
                onAddGoal={handleAddGoal}
                onDeleteGoal={handleDeleteGoal}
                onToggleGoal={handleToggleGoal}
                goals={goals}
                isLoading={isLoading}
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <AIInsightPanel 
                summary={generalSummary}
                isLoading={isSummaryLoading}
                onRefresh={handleRefreshSummary}
                goalsCount={goals?.length || 0}
              />
            </motion.div>
          </div>

          {/* Right Column: Timeline Visualization */}
          <div className="lg:col-span-8 flex flex-col space-y-6">
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-6 bg-blue-500 rounded-full" />
                <h2 className="text-sm font-bold uppercase tracking-widest text-gray-500">Growth View</h2>
              </div>
              <div className="flex bg-white/5 backdrop-blur-md p-1.5 rounded-2xl border border-white/10 shadow-sm focus-within:ring-2 focus-within:ring-white/20">
                <button 
                  onClick={() => setLayout('vertical')}
                  className={cn(
                    "px-4 py-2 rounded-xl transition-all flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider",
                    layout === 'vertical' ? "bg-white text-gray-950 shadow-lg" : "text-gray-400 hover:text-white"
                  )}
                >
                  <Minimize2 size={14} />
                  Vertical
                </button>
                <button 
                  onClick={() => setLayout('horizontal')}
                  className={cn(
                    "px-4 py-2 rounded-xl transition-all flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider",
                    layout === 'horizontal' ? "bg-white text-gray-950 shadow-lg" : "text-gray-400 hover:text-white"
                  )}
                >
                  <Maximize2 size={14} />
                  Horizontal
                </button>
              </div>
            </div>

            <motion.div 
              id="timeline-export-target"
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-3xl rounded-[2.5rem] border border-white/10 shadow-2xl overflow-hidden min-h-[700px] flex items-center justify-center p-12 relative"
            >
              {/* Subtle background pattern */}
              <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
              <TimelineView goals={goals || []} layout={layout} currentAge={user?.currentAge || 20} />
            </motion.div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-20 pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-gray-500 text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 font-bold text-gray-300">
              <Sparkles size={16} />
              <span>Life Timeline Simulator</span>
            </div>
            <span>&bull;</span>
            <span>Crafted for your future</span>
          </div>
          
          <div className="flex items-center gap-8 font-medium">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Contact</a>
            <a href="#" className="hover:text-gray-300 transition-colors">About AI Mentor</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
