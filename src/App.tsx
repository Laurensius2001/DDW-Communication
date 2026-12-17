import { Suspense, lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import { MainLayout } from '@/components/layout/MainLayout'
import { DetailLayout } from '@/components/layout/DetailLayout'
import { HomePage } from '@/pages/HomePage'

const ServicesPage = lazy(() =>
  import('@/pages/ServicesPage').then((m) => ({ default: m.ServicesPage })),
)
const BrandsPage = lazy(() =>
  import('@/pages/BrandsPage').then((m) => ({ default: m.BrandsPage })),
)
const CompanyProfilePage = lazy(() =>
  import('@/pages/CompanyProfilePage').then((m) => ({
    default: m.CompanyProfilePage,
  })),
)
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })),
)
const ShowcaseDetailPage = lazy(() =>
  import('@/pages/ShowcaseDetailPage').then((m) => ({
    default: m.ShowcaseDetailPage,
  })),
)

function PageFallback() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-ddw-ivory">
      <div className="flex flex-col items-center gap-3">
        <span className="h-[2px] w-12 animate-pulse bg-ddw-champagne" />
        <span className="text-[10px] font-extrabold tracking-[0.34em] text-ddw-stone-dark uppercase">
          Loading
        </span>
      </div>
    </div>
  )
}

export function App() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/brands" element={<BrandsPage />} />
          <Route path="/company-profile" element={<CompanyProfilePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Route>

        <Route element={<DetailLayout />}>
          <Route path="/showcase/:slug" element={<ShowcaseDetailPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default App
