import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { BRAND_ASSETS, SITE_CONFIG } from '@/lib/site-config'
import { SHOWCASE_ITEMS } from '@/lib/showcase-data'
import { EditorialArrow } from '@/components/common/EditorialArrow'

export function ProfileCredentialsSummary() {
  const {
    companyLegalName,
    leadership,
    whoWeAre,
    achievements,
    contacts,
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
    { label: 'Official Email', value: contacts.emailPrimary },
  ]

  return (
    <section
      aria-label="Corporate factsheet and interactive deck index"
      className="py-12 md:py-20"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Structured Corporate Factsheet */}
          <div className="lg:col-span-6">
            <div className="mb-6 flex items-center justify-between border-b border-ddw-charcoal/12 pb-4">
              <h2 className="text-[12px] font-extrabold tracking-[0.34em] text-ddw-charcoal uppercase">
                Corporate Factsheet
              </h2>
              <span className="text-[10px] font-bold tracking-[0.24em] text-ddw-champagne uppercase">
                Verified Data
              </span>
            </div>

            <dl className="divide-y divide-ddw-charcoal/12 border-b border-ddw-charcoal/12">
              {factsheet.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="text-[10px] font-extrabold tracking-[0.22em] text-ddw-stone-dark uppercase sm:col-span-5 sm:pt-0.5">
                    {row.label}
                  </dt>
                  <dd className="font-[family-name:var(--font-body)] text-[13.5px] leading-[1.6] font-semibold text-ddw-charcoal sm:col-span-7">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Official Badges & Association Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-7">
              <img
                src={BRAND_ASSETS.logos.backstagersDark}
                alt="Backstagers Indonesia"
                className="h-9 w-auto object-contain opacity-90"
              />
              <span className="h-6 w-px bg-ddw-charcoal/15" />
              <img
                src={BRAND_ASSETS.awards.apea}
                alt="APEA Award"
                className="h-9 w-auto object-contain"
              />
              <img
                src={BRAND_ASSETS.awards.aces}
                alt="ACES Awards"
                className="h-10 w-auto object-contain"
              />
              <img
                src={BRAND_ASSETS.awards.bid}
                alt="BID Award London"
                className="h-6 w-auto object-contain"
              />
            </div>

            {/* Selected Partners List */}
            <div className="mt-8 border-t border-ddw-charcoal/12 pt-5">
              <p className="text-[10px] font-extrabold tracking-[0.28em] text-ddw-stone-dark uppercase">
                Selected Clients &amp; Institutions
              </p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-bold tracking-[0.16em] text-ddw-charcoal uppercase">
                {achievements.selectedPartners.map((partner) => (
                  <span key={partner}>{partner}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Interactive Table of Contents linking to all 9 Showcase Detail Pages */}
          <div className="lg:col-span-6">
            <div className="mb-6 flex items-center justify-between border-b border-ddw-charcoal/12 pb-4">
              <h2 className="text-[12px] font-extrabold tracking-[0.34em] text-ddw-charcoal uppercase">
                Inside the Deck — Browse Chapters
              </h2>
              <span className="text-[10px] font-bold tracking-[0.24em] text-ddw-stone-dark uppercase">
                9 Interactive Chapters
              </span>
            </div>

            <ul className="divide-y divide-ddw-charcoal/12 border-b border-ddw-charcoal/12">
              {SHOWCASE_ITEMS.map((item, idx) => (
                <motion.li
                  key={item.slug}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.03 }}
                >
                  <Link
                    to={`/showcase/${item.slug}`}
                    className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-ddw-plinth/60 hover:px-3"
                  >
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold tracking-[0.24em] text-ddw-champagne uppercase">
                        {item.chapter}
                      </p>
                      <p className="mt-0.5 text-[14px] font-extrabold tracking-[0.06em] text-ddw-charcoal uppercase">
                        {item.title}
                      </p>
                      <p className="mt-0.5 truncate font-[family-name:var(--font-body)] text-[12px] text-ddw-stone-dark">
                        {item.category} · {item.brand}
                      </p>
                    </div>

                    <EditorialArrow className="shrink-0 text-ddw-charcoal/60 group-hover:translate-x-1 group-hover:text-ddw-charcoal" />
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
