"use client"

import { useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

const backgroundImage =
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop"

export default function OnboardingStepThree() {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return
      const target = event.target as HTMLElement | null
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return
      }
      if (event.code === "Space" || event.key === " ") {
        event.preventDefault()
        window.location.href = "/?start=1"
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  return (
    <div className="relative min-h-screen w-full overflow-hidden text-white">
      <Image
        src={backgroundImage || "/placeholder.svg"}
        alt="아름다운 배경"
        fill
        className="object-cover"
        priority
      />

      <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/90 via-slate-950/60 to-slate-900/55 backdrop-blur-sm" />

      <div className="relative z-10 min-h-screen flex items-center px-8 pb-24 pt-28 text-white md:px-16">
        <div className="max-w-3xl space-y-12">
          <div className="space-y-5 animate-fade-up" style={{ animationDelay: "0.05s" }}>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.45em] text-white/60">
              <span className="h-px w-12 bg-white/60" />
              STEP 03 · AI 기반 성장
            </div>
            <h1 className="text-4xl font-semibold leading-[1.15] text-white md:text-[58px]">
              단순한 기록이 아니라 성장입니다
            </h1>
            <p className="max-w-xl text-base text-white/75 md:text-lg">
              일정 기록을 토대로 패턴을 분석하고, 더 나은 시간 사용 전략을 제안합니다. 꾸준한 회고와 추천
              루틴으로 내일의 우선순위를 빠르게 정리하세요.
            </p>
          </div>

          <div className="space-y-3 animate-fade-up" style={{ animationDelay: "0.18s" }}>
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-white/50">
              어떤 인사이트를 얻나요?
            </p>
            <ul className="space-y-2 text-white/80">
              {[
                "집중이 잘 되는 시간대를 학습해 Deep Work 블록을 추천합니다.",
                "회의 전후에 필요한 버퍼 타임을 자동으로 확보해 과부하를 줄입니다.",
                "주간 리포트로 성취와 개선 포인트를 제안하고 다음 실험을 안내합니다.",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="mt-[7px] h-2 w-2 flex-shrink-0 rounded-full bg-violet-300" />
                  <span className="text-sm leading-relaxed md:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <Link
              href="/onboarding/step2"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm text-white/80 transition hover:border-white hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              이전 소개 보기
            </Link>
            <Link
              href="/?start=1"
              className="inline-flex items-center gap-2 rounded-full bg-white/90 px-8 py-3 text-sm font-medium text-slate-900 transition hover:bg-white"
            >
              <span>캘린더 시작하기</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex gap-3 animate-fade-up" style={{ animationDelay: "0.42s" }}>
            <span className="h-1.5 w-8 rounded-full bg-white/30" />
            <span className="h-1.5 w-8 rounded-full bg-white/30" />
            <span className="h-1.5 w-8 rounded-full bg-white" />
          </div>

          <div className="text-sm text-white/70 animate-fade-up" style={{ animationDelay: "0.54s" }}>
            이미 계정이 있으신가요?{" "}
            <Link href="/login" className="underline-offset-4 transition hover:text-white/90">
              로그인
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
