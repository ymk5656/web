import type { ChatMessage } from '../../services/chat'

interface ChatBubbleProps {
  message: ChatMessage
  isOwn: boolean
}

export const ChatBubble = ({ message, isOwn }: ChatBubbleProps) => {
  return (
    <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'} mb-2`}>
      <div
        className={`max-w-xs px-4 py-2 rounded-lg ${
          isOwn ? 'bg-blue-600 text-white' : 'bg-gray-700 text-white'
        }`}
      >
        {!isOwn && (
          <p className="text-xs text-gray-400 mb-1">{message.senderName}</p>
        )}
        <p className="break-words">{message.content}</p>
        <p className="text-xs opacity-60 mt-1 text-right">
          {message.createdAt?.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </p>
      </div>
    </div>
  )
}
