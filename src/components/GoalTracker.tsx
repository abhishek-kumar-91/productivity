import { useState, type FormEvent } from 'react';
import { Target, Plus, Trash2, CheckCircle2, Circle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Goal } from '../types';
import { cn } from '../lib/utils';

interface Props {
  goals: Goal[];
  addGoal: (text: string, type: Goal['type']) => void;
  toggleGoal: (id: string) => void;
  deleteGoal: (id: string) => void;
  minimal?: boolean;
}

const TYPE_CONFIG: Record<Goal['type'], { label: string, color: string, dot: string }> = {
  yearly: { label: 'Yearly Target', color: 'bg-cyan-400', dot: 'bg-cyan-400' },
  '6month': { label: '6-Month Pivot', color: 'bg-rose-400', dot: 'bg-rose-400' },
  quarterly: { label: 'Quarterly Goal', color: 'bg-amber-400', dot: 'bg-amber-400' },
  monthly: { label: 'Monthly Sprint', color: 'bg-white', dot: 'bg-white' },
};

export default function GoalTracker({ goals, addGoal, toggleGoal, deleteGoal, minimal = false }: Props) {
  const [newGoal, setNewGoal] = useState('');
  const [type, setType] = useState<Goal['type']>('monthly');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newGoal.trim()) return;
    addGoal(newGoal.trim(), type);
    setNewGoal('');
  };

  return (
    <div className="space-y-6" id="goal-tracker">
      {!minimal && (
        <form onSubmit={handleSubmit} className="glass p-4 space-y-4 rounded-2xl">
          <div className="flex items-center gap-3 text-white/50 mb-2">
            <Target className="w-4 h-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">Set a New Benchmark</span>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              id="goal-input"
              type="text"
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
              placeholder="e.g. Save $5000 for investment"
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-white/20 transition-all placeholder:text-white/20"
            />
            <select
              id="goal-type-select"
              value={type}
              onChange={(e) => setType(e.target.value as Goal['type'])}
              className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-white/20 transition-all appearance-none cursor-pointer"
            >
              {(Object.keys(TYPE_CONFIG) as Goal['type'][]).map(key => (
                <option key={key} value={key} className="bg-[#111]">{TYPE_CONFIG[key].label}</option>
              ))}
            </select>
            <button
              id="btn-add-goal"
              type="submit"
              className="bg-white text-black px-4 py-2 rounded-lg text-sm font-semibold hover:bg-white/90 transition-all flex items-center justify-center gap-2 shrink-0"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </div>
        </form>
      )}

      {/* Goal List (Timeline style) */}
      <div className="space-y-6 relative">
        <AnimatePresence mode="popLayout">
          {goals.length > 0 ? (
            goals.map((goal) => {
              const conf = TYPE_CONFIG[goal.type];
              return (
                <motion.div
                  key={goal.id}
                  layout
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="group relative pl-6 border-l border-white/10"
                >
                  <div className={cn("absolute -left-[4.5px] top-0 w-2 h-2 rounded-full", conf.dot)} />
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{conf.label}</p>
                    <div className="flex gap-2">
                       <button
                        onClick={() => toggleGoal(goal.id)}
                        className={cn(
                          "text-[10px] font-bold uppercase transition-all",
                          goal.completed ? "text-emerald-500" : "text-white/20 hover:text-white/40"
                        )}
                      >
                        {goal.completed ? 'Completed' : 'Active'}
                      </button>
                      <button
                        onClick={() => deleteGoal(goal.id)}
                        className="opacity-0 group-hover:opacity-100 text-red-500/50 hover:text-red-500 transition-all"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  <p className={cn(
                    "text-sm font-medium transition-all max-w-[200px] truncate",
                    goal.completed ? "line-through text-white/20" : "text-white"
                  )}>
                    {goal.text}
                  </p>
                  <div className="mt-2 w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: goal.completed ? '100%' : '33%' }}
                      className={cn("h-full transition-all", conf.color)}
                    />
                  </div>
                </motion.div>
              );
            })
          ) : (
            <div className="py-10 text-center border-2 border-dashed border-white/5 rounded-xl">
              <span className="text-[10px] uppercase tracking-widest text-white/20 font-medium">No Goals set</span>
            </div>
          )}
        </AnimatePresence>

        {minimal && (
           <form onSubmit={handleSubmit} className="relative pl-6 border-l border-white/10 group">
            <div className="absolute -left-[4.5px] top-0 w-2 h-2 rounded-full bg-white/20" />
            <input
              type="text"
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
              placeholder="+ New Goal Sprint"
              className="bg-transparent border-none p-0 text-[10px] font-bold text-gray-500 uppercase tracking-widest focus:outline-none focus:text-white transition-all w-full"
            />
            <div className="flex gap-2 mt-1">
              {(Object.keys(TYPE_CONFIG) as Goal['type'][]).map(key => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setType(key)}
                  className={cn(
                    "w-1.5 h-1.5 rounded-full transition-all",
                    type === key ? TYPE_CONFIG[key].color : "bg-white/10"
                  )}
                />
              ))}
            </div>
           </form>
        )}
      </div>
    </div>
  );
}

