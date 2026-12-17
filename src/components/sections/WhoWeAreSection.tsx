import { motion } from 'motion/react'
import { BRAND_ASSETS, SITE_CONFIG } from '@/lib/site-config'
import { SectionHeader } from '@/components/common/SectionHeader'
import { IndonesiaCoverageMap } from '@/components/sections/IndonesiaCoverageMap'
import { LazyImage } from '@/components/common/LazyImage'

export function WhoWeAreSection() {
  const { whoWeAre } = SITE_CONFIG

  return (
    <section
      id="who-we-are"
      aria-label="Who we are"
      className="py-16 md:py-24"
    >
      <div className="editorial-container">
        <SectionHeader
          index={whoWeAre.index}
          label={whoWeAre.label}
          meta="PT DIANSYAH DINAMIKA WIRYAMANTA"
        />

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Positioning Statement + 4 Key Figures */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="text-[30px] leading-[1.06] font-extrabold tracking-[-0.02em] text-ddw-charcoal sm:text-[38px] lg:text-[44px]">
              {whoWeAre.headline}
            </h2>

            <p className="mt-6 max-w-2xl font-[family-name:var(--font-body)] text-[15px] leading-[1.8] text-ddw-stone-dark md:text-[16px]">
              {whoWeAre.description}
            </p>

            {/* 4 Key Figures — clean editorial grid without boxy cards */}
            <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-7 border-y border-ddw-charcoal/12 py-8 sm:grid-cols-4">
              {whoWeAre.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-[28px] leading-none font-extrabold tracking-[-0.01em] text-ddw-charcoal md:text-[32px]">
                    {stat.value}
                  </p>
                  <p className="mt-2.5 text-[10px] font-extrabold tracking-[0.22em] text-ddw-charcoal uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Minimal recessed editorial callout note */}
            <div className="mt-8 border-l-2 border-ddw-champagne pl-5">
              <p className="text-[11px] font-extrabold tracking-[0.28em] text-ddw-charcoal uppercase">
                Complete Support Across All Marketing Communication Lines
              </p>
              <p className="mt-2 font-[family-name:var(--font-body)] text-[13.5px] leading-[1.7] text-ddw-stone-dark">
                Serving government ministries, BUMN, multinational enterprises,
                and international institutions from concept to on-site delivery.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Authentic Production Team Photograph (0px sharp geometry) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5"
          >
            <figure className="group">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-ddw-charcoal">
                <LazyImage
                  src={BRAND_ASSETS.photos.hipmiTeam}
                  alt="DDW Communication production crew on stage at 50th HIPMI National Summit"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
                <div className="editorial-card-overlay absolute inset-0 flex flex-col justify-between p-5 text-ddw-ivory">
                  <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.26em] text-ddw-champagne-soft uppercase">
                    <span>ON-GROUND EXECUTION</span>
                    <span>INDONESIA</span>
                  </div>
                  <p className="text-[12px] font-extrabold tracking-[0.28em] uppercase">
                    50TH HIPMI NATIONAL SUMMIT
                  </p>
                </div>
              </div>

              <figcaption className="mt-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[12px] font-extrabold tracking-[0.08em] text-ddw-charcoal uppercase">
                    DDW Production Crew in Action
                  </p>
                  <p className="mt-1 text-[10px] font-semibold tracking-[0.18em] text-ddw-stone-dark uppercase">
                    STRATEGY · CREATIVE · NATIONAL EXECUTION
                  </p>
                </div>
                <span className="text-[10px] font-bold tracking-[0.22em] text-ddw-champagne uppercase">
                  EST. 2010
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Visual Interactive Indonesia Map with 6 Regional Team Pins */}
        <IndonesiaCoverageMap />
      </div>
    </section>
  )
}
