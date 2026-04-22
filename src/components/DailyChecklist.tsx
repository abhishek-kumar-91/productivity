import { useState, type FormEvent } from 'react';
import { ClipboardList, Plus, Trash2, CheckCircle2, Circle, TrendingUp, DollarSign, BookOpen, HeartPulse } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Task, DailyLog } from '../types';
import { cn } from '../lib/utils';

interface Props {
  log: DailyLog;
  addTask: (text: string, category: Task['category']) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  minimal?: boolean;
}

const CATEGORIES: { val: Task['category'], label: string, icon: any, color: string, border: string, bg: string }[] = [
  { val: 'money', label: 'Money', icon: DollarSign, color: 'text-cyan-400', border: 'border-cyan-400', bg: 'bg-cyan-400' },
  { val: 'study', label: 'Study', icon: BookOpen, color: 'text-amber-400', border: 'border-amber-400', bg: 'bg-amber-400' },
  { val: 'health', label: 'Health', icon: HeartPulse, color: 'text-rose-400', border: 'border-rose-400', bg: 'bg-rose-400' },
  { val: 'other', label: 'Other', icon: ClipboardList, color: 'text-white/40', border: 'border-white/20', bg: 'bg-white/20' },
];

export default function DailyChecklist({ log, addTask, toggleTask, deleteTask, minimal = false }: Props) {
  const [newTask, setNewTask] = useState('');
  const [category, setCategory] = useState<Task['category']>('money');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    addTask(newTask.trim(), category);
    setNewTask('');
  };

  const tasks = log?.tasks || [];
  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;
  const productivity = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-6" id="daily-checklist">
      {/* Productivity Stats - Only if not minimal */}
      {!minimal && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass p-6 flex flex-col items-center justify-center gap-2 relative overflow-hidden group rounded-2xl"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <TrendingUp className="w-16 h-16" />
            </div>
            <span className="text-4xl font-black tracking-tighter text-white">{productivity}%</span>
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/30">Daily Productivity</span>
            <div className="w-full bg-white/5 h-1.5 rounded-full mt-2 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${productivity}%` }}
                className="h-full bg-gradient-to-r from-cyan-400 to-rose-400"
              />
            </div>
          </motion.div>

          {CATEGORIES.filter(c => c.val !== 'other').map((cat) => {
            const catTasks = tasks.filter(t => t.category === cat.val);
            const catDone = catTasks.filter(t => t.completed).length;
            const catTotal = catTasks.length;
            const catProd = catTotal > 0 ? Math.round((catDone / catTotal) * 100) : 0;

            return (
              <div key={cat.val} className="glass p-4 flex items-center gap-4 rounded-2xl">
                <div className={cn("p-3 rounded-xl bg-white/5", cat.color)}>
                  <cat.icon className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-white/90">{cat.label}</span>
                  <span className="text-xs text-white/30 flex gap-2">
                    <b>{catDone}/{catTotal}</b> tasks
                    {catProd > 0 && <span className={cat.color}>({catProd}%)</span>}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Task List */}
      <div className="space-y-3 overflow-y-auto max-h-[500px] pr-2 custom-scrollbar">
        <AnimatePresence mode="popLayout">
          {tasks.length > 0 ? (
            tasks.sort((a,b) => Number(a.completed) - Number(b.completed)).map((task) => {
              const cat = CATEGORIES.find(c => c.val === task.category) || CATEGORIES[3];
              return (
                <motion.div
                  key={task.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: task.completed ? 0.6 : 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={cn(
                    "group flex items-center gap-3 p-3 bg-white/5 rounded-lg border-l-4 transition-all",
                    cat.border,
                    task.completed && "opacity-60 line-through"
                  )}
                >
                  <button
                    id={`toggle-task-${task.id}`}
                    onClick={() => toggleTask(task.id)}
                    className={cn(
                      "w-4 h-4 rounded border shrink-0 transition-all",
                      cat.border,
                      task.completed ? cat.bg : "bg-transparent"
                    )}
                  />
                  <div className="flex-1 min-w-0">
                    <p className={cn(
                      "text-sm font-medium truncate",
                      task.completed ? "text-white/40" : "text-white/90"
                    )}>
                      {task.text}
                    </p>
                  </div>
                  <button
                    id={`delete-task-${task.id}`}
                    onClick={() => deleteTask(task.id)}
                    className="opacity-0 group-hover:opacity-100 p-1 text-white/20 hover:text-red-400 transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              );
            })
          ) : (
            <div className="flex flex-col items-center justify-center py-10 text-white/10 gap-4">
              <ClipboardList className="w-8 h-8" />
              <div className="text-center">
                <p className="text-[10px] font-bold uppercase tracking-widest leading-tight">No tasks yet</p>
              </div>
            </div>
          )}
        </AnimatePresence>
        
        {/* Add inline add task */}
        <form onSubmit={handleSubmit} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border-l-4 border-white/10 group cursor-text">
          <div className="w-4 h-4 rounded border border-white/20 shrink-0" />
          <input
            id="task-input-minimal"
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Add new task..."
            className="flex-1 bg-transparent border-none p-0 text-sm italic opacity-40 focus:opacity-100 focus:outline-none placeholder:text-white/20"
          />
          <select
            id="category-select-minimal"
            value={category}
            onChange={(e) => setCategory(e.target.value as Task['category'])}
            className="bg-transparent border-none text-[10px] uppercase font-bold text-white/20 focus:text-cyan-400 focus:outline-none appearance-none cursor-pointer"
          >
            {CATEGORIES.map(c => <option key={c.val} value={c.val} className="bg-[#111]">{c.label[0]}</option>)}
          </select>
        </form>
      </div>
    </div>
  );
}

