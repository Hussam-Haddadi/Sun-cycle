'use client'

import { useState, useEffect } from 'react'

interface ChartDataPoint {
  time: string
  temperature: number
  power: number
  [key: string]: string | number
}

interface AIInsight {
  title: string
  description: string
  timestamp: string
}

export function useSimulatedData() {
  const [mounted, setMounted] = useState(false)
  const [heatInput, setHeatInput] = useState(450)
  const [powerOutput, setPowerOutput] = useState(1250)
  const [efficiency, setEfficiency] = useState(78.5)
  const [productionStatus, setProductionStatus] = useState('Running')
  const [aiMode, setAiMode] = useState('Active')
  const [co2Reduction, setCo2Reduction] = useState(1250)
  const [costSavings, setCostSavings] = useState(8500)
  const [chartData, setChartData] = useState<ChartDataPoint[]>([])
  const [aiInsights, setAiInsights] = useState<AIInsight[]>([])
  const [heatInputTrend, setHeatInputTrend] = useState(0)
  const [powerOutputTrend, setPowerOutputTrend] = useState(0)
  const [efficiencyTrend, setEfficiencyTrend] = useState(0)
  const [co2Trend, setCo2Trend] = useState(0)
  const [costTrend, setCostTrend] = useState(0)

  // Set mounted flag after hydration
  useEffect(() => {
    setMounted(true)
  }, [])

  // Initialize chart data
  useEffect(() => {
    if (!mounted) return
    
    const initialData: ChartDataPoint[] = []
    const now = new Date()
    for (let i = 29; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 60000)
      initialData.push({
        time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        temperature: 400 + Math.random() * 100,
        power: 1000 + Math.random() * 500,
      })
    }
    setChartData(initialData)
  }, [mounted])

  // Initialize AI insights
  useEffect(() => {
    if (!mounted) return
    
    const insights: AIInsight[] = [
      {
        title: 'AI adjusted turbine speed for optimal efficiency',
        description: 'Turbine speed optimized to 2850 RPM based on current heat availability',
        timestamp: '2 minutes ago',
      },
      {
        title: 'AI detected production load increase',
        description: 'System automatically scaled up to handle increased waste heat output',
        timestamp: '15 minutes ago',
      },
      {
        title: 'AI optimized working fluid flow rate',
        description: 'Flow rate adjusted to 12.5 L/min for maximum power generation',
        timestamp: '32 minutes ago',
      },
    ]
    setAiInsights(insights)
  }, [mounted])

  // Update simulated data every 2-3 seconds
  useEffect(() => {
    if (!mounted || chartData.length === 0) return

    const interval = setInterval(() => {
      // Update heat input (fluctuating between 400-500°C)
      const newHeatInput = 400 + Math.random() * 100
      setHeatInput(newHeatInput)

      // Update power output (correlated with heat input)
      const newPowerOutput = (newHeatInput - 300) * 5 + Math.random() * 200
      setPowerOutput(newPowerOutput)

      // Update efficiency (fluctuating between 70-85%)
      const newEfficiency = 70 + Math.random() * 15
      setEfficiency(newEfficiency)

      // Update production status (occasionally changes)
      if (Math.random() > 0.9) {
        const statuses = ['Running', 'Idle', 'Peak']
        setProductionStatus(statuses[Math.floor(Math.random() * statuses.length)])
      }

      // Update CO2 reduction (correlated with power output)
      const newCo2 = (newPowerOutput / 1000) * 1000 + Math.random() * 100
      setCo2Reduction(newCo2)

      // Update cost savings (correlated with power output)
      const newCost = (newPowerOutput / 1000) * 7000 + Math.random() * 500
      setCostSavings(newCost)

      // Update chart data (add new point, remove oldest)
      const now = new Date()
      setChartData((prev) => {
        if (prev.length === 0) return prev
        const newData = [...prev]
        
        // Calculate trends before updating
        if (prev.length > 1) {
          const newHeatTrend = newHeatInput - prev[prev.length - 1].temperature
          const newPowerTrend = newPowerOutput - prev[prev.length - 1].power
          setHeatInputTrend(newHeatTrend)
          setPowerOutputTrend(newPowerTrend)
        }
        
        newData.shift()
        newData.push({
          time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          temperature: newHeatInput,
          power: newPowerOutput,
        })
        return newData
      })
      
      // Update other trends
      setEfficiencyTrend(Math.random() * 2 - 1)
      setCo2Trend(Math.random() * 10 - 5)
      setCostTrend(Math.random() * 50 - 25)
    }, 2500)

    return () => clearInterval(interval)
  }, [mounted, chartData.length])

  return {
    heatInput,
    powerOutput,
    efficiency,
    productionStatus,
    aiMode,
    co2Reduction,
    costSavings,
    chartData,
    aiInsights,
    heatInputTrend,
    powerOutputTrend,
    efficiencyTrend,
    co2Trend,
    costTrend,
  }
}

