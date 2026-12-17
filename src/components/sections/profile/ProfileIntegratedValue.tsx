import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'

const VALUE_PILLARS = [
  {
    title: 'Less Complexity',
    subtitle: 'Single Point of Accountability',
    description:
      'Eliminate vendor fragmentation across creative agencies, event organizers, booth contractors, and media buyers. One integrated partner aligns every deliverable under a unified timeline.',
  },
  {
    title: 'Operational Cohesion',
    subtitle: 'Seamless Cross-Line Execution',
    description:
      'Strategy, creative direction, digital campaigns, live stage production, and protocol management operate from one coordinated command structure — reducing friction and turnaround time.',
  },
  {
    title: 'More Impact',
    subtitle: 'Consistent Brand Narrative',
    description:
      'From broadcast media and digital engagement to on-site conferences and exhibitions, every audience touchpoint carries the same precision, institutional credibility, and visual authority.',
  },
] as const

const INDUSTRY_REFERENCES = [
  {
    source: 'McKinsey & Company',
    title: 'The Power of Integrated Solutions',
    href: 'https://www.mckinsey.com/business-functions/operations/our-insights/the-power-of-integrated-solutions',
  },
  {
    source: 'Harvard Business Review',
    title: 'The Efficiency of Integrated Marketing Services',
    href: 'https://hbr.org/2021/04/the-efficiency-of-integrated-marketing-services',
  },
  {
    source: 'Business.com',
    title: 'Benefits of Integrated Marketing Communications',
    href: 'https://www.business.com/articles/integrated-marketing-communications-benefits/',
  },
] as const

export function ProfileIntegratedValue() {
  return (
    <section
      aria-label="The integrated partner advantage"
      className="w-full bg-ddw-plinth/75 py-14 md:py-20"
    >
      <div className="yc-container">
        <div>
          <div className="grid grid-cols-1 gap-6 border-b border-ddw-charcoal/10 pb-10 lg:grid-cols-8 lg:items-end lg:gap-7">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-ddw-stone-dark uppercase">
                The Advantage &middot; Why One Partner
              </p>
              <h2 className="font-[family-name:var(--font-display)] mt-3 text-[38px] leading-[0.96] font-bold tracking-[-0.03em] text-ddw-charcoal sm:text-[52px]">
                Less Complexity.
                <br />
                More Impact.
              </h2>
            </div>

            <div className="lg:col-span-3 lg:col-start-6 lg:pl-3">
              <p className="text-[15px] leading-[1.55] text-ddw-stone-dark md:text-[16px]">
                With DDW Communication, IDD COMM, and RMJ working as one
                integrated partner, organizations focus on strategic goals while
                we handle strategy, creative execution, and on-ground delivery.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {VALUE_PILLARS.map((pillar, idx) => (
              <motion.article
                key={pillar.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <p className="text-[11px] font-semibold tracking-[0.14em] text-ddw-champagne uppercase">
                  {pillar.subtitle}
                </p>
                <h3 className="font-[family-name:var(--font-display)] mt-2 text-[24px] leading-tight font-bold tracking-[-0.02em] text-ddw-charcoal">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.58] text-ddw-stone-dark">
                  {pillar.description}
                </p>
              </motion.article>
            ))}
          </div>

          <div className="mt-12 border-t border-ddw-charcoal/12 pt-6">
            <p className="text-[11px] font-bold tracking-[0.12em] text-ddw-stone-dark uppercase">
              Industry Context &amp; Research References
            </p>
            <div className="mt-3 flex flex-col divide-y divide-ddw-charcoal/10 md:flex-row md:flex-wrap md:gap-x-7 md:gap-y-2.5 md:divide-y-0">
              {INDUSTRY_REFERENCES.map((ref) => (
                <a
                  key={ref.source}
                  href={ref.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex w-full items-center justify-between gap-4 py-3 text-[13px] font-semibold text-ddw-charcoal transition-colors hover:text-ddw-champagne md:inline-flex md:w-auto md:justify-start md:gap-2 md:py-0"
                >
                  <span className="leading-[1.45]">
                    {ref.source}:{' '}
                    <span className="font-normal text-ddw-stone-dark transition-colors group-hover:text-ddw-charcoal">
                      {ref.title}
                    </span>
                  </span>
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ddw-charcoal/18 text-ddw-charcoal transition-all duration-300 group-hover:border-ddw-champagne group-hover:bg-ddw-champagne-soft md:h-auto md:w-auto md:border-0 md:bg-transparent md:group-hover:bg-transparent">
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-45" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
