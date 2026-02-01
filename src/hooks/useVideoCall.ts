import { useState, useEffect, useCallback, useRef } from 'react'
import {
  createClient,
  createLocalTracks,
  createScreenTrack,
  joinChannel,
  leaveChannel,
} from '../services/agora'
import type { AgoraClient, LocalTracks, RemoteUser, ScreenTrack } from '../services/agora'

interface UseVideoCallOptions {
  channel: string
  token?: string | null
  uid?: string | number
}

interface UseVideoCallReturn {
  localTracks: LocalTracks
  screenTrack: ScreenTrack
  remoteUsers: RemoteUser[]
  isJoined: boolean
  isAudioEnabled: boolean
  isVideoEnabled: boolean
  isScreenSharing: boolean
  error: string | null
  join: () => Promise<void>
  leave: () => Promise<void>
  toggleAudio: () => void
  toggleVideo: () => void
  toggleScreenShare: () => Promise<void>
}

export const useVideoCall = ({
  channel,
  token = null,
  uid = 0,
}: UseVideoCallOptions): UseVideoCallReturn => {
  const clientRef = useRef<AgoraClient | null>(null)
  const [localTracks, setLocalTracks] = useState<LocalTracks>({
    audioTrack: null,
    videoTrack: null,
  })
  const [screenTrack, setScreenTrack] = useState<ScreenTrack>(null)
  const [remoteUsers, setRemoteUsers] = useState<RemoteUser[]>([])
  const [isJoined, setIsJoined] = useState(false)
  const [isAudioEnabled, setIsAudioEnabled] = useState(true)
  const [isVideoEnabled, setIsVideoEnabled] = useState(true)
  const [isScreenSharing, setIsScreenSharing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const client = createClient()
    clientRef.current = client

    client.on('user-published', async (user, mediaType) => {
      await client.subscribe(user, mediaType)
      if (mediaType === 'video') {
        setRemoteUsers((prev) => {
          if (prev.find((u) => u.uid === user.uid)) {
            return prev.map((u) => (u.uid === user.uid ? user : u))
          }
          return [...prev, user]
        })
      }
      if (mediaType === 'audio') {
        user.audioTrack?.play()
      }
    })

    client.on('user-unpublished', (user, mediaType) => {
      if (mediaType === 'video') {
        setRemoteUsers((prev) =>
          prev.map((u) => (u.uid === user.uid ? user : u))
        )
      }
    })

    client.on('user-left', (user) => {
      setRemoteUsers((prev) => prev.filter((u) => u.uid !== user.uid))
    })

    return () => {
      client.removeAllListeners()
    }
  }, [])

  const join = useCallback(async () => {
    if (!clientRef.current || isJoined) return

    setError(null)
    try {
      const tracks = await createLocalTracks()
      setLocalTracks(tracks)

      await joinChannel(clientRef.current, channel, token, uid)

      if (tracks.audioTrack) {
        await clientRef.current.publish(tracks.audioTrack)
      }
      if (tracks.videoTrack) {
        await clientRef.current.publish(tracks.videoTrack)
      }

      setIsJoined(true)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to join'
      setError(message)
      console.error('Join error:', err)
    }
  }, [channel, token, uid, isJoined])

  const leave = useCallback(async () => {
    if (!clientRef.current || !isJoined) return

    if (screenTrack) {
      await clientRef.current.unpublish(screenTrack)
      screenTrack.close()
      setScreenTrack(null)
      setIsScreenSharing(false)
    }

    await leaveChannel(clientRef.current, localTracks)
    setLocalTracks({ audioTrack: null, videoTrack: null })
    setRemoteUsers([])
    setIsJoined(false)
  }, [isJoined, localTracks, screenTrack])

  const toggleAudio = useCallback(() => {
    if (localTracks.audioTrack) {
      localTracks.audioTrack.setEnabled(!isAudioEnabled)
      setIsAudioEnabled(!isAudioEnabled)
    }
  }, [localTracks.audioTrack, isAudioEnabled])

  const toggleVideo = useCallback(() => {
    if (localTracks.videoTrack) {
      localTracks.videoTrack.setEnabled(!isVideoEnabled)
      setIsVideoEnabled(!isVideoEnabled)
    }
  }, [localTracks.videoTrack, isVideoEnabled])

  const toggleScreenShare = useCallback(async () => {
    if (!clientRef.current || !isJoined) return

    try {
      if (isScreenSharing && screenTrack) {
        await clientRef.current.unpublish(screenTrack)
        screenTrack.close()
        setScreenTrack(null)
        setIsScreenSharing(false)
      } else {
        const track = await createScreenTrack()
        await clientRef.current.publish(track)
        setScreenTrack(track)
        setIsScreenSharing(true)

        track.on('track-ended', async () => {
          if (clientRef.current) {
            await clientRef.current.unpublish(track)
          }
          track.close()
          setScreenTrack(null)
          setIsScreenSharing(false)
        })
      }
    } catch (err) {
      console.error('Screen share error:', err)
    }
  }, [isJoined, isScreenSharing, screenTrack])

  return {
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
  }
}
