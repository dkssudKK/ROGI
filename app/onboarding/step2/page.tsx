"use client"

import { useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

const backgroundImage =
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop"

export default function OnboardingStepTwo() {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return
      const target = event.target as HTMLElement | null
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return
      }
      if (event.code === "Space" || event.key === " ") {
        event.preventDefault()
        window.location.href = "/onboarding/step3"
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
              STEP 02 · 유연한 일정 운영
            </div>
            <h1 className="text-4xl font-semibold leading-[1.15] text-white md:text-[58px]">
              일정과 작업을 한 화면에서
            </h1>
            <p className="max-w-xl text-base text-white/75 md:text-lg">
              드래그 한 번으로 업무가 재배치되고, 변경 내용은 팀원에게 즉시 공유됩니다. 여러 보드를
              오가는 번거로움 없이 한 공간에서 흐름을 이어가세요.
            </p>
          </div>

          <div className="space-y-3 animate-fade-up" style={{ animationDelay: "0.18s" }}>
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-white/50">
              어떻게 달라지나요?
            </p>
            <ul className="space-y-2 text-white/80">
              {[
                "드래그 앤 드롭으로 일정·태스크·회의를 자연스럽게 정렬합니다.",
                "충돌하는 시간대는 AI가 비워주고 참석자에게 바로 안내합니다.",
                "회의 메모와 후속 할 일이 카드 하나에 정리되어 컨텍스트가 끊기지 않습니다.",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="mt-[7px] h-2 w-2 flex-shrink-0 rounded-full bg-emerald-300" />
                  <span className="text-sm leading-relaxed md:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm text-white/80 transition hover:border-white hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              이전 소개 보기
            </Link>
            <Link
              href="/onboarding/step3"
              className="inline-flex items-center gap-2 rounded-full bg-white/90 px-8 py-3 text-sm font-medium text-slate-900 transition hover:bg-white"
            >
              <span>다음 소개 보기</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/?start=1"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm text-white/80 transition hover:border-white hover:text-white"
            >
              캘린더 바로 보기
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex gap-3 animate-fade-up" style={{ animationDelay: "0.42s" }}>
            <span className="h-1.5 w-8 rounded-full bg-white/30" />
            <span className="h-1.5 w-8 rounded-full bg-white" />
            <span className="h-1.5 w-8 rounded-full bg-white/30" />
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

