import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from '@/components/layout/Navbar'
import { BackToTopButton } from '@/components/layout/BackToTopButton'
import { Footer } from '@/components/layout/Footer'

export function MainLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col bg-ddw-ivory text-ddw-charcoal">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <BackToTopButton />
      <Footer />
    </div>
  )
}
