'use client'

import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface DashboardWidgetProps {
  title: string
  value: string
  status?: 'active' | 'good' | 'warning' | 'error'
  trend?: number
}

export default function DashboardWidget({
  title,
  value,
  status = 'active',
  trend,
}: DashboardWidgetProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'good':
        return 'border-green-500 bg-green-500/10'
      case 'warning':
        return 'border-yellow-500 bg-yellow-500/10'
      case 'error':
        return 'border-red-500 bg-red-500/10'
      default:
        return 'border-primary-500 bg-primary-500/10'
    }
  }

  const getTrendIcon = () => {
    if (trend === undefined) return null
    if (trend > 0) return <TrendingUp className="w-4 h-4 text-green-500" />
    if (trend < 0) return <TrendingDown className="w-4 h-4 text-red-500" />
    return <Minus className="w-4 h-4 text-gray-500" />
  }

  return (
    <div
      className={`bg-gray-800 rounded-lg p-6 border-l-4 ${getStatusColor()} transition-all hover:shadow-lg hover:shadow-primary-500/20`}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide">
          {title}
        </h3>
        {trend !== undefined && (
          <div className="flex items-center gap-1">
            {getTrendIcon()}
            <span
              className={`text-xs font-medium ${
                trend > 0 ? 'text-green-500' : trend < 0 ? 'text-red-500' : 'text-gray-500'
              }`}
            >
              {trend > 0 ? '+' : ''}
              {trend.toFixed(1)}
            </span>
          </div>
        )}
      </div>
      <p className="text-3xl font-bold text-white">{value}</p>
      <div className="mt-4 flex items-center gap-2">
        <div
          className={`h-2 w-2 rounded-full ${
            status === 'good'
              ? 'bg-green-500'
              : status === 'warning'
              ? 'bg-yellow-500'
              : status === 'error'
              ? 'bg-red-500'
              : 'bg-primary-500'
          } animate-pulse`}
        />
        <span className="text-xs text-gray-400">
          {status === 'active' ? 'Live' : status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </div>
    </div>
  )
}




