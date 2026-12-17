import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { BRAND_ASSETS, SITE_CONFIG } from '@/lib/site-config'
import { EditorialArrow } from '@/components/common/EditorialArrow'
import { LazyImage } from '@/components/common/LazyImage'

const SERVICE_CARDS = [
  {
    code: 'ATL',
    title: 'ATL — ABOVE THE LINE',
    meta: 'TVC · MEDIA PLACEMENT · PR',
    tag: 'MASS REACH',
    photo: BRAND_ASSETS.photos.stageKeynote,
    alt: 'Above The Line media, keynote, and PR production',
  },
  {
    code: 'TTL',
    title: 'TTL — THROUGH THE LINE',
    meta: 'DIGITAL STRATEGY · SOCIAL · ADS',
    tag: 'DIGITAL',
    photo: BRAND_ASSETS.photos.bydDigital,
    alt: 'Through The Line digital campaign and social strategy',
  },
  {
    code: 'BTL',
    title: 'BTL — BELOW THE LINE',
    meta: 'MICE · EVENTS · BOOTH · SHOWS',
    tag: 'LIVE EXPERIENCE',
    photo: BRAND_ASSETS.photos.munasJapnas,
    alt: 'Below The Line national conference and live production',
  },
] as const

export function HomeServicesPreview() {
  return (
    <section
      aria-label="Our services overview"
      className="pt-8 pb-16 md:pt-12 md:pb-24"
    >
      <div className="editorial-container">
        {/* Section header matching CSSDA "NEWEST NOMINEES ->" */}
        <div className="mb-12 md:mb-16">
          <Link
            to="/services"
            className="editorial-btn group text-[12px] md:text-[13px]"
          >
            <span>OUR SERVICES</span>
            <EditorialArrow className="group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Clean 3-column gallery row (zero boxes, sharp 0px geometry, generous gutters) */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-3 lg:gap-x-14">
          {SERVICE_CARDS.map((card, idx) => (
            <motion.article
              key={card.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group"
            >
              <Link to="/services" className="block">
                <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden bg-ddw-charcoal">
                  <LazyImage
                    src={card.photo}
                    alt={card.alt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />

                  <div className="editorial-card-overlay absolute inset-0 flex flex-col justify-between p-5 text-ddw-ivory">
                    <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.22em] text-ddw-champagne-soft uppercase">
                      <span>{card.tag}</span>
                      <span>{SITE_CONFIG.brandName.split(' ')[0]}</span>
                    </div>

                    <div className="my-auto flex items-center justify-center gap-3 text-[12px] font-extrabold tracking-[0.38em] text-ddw-ivory uppercase">
                      <span>EXPLORE</span>
                      <EditorialArrow />
                    </div>

                    <span className="text-[10px] font-semibold tracking-[0.18em] text-ddw-stone uppercase">
                      {card.meta}
                    </span>
                  </div>
                </div>

                <h2 className="editorial-title-fade text-[13px] font-extrabold tracking-[0.07em] text-ddw-charcoal uppercase md:text-[14px]">
                  {card.title}
                </h2>
                <p className="mt-1.5 text-[10px] font-semibold tracking-[0.14em] text-ddw-stone-dark uppercase">
                  <span className="text-ddw-champagne">●</span> {card.code}
                  <span className="mx-2 text-ddw-stone">|</span>
                  {card.meta}
                </p>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
