import { motion } from 'motion/react'
import { YcHeroTubeCanvas } from '@/components/sections/home/YcHeroTubeCanvas'
import { useBootReady } from '@/hooks/useBootReady'

export function YcHeroSection() {
  const bootReady = useBootReady()

  return (
    <section
      id="home"
      aria-labelledby="yc-hero-statement"
      className="relative z-10 flex h-[100svh] min-h-[600px] flex-col justify-between overflow-visible pt-5 pb-[148px] md:min-h-[680px] md:pt-[76px] md:pb-[104px]"
    >
      {/* Full-Viewport Sculptural 3D Animated Organic Tube (Your Creative signature) */}
      <YcHeroTubeCanvas />

      {/* Top Monumental Edge-to-Edge Full-Width Wordmark — choreographed masked rise after preloader */}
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
      </div>

      {/* Bottom-Center Editorial Statement (staggered lift right after wordmark) */}
      <div className="yc-container relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={bootReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
          transition={{
            duration: 0.82,
            delay: 0.22,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto max-w-[680px] text-center will-change-transform"
        >
          <h1
            id="yc-hero-statement"
            className="font-[family-name:var(--font-display)] text-[24px] leading-[1.2] font-normal tracking-[-0.015em] text-ddw-charcoal sm:text-[28px] md:text-[32px]"
          >
            An integrated marketing communication &amp; creative agency across
            Indonesia.{' '}
            <span className="font-semibold">
              One partner. Less complexity. More impact.
            </span>
          </h1>
        </motion.div>
      </div>
    </section>
  )
}
