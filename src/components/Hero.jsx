import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Code2, UserRound, Mail, FileText } from 'lucide-react';
import ModelViewer from './ModelViewer';

const Hero = () => {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 968);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax effect on scroll for hero section
      gsap.to(containerRef.current, {
        yPercent: 50,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15 + 0.5,
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1]
      }
    })
  };

  return (
    <section
      ref={containerRef}
      className="section container"
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <div className="hero-grid" style={{ width: '100%', zIndex: 10, display: 'grid', gap: '4rem', alignItems: 'center' }}>
        <div className="hero-text-content" style={{ textAlign: 'left', minWidth: 0 }}>
          <motion.p
            custom={1}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            style={{ color: 'var(--color-accent)', fontSize: '1.2rem', fontWeight: 600, marginBottom: '1rem', letterSpacing: '2px', textTransform: 'uppercase' }}
          >
            Hello, I'm
          </motion.p>

          <motion.h1
            ref={titleRef}
            custom={2}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)', marginBottom: '1rem', lineHeight: 1.1 }}
          >
            Satish <span className="gradient-text">Chandra</span>
          </motion.h1>

          <motion.h2
            custom={3}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', color: 'var(--color-text-muted)', marginBottom: '2rem' }}
          >
            Full Stack Developer
          </motion.h2>

          <motion.p
            custom={4}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            style={{ fontSize: '1.1rem', lineHeight: 1.6, color: '#cbd5e1', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}
          >
            Exploring the intersection of design and engineering through creative web experiences. I build scalable applications with modern technologies.
          </motion.p>

          <motion.div
            className="hero-socials"
            custom={5}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', justifyContent: 'flex-start', minWidth: 0 }}
          >
            <SocialLink href="https://github.com/Satish2004" icon={<Code2 />} label="GitHub" />
            <SocialLink href="https://www.linkedin.com/in/satish-chandra-9844b5250?utm_source=share_via&utm_content=profile&utm_medium=member_android" icon={<UserRound />} label="LinkedIn" />
            <SocialLink href="mailto:imsachandra@gmail.com" icon={<Mail />} label="Email" />
            <a href="#" className="glass-panel" style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem',
              borderRadius: '2rem', fontWeight: 500, color: '#fff', border: '1px solid rgba(255,255,255,0.1)',
              transition: 'all 0.3s ease'
            }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = 'rgba(139, 92, 246, 0.2)';
                e.currentTarget.style.borderColor = 'rgba(139, 92, 246, 0.5)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'var(--color-bg-secondary)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
              }}
            >
              <FileText size={18} />
              <span>Resume</span>
            </a>
          </motion.div>
        </div>

        <div className="hero-model-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            style={{ width: '100%', maxWidth: '500px' }}
          >
            <ModelViewer
              url="https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/main/2.0/ToyCar/glTF-Binary/ToyCar.glb"
              width="100%"
              height={isMobile ? "300px" : "400px"}
              modelXOffset={isMobile ? 0 : 0.5}
              modelYOffset={0}
              enableMouseParallax
              enableHoverRotation
              environmentPreset="forest"
              fadeIn={false}
              autoRotate={false}
              autoRotateSpeed={0.35}
            />
          </motion.div>
        </div>
      </div>

      <style>{`
      .hero-grid {
        grid-template-columns: 1.2fr 0.8fr;
      }
      @media (max-width: 968px) {
        .hero-grid {
          grid-template-columns: minmax(0, 1fr);
          text-align: center;
          margin-top: 4rem;
        }
        .hero-text-content {
          text-align: center !important;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .hero-socials {
          justify-content: center !important;
        }
      }
    `}</style>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
      >
        <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--color-text-muted)' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, var(--color-primary), transparent)' }}
        />
      </motion.div>
    </section>
  );
};

const SocialLink = ({ href, icon, label }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noreferrer"
    aria-label={label}
    whileHover={{ y: -5, scale: 1.1 }}
    whileTap={{ scale: 0.95 }}
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.03)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      color: '#e2e8f0',
      transition: 'all 0.3s ease'
    }}
    onMouseOver={(e) => {
      e.currentTarget.style.color = 'var(--color-accent)';
      e.currentTarget.style.borderColor = 'var(--color-accent)';
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.color = '#e2e8f0';
      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
    }}
  >
    {icon}
  </motion.a>
);

export default Hero;
