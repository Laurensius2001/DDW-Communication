import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { LazyImage } from '@/components/common/LazyImage'
import { MobileScrollPhoto } from '@/components/common/MobileScrollPhoto'
import { YcFloatingCursor } from '@/components/common/YcFloatingCursor'

gsap.registerPlugin(ScrollTrigger)

export interface YcChapterProject {
  slug: string
  title: string
  summary: string
  category: string
  photo: string
  alt: string
}

interface YcSectorChapterProps {
  title: string
  description: string
  ctaLabel: string
  ctaHref: string
  layout: 'staggered-3' | 'split-3-5'
  projects: YcChapterProject[]
}

export function YcSectorChapter({
  title,
  description,
  ctaLabel,
  ctaHref,
  layout,
  projects,
}: YcSectorChapterProps) {
  const gridRef = useRef<HTMLDivElement | null>(null)

  useLayoutEffect(() => {
    const grid = gridRef.current
    if (!grid) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(min-width: 1024px)', () => {
        const parallaxCards = grid.querySelectorAll<HTMLElement>('[data-yc-parallax]')
        parallaxCards.forEach((card) => {
          const shift = Number(card.dataset.ycParallax ?? '32')
          gsap.fromTo(
            card,
            { y: shift },
            {
              y: -shift * 0.65,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.15,
              },
            },
          )
        })
      })
    }, grid)

    return () => ctx.revert()
  }, [])

  const renderCard = (
    project: YcChapterProject,
    wrapperClass: string,
    parallaxAmount?: number,
  ) => (
    <MobileScrollPhoto
      key={`${project.slug}-${project.title}`}
      dataParallax={parallaxAmount}
      className={wrapperClass}
    >
      <Link
        to={`/showcase/${project.slug}`}
        className="group block lg:cursor-none"
      >
        <div className="relative w-full overflow-hidden">
          <LazyImage
            src={project.photo}
            alt={project.alt}
            className="block h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />

          {/* Signature floating white oval category pill */}
          <span className="absolute top-4 left-4 rounded-full bg-ddw-white px-3.5 py-1 text-[11px] font-semibold tracking-[0.06em] text-ddw-charcoal uppercase shadow-sm transition-all duration-300 md:top-5 md:left-5 md:px-4 md:py-1.5 md:text-[12px] lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
            {project.category}
          </span>
        </div>

        <p className="mt-3.5 text-[15px] leading-[1.35] text-ddw-stone-dark md:mt-4 md:text-[17px]">
          <strong className="font-bold text-ddw-charcoal">
            {project.title} &mdash;
          </strong>{' '}
          {project.summary}
        </p>
      </Link>
    </MobileScrollPhoto>
  )

  return (
    <section className="relative z-20 border-t border-ddw-charcoal/10 py-16 md:py-24 lg:py-28">
      <div className="yc-container">
        {/* Signature Your Creative BigTitle Header aligned to 8-col 3-2-3 grid */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-8 lg:gap-7">
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <h3 className="font-[family-name:var(--font-display)] text-[44px] leading-[0.94] font-bold tracking-[-0.03em] text-ddw-charcoal sm:text-[62px] lg:text-[82px]">
              {title}
            </h3>
          </motion.div>

          {/* Description + Dual-Arrow Pill aligned cleanly inside Column 6 with breathing room from hairline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 lg:col-start-6 lg:pl-3"
          >
            <p className="text-[15px] leading-[1.45] text-ddw-stone-dark md:text-[17px]">
              {description}
            </p>
            <div className="mt-5">
              <Link
                to={ctaHref}
                className="yc-pill-btn px-5 py-2 text-[12px] md:text-[13px]"
              >
                <span aria-hidden="true" className="yc-arrow-in">
                  &rarr;
                </span>
                <span>{ctaLabel}</span>
                <span aria-hidden="true" className="yc-arrow-out">
                  &rarr;
                </span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Asymmetric Rounded Showcase Grid with Zero-Lag Floating Cursor Pill */}
        <YcFloatingCursor containerRef={gridRef} label="View Case" />
        <div
          ref={gridRef}
          className="relative mt-12 md:mt-16 lg:mt-20 lg:cursor-none"
        >
          {layout === 'staggered-3' ? (
            /* Exact Your Creative 3-2-3 Row: Left (3 cols) + Centered Middle (2 cols) + Offset Right (3 cols) */
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-8 lg:items-center lg:gap-7">
              {projects[0] && renderCard(projects[0], 'lg:col-span-3', undefined)}
              {projects[1] && renderCard(projects[1], 'lg:col-span-2', 26)}
              {projects[2] &&
                renderCard(projects[2], 'lg:col-span-3 lg:mt-16', 36)}
            </div>
          ) : (
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-8 lg:gap-7">
              {projects[0] && renderCard(projects[0], 'lg:col-span-3', undefined)}
              {projects[1] &&
                renderCard(projects[1], 'lg:col-span-5 lg:mt-12', 36)}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
