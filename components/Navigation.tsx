'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Activity, Zap, TrendingUp, BarChart3, Settings, AlertCircle, Languages } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import Logo from './Logo'

const navItems = [
  { href: '/', key: 'dashboard', icon: Activity },
  { href: '/ai-features', key: 'aiFeatures', icon: Zap },
  { href: '/production', key: 'production', icon: BarChart3 },
  { href: '/impact', key: 'impact', icon: TrendingUp },
  { href: '/overview', key: 'overview', icon: Settings },
  { href: '/devices', key: 'devices', icon: Activity },
  { href: '/alerts', key: 'alerts', icon: AlertCircle },
]

export default function Navigation() {
  const pathname = usePathname()
  const { t, language, setLanguage, isRTL } = useLanguage()

  return (
    <nav className="bg-gray-800 border-b border-gray-700">
      <div className="container mx-auto px-4">
        <div className={`flex items-center justify-between h-16 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <Link href="/" className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''} hover:opacity-80 transition-opacity`}>
            <Logo />
          </Link>
          <div className={`flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden md:inline">{t(`nav.${item.key}`)}</span>
                </Link>
              )
            })}
            <div className="ml-2 border-l border-gray-700 pl-2">
              <button
                onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
                title={language === 'en' ? 'Switch to Arabic' : 'التبديل إلى الإنجليزية'}
              >
                <Languages className="w-4 h-4" />
                <span className="hidden md:inline font-medium">{language === 'en' ? 'AR' : 'EN'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

