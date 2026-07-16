import { Canvas } from '@react-three/fiber';
import { Stars, Sparkles } from '@react-three/drei';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition.jsx';
import MissionPortal from '../components/MissionPortal.jsx';
import { useGame } from '../context/GameContext.jsx';

const missions = [
  { id: 'resume', label: 'Resume Portal', icon: '📄', path: '/mission/resume', position: [-4.5, 1.2, 0] },
  { id: 'dsa', label: 'DSA Arena', icon: '🧠', path: '/mission/dsa', position: [-2.2, -1.4, -1] },
  { id: 'bugs', label: 'Bug Hunter', icon: '🐞', path: '/mission/bugs', position: [0, 1.6, -2] },
  { id: 'interview', label: 'Interview Room', icon: '🎤', path: '/mission/interview', position: [2.2, -1.4, -1] },
  { id: 'boss', label: 'Final HR Boss', icon: '👑', path: '/mission/boss', position: [4.5, 1.2, 0] },
];

export default function MissionMap() {
  const navigate = useNavigate();
  const { missionsCompleted, isMissionUnlocked } = useGame();

  const statusFor = (id) => {
    if (missionsCompleted[id]) return 'completed';
    if (isMissionUnlocked(id)) return 'available';
    return 'locked';
  };

  return (
    <PageTransition>
      <div className="canvas-bg">
        <Canvas camera={{ position: [0, 0, 9], fov: 50 }}>
          <color attach="background" args={['#05040d']} />
          <ambientLight intensity={0.5} />
          <pointLight position={[5, 5, 5]} color="#00e5ff" intensity={2} />
          <pointLight position={[-5, -3, 3]} color="#b026ff" intensity={2} />
          <Stars radius={70} depth={45} count={2500} factor={3.5} fade speed={0.5} />
          <Sparkles count={100} scale={14} size={2} speed={0.3} color="#00e5ff" />
          {missions.map((m) => (
            <MissionPortal
              key={m.id}
              position={m.position}
              label={m.label}
              icon={m.icon}
              status={statusFor(m.id)}
              onEnter={() => navigate(m.path)}
            />
          ))}
        </Canvas>
      </div>

      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', marginTop: '10vh', padding: '0 16px' }}>
        <motion.h2
          className="neon-text font-title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Choose Your Mission
        </motion.h2>
        <p style={{ opacity: 0.7 }}>Tap a glowing portal to enter. Complete missions in order to unlock the next.</p>
      </div>
    </PageTransition>
  );
}
