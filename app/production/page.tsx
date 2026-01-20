'use client'

import { useState, useEffect } from 'react'
import Navigation from '@/components/Navigation'
import { Factory, Activity, TrendingUp, Clock, Zap } from 'lucide-react'
import LiveChart from '@/components/LiveChart'
import { useLanguage } from '@/contexts/LanguageContext'

interface ProductionPhase {
  time: string
  phase: string
  status: 'active' | 'idle' | 'peak'
  heatOutput: number
  systemSync: boolean
}

export default function ProductionPage() {
  const { t, isRTL } = useLanguage()
  const [phases, setPhases] = useState<ProductionPhase[]>([])
  const [currentPhase, setCurrentPhase] = useState({
    name: 'Production Line A',
    status: 'Running' as 'Running' | 'Idle' | 'Peak',
    heatOutput: 450,
    systemSync: true,
    efficiency: 78.5,
  })

  useEffect(() => {
    // Generate timeline data
    const now = new Date()
    const timeline: ProductionPhase[] = []
    for (let i = 23; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 60 * 60 * 1000)
      const statuses: ('active' | 'idle' | 'peak')[] = ['active', 'idle', 'peak']
      const status = statuses[Math.floor(Math.random() * statuses.length)]
      timeline.push({
        time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        phase: `Phase ${i + 1}`,
        status,
        heatOutput: status === 'peak' ? 500 : status === 'active' ? 450 : 200,
        systemSync: status !== 'idle',
      })
    }
    setPhases(timeline)

    // Update current phase
    const interval = setInterval(() => {
      setCurrentPhase((prev) => ({
        ...prev,
        heatOutput: 400 + Math.random() * 100,
        efficiency: 75 + Math.random() * 10,
        status: Math.random() > 0.7 ? 'Peak' : Math.random() > 0.3 ? 'Running' : 'Idle',
        systemSync: Math.random() > 0.2,
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const chartData = phases.map((p) => ({
    time: p.time,
    heatOutput: p.heatOutput,
    systemStatus: p.systemSync ? 100 : 0,
  }))

  return (
    <div className="min-h-screen bg-gray-900">
      <Navigation />
      <main className={`container mx-auto px-4 py-8 ${isRTL ? 'text-right' : 'text-left'}`}>
        <div className="mb-8">
          <h1 className={`text-4xl font-bold text-white mb-2 flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Factory className="w-10 h-10 text-primary-500" />
            {t('production.title')}
          </h1>
          <p className="text-gray-400">
            {t('production.subtitle')}
          </p>
        </div>

        {/* Current Status */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <Factory className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-gray-400">{t('production.productionLine')}</p>
                <p className="text-xl font-bold text-white">{currentPhase.name}</p>
              </div>
            </div>
            <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div
                className={`w-3 h-3 rounded-full ${
                  currentPhase.status === 'Running'
                    ? 'bg-green-500'
                    : currentPhase.status === 'Peak'
                    ? 'bg-yellow-500'
                    : 'bg-gray-500'
                } animate-pulse`}
              />
              <span className="text-gray-300">
                {currentPhase.status === 'Running' ? t('home.running') : currentPhase.status === 'Peak' ? t('home.peak') : t('home.idle')}
              </span>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className={`flex items-center gap-3 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-orange-500" />
              </div>
              <div>
                <p className="text-sm text-gray-400">{t('production.heatOutput')}</p>
                <p className="text-3xl font-bold text-white">{currentPhase.heatOutput.toFixed(0)}°C</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className={`flex items-center gap-3 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                currentPhase.systemSync ? 'bg-green-500/20' : 'bg-gray-500/20'
              }`}>
                <Activity className={`w-6 h-6 ${
                  currentPhase.systemSync ? 'text-green-500' : 'text-gray-500'
                }`} />
              </div>
              <div>
                <p className="text-sm text-gray-400">{t('production.systemSync')}</p>
                <p className={`text-xl font-bold ${
                  currentPhase.systemSync ? 'text-green-400' : 'text-gray-400'
                }`}>
                  {currentPhase.systemSync ? t('production.synchronized') : t('production.standby')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 mb-8">
          <h2 className={`text-xl font-semibold mb-4 text-white ${isRTL ? 'text-right' : 'text-left'}`}>
            {t('production.hourTimeline')}
          </h2>
          <LiveChart
            data={chartData}
            dataKey1="heatOutput"
            dataKey2="systemStatus"
            label1={t('production.heatOutput') + ' (°C)'}
            label2={t('production.systemSync') + ' (%)'}
          />
        </div>

        {/* Integration Details */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 mb-8">
          <h2 className={`text-xl font-semibold mb-4 text-white flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Clock className="w-6 h-6 text-primary-500" />
            {t('production.productionPhases')}
          </h2>
          <div className="space-y-3">
            {phases.slice(-8).map((phase, idx) => (
              <div
                key={idx}
                className="bg-gray-700 rounded-lg p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="text-sm font-medium text-gray-400 w-20">{phase.time}</div>
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        phase.status === 'active'
                          ? 'bg-green-500'
                          : phase.status === 'peak'
                          ? 'bg-yellow-500'
                          : 'bg-gray-500'
                      }`}
                    />
                    <span className="text-white font-medium">{phase.phase}</span>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <span className="text-gray-300">{phase.heatOutput}°C</span>
                  <div className="flex items-center gap-2">
                    {phase.systemSync ? (
                      <>
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-green-400 text-sm">{t('production.synced')}</span>
                      </>
                    ) : (
                      <>
                        <div className="w-2 h-2 rounded-full bg-gray-500" />
                        <span className="text-gray-400 text-sm">{t('production.standby')}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className={`text-xl font-semibold mb-4 text-white flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <TrendingUp className="w-6 h-6 text-primary-500" />
              {t('production.smartSynchronization')}
            </h3>
            <p className={`text-gray-300 mb-4 ${isRTL ? 'text-right' : 'text-left'}`}>
              {t('production.smartSynchronization')} - The AI system automatically syncs ON/OFF with production phases, ensuring optimal operation only when waste heat is economically viable.
            </p>
            <div className="bg-gray-700 rounded-lg p-4">
              <p className={`text-sm text-gray-400 mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>Current Logic:</p>
              <p className={`text-white text-sm ${isRTL ? 'text-right' : 'text-left'}`}>
                {t('production.systemRunsWhen')}
              </p>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className={`text-xl font-semibold mb-4 text-white flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Activity className="w-6 h-6 text-primary-500" />
              {t('production.economicOptimization')}
            </h3>
            <p className={`text-gray-300 mb-4 ${isRTL ? 'text-right' : 'text-left'}`}>
              AI continuously evaluates the economic viability of system operation based on production load, energy prices, and maintenance schedules.
            </p>
            <div className="bg-gray-700 rounded-lg p-4">
              <p className={`text-sm text-gray-400 mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>Optimization Status:</p>
              <p className={`text-white text-sm ${isRTL ? 'text-right' : 'text-left'}`}>
                {currentPhase.systemSync
                  ? t('production.systemActive')
                  : t('production.systemStandby')}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

