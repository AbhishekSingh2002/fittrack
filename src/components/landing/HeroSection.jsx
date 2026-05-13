import React, { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Play, Flame, Zap, TrendingUp, Users } from 'lucide-react'
import Button from '@/components/ui/Button'

function FloatingCard({ className, children }) {
  return (
    <div className={`absolute glass rounded-2xl px-4 py-3 shadow-xl border border-white/10 ${className}`}>
      {children}
    </div>
  )
}

export default function HeroSection() {
  const navigate = useNavigate()
  const circleRef = useRef(null)

  useEffect(() => {
    let frame
    let angle = 0
    const animate = () => {
      angle += 0.003
      if (circleRef.current) {
        circleRef.current.style.transform = `rotate(${angle}rad)`
      }
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden animated-gradient">
      {/* Noise overlay */}
      <div className="absolute inset-0 noise opacity-40 pointer-events-none" />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-accent-500/8 blur-[80px] pointer-events-none" />

      {/* Rotating ring */}
      <div
        ref={circleRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-primary-500/10 pointer-events-none"
        style={{ borderStyle: 'dashed' }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-white/5 pointer-events-none" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(34,197,94,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.15) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center pt-24 pb-16">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary-500/30 bg-primary-500/10 text-primary-400 text-sm font-medium mb-8 backdrop-blur-sm">
          <Zap size={14} fill="currentColor" />
          <span>Trusted by 50,000+ athletes worldwide</span>
          <span className="flex h-2 w-2 rounded-full bg-primary-400 animate-pulse" />
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.0] tracking-tight mb-6">
          Transform Your
          <br />
          <span className="relative inline-block">
            <span className="gradient-text">Fitness Journey</span>
            <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 400 12" fill="none">
              <path d="M2 9C50 3 150 1 200 5C250 9 350 9 398 5" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
            </svg>
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-white/60 mb-10 leading-relaxed">
          AI-powered workouts, nutrition plans, and real-time analytics — all in one beautiful platform built for athletes who demand more.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Button
            size="xl"
            variant="gradient"
            onClick={() => navigate('/auth')}
            className="w-full sm:w-auto text-base font-bold px-8"
          >
            <Flame size={20} />
            Start For Free
          </Button>
          <button className="group inline-flex items-center gap-3 px-6 py-4 rounded-2xl border border-white/20 text-white hover:bg-white/10 transition-all duration-200">
            <div className="h-9 w-9 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
              <Play size={16} className="text-white ml-0.5" fill="white" />
            </div>
            <span className="font-semibold">Watch Demo</span>
          </button>
        </div>

        {/* Stats bar */}
        <div className="flex items-center justify-center gap-8 sm:gap-16 text-white/60 text-sm mb-16">
          {[
            { icon: <Users size={16} />, label: '50K+ Athletes' },
            { icon: <TrendingUp size={16} />, label: '2M+ Workouts' },
            { icon: <Flame size={16} />, label: '98% Hit Goals' },
          ].map((stat, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="text-primary-400">{stat.icon}</span>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Dashboard preview */}
        <div className="relative max-w-4xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-[0_40px_120px_rgba(0,0,0,0.6)] backdrop-blur-sm">
            {/* Mock dashboard UI */}
            <div className="bg-[#0d0d0d] p-4 sm:p-6">
              {/* Top bar */}
              <div className="flex items-center gap-2 mb-4">
                <div className="h-3 w-3 rounded-full bg-red-500/80" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                <div className="h-3 w-3 rounded-full bg-green-500/80" />
                <div className="flex-1 mx-4 h-6 bg-white/5 rounded-lg" />
              </div>
              
              {/* Dashboard preview content */}
              <div className="grid grid-cols-4 gap-3 mb-4">
                {[
                  { label: 'Calories', value: '2,847', color: 'from-orange-500/20 to-orange-500/5', border: 'border-orange-500/20' },
                  { label: 'Workouts', value: '5/wk', color: 'from-primary-500/20 to-primary-500/5', border: 'border-primary-500/20' },
                  { label: 'Streak', value: '14d 🔥', color: 'from-yellow-500/20 to-yellow-500/5', border: 'border-yellow-500/20' },
                  { label: 'Progress', value: '73%', color: 'from-blue-500/20 to-blue-500/5', border: 'border-blue-500/20' },
                ].map((card, i) => (
                  <div key={i} className={`rounded-xl p-3 bg-gradient-to-br ${card.color} border ${card.border}`}>
                    <div className="text-white/40 text-xs mb-1">{card.label}</div>
                    <div className="text-white font-bold text-lg">{card.value}</div>
                  </div>
                ))}
              </div>

              {/* Chart area */}
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2 rounded-xl bg-white/3 border border-white/5 p-4 h-32 flex items-end gap-2">
                  {[40, 65, 30, 80, 55, 90, 70].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t-sm bg-gradient-to-t from-primary-500 to-lime-400 opacity-80" style={{ height: `${h}%` }} />
                  ))}
                </div>
                <div className="rounded-xl bg-white/3 border border-white/5 p-4 space-y-2">
                  {['Squat 4×8', 'Deadlift 3×5', 'Press 3×10'].map((ex, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className={`h-2 w-2 rounded-full ${i === 0 ? 'bg-primary-500' : 'bg-white/20'}`} />
                      <span className="text-white/50 text-xs">{ex}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Floating cards */}
          <FloatingCard className="-left-4 sm:-left-12 top-8 animate-float z-20">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-xl bg-primary-500/20 flex items-center justify-center">
                <Flame size={16} className="text-primary-400" />
              </div>
              <div>
                <div className="text-xs text-white/50">Today</div>
                <div className="text-sm font-semibold text-white">+420 kcal</div>
              </div>
            </div>
          </FloatingCard>

          <FloatingCard className="-right-4 sm:-right-12 bottom-12 animate-float-delayed z-20">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                <Zap size={16} className="text-yellow-400" fill="currentColor" />
              </div>
              <div>
                <div className="text-xs text-white/50">🔥 Streak</div>
                <div className="text-sm font-semibold text-white">14 Days!</div>
              </div>
            </div>
          </FloatingCard>
        </div>
      </div>
    </section>
  )
}
