import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useTheme } from '../../context/ThemeContext';
import * as THREE from 'three';

// Animated wave mesh
const WaveMesh = ({ isDark }) => {
  const meshRef = useRef();
  
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(20, 20, 50, 50);
    return geo;
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      const positions = meshRef.current.geometry.attributes.position;
      const time = state.clock.elapsedTime;
      
      for (let i = 0; i < positions.count; i++) {
        const x = positions.getX(i);
        const y = positions.getY(i);
        const wave1 = 0.3 * Math.sin(x * 0.5 + time);
        const wave2 = 0.2 * Math.sin(y * 0.3 + time * 0.8);
        const wave3 = 0.1 * Math.sin((x + y) * 0.3 + time * 1.2);
        positions.setZ(i, wave1 + wave2 + wave3);
      }
      positions.needsUpdate = true;
    }
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 3, 0, 0]} position={[0, -3, -5]}>
      <primitive object={geometry} />
      <meshStandardMaterial
        color={isDark ? '#8245ec' : '#a855f7'}
        wireframe
        transparent
        opacity={0.15}
      />
    </mesh>
  );
};

// Floating particles that respond to mouse
const InteractiveParticles = ({ count = 200, isDark }) => {
  const meshRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const baseColor = isDark 
      ? new THREE.Color('#8245ec') 
      : new THREE.Color('#a855f7');
    const accentColor = isDark 
      ? new THREE.Color('#ec4899') 
      : new THREE.Color('#f472b6');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
      
      const mixColor = Math.random() > 0.5 ? baseColor : accentColor;
      col[i * 3] = mixColor.r;
      col[i * 3 + 1] = mixColor.g;
      col[i * 3 + 2] = mixColor.b;
    }
    return [pos, col];
  }, [count, isDark]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.02;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.01;
      
      // Subtle pulsing
      const scale = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
      meshRef.current.scale.setScalar(scale);
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
};

// Connecting lines between particles
const ConnectionLines = ({ isDark }) => {
  const linesRef = useRef();
  
  const geometry = useMemo(() => {
    const points = [];
    const numLines = 30;
    
    for (let i = 0; i < numLines; i++) {
      const startX = (Math.random() - 0.5) * 10;
      const startY = (Math.random() - 0.5) * 10;
      const startZ = (Math.random() - 0.5) * 10;
      
      const endX = startX + (Math.random() - 0.5) * 4;
      const endY = startY + (Math.random() - 0.5) * 4;
      const endZ = startZ + (Math.random() - 0.5) * 4;
      
      points.push(new THREE.Vector3(startX, startY, startZ));
      points.push(new THREE.Vector3(endX, endY, endZ));
    }
    
    return new THREE.BufferGeometry().setFromPoints(points);
  }, []);

  useFrame((state) => {
    if (linesRef.current) {
      linesRef.current.rotation.y = state.clock.elapsedTime * 0.02;
      linesRef.current.rotation.x = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <lineSegments ref={linesRef} geometry={geometry}>
      <lineBasicMaterial
        color={isDark ? '#8245ec' : '#a855f7'}
        transparent
        opacity={0.1}
      />
    </lineSegments>
  );
};

// Main scene
const Scene = ({ isDark }) => {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#8245ec" />
      
      <WaveMesh isDark={isDark} />
      <InteractiveParticles count={200} isDark={isDark} />
      <ConnectionLines isDark={isDark} />
    </>
  );
};

// Animated background component
const AnimatedBackground = () => {
  const { isDark } = useTheme();
  
  return (
    <div className="fixed inset-0 -z-20 opacity-60">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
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

export default AnimatedBackground;
