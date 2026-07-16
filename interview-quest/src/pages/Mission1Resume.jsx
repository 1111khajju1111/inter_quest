import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition.jsx';
import AmbientBackground from '../components/AmbientBackground.jsx';
import GlowButton from '../components/GlowButton.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { useGame } from '../context/GameContext.jsx';
import { resumeRounds } from '../data/resumeData.js';

export default function Mission1Resume() {
  const navigate = useNavigate();
  const { addXP, completeMission } = useGame();
  const [round, setRound] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [xpGained, setXpGained] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = resumeRounds[round];

  const choose = (choice) => {
    if (feedback) return;
    const isCorrect = choice === current.correct;
    if (isCorrect) {
      addXP(20);
      setXpGained((x) => x + 20);
    }
    setFeedback({ correct: isCorrect, message: isCorrect ? current.successMessage : current.failMessage });
  };

  const next = () => {
    setFeedback(null);
    if (round + 1 < resumeRounds.length) {
      setRound(round + 1);
    } else {
      completeMission('resume');
      setFinished(true);
    }
  };

  return (
    <PageTransition>
      <AmbientBackground tint="#00e5ff" />
      <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: 900, padding: '100px 20px 40px' }}>
        <div className="center-col">
          <h2 className="neon-text font-title">📄 Resume Portal</h2>
          <p style={{ opacity: 0.7 }}>Compare the two resumes. Pick the one HR would actually shortlist.</p>
          <div style={{ width: 260, marginTop: 10 }}>
            <ProgressBar percent={((round + (finished ? 1 : 0)) / resumeRounds.length) * 100} label="Mission Progress" />
          </div>
        </div>

        {!finished ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={round}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              className="mt-4"
            >
              <div className="grid-2">
                {['A', 'B'].map((key) => {
                  const resume = key === 'A' ? current.resumeA : current.resumeB;
                  return (
                    <motion.div
                      key={key}
                      className="glass card"
                      whileHover={{ scale: feedback ? 1 : 1.02 }}
                      onClick={() => choose(key)}
                      style={{
                        cursor: feedback ? 'default' : 'pointer',
                        borderColor:
                          feedback && current.correct === key
                            ? 'var(--neon-green)'
                            : feedback && current.correct !== key
                            ? 'var(--neon-pink)'
                            : undefined,
                      }}
                    >
                      <h3 className="card-title neon-text">{resume.title}</h3>
                      <ul style={{ paddingLeft: 18, lineHeight: 1.6, fontSize: '0.9rem' }}>
                        {resume.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </motion.div>
                  );
                })}
              </div>

              <AnimatePresence>
                {feedback && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="glass card mt-3 center-col"
                    style={{ borderColor: feedback.correct ? 'var(--neon-green)' : 'var(--neon-pink)' }}
                  >
                    <p style={{ fontSize: '1.1rem' }}>{feedback.message}</p>
                    <GlowButton onClick={next} className="mt-2">
                      {round + 1 < resumeRounds.length ? 'Next Round ▶' : 'Finish Mission 🏁'}
                    </GlowButton>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        ) : (
          <motion.div
            className="glass card center-col mt-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h3 className="neon-text-green">Mission Complete!</h3>
            <p>You earned {xpGained} XP.</p>
            <GlowButton onClick={() => navigate('/map')} className="mt-2">
              Back to Map 🗺
            </GlowButton>
          </motion.div>
        )}
      </div>
    </PageTransition>
  );
}
