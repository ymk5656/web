import { useEffect, useRef } from 'react'
import { useChat } from '../../hooks/useChat'
import { ChatBubble } from './ChatBubble'
import { MessageInput } from './MessageInput'

interface ChatPanelProps {
  roomId: string
  userId: string
  userName: string
}

export const ChatPanel = ({ roomId, userId, userName }: ChatPanelProps) => {
  const { messages, sending, send } = useChat({ roomId, userId, userName })
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className="flex flex-col h-full bg-gray-900">
      <div className="flex-1 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <p className="text-center text-gray-500">No messages yet</p>
        ) : (
          messages.map((msg) => (
            <ChatBubble key={msg.id} message={msg} isOwn={msg.senderId === userId} />
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
      <MessageInput onSend={send} disabled={sending} />
    </div>
  )
}
