import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, GraduationCap } from 'lucide-react';

const Experience = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current, 
        { opacity: 0, y: 50 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 80%",
          }
        }
      );

      itemsRef.current.forEach((item, index) => {
        gsap.fromTo(item,
          { opacity: 0, x: index % 2 === 0 ? -50 : 50 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const experiences = [
    {
      type: 'work',
      title: 'Full Stack Developer Intern',
      organization: 'Postulate Info Tech Pvt. Ltd.',
      date: 'Nov 2024 - Dec 2024 | Remote',
      details: [
        'Engineered responsive frontend architectures using React and Angular, optimizing UI components with Tailwind CSS and Material UI to ensure high performance.',
        'Developed scalable Node.js and Express RESTful APIs integrated with MongoDB, reducing backend latency for client-side requests.',
        'Implemented robust client-side validation and state management patterns to enhance reliability.'
      ]
    },
    {
      type: 'education',
      title: 'B.Tech in Computer Science Engineering',
      organization: 'Rungta College of Engineering and Technology',
      date: '2022 - 2026 | Bhilai, CG',
      details: ['CGPA: 8.3/10']
    },
    {
      type: 'education',
      title: 'Class XII & Class X',
      organization: 'GSC Model Convent School',
      date: '2019 - 2022 | Jaljalpur, CG',
      details: ['Class XII: 76.4%', 'Class X: 89.6%']
    }
  ];

  return (
    <section ref={sectionRef} className="section container" id="experience">
      <h2 ref={headingRef} style={{ fontSize: '3rem', marginBottom: '4rem', textAlign: 'center' }}>
        Journey & <span className="gradient-text">Experience</span>
      </h2>

      <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
        {/* Vertical Line */}
        <div className="timeline-line" style={{ 
          position: 'absolute', 
          left: '50%', 
          top: 0, 
          bottom: 0, 
          width: '2px', 
          background: 'linear-gradient(to bottom, var(--color-primary), var(--color-secondary), transparent)',
          transform: 'translateX(-50%)',
          opacity: 0.3
        }} />

        {experiences.map((exp, index) => (
          <div 
            key={index} 
            ref={el => itemsRef.current[index] = el}
            className="timeline-item"
            style={{ 
              display: 'flex', 
              justifyContent: index % 2 === 0 ? 'flex-start' : 'flex-end',
              paddingBottom: '3rem',
              position: 'relative',
              width: '100%'
            }}
          >
            {/* Center Icon */}
            <div className="timeline-icon" style={{
              position: 'absolute',
              left: '50%',
              top: '0',
              transform: 'translate(-50%, 0)',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'var(--color-bg)',
              border: `2px solid ${exp.type === 'work' ? 'var(--color-primary)' : 'var(--color-secondary)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: exp.type === 'work' ? 'var(--color-primary)' : 'var(--color-secondary)',
              zIndex: 2
            }}>
              {exp.type === 'work' ? <Briefcase size={18} /> : <GraduationCap size={18} />}
            </div>

            {/* Content Card */}
            <div className="glass-panel timeline-card" style={{ 
              width: 'calc(50% - 40px)', 
              padding: '2rem',
              position: 'relative'
            }}>
              <span style={{ 
                display: 'inline-block',
                padding: '0.25rem 0.75rem', 
                borderRadius: '1rem', 
                background: 'rgba(255,255,255,0.05)',
                fontSize: '0.8rem',
                color: 'var(--color-text-muted)',
                marginBottom: '1rem'
              }}>
                {exp.date}
              </span>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: '#fff' }}>{exp.title}</h3>
              <h4 style={{ fontSize: '1rem', color: 'var(--color-accent)', marginBottom: '1rem', fontWeight: 500 }}>{exp.organization}</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {exp.details.map((detail, i) => (
                  <li key={i} style={{ 
                    fontSize: '0.9rem', 
                    color: 'var(--color-text-muted)', 
                    lineHeight: 1.6,
                    position: 'relative',
                    paddingLeft: '1.25rem'
                  }}>
                    <span style={{ 
                      position: 'absolute', 
                      left: 0, 
                      top: '0.5rem', 
                      width: '6px', 
                      height: '6px', 
                      borderRadius: '50%', 
                      background: 'var(--color-primary)' 
                    }} />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      
      {/* Mobile override styles inline */}
      <style>{`
        @media (max-width: 768px) {
          .timeline-item {
            justify-content: flex-end !important;
          }
          .timeline-line {
            left: 20px !important;
          }
          .timeline-icon {
            left: 20px !important;
          }
          .timeline-card {
            width: calc(100% - 60px) !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Experience;
