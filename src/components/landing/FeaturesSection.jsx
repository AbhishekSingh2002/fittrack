import React, { useRef, useEffect, useState } from 'react'
import { Dumbbell, Apple, BarChart3, Users, ArrowRight } from 'lucide-react'
import { features } from '@/data/index'
import { cn } from '@/lib/utils'

const iconMap = { Dumbbell, Apple, BarChart3, Users }

function FeatureCard({ feature, index }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const Icon = iconMap[feature.icon]

  return (
    <div
      ref={ref}
      className={cn(
        'group relative p-6 sm:p-8 rounded-3xl border bg-white dark:bg-[#111] border-gray-100 dark:border-[#1f1f1f]',
        'hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-glow-sm',
        'transition-all duration-500 cursor-pointer overflow-hidden',
        'opacity-0 translate-y-8',
        visible && 'opacity-100 translate-y-0'
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Background glow on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 to-primary-500/0 group-hover:from-primary-500/3 group-hover:to-transparent transition-all duration-500" />

      <div className={cn('inline-flex p-3 rounded-2xl mb-5', feature.bg)}>
        <Icon size={24} className={feature.color} />
      </div>

      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
        {feature.title}
      </h3>
      <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4">
        {feature.description}
      </p>

      <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 dark:text-primary-400 opacity-0 group-hover:opacity-100 transition-all duration-200 -translate-x-2 group-hover:translate-x-0">
        Learn more <ArrowRight size={14} />
      </span>
    </div>
  )
}

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 sm:py-32 bg-gray-50 dark:bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-tag mb-4 inline-flex">⚡ Everything You Need</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Built for{' '}
            <span className="gradient-text">serious athletes</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            From beginner to elite — FitTrack adapts to your level and helps you reach goals you never thought possible.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-primary-500/10 via-primary-500/5 to-transparent border border-primary-200 dark:border-primary-900">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Ready to go beyond your limits?</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">Join 50,000+ athletes already crushing their goals.</p>
            </div>
            <a
              href="/auth"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-500 hover:bg-primary-600 text-white font-semibold text-sm transition-all active:scale-95 shadow-glow-sm hover:shadow-glow-green whitespace-nowrap"
            >
              Start Free Today <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
