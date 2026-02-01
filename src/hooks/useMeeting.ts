import { useState, useEffect, useCallback } from 'react'
import {
  createMeeting,
  getMeeting,
  joinWaitingRoom,
  admitParticipant,
  removeFromWaitingRoom,
  subscribeMeeting,
} from '../services/meeting'
import type { MeetingData } from '../services/meeting'

interface UseMeetingOptions {
  meetingId: string
  userId: string
}

interface UseMeetingReturn {
  meeting: MeetingData | null
  isHost: boolean
  isAdmitted: boolean
  isWaiting: boolean
  loading: boolean
  createOrJoin: (isHost: boolean, waitingRoomEnabled?: boolean) => Promise<void>
  admit: (userId: string) => Promise<void>
  deny: (userId: string) => Promise<void>
}

export const useMeeting = ({ meetingId, userId }: UseMeetingOptions): UseMeetingReturn => {
  const [meeting, setMeeting] = useState<MeetingData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = subscribeMeeting(meetingId, (data) => {
      setMeeting(data)
      setLoading(false)
    })
    return unsubscribe
  }, [meetingId])

  const isHost = meeting?.hostId === userId
  const isAdmitted = meeting?.participants.includes(userId) ?? false
  const isWaiting = meeting?.waitingRoom.includes(userId) ?? false

  const createOrJoin = useCallback(
    async (asHost: boolean, waitingRoomEnabled: boolean = false) => {
      const existingMeeting = await getMeeting(meetingId)

      if (asHost && !existingMeeting) {
        await createMeeting(meetingId, userId, `Meeting ${meetingId}`, waitingRoomEnabled)
      } else if (existingMeeting) {
        if (existingMeeting.settings.waitingRoomEnabled && existingMeeting.hostId !== userId) {
          await joinWaitingRoom(meetingId, userId)
        } else {
          await admitParticipant(meetingId, userId)
        }
      }
    },
    [meetingId, userId]
  )

  const admit = useCallback(
    async (targetUserId: string) => {
      if (isHost) {
        await admitParticipant(meetingId, targetUserId)
      }
    },
    [meetingId, isHost]
  )

  const deny = useCallback(
    async (targetUserId: string) => {
      if (isHost) {
        await removeFromWaitingRoom(meetingId, targetUserId)
      }
    },
    [meetingId, isHost]
  )

  return {
    meeting,
    isHost,
    isAdmitted,
    isWaiting,
    loading,
    createOrJoin,
    admit,
    deny,
  }
}
