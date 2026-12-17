import { motion } from 'motion/react'
import { LazyImage } from '@/components/common/LazyImage'
import { buildWhatsAppUrl } from '@/lib/site-config'
import { cn } from '@/lib/utils'

export interface SubsidiaryBrand {
  id: string
  code: string
  name: string
  fullName: string
  positioning: string
  description: string
  logo: string
  logoHeightClass: string
  photo: string
  photoAlt: string
  photoCaption: string
  tags: readonly string[]
  whatsappMessage: string
  instagramUrl: string
}

interface EcosystemBrandCardProps {
  brand: SubsidiaryBrand
  index: number
}

export function EcosystemBrandCard({ brand, index }: EcosystemBrandCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col"
    >
      {/* Top Brand Logo & Subsidiary Name (clean hairline, no box border) */}
      <div className="mb-6 flex items-end justify-between gap-4 border-b border-ddw-charcoal/12 pb-5">
        <div className="flex h-12 items-center">
          <img
            src={brand.logo}
            alt={`${brand.name} official logo`}
            className={cn('w-auto object-contain', brand.logoHeightClass)}
          />
        </div>
        <span className="text-[11px] font-semibold tracking-[0.12em] text-ddw-stone-dark uppercase">
          {brand.fullName}
        </span>
      </div>

      {/* Sharp 0px Project Photograph (object-contain) */}
      <a
        href={buildWhatsAppUrl(brand.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Connect with ${brand.name} on WhatsApp`}
        className="relative mb-6 block w-full overflow-hidden"
      >
        <LazyImage
          src={brand.photo}
          alt={brand.photoAlt}
          className="block h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
        <span className="absolute top-4 left-4 rounded-full bg-ddw-white px-4 py-1.5 text-[11px] font-semibold tracking-[0.06em] text-ddw-charcoal uppercase shadow-xs">
          {brand.photoCaption}
        </span>
      </a>

      {/* Editorial Positioning & Copy */}
      <h3 className="font-[family-name:var(--font-display)] text-[26px] leading-tight font-bold tracking-[-0.02em] text-ddw-charcoal">
        {brand.name}
      </h3>
      <p className="mt-1.5 text-[13px] font-semibold text-ddw-champagne">
        {brand.positioning}
      </p>

      <p className="mt-4 flex-1 text-[15px] leading-[1.55] text-ddw-stone-dark">
        {brand.description}
      </p>

      {/* Clean Inline Discipline Strip (no pill spam) */}
      <p className="mt-5 text-[11.5px] font-semibold tracking-[0.12em] text-ddw-stone-dark uppercase">
        {brand.tags.join('  ·  ')}
      </p>

      {/* Brand-Specific Pill CTAs */}
      <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-ddw-charcoal/10 pt-6">
        <a
          href={buildWhatsAppUrl(brand.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="yc-pill-btn px-5 py-2.5 text-[12px]"
        >
          <span aria-hidden="true" className="yc-arrow-in">
            &rarr;
          </span>
          <span>WhatsApp {brand.id === 'idd-comm' ? 'IDD' : 'RMJ'}</span>
          <span aria-hidden="true" className="yc-arrow-out">
            &rarr;
          </span>
        </a>

        <a
          href={brand.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-ddw-charcoal/20 px-5 py-2.5 text-[12px] font-semibold tracking-[0.06em] text-ddw-charcoal uppercase transition-colors hover:border-ddw-charcoal hover:bg-ddw-charcoal hover:text-ddw-ivory"
        >
          Instagram
        </a>
      </div>
    </motion.article>
  )
}
