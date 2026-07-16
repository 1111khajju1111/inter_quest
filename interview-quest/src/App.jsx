import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Landing from './pages/Landing.jsx';
import MissionMap from './pages/MissionMap.jsx';
import Mission1Resume from './pages/Mission1Resume.jsx';
import Mission2DSA from './pages/Mission2DSA.jsx';
import Mission3Bugs from './pages/Mission3Bugs.jsx';
import Mission4Interview from './pages/Mission4Interview.jsx';
import Mission5Boss from './pages/Mission5Boss.jsx';
import Victory from './pages/Victory.jsx';

export default function App() {
  const location = useLocation();
  const showNav = location.pathname !== '/';

  return (
    <div className="app-shell">
      {showNav && <Navbar />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Landing />} />
          <Route path="/map" element={<MissionMap />} />
          <Route path="/mission/resume" element={<Mission1Resume />} />
          <Route path="/mission/dsa" element={<Mission2DSA />} />
          <Route path="/mission/bugs" element={<Mission3Bugs />} />
          <Route path="/mission/interview" element={<Mission4Interview />} />
          <Route path="/mission/boss" element={<Mission5Boss />} />
          <Route path="/victory" element={<Victory />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}
