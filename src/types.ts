export type TaskCategory = 'money' | 'study' | 'health' | 'other';

export interface Task {
  id: string;
  text: string;
  category: TaskCategory;
  completed: boolean;
  createdAt: number;
}

export interface Goal {
  id: string;
  text: string;
  type: 'monthly' | 'quarterly' | '6month' | 'yearly';
  completed: boolean;
  deadline: number;
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  tasks: Task[];
  productivity: number; // 0-100
}

export interface HealthProfile {
  weight: number; // kg
  height: number; // cm
  age: number;
  gender: 'male' | 'female' | 'other';
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  fitnessGoal: 'lose_weight' | 'maintain' | 'gain_muscle' | 'improve_fitness';
  targetWeight?: number;
  weeklyWorkouts: number;
  dietaryRestrictions: string[];
}

export interface FinancialProfile {
  monthlyIncome: number;
  monthlyExpenses: number;
  savingsGoal: number;
  debtAmount: number;
  riskTolerance: 'conservative' | 'moderate' | 'aggressive';
  investmentExperience: 'beginner' | 'intermediate' | 'advanced';
  financialGoals: FinancialGoal[];
}

export interface FinancialGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: number; // timestamp
  category: 'emergency_fund' | 'investment' | 'debt_payoff' | 'major_purchase' | 'retirement' | 'other';
  priority: 'low' | 'medium' | 'high';
}

export interface HealthPlan {
  dailyCalories: number;
  macros: {
    protein: number; // grams
    carbs: number; // grams
    fat: number; // grams
  };
  weeklySchedule: {
    day: string;
    workouts: string[];
    meals: string[];
  }[];
  timeline: {
    weeks: number;
    milestones: {
      week: number;
      target: string;
      description: string;
    }[];
  };
}

export interface FinancialPlan {
  monthlySavings: number;
  investmentAllocation: {
    stocks: number;
    bonds: number;
    cash: number;
    other: number;
  };
  debtPayoffSchedule: {
    month: number;
    amount: number;
    interest: number;
  }[];
  timeline: {
    months: number;
    milestones: {
      month: number;
      target: string;
      description: string;
    }[];
  };
  recommendedSalary: number;
  sideHustleIdeas: string[];
}

export interface UserState {
  goals: Goal[];
  dailyLogs: Record<string, DailyLog>;
  streaks: number;
  lastVisit: string; // YYYY-MM-DD
  healthProfile?: HealthProfile;
  financialProfile?: FinancialProfile;
  healthPlan?: HealthPlan;
  financialPlan?: FinancialPlan;
}
