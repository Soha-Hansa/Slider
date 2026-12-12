import React, { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Plus,
  Trash2,
  Copy,
  ArrowUp,
  ArrowDown,
  Bold,
  Italic,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Minus,
  Palette,
  RotateCcw,
  Check,
  Sun,
  Moon,
  RefreshCw,
  Download,
  FileDown,
  X,
} from 'lucide-react'
import mockPresentation from '@/data/mockPresentation'
import {
  regenerateSlide,
  exportPresentation,
} from '@/services/presentationService'
import { exportPresentationToPdf } from '@/services/pdfExportService'
import {
  SLIDE_THEMES,
  TEXT_COLOR_PRESETS,
  getSlideTheme,
} from '@/data/slideThemes'
import SlideRenderer from '../components/presentation/SlideRenderer'
import SlideThumbnail from '../components/presentation/SlideThumbnail'

const WORKSPACE_TABS = ['Home', 'Insert', 'Design', 'Transitions']

export default function PresentationWorkspace() {
  const location = useLocation()
  const [presentationData, setPresentationData] = useState(() => {
    try {
      const savedPresentation = localStorage.getItem('slider_presentation')

      if (savedPresentation !== null) {
        const parsedPresentation = JSON.parse(savedPresentation)

        const isValidPresentation =
          parsedPresentation !== null &&
          typeof parsedPresentation === 'object' &&
          !Array.isArray(parsedPresentation) &&
          typeof parsedPresentation.title === 'string' &&
          typeof parsedPresentation.theme === 'string' &&
          parsedPresentation.theme.trim().length > 0 &&
          Array.isArray(parsedPresentation.slides) &&
          parsedPresentation.slides.length > 0 &&
          parsedPresentation.slides.every(
            (slide) =>
              slide !== null &&
              typeof slide === 'object' &&
              !Array.isArray(slide) &&
              typeof slide.id === 'string' &&
              slide.id.trim().length > 0 &&
              typeof slide.title === 'string' &&
              typeof slide.layout === 'string' &&
              slide.layout.trim().length > 0 &&
              Array.isArray(slide.content) &&
              slide.content.every((item) => typeof item === 'string')
          )

        if (isValidPresentation) {
          return parsedPresentation
        }

        localStorage.removeItem('slider_presentation')
      }
    } catch (error) {
      console.error('Failed to restore presentation:', error)
      localStorage.removeItem('slider_presentation')
    }

    return location.state?.presentation || mockPresentation
  })

  const [saveStatus, setSaveStatus] = useState('saved')
  const initialPresentationRef = useRef(presentationData)
  const latestPresentationRef = useRef(presentationData)
  const hasPendingSaveRef = useRef(false)
  const saveTimeRef = useRef(null)

  useEffect(() => {
    latestPresentationRef.current = presentationData

    if (initialPresentationRef.current === presentationData) {
      return
    }

    hasPendingSaveRef.current = true
    setSaveStatus('saving')

    if (saveTimeRef.current) {
      clearTimeout(saveTimeRef.current)
      saveTimeRef.current = null
    }

    const timerId = setTimeout(() => {
      try {
        localStorage.setItem(
          'slider_presentation',
          JSON.stringify(latestPresentationRef.current)
        )
        hasPendingSaveRef.current = false
        setSaveStatus('saved')
      } catch (error) {
        console.error('Failed to save presentation:', error)
        hasPendingSaveRef.current = false
        setSaveStatus('error')
      } finally {
        if (saveTimeRef.current === timerId) {
          saveTimeRef.current = null
        }
      }
    }, 500)

    saveTimeRef.current = timerId

    return () => {
      clearTimeout(timerId)
      if (saveTimeRef.current === timerId) {
        saveTimeRef.current = null
      }
    }
  }, [presentationData])

  useEffect(() => {
    const flushPendingSave = () => {
      if (!hasPendingSaveRef.current) {
        return
      }
      if (saveTimeRef.current) {
        clearTimeout(saveTimeRef.current)
        saveTimeRef.current = null
      }
      hasPendingSaveRef.current = false
      try {
        localStorage.setItem(
          'slider_presentation',
          JSON.stringify(latestPresentationRef.current)
        )
      } catch (error) {
        console.error('Failed to flush pending presentation save:', error)
      }
    }

    window.addEventListener('beforeunload', flushPendingSave)
    return () => {
      window.removeEventListener('beforeunload', flushPendingSave)
      flushPendingSave()
    }
  }, [])

  const [activeSlideIndex, setActiveSlideIndex] = useState(0)
  const [selectedElement, setSelectedElement] = useState('title')
  const [activeNavTab, setActiveNavTab] = useState('Home')
  const [isRegenerating, setIsRegenerating] = useState(false)
  const [regenerateError, setRegenerateError] = useState(null)
  const [isExporting, setIsExporting] = useState(false)
  const [isExportingPdf, setIsExportingPdf] = useState(false)
  const [exportError, setExportError] = useState(null)
  const thumbnailRefs = useRef([])
  const hasMountedRef = useRef(false)
  const selectedSlide = presentationData.slides[activeSlideIndex]

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true
      return
    }
    thumbnailRefs.current[activeSlideIndex]?.scrollIntoView({
      block: 'nearest',
      behavior: 'smooth',
    })
  }, [activeSlideIndex])

  const handleTitleChange = (newTitle) => {
    const updatedSlides = presentationData.slides.map((slide, index) => {
      if (index == activeSlideIndex) {
        return {
          ...slide,
          title: newTitle,
        }
      }
      return slide
    })
    setPresentationData({
      ...presentationData,
      slides: updatedSlides,
    })
  }

  const handleSubtitleChange = (newSubtitle) => {
    const updatedSlides = presentationData.slides.map((slide, index) => {
      if (index == activeSlideIndex) {
        return {
          ...slide,
          subtitle: newSubtitle,
        }
      }
      return slide
    })
    setPresentationData({
      ...presentationData,
      slides: updatedSlides,
    })
  }

  const handleContentChange = (contentIndex, newContent) => {
    const updatedSlides = presentationData.slides.map((slide, index) => {
      if (index === activeSlideIndex) {
        const updatedContent = slide.content.map((point, i) => {
          if (i === contentIndex) {
            return newContent
          }

          return point
        })

        return {
          ...slide,
          content: updatedContent,
        }
      }

      return slide
    })

    setPresentationData({
      ...presentationData,
      slides: updatedSlides,
    })
  }

  const handleAddContent = () => {
    const updatedSlides = presentationData.slides.map((slide, index) => {
      if (index === activeSlideIndex) {
        return {
          ...slide,
          content: [...slide.content, 'New content point '],
        }
      }
      return slide
    })
    setPresentationData({
      ...presentationData,
      slides: updatedSlides,
    })
  }

  const handleDeleteContent = (contentIndex) => {
    const updatedSlides = presentationData.slides.map((slide, index) => {
      if (index === activeSlideIndex) {
        const updatedContent = slide.content.filter(
          (point, i) => i !== contentIndex
        )
        return {
          ...slide,
          content: updatedContent,
          formatting: slide.formatting?.content
            ? {
                ...slide.formatting,
                content: slide.formatting.content.filter(
                  (_, i) => i !== contentIndex
                ),
              }
            : slide.formatting,
        }
      }
      return slide
    })
    setPresentationData({
      ...presentationData,
      slides: updatedSlides,
    })
  }

  const handleDuplicateSlide = () => {
    const copySlide = {
      ...selectedSlide,
      id: `slide-${Date.now()}`,
    }
    const updatedSlides = [...presentationData.slides]
    updatedSlides.splice(activeSlideIndex + 1, 0, copySlide)

    setPresentationData({
      ...presentationData,
      slides: updatedSlides,
    })
    setActiveSlideIndex(activeSlideIndex + 1)
  }

  const handleAddSlide = () => {
    const newSlide = {
      id: `slide-${Date.now()}`,
      layout: 'content',
      title: 'New Slide',
      subtitle: '',
      content: [],
    }
    const updatedSlides = [...presentationData.slides]
    updatedSlides.splice(activeSlideIndex + 1, 0, newSlide)

    setPresentationData({
      ...presentationData,
      slides: updatedSlides,
    })
    setActiveSlideIndex(activeSlideIndex + 1)
  }

  const handleDeleteSlide = () => {
    if (presentationData.slides.length === 1) {
      alert('A presentation must have atleast 1 slide')
      return
    }
    const updatedSlides = presentationData.slides.filter(
      (slide, index) => index != activeSlideIndex
    )
    setPresentationData({
      ...presentationData,
      slides: updatedSlides,
    })
    setActiveSlideIndex(Math.min(activeSlideIndex, updatedSlides.length - 1))
  }

  const handleMoveSlideUp = () => {
    if (activeSlideIndex === 0) {
      return
    }
    const copiedSlides = [...presentationData.slides]
    ;[copiedSlides[activeSlideIndex], copiedSlides[activeSlideIndex - 1]] = [
      copiedSlides[activeSlideIndex - 1],
      copiedSlides[activeSlideIndex],
    ]
    setPresentationData({
      ...presentationData,
      slides: copiedSlides,
    })
    setActiveSlideIndex(activeSlideIndex - 1)
  }

  const handleMoveSlideDown = () => {
    if (activeSlideIndex === presentationData.slides.length - 1) return
    const copiedSlides = [...presentationData.slides]
    ;[copiedSlides[activeSlideIndex], copiedSlides[activeSlideIndex + 1]] = [
      copiedSlides[activeSlideIndex + 1],
      copiedSlides[activeSlideIndex],
    ]

    setPresentationData({
      ...presentationData,
      slides: copiedSlides,
    })
    setActiveSlideIndex(activeSlideIndex + 1)
  }

  const handleThemeChange = (themeId) => {
    setPresentationData({
      ...presentationData,
      theme: themeId,
    })
  }

  const handleRegenerateSlide = async () => {
    if (isRegenerating || !selectedSlide) return
    setIsRegenerating(true)
    setRegenerateError(null)

    const formContext = location.state?.formData || {}
    const payload = {
      presentation_title: presentationData.title,
      topic:
        formContext.topic ||
        presentationData.title ||
        'Presentation Overview',
      audience: formContext.audience || 'General Audience',
      tone: formContext.tone || 'professional',
      additional_instructions: formContext.additional_instructions || '',
      slide: {
        id: selectedSlide.id,
        layout: selectedSlide.layout,
        title: selectedSlide.title,
        subtitle: selectedSlide.subtitle || '',
        content: selectedSlide.content || [],
      },
    }

    try {
      const result = await regenerateSlide(payload)
      const regeneratedSlide = result.slide || result
      const updatedSlides = presentationData.slides.map((slide, index) =>
        index === activeSlideIndex
          ? {
              ...slide,
              ...regeneratedSlide,
              id: slide.id,
              layout: regeneratedSlide.layout || slide.layout,
              formatting: slide.formatting,
            }
          : slide
      )

      setPresentationData({
        ...presentationData,
        slides: updatedSlides,
      })
      setSelectedElement('title')
    } catch (error) {
      setRegenerateError(
        error.message || 'Could not regenerate slide. Please try again.'
      )
    } finally {
      setIsRegenerating(false)
    }
  }

  const handleExportPptx = async () => {
    if (isExporting) return
    setIsExporting(true)
    setExportError(null)

    try {
      const blob = await exportPresentation(presentationData)
      const objectUrl = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = objectUrl
      link.setAttribute('download', 'slider_presentation.pptx')
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(objectUrl)
    } catch (error) {
      setExportError(
        error.message || 'Could not export PowerPoint file. Please try again.'
      )
    } finally {
      setIsExporting(false)
    }
  }

  const handleExportPdf = async () => {
    if (isExportingPdf) return
    setIsExportingPdf(true)
    setExportError(null)

    try {
      await exportPresentationToPdf(presentationData, 'slider_presentation.pdf')
    } catch (error) {
      setExportError(
        error.message || 'Could not export PDF file. Please try again.'
      )
    } finally {
      setIsExportingPdf(false)
    }
  }

  const activeTheme = getSlideTheme(presentationData.theme)

  const handleFormattingChange = (property, value) => {
    const selectedSlideIndex = activeSlideIndex
    const updatedSlides = [...presentationData.slides]
    const contentIndex = Number(selectedElement.split('-')[1])
    if (selectedElement === 'title') {
      updatedSlides[selectedSlideIndex] = {
        ...updatedSlides[selectedSlideIndex],
        formatting: {
          ...updatedSlides[selectedSlideIndex].formatting,
          title: {
            ...updatedSlides[selectedSlideIndex].formatting?.title,
            [property]: value,
          },
        },
      }
    }
    if (selectedElement === 'subtitle') {
      updatedSlides[selectedSlideIndex] = {
        ...updatedSlides[selectedSlideIndex],
        formatting: {
          ...updatedSlides[selectedSlideIndex].formatting,
          subtitle: {
            ...updatedSlides[selectedSlideIndex].formatting?.subtitle,
            [property]: value,
          },
        },
      }
    } else if (selectedElement.startsWith('content-')) {
      const updatedContentFormatting = [
        ...(updatedSlides[selectedSlideIndex].formatting?.content || []),
      ]
      updatedContentFormatting[contentIndex] = {
        ...updatedContentFormatting[contentIndex],
        [property]: value,
      }
      updatedSlides[selectedSlideIndex] = {
        ...updatedSlides[selectedSlideIndex],
        formatting: {
          ...updatedSlides[selectedSlideIndex].formatting,
          content: updatedContentFormatting,
        },
      }
    }
    setPresentationData({
      ...presentationData,
      slides: updatedSlides,
    })
  }

  const isBoldActive = Boolean(
    selectedElement === 'title'
      ? selectedSlide.formatting?.title?.bold
      : selectedElement === 'subtitle'
      ? selectedSlide.formatting?.subtitle?.bold
      : selectedSlide.formatting?.content?.[
          Number(selectedElement.split('-')[1])
        ]?.bold
  )

  const isItalicActive = Boolean(
    selectedElement === 'title'
      ? selectedSlide.formatting?.title?.italic
      : selectedElement === 'subtitle'
      ? selectedSlide.formatting?.subtitle?.italic
      : selectedSlide.formatting?.content?.[
          Number(selectedElement.split('-')[1])
        ]?.italic
  )



  const currentFontSize =
    selectedElement === 'title'
      ? selectedSlide.formatting?.title?.fontSize
      : selectedElement === 'subtitle'
      ? selectedSlide.formatting?.subtitle?.fontSize
      : selectedSlide.formatting?.content?.[
          Number(selectedElement.split('-')[1])
        ]?.fontSize

  const defaultFontSize =
    selectedElement === 'title' ? 32 : selectedElement === 'subtitle' ? 20 : 16

  const defaultAlign = selectedSlide.layout === 'cover' ? 'center' : 'left'
  const currentAlign =
    (selectedElement === 'title'
      ? selectedSlide.formatting?.title?.align
      : selectedElement === 'subtitle'
      ? selectedSlide.formatting?.subtitle?.align
      : selectedSlide.formatting?.content?.[
          Number(selectedElement.split('-')[1])
        ]?.align) || defaultAlign

  const currentTextColor =
    selectedElement === 'title'
      ? selectedSlide.formatting?.title?.color
      : selectedElement === 'subtitle'
      ? selectedSlide.formatting?.subtitle?.color
      : selectedSlide.formatting?.content?.[
          Number(selectedElement.split('-')[1])
        ]?.color

  const defaultThemeColor =
    selectedElement === 'title'
      ? activeTheme.heading
      : selectedElement === 'subtitle'
      ? activeTheme.subtitle
      : activeTheme.body

  const displayedTextColor = currentTextColor || defaultThemeColor

  const selectedElementLabel =
    selectedElement === 'title'
      ? 'Slide Title'
      : selectedElement === 'subtitle'
      ? 'Subtitle'
      : `Content Point ${Number(selectedElement.split('-')[1]) + 1}`

  const saveStatusConfig = {
    saving: {
      label: 'Saving...',
      className: 'bg-[#FAF9F5] border-[#E4E1D8] text-[#57534E]',
      icon: (
        <RefreshCw
          className="w-3 h-3 text-[#C25E38] animate-spin shrink-0"
          aria-hidden="true"
        />
      ),
    },
    saved: {
      label: 'All changes saved',
      className: 'bg-[#FAF9F5] border-[#E4E1D8] text-[#57534E]',
      icon: (
        <Check
          className="w-3 h-3 text-emerald-600 shrink-0"
          aria-hidden="true"
        />
      ),
    },
    error: {
      label: 'Unable to save changes',
      className: 'bg-red-50 border-red-200 text-red-700',
      icon: (
        <X
          className="w-3 h-3 text-red-600 shrink-0"
          aria-hidden="true"
        />
      ),
    },
  }
  const activeSaveStatus = saveStatusConfig[saveStatus] || saveStatusConfig.saved

  return (
    <div className="min-h-screen lg:h-screen flex flex-col bg-[#FAF9F5] text-[#1C1917] lg:overflow-hidden">
      {/* 1. Top Navigation */}
      <header className="h-14 shrink-0 bg-white border-b border-[#E4E1D8] px-4 lg:px-5 flex items-center justify-between gap-4 z-20">
        <div className="flex items-center gap-4 min-w-0">
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus-ring rounded-lg p-1 shrink-0"
            aria-label="Back to Slider Home"
          >
            <div className="w-7 h-7 rounded-lg bg-[#1C1917] flex items-center justify-center text-[#FAF9F5] transition-transform duration-150 group-hover:scale-105">
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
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
            <span className="text-lg font-serif font-semibold tracking-tight text-[#1C1917]">
              Slider
            </span>
          </Link>

          <span
            className="hidden sm:block h-5 w-px bg-[#E4E1D8]"
            aria-hidden="true"
          />

          <div className="hidden sm:flex items-center gap-2.5 min-w-0">
            <h1
              className="text-sm font-medium text-[#44403C] truncate max-w-[160px] xl:max-w-[240px]"
              title={presentationData.title}
            >
              {presentationData.title}
            </h1>

            <span
              role="status"
              aria-live="polite"
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${activeSaveStatus.className}`}
            >
              {activeSaveStatus.icon}
              <span>{activeSaveStatus.label}</span>
            </span>
          </div>
        </div>

        {/* Visual Navigation Tabs */}
        <nav
          className="flex items-center gap-1 h-full overflow-x-auto"
          aria-label="Editor navigation"
          role="tablist"
        >
          {WORKSPACE_TABS.map((tab) => {
            const isActive = activeNavTab === tab
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveNavTab(tab)}
                className={`relative h-full px-3 sm:px-3.5 text-[13px] transition-colors duration-150 focus-ring cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'text-[#1C1917] font-semibold'
                    : 'text-[#57534E] hover:text-[#1C1917] font-medium'
                }`}
              >
                {tab}
                {isActive && (
                  <span
                    className="absolute bottom-0 inset-x-2 h-0.5 bg-[#C25E38] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </button>
            )
          })}
        </nav>

        {/* Subtle Deck Summary & Export Action */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:flex items-center gap-2.5 text-xs text-[#57534E]">
            <span>Total Slides: {presentationData.slides.length}</span>
            <span className="text-[#D6D2C9]" aria-hidden="true">
              |
            </span>
            <span>Theme: {activeTheme.name}</span>
          </div>

          <button
            type="button"
            onClick={handleExportPdf}
            disabled={isExportingPdf}
            title="Export presentation as PDF (.pdf)"
            aria-label="Export PDF"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D6D2C9] bg-[#FAF9F5] text-[#1C1917] hover:bg-[#F4F2EC] disabled:opacity-60 disabled:cursor-not-allowed text-xs font-semibold shadow-2xs transition-colors duration-150 focus-ring cursor-pointer"
          >
            {isExportingPdf ? (
              <RefreshCw
                className="w-3.5 h-3.5 text-[#C25E38] animate-spin"
                aria-hidden="true"
              />
            ) : (
              <FileDown
                className="w-3.5 h-3.5 text-[#C25E38]"
                aria-hidden="true"
              />
            )}
            <span>{isExportingPdf ? 'Exporting PDF...' : 'Export PDF'}</span>
          </button>

          <button
            type="button"
            onClick={handleExportPptx}
            disabled={isExporting}
            title="Export presentation as PowerPoint (.pptx)"
            aria-label="Export PPTX"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1C1917] text-[#FAF9F5] hover:bg-[#2E2926] disabled:opacity-60 disabled:cursor-not-allowed text-xs font-semibold shadow-2xs transition-colors duration-150 focus-ring cursor-pointer"
          >
            {isExporting ? (
              <RefreshCw
                className="w-3.5 h-3.5 text-[#E88D67] animate-spin"
                aria-hidden="true"
              />
            ) : (
              <Download
                className="w-3.5 h-3.5 text-[#E88D67]"
                aria-hidden="true"
              />
            )}
            <span>{isExporting ? 'Exporting...' : 'Export PPTX'}</span>
          </button>
        </div>
      </header>

      {exportError && (
        <div
          role="alert"
          className="shrink-0 bg-red-50 border-b border-red-200 px-4 lg:px-5 py-2 flex items-center justify-between gap-3 text-xs text-red-800"
        >
          <span>{exportError}</span>
          <button
            type="button"
            onClick={() => setExportError(null)}
            aria-label="Dismiss export error"
            className="p-0.5 rounded hover:bg-red-100 text-red-700 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Three-Panel Workspace Body */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row">
        {/* 2. Left Sidebar: Slide Thumbnails */}
        <aside
          aria-label="Slide thumbnails"
          className="w-full lg:w-[272px] xl:w-[288px] shrink-0 bg-[#F7F5F0] border-b lg:border-b-0 lg:border-r border-[#E4E1D8] flex flex-col lg:h-full min-h-0"
        >
          <div className="px-4 py-3 border-b border-[#E8E5DE] flex items-center justify-between shrink-0">
            <h2 className="text-xs font-semibold text-[#1C1917]">Slides</h2>
            <span className="text-[11px] font-semibold tabular-nums text-[#57534E] bg-[#EAE7DF] px-2 py-0.5 rounded-full">
              {presentationData.slides.length}
            </span>
          </div>

          <ul className="flex-1 min-h-0 overflow-y-auto px-3 py-3 space-y-2.5 max-h-64 lg:max-h-none">
            {presentationData.slides.map((slide, index) => {
              const isSelected = index === activeSlideIndex
              return (
                <li
                  key={slide.id}
                  ref={(el) => {
                    thumbnailRefs.current[index] = el
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setActiveSlideIndex(index)}
                    aria-current={isSelected ? 'true' : undefined}
                    aria-label={`Select slide ${index + 1}: ${
                      slide.title || 'Untitled Slide'
                    }`}
                    className={`group w-full text-left rounded-xl p-2 transition-all duration-150 focus-ring cursor-pointer flex items-start gap-2.5 border ${
                      isSelected
                        ? 'bg-white border-[#C25E38] ring-2 ring-[#C25E38]/15 shadow-xs'
                        : 'bg-transparent border-transparent hover:bg-white/85 hover:border-[#DEDAD0] hover:shadow-2xs'
                    }`}
                  >
                    <span
                      className={`mt-1 w-5 h-5 rounded-md flex items-center justify-center text-[11px] font-semibold tabular-nums shrink-0 transition-colors duration-150 ${
                        isSelected
                          ? 'bg-[#C25E38] text-white'
                          : 'text-[#78716C] group-hover:text-[#1C1917] group-hover:bg-[#EAE7DF]/70'
                      }`}
                    >
                      {index + 1}
                    </span>

                    <div className="flex-1 min-w-0">
                      <div
                        className={`rounded-[6px] transition-transform duration-150 ${
                          isSelected ? '' : 'group-hover:-translate-y-[1px]'
                        }`}
                      >
                        <SlideThumbnail
                          slide={slide}
                          theme={presentationData.theme}
                        />
                      </div>

                      <div className="mt-1.5 flex items-center justify-between gap-2 px-0.5">
                        <span
                          className={`text-[11px] truncate ${
                            isSelected
                              ? 'font-semibold text-[#1C1917]'
                              : 'font-medium text-[#57534E] group-hover:text-[#1C1917]'
                          }`}
                        >
                          {slide.title || 'Untitled Slide'}
                        </span>
                        <span className="text-[10px] capitalize text-[#78716C] shrink-0">
                          {slide.layout}
                        </span>
                      </div>
                    </div>
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="p-3 border-t border-[#E8E5DE] bg-[#F7F5F0] shrink-0">
            <button
              type="button"
              onClick={handleAddSlide}
              className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg text-xs font-semibold bg-[#1C1917] text-[#FAF9F5] hover:bg-[#2E2926] active:scale-[0.99] shadow-xs transition-all duration-150 focus-ring cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#E88D67]" aria-hidden="true" />
              <span>New Slide</span>
            </button>
          </div>
        </aside>

        {/* 3. Centre Workspace: Presentation Canvas */}
        <main
          aria-label="Presentation canvas"
          className="flex-1 min-w-0 bg-[#ECEAE3] relative flex flex-col items-center p-4 sm:p-6 lg:p-8 overflow-y-auto"
        >
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.26] bg-[radial-gradient(#C8C3B8_1px,transparent_1px)] [background-size:24px_24px]"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-4xl lg:max-w-[min(56rem,calc((100vh-11.5rem)*16/9))] flex flex-col my-auto">
            <div className="flex items-center justify-between mb-2.5 px-1 text-xs text-[#57534E]">
              <span className="font-medium">
                Slider Preview — Slide {activeSlideIndex + 1} of{' '}
                {presentationData.slides.length}
              </span>
              <span className="capitalize">Layout: {selectedSlide.layout}</span>
            </div>

            <div
              style={{
                background: activeTheme.backgroundCss || activeTheme.background,
                borderColor: activeTheme.border,
              }}
              className={`w-full aspect-video relative overflow-hidden flex flex-col transition-all duration-200 slide-canvas-stage ${
                activeTheme.composition === 'brutalist'
                  ? 'rounded-none border-[2.5px] shadow-[6px_6px_0_#111111]'
                  : activeTheme.composition === 'swiss'
                  ? 'rounded-[2px] border shadow-[0_14px_36px_-14px_rgba(0,0,0,0.14)]'
                  : 'rounded-xl border shadow-[0_18px_48px_-16px_rgba(28,25,23,0.18),0_4px_12px_-4px_rgba(28,25,23,0.06)]'
              }`}
            >
              <SlideRenderer
                slide={selectedSlide}
                theme={presentationData.theme}
              />
            </div>
          </div>
        </main>

        {/* 4. Right Sidebar: Design Themes or Slide Editing Controls */}
        <aside
          aria-label={
            activeNavTab === 'Design'
              ? 'Presentation design themes'
              : 'Slide editing controls'
          }
          className="w-full lg:w-80 xl:w-[348px] shrink-0 bg-white border-t lg:border-t-0 lg:border-l border-[#E4E1D8] flex flex-col lg:h-full min-h-0"
        >
          {activeNavTab === 'Design' ? (
            <>
              <div className="px-4 py-3 border-b border-[#E8E5DE] flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2">
                  <Palette
                    className="w-3.5 h-3.5 text-[#C25E38]"
                    aria-hidden="true"
                  />
                  <h2 className="text-xs font-semibold text-[#1C1917]">
                    Presentation Design
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium capitalize text-[#57534E] bg-[#F4F2EC] px-2 py-0.5 rounded-full">
                  {activeTheme.mode === 'dark' ? (
                    <Moon className="w-3 h-3" aria-hidden="true" />
                  ) : (
                    <Sun className="w-3 h-3" aria-hidden="true" />
                  )}
                  <span>{activeTheme.mode}</span>
                </span>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-5">
                {/* Active Theme Summary */}
                <section className="rounded-xl border border-[#E8E5DE] bg-[#FAF9F5] p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#57534E]">
                      Active Theme
                    </span>
                    <span className="text-xs font-semibold text-[#1C1917]">
                      {activeTheme.name}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#57534E] leading-relaxed">
                    {activeTheme.description}
                  </p>
                  <div className="pt-1 flex items-center gap-2">
                    {[
                      { label: 'Bg', color: activeTheme.background },
                      { label: 'Title', color: activeTheme.heading },
                      { label: 'Text', color: activeTheme.body },
                      { label: 'Accent', color: activeTheme.accent },
                    ].map((swatch) => (
                      <div
                        key={swatch.label}
                        className="flex items-center gap-1 text-[10px] text-[#57534E]"
                        title={`${swatch.label}: ${swatch.color}`}
                      >
                        <span
                          style={{ backgroundColor: swatch.color }}
                          className="w-3.5 h-3.5 rounded-full border border-[#D6D2C9] shrink-0"
                        />
                        <span>{swatch.label}</span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* All 8 Theme Design Systems */}
                {(['dark', 'light']).map((mode) => {
                  const groupThemes = SLIDE_THEMES.filter(
                    (t) => t.mode === mode
                  )
                  return (
                    <section key={mode} className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xs font-semibold text-[#1C1917] capitalize">
                          {mode} Themes
                        </h3>
                        <span className="text-[11px] text-[#78716C]">
                          {groupThemes.length} systems
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-3">
                        {groupThemes.map((themeOption) => {
                          const isCurrent = activeTheme.id === themeOption.id
                          const comp = themeOption.composition
                          return (
                            <button
                              key={themeOption.id}
                              type="button"
                              onClick={() => handleThemeChange(themeOption.id)}
                              aria-pressed={isCurrent}
                              title={`Apply ${themeOption.name} theme`}
                              className={`group w-full text-left rounded-xl border p-2.5 transition-all duration-150 focus-ring cursor-pointer ${
                                isCurrent
                                  ? 'border-[#C25E38] bg-[#FBF2ED]/55 ring-2 ring-[#C25E38]/15 shadow-xs'
                                  : 'border-[#E4E1D8] bg-white hover:border-[#C8C3B8] hover:shadow-2xs'
                              }`}
                            >
                              {/* Signature Visual Style Thumbnail */}
                              <div
                                style={{
                                  background:
                                    themeOption.backgroundCss ||
                                    themeOption.background,
                                  borderColor: themeOption.border,
                                  fontFamily: themeOption.fontBody,
                                  ...(comp === 'brutalist'
                                    ? { boxShadow: '3px 3px 0 #111111' }
                                    : {}),
                                }}
                                className={`aspect-[16/9] w-full border overflow-hidden relative flex flex-col justify-between ${
                                  comp === 'brutalist'
                                    ? 'rounded-none border-2'
                                    : comp === 'swiss'
                                    ? 'rounded-[2px]'
                                    : 'rounded-lg'
                                }`}
                              >
                                {comp === 'corporate' ? (
                                  <div className="flex-1 grid grid-cols-[1.45fr_1fr]">
                                    <div
                                      style={{ backgroundColor: themeOption.navy }}
                                      className="p-3 flex flex-col justify-center"
                                    >
                                      <span
                                        style={{
                                          backgroundColor: themeOption.accent,
                                        }}
                                        className="w-6 h-[2px] mb-1.5"
                                      />
                                      <p
                                        style={{
                                          color: '#FAF9F5',
                                          fontFamily: themeOption.fontHeading,
                                        }}
                                        className="text-xs font-semibold leading-tight"
                                      >
                                        {themeOption.name}
                                      </p>
                                      <p className="mt-0.5 text-[9px] text-[#CBD5E1] truncate">
                                        {themeOption.tagline}
                                      </p>
                                    </div>
                                    <div className="p-3 flex flex-col justify-between">
                                      <span
                                        style={{
                                          color: themeOption.accent,
                                          fontFamily: themeOption.fontMono,
                                        }}
                                        className="text-[8px] uppercase tracking-wider"
                                      >
                                        BRIEF
                                      </span>
                                      <div className="space-y-1">
                                        <div
                                          style={{
                                            backgroundColor: themeOption.navy,
                                          }}
                                          className="h-1 w-full"
                                        />
                                        <div
                                          style={{
                                            backgroundColor: themeOption.accent,
                                          }}
                                          className="h-1 w-2/3"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                ) : comp === 'swiss' ? (
                                  <div className="flex-1 p-3 flex flex-col justify-between relative">
                                    <div
                                      className="absolute top-0 bottom-0 left-[38%] w-px opacity-15"
                                      style={{
                                        backgroundColor: themeOption.heading,
                                      }}
                                    />
                                    <div className="flex items-center justify-between">
                                      <span
                                        style={{
                                          color: themeOption.accent,
                                          fontFamily: themeOption.fontMono,
                                        }}
                                        className="text-[8px] font-semibold tracking-wider"
                                      >
                                        01 // GRID
                                      </span>
                                      <span
                                        style={{
                                          backgroundColor: themeOption.heading,
                                        }}
                                        className="w-2.5 h-2.5"
                                      />
                                    </div>
                                    <div
                                      style={{
                                        borderColor: themeOption.accent,
                                      }}
                                      className="border-l-[3px] pl-2 my-auto"
                                    >
                                      <p
                                        style={{
                                          color: themeOption.heading,
                                          fontFamily: themeOption.fontHeading,
                                        }}
                                        className="text-xs font-bold leading-tight tracking-tight"
                                      >
                                        {themeOption.name}
                                      </p>
                                      <p
                                        style={{ color: themeOption.subtitle }}
                                        className="text-[9px] truncate mt-0.5"
                                      >
                                        {themeOption.tagline}
                                      </p>
                                    </div>
                                  </div>
                                ) : comp === 'brutalist' ? (
                                  <div className="flex-1 p-2.5 flex flex-col justify-center">
                                    <div
                                      style={{
                                        backgroundColor: themeOption.surface,
                                        borderColor: themeOption.border,
                                        boxShadow: '3px 3px 0 #111111',
                                      }}
                                      className="border-2 p-2.5"
                                    >
                                      <span
                                        style={{
                                          backgroundColor:
                                            themeOption.accentSecondary,
                                          borderColor: themeOption.border,
                                          fontFamily: themeOption.fontMono,
                                        }}
                                        className="inline-block border px-1.5 py-0.5 text-[7.5px] font-bold uppercase mb-1"
                                      >
                                        BOLD
                                      </span>
                                      <p
                                        style={{
                                          color: themeOption.heading,
                                          fontFamily: themeOption.fontHeading,
                                        }}
                                        className="text-xs font-bold leading-tight"
                                      >
                                        {themeOption.name}
                                      </p>
                                      <p
                                        style={{ color: themeOption.subtitle }}
                                        className="text-[9px] truncate"
                                      >
                                        {themeOption.tagline}
                                      </p>
                                    </div>
                                  </div>
                                ) : comp === 'luxe' ? (
                                  <div className="flex-1 p-3 grid grid-cols-[1.5fr_0.8fr] items-center relative">
                                    <div
                                      className="absolute inset-1.5 border pointer-events-none"
                                      style={{
                                        borderColor: 'rgba(56,189,248,0.2)',
                                      }}
                                    />
                                    <div className="relative z-10">
                                      <span
                                        style={{
                                          backgroundColor: themeOption.accent,
                                        }}
                                        className="block w-6 h-[2px] mb-1.5"
                                      />
                                      <p
                                        style={{
                                          color: themeOption.heading,
                                          fontFamily: themeOption.fontHeading,
                                        }}
                                        className="text-xs font-semibold leading-tight"
                                      >
                                        {themeOption.name}
                                      </p>
                                      <p
                                        style={{ color: themeOption.subtitle }}
                                        className="text-[9px] truncate mt-0.5"
                                      >
                                        {themeOption.tagline}
                                      </p>
                                    </div>
                                    <div className="flex justify-center">
                                      <div
                                        style={{
                                          borderColor: 'rgba(56,189,248,0.45)',
                                        }}
                                        className="w-9 h-9 rounded-full border flex items-center justify-center"
                                      >
                                        <div
                                          style={{
                                            borderColor: themeOption.accent,
                                          }}
                                          className="w-5 h-5 rounded-full border"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                ) : (
                                  <div className="flex-1 p-2.5 flex flex-col justify-center items-center text-center relative">
                                    {comp === 'glass' && (
                                      <>
                                        <span className="absolute top-1 left-2 w-10 h-10 rounded-full bg-indigo-400/45 blur-md" />
                                        <span className="absolute bottom-1 right-2 w-10 h-10 rounded-full bg-pink-400/40 blur-md" />
                                      </>
                                    )}
                                    <div
                                      style={{
                                        backgroundColor:
                                          comp === 'pastel'
                                            ? 'rgba(255,255,255,0.82)'
                                            : themeOption.surface,
                                        borderColor: themeOption.border,
                                        backdropFilter: 'blur(10px)',
                                      }}
                                      className="relative z-10 w-full rounded-lg border px-2.5 py-2 flex flex-col items-center"
                                    >
                                      <span
                                        style={{
                                          background: themeOption.conclusionBar,
                                        }}
                                        className="w-7 h-[2.5px] rounded-full mb-1"
                                      />
                                      <p
                                        style={{
                                          color: themeOption.heading,
                                          fontFamily: themeOption.fontHeading,
                                        }}
                                        className="text-xs font-semibold leading-tight"
                                      >
                                        {themeOption.name}
                                      </p>
                                      <p
                                        style={{ color: themeOption.subtitle }}
                                        className="text-[9px] truncate w-full mt-0.5"
                                      >
                                        {themeOption.tagline}
                                      </p>
                                    </div>
                                  </div>
                                )}
                              </div>

                              {/* Theme Meta & Swatches */}
                              <div className="mt-2 flex items-center justify-between gap-2 px-0.5">
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-xs font-semibold text-[#1C1917] truncate">
                                      {themeOption.name}
                                    </span>
                                    {isCurrent && (
                                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-[#C25E38] text-white text-[10px] font-semibold">
                                        <Check
                                          className="w-2.5 h-2.5"
                                          aria-hidden="true"
                                        />
                                        Active
                                      </span>
                                    )}
                                  </div>
                                </div>

                                <div
                                  className="flex items-center gap-1 shrink-0"
                                  aria-hidden="true"
                                >
                                  {[
                                    themeOption.background,
                                    themeOption.heading,
                                    themeOption.body,
                                    themeOption.accent,
                                  ].map((hex, i) => (
                                    <span
                                      key={i}
                                      style={{ backgroundColor: hex }}
                                      className="w-3 h-3 rounded-full border border-[#D6D2C9]"
                                    />
                                  ))}
                                </div>
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </section>
                  )
                })}
              </div>

              <div className="p-4 border-t border-[#E4E1D8] bg-[#FAF9F5] shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveNavTab('Home')}
                  className="w-full px-3.5 py-2 rounded-lg border border-[#D6D2C9] bg-white text-xs font-semibold text-[#1C1917] hover:bg-[#F4F2EC] transition-colors focus-ring cursor-pointer"
                >
                  Back to Slide Editor
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="px-4 py-3 border-b border-[#E8E5DE] flex items-center justify-between shrink-0">
                <h2 className="text-xs font-semibold text-[#1C1917]">
                  Edit Slide
                </h2>
                <span className="text-[11px] font-medium capitalize text-[#57534E] bg-[#F4F2EC] px-2 py-0.5 rounded-full">
                  {selectedSlide.layout}
                </span>
              </div>

              {/* Sticky Selected Element & Formatting Bar */}
              <div className="shrink-0 divide-y divide-[#ECEAE3] border-b border-[#ECEAE3]">
                {/* A. Selected Element */}
                <section className="px-4 py-3 flex items-center justify-between gap-2 bg-[#FAF9F5]/60">
                  <span className="text-xs font-medium text-[#57534E]">
                    Selected Element
                  </span>
                  <span
                    data-testid="selected-element-indicator"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FBF2ED] border border-[#F0D3C4] text-xs font-semibold text-[#9A3E1B]"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#C25E38]"
                      aria-hidden="true"
                    />
                    <span>{selectedElementLabel}</span>
                  </span>
                </section>

                {/* B. Text Formatting Toolbar */}
                <section className="px-4 py-3.5 space-y-3 bg-white">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold text-[#1C1917]">
                      Text Formatting
                    </h3>
                    <span className="text-[11px] text-[#78716C]">
                      Applies to {selectedElementLabel}
                    </span>
                  </div>

                  {/* Row 1: Style, Font Size, Alignment */}
                  <div className="flex flex-wrap items-center gap-2">
                    {/* Bold & Italic (functional toggles) */}
                    <div
                      className="inline-flex items-center p-0.5 rounded-lg bg-[#F4F2EC] border border-[#E8E5DE] gap-0.5"
                      role="group"
                      aria-label="Text style"
                    >
                      <button
                        type="button"
                        title="Bold"
                        aria-label="Toggle bold"
                        aria-pressed={isBoldActive}
                        onClick={() =>
                          handleFormattingChange(
                            'bold',
                            !(selectedElement === 'title'
                              ? selectedSlide.formatting?.title?.bold
                              : selectedElement === 'subtitle'
                              ? selectedSlide.formatting?.subtitle?.bold
                              : selectedSlide.formatting?.content?.[
                                  Number(selectedElement.split('-')[1])
                                ]?.bold)
                          )
                        }
                        className={`inline-flex items-center justify-center w-8 h-7 rounded-md text-xs font-semibold transition-all duration-150 focus-ring cursor-pointer ${
                          isBoldActive
                            ? 'bg-white border border-[#C25E38] text-[#9A3E1B] shadow-2xs'
                            : 'border border-transparent text-[#44403C] hover:text-[#1C1917] hover:bg-white/60'
                        }`}
                      >
                        <Bold className="w-3.5 h-3.5" aria-hidden="true" />
                        <span className="sr-only">B</span>
                      </button>
                      <button
                        type="button"
                        title="Italic"
                        aria-label="Toggle italic"
                        aria-pressed={isItalicActive}
                        onClick={() =>
                          handleFormattingChange(
                            'italic',
                            !(selectedElement === 'title'
                              ? selectedSlide.formatting?.title?.italic
                              : selectedElement === 'subtitle'
                              ? selectedSlide.formatting?.subtitle?.italic
                              : selectedSlide.formatting?.content?.[
                                  Number(selectedElement.split('-')[1])
                                ]?.italic)
                          )
                        }
                        className={`inline-flex items-center justify-center w-8 h-7 rounded-md text-xs font-semibold transition-all duration-150 focus-ring cursor-pointer ${
                          isItalicActive
                            ? 'bg-white border border-[#C25E38] text-[#9A3E1B] shadow-2xs'
                            : 'border border-transparent text-[#44403C] hover:text-[#1C1917] hover:bg-white/60'
                        }`}
                      >
                        <Italic className="w-3.5 h-3.5" aria-hidden="true" />
                        <span className="sr-only">I</span>
                      </button>
                    </div>

                    {/* Font Size */}
                    <div
                      className="inline-flex items-center p-0.5 rounded-lg bg-[#F4F2EC] border border-[#E8E5DE]"
                      role="group"
                      aria-label="Font size"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          handleFormattingChange(
                            'fontSize',
                            Math.max(
                              10,
                              (currentFontSize ?? defaultFontSize) - 2
                            )
                          )
                        }
                        title="Decrease font size"
                        aria-label="Decrease font size"
                        className="inline-flex items-center justify-center w-6 h-7 rounded-md text-[#44403C] hover:text-[#1C1917] hover:bg-white transition-colors focus-ring cursor-pointer"
                      >
                        <Minus className="w-3 h-3" aria-hidden="true" />
                      </button>
                      <span
                        data-testid="font-size-value"
                        className="px-2 text-[11px] font-medium text-[#1C1917] tabular-nums select-none min-w-[38px] text-center"
                        title={
                          currentFontSize
                            ? `Font size: ${currentFontSize}px`
                            : 'Responsive default font size'
                        }
                      >
                        {currentFontSize ? `${currentFontSize}px` : 'Auto'}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleFormattingChange(
                            'fontSize',
                            Math.min(
                              72,
                              (currentFontSize ?? defaultFontSize) + 2
                            )
                          )
                        }
                        title="Increase font size"
                        aria-label="Increase font size"
                        className="inline-flex items-center justify-center w-6 h-7 rounded-md text-[#44403C] hover:text-[#1C1917] hover:bg-white transition-colors focus-ring cursor-pointer"
                      >
                        <Plus className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </div>

                    {/* Text Alignment */}
                    <div
                      className="inline-flex items-center p-0.5 rounded-lg bg-[#F4F2EC] border border-[#E8E5DE] gap-0.5"
                      role="group"
                      aria-label="Text alignment"
                    >
                      <button
                        type="button"
                        onClick={() => handleFormattingChange('align', 'left')}
                        title="Align left"
                        aria-label="Align left"
                        aria-pressed={currentAlign === 'left'}
                        className={`inline-flex items-center justify-center w-7 h-7 rounded-md transition-all duration-150 focus-ring cursor-pointer ${
                          currentAlign === 'left'
                            ? 'bg-white border border-[#C25E38] text-[#9A3E1B] shadow-2xs'
                            : 'border border-transparent text-[#44403C] hover:text-[#1C1917] hover:bg-white/60'
                        }`}
                      >
                        <AlignLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleFormattingChange('align', 'center')
                        }
                        title="Align center"
                        aria-label="Align center"
                        aria-pressed={currentAlign === 'center'}
                        className={`inline-flex items-center justify-center w-7 h-7 rounded-md transition-all duration-150 focus-ring cursor-pointer ${
                          currentAlign === 'center'
                            ? 'bg-white border border-[#C25E38] text-[#9A3E1B] shadow-2xs'
                            : 'border border-transparent text-[#44403C] hover:text-[#1C1917] hover:bg-white/60'
                        }`}
                      >
                        <AlignCenter
                          className="w-3.5 h-3.5"
                          aria-hidden="true"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleFormattingChange('align', 'right')}
                        title="Align right"
                        aria-label="Align right"
                        aria-pressed={currentAlign === 'right'}
                        className={`inline-flex items-center justify-center w-7 h-7 rounded-md transition-all duration-150 focus-ring cursor-pointer ${
                          currentAlign === 'right'
                            ? 'bg-white border border-[#C25E38] text-[#9A3E1B] shadow-2xs'
                            : 'border border-transparent text-[#44403C] hover:text-[#1C1917] hover:bg-white/60'
                        }`}
                      >
                        <AlignRight
                          className="w-3.5 h-3.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>

                  {/* Row 2: Text Color */}
                  <div className="pt-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-medium text-[#57534E]">
                        Text Color
                      </span>
                      <div className="inline-flex items-center gap-1.5 text-[11px] text-[#44403C]">
                        <span
                          data-testid="active-color-swatch"
                          style={{ backgroundColor: displayedTextColor }}
                          className="w-3 h-3 rounded-full border border-[#D6D2C9]"
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[10px]">
                          {currentTextColor
                            ? currentTextColor.toUpperCase()
                            : 'Theme Default'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-1.5">
                      <div
                        className="flex items-center gap-1.5 flex-wrap"
                        role="group"
                        aria-label="Preset text colors"
                      >
                        {TEXT_COLOR_PRESETS.map((preset) => {
                          const isSelectedColor =
                            currentTextColor?.toLowerCase() ===
                            preset.value.toLowerCase()
                          return (
                            <button
                              key={preset.value}
                              type="button"
                              onClick={() =>
                                handleFormattingChange('color', preset.value)
                              }
                              title={`${preset.label} (${preset.value})`}
                              aria-label={`Set text color to ${preset.label}`}
                              aria-pressed={isSelectedColor}
                              style={{ backgroundColor: preset.value }}
                              className={`w-5 h-5 rounded-full border transition-transform duration-150 focus-ring cursor-pointer ${
                                isSelectedColor
                                  ? 'border-[#C25E38] ring-2 ring-[#C25E38]/30 scale-110'
                                  : 'border-[#D6D2C9] hover:scale-110'
                              }`}
                            />
                          )
                        })}

                        {/* Custom Color Picker */}
                        <label
                          title="Choose custom text color"
                          className="relative inline-flex items-center justify-center w-6 h-6 rounded-full border border-[#D6D2C9] bg-[#FAF9F5] hover:border-[#C25E38] text-[#44403C] cursor-pointer focus-within:ring-2 focus-within:ring-[#C25E38]/30"
                        >
                          <Palette className="w-3 h-3" aria-hidden="true" />
                          <input
                            type="color"
                            aria-label="Custom text color"
                            value={displayedTextColor}
                            onChange={(e) =>
                              handleFormattingChange('color', e.target.value)
                            }
                            className="sr-only"
                          />
                        </label>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleFormattingChange('color', undefined)
                        }
                        disabled={!currentTextColor}
                        title="Reset to theme default color"
                        aria-label="Reset text color"
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#E4E1D8] bg-[#FAF9F5] text-[11px] font-medium text-[#44403C] hover:bg-[#F4F2EC] disabled:opacity-40 disabled:cursor-not-allowed transition-colors focus-ring cursor-pointer shrink-0"
                      >
                        <RotateCcw className="w-3 h-3" aria-hidden="true" />
                        <span>Reset</span>
                      </button>
                    </div>
                  </div>
                </section>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto divide-y divide-[#ECEAE3]">
                {/* C. Text Editing */}
                <section className="px-4 py-4 space-y-3.5">
                  <h3 className="text-xs font-semibold text-[#1C1917]">
                    Text Editing
                  </h3>

                  {/* Slide Title */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="slide-title-input"
                        className={`text-xs font-medium transition-colors ${
                          selectedElement === 'title'
                            ? 'text-[#9A3E1B] font-semibold'
                            : 'text-[#44403C]'
                        }`}
                      >
                        Edit slide Title
                      </label>
                      {selectedElement === 'title' && (
                        <span className="text-[10px] font-semibold text-[#C25E38]">
                          Active
                        </span>
                      )}
                    </div>
                    <input
                      id="slide-title-input"
                      type="text"
                      value={selectedSlide.title}
                      onFocus={() => setSelectedElement('title')}
                      onChange={(e) => handleTitleChange(e.target.value)}
                      className={`w-full px-3 py-2 text-sm rounded-lg border transition-colors focus:bg-white focus-ring ${
                        selectedElement === 'title'
                          ? 'border-[#C25E38]/60 bg-white text-[#1C1917]'
                          : 'border-[#D6D2C9] bg-[#FAF9F5] text-[#1C1917]'
                      }`}
                    />
                  </div>

                  {/* Slide Subtitle */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="slide-subtitle-input"
                        className={`text-xs font-medium transition-colors ${
                          selectedElement === 'subtitle'
                            ? 'text-[#9A3E1B] font-semibold'
                            : 'text-[#44403C]'
                        }`}
                      >
                        Edit slide subtitle
                      </label>
                      {selectedElement === 'subtitle' && (
                        <span className="text-[10px] font-semibold text-[#C25E38]">
                          Active
                        </span>
                      )}
                    </div>
                    <input
                      id="slide-subtitle-input"
                      type="text"
                      onFocus={() => setSelectedElement('subtitle')}
                      value={selectedSlide.subtitle || ''}
                      onChange={(e) => handleSubtitleChange(e.target.value)}
                      placeholder="Add a subtitle..."
                      className={`w-full px-3 py-2 text-sm rounded-lg border transition-colors focus:bg-white focus-ring ${
                        selectedElement === 'subtitle'
                          ? 'border-[#C25E38]/60 bg-white text-[#1C1917]'
                          : 'border-[#D6D2C9] bg-[#FAF9F5] text-[#1C1917]'
                      }`}
                    />
                  </div>
                </section>

                {/* D. Content Management */}
                <section className="px-4 py-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xs font-semibold text-[#1C1917]">
                      Content Management{' '}
                      <span className="font-normal text-[#78716C]">
                        ({selectedSlide.content?.length || 0})
                      </span>
                    </h3>
                    <button
                      type="button"
                      onClick={handleAddContent}
                      title="Add a new content point"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold text-[#9A3E1B] bg-[#FBF2ED] border border-[#F0D3C4] hover:bg-[#F7E6DC] transition-colors duration-150 focus-ring cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Add Content</span>
                    </button>
                  </div>

                  {selectedSlide.content?.length > 0 ? (
                    <div className="space-y-3">
                      {selectedSlide.content.map((point, index) => {
                        const isPointActive =
                          selectedElement === `content-${index}`
                        return (
                          <div
                            key={index}
                            onClick={() =>
                              setSelectedElement(`content-${index}`)
                            }
                            className="space-y-1.5"
                          >
                            <div className="flex items-center justify-between">
                              <label
                                htmlFor={`content-point-${index}`}
                                className={`text-xs font-medium transition-colors ${
                                  isPointActive
                                    ? 'text-[#9A3E1B] font-semibold'
                                    : 'text-[#57534E]'
                                }`}
                              >
                                Content point {index + 1}
                              </label>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleDeleteContent(index)
                                }}
                                title={`Delete content point ${index + 1}`}
                                aria-label={`Delete content point ${index + 1}`}
                                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-medium text-[#78716C] hover:text-red-700 hover:bg-red-50 transition-colors duration-150 focus-ring cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" aria-hidden="true" />
                                <span>Delete</span>
                              </button>
                            </div>

                            <textarea
                              id={`content-point-${index}`}
                              rows={3}
                              value={point}
                              onFocus={() =>
                                setSelectedElement(`content-${index}`)
                              }
                              onChange={(e) =>
                                handleContentChange(index, e.target.value)
                              }
                              className={`w-full px-3 py-2 text-sm rounded-lg border resize-y transition-colors focus:bg-white focus-ring ${
                                isPointActive
                                  ? 'border-[#C25E38]/60 bg-white text-[#1C1917]'
                                  : 'border-[#D6D2C9] bg-[#FAF9F5] text-[#1C1917]'
                              }`}
                            />
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <p className="text-xs text-[#78716C] py-1">
                      No content points on this slide. Click Add Content to
                      insert one.
                    </p>
                  )}
                </section>
              </div>

              {/* E. Slide Management */}
              <section
                aria-label="Slide management"
                className="p-4 border-t border-[#E4E1D8] bg-[#FAF9F5] space-y-2.5 shrink-0"
              >
                <h3 className="text-xs font-semibold text-[#1C1917]">
                  Slide Management
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleMoveSlideUp}
                    disabled={activeSlideIndex === 0}
                    title="Move slide up"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-[#D6D2C9] bg-white text-xs font-medium text-[#1C1917] hover:bg-[#F4F2EC] disabled:opacity-45 disabled:cursor-not-allowed transition-colors duration-150 focus-ring cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Slide up</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleMoveSlideDown}
                    disabled={
                      activeSlideIndex === presentationData.slides.length - 1
                    }
                    title="Move slide down"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-[#D6D2C9] bg-white text-xs font-medium text-[#1C1917] hover:bg-[#F4F2EC] disabled:opacity-45 disabled:cursor-not-allowed transition-colors duration-150 focus-ring cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Slide down</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleDuplicateSlide}
                    title="Duplicate current slide"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-[#D6D2C9] bg-white text-xs font-medium text-[#1C1917] hover:bg-[#F4F2EC] transition-colors duration-150 focus-ring cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Duplicate Slide</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDeleteSlide}
                    title="Delete current slide"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-[#E8D5D2] bg-white text-xs font-medium text-red-700 hover:bg-red-50 transition-colors duration-150 focus-ring cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Delete Slide</span>
                  </button>
                </div>

                {regenerateError && (
                  <p
                    role="alert"
                    className="text-[11px] text-red-700 bg-red-50 border border-red-200 rounded-lg px-2.5 py-1.5 leading-snug"
                  >
                    {regenerateError}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleRegenerateSlide}
                  disabled={isRegenerating}
                  title="Regenerate currently selected slide with AI"
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-[#1C1917] text-[#FAF9F5] hover:bg-[#2E2926] disabled:opacity-60 disabled:cursor-not-allowed text-xs font-semibold transition-colors duration-150 focus-ring cursor-pointer"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 text-[#E88D67] ${
                      isRegenerating ? 'animate-spin' : ''
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    {isRegenerating
                      ? 'Regenerating Slide...'
                      : 'Regenerate Slide'}
                  </span>
                </button>
              </section>
            </>
          )}
        </aside>
      </div>
    </div>
  )
}
