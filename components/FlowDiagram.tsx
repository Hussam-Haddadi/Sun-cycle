'use client'

import { ArrowRight, Zap, Cpu, Factory, Leaf } from 'lucide-react'

export default function FlowDiagram() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 py-8">
      {/* Heat Source */}
      <div className="flex flex-col items-center gap-2">
        <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center shadow-lg shadow-orange-500/50">
          <Factory className="w-10 h-10 text-white" />
        </div>
        <span className="text-sm font-medium text-gray-300">Waste Heat</span>
        <span className="text-xs text-gray-500">450°C</span>
      </div>

      <ArrowRight className="w-8 h-8 text-primary-500 hidden md:block" />

      {/* ORC System */}
      <div className="flex flex-col items-center gap-2">
        <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/50">
          <Zap className="w-10 h-10 text-white" />
        </div>
        <span className="text-sm font-medium text-gray-300">ORC System</span>
        <span className="text-xs text-gray-500">Organic Rankine Cycle</span>
      </div>

      <ArrowRight className="w-8 h-8 text-primary-500 hidden md:block" />

      {/* AI Layer */}
      <div className="flex flex-col items-center gap-2 relative">
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center animate-pulse">
          <span className="text-xs font-bold text-white">AI</span>
        </div>
        <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center shadow-lg shadow-primary-500/50">
          <Cpu className="w-10 h-10 text-white" />
        </div>
        <span className="text-sm font-medium text-gray-300">AI Optimization</span>
        <span className="text-xs text-gray-500">Real-time Control</span>
      </div>

      <ArrowRight className="w-8 h-8 text-primary-500 hidden md:block" />

      {/* Power Generation */}
      <div className="flex flex-col items-center gap-2">
        <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center shadow-lg shadow-green-500/50">
          <Zap className="w-10 h-10 text-white" />
        </div>
        <span className="text-sm font-medium text-gray-300">Power Output</span>
        <span className="text-xs text-gray-500">1,250 kW</span>
      </div>

      <ArrowRight className="w-8 h-8 text-primary-500 hidden md:block" />

      {/* Impact */}
      <div className="flex flex-col items-center gap-2">
        <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/50">
          <Leaf className="w-10 h-10 text-white" />
        </div>
        <span className="text-sm font-medium text-gray-300">Impact</span>
        <span className="text-xs text-gray-500">CO₂ Reduction</span>
      </div>
    </div>
  )
}




