import { ContactHeroSection } from '@/components/sections/contact/ContactHeroSection'
import { ContactChannelsGrid } from '@/components/sections/contact/ContactChannelsGrid'
import { ContactBrandDesk } from '@/components/sections/contact/ContactBrandDesk'

export function ContactPage() {
  return (
    <>
      <ContactHeroSection />
      <ContactChannelsGrid />
      <ContactBrandDesk />
    </>
  )
}
