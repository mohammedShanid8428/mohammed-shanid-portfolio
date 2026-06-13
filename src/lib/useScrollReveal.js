import { useEffect } from 'react'

/**
 * Attaches an IntersectionObserver to all elements matching `selector`
 * and adds the `visible` class when they enter the viewport.
 *
 * Usage:
 *   useScrollReveal('.reveal, .reveal-left')
 */
export default function useScrollReveal(selector = '.reveal, .reveal-left') {
  useEffect(() => {
    const els = document.querySelectorAll(selector)
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            obs.unobserve(e.target)   // fire once
          }
        })
      },
      { threshold: 0.1 }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}