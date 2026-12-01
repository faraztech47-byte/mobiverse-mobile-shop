import { footerLinks } from '../data.js'
import { Logo } from './Header.jsx'
import { InstagramIcon, FacebookIcon, XSocialIcon, YoutubeIcon, WhatsappIcon, PinIcon, PhoneIcon, MailIcon } from '../Icons.jsx'

const socials = [
  { label: 'Instagram', Icon: InstagramIcon, href: 'https://instagram.com' },
  { label: 'Facebook', Icon: FacebookIcon, href: 'https://facebook.com' },
  { label: 'X', Icon: XSocialIcon, href: 'https://x.com' },
  { label: 'YouTube', Icon: YoutubeIcon, href: 'https://youtube.com' },
  { label: 'WhatsApp', Icon: WhatsappIcon, href: 'https://wa.me/919825000123' },
]

const payments = ['UPI', 'Visa', 'Mastercard', 'RuPay', 'EMI', 'COD']

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted">
            MobiVerse is India's trusted multi-brand smartphone retailer since 2016. Latest phones, best prices, and
            after-sales support that actually answers.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-muted">
            <li className="flex items-center gap-2"><PinIcon className="h-4 w-4 text-teal" /> CG Road, Navrangpura, Ahmedabad 380009</li>
            <li className="flex items-center gap-2"><PhoneIcon className="h-4 w-4 text-teal" /> <a href="tel:+917940001234" className="hover:text-teal">+91 79 4000 1234</a></li>
            <li className="flex items-center gap-2"><MailIcon className="h-4 w-4 text-teal" /> <a href="mailto:hello@mobiverse.in" className="hover:text-teal">hello@mobiverse.in</a></li>
          </ul>
          <div className="mt-5 flex gap-2">
            {socials.map(({ label, Icon, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-xl border border-line text-muted transition-colors hover:border-teal hover:bg-teal hover:text-white"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink">{title}</h3>
            <ul className="mt-4 space-y-2.5">
              {links.map((l) => (
                <li key={l}>
                  <a href="#phones" className="text-sm text-muted hover:text-teal">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} MobiVerse Retail Pvt. Ltd. All rights reserved. GSTIN 24AAACM1234F1Z5</p>
          <div className="flex flex-wrap justify-center gap-1.5">
            {payments.map((p) => (
              <span key={p} className="rounded-md border border-line bg-cream px-2 py-1 font-semibold">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
