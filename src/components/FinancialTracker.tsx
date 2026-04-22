import { useState } from 'react';
import { DollarSign, Target, TrendingUp, PiggyBank, CreditCard, BarChart3, Plus, Edit, Trash2, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { format } from 'date-fns';
import { FinancialProfile, FinancialGoal, FinancialPlan } from '../types';
import { cn } from '../lib/utils';

interface Props {
  financialProfile?: FinancialProfile;
  financialPlan?: FinancialPlan;
  onUpdateProfile: (profile: FinancialProfile) => void;
  onAddGoal: (goal: Omit<FinancialGoal, 'id'>) => void;
  onUpdateGoal: (goalId: string, updates: Partial<FinancialGoal>) => void;
  onDeleteGoal: (goalId: string) => void;
  onGeneratePlan: () => void;
}

export default function FinancialTracker({
  financialProfile,
  financialPlan,
  onUpdateProfile,
  onAddGoal,
  onUpdateGoal,
  onDeleteGoal,
  onGeneratePlan
}: Props) {
  const [isEditingProfile, setIsEditingProfile] = useState(!financialProfile);
  const [isAddingGoal, setIsAddingGoal] = useState(false);
  const [profileForm, setProfileForm] = useState<FinancialProfile>(financialProfile || {
    monthlyIncome: 5000,
    monthlyExpenses: 3500,
    savingsGoal: 10000,
    debtAmount: 0,
    riskTolerance: 'moderate',
    investmentExperience: 'intermediate',
    financialGoals: []
  });

  const [goalForm, setGoalForm] = useState<Omit<FinancialGoal, 'id'>>({
    name: '',
    targetAmount: 0,
    currentAmount: 0,
    deadline: Date.now() + 365 * 24 * 60 * 60 * 1000,
    category: 'other',
    priority: 'medium'
  });

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(profileForm);
    setIsEditingProfile(false);
    onGeneratePlan();
  };

  const handleGoalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddGoal(goalForm);
    setGoalForm({
      name: '',
      targetAmount: 0,
      currentAmount: 0,
      deadline: Date.now() + 365 * 24 * 60 * 60 * 1000,
      category: 'other',
      priority: 'medium'
    });
    setIsAddingGoal(false);
  };

  const getCategoryColor = (category: FinancialGoal['category']) => {
    const colors = {
      emergency_fund: 'text-green-400',
      investment: 'text-blue-400',
      debt_payoff: 'text-red-400',
      major_purchase: 'text-purple-400',
      retirement: 'text-cyan-400',
      other: 'text-gray-400'
    };
    return colors[category];
  };

  const getPriorityColor = (priority: FinancialGoal['priority']) => {
    const colors = {
      low: 'bg-gray-400/20 text-gray-400',
      medium: 'bg-yellow-400/20 text-yellow-400',
      high: 'bg-red-400/20 text-red-400'
    };
    return colors[priority];
  };

  return (
    <div className="space-y-6">
      {/* Financial Profile */}
      <div className="glass p-6 rounded-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold uppercase tracking-widest flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-green-400" />
            Financial Profile
          </h2>
          {!isEditingProfile && (
            <button
              onClick={() => setIsEditingProfile(true)}
              className="px-4 py-2 bg-green-400/10 text-green-400 rounded-lg hover:bg-green-400/20 transition-colors"
            >
              Edit Profile
            </button>
          )}
        </div>

        {isEditingProfile ? (
          <form onSubmit={handleProfileSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Monthly Income ($)</label>
                <input
                  type="number"
                  value={profileForm.monthlyIncome}
                  onChange={(e) => setProfileForm(prev => ({ ...prev, monthlyIncome: Number(e.target.value) }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-green-400"
                  min="0"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Monthly Expenses ($)</label>
                <input
                  type="number"
                  value={profileForm.monthlyExpenses}
                  onChange={(e) => setProfileForm(prev => ({ ...prev, monthlyExpenses: Number(e.target.value) }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-green-400"
                  min="0"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Savings Goal ($)</label>
                <input
                  type="number"
                  value={profileForm.savingsGoal}
                  onChange={(e) => setProfileForm(prev => ({ ...prev, savingsGoal: Number(e.target.value) }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-green-400"
                  min="0"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Debt Amount ($)</label>
                <input
                  type="number"
                  value={profileForm.debtAmount}
                  onChange={(e) => setProfileForm(prev => ({ ...prev, debtAmount: Number(e.target.value) }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-green-400"
                  min="0"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Risk Tolerance</label>
                <select
                  value={profileForm.riskTolerance}
                  onChange={(e) => setProfileForm(prev => ({ ...prev, riskTolerance: e.target.value as any }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-green-400"
                >
                  <option value="conservative">Conservative</option>
                  <option value="moderate">Moderate</option>
                  <option value="aggressive">Aggressive</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Investment Experience</label>
                <select
                  value={profileForm.investmentExperience}
                  onChange={(e) => setProfileForm(prev => ({ ...prev, investmentExperience: e.target.value as any }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-green-400"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                Save Profile
              </button>
              <button
                type="button"
                onClick={() => setIsEditingProfile(false)}
                className="px-6 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="glass p-4 flex items-center gap-4 rounded-xl">
              <div className="p-3 rounded-xl bg-green-400/10">
                <TrendingUp className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-white/90">Monthly Income</p>
                <p className="text-xl font-black text-green-400">${financialProfile?.monthlyIncome}</p>
              </div>
            </div>

            <div className="glass p-4 flex items-center gap-4 rounded-xl">
              <div className="p-3 rounded-xl bg-red-400/10">
                <CreditCard className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-white/90">Monthly Expenses</p>
                <p className="text-xl font-black text-red-400">${financialProfile?.monthlyExpenses}</p>
              </div>
            </div>

            <div className="glass p-4 flex items-center gap-4 rounded-xl">
              <div className="p-3 rounded-xl bg-blue-400/10">
                <PiggyBank className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-white/90">Savings Goal</p>
                <p className="text-xl font-black text-blue-400">${financialProfile?.savingsGoal}</p>
              </div>
            </div>

            <div className="glass p-4 flex items-center gap-4 rounded-xl">
              <div className="p-3 rounded-xl bg-purple-400/10">
                <Target className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-white/90">Debt Amount</p>
                <p className="text-xl font-black text-purple-400">${financialProfile?.debtAmount}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Financial Goals */}
      <div className="glass p-6 rounded-2xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold uppercase tracking-widest flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-400" />
            Financial Goals
          </h3>
          <button
            onClick={() => setIsAddingGoal(true)}
            className="px-4 py-2 bg-blue-400/10 text-blue-400 rounded-lg hover:bg-blue-400/20 transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Goal
          </button>
        </div>

        {isAddingGoal && (
          <form onSubmit={handleGoalSubmit} className="mb-6 glass p-4 rounded-xl space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Goal Name</label>
                <input
                  type="text"
                  value={goalForm.name}
                  onChange={(e) => setGoalForm(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-400"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Category</label>
                <select
                  value={goalForm.category}
                  onChange={(e) => setGoalForm(prev => ({ ...prev, category: e.target.value as any }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-400"
                >
                  <option value="emergency_fund">Emergency Fund</option>
                  <option value="investment">Investment</option>
                  <option value="debt_payoff">Debt Payoff</option>
                  <option value="major_purchase">Major Purchase</option>
                  <option value="retirement">Retirement</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Target Amount ($)</label>
                <input
                  type="number"
                  value={goalForm.targetAmount}
                  onChange={(e) => setGoalForm(prev => ({ ...prev, targetAmount: Number(e.target.value) }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-400"
                  min="0"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Current Amount ($)</label>
                <input
                  type="number"
                  value={goalForm.currentAmount}
                  onChange={(e) => setGoalForm(prev => ({ ...prev, currentAmount: Number(e.target.value) }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-400"
                  min="0"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Deadline</label>
                <input
                  type="date"
                  value={format(new Date(goalForm.deadline), 'yyyy-MM-dd')}
                  onChange={(e) => setGoalForm(prev => ({ ...prev, deadline: new Date(e.target.value).getTime() }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-400"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Priority</label>
                <select
                  value={goalForm.priority}
                  onChange={(e) => setGoalForm(prev => ({ ...prev, priority: e.target.value as any }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-400"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                Add Goal
              </button>
              <button
                type="button"
                onClick={() => setIsAddingGoal(false)}
                className="px-6 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="space-y-3">
          {financialProfile?.financialGoals.map((goal) => {
            const progress = (goal.currentAmount / goal.targetAmount) * 100;
            return (
              <div key={goal.id} className="glass p-4 rounded-xl">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <h4 className="font-bold text-white/90">{goal.name}</h4>
                    <span className={cn("px-2 py-1 text-xs rounded", getPriorityColor(goal.priority))}>
                      {goal.priority}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onUpdateGoal(goal.id, { currentAmount: goal.currentAmount + 100 })}
                      className="p-1 text-green-400 hover:bg-green-400/10 rounded"
                    >
                      <TrendingUp className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDeleteGoal(goal.id)}
                      className="p-1 text-red-400 hover:bg-red-400/10 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm mb-2">
                  <span className={cn("font-medium", getCategoryColor(goal.category))}>
                    {goal.category.replace('_', ' ').toUpperCase()}
                  </span>
                  <span className="text-white/60">
                    ${goal.currentAmount.toLocaleString()} / ${goal.targetAmount.toLocaleString()}
                  </span>
                </div>

                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full bg-gradient-to-r from-blue-400 to-purple-400 transition-all duration-300"
                    style={{ width: `${Math.min(progress, 100)}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-xs text-white/60">
                  <span>{progress.toFixed(1)}% complete</span>
                  <span>Due: {format(new Date(goal.deadline), 'MMM dd, yyyy')}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Financial Plan */}
      {financialPlan && (
        <div className="space-y-6">
          {/* Plan Overview */}
          <div className="glass p-6 rounded-2xl">
            <h3 className="text-lg font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-cyan-400" />
              Financial Plan Overview
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="glass p-4 text-center rounded-xl">
                <p className="text-2xl font-black text-green-400">${financialPlan.monthlySavings}</p>
                <p className="text-xs text-white/60 uppercase">Monthly Savings</p>
              </div>
              <div className="glass p-4 text-center rounded-xl">
                <p className="text-2xl font-black text-blue-400">${financialPlan.recommendedSalary}</p>
                <p className="text-xs text-white/60 uppercase">Recommended Salary</p>
              </div>
              <div className="glass p-4 text-center rounded-xl">
                <p className="text-2xl font-black text-purple-400">{financialPlan.timeline.months}mo</p>
                <p className="text-xs text-white/60 uppercase">Timeline</p>
              </div>
            </div>

            {/* Investment Allocation */}
            <div className="mb-6">
              <h4 className="text-sm font-bold uppercase tracking-widest mb-3 text-white/80">Investment Allocation</h4>
              <div className="space-y-2">
                {Object.entries(financialPlan.investmentAllocation).map(([asset, percentage]) => (
                  <div key={asset} className="flex items-center justify-between">
                    <span className="text-sm text-white/80 capitalize">{asset}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 bg-white/10 h-2 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-400 to-blue-400"
                          style={{ width: `${percentage * 100}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-cyan-400 w-12 text-right">
                        {Math.round(percentage * 100)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="glass p-6 rounded-2xl">
            <h3 className="text-lg font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-400" />
              Financial Timeline
            </h3>

            <div className="space-y-3">
              {financialPlan.timeline.milestones.map((milestone) => (
                <div key={milestone.month} className="flex items-center gap-4 glass p-3 rounded-lg">
                  <div className="w-8 h-8 bg-amber-400/10 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-amber-400">{milestone.month}mo</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white/90">{milestone.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-amber-400">{milestone.target}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Side Hustle Ideas */}
          <div className="glass p-6 rounded-2xl">
            <h3 className="text-lg font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              Side Hustle Ideas
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {financialPlan.sideHustleIdeas.map((idea, index) => (
                <div key={index} className="glass p-3 rounded-lg">
                  <p className="text-sm text-white/90">{idea}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}