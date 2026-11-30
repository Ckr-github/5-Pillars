export const HERO_STYLES = [
  { id: 'cobalt', name: 'Cobalt Blazer', jacket: 0x1d4ed8, trim: 0x06e6ff, hair: 0x1e293b, pants: 0x1e293b },
  { id: 'emerald', name: 'Emerald Explorer', jacket: 0x047857, trim: 0x34d399, hair: 0x78350f, pants: 0x334155 },
  { id: 'amber', name: 'Amber Innovator', jacket: 0xb45309, trim: 0xfde047, hair: 0x0f172a, pants: 0x1e293b }
];

export const PRESET_ROLES = [
  { id: 'dev', title: 'Software Developer', tag: 'Code & Rapid Build', color: '#38bdf8' },
  { id: 'pm', title: 'Project Manager', tag: 'Delivery & Autonomy', color: '#818cf8' },
  { id: 'hr', title: 'HR & Talent Partner', tag: 'Fluency & Reskilling', color: '#c084fc' },
  { id: 'ba', title: 'Business Analyst', tag: 'Value & ROI Mapping', color: '#34d399' },
  { id: 'sme', title: 'Domain/Tech SME', tag: 'Architecture & Stack', color: '#fbbf24' },
  { id: 'assoc', title: 'Associate/New Joiner', tag: 'AI-First Mindset', color: '#f472b6' }
];

export function mapRoleTrack(customText, presetId) {
  if (!customText || !customText.trim()) return presetId || 'assoc';
  const s = customText.toLowerCase();
  if (/dev|eng|cod|soft|qa|test|data|ml|ai|cyber|sec|cloud|sre|devops|arch/.test(s)) return 'dev';
  if (/pm|manag|lead|deliv|scrum|agile|program|direct|head|vp|exec|ops/.test(s)) return 'pm';
  if (/hr|human|talent|recruit|people|l&d|learn|train|cultur|enable/.test(s)) return 'hr';
  if (/ba|analy|consult|finan|sales|market|strateg|presal|client|account|procure/.test(s)) return 'ba';
  if (/sme|domain|spec|princ|expert|solution|sap|salesforce|servicenow|erp/.test(s)) return 'sme';
  return 'assoc';
}

// 2-Step Role-Adaptive Branching Situations per Pillar
export function getBranchingSituations(pillarId, roleKey, roleDisplay) {
  if (pillarId === 1) {
    const s1ByRole = {
      dev: {
        prompt: `Tight sprint deadline as ${roleDisplay}. How do you bring AI into your build workflow right now?`,
        aLabel: 'Embed TCS AI Foundry coding assistants & MAX Bot directly into daily sprints (Customer Zero)',
        bLabel: 'Keep AI inside a separate R&D sandbox while coding the sprint manually'
      },
      pm: {
        prompt: `400+ recurring tickets hit your ${roleDisplay} queue. What is your move?`,
        aLabel: 'Launch a Customer Zero ticketless AI triage bot via AI Foundry immediately',
        bLabel: 'Wait for a formal top-down corporate mandate before testing triage automation'
      },
      hr: {
        prompt: `Non-tech staff think AI is only for coders. As ${roleDisplay}, how do you spark fluency?`,
        aLabel: 'Host hands-on HR & Finance AI Fridays with Ultimatix MAX Bot',
        bLabel: 'Send out a policy memo PDF to read next quarter'
      },
      ba: {
        prompt: `A client CIO asks if TCS AI is just hype. As ${roleDisplay}, how do you respond?`,
        aLabel: 'Lead with live TCS Customer Zero internal proof points & metrics',
        bLabel: 'Walk through generic market analyst slides on LLM trends'
      },
      sme: {
        prompt: `You built a sharp diagnostic prototype as ${roleDisplay}. Where does it go next?`,
        aLabel: 'Publish it into TCS AI Foundry with enterprise guardrails for all TCSers',
        bLabel: 'Keep it inside your specialist local folder for now'
      },
      assoc: {
        prompt: `Teammates are exploring tcs^AI on Ultimatix. As ${roleDisplay}, what is your move?`,
        aLabel: 'Pair with TCS AI Foundry & MAX Bot on real daily tasks today',
        bLabel: 'Wait until a formal classroom assignment is scheduled'
      }
    };
    const s1 = s1ByRole[roleKey] || s1ByRole.assoc;
    return {
      s1: {
        speaker: `MAX · ${roleDisplay} Situation 1`,
        text: s1.prompt,
        a: { label: s1.aLabel, meters: { adp: 10, vel: 8 }, style: 'Catalyst', branch: 'A' },
        b: { label: s1.bLabel, meters: { trs: 4, adp: -4 }, style: 'Pragmatist', branch: 'B' }
      },
      s2A: {
        speaker: `MAX · ${roleDisplay} Follow-Up`,
        text: 'Your Helper Drones are humming! How do you scale this Customer Zero win across the unit?',
        a: { label: 'Showcase the workflow at Friday’s AI Hackathon & tcs^AI Ultimatix hub', meters: { adp: 8, roi: 6 }, style: 'Catalyst' },
        b: { label: 'Document reusable guardrails inside AI Foundry for peer teams', meters: { trs: 8, vel: 4 }, style: 'Strategist' }
      },
      s2B: {
        speaker: `MAX · ${roleDisplay} Follow-Up`,
        text: 'A Mega Shadow-AI Glitch appeared from siloed habits! How do you turn it into an AI Foundry win?',
        a: { label: 'Migrate the team onto governed TCS AI Foundry tools & run an AI Friday demo', meters: { trs: 10, adp: 8 }, style: 'Strategist' },
        b: { label: 'Pair teammates with Ultimatix MAX Bot for guided onboarding', meters: { adp: 8, vel: 6 }, style: 'Catalyst' }
      }
    };
  }

  if (pillarId === 2) {
    return {
      s1: {
        speaker: `Rahul · ${roleDisplay} Autonomy Dilemma`,
        text: `A client asks to jump your ${roleDisplay} service line from Level 1 directly to Level 5 overnight. Your call?`,
        a: { label: 'Guide outcome-focused N+1 progression with Human+AI guardrails & clear assessment', meters: { roi: 10, trs: 8 }, style: 'Strategist', branch: 'A' },
        b: { label: 'Overclock to Level 5 immediately at maximum speed to test limits', meters: { vel: 8, trs: -6 }, style: 'Catalyst', branch: 'B' }
      },
      s2A: {
        speaker: 'Rahul · N+1 Scaling',
        text: 'Your N+1 pipeline is rock solid! Where do you expand autonomy next?',
        a: { label: 'Extend end-to-end redesign across GBS, SAP/Salesforce & zero-ticket ops', meters: { roi: 8, adp: 6 }, style: 'Orchestrator' },
        b: { label: 'Use deterministic automation where AI isn’t the right fit', meters: { trs: 8, vel: 6 }, style: 'Pragmatist' }
      },
      s2B: {
        speaker: 'Rahul · Turbo Stabilization',
        text: 'The conveyor hit turbo speed! How do you keep humans safely in the loop?',
        a: { label: 'Install Human Override & Governance Gates on critical decisions', meters: { trs: 12, roi: 6 }, style: 'Strategist' },
        b: { label: 'Calibrate N+1 checkpoints so effort steadily shifts to outcomes', meters: { adp: 8, trs: 6 }, style: 'Pragmatist' }
      }
    };
  }

  if (pillarId === 3) {
    return {
      s1: {
        speaker: `Talent Coach · ${roleDisplay} Dilemma`,
        text: `Your ${roleDisplay} team feels anxious about AI shifting job roles. How do you build confidence?`,
        a: { label: 'Launch Learning by Doing with AI Learning Coach & daily Thinking Partner practice', meters: { adp: 10, trs: 8 }, style: 'Catalyst', branch: 'A' },
        b: { label: 'Roll out a mandatory slide-deck course first before hands-on tools', meters: { vel: 4, adp: -5 }, style: 'Pragmatist', branch: 'B' }
      },
      s2A: {
        speaker: 'Talent Coach · Sanctuary Summit',
        text: 'Emerald skill bridges bloomed! How do you lead the next wave using Intent, Energy & Expression?',
        a: { label: 'Launch a cross-role Rapid Build mentorship circle uniting reskilled & AI-native talent', meters: { adp: 8, vel: 8 }, style: 'Orchestrator' },
        b: { label: 'Share clear purpose (Intent) and customer impact stories with conviction', meters: { trs: 8, roi: 6 }, style: 'Catalyst' }
      },
      s2B: {
        speaker: 'Talent Coach · Sanctuary Summit',
        text: 'Gusty wind rings tested your team’s agility. How do you convert passive learners now?',
        a: { label: 'Shift immediately to hands-on AI Learning Coach challenges in real work', meters: { adp: 10, vel: 6 }, style: 'Catalyst' },
        b: { label: 'Coach leaders on Intent, Energy & Expression to inspire active practice', meters: { trs: 10, adp: 6 }, style: 'Strategist' }
      }
    };
  }

  if (pillarId === 4) {
    return {
      s1: {
        speaker: `Anita · ${roleDisplay} Value Decision`,
        text: `Should we launch 10 flashy AI pilots right away, or fund 2 high-ROI production builds with Get AI Ready foundations?`,
        a: { label: 'Design for scale & measurable ROI first (Get AI Ready + Lead with AI)', meters: { roi: 10, trs: 8 }, style: 'Strategist', branch: 'A' },
        b: { label: 'Launch all 10 fast pilots to show immediate visible activity', meters: { vel: 6, roi: -5 }, style: 'Catalyst', branch: 'B' }
      },
      s2A: {
        speaker: 'Anita · Enterprise Scale',
        text: 'Golden speed boosts are active! How do we keep scaled AI governed and cost-effective?',
        a: { label: 'Establish an Enterprise AI Office for Responsible AI, compliance & cost control', meters: { trs: 10, roi: 8 }, style: 'Strategist' },
        b: { label: 'Deploy Rapid Build Squads after an AI Immersion Day to scale across the value chain', meters: { vel: 8, roi: 8 }, style: 'Orchestrator' }
      },
      s2B: {
        speaker: 'Anita · Cost Sprawl Rescue',
        text: 'A 4th Cost Sprawl Pod popped up from uncoordinated pilots! How do you consolidate?',
        a: { label: 'Fold the 10 pilots into one Enterprise AI Office + Rapid Build roadmap', meters: { roi: 10, trs: 8 }, style: 'Strategist' },
        b: { label: 'Run an AI Immersion Day to align Business & IT on top 2 ROI cases', meters: { adp: 8, roi: 8 }, style: 'Orchestrator' }
      }
    };
  }

  return {
    s1: {
      speaker: `Global Nexus · ${roleDisplay} Strategy`,
      text: `A client needs an end-to-end Industry AI solution in 12 weeks. How should ${roleDisplay} assemble the stack?`,
      a: { label: 'Orchestrate Build (HyperVault) + Partner (Deep Tech & CoEs) + Acquire (M&A)', meters: { roi: 12, vel: 10 }, style: 'Orchestrator', branch: 'A' },
      b: { label: 'Build every single infrastructure, model, and app layer strictly in-house', meters: { trs: 5, vel: -6 }, style: 'Pragmatist', branch: 'B' }
    },
    s2A: {
      speaker: 'Global Nexus · Full-Stack Pitch',
      text: 'Golden synergy rings link all 5 layers! How do you differentiate TCS to the client board?',
      a: { label: 'Combine full-stack Infrastructure-to-Intelligence orchestration with deep client context', meters: { roi: 10, trs: 8 }, style: 'Orchestrator' },
      b: { label: 'Highlight out-of-the-box Enterprise CoEs + Deep Tech lab certifications', meters: { adp: 8, vel: 8 }, style: 'Strategist' }
    },
    s2B: {
      speaker: 'Global Nexus · Ecosystem Boost',
      text: 'In-house overload triggered! Link Partner CoEs to complete the full 5-layer stack.',
      a: { label: 'Integrate Deep Tech (Anthropic/OpenAI/NVIDIA/Mistral) & Enterprise CoE accelerators', meters: { vel: 10, roi: 8 }, style: 'Orchestrator' },
      b: { label: 'Use TCS HyperVault & selective M&A to close remaining gaps fast', meters: { roi: 8, trs: 8 }, style: 'Strategist' }
    }
  };
}
