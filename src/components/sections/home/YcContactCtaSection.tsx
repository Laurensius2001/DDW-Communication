import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { Mail, Phone } from 'lucide-react'
import { BRAND_ASSETS, SITE_CONFIG, buildWhatsAppUrl } from '@/lib/site-config'

export function YcContactCtaSection() {
  return (
    <section
      aria-labelledby="yc-contact-cta-heading"
      className="relative z-10 overflow-x-clip border-t border-ddw-charcoal/12 bg-ddw-ivory pt-16 pb-20 md:pt-20 md:pb-28"
    >
      <div className="yc-container w-full">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-8 lg:gap-7">
          {/* Left 5 cols: Monumental CTA Headline + Pill Action Cluster */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] font-semibold tracking-[0.16em] text-ddw-stone-dark uppercase">
              {SITE_CONFIG.tagline} &middot; Direct Business Inquiry
            </p>

            <h2
              id="yc-contact-cta-heading"
              className="font-[family-name:var(--font-display)] mt-4 text-[46px] leading-[0.95] font-bold tracking-[-0.03em] text-ddw-charcoal sm:text-[64px] lg:text-[78px] xl:text-[86px]"
            >
              Looking to start a
              <br />
              creative project?
            </h2>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="yc-pill-btn px-6 py-3 text-[12px] md:px-7 md:py-3.5 md:text-[13px]"
              >
                <span aria-hidden="true" className="yc-arrow-in">
                  &rarr;
                </span>
                <span>Contact Us</span>
                <span aria-hidden="true" className="yc-arrow-out">
                  &rarr;
                </span>
              </Link>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat via WhatsApp"
                title={`WhatsApp ${SITE_CONFIG.contacts.whatsappPrimaryDisplay}`}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E58760] text-ddw-charcoal shadow-xs transition-transform duration-300 hover:scale-108"
              >
                <Phone className="h-[18px] w-[18px]" strokeWidth={2.1} />
              </a>

              <a
                href={`mailto:${SITE_CONFIG.contacts.emailPrimary}`}
                aria-label="Send email to DDW Communication"
                title={SITE_CONFIG.contacts.emailPrimary}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#C8CBE6] text-ddw-charcoal shadow-xs transition-transform duration-300 hover:scale-108"
              >
                <Mail className="h-[18px] w-[18px]" strokeWidth={2.1} />
              </a>
            </div>
          </motion.div>

          {/* Right 3 cols: Clean Editorial Direct Desk aligned to Column 6 hairline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-7 lg:col-span-3 lg:col-start-6 lg:pl-3"
          >
            <p className="text-[16px] leading-[1.5] text-ddw-stone-dark md:text-[18px]">
              <strong className="font-bold text-ddw-charcoal">
                One integrated partner &mdash;
              </strong>{' '}
              built for collaboration and structured for national impact across{' '}
              {SITE_CONFIG.whoWeAre.regions.join(', ')}.
            </p>

            <div className="divide-y divide-ddw-charcoal/12 border-y border-ddw-charcoal/12 text-[14px]">
              <div className="flex items-center justify-between gap-4 py-3.5">
                <span className="text-[11px] font-bold tracking-[0.12em] text-ddw-stone-dark uppercase">
                  WhatsApp
                </span>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-ddw-charcoal transition-colors hover:text-ddw-champagne"
                >
                  {SITE_CONFIG.contacts.whatsappPrimaryDisplay}
                </a>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <span className="text-[11px] font-bold tracking-[0.12em] text-ddw-stone-dark uppercase">
                  Email
                </span>
                <a
                  href={`mailto:${SITE_CONFIG.contacts.emailPrimary}`}
                  className="truncate font-semibold text-ddw-charcoal transition-colors hover:text-ddw-champagne"
                >
                  {SITE_CONFIG.contacts.emailPrimary}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-5 opacity-90">
              <img
                src={BRAND_ASSETS.logos.ddwDark}
                alt="DDW Communication"
                className="h-8 w-8 object-contain"
              />
              <span className="h-4 w-px bg-ddw-charcoal/20" />
              <img
                src={BRAND_ASSETS.logos.iddDark}
                alt="IDD COMM"
                className="h-6 w-auto object-contain"
              />
              <span className="h-4 w-px bg-ddw-charcoal/20" />
              <img
                src={BRAND_ASSETS.logos.rmjDark}
                alt="RMJ REMAJA"
                className="h-3 w-auto object-contain"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
