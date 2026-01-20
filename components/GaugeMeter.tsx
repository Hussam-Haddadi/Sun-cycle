'use client'

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from 'recharts'

interface GaugeMeterProps {
  value: number
  max: number
}

export default function GaugeMeter({ value, max }: GaugeMeterProps) {
  const percentage = (value / max) * 100
  const remaining = 100 - percentage

  const data = [
    { name: 'Efficiency', value: percentage },
    { name: 'Remaining', value: remaining },
  ]

  const getColor = () => {
    if (percentage >= 80) return '#10b981' // green
    if (percentage >= 60) return '#f59e0b' // yellow
    return '#ef4444' // red
  }

  return (
    <div className="flex flex-col items-center justify-center">
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            startAngle={180}
            endAngle={0}
            innerRadius={80}
            outerRadius={100}
            paddingAngle={0}
            dataKey="value"
          >
            <Cell key="cell-0" fill={getColor()} />
            <Cell key="cell-1" fill="#374151" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-4 text-center">
        <div className="text-5xl font-bold text-white mb-2">{value.toFixed(1)}%</div>
        <div className="text-sm text-gray-400">System Efficiency</div>
      </div>
    </div>
  )
}




