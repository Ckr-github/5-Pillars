export type PillarId = 1 | 2 | 3 | 4 | 5;

export type ScreenId =
  | 'welcome'
  | 'intro'
  | 'hub'
  | 'pillar'
  | 'hall'
  | 'certificate';

export type PillarPhase = 'learning' | 'gameplay' | 'reward';

export type PlayerRank = 'Explorer' | 'Practitioner' | 'Champion' | 'Architect';

export interface PillarCompletion {
  pillarId: PillarId;
  score: number;
  maxScore: number;
  badge: string;
  artifact: string;
  coinsEarned: number;
  xpEarned: number;
  completedAt: string;
  highlights: string[];
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: string;
  conditionLabel: string;
}

export interface ShopItem {
  id: string;
  name: string;
  cost: number;
  description: string;
  pillarHint: string;
  icon: string;
}

export interface GameState {
  playerName: string;
  playerRole: string;
  screen: ScreenId;
  activePillar: PillarId | null;
  pillarPhase: PillarPhase;
  xp: number;
  coins: number;
  unlockedPillar: number;
  demoUnlockAll: boolean;
  completedPillars: Record<PillarId, PillarCompletion | null>;
  achievements: string[];
  purchasedItems: string[];
  soundEnabled: boolean;
  introCompleted: boolean;
}

export interface PillarMeta {
  id: PillarId;
  title: string;
  shortTitle: string;
  subtitle: string;
  zoneName: string;
  learningModality: string;
  gameplayName: string;
  coreConcepts: string[];
  badgeName: string;
  artifactName: string;
  rewardCoins: number;
  rewardXp: number;
  accentColor: string;
  glowColor: string;
  summaryLine: string;
}
