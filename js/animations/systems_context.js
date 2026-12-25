// Systems-Biology Animated Context Visualizers (Warm Archival Editorial Plates)
// 1. mountImmuneCastCycle (Ch. 2 Beat 0 — 10 Immune/Stromal Lineages & 7-Step Cancer-Immunity Cycle)
// 2. mountProteomeDruggabilityMap (Ch. 4 — ~20,000-Protein Human Proteome × Discovery & Drug Modalities)
// 3. mountCellularDisposalLab (Ch. 6 — 26S Proteasome vs. Endosome–Lysosome vs. Autophagosome Animator)

import {
  PROTEOME_OVERVIEW,
  HUMAN_PROTEOME_FAMILIES,
  IMMUNE_CELL_ATLAS,
  CELLULAR_DISPOSAL_SYSTEMS,
} from '../data/proteome_families.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

const DRIVER_LABELS = {
  tp53: 'TP53',
  kras: 'KRAS',
  apc: 'APC',
  ctnnb1: 'CTNNB1',
  pik3ca: 'PIK3CA',
  egfr: 'EGFR',
  myc: 'MYC',
  braf: 'BRAF',
  rb1: 'RB1',
  pten: 'PTEN',
  brca1_2: 'BRCA1/2',
  fgfr3: 'FGFR3',
  erbb2: 'ERBB2',
  alk_ros1_ret: 'ALK/ROS1/RET',
  smad4: 'SMAD4',
  cdkn2a_mtap: 'CDKN2A+MTAP',
  stk11: 'STK11',
  keap1_nfe2l2: 'KEAP1/NFE2L2',
  esr1: 'ESR1',
  ar: 'AR',
  bcr_abl: 'BCR-ABL',
  nf2_yap_tead: 'NF2/YAP/TEAD',
  kit_pdgfra: 'KIT/PDGFRA',
  idh1_2: 'IDH1/2',
  ntrk: 'NTRK',
};

// ============================================================================
// 1. Ch. 2 Beat 0: Immune System Cast (10 Lineages) & 7-Step Cancer-Immunity Cycle
// ============================================================================

export function mountImmuneCastCycle(container) {
  const LOG_W = 900;
  const LOG_H = 385;

  const steps = IMMUNE_CELL_ATLAS.cycleSteps;
  const lineages = IMMUNE_CELL_ATLAS.lineages;
  const lineageMap = Object.fromEntries(lineages.map((l) => [l.id, l]));

  // Logical positions of the 10 lineages inside the 3 anatomical zones
  const CELL_SPOTS = [
    { id: 'cdc1', x: 256, y: 122, r: 22, label: 'cDC1' },
    { id: 'nk', x: 112, y: 126, r: 20, label: 'NK Cell' },
    { id: 'macrophage', x: 114, y: 266, r: 21, label: 'M1/M2 TAM' },
    { id: 'caf', x: 268, y: 278, r: 20, label: 'CAF Wall' },
    { id: 'mdsc', x: 202, y: 318, r: 19, label: 'MDSC' },
    { id: 'cd8', x: 642, y: 158, r: 22, label: 'CD8+ CTL' },
    { id: 'cd4', x: 742, y: 108, r: 20, label: 'CD4+ Th1' },
    { id: 'treg', x: 794, y: 184, r: 20, label: 'FOXP3+ Treg' },
    { id: 'bcell', x: 650, y: 84, r: 19, label: 'B / Plasma' },
    { id: 'endothelium', x: 468, y: 318, r: 21, label: 'Endothelium' },
  ];

  // 7-step clockwise loop coordinates (Tumor -> Lymphatics -> Lymph Node -> Blood -> Endothelium -> Tumor)
  const STEP_COORDS = [
    { step: 1, x: 182, y: 194 }, // Antigen release in tumor core
    { step: 2, x: 356, y: 88 },  // cDC1 migration to lymph node
    { step: 3, x: 706, y: 146 }, // Lymph node T-cell priming
    { step: 4, x: 716, y: 316 }, // Blood circulation
    { step: 5, x: 468, y: 316 }, // Extravasation across endothelium
    { step: 6, x: 298, y: 222 }, // Tumor infiltration & MHC-I scan
    { step: 7, x: 182, y: 194 }, // Perforin/Granzyme kill -> feeds step 1
  ];

  let activeStep = 1; // 1..7
  let selectedLineageId = 'cdc1';
  let hoveredLineageId = null;
  let isPlaying = true;
  let rafId = null;
  let lastTs = performance.now();
  let animClock = 0;
  let stepTimer = 0;
  let cssW = 700;
  let cssH = 310;

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 2.0 · IMMUNE ECOSYSTEM CAST &amp; 7-STEP CANCER-IMMUNITY CYCLE</div>
          <div class="figure-title">All 10 Immune &amp; Stromal Lineages Across the Chen–Mellman Antitumor Loop</div>
        </div>
        <button type="button" class="ctrl-btn active-wt" data-ic="play">Pause Cycle</button>
      </div>

      <div class="tme-control-groups">
        <div class="tme-group-row ctrl-strip-scroll">
          <span class="tme-group-label">Cycle Step (1→7)</span>
          ${steps
            .map(
              (s) =>
                `<button type="button" class="ctrl-btn ${s.step === activeStep ? 'active' : ''}" data-ic-step="${s.step}">${esc(s.short)}</button>`
            )
            .join('')}
        </div>
        <div class="tme-group-row ctrl-strip-scroll">
          <span class="tme-group-label">Inspect Cast (10)</span>
          ${lineages
            .map(
              (l) =>
                `<button type="button" class="ctrl-btn ${l.id === selectedLineageId ? 'active-wt' : ''}" data-ic-lin="${l.id}">${esc(l.short)}</button>`
            )
            .join('')}
        </div>
      </div>

      <div class="figure-body">
        <div class="status-banner" data-ic="step-banner" style="margin-top:0;margin-bottom:12px;"></div>

        <div
          data-ic="pan-bar"
          hidden
          style="display:none;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;padding:4px 8px;background:var(--paper);border:1px solid var(--hairline);border-radius:6px;font-family:var(--font-mono);font-size:0.66rem;color:var(--ink-muted);"
        >
          <span>↔ Swipe Tumor ↔ Lymph Node · Tap any cell</span>
          <button type="button" class="ctrl-btn" data-ic="fit-toggle" style="padding:2px 8px;font-size:0.66rem;">Fit Screen</button>
        </div>

        <div class="canvas-stage" data-ic="stage" style="border:1px solid var(--hairline);">
          <canvas data-ic="canvas" width="${LOG_W}" height="${LOG_H}" aria-label="Animated 7-step cancer-immunity cycle showing 10 immune and stromal cell lineages"></canvas>
        </div>

        <div class="vx-inspector-card" data-ic="lineage-card" style="margin-top:12px;"></div>
      </div>

      <div class="figure-caption">
        <strong>Read this ecosystem before the 9 escape tricks:</strong> Durable tumor eradication requires all 7 sequential steps (Chen &amp; Mellman, <em>Immunity</em> 2013) coordinated across 10 lymphoid, myeloid, and stromal cell types. Tumors only need to sever <em>one</em> link—such as excluding <code>cDC1</code> scouts, erecting <code>CAF</code> collagen walls, or deleting <code>MHC-I</code>—to collapse the loop.
      </div>
    </div>
  `;

  const stageEl = container.querySelector('[data-ic="stage"]');
  const panBarEl = container.querySelector('[data-ic="pan-bar"]');
  const fitToggleBtn = container.querySelector('[data-ic="fit-toggle"]');
  const canvas = container.querySelector('[data-ic="canvas"]');
  const ctx = canvas.getContext('2d');
  const playBtn = container.querySelector('[data-ic="play"]');
  const bannerEl = container.querySelector('[data-ic="step-banner"]');
  const cardEl = container.querySelector('[data-ic="lineage-card"]');

  let mobileFit = false;
  let isNarrowStage = false;
  let isPinnedStage = false;

  function scrollToCycleStep(stepNum) {
    if (!stageEl || !isNarrowStage || mobileFit || isPinnedStage) return;
    // Steps 1,5,6,7 center on Tumor Bed (left), Step 4 on Blood Vessel (center), Steps 2,3 on Lymph Node (right)
    const targetLogX = stepNum === 2 || stepNum === 3 ? 740 : stepNum === 4 ? 460 : 185;
    const targetX = (targetLogX / LOG_W) * cssW;
    const viewW = stageEl.clientWidth || 340;
    stageEl.scrollTo({ left: Math.max(0, targetX - viewW / 2), behavior: 'smooth' });
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = stageEl.getBoundingClientRect();
    if (rect.width < 20) return;
    isPinnedStage = Boolean(container.closest('.is-mobile-pinned'));
    const availW = Math.max(240, Math.round(rect.width));
    isNarrowStage = availW < 540;

    if (isPinnedStage) {
      cssW = availW;
      cssH = Math.min(195, Math.max(145, Math.round(cssW * (LOG_H / LOG_W))));
      stageEl.style.overflowX = 'hidden';
      canvas.style.width = '100%';
      canvas.style.maxWidth = '100%';
      if (panBarEl) {
        panBarEl.hidden = true;
        panBarEl.style.display = 'none';
      }
    } else if (isNarrowStage) {
      if (panBarEl) {
        panBarEl.hidden = false;
        panBarEl.style.display = 'flex';
      }
      if (fitToggleBtn) {
        fitToggleBtn.textContent = mobileFit ? 'Zoom 1.7×' : 'Fit Screen';
      }
      if (mobileFit) {
        cssW = availW;
        cssH = Math.round(cssW * (LOG_H / LOG_W));
        stageEl.style.overflowX = 'hidden';
        canvas.style.width = '100%';
        canvas.style.maxWidth = '100%';
      } else {
        cssW = Math.max(availW, 600);
        cssH = Math.round(cssW * (LOG_H / LOG_W));
        stageEl.style.overflowX = 'auto';
        stageEl.style.webkitOverflowScrolling = 'touch';
        stageEl.style.touchAction = 'pan-x pan-y';
        canvas.style.maxWidth = 'none';
        canvas.style.width = `${cssW}px`;
      }
    } else {
      cssW = availW;
      cssH = Math.round(Math.min(410, Math.max(260, cssW * (LOG_H / LOG_W))));
      stageEl.style.overflowX = '';
      stageEl.style.touchAction = '';
      canvas.style.width = '100%';
      canvas.style.maxWidth = '100%';
      if (panBarEl) {
        panBarEl.hidden = true;
        panBarEl.style.display = 'none';
      }
    }

    canvas.style.height = `${cssH}px`;
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);
    const dimsChanged = canvas.width !== targetW || canvas.height !== targetH;
    if (dimsChanged) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (dimsChanged && typeof drawScene === 'function') drawScene();
  }

  resizeCanvas();
  const ro = new ResizeObserver(resizeCanvas);
  ro.observe(stageEl);
  ro.observe(container);

  fitToggleBtn?.addEventListener('click', () => {
    mobileFit = !mobileFit;
    resizeCanvas();
  });

  function renderStepBanner() {
    const st = steps[activeStep - 1] || steps[0];
    bannerEl.style.borderLeft = '3px solid #1D4ED8';
    bannerEl.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:3px;">
        <strong class="mono" style="color:#1D4ED8;font-size:0.74rem;text-transform:uppercase;">STEP ${st.step} OF 7 · ${esc(st.zone)} — ${esc(st.title)}</strong>
        <span class="badge badge-wt">${esc(st.activeLineages.map((id) => lineageMap[id]?.short).join(' · '))}</span>
      </div>
      <div style="font-size:0.82rem;color:var(--ink-secondary);margin-bottom:4px;">${esc(st.detail)}</div>
      <div class="mono" style="font-size:0.72rem;color:var(--ink);"><strong>Key Signals:</strong> ${esc(st.signal)}</div>
    `;
  }

  function renderLineageCard() {
    const l = lineageMap[selectedLineageId] || lineages[0];
    const polBadge =
      l.polarity === 'pro_immune'
        ? '<span class="badge badge-rx">Antitumor Effector / Helper</span>'
        : l.polarity === 'suppressive'
          ? '<span class="badge badge-mut">Immunosuppressive Brake / Barrier</span>'
          : '<span class="badge badge-brake">Plastic / Context-Dependent</span>';

    cardEl.style.borderLeft = `3px solid ${l.color}`;
    cardEl.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:5px;">
        <div>
          <span class="mono" style="font-size:0.68rem;text-transform:uppercase;color:var(--ink-muted);display:block;">${esc(l.branch)}</span>
          <strong style="font-family:var(--font-serif);font-size:1.08rem;color:var(--ink);">${esc(l.name)}</strong>
        </div>
        ${polBadge}
      </div>
      <div class="mono" style="font-size:0.71rem;color:${l.color};font-weight:600;margin-bottom:6px;">Markers: ${esc(l.markers)}</div>
      <p style="margin:0 0 6px;font-size:0.84rem;color:var(--ink);"><strong>Physiological Job:</strong> ${esc(l.role)}</p>
      <p style="margin:0 0 8px;font-size:0.83rem;color:var(--ink-secondary);"><strong>Tumor Exploitation / Engineering Hook:</strong> ${esc(l.vulnerability)}</p>
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
        <span class="mono" style="font-size:0.68rem;text-transform:uppercase;color:var(--ink-muted);">Linked Escape Tricks in Ch. 2:</span>
        ${(l.tricks || []).map((t) => `<span class="badge badge-brake">Trick #${t}</span>`).join('')}
      </div>
    `;
  }

  function syncButtons() {
    playBtn.textContent = isPlaying ? 'Pause Cycle' : 'Play Cycle (1→7)';
    playBtn.className = `ctrl-btn ${isPlaying ? 'active-wt' : ''}`;
    container.querySelectorAll('[data-ic-step]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.icStep) === activeStep);
    });
    container.querySelectorAll('[data-ic-lin]').forEach((b) => {
      b.className = `ctrl-btn ${b.dataset.icLin === selectedLineageId ? 'active-wt' : ''}`;
    });
  }

  playBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    syncButtons();
  });

  container.querySelectorAll('[data-ic-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeStep = Number(btn.dataset.icStep);
      isPlaying = false;
      const st = steps[activeStep - 1];
      if (st?.activeLineages?.length) selectedLineageId = st.activeLineages[0];
      syncButtons();
      renderStepBanner();
      renderLineageCard();
      scrollToCycleStep(activeStep);
    });
  });

  container.querySelectorAll('[data-ic-lin]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedLineageId = btn.dataset.icLin;
      syncButtons();
      renderLineageCard();
    });
  });

  function findSpotAt(ev) {
    const rect = canvas.getBoundingClientRect();
    const lx = ((ev.clientX - rect.left) * LOG_W) / rect.width;
    const ly = ((ev.clientY - rect.top) * LOG_H) / rect.height;
    for (const sp of CELL_SPOTS) {
      if (Math.hypot(lx - sp.x, ly - sp.y) <= sp.r + 8) return sp;
    }
    return null;
  }

  canvas.addEventListener('mousemove', (ev) => {
    const hit = findSpotAt(ev);
    hoveredLineageId = hit ? hit.id : null;
    canvas.style.cursor = hit ? 'pointer' : 'default';
  });

  canvas.addEventListener('click', (ev) => {
    const hit = findSpotAt(ev);
    if (hit) {
      selectedLineageId = hit.id;
      syncButtons();
      renderLineageCard();
    }
  });

  function drawScene() {
    ctx.save();
    ctx.clearRect(0, 0, cssW, cssH);
    const scale = Math.min(cssW / LOG_W, cssH / LOG_H);
    const ox = (cssW - LOG_W * scale) / 2;
    const oy = (cssH - LOG_H * scale) / 2;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, cssW, cssH);
    ctx.translate(ox, oy);
    ctx.scale(scale, scale);

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, LOG_W, LOG_H);

    // Zone 1: Tumor Bed (Left)
    drawRoundedRect(ctx, 18, 22, 314, 342, 16);
    ctx.fillStyle = '#FEF2F2';
    ctx.fill();
    ctx.strokeStyle = '#FECACA';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.fillStyle = '#B91C1C';
    ctx.textAlign = 'left';
    ctx.fillText('1 · TUMOR BED & STROMA', 32, 42);

    // Central Tumor Cell Cluster
    const tumorCenters = [
      [164, 184],
      [196, 174],
      [196, 208],
      [166, 214],
    ];
    tumorCenters.forEach(([tx, ty], i) => {
      const pulse = activeStep === 7 ? Math.sin(animClock * 9 + i) * 2.5 : 0;
      ctx.beginPath();
      ctx.arc(tx + pulse * 0.4, ty, 19, 0, Math.PI * 2);
      ctx.fillStyle = activeStep === 7 ? '#FEE2E2' : '#FCA5A5';
      ctx.fill();
      ctx.strokeStyle = '#B91C1C';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });
    ctx.fillStyle = '#7F1D1D';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('TUMOR NEST', 181, 195);
    ctx.font = '500 8px "Inter", sans-serif';
    ctx.fillText('pMHC-I · Neoantigens', 181, 208);

    // Zone 2: Draining Lymph Node (Top-Right)
    drawRoundedRect(ctx, 560, 22, 322, 214, 18);
    ctx.fillStyle = '#EFF6FF';
    ctx.fill();
    ctx.strokeStyle = '#BFDBFE';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.fillStyle = '#1D4ED8';
    ctx.textAlign = 'left';
    ctx.fillText('2 · DRAINING LYMPH NODE (PRIMING)', 576, 42);

    // Zone 3: Bloodstream & Tumor Endothelium (Bottom-Right/Center)
    drawRoundedRect(ctx, 356, 268, 526, 96, 14);
    ctx.fillStyle = '#FFFBEB';
    ctx.fill();
    ctx.strokeStyle = '#FDE68A';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.fillStyle = '#92400E';
    ctx.textAlign = 'left';
    ctx.fillText('3 · BLOODSTREAM & TUMOR VASCULAR ENDOTHELIUM', 372, 287);

    // Connecting Cycle Tracks (Lymphatics top + Blood/Extravasation bottom)
    // Top lymphatic track: Tumor (332, 96) -> Lymph Node (560, 96)
    ctx.save();
    ctx.strokeStyle = activeStep === 2 ? '#1D4ED8' : '#CBD5E1';
    ctx.lineWidth = activeStep === 2 ? 3.2 : 2;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(278, 114);
    ctx.quadraticCurveTo(445, 58, 610, 128);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = '600 8.5px "JetBrains Mono", monospace';
    ctx.fillStyle = activeStep === 2 ? '#1D4ED8' : '#71717A';
    ctx.textAlign = 'center';
    ctx.fillText('STEP 2 · LYMPHATIC MIGRATION (CCR7)', 446, 70);

    // Right egress track: Lymph Node (716, 236) -> Bloodstream (716, 314)
    ctx.strokeStyle = activeStep === 4 ? '#0F766E' : '#CBD5E1';
    ctx.lineWidth = activeStep === 4 ? 3.2 : 2;
    ctx.beginPath();
    ctx.moveTo(710, 212);
    ctx.quadraticCurveTo(758, 256, 718, 316);
    ctx.stroke();
    ctx.fillStyle = activeStep === 4 ? '#0F766E' : '#71717A';
    ctx.fillText('STEP 4 · EGRESS', 792, 255);

    // Bottom bloodstream trafficking & extravasation: Blood (716, 318) -> Endothelium (468, 318) -> Tumor (235, 224)
    ctx.strokeStyle = activeStep === 4 || activeStep === 5 || activeStep === 6 ? '#0F766E' : '#CBD5E1';
    ctx.lineWidth = activeStep === 5 || activeStep === 6 ? 3.2 : 2;
    ctx.beginPath();
    ctx.moveTo(718, 318);
    ctx.lineTo(468, 318);
    ctx.quadraticCurveTo(366, 316, 235, 218);
    ctx.stroke();
    ctx.fillStyle = activeStep === 5 ? '#0F766E' : '#71717A';
    ctx.fillText('STEP 5 · ICAM-1 / CXCR3 EXTRAVASATION', 592, 348);
    ctx.restore();

    // Animated moving cycle packet along the active step
    const segIdx = activeStep - 1;
    const pA = STEP_COORDS[segIdx];
    const pB = STEP_COORDS[(segIdx + 1) % STEP_COORDS.length];
    const u = (animClock * 0.55) % 1;
    let px = pA.x + (pB.x - pA.x) * u;
    let py = pA.y + (pB.y - pA.y) * u;
    if (activeStep === 1 || activeStep === 7) {
      const ang = animClock * 3.4;
      px = 182 + Math.cos(ang) * 44;
      py = 194 + Math.sin(ang) * 38;
    } else if (activeStep === 3) {
      const ang = animClock * 2.8;
      px = 708 + Math.cos(ang) * 48;
      py = 140 + Math.sin(ang) * 32;
    }

    ctx.beginPath();
    ctx.arc(px, py, 11, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(15, 118, 110, 0.2)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(px, py, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = '#0F766E';
    ctx.fill();

    // Draw all 10 Immune & Stromal Cell Lineages
    const activeLineageSet = new Set(steps[activeStep - 1]?.activeLineages || []);
    CELL_SPOTS.forEach((sp) => {
      const l = lineageMap[sp.id];
      const isSelected = sp.id === selectedLineageId;
      const isHovered = sp.id === hoveredLineageId;
      const isStepActive = activeLineageSet.has(sp.id);

      const bob = Math.sin(animClock * 2.1 + sp.x * 0.03) * 2.2;
      const cy = sp.y + bob;

      ctx.save();
      ctx.globalAlpha = isStepActive || isSelected ? 1 : 0.62;

      if (isStepActive || isSelected) {
        const pulse = 0.5 + 0.5 * Math.sin(animClock * 4.5);
        ctx.beginPath();
        ctx.arc(sp.x, cy, sp.r + 4 + pulse * 3, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? 'rgba(24, 24, 27, 0.12)' : 'rgba(29, 78, 216, 0.14)';
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(sp.x, cy, sp.r, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = isSelected ? '#18181B' : l.color;
      ctx.lineWidth = isSelected ? 3 : isHovered ? 2.4 : 1.8;
      ctx.stroke();

      // Inner dot tint
      ctx.beginPath();
      ctx.arc(sp.x, cy, sp.r - 5, 0, Math.PI * 2);
      ctx.fillStyle = l.color;
      ctx.globalAlpha = (isStepActive || isSelected ? 1 : 0.62) * 0.16;
      ctx.fill();
      ctx.globalAlpha = isStepActive || isSelected ? 1 : 0.72;

      ctx.fillStyle = '#18181B';
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(sp.label, sp.x, cy);
      ctx.restore();
    });

    // Step indicator pill in center-open space
    drawRoundedRect(ctx, 364, 152, 168, 72, 9);
    ctx.fillStyle = '#FAF9F6';
    ctx.fill();
    ctx.strokeStyle = '#D4D4D8';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = '#1D4ED8';
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`ACTIVE: STEP ${activeStep} / 7`, 448, 173);
    ctx.fillStyle = '#18181B';
    ctx.font = '700 10.5px "Inter", sans-serif';
    ctx.fillText(steps[activeStep - 1].short.replace(/^\d+\.\s*/, ''), 448, 192);
    ctx.fillStyle = '#71717A';
    ctx.font = '500 8.5px "JetBrains Mono", monospace';
    ctx.fillText('Click any cell to inspect', 448, 211);

    ctx.restore();
  }

  function tick(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    animClock += dt;
    if (isPlaying) {
      stepTimer += dt;
      if (stepTimer >= 2.8) {
        stepTimer = 0;
        activeStep = (activeStep % 7) + 1;
        syncButtons();
        renderStepBanner();
      }
    }
    drawScene();
    rafId = requestAnimationFrame(tick);
  }

  syncButtons();
  renderStepBanner();
  renderLineageCard();
  rafId = requestAnimationFrame(tick);

  return {
    resize: resizeCanvas,
    destroy() {
      if (rafId !== null) cancelAnimationFrame(rafId);
      ro.disconnect();
    },
  };
}

// ============================================================================
// 2. Ch. 4: The ~20,000-Protein Human Proteome & Modality-to-Family Matrix
// ============================================================================

export function mountProteomeDruggabilityMap(container) {
  const LOG_W = 900;
  const LOG_H = 316;

  // Hand-tuned proportional bento layout representing the ~20,000 human protein-coding genes
  // cleanly with zero text truncation!
  const TILES = [
    { id: 'surfaceome', x: 16, y: 42, w: 266, h: 122 },
    { id: 'gpcrs', x: 292, y: 42, w: 148, h: 122 },
    { id: 'kinases', x: 450, y: 42, w: 164, h: 122 },
    { id: 'gtpases', x: 624, y: 42, w: 126, h: 122 },
    { id: 'nuclear_receptors', x: 760, y: 42, w: 124, h: 122 },

    { id: 'scaffolds_metabolic', x: 16, y: 174, w: 344, h: 124 },
    { id: 'tfs', x: 370, y: 174, w: 204, h: 124 },
    { id: 'e3_ligases', x: 584, y: 174, w: 146, h: 124 },
    { id: 'proteases', x: 740, y: 174, w: 144, h: 124 },
  ];

  const MODALITY_FILTERS = [
    { id: 'all', label: 'All Modalities', match: () => true },
    { id: 'sm', label: 'Small Molecule (HTS/FBDD/DEL)', match: (f) => ['kinases', 'gpcrs', 'nuclear_receptors', 'scaffolds_metabolic', 'proteases'].includes(f.id) },
    { id: 'cov', label: 'Covalent / ABPP', match: (f) => ['kinases', 'gtpases', 'e3_ligases', 'proteases', 'tfs'].includes(f.id) },
    { id: 'bio', label: 'mAb / ADC / TCE', match: (f) => ['surfaceome', 'kinases', 'gpcrs'].includes(f.id) },
    { id: 'deg', label: 'PROTAC / Molecular Glue', match: (f) => ['kinases', 'gtpases', 'tfs', 'nuclear_receptors', 'e3_ligases'].includes(f.id) },
    { id: 'pep', label: 'Helicon / Macrocycle / Masked', match: (f) => ['tfs', 'gtpases', 'proteases', 'surfaceome'].includes(f.id) },
  ];

  const famById = Object.fromEntries(HUMAN_PROTEOME_FAMILIES.map((f) => [f.id, f]));
  let selectedId = 'kinases';
  let hoveredId = null;
  let activeFilter = 'all';
  let rafId = null;
  let lastTs = performance.now();
  let animClock = 0;
  let cssW = 700;
  let cssH = 260;

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 4.0 · THE ~20,000-PROTEIN HUMAN PROTEOME × MODALITY REACH</div>
          <div class="figure-title">Which Discovery Engines &amp; Drug Modalities Can Physically Reach Each Protein Family?</div>
        </div>
        <span class="badge badge-wt">${esc(PROTEOME_OVERVIEW.proteinCodingGenes)} genes · ${esc(PROTEOME_OVERVIEW.expressedPerCell)} expressed/cell</span>
      </div>

      <div class="tme-control-groups">
        <div class="tme-group-row ctrl-strip-scroll">
          <span class="tme-group-label">Filter by Modality</span>
          ${MODALITY_FILTERS.map(
            (m) =>
              `<button type="button" class="ctrl-btn ${m.id === activeFilter ? 'active-rx' : ''}" data-pm-filter="${m.id}">${esc(m.label)}</button>`
          ).join('')}
        </div>
        <div class="tme-group-row ctrl-strip-scroll">
          <span class="tme-group-label">Protein Family (9)</span>
          ${HUMAN_PROTEOME_FAMILIES.map(
            (f) =>
              `<button type="button" class="ctrl-btn ${f.id === selectedId ? 'active' : ''}" data-pm-fam="${f.id}">${esc(f.shortName)} (${esc(f.countLabel)})</button>`
          ).join('')}
        </div>
      </div>

      <div class="figure-body">
        <div class="canvas-stage" style="border:1px solid var(--hairline);margin-bottom:12px;">
          <canvas data-pm="canvas" width="${LOG_W}" height="${LOG_H}" aria-label="Interactive human proteome map across 9 major protein families"></canvas>
        </div>

        <div class="vx-inspector-card" data-pm="inspector"></div>
      </div>

      <div class="figure-caption">
        <strong>Why drug engineering needs an entire modality toolkit:</strong> Roughly <strong>~518 kinases</strong>, <strong>~800 GPCRs</strong>, and <strong>48 nuclear receptors</strong> carry deep pockets built for oral small molecules, whereas <strong>~1,600 transcription factors</strong>, <strong>~150 small GTPases</strong>, and <strong>~5,500 surfaceome proteins</strong> demand molecular glues, stapled Helicons, ABPP covalent screens, or antibodies/ADCs/TCEs.
      </div>
    </div>
  `;

  const canvas = container.querySelector('[data-pm="canvas"]');
  const ctx = canvas.getContext('2d');
  const inspectorEl = container.querySelector('[data-pm="inspector"]');
  let isMobileGrid = false;
  let isPinnedGrid = false;
  let mobileTiles = [];

  function buildMobileTiles(w, pinned) {
    const cols = pinned ? 3 : 2;
    const pad = 8;
    const gap = 7;
    const topY = pinned ? 22 : 28;
    const tileW = (w - pad * 2 - gap * (cols - 1)) / cols;
    const tileH = pinned ? 54 : 68;
    return TILES.map((t, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      // Last odd tile on 2-col layout spans full width cleanly!
      const isLastFull = !pinned && cols === 2 && idx === TILES.length - 1;
      return {
        id: t.id,
        x: pad + (isLastFull ? 0 : col * (tileW + gap)),
        y: topY + row * (tileH + gap),
        w: isLastFull ? w - pad * 2 : tileW,
        h: tileH,
      };
    });
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width < 20) return;
    isPinnedGrid = Boolean(container.closest('.is-mobile-pinned'));
    cssW = Math.max(240, Math.round(rect.width));
    isMobileGrid = cssW < 540 || isPinnedGrid;

    if (isMobileGrid) {
      mobileTiles = buildMobileTiles(cssW, isPinnedGrid);
      const last = mobileTiles[mobileTiles.length - 1];
      cssH = Math.round(last.y + last.h + 10);
    } else {
      cssH = Math.round(Math.min(340, Math.max(230, cssW * (LOG_H / LOG_W))));
    }
    canvas.style.width = '100%';
    canvas.style.height = `${cssH}px`;
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);
    const dimsChanged = canvas.width !== targetW || canvas.height !== targetH;
    if (dimsChanged) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (dimsChanged && typeof drawScene === 'function') drawScene();
  }

  resizeCanvas();
  const ro = new ResizeObserver(resizeCanvas);
  ro.observe(canvas.parentElement);
  ro.observe(container);

  function renderInspector() {
    const fam = famById[selectedId] || HUMAN_PROTEOME_FAMILIES[0];
    inspectorEl.style.borderLeft = `3px solid ${fam.color}`;

    inspectorEl.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:6px;">
        <div>
          <span class="mono" style="font-size:0.68rem;text-transform:uppercase;color:var(--ink-muted);display:block;">${esc(fam.compartment)}</span>
          <strong style="font-family:var(--font-serif);font-size:1.12rem;color:var(--ink);">${esc(fam.name)}</strong>
        </div>
        <span class="badge" style="border-color:${fam.color};color:${fam.color};background:#FFFFFF;">${esc(fam.countLabel)} human genes</span>
      </div>

      <p style="margin:0 0 6px;font-size:0.84rem;color:var(--ink);"><strong>Pocket Physics:</strong> ${esc(fam.pocketPhysics)}</p>
      <p style="margin:0 0 10px;font-size:0.83rem;color:var(--ink-secondary);"><strong>Role in Cancer Biology:</strong> ${esc(fam.cancerRole)}</p>

      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:10px;">
        <span class="mono" style="font-size:0.68rem;text-transform:uppercase;color:var(--ink-muted);font-weight:600;">Primary Discovery Engines:</span>
        ${fam.discoveryMethods.map((m) => `<span class="badge badge-wt">${esc(m)}</span>`).join('')}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:8px;margin-bottom:10px;">
        ${fam.modalities
          .map((mod) => {
            const cls =
              mod.reach === 'high' ? 'badge-approved' : mod.reach === 'emerging' ? 'badge-neo_enzyme' : 'badge-failed';
            const tag =
              mod.reach === 'high' ? 'High Reach' : mod.reach === 'emerging' ? 'Emerging Frontier' : 'Physically Blocked';
            return `
              <div style="padding:9px 11px;background:#FFFFFF;border:1px solid var(--hairline);border-radius:6px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
                  <strong style="font-size:0.8rem;color:var(--ink);">${esc(mod.name)}</strong>
                  <span class="badge ${cls}" style="font-size:0.66rem;padding:1px 6px;">${tag}</span>
                </div>
                <p style="margin:0 0 5px;font-size:0.77rem;color:var(--ink-secondary);line-height:1.42;">${esc(mod.rationale)}</p>
                <div class="mono" style="font-size:0.69rem;color:var(--ink-muted);">Ex: ${esc(mod.examples)}</div>
              </div>
            `;
          })
          .join('')}
      </div>

      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
        <span class="mono" style="font-size:0.68rem;text-transform:uppercase;color:var(--ink-muted);font-weight:600;">Atlas Drivers in This Family:</span>
        ${(fam.drivers || [])
          .map(
            (id) =>
              `<a href="#driver/${esc(id)}" class="badge badge-rx" style="text-decoration:none;">${esc(DRIVER_LABELS[id] || id)} ↗</a>`
          )
          .join('')}
        ${fam.ref ? `<a href="https://pubmed.ncbi.nlm.nih.gov/${esc(fam.ref.replace(/^PMID:/, ''))}/" target="_blank" rel="noopener noreferrer" class="mono" style="margin-left:auto;font-size:0.7rem;">${esc(fam.ref)}</a>` : ''}
      </div>
    `;
  }

  function syncButtons() {
    container.querySelectorAll('[data-pm-filter]').forEach((b) => {
      b.className = `ctrl-btn ${b.dataset.pmFilter === activeFilter ? 'active-rx' : ''}`;
    });
    container.querySelectorAll('[data-pm-fam]').forEach((b) => {
      b.classList.toggle('active', b.dataset.pmFam === selectedId);
    });
  }

  container.querySelectorAll('[data-pm-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.pmFilter;
      const filt = MODALITY_FILTERS.find((m) => m.id === activeFilter);
      if (filt && !filt.match(famById[selectedId])) {
        const firstMatch = HUMAN_PROTEOME_FAMILIES.find((f) => filt.match(f));
        if (firstMatch) selectedId = firstMatch.id;
      }
      syncButtons();
      renderInspector();
    });
  });

  container.querySelectorAll('[data-pm-fam]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedId = btn.dataset.pmFam;
      syncButtons();
      renderInspector();
    });
  });

  function tileAt(ev) {
    const rect = canvas.getBoundingClientRect();
    if (isMobileGrid) {
      const mx = ev.clientX - rect.left;
      const my = ev.clientY - rect.top;
      for (const t of mobileTiles) {
        if (mx >= t.x && mx <= t.x + t.w && my >= t.y && my <= t.y + t.h) return t;
      }
      return null;
    }
    const lx = ((ev.clientX - rect.left) * LOG_W) / rect.width;
    const ly = ((ev.clientY - rect.top) * LOG_H) / rect.height;
    for (const t of TILES) {
      if (lx >= t.x && lx <= t.x + t.w && ly >= t.y && ly <= t.y + t.h) return t;
    }
    return null;
  }

  canvas.addEventListener('mousemove', (ev) => {
    const hit = tileAt(ev);
    hoveredId = hit ? hit.id : null;
    canvas.style.cursor = hit ? 'pointer' : 'default';
  });

  canvas.addEventListener('click', (ev) => {
    const hit = tileAt(ev);
    if (hit) {
      selectedId = hit.id;
      syncButtons();
      renderInspector();
    }
  });

  function drawScene() {
    ctx.save();
    ctx.clearRect(0, 0, cssW, cssH);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, cssW, cssH);

    const filt = MODALITY_FILTERS.find((m) => m.id === activeFilter) || MODALITY_FILTERS[0];

    if (isMobileGrid) {
      // Native mobile 2-col (or 3-col pinned) reflowed proteome cards — zero squashing or tiny text
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.fillStyle = '#71717A';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText('~20,000 HUMAN GENES · TAP ANY FAMILY', 10, isPinnedGrid ? 15 : 19);

      mobileTiles.forEach((tile) => {
        const fam = famById[tile.id];
        const matches = filt.match(fam);
        const isSel = tile.id === selectedId;
        ctx.save();
        ctx.globalAlpha = matches ? 1 : 0.22;

        drawRoundedRect(ctx, tile.x, tile.y, tile.w, tile.h, 8);
        ctx.fillStyle = isSel ? '#FAF9F6' : '#FFFFFF';
        ctx.fill();
        ctx.strokeStyle = isSel ? '#18181B' : '#D4D4D8';
        ctx.lineWidth = isSel ? 2.2 : 1.1;
        ctx.stroke();

        drawRoundedRect(ctx, tile.x + 1, tile.y + 1, tile.w - 2, 5, 2.5);
        ctx.fillStyle = fam.color;
        ctx.fill();

        ctx.fillStyle = fam.color;
        ctx.font = `700 ${isPinnedGrid ? 12 : 14.5}px "JetBrains Mono", monospace`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(fam.countLabel, tile.x + 9, tile.y + (isPinnedGrid ? 10 : 11), tile.w - 16);

        ctx.fillStyle = '#18181B';
        ctx.font = `700 ${isPinnedGrid ? 9.5 : 10.8}px "Inter", sans-serif`;
        ctx.fillText(fam.shortName, tile.x + 9, tile.y + (isPinnedGrid ? 26 : 31), tile.w - 16);

        if (!isPinnedGrid) {
          const highCount = fam.modalities.filter((m) => m.reach === 'high').length;
          const emCount = fam.modalities.filter((m) => m.reach === 'emerging').length;
          ctx.fillStyle = '#52525B';
          ctx.font = '500 8.5px "JetBrains Mono", monospace';
          ctx.fillText(`${highCount} proven · ${emCount} frontier`, tile.x + 9, tile.y + 49, tile.w - 16);
        }
        ctx.restore();
      });

      ctx.restore();
      return;
    }

    const scale = Math.min(cssW / LOG_W, cssH / LOG_H);
    const ox = (cssW - LOG_W * scale) / 2;
    const oy = (cssH - LOG_H * scale) / 2;
    ctx.translate(ox, oy);
    ctx.scale(scale, scale);

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, LOG_W, LOG_H);

    // Header legend bar inside canvas
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.fillStyle = '#71717A';
    ctx.textAlign = 'left';
    ctx.fillText('HUMAN PROTEOME TERRITORY MAP (~20,000 PROTEIN-CODING GENES · ~300–500 CANCER DRIVERS)', 18, 24);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#0F766E';
    ctx.fillText('CLICK ANY FAMILY TILE TO INSPECT MODALITIES', LOG_W - 18, 24);

    TILES.forEach((tile, idx) => {
      const fam = famById[tile.id];
      const matches = filt.match(fam);
      const isSel = tile.id === selectedId;
      const isHov = tile.id === hoveredId;

      ctx.save();
      ctx.globalAlpha = matches ? 1 : 0.2;

      drawRoundedRect(ctx, tile.x, tile.y, tile.w, tile.h, 9);
      ctx.fillStyle = isSel ? '#FAF9F6' : '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = isSel ? '#18181B' : isHov ? fam.color : '#D4D4D8';
      ctx.lineWidth = isSel ? 2.5 : isHov ? 2 : 1.2;
      ctx.stroke();

      // Top color bar
      drawRoundedRect(ctx, tile.x + 1, tile.y + 1, tile.w - 2, 7, 3);
      ctx.fillStyle = fam.color;
      ctx.fill();

      // Subtle animated molecular pocket dots inside matched/selected tiles
      if (matches) {
        const dotCount = Math.min(8, Math.max(3, Math.floor(tile.w / 38)));
        for (let i = 0; i < dotCount; i++) {
          const phase = animClock * 1.1 + idx * 0.7 + i * 1.15;
          const dx = tile.x + 22 + ((i + 0.5) / dotCount) * (tile.w - 44);
          const dy = tile.y + tile.h - 20 + Math.sin(phase) * 4;
          ctx.beginPath();
          ctx.arc(dx, dy, isSel ? 3.2 : 2.3, 0, Math.PI * 2);
          ctx.fillStyle = fam.color;
          ctx.globalAlpha = (matches ? 1 : 0.2) * (isSel ? 0.45 : 0.22);
          ctx.fill();
        }
        ctx.globalAlpha = matches ? 1 : 0.2;
      }

      // Count big metric
      ctx.fillStyle = fam.color;
      ctx.font = '700 18px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(fam.countLabel, tile.x + 12, tile.y + 18);

      // Family short title
      ctx.fillStyle = '#18181B';
      ctx.font = '700 11.5px "Inter", sans-serif';
      ctx.fillText(fam.shortName, tile.x + 12, tile.y + 44);

      // Modality reach pills summary
      const highCount = fam.modalities.filter((m) => m.reach === 'high').length;
      const emCount = fam.modalities.filter((m) => m.reach === 'emerging').length;
      ctx.fillStyle = '#52525B';
      ctx.font = '500 8.5px "JetBrains Mono", monospace';
      ctx.fillText(`${highCount} proven · ${emCount} frontier`, tile.x + 12, tile.y + 64);

      // Primary discovery tag
      ctx.fillStyle = '#71717A';
      ctx.font = '500 8.3px "Inter", sans-serif';
      const methodsStr = fam.discoveryMethods.slice(0, 3).join(' · ');
      ctx.fillText(methodsStr, tile.x + 12, tile.y + 82, tile.w - 22);

      ctx.restore();
    });

    ctx.restore();
  }

  function tick(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    animClock += dt;
    drawScene();
    rafId = requestAnimationFrame(tick);
  }

  syncButtons();
  renderInspector();
  rafId = requestAnimationFrame(tick);

  return {
    resize: resizeCanvas,
    destroy() {
      if (rafId !== null) cancelAnimationFrame(rafId);
      ro.disconnect();
    },
  };
}

// ============================================================================
// 3. Ch. 5/6: Three Cellular Protein-Disposal Machines Animator
// ============================================================================

export function mountCellularDisposalLab(container) {
  const LOG_W = 900;
  const LOG_H = 365;

  const sysById = Object.fromEntries(CELLULAR_DISPOSAL_SYSTEMS.map((s) => [s.id, s]));

  let mode = 'hijack'; // 'native' | 'hijack'
  let selectedId = 'proteasome'; // 'proteasome' | 'lysosome' | 'autophagy'
  let isPlaying = true;
  let rafId = null;
  let lastTs = performance.now();
  let animClock = 0;
  let cssW = 700;
  let cssH = 290;

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 6.0 · CELLULAR PROTEIN-DISPOSAL MACHINES</div>
          <div class="figure-title">26S Proteasome vs. Endosome–Lysosome vs. Autophagosome (Native &amp; Drug-Hijacked)</div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <div class="segmented" role="tablist" aria-label="Disposal lab mode">
            <button type="button" class="ctrl-btn" data-cd-mode="native">Native Physiology</button>
            <button type="button" class="ctrl-btn active-rx" data-cd-mode="hijack">Therapeutic Hijacking</button>
          </div>
          <button type="button" class="ctrl-btn active-wt" data-cd="play">Pause</button>
        </div>
      </div>

      <div class="figure-controls ctrl-strip-scroll">
        ${CELLULAR_DISPOSAL_SYSTEMS.map(
          (s) =>
            `<button type="button" class="ctrl-btn ${s.id === selectedId ? 'active' : ''}" data-cd-sys="${s.id}">${s.num}. ${esc(s.short)}</button>`
        ).join('')}
      </div>

      <div class="figure-body">
        <div class="canvas-stage" style="border:1px solid var(--hairline);margin-bottom:12px;">
          <canvas data-cd="canvas" width="${LOG_W}" height="${LOG_H}" aria-label="Animated side-by-side comparison of 26S proteasome, endosome-lysosome, and autophagosome protein disposal"></canvas>
        </div>

        <div class="vx-inspector-card" data-cd="inspector"></div>
      </div>

      <div class="figure-caption">
        <strong>Compartment dictates degrader chemistry:</strong> Intracellular drivers route through the <strong>26S Proteasome</strong> via ~600 E3 ligases (hijacked by <code>PROTACs</code> and <code>Molecular Glues</code>), membrane/secreted proteins route through the acidic <strong>Lysosome</strong> (hijacked by <code>LYTACs</code>, <code>AbTACs</code>, and cleavable-linker <code>ADCs</code>), and bulk aggregates/macropinocytosed nutrients route through the <strong>Autophagosome</strong> (a survival lifeline in <code>KRAS</code>/<code>STK11</code> tumors).
      </div>
    </div>
  `;

  const canvas = container.querySelector('[data-cd="canvas"]');
  const ctx = canvas.getContext('2d');
  const playBtn = container.querySelector('[data-cd="play"]');
  const inspectorEl = container.querySelector('[data-cd="inspector"]');
  let isSingleBayMobile = false;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width < 20) return;
    const isPinned = Boolean(container.closest('.is-mobile-pinned'));
    cssW = Math.max(240, Math.round(rect.width));
    isSingleBayMobile = cssW < 560;
    if (isPinned) {
      cssH = 200;
    } else if (isSingleBayMobile) {
      // Single bay (300 x 365 logical) fills phone width cleanly with crisp zoomed-in art!
      cssH = Math.round(Math.min(390, Math.max(300, cssW * (LOG_H / 310))));
    } else {
      cssH = Math.round(Math.min(390, Math.max(255, cssW * (LOG_H / LOG_W))));
    }
    canvas.style.width = '100%';
    canvas.style.height = `${cssH}px`;
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);
    const dimsChanged = canvas.width !== targetW || canvas.height !== targetH;
    if (dimsChanged) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (dimsChanged && typeof drawScene === 'function') drawScene();
  }

  resizeCanvas();
  const ro = new ResizeObserver(resizeCanvas);
  ro.observe(canvas.parentElement);
  ro.observe(container);

  function renderInspector() {
    const s = sysById[selectedId] || CELLULAR_DISPOSAL_SYSTEMS[0];
    inspectorEl.style.borderLeft = `3px solid ${s.color}`;
    inspectorEl.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:6px;">
        <div>
          <span class="mono" style="font-size:0.68rem;text-transform:uppercase;color:var(--ink-muted);display:block;">MACHINE ${s.num} · ${esc(s.compartment)}</span>
          <strong style="font-family:var(--font-serif);font-size:1.1rem;color:var(--ink);">${esc(s.name)}</strong>
        </div>
        <span class="badge ${mode === 'hijack' ? 'badge-rx' : 'badge-wt'}">${mode === 'hijack' ? 'Drug-Hijacked View' : 'Native Cell View'}</span>
      </div>
      <p style="margin:0 0 6px;font-size:0.83rem;color:var(--ink);"><strong>Substrate Scope:</strong> ${esc(s.substrateScope)}</p>
      <p style="margin:0 0 7px;font-size:0.83rem;color:var(--ink-secondary);"><strong>Native Machinery:</strong> ${esc(s.nativeMachinery)}</p>
      <div class="pathway-hook-box" style="margin-top:0;margin-bottom:8px;">
        <strong>How Oncology Drugs Hijack or Target It:</strong> ${esc(s.hijackMechanism)}
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:8px;">
        <div style="padding:8px 10px;background:#FFFFFF;border:1px solid var(--hairline);border-radius:6px;font-size:0.79rem;">
          <div class="mono" style="font-size:0.66rem;font-weight:700;text-transform:uppercase;color:var(--rx);margin-bottom:4px;">Real Clinical &amp; Frontier Examples</div>
          <ul style="margin:0;padding-left:15px;color:var(--ink-secondary);">
            ${s.clinicalExamples.map((ex) => `<li style="margin-bottom:3px;">${esc(ex)}</li>`).join('')}
          </ul>
        </div>
        <div style="padding:8px 10px;background:#FFFDF7;border:1px solid var(--brake-border);border-radius:6px;font-size:0.79rem;">
          <div class="mono" style="font-size:0.66rem;font-weight:700;text-transform:uppercase;color:var(--brake);margin-bottom:4px;">Physical &amp; Resistance Ceiling</div>
          <p style="margin:0;color:var(--ink-secondary);line-height:1.45;">${esc(s.physicsLimit)}</p>
        </div>
      </div>
    `;
  }

  function syncButtons() {
    playBtn.textContent = isPlaying ? 'Pause' : 'Play';
    playBtn.className = `ctrl-btn ${isPlaying ? 'active-wt' : ''}`;
    container.querySelectorAll('[data-cd-mode]').forEach((b) => {
      const active = b.dataset.cdMode === mode;
      b.className = `ctrl-btn ${active ? (mode === 'hijack' ? 'active-rx' : 'active-wt') : ''}`;
    });
    container.querySelectorAll('[data-cd-sys]').forEach((b) => {
      b.classList.toggle('active', b.dataset.cdSys === selectedId);
    });
  }

  playBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    syncButtons();
  });

  container.querySelectorAll('[data-cd-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.cdMode;
      syncButtons();
      renderInspector();
    });
  });

  container.querySelectorAll('[data-cd-sys]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedId = btn.dataset.cdSys;
      syncButtons();
      renderInspector();
    });
  });

  canvas.addEventListener('click', (ev) => {
    if (isSingleBayMobile) {
      // Tap advances through the 3 cellular disposal systems on phone
      const order = ['proteasome', 'lysosome', 'autophagy'];
      selectedId = order[(order.indexOf(selectedId) + 1) % order.length];
      syncButtons();
      renderInspector();
      return;
    }
    const rect = canvas.getBoundingClientRect();
    const lx = ((ev.clientX - rect.left) * LOG_W) / rect.width;
    if (lx < 300) selectedId = 'proteasome';
    else if (lx < 600) selectedId = 'lysosome';
    else selectedId = 'autophagy';
    syncButtons();
    renderInspector();
  });

  canvas.style.cursor = 'pointer';

  function drawBayShell(x, id, title, subtitle, accent) {
    const isSel = selectedId === id;
    drawRoundedRect(ctx, x, 14, 282, 336, 10);
    ctx.fillStyle = isSel ? '#FAF9F6' : '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = isSel ? '#18181B' : '#E4E4E7';
    ctx.lineWidth = isSel ? 2.2 : 1.2;
    ctx.stroke();

    // Accent header strip
    drawRoundedRect(ctx, x + 1, 15, 280, 6, 3);
    ctx.fillStyle = accent;
    ctx.fill();

    ctx.fillStyle = accent;
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(title, x + 12, 36);

    ctx.fillStyle = '#52525B';
    ctx.font = '500 9px "Inter", sans-serif';
    ctx.fillText(subtitle, x + 12, 50);
  }

  function drawBay1Proteasome(t) {
    const x0 = 14;
    const cx = x0 + 141;
    drawBayShell(
      x0,
      'proteasome',
      '1 · 26S PROTEASOME (UPS)',
      mode === 'hijack' ? 'PROTAC / Glue hijacks CRBN or VHL E3' : 'E1→E2→~600 E3 Ligases (MDM2, KEAP1)',
      '#1D4ED8'
    );

    const cycle = (t * 0.28) % 1;

    // E3 Ligase Dock (left-top)
    drawRoundedRect(ctx, x0 + 24, 78, 86, 40, 8);
    ctx.fillStyle = '#EFF6FF';
    ctx.fill();
    ctx.strokeStyle = '#1D4ED8';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = '#1D4ED8';
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(mode === 'hijack' ? 'CRBN / VHL' : 'E3 LIGASE', x0 + 67, 94);
    ctx.fillStyle = '#52525B';
    ctx.font = '500 8px "Inter", sans-serif';
    ctx.fillText(mode === 'hijack' ? 'Recruited E3' : '~600 human E3s', x0 + 67, 108);

    // PROTAC / Glue Bridge (in hijack mode)
    if (mode === 'hijack') {
      ctx.strokeStyle = '#0F766E';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x0 + 110, 98);
      ctx.lineTo(x0 + 156, 98);
      ctx.stroke();
      drawRoundedRect(ctx, x0 + 113, 82, 40, 14, 4);
      ctx.fillStyle = '#0F766E';
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 7.2px "JetBrains Mono", monospace';
      ctx.fillText('PROTAC', x0 + 133, 92);
    }

    // Target Protein moving from E3 dock -> into 26S proteasome barrel
    let protX = x0 + 196;
    let protY = 98;
    let ubCount = 0;
    if (cycle < 0.38) {
      ubCount = Math.min(4, Math.floor((cycle / 0.38) * 5));
    } else if (cycle < 0.72) {
      const u = (cycle - 0.38) / 0.34;
      protX = x0 + 196 + (cx - (x0 + 196)) * u;
      protY = 98 + (205 - 98) * u;
      ubCount = 4;
    } else {
      protX = cx;
      protY = 230;
      ubCount = 0;
    }

    if (cycle < 0.72) {
      drawRoundedRect(ctx, protX - 36, protY - 17, 72, 34, 8);
      ctx.fillStyle = '#FEF2F2';
      ctx.fill();
      ctx.strokeStyle = '#B91C1C';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = '#991B1B';
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.fillText(mode === 'hijack' ? 'NEO-TARGET' : 'TARGET', protX, protY - 2);
      ctx.font = '500 7.5px "Inter", sans-serif';
      ctx.fillText(mode === 'hijack' ? 'IKZF / AR / ER' : 'p53 / NRF2', protX, protY + 10);

      // Growing K48-Ubiquitin chain beads
      for (let i = 0; i < ubCount; i++) {
        const bx = protX + 36 + i * 11;
        const by = protY - 10 - i * 4;
        ctx.beginPath();
        ctx.arc(bx, by, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#B45309';
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 6.5px "JetBrains Mono", monospace';
        ctx.fillText('Ub', bx, by + 2.2);
      }
    }

    // 26S Proteasome Barrel (19S Cap + 20S Core)
    // 19S Cap
    drawRoundedRect(ctx, cx - 44, 186, 88, 22, 6);
    ctx.fillStyle = '#DBEAFE';
    ctx.fill();
    ctx.strokeStyle = '#1D4ED8';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#1E3A8A';
    ctx.font = '700 8px "JetBrains Mono", monospace';
    ctx.fillText('19S CAP (K48-Ub)', cx, 200);

    // 20S Catalytic Core
    drawRoundedRect(ctx, cx - 38, 210, 76, 60, 10);
    ctx.fillStyle = '#1D4ED8';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 10px "JetBrains Mono", monospace';
    ctx.fillText('20S CORE', cx, 236);
    ctx.font = '500 8px "Inter", sans-serif';
    ctx.fillText('Protease Barrel', cx, 252);

    // Shredded peptides emerging at bottom -> MHC-I
    const pepSpread = cycle >= 0.7 ? (cycle - 0.7) / 0.3 : 0.25;
    for (let i = 0; i < 6; i++) {
      const px = cx - 44 + i * 18;
      const py = 282 + pepSpread * 28 + (i % 2) * 8;
      ctx.fillStyle = '#0F766E';
      ctx.fillRect(px, py, 10, 4);
    }
    ctx.fillStyle = '#0F766E';
    ctx.font = '600 8.2px "JetBrains Mono", monospace';
    ctx.fillText('8–12 aa Peptides → Recycled / MHC-I', cx, 336);
  }

  function drawBay2Lysosome(t) {
    const x0 = 309;
    const cx = x0 + 141;
    drawBayShell(
      x0,
      'lysosome',
      '2 · ENDOSOME → LYSOSOME',
      mode === 'hijack' ? 'LYTAC / AbTAC & Cleavable-Linker ADCs' : 'CI-M6PR / ASGPR Surface Receptor Turnover',
      '#0F766E'
    );

    // Plasma membrane top line inside Bay 2
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x0 + 16, 86);
    ctx.lineTo(x0 + 266, 86);
    ctx.stroke();
    ctx.fillStyle = '#64748B';
    ctx.font = '600 7.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('PLASMA MEMBRANE (pH 7.4)', x0 + 264, 78);

    const cycle = (t * 0.26 + 0.33) % 1;

    // Membrane Target + Shuttle Receptor budding downward
    const vesicleY = 92 + cycle * 150;
    const isInLysosome = cycle > 0.68;

    // Clathrin Endosome Vesicle
    if (!isInLysosome) {
      ctx.beginPath();
      ctx.arc(cx, vesicleY + 18, 28, 0, Math.PI * 2);
      ctx.fillStyle = '#F0FDFA';
      ctx.fill();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = '#0F766E';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.setLineDash([]);

      // Cargo inside endosome
      ctx.fillStyle = '#B91C1C';
      ctx.beginPath();
      ctx.arc(cx - 10, vesicleY + 16, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0F766E';
      ctx.beginPath();
      ctx.arc(cx + 10, vesicleY + 16, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#18181B';
      ctx.font = '700 7.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(mode === 'hijack' ? 'ADC / LYTAC' : 'CI-M6PR', cx, vesicleY + 33);
      ctx.fillStyle = '#0F766E';
      ctx.fillText(`pH ${(7.4 - cycle * 2.6).toFixed(1)}`, cx + 56, vesicleY + 18);
    }

    // Acidic Lysosome Organelle at bottom
    ctx.beginPath();
    ctx.arc(cx, 256, 52, 0, Math.PI * 2);
    ctx.fillStyle = '#CCFBF1';
    ctx.fill();
    ctx.strokeStyle = '#0F766E';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.fillStyle = '#115E59';
    ctx.font = '700 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('LYSOSOME', cx, 244);
    ctx.font = '600 8.5px "JetBrains Mono", monospace';
    ctx.fillText('pH 4.5–5.0', cx, 258);
    ctx.font = '500 8px "Inter", sans-serif';
    ctx.fillText('Cathepsin B / L / D', cx, 273);

    // Payload release / bystander burst when hijack mode hits lysosome
    if (isInLysosome && mode === 'hijack') {
      const burst = (cycle - 0.68) / 0.32;
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + burst;
        const rx = cx + Math.cos(ang) * (24 + burst * 44);
        const ry = 256 + Math.sin(ang) * (24 + burst * 34);
        ctx.beginPath();
        ctx.arc(rx, ry, 3.8, 0, Math.PI * 2);
        ctx.fillStyle = '#B91C1C';
        ctx.fill();
      }
      ctx.fillStyle = '#B91C1C';
      ctx.font = '700 8.2px "JetBrains Mono", monospace';
      ctx.fillText('PAYLOAD RELEASED (BYSTANDER)', cx, 336);
    } else {
      ctx.fillStyle = '#0F766E';
      ctx.font = '600 8.2px "JetBrains Mono", monospace';
      ctx.fillText(
        mode === 'hijack' ? 'Cleaves GGFG / Val-Cit ADC Linker' : 'Surface Receptor & Secreted Cargo',
        cx,
        336
      );
    }
  }

  function drawBay3Autophagy(t) {
    const x0 = 604;
    const cx = x0 + 141;
    drawBayShell(
      x0,
      'autophagy',
      '3 · AUTOPHAGOSOME',
      mode === 'hijack' ? 'KRAS/STK11 Survival Lifeline & AUTAC' : 'ULK1 / Beclin-1 / LC3-II Bulk Recycling',
      '#B45309'
    );

    const cycle = (t * 0.24 + 0.66) % 1;

    // Double-membrane phagophore closing around bulk cargo
    const closeAngle = Math.min(Math.PI * 2, Math.PI * 1.15 + cycle * Math.PI * 1.4);
    const autoY = 128 + Math.max(0, cycle - 0.4) * 165;

    ctx.save();
    // Outer & inner membrane arcs (double membrane!)
    ctx.strokeStyle = '#B45309';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(cx, autoY, 36, -Math.PI / 2, -Math.PI / 2 + closeAngle);
    ctx.stroke();

    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, autoY, 30, -Math.PI / 2, -Math.PI / 2 + closeAngle);
    ctx.stroke();

    // LC3-II tags around the rim
    for (let i = 0; i < 5; i++) {
      const ang = -Math.PI / 2 + (i / 5) * closeAngle;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(ang) * 36, autoY + Math.sin(ang) * 36, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#92400E';
      ctx.fill();
    }

    // Bulk cargo (damaged mito + protein aggregate)
    ctx.fillStyle = '#FEF3C7';
    ctx.beginPath();
    ctx.ellipse(cx - 8, autoY - 2, 12, 7, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#B45309';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = '#B91C1C';
    ctx.beginPath();
    ctx.arc(cx + 10, autoY + 7, 6.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#78350F';
    ctx.font = '700 7.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('LC3-II · p62', cx, autoY - 43);
    ctx.restore();

    // Autolysosome fusion zone at bottom
    drawRoundedRect(ctx, cx - 72, 236, 144, 72, 14);
    ctx.fillStyle = '#FFFBEB';
    ctx.fill();
    ctx.strokeStyle = '#B45309';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#92400E';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('AUTOLYSOSOME', cx, 262);
    ctx.fillStyle = '#52525B';
    ctx.font = '500 8px "Inter", sans-serif';
    ctx.fillText(
      mode === 'hijack' ? 'Fuel for KRAS / STK11 Tumors' : 'Recycles Amino Acids & Lipids',
      cx,
      278
    );
    ctx.fillStyle = '#B45309';
    ctx.font = '700 7.6px "JetBrains Mono", monospace';
    ctx.fillText(mode === 'hijack' ? 'Target: ULK1 / VPS34 / AUTAC' : 'AMPK ON · mTORC1 OFF', cx, 294);

    ctx.fillStyle = '#92400E';
    ctx.font = '600 8.2px "JetBrains Mono", monospace';
    ctx.fillText(
      mode === 'hijack' ? 'Blocks Macropinocytosis Rescue' : 'Bulk Organelles & Aggregates',
      cx,
      336
    );
  }

  function drawScene() {
    ctx.save();
    ctx.clearRect(0, 0, cssW, cssH);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, cssW, cssH);

    if (isSingleBayMobile) {
      const bayW = 300;
      const scale = Math.min(cssW / bayW, cssH / LOG_H);
      const ox = (cssW - bayW * scale) / 2;
      const oy = (cssH - LOG_H * scale) / 2;
      const bayOffset = selectedId === 'proteasome' ? 5 : selectedId === 'lysosome' ? 300 : 595;
      ctx.translate(ox, oy);
      ctx.scale(scale, scale);
      ctx.translate(-bayOffset, 0);

      if (selectedId === 'proteasome') drawBay1Proteasome(animClock);
      else if (selectedId === 'lysosome') drawBay2Lysosome(animClock);
      else drawBay3Autophagy(animClock);

      ctx.restore();
      return;
    }

    const scale = Math.min(cssW / LOG_W, cssH / LOG_H);
    const ox = (cssW - LOG_W * scale) / 2;
    const oy = (cssH - LOG_H * scale) / 2;
    ctx.translate(ox, oy);
    ctx.scale(scale, scale);

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, LOG_W, LOG_H);

    drawBay1Proteasome(animClock);
    drawBay2Lysosome(animClock);
    drawBay3Autophagy(animClock);

    ctx.restore();
  }

  function tick(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    if (isPlaying) animClock += dt;
    drawScene();
    rafId = requestAnimationFrame(tick);
  }

  syncButtons();
  renderInspector();
  rafId = requestAnimationFrame(tick);

  return {
    resize: resizeCanvas,
    destroy() {
      if (rafId !== null) cancelAnimationFrame(rafId);
      ro.disconnect();
    },
  };
}
