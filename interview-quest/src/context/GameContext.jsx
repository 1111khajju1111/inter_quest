import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { loadState, saveState, resetState, levelFromXP, xpIntoLevel, MISSION_ORDER } from '../utils/storage';

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [state, setState] = useState(() => loadState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  const addXP = useCallback((amount) => {
    setState((prev) => ({ ...prev, xp: Math.max(0, prev.xp + amount) }));
  }, []);

  const completeMission = useCallback((missionId) => {
    setState((prev) => ({
      ...prev,
      missionsCompleted: { ...prev.missionsCompleted, [missionId]: true },
    }));
  }, []);

  const setBestCombo = useCallback((combo) => {
    setState((prev) => ({ ...prev, bestCombo: Math.max(prev.bestCombo, combo) }));
  }, []);

  const setFinalScore = useCallback((score) => {
    setState((prev) => ({ ...prev, finalScore: score }));
  }, []);

  const resetGame = useCallback(() => {
    const fresh = resetState();
    setState(fresh);
  }, []);

  const isMissionUnlocked = useCallback(
    (missionId) => {
      const idx = MISSION_ORDER.indexOf(missionId);
      if (idx <= 0) return true;
      const prevMission = MISSION_ORDER[idx - 1];
      return !!state.missionsCompleted[prevMission];
    },
    [state.missionsCompleted]
  );

  const value = {
    ...state,
    level: levelFromXP(state.xp),
    xpIntoLevel: xpIntoLevel(state.xp),
    addXP,
    completeMission,
    setBestCombo,
    setFinalScore,
    resetGame,
    isMissionUnlocked,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
