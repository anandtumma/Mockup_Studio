import React, { useRef, useEffect } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { TextureLoader } from 'three';
import * as THREE from 'three';
import useStore from '../store';

const TShirtModel = () => {
  const meshRef = useRef();
  const designMeshRef = useRef();

  const {
    tshirtColor,
    designImage,
    designScale,
    designRotation,
    designFlipX,
    designFlipY,
    designOpacity,
    designPosition,
    currentAnimation,
    isAnimating
  } = useStore();

  // Load design texture if available
  const designTexture = designImage ? useLoader(TextureLoader, designImage) : null;

  // Animation logic
  useFrame((state, delta) => {
    if (!meshRef.current) return;

    if (isAnimating) {
      switch (currentAnimation) {
        case 'rotate360':
          meshRef.current.rotation.y += delta * 0.5;
          break;
        case 'walking':
          // Simulate walking animation
          meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
          meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 4) * 0.05;
          break;
        case 'floating':
          meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.3;
          meshRef.current.rotation.y += delta * 0.3;
          break;
        case 'bounce':
          const bounce = Math.abs(Math.sin(state.clock.elapsedTime * 3));
          meshRef.current.position.y = bounce * 0.5;
          break;
        default:
          break;
      }
    }
  });

  // Update design texture properties
  useEffect(() => {
    if (designTexture) {
      designTexture.needsUpdate = true;
      designTexture.center.set(0.5, 0.5);
      designTexture.repeat.set(
        designFlipX ? -1 : 1,
        designFlipY ? -1 : 1
      );
    }
  }, [designTexture, designFlipX, designFlipY]);

  return (
    <group ref={meshRef}>
      {/* Main T-Shirt Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2, 2.5, 0.1]} />
        <meshStandardMaterial 
          color={tshirtColor}
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>

      {/* T-Shirt Sleeves */}
      <mesh position={[-1.2, 0.8, 0]}>
        <boxGeometry args={[0.6, 0.8, 0.1]} />
        <meshStandardMaterial 
          color={tshirtColor}
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>

      <mesh position={[1.2, 0.8, 0]}>
        <boxGeometry args={[0.6, 0.8, 0.1]} />
        <meshStandardMaterial 
          color={tshirtColor}
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>

      {/* Neck */}
      <mesh position={[0, 1.3, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.2, 32]} />
        <meshStandardMaterial 
          color={tshirtColor}
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>

      {/* Design Layer */}
      {designImage && (
        <mesh 
          ref={designMeshRef}
          position={[designPosition.x, designPosition.y, 0.06]}
          rotation={[0, 0, designRotation * (Math.PI / 180)]}
        >
          <planeGeometry args={[1 * designScale, 1 * designScale]} />
          <meshStandardMaterial 
            map={designTexture}
            transparent
            opacity={designOpacity}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );
};

export default TShirtModel;