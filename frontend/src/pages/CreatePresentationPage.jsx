import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, Info, Layers, Compass, Presentation, CheckCircle2 } from 'lucide-react'
import PresentationForm from '@/components/presentation/PresentationForm'
import GenerationProgress from '@/components/generation/GenerationProgress'
import { usePresentationForm } from '@/hooks/usePresentationForm'
import { generatePresentation } from '@/services/presentationService'

export default function CreatePresentationPage() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [activeGenerationData, setActiveGenerationData] = useState(null)
  const [submissionFeedback, setSubmissionFeedback] = useState(null)

  const navigate=useNavigate();

  const handleStartGeneration = async (formData) => {
    setActiveGenerationData(formData)
    setIsGenerating(true)
    setSubmissionFeedback(null)

    try {
      const result = await generatePresentation(formData)
      localStorage.setItem(
        'slider_presentation',
        JSON.stringify(result)
      )
      navigate('/workspace',{
        state:{
          presentation:result,
          formData,
        }
      })

      setSubmissionFeedback({
        type: 'success',
        message: `Presentation "${result.title}" generated successfully with ${result.slides?.length || 0} slides.`,
      })
    } catch (error) {
      console.error('Presentation generation error:', error)
      setSubmissionFeedback({
        type: 'error',
        message: error.message || 'Could not connect to presentation generator.',
      })
    } finally {
      setIsGenerating(false)
    }
  }

  const handleCancelGeneration = () => {
    setIsGenerating(false)
    setSubmissionFeedback({
      type: 'info',
      message: 'Generation cancelled. Your topic and settings remain intact.',
    })
  }

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
    applyPreset,
  } = usePresentationForm(handleStartGeneration)

 

  
  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 sm:space-y-8 animate-fade-in">
      {/* Editorial Hero Header Section */}
      {!isGenerating && (
        <section className="text-center max-w-2xl mx-auto space-y-3.5 pt-2 sm:pt-4">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F4F2EC] border border-[#D6D2C9] text-xs font-mono uppercase tracking-wider text-[#38332E] font-semibold shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#C25E38]" />
            <span>AI Presentation Studio</span>
          </div>

          {/* Primary Editorial Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold text-[#1C1917] tracking-tight leading-[1.14] [text-wrap:balance]">
            Turn your ideas into presentations.
          </h1>

          {/* Subtitle Description */}
          <p className="text-sm sm:text-base text-[#38332E] font-medium leading-relaxed max-w-lg mx-auto [text-wrap:balance]">
            Specify your topic, audience, and slide count. Slider crafts an
            executive outline with clear structure, key takeaways, and pacing.
          </p>
        </section>
      )}

      {/* Submission Feedback Toast / Notice */}
      {submissionFeedback && !isGenerating && (
        <div
          className={`p-3.5 sm:p-4 rounded-xl border flex items-center justify-between text-xs sm:text-sm shadow-xs animate-fade-in ${
            submissionFeedback.type === 'success'
              ? 'border-emerald-300 bg-emerald-50/80 text-emerald-900'
              : submissionFeedback.type === 'error'
              ? 'border-red-300 bg-red-50/80 text-red-900'
              : 'border-[#D6D2C9] bg-white text-[#292524]'
          }`}
        >
          <div className="flex items-center gap-2.5">
            {submissionFeedback.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <Info className="w-4 h-4 text-[#C25E38] shrink-0" />
            )}
            <span className="font-medium">{submissionFeedback.message}</span>
          </div>
          <button
            onClick={() => setSubmissionFeedback(null)}
            className="text-[#57534E] hover:text-[#1C1917] font-semibold ml-4 text-xs cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main Studio Interactive Console: Form or Loading Experience */}
      <div>
        {isGenerating && activeGenerationData ? (
          <GenerationProgress
            isGenerating={isGenerating}
            topic={activeGenerationData.topic}
            audience={activeGenerationData.audience}
            slideCount={activeGenerationData.slide_count}
            tone={activeGenerationData.tone}
            onCancel={handleCancelGeneration}
          />
        ) : (
          <div className="space-y-4 sm:space-y-6">
            <PresentationForm
              values={values}
              errors={errors}
              touched={touched}
              onChange={handleChange}
              onBlur={handleBlur}
              onSubmit={handleSubmit}
              onReset={resetForm}
              onApplyPreset={applyPreset}
              isSubmitting={isGenerating}
            />

            {/* Subtle Editorial Grounding Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/80 border border-[#D6D2C9] shadow-2xs">
                <div className="w-9 h-9 rounded-lg bg-[#FAF9F5] border border-[#E8E5DE] flex items-center justify-center shrink-0">
                  <Compass className="w-4 h-4 text-[#C25E38]" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-[#1C1917]">
                    Semantic Structuring
                  </h4>
                  <p className="text-xs text-[#44403C] leading-snug">
                    Tuned for storytelling & executive clarity
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/80 border border-[#D6D2C9] shadow-2xs">
                <div className="w-9 h-9 rounded-lg bg-[#FAF9F5] border border-[#E8E5DE] flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4 text-[#C25E38]" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-[#1C1917]">
                    5 to 15 Slide Pacing
                  </h4>
                  <p className="text-xs text-[#44403C] leading-snug">
                    Balanced pacing for meetings and pitches
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/80 border border-[#D6D2C9] shadow-2xs">
                <div className="w-9 h-9 rounded-lg bg-[#FAF9F5] border border-[#E8E5DE] flex items-center justify-center shrink-0">
                  <Presentation className="w-4 h-4 text-[#C25E38]" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-[#1C1917]">
                    Executive Slide Decks
                  </h4>
                  <p className="text-xs text-[#44403C] leading-snug">
                    Tailored to your audience & goals
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
