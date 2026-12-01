import { useEffect, useState } from 'react'
import { SearchIcon, CartIcon, MenuIcon, CloseIcon } from '../Icons.jsx'
import { useBodyLock } from '../hooks.js'

const nav = [
  { label: 'Phones', href: '#phones' },
  { label: 'Brands', href: '#brands' },
  { label: 'Flash Sale', href: '#flash' },
  { label: 'Trade-In', href: '#tradein' },
  { label: 'Stores', href: '#stores' },
]

export const Logo = ({ light = false }) => (
  <a href="#top" className="flex items-center gap-2" aria-label="MobiVerse home">
    <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-teal text-white">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
        <path d="M11 18h2" strokeLinecap="round" />
      </svg>
      <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-amber ring-2 ring-white" />
    </span>
    <span className={`font-display text-xl font-bold tracking-tight ${light ? 'text-white' : 'text-ink'}`}>
      Mobi<span className="text-teal">Verse</span>
    </span>
  </a>
)

export default function Header({ cartCount, onOpenCart, search, onSearch }) {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const [mobileSearch, setMobileSearch] = useState(false)
  useBodyLock(menu)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 12)
    fn()
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const submitSearch = (e) => {
    e.preventDefault()
    setMobileSearch(false)
    setMenu(false)
    document.querySelector('#phones')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-white/90 shadow-card backdrop-blur-md' : 'bg-cream/80 backdrop-blur-sm'
      }`}
    >
      {/* Promo strip */}
      <div className="bg-teal text-center text-xs font-medium text-white">
        <div className="container-x flex h-8 items-center justify-center gap-2">
          <span className="hidden sm:inline">🎉</span>
          <span>Festive Offer: Extra ₹2,000 off on trade-in + No-Cost EMI on all flagships</span>
        </div>
      </div>

      <div className="container-x flex h-16 items-center gap-3">
        <button
          className="grid h-11 w-11 place-items-center rounded-xl text-ink hover:bg-teal-50 lg:hidden"
          onClick={() => setMenu(true)}
          aria-label="Open menu"
        >
          <MenuIcon />
        </button>

        <Logo />

        <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Primary">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="rounded-lg px-3 py-2 text-sm font-medium text-muted hover:bg-teal-50 hover:text-teal">
              {n.label}
            </a>
          ))}
        </nav>

        <form onSubmit={submitSearch} className="ml-auto hidden w-full max-w-sm md:block" role="search">
          <label className="relative block">
            <span className="sr-only">Search phones</span>
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
            <input
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              className="input h-11 min-h-0 pl-10"
              placeholder="Search iPhone, Galaxy, Pixel…"
            />
          </label>
        </form>

        <button
          className="ml-auto grid h-11 w-11 place-items-center rounded-xl text-ink hover:bg-teal-50 md:hidden"
          onClick={() => setMobileSearch((v) => !v)}
          aria-label="Toggle search"
        >
          <SearchIcon />
        </button>

        <button
          onClick={onOpenCart}
          className="relative grid h-11 w-11 place-items-center rounded-xl bg-teal text-white hover:bg-teal-600"
          aria-label={`Open cart, ${cartCount} items`}
        >
          <CartIcon />
          {cartCount > 0 && (
            <span className="absolute -right-1.5 -top-1.5 grid h-6 min-w-6 place-items-center rounded-full bg-amber px-1 text-xs font-bold text-ink ring-2 ring-white">
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {mobileSearch && (
        <form onSubmit={submitSearch} className="container-x pb-3 md:hidden" role="search">
          <label className="relative block">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
            <input
              autoFocus
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              className="input pl-10"
              placeholder="Search phones…"
            />
          </label>
        </form>
      )}

      {/* Mobile menu */}
      {menu && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/50" onClick={() => setMenu(false)} />
          <div className="absolute inset-y-0 left-0 flex w-[82%] max-w-xs flex-col bg-white shadow-2xl">
            <div className="flex h-16 items-center justify-between border-b border-line px-4">
              <Logo />
              <button className="grid h-11 w-11 place-items-center rounded-xl hover:bg-teal-50" onClick={() => setMenu(false)} aria-label="Close menu">
                <CloseIcon />
              </button>
            </div>
            <nav className="flex flex-col p-3" aria-label="Mobile">
              {nav.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setMenu(false)}
                  className="rounded-xl px-4 py-3.5 text-base font-medium text-ink hover:bg-teal-50 hover:text-teal"
                >
                  {n.label}
                </a>
              ))}
            </nav>
            <div className="mt-auto space-y-3 border-t border-line p-4">
              <a href="#contact" onClick={() => setMenu(false)} className="btn-teal w-full">Contact Us</a>
              <p className="text-center text-xs text-muted">Mon–Sun · 10 AM – 9 PM · +91 79 4000 1234</p>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
