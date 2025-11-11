"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { ArrowLeft, User, Bell, Moon, Globe, Shield, Palette, Calendar, Volume2, Camera, LogOut, Upload } from 'lucide-react'
import Image from "next/image"
import Link from "next/link"
import { getCurrentUser, saveUser, logout } from "@/lib/storage"

const backgroundImages = [
  {
    name: "산 풍경",
    url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "바다",
    url: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "숲",
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "도시",
    url: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "사막",
    url: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=2070&auto=format&fit=crop"
  }
]

export default function SettingsPage() {
  const [user, setUser] = useState(null)
  const [selectedBackground, setSelectedBackground] = useState("")

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      window.location.href = "/login"
      return
    }
    setUser(currentUser)
    setSelectedBackground(currentUser.backgroundImage || backgroundImages[0].url)
  }, [])

  const handleSettingChange = (key: string, value: boolean) => {
    if (!user) return
    
    const updatedUser = {
      ...user,
      settings: {
        ...user.settings,
        [key]: value
      }
    }
    setUser(updatedUser)
    saveUser(updatedUser)
  }

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!user) return
    
    const updatedUser = {
      ...user,
      [e.target.name]: e.target.value
    }
    setUser(updatedUser)
    saveUser(updatedUser)
  }

  const handleBackgroundChange = (backgroundUrl: string) => {
    if (!user) return
    
    const updatedUser = {
      ...user,
      backgroundImage: backgroundUrl
    }
    setUser(updatedUser)
    saveUser(updatedUser)
    setSelectedBackground(backgroundUrl)
  }

  const handleProfileImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !user) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const imageUrl = event.target?.result as string
      const updatedUser = {
        ...user,
        profileImage: imageUrl
      }
      setUser(updatedUser)
      saveUser(updatedUser)
    }
    reader.readAsDataURL(file)
  }

  const handleLogout = () => {
    logout()
    window.location.href = "/login"
  }

  const handleDeleteAccount = () => {
    if (confirm("정말로 계정을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.")) {
      // 계정 삭제 로직 (실제로는 사용자 데이터를 삭제)
      logout()
      window.location.href = "/login"
    }
  }

  const handleChangePassword = () => {
    const newPassword = prompt("새 비밀번호를 입력하세요:")
    if (newPassword && user) {
      const updatedUser = {
        ...user,
        password: newPassword
      }
      setUser(updatedUser)
      saveUser(updatedUser)
      alert("비밀번호가 변경되었습니다.")
    }
  }

  const handleExportData = () => {
    if (!user) return
    
    const dataStr = JSON.stringify(user, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${user.name}_data.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  if (!user) return null

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* 배경 이미지 */}
      <Image
        src={selectedBackground || "/placeholder.svg"}
        alt="배경 이미지"
        fill
        className="object-cover"
        priority
      />

      {/* 헤더 */}
      <header className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-4">
          <Link href="/">
            <ArrowLeft className="h-6 w-6 text-white cursor-pointer hover:text-white/80" />
          </Link>
          <span className="text-2xl font-semibold text-white drop-shadow-lg">설정</span>
        </div>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="relative h-screen w-full pt-20 px-8 overflow-y-auto">
        <div className="max-w-4xl mx-auto space-y-6 pb-20">
          
          {/* 프로필 설정 */}
          <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <User className="h-5 w-5" />
                프로필
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="h-16 w-16 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-xl overflow-hidden">
                    {user.profileImage ? (
                      <img src={user.profileImage || "/placeholder.svg"} alt="프로필" className="w-full h-full object-cover" />
                    ) : (
                      user.name.charAt(0)
                    )}
                  </div>
                  <label className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-md cursor-pointer">
                    <Camera className="h-3 w-3 text-gray-600" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleProfileImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                <div className="flex-1 space-y-2">
                  <Input
                    name="name"
                    value={user.name}
                    onChange={handleProfileChange}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
                    placeholder="이름"
                  />
                  <Input
                    name="email"
                    type="email"
                    value={user.email}
                    onChange={handleProfileChange}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
                    placeholder="이메일"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 배경 설정 */}
          <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Palette className="h-5 w-5" />
                배경 이미지
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                {backgroundImages.map((bg, index) => (
                  <div
                    key={index}
                    onClick={() => handleBackgroundChange(bg.url)}
                    className={`relative h-24 rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                      selectedBackground === bg.url ? 'border-blue-400' : 'border-white/20'
                    }`}
                  >
                    <Image
                      src={bg.url || "/placeholder.svg"}
                      alt={bg.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <span className="text-white text-sm font-medium">{bg.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 알림 설정 */}
          <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Bell className="h-5 w-5" />
                알림
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-white">푸시 알림</span>
                <Switch
                  checked={user.settings.notifications}
                  onCheckedChange={(checked) => handleSettingChange('notifications', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white">소리</span>
                <Switch
                  checked={user.settings.soundEnabled}
                  onCheckedChange={(checked) => handleSettingChange('soundEnabled', checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* 모양 설정 */}
          <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Moon className="h-5 w-5" />
                모양
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-white">다크 모드</span>
                <Switch
                  checked={user.settings.darkMode}
                  onCheckedChange={(checked) => handleSettingChange('darkMode', checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* 캘린더 설정 */}
          <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Calendar className="h-5 w-5" />
                캘린더
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-white">월요일부터 시작</span>
                <Switch
                  checked={user.settings.weekStartsOnMonday}
                  onCheckedChange={(checked) => handleSettingChange('weekStartsOnMonday', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white">주 번호 표시</span>
                <Switch
                  checked={user.settings.showWeekNumbers}
                  onCheckedChange={(checked) => handleSettingChange('showWeekNumbers', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white">자동 동기화</span>
                <Switch
                  checked={user.settings.autoSync}
                  onCheckedChange={(checked) => handleSettingChange('autoSync', checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* 언어 및 지역 */}
          <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Globe className="h-5 w-5" />
                언어 및 지역
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-white">언어</span>
                <select 
                  className="bg-white/10 border border-white/20 rounded-md px-3 py-1 text-white"
                  value={user.settings.language}
                  onChange={(e) => handleSettingChange('language', e.target.value)}
                >
                  <option value="ko">한국어</option>
                  <option value="en">English</option>
                  <option value="ja">日本語</option>
                </select>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white">위치</span>
                <Input
                  name="location"
                  value={user.location}
                  onChange={handleProfileChange}
                  className="w-48 bg-white/10 border-white/20 text-white"
                />
              </div>
            </CardContent>
          </Card>

          {/* 개인정보 및 보안 */}
          <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Shield className="h-5 w-5" />
                개인정보 및 보안
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button 
                onClick={handleChangePassword}
                variant="outline" 
                className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                비밀번호 변경
              </Button>
              <Button 
                onClick={handleExportData}
                variant="outline" 
                className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <Upload className="h-4 w-4 mr-2" />
                데이터 내보내기
              </Button>
              <Button 
                onClick={handleDeleteAccount}
                variant="outline" 
                className="w-full bg-red-500/20 border-red-400/20 text-red-300 hover:bg-red-500/30"
              >
                계정 삭제
              </Button>
            </CardContent>
          </Card>

          {/* 로그아웃 */}
          <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl">
            <CardContent className="pt-6">
              <Button 
                onClick={handleLogout}
                variant="destructive" 
                className="w-full bg-red-500 hover:bg-red-600"
              >
                <LogOut className="h-4 w-4 mr-2" />
                로그아웃
              </Button>
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  )
}
