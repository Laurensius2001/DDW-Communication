import { Suspense, lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import { motion } from 'motion/react'
import { BootPreloaderController } from '@/components/common/BootPreloaderController'
import { RouteSeoManager } from '@/components/common/RouteSeoManager'
import { FloatingBottomDock } from '@/components/layout/FloatingBottomDock'
import { MainLayout } from '@/components/layout/MainLayout'
import { DetailLayout } from '@/components/layout/DetailLayout'
import { HomePage } from '@/pages/HomePage'

const ProjectsPage = lazy(() =>
  import('@/pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })),
)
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
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className="fixed inset-0 z-50 flex h-[100dvh] w-full items-center justify-center bg-ddw-ivory"
    >
      <div className="ddw-boot-inner">
        <div className="ddw-boot-label">
          <span>Loading</span>
          <span className="ddw-boot-dots" aria-hidden="true">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </span>
        </div>
        <div className="ddw-boot-track" aria-hidden="true">
          <motion.div
            initial={{ scaleX: 0.08 }}
            animate={{ scaleX: [0.08, 0.72, 0.92] }}
            transition={{
              duration: 1.4,
              times: [0, 0.65, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-full w-full origin-left rounded-full bg-ddw-charcoal"
          />
        </div>
      </div>
    </div>
  )
}

export function App() {
  return (
    <>
      <Suspense fallback={<PageFallback />}>
        <RouteSeoManager />
        <BootPreloaderController />
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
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

      {/* Mounted once permanently outside Suspense & layouts so MENU / Dock never jumps or remounts across routes */}
      <FloatingBottomDock />
    </>
  )
}

export default App
