import { useMemo, useState } from 'react'
import { products, filters, brands, formatINR, discountPct, emiPerMonth } from '../data.js'
import { phoneArtMap } from '../PhoneArt.jsx'
import { brandLogoMap } from '../BrandLogos.jsx'
import { StarIcon, CartIcon, BoltIcon } from '../Icons.jsx'

export const Stars = ({ rating, size = 'h-4 w-4' }) => (
  <span className="inline-flex items-center gap-0.5 text-amber" aria-label={`${rating} out of 5`}>
    {[1, 2, 3, 4, 5].map((i) => (
      <StarIcon key={i} className={size} filled={i <= Math.round(rating)} />
    ))}
  </span>
)

export function ProductCard({ p, onAdd, onBuy, priceOverride }) {
  const Art = phoneArtMap[p.art]
  const price = priceOverride ?? p.price
  const pct = discountPct(p.mrp, price)
  return (
    <article className="card sheen group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
      <div className="relative bg-gradient-to-b from-teal-50 to-cream p-5">
        {p.badge && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-amber px-2.5 py-1 text-[11px] font-bold text-ink shadow">
            {p.badge}
          </span>
        )}
        <span className="absolute right-3 top-3 z-10 rounded-full bg-teal px-2.5 py-1 text-[11px] font-bold text-white">
          {pct}% OFF
        </span>
        <div className="mx-auto h-44 w-32 transition-transform duration-500 group-hover:scale-105 sm:h-48">
          {Art && <Art />}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
          {brands.find((b) => b.id === p.brand)?.name}
        </p>
        <h3 className="mt-0.5 font-display text-lg font-bold leading-tight text-ink">{p.name}</h3>
        <p className="mt-1 text-xs text-muted">{p.specs}</p>

        <div className="mt-2 flex items-center gap-2">
          <Stars rating={p.rating} />
          <span className="text-xs font-semibold text-ink">{p.rating}</span>
          <span className="text-xs text-muted">({p.reviews.toLocaleString('en-IN')})</span>
        </div>

        <div className="mt-3 flex flex-wrap items-baseline gap-x-2">
          <span className="font-display text-xl font-bold text-ink">{formatINR(price)}</span>
          <span className="text-sm text-muted line-through">{formatINR(p.mrp)}</span>
        </div>
        <p className="mt-1 text-xs text-teal">
          No-cost EMI from <span className="font-semibold">{formatINR(emiPerMonth(price))}/mo</span>
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button onClick={() => onAdd(p, price)} className="btn-ghost text-sm">
            <CartIcon className="h-4 w-4" /> Add
          </button>
          <button onClick={() => onBuy(p, price)} className="btn-amber px-3 text-sm">
            Buy Now
          </button>
        </div>
      </div>
    </article>
  )
}

export default function Products({ search, onAdd, onBuy }) {
  const [filter, setFilter] = useState('all')

  const list = useMemo(() => {
    const q = search.trim().toLowerCase()
    return products.filter((p) => {
      const matchFilter =
        filter === 'all' || p.brand === filter || p.tags.includes(filter)
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.specs.toLowerCase().includes(q) ||
        brands.find((b) => b.id === p.brand)?.name.toLowerCase().includes(q)
      return matchFilter && matchQ
    })
  }, [filter, search])

  return (
    <section id="phones" className="bg-grid-teal py-16 sm:py-20">
      <div className="container-x">
        <div className="reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="section-kicker">
              <BoltIcon className="h-3.5 w-3.5" /> Shop
            </span>
            <h2 className="section-title">Trending Phones</h2>
            <p className="mt-2 max-w-lg text-muted">
              Hand-picked best-sellers across every budget. Prices include GST; EMI shown for 12 months.
            </p>
          </div>
          <p className="text-sm text-muted">
            Showing <span className="font-semibold text-ink">{list.length}</span> of {products.length}
          </p>
        </div>

        <div className="no-scrollbar reveal -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`chip ${filter === f.id ? 'chip-active' : ''}`}
              aria-pressed={filter === f.id}
            >
              {f.label}
            </button>
          ))}
        </div>

        {list.length === 0 ? (
          <div className="card mt-8 p-10 text-center">
            <p className="font-display text-xl font-bold">No phones match “{search}”</p>
            <p className="mt-2 text-muted">Try a different brand or keyword.</p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((p, i) => (
              <div key={p.id} className="reveal" style={{ transitionDelay: `${(i % 4) * 60}ms` }}>
                <ProductCard p={p} onAdd={onAdd} onBuy={onBuy} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export function BrandGrid() {
  return (
    <section id="brands" className="py-14 sm:py-16">
      <div className="container-x">
        <div className="reveal text-center">
          <span className="section-kicker justify-center">Brands</span>
          <h2 className="section-title">Shop by Brand</h2>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {brands.map((b, i) => {
            const L = brandLogoMap[b.id]
            return (
              <a
                key={b.id}
                href="#phones"
                className="reveal card group flex flex-col items-center justify-center gap-2 p-5 text-muted transition-all hover:-translate-y-1 hover:border-teal hover:text-teal hover:shadow-soft"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <span className="grid h-14 place-items-center text-ink transition-colors group-hover:text-teal">
                  <L />
                </span>
                <span className="text-sm font-semibold text-ink">{b.name}</span>
                <span className="text-[11px] text-muted">{b.tag}</span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
