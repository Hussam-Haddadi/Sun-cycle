'use client'

import { useState, useEffect } from 'react'
import Navigation from '@/components/Navigation'
import { Activity, Wifi, WifiOff, Thermometer, Zap } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface Device {
  id: string
  name: string
  location: string
  temperature: number
  status: 'connected' | 'disconnected' | 'maintenance'
  powerOutput: number
  efficiency: number
  lastUpdate: string
}

export default function DevicesPage() {
  const { t, isRTL } = useLanguage()
  const [devices, setDevices] = useState<Device[]>([
    {
      id: 'PL-A-001',
      name: 'Production Line A',
      location: 'Factory Floor 1',
      temperature: 450,
      status: 'connected',
      powerOutput: 1250,
      efficiency: 78.5,
      lastUpdate: '2 seconds ago',
    },
    {
      id: 'PL-B-002',
      name: 'Production Line B',
      location: 'Factory Floor 1',
      temperature: 420,
      status: 'connected',
      powerOutput: 1100,
      efficiency: 75.2,
      lastUpdate: '5 seconds ago',
    },
    {
      id: 'PL-C-003',
      name: 'Production Line C',
      location: 'Factory Floor 2',
      temperature: 380,
      status: 'connected',
      powerOutput: 950,
      efficiency: 72.8,
      lastUpdate: '8 seconds ago',
    },
    {
      id: 'PL-D-004',
      name: 'Production Line D',
      location: 'Factory Floor 2',
      temperature: 0,
      status: 'disconnected',
      powerOutput: 0,
      efficiency: 0,
      lastUpdate: '15 minutes ago',
    },
    {
      id: 'PL-E-005',
      name: 'Production Line E',
      location: 'Factory Floor 3',
      temperature: 465,
      status: 'connected',
      powerOutput: 1320,
      efficiency: 81.2,
      lastUpdate: '1 second ago',
    },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setDevices((prevDevices) =>
        prevDevices.map((device) => {
          if (device.status === 'connected') {
            return {
              ...device,
              temperature: 400 + Math.random() * 100,
              powerOutput: 900 + Math.random() * 600,
              efficiency: 70 + Math.random() * 15,
              lastUpdate: 'Just now',
            }
          }
          return device
        })
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected':
        return 'bg-green-500'
      case 'disconnected':
        return 'bg-gray-500'
      case 'maintenance':
        return 'bg-yellow-500'
      default:
        return 'bg-gray-500'
    }
  }

  const connectedCount = devices.filter((d) => d.status === 'connected').length
  const totalPower = devices.reduce((sum, d) => sum + d.powerOutput, 0)

  return (
    <div className="min-h-screen bg-gray-900">
      <Navigation />
      <main className={`container mx-auto px-4 py-8 ${isRTL ? 'text-right' : 'text-left'}`}>
        <div className="mb-8">
          <h1 className={`text-4xl font-bold text-white mb-2 flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Activity className="w-10 h-10 text-primary-500" />
            {t('devices.title')}
          </h1>
          <p className="text-gray-400">
            {t('devices.subtitle')}
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Wifi className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Connected Devices</p>
                <p className="text-3xl font-bold text-white">
                  {connectedCount}/{devices.length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Total Power Output</p>
                <p className="text-3xl font-bold text-white">
                  {totalPower.toFixed(0)} kW
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-primary-500/20 rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-primary-500" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Avg Efficiency</p>
                <p className="text-3xl font-bold text-white">
                  {(
                    devices
                      .filter((d) => d.status === 'connected')
                      .reduce((sum, d) => sum + d.efficiency, 0) / connectedCount || 0
                  ).toFixed(1)}
                  %
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Device Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {devices.map((device) => (
            <div
              key={device.id}
              className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-primary-500 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">
                    {device.name}
                  </h3>
                  <p className="text-sm text-gray-400">{device.location}</p>
                  <p className="text-xs text-gray-500 mt-1">ID: {device.id}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-3 h-3 rounded-full ${getStatusColor(
                        device.status
                      )} ${device.status === 'connected' ? 'animate-pulse' : ''}`}
                    />
                    <span
                      className={`text-xs font-medium ${
                        device.status === 'connected'
                          ? 'text-green-400'
                          : device.status === 'disconnected'
                          ? 'text-gray-400'
                          : 'text-yellow-400'
                      }`}
                    >
                      {device.status.charAt(0).toUpperCase() + device.status.slice(1)}
                    </span>
                  </div>
                  {device.status === 'connected' ? (
                    <Wifi className="w-4 h-4 text-green-500" />
                  ) : (
                    <WifiOff className="w-4 h-4 text-gray-500" />
                  )}
                </div>
              </div>

              {device.status === 'connected' ? (
                <>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Thermometer className="w-4 h-4 text-orange-500" />
                        <span className="text-sm text-gray-400">Temperature</span>
                      </div>
                      <span className="text-lg font-bold text-white">
                        {device.temperature.toFixed(0)}°C
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-blue-500" />
                        <span className="text-sm text-gray-400">Power Output</span>
                      </div>
                      <span className="text-lg font-bold text-white">
                        {device.powerOutput.toFixed(0)} kW
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Efficiency</span>
                      <span className="text-lg font-bold text-white">
                        {device.efficiency.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-gray-700">
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${device.efficiency}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      Last update: {device.lastUpdate}
                    </p>
                  </div>
                </>
              ) : (
                <div className="py-8 text-center">
                  <WifiOff className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                  <p className="text-gray-400">Device Offline</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Last seen: {device.lastUpdate}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

