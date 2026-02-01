import { VideoPlayer } from './VideoPlayer'
import type { ICameraVideoTrack, ILocalVideoTrack } from 'agora-rtc-sdk-ng'
import type { RemoteUser } from '../../services/agora'

interface VideoGridProps {
  localVideoTrack: ICameraVideoTrack | null
  screenTrack?: ILocalVideoTrack | null
  remoteUsers: RemoteUser[]
}

export const VideoGrid = ({ localVideoTrack, screenTrack, remoteUsers }: VideoGridProps) => {
  const totalParticipants = remoteUsers.length + 1

  const getGridCols = () => {
    if (totalParticipants <= 1) return 'grid-cols-1'
    if (totalParticipants <= 4) return 'grid-cols-2'
    if (totalParticipants <= 9) return 'grid-cols-3'
    return 'grid-cols-4'
  }

  if (screenTrack) {
    return (
      <div className="flex h-full p-4 gap-4">
        <div className="flex-1">
          <VideoPlayer videoTrack={screenTrack} isLocal label="Screen Share" />
        </div>
        <div className="w-48 flex flex-col gap-2 overflow-y-auto">
          <VideoPlayer videoTrack={localVideoTrack} isLocal />
          {remoteUsers.map((user) => (
            <VideoPlayer
              key={user.uid}
              videoTrack={user.videoTrack}
              uid={user.uid}
            />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className={`grid ${getGridCols()} gap-2 p-4 h-full`}>
      <VideoPlayer videoTrack={localVideoTrack} isLocal />
      {remoteUsers.map((user) => (
        <VideoPlayer
          key={user.uid}
          videoTrack={user.videoTrack}
          uid={user.uid}
        />
      ))}
    </div>
  )
}
