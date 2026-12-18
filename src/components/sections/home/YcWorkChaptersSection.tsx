import { BRAND_ASSETS } from '@/lib/site-config'
import translationBoothHero from '@/assets/photos/translation-booth-hero.webp'
import {
  YcSectorChapter,
  type YcChapterProject,
} from '@/components/sections/home/YcSectorChapter'

const EVENTS_CHAPTER: YcChapterProject[] = [
  {
    slug: 'event-portfolio',
    title: 'Munas L. Japnas & National Summits',
    summary:
      'High-protocol national conventions, VIP diplomatic staging, and full-scale MICE execution.',
    category: 'Event & MICE',
    photo: BRAND_ASSETS.photos.munasJapnas,
    alt: 'Munas L. Japnas national convention stage and hall production',
  },
  {
    slug: 'event-portfolio',
    title: 'National Job Fair 2024 JCC',
    summary:
      'Large-scale venue activation, crowd flow coordination, and full on-ground production delivery.',
    category: 'Brand Activation',
    photo: BRAND_ASSETS.photos.jobfair,
    alt: 'National Job Fair 2024 JCC floor activation and production team',
  },
  {
    slug: 'event-portfolio',
    title: 'Pegadaian Excellence Award',
    summary:
      '3D virtual award stage architecture, broadcast identity, and seamless hybrid show management.',
    category: 'Hybrid & 3D Stage',
    photo: BRAND_ASSETS.photos.pegadaianAward,
    alt: 'Pegadaian Excellence Award 3D stage and lighting design',
  },
]

const DIGITAL_RECOGNITION_CHAPTER: YcChapterProject[] = [
  {
    slug: 'digital-portfolio',
    title: 'BYD & Brand Digital Campaigns',
    summary:
      'Digital media management, social ecosystems, campaign reels, and integrated TTL placement.',
    category: 'Digital Media',
    photo: BRAND_ASSETS.photos.bydDigital,
    alt: 'BYD digital media campaign showcase by DDW Communication',
  },
  {
    slug: 'national-achievements',
    title: '4 MURI National Records',
    summary:
      'Record-breaking national activations for Plaza Indonesia, Suzuki, Onefest, and 60Fest.',
    category: 'National Records',
    photo: BRAND_ASSETS.photos.suzukiLaunch,
    alt: 'Suzuki large-scale automotive activation and national record milestone',
  },
  {
    slug: 'international-recognition',
    title: 'APEA, ACES & BID Recognition',
    summary:
      'Asia Pacific Entrepreneurship CEO Award alongside ACES and BID London corporate nominations.',
    category: 'Global Recognition',
    photo: BRAND_ASSETS.photos.vipProtocol,
    alt: 'High-protocol executive corporate recognition and leadership forum',
  },
]

const GLOBAL_NETWORK_CHAPTER: YcChapterProject[] = [
  {
    slug: 'translation-portfolio',
    title: 'ISO 4043 Simultaneous Interpretation',
    summary:
      'Multilingual conference booths, Sennheiser receivers, and technical AV for World Bank & embassies.',
    category: 'Translation & AV',
    photo: translationBoothHero,
    alt: 'ISO 4043 soundproof simultaneous interpreter booth setup',
  },
  {
    slug: 'backstagers-network',
    title: 'Backstagers Indonesia Network',
    summary:
      'Official members of Indonesia’s premier Event Services Company association advancing national standards.',
    category: 'Industry Network',
    photo: BRAND_ASSETS.photos.fintechSummit,
    alt: 'Indonesia Fintech Summit collaborative national event production',
  },
]

export function YcWorkChaptersSection() {
  return (
    <div id="work-chapters">
      <YcSectorChapter
        title="Events & Summits"
        description="End-to-end MICE, national summits, corporate ceremonies, and institutional activations engineered for zero-compromise execution."
        ctaLabel="View Services"
        ctaHref="/services"
        layout="staggered-3"
        projects={EVENTS_CHAPTER}
      />

      <YcSectorChapter
        title="Digital & Impact"
        description="Integrated ATL & TTL campaigns, digital storytelling, MURI record-breaking activations, and international corporate recognition."
        ctaLabel="Explore Brands"
        ctaHref="/brands"
        layout="staggered-3"
        projects={DIGITAL_RECOGNITION_CHAPTER}
      />

      <YcSectorChapter
        title="Global & Network"
        description="ISO 4043 simultaneous interpretation trusted by global institutions alongside our nationwide industry collaboration network."
        ctaLabel="Company Profile"
        ctaHref="/company-profile"
        layout="split-3-5"
        projects={GLOBAL_NETWORK_CHAPTER}
      />
    </div>
  )
}
