import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft } from 'lucide-react'
import { BRAND_ASSETS, SITE_CONFIG } from '@/lib/site-config'
import {
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from '@/components/common/SocialIcons'
import { cn } from '@/lib/utils'

interface TopUtilityHeaderProps {
  inverted?: boolean
  backHref?: string
  backLabel?: string
}

const CYCLING_LOGOS = [
  {
    id: 'ddw',
    alt: 'DDW Communication',
    darkSrc: BRAND_ASSETS.logos.ddwDark,
    lightSrc: BRAND_ASSETS.logos.ddwLight,
    sizeClass: 'h-[60px] w-auto md:h-[72px]',
    invertOnDark: false,
  },
  {
    id: 'idd',
    alt: 'IDD COMM',
    darkSrc: BRAND_ASSETS.logos.iddDark,
    lightSrc: BRAND_ASSETS.logos.iddDark,
    sizeClass: 'h-12 w-auto md:h-14',
    invertOnDark: true,
  },
  {
    id: 'rmj',
    alt: 'RMJ REMAJA',
    darkSrc: BRAND_ASSETS.logos.rmjDark,
    lightSrc: BRAND_ASSETS.logos.rmjDark,
    sizeClass: 'h-8 w-auto md:h-9',
    invertOnDark: true,
  },
] as const

export function TopUtilityHeader({
  inverted = false,
  backHref,
  backLabel,
}: TopUtilityHeaderProps) {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [scrolledPastHero, setScrolledPastHero] = useState(false)
  const [logoIndex, setLogoIndex] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const threshold = window.innerWidth < 768 ? 80 : 140
      setScrolledPastHero(window.scrollY > threshold)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLogoIndex((prev) => (prev + 1) % CYCLING_LOGOS.length)
    }, 3200)

    return () => window.clearInterval(timer)
  }, [])

  const showTopUtility = !isHome || scrolledPastHero
  const activeLogo = CYCLING_LOGOS[logoIndex]

  return (
    <header className="pointer-events-none fixed top-0 left-0 z-40 w-full">
      <div className="yc-container flex h-[84px] items-center justify-between md:h-[104px]">
        {/* Left: Larger Transparent Cycling Group Logo (DDW -> IDD -> RMJ) + Optional Back Pill */}
        <motion.div
          initial={false}
          animate={{
            opacity: showTopUtility ? 1 : 0,
            y: showTopUtility ? 0 : -6,
          }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className={
            showTopUtility
              ? 'pointer-events-auto flex items-center gap-2.5 md:gap-4'
              : 'pointer-events-none flex items-center gap-2.5 md:gap-4'
          }
        >
          <Link
            to="/"
            aria-label="DDW Communication Home"
            className="relative flex h-[64px] w-[142px] items-center justify-start md:h-[76px] md:w-[178px]"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activeLogo.id}
                src={inverted ? activeLogo.lightSrc : activeLogo.darkSrc}
                alt={activeLogo.alt}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  'object-contain object-left',
                  activeLogo.sizeClass,
                  inverted && activeLogo.invertOnDark && 'brightness-0 invert',
                )}
              />
            </AnimatePresence>
          </Link>

          {backHref && backLabel && (
            <Link
              to={backHref}
              className={
                inverted
                  ? 'hidden items-center gap-1.5 rounded-full border border-ddw-ivory/75 bg-black/25 px-4 py-2 text-[12px] font-semibold tracking-[0.06em] text-ddw-ivory uppercase backdrop-blur-md transition-colors hover:bg-ddw-ivory hover:text-ddw-charcoal md:inline-flex'
                  : 'hidden items-center gap-1.5 rounded-full border border-ddw-charcoal/80 bg-ddw-ivory/80 px-4 py-2 text-[12px] font-semibold tracking-[0.06em] text-ddw-charcoal uppercase backdrop-blur-md transition-colors hover:bg-ddw-charcoal hover:text-ddw-ivory md:inline-flex'
              }
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{backLabel}</span>
            </Link>
          )}
        </motion.div>

        {/* Right: Outlined Pill Cluster (CONTACT -> + IG + LI + YT) — hidden at Home top on desktop & mobile, reveals in sync with logo */}
        <motion.div
          initial={false}
          animate={{
            opacity: showTopUtility ? 1 : 0,
            y: showTopUtility ? 0 : -6,
          }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className={
            showTopUtility
              ? 'pointer-events-auto flex items-center gap-2'
              : 'pointer-events-none flex items-center gap-2'
          }
        >
          <Link
            to="/contact"
            className={
              inverted
                ? 'yc-header-pill hidden! border-ddw-ivory/80! bg-black/25! px-3 py-1.5 text-[11px] text-ddw-ivory! hover:bg-ddw-ivory! hover:text-ddw-charcoal! md:inline-flex! md:px-[18px] md:py-[9px] md:text-[13px]'
                : 'yc-header-pill hidden! px-3 py-1.5 text-[11px] md:inline-flex! md:px-[18px] md:py-[9px] md:text-[13px]'
            }
          >
            <span aria-hidden="true" className="yc-arrow-in">
              &rarr;
            </span>
            <span>Contact</span>
            <span aria-hidden="true" className="yc-arrow-out">
              &rarr;
            </span>
          </Link>

          <a
            href={SITE_CONFIG.contacts.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram DDW Communication"
            className={
              inverted
                ? 'yc-icon-pill h-10! w-10! border-ddw-ivory/80! bg-black/25! text-ddw-ivory! hover:bg-ddw-ivory! hover:text-ddw-charcoal! sm:h-11! sm:w-11! md:h-[38px]! md:w-[38px]!'
                : 'yc-icon-pill h-10! w-10! sm:h-11! sm:w-11! md:h-[38px]! md:w-[38px]!'
            }
          >
            <InstagramIcon className="h-[18px] w-[18px] sm:h-[19px] sm:w-[19px] md:h-[15px] md:w-[15px]" />
          </a>

          <a
            href={SITE_CONFIG.contacts.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn DDW Communication"
            className={
              inverted
                ? 'yc-icon-pill h-10! w-10! border-ddw-ivory/80! bg-black/25! text-ddw-ivory! hover:bg-ddw-ivory! hover:text-ddw-charcoal! sm:h-11! sm:w-11! md:h-[38px]! md:w-[38px]!'
                : 'yc-icon-pill h-10! w-10! sm:h-11! sm:w-11! md:h-[38px]! md:w-[38px]!'
            }
          >
            <LinkedInIcon className="h-[18px] w-[18px] sm:h-[19px] sm:w-[19px] md:h-[15px] md:w-[15px]" />
          </a>

          <a
            href={SITE_CONFIG.contacts.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube DDW Communication"
            className={
              inverted
                ? 'yc-icon-pill h-10! w-10! border-ddw-ivory/80! bg-black/25! text-ddw-ivory! hover:bg-ddw-ivory! hover:text-ddw-charcoal! sm:h-11! sm:w-11! md:h-[38px]! md:w-[38px]!'
                : 'yc-icon-pill h-10! w-10! sm:h-11! sm:w-11! md:h-[38px]! md:w-[38px]!'
            }
          >
            <YouTubeIcon className="h-[18px] w-[18px] sm:h-[19px] sm:w-[19px] md:h-[15px] md:w-[15px]" />
          </a>
        </motion.div>
      </div>
    </header>
  )
}
