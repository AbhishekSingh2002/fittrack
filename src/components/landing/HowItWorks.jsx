import React, { useRef, useEffect, useState } from 'react'
import { UserPlus, Sparkles, TrendingUp } from 'lucide-react'
import { howItWorks } from '@/data/index'
import { cn } from '@/lib/utils'

const iconMap = { UserPlus, Sparkles, TrendingUp }

export default function HowItWorks() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="how-it-works" className="py-24 sm:py-32 bg-white dark:bg-[#0d0d0d]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-tag mb-4 inline-flex">🚀 Simple Process</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Go from zero to{' '}
            <span className="gradient-text">athlete</span>
            <br />in three steps
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg max-w-xl mx-auto">
            No complicated setup. No learning curve. Just results.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-primary-300 dark:via-primary-700 to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 relative">
            {howItWorks.map((step, i) => {
              const Icon = iconMap[step.icon]
              return (
                <div
                  key={step.step}
                  className={cn(
                    'relative text-center flex flex-col items-center transition-all duration-700',
                    visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                  )}
                  style={{ transitionDelay: `${i * 150}ms` }}
                >
                  {/* Step number circle */}
                  <div className="relative mb-6">
                    {/* Outer ring */}
                    <div className={cn(
                      'absolute -inset-3 rounded-full border-2 border-dashed transition-all duration-700',
                      visible ? 'border-primary-300/50 dark:border-primary-700/50 rotate-12' : 'border-transparent rotate-0'
                    )} />
                    {/* Main circle */}
                    <div className="relative h-16 w-16 rounded-full bg-primary-500 flex items-center justify-center shadow-glow-sm group-hover:shadow-glow-green">
                      <Icon size={28} className="text-white" />
                    </div>
                    {/* Step label */}
                    <div className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-xs font-mono text-primary-500 dark:text-primary-400 mb-2 tracking-wider">
                    STEP {step.step}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{step.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed max-w-xs">
                    {step.description}
                  </p>

                  {/* Arrow between steps (mobile) */}
                  {i < howItWorks.length - 1 && (
                    <div className="lg:hidden mt-6 text-gray-300 dark:text-gray-700 text-2xl">↓</div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Bottom visual */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-primary-50 dark:bg-primary-950 border border-primary-200 dark:border-primary-900">
            <div className="flex -space-x-2">
              {['bg-blue-500', 'bg-pink-500', 'bg-amber-500', 'bg-purple-500'].map((color, i) => (
                <div key={i} className={`h-8 w-8 rounded-full ${color} border-2 border-white dark:border-primary-950 flex items-center justify-center text-white text-xs font-bold`}>
                  {['J', 'S', 'M', '+'][i]}
                </div>
              ))}
            </div>
            <span className="text-sm font-medium text-primary-700 dark:text-primary-400">
              Join 50,000+ already on their journey
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
