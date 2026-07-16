import { useNavigate } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { Float, Sparkles, Text } from '@react-three/drei';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition.jsx';
import GlowButton from '../components/GlowButton.jsx';
import AchievementBadge from '../components/AchievementBadge.jsx';
import Confetti from '../components/Confetti.jsx';
import { useGame } from '../context/GameContext.jsx';

function GoldenOfferLetter() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
      <color attach="background" args={['#05040d']} />
      <ambientLight intensity={0.7} />
      <pointLight position={[3, 3, 3]} color="#ffd700" intensity={3} />
      <pointLight position={[-3, -2, 2]} color="#b026ff" intensity={2} />
      <Sparkles count={150} scale={10} size={3} speed={0.6} color="#ffd700" />
      <Float speed={1.2} rotationIntensity={0.6} floatIntensity={1.4}>
        <group>
          <mesh>
            <planeGeometry args={[2.2, 3]} />
            <meshStandardMaterial color="#fff8e0" emissive="#ffd700" emissiveIntensity={0.6} />
          </mesh>
          <Text position={[0, 1, 0.02]} fontSize={0.22} color="#8a6d00" anchorX="center">
            OFFER LETTER
          </Text>
          <Text position={[0, 0.5, 0.02]} fontSize={0.14} color="#8a6d00" anchorX="center" maxWidth={1.8}>
            Congratulations, Future
          </Text>
          <Text position={[0, 0.25, 0.02]} fontSize={0.14} color="#8a6d00" anchorX="center" maxWidth={1.8}>
            Software Engineer!
          </Text>
          <Text position={[0, -1.1, 0.02]} fontSize={0.5} anchorX="center">
            🏆
          </Text>
        </group>
      </Float>
    </Canvas>
  );
}

export default function Victory() {
  const navigate = useNavigate();
  const { xp, level, bestCombo, finalScore, resetGame } = useGame();

  const playAgain = () => {
    resetGame();
    navigate('/');
  };

  return (
    <PageTransition>
      <Confetti count={90} />
      <div className="canvas-bg">
        <GoldenOfferLetter />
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
          textAlign: 'center',
        }}
      >
        <motion.h1
          className="neon-text-green font-title"
          style={{ fontSize: 'clamp(1.8rem, 5vw, 3rem)' }}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          🏆 Congratulations
        </motion.h1>
        <motion.h2
          className="neon-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Mission Complete
        </motion.h2>
        <motion.p
          className="neon-text-purple"
          style={{ fontSize: '1.1rem' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Future Software Engineer Unlocked
        </motion.p>

        <motion.div
          className="glass card mt-3"
          style={{ minWidth: 280 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <p style={{ margin: '4px 0' }}>Final Level: <strong>{level}</strong></p>
          <p style={{ margin: '4px 0' }}>Total XP: <strong>{xp}</strong></p>
          <p style={{ margin: '4px 0' }}>Best DSA Combo: <strong>{bestCombo}x</strong></p>
          <p style={{ margin: '4px 0' }}>Boss Battle XP: <strong>{finalScore}</strong></p>
        </motion.div>

        <motion.div
          style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-3"
        >
          <AchievementBadge icon="🏅" text="Resume Master" color="var(--neon-blue)" />
          <AchievementBadge icon="🧠" text="DSA Champion" color="var(--neon-purple)" />
          <AchievementBadge icon="🐞" text="Bug Slayer" color="var(--neon-green)" />
          <AchievementBadge icon="🎤" text="Interview Pro" color="var(--neon-pink)" />
          <AchievementBadge icon="👑" text="Boss Defeated" color="#ffd700" />
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="mt-4">
          <GlowButton onClick={playAgain}>🔁 Play Again</GlowButton>
        </motion.div>
      </div>
    </PageTransition>
  );
}
