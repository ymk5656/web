import { useParams } from 'react-router-dom'
import type { User } from 'firebase/auth'
import { VideoCall } from '../components/video'

interface MeetingProps {
  user: User | null
}

export const Meeting = ({ user }: MeetingProps) => {
  const { channelId } = useParams<{ channelId: string }>()

  if (!channelId) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900 text-white">
        <p>Invalid meeting link</p>
      </div>
    )
  }

  return (
    <VideoCall
      channel={channelId}
      userId={user?.uid || `guest-${Math.random().toString(36).substring(2, 8)}`}
      userName={user?.displayName || 'Guest'}
    />
  )
}
