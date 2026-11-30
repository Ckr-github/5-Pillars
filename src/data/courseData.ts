import { AchievementDef, PillarMeta, ShopItem } from '../types/game';

export const PILLARS: PillarMeta[] = [
  {
    id: 1,
    title: 'tcs^AI Internal Transformation',
    shortTitle: 'tcs^AI Internal',
    subtitle: 'Customer Zero & AI-First Culture',
    zoneName: 'AI Foundry Lab',
    learningModality: 'Interactive MAX Story with Live Pauses',
    gameplayName: '3D Innovation Crystal Hunt + Sequence Memory Core',
    coreConcepts: [
      'Customer Zero',
      'AI Foundry',
      'AI Fluency',
      'AI Fridays',
      'Hackathons',
      'Ultimatix MAX Bot',
    ],
    badgeName: 'Innovation Catalyst',
    artifactName: 'Innovation Crystal',
    rewardCoins: 100,
    rewardXp: 100,
    accentColor: '#38bdf8',
    glowColor: 'rgba(56, 189, 248, 0.35)',
    summaryLine: 'Transform inside out by becoming Customer Zero before scaling AI to clients.',
  },
  {
    id: 2,
    title: 'Redefining All Services',
    shortTitle: 'Redefining Services',
    subtitle: 'Human + AI Service Autonomy Model',
    zoneName: 'Service Mountain',
    learningModality: 'Interactive Mentor Journey with Live Evolution',
    gameplayName: '3D Bridge Builder Expedition',
    coreConcepts: [
      'Level 1: Tool',
      'Level 2: Assistant',
      'Level 3: Supervised Agent',
      'Level 4: Autonomous Workforce',
      'Level 5: Agentic Enterprise',
    ],
    badgeName: 'Service Architect',
    artifactName: 'Service Compass',
    rewardCoins: 200,
    rewardXp: 150,
    accentColor: '#818cf8',
    glowColor: 'rgba(129, 140, 248, 0.35)',
    summaryLine: 'Reimagine every service line end-to-end across the 5-level Human + AI Autonomy framework.',
  },
  {
    id: 3,
    title: 'Future-Ready Talent Model',
    shortTitle: 'Future-Ready Talent',
    subtitle: 'AI Fluency, New Roles & Ways of Working',
    zoneName: 'Talent Maze',
    learningModality: 'Role-Based Interactive Comic Series',
    gameplayName: '3D Disappearing Tiles Maze + Trust Network Balance',
    coreConcepts: [
      'Learning by Doing',
      'AI Learning Coach',
      'AI as Thinking Partner',
      'Reskilling & AI-Native Hiring',
      'Intent · Energy · Expression',
    ],
    badgeName: 'Talent Builder',
    artifactName: 'Talent Beacon',
    rewardCoins: 300,
    rewardXp: 200,
    accentColor: '#c084fc',
    glowColor: 'rgba(192, 132, 252, 0.35)',
    summaryLine: 'People transformation drives tech transformation: move from learning AI to applying AI.',
  },
  {
    id: 4,
    title: 'Making AI Real for Clients',
    shortTitle: 'Making AI Real',
    subtitle: 'From Pilots to Measurable Enterprise ROI',
    zoneName: 'Transformation Control Center',
    learningModality: '3D Detective Desk Inspection (Anita & Rahul)',
    gameplayName: '3D Crisis Nodes + Investigation Board + Resource Control',
    coreConcepts: [
      'Get AI Ready / Lead with AI',
      'Innovate · Build · Scale',
      'Rapid Build Squads',
      'Enterprise AI Office',
      'Measurable ROI & Governance',
    ],
    badgeName: 'Value Creator',
    artifactName: 'Value Engine Core',
    rewardCoins: 400,
    rewardXp: 250,
    accentColor: '#34d399',
    glowColor: 'rgba(52, 211, 153, 0.35)',
    summaryLine: 'Design for scale from day one with clear ROI, Rapid Build Squads, and Enterprise AI governance.',
  },
  {
    id: 5,
    title: 'AI Ecosystem Play',
    shortTitle: 'AI Ecosystem Play',
    subtitle: 'Build-Partner-Acquire & Full-Stack AI',
    zoneName: 'Global Ecosystem Nexus',
    learningModality: 'Interactive Global Partner Stations',
    gameplayName: '3D Exploration + Alliance Strategy Board',
    coreConcepts: [
      'Build · Partner · Acquire',
      'TCS HyperVault',
      '4 Partnership Pillars',
      '5-Layer Infrastructure to Intelligence',
      'Ecosystem Orchestrator',
    ],
    badgeName: 'Ecosystem Orchestrator',
    artifactName: 'Ecosystem Nexus',
    rewardCoins: 500,
    rewardXp: 300,
    accentColor: '#fbbf24',
    glowColor: 'rgba(251, 191, 36, 0.35)',
    summaryLine: 'Orchestrate full-stack AI capabilities from Infrastructure to Intelligence with global partners.',
  },
];

export const THREE_SETS_OF_FIVE = [
  {
    title: '1. The 5 Pillars of Transformation',
    items: [
      'tcs^AI Internal Transformation — AI-first culture, AI Foundry & Customer Zero',
      'Redefining All Services — End-to-end redesign via Human + AI Autonomy',
      'Future-Ready Talent Model — Learning by doing, reskilling & AI-native hiring',
      'Making AI Real for Clients — Innovate, Build, Scale for measurable value',
      'AI Ecosystem Play — Build-Partner-Acquire & full-stack orchestration',
    ],
  },
  {
    title: '2. The 5 Levels of Human + AI Service Autonomy',
    items: [
      'Level 1: Tool — Humans do work using general-purpose AI tools (90% Human | 10% AI)',
      'Level 2: Assistant — Humans use integrated specialized AI assistants',
      'Level 3: Supervised Agent — AI agents execute tasks under human guardrails',
      'Level 4: Autonomous AI Workforce — AI agents run workflows; humans set goals & override',
      'Level 5: Agentic Enterprise — Self-learning AI operates full value chains (10% Human | 90% AI)',
    ],
  },
  {
    title: '3. The 5 Layers of Infrastructure to Intelligence',
    items: [
      'Layer 1: Infrastructure & Hardware — Scalable compute, cloud, chips & TCS HyperVault',
      'Layer 2: Data & Models — Enterprise data foundations & foundation/domain AI models',
      'Layer 3: Frameworks & Tools — Platforms, orchestration & governance frameworks',
      'Layer 4: Applications & Agents — AI-powered apps & autonomous agents transforming workflows',
      'Layer 5: Intelligence in Action — Physical & Digital AI driving real-world autonomous outcomes',
    ],
  },
];

export const LEADERSHIP_QUOTES = {
  chairman: {
    author: 'Natarajan Chandrasekaran',
    role: 'Chairman, Tata Group',
    quote:
      'AI is now becoming the infrastructure of intelligence. It will influence how enterprises invest, organize supply chains, manage risk, and serve stakeholders. AI will not just be a layer, but will be the operating foundation.',
  },
  ceo: {
    title: 'Message from the CEO',
    highlights: [
      'Generative & Agentic AI represent a civilizational shift — distinct in both scale and speed of impact.',
      'Vision: To be the world’s largest AI-led technology services company.',
      'Anchored by deep customer context, strategic investments, and Five Pillars of Transformation.',
    ],
  },
  coo: {
    title: 'Message from the COO',
    highlights: [
      'Pillar 1 (tcs^AI): Make every TCSer in every role an AI practitioner with an AI-first mindset.',
      'Pillar 2: Deploy a consistent 5-level Human + AI Autonomy assessment across AD, AMS, QET, SAP, Salesforce, ServiceNow, and GBS.',
      'Pillar 3: New roles like Rapid Build Engineers & Rapid Build Leads plus future-ready hiring.',
      'Pillar 4: Innovate, Build, and Scale with AI to create vertical and horizontal value-chain impact.',
      'Pillar 5: Double down on 4 partnership areas — Enterprise, Domain, Deep Tech (Anthropic, OpenAI, NVIDIA, Mistral), and AI-Native.',
    ],
  },
};

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'transformation_explorer',
    title: 'Transformation Explorer',
    description: 'Completed the Leadership Briefing & entered the 3D Transformation Hub.',
    icon: '🧭',
    conditionLabel: 'Complete Platform Introduction',
  },
  {
    id: 'innovation_hunter',
    title: 'Innovation Hunter',
    description: 'Collected all 4 Innovation Crystals and activated the AI Foundry Core.',
    icon: '💎',
    conditionLabel: 'Complete Pillar 1 Challenge',
  },
  {
    id: 'bridge_strategist',
    title: 'Autonomy Strategist',
    description: 'Navigated Service Mountain across all 5 Human + AI Autonomy checkpoints.',
    icon: '🏔️',
    conditionLabel: 'Complete Pillar 2 Challenge',
  },
  {
    id: 'fast_learner',
    title: 'Fast Learner',
    description: 'Achieved 85%+ mastery score on any pillar challenge.',
    icon: '⚡',
    conditionLabel: 'Score ≥ 85% in a Pillar',
  },
  {
    id: 'trust_weaver',
    title: 'Talent & Trust Weaver',
    description: 'Crossed the Disappearing Skill Maze and balanced the Trust Network.',
    icon: '🕸️',
    conditionLabel: 'Complete Pillar 3 Challenge',
  },
  {
    id: 'roi_detective',
    title: 'ROI Detective',
    description: 'Solved Anita’s pilot-stall crisis and balanced enterprise scale resources.',
    icon: '🔍',
    conditionLabel: 'Complete Pillar 4 Challenge',
  },
  {
    id: 'master_architect',
    title: 'Master Architect',
    description: 'Conquered all 5 Pillars and unlocked the Full-Stack Certificate of Achievement.',
    icon: '👑',
    conditionLabel: 'Complete All 5 Pillars',
  },
];

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'max_hint_chip',
    name: 'MAX Fluency Hint Chip',
    cost: 50,
    description: 'Unlocks live in-game Tactical Hints across Pillar 1-5 challenges without penalty.',
    pillarHint: 'Reveals optimal clues in Memory Core, Bridges, Maze & Control Center',
    icon: '🤖',
  },
  {
    id: 'autonomy_blueprint_codex',
    name: 'Autonomy Assessment Codex',
    cost: 120,
    description: 'Unlocks bonus executive insights on AD, AMS, QET, SAP, and GBS autonomy transitions.',
    pillarHint: 'Bonus Dossier in Hall of Achievements',
    icon: '📘',
  },
  {
    id: 'hypervault_telemetry',
    name: 'HyperVault Telemetry Pass',
    cost: 180,
    description: 'Unlocks an interactive Full-Stack Deep Dive badge & gold seal accent on your Certificate.',
    pillarHint: 'Upgrades Certificate with Gold HyperVault Seal',
    icon: '⚡',
  },
];

export const RANK_THRESHOLDS = [
  { rank: 'Explorer' as const, minXp: 0 },
  { rank: 'Practitioner' as const, minXp: 250 },
  { rank: 'Champion' as const, minXp: 550 },
  { rank: 'Architect' as const, minXp: 900 },
];

export function getRankForXp(xp: number) {
  let current = RANK_THRESHOLDS[0];
  for (const r of RANK_THRESHOLDS) {
    if (xp >= r.minXp) current = r;
  }
  return current.rank;
}
