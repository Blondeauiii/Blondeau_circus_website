import React from 'react';
import { Link } from 'react-router-dom';
import Accordion from '../components/Accordion';
import SocialLinks from '../components/SocialLinks';
import bannerImg from '../assets/banner.png';

function Home() {
  return (
    <>
      <section className="hero" id="accueil">
        <div className="hero-banner">
          <img
            src={bannerImg}
            alt="Damien Blondeau"
            className="hero-image"
          />
          <div className="hero-banner__bottom">
            <h1 className="hero-tagline">Welcome to my universe !</h1>
            <p className="hero-sub">Découvrez nos spectacles et notre univers.</p>
          </div>
        </div>
        <SocialLinks variant="banner" subtext="Retrouvez-nous sur les réseaux" />
      </section>

      <section className="section intro">
        <h2 className="section-title">À propos</h2>
        <p>
          Nous sommes une troupe de cirque contemporain. Notre univers mêle acrobatie,
          théâtre et poésie pour vous offrir des moments uniques en famille ou entre amis.
        </p>
        <p>
          Retrouvez-nous en tournée ou sous notre chapiteau pour des représentations
          qui raviront petits et grands.
        </p>
      </section>

      <section className="section gallery-preview">
        <h2 className="section-title">Galerie</h2>
        <p>
          Découvrez nos photos et l'ambiance de nos spectacles.
        </p>
        <Link to="/galerie" className="btn-gallery">
          Voir la galerie
        </Link>
      </section>

      <section className="section spectacles" id="spectacles">
        <h2 className="section-title">Spectacles</h2>
        <div className="accordion-wrapper">
          <Accordion />
        </div>
      </section>

      <section className="section contact" id="contact">
        <h2 className="section-title">Contact</h2>
        <p>
          Vous souhaitez nous contacter pour une représentation, un événement ou
          simplement en savoir plus ? Écrivez-nous ou suivez-nous sur les réseaux.
        </p>
        <SocialLinks />
      </section>
    </>
  );
}

export default Home;
