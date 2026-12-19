import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowDown, Maximize2 } from 'lucide-react'
import {
  SHOWCASE_ITEMS,
  TRANSLATION_DATA,
  getShowcaseBySlug,
  type ShowcaseItem,
  type ShowcaseMediaItem,
} from '@/lib/showcase-data'
import { SITE_CONFIG, buildWhatsAppUrl } from '@/lib/site-config'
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
  const [hasScrolled, setHasScrolled] = useState(false)
  const contentSheetRef = useRef<HTMLDivElement | null>(null)

  const isMuriHero = item.layout === 'national-achievements'
  const isIntlHero = item.layout === 'international-recognition'
  const isBackstagersHero = item.layout === 'backstagers'
  const isOverlayHero = isMuriHero || isIntlHero
  const isSoftDimmedHero =
    isOverlayHero || isBackstagersHero || item.layout === 'translation'
  const muriRecords = SITE_CONFIG.achievements.muriRecords
  const intlRecognitions = SITE_CONFIG.achievements.internationalRecognitions

  useEffect(() => {
    const onScroll = () => {
      setHasScrolled(window.scrollY > 36)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleScrollToDetails = () => {
    contentSheetRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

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
          className={
            isSoftDimmedHero
              ? 'h-full w-full scale-[1.03] object-cover object-center blur-[2.5px] brightness-[0.82]'
              : 'h-full w-full object-cover object-center'
          }
        />

        {/* Balanced top & bottom cinematic gradient for razor-sharp white typography */}
        <div
          aria-hidden="true"
          className={
            isSoftDimmedHero
              ? 'pointer-events-none absolute inset-0 bg-gradient-to-b from-black/62 via-black/42 to-black/72'
              : 'pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/65'
          }
        />

        {/* Overlay Typography matching Your Creative Case Study Hero */}
        <div className="yc-container absolute inset-0 flex flex-col items-center justify-between pt-[86px] pb-[106px] text-center md:pt-[26px] md:pb-[116px]">
          {/* Top-Center Monumental White Title */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <h1 className="font-[family-name:var(--font-display)] max-w-[16ch] text-[38px] leading-[0.94] font-bold tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)] sm:max-w-[20ch] sm:text-[62px] lg:max-w-[18ch] lg:text-[82px]">
              {item.title}
            </h1>
            {isMuriHero && (
              <p className="mt-2.5 text-[11px] font-bold tracking-[0.26em] text-ddw-champagne-soft uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:mt-3 sm:text-[13px]">
                {item.headline}
              </p>
            )}
            {isIntlHero && (
              <p className="mt-2.5 text-[10.5px] font-bold tracking-[0.22em] text-ddw-champagne-soft uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:mt-3 sm:text-[12.5px]">
                1 Individual CEO Award &middot; 2 Corporate Nominations
              </p>
            )}
          </motion.div>

          {/* National Achievements Hero Overlay: 4 MURI RECORDS lockup + Borderless Floating Typography */}
          {isMuriHero && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="my-auto w-full max-w-5xl"
            >
              {/* Signature centered "4 | MURI RECORDS" architectural lockup flanked by subtle hairlines */}
              <div className="mb-7 flex items-center justify-center gap-5 sm:mb-9 sm:gap-7">
                <span
                  aria-hidden="true"
                  className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-white/25 sm:block"
                />
                <div className="inline-flex items-center gap-3.5 sm:gap-4">
                  <span className="font-[family-name:var(--font-display)] text-[46px] leading-[0.82] font-extrabold tracking-[-0.04em] text-ddw-champagne-soft drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)] sm:text-[56px] md:text-[64px]">
                    4
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-9 w-px bg-ddw-champagne/65 sm:h-11 md:h-12"
                  />
                  <div className="text-left leading-[1.05] drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
                    <span className="font-[family-name:var(--font-display)] block text-[14px] font-medium tracking-[0.26em] text-white/85 uppercase sm:text-[17px] md:text-[19px]">
                      MURI
                    </span>
                    <span className="font-[family-name:var(--font-display)] block text-[18px] font-extrabold tracking-[0.12em] text-white uppercase sm:text-[22px] md:text-[26px]">
                      RECORDS
                    </span>
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-white/25 sm:block"
                />
              </div>

              <div className="grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4 md:gap-x-10 lg:gap-x-12">
                {muriRecords.map((record, idx) => {
                  const isRightOnMobile = idx % 2 === 1
                  return (
                    <div
                      key={record.client}
                      className={
                        isRightOnMobile
                          ? 'text-right md:text-left'
                          : 'text-left'
                      }
                    >
                      <span className="font-[family-name:var(--font-display)] block text-[36px] leading-none font-bold tracking-[-0.04em] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)] sm:text-[44px] md:text-[52px] lg:text-[62px]">
                        {record.year}
                      </span>
                      <span
                        aria-hidden="true"
                        className={
                          isRightOnMobile
                            ? 'mt-2.5 ml-auto block h-[2px] w-7 bg-ddw-champagne md:mt-3.5 md:ml-0'
                            : 'mt-2.5 block h-[2px] w-7 bg-ddw-champagne md:mt-3.5'
                        }
                      />
                      <p className="mt-2.5 text-[12px] font-bold tracking-[0.1em] text-ddw-champagne-soft uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] sm:text-[13px] md:mt-3 md:text-[14px]">
                        {record.client}
                      </p>
                      <p className="mt-1.5 text-[11.5px] leading-[1.45] text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] sm:text-[12.5px] md:text-[13.5px] md:leading-[1.5]">
                        {record.title}
                      </p>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          )}

          {/* International Recognition Hero Overlay: Borderless Floating Typography + Award Logos */}
          {isIntlHero && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="my-auto w-full max-w-5xl"
            >
              <div className="grid grid-cols-1 gap-y-5 md:grid-cols-3 md:gap-x-10 lg:gap-x-14">
                {intlRecognitions.map((rec) => {
                  const isDarkLogo = rec.organization
                    .toLowerCase()
                    .includes('bid')
                  return (
                    <div
                      key={rec.organization}
                      className="flex items-center justify-between gap-4 text-left md:block"
                    >
                      <div>
                        <div className="flex items-center gap-3 md:justify-between md:gap-4">
                          <span className="font-[family-name:var(--font-display)] block text-[34px] leading-none font-bold tracking-[-0.04em] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)] sm:text-[42px] md:text-[52px] lg:text-[62px]">
                            {rec.year}
                          </span>
                          <img
                            src={rec.logo}
                            alt={rec.organization}
                            loading="eager"
                            decoding="async"
                            className={
                              isDarkLogo
                                ? 'hidden h-9 w-auto object-contain brightness-0 invert drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)] md:block lg:h-10'
                                : 'hidden h-11 w-auto object-contain brightness-125 drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] md:block lg:h-12'
                            }
                          />
                        </div>

                        <span
                          aria-hidden="true"
                          className="mt-2 block h-[2px] w-7 bg-ddw-champagne md:mt-3.5"
                        />

                        <p className="mt-2 text-[12.5px] font-bold tracking-[0.1em] text-ddw-champagne-soft uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] sm:text-[13.5px] md:mt-3 md:text-[14.5px]">
                          {rec.organization}
                        </p>
                        <p className="mt-1 text-[12px] leading-[1.4] font-medium text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] sm:text-[13px] md:text-[14px]">
                          {rec.distinction}
                        </p>
                        <p className="mt-0.5 hidden text-[12px] leading-[1.45] text-white/75 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] md:block">
                          {rec.scope}
                        </p>
                      </div>

                      {/* Mobile right-aligned award emblem */}
                      <img
                        src={rec.logo}
                        alt={rec.organization}
                        loading="eager"
                        decoding="async"
                        className={
                          isDarkLogo
                            ? 'h-8 w-auto max-w-[96px] shrink-0 object-contain brightness-0 invert drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)] md:hidden'
                            : 'h-12 w-auto max-w-[96px] shrink-0 object-contain brightness-125 drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] md:hidden'
                        }
                      />
                    </div>
                  )
                })}
              </div>
            </motion.div>
          )}

          {/* Backstagers Network Hero Overlay: Clean Floating Center Statement */}
          {isBackstagersHero && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.78,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="my-auto flex flex-col items-center text-center"
            >
              <span
                aria-hidden="true"
                className="mb-4 block h-[2px] w-10 bg-ddw-champagne"
              />
              <p className="font-[family-name:var(--font-display)] text-[30px] leading-[1.08] font-bold tracking-[-0.025em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.55)] sm:text-[44px] md:text-[54px] lg:text-[62px]">
                Member of Stage Indonesia
              </p>
              <span
                aria-hidden="true"
                className="mt-4 block h-[2px] w-10 bg-ddw-champagne"
              />
            </motion.div>
          )}

          {/* Bottom-Center Editorial Subtitle + Interactive Scroll-Down Cue */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto flex max-w-2xl flex-col items-center gap-4 md:gap-5"
          >
            {!isOverlayHero && (
              <p className="font-[family-name:var(--font-display)] text-[20px] leading-[1.2] font-semibold tracking-[-0.015em] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)] sm:text-[26px] md:text-[32px]">
                {item.headline}
              </p>
            )}

            {/* Clickable Animated Scroll Indicator guiding users down to the detail sheet */}
            <motion.button
              type="button"
              onClick={handleScrollToDetails}
              aria-label="Scroll down to view project details"
              animate={{
                opacity: hasScrolled ? 0 : 1,
                y: hasScrolled ? 8 : 0,
              }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className={
                hasScrolled
                  ? 'pointer-events-none inline-flex flex-col items-center gap-1.5 text-white/85'
                  : 'group inline-flex cursor-pointer flex-col items-center gap-1.5 text-white/90 transition-colors hover:text-ddw-champagne-soft'
              }
            >
              <span className="pl-[0.22em] text-[9.5px] font-bold tracking-[0.22em] uppercase drop-shadow-[0_1px_8px_rgba(0,0,0,0.55)] sm:text-[10px]">
                Scroll for details
              </span>
              <motion.span
                aria-hidden="true"
                animate={{ y: [0, 4, 0] }}
                transition={{
                  duration: 1.65,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/35 bg-black/25 backdrop-blur-sm transition-colors group-hover:border-ddw-champagne-soft group-hover:bg-black/45"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </motion.span>
            </motion.button>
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
      <div
        ref={contentSheetRef}
        id="detail-content-sheet"
        className="relative z-20 -mt-10 rounded-t-[26px] bg-ddw-ivory shadow-[0_-18px_50px_rgba(17,17,17,0.18)] md:-mt-14 md:rounded-t-[36px]"
      >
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

                <div className="flex flex-col items-start gap-3.5 pt-2">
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

                  {item.slug === 'event-portfolio' && (
                    <a
                      href={SITE_CONFIG.contacts.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="yc-pill-btn px-5 py-2.5 text-[12px]"
                    >
                      <span aria-hidden="true" className="yc-arrow-in">
                        &rarr;
                      </span>
                      <span>View More Portfolio</span>
                      <span aria-hidden="true" className="yc-arrow-out">
                        &rarr;
                      </span>
                    </a>
                  )}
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

        {/* Special Chapter Module Insert (Leadership / MURI / Awards / Translation / Backstagers) */}
        {item.layout !== 'gallery' && (
          <section className="relative z-10 pb-14 md:pb-20">
            <div className="yc-container">
              <DetailChapterInsert item={item} />
            </div>
          </section>
        )}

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
