import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { BRAND_ASSETS } from '@/lib/site-config'
import { LazyImage } from '@/components/common/LazyImage'
import { YcFloatingCursor } from '@/components/common/YcFloatingCursor'
import { YcDualShowcaseMobile } from '@/components/sections/home/YcDualShowcaseMobile'
import { type MobileShowcaseCaption } from '@/components/sections/home/mobile-showcase-data'
import { cn } from '@/lib/utils'

type ActiveSide = 'left' | 'right'

interface YcDualShowcaseProps {
  onActiveCaptionChange?: (caption: MobileShowcaseCaption) => void
}

export function YcDualShowcase({
  onActiveCaptionChange,
}: YcDualShowcaseProps) {
  const [activeSide, setActiveSide] = useState<ActiveSide>('left')
  const wrapperRef = useRef<HTMLDivElement | null>(null)

  return (
    <section
      aria-label="Featured studio and national event showcase"
      className="relative z-20 pb-0 lg:pb-14"
    >
      {/* Mobile Manual-Swipe Carousel matching Your Creative mobile mockup */}
      <YcDualShowcaseMobile onActiveCaptionChange={onActiveCaptionChange} />

      {/* Desktop Interactive Expanding Flex-Ratio Showcase matching Your Creative DualVideos */}
      <div className="yc-container hidden lg:block">
        <YcFloatingCursor
          containerRef={wrapperRef}
          label={activeSide === 'left' ? 'Event Work' : 'Our Team'}
        />

        <div
          ref={wrapperRef}
          className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-5 lg:cursor-none"
        >
          {/* Left Card — Starts dominant (62.5%), smoothly shrinks (37.5%) when right card is hovered */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setActiveSide('left')}
            onFocus={() => setActiveSide('left')}
            className={cn(
              'min-w-0 w-full transition-[flex-basis] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
              activeSide === 'left'
                ? 'lg:basis-[62.5%]'
                : 'lg:basis-[37.5%]',
            )}
          >
            <Link
              to="/showcase/event-portfolio"
              className="group block lg:cursor-none"
            >
              <div className="relative w-full overflow-hidden">
                <LazyImage
                  priority
                  src={BRAND_ASSETS.photos.heroConference}
                  alt="50th HIPMI National Summit — Stage & Event Production"
                  className="block h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />

                {/* Floating white category pill */}
                <span
                  className={cn(
                    'absolute top-4 left-4 rounded-full bg-ddw-white px-4 py-1.5 text-[11px] font-semibold tracking-[0.06em] text-ddw-charcoal uppercase shadow-sm transition-all duration-300 md:top-5 md:left-5 md:text-[12px]',
                    activeSide === 'left'
                      ? 'lg:translate-y-0 lg:opacity-100'
                      : 'lg:translate-y-2 lg:opacity-0',
                  )}
                >
                  National Event Production
                </span>
              </div>

              <p className="mt-4 text-[15px] leading-[1.35] text-ddw-stone-dark md:text-[17px]">
                <strong className="font-bold text-ddw-charcoal">
                  50th HIPMI National Summit &mdash;
                </strong>{' '}
                High-protocol national convention, stage engineering, and live
                show direction.
              </p>
            </Link>
          </motion.div>

          {/* Right Card — Starts compact (37.5%), smoothly expands to dominant (62.5%) on hover */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.75,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            onMouseEnter={() => setActiveSide('right')}
            onFocus={() => setActiveSide('right')}
            className={cn(
              'min-w-0 w-full transition-[flex-basis] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
              activeSide === 'right'
                ? 'lg:basis-[62.5%]'
                : 'lg:basis-[37.5%]',
            )}
          >
            <Link
              to="/showcase/team-leadership"
              className="group block lg:cursor-none"
            >
              <div className="relative w-full overflow-hidden">
                <LazyImage
                  src={BRAND_ASSETS.photos.hipmiTeam}
                  alt="DDW Communication execution team on stage"
                  className="block h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />

                <span
                  className={cn(
                    'absolute top-4 left-4 rounded-full bg-ddw-white px-4 py-1.5 text-[11px] font-semibold tracking-[0.06em] text-ddw-charcoal uppercase shadow-sm transition-all duration-300 md:top-5 md:left-5 md:text-[12px]',
                    activeSide === 'right'
                      ? 'lg:translate-y-0 lg:opacity-100'
                      : 'lg:translate-y-2 lg:opacity-0',
                  )}
                >
                  The People
                </span>
              </div>

              <p className="mt-4 text-[15px] leading-[1.35] text-ddw-stone-dark md:text-[17px]">
                <strong className="font-bold text-ddw-charcoal">
                  16+ Years, 6 Regions &mdash;
                </strong>{' '}
                On-ground creative &amp; production teams across Jakarta, Java,
                Bali, Sumatra, Kalimantan &amp; Sulawesi.
              </p>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
