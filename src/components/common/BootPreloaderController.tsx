import { useEffect } from 'react'

interface DdwBootController {
  setTarget: (next: number) => void
  finish: () => void
}

declare global {
  interface Window {
    __DDW_BOOT__?: DdwBootController
  }
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T | void> {
  return Promise.race([
    promise,
    new Promise<void>((resolve) => {
      window.setTimeout(resolve, ms)
    }),
  ])
}

function waitForStylesheetReady(): Promise<void> {
  return new Promise((resolve) => {
    const start = performance.now()
    const check = () => {
      const token = getComputedStyle(document.documentElement)
        .getPropertyValue('--ddw-ivory')
        .trim()
      if (token.length > 0 || performance.now() - start > 2500) {
        resolve()
        return
      }
      requestAnimationFrame(check)
    }
    check()
  })
}

function waitForWindowLoad(): Promise<void> {
  if (document.readyState === 'complete') return Promise.resolve()
  return new Promise((resolve) => {
    const onLoad = () => {
      window.removeEventListener('load', onLoad)
      resolve()
    }
    window.addEventListener('load', onLoad, { once: true })
  })
}

function waitForCriticalImages(onProgress: (ratio: number) => void): Promise<void> {
  const viewportLimit = window.innerHeight * 1.35
  const imgs = Array.from(document.querySelectorAll('img')).filter((img) => {
    if (img.getAttribute('loading') === 'eager') return true
    if (img.getAttribute('fetchpriority') === 'high') return true
    const rect = img.getBoundingClientRect()
    return rect.width > 0 && rect.height > 0 && rect.top < viewportLimit
  })

  if (imgs.length === 0) {
    onProgress(1)
    return Promise.resolve()
  }

  let loaded = 0
  const markDone = () => {
    loaded += 1
    onProgress(loaded / imgs.length)
  }

  const tasks = imgs.map((img) => {
    if (img.complete && img.naturalWidth > 0) {
      if (typeof img.decode === 'function') {
        return img.decode().catch(() => undefined).finally(markDone)
      }
      markDone()
      return Promise.resolve()
    }

    return new Promise<void>((resolve) => {
      const done = () => {
        img.removeEventListener('load', done)
        img.removeEventListener('error', done)
        markDone()
        resolve()
      }
      img.addEventListener('load', done, { once: true })
      img.addEventListener('error', done, { once: true })
    })
  })

  return Promise.all(tasks).then(() => undefined)
}

function waitForTwoPaintFrames(): Promise<void> {
  return new Promise((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => resolve())
    })
  })
}

/**
 * Coordinates with the inline #ddw-boot-loader curtain in index.html so the
 * page only reveals after React, the initial route chunk, Tailwind CSS,
 * web fonts, and critical above-the-fold images are genuinely ready.
 */
export function BootPreloaderController() {
  useEffect(() => {
    const boot = window.__DDW_BOOT__
    if (!boot) return

    let cancelled = false

    const run = async () => {
      // Milestone 1: React app + initial route chunk mounted
      boot.setTarget(0.54)

      // Milestone 2: Confirm compiled Tailwind stylesheet tokens are active (zero FOUC)
      await waitForStylesheetReady()
      if (cancelled) return
      boot.setTarget(0.66)

      // Milestone 3: Wait for display & body web fonts (Inter Tight / Inter)
      if (document.fonts?.ready) {
        await withTimeout(document.fonts.ready, 2400)
      }
      if (cancelled) return
      boot.setTarget(0.78)

      // Milestone 4: Wait for window subresources load
      await withTimeout(waitForWindowLoad(), 2800)
      if (cancelled) return
      boot.setTarget(0.86)

      // Milestone 5: Decode critical visible / eager images incrementally (0.86 -> 0.96)
      await withTimeout(
        waitForCriticalImages((ratio) => {
          if (!cancelled) {
            boot.setTarget(0.86 + ratio * 0.1)
          }
        }),
        2800,
      )
      if (cancelled) return
      boot.setTarget(0.96)

      // Milestone 6: Allow 2 full layout & canvas paint frames before smoothly revealing
      await waitForTwoPaintFrames()
      if (cancelled) return
      boot.finish()
    }

    void run()

    return () => {
      cancelled = true
    }
  }, [])

  return null
}
