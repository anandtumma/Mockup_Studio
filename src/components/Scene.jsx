import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Sky } from '@react-three/drei';
import TShirtModel from '../models/TShirtModel';
import useStore from '../store';

const Scene = () => {
  const { backgroundColor, backgroundType, background360Image } = useStore();

  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ preserveDrawingBuffer: true }}
        style={{ background: backgroundType === 'solid' ? backgroundColor : 'transparent' }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <directionalLight position={[-5, 5, -5]} intensity={0.5} />
          <pointLight position={[0, 0, 5]} intensity={0.5} />

          {/* 360 Background */}
          {backgroundType === '360' && background360Image ? (
            <Environment 
              files={background360Image}
              background
            />
          ) : backgroundType === '360' ? (
            <Sky 
              distance={450000}
              sunPosition={[0, 1, 0]}
              inclination={0.6}
              azimuth={0.25}
            />
          ) : null}

          {/* T-Shirt Model */}
          <TShirtModel />

          {/* Controls */}
          <OrbitControls 
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            maxDistance={10}
            minDistance={2}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Scene;