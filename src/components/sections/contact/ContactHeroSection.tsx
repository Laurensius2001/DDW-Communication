import { motion } from 'motion/react'
import { Mail, Phone } from 'lucide-react'
import {
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '@/lib/site-config'

export function ContactHeroSection() {
  const { connect, leadership, companyLegalName, tagline } = SITE_CONFIG

  return (
    <section
      aria-labelledby="contact-heading"
      className="pt-28 pb-12 md:pt-36 md:pb-16"
    >
      <div className="yc-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-8 lg:gap-7">
          {/* Left 5 cols: BigTitle Headline + Direct Pill Cluster */}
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

            <p className="mt-5 max-w-xl text-[18px] leading-[1.42] text-ddw-stone-dark md:text-[21px]">
              <strong className="font-bold text-ddw-charcoal">
                {connect.headline} &mdash;
              </strong>{' '}
              Reach our leadership and business development team directly. No
              lengthy forms, no automated chatbots.
            </p>

            <div className="mt-8 flex items-center justify-between gap-2.5 sm:justify-start sm:gap-3">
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
            </div>
          </motion.div>

          {/* Right 3 cols: Large Editorial Executive Portrait (sharp 0px edges, object-contain) */}
          <motion.figure
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group lg:col-span-3 lg:col-start-6 lg:pl-3"
          >
            {/* Clean editorial eyebrow label directly above photo (no pill badge on mobile or desktop) */}
            <p className="mb-2.5 text-[11px] font-bold tracking-[0.16em] text-ddw-stone-dark uppercase">
              Executive Contact
            </p>

            <div className="relative w-full max-w-[360px] overflow-hidden">
              <img
                src={leadership.ceo.photo}
                alt={leadership.ceo.name}
                loading="eager"
                decoding="async"
                className="block h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />

              {/* Mobile bottom-left overlaid caption with soft dark readability gradient */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/80 via-black/40 to-transparent lg:hidden"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 text-left lg:hidden">
                <h2 className="font-[family-name:var(--font-display)] text-[17px] leading-[1.2] font-bold tracking-[-0.015em] text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)]">
                  {leadership.ceo.name}
                </h2>
                <p className="mt-1 text-[12px] leading-[1.35] text-ddw-ivory/85">
                  <strong className="font-semibold text-white">
                    {leadership.ceo.role}
                  </strong>{' '}
                  &mdash; {companyLegalName}
                </p>
              </div>
            </div>

            {/* Desktop caption below photo */}
            <figcaption className="mt-4 hidden max-w-[380px] lg:block">
              <h2 className="font-[family-name:var(--font-display)] text-[20px] leading-[1.2] font-bold tracking-[-0.015em] text-ddw-charcoal">
                {leadership.ceo.name}
              </h2>
              <p className="mt-1 text-[14px] text-ddw-stone-dark">
                <strong className="font-semibold text-ddw-charcoal">
                  {leadership.ceo.role}
                </strong>{' '}
                &mdash; {companyLegalName}
              </p>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  )
}
