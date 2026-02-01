import {
  collection,
  doc,
  setDoc,
  query,
  where,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore'
import type { Unsubscribe } from 'firebase/firestore'
import { db } from './firebase'

export interface ChatRoomData {
  id: string
  type: 'direct' | 'group'
  name?: string
  participants: string[]
  lastMessage?: {
    content: string
    senderId: string
    createdAt: unknown
  }
  updatedAt: unknown
  createdAt: unknown
}

export const createDirectChatRoom = async (
  currentUserId: string,
  otherUserId: string
): Promise<string> => {
  const roomId = [currentUserId, otherUserId].sort().join('_')
  const roomRef = doc(db, 'chatRooms', roomId)

  await setDoc(roomRef, {
    id: roomId,
    type: 'direct',
    participants: [currentUserId, otherUserId],
    updatedAt: serverTimestamp(),
    createdAt: serverTimestamp(),
  }, { merge: true })

  return roomId
}

export const subscribeChatRooms = (
  userId: string,
  callback: (rooms: ChatRoomData[]) => void
): Unsubscribe => {
  const roomsRef = collection(db, 'chatRooms')
  const q = query(
    roomsRef,
    where('participants', 'array-contains', userId)
  )

  return onSnapshot(q, (snapshot) => {
    const rooms: ChatRoomData[] = snapshot.docs.map((doc) => ({
      ...doc.data(),
      id: doc.id,
    })) as ChatRoomData[]
    // 클라이언트에서 정렬
    rooms.sort((a, b) => {
      const aTime = a.updatedAt as { seconds?: number } | null
      const bTime = b.updatedAt as { seconds?: number } | null
      return (bTime?.seconds || 0) - (aTime?.seconds || 0)
    })
    callback(rooms)
  }, (error) => {
    console.error('ChatRooms subscription error:', error)
    callback([])
  })
}
