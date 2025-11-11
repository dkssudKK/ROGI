"use client"

import { useState, useEffect } from 'react'

export default function RealTimeClock() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    })
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    })
  }

  return (
    <div className="fixed bottom-8 left-8 z-20 bg-white/10 backdrop-blur-lg p-4 rounded-2xl border border-white/20 shadow-xl">
      <div className="text-white">
        <div className="text-3xl font-mono font-bold tracking-wider mb-1">
          {formatTime(time)}
        </div>
        <div className="text-sm text-white/80">
          {formatDate(time)}
        </div>
      </div>
    </div>
  )
}
