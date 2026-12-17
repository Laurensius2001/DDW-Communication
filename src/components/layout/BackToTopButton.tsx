import { ArrowUp } from 'lucide-react'

export function BackToTopButton() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="mx-auto flex w-full max-w-[1280px] justify-end px-5 pb-4 md:px-8">
      <button
        type="button"
        onClick={handleScrollTop}
        aria-label="Back to top"
        className="group flex h-[45px] w-[45px] cursor-pointer items-center justify-center border border-ddw-charcoal/25 bg-transparent text-ddw-charcoal transition-colors duration-300 hover:border-ddw-charcoal hover:bg-ddw-charcoal hover:text-ddw-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ddw-champagne"
      >
        <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
      </button>
    </div>
  )
}
