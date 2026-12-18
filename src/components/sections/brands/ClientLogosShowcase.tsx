import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

import btnLogo from '@/assets/clients/btn.png'
import samsungLogo from '@/assets/clients/samsung.png'
import kemenhutLogo from '@/assets/clients/kementerian-kehutanan.png'
import kkpLogo from '@/assets/clients/kkp.png'
import brinLogo from '@/assets/clients/brin.png'
import kemnakerLogo from '@/assets/clients/kemnaker.png'
import kemenekrafLogo from '@/assets/clients/kemenekraf.png'
import pamaLogo from '@/assets/clients/pama.png'
import emersonLogo from '@/assets/clients/emerson-aspentech.png'
import bydLogo from '@/assets/clients/byd.png'
import pegadaianLogo from '@/assets/clients/pegadaian.png'
import kadinLogo from '@/assets/clients/kadin.png'
import pssiLogo from '@/assets/clients/pssi.png'
import grandIndonesiaLogo from '@/assets/clients/grand-indonesia.png'

interface ClientLogoItem {
  id: string
  name: string
  src: string
  sizeClass: string
}

// Optically balanced individual transparent monochrome marks extracted from DDW official client roster
const CLIENT_LOGOS: ClientLogoItem[] = [
  {
    id: 'btn',
    name: 'BTN',
    src: btnLogo,
    sizeClass: 'max-h-[44px] sm:max-h-[54px]',
  },
  {
    id: 'samsung',
    name: 'Samsung',
    src: samsungLogo,
    sizeClass: 'max-h-[22px] sm:max-h-[27px]',
  },
  {
    id: 'kementerian-kehutanan',
    name: 'Kementerian Kehutanan',
    src: kemenhutLogo,
    sizeClass: 'max-h-[68px] sm:max-h-[80px]',
  },
  {
    id: 'kkp',
    name: 'KKP',
    src: kkpLogo,
    sizeClass: 'max-h-[70px] sm:max-h-[82px]',
  },
  {
    id: 'brin',
    name: 'BRIN',
    src: brinLogo,
    sizeClass: 'max-h-[68px] sm:max-h-[80px]',
  },
  {
    id: 'kemnaker',
    name: 'Kemnaker',
    src: kemnakerLogo,
    sizeClass: 'max-h-[68px] sm:max-h-[80px]',
  },
  {
    id: 'kemenekraf',
    name: 'Kemenekraf',
    src: kemenekrafLogo,
    sizeClass: 'max-h-[70px] sm:max-h-[82px]',
  },
  {
    id: 'pama',
    name: 'PAMA',
    src: pamaLogo,
    sizeClass: 'max-h-[66px] sm:max-h-[78px]',
  },
  {
    id: 'emerson-aspentech',
    name: 'Emerson Aspentech',
    src: emersonLogo,
    sizeClass: 'max-h-[30px] sm:max-h-[36px]',
  },
  {
    id: 'byd',
    name: 'BYD',
    src: bydLogo,
    sizeClass: 'max-h-[24px] sm:max-h-[30px]',
  },
  {
    id: 'pegadaian',
    name: 'Pegadaian',
    src: pegadaianLogo,
    sizeClass: 'max-h-[48px] sm:max-h-[58px]',
  },
  {
    id: 'kadin',
    name: 'KADIN',
    src: kadinLogo,
    sizeClass: 'max-h-[70px] sm:max-h-[82px]',
  },
  {
    id: 'pssi',
    name: 'PSSI',
    src: pssiLogo,
    sizeClass: 'max-h-[70px] sm:max-h-[82px]',
  },
  {
    id: 'grand-indonesia',
    name: 'Grand Indonesia',
    src: grandIndonesiaLogo,
    sizeClass: 'max-h-[56px] sm:max-h-[66px]',
  },
]

export function ClientLogosShowcase() {
  return (
    <div className="mt-20 border-t border-ddw-charcoal/12 pt-14 md:mt-24 md:pt-18">
      {/* Editorial Section Header aligned to 8-col 3-2-3 grid */}
      <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-8 lg:gap-7">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <p className="text-[11px] font-bold tracking-[0.16em] text-ddw-champagne uppercase">
            Selected Clients &amp; Institutions
          </p>
          <h2 className="font-[family-name:var(--font-display)] mt-2.5 text-[34px] leading-[0.96] font-bold tracking-[-0.03em] text-ddw-charcoal sm:text-[46px] lg:text-[54px]">
            Trusted Across Sectors
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-3 lg:col-start-6 lg:pl-3"
        >
          <p className="text-[15px] leading-[1.52] text-ddw-stone-dark md:text-[16px]">
            Serving ministries, national associations, state-owned enterprises,
            automotive pioneers, and global technology brands across Indonesia.
          </p>
        </motion.div>
      </div>

      {/* Individual Sliced Monochrome Logos — centered flex wall (2/row mobile, 3/row sm, 4/row lg with balanced final row) */}
      <div className="mt-12 flex flex-wrap justify-center border-t border-ddw-charcoal/10 pt-4 md:mt-14">
        {CLIENT_LOGOS.map((client, idx) => (
          <motion.figure
            key={client.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: 0.55,
              delay: Math.min(idx % 4, 3) * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group flex w-1/2 flex-col items-center justify-between px-4 py-7 text-center sm:w-1/3 sm:px-6 sm:py-9 lg:w-1/4 lg:px-8 lg:py-10"
          >
            <div className="flex h-[78px] w-full items-center justify-center sm:h-[92px]">
              <img
                src={client.src}
                alt={`${client.name} logo`}
                loading="lazy"
                decoding="async"
                className={cn(
                  'w-auto max-w-[148px] object-contain opacity-85 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] group-hover:opacity-100 sm:max-w-[178px]',
                  client.sizeClass,
                )}
              />
            </div>

            <figcaption className="mt-4 text-[10px] font-semibold tracking-[0.14em] text-ddw-stone-dark uppercase transition-colors duration-200 group-hover:text-ddw-charcoal sm:text-[10.5px]">
              {client.name}
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </div>
  )
}
