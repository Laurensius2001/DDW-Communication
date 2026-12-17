import { useState } from 'react'
import { YcHeroSection } from '@/components/sections/home/YcHeroSection'
import { YcDualShowcase } from '@/components/sections/home/YcDualShowcase'
import {
  DEFAULT_MOBILE_CAPTION,
  type MobileShowcaseCaption,
} from '@/components/sections/home/mobile-showcase-data'
import { YcKineticWorkSection } from '@/components/sections/home/YcKineticWorkSection'
import { YcWorkChaptersSection } from '@/components/sections/home/YcWorkChaptersSection'
import { YcContactCtaSection } from '@/components/sections/home/YcContactCtaSection'

export function HomePage() {
  const [mobileCaption, setMobileCaption] = useState<MobileShowcaseCaption>(
    DEFAULT_MOBILE_CAPTION,
  )

  return (
    <>
      <YcHeroSection />
      <YcDualShowcase onActiveCaptionChange={setMobileCaption} />
      <YcKineticWorkSection mobileCaption={mobileCaption} />
      <YcWorkChaptersSection />
      <YcContactCtaSection />
    </>
  )
}
