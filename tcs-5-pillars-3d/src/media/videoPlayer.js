import { sfx } from '../audio/sfx.js';

export function mountCanvasVideoPlayer(container, meta, onSkipToSlides, roleDisplay = 'Associate') {
  const DURATION = 27;
  let currentTime = 0, playing = true, rafId = 0, lastTs = performance.now(), lastAct = -1;

  container.innerHTML = `
    <div class="video-canvas-wrap">
      <canvas id="vidCanvas" width="720" height="405"></canvas>
    </div>
    <div class="video-controls">
      <button id="btnVidPlay" class="btn btn-sm btn-primary">⏸ Pause</button>
      <button id="btnVidReplay" class="btn btn-sm">↺ Replay</button>
      <input id="vidScrub" type="range" min="0" max="${DURATION}" step="0.1" value="0" style="flex:1;" />
      <span id="vidTime" style="font-size:12px; color:#94a3b8; min-width:56px; text-align:right;">0:00 / 0:27</span>
      <button id="btnVidSkip" class="btn btn-sm btn-emerald">Open Slideshow →</button>
    </div>
  `;

  const canvas = container.querySelector('#vidCanvas');
  const ctx = canvas.getContext('2d');
  const btnPlay = container.querySelector('#btnVidPlay');
  const btnReplay = container.querySelector('#btnVidReplay');
  const scrub = container.querySelector('#vidScrub');
  const timeEl = container.querySelector('#vidTime');
  const btnSkip = container.querySelector('#btnVidSkip');

  btnPlay.onclick = () => { playing = !playing; btnPlay.textContent = playing ? '⏸ Pause' : '▶ Play'; sfx.click(); };
  btnReplay.onclick = () => { currentTime = 0; playing = true; btnPlay.textContent = '⏸ Pause'; sfx.click(); };
  scrub.oninput = () => { currentTime = Number(scrub.value); };
  btnSkip.onclick = () => { cancelAnimationFrame(rafId); sfx.click(); onSkipToSlides(); };

  function drawPillar1BeforeAfter(t, actIdx, act) {
    // Split-Screen Before vs. After Motion Comic
    ctx.fillStyle = '#1f1629'; ctx.fillRect(0, 0, 360, 405);
    ctx.fillStyle = '#092338'; ctx.fillRect(360, 0, 360, 405);
    ctx.fillStyle = '#06e6ff'; ctx.fillRect(358, 0, 4, 405);

    ctx.textAlign = 'center'; ctx.font = 'bold 14px Inter, sans-serif';
    ctx.fillStyle = '#fca5a5'; ctx.fillText('BEFORE: MANUAL TICKET PILES', 180, 62);
    ctx.fillStyle = '#6ee7b7'; ctx.fillText('AFTER: AI FOUNDRY + CUSTOMER ZERO', 540, 62);

    // Left wobbling orange ticket stacks
    for (let i = 0; i < 5; i++) {
      const wob = Math.sin(t * 5 + i) * 4;
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(75 + i * 42 + wob, 150 + (i % 2) * 20, 30, 80);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 10px Inter, sans-serif';
      ctx.fillText('TCK', 90 + i * 42 + wob, 195 + (i % 2) * 20);
    }

    // MAX sweeping across center transforming workspace
    const sweepX = 360 + Math.sin(t * 1.6) * 140;
    ctx.fillStyle = 'rgba(6, 230, 255, 0.2)';
    ctx.beginPath(); ctx.arc(sweepX, 190, 56, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.arc(sweepX, 190, 28, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0f172a'; ctx.fillRect(sweepX - 18, 182, 36, 14);
    ctx.fillStyle = '#06e6ff'; ctx.beginPath(); ctx.arc(sweepX - 8, 189, 4, 0, Math.PI * 2); ctx.arc(sweepX + 8, 189, 4, 0, Math.PI * 2); ctx.fill();

    // Right glowing AI Foundry cards
    ['MAX Bot', 'AI Fridays', 'Hackathons'].forEach((lbl, idx) => {
      ctx.fillStyle = '#0f3454'; ctx.beginPath(); ctx.roundRect(410, 100 + idx * 58, 260, 42, 10); ctx.fill();
      ctx.strokeStyle = '#06e6ff'; ctx.stroke();
      ctx.fillStyle = '#e0f2fe'; ctx.font = 'bold 14px Inter, sans-serif'; ctx.fillText(`✓ ${lbl}`, 540, 126 + idx * 58);
    });
  }

  function drawPillar2Highway(t, actIdx) {
    // Autonomous Highway Live Animation (L1 -> L5)
    ctx.fillStyle = '#1c1917'; ctx.fillRect(0, 0, 720, 405);
    ctx.fillStyle = '#292524'; ctx.fillRect(0, 120, 720, 170);
    // 5 highway lanes
    ctx.strokeStyle = 'rgba(253, 186, 116, 0.35)';
    for (let l = 1; l < 5; l++) {
      ctx.setLineDash([18, 14]); ctx.lineDashOffset = -t * 90;
      ctx.beginPath(); ctx.moveTo(0, 120 + l * 34); ctx.lineTo(720, 120 + l * 34); ctx.stroke();
    }
    ctx.setLineDash([]);
    const lvl = Math.min(5, Math.floor((t / DURATION) * 5) + 1);
    const carX = 80 + ((t * 75) % 560);
    const laneY = 136 + (lvl - 1) * 34;

    ctx.fillStyle = lvl >= 4 ? '#a855f7' : '#0ea5e9';
    ctx.beginPath(); ctx.roundRect(carX - 28, laneY - 12, 56, 24, 8); ctx.fill();
    ctx.fillStyle = '#fde047'; ctx.font = 'bold 12px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(`L${lvl}`, carX, laneY + 4);

    // Human Air-Traffic Control Tower overlooking all 5 lanes
    ctx.fillStyle = '#334155'; ctx.fillRect(620, 40, 64, 80);
    ctx.fillStyle = '#f59e0b'; ctx.font = 'bold 11px Inter, sans-serif';
    ctx.fillText('HUMAN', 652, 72); ctx.fillText('IN LOOP', 652, 88);
    ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 16px Inter, sans-serif';
    ctx.fillText(`LANE ${lvl} / 5: ${['TOOL', 'ASSISTANT', 'SUPERVISED', 'AUTONOMOUS', 'AGENTIC'][lvl - 1]}`, 360, 85);
  }

  function drawPillar3DayInLife(t) {
    // Day-in-the-Life Character Storyboard
    const grad = ctx.createLinearGradient(0, 0, 720, 405);
    grad.addColorStop(0, '#0b2e26'); grad.addColorStop(1, '#134e4a');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 720, 405);

    const progress = t / DURATION;
    const heroX = 110 + progress * 460;
    const bounce = Math.abs(Math.sin(t * 5)) * 8;

    // 3 Milestones along garden path
    [['Passive Slides', 130, '#94a3b8'], ['AI Learning Coach', 360, '#38bdf8'], ['Rapid Build Partner', 590, '#10b981']].forEach(([lbl, mx, col]) => {
      ctx.fillStyle = '#064e3b'; ctx.beginPath(); ctx.roundRect(mx - 70, 90, 140, 48, 12); ctx.fill();
      ctx.strokeStyle = col; ctx.stroke();
      ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 12px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(lbl, mx, 118);
    });

    ctx.strokeStyle = '#34d399'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(80, 250); ctx.lineTo(640, 250); ctx.stroke();

    // Character + AI Coach Orb walking together
    ctx.fillStyle = '#10b981'; ctx.beginPath(); ctx.roundRect(heroX - 18, 190 - bounce, 36, 52, 10); ctx.fill();
    ctx.fillStyle = '#f1c27d'; ctx.beginPath(); ctx.arc(heroX, 172 - bounce, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#06e6ff'; ctx.beginPath(); ctx.arc(heroX + 36, 175 - Math.sin(t * 4) * 8, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fde68a'; ctx.font = 'bold 13px Inter, sans-serif';
    ctx.fillText(`${roleDisplay} + AI Thinking Partner`, heroX, 278);
  }

  function drawPillar4Newsflash(t) {
    // Enterprise Newsflash Broadcast Animation
    ctx.fillStyle = '#1e1b4b'; ctx.fillRect(0, 0, 720, 405);
    ctx.fillStyle = '#c2410c'; ctx.fillRect(0, 0, 720, 46);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 16px Inter, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('🔴 ENTERPRISE TRANSFORMATION NEWSFLASH', 24, 29);

    // 14 Pilot boxes turning green sequentially + ROI Chart
    for (let i = 0; i < 14; i++) {
      const lit = (t / DURATION) * 16 > i;
      ctx.fillStyle = lit ? '#10b981' : '#f43f5e';
      ctx.fillRect(42 + (i % 7) * 44, 86 + Math.floor(i / 7) * 44, 34, 34);
    }
    ctx.fillStyle = '#fde68a'; ctx.font = 'bold 13px Inter, sans-serif';
    ctx.fillText('14 Stalled Pilots → Rapid Build Rescue', 42, 198);

    // Soaring ROI Line Graph (right)
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 2; ctx.strokeRect(390, 82, 290, 185);
    ctx.strokeStyle = '#10b981'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(410, 245);
    const pts = Math.floor((t / DURATION) * 5) + 1;
    [[460, 230], [510, 195], [565, 150], [615, 115], [660, 95]].slice(0, pts).forEach(([gx, gy]) => ctx.lineTo(gx, gy));
    ctx.stroke();
    ctx.fillStyle = '#6ee7b7'; ctx.textAlign = 'center'; ctx.fillText('MEASURABLE ROI + GOVERNANCE', 535, 290);
  }

  function drawPillar5OrbitToCore(t) {
    // Orbit-to-Core Zoom Cinematic (5 Full-Stack Layers + Satellites)
    ctx.fillStyle = '#090d1e'; ctx.fillRect(0, 0, 720, 405);
    // Concentric 5 layers
    const cols = ['#f59e0b', '#38bdf8', '#10b981', '#a855f7', '#f43f5e'];
    cols.forEach((col, i) => {
      const r = 135 - i * 24 + Math.sin(t * 2 + i) * 3;
      ctx.strokeStyle = col; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(360, 175, r, 0, Math.PI * 2); ctx.stroke();
    });
    // Orbiting Partner Satellites
    ['HyperVault', 'Deep Tech', 'Enterprise CoE', 'AI-Native', 'M&A'].forEach((nm, i) => {
      const a = t * 0.9 + (i / 5) * Math.PI * 2;
      const sx = 360 + Math.cos(a) * 165, sy = 175 + Math.sin(a) * 110;
      ctx.fillStyle = cols[i]; ctx.beginPath(); ctx.arc(sx, sy, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 11px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(nm, sx, sy - 16);
    });
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 15px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('FULL-STACK AI', 360, 180);
  }

  function drawFrame(now) {
    if (!document.body.contains(canvas)) { cancelAnimationFrame(rafId); return; }
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;
    if (playing) {
      currentTime += dt;
      if (currentTime >= DURATION) { currentTime = DURATION; playing = false; btnPlay.textContent = '▶ Replay'; }
    }
    const actIdx = Math.min(2, Math.floor((currentTime / DURATION) * 3));
    if (actIdx !== lastAct && playing) { lastAct = actIdx; sfx.chime(); }
    const act = meta.videoActs[actIdx];

    if (meta.id === 1) drawPillar1BeforeAfter(currentTime, actIdx, act);
    else if (meta.id === 2) drawPillar2Highway(currentTime, actIdx);
    else if (meta.id === 3) drawPillar3DayInLife(currentTime);
    else if (meta.id === 4) drawPillar4Newsflash(currentTime);
    else drawPillar5OrbitToCore(currentTime);

    // Unified Caption Bar at bottom
    ctx.fillStyle = 'rgba(7, 13, 28, 0.92)';
    ctx.beginPath(); ctx.roundRect(24, 326, 672, 58, 12); ctx.fill();
    ctx.strokeStyle = act.color; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#f8fafc'; ctx.textAlign = 'center'; ctx.font = '600 14.5px Inter, sans-serif';
    ctx.fillText(act.caption, 360, 360, 648);

    scrub.value = currentTime.toFixed(1);
    const sec = Math.floor(currentTime);
    timeEl.textContent = `0:${sec < 10 ? '0' : ''}${sec} / 0:${DURATION}`;
    rafId = requestAnimationFrame(drawFrame);
  }

  rafId = requestAnimationFrame(drawFrame);
  return () => cancelAnimationFrame(rafId);
}
