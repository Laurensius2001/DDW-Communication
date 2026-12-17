import { BRAND_ASSETS } from '@/lib/site-config'
import boothSuzukiMain from '@/assets/booth/booth-suzuki-main.webp'
import translationBooth from '@/assets/translation/translation-booth.webp'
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
    slug: 'creative-opening-show',
    title: 'Creative Opening Shows & Live Stage',
    summary:
      'Original choreography, concert production, theatrical lighting, and live show direction.',
    category: 'Show Management',
    photo: BRAND_ASSETS.photos.stageKeynote,
    alt: 'Live theatrical stage lighting and creative opening show production',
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

const SPATIAL_TRANSLATION_CHAPTER: YcChapterProject[] = [
  {
    slug: 'automotive-booth',
    title: 'Automotive Exhibition Booths',
    summary:
      'Custom structural pavilions, double-deck builds, and showroom staging for Suzuki, Hino & expo partners.',
    category: 'Booth Production',
    photo: boothSuzukiMain,
    alt: 'Custom automotive exhibition booth built for Suzuki Indonesia',
  },
  {
    slug: 'translation-portfolio',
    title: 'ISO 4043 Simultaneous Interpretation',
    summary:
      'Multilingual conference booths, Sennheiser receivers, and technical AV for World Bank & embassies.',
    category: 'Translation & AV',
    photo: translationBooth,
    alt: 'ISO 4043 soundproof simultaneous interpreter booth setup',
  },
]

export function YcWorkChaptersSection() {
  return (
    <div id="work-chapters">
      <YcSectorChapter
        title="Events & Live Shows"
        description="End-to-end MICE, national summits, corporate ceremonies, and theatrical opening shows engineered for zero-compromise execution."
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
        title="Spatial & Global"
        description="Architectural exhibition booths and ISO 4043 simultaneous interpretation trusted by global institutions and embassies."
        ctaLabel="Company Profile"
        ctaHref="/company-profile"
        layout="split-3-5"
        projects={SPATIAL_TRANSLATION_CHAPTER}
      />
    </div>
  )
}
