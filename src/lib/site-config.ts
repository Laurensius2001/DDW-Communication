import ddwDarkLogo from '@/assets/logos/ddw-dark.png'
import ddwLightLogo from '@/assets/logos/ddw-light.png'
import iddDarkLogo from '@/assets/logos/idd-dark.png'
import iddLightMark from '@/assets/logos/idd-mark-light.png'
import rmjDarkLogo from '@/assets/logos/rmj-dark.png'
import backstagersDarkLogo from '@/assets/logos/backstagers-dark.png'
import awardApeaLogo from '@/assets/logos/award-apea.png'
import awardAcesLogo from '@/assets/logos/award-aces.png'
import awardBidLogo from '@/assets/logos/award-bid.png'

import heroConferencePhoto from '@/assets/photos/hero-conference.webp'
import eventMunasJapnasPhoto from '@/assets/photos/event-munas-japnas.webp'
import eventHipmiTeamPhoto from '@/assets/photos/event-hipmi-team.webp'
import eventVipProtocolPhoto from '@/assets/photos/event-vip-protocol.webp'
import eventJobfairPhoto from '@/assets/photos/event-jobfair.webp'
import eventFintechSummitPhoto from '@/assets/photos/event-fintech-summit.webp'
import eventExhibitionBsdPhoto from '@/assets/photos/event-exhibition-bsd.webp'
import eventStageKeynotePhoto from '@/assets/photos/event-stage-keynote.webp'
import eventHipmiKeynotePhoto from '@/assets/photos/event-hipmi-keynote.webp'
import eventPresidentialProtocolPhoto from '@/assets/photos/event-presidential-protocol.webp'
import portfolioBydDigitalPhoto from '@/assets/photos/portfolio-byd-digital.webp'
import portfolioChrisyeFestPhoto from '@/assets/photos/portfolio-chrisye-fest.webp'
import portfolioPegadaianAwardPhoto from '@/assets/photos/portfolio-pegadaian-award.webp'
import portfolioSuzukiLaunchPhoto from '@/assets/photos/portfolio-suzuki-launch.webp'
import ceoRizkyPhoto from '@/assets/team/ceo-rizky-diansyah.webp'
import commissionerHendraPhoto from '@/assets/team/commissioner-hendra-saleh.webp'
import companyProfileCover from '@/assets/compro/company-profile-cover.webp'
import companyProfileQr from '@/assets/compro/company-profile-qr.png'

export const BRAND_ASSETS = {
  logos: {
    ddwDark: ddwDarkLogo,
    ddwLight: ddwLightLogo,
    iddDark: iddDarkLogo,
    iddLightMark: iddLightMark,
    rmjDark: rmjDarkLogo,
    backstagersDark: backstagersDarkLogo,
  },
  awards: {
    apea: awardApeaLogo,
    aces: awardAcesLogo,
    bid: awardBidLogo,
  },
  photos: {
    heroConference: heroConferencePhoto,
    munasJapnas: eventMunasJapnasPhoto,
    hipmiTeam: eventHipmiTeamPhoto,
    vipProtocol: eventVipProtocolPhoto,
    jobfair: eventJobfairPhoto,
    fintechSummit: eventFintechSummitPhoto,
    exhibitionBsd: eventExhibitionBsdPhoto,
    stageKeynote: eventStageKeynotePhoto,
    hipmiKeynote: eventHipmiKeynotePhoto,
    presidentialProtocol: eventPresidentialProtocolPhoto,
    bydDigital: portfolioBydDigitalPhoto,
    chrisyeFest: portfolioChrisyeFestPhoto,
    pegadaianAward: portfolioPegadaianAwardPhoto,
    suzukiLaunch: portfolioSuzukiLaunchPhoto,
  },
  team: {
    ceo: ceoRizkyPhoto,
    commissioner: commissionerHendraPhoto,
  },
  compro: {
    cover: companyProfileCover,
    qr: companyProfileQr,
  },
} as const

export interface NavItem {
  label: string
  href: string
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Services', href: '/services' },
  { label: 'Our Brands', href: '/brands' },
  { label: 'Company Profile', href: '/company-profile' },
  { label: 'Contact', href: '/contact' },
]

const WHATSAPP_PRIMARY_NUMBER = '6281299049999'

export function buildWhatsAppUrl(
  message = "Hello DDW Communication, I'd like to discuss a potential project or collaboration.",
  phone = WHATSAPP_PRIMARY_NUMBER,
) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

export const SITE_CONFIG = {
  companyLegalName: 'PT Diansyah Dinamika Wiryamanta',
  brandName: 'DDW Communication',
  tagline: 'EVENT, BUT LOUDER.',
  subTagline: 'Integrated Marketing Communication & Creative Services.',
  positioning: 'One Integrated Partner. Comprehensive Solutions.',
  closingMotto: 'SIMPLE. ELEGANT. CREDIBLE.',

  // Mandatory official CEO identity per Brief 2027 Section 09 & 06
  leadership: {
    ceo: {
      name: 'Rizky Aria Diansyah, B.Med., M.Sc., M.Com., CEP',
      role: 'Chief Executive Officer',
      photo: ceoRizkyPhoto,
    },
    commissioner: {
      name: 'Dr. Hendra Noor Saleh, SE., M.Si., DBA',
      role: 'Commissioner, PT IDD',
      photo: commissionerHendraPhoto,
    },
  },

  contacts: {
    whatsappPrimaryDisplay: '+62 812-9904-9999',
    whatsappPrimaryRaw: WHATSAPP_PRIMARY_NUMBER,
    emailPrimary: 'rizky.diansyah@ddwcomm.com',
    instagramHandle: '@ddwcomm',
    instagramUrl: 'https://www.instagram.com/ddwcomm/',
    linkedinUrl: 'https://www.linkedin.com/company/ddwcomm/',
    youtubeHandle: '@ddwpro',
    youtubeUrl: 'https://youtube.com/@ddwpro?si=dOZJGm7ZEcwqKVwB',
    linktreeUrl: 'https://linktr.ee/ddwcommunication',
    // Replace with final public Google Drive PDF link once approved by DDW
    companyProfilePdfUrl: 'https://canva.link/gb8d9e9rkdtpqak',
  },

  office: {
    label: 'Head Office',
    addressLine:
      'Jl. KHM. Naim III No.7, RT.7/RW.9, North Cipete, Kebayoran Baru, South Jakarta City, Jakarta 12150',
    mapsUrl: 'https://share.google/bsiQoijGhk6caGOQH',
    latitude: -6.264565283737381,
    longitude: 106.80889149999649,
  },

  faqs: [
    {
      question: 'Who is DDW Communication and what does the group specialize in?',
      answer:
        'DDW Communication (PT Diansyah Dinamika Wiryamanta) is an integrated marketing communication, event management (Event Organizer), Professional Conference Organizer (PCO), MICE, and creative production group headquartered in South Jakarta. Operating for 16+ years since 2009 alongside specialized units IDD COMM and RMJ (Rekreasi Mata Jayakarta), DDW serves government ministries, state-owned enterprises (BUMN), multinational corporations, embassies, and international associations across Indonesia.',
    },
    {
      question:
        'Is DDW Communication experienced in handling Government, BUMN, and International Conferences?',
      answer:
        'Yes. DDW Communication has extensive experience managing high-protocol government forums, state-owned enterprise (BUMN) mandates, and international conferences across Indonesia — including presidential and ministerial protocol productions, national summits (HIPMI, Munas Japnas, Indonesia Fintech Summit), corporate excellence awards (Pegadaian, BTN), and diplomatic or multilateral events (World Bank Event, Canadian Embassy, AFSN Forum).',
    },
    {
      question: 'What integrated services are covered under ATL, TTL, and BTL?',
      answer:
        'As one integrated partner, DDW delivers Above The Line (TVC production, media placement, media management & PR), Through The Line via IDD COMM (digital strategy, social media management, digital advertising, virtual launches), and Below The Line (MICE, national conferences, corporate event management, exhibition & stage production, brand activation, youth festivals via RMJ, and simultaneous event interpretation).',
    },
    {
      question:
        'Does DDW Communication provide simultaneous interpretation and translation booths?',
      answer:
        'Yes. DDW Communication operates a dedicated translation and interpretation division providing certified conference interpreters, document translation, ISO 4043 full interpreter booths, Mixtech translator receivers, and Sennheiser interpreter headphones and delegate microphones with full on-site technical AV support.',
    },
    {
      question: 'Can DDW Communication execute events outside Jakarta?',
      answer:
        'Yes. While headquartered in Kebayoran Baru, South Jakarta, DDW Communication maintains active on-ground creative and production execution teams across six major regions of Indonesia: Jakarta, Java, Bali, Sumatra, Kalimantan, and Sulawesi.',
    },
    {
      question:
        'Where is the DDW Communication office located and how can we request a proposal?',
      answer:
        'Our head office is located at Jl. KHM. Naim III No.7, RT.7/RW.9, North Cipete, Kebayoran Baru, South Jakarta City, Jakarta 12150. To discuss an upcoming government summit, corporate event, MICE conference, or integrated campaign, contact us directly via WhatsApp at +62 812-9904-9999 or email rizky.diansyah@ddwcomm.com.',
    },
  ],

  hero: {
    eyebrow: 'PT DIANSYAH DINAMIKA WIRYAMANTA • INTEGRATED COMMUNICATIONS',
    headline: 'EVENT, BUT LOUDER.',
    subheadline:
      'Integrated Marketing Communication & Creative Services. One Integrated Partner. Comprehensive Solutions.',
    featuredCaption: '50th HIPMI National Summit — Stage & Event Production',
    featuredLocation: 'JAKARTA, INDONESIA',
    primaryCta: "Let's Talk on WhatsApp",
    secondaryCta: 'Explore Our Brands',
  },

  whoWeAre: {
    index: '02',
    label: 'Who We Are',
    headline: 'EXPERIENCE. EXPERTISE. EXECUTION.',
    description:
      'DDW Communication is an integrated marketing communication and creative services group, bringing together strategic thinking, creative solutions and professional execution for government institutions, state-owned enterprises, multinational corporations, and global associations.',
    stats: [
      {
        value: '16+',
        label: 'Years of Experience',
        detail: 'Proven track record across national & corporate mandates',
        progress: 92,
      },
      {
        value: '6',
        label: 'Team Locations & Regions',
        detail: 'On-ground execution teams across key Indonesian hubs',
        progress: 86,
      },
      {
        value: '4',
        label: 'MURI Records',
        detail: 'National milestones across landmark activations',
        progress: 88,
      },
      {
        value: '3',
        label: 'International Recognitions',
        detail: '1 CEO Award & 2 International Nominations',
        progress: 84,
      },
    ],
    regions: ['Jakarta', 'Java', 'Bali', 'Sumatra', 'Kalimantan', 'Sulawesi'],
    regionNote: 'Active team presence & regional execution coverage across Indonesia.',
  },

  whatWeDo: {
    index: '03',
    label: 'What We Do',
    headline: 'ONE PARTNER. THREE APPROACHES.',
    closingStatement:
      'Less Complexity. More Impact. Focus on what matters. We take care of the rest.',
    pillars: [
      {
        code: 'ATL',
        title: 'Above The Line',
        summary: 'Broad-reach brand narratives engineered for mass credibility and institutional visibility.',
        capabilities: [
          'TVC Production',
          'Media Placement',
          'Media Management & PR',
        ],
      },
      {
        code: 'TTL',
        title: 'Through The Line',
        summary: 'Data-informed digital ecosystems connecting brand positioning directly to measurable engagement.',
        capabilities: [
          'Digital Strategy',
          'Digital Media Management',
          'Digital Advertising',
        ],
      },
      {
        code: 'BTL',
        title: 'Below The Line',
        summary: 'End-to-end live experiences, national conferences, and precision on-ground production.',
        capabilities: [
          'Meetings, Incentives & Conferences',
          'Event Management & Brand Activation',
          'Event Translation & Interpretation',
        ],
      },
    ],
  },

  ecosystem: {
    index: '04',
    label: 'Our Ecosystem',
    headline: 'THREE BRANDS. ONE VISION.',
    groupLead:
      'DDW Communication serves as the unifying group identity, supported by two specialized units built for distinct strategic mandates.',
    subsidiaries: [
      {
        id: 'idd-comm',
        code: '01',
        name: 'IDD COMM',
        fullName: 'Institusi Dagang Diansyah',
        positioning: 'Digital Strategy & Event Activation',
        description:
          'Strategic communication, corporate events, high-level conferences, and integrated brand activation engineered for institutional and enterprise impact.',
        logo: iddDarkLogo,
        logoHeightClass: 'h-11 md:h-12',
        photo: eventVipProtocolPhoto,
        photoAlt: 'IDD COMM corporate conference and executive event activation',
        photoCaption: 'Corporate & Institutional Event Activation',
        tags: ['Strategic Communication', 'Corporate Events', 'Brand Activation'],
        whatsappMessage:
          'Hello IDD COMM team, I would like to discuss digital strategy or corporate event activation.',
        instagramUrl: 'https://www.instagram.com/ddwcomm/',
      },
      {
        id: 'rmj',
        code: '02',
        name: 'RMJ — REMAJA',
        fullName: 'Rekreasi Mata Jayakarta',
        positioning: 'Youth Markets. Pop Culture. Brand Experience.',
        description:
          'Creative experiences connecting brands with younger audiences, contemporary communities, and culture-forward activations across Indonesia.',
        logo: rmjDarkLogo,
        logoHeightClass: 'h-6 md:h-7',
        photo: eventJobfairPhoto,
        photoAlt: 'RMJ Rekreasi Mata Jayakarta youth and community brand experience',
        photoCaption: 'Youth & Contemporary Brand Experience',
        tags: ['Youth Markets', 'Pop Culture', 'Brand Experience'],
        whatsappMessage:
          'Hello RMJ team, I would like to explore youth marketing or creative brand experience collaborations.',
        instagramUrl: 'https://www.instagram.com/ddwcomm/',
      },
    ],
  },

  achievements: {
    index: '05',
    label: 'Trust & Achievements',
    headline: 'PROVEN EXPERIENCE. REAL IMPACT.',
    muriRecords: [
      {
        year: '2010',
        client: 'Plaza Indonesia',
        title: "Indonesia's Biggest Chocolate Statue",
      },
      {
        year: '2015',
        client: 'Suzuki',
        title: 'Largest Single-Type Car Gathering in Indonesia',
      },
      {
        year: '2018',
        client: 'OneFest',
        title: "Indonesia's Biggest Online Payment Bazaar Event",
      },
      {
        year: '2019',
        client: '60Fest',
        title: "Indonesia's Largest Sumpah Pemuda Recitation",
      },
    ],
    // Strictly distinguishes CEO award vs corporate nominations per Brief 2027
    internationalRecognitions: [
      {
        year: '2014',
        organization: 'APEA Award',
        distinction: 'Best Young CEO Award',
        category: 'Award — Individual / CEO Leadership',
        scope: 'Asia Pacific Enterprise Awards',
        logo: awardApeaLogo,
        isAward: true,
      },
      {
        year: '2017',
        organization: 'ACES Award',
        distinction: 'Company Nomination',
        category: 'Nomination — Corporate Recognition',
        scope: 'Asia Corporate Excellence & Sustainability Awards',
        logo: awardAcesLogo,
        isAward: false,
      },
      {
        year: '2018',
        organization: 'BID Award London',
        distinction: 'Company Nomination',
        category: 'Nomination — Quality Achievement',
        scope: 'Business Initiative Directions, London',
        logo: awardBidLogo,
        isAward: false,
      },
    ],
    network: {
      name: 'Backstagers Indonesia',
      role: 'Official Member — Indonesia Event Management Association',
      description:
        'DDW Communication, IDD COMM, and RMJ are proud members of Backstagers, Indonesia’s largest collaborative network of event services companies advancing national industry standards.',
      logo: backstagersDarkLogo,
    },
    selectedPartners: [
      'Plaza Indonesia',
      'Suzuki Indonesia',
      'World Bank Event',
      'Canadian Embassy',
      'Pegadaian',
      'HIPMI',
      'BYD Indonesia',
      'AFSN Forum',
    ],
  },

  journey: {
    index: '06',
    label: 'Follow Our Journey',
    headline: 'ALWAYS CREATING. ALWAYS CONNECTING.',
    subcopy:
      'Selected moments from national conferences, stage productions, brand activations, and exhibitions. Follow our latest work on social media.',
    gallery: [
      {
        id: 'hipmi-summit',
        title: '50th HIPMI National Summit',
        category: 'Stage & Show Production',
        brand: 'DDW',
        pillar: 'BTL',
        year: '2022',
        photo: eventStageKeynotePhoto,
      },
      {
        id: 'munas-japnas',
        title: 'Munas Japnas Jakarta',
        category: 'National Conference',
        brand: 'DDW',
        pillar: 'BTL',
        year: '2023',
        photo: eventMunasJapnasPhoto,
      },
      {
        id: 'byd-digital',
        title: 'BYD Haka Auto Campaign',
        category: 'Digital Strategy',
        brand: 'IDD COMM',
        pillar: 'TTL',
        year: '2024',
        photo: portfolioBydDigitalPhoto,
      },
      {
        id: 'chrisye-fest',
        title: 'Chrisye Music Fest & OneFest',
        category: 'Pop Culture & Concert',
        brand: 'RMJ',
        pillar: 'BTL',
        year: '2023',
        photo: portfolioChrisyeFestPhoto,
      },
      {
        id: 'pegadaian-award',
        title: 'Pegadaian Excellence Award',
        category: 'Hybrid Stage Design',
        brand: 'IDD COMM',
        pillar: 'BTL',
        year: '2021',
        photo: portfolioPegadaianAwardPhoto,
      },
      {
        id: 'suzuki-launch',
        title: 'Suzuki Finance Virtual Launch',
        category: 'Digital Activation',
        brand: 'IDD COMM',
        pillar: 'TTL',
        year: '2021',
        photo: portfolioSuzukiLaunchPhoto,
      },
      {
        id: 'fintech-summit',
        title: 'Indonesia Fintech Summit',
        category: 'Institutional Forum',
        brand: 'DDW',
        pillar: 'BTL',
        year: '2021',
        photo: eventFintechSummitPhoto,
      },
      {
        id: 'exhibition-bsd',
        title: 'ICE BSD Industry Exhibition',
        category: 'Exhibition & Booth',
        brand: 'DDW',
        pillar: 'BTL',
        year: '2024',
        photo: eventExhibitionBsdPhoto,
      },
      {
        id: 'jobfair-activation',
        title: 'National Job Fair Activation',
        category: 'Youth & Brand Experience',
        brand: 'RMJ',
        pillar: 'BTL',
        year: '2024',
        photo: eventJobfairPhoto,
      },
    ],
  },

  companyProfile: {
    index: '07',
    label: 'Company Profile',
    headline: 'GET TO KNOW US BETTER.',
    description:
      'Download our official company profile for an in-depth overview of DDW Communication, IDD COMM, and RMJ—complete with credentials, service architecture, and selected national portfolios.',
    ctaLabel: 'Download Company Profile (PDF)',
    qrCaption: 'Scan or click QR to access PDF',
    editionLabel: 'DDW • IDD COMM • RMJ — OFFICIAL DECK',
  },

  connect: {
    index: '08',
    label: "Let's Connect",
    headline: 'GOOD THINGS START WITH A CONVERSATION.',
    subcopy: "Have something in mind? Let's talk about your next project.",
    primaryCta: "Let's Talk on WhatsApp",
  },
} as const
