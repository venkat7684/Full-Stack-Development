import React from 'react';
import { FaSearch, FaShoppingBag, FaDesktop, FaTabletAlt, FaMobileAlt } from 'react-icons/fa';

export default function Navbar({ viewMode, setViewMode, cartCount, onCartClick }) {
  return (
    <nav className="navbar">
      <div className="nav-container">

        <a href="#home" className="logo">BREADS BAKERY</a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="preview-switcher">
          <button className={`preview-btn ${viewMode === 'desktop' ? 'active' : ''}`} onClick={() => setViewMode('desktop')} title="Desktop view"><FaDesktop /></button>
          <button className={`preview-btn ${viewMode === 'tablet' ? 'active' : ''}`} onClick={() => setViewMode('tablet')} title="Tablet view"><FaTabletAlt /></button>
          <button className={`preview-btn ${viewMode === 'mobile' ? 'active' : ''}`} onClick={() => setViewMode('mobile')} title="Mobile view"><FaMobileAlt /></button>
        </div>

        <div className="nav-icons-group">
          <button className="icon-btn" aria-label="Search" onClick={() => alert('Search coming soon!')}>
            <FaSearch />
          </button>
          <button className="icon-btn cart-btn" aria-label="Cart" onClick={onCartClick}>
            <FaShoppingBag />
            {cartCount > 0 && <span className="cart-badge-count">{cartCount}</span>}
          </button>
        </div>

      </div>
    </nav>
  );
}
