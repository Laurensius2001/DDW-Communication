import { BRAND_ASSETS } from '@/lib/site-config'

import teamDyandraExpo from '@/assets/photos/team-dyandra-expo.webp'
import teamFintechStage from '@/assets/photos/team-fintech-stage.webp'
import digitalBydKemnakerSummit from '@/assets/photos/digital-byd-kemnaker-summit.webp'
import digitalBrawijayaBraveheart from '@/assets/photos/digital-brawijaya-braveheart.webp'
import digitalAlvaBananazJapnas from '@/assets/photos/digital-alva-bananaz-japnas.webp'
import digitalKn30Codestrt from '@/assets/photos/digital-kn30-codestrt.webp'
import digitalEarophRamadanDome from '@/assets/photos/digital-earoph-ramadan-dome.webp'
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

import translationBooth from '@/assets/translation/translation-booth.webp'
import translationBoothHero from '@/assets/photos/translation-booth-hero.webp'
import translationDevice from '@/assets/translation/translation-device.webp'
import translationHeadphone from '@/assets/translation/translation-headphone.webp'
import translationDelegateMic from '@/assets/translation/translation-delegate-mic.webp'

export interface ShowcaseMediaItem {
  title: string
  caption: string
  photo: string
  aspect?: 'landscape' | 'square' | 'wide'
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
    chapter: '01 / PEOPLE & LEADERSHIP',
    title: 'People & Leadership',
    headline: 'THE PEOPLE BEHIND THE IMPACT.',
    category: 'Leadership & Crew',
    brand: 'DDW GROUP',
    pillar: 'PEOPLE',
    year: 'EST. 2009',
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
        title: 'Munas Japnas Jakarta',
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
    chapter: '02 / RECORD-BREAKING MOMENTS',
    title: 'Record-Breaking Moments',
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
        title: 'Munas Japnas Jakarta',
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
    chapter: '03 / GLOBAL RECOGNITION',
    title: 'Global Recognition',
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
    chapter: '04 / DIGITAL IMPACT',
    title: 'Digital Impact',
    headline: 'CONTENT THAT CONNECTS. BUILT FOR ENGAGEMENT.',
    category: 'Digital Strategy & Ads',
    brand: 'IDD COMM',
    pillar: 'TTL',
    year: '2021–2026',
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
        title: 'BYD Haka Auto & Indonesia Productivity Summit 2025',
        caption:
          'From Day One brand launch & social media management (@byd_hakaauto) alongside Kemnaker RI national event digital communications',
        photo: digitalBydKemnakerSummit,
        aspect: 'wide',
      },
      {
        title: 'Brawijaya Hospital Saharjo & BraveHeart Center',
        caption:
          'Healthcare social media management (@brawijayahospitalsaharjo) and From Day One doctor education reels (@braveheartcenter)',
        photo: digitalBrawijayaBraveheart,
        aspect: 'wide',
      },
      {
        title: 'ALVA Owners Club, Bananaz & JAPNAS Golf',
        caption:
          'From Day One community launches & social media management for @alvaownersclub (IIMS 2025), @bananazbali & JAPNAS Golf',
        photo: digitalAlvaBananazJapnas,
        aspect: 'wide',
      },
      {
        title: 'KN30 Run · Krida Nusantara & CODE.STRT Basketball',
        caption:
          'Event communications for 771 runners (99% recommend) alongside sports campaign & community engagement (@code.strt)',
        photo: digitalKn30Codestrt,
        aspect: 'wide',
      },
      {
        title: 'EAROPH Indonesia 2025 & Ramadan Under The Dome',
        caption:
          'International conference digital communications (@earoph_indonesia) & official content collaboration (@ramadandome_pik2)',
        photo: digitalEarophRamadanDome,
        aspect: 'wide',
      },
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
    whatsappPrompt:
      'Hello IDD COMM team, I would like to discuss digital strategy, social media management, or digital campaign production.',
  },
  {
    slug: 'event-portfolio',
    chapter: '05 / LIVE EXPERIENCES',
    title: 'Live Experiences',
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
    chapter: '06 / BEYOND LANGUAGE',
    title: 'Beyond Language',
    headline: 'BEYOND LANGUAGE BARRIERS.',
    category: 'Interpretation & AV',
    brand: 'DDW',
    pillar: 'BTL',
    year: '2021–2023',
    coverPhoto: translationBoothHero,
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
    slug: 'backstagers-network',
    chapter: '07 / INDUSTRY NETWORK',
    title: 'Industry Network',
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
