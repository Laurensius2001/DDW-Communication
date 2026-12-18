import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { SHOWCASE_ITEMS, type ShowcaseItem } from '@/lib/showcase-data'
import { cn } from '@/lib/utils'

interface ProjectsHoverHeroProps {
  onJumpToAll: () => void
}

export function ProjectsHoverHero({ onJumpToAll }: ProjectsHoverHeroProps) {
  // Default preview shows the featured Event Portfolio (index 4 or first high-impact item)
  const [hoveredItem, setHoveredItem] = useState<ShowcaseItem>(
    SHOWCASE_ITEMS.find((item) => item.slug === 'event-portfolio') ??
      SHOWCASE_ITEMS[0],
  )
  const [isAllFocused, setIsAllFocused] = useState(true)

  return (
    <section
      aria-labelledby="projects-page-heading"
      className="pt-28 pb-16 md:pt-32 md:pb-24"
    >
      <div className="yc-container">
        {/* Exact 3-2-3 8-column composition matching Your Creative Projects index */}
        <div className="grid min-h-[72vh] grid-cols-1 gap-10 lg:grid-cols-8 lg:gap-7">
          {/* Left 3 cols: Monumental "Projects" Title top + Editorial statement pinned bottom */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-3">
            <motion.h1
              id="projects-page-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-[family-name:var(--font-display)] text-[48px] leading-[0.92] font-bold tracking-[-0.03em] text-ddw-charcoal uppercase sm:text-[64px] lg:text-[72px] xl:text-[82px]"
            >
              BUILT DIFFERENT
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[300px] text-[15px] leading-[1.48] text-ddw-stone-dark md:text-[16px]"
            >
              Our clients face pivotal milestones that demand precision. They
              want to make an impact &mdash; and so do we.
            </motion.p>
          </div>

          {/* Middle 2 cols: Interactive Project Title List (hover swaps right preview photo, click opens detail) */}
          <nav
            aria-label="Project directory index"
            className="lg:col-span-2"
          >
            <ul className="flex flex-col gap-1.5">
              {/* Top editorial manifesto jump-to-all entry */}
              <li className="mb-2.5">
                <button
                  type="button"
                  onClick={onJumpToAll}
                  onMouseEnter={() => setIsAllFocused(true)}
                  onFocus={() => setIsAllFocused(true)}
                  className={cn(
                    'group inline-flex cursor-pointer items-center gap-1.5 py-0.5 text-left font-[family-name:var(--font-display)] text-[13.5px] leading-tight font-bold tracking-[-0.015em] whitespace-nowrap transition-colors duration-200 sm:text-[15px] lg:text-[13px] xl:text-[15px]',
                    isAllFocused
                      ? 'text-ddw-charcoal'
                      : 'text-ddw-stone hover:text-ddw-charcoal',
                  )}
                >
                  <span>
                    More than what we do. It&apos;s what sets us apart.
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className={cn(
                      'h-3.5 w-3.5 shrink-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-4 sm:w-4',
                      isAllFocused
                        ? 'text-ddw-champagne opacity-100 group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:-rotate-45'
                        : 'text-ddw-stone/60 opacity-60 group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:-rotate-45 group-hover:text-ddw-champagne group-hover:opacity-100',
                    )}
                  />
                </button>
              </li>

              {/* All 9 authentic DDW Projects */}
              {SHOWCASE_ITEMS.map((item) => {
                const isActive = !isAllFocused && hoveredItem.slug === item.slug

                return (
                  <li key={item.slug}>
                    <Link
                      to={`/showcase/${item.slug}`}
                      onMouseEnter={() => {
                        setIsAllFocused(false)
                        setHoveredItem(item)
                      }}
                      onFocus={() => {
                        setIsAllFocused(false)
                        setHoveredItem(item)
                      }}
                      className={cn(
                        'group inline-flex items-center gap-2 py-0.5 font-[family-name:var(--font-display)] text-[22px] leading-[1.16] font-bold tracking-[-0.025em] transition-all duration-200 sm:text-[25px] xl:text-[28px]',
                        isActive
                          ? 'translate-x-1 text-ddw-charcoal'
                          : 'text-ddw-stone hover:translate-x-1 hover:text-ddw-charcoal',
                      )}
                    >
                      <span>{item.title}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className={cn(
                          'h-4 w-4 shrink-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-5 sm:w-5',
                          isActive
                            ? 'translate-x-1 -translate-y-0.5 -rotate-45 text-ddw-champagne opacity-100'
                            : 'text-ddw-stone/55 opacity-55 group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:-rotate-45 group-hover:text-ddw-champagne group-hover:opacity-100',
                        )}
                      />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Right 3 cols: Dynamic Hover Preview Photo (sharp 0px edges, pure object-contain) */}
          <div className="lg:col-span-3 lg:col-start-6 lg:pl-3">
            <Link
              to={`/showcase/${hoveredItem.slug}`}
              className="group sticky top-28 block"
            >
              <div className="relative w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={hoveredItem.slug}
                    src={hoveredItem.coverPhoto}
                    alt={hoveredItem.coverAlt}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="block h-auto max-h-[60vh] w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </AnimatePresence>

                <span className="absolute top-4 left-4 rounded-full bg-ddw-white px-4 py-1.5 text-[11px] font-semibold tracking-[0.06em] text-ddw-charcoal uppercase shadow-xs">
                  {hoveredItem.category}
                </span>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-4">
                <p className="text-[15px] leading-[1.4] text-ddw-stone-dark">
                  <strong className="font-bold text-ddw-charcoal">
                    {hoveredItem.title} &mdash;
                  </strong>{' '}
                  {hoveredItem.headline}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
