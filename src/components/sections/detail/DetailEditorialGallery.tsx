import type { ShowcaseMediaItem } from '@/lib/showcase-data'
import { LazyImage } from '@/components/common/LazyImage'
import { MobileScrollPhoto } from '@/components/common/MobileScrollPhoto'
import { cn } from '@/lib/utils'

interface DetailEditorialGalleryProps {
  slug: string
  frames: ShowcaseMediaItem[]
  onOpenLightbox: (frameIndex: number) => void
}

interface PlacedFrame {
  frame: ShowcaseMediaItem
  frameIdx: number
  spanClass: string
  offsetClass?: string
  compact?: boolean
}

/**
 * Composes gallery frames into dense, zero-void 8-column Swiss editorial rows (3-2-3 grid):
 * - Exactly 3 standard items (e.g. Translation equipment) or triple rows sit 3 · 2 · 3 (Left · Middle · Right)
 * - Every multi-item row fills all 8/8 columns (3+2+3, 5+3, or 3+5) with zero awkward blank gaps
 * - Solo trailing/wide frames span cleanly across the full width (8 cols)
 * - Zero boxy background plinths: every photo sits cleanly on Ivory at natural aspect ratio
 */
function buildEditorialLayout(frames: ShowcaseMediaItem[]): PlacedFrame[] {
  const placed: PlacedFrame[] = []
  let i = 0
  let rowCycle = 0

  while (i < frames.length) {
    const remaining = frames.length - i
    const curr = frames[i]
    const next = frames[i + 1]
    const third = frames[i + 2]

    const noWideInTriple =
      curr.aspect !== 'wide' && next?.aspect !== 'wide' && third?.aspect !== 'wide'

    // Group 3 compact/standard items cleanly into Left (3) · Middle (2) · Right (3) = 8/8 cols
    // Always uses 3-2-3 when exactly 3 non-wide items remain (e.g. Translation 3-photo showcase)
    const isTripleRow =
      remaining >= 3 &&
      noWideInTriple &&
      (remaining === 3 || curr.aspect === 'square' || rowCycle % 3 === 1)

    if (isTripleRow && next && third) {
      placed.push(
        {
          frame: curr,
          frameIdx: i + 1,
          spanClass: 'lg:col-span-3',
          compact: true,
        },
        {
          frame: next,
          frameIdx: i + 2,
          spanClass: 'lg:col-span-2',
          compact: true,
        },
        {
          frame: third,
          frameIdx: i + 3,
          spanClass: 'lg:col-span-3',
          compact: true,
        },
      )
      i += 3
      rowCycle += 1
      continue
    }

    // 2-item balanced editorial row: alternates 5+3 and 3+5 = 8/8 cols
    // Always puts a square/compact item in the 3-col slot and the larger photo in the 5-col slot
    if (remaining >= 2 && next) {
      const largeOnRight =
        curr.aspect === 'square' ||
        (next.aspect === 'wide' && curr.aspect !== 'wide') ||
        (rowCycle % 2 === 1 && curr.aspect !== 'wide' && next.aspect !== 'square')

      if (largeOnRight) {
        placed.push(
          {
            frame: curr,
            frameIdx: i + 1,
            spanClass: 'lg:col-span-3',
          },
          {
            frame: next,
            frameIdx: i + 2,
            spanClass: 'lg:col-span-5',
          },
        )
      } else {
        placed.push(
          {
            frame: curr,
            frameIdx: i + 1,
            spanClass: 'lg:col-span-5',
          },
          {
            frame: next,
            frameIdx: i + 2,
            spanClass: 'lg:col-span-3',
          },
        )
      }
      i += 2
      rowCycle += 1
      continue
    }

    // Single remaining item: full-width 8-col panoramic feature (or compact centered if square)
    placed.push({
      frame: curr,
      frameIdx: i + 1,
      spanClass:
        curr.aspect === 'square'
          ? 'lg:col-span-4 lg:col-start-3'
          : 'lg:col-span-8',
    })
    i += 1
    rowCycle += 1
  }

  return placed
}

export function DetailEditorialGallery({
  slug,
  frames,
  onOpenLightbox,
}: DetailEditorialGalleryProps) {
  if (frames.length === 0) return null

  const placedFrames = buildEditorialLayout(frames)

  return (
    <section className="relative z-10 border-t border-ddw-charcoal/10 py-14 md:py-20">
      <div className="yc-container">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-[family-name:var(--font-display)] text-[32px] leading-none font-bold tracking-[-0.025em] text-ddw-charcoal md:text-[42px]">
            Documentation &amp; Highlights
          </h2>
          <span className="text-[11px] font-bold tracking-[0.16em] text-ddw-stone-dark uppercase">
            {frames.length} Frames
          </span>
        </div>

        {/* Dense Borderless 8-column 3-2-3 Editorial Gallery (zero background box, zero empty voids) */}
        <div className="grid grid-cols-1 items-start gap-y-10 md:grid-cols-2 md:gap-x-7 lg:grid-cols-8 lg:gap-x-7 lg:gap-y-14">
          {placedFrames.map(
            ({ frame, frameIdx, spanClass, offsetClass, compact }) => {
              const isSquare = frame.aspect === 'square'
              return (
                <MobileScrollPhoto
                  key={`${slug}-frame-${frameIdx}`}
                  className={cn(spanClass, offsetClass)}
                >
                  <figure>
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(frameIdx)}
                      aria-label={`Zoom frame: ${frame.title}`}
                      className={cn(
                        'group relative cursor-zoom-in overflow-hidden text-left align-top',
                        isSquare ? 'inline-block max-w-full' : 'block w-full',
                      )}
                    >
                      <LazyImage
                        src={frame.photo}
                        alt={frame.title}
                        className={cn(
                          'block h-auto object-contain object-left transition-transform duration-700 ease-out group-hover:scale-[1.02]',
                          isSquare
                            ? 'w-auto max-w-full max-h-[54vh]'
                            : compact
                              ? 'w-full max-h-[44vh]'
                              : 'w-full max-h-[70vh]',
                        )}
                      />
                    </button>

                    {/* Title on top, subtitle left-aligned below */}
                    <figcaption className="mt-3 flex flex-col items-start gap-1 text-left">
                      <span className="text-[14px] font-bold tracking-[-0.01em] text-ddw-charcoal">
                        {String(frameIdx).padStart(2, '0')} &middot;{' '}
                        {frame.title}
                      </span>
                      <span className="max-w-xl text-[13.5px] leading-[1.45] text-ddw-stone-dark">
                        {frame.caption}
                      </span>
                    </figcaption>
                  </figure>
                </MobileScrollPhoto>
              )
            },
          )}
        </div>
      </div>
    </section>
  )
}
