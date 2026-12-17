import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import {
  BRAND_ASSETS,
  NAV_ITEMS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '@/lib/site-config'
import { cn } from '@/lib/utils'

interface FullscreenMenuProps {
  isOpen: boolean
  onClose: () => void
}

export function FullscreenMenu({ isOpen, onClose }: FullscreenMenuProps) {
  const { pathname } = useLocation()

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="fullscreen-menu-shell"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 1 }}
          transition={{ duration: 0.42 }}
          className="fixed inset-0 z-50"
        >
          {/* Soft translucent dim backdrop */}
          <motion.div
            aria-hidden="true"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 bg-ddw-charcoal/25 backdrop-blur-[2px]"
          />

          {/* Smooth Fullscreen Sheet: rises cleanly from bottom on open, glides smoothly down from top on close */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation menu"
            initial={{ y: '100%' }}
            animate={{
              y: '0%',
              transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
            }}
            exit={{
              y: '100%',
              transition: { duration: 0.38, ease: [0.32, 0, 0.2, 1] },
            }}
            className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[var(--ddw-overlay)] pb-24 shadow-[0_-16px_48px_rgba(17,17,17,0.18)] backdrop-blur-md will-change-transform md:pb-10"
          >
            {/* Top bar aligned with yc-container */}
            <div className="yc-container flex h-[76px] shrink-0 items-center justify-between md:h-[84px]">
              <Link
                to="/"
                onClick={onClose}
                className="flex items-center gap-2.5"
              >
                <img
                  src={BRAND_ASSETS.logos.ddwDark}
                  alt="DDW Communication"
                  className="h-9 w-9 object-contain"
                />
                <div className="flex flex-col">
                  <span className="whitespace-nowrap text-[13px] font-extrabold tracking-[-0.02em] text-ddw-charcoal uppercase">
                    DDW COMM
                    <sup className="ml-0.5 text-[8px] font-bold text-ddw-champagne">
                      ™
                    </sup>
                  </span>
                  <span className="text-[9px] font-semibold tracking-[0.14em] text-ddw-stone-dark uppercase">
                    {SITE_CONFIG.companyLegalName}
                  </span>
                </div>
              </Link>
            </div>

            {/* Center stacked links in condensed Inter Tight */}
            <nav
              aria-label="Fullscreen navigation"
              className="yc-container my-auto flex flex-col items-start gap-5 py-4"
            >
              <p className="text-[10px] font-bold tracking-[0.26em] text-ddw-stone-dark uppercase">
                Navigation
              </p>
              <ul className="flex flex-col items-start gap-3">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive =
                    item.href === '/projects'
                      ? pathname === '/projects' ||
                        pathname.startsWith('/showcase/')
                      : pathname === item.href

                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{
                        duration: 0.34,
                        delay: 0.06 + idx * 0.035,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        to={item.href}
                        onClick={onClose}
                        className={cn(
                          'group font-[family-name:var(--font-display)] inline-flex items-center gap-3 text-[26px] leading-[1.08] font-bold tracking-[-0.02em] uppercase transition-colors duration-200 sm:text-[34px]',
                          isActive
                            ? 'text-ddw-champagne'
                            : 'text-ddw-charcoal hover:text-ddw-champagne',
                        )}
                      >
                        <span>{item.label}</span>
                        <ArrowRight
                          aria-hidden="true"
                          className={cn(
                            'h-5 w-5 shrink-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-6 sm:w-6',
                            isActive
                              ? 'text-ddw-champagne opacity-100 group-hover:translate-x-1.5 group-hover:-translate-y-0.5 group-hover:-rotate-45'
                              : 'text-ddw-stone/60 opacity-65 group-hover:translate-x-1.5 group-hover:-translate-y-0.5 group-hover:-rotate-45 group-hover:text-ddw-champagne group-hover:opacity-100',
                          )}
                        />
                      </Link>
                    </motion.li>
                  )
                })}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 border-t border-ddw-charcoal/12 pt-5"
              >
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="yc-pill-btn text-[12px]"
                >
                  <span aria-hidden="true" className="yc-arrow-in">
                    &rarr;
                  </span>
                  <span>WhatsApp Us</span>
                  <span aria-hidden="true" className="yc-arrow-out">
                    &rarr;
                  </span>
                </a>
              </motion.div>
            </nav>

            {/* Bottom brand & direct contact metadata (spaced cleanly above bottom X button) */}
            <div className="yc-container flex flex-col gap-3 border-t border-ddw-charcoal/12 pt-4 text-[11px] text-ddw-stone-dark sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-semibold tracking-[0.14em] uppercase">
                <span className="text-ddw-charcoal">DDW</span>
                <span>IDD COMM</span>
                <span>RMJ</span>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-medium">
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
        </motion.div>
      )}
    </AnimatePresence>
  )
}
