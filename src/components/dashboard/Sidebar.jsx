import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Dumbbell, Apple, BarChart3, Users,
  Settings, Zap, ChevronLeft, ChevronRight, LogOut
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { getInitials } from '@/lib/utils'
import useAuthStore from '@/store/authStore'
import ThemeToggle from '@/components/shared/ThemeToggle'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Dumbbell, label: 'Workouts', path: '/dashboard/workouts' },
  { icon: Apple, label: 'Nutrition', path: '/dashboard/nutrition' },
  { icon: BarChart3, label: 'Progress', path: '/dashboard/progress' },
  { icon: Users, label: 'Community', path: '/dashboard/community' },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <aside
      className={cn(
        'hidden lg:flex flex-col bg-white dark:bg-[#0d0d0d] border-r border-gray-100 dark:border-[#1a1a1a]',
        'transition-all duration-300 ease-in-out h-screen sticky top-0',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-gray-50 dark:border-[#1a1a1a]">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="h-8 w-8 flex-shrink-0 rounded-lg bg-primary-500 flex items-center justify-center shadow-glow-sm">
            <Zap size={18} className="text-white" fill="white" />
          </div>
          {!collapsed && (
            <span className="text-lg font-bold text-gray-900 dark:text-white whitespace-nowrap overflow-hidden">
              Fit<span className="text-primary-500">Track</span>
            </span>
          )}
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ icon: Icon, label, path }) => {
          const isActive = location.pathname === path
          return (
            <Link
              key={path}
              to={path}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group',
                isActive
                  ? 'bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-400 shadow-glow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-[#1a1a1a] hover:text-gray-900 dark:hover:text-white',
                collapsed && 'justify-center'
              )}
            >
              <Icon size={18} className={cn('flex-shrink-0', isActive ? 'text-primary-500' : '')} />
              {!collapsed && <span className="truncate">{label}</span>}
              {collapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 dark:bg-gray-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity z-50">
                  {label}
                </div>
              )}
            </Link>
          )
        })}
      </nav>

      {/* Bottom */}
      <div className="px-2 pb-4 space-y-2 border-t border-gray-50 dark:border-[#1a1a1a] pt-4">
        <Link
          to="/dashboard/settings"
          className={cn(
            'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-[#1a1a1a] hover:text-gray-900 dark:hover:text-white transition-all',
            collapsed && 'justify-center'
          )}
        >
          <Settings size={18} className="flex-shrink-0" />
          {!collapsed && 'Settings'}
        </Link>

        <div className={cn('flex items-center gap-2 px-2 py-2', collapsed && 'justify-center')}>
          <ThemeToggle />
          {!collapsed && <span className="text-xs text-gray-400">Theme</span>}
        </div>

        {/* User */}
        {user && (
          <div className={cn('flex items-center gap-3 px-2 py-2', collapsed && 'justify-center')}>
            <div className="h-8 w-8 flex-shrink-0 rounded-xl bg-primary-500 flex items-center justify-center text-white text-xs font-bold">
              {user.avatar ? (
                <img src={user.avatar} alt="" className="w-full h-full rounded-xl object-cover" />
              ) : (
                getInitials(user.fullName)
              )}
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-gray-900 dark:text-white truncate">{user.fullName}</div>
                <div className="text-xs text-gray-400 truncate">{user.email}</div>
              </div>
            )}
          </div>
        )}

        <button
          onClick={handleLogout}
          className={cn(
            'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all',
            collapsed && 'justify-center'
          )}
        >
          <LogOut size={18} className="flex-shrink-0" />
          {!collapsed && 'Log Out'}
        </button>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 h-6 w-6 rounded-full bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#333] flex items-center justify-center text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors shadow-sm"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>
    </aside>
  )
}

// Mobile bottom nav
export function MobileNav() {
  const location = useLocation()
  const mobileItems = [
    { icon: LayoutDashboard, label: 'Home', path: '/dashboard' },
    { icon: Dumbbell, label: 'Workouts', path: '/dashboard/workouts' },
    { icon: BarChart3, label: 'Progress', path: '/dashboard/progress' },
    { icon: Users, label: 'Community', path: '/dashboard/community' },
    { icon: Settings, label: 'Settings', path: '/dashboard/settings' },
  ]

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-[#0d0d0d] border-t border-gray-100 dark:border-[#1a1a1a] px-2 pb-safe">
      <div className="flex items-center justify-around h-16">
        {mobileItems.map(({ icon: Icon, label, path }) => {
          const isActive = location.pathname === path
          return (
            <Link
              key={path}
              to={path}
              className={cn(
                'flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all',
                isActive ? 'text-primary-500' : 'text-gray-400 dark:text-gray-500'
              )}
            >
              <Icon size={20} />
              <span className="text-xs font-medium">{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
