import { useEffect, useRef } from 'react'
import type { ILocalVideoTrack, IRemoteVideoTrack } from 'agora-rtc-sdk-ng'

interface VideoPlayerProps {
  videoTrack: ILocalVideoTrack | IRemoteVideoTrack | null | undefined
  isLocal?: boolean
  uid?: string | number
  label?: string
}

export const VideoPlayer = ({ videoTrack, isLocal = false, uid, label }: VideoPlayerProps) => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current || !videoTrack) return

    videoTrack.play(containerRef.current)

    return () => {
      videoTrack.stop()
    }
  }, [videoTrack])

  const displayLabel = label || (isLocal ? 'You' : `User ${uid}`)

  return (
    <div className="relative aspect-video bg-gray-900 rounded-lg overflow-hidden">
      <div ref={containerRef} className="w-full h-full" />
      <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/50 rounded text-white text-sm">
        {displayLabel}
      </div>
    </div>
  )
}
