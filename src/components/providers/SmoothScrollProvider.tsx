import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

interface SmoothScrollProviderProps {
  children: ReactNode
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion) {
      return
    }

    // Use native browser scrolling below 1024px so CSS position: sticky stays 100% jitter-free on mobile
    const desktopMq = window.matchMedia('(min-width: 1024px)')
    let cleanupLenis: (() => void) | null = null

    const mountLenis = () => {
      if (cleanupLenis) return

      const lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5,
      })

      lenisRef.current = lenis
      lenis.on('scroll', ScrollTrigger.update)

      const rafCallback = (time: number) => {
        lenis.raf(time * 1000)
      }

      gsap.ticker.add(rafCallback)
      gsap.ticker.lagSmoothing(0)

      const handleAnchorClick = (event: MouseEvent) => {
        const target = event.target as HTMLElement | null
        const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null
        if (!anchor) return

        const href = anchor.getAttribute('href')
        if (!href || href === '#') return

        const destination = document.querySelector(href)
        if (!destination) return

        event.preventDefault()
        lenis.scrollTo(destination as HTMLElement, { offset: -96 })
      }

      document.addEventListener('click', handleAnchorClick)

      cleanupLenis = () => {
        document.removeEventListener('click', handleAnchorClick)
        gsap.ticker.remove(rafCallback)
        lenis.destroy()
        lenisRef.current = null
        cleanupLenis = null
      }
    }

    const syncMode = () => {
      if (desktopMq.matches) {
        mountLenis()
      } else if (cleanupLenis) {
        cleanupLenis()
      }
    }

    syncMode()
    desktopMq.addEventListener('change', syncMode)

    return () => {
      desktopMq.removeEventListener('change', syncMode)
      if (cleanupLenis) {
        cleanupLenis()
      }
    }
  }, [])

  // Force immediate scroll-to-top on every route change (syncs both Lenis & native mobile scroll)
  useLayoutEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target as HTMLElement, {
            offset: -96,
            immediate: true,
            force: true,
          })
        } else {
          target.scrollIntoView()
        }
        return
      }
    }

    const resetTop = () => {
      lenisRef.current?.scrollTo(0, { immediate: true, force: true })
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      document.documentElement.scrollTop = 0
      document.body.scrollTop = 0
    }

    resetTop()
    const rafId = window.requestAnimationFrame(resetTop)
    return () => window.cancelAnimationFrame(rafId)
  }, [pathname, hash])

  return <>{children}</>
}
