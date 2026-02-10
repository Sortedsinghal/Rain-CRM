import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Html, Billboard } from '@react-three/drei';

export default function FeatureNode({ position, color, label, icon, delay }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Bobbing animation
    meshRef.current.position.y = position[1] + Math.sin(t + delay) * 0.5;
    // Rotate the object
    meshRef.current.rotation.x = t * 0.5;
    meshRef.current.rotation.z = t * 0.2;
  });

  return (
    <group position={[position[0], 0, position[2]]}>
      <group ref={meshRef}>
        {/* 1. INNER CORE (The Glowing Shape) */}
        <mesh
          onPointerOver={() => { document.body.style.cursor = 'pointer'; setHovered(true); }}
          onPointerOut={() => { document.body.style.cursor = 'default'; setHovered(false); }}
          scale={hovered ? 1.2 : 1}
        >
          <icosahedronGeometry args={[1, 0]} />
          {/* Physical Material = Glass Look */}
          <meshPhysicalMaterial 
            color={color} 
            roughness={0.2} 
            metalness={0.1}
            transmission={0.6} // Makes it see-through (Glass)
            thickness={2}      // Refraction volume
            clearcoat={1}
            emissive={color}
            emissiveIntensity={hovered ? 0.8 : 0.2} // Slight internal glow
          />
        </mesh>

        {/* 2. OUTER WIREFRAME (The "Data Cage" Look) */}
        <mesh scale={1.1}>
           <icosahedronGeometry args={[1, 0]} />
           <meshStandardMaterial 
              color="white" 
              wireframe 
              transparent 
              opacity={0.15} 
           />
        </mesh>
      </group>

      {/* 3. BILLBOARD TEXT (Always faces camera) */}
      <Billboard position={[0, -2, 0]}>
        <Text
          fontSize={0.5}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          {label}
          <meshStandardMaterial toneMapped={false} />
        </Text>
      </Billboard>
    </group>
  );
}