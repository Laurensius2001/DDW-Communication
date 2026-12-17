import { BRAND_ASSETS } from '@/lib/site-config'

export interface MobileShowcaseCaption {
  lead: string
  summary: string
}

export interface MobileShowcaseSlide extends MobileShowcaseCaption {
  id: string
  ctaLabel: string
  href: string
  image: string
  alt: string
  pillClass: string
}

export const MOBILE_SHOWCASE_SLIDES: MobileShowcaseSlide[] = [
  {
    id: 'projects',
    ctaLabel: 'PROJECTS',
    href: '/projects',
    image: BRAND_ASSETS.photos.heroConference,
    alt: '50th HIPMI National Summit — Stage & Event Production',
    lead: 'Our work —',
    summary:
      'high-protocol national summits, award shows, exhibitions, and corporate launches across Indonesia.',
    pillClass: 'bg-[#4255FF] text-white',
  },
  {
    id: 'services',
    ctaLabel: 'SERVICES',
    href: '/services',
    image: BRAND_ASSETS.photos.exhibitionBsd,
    alt: 'DDW Communication Integrated ATL, TTL, and BTL Services',
    lead: 'Integrated services —',
    summary:
      'ATL, TTL & BTL strategy, national event engineering, and digital brand activation.',
    pillClass: 'bg-[#DF6C4A] text-white',
  },
  {
    id: 'team',
    ctaLabel: 'TEAM',
    href: '/showcase/team-leadership',
    image: BRAND_ASSETS.photos.hipmiTeam,
    alt: 'DDW Communication execution team on stage',
    lead: '16+ years, 6 regions —',
    summary:
      'on-ground creative & production teams across Jakarta, Java, Bali, Sumatra, Kalimantan & Sulawesi.',
    pillClass: 'bg-ddw-charcoal text-ddw-ivory',
  },
  {
    id: 'brands',
    ctaLabel: 'BRANDS',
    href: '/brands',
    image: BRAND_ASSETS.photos.fintechSummit,
    alt: 'DDW Communication, IDD COMM, and RMJ integrated brand ecosystem',
    lead: 'One integrated partner —',
    summary:
      'DDW Communication, IDD COMM & RMJ collaborating seamlessly for government & enterprise leaders.',
    pillClass: 'bg-ddw-champagne text-ddw-charcoal',
  },
]

export const DEFAULT_MOBILE_CAPTION: MobileShowcaseCaption = {
  lead: MOBILE_SHOWCASE_SLIDES[0].lead,
  summary: MOBILE_SHOWCASE_SLIDES[0].summary,
}
