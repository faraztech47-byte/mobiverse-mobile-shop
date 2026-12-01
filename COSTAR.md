# MobiVerse — mobile-business-site

Mobile phone selling business website. Tagline: "Latest Phones, Best Prices."

## Stack
- React 19 + Vite 8 + Tailwind CSS 3
- All visuals are inline SVG (no image deps)
- `serve` dependency kept for Railway static hosting (`nixpacks.toml`)

## Theme
- Deep teal `#0F766E` (primary) + warm amber `#F59E0B` (accent) + off-white `#FAFAF9` (bg)
- Ink `#1C1917`, muted `#57534E`, line `#E7E5E4`
- Fonts: Space Grotesk (display) + Inter (body), loaded via Google Fonts in `index.html`
- Mobile-first (375px), 44px touch targets, scroll-reveal animations, marquee strip

## Sections (in order)
1. **Header** — sticky, teal promo strip, blur backdrop on scroll, search (desktop inline + mobile toggle), cart badge, mobile slide-in menu
2. **Hero** — animated `HeroPhone` SVG (Dynamic Island, amber flash-sale card, app grid, dock) w/ 2 rotating dashed rings + 3 floating chips, CTAs, 4 stats, marquee
3. **Brand grid** — 8 brands w/ inline SVG marks
4. **Products** — 12 phones, 6 filter chips (All/iPhone/Samsung/OnePlus/Flagship/Under ₹30K), header search filters too; MRP strike, % off, EMI/mo, ratings, Add + Buy Now
5. **Trade-In banner** — amber gradient; working estimator form (keyword-based value)
6. **Flash Sale** — live HH:MM:SS countdown to midnight, 4 deals w/ shimmer sold-bars, deal-price Add/Buy
7. **Why Us** — Genuine / 1yr Warranty / No-Cost EMI / Free Delivery
8. **Testimonials** — 4 Indian customers (Mumbai/Ahmedabad/Bengaluru/Pune)
9. **Stores + Contact** — 4 stores (Ahmedabad flagship, Mumbai, Bengaluru, Delhi) w/ Google Maps links; sticky contact form w/ toast
10. **Newsletter** — ₹1,000 off, confirm state
11. **Footer** — 3 link columns, address/phone/email, 5 social links (IG/FB/X/YT/WhatsApp), payment chips

## Key Files
- `src/App.jsx` — composition + cart/toast wiring
- `src/hooks.js` — `useCart` (localStorage persisted), `useToast`, `useReveal`, `useCountdownToMidnight`, `useBodyLock`
- `src/data.js` — products, brands, filters, flash deals, features, testimonials, stores, footer links, INR formatters
- `src/components/Header.jsx`, `Hero.jsx`, `Products.jsx` (+ `BrandGrid`, `ProductCard`, `Stars`), `Sections.jsx` (TradeIn/FlashSale/WhyUs/Testimonials/StoresContact/Newsletter), `Cart.jsx` (drawer + Toasts), `Footer.jsx`
- `src/PhoneArt.jsx` — 12 product SVGs + `HeroPhone`
- `src/BrandLogos.jsx`, `src/Icons.jsx` — inline SVG sets
- `src/index.css` — tokens, `.btn-*`, `.chip`, `.card`, `.input`, reveal/sheen/shimmer utilities
- `vite.config.js` — `base` from `VITE_BASE` env (sub-path for GitHub Pages, `/` elsewhere)
- `nixpacks.toml` — Railway config (Node 20, `npm install`, `serve -s dist`)

## Cart
- Drawer slides from right, qty 1–5, remove, subtotal / FREE delivery / savings / total, 12-mo EMI hint
- Checkout → success state + clears cart. "Buy Now" adds + opens drawer. Flash-sale items carry deal price.

## Deployment
- **Live:** https://faraztech47-byte.github.io/mobiverse-mobile-shop/
- **Repo:** https://github.com/faraztech47-byte/mobiverse-mobile-shop (main = source, gh-pages = built `dist`)
- Redeploy: `VITE_BASE=/mobiverse-mobile-shop/ npm run build && cp dist/index.html dist/404.html && touch dist/.nojekyll`, then force-push `dist` as the `gh-pages` branch (see Last Session).
- Railway: `nixpacks.toml` is ready — `railway init --name mobiverse && railway up && railway domain` once a valid token exists.

## Known Issues / TODO
- **Railway `RAILWAY_API_TOKEN` is rejected ("Not Authorized") by both CLI and GraphQL API as of 2026-12-01** — token appears revoked/expired. Needs a fresh account token.
- **Vercel account suspended** (billing) — `vercel --prod` fails with "account has been suspended".
- `GITHUB_TOKEN` lacks `workflow` scope → cannot push `.github/workflows`; hence manual gh-pages branch deploy.
- Trade-in estimator and forms are front-end only (no backend).

## Last Session (2026-12-01)
Built from scratch and deployed. Railway and Vercel both unavailable (dead token / suspended billing), so deployed to GitHub Pages via a `gh-pages` branch:
```
VITE_BASE=/mobiverse-mobile-shop/ npm run build && cp dist/index.html dist/404.html && touch dist/.nojekyll
cd dist && git init && git checkout -b gh-pages && git add -A && git commit -m deploy \
  && git push -f https://x-access-token:$GITHUB_TOKEN@github.com/faraztech47-byte/mobiverse-mobile-shop.git gh-pages && rm -rf .git
```
