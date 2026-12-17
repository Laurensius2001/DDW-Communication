import { WhoWeAreSection } from '@/components/sections/WhoWeAreSection'
import { WhatWeDoSection } from '@/components/sections/WhatWeDoSection'

export function ServicesPage() {
  return (
    <div className="pt-20 md:pt-24">
      <WhoWeAreSection />
      <WhatWeDoSection />
    </div>
  )
}
