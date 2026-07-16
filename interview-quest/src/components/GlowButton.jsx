import { motion } from 'framer-motion';

export default function GlowButton({ children, onClick, className = '', disabled = false, size }) {
  return (
    <motion.button
      className={`glow-btn ${size === 'small' ? 'small' : ''} ${className}`}
      onClick={onClick}
      disabled={disabled}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
}
