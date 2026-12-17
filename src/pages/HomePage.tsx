import { HeroSection } from '@/components/sections/HeroSection'
import { HomeServicesPreview } from '@/components/sections/home/HomeServicesPreview'
import { HomeShowcaseGrid } from '@/components/sections/home/HomeShowcaseGrid'
import { HomeProfileBanner } from '@/components/sections/home/HomeProfileBanner'

export function HomePage() {
  return (
    <>
      <HeroSection />
      <HomeServicesPreview />
      <HomeShowcaseGrid />
      <HomeProfileBanner />
    </>
  )
}
