import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF, useAnimations, Environment, Sparkles } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

const Bubbles = () => {
  return (
    <Sparkles
      count={150}
      scale={25}
      size={2}
      speed={0.4}
      opacity={0.3}
      color="#a5f3fc" // underwater cyan glow
      position={[0, 0, -5]}
      noise={0.1}
    />
  );
};

const FishModel = () => {
  const group = useRef();
  const fishRef = useRef();

  // Note: Model should be placed in /public/models/fish.glb
  const { scene, animations } = useGLTF('/models/ulysses_butterfly.glb');
  const { actions } = useAnimations(animations, fishRef);
  const { viewport } = useThree();

  const [randomOffsets] = useState(() => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    z: Math.random() * 100,
    rx: Math.random() * 100,
    ry: Math.random() * 100,
    rz: Math.random() * 100
  }));

  const prevPosition = useRef(new THREE.Vector3());
  const velocity = useRef(new THREE.Vector3());

  useEffect(() => {
    // Play swimming animations if the model has them
    if (actions && Object.keys(actions).length > 0) {
      const actionName = Object.keys(actions)[0];
      actions[actionName].play();
    }
  }, [actions]);

  useEffect(() => {
    if (!group.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
      }
    });

    // Start offscreen to the right
    gsap.set(group.current.position, { x: viewport.width / 2 + 3, y: viewport.height / 2, z: -5 });
    gsap.set(group.current.rotation, { x: 0, y: -Math.PI / 1.5, z: 0 });

    // Swim in and glide
    tl.to(group.current.position, {
      x: -viewport.width / 4,
      y: viewport.height / 4,
      z: 2,
      ease: "power1.inOut",
      duration: 1
    }, 0)
      .to(group.current.rotation, {
        x: 0.1,
        y: -Math.PI / 4,
        z: 0.1,
        ease: "power1.inOut",
        duration: 1
      }, 0)

      // Dive into deep water (z-axis parallax)
      .to(group.current.position, {
        x: viewport.width / 3,
        y: 0,
        z: -10,
        ease: "power2.inOut",
        duration: 1.5
      })
      .to(group.current.rotation, {
        x: -0.3,
        y: Math.PI / 1.5,
        z: -0.2,
        ease: "power2.inOut",
        duration: 1.5
      }, "<")

      // Swim close to camera (immersive depth)
      .to(group.current.position, {
        x: 0,
        y: -viewport.height / 4,
        z: 6,
        ease: "sine.inOut",
        duration: 1.2
      })
      .to(group.current.rotation, {
        x: 0.2,
        y: -Math.PI / 2,
        z: 0.2,
        ease: "sine.inOut",
        duration: 1.2
      }, "<")

      // Exit into darkness
      .to(group.current.position, {
        x: -viewport.width / 2 - 3,
        y: -viewport.height / 2,
        z: -2,
        ease: "power1.inOut",
        duration: 1
      })
      .to(group.current.rotation, {
        x: 0,
        y: -Math.PI / 1.2,
        z: 0,
        ease: "power1.inOut",
        duration: 1
      }, "<");

    return () => tl.kill();
  }, [viewport]);

  useFrame((state, delta) => {
    if (!fishRef.current || !group.current) return;

    const time = state.clock.elapsedTime;

    // Organic underwater drifting (smooth sine waves)
    const wanderX = Math.sin(time * 0.3 + randomOffsets.x) * 0.8;
    const wanderY = Math.cos(time * 0.4 + randomOffsets.y) * 0.5 + Math.sin(time * 1.2) * 0.2;
    const wanderZ = Math.sin(time * 0.2 + randomOffsets.z) * 0.6;

    fishRef.current.position.set(wanderX, wanderY, wanderZ);

    // Subtle swimming instability
    const rotX = Math.sin(time * 0.6 + randomOffsets.rx) * 0.1;
    const rotY = Math.cos(time * 0.5 + randomOffsets.ry) * 0.1;
    const rotZ = Math.sin(time * 0.8 + randomOffsets.rz) * 0.1;

    fishRef.current.rotation.set(rotX, rotY, rotZ);

    // Velocity-based Banking (react to water currents / turning)
    const currentPosition = group.current.position.clone();
    velocity.current.subVectors(currentPosition, prevPosition.current).divideScalar(delta);

    if (velocity.current.lengthSq() > 0.005) {
      const targetBankZ = velocity.current.x * -0.08;
      const targetPitchX = velocity.current.y * 0.08;

      // Smooth inertia and tail-follow-through feeling
      fishRef.current.rotation.z = THREE.MathUtils.lerp(fishRef.current.rotation.z, targetBankZ + rotZ, 0.05);
      fishRef.current.rotation.x = THREE.MathUtils.lerp(fishRef.current.rotation.x, targetPitchX + rotX, 0.05);
    }

    prevPosition.current.copy(currentPosition);
  });

  return (
    <group ref={group}>
      <group ref={fishRef}>
        {/* Scale may need adjustment depending on the raw model size */}
        <primitive object={scene} scale={1} />
      </group>
    </group>
  );
};

const FishCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 968);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (isMobile) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 9995
      }}
    >
      <Canvas
        style={{ pointerEvents: 'none' }}
        camera={{ position: [0, 0, 10], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
      >
        {/* Volumetric underwater fog feeling */}
        <fog attach="fog" args={['#020617', 8, 30]} />

        {/* Cinematic underwater lighting */}
        <ambientLight intensity={0.6} color="#93c5fd" />
        <directionalLight position={[0, 15, 5]} intensity={1.5} color="#38bdf8" castShadow />
        <directionalLight position={[-10, -5, -5]} intensity={0.8} color="#0369a1" />

        <Bubbles />

        <React.Suspense fallback={null}>
          <FishModel />
          <Environment preset="night" />
        </React.Suspense>
      </Canvas>
    </div>
  );
};

export default FishCanvas;
