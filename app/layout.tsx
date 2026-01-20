import type { Metadata } from 'next'
import './globals.css'
import { LanguageProvider } from '@/contexts/LanguageContext'

export const metadata: Metadata = {
  title: 'AI-Optimized Waste Heat Recovery System',
  description: 'Industrial waste heat recovery powered by AI for Saudi Vision 2030',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" dir="ltr">
      <body className="bg-gray-900 text-gray-100">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}

