'use client'

import { useEffect, useState } from 'react'
import Navigation from '@/components/Navigation'
import DashboardWidget from '@/components/DashboardWidget'
import LiveChart from '@/components/LiveChart'
import GaugeMeter from '@/components/GaugeMeter'
import FlowDiagram from '@/components/FlowDiagram'
import { useSimulatedData } from '@/hooks/useSimulatedData'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Home() {
  const data = useSimulatedData()
  const { t, isRTL } = useLanguage()

  const getProductionStatus = () => {
    if (data.productionStatus === 'Running') return t('home.running')
    if (data.productionStatus === 'Peak') return t('home.peak')
    return t('home.idle')
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <Navigation />
      <main className={`container mx-auto px-4 py-8 ${isRTL ? 'text-right' : 'text-left'}`}>
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            {t('home.title')}
          </h1>
          <p className="text-gray-400">
            {t('home.subtitle')}
          </p>
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <DashboardWidget
            title={t('home.wasteHeatInput')}
            value={`${data.heatInput.toFixed(1)}°C`}
            status="active"
            trend={data.heatInputTrend}
          />
          <DashboardWidget
            title={t('home.powerOutput')}
            value={`${data.powerOutput.toFixed(1)} kW`}
            status="active"
            trend={data.powerOutputTrend}
          />
          <DashboardWidget
            title={t('home.systemEfficiency')}
            value={`${data.efficiency.toFixed(1)}%`}
            status={data.efficiency > 75 ? 'good' : data.efficiency > 60 ? 'warning' : 'error'}
            trend={data.efficiencyTrend}
          />
          <DashboardWidget
            title={t('home.productionLineStatus')}
            value={getProductionStatus()}
            status={data.productionStatus === 'Running' ? 'good' : data.productionStatus === 'Peak' ? 'warning' : 'error'}
          />
          <DashboardWidget
            title={t('home.aiOptimizationMode')}
            value={t('home.active')}
            status="active"
          />
          <DashboardWidget
            title={t('home.co2Reduction')}
            value={`${data.co2Reduction.toFixed(1)} kg/day`}
            status="good"
            trend={data.co2Trend}
          />
          <DashboardWidget
            title={t('home.energyCostSavings')}
            value={`${data.costSavings.toFixed(0)} SAR/day`}
            status="good"
            trend={data.costTrend}
          />
        </div>

        {/* Charts and Visualizations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className={`text-xl font-semibold mb-4 text-white ${isRTL ? 'text-right' : 'text-left'}`}>
              {t('home.temperaturePowerOutput')}
            </h2>
            <LiveChart
              data={data.chartData}
              dataKey1="temperature"
              dataKey2="power"
              label1={t('home.temperaturePowerOutput')}
              label2={t('home.powerOutput')}
            />
          </div>
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className={`text-xl font-semibold mb-4 text-white ${isRTL ? 'text-right' : 'text-left'}`}>
              {t('home.systemEfficiency')}
            </h2>
            <GaugeMeter value={data.efficiency} max={100} />
          </div>
        </div>

        {/* Flow Diagram */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 mb-8">
          <h2 className={`text-xl font-semibold mb-6 text-white ${isRTL ? 'text-right' : 'text-left'}`}>
            {t('home.systemFlowDiagram')}
          </h2>
          <FlowDiagram />
        </div>

        {/* AI Insights Panel */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h2 className={`text-xl font-semibold mb-4 text-white ${isRTL ? 'text-right' : 'text-left'}`}>
            {t('home.aiOptimizationInsights')}
          </h2>
          <div className="space-y-3">
            {data.aiInsights.map((insight, idx) => (
              <div
                key={idx}
                className={`bg-gray-700 rounded-lg p-4 ${isRTL ? 'border-r-4' : 'border-l-4'} border-primary-500`}
              >
                <div className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className="w-2 h-2 rounded-full bg-primary-500 mt-2 animate-pulse" />
                  <div className={isRTL ? 'text-right' : 'text-left'}>
                    <p className="text-white font-medium">{insight.title}</p>
                    <p className="text-gray-400 text-sm mt-1">{insight.description}</p>
                    <p className="text-gray-500 text-xs mt-2">{insight.timestamp}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

