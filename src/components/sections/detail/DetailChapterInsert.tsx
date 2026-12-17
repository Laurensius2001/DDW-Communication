import { BRAND_ASSETS, SITE_CONFIG } from '@/lib/site-config'
import { TRANSLATION_DATA, type ShowcaseItem } from '@/lib/showcase-data'
import { LazyImage } from '@/components/common/LazyImage'

interface DetailChapterInsertProps {
  item: ShowcaseItem
}

export function DetailChapterInsert({ item }: DetailChapterInsertProps) {
  if (item.layout === 'team-leadership') {
    const { commissioner, ceo } = SITE_CONFIG.leadership

    return (
      <div className="border-t border-ddw-charcoal/12 pt-10 md:pt-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-8 lg:gap-7">
          {/* Center Title (appears first on mobile, strictly centered in middle 2 cols on desktop) */}
          <div className="order-first flex flex-col items-start justify-center lg:order-2 lg:col-span-2 lg:items-center lg:px-2 lg:text-center">
            <h2 className="font-[family-name:var(--font-display)] text-[42px] leading-[0.94] font-bold tracking-[-0.03em] text-ddw-charcoal sm:text-[54px] lg:text-[42px] xl:text-[54px]">
              Leadership Team
            </h2>
            <p className="mt-3 text-[16px] font-bold tracking-[0.14em] text-ddw-champagne uppercase sm:text-[18px] lg:mt-4 lg:text-[16px] xl:text-[19px]">
              PT DDW &middot; PT IDD
            </p>
          </div>

          {/* Left 3 cols (Zone 1): Commissioner Dr. Hendra Noor Saleh */}
          <figure className="group order-2 lg:order-1 lg:col-span-3">
            <div className="w-full overflow-hidden">
              <LazyImage
                src={commissioner.photo}
                alt={commissioner.name}
                className="block h-auto max-h-[520px] w-full object-contain object-left transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>
            <figcaption className="mt-4">
              <p className="text-[11px] font-bold tracking-[0.16em] text-ddw-stone-dark uppercase">
                {commissioner.role}
              </p>
              <h3 className="font-[family-name:var(--font-display)] mt-1.5 text-[22px] leading-[1.18] font-bold tracking-[-0.015em] text-ddw-charcoal md:text-[25px]">
                {commissioner.name}
              </h3>
            </figcaption>
          </figure>

          {/* Right 3 cols (Zone 3): CEO Rizky Aria Diansyah — right-aligned on desktop */}
          <figure className="group order-3 lg:col-span-3 lg:pl-3 lg:text-right">
            <div className="w-full overflow-hidden">
              <LazyImage
                src={ceo.photo}
                alt={ceo.name}
                className="block h-auto max-h-[520px] w-full object-contain object-left transition-transform duration-700 ease-out group-hover:scale-[1.02] lg:object-right"
              />
            </div>
            <figcaption className="mt-4">
              <p className="text-[11px] font-bold tracking-[0.16em] text-ddw-champagne uppercase">
                {ceo.role}
              </p>
              <h3 className="font-[family-name:var(--font-display)] mt-1.5 text-[22px] leading-[1.18] font-bold tracking-[-0.015em] text-ddw-charcoal md:text-[25px]">
                {ceo.name}
              </h3>
            </figcaption>
          </figure>
        </div>
      </div>
    )
  }

  if (item.layout === 'national-achievements') {
    const { muriRecords } = SITE_CONFIG.achievements
    return (
      <div>
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-[family-name:var(--font-display)] text-[26px] leading-none font-bold tracking-[-0.025em] text-ddw-charcoal md:text-[32px]">
            4 Verified MURI Records
          </h2>
          <p className="text-[11px] font-bold tracking-[0.16em] text-ddw-stone-dark uppercase">
            Museum Rekor Dunia Indonesia
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-5 gap-y-9 border-y border-ddw-charcoal/12 py-9 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-ddw-charcoal/12 lg:py-10">
          {muriRecords.map((record, idx) => (
            <div
              key={record.client}
              className={
                idx % 2 === 1
                  ? 'text-right lg:px-8 lg:text-left last:lg:pr-0'
                  : 'text-left lg:px-8 first:lg:pl-0'
              }
            >
              <span className="font-[family-name:var(--font-display)] block text-[48px] leading-none font-bold tracking-[-0.04em] text-ddw-charcoal sm:text-[52px] md:text-[62px]">
                {record.year}
              </span>
              <h3 className="mt-3.5 text-[15px] font-bold tracking-[-0.01em] text-ddw-charcoal sm:text-[16px] lg:mt-4">
                {record.client}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.45] text-ddw-stone-dark sm:text-[14px] lg:leading-[1.5]">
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
      <div>
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-[family-name:var(--font-display)] text-[26px] leading-none font-bold tracking-[-0.025em] text-ddw-charcoal md:text-[32px]">
            International Distinctions
          </h2>
          <p className="text-[11px] font-bold tracking-[0.16em] text-ddw-stone-dark uppercase">
            1 Individual CEO Award &middot; 2 Corporate Nominations
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 border-y border-ddw-charcoal/12 py-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-ddw-charcoal/12">
          {internationalRecognitions.map((rec) => (
            <div
              key={rec.organization}
              className="flex flex-col justify-between md:px-8 first:md:pl-0 last:md:pr-0"
            >
              <div>
                <div className="mb-5 flex h-11 items-center justify-between gap-3">
                  <img
                    src={rec.logo}
                    alt={rec.organization}
                    loading="lazy"
                    decoding="async"
                    className="max-h-10 w-auto object-contain"
                  />
                  <span className="text-[10.5px] font-bold tracking-[0.16em] text-ddw-champagne uppercase">
                    {rec.isAward ? 'CEO Award' : 'Nomination'}
                  </span>
                </div>
                <p className="font-[family-name:var(--font-display)] text-[44px] leading-none font-bold tracking-[-0.04em] text-ddw-charcoal md:text-[52px]">
                  {rec.year}
                </p>
                <h3 className="mt-3 text-[16px] font-bold text-ddw-charcoal">
                  {rec.organization}
                </h3>
                <p className="mt-1 text-[13.5px] font-semibold text-ddw-champagne">
                  {rec.distinction}
                </p>
              </div>
              <p className="mt-5 text-[11.5px] font-semibold tracking-[0.08em] text-ddw-stone-dark uppercase">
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
      <div className="space-y-12">
        <div className="grid grid-cols-1 gap-8 border-y border-ddw-charcoal/12 py-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-ddw-charcoal/12">
          {TRANSLATION_DATA.services.map((svc) => (
            <div
              key={svc.code}
              className="md:px-8 first:md:pl-0 last:md:pr-0"
            >
              <p className="text-[11px] font-bold tracking-[0.16em] text-ddw-champagne uppercase">
                {svc.code}
              </p>
              <h2 className="font-[family-name:var(--font-display)] mt-2.5 text-[22px] leading-[1.15] font-bold tracking-[-0.02em] text-ddw-charcoal">
                {svc.title}
              </h2>
              <p className="mt-2.5 text-[14px] leading-[1.55] text-ddw-stone-dark">
                {svc.description}
              </p>
            </div>
          ))}
        </div>

        <div>
          <p className="mb-4 text-[11px] font-bold tracking-[0.16em] text-ddw-stone-dark uppercase">
            Selected International Projects
          </p>
          <div className="divide-y divide-ddw-charcoal/12 border-y border-ddw-charcoal/12">
            {TRANSLATION_DATA.selectedProjects.map((proj) => (
              <div
                key={proj.project}
                className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="font-[family-name:var(--font-display)] text-[16px] font-bold text-ddw-champagne">
                      {proj.year}
                    </span>
                    <span className="text-[16px] font-bold text-ddw-charcoal">
                      {proj.client}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[14px] text-ddw-stone-dark">
                    {proj.project}
                  </p>
                </div>
                <span className="text-[11.5px] font-semibold tracking-[0.08em] text-ddw-stone-dark uppercase">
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
      <div className="border-y border-ddw-charcoal/12 py-10 text-center sm:text-left">
        <div className="flex flex-col items-center justify-between gap-6 border-b border-ddw-charcoal/12 pb-7 sm:flex-row sm:items-center">
          <img
            src={network.logo}
            alt="Backstagers Indonesia Event Management Association"
            loading="lazy"
            decoding="async"
            className="max-h-14 w-auto object-contain"
          />
          <div className="flex items-center justify-center gap-5 sm:justify-end">
            <img
              src={BRAND_ASSETS.logos.ddwDark}
              alt="DDW"
              className="h-9 w-9 object-contain"
            />
            <img
              src={BRAND_ASSETS.logos.iddDark}
              alt="IDD COMM"
              className="h-8 w-auto object-contain"
            />
            <img
              src={BRAND_ASSETS.logos.rmjDark}
              alt="RMJ"
              className="h-4 w-auto object-contain"
            />
          </div>
        </div>

        <p className="mx-auto mt-7 max-w-3xl text-[16px] leading-[1.6] text-ddw-charcoal sm:mx-0">
          {network.description}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 border-t border-ddw-charcoal/12 pt-7 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-ddw-charcoal/12">
          {['Event Production', 'Brand Experience', 'Creative Services'].map(
            (pillar) => (
              <div
                key={pillar}
                className="sm:px-7 first:sm:pl-0 last:sm:pr-0"
              >
                <p className="font-[family-name:var(--font-display)] text-[20px] font-bold tracking-[-0.015em] text-ddw-charcoal">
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
      <div className="border-y border-ddw-charcoal/12 py-8">
        <p className="text-[11px] font-bold tracking-[0.16em] text-ddw-stone-dark uppercase">
          Featured Video &amp; Reel Showcases
        </p>
        <div className="mt-5 flex flex-wrap gap-x-8 gap-y-4">
          {item.externalLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="yc-pill-btn text-[12px]"
            >
              <span aria-hidden="true" className="yc-arrow-in">
                &rarr;
              </span>
              <span>
                {link.label} ({link.platform})
              </span>
              <span aria-hidden="true" className="yc-arrow-out">
                &rarr;
              </span>
            </a>
          ))}
        </div>
      </div>
    )
  }

  return null
}
