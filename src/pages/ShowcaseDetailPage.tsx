import { useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { Maximize2 } from 'lucide-react'
import {
  SHOWCASE_ITEMS,
  TRANSLATION_DATA,
  getShowcaseBySlug,
  type ShowcaseItem,
  type ShowcaseMediaItem,
} from '@/lib/showcase-data'
import { buildWhatsAppUrl } from '@/lib/site-config'
import { LazyImage } from '@/components/common/LazyImage'
import { DetailChapterInsert } from '@/components/sections/detail/DetailChapterInsert'
import { DetailEditorialGallery } from '@/components/sections/detail/DetailEditorialGallery'
import { DetailLightboxModal } from '@/components/sections/detail/DetailLightboxModal'

interface ShowcaseDetailContentProps {
  item: ShowcaseItem
  prevItem: ShowcaseItem
  nextItem: ShowcaseItem
}

function ShowcaseDetailContent({
  item,
  prevItem,
  nextItem,
}: ShowcaseDetailContentProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)
  const [entered, setEntered] = useState(false)

  const frames: ShowcaseMediaItem[] = useMemo(() => {
    const rawGallery =
      item.layout === 'translation'
        ? TRANSLATION_DATA.equipment.map((eq) => ({
            title: eq.title,
            caption: eq.caption,
            photo: eq.photo,
          }))
        : item.gallery

    const heroFrame: ShowcaseMediaItem = {
      title: item.title,
      caption: item.headline,
      photo: item.coverPhoto,
    }

    const deduped = rawGallery.filter((g) => g.photo !== item.coverPhoto)
    return [heroFrame, ...deduped]
  }, [item])

  const galleryFrames = frames.slice(1)

  return (
    <motion.article
      initial={{ y: '48vh', opacity: 0.4 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.64, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={() => setEntered(true)}
      style={entered ? { transform: 'none' } : undefined}
      className="relative"
    >
      {/* 1. FULL-BLEED STICKY HERO (100svh so rounded Ivory sheet overlaps photo corners right on load) */}
      <section className="sticky top-0 z-10 h-[100svh] min-h-[600px] w-full overflow-hidden bg-ddw-charcoal">
        <img
          src={item.coverPhoto}
          alt={item.coverAlt}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />

        {/* Balanced top & bottom cinematic gradient for razor-sharp white typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/65"
        />

        {/* Overlay Typography matching Your Creative Case Study Hero */}
        <div className="yc-container absolute inset-0 flex flex-col items-center justify-between pt-[86px] pb-[128px] text-center md:pt-[22px] md:pb-[144px]">
          {/* Top-Center Monumental White Title */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="font-[family-name:var(--font-display)] max-w-[16ch] text-[40px] leading-[0.94] font-bold tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)] sm:max-w-[20ch] sm:text-[62px] lg:max-w-[18ch] lg:text-[82px]"
          >
            {item.title}
          </motion.h1>

          {/* Bottom-Center White Editorial Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto flex max-w-2xl flex-col items-center gap-4"
          >
            <p className="font-[family-name:var(--font-display)] text-[20px] leading-[1.2] font-semibold tracking-[-0.015em] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)] sm:text-[26px] md:text-[32px]">
              {item.headline}
            </p>
          </motion.div>
        </div>

        {/* Unobtrusive Zoom button to inspect full uncropped hero image in lightbox */}
        <button
          type="button"
          onClick={() => setLightboxIdx(0)}
          aria-label={`Inspect full hero image: ${item.title}`}
          className="absolute right-5 bottom-16 z-20 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/35 bg-black/35 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.06em] text-white uppercase backdrop-blur-md transition-colors hover:bg-white hover:text-ddw-charcoal md:right-8 md:bottom-20"
        >
          <Maximize2 className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Full Image</span>
        </button>
      </section>

      {/* 2. SLIDING IVORY CONTENT SHEET (pulled up over photo so rounded corners show immediately) */}
      <div className="relative z-20 -mt-10 rounded-t-[26px] bg-ddw-ivory shadow-[0_-18px_50px_rgba(17,17,17,0.18)] md:-mt-14 md:rounded-t-[36px]">
        {/* Subtle 3-2-3 hairline guides inside the opaque sliding Ivory sheet */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden lg:grid lg:grid-cols-8 lg:gap-7 lg:px-[30px]"
        >
          <div className="col-span-3 -mr-[14px] border-r border-ddw-charcoal/[0.075]" />
          <div className="col-span-3 col-start-6 -ml-[14px] border-l border-ddw-charcoal/[0.075]" />
        </div>

        {/* 8-Column Case Study Metadata & Narrative Bar */}
        <section className="relative z-10 pt-12 pb-14 md:pt-16 md:pb-20">
          <div className="yc-container">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-8 lg:gap-7">
              {/* Left Metadata Column (3 cols) */}
              <div className="space-y-6 lg:col-span-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ddw-charcoal/12 pb-4 lg:justify-start lg:border-b-0 lg:pb-0">
                  <span className="text-[11px] font-bold tracking-[0.14em] text-ddw-charcoal uppercase lg:rounded-full lg:bg-ddw-white lg:px-4 lg:py-1.5 lg:font-semibold lg:tracking-[0.06em] lg:shadow-xs">
                    {item.category}
                  </span>
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-ddw-stone-dark uppercase lg:rounded-full lg:border lg:border-ddw-charcoal/20 lg:px-3.5 lg:py-1.5 lg:tracking-[0.06em]">
                    {item.year}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                  <div className="text-left">
                    <p className="text-[11px] font-bold tracking-[0.12em] text-ddw-stone-dark uppercase">
                      Entity
                    </p>
                    <p className="mt-1 text-[15px] font-semibold text-ddw-charcoal">
                      {item.brand}
                    </p>
                  </div>
                  <div className="text-right lg:text-left">
                    <p className="text-[11px] font-bold tracking-[0.12em] text-ddw-stone-dark uppercase">
                      Discipline
                    </p>
                    <p className="mt-1 text-[15px] font-semibold text-ddw-charcoal">
                      {item.pillar}
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={buildWhatsAppUrl(item.whatsappPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="yc-pill-btn px-5 py-2.5 text-[12px]"
                  >
                    <span aria-hidden="true" className="yc-arrow-in">
                      &rarr;
                    </span>
                    <span>Inquire on WhatsApp</span>
                    <span aria-hidden="true" className="yc-arrow-out">
                      &rarr;
                    </span>
                  </a>
                </div>
              </div>

              {/* Right Story Summary & Key Highlights (5 cols) */}
              <div className="lg:col-span-5">
                <p className="text-[19px] leading-[1.42] text-ddw-charcoal md:text-[23px]">
                  {item.summary}
                </p>

                <ul className="mt-8 grid grid-cols-1 gap-3 border-t border-ddw-charcoal/10 pt-6 sm:grid-cols-2">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-[14.5px] leading-[1.45] text-ddw-stone-dark"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ddw-champagne" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Special Chapter Module Insert (Leadership / MURI / Awards / Translation / Backstagers / Video Links) */}
        <section className="relative z-10 pb-14 md:pb-20">
          <div className="yc-container">
            <DetailChapterInsert item={item} />
          </div>
        </section>

        {/* Borderless 3-2-3 Editorial Gallery (2-zone large & 3-zone small rhythm, zero plinth box) */}
        <DetailEditorialGallery
          slug={item.slug}
          frames={galleryFrames}
          onOpenLightbox={(frameIdx) => setLightboxIdx(frameIdx)}
        />

        {/* Clean Ivory Editorial Previous & Next Project Switcher — 2-column side-by-side on mobile, 3-2-3 on desktop */}
        <section
          aria-label="Adjacent project navigation"
          className="relative z-10 border-t border-ddw-charcoal/12 py-12 md:py-24"
        >
          <div className="yc-container">
            <div className="grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-8 lg:gap-7">
              {/* Left (Zone 1): Previous Project — left-aligned on mobile & desktop */}
              <div className="flex flex-col justify-between gap-4 sm:gap-6 lg:col-span-3">
                <div>
                  <p className="hidden text-[11px] font-bold tracking-[0.18em] text-ddw-stone-dark uppercase md:block">
                    Previous Project
                  </p>

                  <h2 className="font-[family-name:var(--font-display)] text-[18px] leading-[1.06] font-bold tracking-[-0.025em] text-ddw-charcoal sm:text-[26px] md:mt-3 md:text-[34px] lg:text-[42px]">
                    {prevItem.title}
                  </h2>

                  <p className="mt-1.5 max-w-md text-[11px] leading-[1.4] text-ddw-stone-dark sm:mt-2.5 sm:text-[13px] md:mt-3 md:text-[15.5px]">
                    {prevItem.headline}
                  </p>
                </div>

                {/* Button + Photo grouped together so Prev Case & Next Case stay perfectly level */}
                <div className="flex flex-col items-start gap-3.5 md:gap-5">
                  <Link
                    to={`/showcase/${prevItem.slug}`}
                    className="yc-pill-btn yc-pill-btn-prev text-[9.5px] tracking-[0.12em]! sm:text-[11px] md:text-[12px] md:tracking-[0.2em]!"
                  >
                    <span
                      aria-hidden="true"
                      className="yc-arrow-prev mr-1.5! sm:mr-2.5! md:mr-3!"
                    >
                      &larr;
                    </span>
                    <span className="sm:hidden">Prev Case</span>
                    <span className="hidden sm:inline">Previous Case</span>
                  </Link>

                  <Link
                    to={`/showcase/${prevItem.slug}`}
                    aria-label={`Open ${prevItem.title}`}
                    className="group/img block w-full overflow-hidden"
                  >
                    <LazyImage
                      src={prevItem.coverPhoto}
                      alt={prevItem.title}
                      className="block h-auto max-h-[120px] w-full object-contain object-left transition-transform duration-700 ease-out group-hover/img:scale-[1.02] sm:max-h-[190px] md:max-h-[280px]"
                    />
                  </Link>
                </div>
              </div>

              {/* Right (Zone 3): Next Project — right-aligned on mobile & desktop */}
              <div className="flex flex-col items-end justify-between gap-4 text-right sm:gap-6 lg:col-span-3 lg:col-start-6 lg:pl-3">
                <div className="flex flex-col items-end">
                  <p className="hidden text-[11px] font-bold tracking-[0.18em] text-ddw-champagne uppercase md:block">
                    Next Project
                  </p>

                  <h2 className="font-[family-name:var(--font-display)] text-[18px] leading-[1.06] font-bold tracking-[-0.025em] text-ddw-charcoal sm:text-[26px] md:mt-3 md:text-[34px] lg:text-[42px]">
                    {nextItem.title}
                  </h2>

                  <p className="mt-1.5 max-w-md text-[11px] leading-[1.4] text-ddw-stone-dark sm:mt-2.5 sm:text-[13px] md:mt-3 md:text-[15.5px]">
                    {nextItem.headline}
                  </p>
                </div>

                {/* Button + Photo grouped together so Prev Case & Next Case stay perfectly level */}
                <div className="flex w-full flex-col items-end gap-3.5 md:gap-5">
                  <Link
                    to={`/showcase/${nextItem.slug}`}
                    className="yc-pill-btn text-[9.5px] tracking-[0.12em]! sm:text-[11px] md:text-[12px] md:tracking-[0.2em]!"
                  >
                    <span aria-hidden="true" className="yc-arrow-in">
                      &rarr;
                    </span>
                    <span className="sm:hidden">Next Case</span>
                    <span className="hidden sm:inline">Explore Next Case</span>
                    <span
                      aria-hidden="true"
                      className="yc-arrow-out ml-1.5! sm:ml-2.5! md:ml-3!"
                    >
                      &rarr;
                    </span>
                  </Link>

                  <Link
                    to={`/showcase/${nextItem.slug}`}
                    aria-label={`Open ${nextItem.title}`}
                    className="group/img block w-full overflow-hidden"
                  >
                    <LazyImage
                      src={nextItem.coverPhoto}
                      alt={nextItem.title}
                      className="block h-auto max-h-[120px] w-full object-contain object-right transition-transform duration-700 ease-out group-hover/img:scale-[1.02] sm:max-h-[190px] md:max-h-[280px]"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <DetailLightboxModal
        title={item.title}
        frames={frames}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(nextIdx) => setLightboxIdx(nextIdx)}
      />
    </motion.article>
  )
}

export function ShowcaseDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const item = getShowcaseBySlug(slug)

  if (!item) {
    return <Navigate to="/" replace />
  }

  const currentIdx = SHOWCASE_ITEMS.findIndex((entry) => entry.slug === item.slug)
  const prevItem =
    SHOWCASE_ITEMS[
      (currentIdx - 1 + SHOWCASE_ITEMS.length) % SHOWCASE_ITEMS.length
    ]
  const nextItem = SHOWCASE_ITEMS[(currentIdx + 1) % SHOWCASE_ITEMS.length]

  return (
    <ShowcaseDetailContent
      key={item.slug}
      item={item}
      prevItem={prevItem}
      nextItem={nextItem}
    />
  )
}
