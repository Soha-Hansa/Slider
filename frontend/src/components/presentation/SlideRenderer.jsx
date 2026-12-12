import React from 'react'
import { getSlideTheme } from '@/data/slideThemes'

function ThemeBackdrop({ theme }) {
  const comp = theme.composition

  if (comp === 'luxe') {
    return (
      <div
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute -top-[18%] -right-[10%] w-[52%] aspect-square rounded-full opacity-35 blur-2xl"
          style={{
            background:
              'radial-gradient(circle, rgba(56,189,248,0.45), transparent 68%)',
          }}
        />
        <div
          className="absolute inset-[2cqw] border pointer-events-none"
          style={{ borderColor: 'rgba(56, 189, 248, 0.16)' }}
        />
      </div>
    )
  }

  if (comp === 'aurora') {
    return (
      <div
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute -top-[22%] -left-[12%] w-[55%] aspect-square rounded-full opacity-40 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(52,211,153,0.42), transparent 65%)',
          }}
        />
        <div
          className="absolute -bottom-[24%] -right-[10%] w-[55%] aspect-square rounded-full opacity-40 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(167,139,250,0.45), transparent 65%)',
          }}
        />
      </div>
    )
  }

  if (comp === 'swiss') {
    return (
      <div
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute top-0 bottom-0 left-[38%] w-px opacity-15"
          style={{ backgroundColor: theme.heading }}
        />
        <div
          className="absolute left-0 right-0 top-[11%] h-px opacity-15"
          style={{ backgroundColor: theme.heading }}
        />
      </div>
    )
  }

  if (comp === 'brutalist') {
    return (
      <div
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute top-[2.5cqw] right-[2.5cqw] w-[4.5cqw] h-[4.5cqw] border-2"
          style={{
            backgroundColor: theme.accentSecondary,
            borderColor: theme.border,
            boxShadow: '3px 3px 0 #111111',
          }}
        />
        <div
          className="absolute bottom-[2.5cqw] left-[2.5cqw] w-[2.2cqw] h-[2.2cqw]"
          style={{ backgroundColor: theme.accentTertiary }}
        />
      </div>
    )
  }

  if (comp === 'glass') {
    return (
      <div
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute -top-[14%] -left-[8%] w-[44%] aspect-square rounded-full blur-xl opacity-75"
          style={{
            background:
              'radial-gradient(circle, rgba(99,102,241,0.48), transparent 68%)',
          }}
        />
        <div
          className="absolute top-[18%] -right-[10%] w-[42%] aspect-square rounded-full blur-xl opacity-70"
          style={{
            background:
              'radial-gradient(circle, rgba(236,72,153,0.42), transparent 68%)',
          }}
        />
        <div
          className="absolute -bottom-[20%] left-[28%] w-[46%] aspect-square rounded-full blur-xl opacity-70"
          style={{
            background:
              'radial-gradient(circle, rgba(14,165,233,0.44), transparent 68%)',
          }}
        />
      </div>
    )
  }

  if (comp === 'corporate') {
    return (
      <div
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute top-0 left-0 right-0 h-[0.65cqw]"
          style={{ backgroundColor: theme.navy }}
        />
        <div
          className="absolute top-[0.65cqw] left-0 right-0 h-[1.5px]"
          style={{ backgroundColor: theme.accent }}
        />
      </div>
    )
  }

  if (comp === 'creative') {
    return (
      <div
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute -bottom-[14%] -right-[7%] w-[28%] aspect-square rounded-full opacity-20"
          style={{ backgroundColor: theme.accent }}
        />
        <div
          className="absolute top-[4.5%] right-[4%] w-[6cqw] h-[1.4cqw] rounded-full opacity-80"
          style={{ backgroundColor: theme.accentSecondary }}
        />
      </div>
    )
  }

  if (comp === 'pastel') {
    return (
      <div
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute -top-[18%] -right-[10%] w-[42%] aspect-square rounded-full blur-xl opacity-65"
          style={{ backgroundColor: '#F5D0D8' }}
        />
        <div
          className="absolute -bottom-[18%] -left-[10%] w-[45%] aspect-square rounded-full blur-xl opacity-70"
          style={{ backgroundColor: '#CBE5D6' }}
        />
      </div>
    )
  }

  return null
}

const CREATIVE_PALETTE = ['#EA580C', '#0D9488', '#4F46E5', '#D97706']
const BRUTALIST_CARD_BG = ['#FFFFFF', '#FEF08A', '#DBEAFE', '#FFE4E6']
const PASTEL_CARD_BG = ['#FDF2F4', '#F2F8F4', '#F4F1FC', '#FEF8EC']

export default function SlideRenderer({ slide, theme = 'swiss-editorial' }) {
  const layout = slide.layout || 'content'
  const points = Array.isArray(slide.content) ? slide.content : []
  const t = getSlideTheme(theme)
  const comp = t.composition

  const titleAlign = slide.formatting?.title?.align
  const subtitleAlign = slide.formatting?.subtitle?.align

  const getTitleStyle = (defaultColor = t.heading, extra = {}) => ({
    fontFamily: t.fontHeading,
    fontWeight: slide.formatting?.title?.bold ? 'bold' : 'normal',
    fontStyle: slide.formatting?.title?.italic ? 'italic' : 'normal',
    color: slide.formatting?.title?.color || defaultColor,
    ...(slide.formatting?.title?.fontSize
      ? { fontSize: `${slide.formatting.title.fontSize}px` }
      : {}),
    ...(titleAlign ? { textAlign: titleAlign } : {}),
    ...extra,
  })

  const getSubtitleStyle = (defaultColor = t.subtitle, extra = {}) => ({
    fontFamily: t.fontBody,
    fontWeight: slide.formatting?.subtitle?.bold ? 'bold' : 'normal',
    fontStyle: slide.formatting?.subtitle?.italic ? 'italic' : 'normal',
    color: slide.formatting?.subtitle?.color || defaultColor,
    ...(slide.formatting?.subtitle?.fontSize
      ? { fontSize: `${slide.formatting.subtitle.fontSize}px` }
      : {}),
    ...(subtitleAlign ? { textAlign: subtitleAlign } : {}),
    ...extra,
  })

  const getPointStyle = (index, defaultColor = t.body, extra = {}) => ({
    fontFamily: t.fontBody,
    fontWeight: slide.formatting?.content?.[index]?.bold ? 'bold' : 'normal',
    fontStyle: slide.formatting?.content?.[index]?.italic ? 'italic' : 'normal',
    color: slide.formatting?.content?.[index]?.color || defaultColor,
    ...(slide.formatting?.content?.[index]?.fontSize
      ? { fontSize: `${slide.formatting.content[index].fontSize}px` }
      : {}),
    ...(slide.formatting?.content?.[index]?.align
      ? { textAlign: slide.formatting.content[index].align }
      : {}),
    ...extra,
  })

  const isStandardContentFallback =
    layout !== 'cover' &&
    layout !== 'content' &&
    layout !== 'cards' &&
    layout !== 'comparison' &&
    layout !== 'quote' &&
    layout !== 'conclusion'

  const stagePadding = 'p-[clamp(1.25rem,5cqw,3.15rem)]'

  // Empty placeholder helper
  const renderEmpty = (message) => (
    <div
      style={{
        borderColor: t.divider,
        backgroundColor: t.surface,
        color: t.muted,
        fontFamily: t.fontBody,
      }}
      className={`border border-dashed px-[2.4cqw] py-[2.8cqw] text-center text-[clamp(0.8rem,1.35cqw,0.925rem)] ${
        comp === 'brutalist' || comp === 'swiss' ? 'rounded-none' : 'rounded-xl'
      }`}
    >
      {message}
    </div>
  )

  return (
    <div
      style={{ fontFamily: t.fontBody }}
      className="relative w-full min-h-full flex flex-col overflow-y-auto"
    >
      <ThemeBackdrop theme={t} />

      <div className="relative z-10 w-full min-h-full flex flex-col">
        {/* ==================== 1. COVER LAYOUT ==================== */}
        {layout === 'cover' && comp === 'corporate' && (
          <div className="w-full min-h-full grid grid-cols-[1.5fr_1fr]">
            <div
              style={{ backgroundColor: t.navy }}
              className="p-[clamp(1.5rem,5.2cqw,3.25rem)] flex flex-col justify-center"
            >
              <span
                style={{ backgroundColor: t.accent }}
                className="w-[5.5cqw] h-[3px] mb-[2cqw]"
                aria-hidden="true"
              />
              <h1
                style={getTitleStyle('#FAF9F5')}
                className="text-[clamp(1.5rem,4.1cqw,2.7rem)] leading-[1.12] tracking-tight break-words"
              >
                {slide.title}
              </h1>
              {slide.subtitle && (
                <h2
                  style={getSubtitleStyle('#CBD5E1')}
                  className="mt-[1.6cqw] text-[clamp(0.88rem,1.75cqw,1.18rem)] leading-[1.45] break-words"
                >
                  {slide.subtitle}
                </h2>
              )}
            </div>
            <div
              style={{ backgroundColor: t.background }}
              className="p-[3.5cqw] flex flex-col justify-between border-l-2"
            >
              <div
                style={{
                  color: t.accent,
                  fontFamily: t.fontMono,
                }}
                className="text-[clamp(0.65rem,1.1cqw,0.75rem)] tracking-[0.2em] uppercase"
              >
                Executive Brief
              </div>
              <div className="my-auto flex flex-col gap-[1.1cqw]">
                <div
                  style={{ backgroundColor: t.navy }}
                  className="w-full h-[0.6cqw]"
                />
                <div
                  style={{ backgroundColor: t.accent }}
                  className="w-[65%] h-[0.4cqw]"
                />
                <div
                  style={{ backgroundColor: t.border }}
                  className="w-[40%] h-[0.3cqw]"
                />
              </div>
              <div
                style={{ color: t.muted, fontFamily: t.fontMono }}
                className="text-[clamp(0.65rem,1cqw,0.72rem)]"
              >
                01 // OVERVIEW
              </div>
            </div>
          </div>
        )}

        {layout === 'cover' && comp === 'swiss' && (
          <div className={`w-full min-h-full ${stagePadding} flex flex-col justify-between`}>
            <div className="flex items-center justify-between">
              <span
                style={{ fontFamily: t.fontMono, color: t.accent }}
                className="text-[clamp(0.68rem,1.1cqw,0.78rem)] font-semibold tracking-[0.18em] uppercase"
              >
                00 // COVER
              </span>
              <span
                style={{ backgroundColor: t.heading }}
                className="w-[2.2cqw] h-[2.2cqw]"
                aria-hidden="true"
              />
            </div>

            <div className="my-auto grid grid-cols-[0.62fr_0.38fr] gap-[3cqw] items-end">
              <div
                style={{ borderColor: t.accent }}
                className="border-l-[0.7cqw] pl-[2.2cqw]"
              >
                <h1
                  style={getTitleStyle()}
                  className="text-[clamp(1.65rem,4.5cqw,2.95rem)] leading-[1.06] tracking-[-0.03em] break-words"
                >
                  {slide.title}
                </h1>
              </div>
              {slide.subtitle && (
                <div
                  style={{ borderColor: t.heading }}
                  className="border-t pt-[1.2cqw]"
                >
                  <h2
                    style={getSubtitleStyle()}
                    className="text-[clamp(0.85rem,1.6cqw,1.1rem)] leading-[1.45] break-words"
                  >
                    {slide.subtitle}
                  </h2>
                </div>
              )}
            </div>

            <div
              style={{ borderColor: t.divider }}
              className="border-t pt-[1.2cqw] flex justify-between text-[clamp(0.65rem,1cqw,0.72rem)]"
            >
              <span style={{ color: t.muted, fontFamily: t.fontMono }}>
                SWISS GRID SYSTEM
              </span>
              <span style={{ color: t.accent, fontFamily: t.fontMono }}>
                EDITION 01
              </span>
            </div>
          </div>
        )}

        {layout === 'cover' && comp === 'brutalist' && (
          <div className={`w-full min-h-full ${stagePadding} flex flex-col justify-center`}>
            <div
              style={{
                backgroundColor: t.surface,
                borderColor: t.border,
                boxShadow: '7px 7px 0 #111111',
              }}
              className="border-[2.5px] p-[3.8cqw] relative"
            >
              <span
                style={{
                  backgroundColor: t.accentSecondary,
                  borderColor: t.border,
                  fontFamily: t.fontMono,
                  color: '#111111',
                }}
                className="inline-block border-2 px-[1.2cqw] py-[0.35cqw] text-[clamp(0.65rem,1.05cqw,0.75rem)] font-semibold uppercase mb-[1.8cqw]"
              >
                Presentation Deck
              </span>
              <h1
                style={getTitleStyle()}
                className="text-[clamp(1.6rem,4.4cqw,2.85rem)] leading-[1.08] tracking-tight break-words"
              >
                {slide.title}
              </h1>
              {slide.subtitle && (
                <h2
                  style={getSubtitleStyle()}
                  className="mt-[1.6cqw] text-[clamp(0.9rem,1.75cqw,1.2rem)] leading-[1.4] break-words"
                >
                  {slide.subtitle}
                </h2>
              )}
            </div>
          </div>
        )}

        {layout === 'cover' && comp === 'luxe' && (
          <div className={`w-full min-h-full ${stagePadding} grid grid-cols-[1.55fr_0.85fr] gap-[3cqw] items-center`}>
            <div className="flex flex-col">
              <div className="flex items-center gap-[1.2cqw] mb-[2cqw]">
                <span
                  style={{ backgroundColor: t.accent }}
                  className="w-[5cqw] h-[2px]"
                  aria-hidden="true"
                />
                <span
                  style={{ color: t.accent, fontFamily: t.fontMono }}
                  className="text-[clamp(0.65rem,1cqw,0.72rem)] tracking-[0.22em] uppercase"
                >
                  Keynote
                </span>
              </div>
              <h1
                style={getTitleStyle()}
                className="text-[clamp(1.6rem,4.4cqw,2.85rem)] leading-[1.12] tracking-tight break-words"
              >
                {slide.title}
              </h1>
              {slide.subtitle && (
                <h2
                  style={getSubtitleStyle()}
                  className="mt-[1.6cqw] text-[clamp(0.9rem,1.75cqw,1.2rem)] leading-[1.48] max-w-[40ch] break-words"
                >
                  {slide.subtitle}
                </h2>
              )}
            </div>

            <div className="flex items-center justify-center" aria-hidden="true">
              <div
                style={{ borderColor: 'rgba(56,189,248,0.28)' }}
                className="w-[18cqw] aspect-square rounded-full border flex items-center justify-center"
              >
                <div
                  style={{
                    borderColor: 'rgba(56,189,248,0.52)',
                    background:
                      'radial-gradient(circle, rgba(56,189,248,0.18), transparent 70%)',
                  }}
                  className="w-[11cqw] aspect-square rounded-full border"
                />
              </div>
            </div>
          </div>
        )}

        {layout === 'cover' && (comp === 'glass' || comp === 'aurora') && (
          <div className={`w-full min-h-full ${stagePadding} flex flex-col justify-center items-center`}>
            <div
              style={{
                backgroundColor: t.surface,
                borderColor: t.border,
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
              }}
              className="w-full max-w-[88%] rounded-2xl border p-[4.5cqw] text-center shadow-[0_20px_50px_rgba(15,23,42,0.12)]"
            >
              <span
                style={{
                  background: t.conclusionBar,
                }}
                className="block mx-auto w-[8cqw] h-[3.5px] rounded-full mb-[2.2cqw]"
                aria-hidden="true"
              />
              <h1
                style={getTitleStyle()}
                className="text-[clamp(1.55rem,4.2cqw,2.75rem)] leading-[1.14] tracking-tight break-words"
              >
                {slide.title}
              </h1>
              {slide.subtitle && (
                <h2
                  style={getSubtitleStyle()}
                  className="mt-[1.5cqw] mx-auto max-w-[42ch] text-[clamp(0.9rem,1.8cqw,1.2rem)] leading-[1.45] break-words"
                >
                  {slide.subtitle}
                </h2>
              )}
            </div>
          </div>
        )}

        {layout === 'cover' && comp === 'creative' && (
          <div className={`w-full min-h-full ${stagePadding} flex flex-col justify-center`}>
            <div className="flex items-center gap-[1cqw] mb-[2cqw]" aria-hidden="true">
              <span
                style={{ backgroundColor: t.accent }}
                className="w-[3.5cqw] h-[1.4cqw] rounded-full"
              />
              <span
                style={{ backgroundColor: t.accentSecondary }}
                className="w-[1.4cqw] h-[1.4cqw] rounded-full"
              />
              <span
                style={{ backgroundColor: t.accentTertiary }}
                className="w-[1.4cqw] h-[1.4cqw] rounded-full"
              />
            </div>
            <h1
              style={getTitleStyle()}
              className="text-[clamp(1.65rem,4.5cqw,2.9rem)] leading-[1.1] tracking-tight max-w-[20ch] break-words"
            >
              {slide.title}
            </h1>
            {slide.subtitle && (
              <div className="mt-[2cqw] inline-flex items-center gap-[1.4cqw] max-w-[46ch]">
                <span
                  style={{ backgroundColor: t.accentSecondary }}
                  className="w-[0.45cqw] self-stretch rounded-full shrink-0"
                  aria-hidden="true"
                />
                <h2
                  style={getSubtitleStyle()}
                  className="w-full text-[clamp(0.9rem,1.8cqw,1.22rem)] leading-[1.45] break-words"
                >
                  {slide.subtitle}
                </h2>
              </div>
            )}
          </div>
        )}

        {layout === 'cover' && comp === 'pastel' && (
          <div className={`w-full min-h-full ${stagePadding} flex flex-col justify-center items-center text-center`}>
            <div
              style={{
                backgroundColor: 'rgba(255,255,255,0.78)',
                borderColor: t.border,
              }}
              className="w-full max-w-[88%] rounded-3xl border px-[4.5cqw] py-[4.8cqw] shadow-[0_14px_40px_rgba(181,101,118,0.08)]"
            >
              <div className="flex justify-center gap-[0.8cqw] mb-[2cqw]" aria-hidden="true">
                <span className="w-[1.2cqw] h-[1.2cqw] rounded-full bg-[#F3C6CF]" />
                <span className="w-[1.2cqw] h-[1.2cqw] rounded-full bg-[#C7DFD1]" />
                <span className="w-[1.2cqw] h-[1.2cqw] rounded-full bg-[#D8CFF0]" />
              </div>
              <h1
                style={getTitleStyle()}
                className="text-[clamp(1.55rem,4.2cqw,2.75rem)] leading-[1.18] tracking-tight break-words"
              >
                {slide.title}
              </h1>
              {slide.subtitle && (
                <h2
                  style={getSubtitleStyle()}
                  className="mt-[1.5cqw] mx-auto max-w-[42ch] text-[clamp(0.9rem,1.75cqw,1.18rem)] leading-[1.5] break-words"
                >
                  {slide.subtitle}
                </h2>
              )}
            </div>
          </div>
        )}

        {/* ==================== 2. CONTENT LAYOUT ==================== */}
        {(layout === 'content' || isStandardContentFallback) &&
          (comp === 'swiss' || comp === 'luxe') && (
            <div className={`my-auto w-full ${stagePadding} grid grid-cols-[0.38fr_0.62fr] gap-[3.5cqw] items-start`}>
              <header className="pr-[1.2cqw]">
                <span
                  style={{
                    backgroundColor: t.accent,
                  }}
                  className={`block mb-[1.4cqw] ${
                    comp === 'swiss' ? 'w-[2.4cqw] h-[2.4cqw]' : 'w-[4.5cqw] h-[2px]'
                  }`}
                  aria-hidden="true"
                />
                <h1
                  style={getTitleStyle()}
                  className="text-[clamp(1.2rem,2.7cqw,1.85rem)] leading-[1.16] tracking-tight break-words"
                >
                  {slide.title}
                </h1>
                {slide.subtitle && (
                  <h2
                    style={getSubtitleStyle()}
                    className="mt-[1cqw] text-[clamp(0.8rem,1.35cqw,0.98rem)] leading-[1.45] break-words"
                  >
                    {slide.subtitle}
                  </h2>
                )}
              </header>

              {points.length > 0 ? (
                <ul className="list-none p-0 m-0 flex flex-col">
                  {points.map((point, index) => {
                    const pointAlign =
                      slide.formatting?.content?.[index]?.align || 'left'
                    return (
                      <li
                        key={index}
                        style={{
                          borderColor: t.divider,
                          ...getPointStyle(index),
                        }}
                        className={`border-t py-[1.25cqw] text-[clamp(0.8rem,1.38cqw,0.98rem)] leading-[1.5] break-words ${
                          pointAlign === 'left'
                            ? 'flex items-baseline gap-[1.3cqw]'
                            : 'block'
                        }`}
                      >
                        <span
                          style={{
                            color: t.accent,
                            fontFamily: t.fontMono,
                          }}
                          className={`text-[0.82em] font-semibold shrink-0 ${
                            pointAlign === 'left' ? '' : 'mr-[0.65em]'
                          }`}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={
                            pointAlign === 'left' ? 'flex-1 min-w-0' : ''
                          }
                        >
                          {point}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              ) : (
                renderEmpty('No content points yet — add content from the editing panel.')
              )}
            </div>
          )}

        {(layout === 'content' || isStandardContentFallback) &&
          comp === 'brutalist' && (
            <div className={`my-auto w-full ${stagePadding} flex flex-col gap-[2cqw]`}>
              <header
                style={{
                  backgroundColor: t.accentSecondary,
                  borderColor: t.border,
                  boxShadow: '4px 4px 0 #111111',
                }}
                className="border-2 px-[2.2cqw] py-[1.5cqw]"
              >
                <h1
                  style={getTitleStyle()}
                  className="text-[clamp(1.2rem,2.8cqw,1.9rem)] leading-[1.15] tracking-tight break-words"
                >
                  {slide.title}
                </h1>
                {slide.subtitle && (
                  <h2
                    style={getSubtitleStyle()}
                    className="mt-[0.5cqw] text-[clamp(0.82rem,1.4cqw,1rem)] leading-[1.4] break-words"
                  >
                    {slide.subtitle}
                  </h2>
                )}
              </header>

              {points.length > 0 ? (
                <ul className="list-none p-0 m-0 flex flex-col gap-[1.1cqw]">
                  {points.map((point, index) => {
                    const pointAlign =
                      slide.formatting?.content?.[index]?.align || 'left'
                    return (
                      <li
                        key={index}
                        style={{
                          backgroundColor: t.surface,
                          borderColor: t.border,
                          boxShadow: '3px 3px 0 #111111',
                          ...getPointStyle(index),
                        }}
                        className={`border-2 px-[1.6cqw] py-[1cqw] text-[clamp(0.8rem,1.35cqw,0.95rem)] leading-[1.45] break-words ${
                          pointAlign === 'left'
                            ? 'flex items-start gap-[1.2cqw]'
                            : 'block'
                        }`}
                      >
                        <span
                          style={{
                            backgroundColor:
                              index % 2 === 0 ? t.accent : t.accentTertiary,
                            color: '#FFFFFF',
                            fontFamily: t.fontMono,
                          }}
                          className={`px-[0.55em] py-[0.1em] text-[0.78em] font-semibold shrink-0 ${
                            pointAlign === 'left' ? 'mt-[0.15em]' : 'mr-[0.6em]'
                          }`}
                        >
                          {index + 1}
                        </span>
                        <span
                          className={
                            pointAlign === 'left' ? 'flex-1 min-w-0' : ''
                          }
                        >
                          {point}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              ) : (
                renderEmpty('No content points yet — add content from the editing panel.')
              )}
            </div>
          )}

        {(layout === 'content' || isStandardContentFallback) &&
          comp !== 'swiss' &&
          comp !== 'luxe' &&
          comp !== 'brutalist' && (
            <div className={`my-auto w-full ${stagePadding} flex flex-col`}>
              <header
                style={{
                  borderColor: t.divider,
                  ...(comp === 'glass' || comp === 'aurora'
                    ? {
                        backgroundColor: t.surface,
                        borderColor: t.border,
                        backdropFilter: 'blur(12px)',
                      }
                    : {}),
                }}
                className={`mb-[2cqw] ${
                  comp === 'glass' || comp === 'aurora'
                    ? 'rounded-xl border px-[2.2cqw] py-[1.6cqw]'
                    : 'border-b pb-[1.6cqw]'
                }`}
              >
                <h1
                  style={getTitleStyle()}
                  className="text-[clamp(1.25rem,3cqw,2rem)] leading-[1.2] tracking-tight break-words"
                >
                  {slide.title}
                </h1>
                {slide.subtitle && (
                  <h2
                    style={getSubtitleStyle()}
                    className="mt-[0.6cqw] text-[clamp(0.85rem,1.45cqw,1.05rem)] leading-[1.45] break-words"
                  >
                    {slide.subtitle}
                  </h2>
                )}
              </header>

              {points.length > 0 ? (
                <ul className="list-none p-0 m-0 flex flex-col gap-[1.15cqw]">
                  {points.map((point, index) => {
                    const pointAlign =
                      slide.formatting?.content?.[index]?.align || 'left'
                    const dotColor =
                      comp === 'creative'
                        ? CREATIVE_PALETTE[index % CREATIVE_PALETTE.length]
                        : t.accent

                    const rowSurface =
                      comp === 'glass' || comp === 'aurora'
                        ? {
                            backgroundColor: t.surface,
                            borderColor: t.border,
                            backdropFilter: 'blur(12px)',
                          }
                        : comp === 'pastel'
                        ? {
                            backgroundColor: 'rgba(255,255,255,0.85)',
                            borderColor: t.border,
                            boxShadow: '0 4px 16px rgba(181,101,118,0.06)',
                          }
                        : comp === 'creative'
                        ? {
                            backgroundColor: t.surface,
                            borderColor: t.border,
                          }
                        : {}

                    return (
                      <li
                        key={index}
                        style={{
                          ...rowSurface,
                          ...getPointStyle(index),
                        }}
                        className={`text-[clamp(0.8rem,1.4cqw,0.98rem)] leading-[1.5] break-words ${
                          comp === 'corporate'
                            ? 'py-[0.75cqw] border-b'
                            : 'rounded-xl border px-[1.8cqw] py-[1.1cqw]'
                        } ${
                          pointAlign === 'left'
                            ? 'flex items-start gap-[1.25cqw]'
                            : 'block'
                        }`}
                      >
                        {comp === 'creative' || comp === 'corporate' ? (
                          <span
                            style={{
                              backgroundColor:
                                comp === 'creative' ? dotColor : 'transparent',
                              color:
                                comp === 'creative' ? '#FFFFFF' : t.accent,
                              fontFamily: t.fontMono,
                            }}
                            className={`text-[0.78em] font-semibold shrink-0 ${
                              comp === 'creative'
                                ? 'px-[0.55em] py-[0.12em] rounded-full'
                                : ''
                            } ${
                              pointAlign === 'left'
                                ? 'mt-[0.18em]'
                                : 'mr-[0.65em]'
                            }`}
                          >
                            {String(index + 1).padStart(2, '0')}
                          </span>
                        ) : (
                          <span
                            style={{ backgroundColor: dotColor }}
                            className={
                              pointAlign === 'left'
                                ? 'w-[0.45em] h-[0.45em] rounded-full mt-[0.58em] shrink-0'
                                : 'inline-block w-[0.45em] h-[0.45em] rounded-full mr-[0.6em] align-[0.16em]'
                            }
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={
                            pointAlign === 'left' ? 'flex-1 min-w-0' : ''
                          }
                        >
                          {point}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              ) : (
                renderEmpty('No content points yet — add content from the editing panel.')
              )}
            </div>
          )}

        {/* ==================== 3. CARDS LAYOUT ==================== */}
        {layout === 'cards' && (
          <div className={`my-auto w-full ${stagePadding} flex flex-col`}>
            <header className="mb-[2.2cqw]">
              <h1
                style={getTitleStyle()}
                className="text-[clamp(1.25rem,3cqw,2rem)] leading-[1.18] tracking-tight break-words"
              >
                {slide.title}
              </h1>
              {slide.subtitle && (
                <h2
                  style={getSubtitleStyle()}
                  className="mt-[0.6cqw] text-[clamp(0.85rem,1.45cqw,1.05rem)] leading-[1.45] break-words"
                >
                  {slide.subtitle}
                </h2>
              )}
            </header>

            {points.length > 0 ? (
              <ul
                className={`list-none p-0 m-0 grid ${
                  points.length === 1
                    ? 'grid-cols-1'
                    : 'grid-cols-1 sm:grid-cols-2'
                } ${comp === 'swiss' ? 'gap-0 border-t border-l' : 'gap-[1.5cqw]'}`}
                style={comp === 'swiss' ? { borderColor: t.heading } : undefined}
              >
                {points.map((info, index) => {
                  const cardAccent =
                    comp === 'creative'
                      ? CREATIVE_PALETTE[index % CREATIVE_PALETTE.length]
                      : t.accent

                  const cardStyle =
                    comp === 'swiss'
                      ? {
                          borderColor: t.heading,
                          backgroundColor: index % 2 === 1 ? t.surfaceAlt : t.surface,
                        }
                      : comp === 'brutalist'
                      ? {
                          backgroundColor:
                            BRUTALIST_CARD_BG[index % BRUTALIST_CARD_BG.length],
                          borderColor: t.border,
                          boxShadow: '4px 4px 0 #111111',
                        }
                      : comp === 'pastel'
                      ? {
                          backgroundColor:
                            PASTEL_CARD_BG[index % PASTEL_CARD_BG.length],
                          borderColor: t.border,
                          boxShadow: '0 6px 18px rgba(45,34,38,0.05)',
                        }
                      : comp === 'glass' || comp === 'aurora'
                      ? {
                          backgroundColor: t.surface,
                          borderColor: t.border,
                          backdropFilter: 'blur(14px)',
                          WebkitBackdropFilter: 'blur(14px)',
                        }
                      : comp === 'luxe'
                      ? {
                          backgroundColor: t.surface,
                          borderColor: t.border,
                          boxShadow: 'inset 0 2px 0 rgba(56,189,248,0.45)',
                        }
                      : comp === 'corporate'
                      ? {
                          backgroundColor: t.surface,
                          borderColor: t.border,
                          borderTopColor: t.navy,
                        }
                      : {
                          backgroundColor: t.surface,
                          borderColor: t.border,
                          borderTopColor: cardAccent,
                        }

                  const cardClass =
                    comp === 'swiss'
                      ? 'border-r border-b p-[2cqw]'
                      : comp === 'brutalist'
                      ? 'border-2 p-[1.9cqw]'
                      : comp === 'corporate'
                      ? 'rounded-sm border border-t-[3.5px] p-[1.9cqw]'
                      : comp === 'creative'
                      ? 'rounded-2xl border border-t-[3.5px] p-[1.9cqw]'
                      : comp === 'pastel'
                      ? 'rounded-2xl border p-[2cqw]'
                      : 'rounded-xl border p-[2cqw]'

                  return (
                    <li
                      key={index}
                      style={{
                        ...cardStyle,
                        ...getPointStyle(index),
                      }}
                      className={`${cardClass} text-[clamp(0.8rem,1.35cqw,0.95rem)] leading-[1.48] break-words`}
                    >
                      <span
                        style={{
                          color:
                            comp === 'brutalist' ? '#111111' : cardAccent,
                          fontFamily: t.fontMono,
                        }}
                        className="block text-[0.75em] font-semibold mb-[0.55cqw]"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {info}
                    </li>
                  )
                })}
              </ul>
            ) : (
              renderEmpty('No cards yet — add content points from the editing panel.')
            )}
          </div>
        )}

        {/* ==================== 4. COMPARISON LAYOUT ==================== */}
        {layout === 'comparison' && (
          <div className={`my-auto w-full ${stagePadding} flex flex-col`}>
            <header className="mb-[2.1cqw]">
              <h1
                style={getTitleStyle()}
                className="text-[clamp(1.25rem,3cqw,2rem)] leading-[1.18] tracking-tight break-words"
              >
                {slide.title}
              </h1>
              {slide.subtitle && (
                <h2
                  style={getSubtitleStyle()}
                  className="mt-[0.6cqw] text-[clamp(0.85rem,1.45cqw,1.05rem)] leading-[1.45] break-words"
                >
                  {slide.subtitle}
                </h2>
              )}
            </header>

            {points.length > 0 ? (
              <ul className="list-none p-0 m-0 flex flex-col gap-[1.15cqw]">
                {points.map((info, index) => {
                  const hasSplit =
                    typeof info === 'string' && info.includes('|')
                  const [leftPart, ...restParts] = hasSplit
                    ? info.split('|')
                    : [info]
                  const rightPart = restParts.join('|').trim()
                  const pointStyle = getPointStyle(index)
                  const hasCustomColor = Boolean(
                    slide.formatting?.content?.[index]?.color
                  )

                  const cellRadius =
                    comp === 'swiss' || comp === 'brutalist'
                      ? 'rounded-none'
                      : comp === 'corporate'
                      ? 'rounded-sm'
                      : 'rounded-xl'

                  const leftCellStyle = {
                    backgroundColor: t.surface,
                    borderColor: t.border,
                    color: hasCustomColor ? pointStyle.color : t.subtitle,
                    ...(comp === 'brutalist'
                      ? { boxShadow: '3px 3px 0 #111111' }
                      : {}),
                    ...(comp === 'glass' || comp === 'aurora'
                      ? { backdropFilter: 'blur(12px)' }
                      : {}),
                  }

                  const rightCellStyle = {
                    backgroundColor: t.surfaceAlt,
                    borderColor: t.surfaceAltBorder,
                    color: hasCustomColor ? pointStyle.color : t.heading,
                    ...(comp === 'brutalist'
                      ? { boxShadow: '3px 3px 0 #111111' }
                      : {}),
                    ...(comp === 'glass' || comp === 'aurora'
                      ? { backdropFilter: 'blur(12px)' }
                      : {}),
                  }

                  return (
                    <li
                      key={index}
                      style={
                        hasSplit
                          ? pointStyle
                          : { ...leftCellStyle, ...pointStyle }
                      }
                      className={`text-[clamp(0.8rem,1.34cqw,0.94rem)] leading-[1.45] break-words ${
                        hasSplit
                          ? 'grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-[1cqw] items-stretch'
                          : `${cellRadius} border px-[1.8cqw] py-[1.15cqw]`
                      }`}
                    >
                      {hasSplit ? (
                        <>
                          <div
                            style={leftCellStyle}
                            className={`${cellRadius} ${
                              comp === 'brutalist' ? 'border-2' : 'border'
                            } px-[1.7cqw] py-[1.1cqw]`}
                          >
                            {leftPart.trim()}
                          </div>
                          <div
                            className="hidden sm:flex items-center justify-center"
                            aria-hidden="true"
                          >
                            <span
                              style={{
                                backgroundColor:
                                  comp === 'brutalist' ? '#111111' : t.accent,
                                color:
                                  comp === 'luxe' || comp === 'aurora'
                                    ? '#070B14'
                                    : '#FFFFFF',
                                fontFamily: t.fontMono,
                              }}
                              className={`text-[0.65em] font-bold px-[0.55em] py-[0.2em] ${
                                comp === 'brutalist' || comp === 'swiss'
                                  ? 'rounded-none'
                                  : 'rounded-full'
                              }`}
                            >
                              VS
                            </span>
                          </div>
                          <div
                            style={rightCellStyle}
                            className={`${cellRadius} ${
                              comp === 'brutalist' ? 'border-2' : 'border'
                            } px-[1.7cqw] py-[1.1cqw]`}
                          >
                            {rightPart}
                          </div>
                        </>
                      ) : (
                        info
                      )}
                    </li>
                  )
                })}
              </ul>
            ) : (
              renderEmpty('No comparison rows yet — add points using “Left | Right”.')
            )}
          </div>
        )}

        {/* ==================== 5. QUOTE LAYOUT ==================== */}
        {layout === 'quote' && comp === 'corporate' && (
          <div
            style={{ backgroundColor: t.navy }}
            className={`w-full min-h-full ${stagePadding} flex flex-col justify-center`}
          >
            <div
              style={{ borderColor: t.accent }}
              className="border-l-[3px] pl-[3cqw] max-w-[92%]"
            >
              <span
                style={{ color: t.accent, fontFamily: t.fontHeading }}
                className="block text-[clamp(2.2rem,5cqw,3.5rem)] leading-[0.8] mb-[1cqw]"
                aria-hidden="true"
              >
                “
              </span>
              {points.length > 0 && (
                <ul className="list-none p-0 m-0 space-y-[1.2cqw]">
                  {points.map((info, index) => (
                    <li
                      key={index}
                      style={getPointStyle(index, '#FAF9F5', {
                        fontFamily: t.fontHeading,
                      })}
                      className="text-[clamp(1.15rem,2.5cqw,1.72rem)] leading-[1.4] break-words"
                    >
                      {info}
                    </li>
                  ))}
                </ul>
              )}
              <div className={points.length > 0 ? 'mt-[2.5cqw]' : ''}>
                <h1
                  style={getTitleStyle('#FAF9F5', { fontFamily: t.fontBody })}
                  className="text-[clamp(0.9rem,1.5cqw,1.1rem)] font-semibold break-words"
                >
                  {slide.title}
                </h1>
                {slide.subtitle && (
                  <h2
                    style={getSubtitleStyle('#CBD5E1')}
                    className="mt-[0.3cqw] text-[clamp(0.8rem,1.25cqw,0.92rem)] break-words"
                  >
                    {slide.subtitle}
                  </h2>
                )}
              </div>
            </div>
          </div>
        )}

        {layout === 'quote' && comp === 'brutalist' && (
          <div className={`my-auto w-full ${stagePadding} flex flex-col justify-center`}>
            <div
              style={{
                backgroundColor: t.accentSecondary,
                borderColor: t.border,
                boxShadow: '7px 7px 0 #111111',
              }}
              className="border-[2.5px] p-[3.5cqw]"
            >
              {points.length > 0 && (
                <ul className="list-none p-0 m-0 space-y-[1.2cqw]">
                  {points.map((info, index) => (
                    <li
                      key={index}
                      style={getPointStyle(index, '#111111', {
                        fontFamily: t.fontHeading,
                      })}
                      className="text-[clamp(1.15rem,2.45cqw,1.68rem)] leading-[1.35] break-words"
                    >
                      “{info}”
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-[2.2cqw] inline-block bg-[#111111] px-[1.6cqw] py-[0.8cqw]">
                <h1
                  style={getTitleStyle('#FFFDF5', { fontFamily: t.fontMono })}
                  className="text-[clamp(0.85rem,1.4cqw,1rem)] break-words"
                >
                  {slide.title}
                </h1>
                {slide.subtitle && (
                  <h2
                    style={getSubtitleStyle('#FDE047')}
                    className="mt-[0.25cqw] text-[clamp(0.75rem,1.15cqw,0.85rem)] break-words"
                  >
                    {slide.subtitle}
                  </h2>
                )}
              </div>
            </div>
          </div>
        )}

        {layout === 'quote' && comp !== 'corporate' && comp !== 'brutalist' && (
          <div className={`my-auto w-full ${stagePadding} flex flex-col justify-center`}>
            <div
              style={{
                ...(comp === 'glass' || comp === 'aurora' || comp === 'pastel'
                  ? {
                      backgroundColor:
                        comp === 'pastel' ? 'rgba(255,255,255,0.84)' : t.surface,
                      borderColor: t.border,
                      backdropFilter: 'blur(14px)',
                      WebkitBackdropFilter: 'blur(14px)',
                    }
                  : { borderColor: t.accent }),
              }}
              className={
                comp === 'glass' || comp === 'aurora' || comp === 'pastel'
                  ? 'rounded-2xl border p-[4cqw] shadow-[0_14px_40px_rgba(15,23,42,0.08)]'
                  : comp === 'luxe'
                  ? 'text-center mx-auto max-w-[88%] py-[1cqw]'
                  : 'w-full border-l-[3px] pl-[3cqw] py-[0.5cqw] max-w-[94%]'
              }
            >
              <span
                style={{ color: t.accent, fontFamily: t.fontHeading }}
                className={`block text-[clamp(2rem,4.6cqw,3.3rem)] leading-[0.8] opacity-55 select-none mb-[1cqw] ${
                  comp === 'luxe' ? 'mx-auto' : ''
                }`}
                aria-hidden="true"
              >
                “
              </span>

              {points.length > 0 && (
                <ul className="list-none p-0 m-0 space-y-[1.2cqw]">
                  {points.map((info, index) => (
                    <li
                      key={index}
                      style={getPointStyle(index, t.heading, {
                        fontFamily: t.fontHeading,
                      })}
                      className="text-[clamp(1.1rem,2.45cqw,1.68rem)] leading-[1.42] break-words"
                    >
                      {info}
                    </li>
                  ))}
                </ul>
              )}

              <div
                style={
                  comp === 'luxe'
                    ? { borderColor: t.divider }
                    : undefined
                }
                className={`${points.length > 0 ? 'mt-[2.4cqw]' : ''} ${
                  comp === 'luxe' ? 'pt-[1.8cqw] border-t' : ''
                }`}
              >
                <h1
                  style={getTitleStyle(t.heading, { fontFamily: t.fontBody })}
                  className="text-[clamp(0.9rem,1.55cqw,1.1rem)] leading-[1.35] break-words"
                >
                  {slide.title}
                </h1>
                {slide.subtitle && (
                  <h2
                    style={getSubtitleStyle()}
                    className="mt-[0.35cqw] text-[clamp(0.8rem,1.3cqw,0.925rem)] leading-[1.4] break-words"
                  >
                    {slide.subtitle}
                  </h2>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==================== 6. CONCLUSION LAYOUT ==================== */}
        {layout === 'conclusion' && comp === 'corporate' && (
          <div className="w-full min-h-full grid grid-cols-[0.44fr_0.56fr]">
            <div
              style={{ backgroundColor: t.navy }}
              className="p-[clamp(1.35rem,4.2cqw,2.8rem)] flex flex-col justify-center"
            >
              <span
                style={{ backgroundColor: t.accent }}
                className="w-[4.5cqw] h-[3px] mb-[1.8cqw]"
                aria-hidden="true"
              />
              <h1
                style={getTitleStyle('#FAF9F5')}
                className="text-[clamp(1.25rem,2.8cqw,1.9rem)] leading-[1.15] tracking-tight break-words"
              >
                {slide.title}
              </h1>
              {slide.subtitle && (
                <h2
                  style={getSubtitleStyle('#CBD5E1')}
                  className="mt-[1cqw] text-[clamp(0.8rem,1.35cqw,0.98rem)] leading-[1.45] break-words"
                >
                  {slide.subtitle}
                </h2>
              )}
            </div>
            <div className="p-[clamp(1.35rem,4.2cqw,2.8rem)] flex flex-col justify-center">
              {points.length > 0 ? (
                <ul className="list-none p-0 m-0 flex flex-col gap-[1.15cqw]">
                  {points.map((info, index) => {
                    const pointAlign =
                      slide.formatting?.content?.[index]?.align || 'left'
                    return (
                      <li
                        key={index}
                        style={{
                          borderColor: t.divider,
                          ...getPointStyle(index),
                        }}
                        className={`border-b pb-[0.9cqw] text-[clamp(0.78rem,1.32cqw,0.94rem)] leading-[1.48] break-words ${
                          pointAlign === 'left'
                            ? 'flex items-start gap-[1.1cqw]'
                            : 'block'
                        }`}
                      >
                        <span
                          style={{ backgroundColor: t.accent }}
                          className={
                            pointAlign === 'left'
                              ? 'w-[0.45em] h-[0.45em] mt-[0.55em] shrink-0'
                              : 'inline-block w-[0.45em] h-[0.45em] mr-[0.6em] align-[0.16em]'
                          }
                          aria-hidden="true"
                        />
                        <span
                          className={
                            pointAlign === 'left' ? 'flex-1 min-w-0' : ''
                          }
                        >
                          {info}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              ) : (
                renderEmpty('No closing takeaways yet — add points from the editing panel.')
              )}
            </div>
          </div>
        )}

        {layout === 'conclusion' && comp === 'brutalist' && (
          <div className={`my-auto w-full ${stagePadding} flex flex-col gap-[2cqw]`}>
            <header
              style={{
                backgroundColor: '#111111',
                borderColor: t.border,
                boxShadow: '5px 5px 0 #FACC15',
              }}
              className="border-2 px-[2.4cqw] py-[1.8cqw]"
            >
              <h1
                style={getTitleStyle('#FFFDF5')}
                className="text-[clamp(1.25rem,2.9cqw,1.95rem)] leading-[1.15] break-words"
              >
                {slide.title}
              </h1>
              {slide.subtitle && (
                <h2
                  style={getSubtitleStyle('#FDE047')}
                  className="mt-[0.5cqw] text-[clamp(0.82rem,1.38cqw,0.98rem)] break-words"
                >
                  {slide.subtitle}
                </h2>
              )}
            </header>

            {points.length > 0 ? (
              <ul className="list-none p-0 m-0 grid grid-cols-1 sm:grid-cols-2 gap-[1.2cqw]">
                {points.map((info, index) => (
                  <li
                    key={index}
                    style={{
                      backgroundColor: t.surface,
                      borderColor: t.border,
                      boxShadow: '3px 3px 0 #111111',
                      ...getPointStyle(index),
                    }}
                    className="border-2 px-[1.6cqw] py-[1.2cqw] text-[clamp(0.78rem,1.3cqw,0.92rem)] leading-[1.45] break-words"
                  >
                    {info}
                  </li>
                ))}
              </ul>
            ) : (
              renderEmpty('No closing takeaways yet — add points from the editing panel.')
            )}
          </div>
        )}

        {layout === 'conclusion' && comp !== 'corporate' && comp !== 'brutalist' && (
          <div className={`my-auto w-full ${stagePadding} flex flex-col`}>
            <span
              style={{ background: t.conclusionBar }}
              className="w-full h-[3.5px] rounded-full mb-[2cqw]"
              aria-hidden="true"
            />
            <header className="mb-[2cqw]">
              <h1
                style={getTitleStyle()}
                className="text-[clamp(1.25rem,3cqw,2rem)] leading-[1.2] tracking-tight break-words"
              >
                {slide.title}
              </h1>
              {slide.subtitle && (
                <h2
                  style={getSubtitleStyle()}
                  className="mt-[0.6cqw] text-[clamp(0.85rem,1.45cqw,1.05rem)] leading-[1.45] break-words"
                >
                  {slide.subtitle}
                </h2>
              )}
            </header>

            {points.length > 0 ? (
              <ul
                className={`list-none p-0 m-0 grid gap-[1.15cqw] ${
                  comp === 'luxe' || comp === 'pastel'
                    ? 'grid-cols-1 sm:grid-cols-2'
                    : 'grid-cols-1'
                }`}
              >
                {points.map((info, index) => {
                  const pointAlign =
                    slide.formatting?.content?.[index]?.align || 'left'
                  const markerColor =
                    comp === 'creative'
                      ? CREATIVE_PALETTE[index % CREATIVE_PALETTE.length]
                      : t.accent

                  return (
                    <li
                      key={index}
                      style={{
                        backgroundColor:
                          comp === 'pastel'
                            ? PASTEL_CARD_BG[index % PASTEL_CARD_BG.length]
                            : t.surface,
                        borderColor: t.border,
                        ...(comp === 'glass' || comp === 'aurora'
                          ? { backdropFilter: 'blur(12px)' }
                          : {}),
                        ...getPointStyle(index),
                      }}
                      className={`${
                        comp === 'swiss' ? 'rounded-none' : 'rounded-xl'
                      } border px-[1.8cqw] py-[1.2cqw] text-[clamp(0.8rem,1.36cqw,0.95rem)] leading-[1.48] break-words ${
                        pointAlign === 'left'
                          ? 'flex items-start gap-[1.2cqw]'
                          : 'block'
                      }`}
                    >
                      <span
                        style={{ backgroundColor: markerColor }}
                        className={
                          pointAlign === 'left'
                            ? 'w-[0.45em] h-[0.45em] rounded-[2px] mt-[0.55em] shrink-0'
                            : 'inline-block w-[0.45em] h-[0.45em] rounded-[2px] mr-[0.6em] align-[0.16em]'
                        }
                        aria-hidden="true"
                      />
                      <span
                        className={
                          pointAlign === 'left' ? 'flex-1 min-w-0' : ''
                        }
                      >
                        {info}
                      </span>
                    </li>
                  )
                })}
              </ul>
            ) : (
              renderEmpty('No closing takeaways yet — add points from the editing panel.')
            )}
          </div>
        )}
      </div>
    </div>
  )
}
