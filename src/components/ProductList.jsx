import React from 'react';
import ProductCard from './Productcard';
import ScrollReveal from './ScrollReveal';

export default function ProductList({ products, addToCart }) {
  return (
    <section className="product-section">
      <ScrollReveal>
        <div className="section-header">
          <h2>Our Signature Bakes</h2>
          <p>Handcrafted every morning with wild yeast and organic grains.</p>
        </div>
      </ScrollReveal>

      <div className="product-grid">
        {products.map((item, index) => (
          <ScrollReveal key={item.id} delayClass={`delay-${(index % 3) + 1}`}>
            <ProductCard product={item} onAddToCart={addToCart} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}