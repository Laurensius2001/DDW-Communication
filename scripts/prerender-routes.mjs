import fs from 'node:fs'
import path from 'node:path'

const DIST_DIR = path.resolve(process.cwd(), 'dist')
const SITE_ORIGIN = 'https://ddwcomm.com'
const OFFICE_ADDRESS =
  'Jl. KHM. Naim III No.7, RT.7/RW.9, North Cipete, Kebayoran Baru, South Jakarta City, Jakarta 12150'
const OFFICE_MAPS_URL = 'https://share.google/bsiQoijGhk6caGOQH'

const NAV_LINKS_HTML = `
<nav aria-label="Primary navigation">
  <ul>
    <li><a href="/">Home</a></li>
    <li><a href="/projects">Selected Projects &amp; Portfolio</a></li>
    <li><a href="/services">Services (ATL, TTL, BTL, PCO &amp; MICE)</a></li>
    <li><a href="/brands">Our Brands (DDW, IDD COMM &amp; RMJ)</a></li>
    <li><a href="/company-profile">Company Profile &amp; Leadership</a></li>
    <li><a href="/contact">Contact &amp; South Jakarta Office</a></li>
  </ul>
</nav>`.trim()

const FOOTER_HTML = `
<footer>
  <p><strong>PT Diansyah Dinamika Wiryamanta (DDW Communication)</strong> — Integrated Marketing Communication, Government &amp; BUMN Event Organizer, Professional Conference Organizer (PCO Jakarta), MICE &amp; Simultaneous Interpretation across Indonesia.</p>
  <p>Head Office: <a href="${OFFICE_MAPS_URL}">${OFFICE_ADDRESS}</a> | Email: <a href="mailto:rizky.diansyah@ddwcomm.com">rizky.diansyah@ddwcomm.com</a> | WhatsApp: +62 812-9904-9999</p>
  <p>Coverage: Jakarta, Java, Bali, Sumatra, Kalimantan, Sulawesi.</p>
</footer>`.trim()

const ROUTES = [
  {
    path: '/',
    title:
      'DDW Communication — Event, But Louder. | Government, BUMN, MICE & PCO Event Organizer Jakarta',
    description:
      'PT Diansyah Dinamika Wiryamanta (DDW Communication, IDD COMM & RMJ) — Government & BUMN Event Organizer, International Conference Organizer (PCO Jakarta), MICE, Integrated Marketing Communication (ATL/TTL/BTL), & Simultaneous Interpretation across Indonesia.',
    breadcrumbName: 'Home',
    bodyHtml: `
<main>
  <header>
    <p>EVENT, BUT LOUDER. — Why One Integrated Agency · Less Complexity, More Impact</p>
    <h1>One integrated partner. Comprehensive solutions across Indonesia. Focus on what matters. We take care of the rest.</h1>
  </header>
  <section>
    <h2>DDW Communication (PT Diansyah Dinamika Wiryamanta)</h2>
    <p>Experienced Indonesian event management agency, Government &amp; BUMN Event Organizer, International Conference Organizer / Professional Conference Organizer (PCO Jakarta), MICE event management company, and integrated marketing communication group operating for 16+ years across Jakarta, Java, Bali, Sumatra, Kalimantan, and Sulawesi.</p>
    <ul>
      <li>16+ Years of Experience (Since 2009)</li>
      <li>4 Verified MURI Records (Plaza Indonesia, Suzuki, OneFest, 60Fest)</li>
      <li>3 International Recognitions (APEA Best Young CEO Award 2014, ACES Award 2017 Nominee, BID Award London 2018 Nominee)</li>
      <li>Official Member of Backstagers Indonesia Event Management Association</li>
      <li>Group Brands: DDW Communication, IDD COMM (Institusi Dagang Diansyah), and RMJ (Rekreasi Mata Jayakarta)</li>
    </ul>
  </section>
  <section>
    <h2>Featured Portfolio Chapters</h2>
    <ul>
      <li><a href="/showcase/event-portfolio">Live Experiences — Conferences, Government Summits, BUMN Awards &amp; Activations</a></li>
      <li><a href="/showcase/digital-portfolio">Digital Impact — Digital Strategy, Social Media &amp; Virtual Launches (IDD COMM)</a></li>
      <li><a href="/showcase/translation-portfolio">Beyond Language — Event Translation &amp; Simultaneous Interpretation (ISO 4043 &amp; Sennheiser)</a></li>
      <li><a href="/showcase/national-achievements">Record-Breaking Moments — 4 Verified MURI Records</a></li>
      <li><a href="/showcase/international-recognition">Global Recognition — APEA, ACES &amp; BID London</a></li>
      <li><a href="/showcase/team-leadership">People &amp; Leadership — CEO Rizky Aria Diansyah &amp; Nationwide Execution Crew</a></li>
      <li><a href="/showcase/backstagers-network">Industry Network — Backstagers Indonesia</a></li>
    </ul>
  </section>
  ${NAV_LINKS_HTML}
  ${FOOTER_HTML}
</main>`,
  },
  {
    path: '/services',
    title:
      'Services (PCO, MICE, ATL, TTL, BTL & Interpretation) — DDW Communication Indonesia',
    description:
      'Experienced event management agency & Professional Conference Organizer (PCO Jakarta) covering Government & BUMN events, MICE, Corporate Event Management, ATL/TTL/BTL integrated production, & ISO 4043 Simultaneous Interpretation.',
    breadcrumbName: 'Services',
    bodyHtml: `
<main>
  <h1>One Partner. Three Approaches — Integrated Marketing, PCO &amp; MICE Event Management Indonesia</h1>
  <p>DDW Communication (PT Diansyah Dinamika Wiryamanta) delivers end-to-end integrated event production and marketing communications for government ministries, BUMN, multinational corporations, embassies, and international organizations across Indonesia.</p>
  <section>
    <h2>ATL — Above The Line</h2>
    <ul>
      <li>TVC Production</li>
      <li>Media Placement</li>
      <li>Media Management &amp; Public Relations (PR)</li>
    </ul>
  </section>
  <section>
    <h2>TTL — Through The Line (IDD COMM)</h2>
    <ul>
      <li>Digital Strategy &amp; Campaign Architecture</li>
      <li>Digital Media &amp; Social Media Management</li>
      <li>Digital Advertising &amp; Virtual Launches</li>
    </ul>
  </section>
  <section>
    <h2>BTL — Below The Line, Government/BUMN Event Organizer, PCO &amp; MICE</h2>
    <ul>
      <li>Government Conference Management &amp; BUMN Event Management Indonesia</li>
      <li>International Conference Organizer &amp; Professional Conference Organizer (PCO) Jakarta</li>
      <li>Meetings, Incentives, Conferences &amp; Exhibitions (MICE)</li>
      <li>Corporate Event Management, Hybrid Awards, Stage Production &amp; Brand Activation</li>
      <li>Event Translation &amp; Simultaneous Interpretation (ISO 4043 Interpreter Booths, Mixtech Devices, Sennheiser Audio)</li>
    </ul>
  </section>
  <section>
    <h2>Frequently Asked Questions</h2>
    <h3>Who is DDW Communication and what does the group specialize in?</h3>
    <p>DDW Communication (PT Diansyah Dinamika Wiryamanta) is an integrated marketing communication, Event Organizer, Professional Conference Organizer (PCO), MICE, and creative production group headquartered in South Jakarta serving government, BUMN, corporate, and international events across Indonesia for 16+ years since 2009.</p>
    <h3>Is DDW Communication experienced in handling Government, BUMN, and International Conferences?</h3>
    <p>Yes. DDW handles presidential and ministerial protocol productions, national summits (HIPMI, Munas Japnas, Indonesia Fintech Summit), BUMN corporate awards (Pegadaian, BTN), and international forums (World Bank Event, Canadian Embassy, AFSN Forum).</p>
    <h3>Does DDW Communication provide simultaneous interpretation and translation booths?</h3>
    <p>Yes. DDW supplies certified conference interpreters, document translation, ISO 4043 full interpreter booths, Mixtech translator receivers, and Sennheiser interpreter headphones and delegate microphones.</p>
    <h3>Where is DDW Communication located?</h3>
    <p>Head office: ${OFFICE_ADDRESS}. Contact WhatsApp +62 812-9904-9999 or email rizky.diansyah@ddwcomm.com.</p>
  </section>
  ${NAV_LINKS_HTML}
  ${FOOTER_HTML}
</main>`,
  },
  {
    path: '/projects',
    title:
      'Selected Projects & Portfolio — DDW Communication | Government, BUMN, MICE & International Conferences',
    description:
      'Explore DDW Communication case studies across government summits, BUMN corporate awards, international conferences, MICE, digital campaigns, simultaneous interpretation, and 4 verified MURI Records across Indonesia.',
    breadcrumbName: 'Projects',
    bodyHtml: `
<main>
  <h1>Selected Projects &amp; Portfolios — Government, BUMN, Corporate &amp; International Events</h1>
  <p>16+ years of proven execution across national summits, corporate excellence awards, exhibitions, digital campaigns, and simultaneous interpretation across Indonesia.</p>
  <ul>
    <li><a href="/showcase/event-portfolio">Live Experiences — BTN Asset Sales Festival, Pegadaian Excellence Award, 50th HIPMI National Summit, National Job Fair JCC, TEDxYouth @ SPH</a></li>
    <li><a href="/showcase/digital-portfolio">Digital Impact — BYD Haka Auto Indonesia, APINDO, Suzuki Finance Virtual Launch, Brawijaya Hospital, Chrisye Music Fest</a></li>
    <li><a href="/showcase/translation-portfolio">Beyond Language — World Bank Event, Canadian Embassy, AFSN Forum (ISO 4043 &amp; Sennheiser)</a></li>
    <li><a href="/showcase/national-achievements">4 Verified MURI Records — Plaza Indonesia (2010), Suzuki (2015), OneFest (2018), 60Fest (2019)</a></li>
    <li><a href="/showcase/international-recognition">Global Recognition — APEA Award 2014, ACES Award 2017, BID Award London 2018</a></li>
    <li><a href="/showcase/team-leadership">People &amp; Leadership — Munas Japnas Jakarta, Indonesia Fintech Summit, ICE BSD Exhibition</a></li>
    <li><a href="/showcase/backstagers-network">Backstagers Indonesia Event Management Association</a></li>
  </ul>
  ${NAV_LINKS_HTML}
  ${FOOTER_HTML}
</main>`,
  },
  {
    path: '/brands',
    title: 'Our Brands (DDW, IDD COMM & RMJ) — DDW Communication Group',
    description:
      'Discover the DDW Communication ecosystem: DDW Communication flagship, IDD COMM (digital strategy & corporate event activation), and RMJ Rekreasi Mata Jayakarta (youth markets & pop culture experiences).',
    breadcrumbName: 'Our Brands',
    bodyHtml: `
<main>
  <h1>Three Brands. One Vision — DDW Communication, IDD COMM &amp; RMJ</h1>
  <section>
    <h2>DDW Communication (PT Diansyah Dinamika Wiryamanta)</h2>
    <p>Flagship integrated marketing communication, government &amp; BUMN event organizer, Professional Conference Organizer (PCO), MICE, and simultaneous interpretation agency headquartered in South Jakarta.</p>
  </section>
  <section>
    <h2>IDD COMM (Institusi Dagang Diansyah)</h2>
    <p>Digital strategy, strategic communication, corporate events, high-level conferences, and integrated brand activation engineered for institutional and enterprise impact.</p>
  </section>
  <section>
    <h2>RMJ — REMAJA (Rekreasi Mata Jayakarta)</h2>
    <p>Youth markets, pop culture festivals, music events, and contemporary brand experiences connecting brands with younger audiences across Indonesia.</p>
  </section>
  ${NAV_LINKS_HTML}
  ${FOOTER_HTML}
</main>`,
  },
  {
    path: '/company-profile',
    title:
      'Company Profile & Leadership — PT Diansyah Dinamika Wiryamanta (DDW Communication)',
    description:
      'Official company profile of DDW Communication (16+ years experience, CEO Rizky Aria Diansyah, 4 MURI Records, APEA Best Young CEO Award, Backstagers Indonesia member) headquartered in Kebayoran Baru, South Jakarta.',
    breadcrumbName: 'Company Profile',
    bodyHtml: `
<main>
  <h1>Company Profile — PT Diansyah Dinamika Wiryamanta (DDW Communication)</h1>
  <p>Official corporate credentials, executive leadership, MURI national records, international recognitions, and nationwide execution coverage across Indonesia.</p>
  <ul>
    <li>Legal Entity: PT Diansyah Dinamika Wiryamanta</li>
    <li>Chief Executive Officer: Rizky Aria Diansyah, B.Med., M.Sc., M.Com., CEP</li>
    <li>Commissioner (PT IDD): Dr. Hendra Noor Saleh, SE., M.Si., DBA</li>
    <li>Experience: 16+ Years in Integrated Marketing Communication, PCO &amp; Event Management</li>
    <li>Head Office: ${OFFICE_ADDRESS}</li>
    <li>Coverage: Jakarta, Java, Bali, Sumatra, Kalimantan, Sulawesi</li>
    <li>Official Email: rizky.diansyah@ddwcomm.com</li>
    <li>Association: Official Member of Backstagers Indonesia Event Management Association</li>
  </ul>
  ${NAV_LINKS_HTML}
  ${FOOTER_HTML}
</main>`,
  },
  {
    path: '/contact',
    title:
      'Contact Us — DDW Communication | South Jakarta Office, Email & WhatsApp Inquiry',
    description:
      'Contact DDW Communication (Jl. KHM. Naim III No.7, North Cipete, Kebayoran Baru, South Jakarta 12150) via WhatsApp +62 812-9904-9999 or rizky.diansyah@ddwcomm.com for government, BUMN, corporate & international events.',
    breadcrumbName: 'Contact',
    bodyHtml: `
<main>
  <h1>Contact DDW Communication — South Jakarta Head Office &amp; Direct Inquiry</h1>
  <p>Good things start with a conversation. Reach our leadership and business development team directly for government summits, BUMN events, international conferences (PCO), MICE, corporate activations, and integrated campaigns.</p>
  <ul>
    <li>Primary WhatsApp: +62 812-9904-9999</li>
    <li>Corporate Email: <a href="mailto:rizky.diansyah@ddwcomm.com">rizky.diansyah@ddwcomm.com</a></li>
    <li>Head Office: <a href="${OFFICE_MAPS_URL}">${OFFICE_ADDRESS}</a></li>
    <li>Instagram: <a href="https://www.instagram.com/ddwcomm/">@ddwcomm</a></li>
    <li>LinkedIn: <a href="https://www.linkedin.com/company/ddwcomm/">DDW Communication</a></li>
    <li>YouTube: <a href="https://youtube.com/@ddwpro?si=dOZJGm7ZEcwqKVwB">@ddwpro</a></li>
  </ul>
  ${NAV_LINKS_HTML}
  ${FOOTER_HTML}
</main>`,
  },
  {
    path: '/showcase/team-leadership',
    title: 'People & Leadership (Leadership & Crew) — DDW Communication',
    description:
      'Executive leadership under CEO Rizky Aria Diansyah and Commissioner Dr. Hendra Noor Saleh alongside on-ground creative and event production teams covering Jakarta, Java, Bali, Sumatra, Kalimantan, and Sulawesi.',
    breadcrumbName: 'People & Leadership',
    bodyHtml: `
<main>
  <h1>People &amp; Leadership — The People Behind the Impact</h1>
  <p>Guided by Chief Executive Officer Rizky Aria Diansyah, B.Med., M.Sc., M.Com., CEP and Commissioner Dr. Hendra Noor Saleh, SE., M.Si., DBA, DDW Communication operates nationwide on-ground execution teams across Jakarta, Java, Bali, Sumatra, Kalimantan, and Sulawesi.</p>
  <p>Selected national productions: Munas Japnas Jakarta (The Ritz-Carlton Pacific Place), 50th HIPMI National Summit, Indonesia Fintech Summit, Dyandra Partner Exhibition, ICE BSD Industry Exhibition, and National Job Fair 2024 JCC.</p>
  ${NAV_LINKS_HTML}
  ${FOOTER_HTML}
</main>`,
  },
  {
    path: '/showcase/national-achievements',
    title: 'Record-Breaking Moments (National Records) — DDW Communication',
    description:
      '4 verified MURI Records (Museum Rekor Dunia Indonesia) achieved by DDW Communication for Plaza Indonesia (2010), Suzuki (2015), OneFest (2018), and 60Fest (2019).',
    breadcrumbName: 'National Achievements',
    bodyHtml: `
<main>
  <h1>Record-Breaking Moments — 4 Verified MURI Records</h1>
  <ul>
    <li>2010 — Plaza Indonesia: Indonesia's Biggest Chocolate Statue</li>
    <li>2015 — Suzuki: Largest Single-Type Car Gathering in Indonesia</li>
    <li>2018 — OneFest: Indonesia's Biggest Online Payment Bazaar Event</li>
    <li>2019 — 60Fest: Indonesia's Largest Sumpah Pemuda Recitation</li>
  </ul>
  ${NAV_LINKS_HTML}
  ${FOOTER_HTML}
</main>`,
  },
  {
    path: '/showcase/international-recognition',
    title: 'Global Recognition (Global Credentials) — DDW Communication',
    description:
      'International recognitions earned by DDW Communication and leadership: APEA Award 2014 (Best Young CEO Award), ACES Award 2017 Corporate Nomination, and BID Award London 2018 Corporate Nomination.',
    breadcrumbName: 'Global Recognition',
    bodyHtml: `
<main>
  <h1>Global Recognition — 1 Individual CEO Award &amp; 2 Corporate Nominations</h1>
  <ul>
    <li>2014 — APEA Award (Asia Pacific Enterprise Awards): Best Young CEO Award (Individual CEO Leadership)</li>
    <li>2017 — ACES Award (Asia Corporate Excellence &amp; Sustainability Awards): Corporate Nomination</li>
    <li>2018 — BID Award London (Business Initiative Directions): Quality Achievement Corporate Nomination</li>
  </ul>
  ${NAV_LINKS_HTML}
  ${FOOTER_HTML}
</main>`,
  },
  {
    path: '/showcase/digital-portfolio',
    title: 'Digital Impact (Digital Strategy & Ads) — DDW Communication',
    description:
      'Digital strategy, social media management, content production, and virtual event launches by IDD COMM for BYD Haka Auto Indonesia, APINDO, Suzuki Finance, Brawijaya Hospital, and Chrisye Music Fest.',
    breadcrumbName: 'Digital Portfolio',
    bodyHtml: `
<main>
  <h1>Digital Impact — Digital Strategy, Content &amp; Campaigns (IDD COMM)</h1>
  <p>Through The Line (TTL) digital marketing, social media campaigns, executive video reels, and virtual launching productions engineered for measurable brand engagement.</p>
  <ul>
    <li>BYD Haka Auto Indonesia — Digital Strategy &amp; Automotive Campaign</li>
    <li>APINDO — Executive Video Reels &amp; Official Channel Packaging</li>
    <li>Suzuki Finance Indonesia — Virtual Launch Production &amp; Digital Talkshow Series</li>
    <li>Brawijaya Hospital — Healthcare Educational Campaign &amp; Specialist Consultation Visuals</li>
    <li>Chrisye #TheSpiritContinues Music Fest &amp; OneFest — Multi-channel Cultural Campaign Promotion</li>
  </ul>
  ${NAV_LINKS_HTML}
  ${FOOTER_HTML}
</main>`,
  },
  {
    path: '/showcase/event-portfolio',
    title: 'Live Experiences (Conferences & Activations) — DDW Communication',
    description:
      'End-to-end Government, BUMN, Corporate & MICE Event Organizer portfolio in Indonesia: National Job Fair JCC, Pegadaian Excellence Award, BTN Asset Sales Festival, 50th HIPMI National Summit, and TEDxYouth @ SPH.',
    breadcrumbName: 'Event Portfolio',
    bodyHtml: `
<main>
  <h1>Live Experiences — Government, BUMN, MICE &amp; Corporate Event Production</h1>
  <p>End-to-end offline, hybrid, and virtual event management across national summits, state-owned enterprise (BUMN) excellence awards, corporate festivals, exhibitions, and youth forums.</p>
  <ul>
    <li>National Job Fair 2024 JCC — Full-scale Floor Activation &amp; Crowd Management</li>
    <li>50th HIPMI National Summit — Presidential/Ministerial Protocol &amp; Stage Production</li>
    <li>Pegadaian Excellence Award 2021 — Hybrid Stage Architecture &amp; Visual Identity</li>
    <li>BTN Asset Sales Festival — Institutional Festival &amp; On-ground Activation</li>
    <li>TEDxYouth @ SPH — Stage Production &amp; Audience Experience</li>
  </ul>
  ${NAV_LINKS_HTML}
  ${FOOTER_HTML}
</main>`,
  },
  {
    path: '/showcase/translation-portfolio',
    title: 'Beyond Language (Interpretation & AV) — DDW Communication',
    description:
      'Professional document translation, simultaneous event interpretation, ISO 4043 full interpreter booths, Mixtech translator receivers, and Sennheiser audio equipment in Indonesia (World Bank, Canadian Embassy, AFSN).',
    breadcrumbName: 'Translation & Interpretation',
    bodyHtml: `
<main>
  <h1>Beyond Language — Event Translation &amp; Simultaneous Interpretation Indonesia</h1>
  <p>Domain-specialist document translation, certified conference simultaneous interpretation, and broadcast-grade technical AV equipment for international summits, diplomatic missions, and multilateral forums.</p>
  <ul>
    <li>Full Interpreter Booth (ISO 4043 acoustic standard)</li>
    <li>Mixtech Simultaneous Translator Devices &amp; Receivers</li>
    <li>Sennheiser Interpreter Headphones &amp; Delegate Microphones</li>
    <li>Selected International Mandates: World Bank Event, Canadian Embassy, AFSN Forum</li>
  </ul>
  ${NAV_LINKS_HTML}
  ${FOOTER_HTML}
</main>`,
  },
  {
    path: '/showcase/backstagers-network',
    title: 'Industry Network (Industry Association) — DDW Communication',
    description:
      'DDW Communication, IDD COMM, and RMJ are official members of Backstagers Indonesia Event Management Association, advancing national event production standards.',
    breadcrumbName: 'Backstagers Network',
    bodyHtml: `
<main>
  <h1>Industry Network — Official Member of Backstagers Indonesia</h1>
  <p>DDW Communication, IDD COMM, and RMJ (Rekreasi Mata Jayakarta) are official members of Backstagers Indonesia, the nation's largest collaborative association of event management companies advancing professional standards across Event Production, Brand Experience, and Creative Services.</p>
  ${NAV_LINKS_HTML}
  ${FOOTER_HTML}
</main>`,
  },
]

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function escapeHtmlText(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function buildRouteHtml(baseHtml, route) {
  const canonicalUrl = `${SITE_ORIGIN}${route.path}`
  let html = baseHtml

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtmlText(route.title)}</title>`)
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeAttr(route.description)}" />`,
  )
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`,
  )
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`,
  )
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${escapeAttr(route.title)}" />`,
  )
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escapeAttr(route.description)}" />`,
  )
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`,
  )
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`,
  )

  if (route.path !== '/') {
    const breadcrumbLd = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_ORIGIN}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: route.breadcrumbName,
          item: canonicalUrl,
        },
      ],
    }
    const ldTag = `    <script type="application/ld+json">${JSON.stringify(breadcrumbLd)}</script>\n  </head>`
    html = html.replace('  </head>', ldTag)
  }

  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${route.bodyHtml}</div>`,
  )

  return html
}

const baseIndexPath = path.join(DIST_DIR, 'index.html')
const baseHtml = fs.readFileSync(baseIndexPath, 'utf8')

for (const route of ROUTES) {
  const rendered = buildRouteHtml(baseHtml, route)
  if (route.path === '/') {
    fs.writeFileSync(baseIndexPath, rendered, 'utf8')
  } else {
    const targetDir = path.join(DIST_DIR, route.path.replace(/^\/+/, ''))
    fs.mkdirSync(targetDir, { recursive: true })
    fs.writeFileSync(path.join(targetDir, 'index.html'), rendered, 'utf8')
  }
}

console.log(`Pre-rendered ${ROUTES.length} static SEO/GEO routes into dist/.`)
