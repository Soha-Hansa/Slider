import React from 'react'
import { Sparkles, AlertCircle, Lightbulb } from 'lucide-react'
import Button from '@/components/ui/Button'
import ToneSelector from './ToneSelector'
import SlideCountControl from './SlideCountControl'

const QUICK_TOPICS = [
  'Sustainable Urban Mobility & Transit',
  'Large Language Models for Leadership',
  'Series A Pitch: CleanTech Logistics',
  'High-Performance Engineering Culture',
]

export default function PresentationForm({
  values,
  errors,
  touched,
  onChange,
  onBlur,
  onSubmit,
  onReset,
  onApplyPreset,
  isSubmitting = false,
}) {
  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="bg-white border border-[#E8E5DE] rounded-2xl shadow-sm overflow-hidden transition-all"
    >
      {/* Editorial Form Console Bar */}
      <div className="bg-[#FAF9F5] border-b border-[#E8E5DE] px-5 sm:px-8 py-3.5 flex items-center justify-between text-xs text-[#44403C]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#C25E38]" />
          <span className="font-mono uppercase tracking-wider text-xs font-bold text-[#1C1917]">
            Presentation Console
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs text-[#44403C] font-medium">
          <span>Structured Outline</span>
          <span>•</span>
          <span>Presentation Deck</span>
        </div>
      </div>

      <div className="p-5 sm:p-8 lg:p-9 space-y-6 sm:space-y-7">
        {/* 1. TOPIC FIELD (Prominent / Heroic) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="topic"
              className="block text-xs font-bold tracking-wide uppercase text-[#292524]"
            >
              Presentation Topic <span className="text-[#C25E38]">*</span>
            </label>
            <span className="text-xs text-[#44403C] font-mono font-semibold">
              {values.topic.length}/200
            </span>
          </div>

          <div className="relative">
            <input
              id="topic"
              name="topic"
              type="text"
              required
              maxLength={200}
              value={values.topic}
              onChange={(e) => onChange('topic', e.target.value)}
              onBlur={() => onBlur('topic')}
              placeholder="What would you like to present? (e.g. Mass Timber Architecture)"
              className={`w-full px-4 py-3 sm:py-3.5 rounded-xl border text-base sm:text-lg text-[#1C1917] placeholder:text-[#78716C] bg-[#FAF9F5] hover:bg-white focus:bg-white transition-all focus-ring ${
                errors.topic && touched.topic
                  ? 'border-[#DC2626] bg-[#FEF2F2]/30 focus:border-[#DC2626]'
                  : 'border-[#D6D2C9]'
              }`}
              aria-invalid={errors.topic && touched.topic ? 'true' : 'false'}
              aria-describedby={errors.topic ? 'topic-error' : 'topic-help'}
            />
          </div>

          {errors.topic && touched.topic ? (
            <p
              id="topic-error"
              className="flex items-center gap-1.5 text-xs sm:text-[13px] text-[#DC2626] font-semibold animate-fade-in pt-0.5"
              role="alert"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              {errors.topic}
            </p>
          ) : (
            <p id="topic-help" className="text-xs sm:text-[13px] text-[#44403C] font-normal leading-relaxed">
              Slider will structure your key insights, narrative progression, and executive summaries.
            </p>
          )}

          {/* Quick Suggestion Chips */}
          <div className="pt-1.5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-mono text-[#57534E] uppercase tracking-wider font-semibold mr-0.5">
              <Lightbulb className="w-3.5 h-3.5 text-[#C25E38]" />
              Ideas:
            </span>
            {QUICK_TOPICS.map((presetTopic) => (
              <button
                key={presetTopic}
                type="button"
                onClick={() => onApplyPreset({ topic: presetTopic })}
                className="text-xs font-medium text-[#292524] hover:text-[#1C1917] bg-white hover:bg-[#FAF9F5] active:scale-[0.98] border border-[#D6D2C9] hover:border-[#C25E38] px-3 py-1.5 rounded-lg transition-all cursor-pointer text-left focus-ring shadow-2xs"
              >
                {presetTopic}
              </button>
            ))}
          </div>
        </div>

        {/* 2 & 3. RESPONSIVE TWO-COLUMN ROW: AUDIENCE + SLIDE COUNT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 pt-1">
          {/* AUDIENCE FIELD */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="audience"
                className="block text-xs font-bold tracking-wide uppercase text-[#292524]"
              >
                Target Audience
              </label>
              <span className="text-xs text-[#57534E] font-medium">Optional</span>
            </div>

            <div className="relative">
              <input
                id="audience"
                name="audience"
                type="text"
                maxLength={150}
                value={values.audience}
                onChange={(e) => onChange('audience', e.target.value)}
                onBlur={() => onBlur('audience')}
                placeholder="e.g. Executive stakeholders, students, clients"
                className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-[#D6D2C9] text-sm text-[#1C1917] placeholder:text-[#78716C] bg-[#FAF9F5] hover:bg-white focus:bg-white transition-all focus-ring min-h-[50px]"
              />
            </div>
            <p className="text-xs sm:text-[13px] text-[#44403C] leading-relaxed">
              Calibrates assumed background context, terminology, and depth.
            </p>
          </div>

          {/* SLIDE COUNT CONTROL */}
          <SlideCountControl
            value={values.slide_count}
            onChange={(val) => onChange('slide_count', val)}
            error={touched.slide_count && errors.slide_count}
          />
        </div>

        {/* 4. TONE SELECTOR */}
        <ToneSelector
          value={values.tone}
          onChange={(val) => onChange('tone', val)}
        />

        {/* 5. ADDITIONAL INSTRUCTIONS (Multiline textarea) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="additional_instructions"
              className="block text-xs font-bold tracking-wide uppercase text-[#292524]"
            >
              Additional Guidance
            </label>
            <span className="text-xs text-[#44403C] font-mono font-semibold">
              {values.additional_instructions.length}/1000
            </span>
          </div>

          <textarea
            id="additional_instructions"
            name="additional_instructions"
            rows={3}
            maxLength={1000}
            value={values.additional_instructions}
            onChange={(e) => onChange('additional_instructions', e.target.value)}
            onBlur={() => onBlur('additional_instructions')}
            placeholder="e.g. Include a market sizing section. Emphasize sustainability ROI. Avoid technical jargon on intro slides."
            className="w-full px-4 py-3 rounded-xl border border-[#D6D2C9] text-sm text-[#1C1917] placeholder:text-[#78716C] bg-[#FAF9F5] hover:bg-white focus:bg-white transition-all focus-ring resize-y min-h-[88px]"
          />
          <p className="text-xs sm:text-[13px] text-[#44403C] leading-relaxed">
            Any specific constraints, desired sections, or messaging priorities.
          </p>
        </div>
      </div>

      {/* ACTION FOOTER */}
      <div className="bg-[#FAF9F5] px-5 sm:px-8 py-4 border-t border-[#E8E5DE] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs sm:text-[13px] text-[#44403C] font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-600 shrink-0" />
          <span className="truncate">
            Ready to generate your custom presentation outline
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onReset}
            className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#44403C] hover:text-[#1C1917] hover:bg-[#EAE7DF] rounded-xl transition-colors cursor-pointer focus-ring"
          >
            Reset
          </button>

          <Button
            type="submit"
            variant="accent"
            size="lg"
            isLoading={isSubmitting}
            icon={Sparkles}
            iconPosition="left"
            className="w-full sm:w-auto font-sans tracking-wide text-xs sm:text-sm font-bold px-6 py-3 shadow-sm shadow-[#C25E38]/20"
          >
            Generate Presentation
          </Button>
        </div>
      </div>
    </form>
  )
}
