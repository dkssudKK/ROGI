// 로컬 스토리지 관리 유틸리티
export interface UserProfile {
  id: string
  name: string
  email: string
  password: string
  phone: string
  location: string
  bio: string
  joinDate: string
  eventsCreated: number
  meetingsAttended: number
  profileImage?: string
  backgroundImage?: string
  settings: {
    notifications: boolean
    darkMode: boolean
    soundEnabled: boolean
    autoSync: boolean
    weekStartsOnMonday: boolean
    showWeekNumbers: boolean
    defaultView: string
    language: string
  }
}

export const defaultSettings = {
  notifications: true,
  darkMode: false,
  soundEnabled: true,
  autoSync: true,
  weekStartsOnMonday: true,
  showWeekNumbers: false,
  defaultView: "week",
  language: "ko"
}

export const getUsers = (): UserProfile[] => {
  if (typeof window === 'undefined') return []
  const users = localStorage.getItem('users')
  return users ? JSON.parse(users) : []
}

export const saveUser = (user: UserProfile): void => {
  if (typeof window === 'undefined') return
  const users = getUsers()
  const existingIndex = users.findIndex(u => u.id === user.id)
  
  if (existingIndex >= 0) {
    users[existingIndex] = user
  } else {
    users.push(user)
  }
  
  localStorage.setItem('users', JSON.stringify(users))
}

export const getCurrentUser = (): UserProfile | null => {
  if (typeof window === 'undefined') return null
  const currentUserId = localStorage.getItem('currentUserId')
  if (!currentUserId) return null
  
  const users = getUsers()
  return users.find(u => u.id === currentUserId) || null
}

export const setCurrentUser = (userId: string): void => {
  if (typeof window === 'undefined') return
  localStorage.setItem('currentUserId', userId)
}

export const logout = (): void => {
  if (typeof window === 'undefined') return
  localStorage.removeItem('currentUserId')
}

export const authenticateUser = (email: string, password: string): UserProfile | null => {
  const users = getUsers()
  return users.find(u => u.email === email && u.password === password) || null
}

export const createUser = (userData: Omit<UserProfile, 'id' | 'joinDate' | 'eventsCreated' | 'meetingsAttended'>): UserProfile => {
  const newUser: UserProfile = {
    ...userData,
    id: Date.now().toString(),
    joinDate: new Date().toLocaleDateString('ko-KR'),
    eventsCreated: 0,
    meetingsAttended: 0,
    settings: defaultSettings
  }
  
  saveUser(newUser)
  return newUser
}
