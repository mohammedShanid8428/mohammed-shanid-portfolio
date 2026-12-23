import { useEffect, useState } from 'react'

export default function useCounter(target, duration = 1200, trigger = false) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const numeric = parseInt(target, 10)
    if (!trigger || isNaN(numeric)) return

    const steps = 30
    let step = 0
    const timer = setInterval(() => {
      step++
      const eased = 1 - Math.pow(1 - step / steps, 3)
      setCount(Math.round(eased * numeric))
      if (step >= steps) clearInterval(timer)
    }, duration / steps)

    return () => clearInterval(timer)
  }, [target, duration, trigger])

  return count
}