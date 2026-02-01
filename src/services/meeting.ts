import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  onSnapshot,
  arrayUnion,
  arrayRemove,
  serverTimestamp,
} from 'firebase/firestore'
import type { Unsubscribe } from 'firebase/firestore'
import { db } from './firebase'

export interface MeetingData {
  id: string
  hostId: string
  title: string
  waitingRoom: string[]
  participants: string[]
  status: 'waiting' | 'active' | 'ended'
  settings: {
    waitingRoomEnabled: boolean
    maxParticipants: number
  }
  createdAt: unknown
}

export const createMeeting = async (
  meetingId: string,
  hostId: string,
  title: string,
  waitingRoomEnabled: boolean = false
): Promise<void> => {
  const meetingRef = doc(db, 'meetings', meetingId)
  await setDoc(meetingRef, {
    id: meetingId,
    hostId,
    title,
    waitingRoom: [],
    participants: [hostId],
    status: 'active',
    settings: {
      waitingRoomEnabled,
      maxParticipants: 20,
    },
    createdAt: serverTimestamp(),
  })
}

export const getMeeting = async (meetingId: string): Promise<MeetingData | null> => {
  const meetingRef = doc(db, 'meetings', meetingId)
  const snapshot = await getDoc(meetingRef)
  return snapshot.exists() ? (snapshot.data() as MeetingData) : null
}

export const joinWaitingRoom = async (meetingId: string, userId: string): Promise<void> => {
  const meetingRef = doc(db, 'meetings', meetingId)
  await updateDoc(meetingRef, {
    waitingRoom: arrayUnion(userId),
  })
}

export const admitParticipant = async (meetingId: string, userId: string): Promise<void> => {
  const meetingRef = doc(db, 'meetings', meetingId)
  await updateDoc(meetingRef, {
    waitingRoom: arrayRemove(userId),
    participants: arrayUnion(userId),
  })
}

export const removeFromWaitingRoom = async (meetingId: string, userId: string): Promise<void> => {
  const meetingRef = doc(db, 'meetings', meetingId)
  await updateDoc(meetingRef, {
    waitingRoom: arrayRemove(userId),
  })
}

export const subscribeMeeting = (
  meetingId: string,
  callback: (meeting: MeetingData | null) => void
): Unsubscribe => {
  const meetingRef = doc(db, 'meetings', meetingId)
  return onSnapshot(meetingRef, (snapshot) => {
    callback(snapshot.exists() ? (snapshot.data() as MeetingData) : null)
  })
}
