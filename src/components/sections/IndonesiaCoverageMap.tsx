import { useState } from 'react'
import { motion } from 'motion/react'
import { MapPin } from 'lucide-react'
import indonesiaMapCharcoal from '@/assets/maps/indonesia-map-charcoal.png'
import { LazyImage } from '@/components/common/LazyImage'
import { cn } from '@/lib/utils'

interface RegionPin {
  id: string
  code: string
  name: string
  x: number
  y: number
  labelPosition: 'top' | 'bottom' | 'right'
  scope: string
}

const REGION_PINS: RegionPin[] = [
  {
    id: 'jakarta',
    code: '01',
    name: 'Jakarta',
    x: 28.0,
    y: 78.0,
    labelPosition: 'top',
    scope: 'Group headquarters, strategy command & national summit hub',
  },
  {
    id: 'java',
    code: '02',
    name: 'Java',
    x: 36.2,
    y: 86.2,
    labelPosition: 'bottom',
    scope: 'Regional activation teams across West, Central & East Java',
  },
  {
    id: 'bali',
    code: '03',
    name: 'Bali',
    x: 46.2,
    y: 90.0,
    labelPosition: 'right',
    scope: 'International conferences, MICE, incentives & destination events',
  },
  {
    id: 'sumatra',
    code: '04',
    name: 'Sumatra',
    x: 17.5,
    y: 43.0,
    labelPosition: 'right',
    scope: 'On-ground regional production & corporate roadshow coverage',
  },
  {
    id: 'kalimantan',
    code: '05',
    name: 'Kalimantan',
    x: 40.5,
    y: 43.0,
    labelPosition: 'top',
    scope: 'Institutional forums, regional summits & brand activations',
  },
  {
    id: 'sulawesi',
    code: '06',
    name: 'Sulawesi',
    x: 57.5,
    y: 51.5,
    labelPosition: 'right',
    scope: 'Eastern Indonesia event execution & on-site crew support',
  },
]

export function IndonesiaCoverageMap() {
  const [activeId, setActiveId] = useState<string>('jakarta')
  const activeRegion =
    REGION_PINS.find((region) => region.id === activeId) ?? REGION_PINS[0]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="-mx-5 mt-14 bg-ddw-plinth px-6 py-8 sm:px-9 md:-mx-8 md:mt-16 md:p-12 lg:mx-0"
    >
      {/* Top Bar */}
      <div className="flex flex-col justify-between gap-3 border-b border-ddw-charcoal/12 pb-5 md:flex-row md:items-end">
        <div>
          <p className="text-[10px] font-extrabold tracking-[0.34em] text-ddw-champagne uppercase">
            National Footprint — 6 Team Locations &amp; Regions
          </p>
          <h3 className="mt-2 text-[20px] font-extrabold tracking-[0.04em] text-ddw-charcoal uppercase sm:text-[24px]">
            Complete Support Across Indonesia
          </h3>
        </div>

        <p className="font-[family-name:var(--font-body)] text-[12.5px] text-ddw-stone-dark">
          Active on-ground execution teams · Select or hover a region pin
        </p>
      </div>

      {/* Interactive Editorial Map Canvas */}
      <div className="relative mt-8 w-full overflow-visible py-4 sm:py-6">
        <div className="relative mx-auto aspect-[1600/640] w-full max-w-[1040px]">
          <LazyImage
            src={indonesiaMapCharcoal}
            alt="Map of Indonesia showing DDW Communication 6 regional team locations"
            className="h-full w-full object-contain opacity-90 select-none"
          />

          {/* 6 Interactive Regional Pins */}
          {REGION_PINS.map((pin) => {
            const isActive = pin.id === activeId
            const labelPosClass =
              pin.labelPosition === 'top'
                ? 'bottom-full left-1/2 -translate-x-1/2 mb-2'
                : pin.labelPosition === 'bottom'
                  ? 'top-full left-1/2 -translate-x-1/2 mt-2'
                  : 'left-full top-1/2 -translate-y-1/2 ml-2'

            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => setActiveId(pin.id)}
                onMouseEnter={() => setActiveId(pin.id)}
                onFocus={() => setActiveId(pin.id)}
                aria-label={`${pin.name}: ${pin.scope}`}
                aria-pressed={isActive}
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-none"
              >
                {/* Pulse Halo when active */}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -m-2 animate-ping rounded-full bg-ddw-champagne/45"
                  />
                )}

                {/* Precision Pin Marker */}
                <span
                  className={cn(
                    'relative flex h-4 w-4 items-center justify-center rounded-full border-2 transition-all duration-300 sm:h-5 sm:w-5',
                    isActive
                      ? 'scale-110 border-ddw-ivory bg-ddw-champagne shadow-md'
                      : 'border-ddw-ivory bg-ddw-charcoal group-hover:bg-ddw-champagne',
                  )}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-ddw-ivory" />
                </span>

                {/* Sharp Editorial Tag */}
                <span
                  className={cn(
                    'pointer-events-none absolute hidden whitespace-nowrap px-2 py-0.5 text-[9px] font-extrabold tracking-[0.22em] uppercase transition-colors duration-200 sm:block',
                    labelPosClass,
                    isActive
                      ? 'bg-ddw-charcoal text-ddw-ivory shadow-sm'
                      : 'border border-ddw-charcoal/20 bg-ddw-ivory/95 text-ddw-charcoal group-hover:border-ddw-champagne',
                  )}
                >
                  {pin.name}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Active Region Detail Bar */}
      <div className="mt-4 flex flex-col justify-between gap-2 border-t border-ddw-charcoal/12 pt-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <MapPin className="h-4 w-4 shrink-0 text-ddw-champagne" />
          <span className="text-[12px] font-extrabold tracking-[0.22em] text-ddw-charcoal uppercase">
            {activeRegion.name}
          </span>
        </div>
        <p className="font-[family-name:var(--font-body)] text-[13px] text-ddw-stone-dark">
          {activeRegion.scope}
        </p>
      </div>
    </motion.div>
  )
}
