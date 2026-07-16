import { Canvas } from '@react-three/fiber';
import { Stars, Sparkles, Float, Text } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import GlowButton from '../components/GlowButton.jsx';
import PageTransition from '../components/PageTransition.jsx';

// ---- Individual 3D set-pieces built from primitives (no external model files needed) ----

function FloatingKeyboard() {
  return (
    <Float speed={1.2} rotationIntensity={0.6} floatIntensity={1.2}>
      <group position={[-3.2, -1.2, -1]} rotation={[0.3, 0.5, 0]}>
        <mesh>
          <boxGeometry args={[2.2, 0.15, 0.8]} />
          <meshStandardMaterial color="#141428" emissive="#00e5ff" emissiveIntensity={0.3} />
        </mesh>
        {Array.from({ length: 5 }).map((_, i) => (
          <mesh key={i} position={[-0.8 + i * 0.4, 0.1, 0]}>
            <boxGeometry args={[0.3, 0.08, 0.3]} />
            <meshStandardMaterial color="#1e1e3a" emissive="#b026ff" emissiveIntensity={0.7} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function FloatingLaptop() {
  return (
    <Float speed={1} rotationIntensity={0.4} floatIntensity={1}>
      <group position={[3, -0.6, -1.5]} rotation={[0.1, -0.5, 0]}>
        <mesh position={[0, -0.15, 0]}>
          <boxGeometry args={[1.6, 0.1, 1.1]} />
          <meshStandardMaterial color="#141428" />
        </mesh>
        <mesh position={[0, 0.55, -0.5]} rotation={[-0.3, 0, 0]}>
          <boxGeometry args={[1.6, 1.0, 0.06]} />
          <meshStandardMaterial color="#0a0a18" emissive="#00e5ff" emissiveIntensity={0.9} />
        </mesh>
      </group>
    </Float>
  );
}

function AIRobot() {
  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.4}>
      <group position={[0, 1.6, -2]}>
        <mesh>
          <sphereGeometry args={[0.5, 24, 24]} />
          <meshStandardMaterial color="#1a1a30" emissive="#b026ff" emissiveIntensity={0.6} />
        </mesh>
        <mesh position={[-0.18, 0.05, 0.42]}>
          <sphereGeometry args={[0.08, 12, 12]} />
          <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={2} />
        </mesh>
        <mesh position={[0.18, 0.05, 0.42]}>
          <sphereGeometry args={[0.08, 12, 12]} />
          <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={2} />
        </mesh>
        <mesh position={[0, -0.65, 0]}>
          <cylinderGeometry args={[0.35, 0.45, 0.5, 16]} />
          <meshStandardMaterial color="#141428" emissive="#ff2bd6" emissiveIntensity={0.3} />
        </mesh>
      </group>
    </Float>
  );
}

function FloatingCubes() {
  const positions = [
    [-4, 2.5, -3],
    [4.5, 1.8, -4],
    [2.5, -2.5, -2],
    [-2.8, -2, -3],
    [0, 3, -4],
  ];
  const colors = ['#00e5ff', '#b026ff', '#ff2bd6', '#39ff88', '#00e5ff'];
  return positions.map((pos, i) => (
    <Float key={i} speed={1 + i * 0.2} rotationIntensity={1.5} floatIntensity={2}>
      <mesh position={pos}>
        <boxGeometry args={[0.35, 0.35, 0.35]} />
        <meshStandardMaterial color={colors[i]} emissive={colors[i]} emissiveIntensity={0.8} wireframe />
      </mesh>
    </Float>
  ));
}

function BinaryParticles() {
  const chars = ['0', '1'];
  const items = Array.from({ length: 24 }).map((_, i) => ({
    pos: [(Math.random() - 0.5) * 12, (Math.random() - 0.5) * 8, -3 - Math.random() * 5],
    char: chars[i % 2],
  }));
  return items.map((it, i) => (
    <Float key={i} speed={0.6 + Math.random()} floatIntensity={2}>
      <Text position={it.pos} fontSize={0.3} color="#39ff88" anchorX="center" anchorY="middle">
        {it.char}
      </Text>
    </Float>
  ));
}

function OfferLetter() {
  return (
    <Float speed={0.8} rotationIntensity={0.3} floatIntensity={0.8}>
      <group position={[0, -0.3, -7]}>
        <mesh>
          <planeGeometry args={[1.4, 1.9]} />
          <meshStandardMaterial color="#fff8e0" emissive="#ffd700" emissiveIntensity={0.4} />
        </mesh>
        <Text position={[0, 0.5, 0.01]} fontSize={0.15} color="#8a6d00" anchorX="center">
          OFFER
        </Text>
        <Text position={[0, 0.25, 0.01]} fontSize={0.15} color="#8a6d00" anchorX="center">
          LETTER
        </Text>
      </group>
    </Float>
  );
}

function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 55 }}>
      <color attach="background" args={['#05040d']} />
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} color="#00e5ff" intensity={2.5} />
      <pointLight position={[-5, -3, 3]} color="#b026ff" intensity={2.5} />
      <pointLight position={[0, 2, -5]} color="#ff2bd6" intensity={1.5} />
      <Stars radius={80} depth={50} count={3000} factor={4} fade speed={0.5} />
      <Sparkles count={120} scale={14} size={2.5} speed={0.4} color="#00e5ff" />
      <FloatingKeyboard />
      <FloatingLaptop />
      <AIRobot />
      <FloatingCubes />
      <BinaryParticles />
      <OfferLetter />
    </Canvas>
  );
}

export default function Landing() {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <div className="canvas-bg">
        <HeroScene />
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
        }}
      >
        <motion.h1
          className="neon-text font-title"
          style={{ fontSize: 'clamp(2rem, 6vw, 4rem)', textAlign: 'center', margin: 0 }}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
           INTERVIEW QUEST
        </motion.h1>

        <motion.p
          className="neon-text-purple"
          style={{ fontSize: 'clamp(1rem, 2.5vw, 1.4rem)', marginTop: 10, letterSpacing: 2 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          "Level Up Your Career"
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7 }}
          className="mt-4"
        >
          <GlowButton onClick={() => navigate('/map')}>▶ Start Mission</GlowButton>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1.6 }}
          style={{ marginTop: 40, fontSize: '0.85rem' }}
        >
          The Ultimate Placement Challenge
        </motion.p>
      </div>
    </PageTransition>
  );
}
