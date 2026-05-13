import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar, { MobileNav } from '@/components/dashboard/Sidebar'

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-[#080808]">
      <Sidebar />
      <main className="flex-1 overflow-x-hidden min-w-0">
        <Outlet />
      </main>
      <MobileNav />
    </div>
  )
}
