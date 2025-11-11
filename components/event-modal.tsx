"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X, Clock, MapPin, Users, Palette, Trash2 } from 'lucide-react'
import { CalendarEvent, eventColors, createEvent, saveEvent, deleteEvent } from "@/lib/events"

interface EventModalProps {
  isOpen: boolean
  onClose: () => void
  event?: CalendarEvent | null
  selectedDate: string
  selectedTime?: string
  userId: string
  onEventSaved: () => void
}

export default function EventModal({ 
  isOpen, 
  onClose, 
  event, 
  selectedDate, 
  selectedTime, 
  userId, 
  onEventSaved 
}: EventModalProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    startTime: "",
    endTime: "",
    location: "",
    attendees: "",
    color: "bg-blue-500"
  })

  useEffect(() => {
    if (event) {
      setFormData({
        title: event.title,
        description: event.description,
        startTime: event.startTime,
        endTime: event.endTime,
        location: event.location || "",
        attendees: event.attendees?.join(", ") || "",
        color: event.color
      })
    } else if (selectedTime) {
      const startHour = parseInt(selectedTime)
      const endHour = startHour + 1
      setFormData({
        title: "",
        description: "",
        startTime: `${startHour.toString().padStart(2, '0')}:00`,
        endTime: `${endHour.toString().padStart(2, '0')}:00`,
        location: "",
        attendees: "",
        color: "bg-blue-500"
      })
    } else {
      setFormData({
        title: "",
        description: "",
        startTime: "09:00",
        endTime: "10:00",
        location: "",
        attendees: "",
        color: "bg-blue-500"
      })
    }
  }, [event, selectedTime])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.title.trim()) {
      alert("제목을 입력해주세요.")
      return
    }

    const eventData = {
      title: formData.title,
      description: formData.description,
      startTime: formData.startTime,
      endTime: formData.endTime,
      date: selectedDate,
      color: formData.color,
      location: formData.location,
      attendees: formData.attendees ? formData.attendees.split(",").map(a => a.trim()) : [],
      userId
    }

    if (event) {
      // 기존 이벤트 수정
      saveEvent({ ...eventData, id: event.id })
    } else {
      // 새 이벤트 생성
      const newEvent = createEvent(eventData)
      saveEvent(newEvent)
    }

    onEventSaved()
    onClose()
  }

  const handleDelete = () => {
    if (event && confirm("이 이벤트를 삭제하시겠습니까?")) {
      deleteEvent(event.id, userId)
      onEventSaved()
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <Card className="w-full max-w-md mx-4 bg-white">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>{event ? "이벤트 편집" : "새 이벤트"}</CardTitle>
          <div className="flex gap-2">
            {event && (
              <Button
                onClick={handleDelete}
                variant="outline"
                size="sm"
                className="text-red-600 hover:text-red-700"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
            <Button onClick={onClose} variant="outline" size="sm">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">제목 *</label>
              <Input
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="이벤트 제목"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">설명</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="이벤트 설명"
                className="w-full p-2 border border-gray-300 rounded-md resize-none"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">시작 시간</label>
                <Input
                  type="time"
                  name="startTime"
                  value={formData.startTime}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">종료 시간</label>
                <Input
                  type="time"
                  name="endTime"
                  value={formData.endTime}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                <MapPin className="inline h-4 w-4 mr-1" />
                장소
              </label>
              <Input
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                placeholder="장소"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                <Users className="inline h-4 w-4 mr-1" />
                참석자
              </label>
              <Input
                name="attendees"
                value={formData.attendees}
                onChange={handleInputChange}
                placeholder="참석자 (쉼표로 구분)"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                <Palette className="inline h-4 w-4 mr-1" />
                색상
              </label>
              <div className="grid grid-cols-4 gap-2">
                {eventColors.map((color) => (
                  <button
                    key={color.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, color: color.value })}
                    className={`h-8 rounded-md ${color.value} ${
                      formData.color === color.value ? 'ring-2 ring-gray-400' : ''
                    }`}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-4">
              <Button type="submit" className="flex-1">
                {event ? "수정" : "생성"}
              </Button>
              <Button type="button" onClick={onClose} variant="outline" className="flex-1">
                취소
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
