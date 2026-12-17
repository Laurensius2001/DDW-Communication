import { motion } from 'motion/react'
import { EditorialArrow } from '@/components/common/EditorialArrow'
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
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.65,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col"
    >
      {/* Top Brand Identity Lockup — balanced fixed-height header for side-by-side symmetry */}
      <div className="mb-6 flex items-end justify-between gap-4 border-b border-ddw-charcoal/12 pb-5">
        <div className="flex h-12 items-center">
          <img
            src={brand.logo}
            alt={`${brand.name} official logo`}
            className={cn('w-auto object-contain', brand.logoHeightClass)}
          />
        </div>
        <div className="text-right">
          <span className="text-[10px] font-bold tracking-[0.28em] text-ddw-champagne uppercase">
            Subsidiary Unit
          </span>
          <p className="mt-0.5 text-[10px] font-semibold tracking-[0.18em] text-ddw-stone-dark uppercase">
            {brand.fullName}
          </p>
        </div>
      </div>

      {/* Authentic Brand Project Photograph — 16:10 sharp 0px frame with CSSDA hover zoom-settle */}
      <div className="relative mb-6 aspect-[16/10] w-full overflow-hidden bg-ddw-charcoal">
        <LazyImage
          src={brand.photo}
          alt={brand.photoAlt}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />

        <a
          href={buildWhatsAppUrl(brand.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Connect with ${brand.name} on WhatsApp`}
          className="editorial-card-overlay absolute inset-0 flex flex-col justify-between p-5 text-ddw-ivory"
        >
          <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.22em] text-ddw-champagne-soft uppercase">
            <span>{brand.name}</span>
            <span>DDW GROUP</span>
          </div>

          <div className="my-auto flex items-center justify-center gap-3 text-[12px] font-extrabold tracking-[0.34em] text-ddw-ivory uppercase">
            <span>CONNECT ON WHATSAPP</span>
            <EditorialArrow />
          </div>

          <p className="text-[10px] font-semibold tracking-[0.2em] text-ddw-stone uppercase">
            {brand.photoCaption}
          </p>
        </a>
      </div>

      {/* Editorial Positioning & Copy */}
      <h3 className="text-[15px] font-extrabold tracking-[0.1em] text-ddw-charcoal uppercase md:text-[16px]">
        {brand.name}
      </h3>
      <p className="mt-1.5 text-[11px] font-bold tracking-[0.22em] text-ddw-champagne uppercase">
        {brand.positioning}
      </p>

      <p className="mt-4 flex-1 font-[family-name:var(--font-body)] text-[14px] leading-[1.74] text-ddw-stone-dark">
        {brand.description}
      </p>

      {/* Micro-tag strip matching CSSDA card footer rhythm */}
      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[10px] font-bold tracking-[0.2em] text-ddw-charcoal/75 uppercase">
        {brand.tags.map((tag, tagIdx) => (
          <span key={tag} className="inline-flex items-center gap-3">
            {tagIdx > 0 && (
              <span aria-hidden="true" className="text-ddw-stone">
                |
              </span>
            )}
            <span>{tag}</span>
          </span>
        ))}
      </div>

      {/* Brand-Specific CTAs */}
      <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-ddw-charcoal/12 pt-6">
        <a
          href={buildWhatsAppUrl(brand.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-btn group/cta text-[11px]"
        >
          <span>WhatsApp {brand.id === 'idd-comm' ? 'IDD' : 'RMJ'}</span>
          <EditorialArrow className="group-hover/cta:translate-x-1" />
        </a>

        <a
          href={brand.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] font-bold tracking-[0.26em] text-ddw-stone-dark uppercase transition-colors duration-200 hover:text-ddw-charcoal"
        >
          Instagram
        </a>
      </div>
    </motion.article>
  )
}
