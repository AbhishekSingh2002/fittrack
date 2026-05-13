import React, { useState } from 'react'
import { Check } from 'lucide-react'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const goalOptions = [
  { id: 'lose-weight', emoji: '🔥', label: 'Lose Weight', desc: 'Burn fat & improve body composition' },
  { id: 'build-muscle', emoji: '💪', label: 'Build Muscle', desc: 'Increase strength & muscle mass' },
  { id: 'stay-active', emoji: '🏃', label: 'Stay Active', desc: 'Maintain consistent movement' },
  { id: 'flexibility', emoji: '🧘', label: 'Improve Flexibility', desc: 'Enhance range of motion' },
  { id: 'eat-healthy', emoji: '🥗', label: 'Eat Healthier', desc: 'Build better nutrition habits' },
  { id: 'reduce-stress', emoji: '🧠', label: 'Reduce Stress', desc: 'Mental wellness & recovery' },
]

export default function GoalsStep({ onNext, onBack, data }) {
  const [selected, setSelected] = useState(data?.goals || [])
  const [error, setError] = useState('')

  const toggle = (id) => {
    setError('')
    setSelected(prev => {
      if (prev.includes(id)) return prev.filter(g => g !== id)
      if (prev.length >= 3) { setError('Select up to 3 goals'); return prev }
      return [...prev, id]
    })
  }

  const handleNext = () => {
    if (selected.length === 0) { setError('Please select at least one goal'); return }
    onNext({ goals: selected })
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          What are your goals?
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Select up to 3 goals — we'll build your plan around them.
        </p>
      </div>

      {/* Selection count */}
      {selected.length > 0 && (
        <div className="mb-4 text-sm text-primary-600 dark:text-primary-400 font-medium">
          {selected.length}/3 selected
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-2">
        {goalOptions.map(goal => {
          const isSelected = selected.includes(goal.id)
          return (
            <button
              key={goal.id}
              type="button"
              onClick={() => toggle(goal.id)}
              className={cn(
                'relative text-left p-4 rounded-2xl border-2 transition-all duration-200 group',
                isSelected
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/50 shadow-glow-sm'
                  : 'border-gray-100 dark:border-[#222] bg-white dark:bg-[#1a1a1a] hover:border-primary-200 dark:hover:border-primary-800',
                'active:scale-[0.98]'
              )}
            >
              {/* Checkmark */}
              <div className={cn(
                'absolute top-3 right-3 h-5 w-5 rounded-full border-2 flex items-center justify-center transition-all duration-200',
                isSelected ? 'bg-primary-500 border-primary-500' : 'border-gray-200 dark:border-gray-700'
              )}>
                {isSelected && <Check size={12} className="text-white" strokeWidth={3} />}
              </div>

              <div className="flex items-center gap-3">
                <span className="text-2xl">{goal.emoji}</span>
                <div>
                  <div className={cn('font-semibold text-sm', isSelected ? 'text-primary-700 dark:text-primary-300' : 'text-gray-900 dark:text-white')}>
                    {goal.label}
                  </div>
                  <div className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{goal.desc}</div>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {error && <p className="text-xs text-red-500 mt-2">⚠ {error}</p>}

      {/* Nav */}
      <div className="flex gap-3 mt-8">
        <Button variant="secondary" size="lg" onClick={onBack} className="flex-1">← Back</Button>
        <Button size="lg" onClick={handleNext} disabled={selected.length === 0} className="flex-[2]">
          Continue →
        </Button>
      </div>
    </div>
  )
}
