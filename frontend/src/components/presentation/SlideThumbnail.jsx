import React from 'react'
import { getSlideTheme } from '@/data/slideThemes'

const CREATIVE_MINI = ['#EA580C', '#0D9488', '#4F46E5', '#D97706']
const BRUTALIST_MINI = ['#FFFFFF', '#FEF08A', '#DBEAFE', '#FFE4E6']
const PASTEL_MINI = ['#FDF2F4', '#F2F8F4', '#F4F1FC', '#FEF8EC']

/**
 * Lightweight miniature preview for a slide inside the left navigation rail.
 * Reflects the active theme's visual style, typography, and layout composition.
 */
export default function SlideThumbnail({ slide, theme = 'swiss-editorial' }) {
  const layout = slide.layout || 'content'
  const points = Array.isArray(slide.content) ? slide.content : []
  const t = getSlideTheme(theme)
  const comp = t.composition

  const titleStyle = {
    fontFamily: t.fontHeading,
    fontWeight: slide.formatting?.title?.bold ? 'bold' : 'normal',
    fontStyle: slide.formatting?.title?.italic ? 'italic' : 'normal',
    color: slide.formatting?.title?.color || t.heading,
    ...(slide.formatting?.title?.align
      ? { textAlign: slide.formatting.title.align }
      : {}),
  }

  const subtitleStyle = {
    fontFamily: t.fontBody,
    fontWeight: slide.formatting?.subtitle?.bold ? 'bold' : 'normal',
    fontStyle: slide.formatting?.subtitle?.italic ? 'italic' : 'normal',
    color: slide.formatting?.subtitle?.color || t.subtitle,
    ...(slide.formatting?.subtitle?.align
      ? { textAlign: slide.formatting.subtitle.align }
      : {}),
  }

  const getPointStyle = (index) => ({
    fontFamily: t.fontBody,
    fontWeight: slide.formatting?.content?.[index]?.bold ? 'bold' : 'normal',
    fontStyle: slide.formatting?.content?.[index]?.italic ? 'italic' : 'normal',
    color: slide.formatting?.content?.[index]?.color || t.body,
    ...(slide.formatting?.content?.[index]?.align
      ? { textAlign: slide.formatting.content[index].align }
      : {}),
  })

  return (
    <div
      style={{
        background: t.backgroundCss || t.background,
        borderColor: t.border,
        fontFamily: t.fontBody,
        ...(comp === 'brutalist' ? { boxShadow: '2px 2px 0 #111111' } : {}),
      }}
      className={`aspect-video w-full overflow-hidden select-none pointer-events-none relative flex flex-col ${
        comp === 'brutalist'
          ? 'rounded-none border-[1.5px]'
          : comp === 'swiss'
          ? 'rounded-[2px] border'
          : 'rounded-[5px] border'
      }`}
      aria-hidden="true"
    >
      {/* Subtle theme corner cue */}
      {comp === 'corporate' && layout !== 'cover' && layout !== 'quote' && (
        <div
          style={{ backgroundColor: t.navy }}
          className="h-[2px] w-full shrink-0"
        />
      )}

      {/* Cover Layout */}
      {layout === 'cover' && comp === 'corporate' && (
        <div className="flex-1 grid grid-cols-[1.45fr_1fr]">
          <div
            style={{ backgroundColor: t.navy }}
            className="px-2.5 py-2 flex flex-col justify-center"
          >
            <span
              style={{ backgroundColor: t.accent }}
              className="w-4 h-[1.5px] mb-1"
            />
            <p
              style={{
                ...titleStyle,
                color: slide.formatting?.title?.color || '#FAF9F5',
              }}
              className="text-[9px] leading-[1.15] line-clamp-2"
            >
              {slide.title || 'Untitled Slide'}
            </p>
            {slide.subtitle && (
              <p
                style={{
                  ...subtitleStyle,
                  color: slide.formatting?.subtitle?.color || '#CBD5E1',
                }}
                className="mt-0.5 text-[6px] leading-tight line-clamp-1"
              >
                {slide.subtitle}
              </p>
            )}
          </div>
          <div className="p-2 flex flex-col justify-center gap-1">
            <span style={{ backgroundColor: t.navy }} className="h-[2px] w-full" />
            <span style={{ backgroundColor: t.accent }} className="h-[1.5px] w-2/3" />
          </div>
        </div>
      )}

      {layout === 'cover' && comp === 'swiss' && (
        <div className="flex-1 px-2.5 py-2 flex flex-col justify-between">
          <span
            style={{ color: t.accent, fontFamily: t.fontMono }}
            className="text-[5.5px] tracking-wider uppercase"
          >
            00 // COVER
          </span>
          <div
            style={{ borderColor: t.accent }}
            className="border-l-2 pl-1.5 my-auto"
          >
            <p
              style={titleStyle}
              className="text-[9.5px] leading-[1.12] line-clamp-2"
            >
              {slide.title || 'Untitled Slide'}
            </p>
            {slide.subtitle && (
              <p
                style={subtitleStyle}
                className="mt-0.5 text-[6px] leading-tight line-clamp-1"
              >
                {slide.subtitle}
              </p>
            )}
          </div>
        </div>
      )}

      {layout === 'cover' && comp !== 'corporate' && comp !== 'swiss' && (
        <div className="flex-1 px-3 py-2 flex flex-col justify-center items-center text-center">
          <div
            style={
              comp === 'glass' || comp === 'aurora' || comp === 'pastel'
                ? {
                    backgroundColor:
                      comp === 'pastel' ? 'rgba(255,255,255,0.82)' : t.surface,
                    borderColor: t.border,
                  }
                : comp === 'brutalist'
                ? {
                    backgroundColor: t.surface,
                    borderColor: t.border,
                    boxShadow: '2px 2px 0 #111111',
                  }
                : undefined
            }
            className={`w-full px-2 py-1.5 flex flex-col items-center ${
              comp === 'brutalist'
                ? 'border-[1.5px]'
                : comp === 'glass' || comp === 'aurora' || comp === 'pastel'
                ? 'rounded border'
                : ''
            }`}
          >
            <span
              style={{ backgroundColor: t.accent }}
              className="w-4 h-[2px] rounded-full mb-1"
            />
            <p
              style={titleStyle}
              className="w-full text-[9.5px] leading-[1.15] line-clamp-2"
            >
              {slide.title || 'Untitled Slide'}
            </p>
            {slide.subtitle && (
              <p
                style={subtitleStyle}
                className="w-full mt-0.5 text-[6.5px] leading-tight line-clamp-1"
              >
                {slide.subtitle}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Cards Layout */}
      {layout === 'cards' && (
        <div className="flex-1 px-2.5 py-2 flex flex-col justify-between gap-1">
          <p
            style={titleStyle}
            className="text-[8.5px] leading-[1.15] truncate"
          >
            {slide.title || 'Untitled Slide'}
          </p>

          {points.length > 0 ? (
            <div
              className={`grid grid-cols-2 flex-1 min-h-0 ${
                comp === 'swiss' ? 'gap-0 border-t border-l' : 'gap-1'
              }`}
              style={comp === 'swiss' ? { borderColor: t.heading } : undefined}
            >
              {points.slice(0, 4).map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor:
                      comp === 'brutalist'
                        ? BRUTALIST_MINI[idx % BRUTALIST_MINI.length]
                        : comp === 'pastel'
                        ? PASTEL_MINI[idx % PASTEL_MINI.length]
                        : t.surface,
                    borderColor: comp === 'swiss' ? t.heading : t.border,
                    borderTopColor:
                      comp === 'creative'
                        ? CREATIVE_MINI[idx % CREATIVE_MINI.length]
                        : comp === 'corporate'
                        ? t.navy
                        : t.accent,
                  }}
                  className={`px-1.5 py-1 flex items-start overflow-hidden ${
                    comp === 'swiss'
                      ? 'border-r border-b'
                      : comp === 'brutalist'
                      ? 'border-[1.2px]'
                      : 'rounded-[3px] border border-t-[1.5px]'
                  }`}
                >
                  <p
                    style={getPointStyle(idx)}
                    className="w-full text-[5.8px] leading-[1.2] line-clamp-2"
                  >
                    {item}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div
              style={{ borderColor: t.divider, color: t.muted }}
              className="flex-1 flex items-center justify-center rounded-[3px] border border-dashed text-[6px]"
            >
              Cards
            </div>
          )}
        </div>
      )}

      {/* Comparison Layout */}
      {layout === 'comparison' && (
        <div className="flex-1 px-2.5 py-2 flex flex-col justify-between gap-1">
          <p
            style={titleStyle}
            className="text-[8.5px] leading-[1.15] truncate"
          >
            {slide.title || 'Untitled Slide'}
          </p>

          <div className="grid grid-cols-2 gap-1 flex-1 min-h-0">
            <div
              style={{
                backgroundColor: t.surface,
                borderColor: t.border,
              }}
              className={`border p-1 space-y-0.5 overflow-hidden ${
                comp === 'brutalist' || comp === 'swiss' ? '' : 'rounded-[3px]'
              }`}
            >
              {points.slice(0, 3).map((item, idx) => {
                const leftPart = item.includes('|')
                  ? item.split('|')[0].trim()
                  : item
                return (
                  <p
                    key={idx}
                    style={{
                      ...getPointStyle(idx),
                      color: slide.formatting?.content?.[idx]?.color
                        ? getPointStyle(idx).color
                        : t.subtitle,
                    }}
                    className="text-[5.8px] leading-[1.2] truncate"
                  >
                    {leftPart}
                  </p>
                )
              })}
            </div>
            <div
              style={{
                backgroundColor: t.surfaceAlt,
                borderColor: t.surfaceAltBorder,
              }}
              className={`border p-1 space-y-0.5 overflow-hidden ${
                comp === 'brutalist' || comp === 'swiss' ? '' : 'rounded-[3px]'
              }`}
            >
              {points.slice(0, 3).map((item, idx) => {
                const rightPart = item.includes('|')
                  ? item.split('|')[1]?.trim()
                  : points[idx + 1] || ''
                return (
                  <p
                    key={idx}
                    style={{
                      ...getPointStyle(idx),
                      color: slide.formatting?.content?.[idx]?.color
                        ? getPointStyle(idx).color
                        : t.heading,
                    }}
                    className="text-[5.8px] leading-[1.2] truncate"
                  >
                    {rightPart}
                  </p>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* Quote Layout */}
      {layout === 'quote' && (
        <div
          style={{
            backgroundColor:
              comp === 'corporate'
                ? t.navy
                : comp === 'brutalist'
                ? t.accentSecondary
                : t.surface,
          }}
          className="flex-1 px-3 py-2.5 flex flex-col justify-center"
        >
          <div
            style={{ borderColor: t.accent }}
            className="border-l-2 pl-2 space-y-1"
          >
            <p
              style={{
                ...(points.length > 0 ? getPointStyle(0) : subtitleStyle),
                color:
                  slide.formatting?.content?.[0]?.color ||
                  (comp === 'corporate'
                    ? '#FAF9F5'
                    : comp === 'brutalist'
                    ? '#111111'
                    : t.heading),
              }}
              className="text-[8px] leading-[1.25] line-clamp-3"
            >
              “{points[0] || slide.subtitle || slide.title}”
            </p>
            <p
              style={{
                ...titleStyle,
                color:
                  slide.formatting?.title?.color ||
                  (comp === 'corporate' ? '#CBD5E1' : t.muted),
              }}
              className="text-[6.5px] truncate"
            >
              — {slide.title || 'Quote'}
            </p>
          </div>
        </div>
      )}

      {/* Conclusion Layout */}
      {layout === 'conclusion' && comp === 'corporate' && (
        <div className="flex-1 grid grid-cols-[0.44fr_0.56fr]">
          <div
            style={{ backgroundColor: t.navy }}
            className="p-2 flex flex-col justify-center"
          >
            <p
              style={{
                ...titleStyle,
                color: slide.formatting?.title?.color || '#FAF9F5',
              }}
              className="text-[8px] leading-[1.15] line-clamp-2"
            >
              {slide.title || 'Untitled Slide'}
            </p>
          </div>
          <div className="p-2 flex flex-col justify-center gap-0.5">
            {points.slice(0, 3).map((point, idx) => (
              <p
                key={idx}
                style={getPointStyle(idx)}
                className="text-[5.8px] leading-tight truncate"
              >
                • {point}
              </p>
            ))}
          </div>
        </div>
      )}

      {layout === 'conclusion' && comp !== 'corporate' && (
        <div className="flex-1 flex flex-col overflow-hidden">
          <div
            style={{ background: t.conclusionBar }}
            className="h-1 w-full shrink-0"
          />
          <div className="flex-1 px-2.5 py-1.5 flex flex-col justify-between gap-1">
            <p
              style={titleStyle}
              className="text-[8.5px] leading-[1.15] truncate"
            >
              {slide.title || 'Untitled Slide'}
            </p>
            <div className="space-y-0.5 flex-1 overflow-hidden">
              {points.slice(0, 3).map((point, idx) => (
                <div key={idx} className="flex items-center gap-1 min-w-0">
                  <span
                    style={{
                      backgroundColor:
                        comp === 'creative'
                          ? CREATIVE_MINI[idx % CREATIVE_MINI.length]
                          : t.accent,
                    }}
                    className="w-1 h-1 rounded-xs shrink-0"
                  />
                  <p
                    style={getPointStyle(idx)}
                    className="flex-1 text-[6px] leading-[1.25] truncate"
                  >
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Content Layout (and fallback) */}
      {layout !== 'cover' &&
        layout !== 'cards' &&
        layout !== 'comparison' &&
        layout !== 'quote' &&
        layout !== 'conclusion' && (
          <div className="flex-1 px-2.5 py-2 flex flex-col justify-between gap-1">
            <div>
              <p
                style={titleStyle}
                className="text-[8.5px] leading-[1.15] truncate"
              >
                {slide.title || 'Untitled Slide'}
              </p>
              {slide.subtitle && (
                <p
                  style={subtitleStyle}
                  className="text-[6.5px] leading-tight truncate"
                >
                  {slide.subtitle}
                </p>
              )}
            </div>

            {points.length > 0 ? (
              <div className="space-y-0.5 flex-1 overflow-hidden">
                {points.slice(0, 3).map((point, idx) => (
                  <div key={idx} className="flex items-center gap-1 min-w-0">
                    <span
                      style={{
                        backgroundColor:
                          comp === 'creative'
                            ? CREATIVE_MINI[idx % CREATIVE_MINI.length]
                            : t.accent,
                      }}
                      className="w-1 h-1 rounded-full shrink-0"
                    />
                    <p
                      style={getPointStyle(idx)}
                      className="flex-1 text-[6px] leading-[1.25] truncate"
                    >
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div
                style={{ borderColor: t.divider, color: t.muted }}
                className="flex-1 flex items-center justify-center rounded-[3px] border border-dashed text-[6px]"
              >
                Add content
              </div>
            )}
          </div>
        )}
    </div>
  )
}
