import { useEffect, useState, useCallback, useRef } from 'react'

/** Reveal-on-scroll: adds .is-visible to elements with .reveal when they enter viewport */
export function useReveal(deps = []) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.is-visible)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/** Countdown to end of today (local). Returns { h, m, s } strings. */
export function useCountdownToMidnight() {
  const calc = () => {
    const now = new Date()
    const end = new Date(now)
    end.setHours(23, 59, 59, 999)
    let diff = Math.max(0, end - now)
    const h = Math.floor(diff / 3_600_000)
    diff -= h * 3_600_000
    const m = Math.floor(diff / 60_000)
    diff -= m * 60_000
    const s = Math.floor(diff / 1000)
    const pad = (n) => String(n).padStart(2, '0')
    return { h: pad(h), m: pad(m), s: pad(s) }
  }
  const [t, setT] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000)
    return () => clearInterval(id)
  }, [])
  return t
}

/** Simple toast queue */
export function useToast() {
  const [toasts, setToasts] = useState([])
  const idRef = useRef(0)
  const show = useCallback((text, variant = 'teal') => {
    const id = ++idRef.current
    setToasts((t) => [...t, { id, text, variant }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600)
  }, [])
  return { toasts, show }
}

/** Cart state + helpers */
export function useCart() {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem('mobiverse-cart')
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem('mobiverse-cart', JSON.stringify(items))
    } catch {
      /* ignore */
    }
  }, [items])

  const add = useCallback((product, qty = 1) => {
    setItems((prev) => {
      const i = prev.findIndex((x) => x.id === product.id)
      if (i >= 0) {
        const copy = [...prev]
        copy[i] = { ...copy[i], qty: Math.min(5, copy[i].qty + qty) }
        return copy
      }
      return [...prev, { ...product, qty }]
    })
  }, [])
  const setQty = useCallback((id, qty) => {
    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, qty: Math.max(1, Math.min(5, qty)) } : x)))
  }, [])
  const remove = useCallback((id) => setItems((prev) => prev.filter((x) => x.id !== id)), [])
  const clear = useCallback(() => setItems([]), [])

  const count = items.reduce((n, x) => n + x.qty, 0)
  const subtotal = items.reduce((n, x) => n + x.price * x.qty, 0)
  const mrpTotal = items.reduce((n, x) => n + x.mrp * x.qty, 0)
  return { items, add, setQty, remove, clear, count, subtotal, savings: mrpTotal - subtotal }
}

/** Lock body scroll while a drawer/menu is open */
export function useBodyLock(locked) {
  useEffect(() => {
    if (!locked) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [locked])
}
