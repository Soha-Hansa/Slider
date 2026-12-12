import React, { useState } from 'react'
import {
  Sparkles,
  Sliders,
  RotateCcw,
  CheckCircle2,
  FileCheck,
} from 'lucide-react'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { TONE_OPTIONS } from '@/utils/validation'

export default function SettingsPage({ onReplayStartup }) {
  const [savedNotice, setSavedNotice] = useState(false)
  const [defaultTone, setDefaultTone] = useState('Professional')
  const [defaultSlides, setDefaultSlides] = useState(8)
  const [slideFormat, setSlideFormat] = useState('16:9')
  const [contentDepth, setContentDepth] = useState('executive')

  const handleSave = (e) => {
    e.preventDefault()
    setSavedNotice(true)
    setTimeout(() => setSavedNotice(false), 2500)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div className="border-b border-[#E8E5DE] pb-6">
        <h1 className="text-2xl sm:text-3xl font-serif font-semibold text-[#1C1917] tracking-tight">
          Settings & Preferences
        </h1>
        <p className="text-sm text-[#44403C] mt-1 font-normal">
          Customize your presentation generation defaults, slide aspect ratio, and studio preferences.
        </p>
      </div>

      {savedNotice && (
        <div className="p-4 rounded-xl bg-white border border-[#D6D2C9] flex items-center justify-between text-xs sm:text-sm text-[#1C1917] shadow-xs animate-fade-in">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-medium">Preferences saved successfully for this session.</span>
          </div>
          <Badge variant="accent" className="font-semibold text-xs">Saved</Badge>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-8">
        {/* SECTION 1: PRESENTATION DEFAULTS */}
        <div className="bg-white rounded-2xl border border-[#E8E5DE] p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex items-center gap-2.5 border-b border-[#F4F2EC] pb-4">
            <Sliders className="w-4 h-4 text-[#C25E38]" />
            <h2 className="text-base font-bold text-[#1C1917] font-sans">
              Presentation Defaults
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#292524]">
                Default Tone
              </label>
              <select
                value={defaultTone}
                onChange={(e) => setDefaultTone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D6D2C9] text-sm text-[#1C1917] bg-[#FAF9F5] focus-ring font-medium"
              >
                {TONE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label} — {opt.description.split(',')[0]}
                  </option>
                ))}
              </select>
              <p className="text-xs text-[#57534E]">
                Preselected tone applied to newly created presentations.
              </p>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#292524]">
                Default Slide Length
              </label>
              <select
                value={defaultSlides}
                onChange={(e) => setDefaultSlides(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D6D2C9] text-sm text-[#1C1917] bg-[#FAF9F5] focus-ring font-medium"
              >
                <option value={6}>6 Slides (Brief Pitch)</option>
                <option value={8}>8 Slides (Standard Presentation)</option>
                <option value={10}>10 Slides (Comprehensive Briefing)</option>
                <option value={12}>12 Slides (Deep-Dive Workshop)</option>
              </select>
              <p className="text-xs text-[#57534E]">
                Initial slide count target for new outlines.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 2: PRESENTATION FORMAT & CONTENT PREFERENCES */}
        <div className="bg-white rounded-2xl border border-[#E8E5DE] p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex items-center gap-2.5 border-b border-[#F4F2EC] pb-4">
            <FileCheck className="w-4 h-4 text-[#C25E38]" />
            <h2 className="text-base font-bold text-[#1C1917] font-sans">
              Slide Format & Content Preferences
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#292524]">
                Slide Aspect Ratio
              </label>
              <select
                value={slideFormat}
                onChange={(e) => setSlideFormat(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D6D2C9] text-sm text-[#1C1917] bg-[#FAF9F5] focus-ring font-medium"
              >
                <option value="16:9">16:9 Widescreen (Modern Displays)</option>
                <option value="4:3">4:3 Standard (Classic Print)</option>
              </select>
              <p className="text-xs text-[#57534E]">
                Target canvas proportions for generated slide decks.
              </p>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#292524]">
                Content Depth
              </label>
              <select
                value={contentDepth}
                onChange={(e) => setContentDepth(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D6D2C9] text-sm text-[#1C1917] bg-[#FAF9F5] focus-ring font-medium"
              >
                <option value="executive">Executive Summary (High Clarity)</option>
                <option value="detailed">In-Depth Explanatory (Comprehensive)</option>
              </select>
              <p className="text-xs text-[#57534E]">
                Controls the depth of bullet points and key takeaways.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 3: DISPLAY & STARTUP EXPERIENCE */}
        <div className="bg-white rounded-2xl border border-[#E8E5DE] p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#F4F2EC] pb-4">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-[#C25E38]" />
              <h2 className="text-base font-bold text-[#1C1917] font-sans">
                Startup Intro & Experience
              </h2>
            </div>
            <Badge variant="default" className="text-xs font-medium">Visual Preview</Badge>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-[#1C1917]">
                Application Startup Intro
              </h3>
              <p className="text-xs sm:text-sm text-[#44403C]">
                Preview the Slider branding intro and tagline animation.
              </p>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={onReplayStartup}
              icon={RotateCcw}
              className="text-xs font-semibold shrink-0"
            >
              Replay Startup Intro
            </Button>
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <div className="flex justify-end gap-3 pt-2">
          <Button type="submit" variant="primary" size="md" className="font-semibold px-6">
            Save Preferences
          </Button>
        </div>
      </form>
    </div>
  )
}
