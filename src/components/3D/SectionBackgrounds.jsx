import { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, RoundedBox, Float } from '@react-three/drei';
import { useTheme } from '../../context/ThemeContext';

// 3D Skill Card
const SkillCard3D = ({ skill, position = [0, 0, 0], isHovered }) => {
  const meshRef = useRef();
  const { isDark } = useTheme();
  
  useFrame((state) => {
    if (meshRef.current) {
      // Subtle rotation
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      
      // Scale on hover
      const targetScale = isHovered ? 1.1 : 1;
      meshRef.current.scale.lerp({ x: targetScale, y: targetScale, z: targetScale }, 0.1);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={meshRef} position={position}>
        <RoundedBox args={[2, 2, 0.2]} radius={0.1} smoothness={4}>
          <meshStandardMaterial
            color={isDark ? '#1a1a2e' : '#ffffff'}
            metalness={0.3}
            roughness={0.7}
            transparent
            opacity={0.9}
          />
        </RoundedBox>
        
        {/* Glow effect */}
        <RoundedBox args={[2.1, 2.1, 0.1]} radius={0.1} smoothness={4} position={[0, 0, -0.1]}>
          <meshBasicMaterial
            color={isDark ? '#8245ec' : '#a855f7'}
            transparent
            opacity={isHovered ? 0.3 : 0.1}
          />
        </RoundedBox>
      </group>
    </Float>
  );
};

// Interactive 3D background for sections
const SectionBackground3D = ({ variant = 'default' }) => {
  const { isDark } = useTheme();
  const groupRef = useRef();
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  const colors = {
    default: isDark ? '#8245ec' : '#a855f7',
    pink: isDark ? '#ec4899' : '#f472b6',
    cyan: isDark ? '#06b6d4' : '#22d3ee',
    green: isDark ? '#10b981' : '#34d399',
  };

  return (
    <group ref={groupRef}>
      {/* Floating rings */}
      {[1.5, 2, 2.5, 3].map((radius, i) => (
        <mesh key={i} rotation={[Math.PI / 2 + i * 0.2, 0, i * 0.5]}>
          <torusGeometry args={[radius, 0.02, 16, 100]} />
          <meshBasicMaterial
            color={colors[variant]}
            transparent
            opacity={0.2 - i * 0.03}
          />
        </mesh>
      ))}
      
      {/* Center glow */}
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial
          color={colors[variant]}
          transparent
          opacity={0.2}
        />
      </mesh>
    </group>
  );
};

// Animated tech sphere
const TechSphere = ({ position, color, size = 0.3 }) => {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.2;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <dodecahedronGeometry args={[size]} />
      <meshStandardMaterial
        color={color}
        metalness={0.8}
        roughness={0.2}
        emissive={color}
        emissiveIntensity={0.2}
      />
    </mesh>
  );
};

// Export components
export const SkillsBackground3D = () => {
  const { isDark } = useTheme();
  
  return (
    <div className="absolute inset-0 opacity-40 pointer-events-none overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[5, 5, 5]} intensity={0.8} color="#8245ec" />
          
          <SectionBackground3D variant="default" />
          
          {/* Floating tech spheres */}
          <TechSphere position={[-3, 1, -2]} color={isDark ? '#8245ec' : '#a855f7'} size={0.2} />
          <TechSphere position={[3, -1, -1]} color={isDark ? '#ec4899' : '#f472b6'} size={0.25} />
          <TechSphere position={[-2, -1.5, -3]} color={isDark ? '#06b6d4' : '#22d3ee'} size={0.15} />
          <TechSphere position={[2, 1.5, -2]} color={isDark ? '#10b981' : '#34d399'} size={0.2} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export const ContactBackground3D = () => {
  const { isDark } = useTheme();
  
  return (
    <div className="absolute inset-0 opacity-30 pointer-events-none overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[5, 5, 5]} intensity={0.8} color="#8245ec" />
          
          <SectionBackground3D variant="pink" />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default { SkillsBackground3D, ContactBackground3D };
