import { useState } from 'react';
import { 
  LayoutDashboard, 
  Target, 
  Timer, 
  Flame, 
  BarChart3, 
  Settings,
  Calendar,
  Zap,
  DollarSign
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { format, subDays, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns';

import { useZenithStore } from './hooks/useZenithStore';
import DailyChecklist from './components/DailyChecklist';
import GoalTracker from './components/GoalTracker';
import Pomodoro from './components/Pomodoro';
import History from './components/History';
import HealthTracker from './components/HealthTracker';
import FinancialTracker from './components/FinancialTracker';
import { cn } from './lib/utils';

type Tab = 'dashboard' | 'goals' | 'timer' | 'history' | 'health' | 'finance';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const store = useZenithStore();
  const {
    state,
    addTask,
    toggleTask,
    deleteTask,
    addGoal,
    toggleGoal,
    deleteGoal,
    updateHealthProfile,
    generateHealthPlan,
    updateFinancialProfile,
    addFinancialGoal,
    updateFinancialGoal,
    deleteFinancialGoal,
    generateFinancialPlan,
    today
  } = store;

  // Prepare chart data for last 7 days
  const last7DaysData = Array.from({ length: 7 }).map((_, i) => {
    const d = format(subDays(new Date(), 6 - i), 'yyyy-MM-dd');
    const log = state.dailyLogs[d];
    return {
      name: format(subDays(new Date(), 6 - i), 'EEE'),
      productivity: log ? log.productivity : 0,
      fullDate: d
    };
  });

  const currentLog = state.dailyLogs[today] || { tasks: [], productivity: 0 };
  const streak = state.streaks;

  return (
    <div className="flex flex-col h-full p-4 lg:p-6 space-y-6 bg-[#050505] min-h-screen">
      {/* Header */}
      <header className="flex justify-between items-center bg-[#0A0A0A] p-4 rounded-2xl glass">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-tr from-cyan-500 to-rose-500 rounded-xl flex items-center justify-center font-black text-black">
            UF
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight">ULTRA<span className="text-cyan-400">FOCUS</span></h1>
            <p className="text-[10px] text-gray-500 font-medium uppercase tracking-widest">Performance OS</p>
          </div>
        </div>
        <div className="hidden md:flex gap-8">
          <div className="text-center">
            <p className="text-[10px] text-gray-500 uppercase tracking-tighter">Current Streak</p>
            <p className="text-xl font-bold text-rose-500 italic uppercase">{streak} DAYS</p>
          </div>
          <div className="text-center">
            <p className="text-[10px] text-gray-500 uppercase tracking-tighter">Daily Productivity</p>
            <p className="text-xl font-bold text-cyan-400">{currentLog.productivity}%</p>
          </div>
          <div className="text-center">
            <p className="text-[10px] text-gray-500 uppercase tracking-tighter">Current Session</p>
            <p className="text-xl font-bold text-amber-400">FOCUS</p>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <nav className="flex gap-1 bg-[#0A0A0A] p-1 rounded-2xl glass">
        {[
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'goals', label: 'Goals', icon: Target },
          { id: 'timer', label: 'Timer', icon: Timer },
          { id: 'history', label: 'History', icon: BarChart3 },
          { id: 'health', label: 'Health', icon: Flame },
          { id: 'finance', label: 'Finance', icon: DollarSign },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as Tab)}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-widest transition-all",
              activeTab === tab.id
                ? "bg-gradient-to-r from-cyan-500 to-rose-500 text-black shadow-lg"
                : "text-white/60 hover:text-white/80 hover:bg-white/5"
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Main Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'dashboard' && (
          <motion.main
            key="dashboard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-6 h-full pb-20 md:pb-0"
          >
        {/* Left Section (Tasks & Pillars) */}
        <section className="md:col-span-3 flex flex-col gap-4">
          <div className="glass rounded-2xl p-4 flex-1 flex flex-col overflow-hidden min-h-[400px]">
            <h2 className="text-sm font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400"></span> Daily Manifest
            </h2>
            <DailyChecklist 
              log={currentLog} 
              addTask={addTask} 
              toggleTask={toggleTask} 
              deleteTask={deleteTask} 
              minimal
            />
          </div>
          <div className="glass rounded-2xl p-4 h-32 shrink-0">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Focus Pillars</h2>
            <div className="grid grid-cols-3 gap-2">
              <div className="text-center p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                <p className="text-xs font-bold uppercase">Money</p>
                <p className="text-[10px]">Tracked</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400">
                <p className="text-xs font-bold uppercase">Health</p>
                <p className="text-[10px]">Active</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
                <p className="text-xs font-bold uppercase">Study</p>
                <p className="text-[10px]">4h goal</p>
              </div>
            </div>
          </div>
        </section>

        {/* Center Section (Timer & Stats) */}
        <section className="md:col-span-6 flex flex-col gap-6">
          <Pomodoro />
          <div className="h-32 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="glass rounded-2xl p-4 flex flex-col justify-center items-center">
              <p className="text-[10px] text-gray-500 uppercase">Tasks Done</p>
              <p className="text-2xl font-bold">{currentLog.tasks.filter(t => t.completed).length}/{currentLog.tasks.length}</p>
            </div>
            <div className="glass rounded-2xl p-4 flex flex-col justify-center items-center">
              <p className="text-[10px] text-gray-500 uppercase">Weekly Avg</p>
              <p className="text-2xl font-bold">82%</p>
            </div>
            <div className="glass rounded-2xl p-4 flex flex-col justify-center items-center bg-cyan-400/5 border-cyan-400/20">
              <p className="text-[10px] text-cyan-400 uppercase">Efficiency</p>
              <p className="text-2xl font-bold text-cyan-400">{currentLog.productivity}%</p>
            </div>
            <div className="glass rounded-2xl p-4 flex flex-col justify-center items-center bg-rose-400/5 border-rose-400/20">
              <p className="text-[10px] text-rose-400 uppercase">Streak</p>
              <p className="text-2xl font-bold text-rose-400">{streak}</p>
            </div>
          </div>
        </section>

        {/* Right Section (Goals & Motivation) */}
        <section className="md:col-span-3 flex flex-col gap-4">
          <div className="glass rounded-2xl p-5 flex-1 flex flex-col overflow-y-auto">
            <h2 className="text-sm font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-400"></span> Goal Horizons
            </h2>
            <GoalTracker 
              goals={state.goals} 
              addGoal={addGoal} 
              toggleGoal={toggleGoal} 
              deleteGoal={deleteGoal} 
              minimal
            />
          </div>
          <div className="glass rounded-2xl p-4 flex flex-col justify-center items-center text-center">
            <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">Motivation Engine</p>
            <p className="text-xs italic text-cyan-300">"The only limit to our realization of tomorrow will be our doubts of today."</p>
          </div>
        </section>
          </motion.main>
        )}

        {activeTab === 'goals' && (
          <motion.main
            key="goals"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 p-6"
          >
            <div className="max-w-4xl mx-auto">
              <h1 className="text-2xl font-bold mb-6">Goal Management</h1>
              <GoalTracker
                goals={state.goals}
                addGoal={addGoal}
                toggleGoal={toggleGoal}
                deleteGoal={deleteGoal}
              />
            </div>
          </motion.main>
        )}

        {activeTab === 'timer' && (
          <motion.main
            key="timer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 p-6"
          >
            <div className="max-w-4xl mx-auto">
              <h1 className="text-2xl font-bold mb-6">Pomodoro Timer</h1>
              <Pomodoro />
            </div>
          </motion.main>
        )}

        {activeTab === 'history' && (
          <motion.main
            key="history"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 p-6"
          >
            <div className="max-w-4xl mx-auto">
              <History dailyLogs={state.dailyLogs} />
            </div>
          </motion.main>
        )}

        {activeTab === 'health' && (
          <motion.main
            key="health"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 p-6"
          >
            <div className="max-w-4xl mx-auto">
              <HealthTracker
                healthProfile={state.healthProfile}
                healthPlan={state.healthPlan}
                onUpdateProfile={updateHealthProfile}
                onGeneratePlan={generateHealthPlan}
              />
            </div>
          </motion.main>
        )}

        {activeTab === 'finance' && (
          <motion.main
            key="finance"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 p-6"
          >
            <div className="max-w-4xl mx-auto">
              <FinancialTracker
                financialProfile={state.financialProfile}
                financialPlan={state.financialPlan}
                onUpdateProfile={updateFinancialProfile}
                onAddGoal={addFinancialGoal}
                onUpdateGoal={updateFinancialGoal}
                onDeleteGoal={deleteFinancialGoal}
                onGeneratePlan={generateFinancialPlan}
              />
            </div>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
