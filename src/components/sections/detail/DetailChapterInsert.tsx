import { ExternalLink } from 'lucide-react'
import {
  BRAND_ASSETS,
  SITE_CONFIG,
} from '@/lib/site-config'
import {
  TRANSLATION_DATA,
  type ShowcaseItem,
} from '@/lib/showcase-data'

interface DetailChapterInsertProps {
  item: ShowcaseItem
}

export function DetailChapterInsert({ item }: DetailChapterInsertProps) {
  if (item.layout === 'team-leadership') {
    const { commissioner, ceo } = SITE_CONFIG.leadership
    const leaders = [
      {
        name: commissioner.name,
        role: commissioner.role,
        photo: commissioner.photo,
      },
      {
        name: ceo.name,
        role: ceo.role,
        photo: ceo.photo,
      },
    ]

    return (
      <div className="-mx-5 bg-ddw-plinth p-6 sm:-mx-8 sm:p-8 lg:mx-0">
        <div className="mb-5 flex items-center justify-between border-b border-ddw-charcoal/12 pb-3">
          <span className="text-[10px] font-extrabold tracking-[0.3em] text-ddw-charcoal uppercase">
            Leadership Team
          </span>
          <span className="text-[10px] font-bold tracking-[0.22em] text-ddw-champagne uppercase">
            PT DDW · PT IDD
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {leaders.map((leader) => (
            <div
              key={leader.name}
              className="flex items-center gap-4 bg-ddw-ivory p-4"
            >
              <div className="h-24 w-20 shrink-0 overflow-hidden bg-ddw-white">
                <img
                  src={leader.photo}
                  alt={leader.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[9.5px] font-extrabold tracking-[0.26em] text-ddw-champagne uppercase">
                  {leader.role}
                </p>
                <h2 className="mt-1 text-[13.5px] leading-[1.32] font-extrabold text-ddw-charcoal">
                  {leader.name}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (item.layout === 'national-achievements') {
    const { muriRecords } = SITE_CONFIG.achievements
    return (
      <div className="-mx-5 bg-ddw-plinth p-6 sm:-mx-8 sm:p-8 lg:mx-0">
        <p className="mb-5 border-b border-ddw-charcoal/12 pb-3 text-[10px] font-extrabold tracking-[0.3em] text-ddw-charcoal uppercase">
          4 Verified MURI Records — Museum Rekor Dunia Indonesia
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {muriRecords.map((record, idx) => (
            <div key={record.client} className="bg-ddw-ivory p-5">
              <div className="flex items-baseline justify-between">
                <span className="text-[24px] leading-none font-extrabold text-ddw-charcoal">
                  {record.year}
                </span>
                <span className="text-[9.5px] font-bold tracking-[0.24em] text-ddw-champagne uppercase">
                  0{idx + 1} / MURI
                </span>
              </div>
              <h2 className="mt-3 text-[12.5px] font-extrabold tracking-[0.12em] text-ddw-charcoal uppercase">
                {record.client}
              </h2>
              <p className="mt-1.5 font-[family-name:var(--font-body)] text-[12.5px] leading-[1.6] text-ddw-stone-dark">
                {record.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (item.layout === 'international-recognition') {
    const { internationalRecognitions } = SITE_CONFIG.achievements
    return (
      <div className="-mx-5 bg-ddw-plinth p-6 sm:-mx-8 sm:p-8 lg:mx-0">
        <p className="mb-5 border-b border-ddw-charcoal/12 pb-3 text-[10px] font-extrabold tracking-[0.3em] text-ddw-charcoal uppercase">
          1 Individual CEO Award · 2 Corporate Nominations
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {internationalRecognitions.map((rec) => (
            <div
              key={rec.organization}
              className="flex flex-col justify-between bg-ddw-ivory p-5"
            >
              <div>
                <div className="mb-4 flex h-12 items-center justify-between">
                  <img
                    src={rec.logo}
                    alt={rec.organization}
                    className="max-h-10 w-auto object-contain"
                  />
                  <span className="bg-ddw-charcoal px-2 py-0.5 text-[8.5px] font-bold tracking-[0.2em] text-ddw-ivory uppercase">
                    {rec.isAward ? 'AWARD' : 'NOMINATION'}
                  </span>
                </div>
                <p className="text-[20px] font-extrabold text-ddw-charcoal">
                  {rec.year}
                </p>
                <h2 className="mt-1 text-[12px] font-extrabold tracking-[0.08em] text-ddw-charcoal uppercase">
                  {rec.organization}
                </h2>
                <p className="mt-1 text-[11px] font-bold text-ddw-champagne">
                  {rec.distinction}
                </p>
              </div>
              <p className="mt-4 border-t border-ddw-charcoal/10 pt-2.5 text-[9.5px] font-semibold tracking-[0.14em] text-ddw-stone-dark uppercase">
                {rec.category}
              </p>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (item.layout === 'translation') {
    return (
      <div className="-mx-5 space-y-6 bg-ddw-plinth p-6 sm:-mx-8 sm:p-8 lg:mx-0">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {TRANSLATION_DATA.services.map((svc) => (
            <div key={svc.code} className="bg-ddw-ivory p-4">
              <span className="text-[9.5px] font-extrabold tracking-[0.26em] text-ddw-champagne">
                {svc.code} /
              </span>
              <h2 className="mt-1.5 text-[12.5px] font-extrabold tracking-[0.06em] text-ddw-charcoal uppercase">
                {svc.title}
              </h2>
              <p className="mt-2 font-[family-name:var(--font-body)] text-[12px] leading-[1.6] text-ddw-stone-dark">
                {svc.description}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t border-ddw-charcoal/12 pt-5">
          <p className="mb-3 text-[10px] font-extrabold tracking-[0.28em] text-ddw-charcoal uppercase">
            Selected International Projects
          </p>
          <div className="divide-y divide-ddw-charcoal/12">
            {TRANSLATION_DATA.selectedProjects.map((proj) => (
              <div
                key={proj.project}
                className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="mr-3 text-[12px] font-extrabold text-ddw-champagne">
                    {proj.year}
                  </span>
                  <span className="text-[12.5px] font-extrabold text-ddw-charcoal uppercase">
                    {proj.client}
                  </span>
                  <p className="font-[family-name:var(--font-body)] text-[12px] text-ddw-stone-dark">
                    {proj.project}
                  </p>
                </div>
                <span className="text-[10px] font-bold tracking-[0.16em] text-ddw-stone-dark uppercase">
                  {proj.scope}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (item.layout === 'backstagers') {
    const { network } = SITE_CONFIG.achievements
    return (
      <div className="-mx-5 bg-ddw-plinth p-6 sm:-mx-8 sm:p-8 lg:mx-0">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-ddw-charcoal/12 pb-6 sm:flex-row sm:items-center">
          <img
            src={network.logo}
            alt="Backstagers Indonesia Event Management Association"
            className="max-h-16 w-auto object-contain"
          />
          <div className="flex items-center gap-4">
            <img
              src={BRAND_ASSETS.logos.ddwDark}
              alt="DDW"
              className="h-8 w-8 object-contain"
            />
            <img
              src={BRAND_ASSETS.logos.iddDark}
              alt="IDD COMM"
              className="h-7 w-auto object-contain"
            />
            <img
              src={BRAND_ASSETS.logos.rmjDark}
              alt="RMJ"
              className="h-3.5 w-auto object-contain"
            />
          </div>
        </div>
        <p className="mt-5 font-[family-name:var(--font-body)] text-[13.5px] leading-[1.72] text-ddw-charcoal">
          {network.description}
        </p>
        <div className="mt-6 grid grid-cols-1 gap-3 border-t border-ddw-charcoal/12 pt-5 sm:grid-cols-3">
          {['Event Production', 'Brand Experience', 'Creative Services'].map(
            (pillar, idx) => (
              <div key={pillar} className="bg-ddw-ivory px-4 py-3.5">
                <span className="text-[9.5px] font-extrabold tracking-[0.26em] text-ddw-champagne">
                  0{idx + 1} /
                </span>
                <p className="mt-1 text-[11.5px] font-extrabold tracking-[0.12em] text-ddw-charcoal uppercase">
                  {pillar}
                </p>
              </div>
            ),
          )}
        </div>
      </div>
    )
  }

  if (item.externalLinks && item.externalLinks.length > 0) {
    return (
      <div className="-mx-5 bg-ddw-plinth px-6 py-5 sm:-mx-8 sm:px-8 lg:mx-0">
        <p className="text-[10px] font-extrabold tracking-[0.3em] text-ddw-charcoal uppercase">
          Featured Video &amp; Reel Showcases
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          {item.externalLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-ddw-charcoal px-4 py-2.5 text-[10.5px] font-bold tracking-[0.2em] text-ddw-ivory uppercase transition-colors hover:bg-ddw-champagne hover:text-ddw-charcoal"
            >
              <span>
                {link.label} ({link.platform})
              </span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    )
  }

  return null
}
