import { motion } from 'motion/react'
import {
  BRAND_ASSETS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '@/lib/site-config'
import { LazyImage } from '@/components/common/LazyImage'

const PILLAR_VISUALS = [
  {
    photo: BRAND_ASSETS.photos.stageKeynote,
    alt: 'Above The Line institutional media, keynote, and PR communication production',
    tag: 'ATL · Mass Reach',
  },
  {
    photo: BRAND_ASSETS.photos.fintechSummit,
    alt: 'Through The Line digital strategy and integrated summit campaign',
    tag: 'TTL · Digital',
  },
  {
    photo: BRAND_ASSETS.photos.munasJapnas,
    alt: 'Below The Line national conference, event production, and show management',
    tag: 'BTL · Live Experience',
  },
] as const

export function WhatWeDoSection() {
  const { whatWeDo } = SITE_CONFIG

  return (
    <section
      id="services"
      aria-labelledby="what-we-do-heading"
      className="border-t border-ddw-charcoal/10 py-16 md:py-24 lg:py-28"
    >
      <div className="yc-container">
        {/* BigTitle Header aligned to 8-col 3-2-3 grid */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-8 lg:gap-7">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <h2
              id="what-we-do-heading"
              className="font-[family-name:var(--font-display)] text-[42px] leading-[0.94] font-bold tracking-[-0.03em] text-ddw-charcoal sm:text-[60px] lg:text-[78px]"
            >
              One Partner. Three Approaches.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.68, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 lg:col-start-6 lg:pl-3"
          >
            <p className="text-[15px] leading-[1.5] text-ddw-stone-dark md:text-[17px]">
              Cohesive brand communication across mass media, digital
              ecosystems, and live national experiences — unified under one
              command team.
            </p>
            <div className="mt-5">
              <a
                href={buildWhatsAppUrl(
                  'Hello DDW Communication, I would like to discuss an integrated ATL/TTL/BTL brief with your team.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="yc-pill-btn px-5 py-2.5 text-[12px]"
              >
                <span aria-hidden="true" className="yc-arrow-in">
                  &rarr;
                </span>
                <span>Discuss Your Brief</span>
                <span aria-hidden="true" className="yc-arrow-out">
                  &rarr;
                </span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* 3-Column Rounded Service Pillars */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:mt-20 lg:grid-cols-3 lg:gap-7">
          {whatWeDo.pillars.map((pillar, idx) => {
            const visual = PILLAR_VISUALS[idx]

            return (
              <motion.article
                key={pillar.code}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col"
              >
                <a
                  href={buildWhatsAppUrl(
                    `Hello DDW Communication, I would like to discuss ${pillar.code} (${pillar.title}) services for our upcoming initiative.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative mb-6 block w-full overflow-hidden"
                >
                  <LazyImage
                    src={visual.photo}
                    alt={visual.alt}
                    className="block h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-ddw-white px-4 py-1.5 text-[11px] font-semibold tracking-[0.06em] text-ddw-charcoal uppercase shadow-xs">
                    {visual.tag}
                  </span>
                </a>

                <h3 className="font-[family-name:var(--font-display)] text-[24px] leading-[1.1] font-bold tracking-[-0.02em] text-ddw-charcoal md:text-[28px]">
                  {pillar.code} &mdash; {pillar.title}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.5] text-ddw-stone-dark">
                  {pillar.summary}
                </p>

                <ul className="mt-5 divide-y divide-ddw-charcoal/10 border-t border-ddw-charcoal/10 pt-1">
                  {pillar.capabilities.map((capability) => (
                    <li
                      key={capability}
                      className="flex items-center gap-2.5 py-2.5 text-[13.5px] font-medium text-ddw-charcoal"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 shrink-0 rounded-full bg-ddw-champagne"
                      />
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            )
          })}
        </div>

        {/* Clean Borderless Closing Statement aligned to hairline */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-ddw-charcoal/12 pt-10 md:mt-20 md:flex-row md:items-center">
          <p className="font-[family-name:var(--font-display)] max-w-2xl text-[22px] leading-[1.25] font-bold tracking-[-0.02em] text-ddw-charcoal md:text-[28px]">
            {whatWeDo.closingStatement}
          </p>

          <a
            href={buildWhatsAppUrl(
              'Hello DDW Communication, I would like to discuss an integrated ATL/TTL/BTL brief with your team.',
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="yc-pill-btn shrink-0 px-6 py-3 text-[12px]"
          >
            <span aria-hidden="true" className="yc-arrow-in">
              &rarr;
            </span>
            <span>WhatsApp Team</span>
            <span aria-hidden="true" className="yc-arrow-out">
              &rarr;
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
