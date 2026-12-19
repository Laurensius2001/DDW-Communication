import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getShowcaseBySlug } from '@/lib/showcase-data'

const SITE_ORIGIN = 'https://ddwcomm.com'

interface PageSeoMeta {
  title: string
  description: string
  canonicalPath: string
}

const STATIC_ROUTE_META: Record<string, PageSeoMeta> = {
  '/': {
    title:
      'DDW Communication — Event, But Louder. | Government, BUMN, MICE & PCO Event Organizer Jakarta',
    description:
      'PT Diansyah Dinamika Wiryamanta (DDW Communication, IDD COMM & RMJ) — Government & BUMN Event Organizer, International Conference Organizer (PCO Jakarta), MICE, Integrated Marketing Communication (ATL/TTL/BTL), & Simultaneous Interpretation across Indonesia.',
    canonicalPath: '/',
  },
  '/projects': {
    title:
      'Selected Projects & Portfolio — DDW Communication | Government, BUMN, MICE & International Conferences',
    description:
      'Explore DDW Communication case studies across government summits, BUMN corporate awards, international conferences, MICE, digital campaigns, simultaneous interpretation, and 4 verified MURI Records across Indonesia.',
    canonicalPath: '/projects',
  },
  '/services': {
    title:
      'Services (PCO, MICE, ATL, TTL, BTL & Interpretation) — DDW Communication Indonesia',
    description:
      'Experienced event management agency & Professional Conference Organizer (PCO Jakarta) covering Government & BUMN events, MICE, Corporate Event Management, ATL/TTL/BTL integrated production, & ISO 4043 Simultaneous Interpretation.',
    canonicalPath: '/services',
  },
  '/brands': {
    title: 'Our Brands (DDW, IDD COMM & RMJ) — DDW Communication Group',
    description:
      'Discover the DDW Communication ecosystem: DDW Communication flagship, IDD COMM (digital strategy & corporate event activation), and RMJ Rekreasi Mata Jayakarta (youth markets & pop culture experiences).',
    canonicalPath: '/brands',
  },
  '/company-profile': {
    title:
      'Company Profile & Leadership — PT Diansyah Dinamika Wiryamanta (DDW Communication)',
    description:
      'Official company profile of DDW Communication (16+ years experience, CEO Rizky Aria Diansyah, 4 MURI Records, APEA Best Young CEO Award, Backstagers Indonesia member) headquartered in Kebayoran Baru, South Jakarta.',
    canonicalPath: '/company-profile',
  },
  '/contact': {
    title:
      'Contact Us — DDW Communication | South Jakarta Office, Email & WhatsApp Inquiry',
    description:
      'Contact DDW Communication (Jl. KHM. Naim III No.7, North Cipete, Kebayoran Baru, South Jakarta 12150) via WhatsApp +62 812-9904-9999 or rizky.diansyah@ddwcomm.com for government, BUMN, corporate & international events.',
    canonicalPath: '/contact',
  },
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function setCanonicalLink(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

export function RouteSeoManager() {
  const { pathname } = useLocation()

  useEffect(() => {
    let meta: PageSeoMeta = STATIC_ROUTE_META['/']

    if (pathname.startsWith('/showcase/')) {
      const slug = pathname.replace('/showcase/', '').replace(/\/+$/, '')
      const item = getShowcaseBySlug(slug)
      if (item) {
        meta = {
          title: `${item.title} (${item.category}) — DDW Communication`,
          description: `${item.summary} Executed by ${item.brand} (${item.pillar}).`,
          canonicalPath: `/showcase/${item.slug}`,
        }
      }
    } else if (STATIC_ROUTE_META[pathname]) {
      meta = STATIC_ROUTE_META[pathname]
    }

    const canonicalUrl = `${SITE_ORIGIN}${meta.canonicalPath}`

    document.title = meta.title
    setCanonicalLink(canonicalUrl)
    setMetaTag('name', 'description', meta.description)
    setMetaTag('property', 'og:url', canonicalUrl)
    setMetaTag('property', 'og:title', meta.title)
    setMetaTag('property', 'og:description', meta.description)
    setMetaTag('name', 'twitter:title', meta.title)
    setMetaTag('name', 'twitter:description', meta.description)
  }, [pathname])

  return null
}

