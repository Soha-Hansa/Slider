import React from 'react'
import { Minus, Plus, Clock } from 'lucide-react'
import { SLIDE_COUNT_MIN, SLIDE_COUNT_MAX } from '@/utils/validation'

export default function SlideCountControl({ value, onChange, error }) {
  const current = Number(value) || SLIDE_COUNT_MIN

  const handleIncrement = () => {
    if (current < SLIDE_COUNT_MAX) {
      onChange(current + 1)
    }
  }

  const handleDecrement = () => {
    if (current > SLIDE_COUNT_MIN) {
      onChange(current - 1)
    }
  }

  // Estimated presentation duration (approx 1.5 - 2 mins per slide)
  const estimatedMinutes = Math.round(current * 1.8)

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label
          htmlFor="slide-count-slider"
          className="block text-xs font-bold tracking-wide uppercase text-[#292524]"
        >
          Slide Count
        </label>
        <div className="flex items-center gap-2 text-xs text-[#44403C]">
          <span className="hidden sm:inline-flex items-center gap-1 text-xs text-[#57534E] font-medium">
            <Clock className="w-3.5 h-3.5 text-[#C25E38]" />
            ~{estimatedMinutes} mins
          </span>
          <span className="px-2.5 py-0.5 rounded-md bg-white font-mono text-xs font-bold text-[#1C1917] border border-[#D6D2C9] shadow-2xs">
            {current} slides
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3 bg-[#FAF9F5] hover:bg-white focus-within:bg-white p-2.5 sm:p-3 rounded-xl border border-[#D6D2C9] transition-all focus-ring shadow-2xs min-h-[50px]">
        {/* Decrement Button */}
        <button
          type="button"
          onClick={handleDecrement}
          disabled={current <= SLIDE_COUNT_MIN}
          aria-label="Decrease slide count"
          className="w-8 h-8 rounded-lg border border-[#D6D2C9] bg-white hover:bg-[#F4F2EC] text-[#292524] hover:text-[#1C1917] flex items-center justify-center transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer focus-ring shrink-0 touch-manipulation font-bold shadow-2xs"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>

        {/* Range Slider */}
        <div className="flex-1 relative flex items-center px-1">
          <input
            id="slide-count-slider"
            type="range"
            min={SLIDE_COUNT_MIN}
            max={SLIDE_COUNT_MAX}
            step="1"
            value={current}
            onChange={(e) => onChange(Number(e.target.value))}
            className="w-full h-1.5 bg-[#D6D2C9] rounded-lg appearance-none cursor-pointer accent-[#C25E38] focus-ring"
            aria-valuemin={SLIDE_COUNT_MIN}
            aria-valuemax={SLIDE_COUNT_MAX}
            aria-valuenow={current}
          />
        </div>

        {/* Increment Button */}
        <button
          type="button"
          onClick={handleIncrement}
          disabled={current >= SLIDE_COUNT_MAX}
          aria-label="Increase slide count"
          className="w-8 h-8 rounded-lg border border-[#D6D2C9] bg-white hover:bg-[#F4F2EC] text-[#292524] hover:text-[#1C1917] flex items-center justify-center transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer focus-ring shrink-0 touch-manipulation font-bold shadow-2xs"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex justify-between items-center px-1 text-xs text-[#57534E] font-mono font-medium">
        <span>Min: {SLIDE_COUNT_MIN}</span>
        <span className="hidden xs:inline text-xs text-[#44403C] font-semibold font-sans">
          Recommended: 8–10 slides
        </span>
        <span>Max: {SLIDE_COUNT_MAX}</span>
      </div>

      {error && (
        <p className="text-xs text-[#DC2626] font-semibold mt-1" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
