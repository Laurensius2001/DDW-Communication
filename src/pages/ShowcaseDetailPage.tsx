import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import {
  SHOWCASE_ITEMS,
  TRANSLATION_DATA,
  getShowcaseBySlug,
  type ShowcaseItem,
  type ShowcaseMediaItem,
} from '@/lib/showcase-data'
import { DetailSidebar } from '@/components/sections/detail/DetailSidebar'
import { DetailMinimapRail } from '@/components/sections/detail/DetailMinimapRail'
import { DetailLightboxModal } from '@/components/sections/detail/DetailLightboxModal'
import { DetailChapterInsert } from '@/components/sections/detail/DetailChapterInsert'

interface ShowcaseDetailContentProps {
  item: ShowcaseItem
  nextItem: ShowcaseItem
}

function ShowcaseDetailContent({ item, nextItem }: ShowcaseDetailContentProps) {
  const [activeFrame, setActiveFrame] = useState(0)
  const [loadedFrames, setLoadedFrames] = useState<number[]>([0, 1])
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true,
  )
  const scrollContainerRef = useRef<HTMLDivElement>(null)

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

  const totalFrames = frames.length

  const markFramesLoaded = (indices: number[]) => {
    setLoadedFrames((prev) => {
      const additions = indices.filter(
        (i) => i >= 0 && i < totalFrames && !prev.includes(i),
      )
      return additions.length > 0 ? [...prev, ...additions] : prev
    })
  }

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const container = scrollContainerRef.current
    const useContainerRoot = isDesktop && container !== null
    const frameEls = document.querySelectorAll(
      '#detail-gallery-stack figure[data-frame-idx]',
    )

    // Active frame observer for minimap highlight
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idxAttr = entry.target.getAttribute('data-frame-idx')
            if (idxAttr !== null) {
              setActiveFrame(Number(idxAttr))
            }
          }
        })
      },
      {
        root: useContainerRoot ? container : null,
        rootMargin: '-25% 0px -45% 0px',
        threshold: 0.1,
      },
    )

    // Progressive lazy-loading observer: images only start loading when approaching viewport
    const lazyObserver = new IntersectionObserver(
      (entries) => {
        const toLoad: number[] = []
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idxAttr = entry.target.getAttribute('data-frame-idx')
            if (idxAttr !== null) {
              const idx = Number(idxAttr)
              toLoad.push(idx, idx + 1)
            }
            lazyObserver.unobserve(entry.target)
          }
        })
        if (toLoad.length > 0) {
          setLoadedFrames((prev) => {
            const additions = toLoad.filter(
              (i) => i >= 0 && i < totalFrames && !prev.includes(i),
            )
            return additions.length > 0 ? [...prev, ...additions] : prev
          })
        }
      },
      {
        root: useContainerRoot ? container : null,
        rootMargin: '280px 0px',
        threshold: 0.01,
      },
    )

    frameEls.forEach((el) => {
      activeObserver.observe(el)
      lazyObserver.observe(el)
    })

    return () => {
      activeObserver.disconnect()
      lazyObserver.disconnect()
    }
  }, [isDesktop, totalFrames])

  const scrollToFrame = (fIdx: number) => {
    markFramesLoaded([fIdx, fIdx + 1])
    const target = document.getElementById(`frame-${fIdx}`)
    const container = scrollContainerRef.current
    if (!target) return

    if (window.innerWidth >= 1024 && container) {
      const containerTop = container.getBoundingClientRect().top
      const targetTop = target.getBoundingClientRect().top
      const offsetTop = container.scrollTop + (targetTop - containerTop) - 48
      container.scrollTo({ top: offsetTop, behavior: 'smooth' })
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY - 120
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  const handleOpenLightbox = (fIdx: number) => {
    markFramesLoaded([fIdx - 1, fIdx, fIdx + 1])
    setLightboxIdx(fIdx)
  }

  const handleSectionWheel = (e: React.WheelEvent<HTMLElement>) => {
    const container = scrollContainerRef.current
    if (window.innerWidth < 1024 || !container) return
    if (!container.contains(e.target as Node)) {
      container.scrollTop += e.deltaY
    }
  }

  return (
    <section
      id="view-project"
      onWheel={handleSectionWheel}
      className="min-h-screen px-5 pt-28 pb-16 sm:px-8 lg:h-screen lg:overflow-hidden lg:px-10 lg:pt-0 lg:pb-0"
    >
      <div className="relative grid grid-cols-1 items-start gap-8 lg:h-full lg:grid-cols-12 lg:gap-6">
        {/* LEFT FIXED SIDEBAR (Desktop) + MOBILE METADATA HEADER */}
        <DetailSidebar item={item} nextItem={nextItem} />

        {/* CENTER INDEPENDENTLY SCROLLABLE EDITORIAL GALLERY STACK (Desktop only; native smooth scroll on mobile) */}
        <div
          id="detail-scroll-container"
          ref={scrollContainerRef}
          data-lenis-prevent={isDesktop ? '' : undefined}
          className="no-scrollbar lg:col-span-8 lg:h-full lg:overflow-y-auto lg:px-2"
        >
          <div
            id="detail-gallery-stack"
            className="mx-auto max-w-[720px] space-y-8 pb-16 lg:space-y-14 lg:pt-36 lg:pb-24 xl:max-w-[800px] xl:pt-40"
          >
            {frames.map((frame, fIdx) => {
              if (fIdx === 0) {
                return (
                  <div key={`${item.slug}-hero-wrap`} className="space-y-10">
                    <figure
                      id={`frame-${fIdx}`}
                      data-frame-idx={fIdx}
                      className="relative pb-0 lg:pb-6"
                    >
                      <div className="animate-detail-hero flex w-full justify-center">
                        <img
                          src={frame.photo}
                          alt={frame.title}
                          loading="eager"
                          decoding="async"
                          fetchPriority="high"
                          onClick={() => handleOpenLightbox(fIdx)}
                          className="block h-auto max-h-[72vh] w-auto max-w-full cursor-zoom-in object-contain"
                        />
                      </div>

                      {/* Monumental Editorial Title Overlapping Bottom-Right (Desktop Only) */}
                      <h1
                        className="font-editorial animate-meta-in pointer-events-none relative z-10 -mt-10 hidden text-right text-[5.4vw] leading-[0.84] tracking-[-0.02em] text-ddw-champagne select-none lg:-mr-10 lg:block xl:-mr-16"
                        style={{ animationDelay: '180ms' }}
                      >
                        {item.title}
                      </h1>
                    </figure>

                    {/* Structured Chapter Insert (Leadership, MURI, Badges, Translation, Backstagers, Video Links) */}
                    <DetailChapterInsert item={item} />
                  </div>
                )
              }

              const isLoaded = loadedFrames.includes(fIdx)

              return (
                <figure
                  key={`${item.slug}-${fIdx}`}
                  id={`frame-${fIdx}`}
                  data-frame-idx={fIdx}
                  className="animate-meta-in"
                  style={{
                    animationDelay: `${220 + Math.min(fIdx, 4) * 55}ms`,
                  }}
                >
                  <div className="flex w-full justify-center">
                    {isLoaded ? (
                      <img
                        src={frame.photo}
                        alt={frame.title}
                        loading="lazy"
                        decoding="async"
                        onClick={() => handleOpenLightbox(fIdx)}
                        className="block h-auto max-h-[74vh] w-auto max-w-full cursor-zoom-in object-contain"
                      />
                    ) : (
                      <div className="flex aspect-[16/10] w-full animate-pulse items-center justify-center bg-ddw-plinth/60 font-mono text-[11px] tracking-[0.2em] text-ddw-stone-dark uppercase">
                        {String(fIdx + 1).padStart(2, '0')} /{' '}
                        {String(totalFrames).padStart(2, '0')}
                      </div>
                    )}
                  </div>
                  <figcaption className="mt-3.5 flex flex-col items-start gap-1 text-left">
                    <span className="text-[11px] font-extrabold tracking-[0.14em] text-ddw-charcoal uppercase">
                      {String(fIdx + 1).padStart(2, '0')} · {frame.title}
                    </span>
                    <span className="max-w-xl font-[family-name:var(--font-body)] text-[12px] text-ddw-stone-dark">
                      {frame.caption}
                    </span>
                  </figcaption>
                </figure>
              )
            })}

            {/* Bottom Next Chapter Transition Plate */}
            <div className="flex flex-col justify-between gap-6 border-t border-ddw-charcoal/12 pt-12 pb-6 sm:flex-row sm:items-end">
              <div>
                <span className="mb-2 block text-[10px] font-bold tracking-[0.3em] text-ddw-stone-dark uppercase">
                  Next Chapter
                </span>
                <Link
                  to={`/showcase/${nextItem.slug}`}
                  className="font-editorial block text-left text-4xl leading-none text-ddw-charcoal transition-colors hover:text-ddw-champagne sm:text-6xl"
                >
                  {nextItem.title} &rarr;
                </Link>
              </div>
              <Link
                to="/"
                className="self-start text-[11px] font-bold tracking-[0.2em] text-ddw-stone-dark uppercase underline underline-offset-4 transition-colors hover:text-ddw-charcoal sm:self-end"
              >
                All Credentials
              </Link>
            </div>
          </div>
        </div>

        {/* FAR RIGHT FIXED THUMBNAIL MINIMAP RAIL */}
        <DetailMinimapRail
          slug={item.slug}
          frames={frames}
          activeFrame={activeFrame}
          loadedFrames={loadedFrames}
          onJumpToFrame={scrollToFrame}
        />
      </div>

      {/* FULLSCREEN LIGHTBOX & SLIDE MODAL */}
      <DetailLightboxModal
        title={item.title}
        frames={frames}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(nextIdx) => {
          markFramesLoaded([nextIdx - 1, nextIdx, nextIdx + 1])
          setLightboxIdx(nextIdx)
        }}
      />
    </section>
  )
}

export function ShowcaseDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const item = getShowcaseBySlug(slug)

  if (!item) {
    return <Navigate to="/" replace />
  }

  const currentIdx = SHOWCASE_ITEMS.findIndex((entry) => entry.slug === item.slug)
  const nextItem = SHOWCASE_ITEMS[(currentIdx + 1) % SHOWCASE_ITEMS.length]

  return (
    <ShowcaseDetailContent key={item.slug} item={item} nextItem={nextItem} />
  )
}
