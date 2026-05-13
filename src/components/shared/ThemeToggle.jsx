import React, { useEffect } from 'react'
import { Moon, Sun } from 'lucide-react'
import useThemeStore from '@/store/themeStore'
import { cn } from '@/lib/utils'

export default function ThemeToggle({ className }) {
  const { isDark, toggleTheme, initTheme } = useThemeStore()

  useEffect(() => {
    initTheme(isDark)
  }, [])

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className={cn(
        'relative inline-flex h-9 w-9 items-center justify-center rounded-xl',
        'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700',
        'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white',
        'transition-all duration-200 active:scale-95',
        className
      )}
    >
      <span className={cn('absolute transition-all duration-300', isDark ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100')}>
        <Sun size={18} />
      </span>
      <span className={cn('absolute transition-all duration-300', isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-0')}>
        <Moon size={18} />
      </span>
    </button>
  )
}
