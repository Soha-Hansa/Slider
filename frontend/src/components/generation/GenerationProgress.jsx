import React, { useState, useEffect } from 'react'
import { CheckCircle2, Loader2, ArrowLeft } from 'lucide-react'
import SlidePreviewMock from './SlidePreviewMock'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'

const STAGES = [
  {
    id: 'understanding',
    title: 'Understanding your topic',
    detail: 'Analyzing context, key themes, and presentation goals',
  },
  {
    id: 'organizing',
    title: 'Organizing your ideas',
    detail: 'Identifying central arguments, narrative pillars, and structure',
  },
  {
    id: 'structuring',
    title: 'Structuring your presentation',
    detail: 'Sequencing slide flow, layout progression, and pacing',
  },
  {
    id: 'preparing',
    title: 'Preparing your slides',
    detail: 'Formulating slide titles, key takeaways, and bullet points',
  },
]

export default function GenerationProgress({
  isGenerating = true,
  topic = '',
  audience = '',
  slideCount = 8,
  tone = 'Professional',
  onCancel,
}) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [percentProgress, setPercentProgress] = useState(18)

  // Rotate through stages with smooth natural pacing while generating
  useEffect(() => {
    if (!isGenerating) return

    // Stage progression timings:
    // 0 -> 1 after 2.2s
    // 1 -> 2 after 4.6s
    // 2 -> 3 after 7.2s
    const intervals = [
      setTimeout(() => {
        setCurrentStepIndex(1)
        setPercentProgress(45)
      }, 2200),
      setTimeout(() => {
        setCurrentStepIndex(2)
        setPercentProgress(72)
      }, 4600),
      setTimeout(() => {
        setCurrentStepIndex(3)
        setPercentProgress(92)
      }, 7200),
    ]

    return () => {
      intervals.forEach((timer) => clearTimeout(timer))
    }
  }, [isGenerating])

  const currentStage = STAGES[currentStepIndex] || STAGES[0]

  return (
    <section
      role="status"
      aria-live="polite"
      aria-label="Generating presentation deck"
      className="w-full max-w-3xl mx-auto space-y-6 sm:space-y-8 animate-fade-in"
    >
      {/* Top Header / Return Action */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#44403C] hover:text-[#1C1917] px-2.5 py-1.5 rounded-lg hover:bg-[#F4F2EC] transition-colors focus-ring cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to form</span>
        </button>

        <div className="flex items-center gap-2.5">
          <Badge variant="accent" className="gap-1.5 text-xs font-semibold px-2.5 py-1">
            <span className="w-2 h-2 rounded-full bg-[#C25E38] animate-pulse" />
            Generating Presentation
          </Badge>
          <span className="text-xs font-mono font-semibold text-[#44403C]">
            {percentProgress}%
          </span>
        </div>
      </div>

      {/* Main Status Container */}
      <div className="bg-white border border-[#E8E5DE] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm space-y-6 sm:space-y-8">
        {/* Presentation Topic Context */}
        <div className="border-b border-[#F4F2EC] pb-5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] mb-2 font-mono font-medium">
            <span className="uppercase text-[#292524] font-bold">Presentation</span>
            <span>•</span>
            <span className="text-[#1C1917] font-sans font-semibold">{tone} Tone</span>
            <span>•</span>
            <span className="text-[#1C1917] font-sans font-semibold">{slideCount} Slides</span>
            {audience && (
              <>
                <span>•</span>
                <span className="text-[#38332E] font-sans font-medium truncate max-w-xs">
                  Audience: {audience}
                </span>
              </>
            )}
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#1C1917] tracking-tight leading-tight">
            &ldquo;{topic || 'Untitled Presentation'}&rdquo;
          </h2>
        </div>

        {/* Presentation Slide Animation Preview */}
        <SlidePreviewMock
          activeStep={currentStepIndex}
          totalSlides={slideCount}
          topic={topic}
        />

        {/* Active Stage & Rotating Status Message */}
        <div className="space-y-4 pt-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-[#C25E38]/12 text-[#C25E38] flex items-center justify-center shrink-0">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              </span>
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-[#1C1917] font-sans leading-snug">
                  {currentStage.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#44403C] mt-0.5 font-normal">
                  {currentStage.detail}
                </p>
              </div>
            </div>
            <span className="text-xs font-mono font-semibold text-[#57534E] hidden sm:block">
              Stage {currentStepIndex + 1} of {STAGES.length}
            </span>
          </div>

          {/* Smooth Overall Progress Bar */}
          <div className="w-full h-2.5 bg-[#F4F2EC] rounded-full overflow-hidden relative shadow-2xs">
            <div
              className="h-full bg-[#C25E38] transition-all duration-700 ease-out rounded-full"
              style={{ width: `${percentProgress}%` }}
            />
          </div>

          {/* Stepper Dots & Stage Checklist */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
            {STAGES.map((stage, idx) => {
              const isPast = idx < currentStepIndex
              const isCurrent = idx === currentStepIndex

              return (
                <div
                  key={stage.id}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    isCurrent
                      ? 'border-[#C25E38] bg-[#FDF4F0] text-[#1C1917] shadow-2xs'
                      : isPast
                      ? 'border-[#E8E5DE] bg-[#FAF9F5] text-[#38332E]'
                      : 'border-transparent bg-[#FAF9F5]/40 text-[#78716C]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    {isPast ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C25E38] shrink-0" />
                    ) : isCurrent ? (
                      <span className="w-2 h-2 rounded-full bg-[#C25E38] animate-pulse shrink-0" />
                    ) : (
                      <span className="w-2 h-2 rounded-full bg-[#D6D2C9] shrink-0" />
                    )}
                    <span className="text-xs font-mono uppercase tracking-wider font-semibold">
                      Step 0{idx + 1}
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] font-semibold leading-snug truncate">
                    {stage.title}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Footer Disclaimer & Cancel Button */}
        <div className="pt-4 border-t border-[#F4F2EC] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#44403C]">
          <p className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-600 shrink-0" />
            <span>Structuring presentation slides and key takeaways...</span>
          </p>

          <Button
            variant="outline"
            size="sm"
            onClick={onCancel}
            className="text-xs font-medium"
          >
            Cancel Generation
          </Button>
        </div>
      </div>
    </section>
  )
}
