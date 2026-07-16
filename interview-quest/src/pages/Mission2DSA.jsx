import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition.jsx';
import AmbientBackground from '../components/AmbientBackground.jsx';
import GlowButton from '../components/GlowButton.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { useGame } from '../context/GameContext.jsx';
import { dsaQuestions } from '../data/dsaQuestions.js';

export default function Mission2DSA() {
  const navigate = useNavigate();
  const { addXP, completeMission, setBestCombo } = useGame();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [xpGained, setXpGained] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = dsaQuestions[index];
  const isLast = index === dsaQuestions.length - 1;

  const pick = (i) => {
    if (selected !== null) return;
    setSelected(i);
    const correct = i === current.answer;
    if (correct) {
      const newCombo = combo + 1;
      setCombo(newCombo);
      setMaxCombo((m) => Math.max(m, newCombo));
      const bonus = 10 + Math.min(newCombo, 5) * 2; // combo bonus, capped
      addXP(bonus);
      setXpGained((x) => x + bonus);
    } else {
      setCombo(0);
    }
  };

  const next = () => {
    if (isLast) {
      setBestCombo(maxCombo);
      completeMission('dsa');
      setFinished(true);
    } else {
      setIndex(index + 1);
      setSelected(null);
    }
  };

  return (
    <PageTransition>
      <AmbientBackground tint="#b026ff" />
      <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: 700, padding: '100px 20px 40px' }}>
        <div className="center-col">
          <h2 className="neon-text font-title">🧠 DSA Arena</h2>
          <p style={{ opacity: 0.7 }}>Answer fast, chain correct answers for combo XP bonuses.</p>
          <div style={{ width: 280, marginTop: 6 }}>
            <ProgressBar percent={((index + (finished ? 1 : 0)) / dsaQuestions.length) * 100} label={`Question ${Math.min(index + 1, dsaQuestions.length)}/${dsaQuestions.length}`} />
          </div>
          <AnimatePresence>
            {combo > 1 && !finished && (
              <motion.div
                key={combo}
                initial={{ opacity: 0, scale: 0.5, y: -10 }}
                animate={{ opacity: 1, scale: 1.1, y: 0 }}
                exit={{ opacity: 0 }}
                className="badge mt-2"
                style={{ background: 'rgba(255,215,0,0.15)', border: '1px solid #ffd700', color: '#ffd700' }}
              >
                🔥 {combo}x Combo!
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {!finished ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              className="glass card mt-3"
            >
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
                  <GlowButton onClick={next}>{isLast ? 'Finish Mission 🏁' : 'Next Question ▶'}</GlowButton>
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
            <h3 className="neon-text-green">Arena Cleared!</h3>
            <p>XP earned: {xpGained} • Best combo: {maxCombo}x</p>
            <GlowButton onClick={() => navigate('/map')} className="mt-2">
              Back to Map 🗺
            </GlowButton>
          </motion.div>
        )}
      </div>
    </PageTransition>
  );
}
