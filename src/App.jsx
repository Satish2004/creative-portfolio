import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';

import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import StaggeredMenu from './components/StaggeredMenu';
import DesktopHeader from './components/DesktopHeader';
import AudioPlayer from './components/AudioPlayer';
import FishCanvas from './components/FishCanvas';

gsap.registerPlugin(ScrollTrigger);

const menuItems = [
  { label: 'Home', ariaLabel: 'Go to home page', link: '#top' },
  { label: 'Experience', ariaLabel: 'Learn about experience', link: '#experience' },
  { label: 'Projects', ariaLabel: 'View our projects', link: '#projects' },
  { label: 'Skills', ariaLabel: 'View technical skills', link: '#skills' },
  { label: 'Contact', ariaLabel: 'Get in touch', link: '#contact' }
];

const socialItems = [
  { label: 'GitHub', link: 'https://github.com/Satish2004' },
  { label: 'LinkedIn', link: 'https://www.linkedin.com/in/satish-chandra-9844b5250?utm_source=share_via&utm_content=profile&utm_medium=member_android' },
  { label: 'Email', link: 'mailto:imsachandra@gmail.com' }
];

function App() {
  const [loading, setLoading] = useState(true);
  const containerRef = useRef(null);

  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0, 0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <>
      <CustomCursor />
      
      {loading ? (
        <Preloader onComplete={() => setLoading(false)} />
      ) : (
        <>
          <FishCanvas />
          <div ref={containerRef} className="app-container" id="top">
          <AudioPlayer autoPlay={true} />
          <DesktopHeader items={menuItems} />
          <StaggeredMenu
            position="right"
            items={menuItems}
            socialItems={socialItems}
            displaySocials={true}
            displayItemNumbering={true}
            menuButtonColor="#ffffff"
            openMenuButtonColor="#ffffff"
            changeMenuColorOnOpen={true}
            colors={['#10101c', '#050508']}
            accentColor="var(--color-primary)"
          />
          {/* Animated Blob Background */}
          <div className="blob-bg">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="blob-svg blob-1">
              <path d="M47.7,-57.2C60.2,-44.6,67.6,-27.1,70.9,-8.8C74.3,9.6,73.6,28.8,63.1,43.3C52.6,57.7,32.3,67.5,10.6,71.2C-11.2,74.8,-34.3,72.4,-50.2,59.8C-66.2,47.2,-74.9,24.4,-75.1,1.5C-75.2,-21.3,-66.7,-44.1,-51,-56.9C-35.3,-69.6,-12.4,-72.4,3.2,-76.2C18.8,-80.1,35.3,-69.8,47.7,-57.2Z" transform="translate(100 100)" />
            </svg>
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="blob-svg blob-2">
              <path d="M38.8,-57.6C52.5,-45.6,67.4,-36.1,75.4,-21.5C83.5,-6.9,84.7,12.8,76.5,28.7C68.4,44.7,50.9,56.8,32.8,65.8C14.7,74.7,-4,80.4,-22.3,76.5C-40.6,72.5,-58.5,58.8,-69.5,41.4C-80.6,23.9,-84.9,2.6,-78.9,-15.5C-72.9,-33.6,-56.7,-48.5,-40.8,-59.8C-24.9,-71.2,-9.4,-78.9,3.7,-83.4C16.8,-88,33.5,-89.3,38.8,-57.6Z" transform="translate(100 100)" />
            </svg>
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="blob-svg blob-3">
              <path d="M49.2,-64.8C62.9,-54.6,72.6,-39.8,78.2,-23.1C83.9,-6.4,85.5,12.2,78.3,27.8C71.2,43.4,55.2,55.9,38.9,64.4C22.6,72.9,5.9,77.3,-10.8,75.8C-27.6,74.3,-44.5,66.8,-57.2,54.6C-69.8,42.4,-78.3,25.4,-79.8,7.9C-81.2,-9.5,-75.7,-27.5,-65.2,-41.7C-54.7,-55.9,-39.3,-66.3,-23.5,-71.5C-7.6,-76.7,8.7,-76.8,24.2,-72.1C39.7,-67.4,54.5,-57.8,49.2,-64.8Z" transform="translate(100 100)" />
            </svg>
          </div>

          <Hero />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </div>
        </>
      )}
    </>
  );
}

export default App;
