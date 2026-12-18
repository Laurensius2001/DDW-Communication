import { motion } from 'motion/react'
import {
  BRAND_ASSETS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '@/lib/site-config'
import { EcosystemBrandCard } from '@/components/sections/EcosystemBrandCard'
import { ClientLogosShowcase } from '@/components/sections/brands/ClientLogosShowcase'

export function OurEcosystemSection() {
  const { ecosystem } = SITE_CONFIG

  return (
    <section
      id="brands"
      aria-labelledby="brands-heading"
      className="pt-28 pb-20 md:pt-36 md:pb-28"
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
              DDW &middot; IDD COMM &middot; RMJ
            </p>
            <h1
              id="brands-heading"
              className="font-[family-name:var(--font-display)] mt-3 text-[46px] leading-[0.94] font-bold tracking-[-0.03em] text-ddw-charcoal sm:text-[66px] lg:text-[84px]"
            >
              Our Ecosystem
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 lg:col-start-6 lg:pl-3"
          >
            <p className="text-[16px] leading-[1.5] text-ddw-stone-dark md:text-[18px]">
              {ecosystem.groupLead}
            </p>
          </motion.div>
        </div>

        {/* Parent Group Identity Clean Hairline Band (zero bulky beige box) */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 border-y border-ddw-charcoal/12 py-10 md:mt-16 md:py-12"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-8 lg:gap-7">
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center lg:col-span-5">
              <img
                src={BRAND_ASSETS.logos.ddwDark}
                alt="DDW Communication Parent Group Logo"
                className="h-20 w-20 shrink-0 object-contain sm:h-24 sm:w-24"
              />
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-ddw-champagne uppercase">
                  Parent Group Identity
                </p>
                <h2 className="font-[family-name:var(--font-display)] mt-1.5 text-[28px] leading-tight font-bold tracking-[-0.02em] text-ddw-charcoal md:text-[34px]">
                  DDW Communication
                </h2>
                <p className="mt-2 max-w-xl text-[15px] leading-[1.55] text-ddw-stone-dark">
                  Creative &amp; strategic execution at the core &mdash; uniting
                  enterprise rigor, digital innovation, and contemporary culture
                  under PT Diansyah Dinamika Wiryamanta.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-3 lg:col-start-6 lg:pl-3">
              <div>
                <p className="text-[12px] font-bold tracking-[0.12em] text-ddw-charcoal uppercase">
                  Innovation &middot; Relevance &middot; Results
                </p>
                <p className="mt-1 text-[14px] italic text-ddw-stone-dark">
                  Where creative vision meets strategic execution.
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(
                  'Hello DDW Communication group, I would like to inquire about an integrated multi-brand partnership.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="yc-pill-btn px-5 py-2.5 text-[12px]"
              >
                <span aria-hidden="true" className="yc-arrow-in">
                  &rarr;
                </span>
                <span>Talk to Group Team</span>
                <span aria-hidden="true" className="yc-arrow-out">
                  &rarr;
                </span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Side-by-Side Subsidiary Showcase: IDD COMM & RMJ */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-10">
          {ecosystem.subsidiaries.map((brand, idx) => (
            <EcosystemBrandCard key={brand.id} brand={brand} index={idx} />
          ))}
        </div>

        {/* Selected Clients & Institutions (14 individually extracted transparent logos) */}
        <ClientLogosShowcase />
      </div>
    </section>
  )
}
