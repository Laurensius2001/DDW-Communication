import { Link } from 'react-router-dom'
import type { ShowcaseItem } from '@/lib/showcase-data'
import { buildWhatsAppUrl } from '@/lib/site-config'

interface DetailSidebarProps {
  item: ShowcaseItem
  nextItem: ShowcaseItem
}

export function DetailSidebar({ item, nextItem }: DetailSidebarProps) {
  return (
    <>
      {/* MOBILE EDITORIAL HEADER & METADATA (< lg) */}
      <div className="animate-meta-in space-y-8 pt-2 pb-4 lg:hidden">
        <h1 className="font-editorial text-center text-[12.5vw] leading-[0.88] tracking-[-0.02em] text-ddw-champagne uppercase break-words sm:text-6xl">
          {item.title}
        </h1>

        <div className="space-y-6 text-[12px] leading-[1.58]">
          <div className="grid grid-cols-12 gap-2">
            <span className="col-span-3 text-ddw-stone-dark">About</span>
            <p className="col-span-9 font-medium text-ddw-charcoal">
              {item.summary}
            </p>
          </div>

          <div className="grid grid-cols-12 gap-2">
            <div className="col-span-3 space-y-1 text-ddw-stone-dark">
              <span className="block">Brand</span>
              <span className="block">Scope</span>
            </div>
            <div className="col-span-4 space-y-1 font-semibold text-ddw-charcoal">
              <span className="block">{item.brand}</span>
              <span className="block">{item.category}</span>
            </div>
            <div className="col-span-5 grid grid-cols-12 items-start gap-1">
              <span className="col-span-5 text-ddw-stone-dark">Period</span>
              <span className="col-span-7 font-semibold text-ddw-charcoal">
                {item.year}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2">
            <span className="col-span-3 text-ddw-stone-dark">Highlights</span>
            <div className="col-span-9 space-y-1 font-medium text-ddw-charcoal">
              {item.highlights.map((point) => (
                <div key={point}>{point}</div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-12 items-center gap-2 pt-2">
            <div className="col-span-9 col-start-4 flex flex-wrap items-center justify-between gap-4">
              <a
                href={buildWhatsAppUrl(item.whatsappPrompt)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] font-bold text-ddw-charcoal underline underline-offset-4 transition-colors hover:text-ddw-champagne"
              >
                Inquire on WhatsApp &rarr;
              </a>
              <Link
                to="/"
                className="text-[11px] font-bold tracking-wider text-ddw-stone-dark uppercase underline underline-offset-4 transition-colors hover:text-ddw-charcoal"
              >
                &larr; Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* LEFT FIXED SIDEBAR (Desktop Only — Stationary & Vertically Centered) */}
      <aside className="hidden pr-6 lg:col-span-3 lg:flex lg:h-full lg:flex-col lg:justify-between lg:pt-32 lg:pb-7">
        <div className="space-y-5 lg:my-auto">
          <Link
            to="/"
            className="animate-meta-in inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-ddw-stone-dark uppercase transition-colors hover:text-ddw-champagne"
            style={{ animationDelay: '60ms' }}
          >
            <span>&larr;</span>
            <span>Back to Home</span>
          </Link>

          <div
            className="animate-meta-in grid grid-cols-12 gap-2 text-[12px] leading-[1.6]"
            style={{ animationDelay: '120ms' }}
          >
            <span className="col-span-3 text-ddw-stone-dark">About</span>
            <p className="col-span-9 font-medium text-ddw-charcoal">
              {item.summary}
            </p>
          </div>

          <div
            className="animate-meta-in grid grid-cols-12 gap-x-2 gap-y-2 text-[11.5px] leading-snug"
            style={{ animationDelay: '180ms' }}
          >
            <span className="col-span-3 text-ddw-stone-dark">Brand</span>
            <span className="col-span-4 font-semibold text-ddw-charcoal">
              {item.brand}
            </span>
            <span className="col-span-2 text-ddw-stone-dark">Year</span>
            <span className="col-span-3 font-semibold text-ddw-charcoal">
              {item.year}
            </span>

            <span className="col-span-3 text-ddw-stone-dark">Chapter</span>
            <span className="col-span-9 font-semibold text-ddw-charcoal">
              {item.chapter}
            </span>

            <span className="col-span-3 text-ddw-stone-dark">Scope</span>
            <span className="col-span-9 font-semibold text-ddw-charcoal">
              {item.category}
            </span>
          </div>

          <div
            className="animate-meta-in grid grid-cols-12 gap-2 text-[11.5px] leading-snug"
            style={{ animationDelay: '240ms' }}
          >
            <span className="col-span-3 text-ddw-stone-dark">Key Points</span>
            <div className="col-span-9 space-y-1.5 font-medium text-ddw-charcoal">
              {item.highlights.map((point) => (
                <div key={point} className="leading-[1.48]">
                  {point}
                </div>
              ))}
            </div>
          </div>

          <div
            className="animate-meta-in flex flex-col items-start gap-2.5 pt-2"
            style={{ animationDelay: '300ms' }}
          >
            <a
              href={buildWhatsAppUrl(item.whatsappPrompt)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12.5px] font-bold text-ddw-champagne underline underline-offset-4 transition-colors hover:text-ddw-charcoal"
            >
              Inquire on WhatsApp &rarr;
            </a>

            <Link
              to={`/showcase/${nextItem.slug}`}
              className="text-left text-[13.5px] font-bold text-ddw-charcoal underline decoration-ddw-charcoal underline-offset-4 transition-colors hover:text-ddw-champagne hover:decoration-ddw-champagne"
            >
              Next: {nextItem.title} &rarr;
            </Link>
          </div>
        </div>

        <div
          className="animate-meta-in hidden pt-2 text-[11px] tracking-[0.12em] text-ddw-stone-dark uppercase lg:block"
          style={{ animationDelay: '340ms' }}
        >
          Scroll to explore · Click visual to zoom
        </div>
      </aside>
    </>
  )
}
