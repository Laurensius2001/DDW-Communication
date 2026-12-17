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
      className="pt-8 pb-20 md:pt-12 md:pb-28"
    >
      <div className="editorial-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="-mx-5 bg-ddw-plinth px-6 py-9 sm:px-10 md:-mx-8 md:p-14 lg:mx-0"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Official Cover Preview */}
            <div className="lg:col-span-6">
              <div className="editorial-hero-media overflow-hidden bg-ddw-white">
                <LazyImage
                  src={BRAND_ASSETS.compro.cover}
                  alt="DDW Communication Official Company Profile Cover — Event, But Louder."
                  className="w-full object-cover"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-[10px] font-bold tracking-[0.26em] text-ddw-stone-dark uppercase">
                <span>{companyProfile.editionLabel}</span>
                <span className="text-ddw-champagne">PDF · Public Access</span>
              </div>
            </div>

            {/* Right: Editorial Summary + High-Contrast Clickable QR Code */}
            <div className="lg:col-span-6">
              <p className="text-[10px] font-extrabold tracking-[0.34em] text-ddw-champagne uppercase">
                Official Presentation Deck
              </p>
              <h2 className="mt-3 text-[26px] leading-[1.1] font-extrabold tracking-[-0.015em] text-ddw-charcoal sm:text-[32px]">
                {companyProfile.headline}
              </h2>
              <p className="mt-4 font-[family-name:var(--font-body)] text-[14px] leading-[1.75] text-ddw-stone-dark">
                {companyProfile.description}
              </p>

              {/* Clickable High-Contrast QR Code with generous white quiet zone */}
              <div className="mt-8">
                <a
                  href={contacts.companyProfilePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Scan or click QR code to open official DDW Company Profile PDF"
                  className="group inline-flex items-center gap-5 border border-ddw-charcoal/15 bg-ddw-white p-4 transition-colors duration-300 hover:border-ddw-champagne"
                >
                  <LazyImage
                    src={BRAND_ASSETS.compro.qr}
                    alt="QR Code to DDW Communication Company Profile PDF"
                    className="h-24 w-24 shrink-0 object-contain sm:h-28 sm:w-28"
                  />
                  <div className="pr-2">
                    <span className="flex items-center gap-1.5 text-[10px] font-extrabold tracking-[0.22em] text-ddw-charcoal uppercase group-hover:text-ddw-champagne">
                      <QrCode className="h-3.5 w-3.5 shrink-0" />
                      <span>Scan or Click QR</span>
                    </span>
                    <p className="mt-1.5 max-w-[180px] font-[family-name:var(--font-body)] text-[12px] leading-[1.55] text-ddw-stone-dark">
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
