import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Torus, Box, Icosahedron, Octahedron } from '@react-three/drei';
import { useTheme } from '../../context/ThemeContext';
import * as THREE from 'three';

// Floating geometric shapes
const FloatingShape = ({ position, rotation, scale, geometry, color, speed = 1, distort = 0.3 }) => {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.003 * speed;
      meshRef.current.rotation.y += 0.005 * speed;
      meshRef.current.position.y += Math.sin(state.clock.elapsedTime * speed) * 0.002;
    }
  });

  const Geometry = geometry;
  
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position} rotation={rotation} scale={scale}>
        <Geometry args={geometry === Sphere ? [1, 64, 64] : geometry === Torus ? [1, 0.4, 32, 32] : geometry === Box ? [1, 1, 1] : undefined} />
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={distort}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          emissive={color}
          emissiveIntensity={0.1}
        />
      </mesh>
    </Float>
  );
};

// Animated particles
const Particles = ({ count = 100, isDark }) => {
  const mesh = useRef();
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 20;
      const y = (Math.random() - 0.5) * 20;
      const z = (Math.random() - 0.5) * 20;
      temp.push({ x, y, z });
    }
    return temp;
  }, [count]);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    particles.forEach((particle, i) => {
      pos[i * 3] = particle.x;
      pos[i * 3 + 1] = particle.y;
      pos[i * 3 + 2] = particle.z;
    });
    return pos;
  }, [particles, count]);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x = state.clock.elapsedTime * 0.02;
      mesh.current.rotation.y = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color={isDark ? '#8245ec' : '#a855f7'}
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
};

// Main floating orb with glow effect
const GlowOrb = ({ position = [0, 0, 0], isDark }) => {
  const meshRef = useRef();
  const glowRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      const scale = 1 + Math.sin(state.clock.elapsedTime) * 0.1;
      meshRef.current.scale.setScalar(scale);
    }
    if (glowRef.current) {
      glowRef.current.scale.setScalar(1.5 + Math.sin(state.clock.elapsedTime * 2) * 0.2);
    }
  });

  return (
    <group position={position}>
      {/* Glow effect */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshBasicMaterial
          color={isDark ? '#8245ec' : '#a855f7'}
          transparent
          opacity={0.1}
        />
      </mesh>
      
      {/* Main orb */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color={isDark ? '#8245ec' : '#9333ea'}
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.1}
          metalness={0.9}
          emissive={isDark ? '#8245ec' : '#9333ea'}
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  );
};

// Orbital rings
const OrbitalRing = ({ radius, speed, isDark, rotationAxis = 'y' }) => {
  const ringRef = useRef();
  
  useFrame((state) => {
    if (ringRef.current) {
      if (rotationAxis === 'y') {
        ringRef.current.rotation.y = state.clock.elapsedTime * speed;
      } else if (rotationAxis === 'x') {
        ringRef.current.rotation.x = state.clock.elapsedTime * speed;
      } else {
        ringRef.current.rotation.z = state.clock.elapsedTime * speed;
      }
    }
  });
  
  return (
    <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[radius, 0.02, 16, 100]} />
      <meshBasicMaterial
        color={isDark ? '#8245ec' : '#a855f7'}
        transparent
        opacity={0.4}
      />
    </mesh>
  );
};

// Scene content
const Scene = ({ isDark }) => {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color={isDark ? '#8245ec' : '#9333ea'} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color={isDark ? '#ec4899' : '#f472b6'} />
      <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={1} color="#8245ec" />
      
      {/* Main central orb */}
      <GlowOrb position={[0, 0, 0]} isDark={isDark} />
      
      {/* Orbital rings */}
      <OrbitalRing radius={2} speed={0.5} isDark={isDark} rotationAxis="y" />
      <OrbitalRing radius={2.5} speed={-0.3} isDark={isDark} rotationAxis="x" />
      <OrbitalRing radius={3} speed={0.2} isDark={isDark} rotationAxis="z" />
      
      {/* Floating shapes */}
      <FloatingShape
        position={[3, 1, -2]}
        rotation={[0, 0, 0]}
        scale={0.5}
        geometry={Octahedron}
        color={isDark ? '#ec4899' : '#f472b6'}
        speed={1.2}
      />
      <FloatingShape
        position={[-3, -1, -1]}
        rotation={[0, 0, 0]}
        scale={0.4}
        geometry={Icosahedron}
        color={isDark ? '#06b6d4' : '#22d3ee'}
        speed={0.8}
      />
      <FloatingShape
        position={[2, -2, 1]}
        rotation={[0, 0, 0]}
        scale={0.3}
        geometry={Box}
        color={isDark ? '#8245ec' : '#a855f7'}
        speed={1.5}
        distort={0}
      />
      <FloatingShape
        position={[-2, 2, -3]}
        rotation={[0, 0, 0]}
        scale={0.6}
        geometry={Torus}
        color={isDark ? '#10b981' : '#34d399'}
        speed={0.6}
        distort={0.2}
      />
      
      {/* Particles */}
      <Particles count={150} isDark={isDark} />
    </>
  );
};

// Main component
const HeroScene = () => {
  const { isDark } = useTheme();
  
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <Scene isDark={isDark} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default HeroScene;
