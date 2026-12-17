import { motion } from 'motion/react'
import { EditorialArrow } from '@/components/common/EditorialArrow'
import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  index: string
  label: string
  headline?: string
  description?: string
  meta?: string
  href?: string
  className?: string
}

export function SectionHeader({
  label,
  headline,
  description,
  meta,
  href,
  className,
}: SectionHeaderProps) {
  const labelContent = (
    <>
      <span>{label}</span>
      <EditorialArrow className="group-hover:translate-x-1" />
    </>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn('mb-12 md:mb-16', className)}
    >
      {/* Top row matching CSSDA tracked uppercase section label with Champagne offset block */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {href ? (
          <a
            href={href}
            className="editorial-btn group text-[12px] md:text-[13px]"
          >
            {labelContent}
          </a>
        ) : (
          <div className="editorial-btn group cursor-default text-[12px] md:text-[13px]">
            {labelContent}
          </div>
        )}

        {meta && (
          <p className="hidden text-[10px] font-semibold tracking-[0.3em] text-ddw-stone-dark uppercase md:block">
            {meta}
          </p>
        )}
      </div>

      {/* Optional editorial display headline & intro copy */}
      {(headline || description) && (
        <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
          {headline && (
            <h2 className="text-[28px] leading-[1.08] font-extrabold tracking-[-0.018em] text-ddw-charcoal sm:text-[34px] lg:col-span-7 lg:text-[40px]">
              {headline}
            </h2>
          )}

          {description && (
            <p className="font-[family-name:var(--font-body)] text-[14px] leading-[1.72] text-ddw-stone-dark lg:col-span-5">
              {description}
            </p>
          )}
        </div>
      )}
    </motion.div>
  )
}
