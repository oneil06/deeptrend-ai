'use client'

import { LucideIcon } from 'lucide-react'
import { clsx } from 'clsx'

interface StatsCardProps {
  label: string
  value: string | number
  change?: string
  changeType?: 'positive' | 'negative' | 'neutral'
  icon: LucideIcon
  className?: string
}

export function StatsCard({
  label,
  value,
  change,
  changeType = 'neutral',
  icon: Icon,
  className = ''
}: StatsCardProps) {
  const changeColors = {
    positive: 'text-green-600',
    negative: 'text-red-600',
    neutral: 'text-slate-500',
  }

  return (
    <div className={clsx(
      'bg-white p-6 rounded-2xl border border-slate-200 shadow-sm',
      className
    )}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
        </div>
        <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center">
          <Icon className="w-6 h-6 text-indigo-600" />
        </div>
      </div>
      {change && (
        <p className={clsx('text-sm mt-3 font-medium', changeColors[changeType])}>
          {change}
        </p>
      )}
    </div>
  )
}
