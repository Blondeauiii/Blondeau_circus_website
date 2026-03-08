import React from 'react';
import { Link } from 'react-router-dom';
import galleryImages from '../Gallery';

function Galerie() {
  return (
    <main className="section page-galerie">
      <header className="galerie-header">
        <h1 className="page-title">Galerie</h1>
        <p className="page-subtitle">
          Découvrez nos photos et l'ambiance de nos spectacles.
        </p>
      </header>
      <div className="gallery-section">
        <div className="gallery-grid gallery-grid--page">
          {galleryImages.map(({ src, alt }, i) => (
            <figure key={i} className="gallery-item">
              <img src={src} alt={alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
      <p style={{ textAlign: 'center', marginTop: '2rem' }}>
        <Link to="/" className="site-logo">
          ← Retour à l'accueil
        </Link>
      </p>
    </main>
  );
}

export default Galerie;
