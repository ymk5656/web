import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { User } from 'firebase/auth'
import { useAuth } from '../hooks/useAuth'

interface HomeProps {
  user: User | null
}

export const Home = ({ user }: HomeProps) => {
  const [channelId, setChannelId] = useState('')
  const navigate = useNavigate()
  const { signOut } = useAuth()

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault()
    if (channelId.trim()) {
      navigate(`/meeting/${channelId}`)
    }
  }

  const handleCreateMeeting = () => {
    const newChannelId = Math.random().toString(36).substring(2, 10)
    navigate(`/meeting/${newChannelId}`)
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="w-full max-w-md p-8 bg-gray-800 rounded-lg">
        {/* User info or login button */}
        <div className="flex justify-between items-center mb-6">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                {user.displayName?.[0] || user.email?.[0] || '?'}
              </div>
              <div>
                <p className="text-white text-sm">{user.displayName || 'User'}</p>
                <button
                  onClick={signOut}
                  className="text-gray-400 text-xs hover:text-white"
                >
                  Sign out
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => navigate('/auth')}
              className="text-blue-500 hover:underline"
            >
              Sign in
            </button>
          )}
          {user && (
            <button
              onClick={() => navigate('/chat')}
              className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg"
            >
              <ChatIcon />
            </button>
          )}
        </div>

        <h1 className="text-3xl font-bold text-white text-center mb-8">
          Video Meeting
        </h1>

        <button
          onClick={handleCreateMeeting}
          className="w-full py-3 mb-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium"
        >
          Create New Meeting
        </button>

        {user && (
          <button
            onClick={() => navigate('/chat')}
            className="w-full py-3 mb-6 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium"
          >
            Open Chats
          </button>
        )}

        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 h-px bg-gray-600" />
          <span className="text-gray-400">or</span>
          <div className="flex-1 h-px bg-gray-600" />
        </div>

        <form onSubmit={handleJoin}>
          <input
            type="text"
            value={channelId}
            onChange={(e) => setChannelId(e.target.value)}
            placeholder="Enter meeting code"
            className="w-full px-4 py-3 mb-4 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium"
          >
            Join Meeting
          </button>
        </form>
      </div>
    </div>
  )
}

const ChatIcon = () => (
  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
)
