import { motion } from 'motion/react'
import { Mail, Phone } from 'lucide-react'
import {
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '@/lib/site-config'

export function ContactHeroSection() {
  const { connect, tagline } = SITE_CONFIG

  return (
    <section
      aria-labelledby="contact-heading"
      className="pt-28 pb-12 md:pt-36 md:pb-16"
    >
      <div className="yc-container">
        {/* Top BigTitle Header aligned to 8-col 3-2-3 Swiss grid */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-8 lg:gap-7">
          {/* Left 5 cols: Eyebrow + Monumental Headline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] font-semibold tracking-[0.16em] text-ddw-stone-dark uppercase">
              {tagline} &middot; WhatsApp for Business
            </p>

            <h1
              id="contact-heading"
              className="font-[family-name:var(--font-display)] mt-3 text-[48px] leading-[0.94] font-bold tracking-[-0.03em] text-ddw-charcoal sm:text-[68px] lg:text-[86px]"
            >
              Let&apos;s Connect.
            </h1>
          </motion.div>

          {/* Right 3 cols: Supporting Editorial Copy aligned to Column 6 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 lg:col-start-6 lg:pl-4"
          >
            <p className="max-w-xl text-[17px] leading-[1.48] text-ddw-stone-dark md:text-[19px]">
              <strong className="font-bold text-ddw-charcoal">
                {connect.headline} &mdash;
              </strong>{' '}
              Reach our leadership and business development team directly. No
              lengthy forms, no automated chatbots.
            </p>
          </motion.div>
        </div>

        {/* Direct Pill CTA + Quick Action Icons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.68, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex items-center justify-between gap-2.5 sm:justify-start sm:gap-3"
        >
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="yc-pill-btn text-[11px] tracking-[0.14em]! whitespace-nowrap sm:px-6 sm:py-3 sm:text-[12px] sm:tracking-[0.2em]! md:text-[13px]"
          >
            <span aria-hidden="true" className="yc-arrow-in">
              &rarr;
            </span>
            <span>{connect.primaryCta}</span>
            <span aria-hidden="true" className="yc-arrow-out">
              &rarr;
            </span>
          </a>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Direct"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#E58760] text-ddw-charcoal shadow-xs transition-transform duration-300 hover:scale-108 sm:h-12 sm:w-12"
            >
              <Phone
                className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
                strokeWidth={2.1}
              />
            </a>

            <a
              href={`mailto:${SITE_CONFIG.contacts.emailPrimary}`}
              aria-label="Send Corporate Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#C8CBE6] text-ddw-charcoal shadow-xs transition-transform duration-300 hover:scale-108 sm:h-12 sm:w-12"
            >
              <Mail
                className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
                strokeWidth={2.1}
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
