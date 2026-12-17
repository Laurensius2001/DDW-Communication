import { motion } from 'motion/react'
import { ExternalLink } from 'lucide-react'

const VALUE_PILLARS = [
  {
    index: '01',
    title: 'Less Complexity',
    subtitle: 'Single Point of Accountability',
    description:
      'Eliminate vendor fragmentation across creative agencies, event organizers, booth contractors, and media buyers. One integrated partner aligns every deliverable under a unified timeline.',
  },
  {
    index: '02',
    title: 'Operational Cohesion',
    subtitle: 'Seamless Cross-Line Execution',
    description:
      'Strategy, creative direction, digital campaigns, live stage production, and protocol management operate from one coordinated command structure—reducing friction and turnaround time.',
  },
  {
    index: '03',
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
      className="py-16 md:py-24"
    >
      <div className="editorial-container">
        <div className="-mx-5 bg-ddw-plinth px-6 py-10 sm:px-10 md:-mx-8 md:px-14 md:py-14 lg:mx-0">
          {/* Header Row */}
          <div className="grid grid-cols-1 gap-6 border-b border-ddw-charcoal/12 pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="text-[10px] font-extrabold tracking-[0.34em] text-ddw-champagne uppercase">
                The Advantage — Why One Partner
              </p>
              <h2 className="mt-3 text-[28px] leading-[1.08] font-extrabold tracking-[-0.02em] text-ddw-charcoal sm:text-[36px]">
                LESS COMPLEXITY.
                <br />
                MORE IMPACT.
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="font-[family-name:var(--font-body)] text-[14.5px] leading-[1.78] text-ddw-stone-dark">
                With DDW Communication, IDD COMM, and RMJ working as one
                integrated partner, organizations do not have to juggle multiple
                disconnected service providers. Focus on what matters most—we
                take care of the strategy, creative execution, and on-ground
                delivery.
              </p>
            </div>
          </div>

          {/* 3 Strategic Advantage Columns */}
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {VALUE_PILLARS.map((pillar, idx) => (
              <motion.article
                key={pillar.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <h3 className="text-[16px] font-extrabold tracking-[0.06em] text-ddw-charcoal uppercase">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-[11px] font-bold tracking-[0.18em] text-ddw-stone-dark uppercase">
                  {pillar.subtitle}
                </p>
                <p className="mt-3.5 font-[family-name:var(--font-body)] text-[13.5px] leading-[1.74] text-ddw-stone-dark">
                  {pillar.description}
                </p>
              </motion.article>
            ))}
          </div>

          {/* Industry Reading References Strip (transparently attributed) */}
          <div className="mt-10 border-t border-ddw-charcoal/12 pt-6">
            <p className="text-[10px] font-extrabold tracking-[0.3em] text-ddw-stone-dark uppercase">
              Industry Context &amp; Research References
            </p>
            <div className="mt-3 flex flex-wrap gap-x-8 gap-y-2.5">
              {INDUSTRY_REFERENCES.map((ref) => (
                <a
                  key={ref.source}
                  href={ref.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[12px] font-semibold text-ddw-charcoal transition-colors hover:text-ddw-champagne"
                >
                  <span>
                    {ref.source}:{' '}
                    <span className="font-normal text-ddw-stone-dark group-hover:text-ddw-champagne">
                      {ref.title}
                    </span>
                  </span>
                  <ExternalLink className="h-3 w-3 shrink-0 opacity-60" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
