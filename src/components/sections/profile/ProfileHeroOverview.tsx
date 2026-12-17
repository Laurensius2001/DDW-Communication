import { motion } from 'motion/react'
import { BRAND_ASSETS, SITE_CONFIG } from '@/lib/site-config'
import { LazyImage } from '@/components/common/LazyImage'

const OVERVIEW_PHOTOS = [
  {
    src: BRAND_ASSETS.photos.hipmiKeynote,
    alt: 'National summit keynote stage production — Mengawal Indonesia Maju',
    caption: 'National Summit Keynote',
  },
  {
    src: BRAND_ASSETS.photos.presidentialProtocol,
    alt: 'High-level VVIP & presidential event protocol handling',
    caption: 'VVIP & State Protocol',
  },
  {
    src: BRAND_ASSETS.photos.stageKeynote,
    alt: 'Institutional address and multi-screen broadcast stage',
    caption: 'Institutional Stage',
  },
  {
    src: BRAND_ASSETS.photos.heroConference,
    alt: '50th HIPMI National Summit main ceremonial hall',
    caption: 'Ceremonial Production',
  },
] as const

export function ProfileHeroOverview() {
  const { whoWeAre, companyLegalName, tagline, subTagline } = SITE_CONFIG

  return (
    <section
      aria-labelledby="profile-heading"
      className="pt-[118px] pb-16 md:pt-[142px] md:pb-24"
    >
      <div className="editorial-container">
        {/* Top Metadata Strip */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-ddw-charcoal/12 pb-5">
          <p className="text-[11px] font-extrabold tracking-[0.34em] text-ddw-charcoal uppercase">
            Company Profile
          </p>

          {/* Official 3-Brand Group Lockup matching Company Profile header */}
          <div className="flex items-center gap-4">
            <img
              src={BRAND_ASSETS.logos.ddwDark}
              alt="DDW Communication"
              className="h-8 w-8 object-contain"
            />
            <span className="h-4 w-px bg-ddw-charcoal/20" />
            <img
              src={BRAND_ASSETS.logos.iddDark}
              alt="IDD COMM"
              className="h-7 w-auto object-contain"
            />
            <span className="h-4 w-px bg-ddw-charcoal/20" />
            <img
              src={BRAND_ASSETS.logos.rmjDark}
              alt="RMJ REMAJA"
              className="h-3.5 w-auto object-contain"
            />
          </div>
        </div>

        {/* Main Split: Left Corporate Identity & Pillars + Right 4-Photo National Stage Grid */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-[11px] font-bold tracking-[0.28em] text-ddw-champagne uppercase">
              {companyLegalName}
            </p>

            <h1
              id="profile-heading"
              className="mt-3 text-[36px] leading-[1.03] font-extrabold tracking-[-0.02em] text-ddw-charcoal sm:text-[46px] xl:text-[52px]"
            >
              {tagline}
            </h1>

            <p className="mt-4 text-[13px] font-extrabold tracking-[0.18em] text-ddw-charcoal uppercase">
              {subTagline}
            </p>

            <p className="mt-5 font-[family-name:var(--font-body)] text-[15px] leading-[1.8] text-ddw-stone-dark">
              {whoWeAre.description}
            </p>

            {/* Core 3 Points adapted cleanly from Slide 3 / Slide 20 */}
            <ul className="mt-8 space-y-4 border-y border-ddw-charcoal/12 py-6">
              <li className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-ddw-champagne"
                />
                <div>
                  <p className="text-[13px] font-extrabold tracking-[0.06em] text-ddw-charcoal uppercase">
                    Complete Integrated Services
                  </p>
                  <p className="mt-0.5 font-[family-name:var(--font-body)] text-[13.5px] text-ddw-stone-dark">
                    Comprehensive support across Above The Line, Through The
                    Line, and Below The Line marketing communications.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-ddw-champagne"
                />
                <div>
                  <p className="text-[13px] font-extrabold tracking-[0.06em] text-ddw-charcoal uppercase">
                    16+ Years of Proven Experience
                  </p>
                  <p className="mt-0.5 font-[family-name:var(--font-body)] text-[13.5px] text-ddw-stone-dark">
                    Trusted by ministries, state-owned enterprises, corporate
                    leaders, embassies, and multilateral institutions.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-ddw-champagne"
                />
                <div>
                  <p className="text-[13px] font-extrabold tracking-[0.06em] text-ddw-charcoal uppercase">
                    6 Team Locations &amp; Regions
                  </p>
                  <p className="mt-0.5 font-[family-name:var(--font-body)] text-[13.5px] text-ddw-stone-dark">
                    Active execution teams available across{' '}
                    {whoWeAre.regions.join(', ')}.
                  </p>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Right: 4-Photo Editorial Documentation Montage (mirrors Company Profile Slide 20) */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6"
          >
            {OVERVIEW_PHOTOS.map((photo, idx) => (
              <figure
                key={photo.caption}
                className="group relative overflow-hidden bg-ddw-charcoal"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <LazyImage
                    src={photo.src}
                    alt={photo.alt}
                    priority={idx < 2}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-ddw-charcoal/85 via-ddw-charcoal/35 to-transparent px-4 pt-8 pb-3">
                  <span className="text-[10px] font-bold tracking-[0.22em] text-ddw-ivory uppercase">
                    {photo.caption}
                  </span>
                </figcaption>
              </figure>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
