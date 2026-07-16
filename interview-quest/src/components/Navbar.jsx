import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { useGame } from '../context/GameContext.jsx';
import { MISSION_ORDER } from '../utils/storage';

export default function Navbar() {
  const { xp, level, xpIntoLevel, missionsCompleted } = useGame();
  const location = useLocation();
  const completedCount = MISSION_ORDER.filter((m) => missionsCompleted[m]).length;

  return (
    <motion.div
      className="navbar"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Link to="/map" className="glass navbar-stat neon-text" style={{ textDecoration: 'none' }}>
        🎮 INTERVIEW QUEST
      </Link>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <div className="glass navbar-stat neon-text-green">⭐ LVL {level}</div>
        <div className="glass navbar-stat" style={{ minWidth: 140 }}>
          <span className="neon-text">XP</span>
          <div className="progress-track" style={{ width: 90 }}>
            <div className="progress-fill" style={{ width: `${(xpIntoLevel / 150) * 100}%` }} />
          </div>
        </div>
        <div className="glass navbar-stat neon-text-purple">
          🗺 {completedCount}/{MISSION_ORDER.length} Missions
        </div>
      </div>
    </motion.div>
  );
}
