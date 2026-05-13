import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Zap, Flame, TrendingUp, Users } from 'lucide-react'
import Button from '@/components/ui/Button'

export default function SuccessScreen({ userName }) {
  const navigate = useNavigate()

  useEffect(() => {
    // Confetti effect using CSS only (no canvas library needed)
    const colors = ['#22c55e', '#a3e635', '#f97316', '#facc15', '#60a5fa']
    const container = document.getElementById('confetti-container')
    if (!container) return

    const pieces = []
    for (let i = 0; i < 80; i++) {
      const piece = document.createElement('div')
      const color = colors[Math.floor(Math.random() * colors.length)]
      const size = Math.random() * 8 + 4
      const left = Math.random() * 100
      const delay = Math.random() * 2
      const duration = Math.random() * 2 + 2
      const rotation = Math.random() * 360

      piece.style.cssText = `
        position: fixed;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        left: ${left}%;
        top: -20px;
        transform: rotate(${rotation}deg);
        animation: confettiFall ${duration}s ease-in ${delay}s forwards;
        z-index: 9999;
        pointer-events: none;
      `
      container.appendChild(piece)
      pieces.push(piece)
    }

    // Inject keyframes
    const style = document.createElement('style')
    style.textContent = `
      @keyframes confettiFall {
        to {
          transform: rotate(${Math.random() * 720}deg) translateY(110vh);
          opacity: 0;
        }
      }
    `
    document.head.appendChild(style)

    const cleanup = setTimeout(() => {
      pieces.forEach(p => p.remove())
      style.remove()
    }, 5000)

    return () => {
      clearTimeout(cleanup)
      pieces.forEach(p => p.remove())
    }
  }, [])

  return (
    <>
      <div id="confetti-container" />
      <div className="text-center py-8">
        {/* Icon */}
        <div className="relative inline-flex mb-8">
          <div className="h-24 w-24 rounded-3xl bg-gradient-to-br from-primary-500 to-lime-400 flex items-center justify-center shadow-glow-green">
            <Zap size={44} className="text-white" fill="white" />
          </div>
          <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-yellow-400 flex items-center justify-center text-lg shadow-lg">
            🎉
          </div>
        </div>

        <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white mb-3">
          Welcome to FitTrack,
          <br />
          <span className="gradient-text">{userName}!</span>
        </h2>

        <p className="text-gray-500 dark:text-gray-400 text-lg mb-10 max-w-sm mx-auto">
          Your personalized fitness journey starts now. Your plan is ready.
        </p>

        {/* Stats preview */}
        <div className="grid grid-cols-3 gap-4 mb-10 text-center">
          {[
            { icon: <Flame size={20} className="text-orange-500" />, label: 'Workouts Ready', value: '12' },
            { icon: <TrendingUp size={20} className="text-primary-500" />, label: 'Goals Set', value: '3' },
            { icon: <Users size={20} className="text-purple-500" />, label: 'Community', value: '50K+' },
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-2xl bg-gray-50 dark:bg-[#1a1a1a] border border-gray-100 dark:border-[#222]">
              <div className="flex justify-center mb-2">{item.icon}</div>
              <div className="text-lg font-black text-gray-900 dark:text-white">{item.value}</div>
              <div className="text-xs text-gray-400">{item.label}</div>
            </div>
          ))}
        </div>

        <Button
          size="xl"
          variant="gradient"
          className="w-full text-base font-bold"
          onClick={() => navigate('/dashboard')}
        >
          Go to Dashboard →
        </Button>

        <p className="text-sm text-gray-400 mt-4">
          Your personalized plan is ready for you
        </p>
      </div>
    </>
  )
}
