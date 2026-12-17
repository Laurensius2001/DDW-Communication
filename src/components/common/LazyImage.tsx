import { useState, type ImgHTMLAttributes } from 'react'
import { useInView } from 'react-intersection-observer'
import { cn } from '@/lib/utils'

interface LazyImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  rootMargin?: string
  priority?: boolean
}

export function LazyImage({
  src,
  alt = '',
  className,
  rootMargin = '220px 0px',
  priority = false,
  onLoad,
  ...props
}: LazyImageProps) {
  const [loaded, setLoaded] = useState(priority)
  const { ref, inView } = useInView({
    triggerOnce: true,
    rootMargin,
    skip: priority,
  })

  const shouldLoad = priority || inView

  return (
    <img
      ref={ref}
      src={shouldLoad ? src : undefined}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      onLoad={(event) => {
        setLoaded(true)
        onLoad?.(event)
      }}
      className={cn(
        'transition-opacity duration-500 ease-out',
        loaded ? 'opacity-100' : 'opacity-0',
        className,
      )}
      {...props}
    />
  )
}
