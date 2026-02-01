import { useState, useEffect, useCallback } from 'react'
import { sendMessage, subscribeToMessages } from '../services/chat'
import type { ChatMessage } from '../services/chat'

interface UseChatOptions {
  roomId: string
  userId: string
  userName: string
}

interface UseChatReturn {
  messages: ChatMessage[]
  sending: boolean
  send: (content: string) => Promise<void>
}

export const useChat = ({ roomId, userId, userName }: UseChatOptions): UseChatReturn => {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [sending, setSending] = useState(false)

  useEffect(() => {
    if (!roomId) return

    const unsubscribe = subscribeToMessages(roomId, setMessages)
    return unsubscribe
  }, [roomId])

  const send = useCallback(
    async (content: string) => {
      if (!content.trim() || sending) return

      setSending(true)
      try {
        await sendMessage(roomId, userId, userName, content)
      } finally {
        setSending(false)
      }
    },
    [roomId, userId, userName, sending]
  )

  return { messages, sending, send }
}
