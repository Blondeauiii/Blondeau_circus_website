import React from 'react';

const Accordion = () => {
  const spectacles = [
    {
      id: 'spectacle-1',
      title: 'Équinoxe',
      content: 'Un voyage entre terre et ciel. Acrobaties aériennes et portés sur fond de musique live. Tout public à partir de 6 ans.',
    },
    {
      id: 'spectacle-2',
      title: 'L’ombre du fil',
      content: 'Funambulisme et théâtre d’objets. Une fable poétique sur l’équilibre et le courage. Durée : 1h10.',
    },
  ];

  return (
    <ul className="accordion" data-accordion data-allow-all-closed="true">
      {spectacles.map(({ id, title, content }) => (
        <li key={id} className="accordion-item" data-accordion-item>
          <a href={`#${id}`} className="accordion-title">{title}</a>
          <div className="accordion-content" data-tab-content>
            <p>{content}</p>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default Accordion;
