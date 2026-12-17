import { motion } from 'motion/react'
import {
  BRAND_ASSETS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '@/lib/site-config'
import { EditorialArrow } from '@/components/common/EditorialArrow'

export function ContactHeroSection() {
  const { connect, leadership, companyLegalName, tagline } = SITE_CONFIG

  return (
    <section
      aria-labelledby="contact-heading"
      className="pt-[118px] pb-14 md:pt-[142px] md:pb-20"
    >
      <div className="editorial-container">
        {/* Top Metadata & 3-Brand Lockup */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-ddw-charcoal/12 pb-5">
          <p className="text-[11px] font-extrabold tracking-[0.34em] text-ddw-charcoal uppercase">
            {connect.label}
          </p>

          <div className="flex items-center gap-4">
            <img
              src={BRAND_ASSETS.logos.ddwDark}
              alt="DDW Communication"
              className="h-8 w-8 object-contain"
            />
            <span className="h-4 w-px bg-ddw-charcoal/20" />
            <img
              src={BRAND_ASSETS.logos.iddDark}
              alt="IDD COMM"
              className="h-7 w-auto object-contain"
            />
            <span className="h-4 w-px bg-ddw-charcoal/20" />
            <img
              src={BRAND_ASSETS.logos.rmjDark}
              alt="RMJ REMAJA"
              className="h-3.5 w-auto object-contain"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Bold Headline & Primary WhatsApp CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-[11px] font-bold tracking-[0.28em] text-ddw-champagne uppercase">
              {tagline} — WhatsApp for Business
            </p>

            <h1
              id="contact-heading"
              className="mt-3 text-[36px] leading-[1.04] font-extrabold tracking-[-0.02em] text-ddw-charcoal sm:text-[46px] xl:text-[52px]"
            >
              LET&apos;S CONNECT.
            </h1>

            <p className="mt-4 text-[18px] leading-[1.35] font-extrabold tracking-[-0.01em] text-ddw-charcoal/85 sm:text-[22px]">
              {connect.headline}
            </p>

            <p className="mt-4 max-w-xl font-[family-name:var(--font-body)] text-[15px] leading-[1.78] text-ddw-stone-dark">
              {connect.subcopy} Reach our leadership and business development
              team directly—no lengthy forms, no automated chatbots.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3.5 bg-ddw-charcoal px-7 py-4 text-[11px] font-extrabold tracking-[0.26em] text-ddw-ivory uppercase transition-colors duration-300 hover:bg-ddw-champagne hover:text-ddw-charcoal"
              >
                <span>{connect.primaryCta}</span>
                <EditorialArrow className="group-hover:translate-x-1" />
              </a>

              <a
                href={`mailto:${SITE_CONFIG.contacts.emailPrimary}`}
                className="editorial-btn group text-[11px]"
              >
                <span>Send Corporate Email</span>
                <EditorialArrow className="group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>

          {/* Right: Direct Executive Leadership Card (Official Brief 2027 CEO Identity) */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="-mx-5 bg-ddw-plinth px-6 py-7 sm:px-8 md:-mx-8 lg:col-span-5 lg:mx-0 lg:p-8"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="h-28 w-24 shrink-0 overflow-hidden bg-ddw-white sm:h-32 sm:w-28">
                <img
                  src={leadership.ceo.photo}
                  alt={leadership.ceo.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div>
                <p className="text-[10px] font-extrabold tracking-[0.3em] text-ddw-champagne uppercase">
                  Direct Executive Point of Contact
                </p>
                <h2 className="mt-2 text-[16px] leading-[1.32] font-extrabold text-ddw-charcoal sm:text-[17px]">
                  {leadership.ceo.name}
                </h2>
                <p className="mt-1 text-[11px] font-bold tracking-[0.18em] text-ddw-stone-dark uppercase">
                  {leadership.ceo.role}
                </p>
                <p className="mt-2 font-[family-name:var(--font-body)] text-[12px] text-ddw-stone-dark">
                  ({companyLegalName})
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
