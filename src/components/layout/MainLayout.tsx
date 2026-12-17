import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { TopUtilityHeader } from '@/components/layout/TopUtilityHeader'
import { FloatingBottomDock } from '@/components/layout/FloatingBottomDock'
import { YcFooter } from '@/components/layout/YcFooter'

export function MainLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="relative flex min-h-screen flex-col bg-ddw-ivory text-ddw-charcoal">
      {/* Signature fixed 3-2-3 vertical hairline grid */}
      <div aria-hidden="true" className="yc-hairline-bg">
        <div className="yc-hairline-left" />
        <div className="yc-hairline-right" />
      </div>

      <TopUtilityHeader />

      {/* Sticky page content locks cleanly at viewport bottom so YcFooter glides up over it like a curtain */}
      <main className="sticky bottom-0 z-10 min-h-[100svh] flex-1">
        <Outlet />
      </main>

      <YcFooter />

      <FloatingBottomDock />
    </div>
  )
}
