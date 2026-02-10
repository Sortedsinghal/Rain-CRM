import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import Experience from './components/Experience';
import UI from './components/UI';

export default function App() {
  const [activeFeature, setActiveFeature] = React.useState(null);

  return (
    <>
      <UI activeFeature={activeFeature} />
      {/* Canvas container fixed to background */}
      <div style={{ width: '100vw', height: '100vh', position: 'fixed', top: 0, left: 0, zIndex: 1 }}>
        <Canvas camera={{ position: [0, 0, 10], fov: 30 }}>
          <color attach="background" args={['#000000']} />
          
          {/* Subtle Ambient Light */}
          <ambientLight intensity={0.5} />
          
          {/* Main 3D Content */}
          <Suspense fallback={null}>
            <Experience activeFeature={activeFeature} setActiveFeature={setActiveFeature} />
          </Suspense>

          {/* Post-Processing: Makes the dots glow */}
          <EffectComposer disableNormalPass>
            <Bloom 
                luminanceThreshold={0} 
                mipmapBlur 
                intensity={0.8} 
                radius={0.7} 
            />
          </EffectComposer>
        </Canvas>
      </div>
    </>
  );
}