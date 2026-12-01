import { useState } from 'react'
import { products, flashDeals, features, testimonials, stores, formatINR, discountPct } from '../data.js'
import { phoneArtMap } from '../PhoneArt.jsx'
import { useCountdownToMidnight } from '../hooks.js'
import { Stars } from './Products.jsx'
import { featureIconMap, SwapIcon, BoltIcon, CheckIcon, QuoteIcon, PinIcon, PhoneIcon, ClockIcon, MailIcon, ArrowIcon } from '../Icons.jsx'

/* ---------- Trade-in banner ---------- */
export function TradeIn() {
  const [model, setModel] = useState('')
  const [value, setValue] = useState(null)
  const estimate = (e) => {
    e.preventDefault()
    const m = model.toLowerCase()
    let v = 4500
    if (m.includes('iphone 15') || m.includes('s24') || m.includes('pixel 8')) v = 32000
    else if (m.includes('iphone 14') || m.includes('s23') || m.includes('oneplus 12')) v = 24000
    else if (m.includes('iphone 13') || m.includes('iphone 12') || m.includes('s22')) v = 17000
    else if (m.includes('iphone') || m.includes('galaxy s') || m.includes('pixel') || m.includes('oneplus')) v = 11000
    else if (m.includes('redmi') || m.includes('realme') || m.includes('vivo') || m.includes('galaxy a') || m.includes('nord')) v = 7000
    setValue(v)
  }
  return (
    <section id="tradein" className="container-x py-10">
      <div className="reveal relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber via-amber-500 to-amber-600 p-6 text-ink shadow-glow sm:p-10">
        <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/20 blur-2xl" aria-hidden="true" />
        <div className="absolute -bottom-14 left-1/3 h-48 w-48 rounded-full bg-teal/20 blur-2xl" aria-hidden="true" />
        <div className="relative grid items-center gap-8 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-amber">
              <SwapIcon className="h-4 w-4" /> Exchange Offer
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
              Trade in your old phone.
              <br />
              Get up to <span className="underline decoration-ink/40 decoration-4 underline-offset-4">₹25,000 off</span> instantly.
            </h2>
            <p className="mt-3 max-w-md text-ink/80">
              Any brand, any condition. Our executive picks it up at your door, verifies it in 5 minutes, and the value is
              deducted at checkout. Plus an extra ₹2,000 festive bonus.
            </p>
            <ul className="mt-5 grid gap-2 text-sm font-medium sm:grid-cols-2">
              {['Doorstep pickup & evaluation', 'Instant value, no waiting', 'Works with cracked screens too', 'Data wiped safely in front of you'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-ink text-amber"><CheckIcon className="h-3 w-3" /></span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <form onSubmit={estimate} className="rounded-2xl bg-white/90 p-5 shadow-soft backdrop-blur sm:p-6">
            <h3 className="font-display text-lg font-bold">Estimate your trade-in value</h3>
            <p className="text-sm text-muted">Type your current phone model.</p>
            <input
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="input mt-4"
              placeholder="e.g. iPhone 13, Galaxy S23, Redmi Note 12"
              required
            />
            <button className="btn-teal mt-3 w-full">Check Value <ArrowIcon /></button>
            {value !== null && (
              <div className="mt-4 animate-fade-up rounded-xl border border-teal/20 bg-teal-50 p-4 text-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-teal">Estimated value</p>
                <p className="font-display text-3xl font-bold text-teal">{formatINR(value)}</p>
                <p className="text-xs text-muted">+ ₹2,000 festive bonus on any new phone</p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

/* ---------- Flash sale ---------- */
export function FlashSale({ onAdd, onBuy }) {
  const { h, m, s } = useCountdownToMidnight()
  const deals = flashDeals.map((d) => ({ ...d, p: products.find((x) => x.id === d.productId) }))
  return (
    <section id="flash" className="relative overflow-hidden bg-teal-900 py-16 text-white sm:py-20">
      <div className="bg-dots absolute inset-0" aria-hidden="true" />
      <div className="container-x relative">
        <div className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="section-kicker text-amber">
              <BoltIcon className="h-3.5 w-3.5 animate-blink" /> Limited time
            </span>
            <h2 className="section-title text-white">Flash Sale — Extra 10% Off</h2>
            <p className="mt-2 text-teal-100">Prices reset at midnight. Stock is limited.</p>
          </div>
          <div className="flex items-center gap-2" role="timer" aria-live="polite">
            {[
              [h, 'Hrs'],
              [m, 'Min'],
              [s, 'Sec'],
            ].map(([v, l], i) => (
              <div key={l} className="flex items-center gap-2">
                <div className="grid min-w-[64px] place-items-center rounded-xl bg-white px-3 py-2 text-ink">
                  <span className="font-display text-2xl font-bold tabular-nums">{v}</span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-muted">{l}</span>
                </div>
                {i < 2 && <span className="font-display text-2xl font-bold text-amber">:</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {deals.map(({ p, dealPrice, sold }, i) => {
            const Art = phoneArtMap[p.art]
            return (
              <article key={p.id} className="reveal flex gap-4 rounded-2xl bg-white p-4 text-ink shadow-soft" style={{ transitionDelay: `${i * 70}ms` }}>
                <div className="h-28 w-20 shrink-0">{Art && <Art />}</div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <h3 className="truncate font-display font-bold">{p.name}</h3>
                  <p className="truncate text-xs text-muted">{p.specs}</p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-display text-lg font-bold text-teal">{formatINR(dealPrice)}</span>
                    <span className="text-xs text-muted line-through">{formatINR(p.mrp)}</span>
                  </div>
                  <span className="text-[11px] font-bold text-amber-600">{discountPct(p.mrp, dealPrice)}% off</span>
                  <div className="mt-2">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
                      <div className="shimmer h-full rounded-full" style={{ width: `${sold}%` }} />
                    </div>
                    <p className="mt-1 text-[11px] text-muted">{sold}% sold</p>
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-1.5">
                    <button onClick={() => onAdd(p, dealPrice)} className="btn-ghost min-h-[40px] px-2 text-xs">Add</button>
                    <button onClick={() => onBuy(p, dealPrice)} className="btn-amber min-h-[40px] px-2 text-xs">Buy</button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------- Why choose us ---------- */
export function WhyUs() {
  return (
    <section id="why" className="py-16 sm:py-20">
      <div className="container-x">
        <div className="reveal text-center">
          <span className="section-kicker justify-center">Why MobiVerse</span>
          <h2 className="section-title">Buy with total confidence</h2>
          <p className="mx-auto mt-2 max-w-xl text-muted">
            We've sold over one lakh phones since 2016. Here's why customers keep coming back.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => {
            const I = featureIconMap[f.id]
            return (
              <div key={f.id} className="reveal card group p-6 transition-all hover:-translate-y-1 hover:shadow-soft" style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-teal-50 text-teal transition-colors group-hover:bg-teal group-hover:text-white">
                  <I />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold">{f.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{f.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------- Testimonials ---------- */
export function Testimonials() {
  return (
    <section id="reviews" className="bg-teal-50/60 py-16 sm:py-20">
      <div className="container-x">
        <div className="reveal text-center">
          <span className="section-kicker justify-center">Reviews</span>
          <h2 className="section-title">Loved across India</h2>
          <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-card">
            <Stars rating={5} />
            <span className="text-sm font-semibold">4.8 / 5</span>
            <span className="text-sm text-muted">· 12,400+ reviews</span>
          </div>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <figure key={t.name} className="reveal card relative flex flex-col p-6" style={{ transitionDelay: `${i * 70}ms` }}>
              <QuoteIcon className="absolute right-5 top-5 h-8 w-8 text-amber/40" />
              <Stars rating={t.rating} />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink/90">“{t.text}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-teal font-display text-sm font-bold text-white">
                  {t.name.split(' ').map((n) => n[0]).join('')}
                </span>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted">{t.city} · bought {t.phone}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Stores + Contact ---------- */
export function StoresContact({ onToast }) {
  const [sent, setSent] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    setSent(true)
    onToast('Message sent! We’ll reply within 2 hours.', 'amber')
    e.target.reset()
  }
  return (
    <section id="stores" className="py-16 sm:py-20">
      <div className="container-x grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <div className="reveal">
            <span className="section-kicker">Visit us</span>
            <h2 className="section-title">Our Stores</h2>
            <p className="mt-2 text-muted">Walk in, try before you buy, and leave with your new phone set up.</p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {stores.map((s, i) => (
              <div key={s.city} className="reveal card p-5" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold">{s.city}</h3>
                  {s.flagship && <span className="rounded-full bg-amber px-2 py-0.5 text-[11px] font-bold text-ink">Flagship</span>}
                </div>
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  <li className="flex gap-2"><PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal" /> {s.address}</li>
                  <li className="flex gap-2"><PhoneIcon className="h-4 w-4 shrink-0 text-teal" /> <a href={`tel:${s.phone.replace(/\s/g, '')}`} className="hover:text-teal">{s.phone}</a></li>
                  <li className="flex gap-2"><ClockIcon className="h-4 w-4 shrink-0 text-teal" /> {s.hours}, all days</li>
                </ul>
                <a
                  href={`https://www.google.com/maps/search/${encodeURIComponent('MobiVerse ' + s.address)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal hover:underline"
                >
                  Get directions <ArrowIcon className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </div>

        <div id="contact" className="lg:col-span-2">
          <form onSubmit={submit} className="reveal card sticky top-28 p-6 sm:p-7">
            <span className="section-kicker">Contact</span>
            <h3 className="font-display text-2xl font-bold">Talk to a phone expert</h3>
            <p className="mt-1 text-sm text-muted">Bulk orders, corporate deals or just confused between two models — we'll help.</p>
            <div className="mt-5 grid gap-3">
              <label className="block">
                <span className="mb-1 block text-sm font-medium">Your name</span>
                <input className="input" placeholder="Ravi Patel" required />
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-sm font-medium">Phone</span>
                  <input className="input" type="tel" inputMode="tel" placeholder="+91 98765 43210" required />
                </label>
                <label className="block">
                  <span className="mb-1 block text-sm font-medium">Email</span>
                  <input className="input" type="email" placeholder="you@email.com" />
                </label>
              </div>
              <label className="block">
                <span className="mb-1 block text-sm font-medium">What do you need?</span>
                <select className="input" defaultValue="buy">
                  <option value="buy">Help choosing a phone</option>
                  <option value="tradein">Trade-in / exchange</option>
                  <option value="emi">EMI & financing</option>
                  <option value="bulk">Bulk / corporate order</option>
                  <option value="support">After-sales support</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-medium">Message</span>
                <textarea className="input min-h-[110px] py-3" placeholder="Tell us a bit more…" />
              </label>
              <button className="btn-teal w-full">
                <MailIcon /> {sent ? 'Send another message' : 'Send message'}
              </button>
              <p className="text-center text-xs text-muted">Or WhatsApp us at +91 98250 00123</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

/* ---------- Newsletter ---------- */
export function Newsletter({ onToast }) {
  const [done, setDone] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    setDone(true)
    onToast('You’re in! Check your inbox for the ₹1,000 coupon.', 'amber')
  }
  return (
    <section className="container-x pb-16">
      <div className="reveal relative overflow-hidden rounded-3xl bg-teal p-8 text-white sm:p-12">
        <div className="bg-dots absolute inset-0" aria-hidden="true" />
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-amber/30 blur-3xl" aria-hidden="true" />
        <div className="relative grid items-center gap-6 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold leading-tight">Get ₹1,000 off your first order</h2>
            <p className="mt-2 text-teal-100">Join 40,000+ subscribers. Early access to launches, flash sales and price-drop alerts. No spam.</p>
          </div>
          {done ? (
            <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-5 ring-1 ring-white/20">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-amber text-ink"><CheckIcon /></span>
              <p className="font-semibold">Subscribed! Your coupon is on its way.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
              <input type="email" required className="input flex-1 border-transparent" placeholder="Enter your email" />
              <button className="btn-amber">Subscribe</button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
