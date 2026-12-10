import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";

// Generated once at module load so renders stay pure.
const PARTICLE_POSITIONS = (() => {
  const points = new Float32Array(600);
  for (let i = 0; i < points.length; i++) {
    points[i] = (Math.random() - 0.5) * 15;
  }
  return points;
})();

function AnimatedSphere() {
  const meshRef = useRef();

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.003;
      meshRef.current.rotation.x += 0.001;
    }
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[2.2, 1]} />
      <meshStandardMaterial color="#ffffff" wireframe emissive="#4f8cff" emissiveIntensity={0.6} />
    </mesh>
  );
}

function Particles() {
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={PARTICLE_POSITIONS.length / 3}
          array={PARTICLE_POSITIONS}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#8fb6ff" />
    </points>
  );
}

export default function HeroCanvas() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 6] }}>
        <ambientLight intensity={1.2} />
        <pointLight position={[10, 10, 10]} />
        <AnimatedSphere />
        <Particles />
      </Canvas>
    </div>
  );
}
