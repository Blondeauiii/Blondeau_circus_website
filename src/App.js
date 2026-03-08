import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Galerie from './pages/Galerie';
import Projects from './pages/Projects';
import './App.css';

function App() {
  useEffect(() => {
    const $ = require('jquery');
    require('foundation-sites');
    $(document).foundation();
  }, []);

  return (
    <BrowserRouter>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/galerie" element={<Galerie />} />
          <Route path="/projets" element={<Projects />} />
        </Routes>
        <footer className="site-footer">
          <p>© {new Date().getFullYear()} Damien Blondeau. Tous droits réservés.</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
