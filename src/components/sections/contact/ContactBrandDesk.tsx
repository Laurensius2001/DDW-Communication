import { motion } from 'motion/react'
import {
  BRAND_ASSETS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '@/lib/site-config'
import { EditorialArrow } from '@/components/common/EditorialArrow'

const BRAND_DESKS = [
  {
    code: '01',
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
    code: '02',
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
    code: '03',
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
      className="pt-12 pb-20 md:pt-16 md:pb-28"
    >
      <div className="editorial-container">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-ddw-charcoal/12 pb-4">
          <h2 className="text-[12px] font-extrabold tracking-[0.34em] text-ddw-charcoal uppercase">
            Start a Conversation by Brand Unit
          </h2>
          <span className="text-[10px] font-bold tracking-[0.26em] text-ddw-champagne uppercase">
            Instant WhatsApp Routing
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {BRAND_DESKS.map((desk, idx) => (
            <motion.article
              key={desk.code}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between border border-ddw-charcoal/12 bg-ddw-ivory p-7 transition-colors duration-300 hover:border-ddw-champagne hover:bg-ddw-plinth/50"
            >
              <div>
                <div className="mb-6 flex h-11 items-center">
                  <img
                    src={desk.logo}
                    alt={`${desk.name} logo`}
                    className={`object-contain ${desk.logoClass}`}
                  />
                </div>

                <h3 className="text-[15px] font-extrabold tracking-[0.08em] text-ddw-charcoal uppercase">
                  {desk.name}
                </h3>
                <p className="mt-1 text-[10.5px] font-bold tracking-[0.18em] text-ddw-champagne uppercase">
                  {desk.focus}
                </p>
                <p className="mt-3.5 font-[family-name:var(--font-body)] text-[13.5px] leading-[1.72] text-ddw-stone-dark">
                  {desk.description}
                </p>
              </div>

              <div className="mt-7 border-t border-ddw-charcoal/12 pt-5">
                <a
                  href={buildWhatsAppUrl(desk.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-btn group text-[11px]"
                >
                  <span>WhatsApp {desk.name.split(' ')[0]}</span>
                  <EditorialArrow className="group-hover:translate-x-1" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Regional Team Presence Footer Strip */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ddw-charcoal/12 pt-7 md:flex-row md:items-center">
          <p className="text-[10px] font-extrabold tracking-[0.3em] text-ddw-stone-dark uppercase">
            Regional Team Coverage — Indonesia
          </p>
          <p className="text-[11px] font-extrabold tracking-[0.22em] text-ddw-charcoal uppercase">
            {whoWeAre.regions.join(' · ')}
          </p>
        </div>
      </div>
    </section>
  )
}
