import { useEffect, useRef } from 'react'

export default function CursorSpotlight() {
  const cursorRef = useRef(null)
  const ringRef   = useRef(null)
  const spotRef   = useRef(null)
  const rx = useRef(0)
  const ry = useRef(0)
  const mx = useRef(0)
  const my = useRef(0)

  useEffect(() => {
    // ── Defense-in-depth: never run on touch/coarse-pointer devices,
    //    even if this component gets mounted without an isDesktop
    //    gate somewhere else. matchMedia('(pointer: coarse)') is more
    //    reliable than a width check — it catches touch laptops and
    //    tablets in landscape that would otherwise pass a >=1024 test.
    const isTouchDevice =
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(pointer: coarse)').matches || 'ontouchstart' in window)
    if (isTouchDevice) return

    // Inject styles
    const style = document.createElement('style')
    style.id = 'cursor-spotlight-styles'
    style.textContent = `
      * { cursor: none !important; }
      #cs-cursor {
        position: fixed;
        width: 12px; height: 12px;
        border-radius: 50%;
        background: #64ffda;
        pointer-events: none;
        transform: translate(-50%, -50%);
        transition: width .15s ease, height .15s ease;
        z-index: 9999;
      }
      #cs-ring {
        position: fixed;
        width: 40px; height: 40px;
        border-radius: 50%;
        border: 1.5px solid rgba(100, 255, 218, 0.5);
        pointer-events: none;
        transform: translate(-50%, -50%);
        transition: width .2s ease, height .2s ease;
        z-index: 9998;
      }
      #cs-spot {
        position: fixed;
        width: 500px; height: 500px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(100,255,218,0.055) 0%, transparent 70%);
        pointer-events: none;
        transform: translate(-50%, -50%);
        z-index: 9997;
      }
    `
    if (!document.getElementById('cursor-spotlight-styles')) {
      document.head.appendChild(style)
    }

    const cursor = cursorRef.current
    const ring   = ringRef.current
    const spot   = spotRef.current
    if (!cursor || !ring || !spot) return

    const onMove = (e) => {
      mx.current = e.clientX
      my.current = e.clientY
      cursor.style.left = e.clientX + 'px'
      cursor.style.top  = e.clientY + 'px'
      spot.style.left   = e.clientX + 'px'
      spot.style.top    = e.clientY + 'px'
    }

    const onEnterLink = () => {
      cursor.style.width  = '20px'
      cursor.style.height = '20px'
      ring.style.width    = '60px'
      ring.style.height   = '60px'
      ring.style.borderColor = 'rgba(100,255,218,0.8)'
    }

    const onLeaveLink = () => {
      cursor.style.width  = '12px'
      cursor.style.height = '12px'
      ring.style.width    = '40px'
      ring.style.height   = '40px'
      ring.style.borderColor = 'rgba(100,255,218,0.5)'
    }

    // passive: true — this listener never calls preventDefault(), so
    // telling the browser that up front lets it optimize scroll/touch
    // handling instead of waiting to see if we block the event.
    document.addEventListener('mousemove', onMove, { passive: true })

    // Attach to all current + future interactive elements
    const attachHovers = () => {
      document.querySelectorAll('a, button, [role="button"]').forEach(el => {
        el.removeEventListener('mouseenter', onEnterLink)
        el.removeEventListener('mouseleave', onLeaveLink)
        el.addEventListener('mouseenter', onEnterLink)
        el.addEventListener('mouseleave', onLeaveLink)
      })
    }
    attachHovers()

    // Re-attach when DOM changes (e.g. mobile menu opens)
    const observer = new MutationObserver(attachHovers)
    observer.observe(document.body, { childList: true, subtree: true })

    let raf
    const animate = () => {
      rx.current += (mx.current - rx.current) * 0.12
      ry.current += (my.current - ry.current) * 0.12
      ring.style.left = rx.current + 'px'
      ring.style.top  = ry.current + 'px'
      raf = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      document.removeEventListener('mousemove', onMove)
      observer.disconnect()
      cancelAnimationFrame(raf)
      document.getElementById('cursor-spotlight-styles')?.remove()
    }
  }, [])

  return (
    <>
      <div id="cs-cursor" ref={cursorRef} />
      <div id="cs-ring"   ref={ringRef}   />
      <div id="cs-spot"   ref={spotRef}   />
    </>
  )
}