import {
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore'
import type { Unsubscribe } from 'firebase/firestore'
import { db } from './firebase'

export interface ChatMessage {
  id: string
  senderId: string
  senderName: string
  content: string
  type: 'text' | 'image' | 'file'
  createdAt: Date | null
}

export const sendMessage = async (
  roomId: string,
  senderId: string,
  senderName: string,
  content: string
): Promise<void> => {
  const messagesRef = collection(db, 'rooms', roomId, 'messages')
  await addDoc(messagesRef, {
    senderId,
    senderName,
    content,
    type: 'text',
    createdAt: serverTimestamp(),
  })
}

export const subscribeToMessages = (
  roomId: string,
  callback: (messages: ChatMessage[]) => void
): Unsubscribe => {
  const messagesRef = collection(db, 'rooms', roomId, 'messages')
  const q = query(messagesRef, orderBy('createdAt', 'asc'), limit(100))

  return onSnapshot(q, (snapshot) => {
    const messages: ChatMessage[] = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate() || null,
    })) as ChatMessage[]
    callback(messages)
  })
}
