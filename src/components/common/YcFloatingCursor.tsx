import { useEffect, useRef, type RefObject } from 'react'

interface YcFloatingCursorProps {
  containerRef: RefObject<HTMLElement | null>
  label: string
}

/**
 * Zero-re-render, fixed-viewport GPU cursor pill.
 * Tracks pointermove via direct DOM transform (no React setState, no layout reflow).
 */
export function YcFloatingCursor({ containerRef, label }: YcFloatingCursorProps) {
  const pillRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const container = containerRef.current
    const pill = pillRef.current
    if (!container || !pill) return

    let visible = false

    const updatePosition = (clientX: number, clientY: number) => {
      pill.style.transform = `translate3d(${clientX - 72}px, ${clientY - 22}px, 0)`
    }

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      visible = true
      updatePosition(e.clientX, e.clientY)
      pill.style.opacity = '1'
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      if (!visible) {
        visible = true
        pill.style.opacity = '1'
      }
      updatePosition(e.clientX, e.clientY)
    }

    const onPointerLeave = () => {
      visible = false
      pill.style.opacity = '0'
    }

    const onScroll = () => {
      if (visible) {
        visible = false
        pill.style.opacity = '0'
      }
    }

    container.addEventListener('pointerenter', onPointerEnter, { passive: true })
    container.addEventListener('pointermove', onPointerMove, { passive: true })
    container.addEventListener('pointerleave', onPointerLeave, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      container.removeEventListener('pointerenter', onPointerEnter)
      container.removeEventListener('pointermove', onPointerMove)
      container.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('scroll', onScroll)
    }
  }, [containerRef])

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      style={{ opacity: 0, transform: 'translate3d(-200px, -200px, 0)' }}
      className="pointer-events-none fixed top-0 left-0 z-50 hidden rounded-full bg-ddw-charcoal px-5 py-2.5 text-[11px] font-bold tracking-[0.12em] text-ddw-ivory uppercase shadow-xl transition-opacity duration-150 will-change-transform lg:inline-flex lg:items-center lg:gap-2"
    >
      <span>{label}</span>
      <span className="text-ddw-champagne">&rarr;</span>
    </div>
  )
}
