import React from 'react';
export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="image-wrapper">
        <img src={product.image} alt={product.title} />
      </div>
      <h3>{product.title}</h3>
      <p>{product.description}</p>
      <span className="product-price">${product.price.toFixed(2)}</span>
      <div className="product-card-actions">
        <button className="cta-btn-secondary" onClick={() => alert(`More about: ${product.title}`)}>Learn More</button>
        <button className="cta-btn-primary" onClick={() => onAddToCart(product)}>Add to Cart</button>
      </div>
    </div>
  );
}