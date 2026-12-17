import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { Download, QrCode } from 'lucide-react'
import { BRAND_ASSETS, SITE_CONFIG } from '@/lib/site-config'
import { EditorialArrow } from '@/components/common/EditorialArrow'
import { LazyImage } from '@/components/common/LazyImage'

export function HomeProfileBanner() {
  const { companyProfile } = SITE_CONFIG

  return (
    <section
      aria-label="Company profile feature"
      className="py-14 md:py-20"
    >
      <div className="editorial-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative -mx-5 overflow-hidden bg-ddw-charcoal text-ddw-ivory md:-mx-8 lg:mx-0"
        >
          {/* Subtle top Champagne hairline accent */}
          <div
            aria-hidden="true"
            className="h-[3px] w-full bg-gradient-to-r from-ddw-champagne via-ddw-champagne-soft to-transparent"
          />

          <div className="grid grid-cols-1 items-center gap-10 p-7 sm:p-10 md:p-12 lg:grid-cols-12 lg:gap-12 lg:p-14">
            {/* Left Editorial Content */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[10px] font-extrabold tracking-[0.34em] text-ddw-champagne uppercase">
                  Official Company Profile
                </span>
                <span className="h-3 w-px bg-ddw-ivory/20" />
                <span className="text-[10px] font-semibold tracking-[0.26em] text-ddw-stone uppercase">
                  DDW · IDD COMM · RMJ
                </span>
              </div>

              <h2 className="mt-4 text-[28px] leading-[1.08] font-extrabold tracking-[-0.015em] text-ddw-ivory sm:text-[36px]">
                {companyProfile.headline}
              </h2>

              <p className="mt-4 max-w-xl font-[family-name:var(--font-body)] text-[14px] leading-[1.75] text-ddw-stone">
                Explore our complete credentials, 16+ years national track
                record, 4 MURI records, and full ATL/TTL/BTL service
                architecture in one official presentation deck.
              </p>

              {/* Action Row: Primary Champagne Button + Mini QR Preview */}
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  to="/company-profile"
                  className="group inline-flex items-center gap-3 bg-ddw-champagne px-6 py-4 text-[11px] font-extrabold tracking-[0.24em] text-ddw-charcoal uppercase transition-colors duration-300 hover:bg-ddw-ivory"
                >
                  <Download className="h-4 w-4 shrink-0" />
                  <span>Open Profile &amp; QR</span>
                  <EditorialArrow className="group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/company-profile#download-profile"
                  className="group flex items-center gap-3 border border-ddw-ivory/15 px-3.5 py-2 transition-colors hover:border-ddw-champagne"
                >
                  <LazyImage
                    src={BRAND_ASSETS.compro.qr}
                    alt="QR Preview"
                    className="h-10 w-10 bg-ddw-white p-1 object-contain"
                  />
                  <div className="text-left">
                    <span className="flex items-center gap-1 text-[9.5px] font-extrabold tracking-[0.22em] text-ddw-champagne-soft uppercase">
                      <QrCode className="h-3 w-3" />
                      Instant PDF
                    </span>
                    <span className="mt-0.5 block text-[11px] font-medium text-ddw-ivory/80">
                      Scan or Download
                    </span>
                  </div>
                </Link>
              </div>
            </div>

            {/* Right Official Cover Showcase */}
            <div className="lg:col-span-5">
              <Link
                to="/company-profile"
                className="group relative block border border-ddw-ivory/15 bg-ddw-white p-2 shadow-2xl transition-transform duration-500 ease-out hover:-translate-y-1"
              >
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <LazyImage
                    src={BRAND_ASSETS.compro.cover}
                    alt="DDW Communication Company Profile Cover — Event, But Louder."
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
