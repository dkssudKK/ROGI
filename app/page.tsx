"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  Settings,
  Menu,
  Clock,
  MapPin,
  Users,
  Calendar,
  Pause,
  Sparkles,
  X,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"
import RealTimeClock from "@/components/real-time-clock"
import EventModal from "@/components/event-modal"
import { getCurrentUser, logout, type UserProfile } from "@/lib/storage"
import { getEventsForDate, CalendarEvent } from "@/lib/events"
import { useSearchParams } from "next/navigation"

export default function Home() {
  const searchParams = useSearchParams()
  const [isLoaded, setIsLoaded] = useState(false)
  const [showAIPopup, setShowAIPopup] = useState(false)
  const [typedText, setTypedText] = useState("")
  const [isPlaying, setIsPlaying] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const [user, setUser] = useState<UserProfile | null>(null)
  const [backgroundImage, setBackgroundImage] = useState("https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop")
  const [showIntro, setShowIntro] = useState(true)
  
  // 캘린더 상태
  const [currentView, setCurrentView] = useState("week")
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null)
  const [showEventModal, setShowEventModal] = useState(false)
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null)
  const [selectedTime, setSelectedTime] = useState("")
  const [events, setEvents] = useState<CalendarEvent[]>([])

  useEffect(() => {
    if (showIntro) {
      setIsLoaded(false)
      return
    }

    const currentUser = getCurrentUser()
    if (!currentUser) {
      window.location.href = "/login"
      return
    }
    setUser(currentUser)
    if (currentUser.backgroundImage) {
      setBackgroundImage(currentUser.backgroundImage)
    }
    setIsLoaded(true)

    // Show AI popup after 3 seconds
    const popupTimer = setTimeout(() => {
      setShowAIPopup(true)
    }, 3000)

    return () => clearTimeout(popupTimer)
  }, [showIntro])

  useEffect(() => {
    if (!user || showIntro) return
    loadEvents(user.id)
  }, [user, currentDate, showIntro])

  useEffect(() => {
    setShowIntro(searchParams.get("start") !== "1")
  }, [searchParams])

  useEffect(() => {
    if (!showIntro) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return
      const target = event.target as HTMLElement | null
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return
      }
      if (event.code === "Space" || event.key === " ") {
        event.preventDefault()
        window.location.href = "/onboarding/step2"
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [showIntro])
  const loadEvents = (userId: string) => {
    const weekStart = getWeekStart(currentDate)
    const weekEvents: CalendarEvent[] = []
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(weekStart)
      date.setDate(weekStart.getDate() + i)
      const dateStr = date.toISOString().split('T')[0]
      const dayEvents = getEventsForDate(dateStr, userId)
      weekEvents.push(...dayEvents)
    }
    
    setEvents(weekEvents)
  }

  const getWeekStart = (date: Date) => {
    const d = new Date(date)
    const day = d.getDay()
    const diff = d.getDate() - day
    return new Date(d.setDate(diff))
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatMonth = (date: Date) => {
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long'
    })
  }

  useEffect(() => {
    if (showAIPopup) {
      const text =
        "오늘은 회의가 많지 않네요. 집중력 향상을 위해 한스 짐머의 명곡들을 재생해드릴까요?"
      let i = 0
      const typingInterval = setInterval(() => {
        if (i < text.length) {
          setTypedText((prev) => prev + text.charAt(i))
          i++
        } else {
          clearInterval(typingInterval)
        }
      }, 50)

      return () => clearInterval(typingInterval)
    }
  }, [showAIPopup])

  const handleEventClick = (event: CalendarEvent) => {
    setSelectedEvent(event)
  }

  const handleLogout = () => {
    logout()
    window.location.href = "/login"
  }

  const handleProfileClick = () => {
    window.location.href = "/profile"
  }

  const handleTimeSlotClick = (hour: number, dayIndex: number) => {
    const weekStart = getWeekStart(currentDate)
    const selectedDate = new Date(weekStart)
    selectedDate.setDate(weekStart.getDate() + dayIndex)
    const dateStr = selectedDate.toISOString().split('T')[0]
    
    setSelectedTime(hour.toString())
    setEditingEvent(null)
    setShowEventModal(true)
  }

  const handleEventEdit = (event: CalendarEvent) => {
    setEditingEvent(event)
    setShowEventModal(true)
    setSelectedEvent(null)
  }

  const handleEventSaved = () => {
    if (user) {
      loadEvents(user.id)
    }
  }

  const handleCreateEvent = () => {
    setEditingEvent(null)
    setSelectedTime("")
    setShowEventModal(true)
  }

  const handleDateNavigation = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate)
    if (currentView === 'week') {
      newDate.setDate(currentDate.getDate() + (direction === 'next' ? 7 : -7))
    } else if (currentView === 'month') {
      newDate.setMonth(currentDate.getMonth() + (direction === 'next' ? 1 : -1))
    }
    setCurrentDate(newDate)
  }

  const handleMiniCalendarClick = (day: number | null) => {
    if (day) {
      const newDate = new Date(currentDate)
      newDate.setDate(day)
      setCurrentDate(newDate)
    }
  }

  const goToToday = () => {
    setCurrentDate(new Date())
  }

  // 시간 슬롯을 8시부터 22시까지 확장
  const timeSlots = Array.from({ length: 14 }, (_, i) => i + 8) // 8 AM to 10 PM

  // Helper function to calculate event position and height
  const calculateEventStyle = (startTime: string, endTime: string) => {
    const start = Number.parseInt(startTime.split(":")[0]) + Number.parseInt(startTime.split(":")[1]) / 60
    const end = Number.parseInt(endTime.split(":")[0]) + Number.parseInt(endTime.split(":")[1]) / 60
    const top = (start - 8) * 60 // 60px per hour
    const height = (end - start) * 60
    return { top: `${top}px`, height: `${height}px` }
  }

  // 주간 날짜 계산
  const weekStart = getWeekStart(currentDate)
  const weekDays = ["일", "월", "화", "수", "목", "금", "토"]
  const weekDates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(weekStart)
    date.setDate(weekStart.getDate() + i)
    return date.getDate()
  })

  // Sample calendar for mini calendar
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay()
  const miniCalendarDays = Array.from({ length: daysInMonth + firstDayOfMonth }, (_, i) =>
    i < firstDayOfMonth ? null : i - firstDayOfMonth + 1,
  )

  // Sample my calendars
  const myCalendars = [
    { name: "내 캘린더", color: "bg-blue-500" },
    { name: "업무", color: "bg-green-500" },
    { name: "개인", color: "bg-purple-500" },
    { name: "가족", color: "bg-orange-500" },
  ]

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  // 현재 주의 이벤트를 날짜별로 그룹화
  const getEventsForDay = (dayIndex: number) => {
    const date = new Date(weekStart)
    date.setDate(weekStart.getDate() + dayIndex)
    const dateStr = date.toISOString().split('T')[0]
    return events.filter(event => event.date === dateStr)
  }

  const getSelectedDateString = () => {
    return currentDate.toISOString().split('T')[0]
  }

  if (showIntro) {
    return (
      <div className="relative min-h-screen w-full overflow-hidden">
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
                AI 기반 스마트 캘린더
              </div>
              <h1 className="text-4xl font-semibold leading-[1.15] text-white md:text-[58px]">
                흩어져 있는 일정을 한 번에 정리하세요
              </h1>
              <p className="max-w-xl text-base text-white/75 md:text-lg">
                캘린더, 할 일, 업무가 여기저기 흩어져 있는 비효율을 줄이고 싶었습니다. 그래서 AI가
                흐름을 이해하고, 집중해야 할 순간을 지켜주는 캘린더를 만들었습니다.
              </p>
            </div>

            <div className="space-y-3 animate-fade-up" style={{ animationDelay: "0.18s" }}>
              <p className="text-sm font-medium uppercase tracking-[0.25em] text-white/50">
                왜 이 앱인가요?
              </p>
              <ul className="space-y-2 text-white/80">
                {[
                  "복잡한 도구 전환 없이 일정과 작업을 한 화면에서 다룹니다.",
                  "드래그 한 번으로 모든 참석자의 스케줄이 자연스럽게 재배치됩니다.",
                  "AI가 사용 패턴을 학습해 더 나은 시간 사용 전략을 제안합니다.",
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
                href="/onboarding/step2"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white/80"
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

            <div className="animate-fade-up text-sm text-white/70" style={{ animationDelay: "0.36s" }}>
              이미 계정이 있으신가요?
              <Link href="/login" className="ml-2 text-white underline-offset-4 transition hover:text-white/90">
                로그인
              </Link>
            </div>

            <div className="flex gap-3 animate-fade-up" style={{ animationDelay: "0.42s" }}>
              <span className="h-1.5 w-8 rounded-full bg-white" />
              <span className="h-1.5 w-8 rounded-full bg-white/30" />
              <span className="h-1.5 w-8 rounded-full bg-white/30" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src={backgroundImage || "/placeholder.svg"}
        alt="Beautiful landscape"
        fill
        className="object-cover"
        priority
      />

      {/* Real Time Clock */}
      <RealTimeClock />

      {/* Navigation */}
      <header
        className={`absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-8 py-6 opacity-0 ${isLoaded ? "animate-fade-in" : ""}`}
        style={{ animationDelay: "0.2s" }}
      >
        <div className="flex items-center gap-4">
          <Menu className="h-6 w-6 text-white" />
          <span className="text-2xl font-semibold text-white drop-shadow-lg">캘린더</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/70" />
            <input
              type="text"
              placeholder="검색"
              className="rounded-full bg-white/10 backdrop-blur-sm pl-10 pr-4 py-2 text-white placeholder:text-white/70 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/30"
            />
          </div>
          <Link href="/settings">
            <Settings className="h-6 w-6 text-white drop-shadow-md cursor-pointer hover:text-white/80" />
          </Link>
          <div className="relative">
            <div
              className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold shadow-md cursor-pointer overflow-hidden"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              {user.profileImage ? (
                <img src={user.profileImage || "/placeholder.svg"} alt="프로필" className="w-full h-full object-cover" />
              ) : (
                user.name.charAt(0)
              )}
            </div>
            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-xl z-10">
                <div className="py-1">
                  <button 
                    onClick={handleProfileClick}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    프로필
                  </button>
                  <Link href="/settings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    계정 설정
                  </Link>
                  <button 
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    로그아웃
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative h-screen w-full pt-20 flex">
        {/* Sidebar */}
        <div
          className={`w-64 h-full bg-white/10 backdrop-blur-lg p-4 shadow-xl border-r border-white/20 rounded-tr-3xl opacity-0 ${isLoaded ? "animate-fade-in" : ""} flex flex-col justify-between`}
          style={{ animationDelay: "0.4s" }}
        >
          <div>
            <button 
              onClick={handleCreateEvent}
              className="mb-6 flex items-center justify-center gap-2 rounded-full bg-blue-500 px-4 py-3 text-white w-full hover:bg-blue-600 transition-colors"
            >
              <Plus className="h-5 w-5" />
              <span>만들기</span>
            </button>

            {/* Mini Calendar */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-medium">{formatMonth(currentDate)}</h3>
                <div className="flex gap-1">
                  <button 
                    onClick={() => {
                      const newDate = new Date(currentDate)
                      newDate.setMonth(currentDate.getMonth() - 1)
                      setCurrentDate(newDate)
                    }}
                    className="p-1 rounded-full hover:bg-white/20"
                  >
                    <ChevronLeft className="h-4 w-4 text-white" />
                  </button>
                  <button 
                    onClick={() => {
                      const newDate = new Date(currentDate)
                      newDate.setMonth(currentDate.getMonth() + 1)
                      setCurrentDate(newDate)
                    }}
                    className="p-1 rounded-full hover:bg-white/20"
                  >
                    <ChevronRight className="h-4 w-4 text-white" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center">
                {["일", "월", "화", "수", "목", "금", "토"].map((day, i) => (
                  <div key={i} className="text-xs text-white/70 font-medium py-1">
                    {day}
                  </div>
                ))}

                {miniCalendarDays.map((day, i) => (
                  <div
                    key={i}
                    onClick={() => handleMiniCalendarClick(day)}
                    className={`text-xs rounded-full w-7 h-7 flex items-center justify-center cursor-pointer transition-colors ${
                      day === currentDate.getDate() ? "bg-blue-500 text-white" : "text-white hover:bg-white/20"
                    } ${!day ? "invisible" : ""}`}
                  >
                    {day}
                  </div>
                ))}
              </div>
            </div>

            {/* My Calendars */}
            <div>
              <h3 className="text-white font-medium mb-3">내 캘린더</h3>
              <div className="space-y-2">
                {myCalendars.map((cal, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-sm ${cal.color}`}></div>
                    <span className="text-white text-sm">{cal.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Add Button */}
          <button 
            onClick={handleCreateEvent}
            className="mt-6 flex items-center justify-center gap-2 rounded-full bg-blue-500 p-4 text-white w-14 h-14 self-start hover:bg-blue-600 transition-colors"
          >
            <Plus className="h-6 w-6" />
          </button>
        </div>

        {/* Calendar View */}
        <div
          className={`flex-1 flex flex-col opacity-0 ${isLoaded ? "animate-fade-in" : ""}`}
          style={{ animationDelay: "0.6s" }}
        >
          {/* Calendar Controls */}
          <div className="flex items-center justify-between p-4 border-b border-white/20">
            <div className="flex items-center gap-4">
              <button 
                onClick={goToToday}
                className="px-4 py-2 text-white bg-blue-500 rounded-md hover:bg-blue-600 transition-colors"
              >
                오늘
              </button>
              <div className="flex">
                <button 
                  onClick={() => handleDateNavigation('prev')}
                  className="p-2 text-white hover:bg-white/10 rounded-l-md transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button 
                  onClick={() => handleDateNavigation('next')}
                  className="p-2 text-white hover:bg-white/10 rounded-r-md transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
              <h2 className="text-xl font-semibold text-white">{formatDate(currentDate)}</h2>
            </div>

            <div className="flex items-center gap-2 rounded-md p-1">
              <button
                onClick={() => setCurrentView("day")}
                className={`px-3 py-1 rounded transition-colors ${currentView === "day" ? "bg-white/20" : "hover:bg-white/10"} text-white text-sm`}
              >
                일
              </button>
              <button
                onClick={() => setCurrentView("week")}
                className={`px-3 py-1 rounded transition-colors ${currentView === "week" ? "bg-white/20" : "hover:bg-white/10"} text-white text-sm`}
              >
                주
              </button>
              <button
                onClick={() => setCurrentView("month")}
                className={`px-3 py-1 rounded transition-colors ${currentView === "month" ? "bg-white/20" : "hover:bg-white/10"} text-white text-sm`}
              >
                월
              </button>
            </div>
          </div>

          {/* Week View */}
          <div className="flex-1 overflow-auto p-4">
            <div className="bg-white/20 backdrop-blur-lg rounded-xl border border-white/20 shadow-xl h-full">
              {/* Week Header */}
              <div className="grid grid-cols-8 border-b border-white/20">
                <div className="p-2 text-center text-white/50 text-xs"></div>
                {weekDays.map((day, i) => (
                  <div key={i} className="p-2 text-center border-l border-white/20">
                    <div className="text-xs text-white/70 font-medium">{day}</div>
                    <div
                      className={`text-lg font-medium mt-1 text-white ${weekDates[i] === currentDate.getDate() ? "bg-blue-500 rounded-full w-8 h-8 flex items-center justify-center mx-auto" : ""}`}
                    >
                      {weekDates[i]}
                    </div>
                  </div>
                ))}
              </div>

              {/* Time Grid */}
              <div className="grid grid-cols-8">
                {/* Time Labels */}
                <div className="text-white/70">
                  {timeSlots.map((time, i) => (
                    <div key={i} className="h-16 border-b border-white/10 pr-2 text-right text-xs flex items-center justify-end">
                      {time > 12 ? `${time - 12} PM` : time === 12 ? `12 PM` : `${time} AM`}
                    </div>
                  ))}
                </div>

                {/* Days Columns */}
                {Array.from({ length: 7 }).map((_, dayIndex) => (
                  <div key={dayIndex} className="border-l border-white/20 relative">
                    {timeSlots.map((hour, timeIndex) => (
                      <div 
                        key={timeIndex} 
                        className="h-16 border-b border-white/10 hover:bg-white/5 cursor-pointer transition-colors"
                        onClick={() => handleTimeSlotClick(hour, dayIndex)}
                      ></div>
                    ))}

                    {/* Events */}
                    {getEventsForDay(dayIndex).map((event, i) => {
                      const eventStyle = calculateEventStyle(event.startTime, event.endTime)
                      return (
                        <div
                          key={i}
                          className={`absolute ${event.color} rounded-md p-2 text-white text-xs shadow-md cursor-pointer transition-all duration-200 ease-in-out hover:translate-y-[-2px] hover:shadow-lg`}
                          style={{
                            ...eventStyle,
                            left: "4px",
                            right: "4px",
                          }}
                          onClick={(e) => {
                            e.stopPropagation()
                            handleEventClick(event)
                          }}
                        >
                          <div className="font-medium truncate">{event.title}</div>
                          <div className="opacity-80 text-[10px] mt-1">{`${event.startTime} - ${event.endTime}`}</div>
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* AI Popup */}
        {showAIPopup && (
          <div className="fixed bottom-8 right-8 z-20">
            <div className="w-[450px] relative bg-gradient-to-br from-blue-400/30 via-blue-500/30 to-blue-600/30 backdrop-blur-lg p-6 rounded-2xl shadow-xl border border-blue-300/30 text-white">
              <button
                onClick={() => setShowAIPopup(false)}
                className="absolute top-2 right-2 text-white/70 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="flex gap-3">
                <div className="flex-shrink-0">
                  <Sparkles className="h-5 w-5 text-blue-300" />
                </div>
                <div className="min-h-[80px]">
                  <p className="text-base font-light">{typedText}</p>
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <button
                  onClick={togglePlay}
                  className="flex-1 py-2.5 bg-white/10 hover:bg-white/20 rounded-xl text-sm transition-colors font-medium"
                >
                  예
                </button>
                <button
                  onClick={() => setShowAIPopup(false)}
                  className="flex-1 py-2.5 bg-white/10 hover:bg-white/20 rounded-xl text-sm transition-colors font-medium"
                >
                  아니오
                </button>
              </div>
              {isPlaying && (
                <div className="mt-4 flex items-center justify-between">
                  <button
                    className="flex items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-white text-sm hover:bg-white/20 transition-colors"
                    onClick={togglePlay}
                  >
                    <Pause className="h-4 w-4" />
                    <span>한스 짐머 일시 정지</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Event Detail Modal */}
        {selectedEvent && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className={`${selectedEvent.color} p-6 rounded-lg shadow-xl max-w-md w-full mx-4`}>
              <h3 className="text-2xl font-bold mb-4 text-white">{selectedEvent.title}</h3>
              <div className="space-y-3 text-white">
                <p className="flex items-center">
                  <Clock className="mr-2 h-5 w-5" />
                  {`${selectedEvent.startTime} - ${selectedEvent.endTime}`}
                </p>
                {selectedEvent.location && (
                  <p className="flex items-center">
                    <MapPin className="mr-2 h-5 w-5" />
                    {selectedEvent.location}
                  </p>
                )}
                <p className="flex items-center">
                  <Calendar className="mr-2 h-5 w-5" />
                  {new Date(selectedEvent.date).toLocaleDateString('ko-KR')}
                </p>
                {selectedEvent.attendees && selectedEvent.attendees.length > 0 && (
                  <p className="flex items-start">
                    <Users className="mr-2 h-5 w-5 mt-1" />
                    <span>
                      <strong>참석자:</strong>
                      <br />
                      {selectedEvent.attendees.join(", ")}
                    </span>
                  </p>
                )}
                {selectedEvent.description && (
                  <p>
                    <strong>설명:</strong> {selectedEvent.description}
                  </p>
                )}
              </div>
              <div className="mt-6 flex gap-2">
                <button
                  className="flex-1 bg-white text-gray-800 px-4 py-2 rounded hover:bg-gray-100 transition-colors"
                  onClick={() => handleEventEdit(selectedEvent)}
                >
                  편집
                </button>
                <button
                  className="flex-1 bg-white/20 text-white px-4 py-2 rounded hover:bg-white/30 transition-colors"
                  onClick={() => setSelectedEvent(null)}
                >
                  닫기
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Event Modal */}
        <EventModal
          isOpen={showEventModal}
          onClose={() => setShowEventModal(false)}
          event={editingEvent}
          selectedDate={getSelectedDateString()}
          selectedTime={selectedTime}
          userId={user.id}
          onEventSaved={handleEventSaved}
        />
      </main>
    </div>
  )
}

