import { sfx } from '../audio/sfx.js';

export function mountInfographicSlideshow(container, meta, roleDisplay, onComplete) {
  // Pillar 1: Interactive 4-Card Flip Deck (Myth -> tcs^AI Reality)
  if (meta.id === 1) {
    const cards = [
      { myth: 'Old Myth: Wait for client projects to test AI.', reality: 'Customer Zero: TCS proves & scales AI internally across IT, HR & Finance first.' },
      { myth: 'Old Myth: Only data scientists get AI tools.', reality: 'TCS AI Foundry: Secure, cloud-native AI tools, mentors & MAX Bot for every role.' },
      { myth: 'Old Myth: Watching a video equals AI readiness.', reality: 'AI Fluency: Every TCSer shifts from AI-aware to confident AI practitioner.' },
      { myth: 'Old Myth: Innovation only happens in R&D labs.', reality: 'AI Fridays & Hackathons + tcs^AI Ultimatix drive a ticketless enterprise.' }
    ];
    const flipped = new Set();
    const renderFlip = () => {
      container.innerHTML = `
        <div class="card-dark">
          <div style="font-size:12.5px; color:#7dd3fc; font-weight:700; margin-bottom:10px;">Click all 4 Cards to flip from Old Myth → tcs^AI Reality (${flipped.size}/4):</div>
          <div class="grid-2">
            ${cards.map((c, i) => {
              const on = flipped.has(i);
              return `<button class="flip-card ${on ? 'flipped' : ''}" data-fi="${i}">
                <div style="font-size:11px; font-weight:800; color:${on ? '#34d399' : '#f59e0b'};">${on ? '✓ tcs^AI REALITY' : '↻ TAP TO FLIP MYTH'}</div>
                <div style="font-size:13.5px; margin-top:6px; line-height:1.45;">${on ? c.reality : c.myth}</div>
              </button>`;
            }).join('')}
          </div>
          <div style="margin-top:12px; font-size:12.5px; color:#bae6fd;"><strong>For ${roleDisplay}:</strong> Turn everyday work into Customer Zero proof points.</div>
          <div style="text-align:right; margin-top:12px;">
            <button id="btnS1Done" class="btn btn-emerald" ${flipped.size === 4 ? '' : 'disabled'}>Start Ticket Smash Rush →</button>
          </div>
        </div>
      `;
      container.querySelectorAll('.flip-card').forEach((b) => {
        b.onclick = () => { flipped.add(Number(b.dataset.fi)); sfx.pickup(); renderFlip(); };
      });
      const done = container.querySelector('#btnS1Done');
      if (done) done.onclick = () => { sfx.chime(); onComplete(); };
    };
    renderFlip();
    return;
  }

  // Pillar 2: Interactive 5-Stage Evolution Timeline (L1 -> L5)
  if (meta.id === 2) {
    const stages = [
      { l: 'L1', name: 'Tool', h: 90, a: 10, desc: 'Humans execute tasks with general-purpose AI tools.' },
      { l: 'L2', name: 'Assistant', h: 70, a: 30, desc: 'Integrated specialized AI assistants inside AD, SAP, Salesforce & ServiceNow.' },
      { l: 'L3', name: 'Supervised Agent', h: 50, a: 50, desc: 'AI agents execute sub-tasks under human supervision & guardrails.' },
      { l: 'L4', name: 'Autonomous Workforce', h: 25, a: 75, desc: 'Agents manage workflows; humans set goals & override (zero-ticket ops).' },
      { l: 'L5', name: 'Agentic Enterprise', h: 10, a: 90, desc: 'Self-learning AI operates full value chains while humans govern outcomes.' }
    ];
    let sel = 0; const visited = new Set([0]);
    const renderTimeline = () => {
      const s = stages[sel];
      container.innerHTML = `
        <div class="card-dark">
          <div style="font-size:12.5px; color:#fde68a; font-weight:700; margin-bottom:10px;">Explore the 5-Level Autonomy Timeline (${visited.size}/5 inspected):</div>
          <div class="timeline-row">
            ${stages.map((st, i) => `<button class="btn btn-sm ${sel === i ? 'btn-primary' : ''}" data-ti="${i}">${visited.has(i) ? '✓ ' : ''}${st.l}: ${st.name}</button>`).join('')}
          </div>
          <div style="margin:14px 0; padding:14px; border-radius:12px; background:rgba(15,23,42,0.8);">
            <div style="font-weight:800; font-size:16px; color:#a5b4fc;">${s.l} · ${s.name}</div>
            <p style="margin:6px 0 12px; font-size:13.5px; color:#e2e8f0;">${s.desc}</p>
            <div style="height:18px; border-radius:999px; overflow:hidden; display:flex; background:#1e293b;">
              <div style="width:${s.h}%; background:#0ea5e9;"></div>
              <div style="width:${s.a}%; background:#a855f7;"></div>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:12px; margin-top:5px;">
              <span style="color:#7dd3fc;">🧑 Human Governance: ${s.h}%</span>
              <span style="color:#e9d5ff;">🤖 AI Autonomy: ${s.a}%</span>
            </div>
          </div>
          <div style="font-size:12.5px; color:#cbd5e1;"><strong>For ${roleDisplay}:</strong> Assess baseline maturity (usually L1/L2) and guide outcome-focused N+1 leaps.</div>
          <div style="text-align:right; margin-top:12px;">
            <button id="btnS2Done" class="btn btn-emerald" ${visited.size >= 3 ? '' : 'disabled'}>Start Human+AI Flow Router →</button>
          </div>
        </div>
      `;
      container.querySelectorAll('[data-ti]').forEach((b) => {
        b.onclick = () => { sel = Number(b.dataset.ti); visited.add(sel); sfx.click(); renderTimeline(); };
      });
      const done = container.querySelector('#btnS2Done');
      if (done) done.onclick = () => { sfx.chime(); onComplete(); };
    };
    renderTimeline();
    return;
  }

  // Pillar 3: Interactive 4-Panel Illustrated Comic Strip (2x2 Grid)
  if (meta.id === 3) {
    const panels = [
      { title: 'Panel 1 · Learning by Doing', bubble: `${roleDisplay} shifts from passive slides to applying AI on real daily tasks!` },
      { title: 'Panel 2 · AI Learning Coach', bubble: 'Personalized AI mentor pathways turn AI into a daily Thinking Partner.' },
      { title: 'Panel 3 · Rapid Build Roles', bubble: 'Reskilling + AI-native hiring create Rapid Build Engineers & Leads.' },
      { title: 'Panel 4 · Intent, Energy, Expression', bubble: 'Leaders inspire confidence with clear purpose, conviction & connection!' }
    ];
    const opened = new Set([0]);
    const renderComic = () => {
      container.innerHTML = `
        <div class="card-dark">
          <div style="font-size:12.5px; color:#6ee7b7; font-weight:700; margin-bottom:10px;">Tap each Comic Bubble to reveal the story (${opened.size}/4):</div>
          <div class="grid-2">
            ${panels.map((p, i) => {
              const on = opened.has(i);
              return `<button class="comic-panel ${on ? 'open' : ''}" data-ci="${i}">
                <div style="font-weight:800; font-size:13px; color:#34d399;">${p.title}</div>
                <div style="margin-top:8px; padding:8px 10px; border-radius:10px; background:rgba(15,23,42,0.85); font-size:12.5px; color:${on ? '#f8fafc' : '#94a3b8'};">
                  ${on ? `💬 “${p.bubble}”` : '💬 Tap speech bubble...'}
                </div>
              </button>`;
            }).join('')}
          </div>
          <div style="text-align:right; margin-top:12px;">
            <button id="btnS3Done" class="btn btn-emerald" ${opened.size === 4 ? '' : 'disabled'}>Start Skill Jump Parkour →</button>
          </div>
        </div>
      `;
      container.querySelectorAll('[data-ci]').forEach((b) => {
        b.onclick = () => { opened.add(Number(b.dataset.ci)); sfx.pickup(); renderComic(); };
      });
      const done = container.querySelector('#btnS3Done');
      if (done) done.onclick = () => { sfx.chime(); onComplete(); };
    };
    renderComic();
    return;
  }

  // Pillar 4: Interactive Detective Case-Study Dossier (Tabbed Folder)
  if (meta.id === 4) {
    const tabs = [
      { id: 'ev', title: 'Evidence File', body: '14 client AI pilots stalled in "Pilot Purgatory" due to missing ROI owners, weak data foundations & no cost controls.' },
      { id: 'ready', title: 'Get AI Ready + Lead', body: 'Parallel tracks: Get AI Ready (infra, data, systems, security, skilling) unlocks Lead with AI (enterprise value-chain impact).' },
      { id: 'play', title: 'Innovate-Build-Scale', body: 'Proactive insights + AI Immersion Day align Business & IT, then Rapid Build Squads deliver production value in weeks.' },
      { id: 'office', title: 'Enterprise AI Office', body: 'Drives use-case prioritization, adoption, Responsible AI governance, security, compliance & strict cost control.' }
    ];
    let cur = 0; const seen = new Set([0]);
    const renderDossier = () => {
      const t = tabs[cur];
      container.innerHTML = `
        <div class="card-dark" style="border-color:#f59e0b;">
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:12px;">
            ${tabs.map((tb, i) => `<button class="btn btn-sm ${cur === i ? 'btn-gold' : ''}" data-di="${i}">${seen.has(i) ? '✓ ' : ''}${tb.title}</button>`).join('')}
          </div>
          <div style="padding:14px; border-radius:12px; background:rgba(15,23,42,0.84); border-left:4px solid #f59e0b;">
            <span class="pill-tag" style="border-color:#10b981; color:#6ee7b7;">CASE FILE STAMPED · ${roleDisplay.toUpperCase()}</span>
            <h4 style="margin:10px 0 6px; font-size:17px;">${t.title}</h4>
            <p style="margin:0; font-size:14px; color:#cbd5e1; line-height:1.55;">${t.body}</p>
          </div>
          <div style="text-align:right; margin-top:12px;">
            <button id="btnS4Done" class="btn btn-emerald" ${seen.size === 4 ? '' : 'disabled'}>Launch Client Rescue Mission →</button>
          </div>
        </div>
      `;
      container.querySelectorAll('[data-di]').forEach((b) => {
        b.onclick = () => { cur = Number(b.dataset.di); seen.add(cur); sfx.click(); renderDossier(); };
      });
      const done = container.querySelector('#btnS4Done');
      if (done) done.onclick = () => { sfx.chime(); onComplete(); };
    };
    renderDossier();
    return;
  }

  // Pillar 5: Interactive 5-Layer Full-Stack Pyramid
  const layers = [
    { name: '5. Intelligence in Action', col: '#f43f5e', partner: 'Acquire (Selective M&A) & Physical/Digital AI outcomes' },
    { name: '4. Frameworks & Tools', col: '#a855f7', partner: 'Partner (AI-Native Startups & Orchestration Platforms)' },
    { name: '3. Applications & Agents', col: '#10b981', partner: 'Partner (Enterprise & Domain CoEs: SAP, Salesforce, ServiceNow)' },
    { name: '2. Data & Models', col: '#38bdf8', partner: 'Partner (Deep Tech: Anthropic, OpenAI, NVIDIA, Mistral)' },
    { name: '1. Infrastructure & Hardware', col: '#f59e0b', partner: 'Build (TCS HyperVault w/ TPG gigawatt AI data centers)' }
  ];
  let selL = 4; const lit = new Set([4]);
  const renderPyramid = () => {
    const l = layers[selL];
    container.innerHTML = `
      <div class="card-dark">
        <div style="font-size:12.5px; color:#e9d5ff; font-weight:700; margin-bottom:10px;">Click all 5 Stack Pyramid Tiers (${lit.size}/5):</div>
        <div style="display:flex; flex-direction:column; align-items:center; gap:6px; margin-bottom:12px;">
          ${layers.map((ly, i) => `
            <button class="btn btn-sm" data-li="${i}" style="width:${54 + i * 11}%; border-color:${ly.col}; background:${selL === i ? ly.col : 'rgba(15,23,42,0.88)'}; color:${selL === i ? '#091124' : '#f8fafc'};">
              ${lit.has(i) ? '✓ ' : ''}${ly.name}
            </button>
          `).join('')}
        </div>
        <div style="padding:12px; border-radius:10px; background:rgba(15,23,42,0.85); border:1px solid ${l.col}; font-size:13.5px;">
          <strong style="color:${l.col};">${l.name}:</strong> ${l.partner}
        </div>
        <div style="font-size:12px; color:#cbd5e1; margin-top:8px;"><strong>For ${roleDisplay}:</strong> TCS acts as the full-stack Infrastructure-to-Intelligence orchestrator.</div>
        <div style="text-align:right; margin-top:12px;">
          <button id="btnS5Done" class="btn btn-emerald" ${lit.size === 5 ? '' : 'disabled'}>Start Global Beacon Link →</button>
        </div>
      </div>
    `;
    container.querySelectorAll('[data-li]').forEach((b) => {
      b.onclick = () => { selL = Number(b.dataset.li); lit.add(selL); sfx.pickup(); renderPyramid(); };
    });
    const done = container.querySelector('#btnS5Done');
    if (done) done.onclick = () => { sfx.chime(); onComplete(); };
  };
  renderPyramid();
}
