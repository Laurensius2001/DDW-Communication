import type { ShowcaseMediaItem } from '@/lib/showcase-data'
import { cn } from '@/lib/utils'

interface DetailMinimapRailProps {
  slug: string
  frames: ShowcaseMediaItem[]
  activeFrame: number
  loadedFrames: number[]
  onJumpToFrame: (index: number) => void
}

export function DetailMinimapRail({
  slug,
  frames,
  activeFrame,
  loadedFrames,
  onJumpToFrame,
}: DetailMinimapRailProps) {
  return (
    <aside
      aria-label="Visual frame minimap"
      className="animate-detail-minimap hidden flex-col items-end justify-center lg:col-span-1 lg:flex lg:h-full"
      style={{ animationDelay: '220ms' }}
    >
      <div className="flex w-14 flex-col gap-2">
        {frames.map((frame, fIdx) => {
          const thumbLoaded = fIdx === 0 || loadedFrames.includes(fIdx)
          return (
            <button
              key={`${slug}-thumb-${fIdx}`}
              type="button"
              onClick={() => onJumpToFrame(fIdx)}
              aria-label={`Jump to visual ${fIdx + 1}: ${frame.title}`}
              className={cn(
                'minimap-thumb relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-ddw-plinth opacity-45 hover:opacity-100',
                activeFrame === fIdx && 'is-active',
              )}
            >
              {thumbLoaded ? (
                <img
                  src={frame.photo}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center font-mono text-[8px] text-ddw-charcoal/55">
                  {String(fIdx + 1).padStart(2, '0')}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </aside>
  )
}
