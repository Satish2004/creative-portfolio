import React, { useState, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles, Text, Stars } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import gsap from 'gsap';
import * as THREE from 'three';

const EnergyCore = ({ position, scale = 1, onClick, isActivated, color }) => {
  const meshRef = useRef();
  const materialRef = useRef();
  const auraRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Rotation physics
      meshRef.current.rotation.y += delta * (isActivated ? 3 : 0.5);
      meshRef.current.rotation.x += delta * (isActivated ? 2 : 0.2);
      
      // Idle pulsing using sine wave
      if (!isActivated) {
        const scale = 1 + Math.sin(state.clock.elapsedTime * 3 + position[0]) * 0.05;
        meshRef.current.scale.set(scale, scale, scale);
      }
    }
    
    if (isActivated && materialRef.current) {
      // Smoothly transition emissive intensity up to super bright
      materialRef.current.emissiveIntensity = THREE.MathUtils.lerp(materialRef.current.emissiveIntensity, 4, 0.1);
    }
  });

  const handlePointerDown = (e) => {
    e.stopPropagation();
    if (!isActivated) {
      // Impact animation
      gsap.to(meshRef.current.scale, {
        x: 1.5, y: 1.5, z: 1.5,
        duration: 0.8,
        ease: "elastic.out(1, 0.3)"
      });
      onClick();
    }
  };

  const handlePointerOver = () => {
    if (!isActivated) document.body.style.cursor = 'crosshair';
  };
  
  const handlePointerOut = () => {
    document.body.style.cursor = 'auto';
  };

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={isActivated ? 0.2 : 2}>
      <group position={position} scale={scale}>
        {/* Core Geometry */}
        <mesh 
          ref={meshRef} 
          onClick={handlePointerDown}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
        >
          {/* Icosahedron gives a great sci-fi crystal look */}
          <icosahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial 
            ref={materialRef}
            color={isActivated ? '#ffffff' : color}
            emissive={isActivated ? color : '#1a1a1a'}
            emissiveIntensity={isActivated ? 0 : 0.5}
            roughness={0.2}
            metalness={0.9}
            wireframe={!isActivated} // Wireframe until activated
          />
        </mesh>
        
        {/* Aura Ring */}
        {isActivated && (
          <mesh ref={auraRef} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.8, 0.02, 16, 100]} />
            <meshBasicMaterial color={color} transparent opacity={0.6} />
          </mesh>
        )}

        {/* Energy Particles */}
        {isActivated && (
          <Sparkles count={40} scale={3} size={3} speed={0.8} opacity={0.8} color={color} />
        )}
      </group>
    </Float>
  );
};

const CinematicScene = ({ onAllActivated }) => {
  const [activated, setActivated] = useState([false, false, false]);
  const { camera, viewport } = useThree();
  const flashRef = useRef();

  const isMobile = viewport.width < 6;
  const spread = isMobile ? viewport.width * 0.25 : 3;
  const coreScale = isMobile ? 0.7 : 1;
  const textScale = isMobile ? 0.6 : 1;

  const handleActivate = (index) => {
    const newActivated = [...activated];
    newActivated[index] = true;
    setActivated(newActivated);

    // Dynamic camera impact bump
    gsap.to(camera.position, {
      z: camera.position.z - 0.5,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: "power2.out"
    });

    if (newActivated.every(v => v)) {
      document.body.style.cursor = 'auto';
      // Cinematic transition sequence
      setTimeout(() => {
        // Massive flash bang expansion
        gsap.to(flashRef.current.scale, {
          x: 50, y: 50, z: 50,
          duration: 1.5,
          ease: "power3.in"
        });
        
        gsap.to(flashRef.current.material, {
          opacity: 1,
          duration: 1.5,
          ease: "power3.in",
          onComplete: () => {
            onAllActivated();
          }
        });
      }, 1000); // Dramatic pause before boot
    }
  };

  const activeCount = activated.filter(v => v).length;

  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 10]} intensity={2} />
      <pointLight position={[0, 0, 0]} intensity={1} color="#8b5cf6" />

      {/* The 3 Energy Cores */}
      <EnergyCore position={[-spread, isMobile ? 1.5 : 1, 0]} scale={coreScale} color="#06b6d4" isActivated={activated[0]} onClick={() => handleActivate(0)} />
      <EnergyCore position={[0, isMobile ? 0 : -1.5, 1]} scale={coreScale} color="#ec4899" isActivated={activated[1]} onClick={() => handleActivate(1)} />
      <EnergyCore position={[spread, isMobile ? -1.5 : 1, 0]} scale={coreScale} color="#8b5cf6" isActivated={activated[2]} onClick={() => handleActivate(2)} />

      {/* Deep Space / Metaverse Environment */}
      <Stars radius={50} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
      <Sparkles count={200} scale={20} size={1} speed={0.2} opacity={0.15} color="#ffffff" />

      {/* Futuristic HUD Text */}
      <Text
        position={[0, isMobile ? 3.5 : 3, -2]}
        fontSize={0.4 * textScale}
        maxWidth={viewport.width * 0.9}
        textAlign="center"
        color={activeCount === 3 ? "#10b981" : "#e2e8f0"}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.2}
      >
        {activeCount === 3 ? "SYSTEM BOOT SEQUENCE INITIATED..." : `INITIALIZE SYSTEM: ${activeCount} / 3`}
      </Text>

      <Text
        position={[0, isMobile ? 2.9 : 2.4, -2]}
        fontSize={0.2 * textScale}
        maxWidth={viewport.width * 0.9}
        textAlign="center"
        color="#94a3b8"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.1}
      >
        CLICK NODES TO RESTORE POWER
      </Text>

      {/* Transition Flash Sphere */}
      <mesh ref={flashRef} position={[0, 0, 0]} scale={0.1}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0} depthTest={false} side={THREE.BackSide} />
      </mesh>

      {/* AAA Postprocessing Pipeline */}
      <EffectComposer disableNormalPass>
        <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={1.5} mipmapBlur />
        <ChromaticAberration 
          blendFunction={BlendFunction.NORMAL}
          offset={[0.002, 0.002]} 
        />
        <Vignette eskil={false} offset={0.1} darkness={1.1} />
      </EffectComposer>
    </>
  );
};

const Preloader = ({ onComplete }) => {
  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0,
      width: '100vw', height: '100vh',
      backgroundColor: '#020617', // Deep space void
      zIndex: 99999,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <Canvas 
        camera={{ position: [0, 0, 8], fov: 60 }} 
        gl={{ antialias: false, powerPreference: "high-performance" }} // Optimized for postprocessing
      >
        <React.Suspense fallback={null}>
          <CinematicScene onAllActivated={onComplete} />
        </React.Suspense>
      </Canvas>
      
      {/* Cyberpunk scanlines overlay */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, width: '100%', height: '100%',
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)',
        pointerEvents: 'none',
        zIndex: 10
      }} />
    </div>
  );
};

export default Preloader;
