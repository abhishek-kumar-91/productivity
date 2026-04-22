import { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, CheckCircle2, Circle, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { format, subDays, addDays } from 'date-fns';
import { DailyLog, Task } from '../types';
import { cn } from '../lib/utils';

interface Props {
  dailyLogs: Record<string, DailyLog>;
}

const CATEGORIES = [
  { val: 'money', label: 'Money', color: 'text-cyan-400', border: 'border-cyan-400', bg: 'bg-cyan-400' },
  { val: 'study', label: 'Study', color: 'text-amber-400', border: 'border-amber-400', bg: 'bg-amber-400' },
  { val: 'health', label: 'Health', color: 'text-rose-400', border: 'border-rose-400', bg: 'bg-rose-400' },
  { val: 'other', label: 'Other', color: 'text-white/40', border: 'border-white/20', bg: 'bg-white/20' },
];

export default function History({ dailyLogs }: Props) {
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));

  const navigateDate = (direction: 'prev' | 'next') => {
    const current = new Date(selectedDate);
    const newDate = direction === 'prev' ? subDays(current, 1) : addDays(current, 1);
    setSelectedDate(format(newDate, 'yyyy-MM-dd'));
  };

  const selectedLog = dailyLogs[selectedDate];
  const tasks = selectedLog?.tasks || [];
  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;
  const productivity = selectedLog?.productivity || 0;

  // Get available dates (dates that have logs)
  const availableDates = Object.keys(dailyLogs).sort().reverse();

  return (
    <div className="space-y-6">
      {/* Date Navigation */}
      <div className="glass p-6 rounded-2xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold uppercase tracking-widest flex items-center gap-2">
            <Calendar className="w-5 h-5 text-cyan-400" />
            Task History
          </h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigateDate('prev')}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm font-medium min-w-[120px] text-center">
              {format(new Date(selectedDate), 'MMM dd, yyyy')}
            </span>
            <button
              onClick={() => navigateDate('next')}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Productivity Overview */}
        {selectedLog && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="glass p-4 flex items-center gap-4 rounded-xl">
              <div className="p-3 rounded-xl bg-cyan-400/10">
                <TrendingUp className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-white/90">Productivity</p>
                <p className="text-xl font-black text-cyan-400">{productivity}%</p>
              </div>
            </div>
            <div className="glass p-4 flex items-center gap-4 rounded-xl">
              <div className="p-3 rounded-xl bg-rose-400/10">
                <CheckCircle2 className="w-5 h-5 text-rose-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-white/90">Completed</p>
                <p className="text-xl font-black text-rose-400">{completedCount}/{totalCount}</p>
              </div>
            </div>
            <div className="glass p-4 flex items-center gap-4 rounded-xl">
              <div className="p-3 rounded-xl bg-amber-400/10">
                <Circle className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-white/90">Total Tasks</p>
                <p className="text-xl font-black text-amber-400">{totalCount}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Task List */}
      <div className="glass p-6 rounded-2xl">
        <h3 className="text-sm font-bold uppercase tracking-widest mb-4 text-white/60">
          Tasks for {format(new Date(selectedDate), 'MMM dd, yyyy')}
        </h3>

        {selectedLog && tasks.length > 0 ? (
          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            {tasks.map((task) => {
              const cat = CATEGORIES.find(c => c.val === task.category) || CATEGORIES[3];
              return (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "flex items-center gap-3 p-3 bg-white/5 rounded-lg border-l-4",
                    cat.border,
                    task.completed && "opacity-60"
                  )}
                >
                  <div className={cn(
                    "w-4 h-4 rounded border shrink-0 flex items-center justify-center",
                    task.completed ? cat.bg : "bg-transparent border-white/20"
                  )}>
                    {task.completed && <CheckCircle2 className="w-3 h-3 text-black" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={cn(
                      "text-sm font-medium",
                      task.completed ? "text-white/40 line-through" : "text-white/90"
                    )}>
                      {task.text}
                    </p>
                    <p className="text-xs text-white/30 mt-1">
                      {cat.label} • {format(new Date(task.createdAt), 'HH:mm')}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-white/20">
            <Calendar className="w-12 h-12 mb-4 opacity-30" />
            <p className="text-sm font-medium">No tasks recorded for this day</p>
            <p className="text-xs text-white/10 mt-1">
              {selectedDate === format(new Date(), 'yyyy-MM-dd')
                ? "Add some tasks to get started!"
                : "This day had no recorded tasks."}
            </p>
          </div>
        )}
      </div>

      {/* Quick Date Picker */}
      {availableDates.length > 1 && (
        <div className="glass p-4 rounded-2xl">
          <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-3">Recent Days</h4>
          <div className="flex flex-wrap gap-2">
            {availableDates.slice(0, 7).map((date) => {
              const log = dailyLogs[date];
              const isSelected = date === selectedDate;
              return (
                <button
                  key={date}
                  onClick={() => setSelectedDate(date)}
                  className={cn(
                    "px-3 py-2 rounded-lg text-xs font-medium transition-all",
                    isSelected
                      ? "bg-cyan-400/20 text-cyan-400 border border-cyan-400/30"
                      : "bg-white/5 text-white/60 hover:bg-white/10"
                  )}
                >
                  {format(new Date(date), 'MMM dd')}
                  {log && <span className="ml-1 text-white/40">({log.productivity}%)</span>}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}