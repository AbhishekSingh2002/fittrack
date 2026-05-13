import React from 'react'
import { Play, UtensilsCrossed, TrendingUp, Plus, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

const actions = [
  {
    icon: Play,
    label: 'Start Workout',
    desc: 'Leg Day ready',
    color: 'text-primary-500',
    bg: 'bg-primary-50 dark:bg-primary-950',
    border: 'border-primary-200 dark:border-primary-900',
    hot: true,
  },
  {
    icon: UtensilsCrossed,
    label: 'Log Meal',
    desc: 'Track nutrition',
    color: 'text-orange-500',
    bg: 'bg-orange-50 dark:bg-orange-950',
    border: 'border-orange-200 dark:border-orange-900',
  },
  {
    icon: TrendingUp,
    label: 'View Progress',
    desc: 'See your stats',
    color: 'text-blue-500',
    bg: 'bg-blue-50 dark:bg-blue-950',
    border: 'border-blue-200 dark:border-blue-900',
  },
  {
    icon: Plus,
    label: 'Log Activity',
    desc: 'Add custom activity',
    color: 'text-purple-500',
    bg: 'bg-purple-50 dark:bg-purple-950',
    border: 'border-purple-200 dark:border-purple-900',
  },
]

export default function QuickActions() {
  return (
    <div className="bg-white dark:bg-[#111] rounded-2xl border border-gray-100 dark:border-[#1f1f1f] p-6">
      <h3 className="font-bold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        {actions.map(({ icon: Icon, label, desc, color, bg, border, hot }) => (
          <button
            key={label}
            className={cn(
              'relative text-left p-4 rounded-xl border transition-all duration-200 hover:shadow-sm active:scale-[0.97]',
              border,
              'hover:opacity-90'
            )}
          >
            {hot && (
              <div className="absolute -top-1.5 -right-1.5 flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-primary-500 text-white text-[9px] font-bold">
                <Zap size={8} fill="white" />
                GO
              </div>
            )}
            <div className={cn('inline-flex p-2 rounded-lg mb-2', bg)}>
              <Icon size={16} className={color} />
            </div>
            <div className="text-sm font-semibold text-gray-900 dark:text-white leading-tight">{label}</div>
            <div className="text-xs text-gray-400 mt-0.5">{desc}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
