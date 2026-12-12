import React from 'react'
import { Link } from 'react-router-dom'
import {
  Layers,
  PlusCircle,
  Search,
  Filter,
  Sparkles,
  FileText,
  Clock,
} from 'lucide-react'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'

export default function PresentationsPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8E5DE] pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl sm:text-3xl font-serif font-semibold text-[#1C1917] tracking-tight">
              Presentations
            </h1>
            <Badge variant="default" className="text-xs font-semibold text-[#292524]">0 Decks</Badge>
          </div>
          <p className="text-sm text-[#44403C] font-normal">
            Manage, review, and present your created presentations.
          </p>
        </div>

        <Link to="/">
          <Button
            variant="accent"
            size="md"
            icon={PlusCircle}
            className="w-full sm:w-auto text-xs sm:text-sm font-semibold"
          >
            New Presentation
          </Button>
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-2.5 bg-white rounded-xl border border-[#D6D2C9] shadow-2xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#57534E] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            disabled
            placeholder="Search decks..."
            className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-lg border-0 bg-[#FAF9F5] text-[#292524] placeholder:text-[#78716C] cursor-not-allowed"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button
            disabled
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm text-[#57534E] font-medium bg-[#FAF9F5] border border-[#D6D2C9] cursor-not-allowed"
          >
            <Filter className="w-3.5 h-3.5 text-[#57534E]" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* Editorial Empty State */}
      <div className="bg-white border border-[#E8E5DE] rounded-2xl p-10 sm:p-16 text-center space-y-6 shadow-sm">
        {/* Empty state illustration */}
        <div className="w-16 h-16 rounded-2xl bg-[#FAF9F5] border border-[#D6D2C9] mx-auto flex items-center justify-center text-[#292524] shadow-2xs">
          <Layers className="w-8 h-8 text-[#C25E38]" />
        </div>

        <div className="max-w-md mx-auto space-y-2">
          <h2 className="text-xl sm:text-2xl font-serif font-semibold text-[#1C1917]">
            Your presentation library is empty
          </h2>
          <p className="text-sm text-[#44403C] leading-relaxed">
            Slider converts your topic into a structured presentation deck with slide
            titles, talking points, and pacing. Your generated decks will be stored here.
          </p>
        </div>

        <div className="pt-2">
          <Link to="/">
            <Button
              variant="primary"
              size="md"
              icon={Sparkles}
              iconPosition="left"
              className="text-xs sm:text-sm font-semibold px-6 py-3"
            >
              Generate your first presentation
            </Button>
          </Link>
        </div>

        {/* Feature Cards Preview */}
        <div className="pt-8 border-t border-[#F4F2EC] grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className="p-4 rounded-xl bg-[#FAF9F5] border border-[#D6D2C9] space-y-1.5 shadow-2xs">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1C1917]">
              <FileText className="w-4 h-4 text-[#C25E38]" />
              Executive Summaries
            </div>
            <p className="text-xs sm:text-[13px] text-[#44403C] leading-snug">
              Clear narrative structures with titles, bullet points, and key takeaways.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF9F5] border border-[#D6D2C9] space-y-1.5 shadow-2xs">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1C1917]">
              <Clock className="w-4 h-4 text-[#C25E38]" />
              Tailored Flow
            </div>
            <p className="text-xs sm:text-[13px] text-[#44403C] leading-snug">
              Pacing and vocabulary calibrated specifically for your selected audience.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF9F5] border border-[#D6D2C9] space-y-1.5 shadow-2xs">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1C1917]">
              <Sparkles className="w-4 h-4 text-[#C25E38]" />
              Presentation Ready
            </div>
            <p className="text-xs sm:text-[13px] text-[#44403C] leading-snug">
              Designed for clean viewing, executive reviews, and seamless delivery.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
