'use client'

import Navigation from '@/components/Navigation'
import { ArrowRight, Factory, Zap, Cpu, Droplets, Gauge, Leaf } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function OverviewPage() {
  const { t, isRTL } = useLanguage()
  return (
    <div className="min-h-screen bg-gray-900">
      <Navigation />
      <main className={`container mx-auto px-4 py-8 ${isRTL ? 'text-right' : 'text-left'}`}>
        <div className="mb-8">
          <h1 className={`text-4xl font-bold text-white mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
            {t('overview.title')}
          </h1>
          <p className="text-gray-400">
            {t('overview.subtitle')}
          </p>
        </div>

        {/* System Diagram */}
        <div className="bg-gray-800 rounded-lg p-8 border border-gray-700 mb-8">
          <h2 className={`text-2xl font-semibold mb-8 text-white text-center ${isRTL ? 'text-right' : 'text-left'}`}>
            {t('overview.systemArchitecture')}
          </h2>
          <div className={`flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 ${isRTL ? 'flex-row-reverse' : ''}`}>
            {/* Step 1: Heat Source */}
            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/50">
                <Factory className="w-12 h-12 text-white" />
              </div>
              <div className="text-center">
                <h3 className={`text-lg font-semibold text-white mb-1 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.wasteHeatSource')}</h3>
                <p className={`text-sm text-gray-400 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.industrialProduction')}</p>
                <p className={`text-xs text-gray-500 mt-1 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.exhaust')}</p>
              </div>
            </div>

            <ArrowRight className={`w-10 h-10 text-primary-500 hidden md:block rotate-90 md:rotate-0 ${isRTL ? 'rotate-90 md:rotate-180' : ''}`} />

            {/* Step 2: Heat Exchanger */}
            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/50">
                <Droplets className="w-12 h-12 text-white" />
              </div>
              <div className="text-center">
                <h3 className={`text-lg font-semibold text-white mb-1 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.heatExchanger')}</h3>
                <p className={`text-sm text-gray-400 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.thermalTransfer')}</p>
                <p className={`text-xs text-gray-500 mt-1 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.workingFluidHeating')}</p>
              </div>
            </div>

            <ArrowRight className={`w-10 h-10 text-primary-500 hidden md:block rotate-90 md:rotate-0 ${isRTL ? 'rotate-90 md:rotate-180' : ''}`} />

            {/* Step 3: ORC System */}
            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/50">
                <Gauge className="w-12 h-12 text-white" />
              </div>
              <div className="text-center">
                <h3 className={`text-lg font-semibold text-white mb-1 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.orcSystem')}</h3>
                <p className={`text-sm text-gray-400 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.organicRankineCycle')}</p>
                <p className={`text-xs text-gray-500 mt-1 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.vaporGeneration')}</p>
              </div>
            </div>

            <ArrowRight className={`w-10 h-10 text-primary-500 hidden md:block rotate-90 md:rotate-0 ${isRTL ? 'rotate-90 md:rotate-180' : ''}`} />

            {/* Step 4: Turbine */}
            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/50">
                <Zap className="w-12 h-12 text-white" />
              </div>
              <div className="text-center">
                <h3 className={`text-lg font-semibold text-white mb-1 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.turbine')}</h3>
                <p className={`text-sm text-gray-400 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.mechanicalEnergy')}</p>
                <p className={`text-xs text-gray-500 mt-1 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.vaporExpansion')}</p>
              </div>
            </div>

            <ArrowRight className={`w-10 h-10 text-primary-500 hidden md:block rotate-90 md:rotate-0 ${isRTL ? 'rotate-90 md:rotate-180' : ''}`} />

            {/* Step 5: Generator */}
            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/50">
                <Zap className="w-12 h-12 text-white" />
              </div>
              <div className="text-center">
                <h3 className={`text-lg font-semibold text-white mb-1 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.generator')}</h3>
                <p className={`text-sm text-gray-400 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.electricalOutput')}</p>
                <p className={`text-xs text-gray-500 mt-1 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.capacity')}</p>
              </div>
            </div>

            <ArrowRight className={`w-10 h-10 text-primary-500 hidden md:block rotate-90 md:rotate-0 ${isRTL ? 'rotate-90 md:rotate-180' : ''}`} />

            {/* Step 6: Impact */}
            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/50">
                <Leaf className="w-12 h-12 text-white" />
              </div>
              <div className="text-center">
                <h3 className={`text-lg font-semibold text-white mb-1 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.impact')}</h3>
                <p className={`text-sm text-gray-400 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.sustainability')}</p>
                <p className={`text-xs text-gray-500 mt-1 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.co2Reduction')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* AI Layer Overlay */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 mb-8">
          <div className={`flex items-center gap-4 mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/50">
              <Cpu className="w-8 h-8 text-white" />
            </div>
            <div className={isRTL ? 'text-right' : 'text-left'}>
              <h2 className="text-2xl font-semibold text-white">{t('overview.aiOptimizationLayer')}</h2>
              <p className="text-gray-400">{t('overview.intelligentControl')}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className={`font-semibold text-white mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.realtimeMonitoring')}</h3>
              <p className={`text-sm text-gray-300 ${isRTL ? 'text-right' : 'text-left'}`}>
                {t('overview.continuousSensor')}
              </p>
            </div>
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className={`font-semibold text-white mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.predictiveControl')}</h3>
              <p className={`text-sm text-gray-300 ${isRTL ? 'text-right' : 'text-left'}`}>
                {t('overview.aiForecasts')}
              </p>
            </div>
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className={`font-semibold text-white mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.adaptiveLearning')}</h3>
              <p className={`text-sm text-gray-300 ${isRTL ? 'text-right' : 'text-left'}`}>
                {t('overview.machineLearning')}
              </p>
            </div>
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className={`font-semibold text-white mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.economicOptimization')}</h3>
              <p className={`text-sm text-gray-300 ${isRTL ? 'text-right' : 'text-left'}`}>
                {t('overview.systemOperation')}
              </p>
            </div>
          </div>
        </div>

        {/* Technical Specifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className={`text-xl font-semibold mb-4 text-white ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.systemSpecifications')}</h2>
            <div className="space-y-3">
              <div className={`flex justify-between items-center py-2 border-b border-gray-700 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <span className={`text-gray-400 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.heatInputRange')}</span>
                <span className="text-white font-medium">350-550°C</span>
              </div>
              <div className={`flex justify-between items-center py-2 border-b border-gray-700 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <span className={`text-gray-400 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.powerOutput')}</span>
                <span className="text-white font-medium">1,000-1,500 kW</span>
              </div>
              <div className={`flex justify-between items-center py-2 border-b border-gray-700 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <span className={`text-gray-400 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.systemEfficiency')}</span>
                <span className="text-white font-medium">70-85%</span>
              </div>
              <div className={`flex justify-between items-center py-2 border-b border-gray-700 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <span className={`text-gray-400 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.workingFluid')}</span>
                <span className="text-white font-medium">{t('overview.organicCompound')}</span>
              </div>
              <div className={`flex justify-between items-center py-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <span className={`text-gray-400 ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.responseTime')}</span>
                <span className="text-white font-medium">&lt; 30 {t('common.secondsAgo').replace('ago', '')}</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className={`text-xl font-semibold mb-4 text-white ${isRTL ? 'text-right' : 'text-left'}`}>{t('overview.keyBenefits')}</h2>
            <ul className="space-y-3">
              <li className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-2 h-2 rounded-full bg-primary-500 mt-2" />
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <p className="text-white font-medium">{t('overview.zeroEmissions')}</p>
                  <p className="text-sm text-gray-400">
                    {t('overview.cleanEnergy')}
                  </p>
                </div>
              </li>
              <li className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-2 h-2 rounded-full bg-primary-500 mt-2" />
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <p className="text-white font-medium">{t('overview.costEffective')}</p>
                  <p className="text-sm text-gray-400">
                    {t('overview.significantReduction')}
                  </p>
                </div>
              </li>
              <li className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-2 h-2 rounded-full bg-primary-500 mt-2" />
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <p className="text-white font-medium">{t('overview.scalable')}</p>
                  <p className="text-sm text-gray-400">
                    {t('overview.deployableAcross')}
                  </p>
                </div>
              </li>
              <li className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-2 h-2 rounded-full bg-primary-500 mt-2" />
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <p className="text-white font-medium">{t('overview.aiPowered')}</p>
                  <p className="text-sm text-gray-400">
                    {t('overview.continuousOptimization')}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  )
}

