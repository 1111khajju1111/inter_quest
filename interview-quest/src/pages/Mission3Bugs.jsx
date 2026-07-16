import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition.jsx';
import AmbientBackground from '../components/AmbientBackground.jsx';
import GlowButton from '../components/GlowButton.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { useGame } from '../context/GameContext.jsx';
import { bugQuestions } from '../data/bugQuestions.js';

// Simple radial "explosion" burst made of animated particles - no external assets.
function Explosion() {
  const particles = Array.from({ length: 16 });
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {particles.map((_, i) => {
        const angle = (i / particles.length) * Math.PI * 2;
        const distance = 80 + Math.random() * 60;
        return (
          <motion.div
            key={i}
            initial={{ x: '50%', y: '50%', opacity: 1, scale: 1 }}
            animate={{
              x: `calc(50% + ${Math.cos(angle) * distance}px)`,
              y: `calc(50% + ${Math.sin(angle) * distance}px)`,
              opacity: 0,
              scale: 0.3,
            }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: i % 2 === 0 ? '#39ff88' : '#00e5ff',
              boxShadow: '0 0 10px currentColor',
            }}
          />
        );
      })}
    </div>
  );
}

export default function Mission3Bugs() {
  const navigate = useNavigate();
  const { addXP, completeMission } = useGame();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [xpGained, setXpGained] = useState(0);
  const [finished, setFinished] = useState(false);
  const [shake, setShake] = useState(false);
  const [showExplosion, setShowExplosion] = useState(false);

  const current = bugQuestions[index];
  const isLast = index === bugQuestions.length - 1;

  const pick = (i) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === current.answer) {
      addXP(25);
      setXpGained((x) => x + 25);
      setShowExplosion(true);
      setTimeout(() => setShowExplosion(false), 800);
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 400);
    }
  };

  const next = () => {
    if (isLast) {
      completeMission('bugs');
      setFinished(true);
    } else {
      setIndex(index + 1);
      setSelected(null);
    }
  };

  return (
    <PageTransition>
      <AmbientBackground tint="#39ff88" />
      <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: 750, padding: '100px 20px 40px' }}>
        <div className="center-col">
          <h2 className="neon-text font-title">🐞 Bug Hunter</h2>
          <p style={{ opacity: 0.7 }}>Find the bug in the holographic code editor.</p>
          <div style={{ width: 280, marginTop: 6 }}>
            <ProgressBar percent={((index + (finished ? 1 : 0)) / bugQuestions.length) * 100} label={`Snippet ${Math.min(index + 1, bugQuestions.length)}/${bugQuestions.length}`} />
          </div>
        </div>

        {!finished ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              className={`glass card mt-3 ${shake ? 'shake' : ''}`}
              style={{ position: 'relative', overflow: 'hidden' }}
            >
              {showExplosion && <Explosion />}
              <pre
                style={{
                  background: 'rgba(0,0,0,0.4)',
                  border: '1px solid rgba(0,229,255,0.3)',
                  borderRadius: 10,
                  padding: 16,
                  fontSize: '0.85rem',
                  overflowX: 'auto',
                  color: '#39ff88',
                  fontFamily: 'monospace',
                }}
              >
                {current.code}
              </pre>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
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
                        padding: '12px 16px',
                        textAlign: 'left',
                        color: '#eaf6ff',
                        cursor: selected === null ? 'pointer' : 'default',
                        borderColor,
                      }}
                    >
                      {opt}
                    </motion.button>
                  );
                })}
              </div>
              {selected !== null && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="center-col mt-2">
                  <GlowButton onClick={next}>{isLast ? 'Finish Mission 🏁' : 'Next Bug ▶'}</GlowButton>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        ) : (
          <motion.div
            className="glass card center-col mt-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h3 className="neon-text-green">All Bugs Squashed!</h3>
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
