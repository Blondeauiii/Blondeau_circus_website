import React from 'react';
import { Link } from 'react-router-dom';

const creations = [
  {
    id: 'pdt',
    title: 'Prise de tête',
    description: 'Un monde sans aucun sens',
  },
  {
    id: 'ombre-du-fil',
    title: "L'ombre du fil",
    description: 'Funambulisme et théâtre d\'objets. Une fable poétique sur l\'équilibre et le courage. Durée : 1h10.',
  },
];

function Projects() {
  return (
    <main className="section page-projects">
      <header className="projects-header">
        <h1 className="page-title">Projets & créations</h1>
        <p className="page-subtitle">
          Découvrez nos différentes créations et spectacles.
        </p>
      </header>
      <div className="projects-grid">
        {creations.map(({ id, title, description }) => (
          <article key={id} className="project-card">
            <h2 className="project-card__title">{title}</h2>
            <p className="project-card__description">{description}</p>
          </article>
        ))}
      </div>
      <p className="projects-back">
        <Link to="/" className="site-logo">
          ← Retour à l'accueil
        </Link>
      </p>
    </main>
  );
}

export default Projects;
