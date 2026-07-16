import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition.jsx';
import GlowButton from '../components/GlowButton.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { useGame } from '../context/GameContext.jsx';
import { interviewQuestions } from '../data/interviewQuestions.js';

// A simple stylized humanoid interviewer avatar built from primitives.
// reaction: 'neutral' | 'nod' (after best answer shown)
function InterviewerAvatar({ reaction }) {
  return (
    <Canvas camera={{ position: [0, 0.5, 4], fov: 45 }}>
      <color attach="background" args={['#05040d']} />
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 3, 3]} color="#00e5ff" intensity={2} />
      <pointLight position={[-3, 1, 2]} color="#b026ff" intensity={2} />
      <Sparkles count={40} scale={6} size={2} speed={0.3} color="#00e5ff" />
      <Float speed={reaction === 'nod' ? 3 : 1} rotationIntensity={reaction === 'nod' ? 0.6 : 0.2} floatIntensity={0.5}>
        <group position={[0, -0.3, 0]} rotation={[reaction === 'nod' ? 0.15 : 0, 0, 0]}>
          {/* head */}
          <mesh position={[0, 1.1, 0]}>
            <sphereGeometry args={[0.45, 24, 24]} />
            <meshStandardMaterial color="#1a1a30" emissive="#00e5ff" emissiveIntensity={0.4} />
          </mesh>
          {/* eyes */}
          <mesh position={[-0.15, 1.15, 0.4]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={2} />
          </mesh>
          <mesh position={[0.15, 1.15, 0.4]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={2} />
          </mesh>
          {/* body / suit */}
          <mesh position={[0, 0.3, 0]}>
            <cylinderGeometry args={[0.5, 0.65, 1.2, 20]} />
            <meshStandardMaterial color="#141428" emissive="#b026ff" emissiveIntensity={0.25} />
          </mesh>
          {/* tie accent */}
          <mesh position={[0, 0.5, 0.5]}>
            <boxGeometry args={[0.12, 0.5, 0.05]} />
            <meshStandardMaterial color="#ff2bd6" emissive="#ff2bd6" emissiveIntensity={0.8} />
          </mesh>
        </group>
      </Float>
      {/* table */}
      <mesh position={[0, -1.1, 1]}>
        <boxGeometry args={[2.4, 0.1, 1]} />
        <meshStandardMaterial color="#0a0a18" emissive="#00e5ff" emissiveIntensity={0.2} />
      </mesh>
    </Canvas>
  );
}

export default function Mission4Interview() {
  const navigate = useNavigate();
  const { addXP, completeMission } = useGame();
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [xpGained, setXpGained] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = interviewQuestions[index];
  const isLast = index === interviewQuestions.length - 1;

  const reveal = () => {
    if (revealed) return;
    setRevealed(true);
    addXP(15);
    setXpGained((x) => x + 15);
  };

  const next = () => {
    if (isLast) {
      completeMission('interview');
      setFinished(true);
    } else {
      setIndex(index + 1);
      setRevealed(false);
    }
  };

  return (
    <PageTransition>
      <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: 850, padding: '100px 20px 40px' }}>
        <div className="center-col">
          <h2 className="neon-text font-title">🎤 Interview Room</h2>
          <p style={{ opacity: 0.7 }}>Face the AI interviewer. Reveal the best answer for each question.</p>
          <div style={{ width: 280, marginTop: 6 }}>
            <ProgressBar percent={((index + (finished ? 1 : 0)) / interviewQuestions.length) * 100} label={`Question ${Math.min(index + 1, interviewQuestions.length)}/${interviewQuestions.length}`} />
          </div>
        </div>

        {!finished ? (
          <div className="grid-2 mt-3">
            <div className="glass" style={{ height: 320, overflow: 'hidden' }}>
              <InterviewerAvatar reaction={revealed ? 'nod' : 'neutral'} />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                className="glass card"
              >
                <h3 style={{ marginTop: 0 }} className="neon-text-purple">
                  "{current.question}"
                </h3>

                {!revealed ? (
                  <GlowButton onClick={reveal} className="mt-2">
                    Show Best Answer 💡
                  </GlowButton>
                ) : (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <p style={{ fontSize: '0.95rem', lineHeight: 1.5 }}>{current.bestAnswer}</p>
                    <GlowButton onClick={next} className="mt-2">
                      {isLast ? 'Finish Mission 🏁' : 'Next Question ▶'}
                    </GlowButton>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            className="glass card center-col mt-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h3 className="neon-text-green">Interview Cleared!</h3>
            <p>XP earned: {xpGained}</p>
            <GlowButton onClick={() => navigate('/map')} className="mt-2">
              Back to Map 🗺
            </GlowButton>
          </motion.div>
        )}
      </div>
    </PageTransition>
  );
}
