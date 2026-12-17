import { motion } from 'motion/react'
import {
  BRAND_ASSETS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '@/lib/site-config'
import { SectionHeader } from '@/components/common/SectionHeader'
import { EditorialArrow } from '@/components/common/EditorialArrow'
import { EcosystemBrandCard } from '@/components/sections/EcosystemBrandCard'

export function OurEcosystemSection() {
  const { ecosystem } = SITE_CONFIG

  return (
    <section
      id="brands"
      aria-label="Our ecosystem"
      className="py-16 md:py-24"
    >
      <div className="editorial-container">
        <SectionHeader
          index={ecosystem.index}
          label={ecosystem.label}
          headline={ecosystem.headline}
          description={ecosystem.groupLead}
          meta="DDW · IDD COMM · RMJ"
        />

        {/* Parent Group Identity Recessed Plinth (DDW Communication as unifying holding group) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="-mx-5 mb-14 bg-ddw-plinth px-6 py-8 sm:px-9 md:-mx-8 md:mb-16 md:px-12 md:py-10 lg:mx-0"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left: DDW Circular Monogram & Holding Group Role */}
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center lg:col-span-7">
              <img
                src={BRAND_ASSETS.logos.ddwDark}
                alt="DDW Communication Parent Group Logo"
                className="h-20 w-20 shrink-0 object-contain sm:h-24 sm:w-24"
              />
              <div>
                <p className="text-[10px] font-extrabold tracking-[0.34em] text-ddw-champagne uppercase">
                  Parent Group Identity
                </p>
                <h3 className="mt-1.5 text-[20px] font-extrabold tracking-[0.06em] text-ddw-charcoal uppercase sm:text-[22px]">
                  DDW Communication
                </h3>
                <p className="mt-2 max-w-xl font-[family-name:var(--font-body)] text-[13.5px] leading-[1.7] text-ddw-stone-dark">
                  Creative &amp; strategic execution at the core—uniting
                  enterprise rigor, digital innovation, and contemporary culture
                  under PT Diansyah Dinamika Wiryamanta.
                </p>
              </div>
            </div>

            {/* Right: Group Pillars & Direct Holding CTA */}
            <div className="flex flex-col items-start justify-between gap-5 border-t border-ddw-charcoal/12 pt-6 lg:col-span-5 lg:items-end lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div className="text-left lg:text-right">
                <p className="text-[10px] font-extrabold tracking-[0.3em] text-ddw-charcoal uppercase">
                  Innovation · Relevance · Results
                </p>
                <p className="mt-1 font-[family-name:var(--font-body)] text-[12px] italic text-ddw-stone-dark">
                  Where creative vision meets strategic execution.
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(
                  'Hello DDW Communication group, I would like to inquire about an integrated multi-brand partnership.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-btn group text-[11px]"
              >
                <span>Talk to Group Team</span>
                <EditorialArrow className="group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Proportional 2-Column Side-by-Side Showcase: IDD COMM & RMJ */}
        <div className="grid grid-cols-1 gap-x-12 gap-y-16 lg:grid-cols-2 lg:gap-x-16">
          {ecosystem.subsidiaries.map((brand, idx) => (
            <EcosystemBrandCard key={brand.id} brand={brand} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
