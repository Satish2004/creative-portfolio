import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';

const StaggeredMenu = ({
  position = 'right',
  items = [],
  socialItems = [],
  displaySocials = true,
  displayItemNumbering = true,
  menuButtonColor = '#ffffff',
  openMenuButtonColor = '#ffffff',
  changeMenuColorOnOpen = true,
  colors = ['#0a0a0f', '#10101c'],
  accentColor = '#8b5cf6',
  onMenuOpen,
  onMenuClose
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const bgRef = useRef(null);
  const navItemsRef = useRef([]);
  const socialItemsRef = useRef([]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    if (!isOpen && onMenuOpen) onMenuOpen();
    if (isOpen && onMenuClose) onMenuClose();
  };

  useEffect(() => {
    // Hide menu initially
    gsap.set(menuRef.current, { xPercent: position === 'right' ? 100 : -100 });
    gsap.set(bgRef.current, { opacity: 0, pointerEvents: 'none' });
  }, [position]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const tl = gsap.timeline();
      
      tl.to(bgRef.current, {
        opacity: 1,
        pointerEvents: 'auto',
        duration: 0.3,
        ease: 'power2.out'
      })
      .to(menuRef.current, {
        xPercent: 0,
        duration: 0.6,
        ease: 'expo.out'
      }, "<")
      .fromTo(navItemsRef.current, 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: 'back.out(1.5)' },
        "-=0.3"
      );

      if (displaySocials && socialItemsRef.current.length > 0) {
        tl.fromTo(socialItemsRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.3, stagger: 0.05, ease: 'power2.out' },
          "-=0.2"
        );
      }
    } else {
      document.body.style.overflow = '';
      const tl = gsap.timeline();
      
      tl.to(menuRef.current, {
        xPercent: position === 'right' ? 100 : -100,
        duration: 0.5,
        ease: 'power3.in'
      })
      .to(bgRef.current, {
        opacity: 0,
        pointerEvents: 'none',
        duration: 0.3,
        ease: 'power2.in'
      }, "-=0.2");
    }
  }, [isOpen, position, displaySocials]);

  const handleLinkClick = (e, link) => {
    if (link.startsWith('#')) {
      e.preventDefault();
      toggleMenu();
      setTimeout(() => {
        const element = document.querySelector(link);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 500);
    }
  };

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <>
      <button
        className="mobile-menu-btn"
        onClick={toggleMenu}
        style={{
          position: 'fixed',
          top: isMobile ? '1rem' : '2rem',
          right: position === 'right' ? (isMobile ? '1rem' : '2rem') : 'auto',
          left: position === 'left' ? (isMobile ? '1rem' : '2rem') : 'auto',
          zIndex: 10000,
          background: isOpen && changeMenuColorOnOpen ? 'transparent' : 'rgba(255, 255, 255, 0.05)',
          border: isOpen && changeMenuColorOnOpen ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
          backdropFilter: isOpen ? 'none' : 'blur(10px)',
          width: isMobile ? '40px' : '50px',
          height: isMobile ? '40px' : '50px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: isOpen ? openMenuButtonColor : menuButtonColor,
          transition: 'all 0.3s ease'
        }}
        aria-label="Toggle Menu"
      >
        {isOpen ? <X size={isMobile ? 20 : 24} /> : <Menu size={isMobile ? 20 : 24} />}
      </button>

      {/* Overlay Background */}
      <div 
        ref={bgRef}
        onClick={toggleMenu}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0, 0, 0, 0.6)',
          backdropFilter: 'blur(5px)',
          zIndex: 9998
        }}
      />

      {/* Menu Panel */}
      <nav
        ref={menuRef}
        style={{
          position: 'fixed',
          top: 0,
          right: position === 'right' ? 0 : 'auto',
          left: position === 'left' ? 0 : 'auto',
          width: '100%',
          maxWidth: '400px',
          height: '100vh',
          background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`,
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          padding: '6rem 3rem 3rem 3rem',
          boxShadow: position === 'right' ? '-10px 0 30px rgba(0,0,0,0.5)' : '10px 0 30px rgba(0,0,0,0.5)',
          overflowY: 'auto'
        }}
      >
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {items.map((item, i) => (
            <a
              key={i}
              href={item.link}
              onClick={(e) => handleLinkClick(e, item.link)}
              aria-label={item.ariaLabel}
              ref={el => navItemsRef.current[i] = el}
              style={{
                fontSize: '2rem',
                fontWeight: 700,
                color: '#fff',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                transition: 'color 0.3s ease'
              }}
              onMouseOver={e => e.currentTarget.style.color = accentColor}
              onMouseOut={e => e.currentTarget.style.color = '#fff'}
            >
              {displayItemNumbering && (
                <span style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.3)', fontWeight: 400 }}>
                  0{i + 1}
                </span>
              )}
              {item.label}
            </a>
          ))}
        </div>

        {displaySocials && (
          <div style={{ marginTop: 'auto', paddingTop: '3rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <h4 style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
              Connect
            </h4>
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
              {socialItems.map((social, i) => (
                <a
                  key={i}
                  href={social.link}
                  target="_blank"
                  rel="noreferrer"
                  ref={el => socialItemsRef.current[i] = el}
                  style={{
                    color: '#fff',
                    fontSize: '1rem',
                    textDecoration: 'none',
                    transition: 'color 0.3s ease'
                  }}
                  onMouseOver={e => e.currentTarget.style.color = accentColor}
                  onMouseOut={e => e.currentTarget.style.color = '#fff'}
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
      
      <style>{`
        @media (min-width: 769px) {
          .mobile-menu-btn {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
};

export default StaggeredMenu;
