import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { User } from 'firebase/auth'
import { ChatRoomList, ChatPanel } from '../components/chat'

interface ChatPageProps {
  user: User | null
}

export const ChatPage = ({ user }: ChatPageProps) => {
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null)
  const navigate = useNavigate()

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900">
        <div className="text-center text-white">
          <p className="mb-4">Please sign in to view chats</p>
          <button
            onClick={() => navigate('/auth')}
            className="px-4 py-2 bg-blue-600 rounded-lg"
          >
            Sign In
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gray-900">
      <div className="w-80 border-r border-gray-700">
        <ChatRoomList
          userId={user.uid}
          selectedRoomId={selectedRoomId || undefined}
          onSelectRoom={setSelectedRoomId}
        />
      </div>
      <div className="flex-1">
        {selectedRoomId ? (
          <ChatPanel
            roomId={selectedRoomId}
            userId={user.uid}
            userName={user.displayName || 'User'}
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            Select a conversation to start chatting
          </div>
        )}
      </div>
    </div>
  )
}
