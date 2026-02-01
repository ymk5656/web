import type { RemoteUser } from '../../services/agora'

interface Participant {
  uid: string | number
  name: string
  isLocal?: boolean
  hasAudio?: boolean
  hasVideo?: boolean
}

interface ParticipantListProps {
  localUser: { name: string; hasAudio: boolean; hasVideo: boolean }
  remoteUsers: RemoteUser[]
}

export const ParticipantList = ({ localUser, remoteUsers }: ParticipantListProps) => {
  const participants: Participant[] = [
    {
      uid: 'local',
      name: `${localUser.name} (You)`,
      isLocal: true,
      hasAudio: localUser.hasAudio,
      hasVideo: localUser.hasVideo,
    },
    ...remoteUsers.map((user) => ({
      uid: user.uid,
      name: `User ${user.uid}`,
      hasAudio: user.hasAudio,
      hasVideo: user.hasVideo,
    })),
  ]

  return (
    <div className="flex flex-col h-full bg-gray-900">
      <div className="p-4 border-b border-gray-700">
        <h3 className="text-white font-medium">
          Participants ({participants.length})
        </h3>
      </div>
      <div className="flex-1 overflow-y-auto p-2">
        {participants.map((p) => (
          <div
            key={p.uid}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800"
          >
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
              {p.name[0].toUpperCase()}
            </div>
            <div className="flex-1">
              <p className="text-white text-sm">{p.name}</p>
            </div>
            <div className="flex gap-2">
              {p.hasAudio ? (
                <MicOnIcon />
              ) : (
                <MicOffIcon />
              )}
              {p.hasVideo ? (
                <VideoOnIcon />
              ) : (
                <VideoOffIcon />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const MicOnIcon = () => (
  <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
  </svg>
)

const MicOffIcon = () => (
  <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
  </svg>
)

const VideoOnIcon = () => (
  <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
)

const VideoOffIcon = () => (
  <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z M3 3l18 18" />
  </svg>
)
