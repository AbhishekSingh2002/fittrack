import React, { useState } from 'react'
import { Check, Play, ChevronRight } from 'lucide-react'
import { todaysWorkout } from '@/data/dashboard'
import { cn } from '@/lib/utils'

export default function WorkoutCard() {
  const [exercises, setExercises] = useState(todaysWorkout)

  const toggle = (id) => {
    setExercises(prev => prev.map(ex => ex.id === id ? { ...ex, done: !ex.done } : ex))
  }

  const done = exercises.filter(e => e.done).length
  const total = exercises.length
  const pct = Math.round((done / total) * 100)

  return (
    <div className="bg-white dark:bg-[#111] rounded-2xl border border-gray-100 dark:border-[#1f1f1f] p-6 flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="text-xs text-primary-600 dark:text-primary-400 font-semibold uppercase tracking-widest mb-1">Today</div>
          <h3 className="font-bold text-gray-900 dark:text-white">Leg Day 🦵</h3>
          <p className="text-sm text-gray-400 mt-0.5">{done}/{total} exercises · ~60 min</p>
        </div>
        <button className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary-500 text-white text-xs font-bold hover:bg-primary-600 transition-all active:scale-95 shadow-glow-sm">
          <Play size={12} fill="white" />
          Start
        </button>
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-xs text-gray-400 mb-1.5">
          <span>Progress</span>
          <span className="font-semibold text-primary-600 dark:text-primary-400">{pct}%</span>
        </div>
        <div className="h-2 bg-gray-100 dark:bg-[#222] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary-500 to-lime-400 rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Exercise list */}
      <div className="space-y-2 flex-1 overflow-y-auto">
        {exercises.map(ex => (
          <button
            key={ex.id}
            type="button"
            onClick={() => toggle(ex.id)}
            className={cn(
              'w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200',
              ex.done
                ? 'bg-primary-50 dark:bg-primary-950/40'
                : 'hover:bg-gray-50 dark:hover:bg-[#1a1a1a]'
            )}
          >
            {/* Checkbox */}
            <div className={cn(
              'h-5 w-5 flex-shrink-0 rounded-md border-2 flex items-center justify-center transition-all duration-200',
              ex.done
                ? 'bg-primary-500 border-primary-500'
                : 'border-gray-200 dark:border-gray-700'
            )}>
              {ex.done && <Check size={12} className="text-white" strokeWidth={3} />}
            </div>

            <div className="flex-1 min-w-0">
              <span className={cn(
                'text-sm font-medium block truncate transition-colors',
                ex.done ? 'text-primary-700 dark:text-primary-400 line-through opacity-60' : 'text-gray-800 dark:text-gray-200'
              )}>
                {ex.name}
              </span>
              <span className="text-xs text-gray-400">{ex.sets}</span>
            </div>

            <span className={cn(
              'text-xs font-mono px-2 py-0.5 rounded-lg flex-shrink-0',
              ex.done
                ? 'text-primary-500 dark:text-primary-400 bg-primary-50 dark:bg-primary-950'
                : 'text-gray-400 bg-gray-50 dark:bg-[#222]'
            )}>
              {ex.weight}
            </span>
          </button>
        ))}
      </div>

      <button className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 border border-dashed border-primary-200 dark:border-primary-900 rounded-xl hover:bg-primary-50 dark:hover:bg-primary-950/30 transition-all">
        View full plan <ChevronRight size={16} />
      </button>
    </div>
  )
}
