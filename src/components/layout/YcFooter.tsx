import { Link } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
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

const CURRENT_YEAR = new Date().getFullYear()

export function YcFooter() {
  return (
    <footer className="relative z-20 overflow-hidden rounded-t-[24px] bg-ddw-charcoal text-ddw-ivory shadow-[0_-20px_56px_rgba(17,17,17,0.22)] md:rounded-t-[32px]">
      <div className="yc-container pt-14 pb-24 md:pt-20 md:pb-28">
        {/* Top 3-Column Editorial Grid aligned to 3-2-3 structure */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-8 lg:gap-7">
          {/* Column 1 (3 cols): Corporate Statement + Group Brand Marks */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-3">
            <div className="space-y-5 text-[14px] leading-[1.6] text-ddw-ivory/85 md:text-[15px]">
              <p>
                {SITE_CONFIG.companyLegalName} ({SITE_CONFIG.brandName}) is an
                integrated marketing communication and creative services group
                uniting strategic thinking, creative production, and
                zero-compromise national execution across Indonesia.
              </p>
              <p className="text-ddw-ivory/70">
                One integrated partner across Above The Line, Through The Line,
                and Below The Line solutions &mdash; trusted by institutions,
                state-owned enterprises, and global brands for 16+ years.
              </p>
            </div>

            {/* Group Ecosystem Seals (DDW · IDD COMM · RMJ) */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/"
                aria-label="DDW Communication Home"
                className="inline-flex items-center gap-2 rounded-full border border-ddw-ivory/15 bg-white/[0.04] px-3.5 py-2 transition-colors hover:border-ddw-champagne/60"
              >
                <img
                  src={BRAND_ASSETS.logos.ddwLight}
                  alt="DDW Communication"
                  loading="lazy"
                  decoding="async"
                  className="h-6 w-6 object-contain"
                />
                <span className="text-[11px] font-bold tracking-[0.12em] text-ddw-ivory uppercase">
                  DDW
                </span>
              </Link>

              <Link
                to="/brands"
                aria-label="IDD COMM Brand"
                className="inline-flex items-center rounded-full border border-ddw-ivory/15 bg-white/[0.04] px-3.5 py-2 transition-colors hover:border-ddw-champagne/60"
              >
                <img
                  src={BRAND_ASSETS.logos.iddLightMark}
                  alt="IDD COMM"
                  loading="lazy"
                  decoding="async"
                  className="h-5 w-auto object-contain"
                />
              </Link>

              <Link
                to="/brands"
                aria-label="RMJ REMAJA Brand"
                className="inline-flex items-center rounded-full border border-ddw-ivory/15 bg-white/[0.04] px-3.5 py-2 transition-colors hover:border-ddw-champagne/60"
              >
                <img
                  src={BRAND_ASSETS.logos.rmjDark}
                  alt="RMJ REMAJA"
                  loading="lazy"
                  decoding="async"
                  className="h-3 w-auto object-contain invert"
                />
              </Link>
            </div>
          </div>

          {/* Column 2 (2 cols): Coverage, New Business, Connect */}
          <div className="flex flex-col gap-7 text-[14px] leading-[1.55] lg:col-span-2">
            <div>
              <h3 className="text-[13px] font-bold tracking-[0.04em] text-ddw-ivory">
                Head Office &amp; Coverage
              </h3>
              <p className="mt-2 text-ddw-ivory/75">
                {SITE_CONFIG.companyLegalName}
              </p>
              <a
                href={SITE_CONFIG.office.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 block text-[13px] leading-[1.55] text-ddw-ivory/70 transition-colors hover:text-ddw-champagne"
              >
                {SITE_CONFIG.office.addressLine}
              </a>
              <p className="mt-2 text-[12.5px] text-ddw-ivory/55">
                Jakarta &middot; Java &middot; Bali &middot; Sumatra &middot;
                Kalimantan &middot; Sulawesi
              </p>
            </div>

            <div>
              <h3 className="text-[13px] font-bold tracking-[0.04em] text-ddw-ivory">
                New Business
              </h3>
              <div className="mt-2 flex flex-col gap-1 text-ddw-ivory/75">
                <a
                  href={`mailto:${SITE_CONFIG.contacts.emailPrimary}`}
                  className="break-all transition-colors hover:text-ddw-champagne"
                >
                  {SITE_CONFIG.contacts.emailPrimary}
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ddw-champagne"
                >
                  {SITE_CONFIG.contacts.whatsappPrimaryDisplay}
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-[13px] font-bold tracking-[0.04em] text-ddw-ivory">
                Connect
              </h3>
              <div className="mt-3 flex items-center gap-2.5">
                <a
                  href={SITE_CONFIG.contacts.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram DDW Communication"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ddw-ivory/35 text-ddw-ivory transition-colors hover:border-ddw-champagne hover:bg-ddw-champagne hover:text-ddw-charcoal"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.contacts.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn DDW Communication"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ddw-ivory/35 text-ddw-ivory transition-colors hover:border-ddw-champagne hover:bg-ddw-champagne hover:text-ddw-charcoal"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.contacts.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube DDW Communication"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ddw-ivory/35 text-ddw-ivory transition-colors hover:border-ddw-champagne hover:bg-ddw-champagne hover:text-ddw-charcoal"
                >
                  <YouTubeIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.contacts.linktreeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="DDW Communication Official Links"
                  title="Official Linktree"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ddw-ivory/35 text-ddw-ivory transition-colors hover:border-ddw-champagne hover:bg-ddw-champagne hover:text-ddw-charcoal"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 3 (3 cols): Keep in Touch Direct WhatsApp Pill Bar + Recognition & Association */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-3 lg:pl-3">
            <div>
              <p className="text-[14px] leading-[1.55] text-ddw-ivory/75 md:text-[15px]">
                <strong className="font-bold text-ddw-ivory">
                  Keep in touch &mdash;
                </strong>{' '}
                Discuss an upcoming national summit, corporate activation,
                interpretation event, or integrated campaign directly with our
                team.
              </p>

              {/* Rounded Pill Direct-Contact Bar matching mockup's sleek dark pill */}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 flex items-center justify-between gap-3 rounded-full border border-ddw-ivory/20 bg-white/[0.04] py-2 pr-2 pl-5 transition-colors hover:border-ddw-champagne/60 hover:bg-white/[0.07]"
              >
                <span className="truncate text-[13px] text-ddw-ivory/65 transition-colors group-hover:text-ddw-ivory">
                  Start a direct WhatsApp inquiry
                </span>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ddw-champagne px-4 py-2 text-[11px] font-bold tracking-[0.08em] text-ddw-charcoal uppercase transition-colors group-hover:bg-ddw-ivory">
                  <span>Chat</span>
                  <span aria-hidden="true">&rarr;</span>
                </span>
              </a>
            </div>

            {/* Proudly Recognized & Member Of (Authentic DDW Seals) */}
            <div>
              <p className="text-[12px] font-semibold tracking-[0.04em] text-ddw-ivory/70">
                Proudly recognized &amp; member of:
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-5">
                <img
                  src={BRAND_ASSETS.logos.backstagersDark}
                  alt="Backstagers Indonesia"
                  loading="lazy"
                  decoding="async"
                  className="h-7 w-auto object-contain opacity-80 brightness-0 invert transition-opacity hover:opacity-100"
                />
                <img
                  src={BRAND_ASSETS.awards.apea}
                  alt="APEA 2014 Award"
                  loading="lazy"
                  decoding="async"
                  className="h-8 w-auto object-contain opacity-80 brightness-0 invert transition-opacity hover:opacity-100"
                />
                <img
                  src={BRAND_ASSETS.awards.aces}
                  alt="ACES 2017 Nominee"
                  loading="lazy"
                  decoding="async"
                  className="h-8 w-auto object-contain opacity-80 brightness-0 invert transition-opacity hover:opacity-100"
                />
                <img
                  src={BRAND_ASSETS.awards.bid}
                  alt="BID 2018 Nominee"
                  loading="lazy"
                  decoding="async"
                  className="h-8 w-auto object-contain opacity-80 brightness-0 invert transition-opacity hover:opacity-100"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Monumental Edge-to-Edge Footer Wordmark (Your Creative signature) */}
        <div className="mt-14 md:mt-20">
          <svg
            viewBox="0 0 1440 232"
            role="img"
            aria-label="DDW COMM"
            className="block h-auto w-full overflow-visible select-none"
          >
            <text
              x={0}
              y={198}
              fontSize={238}
              fontWeight={800}
              letterSpacing="-0.02em"
              wordSpacing="26px"
              textLength={1380}
              lengthAdjust="spacing"
              style={{ fontFamily: 'var(--font-display)' }}
              className="fill-ddw-champagne/30"
            >
              DDW COMM
            </text>
            <text
              x={1396}
              y={198}
              fontSize={30}
              fontWeight={700}
              style={{ fontFamily: 'var(--font-display)' }}
              className="fill-ddw-champagne/35"
            >
              TM
            </text>
          </svg>

          {/* Subtle Legal Copyright & Closing Motto */}
          <div className="mt-4 flex flex-col items-start justify-between gap-2 border-t border-ddw-ivory/10 pt-4 text-[11px] tracking-[0.06em] text-ddw-ivory/45 sm:flex-row sm:items-center">
            <span>
              &copy; {CURRENT_YEAR} {SITE_CONFIG.companyLegalName}.
              All rights reserved.
            </span>
            <span className="font-semibold tracking-[0.16em] text-ddw-champagne/75 uppercase">
              {SITE_CONFIG.closingMotto}
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
