import { HeroPhone } from '../PhoneArt.jsx'
import { ArrowIcon, BoltIcon, ShieldIcon, TruckIcon, SwapIcon } from '../Icons.jsx'

const stats = [
  { v: '1L+', l: 'Happy customers' },
  { v: '300+', l: 'Phone models' },
  { v: '4.8★', l: 'Average rating' },
  { v: '24h', l: 'Metro delivery' },
]

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-teal-900 text-white">
      <div className="bg-dots absolute inset-0" aria-hidden="true" />
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-teal-500/30 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-40 -right-20 h-[28rem] w-[28rem] rounded-full bg-amber/25 blur-3xl" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-24">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber/40 bg-amber/10 px-3 py-1.5 text-xs font-semibold text-amber-300">
            <BoltIcon className="h-4 w-4" />
            New: iPhone 16 Pro &amp; Galaxy S25 Ultra in stock
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Latest Phones,
            <br />
            <span className="bg-gradient-to-r from-amber-300 via-amber to-amber-500 bg-clip-text text-transparent">Best Prices.</span>
          </h1>
          <p className="mt-5 max-w-lg text-base text-teal-100 sm:text-lg">
            Every flagship, every budget champion — brand-sealed, GST-invoiced, and delivered free. Trade in your old
            phone and save even more with no-cost EMI.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#phones" className="btn-amber text-base">
              Shop Phones <ArrowIcon />
            </a>
            <a href="#tradein" className="btn border-2 border-white/30 px-5 text-white hover:bg-white/10">
              <SwapIcon className="h-5 w-5" /> Get Trade-In Value
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-teal-100">
            <span className="inline-flex items-center gap-2"><ShieldIcon className="h-5 w-5 text-amber" /> 1 year brand warranty</span>
            <span className="inline-flex items-center gap-2"><TruckIcon className="h-5 w-5 text-amber" /> Free delivery pan-India</span>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.l} className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
                <dt className="font-display text-2xl font-bold text-white">{s.v}</dt>
                <dd className="text-xs text-teal-200">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Phone visual */}
        <div className="relative mx-auto flex h-[420px] w-full max-w-sm items-center justify-center sm:h-[520px] lg:h-[600px]">
          <div className="absolute inset-0 m-auto h-[85%] w-[85%] animate-spin-slow rounded-full border-2 border-dashed border-amber/40" aria-hidden="true" />
          <div className="absolute inset-0 m-auto h-[65%] w-[65%] animate-spin-rev rounded-full border border-dashed border-white/20" aria-hidden="true" />
          <div className="relative h-[90%] animate-float">
            <HeroPhone />
          </div>

          {/* Floating chips */}
          <div className="absolute left-0 top-10 animate-float-slow rounded-2xl bg-white p-3 text-ink shadow-soft sm:left-2">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Trade-in bonus</p>
            <p className="font-display text-lg font-bold text-teal">up to ₹25,000</p>
          </div>
          <div className="absolute bottom-16 right-0 animate-float rounded-2xl bg-amber p-3 text-ink shadow-glow sm:right-2" style={{ animationDelay: '1.2s' }}>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-ink/70">No-cost EMI</p>
            <p className="font-display text-lg font-bold">from ₹1,917/mo</p>
          </div>
          <div className="absolute left-2 bottom-4 animate-float-slow rounded-2xl bg-white/10 p-3 text-white backdrop-blur-md ring-1 ring-white/20 sm:left-6" style={{ animationDelay: '2s' }}>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-teal-200">Genuine</p>
            <p className="font-display text-sm font-bold">Sealed box · IMEI verified</p>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative border-t border-white/10 bg-teal-950/60 py-3">
        <div className="flex overflow-hidden">
          <div className="flex min-w-full shrink-0 animate-marquee items-center gap-10 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.2em] text-teal-200">
            {Array.from({ length: 2 }).map((_, k) =>
              ['Free Delivery', 'No-Cost EMI', 'Trade-In Offers', 'GST Invoice', '1 Year Warranty', '7-Day Replacement', 'Pan-India Service'].map((t) => (
                <span key={`${k}-${t}`} className="inline-flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber" /> {t}
                </span>
              )),
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
