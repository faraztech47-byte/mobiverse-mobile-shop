import { useCallback, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Products, { BrandGrid } from './components/Products.jsx'
import { TradeIn, FlashSale, WhyUs, Testimonials, StoresContact, Newsletter } from './components/Sections.jsx'
import CartDrawer, { Toasts } from './components/Cart.jsx'
import Footer from './components/Footer.jsx'
import { useCart, useToast, useReveal } from './hooks.js'

export default function App() {
  const cart = useCart()
  const { toasts, show } = useToast()
  const [cartOpen, setCartOpen] = useState(false)
  const [search, setSearch] = useState('')

  useReveal([search])

  const handleAdd = useCallback(
    (p, price) => {
      cart.add({ ...p, price: price ?? p.price })
      show(`${p.name} added to cart`)
    },
    [cart, show],
  )
  const handleBuy = useCallback(
    (p, price) => {
      cart.add({ ...p, price: price ?? p.price })
      setCartOpen(true)
    },
    [cart],
  )

  return (
    <>
      <Header cartCount={cart.count} onOpenCart={() => setCartOpen(true)} search={search} onSearch={setSearch} />
      <main>
        <Hero />
        <BrandGrid />
        <Products search={search} onAdd={handleAdd} onBuy={handleBuy} />
        <TradeIn />
        <FlashSale onAdd={handleAdd} onBuy={handleBuy} />
        <WhyUs />
        <Testimonials />
        <StoresContact onToast={show} />
        <Newsletter onToast={show} />
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} onToast={show} />
      <Toasts toasts={toasts} />
    </>
  )
}
