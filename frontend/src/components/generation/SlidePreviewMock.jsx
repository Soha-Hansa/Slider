import React from 'react'

/**
 * SlidePreviewMock Component
 * 
 * Renders an engaging, minimalist animated presentation slide preview.
 * Simulates slide drafting activity (title reveal, layout pillars, slide flow)
 * using smooth CSS transitions without heavy dependencies.
 */
export default function SlidePreviewMock({ activeStep = 0, totalSlides = 8, topic = '' }) {
  // Calculate which slide in the deck is being composed
  const currentSlideIndex = Math.min(
    totalSlides,
    Math.max(1, Math.round(((activeStep + 1) / 4) * totalSlides))
  )

  return (
    <div className="w-full max-w-xl mx-auto bg-white border border-[#E8E5DE] rounded-xl shadow-xs p-5 sm:p-6 transition-all duration-300">
      {/* Slide Canvas Header */}
      <div className="flex items-center justify-between border-b border-[#F4F2EC] pb-3 mb-4 text-xs font-mono text-[#44403C]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#C25E38]/20 border border-[#C25E38]" />
          <span className="font-semibold text-[#1C1917]">
            Slide {String(currentSlideIndex).padStart(2, '0')}
          </span>
          <span className="text-[#57534E]">of {String(totalSlides).padStart(2, '0')}</span>
        </div>
        <span className="text-xs uppercase tracking-wider text-[#C25E38] font-sans font-semibold">
          Drafting Layout
        </span>
      </div>

      {/* Simulated Presentation Slide */}
      <div className="aspect-[16/9] w-full bg-[#FAF9F5] rounded-xl border border-[#E8E5DE] p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden shadow-2xs">
        {/* Subtle ambient scan shimmer */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20 bg-gradient-to-r from-transparent via-[#C25E38]/15 to-transparent animate-pulse"
          aria-hidden="true"
        />

        {/* Slide Header area */}
        <div className="space-y-2 relative z-10">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-6 rounded-full bg-[#C25E38]" />
            <span className="text-xs font-mono uppercase text-[#44403C] tracking-wider font-semibold">
              Key Narrative & Pillars
            </span>
          </div>
          {/* Animated Topic Title */}
          <h4 className="text-base sm:text-lg font-serif font-semibold text-[#1C1917] truncate max-w-md">
            {topic || 'Structuring Presentation Overview'}
          </h4>
        </div>

        {/* Slide Body Content Grid */}
        <div className="grid grid-cols-3 gap-3 my-auto relative z-10">
          {[1, 2, 3].map((col) => (
            <div
              key={col}
              className={`p-3 rounded-lg border border-[#E8E5DE] bg-white transition-all duration-500 ${
                activeStep + 1 >= col
                  ? 'opacity-100 translate-y-0 shadow-2xs'
                  : 'opacity-40 translate-y-1'
              }`}
            >
              <div className="w-5 h-5 rounded bg-[#FAF9F5] border border-[#E8E5DE] mb-2 flex items-center justify-center text-xs font-mono font-bold text-[#1C1917]">
                0{col}
              </div>
              <div className="h-2 w-4/5 bg-[#E8E5DE] rounded mb-1.5 animate-pulse" />
              <div className="h-2 w-full bg-[#F4F2EC] rounded mb-1" />
              <div className="h-1.5 w-2/3 bg-[#F4F2EC] rounded" />
            </div>
          ))}
        </div>

        {/* Slide Footer */}
        <div className="flex items-center justify-between text-xs text-[#57534E] font-medium pt-2 border-t border-[#E8E5DE]/80 relative z-10">
          <span>Slider Studio Deck</span>
          <span>Slide Outline in Progress</span>
        </div>
      </div>

      {/* Mini Slide Deck Strip */}
      <div className="flex items-center justify-center gap-1.5 mt-4 overflow-hidden py-1">
        {Array.from({ length: Math.min(totalSlides, 12) }).map((_, idx) => {
          const isComplete = idx < currentSlideIndex
          const isCurrent = idx === currentSlideIndex - 1

          return (
            <div
              key={idx}
              className={`h-2 rounded-full transition-all duration-300 ${
                isCurrent
                  ? 'w-7 bg-[#C25E38]'
                  : isComplete
                  ? 'w-2.5 bg-[#1C1917]'
                  : 'w-2 bg-[#E8E5DE]'
              }`}
              title={`Slide ${idx + 1}`}
            />
          )
        })}
        {totalSlides > 12 && (
          <span className="text-xs text-[#57534E] font-mono font-medium ml-1">
            +{totalSlides - 12}
          </span>
        )}
      </div>
    </div>
  )
}
