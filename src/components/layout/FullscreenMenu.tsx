import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import {
  BRAND_ASSETS,
  NAV_ITEMS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '@/lib/site-config'
import { EditorialArrow } from '@/components/common/EditorialArrow'

interface FullscreenMenuProps {
  isOpen: boolean
  onClose: () => void
}

export function FullscreenMenu({ isOpen, onClose }: FullscreenMenuProps) {
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--ddw-overlay)] pb-8 backdrop-blur-sm md:pb-10"
        >
          {/* Top bar inside overlay — aligned identically with full-width Navbar */}
          <div className="flex h-[84px] w-full shrink-0 items-center justify-between px-5 md:h-[100px] md:px-8 lg:px-12">
            <Link
              to="/"
              onClick={onClose}
              className="flex items-center gap-2.5 sm:gap-3.5"
            >
              <img
                src={BRAND_ASSETS.logos.ddwDark}
                alt="DDW Communication"
                className="h-9 w-9 object-contain sm:h-10 sm:w-10 md:h-11 md:w-11"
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

            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="group flex h-11 w-11 cursor-pointer items-center justify-center border border-ddw-charcoal/20 text-ddw-charcoal transition-colors duration-200 hover:border-ddw-charcoal hover:bg-ddw-charcoal hover:text-ddw-ivory"
            >
              <X className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90" />
            </button>
          </div>

          {/* Center stacked links matching CSSDA fullscreen overlay aesthetic */}
          <nav
            aria-label="Fullscreen navigation"
            className="mx-auto my-auto flex w-full max-w-md flex-col items-start gap-5 px-6 py-6 sm:gap-6"
          >
            <p className="text-[9px] font-bold tracking-[0.34em] text-ddw-stone-dark uppercase sm:text-[10px] sm:tracking-[0.38em]">
              Navigation
            </p>
            <ul className="flex flex-col items-start gap-4 sm:gap-5">
              {NAV_ITEMS.map((item, idx) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{
                    duration: 0.32,
                    delay: 0.04 * idx,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    to={item.href}
                    onClick={onClose}
                    className="editorial-menu-link text-[13px] tracking-[0.28em] sm:text-[18px] sm:tracking-[0.38em]"
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.24 }}
              className="mt-4 border-t border-ddw-charcoal/15 pt-5 sm:mt-6 sm:pt-6"
            >
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="editorial-btn text-[10px] tracking-[0.26em] sm:text-[12px] sm:tracking-[0.34em]"
              >
                <span>Let&apos;s Talk on WhatsApp</span>
                <EditorialArrow />
              </a>
            </motion.div>
          </nav>

          {/* Bottom brand & direct contact metadata */}
          <div className="flex w-full flex-col gap-3 border-t border-ddw-charcoal/12 px-5 pt-6 text-[11px] text-ddw-stone-dark sm:flex-row sm:items-center sm:justify-between md:px-8 lg:px-12">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-semibold tracking-[0.2em] uppercase">
              <span className="text-ddw-charcoal">DDW</span>
              <span>IDD COMM</span>
              <span>RMJ</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 font-medium tracking-[0.06em]">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ddw-charcoal"
              >
                {SITE_CONFIG.contacts.whatsappPrimaryDisplay}
              </a>
              <a
                href={`mailto:${SITE_CONFIG.contacts.emailPrimary}`}
                className="transition-colors hover:text-ddw-charcoal"
              >
                {SITE_CONFIG.contacts.emailPrimary}
              </a>
              <a
                href={SITE_CONFIG.contacts.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ddw-charcoal"
              >
                {SITE_CONFIG.contacts.instagramHandle}
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
