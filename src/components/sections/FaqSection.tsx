import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { cn } from '@/lib/utils'

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative z-10 border-t border-ddw-charcoal/10 py-14 md:py-22"
    >
      <div className="yc-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-8 lg:gap-7">
          {/* Left 3 cols: Editorial Heading & Context */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-bold tracking-[0.16em] text-ddw-champagne uppercase">
              Frequently Asked Questions
            </p>
            <h2
              id="faq-heading"
              className="font-[family-name:var(--font-display)] mt-3 text-[34px] leading-[0.98] font-bold tracking-[-0.025em] text-ddw-charcoal sm:text-[42px] lg:text-[46px]"
            >
              Everything You Need to Know.
            </h2>
            <p className="mt-4 max-w-sm text-[14.5px] leading-[1.6] text-ddw-stone-dark md:text-[15.5px]">
              Factual overview of DDW Communication&apos;s capabilities across
              government events, BUMN mandates, international conferences (PCO),
              MICE, digital strategy, and simultaneous interpretation in
              Indonesia.
            </p>
          </div>

          {/* Right 5 cols: Clean Swiss Hairline Accordion */}
          <div className="divide-y divide-ddw-charcoal/12 border-y border-ddw-charcoal/12 lg:col-span-5">
            {SITE_CONFIG.faqs.map((faq, idx) => {
              const isOpen = openIndex === idx
              const panelId = `ddw-faq-panel-${idx}`

              return (
                <div key={faq.question} className="py-4.5 sm:py-5">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="group flex w-full cursor-pointer items-start justify-between gap-4 text-left"
                    >
                      <span className="font-[family-name:var(--font-display)] text-[17px] leading-[1.3] font-bold tracking-[-0.01em] text-ddw-charcoal transition-colors group-hover:text-ddw-champagne sm:text-[19px]">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ddw-charcoal/18 text-ddw-charcoal transition-all duration-300',
                          isOpen
                            ? 'rotate-45 border-ddw-charcoal bg-ddw-charcoal text-ddw-ivory'
                            : 'group-hover:border-ddw-champagne group-hover:bg-ddw-champagne-soft',
                        )}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.28,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-8 text-[14.5px] leading-[1.65] text-ddw-stone-dark md:text-[15.5px]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
