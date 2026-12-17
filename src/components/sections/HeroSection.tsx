import { motion } from 'motion/react'
import { BRAND_ASSETS, SITE_CONFIG } from '@/lib/site-config'

interface StatDialProps {
  value: string
  label: string
  sublabel: string
  progress: number
}

function StatDial({ value, label, sublabel, progress }: StatDialProps) {
  const radius = 22
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (progress / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-3 text-center lg:flex-row lg:items-center lg:gap-4 lg:text-left">
      <div className="relative flex h-[54px] w-[54px] shrink-0 items-center justify-center">
        <svg
          className="h-full w-full -rotate-90"
          viewBox="0 0 54 54"
          aria-hidden="true"
        >
          <circle
            cx="27"
            cy="27"
            r={radius}
            fill="none"
            stroke="#C1BDB3"
            strokeWidth="2.5"
          />
          <circle
            cx="27"
            cy="27"
            r={radius}
            fill="none"
            stroke="#111111"
            strokeWidth="2.5"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="butt"
          />
        </svg>
        <span className="absolute text-[13px] font-extrabold tracking-[0.04em] text-ddw-charcoal">
          {value}
        </span>
      </div>

      <div className="min-w-0">
        <p className="text-[10px] font-extrabold tracking-[0.28em] text-ddw-charcoal uppercase">
          {label}
        </p>
        <p className="mt-0.5 text-[11px] font-medium text-ddw-stone-dark">
          {sublabel}
        </p>
      </div>
    </div>
  )
}

export function HeroSection() {
  const { hero, whoWeAre } = SITE_CONFIG

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative pt-[112px] pb-16 md:pt-[134px] md:pb-24"
    >
      <div className="editorial-container">
        {/* Architectural off-center editorial wrapper inspired by CSSDA .home-wotd */}
        <div className="lg:pl-[5.5%]">
          {/* Top Eyebrow Strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex flex-wrap items-center justify-center gap-3 text-center md:mb-8 md:justify-between md:text-left"
          >
            <p className="text-[10px] font-bold tracking-[0.34em] text-ddw-charcoal uppercase sm:text-[11px]">
              {hero.eyebrow}
            </p>
            <p className="hidden text-[10px] font-semibold tracking-[0.32em] text-ddw-stone-dark uppercase md:block">
              {hero.featuredLocation}
            </p>
          </motion.div>

          {/* Upper Asymmetric Split: Left Hero Project Visual + Right Seal, Headline & Positioning */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-0">
            {/* Left Featured Authentic Project Photo (deep editorial overhang into recessed plinth) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-20 lg:col-span-7 lg:-mb-44 xl:-mb-48"
            >
              <figure className="editorial-hero-media group relative overflow-hidden bg-ddw-charcoal">
                <div className="aspect-[16/10] w-full overflow-hidden lg:aspect-[15/10]">
                  <img
                    src={BRAND_ASSETS.photos.heroConference}
                    alt={hero.featuredCaption}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                  />
                </div>

                {/* Subtle editorial dark hover scrim */}
                <div className="pointer-events-none absolute inset-0 bg-ddw-charcoal/0 transition-colors duration-300 group-hover:bg-ddw-charcoal/12" />

                {/* Stacked monumental editorial overlay typography */}
                <figcaption className="pointer-events-none absolute right-0 bottom-0 left-0 bg-gradient-to-t from-ddw-charcoal/85 via-ddw-charcoal/35 to-transparent px-5 pt-16 pb-5 sm:px-7 sm:pb-7">
                  <p className="max-w-[85%] font-sans text-[22px] leading-[0.92] font-medium tracking-[-0.03em] text-white uppercase sm:text-[32px] md:text-[38px] lg:text-[34px] xl:text-[40px]">
                    <span className="block">50th HIPMI</span>
                    <span className="block">National Summit</span>
                    <span className="block">Stage &amp; Event</span>
                    <span className="block">Production</span>
                  </p>
                </figcaption>
              </figure>
            </motion.div>

            {/* Right Editorial Column: Enlarged DDW Circular Monogram Seal + Headline + Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-20 flex flex-col items-center text-center lg:col-span-5 lg:items-start lg:pb-7 lg:pl-11 lg:text-left xl:pl-14"
            >
              {/* Circular DDW Official Monogram Seal (enlarged to match CSSDA WOTD seal presence) */}
              <div className="mb-5 flex flex-row items-center justify-center gap-4 md:mb-6 lg:justify-start">
                <img
                  src={BRAND_ASSETS.logos.ddwDark}
                  alt="DDW Communication Official Seal"
                  className="h-24 w-24 shrink-0 object-contain sm:h-28 sm:w-28 lg:h-[116px] lg:w-[116px]"
                />
                <div className="border-l border-ddw-charcoal/20 pl-4 text-left">
                  <p className="text-[10px] font-extrabold tracking-[0.3em] text-ddw-charcoal uppercase">
                    Group Identity
                  </p>
                  <p className="mt-1 text-[11px] font-medium tracking-[0.16em] text-ddw-stone-dark uppercase">
                    DDW · IDD COMM · RMJ
                  </p>
                </div>
              </div>

              {/* Primary Display Headline */}
              <h1
                id="hero-heading"
                className="text-[34px] leading-[1.03] font-extrabold tracking-[-0.02em] text-ddw-charcoal sm:text-[40px] xl:text-[44px]"
              >
                {hero.headline}
              </h1>

              {/* Subheadline & Positioning (centered & italic on mobile) */}
              <p className="mt-3 max-w-md font-[family-name:var(--font-body)] text-[14px] leading-[1.68] font-normal italic text-ddw-stone-dark sm:text-[15px] lg:not-italic">
                <span className="lg:hidden">&ldquo;</span>
                {hero.subheadline}
                <span className="lg:hidden">&rdquo;</span>
              </p>
            </motion.div>
          </div>

          {/* Recessed Architectural Plinth — pulled higher on desktop & full-width 2x2 centered on mobile */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 -mx-5 mt-7 bg-ddw-plinth px-6 py-10 sm:px-8 md:-mx-8 md:py-12 lg:mx-0 lg:mt-0 lg:ml-auto lg:w-[82%] lg:px-12 lg:pt-8 lg:pb-11"
          >
            {/* Top-right plinth area (centered on mobile, safely clears overhanging hero photo on desktop) */}
            <div className="flex flex-col items-center justify-center gap-4 pb-2 text-center lg:ml-[52%] lg:min-h-[152px] lg:items-start lg:pb-8 lg:text-left">
              <p className="max-w-sm font-[family-name:var(--font-body)] text-[12px] leading-[1.65] font-medium italic text-ddw-stone-dark lg:max-w-none">
                &ldquo;Website for credibility. Social media for activity.
                WhatsApp for business.&rdquo;
              </p>

              {/* Enlarged 3-brand logos strip */}
              <div className="flex items-center justify-center gap-5 pt-1 opacity-90 lg:justify-start">
                <img
                  src={BRAND_ASSETS.logos.ddwDark}
                  alt="DDW"
                  className="h-10 w-10 object-contain"
                />
                <span className="h-5 w-px bg-ddw-charcoal/20" />
                <img
                  src={BRAND_ASSETS.logos.iddDark}
                  alt="IDD COMM"
                  className="h-9 w-auto object-contain"
                />
                <span className="h-5 w-px bg-ddw-charcoal/20" />
                <img
                  src={BRAND_ASSETS.logos.rmjDark}
                  alt="RMJ REMAJA"
                  className="h-[18px] w-auto object-contain"
                />
              </div>
            </div>

            {/* Bottom Plinth Metric Strip: 2x2 centered on mobile, 4-column strip on desktop */}
            <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-9 lg:mt-4 lg:grid-cols-4 lg:gap-5 lg:border-t lg:border-ddw-charcoal/10 lg:pt-8">
              <StatDial
                value={whoWeAre.stats[0].value}
                label="Years"
                sublabel="Industry Experience"
                progress={whoWeAre.stats[0].progress}
              />
              <StatDial
                value={whoWeAre.stats[1].value}
                label="Regions"
                sublabel="Indonesia Coverage"
                progress={whoWeAre.stats[1].progress}
              />
              <StatDial
                value={whoWeAre.stats[2].value}
                label="MURI"
                sublabel="National Records"
                progress={whoWeAre.stats[2].progress}
              />

              {/* Fourth Column: Bold Summary Numeral matching CSSDA Judge Score slot */}
              <div className="flex flex-col items-center justify-center text-center lg:items-start lg:border-l lg:border-ddw-charcoal/10 lg:pl-6 lg:text-left">
                <span className="text-[28px] leading-none font-extrabold tracking-[0.06em] text-ddw-charcoal">
                  {whoWeAre.stats[3].value}
                </span>
                <p className="mt-2.5 text-[10px] font-extrabold tracking-[0.26em] text-ddw-charcoal uppercase lg:mt-2 lg:tracking-[0.3em]">
                  Int&apos;l Recognitions
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-ddw-stone-dark">
                  1 CEO Award · 2 Nominations
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
