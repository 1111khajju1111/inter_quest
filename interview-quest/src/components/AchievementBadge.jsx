import { motion } from 'framer-motion';

export default function AchievementBadge({ icon = '🏅', text, color = 'var(--neon-blue)' }) {
  return (
    <motion.div
      className="badge glass"
      style={{ border: `1px solid ${color}`, boxShadow: `0 0 12px ${color}` }}
      initial={{ opacity: 0, y: 10, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 14 }}
    >
      <span>{icon}</span>
      <span>{text}</span>
    </motion.div>
  );
}
