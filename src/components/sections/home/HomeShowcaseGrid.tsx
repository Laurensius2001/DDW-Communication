import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { SHOWCASE_ITEMS } from '@/lib/showcase-data'
import { EditorialArrow } from '@/components/common/EditorialArrow'
import { LazyImage } from '@/components/common/LazyImage'

export function HomeShowcaseGrid() {
  return (
    <section
      aria-label="Credentials and featured portfolios"
      className="py-12 md:py-20"
    >
      <div className="editorial-container">
        {/* Section header matching CSSDA "PREVIOUS WOTDS ->" */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 md:mb-16">
          <Link
            to="/brands"
            className="editorial-btn group text-[12px] md:text-[13px]"
          >
            <span>PORTFOLIOS</span>
            <EditorialArrow className="group-hover:translate-x-1" />
          </Link>

          <p className="hidden text-[10px] font-semibold tracking-[0.28em] text-ddw-stone-dark uppercase md:block">
            Select Any Card for Full Details
          </p>
        </div>

        {/* 3x3 Gallery Grid (9 full Company Profile chapters — every card opens its dedicated detail page) */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-3 lg:gap-x-14 lg:gap-y-20">
          {SHOWCASE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: (idx % 3) * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group"
            >
              <Link to={`/showcase/${item.slug}`} className="block">
                <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden bg-ddw-charcoal">
                  <LazyImage
                    src={item.coverPhoto}
                    alt={item.coverAlt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />

                  <div className="editorial-card-overlay absolute inset-0 flex flex-col justify-between p-5 text-ddw-ivory">
                    <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.22em] text-ddw-champagne-soft uppercase">
                      <span>
                        {item.brand} | {item.year}
                      </span>
                      <span>{item.pillar}</span>
                    </div>

                    <div className="my-auto flex items-center justify-center gap-3 text-[12px] font-extrabold tracking-[0.38em] text-ddw-ivory uppercase">
                      <span>VIEW DETAIL</span>
                      <EditorialArrow />
                    </div>

                    <span className="text-[10px] font-semibold tracking-[0.18em] text-ddw-stone uppercase">
                      {item.category}
                    </span>
                  </div>
                </div>

                <h3 className="editorial-title-fade text-[13px] font-extrabold tracking-[0.07em] text-ddw-charcoal uppercase md:text-[14px]">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-[10px] font-semibold tracking-[0.12em] text-ddw-stone-dark uppercase">
                  <span className="text-ddw-charcoal">{item.brand}</span>
                  <span className="mx-2 text-ddw-stone">·</span>
                  <span>{item.category}</span>
                  <span className="mx-2 text-ddw-stone">|</span>
                  <span className="text-ddw-champagne">{item.year}</span>
                </p>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* Centered "MORE ->" CTA matching CSSDA bottom showcase rhythm */}
        <div className="mt-16 flex justify-center md:mt-20">
          <Link
            to="/brands"
            className="editorial-btn group text-[13px] md:text-[14px]"
          >
            <span>OUR ECOSYSTEM</span>
            <EditorialArrow className="group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
