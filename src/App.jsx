import React from 'react';
import Scene from './components/Scene';
import ControlPanel from './components/ControlPanel';

function App() {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-950">
      {/* Control Panel - Left Side */}
      <ControlPanel />

      {/* 3D Scene - Right Side */}
      <div className="flex-1 relative">
        <Scene />

        {/* Watermark */}
        <div className="absolute bottom-4 right-4 text-white text-sm opacity-50 pointer-events-none">
          3D T-Shirt Mockup Studio
        </div>
      </div>
    </div>
  );
}

export default App;