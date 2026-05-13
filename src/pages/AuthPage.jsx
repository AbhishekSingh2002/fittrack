import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Zap, ArrowLeft } from 'lucide-react'
import { cn } from '@/lib/utils'
import StepIndicator from '@/components/auth/StepIndicator'
import AccountStep from '@/components/auth/AccountStep'
import PersonalDetailsStep from '@/components/auth/PersonalDetailsStep'
import GoalsStep from '@/components/auth/GoalsStep'
import ActivityStep from '@/components/auth/ActivityStep'
import ProfileSetupStep from '@/components/auth/ProfileSetupStep'
import SuccessScreen from '@/components/auth/SuccessScreen'
import useAuthStore from '@/store/authStore'
import ThemeToggle from '@/components/shared/ThemeToggle'

const TOTAL_STEPS = 5

// Fitness tip per step
const stepTips = [
  { quote: '"The hardest part is starting. The rest is just showing up."', author: 'FitTrack Team' },
  { quote: '"Knowing your body is the foundation of every great training plan."', author: 'Sports Science' },
  { quote: '"Clear goals create clear paths. Vague goals create confusion."', author: 'Performance Coach' },
  { quote: '"Your current level is your starting point, not your ceiling."', author: 'Athletic Mindset' },
  { quote: '"Your identity shapes your habits. Become the athlete you want to be."', author: 'James Clear' },
]

export default function AuthPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [completed, setCompleted] = useState(false)
  const { updateOnboardingData, completeOnboarding, onboardingData } = useAuthStore()

  const handleNext = (stepData) => {
    updateOnboardingData(stepData)
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(s => s + 1)
    } else {
      completeOnboarding()
      setCompleted(true)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(s => s - 1)
  }

  const handleSkip = () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(s => s + 1)
    } else {
      completeOnboarding()
      setCompleted(true)
    }
  }

  const tip = stepTips[currentStep - 1]

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-[#080808]">
      {/* Left panel - illustration/quote */}
      <div className="hidden lg:flex lg:w-5/12 xl:w-1/2 relative flex-col animated-gradient overflow-hidden">
        {/* Noise */}
        <div className="absolute inset-0 noise opacity-30 pointer-events-none" />

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-primary-500/15 blur-[80px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-0 w-64 h-64 rounded-full bg-accent-500/10 blur-[60px] pointer-events-none" />

        {/* Logo */}
        <div className="relative z-10 p-8">
          <Link to="/" className="inline-flex items-center gap-2 group">
            <div className="h-9 w-9 rounded-xl bg-primary-500 flex items-center justify-center shadow-glow-sm">
              <Zap size={20} className="text-white" fill="white" />
            </div>
            <span className="text-xl font-bold text-white">FitTrack</span>
          </Link>
        </div>

        {/* Central visual */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-10">
          {/* Animated circles */}
          <div className="relative mb-10">
            <div className="h-40 w-40 rounded-full bg-white/5 border border-white/10 flex items-center justify-center animate-pulse-slow">
              <div className="h-28 w-28 rounded-full bg-white/8 border border-white/15 flex items-center justify-center">
                <div className="h-16 w-16 rounded-full bg-primary-500/30 border border-primary-500/50 flex items-center justify-center shadow-glow-green">
                  <Zap size={28} className="text-primary-400" fill="currentColor" />
                </div>
              </div>
            </div>
            {/* Orbiting dots */}
            {[0, 1, 2, 3].map(i => (
              <div
                key={i}
                className="absolute top-1/2 left-1/2 w-3 h-3"
                style={{
                  transform: `rotate(${i * 90}deg) translateX(80px) translateY(-50%)`,
                }}
              >
                <div className="h-3 w-3 rounded-full bg-primary-400/60 animate-pulse-slow" style={{ animationDelay: `${i * 0.5}s` }} />
              </div>
            ))}
          </div>

          {/* Step indicator visual */}
          <div className="text-center mb-10">
            <div className="text-xs text-white/40 uppercase tracking-[0.2em] mb-2 font-medium">
              Step {currentStep} of {TOTAL_STEPS}
            </div>
            <div className="flex gap-2 justify-center">
              {[...Array(TOTAL_STEPS)].map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    'rounded-full transition-all duration-500',
                    i < currentStep
                      ? 'h-2 w-2 bg-primary-400'
                      : i === currentStep
                      ? 'h-2 w-6 bg-primary-500'
                      : 'h-2 w-2 bg-white/15'
                  )}
                />
              ))}
            </div>
          </div>

          {/* Quote */}
          <div className="text-center max-w-sm">
            <p className="text-white/80 text-lg font-medium leading-relaxed italic mb-3">
              {tip.quote}
            </p>
            <p className="text-white/40 text-sm">— {tip.author}</p>
          </div>
        </div>

        {/* Stats strip */}
        <div className="relative z-10 p-8 flex justify-around border-t border-white/8">
          {[
            { val: '50K+', label: 'Athletes' },
            { val: '2M+', label: 'Workouts' },
            { val: '4.9★', label: 'Rating' },
          ].map(s => (
            <div key={s.label} className="text-center">
              <div className="text-white font-black text-xl">{s.val}</div>
              <div className="text-white/40 text-xs">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-[#1a1a1a]">
          {/* Mobile logo */}
          <Link to="/" className="lg:hidden inline-flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-primary-500 flex items-center justify-center">
              <Zap size={16} className="text-white" fill="white" />
            </div>
            <span className="font-bold text-gray-900 dark:text-white">FitTrack</span>
          </Link>

          {/* Back to home */}
          <Link to="/" className="hidden lg:inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors">
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <ThemeToggle />
        </div>

        {/* Form area */}
        <div className="flex-1 flex items-center justify-center px-6 py-8 overflow-y-auto">
          <div className="w-full max-w-md">
            {!completed && (
              <div className="mb-8">
                <StepIndicator currentStep={currentStep} totalSteps={TOTAL_STEPS} />
              </div>
            )}

            {/* Step content with slide animation */}
            <div
              key={currentStep}
              className="animate-slide-up"
            >
              {completed ? (
                <SuccessScreen userName={onboardingData?.fullName?.split(' ')[0] || 'Athlete'} />
              ) : currentStep === 1 ? (
                <AccountStep onNext={handleNext} data={onboardingData} />
              ) : currentStep === 2 ? (
                <PersonalDetailsStep onNext={handleNext} onBack={handleBack} data={onboardingData} />
              ) : currentStep === 3 ? (
                <GoalsStep onNext={handleNext} onBack={handleBack} data={onboardingData} />
              ) : currentStep === 4 ? (
                <ActivityStep onNext={handleNext} onBack={handleBack} onSkip={handleSkip} data={onboardingData} />
              ) : (
                <ProfileSetupStep onNext={handleNext} onBack={handleBack} onSkip={handleSkip} data={onboardingData} />
              )}
            </div>

            {/* Already have account */}
            {!completed && currentStep === 1 && (
              <p className="text-center text-sm text-gray-400 mt-6">
                Already have an account?{' '}
                <Link to="/dashboard" className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">
                  Sign in
                </Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
