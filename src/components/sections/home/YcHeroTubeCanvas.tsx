import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { useBootReady } from '@/hooks/useBootReady'

interface Vec2 {
  x: number
  y: number
}

interface TubePalette {
  outer: [number, number, number]
  midShadow: [number, number, number]
  midBody: [number, number, number]
  softBright: [number, number, number]
  specular: [number, number, number]
  dropShadow: [number, number, number]
}

interface FormationSpec {
  points: Vec2[]
  // Optional split point (0..1) where the front branch crosses over the back branch in 3D
  crossSplitU?: number
}

// 3 luminous pastel matte-clay palettes calibrated directly to the Your Creative reference
const PALETTES: TubePalette[] = [
  // 0: Soft Periwinkle Blue
  {
    outer: [154, 182, 250],
    midShadow: [176, 200, 252],
    midBody: [199, 217, 254],
    softBright: [222, 233, 255],
    specular: [242, 246, 255],
    dropShadow: [120, 152, 232],
  },
  // 1: Soft Matcha Sage Green
  {
    outer: [168, 202, 138],
    midShadow: [188, 216, 162],
    midBody: [210, 231, 189],
    softBright: [229, 242, 215],
    specular: [244, 250, 237],
    dropShadow: [134, 172, 104],
  },
  // 2: Soft Warm Coral Peach
  {
    outer: [232, 141, 112],
    midShadow: [241, 165, 139],
    midBody: [248, 190, 168],
    softBright: [252, 214, 199],
    specular: [255, 239, 232],
    dropShadow: [204, 114, 86],
  },
]

// 3 full-viewport sculptural paths with wide, pinch-free curvature radii (matching Your Creative)
const FORMATIONS: FormationSpec[] = [
  // 0: Periwinkle — Broad organic circular knot in center, smooth oval interior, exits bottom
  {
    crossSplitU: 0.5,
    points: [
      { x: 0.35, y: -0.24 },
      { x: 0.31, y: 0.1 },
      { x: 0.31, y: 0.44 },
      { x: 0.48, y: 0.6 },
      { x: 0.69, y: 0.46 },
      { x: 0.68, y: 0.24 },
      { x: 0.52, y: 0.22 },
      { x: 0.44, y: 0.46 },
      { x: 0.41, y: 0.82 },
      { x: 0.39, y: 1.2 },
    ],
  },
  // 1: Sage Green — Wide sweeping S-arch with generous rounded belly & crest (zero V-pinch)
  {
    points: [
      { x: -0.14, y: -0.1 },
      { x: 0.14, y: 0.08 },
      { x: 0.06, y: 0.34 },
      { x: 0.17, y: 0.44 },
      { x: 0.33, y: 0.27 },
      { x: 0.47, y: 0.29 },
      { x: 0.56, y: 0.54 },
      { x: 0.68, y: 0.72 },
      { x: 0.92, y: 0.73 },
      { x: 1.24, y: 0.62 },
    ],
  },
  // 2: Coral Peach — Broad rolling lower arch sweeping gracefully up into tall right curve
  {
    points: [
      { x: 0.18, y: 1.2 },
      { x: 0.29, y: 0.76 },
      { x: 0.46, y: 0.59 },
      { x: 0.64, y: 0.66 },
      { x: 0.78, y: 0.58 },
      { x: 0.8, y: 0.36 },
      { x: 0.74, y: 0.15 },
      { x: 0.79, y: -0.02 },
      { x: 0.74, y: -0.24 },
    ],
  },
]

// Dedicated portrait-screen formations mapped onto a wide proportional virtual stage
// (centered on the phone viewport so wide Cinema4D-like loops breathe & bleed naturally past screen edges)
const MOBILE_FORMATIONS: FormationSpec[] = [
  // 0: Periwinkle — Extra-wide open sculptural loop sweeping past right edge with spacious turnaround & rightward descent
  {
    crossSplitU: 0.49,
    points: [
      { x: 0.1, y: -0.18 },
      { x: 0.12, y: 0.2 },
      { x: 0.2, y: 0.55 },
      { x: 0.5, y: 0.67 },
      { x: 0.83, y: 0.55 },
      { x: 0.83, y: 0.23 },
      { x: 0.55, y: 0.14 },
      { x: 0.38, y: 0.43 },
      { x: 0.47, y: 0.79 },
      { x: 0.58, y: 1.18 },
    ],
  },
  // 1: Sage Green — Expansive wide S-ribbon sweeping edge-to-edge with broad pinch-free arcs
  {
    points: [
      { x: 0.06, y: -0.14 },
      { x: 0.36, y: 0.14 },
      { x: 0.82, y: 0.22 },
      { x: 0.78, y: 0.49 },
      { x: 0.2, y: 0.53 },
      { x: 0.18, y: 0.79 },
      { x: 0.62, y: 0.89 },
      { x: 0.96, y: 1.06 },
    ],
  },
  // 2: Coral Peach — Sweeping upward arch rising from behind showcase photo, looping wide right, exiting top
  {
    points: [
      { x: 0.16, y: 1.18 },
      { x: 0.26, y: 0.82 },
      { x: 0.34, y: 0.54 },
      { x: 0.74, y: 0.52 },
      { x: 0.84, y: 0.29 },
      { x: 0.58, y: 0.14 },
      { x: 0.42, y: -0.18 },
    ],
  },
]

function rgb(c: [number, number, number], alpha = 1): string {
  return `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${alpha})`
}

// Chaikin corner-cutting pass softens any tight control-polygon turns into wide organic arcs
function smoothControlPoints(pts: Vec2[], iterations = 2): Vec2[] {
  let current = pts
  for (let iter = 0; iter < iterations; iter++) {
    const next: Vec2[] = [current[0]]
    for (let i = 0; i < current.length - 1; i++) {
      const a = current[i]
      const b = current[i + 1]
      next.push({
        x: a.x * 0.75 + b.x * 0.25,
        y: a.y * 0.75 + b.y * 0.25,
      })
      next.push({
        x: a.x * 0.25 + b.x * 0.75,
        y: a.y * 0.25 + b.y * 0.75,
      })
    }
    next.push(current[current.length - 1])
    current = next
  }
  return current
}

// Centripetal Catmull-Rom (alpha = 0.5) guarantees cusp-free, smooth Cinema4D-style curves
function centripetalCatmullRom(
  p0: Vec2,
  p1: Vec2,
  p2: Vec2,
  p3: Vec2,
  u: number,
): Vec2 {
  const dist = (a: Vec2, b: Vec2) =>
    Math.max(1e-4, Math.hypot(b.x - a.x, b.y - a.y))

  const t0 = 0
  const t1 = t0 + Math.sqrt(dist(p0, p1))
  const t2 = t1 + Math.sqrt(dist(p1, p2))
  const t3 = t2 + Math.sqrt(dist(p2, p3))

  const t = t1 + (t2 - t1) * u

  const lerpPt = (a: Vec2, b: Vec2, ta: number, tb: number): Vec2 => {
    const denom = tb - ta
    if (Math.abs(denom) < 1e-6) return a
    const k = (t - ta) / denom
    return {
      x: a.x + (b.x - a.x) * k,
      y: a.y + (b.y - a.y) * k,
    }
  }

  const a1 = lerpPt(p0, p1, t0, t1)
  const a2 = lerpPt(p1, p2, t1, t2)
  const a3 = lerpPt(p2, p3, t2, t3)
  const b1 = lerpPt(a1, a2, t0, t2)
  const b2 = lerpPt(a2, a3, t1, t3)
  return lerpPt(b1, b2, t1, t2)
}

function sampleSegment(
  rawPoints: Vec2[],
  uStart: number,
  uEnd: number,
  stageWidth: number,
  stageOffsetX: number,
  height: number,
): Vec2[] {
  const span = uEnd - uStart
  if (span <= 0.002) return []

  const points = smoothControlPoints(rawPoints, 2)
  const count = points.length
  const segments = count - 1
  const steps = Math.max(20, Math.ceil(span * 150))
  const out: Vec2[] = []

  for (let i = 0; i <= steps; i++) {
    const uNorm = uStart + (i / steps) * span
    const clamped = Math.max(0, Math.min(1, uNorm))
    const u = clamped * segments
    const seg = Math.min(Math.floor(u), segments - 1)
    const t = u - seg

    const p0 = points[Math.max(seg - 1, 0)]
    const p1 = points[seg]
    const p2 = points[Math.min(seg + 1, count - 1)]
    const p3 = points[Math.min(seg + 2, count - 1)]

    const pt = centripetalCatmullRom(p0, p1, p2, p3, t)
    out.push({
      x: stageOffsetX + pt.x * stageWidth,
      y: pt.y * height,
    })
  }

  return out
}

function tracePolyline(
  ctx: CanvasRenderingContext2D,
  pts: Vec2[],
  offsetX = 0,
  offsetY = 0,
) {
  ctx.beginPath()
  for (let i = 0; i < pts.length; i++) {
    const x = pts[i].x + offsetX
    const y = pts[i].y + offsetY
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
}

function lerpChannel(a: number, b: number, t: number): number {
  return Math.round(a + (b - a) * t)
}

function lerpRgb(
  a: [number, number, number],
  b: [number, number, number],
  t: number,
  alpha = 1,
): string {
  return `rgba(${lerpChannel(a[0], b[0], t)}, ${lerpChannel(a[1], b[1], t)}, ${lerpChannel(a[2], b[2], t)}, ${alpha})`
}

// Draws a silky, zero-filter 3D cylindrical matte-clay tube segment (10x faster than canvas blur)
function drawClayTubeSegment(
  ctx: CanvasRenderingContext2D,
  pts: Vec2[],
  diameter: number,
  palette: TubePalette,
  castOverlapShadow = false,
) {
  if (pts.length < 2) return
  const r = diameter * 0.5

  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  // 1. Soft feathered studio drop shadow (2 translucent strokes — ultra-lightweight)
  const shadowAlpha = castOverlapShadow ? 0.045 : 0.055
  for (let s = 2; s >= 1; s--) {
    tracePolyline(ctx, pts, r * (0.1 + s * 0.04), r * (0.14 + s * 0.05))
    ctx.strokeStyle = rgb(palette.dropShadow, shadowAlpha)
    ctx.lineWidth = diameter * (0.94 + s * 0.1)
    ctx.stroke()
  }

  // 1b. Subtle velvety outer anti-alias halo for a softer Cinema4D studio render edge
  tracePolyline(ctx, pts, 0, 0)
  ctx.strokeStyle = rgb(palette.outer, 0.22)
  ctx.lineWidth = diameter * 1.04
  ctx.stroke()

  // 2. Smooth 20-step volumetric cylinder ramp (banding-free matte clay, zero blur overhead)
  const ramp: [number, number, number][] = [
    palette.outer,
    palette.midShadow,
    palette.midBody,
    palette.softBright,
    palette.specular,
  ]
  const steps = 20

  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    // Interpolate smoothly along the 5-stop matte-clay color ramp
    const scaled = t * (ramp.length - 1)
    const idx = Math.min(Math.floor(scaled), ramp.length - 2)
    const localT = scaled - idx

    const widthScale = 1 - Math.pow(t, 1.15) * 0.78
    const shift = -Math.pow(t, 1.2) * 0.2 * r

    tracePolyline(ctx, pts, shift, shift)
    ctx.strokeStyle = lerpRgb(ramp[idx], ramp[idx + 1], localT, 1)
    ctx.lineWidth = diameter * widthScale
    ctx.stroke()
  }
}

function easeFlow(t: number): number {
  return t - Math.sin(t * Math.PI * 2) * 0.04
}

export function YcHeroTubeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const bootReady = useBootReady()

  useEffect(() => {
    if (!bootReady) return

    const canvas = canvasRef.current
    if (!canvas) return
    const rawCtx = canvas.getContext('2d')
    if (!rawCtx) return
    const ctx: CanvasRenderingContext2D = rawCtx

    // Reusable offscreen buffer for seamless, cap-free feathered 3D crossover compositing
    const scratchCanvas = document.createElement('canvas')
    const scratchCtx = scratchCanvas.getContext('2d')

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = 0
    let isVisible = true
    let startTime: number | null = null
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 1.25)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      scratchCanvas.width = canvas.width
      scratchCanvas.height = canvas.height
    }

    const onPointerMove = (e: PointerEvent) => {
      if (width <= 0 || height <= 0) return
      pointer.targetX = (e.clientX / width - 0.5) * 2
      pointer.targetY = (e.clientY / height - 0.5) * 2
    }

    const resizeObserver = new ResizeObserver(() => {
      resize()
    })
    resizeObserver.observe(canvas)

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const nowVisible = entries[0]?.isIntersecting ?? true
        if (nowVisible === isVisible) return
        isVisible = nowVisible
        if (isVisible && !reducedMotion && rafId === 0) {
          rafId = requestAnimationFrame(renderFrame)
        } else if (!isVisible && rafId !== 0) {
          cancelAnimationFrame(rafId)
          rafId = 0
        }
      },
      { threshold: 0.01 },
    )
    intersectionObserver.observe(canvas)

    resize()
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    const TRAVEL_DURATION = 5.8
    const PAUSE_GAP = 0.2
    const CYCLE_DURATION = TRAVEL_DURATION + PAUSE_GAP
    const TUBE_LENGTH = 0.68
    const INITIAL_OFFSET_SECONDS = 0.72

    function renderFrame(now: number) {
      rafId = 0
      if (startTime === null) {
        startTime = now
      }

      if (width <= 0 || height <= 0) {
        resize()
        if (!reducedMotion && isVisible) {
          rafId = requestAnimationFrame(renderFrame)
        }
        return
      }

      if (!isVisible && !reducedMotion) {
        return
      }

      const elapsed = reducedMotion
        ? TRAVEL_DURATION * 0.48
        : Math.max(0, (now - startTime) / 1000) + INITIAL_OFFSET_SECONDS

      pointer.x += (pointer.targetX - pointer.x) * 0.045
      pointer.y += (pointer.targetY - pointer.y) * 0.045

      const cycleIndex = Math.floor(elapsed / CYCLE_DURATION)
      const stageIndex =
        ((cycleIndex % FORMATIONS.length) + FORMATIONS.length) % FORMATIONS.length
      const cycleTime = elapsed % CYCLE_DURATION

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      if (cycleTime <= TRAVEL_DURATION) {
        const isPortrait = width < height * 0.82
        const rawProgress = cycleTime / TRAVEL_DURATION
        const progress = easeFlow(rawProgress)
        const activeTubeLength = isPortrait ? 0.76 : TUBE_LENGTH

        const headU = progress * (1 + activeTubeLength)
        const tailU = headU - activeTubeLength

        const segStart = Math.max(0, tailU)
        const segEnd = Math.min(1, headU)

        if (segEnd > segStart + 0.002) {
          const activeFormations = isPortrait ? MOBILE_FORMATIONS : FORMATIONS
          const spec = activeFormations[stageIndex]
          const palette = PALETTES[stageIndex]

          // On portrait mobile, project onto a wide centered virtual stage so curves stay grand
          // and sweep freely beyond left/right phone edges without horizontal squashing
          const stageWidth = isPortrait ? Math.max(width, height * 0.82) : width
          const stageOffsetX = isPortrait ? (width - stageWidth) * 0.5 : 0

          const animatedPts: Vec2[] = spec.points.map((pt, idx) => {
            const waveX = Math.sin(elapsed * 0.85 + idx * 0.72) * 0.012
            const waveY = Math.cos(elapsed * 0.74 + idx * 0.66) * 0.014
            const parallaxX = isPortrait ? 0 : pointer.x * 0.018
            const parallaxY = isPortrait ? 0 : pointer.y * 0.014

            return {
              x: pt.x + waveX + parallaxX,
              y: pt.y + waveY + parallaxY,
            }
          })

          // Calibrated sculptural diameter for both mobile portrait and desktop landscape
          const refSize = Math.min(width, height * 0.78)
          const diameter = isPortrait
            ? Math.max(90, Math.min(width * 0.255, 112))
            : Math.max(108, Math.min(refSize * 0.255, 204))

          // Pass 1: Draw the entire curve as ONE unbroken continuous tube (100% seam-free crests & bends)
          const fullPts = sampleSegment(
            animatedPts,
            segStart,
            segEnd,
            stageWidth,
            stageOffsetX,
            height,
          )
          drawClayTubeSegment(ctx, fullPts, diameter, palette, false)

          // Pass 2: Seamlessly composite the front crossing branch over the back branch via feathered mask
          const splitU = spec.crossSplitU
          if (splitU !== undefined && scratchCtx) {
            const fadeIn = Math.min(1, Math.max(0, (segEnd - (splitU + 0.06)) / 0.08))
            const fadeOut = Math.min(1, Math.max(0, (splitU - 0.06 - segStart) / 0.08))
            const crossoverAlpha = fadeIn * fadeOut

            if (crossoverAlpha > 0.01) {
              const frontPts = sampleSegment(
                animatedPts,
                segStart,
                Math.min(segEnd, splitU + 0.02),
                stageWidth,
                stageOffsetX,
                height,
              )

              if (frontPts.length >= 6) {
                scratchCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
                scratchCtx.globalCompositeOperation = 'source-over'
                scratchCtx.clearRect(0, 0, width, height)
                drawClayTubeSegment(scratchCtx, frontPts, diameter, palette, true)

                // Softly erase the internal split endcap so frontPts blends invisibly into Pass 1
                const endPt = frontPts[frontPts.length - 1]
                const prevPt = frontPts[frontPts.length - 6]
                const dx = endPt.x - prevPt.x
                const dy = endPt.y - prevPt.y
                const len = Math.hypot(dx, dy) || 1
                const tx = dx / len
                const ty = dy / len
                const r = diameter * 0.5
                const cx = endPt.x + tx * (r * 0.35)
                const cy = endPt.y + ty * (r * 0.35)
                const innerR = r * 1.18
                const outerR = r * 2.25

                scratchCtx.globalCompositeOperation = 'destination-out'
                const eraseGrad = scratchCtx.createRadialGradient(
                  cx,
                  cy,
                  innerR,
                  cx,
                  cy,
                  outerR,
                )
                eraseGrad.addColorStop(0, 'rgba(0, 0, 0, 1)')
                eraseGrad.addColorStop(0.55, 'rgba(0, 0, 0, 0.6)')
                eraseGrad.addColorStop(1, 'rgba(0, 0, 0, 0)')
                scratchCtx.fillStyle = eraseGrad
                scratchCtx.beginPath()
                scratchCtx.arc(cx, cy, outerR, 0, Math.PI * 2)
                scratchCtx.fill()
                scratchCtx.globalCompositeOperation = 'source-over'

                ctx.save()
                ctx.globalAlpha = crossoverAlpha
                ctx.drawImage(scratchCanvas, 0, 0, width, height)
                ctx.restore()
              }
            }
          }
        }
      }

      if (!reducedMotion && isVisible) {
        rafId = requestAnimationFrame(renderFrame)
      }
    }

    rafId = requestAnimationFrame(renderFrame)

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [bootReady])

  return (
    <motion.canvas
      ref={canvasRef}
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={bootReady ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none absolute top-0 left-0 z-[5] h-[116%] w-full select-none [mask-image:linear-gradient(to_bottom,black_0%,black_86%,transparent_100%)] lg:h-[135%] lg:[mask-image:linear-gradient(to_bottom,black_0%,black_90%,transparent_100%)]"
    />
  )
}
