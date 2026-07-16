import { useMemo } from 'react';
import { motion } from 'framer-motion';

const COLORS = ['#00e5ff', '#b026ff', '#ff2bd6', '#39ff88', '#ffd700'];

// Pure CSS/Framer-Motion confetti — no external libs, no assets, no network needed.
export default function Confetti({ count = 80 }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 3 + Math.random() * 2.5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotate: Math.random() * 360,
        size: 6 + Math.random() * 8,
      })),
    [count]
  );

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 5, overflow: 'hidden' }}>
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: '-10vh', x: `${p.left}vw`, opacity: 1, rotate: 0 }}
          animate={{ y: '110vh', rotate: p.rotate + 360 }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            width: p.size,
            height: p.size * 0.5,
            background: p.color,
            boxShadow: `0 0 6px ${p.color}`,
          }}
        />
      ))}
    </div>
  );
}
