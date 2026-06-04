import React, { useEffect, useState } from 'react';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  
  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <header className="hero-container">
      <div 
        className="hero-content"
        style={{
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 1s ease, transform 1s cubic-bezier(0.25, 1, 0.5, 1)'
        }}
      >
        <h1>BREADS BAKERY NYC</h1>
        <p>Freshly baked artisan breads, pastries, and world-famous babka made daily in the heart of New York City.</p>
        <button className="btn-primary">View Daily Menu</button>
      </div>
    </header>
  );
}