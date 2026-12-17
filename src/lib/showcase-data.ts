import { BRAND_ASSETS } from '@/lib/site-config'

import teamDyandraExpo from '@/assets/photos/team-dyandra-expo.webp'
import teamFintechStage from '@/assets/photos/team-fintech-stage.webp'
import digitalBrawijaya1 from '@/assets/photos/digital-brawijaya-1.webp'
import digitalBrawijaya2 from '@/assets/photos/digital-brawijaya-2.webp'
import digitalBrawijaya3 from '@/assets/photos/digital-brawijaya-3.webp'
import digitalBrawijaya4 from '@/assets/photos/digital-brawijaya-4.webp'
import digitalBrawijaya5 from '@/assets/photos/digital-brawijaya-5.webp'
import digitalBrawijaya6 from '@/assets/photos/digital-brawijaya-6.webp'
import digitalBrawijayaSchedule from '@/assets/photos/digital-brawijaya-schedule.webp'
import digitalApindoGita from '@/assets/photos/digital-apindo-gita.webp'
import digitalApindoChannel from '@/assets/photos/digital-apindo-channel.webp'
import digitalRumahMahal from '@/assets/photos/digital-rumah-mahal.webp'
import digitalSuzukiTalk from '@/assets/photos/digital-suzuki-talk.webp'
import eventTedxYouth from '@/assets/photos/event-tedxyouth.webp'
import eventBtnFestival from '@/assets/photos/event-btn-festival.webp'
import eventPegadaianBanner from '@/assets/photos/event-pegadaian-banner.webp'
import eventPegadaian3d from '@/assets/photos/event-pegadaian-3d.webp'
import eventPegadaianTypography from '@/assets/photos/event-pegadaian-typography.webp'
import eventPegadaianPalette from '@/assets/photos/event-pegadaian-palette.webp'
import eventHipmiKeynote from '@/assets/photos/event-hipmi-keynote.webp'

import boothSuzukiMain from '@/assets/booth/booth-suzuki-main.webp'
import boothErtigaStage from '@/assets/booth/booth-ertiga-stage.webp'
import boothAerial1 from '@/assets/booth/booth-aerial-1.webp'
import boothAerial2 from '@/assets/booth/booth-aerial-2.webp'
import boothHinoSakura1 from '@/assets/booth/booth-hino-sakura-1.webp'
import boothHinoSakura2 from '@/assets/booth/booth-hino-sakura-2.webp'
import boothShowcaseDark from '@/assets/booth/booth-showcase-dark.webp'
import boothCompactDisplay from '@/assets/booth/booth-compact-display.webp'

import translationBooth from '@/assets/translation/translation-booth.webp'
import translationDevice from '@/assets/translation/translation-device.webp'
import translationHeadphone from '@/assets/translation/translation-headphone.webp'
import translationDelegateMic from '@/assets/translation/translation-delegate-mic.webp'

export interface ShowcaseMediaItem {
  title: string
  caption: string
  photo: string
  aspect?: 'landscape' | 'square' | 'wide'
}

export interface ShowcaseExternalLink {
  label: string
  platform: string
  href: string
}

export type ShowcaseLayoutType =
  | 'team-leadership'
  | 'national-achievements'
  | 'international-recognition'
  | 'translation'
  | 'backstagers'
  | 'gallery'

export interface ShowcaseItem {
  slug: string
  chapter: string
  title: string
  headline: string
  category: string
  brand: string
  pillar: string
  year: string
  coverPhoto: string
  coverAlt: string
  summary: string
  highlights: string[]
  layout: ShowcaseLayoutType
  gallery: ShowcaseMediaItem[]
  externalLinks?: ShowcaseExternalLink[]
  whatsappPrompt: string
}

export const TRANSLATION_DATA = {
  services: [
    {
      code: '01',
      title: 'Document Translation',
      description:
        'Business documents, contracts, marketing materials, permits, and executive reports translated by domain-specialist linguists for both linguistic accuracy and cultural relevance.',
    },
    {
      code: '02',
      title: 'Event Interpretation',
      description:
        'Simultaneous and consecutive interpretation for international conferences, institutional forums, seminars, and high-level diplomatic or business meetings.',
    },
    {
      code: '03',
      title: 'Technical Support',
      description:
        'End-to-end audio-visual interpretation infrastructure including ISO-standard interpreter booths, translator devices, headsets, and delegate microphones.',
    },
  ],
  equipment: [
    {
      title: 'Full Interpreter Booth (ISO 4043)',
      caption: 'ISO 4043 Mobile Booths (180×180×200cm) with audio mixer & LED lighting',
      photo: translationBooth,
    },
    {
      title: 'Translator Device (Mixtech)',
      caption: 'Mixtech UHF portable multi-channel audience receiver units',
      photo: translationDevice,
    },
    {
      title: 'Interpreter Headphone (Sennheiser)',
      caption: 'Sennheiser SHR-30A broadcast-grade monitoring headsets for interpreters',
      photo: translationHeadphone,
    },
    {
      title: 'Delegate Microphone (Sennheiser)',
      caption: 'Conference table discussion & chairperson microphones',
      photo: translationDelegateMic,
    },
  ],
  selectedProjects: [
    {
      year: '2023',
      client: 'World Bank Event',
      project: 'Hot Water Rising Book Soft Launching',
      scope: 'Simultaneous Interpretation & Technical Support',
    },
    {
      year: '2022',
      client: 'Asian Forensic Sciences Network (AFSN)',
      project: 'The Asian Forensic Sciences Network Forum',
      scope: 'International Conference Interpretation & AV Systems',
    },
    {
      year: '2021',
      client: 'Canadian Embassy',
      project: 'Virtual Export Cafe in Indonesia',
      scope: 'Remote Event Interpretation & Diplomatic Support',
    },
  ],
} as const

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    slug: 'team-leadership',
    chapter: '06 / TEAM & LEADERSHIP',
    title: 'Team & Leadership',
    headline: 'THE PEOPLE BEHIND THE IMPACT.',
    category: 'Leadership & Crew',
    brand: 'DDW GROUP',
    pillar: 'PEOPLE',
    year: 'EST. 2010',
    coverPhoto: BRAND_ASSETS.photos.hipmiTeam,
    coverAlt: 'DDW Communication production team on stage at 50th HIPMI National Summit',
    summary:
      'Behind every landmark national conference, brand activation, and institutional event stands an experienced leadership bench and dedicated on-ground execution crew operating across six Indonesian regions.',
    highlights: [
      'Led by seasoned industry practitioners across PT Diansyah Dinamika Wiryamanta & PT IDD',
      'On-ground execution teams covering Jakarta, Java, Bali, Sumatra, Kalimantan & Sulawesi',
      'End-to-end discipline spanning strategic planning, show direction, and live technical delivery',
    ],
    layout: 'team-leadership',
    gallery: [
      {
        title: 'Munas L. Japnas Jakarta',
        caption: 'Full production crew at The Ritz-Carlton Jakarta, Pacific Place',
        photo: BRAND_ASSETS.photos.munasJapnas,
        aspect: 'wide',
      },
      {
        title: '50th HIPMI National Summit',
        caption: 'Main stage crew — Mengawal Indonesia Maju Menuju Indonesia Emas',
        photo: BRAND_ASSETS.photos.hipmiTeam,
      },
      {
        title: 'Indonesia Fintech Summit',
        caption: 'Summit production and floor management team',
        photo: BRAND_ASSETS.photos.fintechSummit,
      },
      {
        title: 'Indonesia Fintech Summit Stage',
        caption: 'Keynote & institutional stage coordination',
        photo: teamFintechStage,
      },
      {
        title: 'Dyandra Partner Exhibition',
        caption: 'Large-scale exhibition execution team',
        photo: teamDyandraExpo,
      },
      {
        title: 'ICE BSD Industry Exhibition',
        caption: 'On-site corporate & institutional floor operations',
        photo: BRAND_ASSETS.photos.exhibitionBsd,
      },
      {
        title: 'National Job Fair 2024',
        caption: 'Public activation and crowd management team',
        photo: BRAND_ASSETS.photos.jobfair,
      },
    ],
    whatsappPrompt:
      'Hello DDW Communication, I would like to connect with your leadership team regarding a potential collaboration.',
  },
  {
    slug: 'national-achievements',
    chapter: '04 / NATIONAL ACHIEVEMENTS',
    title: '4 MURI Records',
    headline: 'MILESTONES OF EXCELLENCE.',
    category: 'National Records',
    brand: 'DDW',
    pillar: 'MURI',
    year: '2010–2019',
    coverPhoto: BRAND_ASSETS.photos.munasJapnas,
    coverAlt: 'National scale conference and record-setting event production by DDW Communication',
    summary:
      'Four Indonesian World Records Museum (MURI) achievements demonstrating our capability to conceptualize, orchestrate, and execute large-scale public and brand milestones safely and memorably.',
    highlights: [
      "2010 Plaza Indonesia — Indonesia's Biggest Chocolate Statue",
      '2015 Suzuki — Largest Single-Type Car Gathering in Indonesia',
      "2018 OneFest — Indonesia's Biggest Online Payment Bazaar Event",
      "2019 60Fest — Indonesia's Largest Sumpah Pemuda Recitation",
    ],
    layout: 'national-achievements',
    gallery: [
      {
        title: 'Munas L. Japnas Jakarta',
        caption: 'National-scale conference execution',
        photo: BRAND_ASSETS.photos.munasJapnas,
      },
      {
        title: '50th HIPMI National Summit',
        caption: 'High-protocol national gathering',
        photo: eventHipmiKeynote,
      },
      {
        title: 'National Keynote Production',
        caption: 'Precision broadcast and stage management',
        photo: BRAND_ASSETS.photos.stageKeynote,
      },
    ],
    whatsappPrompt:
      'Hello DDW Communication, I would like to discuss a flagship or record-scale event initiative.',
  },
  {
    slug: 'international-recognition',
    chapter: '05 / INTERNATIONAL ACHIEVEMENTS',
    title: 'International Recognition',
    headline: '1 AWARD. 2 NOMINATIONS.',
    category: 'Global Credentials',
    brand: 'DDW GROUP',
    pillar: 'AWARDS',
    year: '2014–2018',
    coverPhoto: BRAND_ASSETS.photos.vipProtocol,
    coverAlt: 'Executive protocol and international recognition milestone',
    summary:
      'Recognized across regional and international forums for leadership excellence, corporate quality standards, and sustainable enterprise growth—clearly distinguishing individual CEO awards from company nominations.',
    highlights: [
      '2014 APEA Award — Best Young CEO Award (Individual / CEO Recognition)',
      '2017 ACES Award — Asia Corporate Excellence & Sustainability Nomination (Company)',
      '2018 BID Award London — International Quality Achievement Nomination (Company)',
    ],
    layout: 'international-recognition',
    gallery: [
      {
        title: 'Executive Protocol & Leadership',
        caption: 'High-level national and diplomatic event presence',
        photo: BRAND_ASSETS.photos.vipProtocol,
      },
      {
        title: 'National Leadership Stage',
        caption: 'Delivering institutional credibility on national stages',
        photo: BRAND_ASSETS.photos.heroConference,
      },
    ],
    whatsappPrompt:
      'Hello DDW Communication, I would like to request your full corporate credentials for our tender/vendor evaluation.',
  },
  {
    slug: 'digital-portfolio',
    chapter: '07–08 / DIGITAL PORTFOLIO',
    title: 'Digital Portfolio',
    headline: 'CONTENT THAT CONNECTS. BUILT FOR ENGAGEMENT.',
    category: 'Digital Strategy & Ads',
    brand: 'IDD COMM',
    pillar: 'TTL',
    year: '2021–2024',
    coverPhoto: BRAND_ASSETS.photos.bydDigital,
    coverAlt: 'BYD Haka Auto digital strategy and social media management showcase',
    summary:
      'Through-The-Line digital ecosystems combining social media management, healthcare & automotive content production, digital video campaigns, and virtual brand launch experiences.',
    highlights: [
      'BYD Haka Auto — Social media architecture, content pillars, and dealership campaign engagement',
      'Brawijaya Hospital Saharjo — Medical education series, specialty consultation & doctor schedule systems',
      'APINDO (Asosiasi Pengusaha Indonesia) — Executive video reels & digital leadership coverage',
      'Chrisye #TheSpiritContinues Music Fest & OneFest — Multi-channel cultural campaign promotion',
      'Suzuki Finance Indonesia — Virtual launching production & digital talkshow series',
    ],
    layout: 'gallery',
    gallery: [
      {
        title: 'BYD Haka Auto Indonesia',
        caption: 'Social media visual system, highlights & automotive launch campaign',
        photo: BRAND_ASSETS.photos.bydDigital,
      },
      {
        title: 'Chrisye #TheSpiritContinues & OneFest',
        caption: 'Concert & festival digital campaign assets',
        photo: BRAND_ASSETS.photos.chrisyeFest,
      },
      {
        title: 'APINDO — Executive Reel (Gita Wirjawan)',
        caption: 'Short-form vertical video production for Asosiasi Pengusaha Indonesia',
        photo: digitalApindoGita,
        aspect: 'square',
      },
      {
        title: 'APINDO — Official Channel Packaging',
        caption: 'Asosiasi Pengusaha Indonesia YouTube & social media outro branding',
        photo: digitalApindoChannel,
        aspect: 'square',
      },
      {
        title: 'Suzuki Finance Virtual Launching',
        caption: 'All New Ertiga virtual launch broadcast & digital assets',
        photo: BRAND_ASSETS.photos.suzukiLaunch,
      },
      {
        title: 'Suzuki Automotive Digital Talkshow',
        caption: 'Brand development video interview production',
        photo: digitalSuzukiTalk,
      },
      {
        title: 'Rumah Mahal Digital Series',
        caption: 'YouTube content production & motion graphics packaging',
        photo: digitalRumahMahal,
      },
      {
        title: 'Brawijaya Hospital — Gejala Batu Ginjal',
        caption: 'Educational medical awareness carousel design',
        photo: digitalBrawijaya1,
        aspect: 'square',
      },
      {
        title: 'Brawijaya Hospital — Kebocoran Urine',
        caption: 'Patient-friendly healthcare awareness social post',
        photo: digitalBrawijaya2,
        aspect: 'square',
      },
      {
        title: 'Brawijaya Hospital — Faktor Resiko',
        caption: 'Clinical infographic & risk-factor visual breakdown',
        photo: digitalBrawijaya3,
        aspect: 'square',
      },
      {
        title: 'Brawijaya Hospital — Apa Itu Batu Ginjal?',
        caption: 'Visual symptom & preventive health social campaign',
        photo: digitalBrawijaya4,
        aspect: 'square',
      },
      {
        title: 'Brawijaya Hospital — Born on Pretty Numbers',
        caption: 'Maternity campaign & promotional bundle visual',
        photo: digitalBrawijaya5,
        aspect: 'square',
      },
      {
        title: 'Brawijaya Hospital — Konsultasi Urologi',
        caption: 'Specialist doctor schedule & consultation highlight card',
        photo: digitalBrawijaya6,
        aspect: 'square',
      },
      {
        title: 'Brawijaya Hospital — Doctor Schedule Board',
        caption: 'Daily multi-department doctor schedule social layout',
        photo: digitalBrawijayaSchedule,
      },
    ],
    externalLinks: [
      {
        label: 'Watch APINDO Digital Video I',
        platform: 'Google Drive',
        href: 'https://drive.google.com/file/d/1vM6wA17lHQDCbJHXYpaTndWqSW0ZoFd-/view?usp=drive_link',
      },
      {
        label: 'Watch APINDO Digital Video II',
        platform: 'Google Drive',
        href: 'https://drive.google.com/file/d/11a5hKsJU_6-1eyRyPw433mrpSb7PAcVX/view?usp=drive_link',
      },
      {
        label: 'Watch Suzuki Virtual Launch',
        platform: 'YouTube',
        href: 'https://www.youtube.com/watch?v=5zx06owStJU',
      },
      {
        label: 'Watch Rumah Mahal Series',
        platform: 'YouTube',
        href: 'https://www.youtube.com/watch?v=1BAhc_S0qjg&t=6s',
      },
    ],
    whatsappPrompt:
      'Hello IDD COMM team, I would like to discuss digital strategy, social media management, or digital campaign production.',
  },
  {
    slug: 'event-portfolio',
    chapter: '09 / EVENT PORTFOLIO',
    title: 'Event Portfolio',
    headline: 'EXPERIENCES THAT MATTER.',
    category: 'Conferences & Activations',
    brand: 'DDW · IDD',
    pillar: 'BTL',
    year: '2021–2024',
    coverPhoto: BRAND_ASSETS.photos.jobfair,
    coverAlt: 'National Job Fair 2024 at Jakarta Convention Center executed by DDW Communication',
    summary:
      'End-to-end event management across offline, hybrid, and virtual formats—spanning national summits, corporate excellence awards, institutional festivals, and youth forums.',
    highlights: [
      'National Job Fair 2024 JCC — Full-scale floor activation & crowd management',
      'Pegadaian Excellence Award 2021 — Full 3D virtual/hybrid stage & event branding',
      'BTN Asset Sales Festival — Digital property festival & live webinar execution',
      'TEDxYouth @ SPH & 50th HIPMI National Summit — Youth forums & high-protocol conventions',
    ],
    layout: 'gallery',
    gallery: [
      {
        title: 'BTN Asset Sales Festival',
        caption: 'Hybrid festival identity & livestream broadcast packaging',
        photo: eventBtnFestival,
        aspect: 'wide',
      },
      {
        title: 'Pegadaian Excellence Award 2021',
        caption: '3D virtual award stage production and lighting design',
        photo: BRAND_ASSETS.photos.pegadaianAward,
      },
      {
        title: 'Pegadaian Excellence Award — Key Visual',
        caption: 'Mulia Untuk Bangsa event identity system',
        photo: eventPegadaianBanner,
      },
      {
        title: 'Pegadaian Stage Technical Blueprint',
        caption: 'Spatial 3D booth & stage dimensional engineering',
        photo: eventPegadaian3d,
      },
      {
        title: 'Pegadaian Event Brand Guide — Typography',
        caption: 'Official Poppins typographic hierarchy for event branding',
        photo: eventPegadaianTypography,
      },
      {
        title: 'Pegadaian Event Brand Guide — Color Palette',
        caption: 'Official color system for Pegadaian Excellence Award 2021',
        photo: eventPegadaianPalette,
      },
      {
        title: '50th HIPMI National Summit Keynote',
        caption: 'Presidential & ministerial protocol stage execution',
        photo: eventHipmiKeynote,
        aspect: 'wide',
      },
      {
        title: 'TEDxYouth @ SPH',
        caption: 'Large-scale youth inspiration event & full floor activation',
        photo: eventTedxYouth,
        aspect: 'wide',
      },
    ],
    whatsappPrompt:
      'Hello DDW Communication, I would like to discuss event management or conference production for our organization.',
  },
  {
    slug: 'translation-portfolio',
    chapter: '10 / TRANSLATION PORTFOLIO',
    title: 'Translation Portfolio',
    headline: 'BEYOND LANGUAGE BARRIERS.',
    category: 'Interpretation & AV',
    brand: 'DDW',
    pillar: 'BTL',
    year: '2021–2023',
    coverPhoto: translationBooth,
    coverAlt: 'Simultaneous interpretation booth and international event translation equipment',
    summary:
      'Specialized document translation, simultaneous & consecutive event interpretation, and complete audio-visual interpreter infrastructure trusted by multilateral institutions and embassies.',
    highlights: [
      '2023 World Bank Event — Hot Water Rising Book Soft Launching',
      '2022 Asian Forensic Sciences Network (AFSN) Forum',
      '2021 Canadian Embassy — Virtual Export Cafe in Indonesia',
    ],
    layout: 'translation',
    gallery: [],
    whatsappPrompt:
      'Hello DDW Communication, I would like to inquire about event interpretation, translation services, or interpreter AV equipment.',
  },
  {
    slug: 'creative-opening-show',
    chapter: '11 / CREATIVE OPENING SHOW',
    title: 'Creative Opening Show',
    headline: 'MAKE THE OPENING UNFORGETTABLE.',
    category: 'Visual Ranger Team',
    brand: 'DDW · RMJ',
    pillar: 'SHOWS',
    year: 'SIGNATURE',
    coverPhoto: BRAND_ASSETS.photos.heroConference,
    coverAlt: 'High-impact multimedia opening stage production by DDW Communication',
    summary:
      'With the latest stage technology and sophisticated multimedia concepts, our Visual Ranger Team creates unforgettable opening ceremonies, product launch moments, and kinetic show sequences.',
    highlights: [
      'Led by our dedicated Visual Ranger Team for bespoke show direction',
      'Integrates LED visual choreography, lighting design, sound scoring, and live performers',
      'Tailored for institutional grand openings, corporate summits, and flagship product launches',
    ],
    layout: 'gallery',
    gallery: [
      {
        title: 'National Summit Opening Stage',
        caption: 'Widescreen LED visual choreography & live ceremonial lighting',
        photo: BRAND_ASSETS.photos.heroConference,
      },
      {
        title: 'Keynote & Ceremonial Reveal',
        caption: 'Synchronized multi-screen visual direction for national leaders',
        photo: BRAND_ASSETS.photos.stageKeynote,
      },
      {
        title: 'Indonesia Fintech Summit Opening',
        caption: 'High-contrast multimedia backdrop & institutional branding',
        photo: teamFintechStage,
      },
      {
        title: 'Hybrid Award Show Production',
        caption: '3D stage rendering & broadcast-ready award show visuals',
        photo: BRAND_ASSETS.photos.pegadaianAward,
      },
    ],
    externalLinks: [
      {
        label: 'Visual Ranger Showreel I',
        platform: 'Instagram Reel',
        href: 'https://www.instagram.com/reel/CuuKtESA34v/?igsh=MWs0MnRndGxtcGhnaw==',
      },
      {
        label: 'Visual Ranger Showreel II',
        platform: 'Instagram Post',
        href: 'https://www.instagram.com/p/CKeASZaA0Os/?igsh=MTVkaTBuNGFydzFncg==',
      },
      {
        label: 'Visual Ranger Showreel III',
        platform: 'Instagram Reel',
        href: 'https://www.instagram.com/reel/CtJ-lAjAyCH/?igsh=bmsyYTc4Z2Y3Mjhq',
      },
      {
        label: 'Visual Ranger Showreel IV',
        platform: 'Instagram Reel',
        href: 'https://www.instagram.com/reel/CmTvKCLAiV4/?igsh=bWNqZzRsZDExamhl',
      },
    ],
    whatsappPrompt:
      'Hello DDW Communication, I would like to explore a Creative Opening Show concept with your Visual Ranger Team.',
  },
  {
    slug: 'automotive-booth',
    chapter: '12 / AUTOMOTIVE BOOTH',
    title: 'Automotive Booth',
    headline: 'DESIGNED TO STAND OUT.',
    category: 'Exhibition & Booth',
    brand: 'DDW · RMJ',
    pillar: 'BTL',
    year: 'AUTO SHOWS',
    coverPhoto: BRAND_ASSETS.photos.exhibitionBsd,
    coverAlt: 'Large-scale automotive and industry exhibition booth production at ICE BSD',
    summary:
      'Architectural booth design, structural fabrication, lighting engineering, and on-site exhibition management engineered to command floor presence at major Indonesian automotive and trade shows.',
    highlights: [
      'Turnkey 3D spatial design, custom carpentry, steel rigging, and lighting execution',
      'Experience across flagship automotive pavilions including Suzuki, All New Ertiga, and Hino',
      'Delivered at premier national exhibition venues including ICE BSD and Jakarta halls',
    ],
    layout: 'gallery',
    gallery: [
      {
        title: 'ICE BSD Exhibition Pavilion',
        caption: 'Large-span corporate exhibition floor execution',
        photo: BRAND_ASSETS.photos.exhibitionBsd,
      },
      {
        title: 'Suzuki Main Showroom Booth',
        caption: 'Illuminated brand fascia & high-traffic vehicle display',
        photo: boothSuzukiMain,
      },
      {
        title: 'All New Ertiga Launch Stage',
        caption: 'Dedicated hero car reveal stage & overhead LED branding',
        photo: boothErtigaStage,
      },
      {
        title: 'Exhibition Hall Aerial View I',
        caption: 'Spatial visitor flow & multi-zone automotive floorplan',
        photo: boothAerial1,
      },
      {
        title: 'Exhibition Hall Aerial View II',
        caption: 'Dealer consultation lounge & display island layout',
        photo: boothAerial2,
      },
      {
        title: 'Hino Total Support Pavilion I',
        caption: 'Thematic cherry-blossom installation & commercial fleet zone',
        photo: boothHinoSakura1,
      },
      {
        title: 'Hino Total Support Pavilion II',
        caption: 'Elevated signage & interactive brand hospitality area',
        photo: boothHinoSakura2,
      },
      {
        title: 'Dark-Theme Automotive Showcase',
        caption: 'Dramatic spotlighting for premium vehicle showcase',
        photo: boothShowcaseDark,
      },
      {
        title: 'Compact Mall Activation Booth',
        caption: 'Modular mall atrium vehicle display & sales desk',
        photo: boothCompactDisplay,
      },
    ],
    whatsappPrompt:
      'Hello DDW Communication, I would like to inquire about exhibition booth design and fabrication.',
  },
  {
    slug: 'backstagers-network',
    chapter: '14 / BACKSTAGERS',
    title: 'Backstagers Network',
    headline: 'STRONGER THROUGH COLLABORATION.',
    category: 'Industry Association',
    brand: 'DDW · IDD · RMJ',
    pillar: 'NETWORK',
    year: 'JAKARTA',
    coverPhoto: BRAND_ASSETS.photos.fintechSummit,
    coverAlt: 'DDW Communication, IDD COMM, and RMJ as members of Backstagers Indonesia',
    summary:
      'DDW Communication, IDD COMM, and RMJ (REMAJA) are proud members of Backstagers—Indonesia’s largest Event Services Company (ESCO) organization dedicated to raising professional standards across the nation’s event landscape.',
    highlights: [
      'Official members of Backstagers Indonesia Event Management Association — Jakarta',
      'Collaborative nationwide network across Event Production, Brand Experience, and Creative Services',
      'Commitment to industry-grade safety, execution reliability, and ethical governance',
    ],
    layout: 'backstagers',
    gallery: [
      {
        title: 'National Event Industry Collaboration',
        caption: 'Cross-functional production crew in action',
        photo: BRAND_ASSETS.photos.jobfair,
      },
      {
        title: 'National Convention Standards',
        caption: 'Delivering Indonesia’s premier corporate & public forums',
        photo: BRAND_ASSETS.photos.hipmiTeam,
      },
    ],
    whatsappPrompt:
      'Hello DDW Communication, I would like to connect regarding industry collaboration or an upcoming national event.',
  },
]

export function getShowcaseBySlug(slug: string | undefined): ShowcaseItem | undefined {
  return SHOWCASE_ITEMS.find((item) => item.slug === slug)
}
