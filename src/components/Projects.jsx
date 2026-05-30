import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ExternalLink, Code2, Folder } from 'lucide-react';
import { motion } from 'framer-motion';

const Projects = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const projects = [
    {
      title: 'ClassSync: Smart Teacher Management System',
      date: 'Jan 2025',
      tech: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT', 'Chart.js'],
      description: 'Automated complex administrative workflows including leave management and real-time substitute allocation. Designed role-based access control (RBAC) dashboards with JWT authentication and visualized operational data.',
      type: 'Full Stack',
      github: 'https://classsync-smart-teacher-management.vercel.app/',
      live: '#'
    },
    {
      title: 'Tripify: AI-Powered Travel Planner',
      date: 'Personal Project',
      tech: ['React (Vite)', 'Firebase', 'Google APIs', 'Gemini/ChatGPT'],
      description: 'Developed a dynamic travel planning engine by integrating LLM APIs (Gemini/ChatGPT) to generate personalized itineraries. Leveraged Firebase for real-time data persistence and Google APIs for mapping.',
      type: 'AI Integration',
      github: 'https://tripify-ubfb.vercel.app/',
      live: '#'
    },
    {
      title: 'MTRN (Multifaceted Technical Resource Network)',
      date: 'Academic Project',
      tech: ['Node.js (MVC)', 'Express', 'EJS', 'MongoDB', 'Cloudinary'],
      description: 'Built a peer-to-peer marketplace utilizing MVC architecture to ensure code scalability and maintainability. Managed cloud-based image storage via Cloudinary and implemented local area filtering.',
      type: 'Backend Focus',
      github: 'https://wonderlustbysatish.onrender.com/',
      live: '#'
    },
    {
      title: 'The-Eternal-Chronicle-Mahabharat',
      date: 'Personal Project',
      tech: ['React.js', 'Three.js', 'TailwindCSS'],
      description: 'Website for reading chapters of Shreemad Bhagavad Geeta with voice summaries and an immersive 3D book model.',
      type: '3D Web Experience',
      github: 'https://the-eternal-chronicle-mahabharat.netlify.app/',
      live: '#'
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        gsap.fromTo(card,
          { opacity: 0, y: 100, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section container" id="projects">
      <h2 style={{ fontSize: '3rem', marginBottom: '4rem', textAlign: 'center' }}>
        Featured <span className="gradient-text">Projects</span>
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '2rem'
      }}>
        {projects.map((project, index) => (
          <motion.div
            key={index}
            ref={el => cardsRef.current[index] = el}
            className="glass-panel"
            whileHover={{ y: -10 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            style={{
              padding: '2.5rem',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Background Blob for card */}
            <div style={{
              position: 'absolute',
              top: '-20px',
              right: '-20px',
              width: '100px',
              height: '100px',
              background: `radial-gradient(circle, ${index % 2 === 0 ? 'var(--color-primary)' : 'var(--color-secondary)'} 0%, transparent 70%)`,
              opacity: 0.1,
              filter: 'blur(20px)',
              borderRadius: '50%'
            }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <Folder size={40} color="var(--color-accent)" strokeWidth={1} />
              <div style={{ display: 'flex', gap: '1rem' }}>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-text-muted)', transition: 'color 0.3s ease' }} onMouseOver={e => e.currentTarget.style.color = '#fff'} onMouseOut={e => e.currentTarget.style.color = 'var(--color-text-muted)'}>
                    <Code2 size={20} />
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-text-muted)', transition: 'color 0.3s ease' }} onMouseOver={e => e.currentTarget.style.color = '#fff'} onMouseOut={e => e.currentTarget.style.color = 'var(--color-text-muted)'}>
                    <ExternalLink size={20} />
                  </a>
                )}
              </div>
            </div>

            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#fff' }}>{project.title}</h3>

            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: 1.6, flexGrow: 1, marginBottom: '2rem' }}>
              {project.description}
            </p>

            <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: 'auto' }}>
              {project.tech.map((t, i) => (
                <li key={i} style={{
                  fontSize: '0.8rem',
                  fontFamily: 'var(--font-body)',
                  color: 'var(--color-primary)',
                  background: 'rgba(139, 92, 246, 0.1)',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '1rem'
                }}>
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
