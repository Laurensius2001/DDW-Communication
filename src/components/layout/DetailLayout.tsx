import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from '@/components/layout/Navbar'

export function DetailLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="min-h-screen bg-ddw-ivory text-ddw-charcoal">
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  )
}
