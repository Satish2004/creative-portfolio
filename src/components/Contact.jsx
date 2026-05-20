import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-elem',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section container" id="contact" style={{ paddingBottom: '2rem' }}>
      <div className="glass-panel contact-elem" style={{ padding: '4rem clamp(1rem, 5vw, 2rem)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>

        <div style={{
          position: 'absolute',
          top: '-50%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, var(--color-primary) 0%, transparent 60%)',
          opacity: 0.05,
          pointerEvents: 'none',
        }} />

        <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
          Let's <span className="gradient-text">Connect</span>
        </h2>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '3rem', maxWidth: '500px', margin: '0 auto 3rem auto' }}>
          Currently seeking new opportunities to build amazing digital experiences. My inbox is always open.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center' }}>
          <ContactItem icon={<Mail />} text="imsachandra@gmail.com" href="mailto:imsachandra@gmail.com" />
          <ContactItem icon={<Phone />} text="+91 9131582971" href="tel:+919131582971" />
          <ContactItem icon={<MapPin />} text="India" href="#" />
        </div>

        <motion.a
          href="mailto:imsachandra@gmail.com"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="contact-elem"
          style={{
            display: 'inline-block',
            marginTop: '3rem',
            padding: '1rem 2.5rem',
            background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
            color: '#fff',
            fontWeight: 600,
            borderRadius: '2rem',
            boxShadow: '0 10px 25px -5px rgba(139, 92, 246, 0.4)',
            transition: 'all 0.3s ease'
          }}
        >
          Say Hello
        </motion.a>
      </div>

      <footer className="contact-elem" style={{ marginTop: '4rem', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
        <p>© {new Date().getFullYear()} Satish Chandra. Creative Frontend and Full Stack Developer</p>
      </footer>
    </section>
  );
};

const ContactItem = ({ icon, text, href }) => (
  <a href={href} style={{
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    color: '#fff',
    fontSize: 'clamp(0.9rem, 4vw, 1.1rem)',
    transition: 'color 0.3s ease',
    wordBreak: 'break-all'
  }}
    onMouseOver={(e) => e.currentTarget.style.color = 'var(--color-accent)'}
    onMouseOut={(e) => e.currentTarget.style.color = '#fff'}
  >
    <div style={{
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.05)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--color-accent)'
    }}>
      {icon}
    </div>
    {text}
  </a>
);

export default Contact;
