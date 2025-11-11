"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, Sparkles, ArrowRight, CheckCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function WelcomePage() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const slides = [
    {
      headline: "시간을 더 가치있게 관리하세요",
      sub: "바쁜 일상 속에서 중요한 순간을 놓치지 않도록, 이 캘린더는 당신과 함께합니다.",
    },
    {
      headline: "일정과 작업을 한 화면에서",
      sub: "흩어져 있던 요소들을 하나의 직관적인 화면에서 확인하고 관리할 수 있습니다.",
    },
    {
      headline: "단순한 기록이 아니라 성장입니다",
      sub: "당신의 패턴을 분석하고 더 나은 방향으로 계획하도록 돕습니다.",
    },
  ]

  return (
    <div className="relative min-h-screen w-full overflow-hidden text-white">
      <Image
        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop"
        alt="아름다운 산 풍경"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-12">
        <div
          className={`max-w-3xl text-center transition-opacity duration-500 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDelay: "0.2s" }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium text-white/70 backdrop-blur">
            <Sparkles className="h-4 w-4 text-white/60" />
            AI 기반 스마트 캘린더
          </div>
        </div>

        <div className="mt-10 max-w-3xl text-center">
          <AnimatedSlides slides={slides} />
        </div>

        <div className="mt-16 flex flex-col items-center gap-4">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-full bg-white text-slate-900 px-8 py-3 text-sm font-medium transition hover:bg-white/80"
          >
            <span>로그인하고 시작하기</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/"
            className="text-sm text-white/70 underline-offset-4 transition hover:text-white/90"
          >
            메인 화면으로 이동
          </Link>
        </div>
      </div>
    </div>
  )
}

function AnimatedSlides({ slides }: { slides: { headline: string; sub: string }[] }) {
  const [index, setIndex] = useState(0)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setFading(true)
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % slides.length)
        setFading(false)
      }, 300)
    }, 3500)

    return () => clearInterval(interval)
  }, [slides.length])

  const slide = slides[index]

  return (
    <div className={`transition-opacity duration-500 ${fading ? "opacity-0" : "opacity-100"}`}>
      <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">{slide.headline}</h1>
      <p className="mt-6 text-base md:text-lg font-light text-white/80">{slide.sub}</p>

      <div className="mt-14 flex items-center justify-center gap-3">
        {slides.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 w-8 rounded-full transition-all duration-500 ${
              i === index ? "bg-white" : "bg-white/30"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
