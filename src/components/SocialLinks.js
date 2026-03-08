import React from 'react';

const links = [
  {
    href: 'mailto:contact@circus.example.com',
    label: 'Email',
    icon: null,
    external: false,
  },
  {
    href: 'https://facebook.com',
    label: 'Facebook',
    icon: `${process.env.PUBLIC_URL || ''}/icons/faceb_icon.jpg`,
    external: true,
  },
  {
    href: 'https://instagram.com',
    label: 'Instagram',
    icon: `${process.env.PUBLIC_URL || ''}/icons/insta_icon.png`,
    external: true,
  },
];

function SocialLinks({ variant, subtext = 'Suivez-nous' }) {
  if (variant === 'banner') {
    return (
      <div className="social-glassy-box">
        <div className="social-glassy-box__icons">
          {links.filter((l) => l.icon).map(({ href, label, icon, external }) => (
            <a
              key={label}
              href={href}
              className="social-glassy-box__btn"
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              aria-label={label}
            >
              <img src={icon} alt="" />
            </a>
          ))}
        </div>
        {subtext && <p className="social-glassy-box__subtext">{subtext}</p>}
      </div>
    );
  }

  return (
    <div className="social-buttons">
      {links.map(({ href, label, icon, external }) => (
        <a
          key={label}
          href={href}
          className="social-btn"
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          aria-label={label}
        >
          {icon && (
            <span className="social-btn__icon">
              <img src={icon} alt="" />
            </span>
          )}
          <span className="social-btn__label">{label}</span>
        </a>
      ))}
    </div>
  );
}

export default SocialLinks;
