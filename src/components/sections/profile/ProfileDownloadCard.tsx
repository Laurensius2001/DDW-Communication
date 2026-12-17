import { QrCode } from 'lucide-react'
import { motion } from 'motion/react'
import { BRAND_ASSETS, SITE_CONFIG } from '@/lib/site-config'
import { LazyImage } from '@/components/common/LazyImage'

export function ProfileDownloadCard() {
  const { companyProfile, contacts } = SITE_CONFIG

  return (
    <section
      id="download-profile"
      aria-label="Official company profile deck and QR code"
      className="w-full bg-ddw-plinth/75 py-14 md:py-20"
    >
      <div className="yc-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-8 lg:gap-7">
            {/* Left 4 cols: Official Cover Preview */}
            <div className="lg:col-span-4">
              <div className="overflow-hidden bg-ddw-white shadow-md">
                <LazyImage
                  src={BRAND_ASSETS.compro.cover}
                  alt="DDW Communication Official Company Profile Cover — Event, But Louder."
                  className="block h-auto w-full object-contain"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-[11px] font-semibold tracking-[0.08em] text-ddw-stone-dark uppercase">
                <span>{companyProfile.editionLabel}</span>
                <span className="text-ddw-champagne">PDF &middot; Public Access</span>
              </div>
            </div>

            {/* Right 4 cols: Summary + High-Contrast Clickable QR Code */}
            <div className="lg:col-span-4 lg:pl-3">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-ddw-stone-dark uppercase">
                Official Presentation Deck
              </p>
              <h2 className="font-[family-name:var(--font-display)] mt-3 text-[32px] leading-[1.02] font-bold tracking-[-0.025em] text-ddw-charcoal sm:text-[42px]">
                {companyProfile.headline}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.55] text-ddw-stone-dark">
                {companyProfile.description}
              </p>

              <div className="mt-8">
                <a
                  href={contacts.companyProfilePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Scan or click QR code to open official DDW Company Profile PDF"
                  className="group inline-flex items-center gap-5 rounded-[20px] border border-ddw-charcoal/15 bg-ddw-white p-4 transition-colors duration-300 hover:border-ddw-charcoal"
                >
                  <LazyImage
                    src={BRAND_ASSETS.compro.qr}
                    alt="QR Code to DDW Communication Company Profile PDF"
                    className="h-24 w-24 shrink-0 object-contain sm:h-28 sm:w-28"
                  />
                  <div className="pr-3">
                    <span className="flex items-center gap-1.5 text-[12px] font-bold tracking-[0.08em] text-ddw-charcoal uppercase group-hover:text-ddw-champagne">
                      <QrCode className="h-4 w-4 shrink-0" />
                      <span>Scan or Click QR</span>
                    </span>
                    <p className="mt-1.5 max-w-[190px] text-[13px] leading-[1.45] text-ddw-stone-dark">
                      Open the official DDW Communication company profile deck.
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
