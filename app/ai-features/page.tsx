'use client'

import { useState, useEffect } from 'react'
import Navigation from '@/components/Navigation'
import { Brain, Zap, TrendingUp, Activity, Cpu } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface AIDecision {
  id: number
  action: string
  description: string
  impact: string
  timestamp: string
  status: 'active' | 'optimizing' | 'completed'
}

export default function AIFeaturesPage() {
  const { t, isRTL, language } = useLanguage()
  
  const getDecisions = (): AIDecision[] => [
    {
      id: 1,
      action: t('aiFeatures.decision1Title'),
      description: t('aiFeatures.decision1Desc'),
      impact: t('aiFeatures.decision1Impact'),
      timestamp: `2 ${t('common.minutesAgo')}`,
      status: 'active',
    },
    {
      id: 2,
      action: t('aiFeatures.decision2Title'),
      description: t('aiFeatures.decision2Desc'),
      impact: t('aiFeatures.decision2Impact'),
      timestamp: `15 ${t('common.minutesAgo')}`,
      status: 'completed',
    },
    {
      id: 3,
      action: t('aiFeatures.decision3Title'),
      description: t('aiFeatures.decision3Desc'),
      impact: t('aiFeatures.decision3Impact'),
      timestamp: `32 ${t('common.minutesAgo')}`,
      status: 'completed',
    },
    {
      id: 4,
      action: t('aiFeatures.decision4Title'),
      description: t('aiFeatures.decision4Desc'),
      impact: t('aiFeatures.decision4Impact'),
      timestamp: `1 ${t('common.hoursAgo')}`,
      status: 'completed',
    },
  ]

  const [decisions, setDecisions] = useState<AIDecision[]>(getDecisions())

  const [currentOptimization, setCurrentOptimization] = useState({
    mode: t('aiFeatures.activeLearning'),
    confidence: 94.5,
    decisionsToday: 47,
    avgEfficiencyGain: 4.2,
  })

  // Update decisions when language changes
  useEffect(() => {
    setDecisions(getDecisions())
    setCurrentOptimization(prev => ({
      ...prev,
      mode: t('aiFeatures.activeLearning'),
    }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentOptimization((prev) => ({
        ...prev,
        confidence: Math.max(90, Math.min(99, prev.confidence + (Math.random() * 2 - 1))),
        decisionsToday: prev.decisionsToday + Math.floor(Math.random() * 2),
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gray-900">
      <Navigation />
      <main className={`container mx-auto px-4 py-8 ${isRTL ? 'text-right' : 'text-left'}`}>
        <div className="mb-8">
          <h1 className={`text-4xl font-bold text-white mb-2 flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Brain className="w-10 h-10 text-primary-500" />
            {t('aiFeatures.title')}
          </h1>
          <p className="text-gray-400">
            {t('aiFeatures.subtitle')}
          </p>
        </div>

        {/* AI Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary-500/20 rounded-lg flex items-center justify-center">
                <Cpu className="w-6 h-6 text-primary-500" />
              </div>
              <div>
                <p className="text-sm text-gray-400">{t('aiFeatures.aiMode')}</p>
                <p className="text-xl font-bold text-white">{t('aiFeatures.activeLearning')}</p>
              </div>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${currentOptimization.confidence}%` }}
              />
            </div>
            <p className="text-xs text-gray-400 mt-2">
              {t('aiFeatures.aiMode')}: {currentOptimization.confidence.toFixed(1)}%
            </p>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className={`flex items-center gap-3 mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-gray-400">{t('aiFeatures.decisionsToday')}</p>
                <p className="text-3xl font-bold text-white">{currentOptimization.decisionsToday}</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className={`flex items-center gap-3 mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-gray-400">{t('aiFeatures.avgEfficiencyGain')}</p>
                <p className="text-3xl font-bold text-white">+{currentOptimization.avgEfficiencyGain}%</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className={`flex items-center gap-3 mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-yellow-500" />
              </div>
              <div>
                <p className="text-sm text-gray-400">{t('aiFeatures.powerBoost')}</p>
                <p className="text-3xl font-bold text-white">+15%</p>
              </div>
            </div>
          </div>
        </div>

        {/* AI Decision Log */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 mb-8">
          <h2 className={`text-2xl font-semibold mb-6 text-white flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Brain className="w-6 h-6 text-primary-500" />
            {t('aiFeatures.recentAIDecisions')}
          </h2>
          <div className="space-y-4">
            {decisions.map((decision) => (
              <div
                key={decision.id}
                className="bg-gray-700 rounded-lg p-5 border-l-4 border-primary-500 hover:bg-gray-650 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className={`flex items-center gap-3 mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <h3 className={`text-lg font-semibold text-white ${isRTL ? 'text-right' : 'text-left'}`}>{decision.action}</h3>
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          decision.status === 'active'
                            ? 'bg-green-500/20 text-green-400'
                            : decision.status === 'optimizing'
                            ? 'bg-yellow-500/20 text-yellow-400'
                            : 'bg-gray-500/20 text-gray-400'
                        }`}
                      >
                        {decision.status === 'active' ? t('aiFeatures.active') : decision.status === 'optimizing' ? t('aiFeatures.optimizing') : t('aiFeatures.completed')}
                      </span>
                    </div>
                    <p className={`text-gray-300 mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>{decision.description}</p>
                    <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span className={`text-sm text-primary-400 font-medium ${isRTL ? 'text-right' : 'text-left'}`}>
                        {t('aiFeatures.impact')}: {decision.impact}
                      </span>
                      <span className={`text-xs text-gray-500 ${isRTL ? 'text-right' : 'text-left'}`}>{decision.timestamp}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Capabilities */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className={`text-xl font-semibold mb-4 text-white ${isRTL ? 'text-right' : 'text-left'}`}>{t('aiFeatures.predictiveOptimization')}</h3>
            <ul className={`space-y-3 text-gray-300 ${isRTL ? 'text-right' : 'text-left'}`}>
              <li className={`flex items-start gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-2 h-2 rounded-full bg-primary-500 mt-2" />
                <span>{t('aiFeatures.forecastsProduction')}</span>
              </li>
              <li className={`flex items-start gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-2 h-2 rounded-full bg-primary-500 mt-2" />
                <span>{t('aiFeatures.preOptimizes')}</span>
              </li>
              <li className={`flex items-start gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-2 h-2 rounded-full bg-primary-500 mt-2" />
                <span>{t('aiFeatures.reducesResponse')}</span>
              </li>
            </ul>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className={`text-xl font-semibold mb-4 text-white ${isRTL ? 'text-right' : 'text-left'}`}>{t('aiFeatures.adaptiveLearning')}</h3>
            <ul className={`space-y-3 text-gray-300 ${isRTL ? 'text-right' : 'text-left'}`}>
              <li className={`flex items-start gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-2 h-2 rounded-full bg-primary-500 mt-2" />
                <span>{t('aiFeatures.learnsFromHistory')}</span>
              </li>
              <li className={`flex items-start gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-2 h-2 rounded-full bg-primary-500 mt-2" />
                <span>{t('aiFeatures.continuouslyImproves')}</span>
              </li>
              <li className={`flex items-start gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-2 h-2 rounded-full bg-primary-500 mt-2" />
                <span>{t('aiFeatures.selfOptimizing')}</span>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  )
}

