import React from 'react'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

const stepLabels = ['Account', 'Details', 'Goals', 'Activity', 'Profile']

export default function StepIndicator({ currentStep, totalSteps = 5 }) {
  return (
    <div className="w-full">
      {/* Progress bar */}
      <div className="h-1.5 bg-gray-100 dark:bg-[#222] rounded-full mb-6 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary-500 to-lime-400 rounded-full transition-all duration-700 ease-out"
          style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
        />
      </div>

      {/* Steps */}
      <div className="flex items-center justify-between mb-2">
        {stepLabels.map((label, i) => {
          const step = i + 1
          const isDone = step < currentStep
          const isCurrent = step === currentStep

          return (
            <div key={step} className="flex flex-col items-center gap-1.5">
              <div
                className={cn(
                  'h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300',
                  isDone && 'bg-primary-500 text-white shadow-glow-sm',
                  isCurrent && 'bg-primary-500 text-white ring-4 ring-primary-500/20 shadow-glow-sm',
                  !isDone && !isCurrent && 'bg-gray-100 dark:bg-[#222] text-gray-400 dark:text-gray-600'
                )}
              >
                {isDone ? <Check size={16} strokeWidth={3} /> : step}
              </div>
              <span
                className={cn(
                  'text-xs font-medium hidden sm:block transition-colors',
                  isCurrent ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400 dark:text-gray-600'
                )}
              >
                {label}
              </span>
            </div>
          )
        })}
      </div>

      {/* Mobile step label */}
      <div className="sm:hidden text-center">
        <span className="text-sm font-semibold text-gray-900 dark:text-white">
          {stepLabels[currentStep - 1]}
        </span>
        <span className="text-sm text-gray-400 ml-2">
          Step {currentStep} of {totalSteps}
        </span>
      </div>
    </div>
  )
}
