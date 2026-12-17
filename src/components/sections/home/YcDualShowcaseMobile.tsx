import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import { LazyImage } from '@/components/common/LazyImage'
import {
  MOBILE_SHOWCASE_SLIDES,
  type MobileShowcaseCaption,
} from '@/components/sections/home/mobile-showcase-data'
import { cn } from '@/lib/utils'

const BASE_SLIDES = MOBILE_SHOWCASE_SLIDES
const COUNT = BASE_SLIDES.length
// 3 seamless copies so swiping left or right loops infinitely (1,2,3,4,1,2,3,4...)
// with neighbor photos always peeking on both edges
const LOOP_SLIDES = [...BASE_SLIDES, ...BASE_SLIDES, ...BASE_SLIDES]
const MIDDLE_START = COUNT

interface YcDualShowcaseMobileProps {
  onActiveCaptionChange?: (caption: MobileShowcaseCaption) => void
}

export function YcDualShowcaseMobile({
  onActiveCaptionChange,
}: YcDualShowcaseMobileProps) {
  const outerRef = useRef<HTMLDivElement | null>(null)
  const scrollerRef = useRef<HTMLDivElement | null>(null)
  const slideRefs = useRef<(HTMLDivElement | null)[]>([])
  const settleTimerRef = useRef<number | null>(null)
  const isTeleportingRef = useRef(false)
  const [activeLogical, setActiveLogical] = useState(0)

  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start 98%', 'center 62%'],
  })

  // Silky scroll-linked rise, bloom & fade so photos glide organically into focus on mobile scroll
  const revealY = useTransform(scrollYProgress, [0, 1], [48, 0])
  const revealScale = useTransform(scrollYProgress, [0, 1], [0.92, 1])
  const revealOpacity = useTransform(scrollYProgress, [0, 1], [0.15, 1])

  const getCenterScrollLeft = (virtualIdx: number) => {
    const scroller = scrollerRef.current
    const el = slideRefs.current[virtualIdx]
    if (!scroller || !el) return 0
    return Math.max(0, el.offsetLeft - (scroller.clientWidth - el.clientWidth) / 2)
  }

  // Mount centered on the middle copy's first slide (PROJECTS) so both left & right peeks appear immediately
  useEffect(() => {
    const scroller = scrollerRef.current
    if (!scroller) return
    scroller.scrollLeft = getCenterScrollLeft(MIDDLE_START)

    return () => {
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current)
      }
    }
  }, [])

  const scrollToVirtual = (virtualIdx: number) => {
    const scroller = scrollerRef.current
    if (!scroller) return
    scroller.scrollTo({
      left: getCenterScrollLeft(virtualIdx),
      behavior: 'smooth',
    })
  }

  const findClosestVirtualIndex = () => {
    const scroller = scrollerRef.current
    if (!scroller) return MIDDLE_START

    const viewportCenter = scroller.scrollLeft + scroller.clientWidth * 0.5
    let closestIdx = MIDDLE_START
    let closestDist = Number.POSITIVE_INFINITY

    for (let idx = 0; idx < LOOP_SLIDES.length; idx++) {
      const el = slideRefs.current[idx]
      if (!el) continue
      const elCenter = el.offsetLeft + el.clientWidth * 0.5
      const dist = Math.abs(elCenter - viewportCenter)
      if (dist < closestDist) {
        closestDist = dist
        closestIdx = idx
      }
    }

    return closestIdx
  }

  // Silently re-center into the middle copy once swipe settles so looping stays infinite in both directions
  const recenterIfNeeded = (virtualIdx: number) => {
    const scroller = scrollerRef.current
    if (!scroller) return

    if (virtualIdx < COUNT || virtualIdx >= COUNT * 2) {
      const logical = ((virtualIdx % COUNT) + COUNT) % COUNT
      const equivalentMiddleIdx = MIDDLE_START + logical
      const currentEl = slideRefs.current[virtualIdx]
      const targetEl = slideRefs.current[equivalentMiddleIdx]
      if (!currentEl || !targetEl) return

      isTeleportingRef.current = true
      const delta = targetEl.offsetLeft - currentEl.offsetLeft
      scroller.scrollLeft += delta
      requestAnimationFrame(() => {
        isTeleportingRef.current = false
      })
    }
  }

  const handleScroll = () => {
    if (isTeleportingRef.current) return

    const closestVirtual = findClosestVirtualIndex()
    const logical = ((closestVirtual % COUNT) + COUNT) % COUNT
    if (logical !== activeLogical) {
      setActiveLogical(logical)
      const next = BASE_SLIDES[logical]
      onActiveCaptionChange?.({ lead: next.lead, summary: next.summary })
    }

    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current)
    }
    settleTimerRef.current = window.setTimeout(() => {
      const settledVirtual = findClosestVirtualIndex()
      recenterIfNeeded(settledVirtual)
    }, 110)
  }

  return (
    <div ref={outerRef} className="lg:hidden">
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                y: revealY,
                scale: revealScale,
                opacity: revealOpacity,
              }
        }
        className="transform-gpu will-change-transform"
      >
        {/* Infinite Manual-Swipe Carousel with Constant Left & Right Peeks */}
        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          className="flex snap-x snap-mandatory items-center gap-3 overflow-x-auto overscroll-x-contain px-[10vw] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {LOOP_SLIDES.map((slide, virtualIdx) => {
            const logicalIdx = virtualIdx % COUNT
            const isActive = logicalIdx === activeLogical

            return (
              <div
                key={`${slide.id}-${virtualIdx}`}
                ref={(node) => {
                  slideRefs.current[virtualIdx] = node
                }}
                className="w-[80vw] shrink-0 snap-center"
              >
                <Link
                  to={slide.href}
                  onClick={(e) => {
                    if (!isActive) {
                      e.preventDefault()
                      scrollToVirtual(virtualIdx)
                    }
                  }}
                  className={cn(
                    'group relative block w-full overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    isActive
                      ? 'scale-100 opacity-100'
                      : 'scale-[0.94] opacity-65',
                  )}
                >
                  <LazyImage
                    priority={virtualIdx === MIDDLE_START}
                    src={slide.image}
                    alt={slide.alt}
                    className="block h-auto w-full object-contain"
                  />

                  {/* Subtle dark readability scrim behind compact centered CTA pill */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-black/15"
                  />

                  {/* Compact Single-Line Centered CTA Pill */}
                  <span
                    className={cn(
                      'absolute top-1/2 left-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.06em] whitespace-nowrap uppercase shadow-[0_8px_20px_rgba(17,17,17,0.22)] transition-all duration-300',
                      slide.pillClass,
                      isActive ? 'scale-100 opacity-100' : 'scale-90 opacity-0',
                    )}
                  >
                    <span>{slide.ctaLabel}</span>
                    <span aria-hidden="true">&rarr;</span>
                  </span>
                </Link>
              </div>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}
