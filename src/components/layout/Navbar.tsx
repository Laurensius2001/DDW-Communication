import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  BRAND_ASSETS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '@/lib/site-config'
import { FullscreenMenu } from '@/components/layout/FullscreenMenu'

const ROTATING_BRANDS = [
  {
    id: 'ddw',
    name: 'DDW Communication',
    logo: BRAND_ASSETS.logos.ddwDark,
    sizeClass: 'h-14 w-14 lg:h-[68px] lg:w-[68px]',
  },
  {
    id: 'idd',
    name: 'IDD COMM',
    logo: BRAND_ASSETS.logos.iddDark,
    sizeClass: 'h-12 w-auto lg:h-[58px]',
  },
  {
    id: 'rmj',
    name: 'RMJ — REMAJA',
    logo: BRAND_ASSETS.logos.rmjDark,
    sizeClass: 'h-6 w-auto lg:h-7',
  },
] as const

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [brandIdx, setBrandIdx] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setBrandIdx((prev) => (prev + 1) % ROTATING_BRANDS.length)
    }, 3200)

    return () => window.clearInterval(timer)
  }, [])

  const activeBrand = ROTATING_BRANDS[brandIdx]

  return (
    <>
      <header className="editorial-header-feather fixed top-0 left-0 z-40 w-full">
        <div className="relative flex h-[84px] w-full items-center justify-between px-5 md:h-[100px] md:px-8 lg:px-12">
          {/* Left: Official DDW Brand Lockup */}
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-2.5 sm:gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ddw-champagne"
          >
            <img
              src={BRAND_ASSETS.logos.ddwDark}
              alt="DDW Communication Logo"
              className="h-10 w-10 shrink-0 object-contain transition-transform duration-500 ease-out group-hover:rotate-12 sm:h-11 sm:w-11 md:h-[52px] md:w-[52px]"
            />
            <div className="flex flex-col">
              <span className="whitespace-nowrap text-[10.5px] font-extrabold tracking-[0.16em] text-ddw-charcoal uppercase sm:text-[12px] sm:tracking-[0.26em] md:text-[13px]">
                {SITE_CONFIG.brandName}
              </span>
              <span className="hidden text-[9px] font-semibold tracking-[0.22em] text-ddw-stone-dark uppercase sm:block">
                {SITE_CONFIG.companyLegalName}
              </span>
            </div>
          </Link>

          {/* Center: Rotating 3-Brand Logo Crossfade (DDW -> IDD -> REMAJA) matching CSSDA header */}
          <Link
            to="/brands"
            aria-label={`Explore our brand ecosystem — ${activeBrand.name}`}
            className="pointer-events-auto absolute top-1/2 left-1/2 hidden h-20 w-56 -translate-x-1/2 -translate-y-1/2 items-center justify-center md:flex lg:w-64"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activeBrand.id}
                src={activeBrand.logo}
                alt={activeBrand.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={`object-contain ${activeBrand.sizeClass}`}
              />
            </AnimatePresence>
          </Link>

          {/* Right: CSSDA-inspired utility cluster (3-bar menu trigger + highlighted CTA) */}
          <div className="flex shrink-0 items-center gap-4 sm:gap-6 md:gap-9">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="group relative flex h-8 w-8 cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ddw-champagne"
            >
              <span className="relative block h-[12px] w-[22px] border-y-[2px] border-ddw-charcoal transition-all duration-300 group-hover:border-ddw-champagne sm:w-[24px]">
                <span className="absolute top-1/2 left-0 h-[2px] w-full -translate-y-1/2 bg-ddw-charcoal transition-all duration-300 group-hover:w-4 group-hover:bg-ddw-champagne" />
              </span>
            </button>

            <div className="hidden md:block">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-btn whitespace-nowrap text-[11px] tracking-[0.34em] lg:text-[12px]"
              >
                Let&apos;s Talk
              </a>
            </div>
          </div>
        </div>
      </header>

      <FullscreenMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
