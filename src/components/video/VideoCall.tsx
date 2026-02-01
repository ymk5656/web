import { useState } from 'react'
import { useVideoCall } from '../../hooks/useVideoCall'
import { VideoGrid } from './VideoGrid'
import { Controls } from './Controls'
import { ParticipantList } from './ParticipantList'
import { ChatPanel } from '../chat'

interface VideoCallProps {
  channel: string
  token?: string | null
  userId?: string
  userName?: string
}

export const VideoCall = ({
  channel,
  token = null,
  userId = 'anonymous',
  userName = 'Guest',
}: VideoCallProps) => {
  const [showChat, setShowChat] = useState(false)
  const [showParticipants, setShowParticipants] = useState(false)
  const {
    localTracks,
    screenTrack,
    remoteUsers,
    isJoined,
    isAudioEnabled,
    isVideoEnabled,
    isScreenSharing,
    error,
    join,
    leave,
    toggleAudio,
    toggleVideo,
    toggleScreenShare,
  } = useVideoCall({ channel, token })

  const handleToggleParticipants = () => {
    setShowParticipants(!showParticipants)
    if (!showParticipants) setShowChat(false)
  }

  const handleToggleChat = () => {
    setShowChat(!showChat)
    if (!showChat) setShowParticipants(false)
  }

  return (
    <div className="flex h-screen bg-gray-900">
      <div className="flex flex-col flex-1">
        <div className="flex-1 overflow-hidden">
          {isJoined ? (
            <VideoGrid
              localVideoTrack={localTracks.videoTrack}
              screenTrack={screenTrack}
              remoteUsers={remoteUsers}
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center text-white">
                <h2 className="text-2xl font-bold mb-4">Ready to join?</h2>
                <p className="text-gray-400">Channel: {channel}</p>
                {error && (
                  <p className="mt-4 text-red-500 bg-red-500/10 px-4 py-2 rounded">
                    {error}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
        <Controls
          isAudioEnabled={isAudioEnabled}
          isVideoEnabled={isVideoEnabled}
          isScreenSharing={isScreenSharing}
          isJoined={isJoined}
          showChat={showChat}
          showParticipants={showParticipants}
          onToggleAudio={toggleAudio}
          onToggleVideo={toggleVideo}
          onToggleScreenShare={toggleScreenShare}
          onToggleParticipants={handleToggleParticipants}
          onToggleChat={handleToggleChat}
          onJoin={join}
          onLeave={leave}
        />
      </div>

      {showParticipants && isJoined && (
        <div className="w-80 border-l border-gray-700">
          <ParticipantList
            localUser={{
              name: userName,
              hasAudio: isAudioEnabled,
              hasVideo: isVideoEnabled,
            }}
            remoteUsers={remoteUsers}
          />
        </div>
      )}

      {showChat && isJoined && (
        <div className="w-80 border-l border-gray-700">
          <ChatPanel roomId={channel} userId={userId} userName={userName} />
        </div>
      )}
    </div>
  )
}
