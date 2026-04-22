import { useState } from 'react';
import { Heart, Target, Calendar, TrendingUp, Apple, Dumbbell, Scale, Ruler, User, Activity } from 'lucide-react';
import { motion } from 'motion/react';
import { HealthProfile, HealthPlan } from '../types';
import { cn } from '../lib/utils';

interface Props {
  healthProfile?: HealthProfile;
  healthPlan?: HealthPlan;
  onUpdateProfile: (profile: HealthProfile) => void;
  onGeneratePlan: () => void;
}

export default function HealthTracker({ healthProfile, healthPlan, onUpdateProfile, onGeneratePlan }: Props) {
  const [isEditing, setIsEditing] = useState(!healthProfile);
  const [formData, setFormData] = useState<HealthProfile>(healthProfile || {
    weight: 70,
    height: 170,
    age: 25,
    gender: 'male',
    activityLevel: 'moderate',
    fitnessGoal: 'maintain',
    weeklyWorkouts: 3,
    dietaryRestrictions: []
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(formData);
    setIsEditing(false);
    onGeneratePlan();
  };

  const bmi = formData.weight / ((formData.height / 100) ** 2);
  const getBmiCategory = (bmi: number) => {
    if (bmi < 18.5) return { category: 'Underweight', color: 'text-blue-400' };
    if (bmi < 25) return { category: 'Normal', color: 'text-green-400' };
    if (bmi < 30) return { category: 'Overweight', color: 'text-yellow-400' };
    return { category: 'Obese', color: 'text-red-400' };
  };

  return (
    <div className="space-y-6">
      {/* Profile Setup */}
      <div className="glass p-6 rounded-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold uppercase tracking-widest flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-400" />
            Health Profile
          </h2>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-rose-400/10 text-rose-400 rounded-lg hover:bg-rose-400/20 transition-colors"
            >
              Edit Profile
            </button>
          )}
        </div>

        {isEditing ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80 flex items-center gap-2">
                  <Scale className="w-4 h-4" />
                  Weight (kg)
                </label>
                <input
                  type="number"
                  value={formData.weight}
                  onChange={(e) => setFormData(prev => ({ ...prev, weight: Number(e.target.value) }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-rose-400"
                  min="30"
                  max="300"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80 flex items-center gap-2">
                  <Ruler className="w-4 h-4" />
                  Height (cm)
                </label>
                <input
                  type="number"
                  value={formData.height}
                  onChange={(e) => setFormData(prev => ({ ...prev, height: Number(e.target.value) }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-rose-400"
                  min="100"
                  max="250"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Age
                </label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData(prev => ({ ...prev, age: Number(e.target.value) }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-rose-400"
                  min="10"
                  max="120"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Gender</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData(prev => ({ ...prev, gender: e.target.value as any }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-rose-400"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Activity Level</label>
                <select
                  value={formData.activityLevel}
                  onChange={(e) => setFormData(prev => ({ ...prev, activityLevel: e.target.value as any }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-rose-400"
                >
                  <option value="sedentary">Sedentary (little exercise)</option>
                  <option value="light">Light (light exercise 1-3 days/week)</option>
                  <option value="moderate">Moderate (moderate exercise 3-5 days/week)</option>
                  <option value="active">Active (hard exercise 6-7 days/week)</option>
                  <option value="very_active">Very Active (very hard exercise & physical job)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Fitness Goal</label>
                <select
                  value={formData.fitnessGoal}
                  onChange={(e) => setFormData(prev => ({ ...prev, fitnessGoal: e.target.value as any }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-rose-400"
                >
                  <option value="lose_weight">Lose Weight</option>
                  <option value="maintain">Maintain Weight</option>
                  <option value="gain_muscle">Gain Muscle</option>
                  <option value="improve_fitness">Improve Fitness</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80 flex items-center gap-2">
                  <Dumbbell className="w-4 h-4" />
                  Weekly Workouts
                </label>
                <input
                  type="number"
                  value={formData.weeklyWorkouts}
                  onChange={(e) => setFormData(prev => ({ ...prev, weeklyWorkouts: Number(e.target.value) }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-rose-400"
                  min="0"
                  max="7"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Target Weight (kg) - Optional</label>
                <input
                  type="number"
                  value={formData.targetWeight || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, targetWeight: Number(e.target.value) || undefined }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-rose-400"
                  placeholder="Leave empty if no target"
                />
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                className="px-6 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition-colors"
              >
                Save Profile
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-6 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass p-4 flex items-center gap-4 rounded-xl">
              <div className="p-3 rounded-xl bg-rose-400/10">
                <Scale className="w-5 h-5 text-rose-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-white/90">Weight</p>
                <p className="text-xl font-black text-rose-400">{healthProfile?.weight}kg</p>
              </div>
            </div>

            <div className="glass p-4 flex items-center gap-4 rounded-xl">
              <div className="p-3 rounded-xl bg-blue-400/10">
                <Ruler className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-white/90">Height</p>
                <p className="text-xl font-black text-blue-400">{healthProfile?.height}cm</p>
              </div>
            </div>

            <div className="glass p-4 flex items-center gap-4 rounded-xl">
              <div className="p-3 rounded-xl bg-green-400/10">
                <Activity className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-white/90">BMI</p>
                <p className={cn("text-xl font-black", getBmiCategory(bmi).color)}>
                  {bmi.toFixed(1)}
                </p>
                <p className="text-xs text-white/60">{getBmiCategory(bmi).category}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Health Plan */}
      {healthPlan && (
        <div className="space-y-6">
          {/* Nutrition Plan */}
          <div className="glass p-6 rounded-2xl">
            <h3 className="text-lg font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <Apple className="w-5 h-5 text-green-400" />
              Nutrition Plan
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="glass p-4 text-center rounded-xl">
                <p className="text-2xl font-black text-cyan-400">{healthPlan.dailyCalories}</p>
                <p className="text-xs text-white/60 uppercase">Daily Calories</p>
              </div>
              <div className="glass p-4 text-center rounded-xl">
                <p className="text-2xl font-black text-rose-400">{healthPlan.macros.protein}g</p>
                <p className="text-xs text-white/60 uppercase">Protein</p>
              </div>
              <div className="glass p-4 text-center rounded-xl">
                <p className="text-2xl font-black text-amber-400">{healthPlan.macros.carbs}g</p>
                <p className="text-xs text-white/60 uppercase">Carbs</p>
              </div>
              <div className="glass p-4 text-center rounded-xl">
                <p className="text-2xl font-black text-purple-400">{healthPlan.macros.fat}g</p>
                <p className="text-xs text-white/60 uppercase">Fat</p>
              </div>
            </div>
          </div>

          {/* Weekly Schedule */}
          <div className="glass p-6 rounded-2xl">
            <h3 className="text-lg font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-purple-400" />
              Weekly Schedule
            </h3>

            <div className="space-y-3">
              {healthPlan.weeklySchedule.map((day, index) => (
                <div key={day.day} className="glass p-4 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-white/90">{day.day}</h4>
                    <div className="flex gap-2">
                      {day.workouts.map((workout, i) => (
                        <span key={i} className="px-2 py-1 bg-purple-400/10 text-purple-400 text-xs rounded">
                          {workout}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {day.meals.map((meal, i) => (
                      <span key={i} className="px-2 py-1 bg-green-400/10 text-green-400 text-xs rounded">
                        {meal}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="glass p-6 rounded-2xl">
            <h3 className="text-lg font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-cyan-400" />
              Fitness Timeline
            </h3>

            <div className="mb-4">
              <p className="text-sm text-white/60 mb-4">
                Estimated {healthPlan.timeline.weeks} weeks to reach your goal
              </p>
              <div className="space-y-2">
                {healthPlan.timeline.milestones.map((milestone) => (
                  <div key={milestone.week} className="flex items-center gap-4 glass p-3 rounded-lg">
                    <div className="w-8 h-8 bg-cyan-400/10 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-cyan-400">{milestone.week}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white/90">Week {milestone.week}</p>
                      <p className="text-xs text-white/60">{milestone.description}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-cyan-400">{milestone.target}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}