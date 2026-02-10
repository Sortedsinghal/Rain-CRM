import React, { useRef, useMemo, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial, Float, Line, Html, MeshDistortMaterial, OrbitControls, Environment, Sphere, Stars } from '@react-three/drei';
import * as THREE from 'three';
import * as random from 'maath/random/dist/maath-random.esm';
import { easing } from 'maath';
import { Phone, Mail, Database } from 'lucide-react';
// ... (imports remain the same, just adding Database)

// ...



export default function Experience({ activeFeature, setActiveFeature }) {
  const controlsRef = useRef();

  return (
    <>
      <Environment preset="city" />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

      <OrbitControls
        ref={controlsRef}
        enableZoom={false}
        enablePan={false}
        enableRotate={false}
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.5}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.5}
      />

      <SceneContent
        activeFeature={activeFeature}
        setActiveFeature={setActiveFeature}
        controlsRef={controlsRef}
      />
    </>
  );
}

function SceneContent({ activeFeature, setActiveFeature, controlsRef }) {
  const groupRef = useRef();
  const satellitesRef = useRef();
  const [isInteracting, setIsInteracting] = useState(false);
  const [hoveredModule, setHoveredModule] = useState(null);

  const { gl } = useThree();
  const isDragging = useRef(false);
  const previousMouse = useRef(0);

  useEffect(() => {
    const canvas = gl.domElement;

    const handleDown = (e) => {
      isDragging.current = true;
      previousMouse.current = e.clientX;
      document.body.style.cursor = 'grabbing';
    };

    const handleUp = () => {
      isDragging.current = false;
      document.body.style.cursor = 'default';
    };

    const handleMove = (e) => {
      if (isDragging.current && satellitesRef.current && !activeFeature) {
        const delta = e.clientX - previousMouse.current;
        satellitesRef.current.rotation.y += delta * 0.005;
        previousMouse.current = e.clientX;
      }
    };

    canvas.addEventListener('pointerdown', handleDown);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointermove', handleMove);

    return () => {
      canvas.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointermove', handleMove);
    };
  }, [gl, activeFeature]);

  // Handle interacting state via OrbitControls events (still needed for damping logic?)
  // Actually manual drag replaces this, so we can simplify isInteracting logic
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const start = () => setIsInteracting(true); // Kept for compatibility
    const end = () => setIsInteracting(false);
    controls.addEventListener('start', start);
    controls.addEventListener('end', end);
    return () => {
      controls.removeEventListener('start', start);
      controls.removeEventListener('end', end);
    };
  }, [controlsRef]);

  const moduleAngles = {
    whatsapp: 0,
    email: (Math.PI * 2) / 3,
    data: (Math.PI * 4) / 3
  };

  useFrame((state, delta) => {
    if (!satellitesRef.current) return;

    if (activeFeature) {
      // ACTIVE STATE: Move Active Module to LEFT Side (Math.PI)
      const targetScreenAngle = Math.PI;
      const targetRotation = targetScreenAngle - moduleAngles[activeFeature];

      const currentRotation = satellitesRef.current.rotation.y;
      const pi2 = Math.PI * 2;
      const normalizedCurrent = ((currentRotation % pi2) + pi2) % pi2;
      const normalizedTarget = ((targetRotation % pi2) + pi2) % pi2;

      let diff = normalizedTarget - normalizedCurrent;
      if (diff > Math.PI) diff -= pi2;
      if (diff < -Math.PI) diff += pi2;

      const finalTarget = currentRotation + diff;
      easing.damp(satellitesRef.current.rotation, 'y', finalTarget, 0.4, delta);

    } else if (!isInteracting && !hoveredModule && !isDragging.current) {
      // IDLE STATE: Constant Rotation
      satellitesRef.current.rotation.y += delta * 0.5;
    }
  });

  const radius = 2.5;

  // Helper to determine material opacity based on active state
  const getOpacity = (id) => {
    if (!activeFeature) return 0.8; // Idle state opacity
    return activeFeature === id ? 1.0 : 0.1; // Active vs Ghost opacity
  };

  return (
    <group ref={groupRef} position={[-2.0, 0, 0]} scale={0.85}>
      <ParticleCore active={activeFeature === null} />

      {/* Background Click Catcher */}
      <mesh
        position={[0, 0, -10]}
        scale={[100, 100, 1]}
        onClick={(e) => {
          // Only deselect if we haven't dragged (simple check provided by R3F mostly, but let's be safe)
          setActiveFeature(null);
        }}
        onPointerOver={() => null} // Prevent cursor change? defaults to auto.
      >
        <planeGeometry />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      <group ref={satellitesRef}>
        {/* WHATSAPP MODULE */}
        <FeatureModule
          id="whatsapp"
          position={[Math.cos(moduleAngles.whatsapp) * radius, 0, Math.sin(moduleAngles.whatsapp) * radius]}
          color="#25D366"
          label="WhatsApp Bot"
          subLabel="24/7 Automation"
          active={activeFeature === 'whatsapp'}
          anyActive={!!activeFeature}
          setActive={setActiveFeature}
          setHovered={setHoveredModule}
        >
          <group scale={0.5}>
            {/* Green glowing background for icon */}
            <mesh>
              <sphereGeometry args={[0.5, 32, 32]} />
              <meshStandardMaterial
                color="#000"
                emissive="#25D366"
                emissiveIntensity={0.5}
                transparent
                opacity={0.8}
              />
            </mesh>
            <Html transform position={[0, 0, 0.51]} style={{ pointerEvents: 'none' }}>
              <div style={{
                color: '#25D366',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100px',
                height: '100px'
              }}>
                <Phone size={64} strokeWidth={2} />
              </div>
            </Html>
          </group>
        </FeatureModule >

        {/* EMAIL MODULE */}
        < FeatureModule
          id="email"
          position={[Math.cos(moduleAngles.email) * radius, 0, Math.sin(moduleAngles.email) * radius]}
          color="#3b82f6"
          label="Cold Email AI"
          subLabel="Hyper-Personalized"
          active={activeFeature === 'email'}
          anyActive={!!activeFeature}
          setActive={setActiveFeature}
          setHovered={setHoveredModule}
        >
          <group scale={0.5}>
            {/* Blue glowing background for icon */}
            <mesh>
              <sphereGeometry args={[0.5, 32, 32]} />
              <meshStandardMaterial
                color="#000"
                emissive="#3b82f6"
                emissiveIntensity={0.5}
                transparent
                opacity={0.8}
              />
            </mesh>
            <Html transform position={[0, 0, 0.51]} style={{ pointerEvents: 'none' }}>
              <div style={{
                color: '#3b82f6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100px',
                height: '100px'
              }}>
                <Mail size={64} strokeWidth={2} />
              </div>
            </Html>
          </group>
        </FeatureModule >

        {/* DATA MODULE */}
        < FeatureModule
          id="data"
          position={[Math.cos(moduleAngles.data) * radius, 0, Math.sin(moduleAngles.data) * radius]}
          color="#ef4444"
          label="Data Scraper"
          subLabel="Universal Extraction"
          active={activeFeature === 'data'}
          anyActive={!!activeFeature}
          setActive={setActiveFeature}
          setHovered={setHoveredModule}
        >
          <group>
            {[...Array(3)].map((_, i) => (
              <mesh key={i} position={[i * 0.25 - 0.25, 0, 0]}>
                <boxGeometry args={[0.12, 0.25, 0.12]} />
                <MeshDistortMaterial
                  color="#ef4444"
                  speed={activeFeature === 'data' ? 4 : 2}
                  distort={0.4}
                  roughness={0.2}
                  transparent
                  opacity={getOpacity('data')} // Fades out when inactive
                />
              </mesh>
            ))}
          </group>
        </FeatureModule >
      </group >
    </group >
  );
}

function FeatureModule({ id, position, color, label, subLabel, active, anyActive, setActive, setHovered, children }) {
  const groupRef = useRef();
  const [internalHover, setInternalHover] = useState(false);

  const connectionPoints = useMemo(() => [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(-position[0], -position[1], -position[2])
  ], [position]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    let targetY = 0;
    let targetScale = 1;

    if (active) {
      // ACTIVE STATE: Big and Centered
      targetY = 0;
      targetScale = 1.5;
      groupRef.current.rotation.y += delta * 0.5;

    } else if (anyActive) {
      // GHOST STATE: Tiny and Faded
      targetY = Math.sin(t + position[0]) * 0.2;
      targetScale = 0.25; // Shrink significantly
      easing.damp(groupRef.current.rotation, 'y', 0, 0.2, delta);

    } else {
      // IDLE STATE: Normal size
      targetY = Math.sin(t * 2 + position[0]) * 0.15;
      targetScale = internalHover ? 1.2 : 1;
      groupRef.current.rotation.y += delta * 0.5; // Enable local Y rotation
    }

    easing.damp3(groupRef.current.scale, [targetScale, targetScale, targetScale], 0.3, delta);
    easing.damp(groupRef.current.position, 'y', targetY, 0.3, delta);
  });

  return (
    <group>
      <Line
        points={connectionPoints}
        color={color}
        opacity={active ? 0.5 : anyActive ? 0.0 : 0.15} // Hide line completely if inactive
        transparent
        lineWidth={active ? 2 : 1}
        position={position}
      />

      <group
        ref={groupRef}
        position={position}
        onClick={(e) => { e.stopPropagation(); setActive(active ? null : id); }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
          setInternalHover(true);
          setHovered(id);
        }}
        onPointerOut={(e) => {
          document.body.style.cursor = 'default';
          setInternalHover(false);
          setHovered(null);
        }}
      >
        {children}

        {/* Glow Halo - Fades completely when inactive */}
        <mesh scale={2}>
          <sphereGeometry args={[0.3, 32, 32]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={active ? 0.2 : anyActive ? 0.0 : internalHover ? 0.1 : 0.05}
          />
        </mesh>

        <mesh rotation={[Math.PI / 2, 0, 0]} visible={active}>
          <ringGeometry args={[0.5, 0.55, 32]} />
          <meshBasicMaterial color={color} side={THREE.DoubleSide} transparent opacity={0.5} />
        </mesh>

        {/* HTML Label - Hidden if another module is active */}
        <Html
          distanceFactor={8} // Visual size factor
          position={[0, -0.6, 0]}
          style={{
            pointerEvents: 'none',
            transition: 'opacity 0.2s',
            opacity: active || (!anyActive) ? 1 : 0
          }}
        >
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}>
            <div style={{
              background: 'rgba(10, 10, 10, 0.8)',
              backdropFilter: 'blur(8px)',
              padding: '6px 12px', // Smaller padding
              borderRadius: '4px',
              borderLeft: `3px solid ${color}`,
              boxShadow: `0 4px 20px -5px ${color}40`,
              display: 'flex',
              flexDirection: 'column',
              minWidth: '90px' // Smaller width
            }}>
              <span style={{ color: '#fff', fontSize: '10px', fontWeight: '700', textTransform: 'uppercase' }}>
                {label}
              </span>
              {(active || internalHover) && (
                <span style={{ color: color, fontSize: '9px', fontWeight: '500' }}>
                  {subLabel}
                </span>
              )}
            </div>
          </div>
        </Html>
      </group>
    </group>
  );
}

function ParticleCore({ active }) {
  const ref = useRef();
  const sphere = useMemo(() => random.inSphere(new Float32Array(3000), { radius: 1.4 }), []);

  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
    const scale = active ? 1 : 0.8;
    easing.damp3(ref.current.scale, [scale, scale, scale], 0.3, delta);
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#a78bfa"
          size={0.012}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.4}
        />
      </Points>
      <Sphere args={[0.5, 32, 32]}>
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.05} />
      </Sphere>
    </group>
  );
}