"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Camera, Mail, Phone, MapPin, Calendar, Edit } from 'lucide-react'
import Image from "next/image"
import Link from "next/link"
import { getCurrentUser, saveUser } from "@/lib/storage"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      window.location.href = "/login"
      return
    }
    setUser(currentUser)
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!user) return
    
    const updatedUser = {
      ...user,
      [e.target.name]: e.target.value
    }
    setUser(updatedUser)
  }

  const handleSave = () => {
    if (!user) return
    
    setIsEditing(false)
    saveUser(user)
    alert("프로필이 저장되었습니다.")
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

  if (!user) return null

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* 배경 이미지 */}
      <Image
        src={user.backgroundImage || "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop"}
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
          <span className="text-2xl font-semibold text-white drop-shadow-lg">프로필</span>
        </div>
        <Button
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          className="bg-blue-500 hover:bg-blue-600"
        >
          <Edit className="h-4 w-4 mr-2" />
          {isEditing ? "저장" : "편집"}
        </Button>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="relative h-screen w-full pt-20 px-8">
        <div className="max-w-2xl mx-auto space-y-6">
          
          {/* 프로필 카드 */}
          <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center space-y-4">
                <div className="relative">
                  <div className="h-24 w-24 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-3xl overflow-hidden">
                    {user.profileImage ? (
                      <img src={user.profileImage || "/placeholder.svg"} alt="프로필" className="w-full h-full object-cover" />
                    ) : (
                      user.name.charAt(0)
                    )}
                  </div>
                  {isEditing && (
                    <label className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-md cursor-pointer">
                      <Camera className="h-4 w-4 text-gray-600" />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleProfileImageUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
                
                {isEditing ? (
                  <Input
                    name="name"
                    value={user.name}
                    onChange={handleInputChange}
                    className="text-center text-xl font-bold bg-white/10 border-white/20 text-white"
                  />
                ) : (
                  <h1 className="text-2xl font-bold text-white">{user.name}</h1>
                )}
                
                {isEditing ? (
                  <textarea
                    name="bio"
                    value={user.bio}
                    onChange={handleInputChange}
                    className="w-full p-2 text-center bg-white/10 border border-white/20 rounded-md text-white placeholder:text-white/70 resize-none"
                    rows={2}
                  />
                ) : (
                  <p className="text-white/80 text-center">{user.bio}</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* 연락처 정보 */}
          <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl">
            <CardHeader>
              <CardTitle className="text-white">연락처 정보</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-white/70" />
                {isEditing ? (
                  <Input
                    name="email"
                    type="email"
                    value={user.email}
                    onChange={handleInputChange}
                    className="bg-white/10 border-white/20 text-white"
                  />
                ) : (
                  <span className="text-white">{user.email}</span>
                )}
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-white/70" />
                {isEditing ? (
                  <Input
                    name="phone"
                    value={user.phone}
                    onChange={handleInputChange}
                    className="bg-white/10 border-white/20 text-white"
                  />
                ) : (
                  <span className="text-white">{user.phone || "전화번호 없음"}</span>
                )}
              </div>
              
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-white/70" />
                {isEditing ? (
                  <Input
                    name="location"
                    value={user.location}
                    onChange={handleInputChange}
                    className="bg-white/10 border-white/20 text-white"
                  />
                ) : (
                  <span className="text-white">{user.location}</span>
                )}
              </div>
            </CardContent>
          </Card>

          {/* 통계 */}
          <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl">
            <CardHeader>
              <CardTitle className="text-white">활동 통계</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-white">{user.eventsCreated}</div>
                  <div className="text-white/70 text-sm">생성한 이벤트</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">{user.meetingsAttended}</div>
                  <div className="text-white/70 text-sm">참석한 회의</div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-white/70" />
                  <div>
                    <div className="text-sm text-white">가입일</div>
                    <div className="text-white/70 text-xs">{user.joinDate}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  )
}
