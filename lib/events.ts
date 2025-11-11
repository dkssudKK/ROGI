// 이벤트 관리 유틸리티
export interface CalendarEvent {
  id: string
  title: string
  description: string
  startTime: string
  endTime: string
  date: string // YYYY-MM-DD 형식
  color: string
  location?: string
  attendees?: string[]
  userId: string
}

export const eventColors = [
  { name: "파랑", value: "bg-blue-500" },
  { name: "초록", value: "bg-green-500" },
  { name: "보라", value: "bg-purple-500" },
  { name: "노���", value: "bg-yellow-500" },
  { name: "빨강", value: "bg-red-500" },
  { name: "분홍", value: "bg-pink-500" },
  { name: "청록", value: "bg-teal-500" },
  { name: "주황", value: "bg-orange-500" },
]

export const getEvents = (userId: string): CalendarEvent[] => {
  if (typeof window === 'undefined') return []
  const events = localStorage.getItem(`events_${userId}`)
  return events ? JSON.parse(events) : []
}

export const saveEvent = (event: CalendarEvent): void => {
  if (typeof window === 'undefined') return
  const events = getEvents(event.userId)
  const existingIndex = events.findIndex(e => e.id === event.id)
  
  if (existingIndex >= 0) {
    events[existingIndex] = event
  } else {
    events.push(event)
  }
  
  localStorage.setItem(`events_${event.userId}`, JSON.stringify(events))
}

export const deleteEvent = (eventId: string, userId: string): void => {
  if (typeof window === 'undefined') return
  const events = getEvents(userId)
  const filteredEvents = events.filter(e => e.id !== eventId)
  localStorage.setItem(`events_${userId}`, JSON.stringify(filteredEvents))
}

export const getEventsForDate = (date: string, userId: string): CalendarEvent[] => {
  return getEvents(userId).filter(event => event.date === date)
}

export const createEvent = (eventData: Omit<CalendarEvent, 'id'>): CalendarEvent => {
  return {
    ...eventData,
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9)
  }
}
