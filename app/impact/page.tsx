'use client'

import { useState, useEffect } from 'react'
import Navigation from '@/components/Navigation'
import { Leaf, TrendingUp, DollarSign, Download, Target } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

export default function ImpactPage() {
  const { t, isRTL } = useLanguage()
  const [metrics, setMetrics] = useState({
    totalKwh: 1250000,
    totalSaved: 8750000,
    co2Avoided: 625000,
    vision2030Progress: 78,
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        totalKwh: prev.totalKwh + Math.random() * 100,
        totalSaved: prev.totalSaved + Math.random() * 700,
        co2Avoided: prev.co2Avoided + Math.random() * 50,
        vision2030Progress: Math.min(100, prev.vision2030Progress + Math.random() * 0.1),
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const monthlyData = [
    { month: 'Jan', kwh: 95000, savings: 665000, co2: 47500 },
    { month: 'Feb', kwh: 102000, savings: 714000, co2: 51000 },
    { month: 'Mar', kwh: 110000, savings: 770000, co2: 55000 },
    { month: 'Apr', kwh: 118000, savings: 826000, co2: 59000 },
    { month: 'May', kwh: 125000, savings: 875000, co2: 62500 },
    { month: 'Jun', kwh: 132000, savings: 924000, co2: 66000 },
  ]

  const vision2030Goals = [
    { goalKey: 'renewableEnergy', current: 85, target: 100 },
    { goalKey: 'energyEfficiency', current: 78, target: 100 },
    { goalKey: 'co2Reduction', current: 72, target: 100 },
    { goalKey: 'costSavings', current: 82, target: 100 },
  ]

  return (
    <div className="min-h-screen bg-gray-900">
      <Navigation />
      <main className={`container mx-auto px-4 py-8 ${isRTL ? 'text-right' : 'text-left'}`}>
        <div className="mb-8">
          <h1 className={`text-4xl font-bold text-white mb-2 flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Leaf className="w-10 h-10 text-primary-500" />
            {t('impact.title')}
          </h1>
          <p className="text-gray-400">
            {t('impact.subtitle')}
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 rounded-lg p-6 border-l-4 border-green-500">
            <div className={`flex items-center gap-3 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-gray-400">{t('impact.totalEnergyRecovered')}</p>
                <p className="text-3xl font-bold text-white">
                  {(metrics.totalKwh / 1000).toFixed(1)} MWh
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-500">{t('impact.sinceDeployment')}</p>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border-l-4 border-blue-500">
            <div className={`flex items-center gap-3 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-gray-400">{t('impact.totalCostSavings')}</p>
                <p className="text-3xl font-bold text-white">
                  {(metrics.totalSaved / 1000).toFixed(0)}K SAR
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-500">{t('impact.cumulativeSavings')}</p>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border-l-4 border-emerald-500">
            <div className={`flex items-center gap-3 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                <Leaf className="w-6 h-6 text-emerald-500" />
              </div>
              <div>
                <p className="text-sm text-gray-400">{t('impact.co2EmissionsAvoided')}</p>
                <p className="text-3xl font-bold text-white">
                  {(metrics.co2Avoided / 1000).toFixed(1)} tons
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-500">{t('impact.environmentalImpact')}</p>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border-l-4 border-primary-500">
            <div className={`flex items-center gap-3 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className="w-12 h-12 bg-primary-500/20 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-primary-500" />
              </div>
              <div>
                <p className="text-sm text-gray-400">{t('impact.vision2030Progress')}</p>
                <p className="text-3xl font-bold text-white">
                  {metrics.vision2030Progress.toFixed(0)}%
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-500">{t('impact.goalAlignment')}</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className={`text-xl font-semibold mb-4 text-white ${isRTL ? 'text-right' : 'text-left'}`}>
              {t('impact.monthlyEnergyRecovery')}
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: '1px solid #374151',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar dataKey="kwh" fill="#14b8a6" name="Energy (kWh)" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className={`text-xl font-semibold mb-4 text-white ${isRTL ? 'text-right' : 'text-left'}`}>
              {t('impact.monthlyCo2Reduction')}
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: '1px solid #374151',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="co2"
                  stroke="#10b981"
                  strokeWidth={2}
                  name="CO₂ Avoided (kg)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Vision 2030 Goals */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 mb-8">
          <h2 className={`text-xl font-semibold mb-6 text-white flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Target className="w-6 h-6 text-primary-500" />
            {t('impact.vision2030Alignment')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {vision2030Goals.map((goal) => (
              <div key={goal.goalKey} className="bg-gray-700 rounded-lg p-5">
                <div className={`flex items-center justify-between mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <h3 className={`text-lg font-semibold text-white ${isRTL ? 'text-right' : 'text-left'}`}>{t(`impact.${goal.goalKey}`)}</h3>
                  <span className="text-2xl font-bold text-primary-400">
                    {goal.current}%
                  </span>
                </div>
                <div className="w-full bg-gray-600 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${goal.current}%` }}
                  />
                </div>
                <p className={`text-xs text-gray-400 mt-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                  {t('impact.target')}: {goal.target}% | {t('impact.progress')}: {goal.current}%
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Impact Report */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className={`text-xl font-semibold text-white mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                {t('impact.impactReport')}
              </h2>
              <p className={`text-gray-400 ${isRTL ? 'text-right' : 'text-left'}`}>
                {t('impact.downloadComprehensive')}
              </p>
            </div>
            <button className={`flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors font-medium ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Download className="w-5 h-5" />
              {t('impact.downloadReport')}
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="bg-gray-700 rounded-lg p-4">
              <p className="text-sm text-gray-400 mb-1">Energy Recovery Rate</p>
              <p className="text-2xl font-bold text-white">1.25 GWh</p>
              <p className="text-xs text-gray-500 mt-1">Annual projection</p>
            </div>
            <div className="bg-gray-700 rounded-lg p-4">
              <p className="text-sm text-gray-400 mb-1">ROI Timeline</p>
              <p className="text-2xl font-bold text-white">3.2 years</p>
              <p className="text-xs text-gray-500 mt-1">Payback period</p>
            </div>
            <div className="bg-gray-700 rounded-lg p-4">
              <p className="text-sm text-gray-400 mb-1">Environmental Impact</p>
              <p className="text-2xl font-bold text-white">625 tons</p>
              <p className="text-xs text-gray-500 mt-1">CO₂ avoided annually</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

