export const THREE_SETS_OF_FIVE = [
  {
    title: '1. The 5 Pillars of Transformation',
    color: '#38bdf8',
    items: [
      'Pillar 1: tcs^AI Internal Transformation — Customer Zero, AI Foundry & AI Fluency',
      'Pillar 2: Redefining All Services — End-to-end redesign via Human + AI Autonomy',
      'Pillar 3: Future-Ready Talent Model — Learning by doing, reskilling & AI-native hiring',
      'Pillar 4: Making AI Real for Clients — Innovate, Build, Scale for measurable ROI',
      'Pillar 5: AI Ecosystem Play — Build-Partner-Acquire & full-stack orchestration'
    ]
  },
  {
    title: '2. 5 Levels of Human + AI Service Autonomy',
    color: '#a5b4fc',
    items: [
      'L1 Tool (90% Human | 10% AI) — General-purpose AI tools assist individual tasks',
      'L2 Assistant — Specialized integrated AI assistants inside workflows',
      'L3 Supervised Agent — AI agents execute tasks with human guardrails',
      'L4 Autonomous AI Workforce — Agents run workflows; humans set goals & override',
      'L5 Agentic Enterprise (10% Human | 90% AI) — Self-learning AI operates value chains'
    ]
  },
  {
    title: '3. 5 Layers: Infrastructure to Intelligence',
    color: '#fde68a',
    items: [
      'L1 Infrastructure & Hardware — Compute, cloud, chips & TCS HyperVault',
      'L2 Data & Models — Strong data foundations & frontier/domain models',
      'L3 Applications & Agents — AI-powered enterprise apps & intelligent agents',
      'L4 Frameworks & Tools — Platforms, orchestration & governance tools',
      'L5 Intelligence in Action — Physical & Digital AI driving real-world outcomes'
    ]
  }
];

export const PILLAR_META = {
  1: {
    id: 1, name: 'tcs^AI Internal Transformation', zone: 'AI Foundry Lab',
    hook: 'Customer Zero & Ticketless Culture', color: '#06e6ff', hex: 0x06e6ff,
    badge: 'Innovation Catalyst', artifact: 'Innovation Crystal', coins: 100, xp: 100,
    videoActs: [
      { title: 'Why Transform Internally First?', keyword: 'CUSTOMER ZERO', caption: 'TCS becomes Customer Zero—proving AI at scale inside IT, HR, Finance & Delivery first.', color: '#06e6ff' },
      { title: 'Democratizing AI for Every Role', keyword: 'TCS AI FOUNDRY', caption: 'TCS AI Foundry gives every associate cloud-native tools, mentors & Ultimatix MAX Bot.', color: '#10b981' },
      { title: 'From AI-Aware to AI Practitioner', keyword: 'AI FLUENCY', caption: 'AI Fridays, Hackathons & tcs^AI on Ultimatix power a proactive, ticketless enterprise.', color: '#f59e0b' }
    ],
    slides: [
      {
        title: 'Customer Zero: Proof Before Pitch',
        text: 'TCS becomes its own first customer—building scalable proof points internally before taking them to clients.',
        roleTip: (r) => `For ${r}: Use internal AI wins as tangible proof of what works in production.`,
        svg: `<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#0b1a30;"><rect x="20" y="25" width="160" height="60" rx="10" fill="#1e3a5f" stroke="#06e6ff"/><text x="100" y="52" fill="#7dd3fc" font-size="12" font-weight="bold" text-anchor="middle">TCS INTERNAL</text><text x="100" y="70" fill="#e2e8f0" font-size="11" text-anchor="middle">Customer Zero Proof</text><path d="M190 55 L230 55" stroke="#f59e0b" stroke-width="3"/><rect x="240" y="25" width="160" height="60" rx="10" fill="#1e3a5f" stroke="#10b981"/><text x="320" y="52" fill="#6ee7b7" font-size="12" font-weight="bold" text-anchor="middle">CLIENT SCALE</text><text x="320" y="70" fill="#e2e8f0" font-size="11" text-anchor="middle">Trusted Real Outcomes</text></svg>`
      },
      {
        title: 'TCS AI Foundry & Ultimatix MAX Bot',
        text: 'One of the world’s largest AI Foundries provides secure, on-demand infrastructure, mentors, and Ultimatix MAX Bot.',
        roleTip: (r) => `For ${r}: Every role—tech or non-tech—has secure access to AI tools.`,
        svg: `<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#0b1a30;"><circle cx="110" cy="55" r="34" fill="#1e3a5f" stroke="#06e6ff" stroke-width="2"/><text x="110" y="59" fill="#06e6ff" font-size="12" font-weight="bold" text-anchor="middle">MAX BOT</text><rect x="180" y="22" width="215" height="66" rx="10" fill="#1e3a5f" stroke="#38bdf8"/><text x="287" y="49" fill="#f8fafc" font-size="12" font-weight="bold" text-anchor="middle">SECURE AI FOUNDRY</text><text x="287" y="69" fill="#94a3b8" font-size="11" text-anchor="middle">Cloud-Native · On-Demand · Governed</text></svg>`
      },
      {
        title: 'AI Fridays, Hackathons & Ticketless Ops',
        text: 'Initiatives on the tcs^AI Ultimatix site build daily AI fluency and move operations toward a ticketless enterprise.',
        roleTip: (r) => `For ${r}: Shift from AI-aware to confident AI practitioner.`,
        svg: `<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#0b1a30;"><rect x="20" y="25" width="115" height="60" rx="8" fill="#1e3a5f" stroke="#f59e0b"/><text x="77" y="59" fill="#fde68a" font-size="11" font-weight="bold" text-anchor="middle">AI FRIDAYS</text><rect x="152" y="25" width="115" height="60" rx="8" fill="#1e3a5f" stroke="#ec4899"/><text x="209" y="59" fill="#fbcfe8" font-size="11" font-weight="bold" text-anchor="middle">HACKATHONS</text><rect x="284" y="25" width="115" height="60" rx="8" fill="#1e3a5f" stroke="#10b981"/><text x="341" y="59" fill="#6ee7b7" font-size="11" font-weight="bold" text-anchor="middle">TICKETLESS</text></svg>`
      }
    ]
  },
  2: {
    id: 2, name: 'Redefining All Services', zone: 'Service Mountain',
    hook: '5-Level Human + AI Autonomy', color: '#f59e0b', hex: 0xf59e0b,
    badge: 'Service Architect', artifact: 'Service Compass', coins: 200, xp: 150,
    videoActs: [
      { title: 'End-to-End Service Reimagination', keyword: 'HUMAN + AI', caption: 'TCS redesigns AD, AMS, QET, Cloud, SAP, Salesforce, ServiceNow & GBS end-to-end.', color: '#f59e0b' },
      { title: '5-Level Service Autonomy Model', keyword: 'L1 → L5', caption: 'From Tool (90H/10AI) to Agentic Enterprise (10H/90AI)—humans stay in the loop.', color: '#818cf8' },
      { title: 'Effort to Outcome Delivery', keyword: 'N+1 OUTCOMES', caption: 'Assess maturity, use automation where AI isn’t right, and march toward zero tickets.', color: '#10b981' }
    ],
    slides: [
      {
        title: 'Redefining Every Service Line',
        text: 'Instead of bolting AI onto old workflows, TCS reimagines AD, AMS, QET, Cloud & GBS end-to-end—using automation where AI isn’t the best fit.',
        roleTip: (r) => `For ${r}: Focus on the best business outcome, not AI hype.`,
        svg: `<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#1e1b2e;"><rect x="20" y="24" width="380" height="62" rx="10" fill="#312e81" stroke="#f59e0b"/><text x="210" y="50" fill="#fde68a" font-size="12" font-weight="bold" text-anchor="middle">AD · AMS · QET · CLOUD · SAP · SALESFORCE · GBS</text><text x="210" y="70" fill="#e2e8f0" font-size="11" text-anchor="middle">Redesigned End-to-End for Measurable Outcomes</text></svg>`
      },
      {
        title: 'The 5 Levels of Human + AI Autonomy',
        text: 'Level 1 Tool (90H/10AI) → L2 Assistant → L3 Supervised Agent → L4 Autonomous Workforce → L5 Agentic Enterprise (10H/90AI).',
        roleTip: (r) => `For ${r}: Human effort shifts from manual tasks to guiding & governing.`,
        svg: `<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#1e1b2e;"><rect x="20" y="36" width="380" height="26" rx="6" fill="#4f46e5"/><rect x="20" y="36" width="160" height="26" rx="6" fill="#f59e0b"/><text x="24" y="84" fill="#fde68a" font-size="11" font-weight="bold">Human Always in the Loop</text><text x="396" y="84" fill="#a5b4fc" font-size="11" font-weight="bold" text-anchor="end">Autonomous Execution Scales</text></svg>`
      },
      {
        title: 'Assessment & N+1 Progression',
        text: 'Most clients begin at Level 1 or 2. TCS assesses current maturity and charts outcome-focused N+1 leaps.',
        roleTip: (r) => `For ${r}: March from effort-based tickets to friction-free zero tickets.`,
        svg: `<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#1e1b2e;"><circle cx="80" cy="55" r="24" fill="#475569" stroke="#f59e0b"/><text x="80" y="59" fill="#fff" font-size="11" text-anchor="middle">L1/L2</text><path d="M112 55 L176 55" stroke="#10b981" stroke-width="3"/><circle cx="210" cy="55" r="26" fill="#065f46" stroke="#10b981"/><text x="210" y="59" fill="#fff" font-size="11" text-anchor="middle">N+1</text><path d="M244 55 L306 55" stroke="#38bdf8" stroke-width="3"/><rect x="314" y="30" width="88" height="50" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="358" y="59" fill="#7dd3fc" font-size="11" font-weight="bold" text-anchor="middle">OUTCOME</text></svg>`
      }
    ]
  },
  3: {
    id: 3, name: 'Future-Ready Talent Model', zone: 'Talent Gardens',
    hook: 'Learning by Doing & AI Coach', color: '#10b981', hex: 0x10b981,
    badge: 'Talent Builder', artifact: 'Talent Beacon', coins: 300, xp: 200,
    videoActs: [
      { title: 'People Transform First', keyword: 'LEARN BY DOING', caption: 'Learning alone never transforms—applying AI daily in real scenarios drives change.', color: '#10b981' },
      { title: 'AI Learning Coach & Thinking Partner', keyword: 'THINKING PARTNER', caption: 'Personalized pathways from AI Learning Coach turn AI into a daily thinking partner.', color: '#38bdf8' },
      { title: 'New Roles & Leadership Triad', keyword: 'INTENT·ENERGY', caption: 'Rapid Build Engineers & Leads rise alongside Intent, Energy, and Expression.', color: '#c084fc' }
    ],
    slides: [
      {
        title: 'From Learning AI to Applying AI',
        text: 'TCS shifts from passive training to Learning by Doing—embedding AI directly into everyday problem-solving.',
        roleTip: (r) => `For ${r}: Use AI as a daily thinking partner to validate decisions.`,
        svg: `<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#0f2922;"><rect x="24" y="25" width="165" height="60" rx="10" fill="#1b4332" stroke="#94a3b8"/><text x="106" y="59" fill="#cbd5e1" font-size="11" text-anchor="middle">Passive Slides ❌</text><path d="M196 55 L224 55" stroke="#10b981" stroke-width="3"/><rect x="232" y="25" width="165" height="60" rx="10" fill="#065f46" stroke="#34d399"/><text x="314" y="59" fill="#a7f3d0" font-size="11" font-weight="bold" text-anchor="middle">Learning by Doing ✅</text></svg>`
      },
      {
        title: 'AI Learning Coach & Future Roles',
        text: 'The AI Learning Coach adapts personalized upskilling while TCS hires AI-native talent and creates Rapid Build Engineers & Leads.',
        roleTip: (r) => `For ${r}: Reskilling + AI-native teammates create unbeatable squads.`,
        svg: `<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#0f2922;"><rect x="25" y="24" width="175" height="62" rx="10" fill="#1b4332" stroke="#38bdf8"/><text x="112" y="59" fill="#7dd3fc" font-size="11" font-weight="bold" text-anchor="middle">AI LEARNING COACH</text><rect x="220" y="24" width="175" height="62" rx="10" fill="#1b4332" stroke="#c084fc"/><text x="307" y="59" fill="#e9d5ff" font-size="11" font-weight="bold" text-anchor="middle">RAPID BUILD ROLES</text></svg>`
      },
      {
        title: 'Intent, Energy & Expression',
        text: 'Leaders scale confidence by uniting clear purpose (Intent), conviction (Energy), and authentic connection (Expression).',
        roleTip: (r) => `For ${r}: Communicate change clearly so clients and teams co-create value.`,
        svg: `<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#0f2922;"><circle cx="100" cy="55" r="30" fill="#065f46" stroke="#34d399"/><text x="100" y="59" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">INTENT</text><circle cx="210" cy="55" r="30" fill="#065f46" stroke="#fbbf24"/><text x="210" y="59" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">ENERGY</text><circle cx="320" cy="55" r="30" fill="#065f46" stroke="#c084fc"/><text x="320" y="59" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">EXPRESSION</text></svg>`
      }
    ]
  },
  4: {
    id: 4, name: 'Making AI Real for Clients', zone: 'Sunset Control Tower',
    hook: 'Innovate · Build · Scale ROI', color: '#fb923c', hex: 0xfb923c,
    badge: 'Value Creator', artifact: 'Value Engine Core', coins: 400, xp: 250,
    videoActs: [
      { title: 'Escape Pilot Purgatory', keyword: 'SCALE & ROI', caption: 'Pilots only matter if they deliver measurable ROI, accountable owners & enterprise scale.', color: '#fb923c' },
      { title: 'Get AI Ready & Lead with AI', keyword: 'INNOVATE·BUILD·SCALE', caption: 'Strengthen data, infra & security (Get AI Ready) to Lead with AI in weeks via Rapid Build Squads.', color: '#38bdf8' },
      { title: 'Enterprise AI Office & Immersion', keyword: 'GOVERNED VALUE', caption: 'AI Immersion Days align teams while the Enterprise AI Office ensures Responsible AI & cost control.', color: '#10b981' }
    ],
    slides: [
      {
        title: 'Get AI Ready + Lead with AI',
        text: 'TCS guides clients on two parallel tracks: strengthening data/infra/security foundations while scaling high-ROI business transformation.',
        roleTip: (r) => `For ${r}: Design every initiative for production scale from day one.`,
        svg: `<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#1e1b2e;"><rect x="25" y="20" width="370" height="30" rx="8" fill="#312e81" stroke="#38bdf8"/><text x="210" y="40" fill="#7dd3fc" font-size="11" font-weight="bold" text-anchor="middle">LEAD WITH AI — Enterprise Value Chain Impact</text><rect x="25" y="60" width="370" height="30" rx="8" fill="#27272a" stroke="#f59e0b"/><text x="210" y="80" fill="#fde68a" font-size="11" font-weight="bold" text-anchor="middle">GET AI READY — Infra · Data · Systems · Security · Skilling</text></svg>`
      },
      {
        title: 'AI Acceleration Playbook & Rapid Build Squads',
        text: 'Innovate → Build → Scale! Rapid Build Squads unite AI-native talent, engineers & domain SMEs after an AI Immersion Day to deliver value in weeks.',
        roleTip: (r) => `For ${r}: Bring proactive insights instead of waiting on slow specs.`,
        svg: `<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#1e1b2e;"><rect x="20" y="28" width="115" height="54" rx="8" fill="#312e81" stroke="#38bdf8"/><text x="77" y="59" fill="#7dd3fc" font-size="11" font-weight="bold" text-anchor="middle">INNOVATE</text><rect x="152" y="28" width="115" height="54" rx="8" fill="#312e81" stroke="#f59e0b"/><text x="209" y="59" fill="#fde68a" font-size="11" font-weight="bold" text-anchor="middle">BUILD (WEEKS)</text><rect x="284" y="28" width="115" height="54" rx="8" fill="#065f46" stroke="#10b981"/><text x="341" y="59" fill="#6ee7b7" font-size="11" font-weight="bold" text-anchor="middle">SCALE ROI</text></svg>`
      },
      {
        title: 'Enterprise AI Office & Governance',
        text: 'The Enterprise AI Office drives adoption, responsible AI, security, compliance, and strict cost control.',
        roleTip: (r) => `For ${r}: Governance built from day one keeps solutions trusted at scale.`,
        svg: `<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#1e1b2e;"><rect x="35" y="24" width="350" height="62" rx="10" fill="#065f46" stroke="#34d399"/><text x="210" y="50" fill="#a7f3d0" font-size="12" font-weight="bold" text-anchor="middle">ENTERPRISE AI OFFICE</text><text x="210" y="70" fill="#e2e8f0" font-size="11" text-anchor="middle">Adoption · Responsible AI · Security · Cost Control</text></svg>`
      }
    ]
  },
  5: {
    id: 5, name: 'AI Ecosystem Play', zone: 'Global Ecosystem Nexus',
    hook: 'Build-Partner-Acquire & Full-Stack', color: '#a855f7', hex: 0xa855f7,
    badge: 'Ecosystem Orchestrator', artifact: 'Ecosystem Nexus', coins: 500, xp: 300,
    videoActs: [
      { title: 'Why No One Builds Alone', keyword: 'BUILD·PARTNER·ACQUIRE', caption: 'TCS combines organic Build, deep Partnerships, and selective Acquisitions to move faster.', color: '#a855f7' },
      { title: '4 Partnership Pillars + HyperVault', keyword: 'HYPERVAULT & DEEP TECH', caption: 'Enterprise, Domain, Deep Tech (Anthropic/OpenAI/NVIDIA/Mistral), AI-Native + TCS HyperVault w/ TPG.', color: '#f59e0b' },
      { title: '5 Layers: Infrastructure to Intelligence', keyword: 'FULL-STACK AI', caption: 'TCS orchestrates all 5 layers with deep client contextual knowledge.', color: '#38bdf8' }
    ],
    slides: [
      {
        title: 'Build – Partner – Acquire Strategy',
        text: 'TCS builds TCS HyperVault (with TPG) for gigawatt AI compute, partners across 4 tiers, and acquires selectively to close capability gaps.',
        roleTip: (r) => `For ${r}: Leverage ecosystem speed instead of rebuilding everything.`,
        svg: `<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#0b1120;"><rect x="20" y="28" width="115" height="54" rx="8" fill="#1e1b4b" stroke="#f59e0b"/><text x="77" y="59" fill="#fde68a" font-size="11" font-weight="bold" text-anchor="middle">BUILD (HyperVault)</text><rect x="152" y="28" width="115" height="54" rx="8" fill="#1e1b4b" stroke="#a855f7"/><text x="209" y="59" fill="#e9d5ff" font-size="11" font-weight="bold" text-anchor="middle">PARTNER (4 Tiers)</text><rect x="284" y="28" width="115" height="54" rx="8" fill="#1e1b4b" stroke="#f43f5e"/><text x="341" y="59" fill="#fda4af" font-size="11" font-weight="bold" text-anchor="middle">ACQUIRE (M&amp;A)</text></svg>`
      },
      {
        title: '4 Partnership Areas',
        text: 'Enterprise & Domain CoEs (SAP/Salesforce/ServiceNow out-of-the-box AI), Deep Tech (Anthropic, OpenAI, NVIDIA, Mistral), and AI-Native startups.',
        roleTip: (r) => `For ${r}: Co-innovate and plug best-in-class partners into client stacks.`,
        svg: `<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#0b1120;"><rect x="20" y="22" width="180" height="30" rx="6" fill="#1e3a5f" stroke="#38bdf8"/><text x="110" y="41" fill="#7dd3fc" font-size="10.5" font-weight="bold" text-anchor="middle">Enterprise &amp; Domain CoEs</text><rect x="220" y="22" width="180" height="30" rx="6" fill="#312e81" stroke="#a855f7"/><text x="310" y="41" fill="#e9d5ff" font-size="10.5" font-weight="bold" text-anchor="middle">Deep Tech Frontier Labs</text><rect x="20" y="62" width="180" height="30" rx="6" fill="#065f46" stroke="#10b981"/><text x="110" y="81" fill="#a7f3d0" font-size="10.5" font-weight="bold" text-anchor="middle">AI-Native Startups</text><rect x="220" y="62" width="180" height="30" rx="6" fill="#451a03" stroke="#f59e0b"/><text x="310" y="81" fill="#fde68a" font-size="10.5" font-weight="bold" text-anchor="middle">TCS HyperVault + TPG</text></svg>`
      },
      {
        title: 'Full-Stack: Infrastructure to Intelligence',
        text: '1. Infrastructure & Hardware → 2. Data & Models → 3. Applications & Agents → 4. Frameworks & Tools → 5. Intelligence in Action.',
        roleTip: (r) => `For ${r}: TCS acts as the trusted full-stack orchestrator.`,
        svg: `<svg viewBox="0 0 420 110" style="width:100%;border-radius:10px;background:#0b1120;"><rect x="24" y="14" width="372" height="82" rx="10" fill="#1e1b4b" stroke="#a855f7"/><text x="210" y="38" fill="#e9d5ff" font-size="11" font-weight="bold" text-anchor="middle">INFRASTRUCTURE → DATA &amp; MODELS → APPS &amp; AGENTS</text><text x="210" y="60" fill="#7dd3fc" font-size="11" font-weight="bold" text-anchor="middle">→ FRAMEWORKS &amp; TOOLS → INTELLIGENCE IN ACTION</text><text x="210" y="82" fill="#fde68a" font-size="10.5" text-anchor="middle">Unified by TCS Contextual Knowledge</text></svg>`
      }
    ]
  }
};
