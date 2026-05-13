import React from 'react'
import { cn } from '@/lib/utils'

export default function Card({ className, hover = false, glass = false, children, ...props }) {
  return (
    <div
      className={cn(
        'rounded-2xl border',
        glass
          ? 'bg-white/60 dark:bg-black/40 backdrop-blur-xl border-white/20 dark:border-white/5'
          : 'bg-white dark:bg-[#111111] border-gray-100 dark:border-[#222]',
        hover && 'hover:shadow-card-hover hover:-translate-y-1 cursor-pointer',
        'transition-all duration-300 shadow-card',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
