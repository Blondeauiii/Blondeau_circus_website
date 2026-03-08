import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const links = [
    { to: '/', label: 'Accueil' },
    { to: '/galerie', label: 'Galerie' },
    { to: '/projets', label: 'Projets' },
    { to: isHome ? '#spectacles' : '/#spectacles', label: 'Spectacles', isAnchor: true },
    { to: isHome ? '#contact' : '/#contact', label: 'Contact', isAnchor: true },
  ];

  const handleClose = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="site-nav">
        <Link to="/" className="site-logo" onClick={handleClose}>
          Damien Blondeau
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-label="Menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {links.map((item) => {
            if (item.isAnchor) {
              return (
                <li key={item.label}>
                  <a href={item.to} onClick={handleClose}>
                    {item.label}
                  </a>
                </li>
              );
            }
            return (
              <li key={item.to}>
                <Link to={item.to} onClick={handleClose}>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
