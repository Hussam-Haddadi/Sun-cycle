'use client'

import { Zap, Lightbulb, Cpu } from 'lucide-react'

export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      {/* Circular Logo */}
      <div className="relative w-10 h-10">
        {/* Circular background with gradient */}
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          className="absolute inset-0"
        >
          <defs>
            <linearGradient id="sunGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
            <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#14b8a6" />
            </linearGradient>
          </defs>
          
          {/* Sun/Orange half circle */}
          <path
            d="M 20 0 A 20 20 0 0 1 20 40"
            fill="url(#sunGradient)"
          />
          
          {/* Blue/Teal half circle */}
          <path
            d="M 20 0 A 20 20 0 0 0 20 40"
            fill="url(#blueGradient)"
          />
        </svg>
        
        {/* Circuit board icon in center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-6 h-6 bg-teal-500 rounded-md flex items-center justify-center relative">
            {/* Circuit board pins */}
            <div className="absolute -top-1 left-1 w-1 h-1 bg-blue-800 rounded-full" />
            <div className="absolute -top-1 right-1 w-1 h-1 bg-blue-800 rounded-full" />
            <div className="absolute -bottom-1 left-1 w-1 h-1 bg-blue-800 rounded-full" />
            <div className="absolute -bottom-1 right-1 w-1 h-1 bg-blue-800 rounded-full" />
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1 bg-blue-800 rounded-full" />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-1 bg-blue-800 rounded-full" />
            
            {/* Lightning bolt */}
            <Zap className="w-3 h-3 text-yellow-300" fill="currentColor" />
          </div>
        </div>
        
        {/* Lightbulb icon at top */}
        <div className="absolute -top-1 left-1/2 -translate-x-1/2">
          <Lightbulb className="w-3 h-3 text-yellow-200" fill="currentColor" />
        </div>
      </div>
      
      {/* Text Logo */}
      <div className="flex flex-col">
        <div className="flex items-baseline gap-0">
          <span className="text-xl font-bold bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent">
            Sun
          </span>
          <span className="text-xl font-bold bg-gradient-to-r from-blue-500 to-teal-500 bg-clip-text text-transparent">
            Cycle
          </span>
        </div>
        <span className="text-xs text-gray-400 lowercase -mt-1">
          solar intelligence
        </span>
      </div>
    </div>
  )
}




