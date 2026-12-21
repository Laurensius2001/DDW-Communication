import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight, Copy } from 'lucide-react'
import { toast } from 'sonner'
import {
  BRAND_ASSETS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '@/lib/site-config'
import {
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from '@/components/common/SocialIcons'

export function ContactChannelsGrid() {
  const { contacts, office, companyLegalName } = SITE_CONFIG

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value)
      toast.success(`${label} copied: ${value}`)
    } catch {
      toast.error(`Unable to copy ${label}.`)
    }
  }

  const directChannels = [
    {
      label: 'Primary WhatsApp',
      value: contacts.whatsappPrimaryDisplay,
      copyValue: '081299049999',
      href: buildWhatsAppUrl(
        "Hello DDW Communication, I'd like to discuss an upcoming project.",
        contacts.whatsappPrimaryRaw,
      ),
      external: true,
    },
    {
      label: 'Corporate Email',
      value: contacts.emailPrimary,
      copyValue: contacts.emailPrimary,
      href: `mailto:${contacts.emailPrimary}`,
      external: false,
    },
    {
      label: 'Head Office · Google Maps',
      value: office.addressLine,
      copyValue: office.addressLine,
      href: office.mapsUrl,
      external: true,
    },
  ]

  return (
    <section
      aria-label="Official contact directory and QR access"
      className="border-t border-ddw-charcoal/10 py-14 md:py-20"
    >
      <div className="yc-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-8 lg:gap-7">
          {/* Left 5 cols: Minimal Hairline Contact Directory (zero pill-button clutter) */}
          <div className="lg:col-span-5">
            <h2 className="font-[family-name:var(--font-display)] mb-6 text-[30px] leading-none font-bold tracking-[-0.025em] text-ddw-charcoal md:text-[38px]">
              Official Contact Lines
            </h2>

            <div className="divide-y divide-ddw-charcoal/12 border-y border-ddw-charcoal/12">
              {directChannels.map((channel) => (
                <div key={channel.label} className="group py-4.5 sm:py-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[10.5px] font-bold tracking-[0.14em] text-ddw-stone-dark uppercase sm:text-[11px]">
                      {channel.label}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(channel.copyValue, channel.label)
                      }
                      aria-label={`Copy ${channel.label}`}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.12em] text-ddw-stone-dark uppercase transition-colors hover:text-ddw-charcoal sm:text-[11px]"
                    >
                      <Copy className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      <span>Copy</span>
                    </button>
                  </div>

                  <a
                    href={channel.href}
                    target={channel.external ? '_blank' : undefined}
                    rel={channel.external ? 'noopener noreferrer' : undefined}
                    className="font-[family-name:var(--font-display)] mt-2 flex w-full items-center justify-between gap-3 text-[15px] leading-snug font-bold tracking-[-0.01em] text-ddw-charcoal transition-colors hover:text-ddw-champagne sm:mt-1.5 sm:text-[21px]"
                  >
                    <span className="min-w-0 break-words">{channel.value}</span>
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ddw-charcoal/16 text-ddw-charcoal transition-all duration-300 group-hover:border-ddw-champagne group-hover:bg-ddw-champagne-soft sm:h-8 sm:w-8">
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-45" />
                    </span>
                  </a>
                </div>
              ))}
            </div>

            {/* Clean Social Links (stacked flush left/right on mobile, inline on sm+) */}
            <div className="mt-4 flex flex-col divide-y divide-ddw-charcoal/10 text-[13px] font-semibold text-ddw-charcoal sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7 sm:gap-y-3 sm:divide-y-0">
              <a
                href={contacts.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-between gap-3 py-3 transition-colors hover:text-ddw-champagne sm:inline-flex sm:w-auto sm:justify-start sm:gap-2 sm:py-0"
              >
                <span className="inline-flex items-center gap-2.5">
                  <InstagramIcon className="h-4 w-4 shrink-0" />
                  <span>Instagram {contacts.instagramHandle}</span>
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ddw-stone-dark transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-45 group-hover:text-ddw-charcoal" />
              </a>

              <a
                href={contacts.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-between gap-3 py-3 transition-colors hover:text-ddw-champagne sm:inline-flex sm:w-auto sm:justify-start sm:gap-2 sm:py-0"
              >
                <span className="inline-flex items-center gap-2.5">
                  <LinkedInIcon className="h-4 w-4 shrink-0" />
                  <span>LinkedIn Official</span>
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ddw-stone-dark transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-45 group-hover:text-ddw-charcoal" />
              </a>

              <a
                href={contacts.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-between gap-3 py-3 transition-colors hover:text-ddw-champagne sm:inline-flex sm:w-auto sm:justify-start sm:gap-2 sm:py-0"
              >
                <span className="inline-flex items-center gap-2.5">
                  <YouTubeIcon className="h-4 w-4 shrink-0" />
                  <span>YouTube {contacts.youtubeHandle}</span>
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ddw-stone-dark transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-45 group-hover:text-ddw-charcoal" />
              </a>
            </div>
          </div>

          {/* Right 3 cols: Open Borderless Editorial QR Column aligned cleanly to Column 6 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between lg:col-span-3 lg:col-start-6 lg:pl-4"
          >
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-ddw-charcoal/12 pb-5">
                <div>
                  <p className="font-[family-name:var(--font-display)] text-[20px] font-bold text-ddw-charcoal">
                    {contacts.instagramHandle}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-ddw-stone-dark">
                    {companyLegalName}
                  </p>
                </div>
                <img
                  src={BRAND_ASSETS.logos.ddwDark}
                  alt="DDW Seal"
                  className="h-11 w-11 shrink-0 object-contain"
                />
              </div>

              <div className="mt-6">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-ddw-stone-dark uppercase">
                  Digital Link Hub
                </p>
                <h3 className="font-[family-name:var(--font-display)] mt-2 text-[28px] leading-[1.04] font-bold tracking-[-0.02em] text-ddw-charcoal">
                  More About Us
                </h3>
                <p className="mt-2 max-w-[300px] text-[14px] leading-[1.5] text-ddw-stone-dark">
                  Scan or tap the QR code to open our official links and Company
                  Profile deck.
                </p>

                <a
                  href={contacts.linktreeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Scan or tap QR code to open DDW Communication Linktree"
                  className="group mt-5 inline-block border border-ddw-charcoal/15 bg-ddw-white p-2.5 transition-colors duration-300 hover:border-ddw-charcoal"
                >
                  <img
                    src={BRAND_ASSETS.compro.qr}
                    alt="QR Code — More About DDW Communication"
                    className="h-32 w-32 object-contain"
                  />
                </a>
              </div>
            </div>

            <div className="mt-7 border-t border-ddw-charcoal/12 pt-5">
              <Link to="/company-profile" className="yc-pill-btn text-[12px]">
                <span aria-hidden="true" className="yc-arrow-in">
                  &rarr;
                </span>
                <span>Company Profile</span>
                <span aria-hidden="true" className="yc-arrow-out">
                  &rarr;
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
