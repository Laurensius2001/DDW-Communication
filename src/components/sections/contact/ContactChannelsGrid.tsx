import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { Copy, Mail, MessageCircle, Phone, QrCode } from 'lucide-react'
import { toast } from 'sonner'
import {
  BRAND_ASSETS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '@/lib/site-config'
import {
  InstagramIcon,
  LinkedInIcon,
} from '@/components/common/SocialIcons'
import { EditorialArrow } from '@/components/common/EditorialArrow'

export function ContactChannelsGrid() {
  const { contacts, companyLegalName } = SITE_CONFIG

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
      label: 'Primary WhatsApp / Phone',
      value: contacts.whatsappPrimaryDisplay,
      copyValue: '081299049999',
      href: buildWhatsAppUrl(
        "Hello DDW Communication, I'd like to discuss an upcoming project.",
        contacts.whatsappPrimaryRaw,
      ),
      actionLabel: 'Chat on WhatsApp',
      icon: MessageCircle,
      external: true,
    },
    {
      label: 'Secondary Direct Line',
      value: contacts.whatsappSecondaryDisplay,
      copyValue: '0817874959',
      href: buildWhatsAppUrl(
        "Hello DDW Communication, I'd like to connect regarding a collaboration.",
        contacts.whatsappSecondaryRaw,
      ),
      actionLabel: 'Chat on WhatsApp',
      icon: Phone,
      external: true,
    },
    {
      label: 'Corporate Email',
      value: contacts.emailPrimary,
      copyValue: contacts.emailPrimary,
      href: `mailto:${contacts.emailPrimary}`,
      actionLabel: 'Send Email',
      icon: Mail,
      external: false,
    },
    {
      label: 'Alternative Direct Email',
      value: contacts.emailSecondary,
      copyValue: contacts.emailSecondary,
      href: `mailto:${contacts.emailSecondary}`,
      actionLabel: 'Send Email',
      icon: Mail,
      external: false,
    },
  ]

  return (
    <section
      aria-label="Official contact directory and QR access"
      className="py-10 md:py-16"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Official Phone, WhatsApp, Email & Social Channels */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center justify-between border-b border-ddw-charcoal/12 pb-4">
              <h2 className="text-[12px] font-extrabold tracking-[0.34em] text-ddw-charcoal uppercase">
                Official Contact Lines
              </h2>
              <span className="text-[10px] font-bold tracking-[0.24em] text-ddw-stone-dark uppercase">
                Click to Connect or Copy
              </span>
            </div>

            <div className="divide-y divide-ddw-charcoal/12 border-b border-ddw-charcoal/12">
              {directChannels.map((channel) => {
                const Icon = channel.icon
                return (
                  <div
                    key={channel.label}
                    className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center bg-ddw-plinth text-ddw-charcoal">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-extrabold tracking-[0.26em] text-ddw-stone-dark uppercase">
                          {channel.label}
                        </p>
                        <a
                          href={channel.href}
                          target={channel.external ? '_blank' : undefined}
                          rel={
                            channel.external ? 'noopener noreferrer' : undefined
                          }
                          className="mt-1 block break-all text-[15px] font-extrabold tracking-[0.02em] text-ddw-charcoal transition-colors hover:text-ddw-champagne sm:text-[16px]"
                        >
                          {channel.value}
                        </a>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3 pl-13 sm:pl-0">
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(channel.copyValue, channel.label)
                        }
                        aria-label={`Copy ${channel.label}`}
                        className="inline-flex h-9 cursor-pointer items-center gap-1.5 border border-ddw-charcoal/18 px-3 text-[10px] font-bold tracking-[0.2em] text-ddw-charcoal uppercase transition-colors hover:border-ddw-charcoal hover:bg-ddw-charcoal hover:text-ddw-ivory"
                      >
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </button>

                      <a
                        href={channel.href}
                        target={channel.external ? '_blank' : undefined}
                        rel={
                          channel.external ? 'noopener noreferrer' : undefined
                        }
                        className="inline-flex h-9 items-center gap-1.5 bg-ddw-charcoal px-3.5 text-[10px] font-extrabold tracking-[0.2em] text-ddw-ivory uppercase transition-colors hover:bg-ddw-champagne hover:text-ddw-charcoal"
                      >
                        <span>{channel.actionLabel}</span>
                      </a>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Official Social Channels Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href={contacts.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-[12px] font-extrabold tracking-[0.2em] text-ddw-charcoal uppercase transition-colors hover:text-ddw-champagne"
              >
                <span className="flex h-9 w-9 items-center justify-center border border-ddw-charcoal/20 transition-colors group-hover:border-ddw-champagne">
                  <InstagramIcon className="h-4 w-4" />
                </span>
                <span>Instagram {contacts.instagramHandle}</span>
              </a>

              <a
                href={contacts.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-[12px] font-extrabold tracking-[0.2em] text-ddw-charcoal uppercase transition-colors hover:text-ddw-champagne"
              >
                <span className="flex h-9 w-9 items-center justify-center border border-ddw-charcoal/20 transition-colors group-hover:border-ddw-champagne">
                  <LinkedInIcon className="h-4 w-4" />
                </span>
                <span>LinkedIn Official</span>
              </a>
            </div>
          </div>

          {/* Right: "MORE ABOUT US" QR Panel adapted directly from Company Profile final slide */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="-mx-5 flex flex-col justify-between bg-ddw-plinth px-6 py-8 sm:px-10 md:-mx-8 lg:col-span-5 lg:mx-0 lg:p-10"
          >
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-ddw-charcoal/12 pb-5">
                <div>
                  <p className="text-[14px] font-extrabold tracking-[0.14em] text-ddw-charcoal uppercase">
                    {contacts.instagramHandle}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-body)] text-[12.5px] text-ddw-stone-dark">
                    ({companyLegalName})
                  </p>
                </div>
                <img
                  src={BRAND_ASSETS.logos.ddwDark}
                  alt="DDW Seal"
                  className="h-11 w-11 shrink-0 object-contain"
                />
              </div>

              <div className="mt-8 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[10px] font-extrabold tracking-[0.34em] text-ddw-champagne uppercase">
                    Digital Link Hub
                  </p>
                  <h3 className="mt-2 text-[22px] leading-[1.12] font-extrabold tracking-[0.04em] text-ddw-charcoal uppercase">
                    MORE
                    <br />
                    ABOUT US
                  </h3>
                  <p className="mt-3 max-w-[200px] font-[family-name:var(--font-body)] text-[12.5px] leading-[1.65] text-ddw-stone-dark">
                    Scan or click the QR code to access our official links and
                    public Company Profile deck.
                  </p>
                </div>

                <a
                  href={contacts.linktreeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Scan or click QR code to open DDW Communication Linktree"
                  className="group shrink-0 border border-ddw-charcoal/15 bg-ddw-white p-3.5 transition-colors duration-300 hover:border-ddw-champagne"
                >
                  <img
                    src={BRAND_ASSETS.compro.qr}
                    alt="QR Code — More About DDW Communication"
                    className="h-32 w-32 object-contain"
                  />
                  <span className="mt-2 flex items-center justify-center gap-1.5 text-[9.5px] font-extrabold tracking-[0.2em] text-ddw-charcoal uppercase group-hover:text-ddw-champagne">
                    <QrCode className="h-3 w-3" />
                    <span>Scan or Click</span>
                  </span>
                </a>
              </div>
            </div>

            <div className="mt-8 border-t border-ddw-charcoal/12 pt-5">
              <Link
                to="/company-profile"
                className="editorial-btn group text-[11px]"
              >
                <span>Open Full Company Profile</span>
                <EditorialArrow className="group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
