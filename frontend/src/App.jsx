import React, { useState, useCallback } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from 'react-router-dom'
import AppShell from '@/layout/AppShell'
import CreatePresentationPage from '@/pages/CreatePresentationPage'
import PresentationsPage from '@/pages/PresentationsPage'
import PresentationWorkspace from '@/pages/PresentationWorkspace'
import SettingsPage from '@/pages/SettingsPage'
import IntroAnimation from '@/components/startup/IntroAnimation'
import { resetIntroPlayback } from '@/components/startup/introPlayback'

function AppContent() {
  const location = useLocation()
  const navigate = useNavigate()
  const [replayToken, setReplayToken] = useState(0)
  const [isRevealingHome, setIsRevealingHome] = useState(false)

  const isLandingRoute = location.pathname === '/'

  const handleReplayStartup = useCallback(() => {
    resetIntroPlayback()
    setIsRevealingHome(false)
    setReplayToken((prev) => prev + 1)
    if (location.pathname !== '/') {
      navigate('/')
    }
  }, [location.pathname, navigate])

  const handleRevealing = useCallback(() => {
    setIsRevealingHome(true)
  }, [])

  const handleIntroComplete = useCallback(() => {
    setIsRevealingHome(false)
  }, [])

  return (
    <>
      {/* Cinematic intro animation rendered exclusively on the landing page (/) */}
      {isLandingRoute && (
        <IntroAnimation
          key={replayToken}
          onRevealing={handleRevealing}
          onComplete={handleIntroComplete}
        />
      )}

      {/* Main application shell & router */}
      <div className={isLandingRoute && isRevealingHome ? 'slider-home-revealing' : undefined}>
        <AppShell onReplayStartup={handleReplayStartup}>
          <Routes>
            <Route path="/" element={<CreatePresentationPage />} />
            <Route path="/presentations" element={<PresentationsPage />} />
            <Route path="/workspace" element={<PresentationWorkspace />} />
            <Route
              path="/settings"
              element={<SettingsPage onReplayStartup={handleReplayStartup} />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppShell>
      </div>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
