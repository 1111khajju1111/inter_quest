// Simple localStorage wrapper — the whole game persists here, no backend needed.

const STORAGE_KEY = 'interview-quest-save';

export const MISSION_ORDER = ['resume', 'dsa', 'bugs', 'interview', 'boss'];

const defaultState = {
  xp: 0,
  missionsCompleted: {
    resume: false,
    dsa: false,
    bugs: false,
    interview: false,
    boss: false,
  },
  bestCombo: 0,
  finalScore: 0,
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    const parsed = JSON.parse(raw);
    return { ...defaultState, ...parsed, missionsCompleted: { ...defaultState.missionsCompleted, ...(parsed.missionsCompleted || {}) } };
  } catch (e) {
    return { ...defaultState };
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // ignore quota errors
  }
}

export function resetState() {
  localStorage.removeItem(STORAGE_KEY);
  return { ...defaultState };
}

// Level curve: every 150 XP = 1 level
export function levelFromXP(xp) {
  return Math.floor(xp / 150) + 1;
}

export function xpIntoLevel(xp) {
  return xp % 150;
}
