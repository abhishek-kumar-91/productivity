import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

type TimerMode = 'work' | 'short' | 'long';

const MODES: Record<TimerMode, { label: string, time: number, color: string }> = {
  work: { label: 'Focus', time: 25 * 60, color: 'text-cyan-400' },
  short: { label: 'Short Break', time: 5 * 60, color: 'text-rose-400' },
  long: { label: 'Long Break', time: 15 * 60, color: 'text-amber-400' },
};

export default function Pomodoro() {
  const [mode, setMode] = useState<TimerMode>('work');
  const [timeLeft, setTimeLeft] = useState(MODES.work.time);
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(MODES[mode].time);
  };

  const switchMode = (newMode: TimerMode) => {
    setMode(newMode);
    setIsActive(false);
    setTimeLeft(MODES[newMode].time);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-3xl p-8 flex flex-col items-center justify-center relative overflow-hidden flex-1 min-h-[400px]"
      id="pomodoro-timer"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent"></div>
      
      <div className="relative w-64 h-64 flex items-center justify-center">
        <svg className="absolute w-full h-full -rotate-90">
          <circle 
            cx="128" 
            cy="128" 
            r="120" 
            fill="none" 
            stroke="rgba(255,255,255,0.05)" 
            strokeWidth="12"
          />
          <motion.circle 
            cx="128" 
            cy="128" 
            r="120" 
            fill="none" 
            stroke="url(#grad)" 
            strokeWidth="12" 
            strokeDasharray="754" 
            animate={{ strokeDashoffset: 754 * (1 - timeLeft / MODES[mode].time) }}
            strokeLinecap="round"
            transition={{ duration: 1, ease: 'linear' }}
          />
          <defs>
            <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#22D3EE', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#FB7185', stopOpacity: 1 }} />
            </linearGradient>
          </defs>
        </svg>
        <div className="text-center z-10">
          <p className="text-6xl font-black tracking-tighter">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </p>
          <p className="text-[10px] text-gray-500 tracking-widest font-bold mt-2 uppercase">
            POMODORO {isActive ? 'ACTIVE' : 'READY'}
          </p>
        </div>
      </div>

      <div className="flex gap-4 mt-8 z-10">
        <button 
          id="btn-toggle"
          onClick={toggleTimer}
          className="px-8 py-3 bg-white text-black font-extrabold rounded-full hover:bg-cyan-400 transition-colors uppercase text-sm"
        >
          {isActive ? 'PAUSE' : 'START'}
        </button>
        <button 
          id="btn-reset"
          onClick={resetTimer}
          className="px-8 py-3 border border-white/20 rounded-full font-bold hover:bg-white/10 uppercase text-sm"
        >
          RESET
        </button>
      </div>

      <div className="flex gap-6 mt-6 z-10">
        {(Object.keys(MODES) as TimerMode[]).map((m) => (
          <button 
            key={m}
            id={`mode-${m}`}
            onClick={() => switchMode(m)}
            className={cn(
              "text-[10px] uppercase font-bold tracking-widest transition-all",
              mode === m ? MODES[m].color : "text-gray-500 opacity-50 hover:opacity-80"
            )}
          >
            {MODES[m].label}
          </button>
        ))}
      </div>
    </motion.div>
  );
}

