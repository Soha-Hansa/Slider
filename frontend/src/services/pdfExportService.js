import React from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { getSlideTheme } from '@/data/slideThemes'
import SlideRenderer from '@/components/presentation/SlideRenderer'

const PDF_WIDTH_PT = 960
const PDF_HEIGHT_PT = 540

function nextPaint() {
  return new Promise((resolve) => {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(resolve)
    })
  })
}

/**
 * Exports the current Slider presentation state directly to a 16:9 widescreen PDF
 * by rendering each slide offscreen with SlideRenderer and packing crisp 2x JPEG
 * frames into a compressed multi-page PDF. Heavy dependencies are lazy-loaded on demand.
 */
export async function exportPresentationToPdf(
  presentationData,
  filename = 'slider_presentation.pdf'
) {
  const slides = presentationData?.slides
  if (!Array.isArray(slides) || slides.length === 0) {
    throw new Error('No slides available to export.')
  }

  const [{ domToJpeg }, { jsPDF }] = await Promise.all([
    import('modern-screenshot'),
    import('jspdf'),
  ])

  if (document.fonts?.ready) {
    await document.fonts.ready
  }

  const activeTheme = getSlideTheme(presentationData.theme)

  const host = document.createElement('div')
  host.setAttribute('aria-hidden', 'true')
  Object.assign(host.style, {
    position: 'fixed',
    left: '-10000px',
    top: '0',
    width: `${PDF_WIDTH_PT}px`,
    height: `${PDF_HEIGHT_PT}px`,
    overflow: 'hidden',
    pointerEvents: 'none',
    zIndex: '-1',
  })

  const stage = document.createElement('div')
  stage.className = 'slide-canvas-stage'
  Object.assign(stage.style, {
    width: `${PDF_WIDTH_PT}px`,
    height: `${PDF_HEIGHT_PT}px`,
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    overflow: 'hidden',
    background: activeTheme.backgroundCss || activeTheme.background,
  })

  host.appendChild(stage)
  document.body.appendChild(host)

  const root = createRoot(stage)
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'pt',
    format: [PDF_WIDTH_PT, PDF_HEIGHT_PT],
    compress: true,
  })

  try {
    for (let i = 0; i < slides.length; i += 1) {
      const slide = slides[i]

      flushSync(() => {
        root.render(
          React.createElement(SlideRenderer, {
            slide,
            theme: presentationData.theme,
          })
        )
      })

      await nextPaint()

      const jpegDataUrl = await domToJpeg(stage, {
        width: PDF_WIDTH_PT,
        height: PDF_HEIGHT_PT,
        scale: 2,
        quality: 0.92,
        backgroundColor: activeTheme.background,
      })

      if (i > 0) {
        pdf.addPage([PDF_WIDTH_PT, PDF_HEIGHT_PT], 'landscape')
      }

      pdf.addImage(
        jpegDataUrl,
        'JPEG',
        0,
        0,
        PDF_WIDTH_PT,
        PDF_HEIGHT_PT,
        undefined,
        'FAST'
      )
    }

    pdf.save(filename)
  } finally {
    root.unmount()
    host.remove()
  }
}
