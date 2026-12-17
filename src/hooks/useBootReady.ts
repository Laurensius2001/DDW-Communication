import { useEffect, useState } from 'react'

declare global {
  interface Window {
    __DDW_BOOT_DONE__?: boolean
  }
}

function isBootCompleteNow(): boolean {
  if (typeof window === 'undefined') return true
  if (window.__DDW_BOOT_DONE__) return true
  return !document.getElementById('ddw-boot-loader')
}

/**
 * Returns true once the initial boot preloader curtain begins lifting
 * (or immediately on subsequent client-side navigations), letting
 * above-the-fold Hero elements choreograph their show-in AFTER loading finishes.
 */
export function useBootReady(): boolean {
  const [ready, setReady] = useState<boolean>(isBootCompleteNow)

  useEffect(() => {
    if (ready) return

    const onReady = () => setReady(true)
    window.addEventListener('ddw:boot-ready', onReady, { once: true })

    if (isBootCompleteNow()) {
      onReady()
    }

    return () => {
      window.removeEventListener('ddw:boot-ready', onReady)
    }
  }, [ready])

  return ready
}
