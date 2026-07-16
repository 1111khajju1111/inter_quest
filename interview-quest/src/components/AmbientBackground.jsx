import { Canvas } from '@react-three/fiber';
import { Stars, Sparkles, Float } from '@react-three/drei';

// Lightweight animated backdrop: stars + sparkles + a few drifting neon shapes.
// Reused behind the glass UI panels on every mission page so it never feels flat.
function DriftingShape({ position, color, geometry = 'box' }) {
  return (
    <Float speed={1.4} rotationIntensity={1.2} floatIntensity={1.6}>
      <mesh position={position}>
        {geometry === 'box' && <boxGeometry args={[0.6, 0.6, 0.6]} />}
        {geometry === 'octa' && <octahedronGeometry args={[0.5]} />}
        {geometry === 'torus' && <torusGeometry args={[0.4, 0.15, 16, 32]} />}
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} wireframe />
      </mesh>
    </Float>
  );
}

export default function AmbientBackground({ tint = '#00e5ff' }) {
  return (
    <div className="canvas-bg">
      <Canvas camera={{ position: [0, 0, 6], fov: 55 }}>
        <color attach="background" args={['#05040d']} />
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} color="#b026ff" intensity={2} />
        <pointLight position={[-5, -3, 2]} color={tint} intensity={2} />
        <Stars radius={60} depth={40} count={2000} factor={3} fade speed={0.6} />
        <Sparkles count={80} scale={12} size={2} speed={0.4} color={tint} />
        <DriftingShape position={[-4, 2, -2]} color="#00e5ff" geometry="box" />
        <DriftingShape position={[4, -1.5, -3]} color="#b026ff" geometry="octa" />
        <DriftingShape position={[3.5, 2.5, -4]} color="#ff2bd6" geometry="torus" />
        <DriftingShape position={[-3.5, -2, -1]} color="#39ff88" geometry="torus" />
      </Canvas>
    </div>
  );
}
