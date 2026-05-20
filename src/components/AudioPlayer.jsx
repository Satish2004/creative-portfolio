import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Volume1 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AudioPlayer = ({ autoPlay = false }) => {
  // Using a pleasant background ambient/lofi royalty-free track URL or fallback
  const audioUrl = "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3"; 
  
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [volume, setVolume] = useState(0.5);
  const [isHovered, setIsHovered] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    // Create audio element if not exists
    if (!audioRef.current) {
      audioRef.current = new Audio(audioUrl);
      audioRef.current.loop = true;
      audioRef.current.volume = volume;
    }

    // Handle autoplay with browser restrictions
    if (autoPlay && !hasInteracted) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          setIsPlaying(true);
        }).catch((e) => {
          if (e.name !== 'AbortError') {
            console.warn("Autoplay prevented by browser. Waiting for user interaction.", e);
          }
          setIsPlaying(false);
        });
      }
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [autoPlay, hasInteracted]);

  // Handle volume changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = () => {
    setHasInteracted(true);
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleVolumeChange = (e) => {
    setHasInteracted(true);
    setVolume(parseFloat(e.target.value));
    if (e.target.value > 0 && !isPlaying) {
      audioRef.current.play();
      setIsPlaying(true);
    } else if (e.target.value === '0') {
      setIsPlaying(false);
    }
  };

  const VolumeIcon = () => {
    if (!isPlaying || volume === 0) return <VolumeX size={isMobile ? 16 : 20} />;
    if (volume < 0.5) return <Volume1 size={isMobile ? 16 : 20} />;
    return <Volume2 size={isMobile ? 16 : 20} />;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.8 }}
      style={{
        position: 'fixed',
        bottom: isMobile ? '1rem' : '2rem',
        left: isMobile ? '1rem' : '2rem',
        zIndex: 9990,
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button
        onClick={togglePlay}
        style={{
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '50%',
          width: isMobile ? '40px' : '50px',
          height: isMobile ? '40px' : '50px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: isPlaying ? 'var(--color-primary)' : '#fff',
          boxShadow: isPlaying ? '0 0 15px rgba(139, 92, 246, 0.3)' : 'none',
          transition: 'all 0.3s ease'
        }}
        aria-label="Toggle Music"
      >
        <VolumeIcon />
      </button>

      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: '100px', opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            style={{
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(0,0,0,0.4)',
              padding: '0 10px',
              borderRadius: '20px',
              height: '30px'
            }}
          >
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.05" 
              value={volume}
              onChange={handleVolumeChange}
              style={{
                width: '100%',
                cursor: 'pointer',
                accentColor: 'var(--color-primary)'
              }}
              title="Volume Control"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AudioPlayer;
