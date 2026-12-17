import { motion } from 'motion/react'
import {
  BRAND_ASSETS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '@/lib/site-config'

const BRAND_DESKS = [
  {
    name: 'DDW Communication',
    focus: 'Integrated Group Mandates · ATL / TTL / BTL',
    description:
      'For government ministries, BUMN, multinational corporations, national summits, and multi-channel IMC briefs.',
    logo: BRAND_ASSETS.logos.ddwDark,
    logoClass: 'h-10 w-10',
    message:
      'Hello DDW Communication group, we would like to discuss an integrated ATL/TTL/BTL project.',
  },
  {
    name: 'IDD COMM',
    focus: 'Digital Strategy & Corporate Event Activation',
    description:
      'For strategic communication, digital campaigns, corporate conferences, and enterprise brand activations.',
    logo: BRAND_ASSETS.logos.iddDark,
    logoClass: 'h-9 w-auto',
    message:
      'Hello IDD COMM team, we would like to discuss digital strategy or corporate event activation.',
  },
  {
    name: 'RMJ — REMAJA',
    focus: 'Youth Markets · Pop Culture · Brand Experience',
    description:
      'For youth-targeted campaigns, community festivals, concerts, automotive showcases, and culture-led experiences.',
    logo: BRAND_ASSETS.logos.rmjDark,
    logoClass: 'h-4 w-auto',
    message:
      'Hello RMJ team, we would like to discuss a youth marketing or creative brand experience collaboration.',
  },
] as const

export function ContactBrandDesk() {
  const { whoWeAre } = SITE_CONFIG

  return (
    <section
      aria-label="Direct WhatsApp conversation desk by brand"
      className="border-t border-ddw-charcoal/10 pt-14 pb-20 md:pt-20 md:pb-28"
    >
      <div className="yc-container">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-[family-name:var(--font-display)] text-[30px] leading-none font-bold tracking-[-0.025em] text-ddw-charcoal md:text-[42px]">
            Conversation Desk by Brand
          </h2>
          <span className="text-[11px] font-semibold tracking-[0.14em] text-ddw-champagne uppercase">
            Instant WhatsApp Routing
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 border-t border-ddw-charcoal/12 pt-10 md:grid-cols-3 lg:gap-10">
          {BRAND_DESKS.map((desk, idx) => (
            <motion.article
              key={desk.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between"
            >
              <div>
                <div className="mb-6 flex h-11 items-center">
                  <img
                    src={desk.logo}
                    alt={`${desk.name} logo`}
                    className={`object-contain ${desk.logoClass}`}
                  />
                </div>

                <h3 className="font-[family-name:var(--font-display)] text-[24px] font-bold tracking-[-0.015em] text-ddw-charcoal">
                  {desk.name}
                </h3>
                <p className="mt-1 text-[12px] font-semibold text-ddw-champagne">
                  {desk.focus}
                </p>
                <p className="mt-3.5 text-[14.5px] leading-[1.55] text-ddw-stone-dark">
                  {desk.description}
                </p>
              </div>

              <div className="mt-7 pt-2">
                <a
                  href={buildWhatsAppUrl(desk.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="yc-pill-btn px-5 py-2 text-[12px]"
                >
                  <span aria-hidden="true" className="yc-arrow-in">
                    &rarr;
                  </span>
                  <span>WhatsApp {desk.name.split(' ')[0]}</span>
                  <span aria-hidden="true" className="yc-arrow-out">
                    &rarr;
                  </span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Clean Hairline Regional Presence Strip (no bulky beige box or pill spam) */}
        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-ddw-charcoal/12 pt-7 md:flex-row md:items-center">
          <p className="text-[11px] font-bold tracking-[0.14em] text-ddw-stone-dark uppercase">
            Regional Team Coverage &mdash; Indonesia
          </p>
          <p className="text-[13px] font-semibold tracking-[0.06em] text-ddw-charcoal">
            {whoWeAre.regions.join('  ·  ')}
          </p>
        </div>
      </div>
    </section>
  )
}
