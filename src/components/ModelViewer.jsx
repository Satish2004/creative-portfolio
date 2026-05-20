import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Environment, OrbitControls, Stage } from '@react-three/drei';
import * as THREE from 'three';
import { Camera } from 'lucide-react';

const Model = ({ url, modelXOffset, modelYOffset, enableMouseParallax, enableHoverRotation, fadeIn }) => {
  const { scene } = useGLTF(url);
  const group = useRef();
  const [hovered, setHovered] = useState(false);
  const [fadeOpacity, setFadeOpacity] = useState(fadeIn ? 0 : 1);

  useEffect(() => {
    // Clone scene to avoid mutating original
    const newScene = scene.clone();
    
    // Auto-scale and center the model
    const box = new THREE.Box3().setFromObject(newScene);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);
    
    const scale = 2 / maxDim;
    newScene.scale.set(scale, scale, scale);
    
    // Apply initial fade logic if needed
    if (fadeIn) {
      newScene.traverse((child) => {
        if (child.isMesh && child.material) {
          child.material.transparent = true;
          child.material.opacity = 0;
        }
      });
    }

    group.current.add(newScene);

    const currentGroup = group.current;

    return () => {
      if (currentGroup) {
        while(currentGroup.children.length > 0){ 
          currentGroup.remove(currentGroup.children[0]); 
        }
      }
    };
  }, [scene, fadeIn]);

  useFrame((state, delta) => {
    if (!group.current) return;

    // Fade in effect
    if (fadeIn && fadeOpacity < 1) {
      const newOp = Math.min(fadeOpacity + delta * 0.5, 1);
      setFadeOpacity(newOp);
      group.current.traverse((child) => {
        if (child.isMesh && child.material) {
          child.material.opacity = newOp;
        }
      });
    }

    // Hover rotation
    if (enableHoverRotation && hovered) {
      group.current.rotation.y += delta * 0.5;
    } else if (enableHoverRotation) {
      // Smoothly return to center or just keep current rotation
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, 0, 0.05);
    }

    // Mouse parallax
    if (enableMouseParallax) {
      const targetX = (state.mouse.x * Math.PI) / 10;
      const targetY = (state.mouse.y * Math.PI) / 10;
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -targetY, 0.1);
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetX, 0.1);
    }
  });

  return (
    <group 
      ref={group} 
      position={[modelXOffset || 0, modelYOffset || 0, 0]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    />
  );
};

const ModelViewer = ({
  url,
  width = '100%',
  height = '400px',
  modelXOffset = 0,
  modelYOffset = 0,
  enableMouseParallax = true,
  enableHoverRotation = true,
  environmentPreset = 'city',
  fadeIn = true,
  autoRotate = true,
  autoRotateSpeed = 1,
  showScreenshotButton = false
}) => {
  const canvasRef = useRef();

  const takeScreenshot = () => {
    if (!canvasRef.current) return;
    const link = document.createElement('a');
    link.setAttribute('download', 'model-screenshot.png');
    link.setAttribute('href', canvasRef.current.toDataURL('image/png').replace('image/png', 'image/octet-stream'));
    link.click();
  };

  return (
    <div style={{ width, height, position: 'relative', touchAction: 'none' }} data-lenis-prevent="true">
      <Canvas 
        ref={canvasRef}
        camera={{ position: [0, 0, 4], fov: 45 }} 
        gl={{ preserveDrawingBuffer: true, antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        
        <React.Suspense fallback={null}>
          <Model 
            url={url} 
            modelXOffset={modelXOffset}
            modelYOffset={modelYOffset}
            enableMouseParallax={enableMouseParallax}
            enableHoverRotation={enableHoverRotation}
            fadeIn={fadeIn}
          />
          <Environment preset={environmentPreset} />
        </React.Suspense>
        
        <OrbitControls 
          enablePan={false} 
          enableZoom={false} 
          autoRotate={autoRotate}
          autoRotateSpeed={autoRotateSpeed}
        />
      </Canvas>

      {showScreenshotButton && (
        <button 
          onClick={takeScreenshot}
          style={{
            position: 'absolute',
            bottom: '1rem',
            right: '1rem',
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#fff',
            zIndex: 10,
            transition: 'all 0.3s ease'
          }}
          onMouseOver={e => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
            e.currentTarget.style.transform = 'scale(1.1)';
          }}
          onMouseOut={e => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
            e.currentTarget.style.transform = 'scale(1)';
          }}
          aria-label="Take Screenshot"
        >
          <Camera size={20} />
        </button>
      )}
    </div>
  );
};

// Preload the model to avoid pop-in if possible
// Note: This URL must exist, user provided a Khronos sample model URL.
// useGLTF.preload('https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/main/2.0/ToyCar/glTF-Binary/ToyCar.glb');

export default ModelViewer;
