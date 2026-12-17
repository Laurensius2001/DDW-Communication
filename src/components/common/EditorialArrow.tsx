import { cn } from '@/lib/utils'

interface EditorialArrowProps {
  className?: string
  direction?: 'right' | 'up' | 'down'
}

export function EditorialArrow({
  className,
  direction = 'right',
}: EditorialArrowProps) {
  const rotationClass =
    direction === 'up'
      ? '-rotate-90'
      : direction === 'down'
        ? 'rotate-90'
        : ''

  return (
    <svg
      viewBox="0 0 24 10"
      fill="none"
      aria-hidden="true"
      className={cn(
        'h-2.5 w-5 shrink-0 transition-transform duration-300 ease-out',
        rotationClass,
        className,
      )}
    >
      <path
        d="M0 5H22M22 5L17.5 1M22 5L17.5 9"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="square"
      />
    </svg>
  )
}
