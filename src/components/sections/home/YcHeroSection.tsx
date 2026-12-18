import { motion } from 'motion/react'
import { YcHeroTubeCanvas } from '@/components/sections/home/YcHeroTubeCanvas'
import { useBootReady } from '@/hooks/useBootReady'

const HERO_IMPACT_METRICS = [
  {
    id: '1',
    value: '30%',
    mobileLabel: 'Project Cost Reduction',
    desktopLabel: 'Potential Project Cost Reduction',
    source: 'Business.com',
    shortSource: 'Business.com',
    href: 'https://www.business.com/articles/integrated-marketing-communications-benefits/',
  },
  {
    id: '2',
    value: '20–25%',
    mobileLabel: 'Operational Efficiency',
    desktopLabel: 'Increase in Operational Efficiency',
    source: 'McKinsey & Company',
    shortSource: 'McKinsey',
    href: 'https://www.mckinsey.com/business-functions/operations/our-insights/the-power-of-integrated-solutions',
  },
  {
    id: '3',
    value: '40%',
    mobileLabel: 'Internal Comm. Effectiveness',
    desktopLabel: 'Improvement in Internal Communication Effectiveness',
    source: 'Harvard Business Review',
    shortSource: 'HBR',
    href: 'https://hbr.org/2021/04/the-efficiency-of-integrated-marketing-services',
  },
] as const

export function YcHeroSection() {
  const bootReady = useBootReady()

  return (
    <section
      id="home"
      aria-labelledby="yc-hero-statement"
      className="relative z-10 flex h-[100svh] min-h-[620px] flex-col justify-between overflow-visible pt-5 pb-[118px] md:min-h-[700px] md:pt-[64px] md:pb-[98px]"
    >
      {/* Full-Viewport Sculptural 3D Animated Organic Tube (Your Creative signature) */}
      <YcHeroTubeCanvas />

      {/* 1. Top Monumental Edge-to-Edge Full-Width Wordmark — choreographed masked rise after preloader */}
      <div className="yc-container relative z-20">
        <div className="overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: '92%' }}
            animate={bootReady ? { opacity: 1, y: 0 } : { opacity: 0, y: '92%' }}
            transition={{ duration: 0.92, ease: [0.16, 1, 0.3, 1] }}
            className="w-full will-change-transform"
          >
            {/* Mobile: Taller condensed Swiss wordmark with identical edge-to-edge width */}
            <svg
              viewBox="0 0 1440 308"
              role="img"
              aria-label="DDW COMM"
              className="block h-auto w-full overflow-visible select-none md:hidden"
            >
              <text
                x={0}
                y={274}
                fontSize={320}
                fontWeight={800}
                letterSpacing="-0.025em"
                wordSpacing="18px"
                textLength={1380}
                lengthAdjust="spacingAndGlyphs"
                style={{ fontFamily: 'var(--font-display)' }}
                className="fill-ddw-charcoal"
              >
                DDW COMM
              </text>
              <text
                x={1394}
                y={274}
                fontSize={34}
                fontWeight={700}
                style={{ fontFamily: 'var(--font-display)' }}
                className="fill-ddw-charcoal"
              >
                TM
              </text>
            </svg>

            {/* Desktop: Classic wide edge-to-edge wordmark */}
            <svg
              viewBox="0 0 1440 232"
              role="img"
              aria-label="DDW COMM"
              className="hidden h-auto w-full overflow-visible select-none md:block"
            >
              <text
                x={0}
                y={198}
                fontSize={238}
                fontWeight={800}
                letterSpacing="-0.02em"
                wordSpacing="26px"
                textLength={1380}
                lengthAdjust="spacing"
                style={{ fontFamily: 'var(--font-display)' }}
                className="fill-ddw-charcoal"
              >
                DDW COMM
              </text>
              <text
                x={1396}
                y={198}
                fontSize={30}
                fontWeight={700}
                style={{ fontFamily: 'var(--font-display)' }}
                className="fill-ddw-charcoal"
              >
                TM
              </text>
            </svg>
          </motion.div>
        </div>

        {/* Official Tagline Bar aligned left under the wordmark (Swiss editorial split on desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={bootReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{
            duration: 0.72,
            delay: 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-2.5 flex flex-col gap-1.5 border-t border-ddw-charcoal/12 pt-3 sm:mt-3 sm:gap-2 sm:pt-3.5 md:mt-3.5 md:pt-4 lg:flex-row lg:items-baseline lg:justify-between lg:gap-4"
        >
          <p className="font-[family-name:var(--font-display)] self-start text-left text-[clamp(21px,6.2vw,26px)] leading-none tracking-[0.11em] whitespace-nowrap text-ddw-charcoal uppercase sm:text-[26px] sm:tracking-[0.13em] md:text-[32px] lg:self-auto lg:text-[38px] xl:text-[44px] 2xl:text-[48px]">
            <span className="font-normal text-ddw-charcoal/80">EVENT, BUT </span>
            <span className="font-extrabold tracking-[0.04em] text-ddw-charcoal">
              LOUDER
            </span>
          </p>
          <p className="self-end text-right text-[clamp(8.5px,2.3vw,10.5px)] leading-[1.3] font-bold tracking-[0.11em] text-ddw-stone-dark uppercase sm:text-[10.5px] sm:tracking-[0.18em] lg:self-auto lg:tracking-[0.2em] lg:whitespace-nowrap xl:text-[11px]">
            Why One Integrated Agency &middot; Less Complexity, More Impact
          </p>
        </motion.div>
      </div>

      {/* 2. Center Borderless Floating Impact Proof — Why One Integrated Partner beats fragmented agencies */}
      <div className="yc-container relative z-20 my-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={bootReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{
            duration: 0.8,
            delay: 0.18,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto max-w-[980px] will-change-transform"
        >
          <div className="grid grid-cols-3 divide-x divide-ddw-charcoal/14">
            {HERO_IMPACT_METRICS.map((metric) => (
              <div
                key={metric.id}
                className="flex flex-col items-center px-1.5 text-center sm:px-5 md:px-7"
              >
                <span className="text-[8.5px] font-bold tracking-[0.2em] text-ddw-champagne uppercase sm:text-[10.5px]">
                  Up to
                </span>
                <p className="font-[family-name:var(--font-display)] mt-0.5 inline-flex items-start justify-center leading-[0.94] font-extrabold tracking-[-0.04em] whitespace-nowrap text-ddw-charcoal sm:mt-1">
                  <span className="text-[22px] sm:text-[36px] md:text-[46px] lg:text-[54px]">
                    {metric.value}
                  </span>
                  <sup className="mt-0.5 ml-0.5 text-[9px] font-bold tracking-normal text-ddw-champagne sm:mt-1.5 sm:text-[12px] md:text-[13px]">
                    {metric.id}
                  </sup>
                </p>
                <span
                  aria-hidden="true"
                  className="mt-2 block h-[1.5px] w-5 bg-ddw-champagne/80 sm:mt-2.5 sm:w-7"
                />
                <p className="mt-1.5 max-w-[11ch] text-[9px] leading-[1.28] font-semibold tracking-[0.04em] text-ddw-charcoal/85 uppercase sm:hidden">
                  {metric.mobileLabel}
                </p>
                <p className="mt-2.5 hidden max-w-[24ch] text-[10.5px] leading-[1.38] font-semibold tracking-[0.08em] text-ddw-charcoal/85 uppercase sm:block md:text-[11.5px]">
                  {metric.desktopLabel}
                </p>
              </div>
            ))}
          </div>

          {/* Discreet clickable industry research footnote strip */}
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[8.5px] font-medium tracking-[0.08em] text-ddw-stone-dark/80 uppercase sm:mt-5 sm:gap-x-5 sm:text-[10px]">
            <span className="font-bold text-ddw-stone-dark">Sources:</span>
            {HERO_IMPACT_METRICS.map((metric) => (
              <a
                key={metric.id}
                href={metric.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ddw-charcoal"
              >
                <sup className="mr-0.5 font-bold text-ddw-champagne">
                  {metric.id}
                </sup>
                <span className="sm:hidden">{metric.shortSource}</span>
                <span className="hidden sm:inline">{metric.source}</span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* 3. Bottom-Center Editorial Statement (staggered lift right after impact strip) */}
      <div className="yc-container relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={bootReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{
            duration: 0.82,
            delay: 0.26,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto max-w-[680px] text-center will-change-transform"
        >
          <h1
            id="yc-hero-statement"
            className="font-[family-name:var(--font-display)] text-[20px] leading-[1.22] font-normal tracking-[-0.015em] text-ddw-charcoal sm:text-[26px] md:text-[30px]"
          >
            One integrated partner. Comprehensive solutions across Indonesia.{' '}
            <span className="font-semibold">
              Focus on what matters. We take care of the rest.
            </span>
          </h1>
        </motion.div>
      </div>
    </section>
  )
}
