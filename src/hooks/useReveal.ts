import { useEffect, useRef } from 'react'

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const show = () => node.classList.add('is-visible')

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      show()
      return
    }

    // Tall sections (story pages) can never reach a high intersection ratio in a
    // short viewport — use a near-zero threshold so content never stays opacity 0.
    const tall = node.getBoundingClientRect().height > window.innerHeight * 0.85
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      {
        threshold: tall ? 0 : 0.08,
        rootMargin: tall ? '0px' : '0px 0px -6% 0px',
      },
    )

    observer.observe(node)

    // Safety: if the observer never fires (edge layouts), reveal anyway.
    const fallback = window.setTimeout(show, 1200)

    return () => {
      window.clearTimeout(fallback)
      observer.disconnect()
    }
  }, [])

  return ref
}
