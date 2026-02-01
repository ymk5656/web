import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'
import { Home } from './pages/Home'
import { Meeting } from './pages/Meeting'
import { Auth } from './pages/Auth'
import { ChatPage } from './pages/Chat'

function App() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900">
        <div className="text-white">Loading...</div>
      </div>
    )
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={user ? <Navigate to="/" /> : <Auth />} />
        <Route path="/" element={<Home user={user} />} />
        <Route path="/meeting/:channelId" element={<Meeting user={user} />} />
        <Route path="/chat" element={<ChatPage user={user} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
