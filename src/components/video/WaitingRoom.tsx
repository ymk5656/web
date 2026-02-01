interface WaitingRoomProps {
  waitingUsers: string[]
  isHost: boolean
  onAdmit: (userId: string) => void
  onDeny: (userId: string) => void
}

export const WaitingRoom = ({
  waitingUsers,
  isHost,
  onAdmit,
  onDeny,
}: WaitingRoomProps) => {
  if (!isHost || waitingUsers.length === 0) return null

  return (
    <div className="absolute top-4 right-4 w-72 bg-gray-800 rounded-lg shadow-lg p-4 z-10">
      <h3 className="text-white font-medium mb-3">
        Waiting Room ({waitingUsers.length})
      </h3>
      <div className="space-y-2 max-h-60 overflow-y-auto">
        {waitingUsers.map((userId) => (
          <div
            key={userId}
            className="flex items-center justify-between p-2 bg-gray-700 rounded"
          >
            <span className="text-white text-sm truncate flex-1">
              User {userId.slice(0, 8)}
            </span>
            <div className="flex gap-2 ml-2">
              <button
                onClick={() => onAdmit(userId)}
                className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-xs rounded"
              >
                Admit
              </button>
              <button
                onClick={() => onDeny(userId)}
                className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-xs rounded"
              >
                Deny
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export const WaitingScreen = () => {
  return (
    <div className="flex items-center justify-center h-full bg-gray-900">
      <div className="text-center text-white">
        <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4" />
        <h2 className="text-xl font-bold mb-2">Waiting to be admitted</h2>
        <p className="text-gray-400">The host will let you in soon...</p>
      </div>
    </div>
  )
}
