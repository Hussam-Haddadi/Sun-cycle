'use client'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

interface LiveChartProps {
  data: Array<{ time: string; [key: string]: number | string }>
  dataKey1: string
  dataKey2: string
  label1: string
  label2: string
}

export default function LiveChart({
  data,
  dataKey1,
  dataKey2,
  label1,
  label2,
}: LiveChartProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis
          dataKey="time"
          stroke="#9ca3af"
          style={{ fontSize: '12px' }}
          interval="preserveStartEnd"
        />
        <YAxis
          yAxisId="left"
          stroke="#14b8a6"
          style={{ fontSize: '12px' }}
          label={{ value: label1, angle: -90, position: 'insideLeft', fill: '#14b8a6' }}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          stroke="#3b82f6"
          style={{ fontSize: '12px' }}
          label={{ value: label2, angle: 90, position: 'insideRight', fill: '#3b82f6' }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: '#1f2937',
            border: '1px solid #374151',
            borderRadius: '8px',
            color: '#fff',
          }}
        />
        <Legend
          wrapperStyle={{ paddingTop: '20px' }}
          iconType="line"
        />
        <Line
          yAxisId="left"
          type="monotone"
          dataKey={dataKey1}
          stroke="#14b8a6"
          strokeWidth={2}
          dot={false}
          name={label1}
          animationDuration={300}
        />
        <Line
          yAxisId="right"
          type="monotone"
          dataKey={dataKey2}
          stroke="#3b82f6"
          strokeWidth={2}
          dot={false}
          name={label2}
          animationDuration={300}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}




