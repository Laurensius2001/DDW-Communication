import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { ShowcaseMediaItem } from '@/lib/showcase-data'

interface DetailLightboxModalProps {
  title: string
  frames: ShowcaseMediaItem[]
  activeIndex: number | null
  onClose: () => void
  onChangeIndex: (index: number) => void
}

export function DetailLightboxModal({
  title,
  frames,
  activeIndex,
  onClose,
  onChangeIndex,
}: DetailLightboxModalProps) {
  const swipeStartRef = useRef<number | null>(null)
  const totalFrames = frames.length

  const stepLightbox = (delta: number) => {
    if (activeIndex === null || totalFrames <= 1) return
    onChangeIndex((activeIndex + delta + totalFrames) % totalFrames)
  }

  useEffect(() => {
    if (activeIndex === null) return

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        onChangeIndex((activeIndex + 1 + totalFrames) % totalFrames)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        onChangeIndex((activeIndex - 1 + totalFrames) % totalFrames)
      }
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [activeIndex, totalFrames, onClose, onChangeIndex])

  if (activeIndex === null || !frames[activeIndex]) {
    return null
  }

  const currentFrame = frames[activeIndex]

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} — ${currentFrame.title}`}
      onClick={onClose}
      onPointerDown={(e) => {
        swipeStartRef.current = e.clientX
      }}
      onPointerUp={(e) => {
        if (swipeStartRef.current === null || totalFrames <= 1) return
        const diffX = swipeStartRef.current - e.clientX
        swipeStartRef.current = null
        if (Math.abs(diffX) > 45) {
          stepLightbox(diffX > 0 ? 1 : -1)
        }
      }}
      className="fixed inset-0 z-[90] flex select-none flex-col justify-between bg-ddw-charcoal/96 p-4 text-ddw-ivory backdrop-blur-md sm:p-8"
    >
      {/* Top Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex items-center justify-between gap-4 border-b border-ddw-ivory/12 pb-3"
      >
        <div className="flex min-w-0 items-baseline gap-3">
          <span className="truncate text-xs font-extrabold tracking-[0.14em] uppercase sm:text-sm">
            {currentFrame.title}
          </span>
          <span className="shrink-0 font-mono text-[11px] text-ddw-champagne-soft">
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(totalFrames).padStart(2, '0')}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="shrink-0 cursor-pointer border border-ddw-ivory/25 px-3 py-1 text-[11px] font-bold tracking-[0.2em] uppercase transition-colors hover:border-ddw-ivory hover:bg-ddw-ivory hover:text-ddw-charcoal"
        >
          &#10005; Close
        </button>
      </div>

      {/* Center Slide Viewport + Prev/Next Controls */}
      <div className="relative flex min-h-0 flex-1 items-center justify-between gap-2 py-4 sm:gap-6">
        {totalFrames > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              stepLightbox(-1)
            }}
            aria-label="Previous slide"
            className="z-10 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-ddw-ivory/25 bg-ddw-charcoal/70 text-sm transition-colors hover:bg-ddw-ivory hover:text-ddw-charcoal sm:h-12 sm:w-12 sm:text-lg"
          >
            &larr;
          </button>
        )}

        <div
          onClick={(e) => e.stopPropagation()}
          className="flex h-full min-w-0 flex-1 flex-col items-center justify-center gap-3 overflow-hidden"
        >
          <img
            key={`lb-img-${activeIndex}-${currentFrame.photo}`}
            src={currentFrame.photo}
            alt={currentFrame.title}
            className="max-h-[64vh] w-auto max-w-full object-contain shadow-2xl sm:max-h-[70vh]"
          />
          <p className="max-w-2xl text-center font-[family-name:var(--font-body)] text-[12px] text-ddw-stone">
            {currentFrame.caption}
          </p>
        </div>

        {totalFrames > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              stepLightbox(1)
            }}
            aria-label="Next slide"
            className="z-10 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-ddw-ivory/25 bg-ddw-charcoal/70 text-sm transition-colors hover:bg-ddw-ivory hover:text-ddw-charcoal sm:h-12 sm:w-12 sm:text-lg"
          >
            &rarr;
          </button>
        )}
      </div>

      {/* Bottom Thumbnail Slider Strip */}
      {totalFrames > 1 && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="no-scrollbar flex items-center justify-center gap-2 overflow-x-auto border-t border-ddw-ivory/12 pt-3"
        >
          {frames.map((frame, fIdx) => (
            <button
              key={`lb-thumb-${fIdx}`}
              type="button"
              onClick={() => onChangeIndex(fIdx)}
              aria-label={`Slide ${fIdx + 1}: ${frame.title}`}
              className={`relative aspect-[16/10] w-14 shrink-0 cursor-pointer overflow-hidden transition-all sm:w-16 ${
                activeIndex === fIdx
                  ? 'scale-105 opacity-100 ring-2 ring-ddw-champagne ring-offset-2 ring-offset-ddw-charcoal'
                  : 'opacity-40 hover:opacity-85'
              }`}
            >
              <img
                src={frame.photo}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>,
    document.body,
  )
}
