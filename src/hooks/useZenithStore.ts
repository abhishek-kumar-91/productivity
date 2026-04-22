import { useState, useEffect } from 'react';
import { UserState, DailyLog, Task, Goal } from '../types';
import { format } from 'date-fns';

const LS_KEY = 'zenith_productivity_data';

const DEFAULT_STATE: UserState = {
  goals: [],
  dailyLogs: {},
  streaks: 0,
  lastVisit: format(new Date(), 'yyyy-MM-dd'),
};

export function useZenithStore() {
  const [state, setState] = useState<UserState>(() => {
    const saved = localStorage.getItem(LS_KEY);
    if (!saved) return DEFAULT_STATE;
    try {
      return JSON.parse(saved);
    } catch {
      return DEFAULT_STATE;
    }
  });

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
  }, [state]);

  const today = format(new Date(), 'yyyy-MM-dd');

  // Initialize today's log if not exists
  useEffect(() => {
    if (!state.dailyLogs[today]) {
      setState(prev => ({
        ...prev,
        dailyLogs: {
          ...prev.dailyLogs,
          [today]: { date: today, tasks: [], productivity: 0 }
        }
      }));
    }

    // Streak logic simple
    if (state.lastVisit !== today) {
      // Check if yesterday was active
      // For now just update lastVisit
      setState(prev => ({ ...prev, lastVisit: today }));
    }
  }, [today]);

  const addTask = (text: string, category: Task['category']) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      text,
      category,
      completed: false,
      createdAt: Date.now(),
    };

    setState(prev => {
      const currentLog = prev.dailyLogs[today] || { date: today, tasks: [], productivity: 0 };
      const updatedTasks = [...currentLog.tasks, newTask];
      const prod = updatedTasks.length > 0 
        ? Math.round((updatedTasks.filter(t => t.completed).length / updatedTasks.length) * 100)
        : 0;

      return {
        ...prev,
        dailyLogs: {
          ...prev.dailyLogs,
          [today]: { ...currentLog, tasks: updatedTasks, productivity: prod }
        }
      };
    });
  };

  const toggleTask = (taskId: string) => {
    setState(prev => {
      const currentLog = prev.dailyLogs[today];
      if (!currentLog) return prev;

      const updatedTasks = currentLog.tasks.map(t => 
        t.id === taskId ? { ...t, completed: !t.completed } : t
      );
      const prod = Math.round((updatedTasks.filter(t => t.completed).length / updatedTasks.length) * 100);

      return {
        ...prev,
        dailyLogs: {
          ...prev.dailyLogs,
          [today]: { ...currentLog, tasks: updatedTasks, productivity: prod }
        }
      };
    });
  };

  const deleteTask = (taskId: string) => {
    setState(prev => {
      const currentLog = prev.dailyLogs[today];
      if (!currentLog) return prev;

      const updatedTasks = currentLog.tasks.filter(t => t.id !== taskId);
      const prod = updatedTasks.length > 0 
        ? Math.round((updatedTasks.filter(t => t.completed).length / updatedTasks.length) * 100)
        : 0;

      return {
        ...prev,
        dailyLogs: {
          ...prev.dailyLogs,
          [today]: { ...currentLog, tasks: updatedTasks, productivity: prod }
        }
      };
    });
  };

  const addGoal = (text: string, type: Goal['type']) => {
    const newGoal: Goal = {
      id: crypto.randomUUID(),
      text,
      type,
      completed: false,
      deadline: Date.now() + 30 * 24 * 60 * 60 * 1000, // placeholder
    };
    setState(prev => ({ ...prev, goals: [...prev.goals, newGoal] }));
  };

  const toggleGoal = (goalId: string) => {
    setState(prev => ({
      ...prev,
      goals: prev.goals.map(g => g.id === goalId ? { ...g, completed: !g.completed } : g)
    }));
  };

  const deleteGoal = (goalId: string) => {
    setState(prev => ({
      ...prev,
      goals: prev.goals.filter(g => g.id !== goalId)
    }));
  };

  // Health functions
  const updateHealthProfile = (profile: HealthProfile) => {
    setState(prev => ({ ...prev, healthProfile: profile }));
  };

  const generateHealthPlan = () => {
    if (!state.healthProfile) return;

    const { weight, height, age, gender, activityLevel, fitnessGoal, targetWeight, weeklyWorkouts } = state.healthProfile;

    // Calculate BMR using Mifflin-St Jeor Equation
    const bmr = gender === 'male'
      ? 10 * weight + 6.25 * height - 5 * age + 5
      : 9.247 * weight + 3.098 * height - 4.33 * age + 447.593;

    // Activity multipliers
    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9
    };

    const tdee = bmr * activityMultipliers[activityLevel];

    // Adjust calories based on goal
    let dailyCalories = tdee;
    if (fitnessGoal === 'lose_weight') dailyCalories -= 500;
    else if (fitnessGoal === 'gain_muscle') dailyCalories += 300;

    // Calculate macros
    const protein = fitnessGoal === 'gain_muscle' ? weight * 2.2 : weight * 1.6;
    const fat = (dailyCalories * 0.25) / 9;
    const carbs = (dailyCalories - (protein * 4) - (fat * 9)) / 4;

    // Generate timeline
    const currentWeight = weight;
    const target = targetWeight || (fitnessGoal === 'lose_weight' ? weight * 0.9 : weight * 1.1);
    const weightDiff = Math.abs(target - currentWeight);
    const weeksToGoal = Math.ceil(weightDiff / 0.5); // 0.5kg per week

    const timeline = {
      weeks: weeksToGoal,
      milestones: Array.from({ length: weeksToGoal }, (_, i) => ({
        week: i + 1,
        target: `${(currentWeight + (target - currentWeight) * ((i + 1) / weeksToGoal)).toFixed(1)}kg`,
        description: `Week ${i + 1} milestone`
      }))
    };

    // Generate weekly schedule
    const weeklySchedule = [
      { day: 'Monday', workouts: ['Cardio 30min', 'Strength training'], meals: ['High protein breakfast', 'Balanced lunch', 'Light dinner'] },
      { day: 'Tuesday', workouts: ['Yoga/Pilates'], meals: ['Smoothie bowl', 'Salad', 'Grilled chicken'] },
      { day: 'Wednesday', workouts: ['HIIT 20min', 'Core workout'], meals: ['Oatmeal', 'Quinoa bowl', 'Fish dinner'] },
      { day: 'Thursday', workouts: ['Rest or light walk'], meals: ['Eggs', 'Veggie stir fry', 'Soup'] },
      { day: 'Friday', workouts: ['Full body strength'], meals: ['Pancakes', 'Pasta', 'Pizza night'] },
      { day: 'Saturday', workouts: ['Sports/Activity'], meals: ['Brunch', 'Snacks', 'Cheat meal'] },
      { day: 'Sunday', workouts: ['Active recovery'], meals: ['Smoothie', 'Light lunch', 'Early dinner'] }
    ];

    const healthPlan: HealthPlan = {
      dailyCalories: Math.round(dailyCalories),
      macros: {
        protein: Math.round(protein),
        carbs: Math.round(carbs),
        fat: Math.round(fat)
      },
      weeklySchedule,
      timeline
    };

    setState(prev => ({ ...prev, healthPlan }));
  };

  // Financial functions
  const updateFinancialProfile = (profile: FinancialProfile) => {
    setState(prev => ({ ...prev, financialProfile: profile }));
  };

  const addFinancialGoal = (goal: Omit<FinancialGoal, 'id'>) => {
    const newGoal: FinancialGoal = {
      ...goal,
      id: crypto.randomUUID()
    };
    setState(prev => ({
      ...prev,
      financialProfile: prev.financialProfile ? {
        ...prev.financialProfile,
        financialGoals: [...prev.financialProfile.financialGoals, newGoal]
      } : prev.financialProfile
    }));
  };

  const updateFinancialGoal = (goalId: string, updates: Partial<FinancialGoal>) => {
    setState(prev => ({
      ...prev,
      financialProfile: prev.financialProfile ? {
        ...prev.financialProfile,
        financialGoals: prev.financialProfile.financialGoals.map(g =>
          g.id === goalId ? { ...g, ...updates } : g
        )
      } : prev.financialProfile
    }));
  };

  const deleteFinancialGoal = (goalId: string) => {
    setState(prev => ({
      ...prev,
      financialProfile: prev.financialProfile ? {
        ...prev.financialProfile,
        financialGoals: prev.financialProfile.financialGoals.filter(g => g.id !== goalId)
      } : prev.financialProfile
    }));
  };

  const generateFinancialPlan = () => {
    if (!state.financialProfile) return;

    const { monthlyIncome, monthlyExpenses, savingsGoal, debtAmount, riskTolerance, financialGoals } = state.financialProfile;

    const monthlySavings = monthlyIncome - monthlyExpenses;
    const totalGoalsValue = financialGoals.reduce((sum, goal) => sum + (goal.targetAmount - goal.currentAmount), 0);

    // Calculate recommended salary based on goals and lifestyle
    const annualExpenses = monthlyExpenses * 12;
    const emergencyFund = annualExpenses * 0.5; // 6 months of expenses
    const totalNeeded = totalGoalsValue + emergencyFund + debtAmount;
    const recommendedAnnualSalary = totalNeeded / 5; // Assuming 5 years to achieve all goals
    const recommendedMonthlySalary = recommendedAnnualSalary / 12;

    // Investment allocation based on risk tolerance
    const allocations = {
      conservative: { stocks: 0.4, bonds: 0.5, cash: 0.1, other: 0 },
      moderate: { stocks: 0.6, bonds: 0.3, cash: 0.1, other: 0 },
      aggressive: { stocks: 0.8, bonds: 0.1, cash: 0.05, other: 0.05 }
    };

    // Generate debt payoff schedule (simple interest calculation)
    const monthlyDebtPayment = debtAmount > 0 ? Math.min(monthlySavings * 0.3, debtAmount / 12) : 0;
    const debtPayoffSchedule = debtAmount > 0 ? Array.from({ length: Math.ceil(debtAmount / monthlyDebtPayment) }, (_, i) => ({
      month: i + 1,
      amount: Math.min(monthlyDebtPayment, debtAmount - (i * monthlyDebtPayment)),
      interest: (debtAmount - (i * monthlyDebtPayment)) * 0.05 / 12 // Assuming 5% annual interest
    })) : [];

    // Generate timeline
    const monthsToGoals = Math.max(12, Math.ceil(totalGoalsValue / monthlySavings));
    const timeline = {
      months: monthsToGoals,
      milestones: Array.from({ length: Math.ceil(monthsToGoals / 3) }, (_, i) => ({
        month: (i + 1) * 3,
        target: `$${Math.round((totalGoalsValue * ((i + 1) * 3) / monthsToGoals) / 1000)}k saved`,
        description: `Quarter ${i + 1} milestone`
      }))
    };

    // Side hustle ideas based on profile
    const sideHustleIdeas = [
      'Freelance writing/blogging',
      'Online tutoring',
      'Stock photography',
      'Dropshipping',
      'Content creation (YouTube/TikTok)',
      'App development',
      'Consulting in your field',
      'Renting out space/property'
    ];

    const financialPlan: FinancialPlan = {
      monthlySavings,
      investmentAllocation: allocations[riskTolerance],
      debtPayoffSchedule,
      timeline,
      recommendedSalary: Math.round(recommendedMonthlySalary),
      sideHustleIdeas
    };

    setState(prev => ({ ...prev, financialPlan }));
  };

  return {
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
  };
}
