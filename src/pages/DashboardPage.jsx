import React, { useState, useEffect } from 'react'
import { Bell, Search } from 'lucide-react'
import StatsCard from '@/components/dashboard/StatsCard'
import ActivityChart from '@/components/dashboard/ActivityChart'
import WorkoutCard from '@/components/dashboard/WorkoutCard'
import QuickActions from '@/components/dashboard/QuickActions'
import { dashboardStats, recentMeals } from '@/data/dashboard'
import { DashboardSkeleton } from '@/components/ui/Skeleton'
import useAuthStore from '@/store/authStore'
import { getInitials } from '@/lib/utils'

function WelcomeHeader({ user }) {
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const emojis = ['☀️', '🌤', '🌙']
  const emoji = hour < 12 ? emojis[0] : hour < 17 ? emojis[1] : emojis[2]

  return (
    <div className="flex items-start justify-between flex-wrap gap-4">
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-2xl bg-primary-500 flex items-center justify-center text-white font-bold text-lg shadow-glow-sm flex-shrink-0">
          {user?.avatar ? (
            <img src={user.avatar} alt="" className="h-full w-full rounded-2xl object-cover" />
          ) : (
            getInitials(user?.fullName)
          )}
        </div>
        <div>
          <p className="text-sm text-gray-400 dark:text-gray-500">{greeting} {emoji}</p>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white">
            {user?.fullName?.split(' ')[0] || 'Athlete'}! 👋
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-100 dark:bg-[#1a1a1a] border border-transparent focus-within:border-primary-300 dark:focus-within:border-primary-700 transition-all">
          <Search size={16} className="text-gray-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search workouts..."
            className="bg-transparent text-sm text-gray-700 dark:text-gray-300 placeholder-gray-400 focus:outline-none w-40"
          />
        </div>

        {/* Notifications */}
        <button className="relative h-10 w-10 rounded-xl bg-gray-100 dark:bg-[#1a1a1a] flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-[#222] transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary-500 ring-2 ring-white dark:ring-[#111]" />
        </button>
      </div>
    </div>
  )
}

function GoalProgressBanner({ user }) {
  const goals = user?.goals || []
  if (goals.length === 0) return null

  const goalEmojis = {
    'lose-weight': '🔥', 'build-muscle': '💪', 'stay-active': '🏃',
    'flexibility': '🧘', 'eat-healthy': '🥗', 'reduce-stress': '🧠'
  }
  const goalLabels = {
    'lose-weight': 'Lose Weight', 'build-muscle': 'Build Muscle', 'stay-active': 'Stay Active',
    'flexibility': 'Flexibility', 'eat-healthy': 'Eat Healthy', 'reduce-stress': 'Reduce Stress'
  }

  return (
    <div className="bg-gradient-to-r from-primary-500/10 via-lime-400/5 to-transparent border border-primary-200 dark:border-primary-900 rounded-2xl p-4 flex items-center gap-4 flex-wrap">
      <div className="flex items-center gap-2">
        <div className="h-8 w-8 rounded-xl bg-primary-500 flex items-center justify-center">
          <span className="text-xs font-bold text-white">73%</span>
        </div>
        <div>
          <div className="text-xs text-gray-500 dark:text-gray-400">Monthly Goal Progress</div>
          <div className="text-sm font-bold text-gray-900 dark:text-white">You're on track! 🚀</div>
        </div>
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        {goals.slice(0, 3).map(g => (
          <span key={g} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white dark:bg-[#1a1a1a] border border-gray-100 dark:border-[#222] text-xs font-medium text-gray-700 dark:text-gray-300">
            {goalEmojis[g]} {goalLabels[g]}
          </span>
        ))}
      </div>
    </div>
  )
}

function MealSummary() {
  const consumed = recentMeals.reduce((s, m) => s + m.calories, 0)
  const target = 2200
  const pct = Math.min((consumed / target) * 100, 100)

  return (
    <div className="bg-white dark:bg-[#111] rounded-2xl border border-gray-100 dark:border-[#1f1f1f] p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-gray-900 dark:text-white">Today's Nutrition</h3>
        <span className="text-xs text-primary-600 dark:text-primary-400 font-semibold">{consumed} / {target} kcal</span>
      </div>

      {/* Macro bar */}
      <div className="h-3 bg-gray-100 dark:bg-[#222] rounded-full overflow-hidden mb-4">
        <div
          className="h-full bg-gradient-to-r from-orange-400 via-primary-500 to-blue-400 rounded-full transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Macros */}
      <div className="grid grid-cols-3 gap-3 mb-4 text-center">
        {[
          { label: 'Protein', val: '142g', pct: 71, color: 'bg-blue-500' },
          { label: 'Carbs', val: '198g', pct: 58, color: 'bg-orange-500' },
          { label: 'Fat', val: '64g', pct: 82, color: 'bg-purple-500' },
        ].map(m => (
          <div key={m.label} className="p-3 rounded-xl bg-gray-50 dark:bg-[#1a1a1a]">
            <div className="text-sm font-bold text-gray-900 dark:text-white">{m.val}</div>
            <div className="text-xs text-gray-400 mb-2">{m.label}</div>
            <div className="h-1 bg-gray-200 dark:bg-[#333] rounded-full overflow-hidden">
              <div className={`h-full ${m.color} rounded-full`} style={{ width: `${m.pct}%` }} />
            </div>
          </div>
        ))}
      </div>

      {/* Recent meals */}
      <div className="space-y-2">
        {recentMeals.map(meal => (
          <div key={meal.id} className="flex items-center justify-between py-2 border-b border-gray-50 dark:border-[#1a1a1a] last:border-0">
            <div>
              <div className="text-sm font-medium text-gray-800 dark:text-gray-200">{meal.name}</div>
              <div className="text-xs text-gray-400">{meal.time} · {meal.type}</div>
            </div>
            <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{meal.calories} kcal</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const { user } = useAuthStore()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(t)
  }, [])

  if (loading) {
    return (
      <div className="p-6 sm:p-8">
        <div className="animate-pulse h-14 bg-gray-100 dark:bg-gray-800 rounded-2xl mb-8 w-72" />
        <DashboardSkeleton />
      </div>
    )
  }

  return (
    <div className="p-5 sm:p-8 pb-24 lg:pb-8 space-y-6 max-w-7xl mx-auto">
      {/* Welcome */}
      <WelcomeHeader user={user} />

      {/* Goal Banner */}
      <GoalProgressBanner user={user} />

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {dashboardStats.map((stat, i) => (
          <StatsCard key={stat.id} stat={stat} index={i} />
        ))}
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart - 2 cols */}
        <div className="lg:col-span-2">
          <ActivityChart />
        </div>
        {/* Quick actions */}
        <div>
          <QuickActions />
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WorkoutCard />
        <MealSummary />
      </div>
    </div>
  )
}
