import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import IntroSplit from './components/IntroSplit';
import ProductList from './components/ProductList';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import './index.css';

const BAKERY_PRODUCTS = [
  { id: 1, title: "Signature Chocolate Babka", price: 12.99, description: "Our world-famous rich brioche dough swirled with deep chocolate.", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600" },
  { id: 2, title: "Handcrafted Sourdough", price: 9.49, description: "Naturally leavened and slow-fermented for 36 hours.", image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=600" },
  { id: 3, title: "Traditional Butter Croissant", price: 5.99, description: "Classic French-style pastry featuring premium layers of butter.", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600" }
];

export default function App() {
  const [viewMode, setViewMode] = useState('desktop');
  const [cart, setCart] = useState([]); // [{ id, title, price, image, qty }]
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const increaseQty = (id) => setCart(prev => prev.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i));

  const decreaseQty = (id) => setCart(prev => {
    const item = prev.find(i => i.id === id);
    if (item.qty === 1) return prev.filter(i => i.id !== id);
    return prev.map(i => i.id === id ? { ...i, qty: i.qty - 1 } : i);
  });

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="app-shell">
      <Navbar viewMode={viewMode} setViewMode={setViewMode} cartCount={cartCount} onCartClick={() => setCartOpen(true)} />

      <CartDrawer cart={cart} isOpen={cartOpen} onClose={() => setCartOpen(false)} onIncrease={increaseQty} onDecrease={decreaseQty} />

      <div className={`preview-frame preview-${viewMode}`}>
        <main>
          <Hero />
          <IntroSplit />
          <ProductList products={BAKERY_PRODUCTS} addToCart={addToCart} />
        </main>

        <section className="cta-banner">
          <div className="cta-banner-inner">
            <div className="cta-banner-text">
              <h2>Fresh Baked Every Morning</h2>
              <p>Order online for same-day pickup at either of our NYC locations.</p>
            </div>
            <div className="cta-banner-actions">
              <button className="cta-banner-btn primary" onClick={() => alert('Order Online — coming soon!')}>Order Now</button>
              <button className="cta-banner-btn secondary" onClick={() => (window.location.hash = '#menu')}>View Full Menu</button>
              <button className="cta-banner-btn ghost" onClick={() => alert('Find us on Google Maps!')}>Find a Location</button>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
