import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition.jsx';
import GlowButton from '../components/GlowButton.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { useGame } from '../context/GameContext.jsx';
import { bossQuestions } from '../data/bossQuestions.js';

function BossModel({ hit }) {
  return (
    <Canvas camera={{ position: [0, 0.5, 5], fov: 45 }}>
      <color attach="background" args={['#05040d']} />
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 3, 3]} color="#ff2bd6" intensity={3} />
      <pointLight position={[-3, -2, 2]} color="#b026ff" intensity={2} />
      <Sparkles count={60} scale={7} size={2.5} speed={0.5} color="#ff2bd6" />
      <Float speed={hit ? 4 : 1.5} rotationIntensity={0.4} floatIntensity={hit ? 2 : 0.8}>
        <group scale={hit ? 0.92 : 1}>
          <mesh>
            <icosahedronGeometry args={[0.9, 1]} />
            <meshStandardMaterial color="#1a1a30" emissive="#ff2bd6" emissiveIntensity={hit ? 1.6 : 0.7} wireframe={hit} />
          </mesh>
          <mesh position={[-0.3, 0.15, 0.75]}>
            <sphereGeometry args={[0.1, 12, 12]} />
            <meshStandardMaterial color="#ff2bd6" emissive="#ff2bd6" emissiveIntensity={2.5} />
          </mesh>
          <mesh position={[0.3, 0.15, 0.75]}>
            <sphereGeometry args={[0.1, 12, 12]} />
            <meshStandardMaterial color="#ff2bd6" emissive="#ff2bd6" emissiveIntensity={2.5} />
          </mesh>
        </group>
      </Float>
    </Canvas>
  );
}

export default function Mission5Boss() {
  const navigate = useNavigate();
  const { addXP, completeMission, setFinalScore } = useGame();
  const [index, setIndex] = useState(0);
  const [health, setHealth] = useState(100);
  const [selected, setSelected] = useState(null);
  const [hit, setHit] = useState(false);
  const [xpGained, setXpGained] = useState(0);
  const [defeated, setDefeated] = useState(false);

  const current = bossQuestions[index];
  const isLast = index === bossQuestions.length - 1;
  const damagePerHit = Math.ceil(100 / bossQuestions.length);

  const pick = (i) => {
    if (selected !== null || defeated) return;
    setSelected(i);
    if (i === current.answer) {
      addXP(30);
      setXpGained((x) => x + 30);
      setHit(true);
      setTimeout(() => setHit(false), 300);
      setHealth((h) => Math.max(0, h - damagePerHit));
    }
  };

  const next = () => {
    if (health <= 0 || isLast) {
      completeMission('boss');
      setFinalScore(xpGained);
      setDefeated(true);
      setTimeout(() => navigate('/victory'), 1200);
    } else {
      setIndex(index + 1);
      setSelected(null);
    }
  };

  return (
    <PageTransition>
      <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: 850, padding: '100px 20px 40px' }}>
        <div className="center-col">
          <h2 className="neon-text-purple font-title">👑 Final HR Boss</h2>
          <p style={{ opacity: 0.7 }}>5 rapid-fire questions. Every correct answer damages the boss.</p>
        </div>

        <div className="glass card mt-3">
          <ProgressBar percent={health} variant="health" label="Boss Health" />
        </div>

        {!defeated ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="grid-2 mt-3"
            >
              <div className="glass" style={{ height: 300, overflow: 'hidden' }}>
                <BossModel hit={hit} />
              </div>

              <div className="glass card">
                <p style={{ opacity: 0.7, fontSize: '0.8rem' }}>
                  Question {index + 1}/{bossQuestions.length}
                </p>
                <h3 style={{ marginTop: 0 }}>{current.question}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {current.options.map((opt, i) => {
                    let borderColor = 'var(--border-glow)';
                    if (selected !== null) {
                      if (i === current.answer) borderColor = 'var(--neon-green)';
                      else if (i === selected) borderColor = 'var(--neon-pink)';
                    }
                    return (
                      <motion.button
                        key={i}
                        onClick={() => pick(i)}
                        whileHover={{ scale: selected === null ? 1.02 : 1 }}
                        className="glass"
                        style={{
                          padding: '10px 14px',
                          textAlign: 'left',
                          color: '#eaf6ff',
                          cursor: selected === null ? 'pointer' : 'default',
                          borderColor,
                          fontSize: '0.9rem',
                        }}
                      >
                        {opt}
                      </motion.button>
                    );
                  })}
                </div>
                {selected !== null && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="center-col mt-2">
                    <GlowButton onClick={next}>{isLast || health <= 0 ? 'Finish Battle 🏁' : 'Next ▶'}</GlowButton>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        ) : (
          <motion.div
            className="glass card center-col mt-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h3 className="neon-text-green">Boss Defeated! 🎉</h3>
            <p>Redirecting to your victory screen...</p>
          </motion.div>
        )}
      </div>
    </PageTransition>
  );
}
