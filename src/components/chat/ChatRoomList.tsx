import { useEffect, useState } from 'react'
import { subscribeChatRooms, createDirectChatRoom } from '../../services/chatRoom'
import { getOtherUsers } from '../../services/users'
import type { ChatRoomData } from '../../services/chatRoom'
import type { UserData } from '../../services/users'

interface ChatRoomListProps {
  userId: string
  onSelectRoom: (roomId: string) => void
  selectedRoomId?: string
}

export const ChatRoomList = ({ userId, onSelectRoom, selectedRoomId }: ChatRoomListProps) => {
  const [rooms, setRooms] = useState<ChatRoomData[]>([])
  const [showNewChat, setShowNewChat] = useState(false)
  const [users, setUsers] = useState<UserData[]>([])
  const [loadingUsers, setLoadingUsers] = useState(false)

  useEffect(() => {
    const unsubscribe = subscribeChatRooms(userId, setRooms)
    return unsubscribe
  }, [userId])

  const handleShowUsers = async () => {
    setShowNewChat(true)
    setLoadingUsers(true)
    const otherUsers = await getOtherUsers(userId)
    setUsers(otherUsers)
    setLoadingUsers(false)
  }

  const handleSelectUser = async (otherUser: UserData) => {
    const roomId = await createDirectChatRoom(userId, otherUser.uid)
    setShowNewChat(false)
    onSelectRoom(roomId)
  }

  return (
    <div className="flex flex-col h-full bg-gray-900">
      <div className="p-4 border-b border-gray-700 flex justify-between items-center">
        <h2 className="text-white font-bold text-lg">Chats</h2>
        <button
          onClick={handleShowUsers}
          className="p-2 bg-blue-600 hover:bg-blue-700 rounded-full"
          title="New Chat"
        >
          <PlusIcon />
        </button>
      </div>

      {showNewChat && (
        <div className="border-b border-gray-700 bg-gray-800">
          <div className="p-4 flex justify-between items-center">
            <p className="text-white font-medium">Select user to chat</p>
            <button
              onClick={() => setShowNewChat(false)}
              className="text-gray-400 hover:text-white"
            >
              <CloseIcon />
            </button>
          </div>
          <div className="max-h-60 overflow-y-auto">
            {loadingUsers ? (
              <p className="text-gray-500 text-center p-4">Loading users...</p>
            ) : users.length === 0 ? (
              <p className="text-gray-500 text-center p-4">No other users yet</p>
            ) : (
              users.map((user) => (
                <button
                  key={user.uid}
                  onClick={() => handleSelectUser(user)}
                  className="w-full p-3 flex items-center gap-3 hover:bg-gray-700"
                >
                  <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">
                    {user.displayName[0].toUpperCase()}
                  </div>
                  <div className="text-left">
                    <p className="text-white text-sm">{user.displayName}</p>
                    <p className="text-gray-400 text-xs">{user.email}</p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto">
        {rooms.length === 0 ? (
          <div className="text-center p-4">
            <p className="text-gray-500 mb-2">No conversations yet</p>
            <button
              onClick={handleShowUsers}
              className="text-blue-500 hover:underline text-sm"
            >
              Start a new chat
            </button>
          </div>
        ) : (
          rooms.map((room) => (
            <ChatRoomItem
              key={room.id}
              room={room}
              userId={userId}
              isSelected={room.id === selectedRoomId}
              onClick={() => onSelectRoom(room.id)}
            />
          ))
        )}
      </div>
    </div>
  )
}

interface ChatRoomItemProps {
  room: ChatRoomData
  userId: string
  isSelected: boolean
  onClick: () => void
}

const ChatRoomItem = ({ room, userId, isSelected, onClick }: ChatRoomItemProps) => {
  const otherUserId = room.participants.find((p) => p !== userId) || 'Unknown'
  const displayName = room.name || `User ${otherUserId.slice(0, 8)}`

  return (
    <button
      onClick={onClick}
      className={`w-full p-4 flex items-center gap-3 hover:bg-gray-800 transition ${
        isSelected ? 'bg-gray-800' : ''
      }`}
    >
      <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
        {displayName[0].toUpperCase()}
      </div>
      <div className="flex-1 text-left">
        <p className="text-white font-medium">{displayName}</p>
        {room.lastMessage && (
          <p className="text-gray-400 text-sm truncate">
            {room.lastMessage.content}
          </p>
        )}
      </div>
    </button>
  )
}

const PlusIcon = () => (
  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
)

const CloseIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
)
