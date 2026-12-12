import React, { useState, useEffect, useCallback, useRef } from 'react'
import {
  getHasPlayedIntro,
  markIntroPlayed,
} from '@/components/startup/introPlayback'
import './IntroAnimation.css'

const HEADLINE_WORDS = ['Ideas', 'deserve', 'better', 'slides.']
const CURTAIN_PART_DELAY_MS = 2150
const INTRO_COMPLETE_DELAY_MS = 3000

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Cinematic Curtain Reveal + Kinetic Typography intro for Slider's landing page.
 * Plays on initial page load and full page reloads of '/', respects
 * prefers-reduced-motion, avoids replaying during client-side route navigation,
 * and unmounts completely once the curtains finish opening.
 */
export default function IntroAnimation({ onRevealing, onComplete }) {
  const [phase, setPhase] = useState(() => {
    if (prefersReducedMotion() || getHasPlayedIntro()) {
      return 'done'
    }
    return 'opening'
  })

  const shouldAnimateRef = useRef(phase === 'opening')

  const finishIntro = useCallback(() => {
    markIntroPlayed()
    setPhase('done')
    onComplete?.()
  }, [onComplete])

  useEffect(() => {
    if (!shouldAnimateRef.current) return

    const partTimer = window.setTimeout(() => {
      setPhase('parting')
      onRevealing?.()
    }, CURTAIN_PART_DELAY_MS)

    const doneTimer = window.setTimeout(() => {
      finishIntro()
    }, INTRO_COMPLETE_DELAY_MS)

    return () => {
      window.clearTimeout(partTimer)
      window.clearTimeout(doneTimer)
    }
  }, [finishIntro, onRevealing])

  useEffect(() => {
    if (phase === 'done') return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        finishIntro()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [phase, finishIntro])

  if (phase === 'done') {
    return null
  }

  const isParting = phase === 'parting'

  return (
    <div
      className={`slider-intro ${isParting ? 'slider-intro--parting' : ''}`}
      role="region"
      aria-label="Slider opening introduction"
      aria-live="polite"
    >
      {/* Stage 3: Theatre Curtain Panels */}
      <div
        className="slider-intro__curtain slider-intro__curtain--left"
        aria-hidden="true"
      />
      <div
        className="slider-intro__curtain slider-intro__curtain--right"
        aria-hidden="true"
      />

      {/* Stage 1 & 2: Brand Opening + Kinetic Typography */}
      <div className="slider-intro__stage">
        <div className="slider-intro__brand">
          <div className="slider-intro__mark" aria-hidden="true">
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="3"
                y="5"
                width="18"
                height="13"
                rx="2.5"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M7 9H17"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M7 13H12.5"
                stroke="#C25E38"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span className="slider-intro__wordmark">Slider</span>
        </div>

        <p className="slider-intro__tagline">CREATIVITY STARTS HERE</p>

        <span className="slider-intro__rule" aria-hidden="true" />

        <h2 className="slider-intro__headline">
          {HEADLINE_WORDS.map((word, index) => (
            <span key={word} className="slider-intro__word-mask">
              <span
                className="slider-intro__word"
                style={{ animationDelay: `${720 + index * 120}ms` }}
              >
                {word}
              </span>
            </span>
          ))}
        </h2>
      </div>

      <button
        type="button"
        onClick={finishIntro}
        className="slider-intro__skip"
        aria-label="Skip opening animation"
      >
        Skip
      </button>
    </div>
  )
}
