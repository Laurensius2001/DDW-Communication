import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { TopUtilityHeader } from '@/components/layout/TopUtilityHeader'
import { FloatingBottomDock } from '@/components/layout/FloatingBottomDock'
import { YcFooter } from '@/components/layout/YcFooter'

export function DetailLayout() {
  const { pathname } = useLocation()
  const [overDarkHero, setOverDarkHero] = useState(true)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  useEffect(() => {
    const onScroll = () => {
      const threshold = Math.max(260, window.innerHeight * 0.84)
      setOverDarkHero(window.scrollY < threshold)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  return (
    <div className="relative flex min-h-screen flex-col bg-ddw-ivory text-ddw-charcoal">
      {/* Signature fixed 3-2-3 vertical hairline grid (visible once Ivory sheet covers hero) */}
      <div aria-hidden="true" className="yc-hairline-bg">
        <div className="yc-hairline-left" />
        <div className="yc-hairline-right" />
      </div>

      <TopUtilityHeader
        inverted={overDarkHero}
        backHref="/projects"
        backLabel="Projects"
      />

      {/* Sticky page content locks cleanly at viewport bottom so YcFooter glides up over it like a curtain */}
      <main className="sticky bottom-0 z-10 min-h-[100svh] flex-1">
        <Outlet />
      </main>

      <YcFooter />

      <FloatingBottomDock />
    </div>
  )
}
