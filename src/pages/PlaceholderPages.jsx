import React from 'react'
import { Construction } from 'lucide-react'

function PlaceholderPage({ title, emoji }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-8 text-center">
      <div className="text-6xl mb-6">{emoji}</div>
      <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-3">{title}</h2>
      <p className="text-gray-400 max-w-md mb-6">
        This section is coming soon. We're building something incredible for you.
      </p>
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400 text-sm font-semibold border border-primary-200 dark:border-primary-900">
        <Construction size={16} />
        Under Construction
      </div>
    </div>
  )
}

export function WorkoutsPage() {
  return <div className="p-8"><PlaceholderPage title="Workouts" emoji="🏋️" /></div>
}

export function NutritionPage() {
  return <div className="p-8"><PlaceholderPage title="Nutrition" emoji="🥗" /></div>
}

export function ProgressPage() {
  return <div className="p-8"><PlaceholderPage title="Progress" emoji="📈" /></div>
}

export function CommunityPage() {
  return <div className="p-8"><PlaceholderPage title="Community" emoji="👥" /></div>
}

export function SettingsPage() {
  return <div className="p-8"><PlaceholderPage title="Settings" emoji="⚙️" /></div>
}
