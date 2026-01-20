'use client'

import { useState, useEffect } from 'react'
import Navigation from '@/components/Navigation'
import {
  AlertCircle,
  CheckCircle,
  Info,
  TrendingUp,
  Zap,
  Activity,
  Clock,
} from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface Alert {
  id: number
  type: 'success' | 'warning' | 'info' | 'error'
  title: string
  message: string
  timestamp: string
  source: string
}

export default function AlertsPage() {
  const { t, isRTL } = useLanguage()
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: 1,
      type: 'success',
      title: 'System Efficiency Optimized',
      message: 'AI successfully optimized turbine speed, resulting in 3.2% efficiency increase',
      timestamp: '2 minutes ago',
      source: 'AI Optimization Engine',
    },
    {
      id: 2,
      type: 'info',
      title: 'Heat Availability Increased',
      message: 'Production line heat output increased to 465°C. System automatically scaled up.',
      timestamp: '15 minutes ago',
      source: 'Production Line A',
    },
    {
      id: 3,
      type: 'warning',
      title: 'Production Slowdown Detected',
      message: 'Production load decreased. System operating in reduced capacity mode.',
      timestamp: '32 minutes ago',
      source: 'Production Line B',
    },
    {
      id: 4,
      type: 'success',
      title: 'Working Fluid Flow Optimized',
      message: 'AI adjusted flow rate to optimal level. Power output increased by 125 kW.',
      timestamp: '1 hour ago',
      source: 'AI Optimization Engine',
    },
    {
      id: 5,
      type: 'info',
      title: 'Maintenance Window Scheduled',
      message: 'Routine maintenance scheduled for next week. System will operate in standby mode.',
      timestamp: '2 hours ago',
      source: 'System Scheduler',
    },
    {
      id: 6,
      type: 'success',
      title: 'CO₂ Reduction Milestone',
      message: 'System has reached 625 tons of CO₂ emissions avoided. Great progress!',
      timestamp: '3 hours ago',
      source: 'Impact Tracker',
    },
  ])

  useEffect(() => {
    // Simulate new alerts
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const newAlerts: Alert[] = [
          {
            id: Date.now(),
            type: 'success',
            title: 'AI Optimization Completed',
            message: 'System parameters optimized for current operating conditions.',
            timestamp: 'Just now',
            source: 'AI Optimization Engine',
          },
          {
            id: Date.now() + 1,
            type: 'info',
            title: 'Production Load Change',
            message: 'Production activity level changed. System adapting...',
            timestamp: 'Just now',
            source: 'Production Monitor',
          },
        ]
        setAlerts((prev) => [newAlerts[Math.floor(Math.random() * newAlerts.length)], ...prev].slice(0, 10))
      }
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />
      default:
        return <Info className="w-5 h-5 text-blue-500" />
    }
  }

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'border-green-500 bg-green-500/10'
      case 'warning':
        return 'border-yellow-500 bg-yellow-500/10'
      case 'error':
        return 'border-red-500 bg-red-500/10'
      default:
        return 'border-blue-500 bg-blue-500/10'
    }
  }

  const stats = {
    total: alerts.length,
    success: alerts.filter((a) => a.type === 'success').length,
    warnings: alerts.filter((a) => a.type === 'warning').length,
    info: alerts.filter((a) => a.type === 'info').length,
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <Navigation />
      <main className={`container mx-auto px-4 py-8 ${isRTL ? 'text-right' : 'text-left'}`}>
        <div className="mb-8">
          <h1 className={`text-4xl font-bold text-white mb-2 flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <AlertCircle className="w-10 h-10 text-primary-500" />
            {t('alerts.title')}
          </h1>
          <p className="text-gray-400">
            {t('alerts.subtitle')}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center gap-3 mb-2">
              <Activity className="w-6 h-6 text-primary-500" />
              <div>
                <p className="text-sm text-gray-400">Total Alerts</p>
                <p className="text-3xl font-bold text-white">{stats.total}</p>
              </div>
            </div>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle className="w-6 h-6 text-green-500" />
              <div>
                <p className="text-sm text-gray-400">Success</p>
                <p className="text-3xl font-bold text-white">{stats.success}</p>
              </div>
            </div>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center gap-3 mb-2">
              <AlertCircle className="w-6 h-6 text-yellow-500" />
              <div>
                <p className="text-sm text-gray-400">Warnings</p>
                <p className="text-3xl font-bold text-white">{stats.warnings}</p>
              </div>
            </div>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center gap-3 mb-2">
              <Info className="w-6 h-6 text-blue-500" />
              <div>
                <p className="text-sm text-gray-400">Info</p>
                <p className="text-3xl font-bold text-white">{stats.info}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Alerts List */}
        <div className="space-y-4">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`bg-gray-800 rounded-lg p-6 border-l-4 ${getAlertColor(
                alert.type
              )} hover:bg-gray-750 transition-colors`}
            >
              <div className="flex items-start gap-4">
                <div className="mt-1">{getAlertIcon(alert.type)}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">
                        {alert.title}
                      </h3>
                      <p className="text-gray-300">{alert.message}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mt-4">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-400">{alert.timestamp}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-400">{alert.source}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* AI Insights Section */}
        <div className="mt-8 bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h2 className="text-xl font-semibold mb-4 text-white flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-primary-500" />
            AI Insights Summary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className="font-semibold text-white mb-2">Performance Trends</h3>
              <p className="text-sm text-gray-300">
                System efficiency has improved by 4.2% over the past week due to AI
                optimizations. Power output remains stable with consistent heat availability.
              </p>
            </div>
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className="font-semibold text-white mb-2">Optimization Opportunities</h3>
              <p className="text-sm text-gray-300">
                AI has identified potential for 2-3% additional efficiency gains through
                fine-tuning of working fluid flow rates during peak production hours.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

