import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';

const Skills = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);

  const categories = [
    {
      title: "Languages",
      skills: ["Java", "Python", "C", "C++", "JavaScript (ES6+)"]
    },
    {
      title: "Frontend",
      skills: ["React.js", "Three.js", "GSAP", "Tailwind CSS", "Material UI", "Redux"]
    },
    {
      title: "Backend & Database",
      skills: ["Node.js", "Express.js", "RESTful APIs", "MongoDB Atlas", "MySQL"]
    },
    {
      title: "Engineering Core",
      skills: ["Data Structures & Algorithms (DSA)", "Operating Systems", "DBMS", "Computer Networks"]
    },
    {
      title: "Cloud & Tools",
      skills: ["AWS", "Azure", "Git", "GitHub", "Postman", "Cloudinary"]
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 80%",
          }
        }
      );

      const skillTags = gsap.utils.toArray('.skill-tag');
      gsap.fromTo(skillTags,
        { opacity: 0, scale: 0.8, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.05,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section container" id="skills">
      <h2 ref={headingRef} style={{ fontSize: '3rem', marginBottom: '4rem', textAlign: 'center' }}>
        Technical <span className="gradient-text">Arsenal</span>
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', maxWidth: '900px', margin: '0,0,10,11' }}>
        {categories.map((category, idx) => (
          <div key={idx}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: '#fff', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
              {category.title}
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              {category.skills.map((skill, i) => (
                <motion.div
                  key={i}
                  className="skill-tag"
                  whileHover={{ scale: 1.05, y: -5 }}
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    padding: 'clamp(0.5rem, 2vw, 0.75rem) clamp(1rem, 3vw, 1.5rem)',
                    borderRadius: '2rem',
                    color: 'var(--color-text)',
                    fontSize: 'clamp(0.85rem, 3vw, 1rem)',
                    fontWeight: 500,
                    backdropFilter: 'blur(10px)',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    cursor: 'default'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-accent)';
                    e.currentTarget.style.color = '#fff';
                    e.currentTarget.style.background = 'rgba(6, 182, 212, 0.1)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.color = 'var(--color-text)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                  }}
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
