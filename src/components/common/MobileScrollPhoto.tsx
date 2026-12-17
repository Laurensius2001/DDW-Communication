import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import { cn } from '@/lib/utils'

interface MobileScrollPhotoProps {
  children: ReactNode
  className?: string
  innerClassName?: string
  desktopDelay?: number
  dataParallax?: number
}

/**
 * Lightweight GPU-only scroll-linked reveal for photos on mobile (< 1024px):
 * glides upward, gently blooms in scale, and fades into focus directly in sync
 * with finger scroll. On desktop (>= 1024px), falls back to a crisp one-shot
 * whileInView reveal so desktop parallax stays pristine.
 */
export function MobileScrollPhoto({
  children,
  className,
  innerClassName,
  desktopDelay = 0,
  dataParallax,
}: MobileScrollPhotoProps) {
  const outerRef = useRef<HTMLDivElement | null>(null)
  const prefersReducedMotion = useReducedMotion()
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 1023px)').matches
      : false,
  )

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)')
    const sync = () => setIsMobile(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start 96%', 'start 52%'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [38, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1])
  const opacity = useTransform(scrollYProgress, [0, 1], [0.22, 1])

  const useScrollLinked = isMobile && !prefersReducedMotion

  return (
    <div
      ref={outerRef}
      data-yc-parallax={dataParallax}
      className={className}
    >
      {useScrollLinked ? (
        <motion.div
          style={{ y, scale, opacity }}
          className={cn(
            'transform-gpu will-change-transform',
            innerClassName,
          )}
        >
          {children}
        </motion.div>
      ) : (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{
            duration: 0.62,
            delay: desktopDelay,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={innerClassName}
        >
          {children}
        </motion.div>
      )}
    </div>
  )
}
