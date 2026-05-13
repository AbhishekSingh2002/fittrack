import React from 'react'
import { cn } from '@/lib/utils'

export function Skeleton({ className }) {
  return (
    <div className={cn('skeleton', className)} />
  )
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="rounded-2xl bg-gray-100 dark:bg-gray-800 h-28" />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl bg-gray-100 dark:bg-gray-800 h-64" />
        <div className="rounded-2xl bg-gray-100 dark:bg-gray-800 h-64" />
      </div>
    </div>
  )
}
