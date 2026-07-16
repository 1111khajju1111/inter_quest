import { motion } from 'framer-motion';

export default function ProgressBar({ percent, variant = 'progress', label }) {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <div style={{ width: '100%' }}>
      {label && (
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: 4 }}>
          <span>{label}</span>
          <span>{Math.round(clamped)}%</span>
        </div>
      )}
      <div className="progress-track">
        <motion.div
          className={variant === 'health' ? 'health-fill' : 'progress-fill'}
          animate={{ width: `${clamped}%` }}
          transition={{ type: 'spring', stiffness: 80, damping: 18 }}
        />
      </div>
    </div>
  );
}
