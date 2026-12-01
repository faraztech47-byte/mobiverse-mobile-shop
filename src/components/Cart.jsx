import { useState } from 'react'
import { formatINR } from '../data.js'
import { phoneArtMap } from '../PhoneArt.jsx'
import { CloseIcon, PlusIcon, MinusIcon, TrashIcon, CartIcon, CheckIcon, ShieldIcon } from '../Icons.jsx'
import { useBodyLock } from '../hooks.js'

export default function CartDrawer({ open, onClose, cart, onToast }) {
  useBodyLock(open)
  const [ordered, setOrdered] = useState(false)
  const delivery = 0
  const total = cart.subtotal + delivery

  const checkout = () => {
    setOrdered(true)
    onToast('Order placed! Confirmation sent via SMS.', 'amber')
    cart.clear()
    setTimeout(() => {
      setOrdered(false)
      onClose()
    }, 2200)
  }

  return (
    <div className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      <div
        className={`absolute inset-0 bg-ink/50 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-label="Shopping cart"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-5">
          <h2 className="font-display text-lg font-bold">
            Your Cart <span className="text-sm font-medium text-muted">({cart.count})</span>
          </h2>
          <button onClick={onClose} className="grid h-11 w-11 place-items-center rounded-xl hover:bg-teal-50" aria-label="Close cart">
            <CloseIcon />
          </button>
        </div>

        {ordered ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center animate-fade-up">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-teal text-white"><CheckIcon className="h-8 w-8" /></span>
            <h3 className="font-display text-2xl font-bold">Order placed!</h3>
            <p className="text-muted">Thanks for shopping with MobiVerse. Your phone ships today.</p>
          </div>
        ) : cart.items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-teal-50 text-teal"><CartIcon className="h-8 w-8" /></span>
            <h3 className="font-display text-xl font-bold">Your cart is empty</h3>
            <p className="text-sm text-muted">Add a phone and it'll show up here.</p>
            <button onClick={onClose} className="btn-teal mt-2">Browse phones</button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
              {cart.items.map((it) => {
                const Art = phoneArtMap[it.art]
                return (
                  <li key={it.id} className="flex gap-3 py-4">
                    <div className="h-24 w-16 shrink-0 rounded-xl bg-teal-50 p-1">{Art && <Art />}</div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="truncate font-display font-bold">{it.name}</h3>
                          <p className="truncate text-xs text-muted">{it.specs}</p>
                        </div>
                        <button onClick={() => cart.remove(it.id)} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-muted hover:bg-red-50 hover:text-red-600" aria-label={`Remove ${it.name}`}>
                          <TrashIcon />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="inline-flex items-center rounded-xl border border-line">
                          <button onClick={() => cart.setQty(it.id, it.qty - 1)} className="grid h-10 w-10 place-items-center hover:bg-teal-50" aria-label="Decrease quantity"><MinusIcon /></button>
                          <span className="w-8 text-center text-sm font-semibold tabular-nums">{it.qty}</span>
                          <button onClick={() => cart.setQty(it.id, it.qty + 1)} className="grid h-10 w-10 place-items-center hover:bg-teal-50" aria-label="Increase quantity"><PlusIcon /></button>
                        </div>
                        <div className="text-right">
                          <p className="font-display font-bold">{formatINR(it.price * it.qty)}</p>
                          <p className="text-[11px] text-muted line-through">{formatINR(it.mrp * it.qty)}</p>
                        </div>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>

            <div className="border-t border-line bg-cream p-5">
              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd className="font-medium">{formatINR(cart.subtotal)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted">Delivery</dt><dd className="font-medium text-teal">FREE</dd></div>
                <div className="flex justify-between text-teal"><dt>You save</dt><dd className="font-semibold">{formatINR(cart.savings)}</dd></div>
                <div className="flex justify-between border-t border-line pt-2 font-display text-lg font-bold"><dt>Total</dt><dd>{formatINR(total)}</dd></div>
              </dl>
              <p className="mt-2 text-xs text-muted">
                or <span className="font-semibold text-ink">{formatINR(Math.round(total / 12))}/mo</span> with 12-month no-cost EMI
              </p>
              <button onClick={checkout} className="btn-amber mt-4 w-full text-base">Checkout · {formatINR(total)}</button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted">
                <ShieldIcon className="h-4 w-4 text-teal" /> Secure checkout · UPI, Cards, EMI, COD
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

export function Toasts({ toasts }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex flex-col items-center gap-2 px-4" aria-live="polite">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`animate-toast-in flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold shadow-soft ${
            t.variant === 'amber' ? 'bg-amber text-ink' : 'bg-teal text-white'
          }`}
        >
          <CheckIcon className="h-4 w-4" /> {t.text}
        </div>
      ))}
    </div>
  )
}
