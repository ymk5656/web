import AgoraRTC from 'agora-rtc-sdk-ng'
import type {
  IAgoraRTCClient,
  IMicrophoneAudioTrack,
  ICameraVideoTrack,
  IAgoraRTCRemoteUser,
  ILocalVideoTrack,
} from 'agora-rtc-sdk-ng'

const APP_ID = import.meta.env.VITE_AGORA_APP_ID

export type AgoraClient = IAgoraRTCClient
export type LocalTracks = {
  audioTrack: IMicrophoneAudioTrack | null
  videoTrack: ICameraVideoTrack | null
}
export type ScreenTrack = ILocalVideoTrack | null
export type RemoteUser = IAgoraRTCRemoteUser

export const createClient = (): AgoraClient => {
  return AgoraRTC.createClient({ mode: 'rtc', codec: 'vp8' })
}

export const createLocalTracks = async (): Promise<LocalTracks> => {
  const [audioTrack, videoTrack] = await AgoraRTC.createMicrophoneAndCameraTracks()
  return { audioTrack, videoTrack }
}

export const createScreenTrack = async (): Promise<ILocalVideoTrack> => {
  const screenTrack = await AgoraRTC.createScreenVideoTrack({}, 'disable')
  return screenTrack as ILocalVideoTrack
}

export const joinChannel = async (
  client: AgoraClient,
  channel: string,
  token: string | null,
  uid: string | number
): Promise<string | number> => {
  if (!APP_ID) {
    throw new Error('VITE_AGORA_APP_ID is not set. Create .env file with your Agora App ID.')
  }
  return await client.join(APP_ID, channel, token, uid)
}

export const leaveChannel = async (
  client: AgoraClient,
  localTracks: LocalTracks
): Promise<void> => {
  localTracks.audioTrack?.close()
  localTracks.videoTrack?.close()
  await client.leave()
}
