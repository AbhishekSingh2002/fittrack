import React, { useState } from 'react'
import { Check, X, Zap } from 'lucide-react'
import { pricingPlans } from '@/data/index'
import { cn } from '@/lib/utils'
import { useNavigate } from 'react-router-dom'

export default function PricingSection() {
  const [annual, setAnnual] = useState(false)
  const navigate = useNavigate()

  return (
    <section id="pricing" className="py-24 sm:py-32 bg-white dark:bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="section-tag mb-4 inline-flex">💎 Pricing</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Invest in your{' '}
            <span className="gradient-text">best self</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg max-w-xl mx-auto mb-8">
            Start free and upgrade when you're ready to unlock your full potential.
          </p>

          {/* Annual toggle */}
          <div className="inline-flex items-center gap-3 p-1.5 rounded-xl bg-gray-100 dark:bg-[#1a1a1a]">
            <button
              onClick={() => setAnnual(false)}
              className={cn('px-5 py-2 rounded-lg text-sm font-semibold transition-all', !annual ? 'bg-white dark:bg-[#111] text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400')}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={cn('px-5 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2', annual ? 'bg-white dark:bg-[#111] text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400')}
            >
              Annual
              <span className="text-xs px-2 py-0.5 rounded-full bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-400 font-bold">-40%</span>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan, i) => (
            <div
              key={plan.id}
              className={cn(
                'relative rounded-3xl p-8 flex flex-col',
                plan.popular
                  ? 'bg-primary-500 text-white shadow-glow-green scale-105 z-10'
                  : 'bg-white dark:bg-[#111] border border-gray-100 dark:border-[#222]',
                'transition-all duration-300'
              )}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-primary-600 text-xs font-bold shadow-lg whitespace-nowrap">
                  <Zap size={12} fill="currentColor" />
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className={cn('text-lg font-bold mb-1', plan.popular ? 'text-white' : 'text-gray-900 dark:text-white')}>
                  {plan.name}
                </h3>
                <p className={cn('text-sm', plan.popular ? 'text-white/70' : 'text-gray-400 dark:text-gray-500')}>
                  {plan.description}
                </p>
              </div>

              <div className="mb-8">
                <div className={cn('text-5xl font-black tracking-tight', plan.popular ? 'text-white' : 'text-gray-900 dark:text-white')}>
                  ${plan.price === 0 ? '0' : annual ? Math.round(plan.price * 0.6) : plan.price}
                  <span className={cn('text-lg font-medium ml-1', plan.popular ? 'text-white/60' : 'text-gray-400')}>
                    {plan.price === 0 ? '' : `/${plan.period}`}
                  </span>
                </div>
                {annual && plan.price > 0 && (
                  <div className={cn('text-xs mt-1', plan.popular ? 'text-white/60' : 'text-gray-400')}>
                    Billed annually (was ${plan.price}/mo)
                  </div>
                )}
              </div>

              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-3">
                    <span className={cn('mt-0.5 flex-shrink-0 h-5 w-5 rounded-full flex items-center justify-center',
                      plan.popular ? 'bg-white/20' : 'bg-primary-50 dark:bg-primary-950'
                    )}>
                      <Check size={12} className={plan.popular ? 'text-white' : 'text-primary-500'} strokeWidth={3} />
                    </span>
                    <span className={cn('text-sm', plan.popular ? 'text-white/90' : 'text-gray-600 dark:text-gray-400')}>
                      {f}
                    </span>
                  </li>
                ))}
                {plan.missing.map(f => (
                  <li key={f} className="flex items-start gap-3 opacity-40">
                    <span className="mt-0.5 flex-shrink-0 h-5 w-5 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                      <X size={12} className="text-gray-400" strokeWidth={3} />
                    </span>
                    <span className={cn('text-sm', plan.popular ? 'text-white/60' : 'text-gray-400')}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => navigate('/auth')}
                className={cn(
                  'w-full py-3.5 rounded-xl font-bold text-sm transition-all active:scale-95',
                  plan.popular
                    ? 'bg-white text-primary-600 hover:bg-primary-50'
                    : 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-700 dark:hover:bg-gray-100'
                )}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-400 text-sm mt-10">
          No credit card required. Cancel anytime. 30-day money-back guarantee.
        </p>
      </div>
    </section>
  )
}
