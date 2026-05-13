import React, { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { testimonials } from '@/data/index'
import { cn } from '@/lib/utils'

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={14} className={i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 dark:text-gray-700'} />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  const next = () => { setDirection(1); setCurrent(i => (i + 1) % testimonials.length) }
  const prev = () => { setDirection(-1); setCurrent(i => (i - 1 + testimonials.length) % testimonials.length) }

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-gray-50 dark:bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-tag mb-4 inline-flex">💬 Real Stories</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Athletes love{' '}
            <span className="gradient-text">FitTrack</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />)}
            </div>
            <span className="text-gray-500 dark:text-gray-400 text-sm">4.9/5 from 2,000+ reviews</span>
          </div>
        </div>

        {/* Desktop grid */}
        <div className="hidden lg:grid grid-cols-3 gap-6 mb-8">
          {testimonials.slice(0, 3).map((t, i) => (
            <div
              key={t.id}
              className={cn(
                'p-6 rounded-3xl bg-white dark:bg-[#111] border border-gray-100 dark:border-[#1f1f1f]',
                'hover:border-primary-200 dark:hover:border-primary-800 hover:shadow-glow-sm transition-all duration-300',
                i === 1 && '-mt-4'
              )}
            >
              <StarRating rating={t.rating} />
              <p className="mt-4 mb-5 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className={`h-10 w-10 rounded-xl ${t.avatarColor} flex items-center justify-center text-white font-bold text-sm`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white text-sm">{t.name}</div>
                  <div className="text-xs text-gray-400">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile/Tablet carousel */}
        <div className="lg:hidden relative">
          <div className="overflow-hidden rounded-3xl">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map(t => (
                <div key={t.id} className="min-w-full p-6 bg-white dark:bg-[#111] border border-gray-100 dark:border-[#1f1f1f] rounded-3xl">
                  <StarRating rating={t.rating} />
                  <p className="mt-4 mb-5 text-gray-600 dark:text-gray-300 leading-relaxed">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className={`h-10 w-10 rounded-xl ${t.avatarColor} flex items-center justify-center text-white font-bold`}>
                      {t.avatar}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">{t.name}</div>
                      <div className="text-sm text-gray-400">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button onClick={prev} className="h-10 w-10 rounded-xl border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <ChevronLeft size={20} className="text-gray-600 dark:text-gray-400" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={cn('h-2 rounded-full transition-all duration-300', i === current ? 'w-6 bg-primary-500' : 'w-2 bg-gray-200 dark:bg-gray-700')}
                />
              ))}
            </div>
            <button onClick={next} className="h-10 w-10 rounded-xl border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <ChevronRight size={20} className="text-gray-600 dark:text-gray-400" />
            </button>
          </div>
        </div>

        {/* Logo wall */}
        <div className="mt-16 text-center">
          <p className="text-sm text-gray-400 dark:text-gray-600 mb-6 uppercase tracking-widest font-medium">Featured In</p>
          <div className="flex items-center justify-center gap-8 sm:gap-12 flex-wrap">
            {['TechCrunch', 'Forbes', 'Wired', 'Men\'s Health', 'Runner\'s World'].map(brand => (
              <span key={brand} className="text-gray-300 dark:text-gray-700 font-bold text-lg tracking-tight hover:text-gray-500 dark:hover:text-gray-500 transition-colors cursor-default">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
