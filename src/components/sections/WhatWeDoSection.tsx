import { motion } from 'motion/react'
import {
  BRAND_ASSETS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '@/lib/site-config'
import { SectionHeader } from '@/components/common/SectionHeader'
import { EditorialArrow } from '@/components/common/EditorialArrow'
import { LazyImage } from '@/components/common/LazyImage'

const PILLAR_VISUALS = [
  {
    photo: BRAND_ASSETS.photos.stageKeynote,
    alt: 'Above The Line institutional media, keynote, and PR communication production',
    tagLeft: 'ATL',
    tagRight: 'MASS REACH',
    microMeta: 'TVC · MEDIA · PR',
  },
  {
    photo: BRAND_ASSETS.photos.fintechSummit,
    alt: 'Through The Line digital strategy and integrated summit campaign',
    tagLeft: 'TTL',
    tagRight: 'DIGITAL',
    microMeta: 'STRATEGY · SOCIAL · ADS',
  },
  {
    photo: BRAND_ASSETS.photos.munasJapnas,
    alt: 'Below The Line national conference, event production, and show management',
    tagLeft: 'BTL',
    tagRight: 'LIVE EXPERIENCE',
    microMeta: 'MICE · ACTIVATION · BOOTH',
  },
] as const

export function WhatWeDoSection() {
  const { whatWeDo } = SITE_CONFIG

  return (
    <section
      id="services"
      aria-label="What we do"
      className="py-16 md:py-24"
    >
      <div className="editorial-container">
        <SectionHeader
          index={whatWeDo.index}
          label={whatWeDo.label}
          headline={whatWeDo.headline}
          description="One integrated partner delivering cohesive brand communication across mass media, digital ecosystems, and live experiences."
          meta="ATL · TTL · BTL"
        />

        {/* CSSDA-inspired 3-column gallery grid (zero card borders, sharp 0px geometry, generous gutters) */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-3 lg:gap-x-14">
          {whatWeDo.pillars.map((pillar, idx) => {
            const visual = PILLAR_VISUALS[idx]

            return (
              <motion.article
                key={pillar.code}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col"
              >
                {/* 16:10 Sharp Thumbnail with CSSDA zoom-settle dark hover overlay */}
                <div className="relative mb-6 aspect-[16/10] w-full overflow-hidden bg-ddw-charcoal">
                  <LazyImage
                    src={visual.photo}
                    alt={visual.alt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />

                  <a
                    href={buildWhatsAppUrl(
                      `Hello DDW Communication, I would like to discuss ${pillar.code} (${pillar.title}) services for our upcoming initiative.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Inquire about ${pillar.title} services on WhatsApp`}
                    className="editorial-card-overlay absolute inset-0 flex flex-col justify-between p-5 text-ddw-ivory"
                  >
                    <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.22em] text-ddw-champagne-soft uppercase">
                      <span>{visual.tagLeft}</span>
                      <span>{visual.tagRight}</span>
                    </div>

                    <div className="my-auto flex items-center justify-center gap-3 text-[12px] font-extrabold tracking-[0.36em] text-ddw-ivory uppercase">
                      <span>INQUIRE</span>
                      <EditorialArrow />
                    </div>

                    <div className="text-[10px] font-semibold tracking-[0.2em] text-ddw-stone uppercase">
                      {visual.microMeta}
                    </div>
                  </a>
                </div>

                {/* Card Title — CSSDA single-line uppercase bold rhythm */}
                <h3 className="editorial-title-fade text-[14px] font-extrabold tracking-[0.08em] text-ddw-charcoal uppercase">
                  {pillar.code} — {pillar.title}
                </h3>

                {/* Micro-metadata strip mirroring CSSDA card score line */}
                <p className="mt-1.5 text-[10px] font-semibold tracking-[0.18em] text-ddw-stone-dark uppercase">
                  {visual.microMeta}
                </p>

                {/* Pillar Description */}
                <p className="mt-4 font-[family-name:var(--font-body)] text-[13.5px] leading-[1.7] text-ddw-stone-dark">
                  {pillar.summary}
                </p>

                {/* Clean hairline capabilities list */}
                <ul className="mt-5 flex flex-col border-t border-ddw-charcoal/12 pt-3">
                  {pillar.capabilities.map((capability) => (
                    <li
                      key={capability}
                      className="flex items-start gap-2.5 py-1.5 text-[12.5px] font-semibold text-ddw-charcoal"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 bg-ddw-champagne"
                      />
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            )
          })}
        </div>

        {/* Closing Integrated Partner Statement */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-ddw-charcoal/12 pt-8 md:mt-20 md:flex-row md:items-center"
        >
          <p className="max-w-2xl text-[15px] leading-[1.6] font-bold tracking-[0.02em] text-ddw-charcoal md:text-[17px]">
            {whatWeDo.closingStatement}
          </p>

          <a
            href={buildWhatsAppUrl(
              'Hello DDW Communication, I would like to discuss an integrated ATL/TTL/BTL brief with your team.',
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-btn group shrink-0 text-[11px]"
          >
            <span>Discuss Your Brief</span>
            <EditorialArrow className="group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
