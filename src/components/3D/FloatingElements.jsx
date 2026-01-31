import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, MeshWobbleMaterial } from '@react-three/drei';
import { useTheme } from '../../context/ThemeContext';

// Animated floating cube
const AnimatedCube = ({ position, color, speed = 1 }) => {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.5 * speed;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3 * speed;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} position={position}>
        <boxGeometry args={[1, 1, 1]} />
        <MeshWobbleMaterial
          color={color}
          factor={0.3}
          speed={2}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    </Float>
  );
};

// Morphing sphere
const MorphingSphere = ({ position, color }) => {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color={color}
          distort={0.5}
          speed={3}
          roughness={0.1}
          metalness={0.9}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </mesh>
    </Float>
  );
};

// Torus knot
const AnimatedTorusKnot = ({ position, color }) => {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
      <mesh ref={meshRef} position={position} scale={0.5}>
        <torusKnotGeometry args={[1, 0.3, 128, 32]} />
        <MeshDistortMaterial
          color={color}
          distort={0.2}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          emissive={color}
          emissiveIntensity={0.15}
        />
      </mesh>
    </Float>
  );
};

// Scene for skills section
const SkillsScene = ({ isDark }) => {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#8245ec" />
      <pointLight position={[-5, -5, 5]} intensity={0.5} color="#ec4899" />
      
      <MorphingSphere position={[-3, 0, 0]} color={isDark ? '#8245ec' : '#a855f7'} />
      <AnimatedCube position={[3, 0, 0]} color={isDark ? '#ec4899' : '#f472b6'} />
    </>
  );
};

// Scene for experience section
const ExperienceScene = ({ isDark }) => {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#8245ec" />
      <pointLight position={[-5, -5, 5]} intensity={0.5} color="#06b6d4" />
      
      <AnimatedTorusKnot position={[0, 0, 0]} color={isDark ? '#8245ec' : '#a855f7'} />
    </>
  );
};

// Reusable floating elements canvas
export const FloatingSkillsElement = () => {
  const { isDark } = useTheme();
  
  return (
    <div className="absolute inset-0 opacity-30 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <SkillsScene isDark={isDark} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export const FloatingExperienceElement = () => {
  const { isDark } = useTheme();
  
  return (
    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-48 h-48 opacity-50 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <ExperienceScene isDark={isDark} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default { FloatingSkillsElement, FloatingExperienceElement };
