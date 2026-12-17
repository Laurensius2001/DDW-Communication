import { Mail, MessageCircle } from 'lucide-react'
import {
  InstagramIcon,
  LinkedInIcon,
} from '@/components/common/SocialIcons'
import { SITE_CONFIG, buildWhatsAppUrl } from '@/lib/site-config'

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: SITE_CONFIG.contacts.instagramUrl,
    icon: InstagramIcon,
    external: true,
  },
  {
    label: 'LinkedIn',
    href: SITE_CONFIG.contacts.linkedinUrl,
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: 'WhatsApp',
    href: buildWhatsAppUrl(),
    icon: MessageCircle,
    external: true,
  },
  {
    label: 'Email',
    href: `mailto:${SITE_CONFIG.contacts.emailPrimary}`,
    icon: Mail,
    external: false,
  },
] as const

export function Footer() {
  return (
    <footer className="w-full bg-ddw-ivory py-8 md:py-10">
      <div className="flex w-full flex-col items-center justify-between gap-6 px-5 md:flex-row md:px-8 lg:px-12">
        {/* Left: Legal Copyright */}
        <p className="text-center text-[11px] font-bold tracking-[0.18em] text-ddw-charcoal uppercase md:text-left md:text-[12px]">
          DDW COMMUNICATION &copy; 2010 &ndash; 2026
        </p>

        {/* Center: Monochrome Social Icons with subtle editorial scale hover */}
        <ul className="flex items-center gap-6">
          {SOCIAL_LINKS.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                  className="group relative flex h-8 w-8 items-center justify-center text-ddw-charcoal transition-colors duration-300 hover:text-ddw-champagne"
                >
                  <Icon className="h-[17px] w-[17px] transition-transform duration-300 group-hover:scale-110" />
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right: Signature Tagline matching CSSDA footer balance */}
        <p className="hidden text-[11px] font-bold tracking-[0.2em] text-ddw-charcoal uppercase md:block md:text-[12px]">
          {SITE_CONFIG.tagline}
        </p>
      </div>
    </footer>
  )
}
