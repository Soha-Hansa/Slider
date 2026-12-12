import React, { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Layers,
  Settings as SettingsIcon,
  PlusCircle,
  RotateCcw,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react'
import Badge from '@/components/ui/Badge'

export default function Header({ onReplayStartup, mobileMenuOpen, setMobileMenuOpen }) {
  const location = useLocation()
  const [profileOpen, setProfileOpen] = useState(false)
  const profileRef = useRef(null)

  // Close profile dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const navLinks = [
    {
      to: '/',
      label: 'Create',
      icon: PlusCircle,
      isActive: location.pathname === '/',
      isPrimary: true,
    },
    {
      to: '/presentations',
      label: 'Presentations',
      icon: Layers,
      isActive: location.pathname === '/presentations',
    },
    {
      to: '/settings',
      label: 'Settings',
      icon: SettingsIcon,
      isActive: location.pathname === '/settings',
    },
  ]

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F5]/90 backdrop-blur-md border-b border-[#E8E5DE] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Brand Identity */}
          <div className="flex items-center gap-6">
            <Link
              to="/"
              className="flex items-center gap-3 group focus-ring rounded-lg p-1"
              aria-label="Slider Home"
            >
              <div className="w-8 h-8 rounded-xl bg-[#1C1917] flex items-center justify-center text-[#FAF9F5] shadow-xs group-hover:scale-105 transition-transform duration-200">
                <svg
                  className="w-4.5 h-4.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="13"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  />
                  <path
                    d="M7 9H17"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M7 13H12"
                    stroke="#C25E38"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-xl font-serif font-semibold tracking-tight text-[#1C1917]">
                  Slider
                </span>
                <span className="hidden sm:inline-block text-xs font-mono uppercase tracking-wider text-[#44403C] font-semibold">
                  Studio
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1 ml-4 pl-4 border-l border-[#E8E5DE]" aria-label="Main Navigation">
              {navLinks.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm transition-all duration-150 focus-ring ${
                      item.isActive
                        ? 'bg-[#EAE7DF] text-[#1C1917] font-semibold shadow-2xs'
                        : 'text-[#44403C] hover:text-[#1C1917] hover:bg-[#F4F2EC] font-medium'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${item.isActive ? 'text-[#C25E38]' : 'text-[#57534E]'}`} />
                    <span>{item.label}</span>
                    {item.isPrimary && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C25E38]" />
                    )}
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* Right: Actions & User Profile */}
          <div className="flex items-center gap-3">
            {/* Replay intro animation trigger */}
            <button
              onClick={onReplayStartup}
              title="Preview startup animation"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#44403C] hover:text-[#1C1917] rounded-lg hover:bg-[#F4F2EC] border border-transparent hover:border-[#E8E5DE] transition-all focus-ring cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#C25E38]" />
              <span>Intro</span>
            </button>

            {/* Profile Dropdown Section */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2.5 p-1 sm:pl-2 sm:pr-2.5 sm:py-1 rounded-full border border-[#E8E5DE] bg-white hover:bg-[#FAF9F5] transition-all duration-150 focus-ring cursor-pointer shadow-2xs"
                aria-expanded={profileOpen}
                aria-haspopup="true"
              >
                <div className="w-7 h-7 rounded-full bg-[#1C1917] text-[#FAF9F5] flex items-center justify-center font-serif text-xs font-medium">
                  SC
                </div>
                <div className="hidden sm:flex flex-col text-left">
                  <span className="text-xs font-semibold text-[#1C1917] leading-tight">
                    Studio Creator
                  </span>
                  <span className="text-xs text-[#57534E] leading-none">
                    Pro Workspace
                  </span>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#57534E] hidden sm:block" />
              </button>

              {/* Profile Menu Popup */}
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-[#E8E5DE] py-2 z-50 animate-fade-in font-sans">
                  <div className="px-4 py-2.5 border-b border-[#F4F2EC]">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold text-[#1C1917]">
                        Studio Workspace
                      </p>
                      <Badge variant="accent" className="font-semibold text-xs">Pro Plan</Badge>
                    </div>
                    <p className="text-xs text-[#57534E] mt-0.5">
                      studio@slider.ai
                    </p>
                  </div>

                  <div className="py-1">
                    <Link
                      to="/presentations"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center justify-between px-4 py-2 text-xs font-medium text-[#44403C] hover:text-[#1C1917] hover:bg-[#FAF9F5]"
                    >
                      <span className="flex items-center gap-2">
                        <Layers className="w-4 h-4 text-[#57534E]" />
                        My Presentations
                      </span>
                      <span className="text-xs text-[#57534E] font-medium">0 decks</span>
                    </Link>

                    <Link
                      to="/settings"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#44403C] hover:text-[#1C1917] hover:bg-[#FAF9F5]"
                    >
                      <SettingsIcon className="w-4 h-4 text-[#57534E]" />
                      Preferences & Settings
                    </Link>
                  </div>

                  <div className="pt-1 mt-1 border-t border-[#F4F2EC] px-4 py-2">
                    <div className="flex items-center justify-between text-xs text-[#44403C]">
                      <span>Account Status</span>
                      <span className="inline-flex items-center gap-1.5 text-[#1C1917] font-semibold">
                        <span className="w-2 h-2 rounded-full bg-emerald-600" />
                        Active Member
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-[#44403C] hover:text-[#1C1917] hover:bg-[#F4F2EC] focus-ring cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation collapse */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E8E5DE] bg-[#FAF9F5] px-4 pt-3 pb-4 space-y-1">
          {navLinks.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium ${
                  item.isActive
                    ? 'bg-[#EAE7DF] text-[#1C1917] font-semibold'
                    : 'text-[#44403C] hover:bg-[#F4F2EC]'
                }`}
              >
                <Icon className={`w-4 h-4 ${item.isActive ? 'text-[#C25E38]' : 'text-[#57534E]'}`} />
                <span>{item.label}</span>
              </Link>
            )
          })}
          <div className="pt-2 border-t border-[#E8E5DE] flex justify-between items-center text-xs text-[#44403C] px-3">
            <span className="font-medium">Slider Studio</span>
            <button
              onClick={() => {
                setMobileMenuOpen(false)
                onReplayStartup()
              }}
              className="text-[#C25E38] font-semibold"
            >
              Replay Intro
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
