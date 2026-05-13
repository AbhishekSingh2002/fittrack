import React, { useState } from 'react'
import { Check } from 'lucide-react'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const activityLevels = [
  {
    id: 'sedentary',
    emoji: '🪑',
    label: 'Sedentary',
    desc: 'Desk job, minimal movement throughout the day',
    detail: 'Less than 5,000 steps/day',
  },
  {
    id: 'lightly-active',
    emoji: '🚶',
    label: 'Lightly Active',
    desc: 'Light exercise 1-2 days per week',
    detail: '5,000–7,500 steps/day',
  },
  {
    id: 'moderately-active',
    emoji: '🏃',
    label: 'Moderately Active',
    desc: 'Moderate exercise 3-4 days per week',
    detail: '7,500–10,000 steps/day',
  },
  {
    id: 'very-active',
    emoji: '⚡',
    label: 'Very Active',
    desc: 'Hard exercise 5+ days per week',
    detail: '10,000–12,500 steps/day',
  },
  {
    id: 'athlete',
    emoji: '🏆',
    label: 'Athlete',
    desc: 'Intense training twice a day or professional sport',
    detail: '12,500+ steps/day',
  },
]

export default function ActivityStep({ onNext, onBack, onSkip, data }) {
  const [selected, setSelected] = useState(data?.activityLevel || '')

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          How active are you?
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Be honest — we'll calibrate your plan accordingly.
        </p>
      </div>

      <div className="space-y-2.5">
        {activityLevels.map((level) => {
          const isSelected = selected === level.id
          return (
            <button
              key={level.id}
              type="button"
              onClick={() => setSelected(level.id)}
              className={cn(
                'w-full text-left flex items-center gap-4 p-4 rounded-2xl border-2 transition-all duration-200',
                isSelected
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/40 shadow-glow-sm'
                  : 'border-gray-100 dark:border-[#222] bg-white dark:bg-[#1a1a1a] hover:border-gray-200 dark:hover:border-[#333]',
                'active:scale-[0.99]'
              )}
            >
              <span className="text-2xl flex-shrink-0">{level.emoji}</span>
              <div className="flex-1 min-w-0">
                <div className={cn('font-semibold text-sm', isSelected ? 'text-primary-700 dark:text-primary-300' : 'text-gray-900 dark:text-white')}>
                  {level.label}
                </div>
                <div className="text-xs text-gray-400 dark:text-gray-500 mt-0.5 truncate">{level.desc}</div>
                <div className="text-xs text-primary-500/60 mt-0.5">{level.detail}</div>
              </div>
              <div className={cn(
                'h-5 w-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all',
                isSelected ? 'bg-primary-500 border-primary-500' : 'border-gray-300 dark:border-gray-600'
              )}>
                {isSelected && <Check size={12} className="text-white" strokeWidth={3} />}
              </div>
            </button>
          )
        })}
      </div>

      {/* Skip option */}
      <div className="text-center mt-4">
        <button
          type="button"
          onClick={onSkip}
          className="text-sm text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 underline underline-offset-2 transition-colors"
        >
          Skip for now
        </button>
      </div>

      {/* Nav */}
      <div className="flex gap-3 mt-6">
        <Button variant="secondary" size="lg" onClick={onBack} className="flex-1">← Back</Button>
        <Button size="lg" onClick={() => onNext({ activityLevel: selected })} disabled={!selected} className="flex-[2]">
          Continue →
        </Button>
      </div>
    </div>
  )
}
