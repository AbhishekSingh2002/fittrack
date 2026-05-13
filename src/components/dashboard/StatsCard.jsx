import React from 'react'
import { TrendingUp, TrendingDown, Flame, Dumbbell, Zap, Target } from 'lucide-react'
import { cn } from '@/lib/utils'

const iconMap = { Flame, Dumbbell, Zap, Target }

export default function StatsCard({ stat, index }) {
  const Icon = iconMap[stat.icon]

  return (
    <div
      className={cn(
        'relative p-5 rounded-2xl bg-white dark:bg-[#111] border border-gray-100 dark:border-[#1f1f1f]',
        'hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 overflow-hidden group'
      )}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-gradient-radial from-gray-50 to-transparent dark:from-white/3 dark:to-transparent -translate-y-8 translate-x-8 group-hover:scale-125 transition-transform duration-500" />

      <div className="relative">
        {/* Icon */}
        <div className={cn('inline-flex p-2.5 rounded-xl mb-4', stat.bg)}>
          <Icon size={20} className={stat.color} />
        </div>

        {/* Value */}
        <div className="flex items-end gap-2 mb-1">
          <span className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tabular-nums">
            {stat.value}
          </span>
          <span className="text-sm text-gray-400 dark:text-gray-500 mb-0.5 font-medium">
            {stat.unit}
          </span>
        </div>

        {/* Label */}
        <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">{stat.label}</p>

        {/* Trend */}
        <div className={cn(
          'inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full',
          stat.trend === 'up'
            ? 'text-primary-700 dark:text-primary-400 bg-primary-50 dark:bg-primary-950'
            : 'text-red-600 bg-red-50 dark:bg-red-950'
        )}>
          {stat.trend === 'up' ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          {stat.change}
        </div>
      </div>
    </div>
  )
}
