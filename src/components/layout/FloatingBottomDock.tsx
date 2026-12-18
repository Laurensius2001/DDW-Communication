import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft } from 'lucide-react'
import { FullscreenMenu } from '@/components/layout/FullscreenMenu'
import { useBootReady } from '@/hooks/useBootReady'
import { cn } from '@/lib/utils'

const DOCK_ITEMS = [
  { label: 'Projects', href: '/projects' },
  { label: 'Services', href: '/services' },
  { label: 'Brands', href: '/brands' },
  { label: 'Profile', href: '/company-profile' },
  { label: 'Contact', href: '/contact' },
] as const

export function FloatingBottomDock() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [hoveredHref, setHoveredHref] = useState<string | null>(null)
  const { pathname } = useLocation()
  const bootReady = useBootReady()

  const activeHref =
    DOCK_ITEMS.find((item) =>
      item.href === '/projects'
        ? pathname === '/projects' || pathname.startsWith('/showcase/')
        : pathname === item.href,
    )?.href ?? null

  const pillHref = hoveredHref ?? activeHref

  const isDetailPage = pathname.startsWith('/showcase/')

  return (
    <>
      <nav
        aria-label="Primary floating navigation"
        className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2"
      >
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={bootReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{
            duration: 0.72,
            delay: 0.34,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
        {/* Desktop & Tablet Frosted Dark Pill Dock with left-to-right gliding highlight */}
        <ul
          onMouseLeave={() => setHoveredHref(null)}
          className="yc-bottom-dock hidden h-[58px] items-center gap-1 rounded-[40px] px-2.5 sm:flex"
        >
          {DOCK_ITEMS.map((item) => {
            const isItemActive = activeHref === item.href
            const isHighlighted = pillHref === item.href

            return (
              <li
                key={item.href}
                className="relative"
                onMouseEnter={() => setHoveredHref(item.href)}
              >
                <NavLink
                  to={item.href}
                  onFocus={() => setHoveredHref(item.href)}
                  onBlur={() => setHoveredHref(null)}
                  className={cn(
                    'relative z-10 flex h-10 items-center justify-center overflow-hidden rounded-full px-5 text-[13px] font-semibold tracking-[0.06em] uppercase transition-colors duration-200',
                    isHighlighted || isItemActive
                      ? 'text-ddw-ivory'
                      : 'text-ddw-ivory/65',
                  )}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="yc-dock-pill-bg"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      style={{ originX: 0 }}
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-full bg-ddw-ivory/18"
                    />
                  )}
                  <span>{item.label}</span>
                </NavLink>
              </li>
            )
          })}
        </ul>

        {/* Mobile Refined Obsidian-Glass Dock: MENU stays 100% locked dead-center; Back pill floats cleanly to its left */}
        <div className="relative flex items-center justify-center sm:hidden">
          <AnimatePresence>
            {isDetailPage && !menuOpen && (
              <motion.div
                key="mobile-back-pill"
                initial={{ opacity: 0, scale: 0.78, x: 8 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.78, x: 8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-1/2 right-full mr-2.5 -translate-y-1/2"
              >
                <Link
                  to="/projects"
                  aria-label="Back to Projects"
                  className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-ddw-ivory/15 bg-ddw-charcoal/88 text-ddw-ivory shadow-[0_12px_30px_rgba(17,17,17,0.28)] backdrop-blur-xl transition-transform duration-200 active:scale-95"
                >
                  <ArrowLeft className="h-4 w-4 text-ddw-champagne-soft" />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            layout
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            whileTap={{ scale: 0.9 }}
            transition={{
              layout: { type: 'spring', stiffness: 420, damping: 30 },
            }}
            className={cn(
              'relative flex h-[48px] cursor-pointer items-center justify-center rounded-full border shadow-[0_12px_32px_rgba(17,17,17,0.3)] backdrop-blur-xl transition-colors duration-300',
              menuOpen
                ? 'w-[48px] border-ddw-champagne/60 bg-ddw-charcoal text-ddw-ivory'
                : 'gap-3.5 border-ddw-ivory/15 bg-ddw-charcoal/88 pr-5 pl-6 text-ddw-ivory',
            )}
          >
            <AnimatePresence initial={false} mode="popLayout">
              {!menuOpen && (
                <motion.span
                  key="menu-label"
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden text-[11.5px] font-bold tracking-[0.2em] whitespace-nowrap uppercase"
                >
                  Menu
                </motion.span>
              )}
            </AnimatePresence>

            {/* Animated 2-line bars that smoothly spin & cross into an X when menu opens */}
            <span
              aria-hidden="true"
              className="relative flex h-4 w-4 items-center justify-center"
            >
              <motion.span
                animate={
                  menuOpen
                    ? { y: 0, rotate: 45, width: 16, backgroundColor: '#F5F3EF' }
                    : { y: -3, rotate: 0, width: 16, backgroundColor: '#F5F3EF' }
                }
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                className="absolute h-[1.75px] rounded-full"
              />
              <motion.span
                animate={
                  menuOpen
                    ? { y: 0, x: 0, rotate: -45, width: 16, backgroundColor: '#DFD5C0' }
                    : { y: 3, x: 2.5, rotate: 0, width: 11, backgroundColor: '#B09B72' }
                }
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                className="absolute h-[1.75px] rounded-full"
              />
            </span>
          </motion.button>
        </div>
        </motion.div>
      </nav>

      <FullscreenMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
