import { ContactHeroSection } from '@/components/sections/contact/ContactHeroSection'
import { ContactChannelsGrid } from '@/components/sections/contact/ContactChannelsGrid'
import { ContactBrandDesk } from '@/components/sections/contact/ContactBrandDesk'
import { FaqSection } from '@/components/sections/FaqSection'

export function ContactPage() {
  return (
    <>
      <ContactHeroSection />
      <ContactChannelsGrid />
      <ContactBrandDesk />
      <FaqSection />
    </>
  )
}
