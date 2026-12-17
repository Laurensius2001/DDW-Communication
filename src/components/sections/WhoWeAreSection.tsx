import { motion } from 'motion/react'
import { BRAND_ASSETS, SITE_CONFIG } from '@/lib/site-config'
import { IndonesiaCoverageMap } from '@/components/sections/IndonesiaCoverageMap'
import { LazyImage } from '@/components/common/LazyImage'

export function WhoWeAreSection() {
  const { whoWeAre } = SITE_CONFIG

  return (
    <section
      id="who-we-are"
      aria-labelledby="services-who-heading"
      className="pt-28 pb-16 md:pt-36 md:pb-24"
    >
      <div className="yc-container">
        {/* BigTitle Header aligned to 8-col 3-2-3 grid */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-8 lg:gap-7">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] font-semibold tracking-[0.16em] text-ddw-stone-dark uppercase">
              {SITE_CONFIG.companyLegalName}
            </p>

            <h1
              id="services-who-heading"
              className="font-[family-name:var(--font-display)] mt-3 text-[46px] leading-[0.94] font-bold tracking-[-0.03em] text-ddw-charcoal sm:text-[66px] lg:text-[84px]"
            >
              Experience. Expertise. Execution.
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 lg:col-start-6 lg:pl-3"
          >
            <p className="text-[16px] leading-[1.5] text-ddw-stone-dark md:text-[18px]">
              {whoWeAre.description}
            </p>
          </motion.div>
        </div>

        {/* Asymmetric 5:3 Split: Architectural Editorial Metrics & Crew Photograph */}
        <div className="mt-14 grid grid-cols-1 items-start gap-12 border-t border-ddw-charcoal/12 pt-12 lg:grid-cols-8 lg:gap-7">
          {/* Left 5 cols: Open Swiss Hairline Typographic Numbers (zero boxy dashboard cards) */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            {/* 4 Monumental Hairline Figures */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-b border-ddw-charcoal/12 pb-10 sm:grid-cols-4 sm:gap-x-0 sm:divide-x sm:divide-ddw-charcoal/12">
              {whoWeAre.stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={
                    idx === 0
                      ? 'sm:pr-6'
                      : idx === whoWeAre.stats.length - 1
                        ? 'sm:pl-6'
                        : 'sm:px-6'
                  }
                >
                  <p className="font-[family-name:var(--font-display)] text-[52px] leading-[0.88] font-bold tracking-[-0.04em] text-ddw-charcoal sm:text-[58px] xl:text-[68px]">
                    {stat.value}
                  </p>
                  <p className="mt-4 text-[13px] leading-[1.3] font-bold text-ddw-charcoal">
                    {stat.label}
                  </p>
                  <p className="mt-1.5 text-[12px] leading-[1.45] text-ddw-stone-dark">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Clean Borderless Editorial Statement + Audience Pills */}
            <div className="mt-9 flex flex-col gap-6">
              <p className="max-w-2xl text-[18px] leading-[1.42] text-ddw-stone-dark md:text-[21px]">
                <strong className="font-bold text-ddw-charcoal">
                  Complete support across all marketing lines &mdash;
                </strong>{' '}
                serving government ministries, state-owned enterprises,
                multinational corporations, and international institutions from
                strategy to on-site delivery.
              </p>

              <p className="text-[12px] font-semibold tracking-[0.12em] text-ddw-stone-dark uppercase">
                Government &amp; Ministries &middot; BUMN &middot; Multinational
                Brands &middot; Global Associations
              </p>
            </div>
          </motion.div>

          {/* Right 3 cols: Rounded Team Photo aligned cleanly to Column 6 */}
          <motion.figure
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group lg:col-span-3 lg:col-start-6 lg:pl-3"
          >
            <div className="relative w-full overflow-hidden">
              <LazyImage
                priority
                src={BRAND_ASSETS.photos.hipmiTeam}
                alt="DDW Communication production crew on stage at 50th HIPMI National Summit"
                className="block h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
              <span className="absolute top-4 left-4 rounded-full bg-ddw-white px-3.5 py-1 text-[11px] font-semibold tracking-[0.06em] text-ddw-charcoal uppercase shadow-xs">
                Est. 2010
              </span>
            </div>

            <figcaption className="mt-3.5 text-[15px] leading-[1.4] text-ddw-stone-dark">
              <strong className="font-bold text-ddw-charcoal">
                DDW Production Crew &mdash;
              </strong>{' '}
              Strategy, creative &amp; national execution on stage at 50th HIPMI
              National Summit.
            </figcaption>
          </motion.figure>
        </div>
      </div>

      {/* Full-Width Interactive Indonesia Coverage Map with 6 Regional Pins */}
      <IndonesiaCoverageMap />
    </section>
  )
}
