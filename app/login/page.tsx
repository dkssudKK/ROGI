"use client"

"use client"

import { useEffect, useState } from "react"
import type { ChangeEvent, FormEvent } from "react"
import Image from "next/image"
import Link from "next/link"
import { Eye, EyeOff, Mail, Lock, User } from "lucide-react"
import {
  authenticateUser,
  createUser,
  setCurrentUser,
  getUsers,
  defaultSettings,
  type UserProfile,
} from "@/lib/storage"

type FormState = {
  email: string
  password: string
  name: string
  confirmPassword: string
}

const backgroundImage =
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop"

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState<FormState>({
    email: "",
    password: "",
    name: "",
    confirmPassword: "",
  })
  const [error, setError] = useState("")

  useEffect(() => {
    const users = getUsers()
    if (users.length === 0) return
  }, [])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError("")

    if (isLogin) {
      const user = authenticateUser(formData.email, formData.password)
      if (!user) {
        setError("이메일 또는 비밀번호가 올바르지 않습니다.")
        return
      }
      setCurrentUser(user.id)
      window.location.href = "/"
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError("비밀번호가 일치하지 않습니다.")
      return
    }

    if (getUsers().some((user) => user.email === formData.email)) {
      setError("이미 존재하는 이메일입니다.")
      return
    }

    const newUser = createUser({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      phone: "",
      location: "서울, 대한민국",
      bio: "새로운 사용자입니다.",
      settings: defaultSettings,
    })

    setCurrentUser(newUser.id)
    window.location.href = "/"
  }

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden text-white">
      <Image src={backgroundImage || "/placeholder.svg"} alt="아름다운 배경" fill className="object-cover" priority />
      <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/85 via-slate-950/60 to-slate-900/60 backdrop-blur-sm" />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-16 md:px-12">
        <div className="w-full max-w-md rounded-3xl border border-white/15 bg-white/8 p-10 text-left backdrop-blur-xl shadow-[0_30px_120px_-45px_rgba(15,118,255,0.4)]">
          <div className="space-y-2 text-center">
            <h2 className="text-2xl font-semibold text-white">{isLogin ? "로그인" : "회원가입"}</h2>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-sm text-white/70" htmlFor="name">
                  이름
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
                  placeholder="이름을 입력하세요"
                  required
                />
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm text-white/70" htmlFor="email">
                이메일
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
                placeholder="이메일 주소"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm text-white/70" htmlFor="password">
                비밀번호
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 pr-12 text-sm text-white placeholder:text-white/50 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
                  placeholder="비밀번호"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-white/60 transition hover:text-white"
                  aria-label={showPassword ? "비밀번호 숨기기" : "비밀번호 보기"}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {!isLogin && (
              <div className="space-y-2">
                <label className="text-sm text-white/70" htmlFor="confirmPassword">
                  비밀번호 확인
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
                  placeholder="비밀번호를 다시 입력하세요"
                  required
                />
              </div>
            )}

            {error && <p className="text-sm text-red-300">{error}</p>}

            <button
              type="submit"
              className="w-full rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white/85"
            >
              {isLogin ? "로그인" : "회원가입"}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-white/70">
            {isLogin ? (
              <>
                아직 계정이 없으신가요?
                <button
                  type="button"
                  onClick={() => setIsLogin(false)}
                  className="ml-2 text-white underline-offset-4 transition hover:text-white/80"
                >
                  회원가입
                </button>
              </>
            ) : (
              <>
                이미 계정이 있으신가요?
                <button
                  type="button"
                  onClick={() => setIsLogin(true)}
                  className="ml-2 text-white underline-offset-4 transition hover:text-white/80"
                >
                  로그인
                </button>
              </>
            )}
          </div>

          {isLogin && (
            <div className="mt-4 text-center">
              <Link href="/forgot-password" className="text-sm text-white/70 underline-offset-4 transition hover:text-white/90">
                비밀번호를 잊으셨나요?
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
