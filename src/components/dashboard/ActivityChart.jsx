import React, { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell
} from 'recharts'
import { weeklyActivity } from '@/data/dashboard'
import { cn } from '@/lib/utils'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="bg-gray-900 dark:bg-gray-800 text-white px-3 py-2 rounded-xl shadow-xl text-xs">
      <p className="font-bold mb-1">{label}</p>
      <p className="text-primary-400">{d.calories} kcal</p>
      <p className="text-gray-400">{d.duration} min · {d.type}</p>
    </div>
  )
}

export default function ActivityChart() {
  const [activeBar, setActiveBar] = useState(null)
  const total = weeklyActivity.reduce((s, d) => s + d.calories, 0)
  const avg = Math.round(total / weeklyActivity.filter(d => d.calories > 0).length)

  return (
    <div className="bg-white dark:bg-[#111] rounded-2xl border border-gray-100 dark:border-[#1f1f1f] p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="font-bold text-gray-900 dark:text-white">Weekly Activity</h3>
          <p className="text-sm text-gray-400 mt-0.5">Calories burned per session</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-black text-gray-900 dark:text-white">{total.toLocaleString()}</div>
          <div className="text-xs text-gray-400">total kcal · avg {avg}/day</div>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={weeklyActivity} barSize={28} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
          <CartesianGrid vertical={false} stroke="#f0f0f0" strokeDasharray="0" className="dark:stroke-[#1f1f1f]" />
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#9ca3af', fontWeight: 500 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            tickFormatter={v => v > 0 ? `${v}` : ''}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(34,197,94,0.06)', radius: 8 }} />
          <Bar
            dataKey="calories"
            radius={[8, 8, 0, 0]}
            onMouseEnter={(_, idx) => setActiveBar(idx)}
            onMouseLeave={() => setActiveBar(null)}
          >
            {weeklyActivity.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={
                  entry.calories === 0
                    ? '#f3f4f6'
                    : activeBar === index
                    ? '#16a34a'
                    : '#22c55e'
                }
                className={entry.calories === 0 ? 'dark:fill-[#222]' : ''}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-50 dark:border-[#1a1a1a]">
        {['Strength', 'Cardio', 'HIIT', 'Run', 'Yoga', 'Rest'].map((type, i) => {
          const colors = ['bg-primary-500', 'bg-blue-500', 'bg-orange-500', 'bg-purple-500', 'bg-pink-500', 'bg-gray-200 dark:bg-gray-700']
          return (
            <div key={type} className="flex items-center gap-1.5">
              <div className={cn('h-2 w-2 rounded-full flex-shrink-0', colors[i])} />
              <span className="text-xs text-gray-400">{type}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
