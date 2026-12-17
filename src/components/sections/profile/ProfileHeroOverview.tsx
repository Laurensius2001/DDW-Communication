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
      className="pt-28 pb-16 md:pt-36 md:pb-24"
    >
      <div className="yc-container">
        {/* Top BigTitle Header aligned to 8-col 3-2-3 grid */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-8 lg:gap-7">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] font-semibold tracking-[0.16em] text-ddw-stone-dark uppercase">
              {companyLegalName}
            </p>

            <h1
              id="profile-heading"
              className="font-[family-name:var(--font-display)] mt-3 text-[46px] leading-[0.94] font-bold tracking-[-0.03em] text-ddw-charcoal sm:text-[66px] lg:text-[84px]"
            >
              Company Profile
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start gap-4 lg:col-span-3 lg:col-start-6 lg:pl-3"
          >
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

            <p className="text-[16px] leading-[1.45] text-ddw-stone-dark">
              <strong className="font-bold text-ddw-charcoal">
                {tagline} &mdash;
              </strong>{' '}
              {subTagline}
            </p>
          </motion.div>
        </div>

        {/* Main Split: Left Pillars + Right Rounded 4-Photo Montage */}
        <div className="mt-14 grid grid-cols-1 items-start gap-10 border-t border-ddw-charcoal/10 pt-12 lg:grid-cols-8 lg:gap-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3"
          >
            <p className="text-[17px] leading-[1.5] text-ddw-charcoal md:text-[19px]">
              {whoWeAre.description}
            </p>

            <ul className="mt-8 divide-y divide-ddw-charcoal/12 border-y border-ddw-charcoal/12">
              <li className="py-5">
                <p className="font-[family-name:var(--font-display)] text-[18px] font-bold text-ddw-charcoal">
                  Complete Integrated Services
                </p>
                <p className="mt-1.5 text-[14px] leading-[1.5] text-ddw-stone-dark">
                  Comprehensive support across Above The Line, Through The Line,
                  and Below The Line marketing communications.
                </p>
              </li>

              <li className="py-5">
                <p className="font-[family-name:var(--font-display)] text-[18px] font-bold text-ddw-charcoal">
                  16+ Years of Proven Experience
                </p>
                <p className="mt-1.5 text-[14px] leading-[1.5] text-ddw-stone-dark">
                  Trusted by ministries, state-owned enterprises, corporate
                  leaders, embassies, and multilateral institutions.
                </p>
              </li>

              <li className="py-5">
                <p className="font-[family-name:var(--font-display)] text-[18px] font-bold text-ddw-charcoal">
                  6 Team Locations &amp; Regions
                </p>
                <p className="mt-1.5 text-[14px] leading-[1.5] text-ddw-stone-dark">
                  Active execution teams available across{' '}
                  {whoWeAre.regions.join(', ')}.
                </p>
              </li>
            </ul>
          </motion.div>

          {/* Right 5 cols: Rounded 4-Photo Editorial Documentation Grid */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-5"
          >
            {OVERVIEW_PHOTOS.map((photo, idx) => (
              <figure key={photo.caption} className="group">
                <div className="relative w-full overflow-hidden">
                  <LazyImage
                    src={photo.src}
                    alt={photo.alt}
                    priority={idx < 2}
                    className="block h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-ddw-white px-3.5 py-1 text-[11px] font-semibold tracking-[0.06em] text-ddw-charcoal uppercase shadow-xs">
                    {photo.caption}
                  </span>
                </div>
              </figure>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
