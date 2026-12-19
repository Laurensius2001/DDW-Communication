import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { BRAND_ASSETS, SITE_CONFIG } from '@/lib/site-config'
import { SHOWCASE_ITEMS } from '@/lib/showcase-data'

export function ProfileCredentialsSummary() {
  const {
    companyLegalName,
    leadership,
    whoWeAre,
    achievements,
    contacts,
    office,
  } = SITE_CONFIG

  const factsheet = [
    { label: 'Legal Entity', value: companyLegalName },
    {
      label: 'Brand Ecosystem',
      value: 'DDW Communication · IDD COMM · RMJ (Rekreasi Mata Jayakarta)',
    },
    { label: 'Chief Executive Officer', value: leadership.ceo.name },
    { label: 'Commissioner (PT IDD)', value: leadership.commissioner.name },
    { label: 'Industry Experience', value: '16+ Years in IMC & Creative Services' },
    {
      label: 'Head Office',
      value: office.addressLine,
      href: office.mapsUrl,
    },
    {
      label: 'Team Locations & Regions',
      value: whoWeAre.regions.join(' · '),
    },
    {
      label: 'National Milestones',
      value: '4 MURI Records (Plaza Indonesia, Suzuki, OneFest, 60Fest)',
    },
    {
      label: 'International Recognition',
      value:
        'APEA Best Young CEO Award (2014) · ACES Nomination (2017) · BID London Nomination (2018)',
    },
    {
      label: 'Industry Association',
      value: 'Backstagers Indonesia Event Management Association (Jakarta)',
    },
    {
      label: 'Official Email',
      value: contacts.emailPrimary,
      href: `mailto:${contacts.emailPrimary}`,
    },
  ]

  return (
    <section
      aria-label="Corporate factsheet and interactive deck index"
      className="border-t border-ddw-charcoal/10 py-14 md:py-20"
    >
      <div className="yc-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-8 lg:gap-7">
          {/* Left 4 cols: Verified Corporate Factsheet */}
          <div className="lg:col-span-4">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="font-[family-name:var(--font-display)] text-[30px] leading-none font-bold tracking-[-0.025em] text-ddw-charcoal md:text-[38px]">
                Corporate Factsheet
              </h2>
              <span className="text-[11px] font-semibold tracking-[0.14em] text-ddw-champagne uppercase">
                Verified Data
              </span>
            </div>

            <dl className="divide-y divide-ddw-charcoal/12 border-y border-ddw-charcoal/12">
              {factsheet.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="text-[11px] font-bold tracking-[0.1em] text-ddw-stone-dark uppercase sm:col-span-5 sm:pt-0.5">
                    {row.label}
                  </dt>
                  <dd className="text-[14px] leading-[1.5] font-semibold text-ddw-charcoal sm:col-span-7">
                    {'href' in row && row.href ? (
                      <a
                        href={row.href}
                        target={row.href.startsWith('http') ? '_blank' : undefined}
                        rel={
                          row.href.startsWith('http')
                            ? 'noopener noreferrer'
                            : undefined
                        }
                        className="underline decoration-ddw-champagne/60 underline-offset-4 transition-colors hover:text-ddw-champagne"
                      >
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Official Badges & Selected Partners (borderless, no pill spam) */}
            <div className="mt-8 pt-2">
              <div className="flex flex-wrap items-center gap-6">
                <img
                  src={BRAND_ASSETS.logos.backstagersDark}
                  alt="Backstagers Indonesia"
                  loading="lazy"
                  decoding="async"
                  className="h-8 w-auto object-contain opacity-90"
                />
                <span className="h-5 w-px bg-ddw-charcoal/15" />
                <img
                  src={BRAND_ASSETS.awards.apea}
                  alt="APEA Award"
                  loading="lazy"
                  decoding="async"
                  className="h-8 w-auto object-contain"
                />
                <img
                  src={BRAND_ASSETS.awards.aces}
                  alt="ACES Awards"
                  loading="lazy"
                  decoding="async"
                  className="h-9 w-auto object-contain"
                />
                <img
                  src={BRAND_ASSETS.awards.bid}
                  alt="BID Award London"
                  loading="lazy"
                  decoding="async"
                  className="h-5 w-auto object-contain"
                />
              </div>

              <div className="mt-7 border-t border-ddw-charcoal/12 pt-5">
                <p className="text-[11px] font-bold tracking-[0.12em] text-ddw-stone-dark uppercase">
                  Selected Clients &amp; Institutions
                </p>
                <p className="mt-2.5 text-[13px] leading-[1.7] font-semibold text-ddw-charcoal">
                  {achievements.selectedPartners.join('  ·  ')}
                </p>
              </div>
            </div>
          </div>

          {/* Right 4 cols: Interactive Chapter Index linking to all 9 Showcase Detail Pages */}
          <div className="lg:col-span-4">
            <h2 className="font-[family-name:var(--font-display)] mb-6 text-[30px] leading-none font-bold tracking-[-0.025em] text-ddw-charcoal md:text-[38px]">
              Browse Chapters
            </h2>

            <ul className="divide-y divide-ddw-charcoal/12 border-y border-ddw-charcoal/12">
              {SHOWCASE_ITEMS.map((item, idx) => (
                <motion.li
                  key={item.slug}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.03 }}
                >
                  <Link
                    to={`/showcase/${item.slug}`}
                    className="group flex items-center justify-between gap-4 py-4 transition-colors hover:pl-2"
                  >
                    <div className="min-w-0">
                      <p className="font-[family-name:var(--font-display)] text-[19px] leading-tight font-bold text-ddw-charcoal transition-colors group-hover:text-ddw-champagne">
                        {item.title}
                      </p>
                      <p className="mt-1 truncate text-[13px] text-ddw-stone-dark">
                        {item.category} &middot; {item.brand}
                      </p>
                    </div>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ddw-charcoal/20 text-ddw-charcoal transition-colors duration-300 group-hover:border-ddw-charcoal group-hover:bg-ddw-charcoal group-hover:text-ddw-ivory">
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-45" />
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
