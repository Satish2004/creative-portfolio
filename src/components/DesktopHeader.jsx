import React, { useEffect, useState } from 'react';

const DesktopHeader = ({ items }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, link) => {
    if (link.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(link);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <header className="desktop-header" style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        padding: scrolled ? '1rem 2rem' : '1.5rem 2rem',
        background: scrolled ? 'rgba(10, 10, 15, 0.8)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid transparent',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9990,
        transition: 'all 0.3s ease'
      }}>
        <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {items.map((item, i) => (
            <a
              key={i}
              href={item.link}
              onClick={(e) => handleLinkClick(e, item.link)}
              aria-label={item.ariaLabel}
              style={{
                color: 'var(--color-text)',
                fontWeight: 500,
                fontSize: '0.95rem',
                textDecoration: 'none',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                transition: 'color 0.3s ease'
              }}
              onMouseOver={e => e.currentTarget.style.color = 'var(--color-primary)'}
              onMouseOut={e => e.currentTarget.style.color = 'var(--color-text)'}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <style>{`
        @media (max-width: 768px) {
          .desktop-header {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
};

export default DesktopHeader;
