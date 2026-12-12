import React from 'react'
import { TONE_OPTIONS } from '@/utils/validation'
import { Briefcase, GraduationCap, Palette, Feather } from 'lucide-react'

const TONE_ICONS = {
  Professional: Briefcase,
  Educational: GraduationCap,
  Creative: Palette,
  Simple: Feather,
}

export default function ToneSelector({ value, onChange }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold tracking-wide uppercase text-[#292524]">
          Presentation Tone
        </label>
        <span className="text-xs text-[#57534E] font-medium hidden sm:inline">
          Voice and vocabulary style
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {TONE_OPTIONS.map((option) => {
          const isSelected = value === option.id
          const Icon = TONE_ICONS[option.id] || Briefcase

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onChange(option.id)}
              className={`flex flex-col justify-between p-3 sm:p-3.5 rounded-xl border text-left transition-all duration-200 cursor-pointer focus-ring relative min-h-[102px] ${
                isSelected
                  ? 'border-[#C25E38] bg-[#FDF4F0] text-[#1C1917] shadow-xs ring-1 ring-[#C25E38]/20'
                  : 'border-[#D6D2C9] bg-white hover:bg-[#FAF9F5] hover:border-[#A8A29E] text-[#292524]'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-1.5">
                <Icon
                  className={`w-4 h-4 ${
                    isSelected ? 'text-[#C25E38]' : 'text-[#57534E]'
                  }`}
                />
                {isSelected && (
                  <span className="w-2 h-2 rounded-full bg-[#C25E38]" />
                )}
              </div>

              <div>
                <span
                  className={`text-sm block ${
                    isSelected ? 'font-bold text-[#1C1917]' : 'font-semibold text-[#1C1917]'
                  }`}
                >
                  {option.label}
                </span>
                <span className="text-xs text-[#38332E] mt-1 leading-snug line-clamp-2 block font-normal">
                  {option.description}
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
