import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      onboardingData: {},
      currentStep: 1,

      setUser: (user) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false, onboardingData: {}, currentStep: 1 }),

      updateOnboardingData: (stepData) => set(state => ({
        onboardingData: { ...state.onboardingData, ...stepData }
      })),

      setCurrentStep: (step) => set({ currentStep: step }),

      completeOnboarding: () => {
        const { onboardingData } = get()
        const user = {
          id: Date.now().toString(),
          fullName: onboardingData.fullName || 'FitTracker',
          email: onboardingData.email,
          username: onboardingData.username || onboardingData.email?.split('@')[0],
          avatar: onboardingData.avatar || null,
          bio: onboardingData.bio || '',
          goals: onboardingData.goals || [],
          activityLevel: onboardingData.activityLevel || 'Moderately Active',
          height: onboardingData.height || 170,
          weight: onboardingData.weight || 70,
          notifications: onboardingData.notifications || {
            workouts: true, nutrition: true, progress: true, community: false
          },
          joinedAt: new Date().toISOString(),
        }
        set({ user, isAuthenticated: true })
      },
    }),
    {
      name: 'fittrack-auth',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
)

export default useAuthStore
