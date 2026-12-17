import { Fragment, useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  DEFAULT_MOBILE_CAPTION,
  type MobileShowcaseCaption,
} from '@/components/sections/home/mobile-showcase-data'

gsap.registerPlugin(ScrollTrigger)

interface KineticLetter {
  char: string
  group: 'our' | 'work' | 'space'
}

const LETTERS: KineticLetter[] = [
  { char: 'O', group: 'our' },
  { char: 'U', group: 'our' },
  { char: 'R', group: 'our' },
  { char: '\u00A0', group: 'space' },
  { char: 'W', group: 'work' },
  { char: 'O', group: 'work' },
  { char: 'R', group: 'work' },
  { char: 'K', group: 'work' },
]

interface ClientBadge {
  name: string
  sublabel: string
  bgClass: string
  textClass: string
  leftClass: string
  rotate: number
  layer: 'behind' | 'front'
  startAt: number
  duration: number
  endY: string
  mobileStartRotate: number
  mobileEndRotate: number
  mobileStartX: number
  mobileStickyTopClass: string
}

// 5 tightly spaced client badges calibrated 1:1 to the mockup constellation (desktop) & sticky stacked deck (mobile)
const CLIENT_BADGES: ClientBadge[] = [
  {
    name: '50th HIPMI',
    sublabel: 'National Summit',
    bgClass: 'bg-[#C9F27B]',
    textClass: 'text-ddw-charcoal',
    leftClass: 'left-[26%]',
    rotate: -12,
    layer: 'behind',
    startAt: 0.21,
    duration: 0.52,
    endY: '-90vh',
    mobileStartRotate: -8,
    mobileEndRotate: 8,
    mobileStartX: -22,
    mobileStickyTopClass: 'top-[calc(13svh+166px)]',
  },
  {
    name: 'Plaza Indonesia',
    sublabel: 'MURI Record',
    bgClass: 'bg-[#C8CBE6]',
    textClass: 'text-ddw-charcoal',
    leftClass: 'left-[42%]',
    rotate: 11,
    layer: 'behind',
    startAt: 0.26,
    duration: 0.52,
    endY: '-86vh',
    mobileStartRotate: -4,
    mobileEndRotate: 13,
    mobileStartX: 24,
    mobileStickyTopClass: 'top-[calc(13svh+172px)]',
  },
  {
    name: 'Suzuki',
    sublabel: 'MURI Record',
    bgClass: 'bg-[#E58760]',
    textClass: 'text-ddw-charcoal',
    leftClass: 'left-[59%]',
    rotate: -8,
    layer: 'behind',
    startAt: 0.31,
    duration: 0.54,
    endY: '-68vh',
    mobileStartRotate: 16,
    mobileEndRotate: 2,
    mobileStartX: -20,
    mobileStickyTopClass: 'top-[calc(13svh+176px)]',
  },
  {
    name: 'World Bank',
    sublabel: 'Global Forum',
    bgClass: 'bg-[#2D5BFF]',
    textClass: 'text-white',
    leftClass: 'left-[23.5%]',
    rotate: 15,
    layer: 'front',
    startAt: 0.36,
    duration: 0.52,
    endY: '-66vh',
    mobileStartRotate: -15,
    mobileEndRotate: -1,
    mobileStartX: 22,
    mobileStickyTopClass: 'top-[calc(13svh+180px)]',
  },
  {
    name: 'Pegadaian',
    sublabel: 'Excellence Award',
    bgClass: 'bg-[#DCE3E1]',
    textClass: 'text-ddw-charcoal',
    leftClass: 'left-[49%]',
    rotate: -10,
    layer: 'front',
    startAt: 0.43,
    duration: 0.57,
    endY: '2vh',
    mobileStartRotate: 10,
    mobileEndRotate: -7,
    mobileStartX: -18,
    mobileStickyTopClass: 'top-[calc(13svh+188px)]',
  },
]

interface MobileStickyDeckCardProps {
  badge: ClientBadge
  index: number
  isLast: boolean
}

function MobileStickyDeckCard({
  badge,
  index,
  isLast,
}: MobileStickyDeckCardProps) {
  // Normal-flow 0px sentinel right before the sticky card so scrollYProgress tracks
  // smoothly from the bottom viewport edge up to the exact sticky lock position
  const anchorRef = useRef<HTMLDivElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: anchorRef,
    offset: ['start 102%', 'start 34%'],
  })

  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    [badge.mobileStartRotate, badge.mobileEndRotate],
  )
  const x = useTransform(scrollYProgress, [0, 1], [badge.mobileStartX, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1])

  return (
    <Fragment>
      <div
        ref={anchorRef}
        aria-hidden="true"
        className="pointer-events-none h-0 w-full"
      />
      <div
        style={{ zIndex: 20 + index }}
        className={`sticky ${badge.mobileStickyTopClass} mx-auto w-[72vw] max-w-[284px]`}
      >
        <motion.div
          style={
            prefersReducedMotion
              ? { rotate: badge.mobileEndRotate }
              : { rotate, x, scale }
          }
          className={`flex aspect-[16/11] w-full transform-gpu flex-col items-center justify-center rounded-[20px] px-6 text-center shadow-[0_14px_34px_rgba(17,17,17,0.14)] will-change-transform [backface-visibility:hidden] ${badge.bgClass} ${badge.textClass}`}
        >
          <span className="font-[family-name:var(--font-display)] text-[26px] leading-none font-extrabold tracking-[-0.03em] sm:text-[30px]">
            {badge.name}
          </span>
          <span className="mt-2 text-[9.5px] font-semibold tracking-[0.16em] uppercase opacity-75">
            {badge.sublabel}
          </span>
        </motion.div>
      </div>

      {!isLast && <div aria-hidden="true" className="h-[34svh]" />}
    </Fragment>
  )
}

interface YcKineticWorkSectionProps {
  mobileCaption?: MobileShowcaseCaption
}

export function YcKineticWorkSection({
  mobileCaption = DEFAULT_MOBILE_CAPTION,
}: YcKineticWorkSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const triggerRef = useRef<HTMLDivElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      // Desktop: Single lightweight GPU ScrollTrigger timeline for letters + floating badges
      mm.add('(min-width: 1024px)', () => {
        const trigger = triggerRef.current
        const stage = stageRef.current
        if (!trigger || !stage) return

        const letterNodes = Array.from(
          stage.querySelectorAll<HTMLElement>('[data-yc-letter]'),
        )
        const badgeNodes = stage.querySelectorAll<HTMLElement>('[data-yc-badge]')
        const introNode = stage.querySelector<HTMLElement>('[data-yc-intro]')

        gsap.set(letterNodes, { y: '58vh', force3D: true })
        gsap.set(badgeNodes, { y: '72vh', force3D: true })
        if (introNode) gsap.set(introNode, { opacity: 0, y: 16 })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger,
            start: 'top 65%',
            end: 'bottom bottom',
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        })

        // 1. Staggered diagonal wave rise starting immediately as DualShowcase clears.
        // Resting step: "OUR" slightly higher (-3.5vh), "WORK" slightly lower (+3.5vh).
        letterNodes.forEach((node, idx) => {
          const isWork = node.dataset.ycGroup === 'work'
          const targetY = isWork ? '3.5vh' : '-3.5vh'

          tl.fromTo(
            node,
            {
              y: '58vh',
              rotate: idx % 2 === 0 ? -3 : 3,
            },
            {
              y: targetY,
              rotate: 0,
              duration: 0.22,
              ease: 'power2.out',
              force3D: true,
            },
            idx * 0.032,
          )
        })

        // 2. Top-right client blurb fades in cleanly on column 6 hairline
        if (introNode) {
          tl.fromTo(
            introNode,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.14, ease: 'power2.out', force3D: true },
            0.28,
          )
        }

        // 3. Tight constellation of tilted badges glides upward;
        // Badge 1 peeks in right as WORK finishes its diagonal wave,
        // and the final badge settles at OUR WORK height right as the sticky section scrolls up together.
        badgeNodes.forEach((badge, index) => {
          const spec = CLIENT_BADGES[index]
          if (!spec) return

          tl.fromTo(
            badge,
            {
              y: '72vh',
              rotate: spec.rotate - 3,
            },
            {
              y: spec.endY,
              rotate: spec.rotate + 3,
              duration: spec.duration,
              ease: 'none',
              force3D: true,
            },
            spec.startAt,
          )
        })
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="yc-kinetic-work-heading"
      className="relative z-20"
    >
      {/* Desktop Sticky Scroll Stage — unsticks smoothly so OUR WORK + final badge scroll up together */}
      <div
        ref={triggerRef}
        className="relative hidden lg:block lg:h-[235vh]"
      >
        <div
          ref={stageRef}
          className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden"
        >
          {/* Top-right editorial blurb strictly aligned to Column 6 right hairline */}
          <div
            data-yc-intro
            className="yc-container pointer-events-auto absolute top-[104px] left-0 z-30 grid grid-cols-8 gap-7"
          >
            <div className="col-span-3 col-start-6 pr-4 pl-3 xl:pr-8">
              <p className="max-w-[380px] text-[15px] leading-[1.42] text-ddw-stone-dark xl:text-[17px]">
                <strong className="font-bold text-ddw-charcoal">
                  Our clients &mdash;
                </strong>{' '}
                are national institutions, state-owned enterprises &amp; global
                brands creating lasting impact across Indonesia.
              </p>
              <div className="mt-4">
                <Link
                  to="/services"
                  className="yc-pill-btn px-4 py-2 text-[12px]"
                >
                  <span aria-hidden="true" className="yc-arrow-in">
                    &rarr;
                  </span>
                  <span>Explore Services</span>
                  <span aria-hidden="true" className="yc-arrow-out">
                    &rarr;
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* Refined Single-Line OUR WORK Letters */}
          <h2
            id="yc-kinetic-work-heading"
            className="yc-container relative z-20 flex w-full items-center justify-center select-none"
          >
            <span className="inline-flex items-baseline justify-center">
              {LETTERS.map((item, idx) =>
                item.group === 'space' ? (
                  <span
                    key={`space-${idx}`}
                    aria-hidden="true"
                    className="inline-block w-[3.4vw]"
                  />
                ) : (
                  <span
                    key={`${item.char}-${idx}`}
                    data-yc-letter
                    data-yc-group={item.group}
                    className="font-[family-name:var(--font-display)] inline-block text-[12vw] leading-[0.9] font-semibold tracking-[-0.025em] text-ddw-charcoal will-change-transform xl:text-[11.2vw]"
                  >
                    {item.char}
                  </span>
                ),
              )}
            </span>
          </h2>

          {/* Tightly Spaced Floating Tilted Client Badges */}
          {CLIENT_BADGES.map((badge) => (
            <div
              key={badge.name}
              data-yc-badge
              aria-hidden="true"
              className={`pointer-events-none absolute top-1/2 flex h-[98px] min-w-[248px] flex-col items-center justify-center rounded-full px-9 shadow-md will-change-transform xl:h-[112px] xl:min-w-[290px] ${badge.bgClass} ${badge.textClass} ${badge.leftClass} ${
                badge.layer === 'front' ? 'z-30' : 'z-10'
              }`}
            >
              <span className="font-[family-name:var(--font-display)] text-[24px] leading-none font-extrabold tracking-[-0.025em] whitespace-nowrap xl:text-[29px]">
                {badge.name}
              </span>
              <span className="mt-1 text-[10px] font-semibold tracking-[0.14em] uppercase opacity-75">
                {badge.sublabel}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile & Tablet Native CSS Sticky Stacked-Deck matching Your Creative mobile mockup */}
      <div className="relative pt-[72px] pb-[14svh] lg:hidden">
        {/* Unified Sticky Header Caption + Oversized OUR WORK — GPU-promoted for zero scroll jitter */}
        <div className="pointer-events-none sticky top-[78px] z-10 flex transform-gpu flex-col items-center will-change-transform [backface-visibility:hidden]">
          <div className="yc-container">
            <p className="mx-auto max-w-[320px] text-center text-[15px] leading-[1.42] text-ddw-stone-dark">
              <strong className="font-bold text-ddw-charcoal">
                {mobileCaption.lead}
              </strong>{' '}
              {mobileCaption.summary}
            </p>
          </div>

          <div className="mt-[13svh] flex h-[256px] flex-col items-center justify-center text-center select-none">
            <span className="font-[family-name:var(--font-display)] text-[33vw] leading-[0.86] font-semibold tracking-[-0.035em] text-ddw-charcoal uppercase sm:text-[26vw]">
              OUR
            </span>
            <span className="font-[family-name:var(--font-display)] text-[33vw] leading-[0.86] font-semibold tracking-[-0.035em] text-ddw-charcoal uppercase sm:text-[26vw]">
              WORK
            </span>
          </div>
        </div>

        {/* Spacer so OUR WORK appears completely clear before Card 1 rises from bottom edge */}
        <div aria-hidden="true" className="h-[36svh]" />

        {/* 5 Centered Cards rising one-by-one from the bottom edge with scroll-linked tilt/arc/scale */}
        {CLIENT_BADGES.map((badge, index) => (
          <MobileStickyDeckCard
            key={`mobile-${badge.name}`}
            badge={badge}
            index={index}
            isLast={index === CLIENT_BADGES.length - 1}
          />
        ))}
      </div>
    </section>
  )
}
