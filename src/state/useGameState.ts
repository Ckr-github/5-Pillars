import { useCallback, useEffect, useState } from 'react';
import { PILLARS } from '../data/courseData';
import { GameState, PillarCompletion, PillarId, PillarPhase, ScreenId } from '../types/game';
import { sound } from '../utils/sound';

const STORAGE_KEY = 'tcs_5_pillars_quest_v1';

const DEFAULT_STATE: GameState = {
  playerName: 'Alex Mercer',
  playerRole: 'TCS Transformation Associate',
  screen: 'welcome',
  activePillar: null,
  pillarPhase: 'learning',
  xp: 0,
  coins: 50,
  unlockedPillar: 1,
  demoUnlockAll: false,
  completedPillars: {
    1: null,
    2: null,
    3: null,
    4: null,
    5: null,
  },
  achievements: [],
  purchasedItems: [],
  soundEnabled: true,
  introCompleted: false,
};

function loadInitialState(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<GameState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      completedPillars: {
        ...DEFAULT_STATE.completedPillars,
        ...(parsed.completedPillars ?? {}),
      },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useGameState() {
  const [state, setState] = useState<GameState>(loadInitialState);

  useEffect(() => {
    sound.enabled = state.soundEnabled;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  const setPlayerProfile = useCallback((playerName: string, playerRole: string) => {
    setState((prev) => ({
      ...prev,
      playerName: playerName.trim() || 'TCS Associate',
      playerRole: playerRole.trim() || 'AI Practitioner',
    }));
  }, []);

  const navigate = useCallback((screen: ScreenId) => {
    sound.click();
    setState((prev) => ({ ...prev, screen }));
  }, []);

  const completeIntro = useCallback(() => {
    sound.success();
    setState((prev) => {
      const nextAchievements = prev.achievements.includes('transformation_explorer')
        ? prev.achievements
        : [...prev.achievements, 'transformation_explorer'];
      return {
        ...prev,
        introCompleted: true,
        screen: 'hub',
        achievements: nextAchievements,
      };
    });
  }, []);

  const enterPillar = useCallback((pillarId: PillarId, phase: PillarPhase = 'learning') => {
    sound.click();
    setState((prev) => ({
      ...prev,
      screen: 'pillar',
      activePillar: pillarId,
      pillarPhase: phase,
    }));
  }, []);

  const setPillarPhase = useCallback((pillarPhase: PillarPhase) => {
    sound.click();
    setState((prev) => ({ ...prev, pillarPhase }));
  }, []);

  const spendCoins = useCallback((amount: number): boolean => {
    let success = false;
    setState((prev) => {
      if (prev.coins < amount) return prev;
      success = true;
      return { ...prev, coins: prev.coins - amount };
    });
    return success;
  }, []);

  const buyShopItem = useCallback((itemId: string, cost: number): boolean => {
    let bought = false;
    setState((prev) => {
      if (prev.purchasedItems.includes(itemId) || prev.coins < cost) return prev;
      bought = true;
      sound.pickup();
      return {
        ...prev,
        coins: prev.coins - cost,
        purchasedItems: [...prev.purchasedItems, itemId],
      };
    });
    return bought;
  }, []);

  const completePillarChallenge = useCallback(
    (pillarId: PillarId, score: number, maxScore: number, highlights: string[]) => {
      sound.fanfare();
      const meta = PILLARS.find((p) => p.id === pillarId)!;
      setState((prev) => {
        const alreadyDone = prev.completedPillars[pillarId] !== null;
        const prevScore = prev.completedPillars[pillarId]?.score ?? 0;

        const completion: PillarCompletion = {
          pillarId,
          score: Math.max(score, prevScore),
          maxScore,
          badge: meta.badgeName,
          artifact: meta.artifactName,
          coinsEarned: meta.rewardCoins,
          xpEarned: meta.rewardXp,
          completedAt: new Date().toISOString(),
          highlights,
        };

        const updatedCompleted = {
          ...prev.completedPillars,
          [pillarId]: completion,
        };

        const ach = new Set(prev.achievements);
        if (pillarId === 1) ach.add('innovation_hunter');
        if (pillarId === 2) ach.add('bridge_strategist');
        if (pillarId === 3) ach.add('trust_weaver');
        if (pillarId === 4) ach.add('roi_detective');
        if (score / maxScore >= 0.85) ach.add('fast_learner');
        const allDone = ([1, 2, 3, 4, 5] as PillarId[]).every((id) => updatedCompleted[id] !== null);
        if (allDone) ach.add('master_architect');

        return {
          ...prev,
          pillarPhase: 'reward',
          coins: alreadyDone ? prev.coins : prev.coins + meta.rewardCoins,
          xp: alreadyDone ? prev.xp : prev.xp + meta.rewardXp,
          unlockedPillar: Math.max(prev.unlockedPillar, Math.min(5, pillarId + 1)),
          completedPillars: updatedCompleted,
          achievements: Array.from(ach),
        };
      });
    },
    []
  );

  const toggleDemoUnlockAll = useCallback(() => {
    setState((prev) => ({ ...prev, demoUnlockAll: !prev.demoUnlockAll }));
  }, []);

  const toggleSound = useCallback(() => {
    setState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  }, []);

  const resetProgress = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
  }, []);

  const completedCount = ([1, 2, 3, 4, 5] as PillarId[]).filter(
    (id) => state.completedPillars[id] !== null
  ).length;

  const allPillarsCompleted = completedCount === 5;

  return {
    state,
    completedCount,
    allPillarsCompleted,
    setPlayerProfile,
    navigate,
    completeIntro,
    enterPillar,
    setPillarPhase,
    spendCoins,
    buyShopItem,
    completePillarChallenge,
    toggleDemoUnlockAll,
    toggleSound,
    resetProgress,
  };
}
