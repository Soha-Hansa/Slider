import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import Header from './Header'

export default function AppShell({ children, onReplayStartup }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const isWorkspaceRoute = location.pathname === '/workspace'

  if (isWorkspaceRoute) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] text-[#1C1917] selection:bg-[#C25E38]/15 selection:text-[#9A3E1B]">
        {children}
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#1C1917] selection:bg-[#C25E38]/15 selection:text-[#9A3E1B]">
      {/* Subtle editorial atmospheric background */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.22] bg-[radial-gradient(#D6D2C9_1px,transparent_1px)] [background-size:32px_32px]"
        aria-hidden="true"
      />

      {/* Main navigation header */}
      <Header
        onReplayStartup={onReplayStartup}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* Primary content area */}
      <main className="flex-1 relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-12">
        {children}
      </main>

      {/* Minimal editorial footer */}
      <footer className="relative z-10 border-t border-[#E8E5DE] bg-[#FAF9F5]/90 py-5 sm:py-6 text-xs sm:text-[13px] text-[#44403C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-2">
            <span className="font-serif font-semibold text-[#1C1917]">Slider</span>
            <span className="text-[#78716C]">—</span>
            <span className="font-normal">Turn your ideas into presentations.</span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 text-[#44403C] text-xs sm:text-[13px] font-medium">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              Studio Ready
            </span>
            <span className="text-[#D6D2C9]">|</span>
            <span>AI Presentation Builder</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
