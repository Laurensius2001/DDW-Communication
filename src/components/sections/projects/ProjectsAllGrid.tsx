import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { SHOWCASE_ITEMS } from '@/lib/showcase-data'
import { LazyImage } from '@/components/common/LazyImage'
import { MobileScrollPhoto } from '@/components/common/MobileScrollPhoto'
import { YcFloatingCursor } from '@/components/common/YcFloatingCursor'
import { cn } from '@/lib/utils'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'events', label: 'Events & Live' },
  { id: 'digital', label: 'Digital & Brands' },
  { id: 'spatial', label: 'Booth & Translation' },
  { id: 'credentials', label: 'Awards & People' },
] as const

type FilterId = (typeof FILTERS)[number]['id']

function matchesFilter(slug: string, filter: FilterId): boolean {
  if (filter === 'all') return true
  if (filter === 'events') {
    return slug === 'event-portfolio' || slug === 'creative-opening-show'
  }
  if (filter === 'digital') {
    return slug === 'digital-portfolio' || slug === 'backstagers-network'
  }
  if (filter === 'spatial') {
    return slug === 'automotive-booth' || slug === 'translation-portfolio'
  }
  return (
    slug === 'team-leadership' ||
    slug === 'national-achievements' ||
    slug === 'international-recognition'
  )
}

export function ProjectsAllGrid() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all')
  const gridRef = useRef<HTMLDivElement | null>(null)

  const filteredItems = SHOWCASE_ITEMS.filter((item) =>
    matchesFilter(item.slug, activeFilter),
  )

  return (
    <section
      id="all-projects-grid"
      aria-labelledby="all-projects-heading"
      className="border-t border-ddw-charcoal/10 py-16 md:py-24"
    >
      <div className="yc-container">
        {/* Section Title + Minimalist Editorial Underline Tabs */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end md:gap-8">
          <h2
            id="all-projects-heading"
            className="font-[family-name:var(--font-display)] text-[38px] leading-[0.95] font-bold tracking-[-0.03em] text-ddw-charcoal sm:text-[52px]"
          >
            All Projects
          </h2>

          <nav
            aria-label="Filter projects by category"
            className="-mx-4 flex items-center gap-6 overflow-x-auto border-b border-ddw-charcoal/12 px-4 [scrollbar-width:none] md:mx-0 md:gap-7 md:border-b-0 md:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {FILTERS.map((filter) => {
              const active = filter.id === activeFilter
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={cn(
                    'relative shrink-0 cursor-pointer pb-3 text-[12px] font-semibold tracking-[0.12em] whitespace-nowrap uppercase transition-colors duration-200 md:pb-2 md:text-[12.5px]',
                    active
                      ? 'text-ddw-charcoal'
                      : 'text-ddw-stone-dark/70 hover:text-ddw-charcoal',
                  )}
                >
                  {filter.label}
                  {active && (
                    <motion.span
                      layoutId="projects-filter-underline"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute right-0 bottom-0 left-0 h-[2px] bg-ddw-charcoal"
                    />
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        {/* All Projects Rounded Editorial Grid */}
        <YcFloatingCursor containerRef={gridRef} label="View Project" />
        <div
          ref={gridRef}
          className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3 lg:cursor-none"
        >
          {filteredItems.map((item, idx) => (
            <MobileScrollPhoto
              key={item.slug}
              desktopDelay={Math.min(idx % 3, 2) * 0.06}
            >
              <article>
                <Link
                  to={`/showcase/${item.slug}`}
                  className="group block lg:cursor-none"
                >
                  <div className="relative w-full overflow-hidden">
                    <LazyImage
                      src={item.coverPhoto}
                      alt={item.coverAlt}
                      className="block h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />

                    <span className="absolute top-4 left-4 rounded-full bg-ddw-white px-3.5 py-1 text-[11px] font-semibold tracking-[0.06em] text-ddw-charcoal uppercase shadow-xs transition-all duration-300 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                      {item.category}
                    </span>
                  </div>

                  <p className="mt-3.5 text-[15px] leading-[1.38] text-ddw-stone-dark md:text-[16.5px]">
                    <strong className="font-bold text-ddw-charcoal">
                      {item.title} &mdash;
                    </strong>{' '}
                    {item.headline}
                  </p>
                </Link>
              </article>
            </MobileScrollPhoto>
          ))}
        </div>
      </div>
    </section>
  )
}
