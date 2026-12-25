// Chapter 2 Interactive Engine: All 9 Darwinian Immune-Escape Tricks Live TME Battlefield
// Simulates CD8+ killer T-cells, NK cells, macrophages, fibroblasts, blood vessel,
// toggling any of the 9 escape tricks AND deploying 5 counter-modalities in real time.

const TRICK_BUTTONS = [
  { id: 1, short: '1. PD-L1 Brake' },
  { id: 2, short: '2. Treg Shield' },
  { id: 3, short: '3. MHC-I Loss' },
  { id: 4, short: '4. Extra Checkpoints' },
  { id: 5, short: '5. Antigen Plasticity' },
  { id: 6, short: '6. TGF-β Wall' },
  { id: 7, short: '7. SPP1+ TAMs' },
  { id: 8, short: '8. Acid / Adenosine' },
  { id: 9, short: '9. CD47 & JAK1/2' },
];

const COUNTERS = [
  { id: 'pd1', label: 'Anti-PD-1' },
  { id: 'tce', label: 'CAR-T / TCE' },
  { id: 'tgfb', label: 'EGFR×TGF-β Trap' },
  { id: 'vegf', label: 'PD-1×VEGF' },
  { id: 'ccr8', label: 'CCR8 Treg Depleter' },
];

export function mountImmuneTmeSimulator(container) {
  const activeTricks = new Set([1]);
  const activeCounters = new Set();
  let manualOverride = false;
  let lastScrollTrickId = null;
  let rafId = null;
  let lastTs = performance.now();
  let killEvents = [];

  // Simulation entities (normalized coordinate space 780 x 390)
  const SIM_W = 780;
  const SIM_H = 390;
  const WALL_X = 278;

  const tumors = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 5; col++) {
      tumors.push({
        id: row * 5 + col,
        x: 345 + col * 86 + (row % 2) * 26,
        y: 72 + row * 82 + (col % 2) * 14,
        r: 23,
        hp: 1.0,
        respawn: 0,
        plastic: (row + col) % 3 === 0,
      });
    }
  }

  const tcells = Array.from({ length: 14 }, (_, i) => ({
    x: 68 + Math.random() * 140,
    y: 44 + ((i * 27) % (SIM_H - 88)),
    vx: 38 + Math.random() * 24,
    vy: (Math.random() - 0.5) * 32,
    state: 'patrol', // patrol | frozen | blind | killing | excluded
    targetIdx: i % tumors.length,
  }));

  const tregs = Array.from({ length: 7 }, (_, i) => ({
    x: 310 + (i % 3) * 120,
    y: 70 + Math.floor(i / 3) * 125,
    phase: i * 1.1,
  }));

  const macrophages = Array.from({ length: 6 }, (_, i) => ({
    x: 360 + (i % 3) * 135,
    y: 112 + Math.floor(i / 3) * 165,
    phase: i * 0.9,
  }));

  const metabolites = Array.from({ length: 28 }, () => ({
    x: 295 + Math.random() * 465,
    y: 25 + Math.random() * (SIM_H - 50),
    vx: (Math.random() - 0.5) * 16,
    vy: (Math.random() - 0.5) * 16,
    kind: Math.random() > 0.5 ? 'H+' : 'ADO',
  }));

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 2.1 · LIVE TME BATTLEFIELD SIMULATION</div>
          <div class="figure-title">Toggle Any of the 9 Immune-Escape Tricks &amp; Deploy Counter-Modalities</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="tme-sync-pill mono" data-tme="sync-badge" hidden>Synced to scroll</span>
          <button type="button" class="ctrl-btn" data-tme-reset>Reset Battlefield</button>
        </div>
      </div>

      <div class="tme-control-groups">
        <div class="tme-group-row ctrl-strip-scroll">
          <span class="tme-group-label">Escape Tricks (1–9)</span>
          ${TRICK_BUTTONS.map(
            (t) =>
              `<button type="button" class="ctrl-btn ${activeTricks.has(t.id) ? 'active-mut' : ''}" data-tme-trick="${t.id}">${t.short}</button>`
          ).join('')}
        </div>
        <div class="tme-group-row ctrl-strip-scroll">
          <span class="tme-group-label">Deploy Counter</span>
          ${COUNTERS.map(
            (c) =>
              `<button type="button" class="ctrl-btn" data-tme-counter="${c.id}">${c.label}</button>`
          ).join('')}
        </div>
      </div>

      <div class="figure-body">
        <div class="tme-telemetry">
          <div class="telem-box">
            <div class="telem-label">Cytolytic Activity</div>
            <div class="telem-val" data-tme="kills">Moderate</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Infiltrating CD8+</div>
            <div class="telem-val" data-tme="infil">0 / 14</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">TME pH / Adenosine</div>
            <div class="telem-val" data-tme="ph">pH 7.3 · Low</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Dominant Bottleneck</div>
            <div class="telem-val" data-tme="bottleneck" style="font-size:0.78rem;">PD-L1 Exhaustion</div>
          </div>
        </div>

        <div class="canvas-stage" style="border:1px solid var(--hairline);">
          <canvas data-tme="canvas" width="780" height="390" aria-label="Interactive tumor microenvironment immune escape simulation"></canvas>
        </div>
      </div>

      <div class="figure-caption" data-tme="narrative">
        <strong>Live readout:</strong> Tumor cells are flashing <code>PD-L1</code> off-switches, freezing approaching CD8+ killer T-cells. Tap <strong>Anti-PD-1</strong> or <strong>PD-1×VEGF</strong> to unblock the checkpoint, or activate Trick 3 (<code>MHC-I Loss</code>) and see how <strong>CAR-T / TCE</strong> bypasses MHC recognition.
      </div>
    </div>
  `;

  const canvas = container.querySelector('[data-tme="canvas"]');
  const ctx = canvas.getContext('2d');
  const killsEl = container.querySelector('[data-tme="kills"]');
  const infilEl = container.querySelector('[data-tme="infil"]');
  const phEl = container.querySelector('[data-tme="ph"]');
  const bottleEl = container.querySelector('[data-tme="bottleneck"]');
  const narrativeEl = container.querySelector('[data-tme="narrative"]');
  const syncBadgeEl = container.querySelector('[data-tme="sync-badge"]');
  let isNarrow = false;

  function updateSyncBadge(modeText, isManual = false) {
    if (!syncBadgeEl) return;
    syncBadgeEl.hidden = false;
    syncBadgeEl.textContent = modeText;
    syncBadgeEl.classList.toggle('is-manual', isManual);
  }

  function syncControlButtons() {
    container.querySelectorAll('[data-tme-trick]').forEach((b) =>
      b.classList.toggle('active-mut', activeTricks.has(Number(b.dataset.tmeTrick)))
    );
    container.querySelectorAll('[data-tme-counter]').forEach((b) =>
      b.classList.toggle('active-rx', activeCounters.has(b.dataset.tmeCounter))
    );
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width < 20) return;
    const isPinned = Boolean(container.closest('.is-mobile-pinned'));
    const cssW = Math.max(240, Math.round(rect.width));
    isNarrow = cssW < 480;
    let cssH = Math.round(cssW * (SIM_H / SIM_W));
    if (isPinned) {
      cssH = Math.min(185, Math.max(145, cssH));
    } else if (isNarrow) {
      cssH = Math.max(200, cssH);
    }
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);
    canvas.style.width = '100%';
    canvas.style.height = `${cssH}px`;
    const scale = Math.min(targetW / SIM_W, targetH / SIM_H);
    const ox = (targetW - SIM_W * scale) / 2;
    const oy = (targetH - SIM_H * scale) / 2;
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
      ctx.setTransform(scale, 0, 0, scale, ox, oy);
      if (typeof drawFrame === 'function') drawFrame(performance.now(), 0);
    } else {
      ctx.setTransform(scale, 0, 0, scale, ox, oy);
    }
  }

  resizeCanvas();
  const ro = new ResizeObserver(resizeCanvas);
  ro.observe(canvas.parentElement);
  ro.observe(container);

  function updateNarrative() {
    const pd1Blocked = activeCounters.has('pd1') || activeCounters.has('vegf');
    const wallActive = activeTricks.has(6) && !activeCounters.has('tgfb');
    const tregActive = activeTricks.has(2) && !activeCounters.has('ccr8');
    const mhcLost = activeTricks.has(3) && !activeCounters.has('tce');
    const tamActive = activeTricks.has(7) && !activeCounters.has('vegf');
    const acidActive = activeTricks.has(8);
    const pdl1Active = activeTricks.has(1) && !pd1Blocked;
    const extraCk = activeTricks.has(4);
    const plastic = activeTricks.has(5);
    const cd47 = activeTricks.has(9);

    let bottleneck = 'None — Active Clearance';
    const notes = [];
    if (wallActive) {
      bottleneck = 'TGF-β Collagen Wall';
      notes.push('CAFs have woven a dense TGF-β collagen barrier—CD8+ T-cells pile up outside. Deploy EGFR×TGF-β Trap to dissolve the fence.');
    }
    if (mhcLost) {
      bottleneck = 'MHC-I / B2M Blindness';
      notes.push('Cancer cells ripped off MHC-I ID plates so natural T-cells fly past blind. Deploy CAR-T / TCE to engage surface antigens directly.');
    }
    if (pdl1Active) {
      if (bottleneck === 'None — Active Clearance') bottleneck = 'PD-L1 Brake Active';
      notes.push('Tumor PD-L1 presses the T-cell PD-1 off-switch. Deploy Anti-PD-1 or PD-1×VEGF.');
    }
    if (tregActive) {
      if (bottleneck === 'None — Active Clearance') bottleneck = 'FOXP3+ Treg Suppression';
      notes.push('FOXP3+ Tregs soak up local IL-2 and suppress effector T-cells. Deploy CCR8 Treg Depleter.');
    }
    if (tamActive) {
      if (bottleneck === 'None — Active Clearance') bottleneck = 'SPP1+ TAM / VEGF Trap';
      notes.push('SPP1+ macrophages flood the tumor with VEGF and arginase. Deploy PD-1×VEGF to normalize vessels and relieve myeloid suppression.');
    }
    if (extraCk) notes.push('Backup checkpoints (LAG-3/CTLA-4/TIGIT) partially blunt PD-1 monotherapy.');
    if (plastic) notes.push('Lineage-switched subclones (amber-violet) shed target antigens, escaping single-target attack.');
    if (acidActive) notes.push('Warburg lactic acid (pH 6.4) and CD73-derived adenosine slow T-cell motility and cytolysis.');
    if (cd47) notes.push('CD47 repels macrophages ("don’t eat me") while JAK1/2 loss deflects T-cell IFN-γ signals.');

    if (notes.length === 0) {
      notes.push('All active defenses are cleared or bypassed! CD8+ killer T-cells infiltrate freely and lyse tumor nests.');
    }

    bottleEl.textContent = bottleneck;
    phEl.textContent = acidActive ? 'pH 6.4 · High ADO' : 'pH 7.3 · Normal';
    narrativeEl.innerHTML = `<strong>Live readout:</strong> ${notes.join(' ')}`;
  }

  function focusTrickFromScroll(trickId) {
    const tid = Number(trickId) || 0;
    if (manualOverride && tid === lastScrollTrickId) return;
    if (tid === lastScrollTrickId && !manualOverride) return;
    lastScrollTrickId = tid;
    manualOverride = false;

    activeTricks.clear();
    activeCounters.clear();
    if (tid >= 1 && tid <= 9) {
      activeTricks.add(tid);
      updateSyncBadge(`Synced · Trick ${tid}`, false);
    } else {
      activeTricks.add(1);
      updateSyncBadge('Synced to scroll', false);
    }
    syncControlButtons();
    updateNarrative();
  }

  container.querySelectorAll('[data-tme-trick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      manualOverride = true;
      const id = Number(btn.dataset.tmeTrick);
      if (activeTricks.has(id)) activeTricks.delete(id);
      else activeTricks.add(id);
      btn.classList.toggle('active-mut', activeTricks.has(id));
      updateSyncBadge('Manual control', true);
      updateNarrative();
    });
  });

  container.querySelectorAll('[data-tme-counter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      manualOverride = true;
      const id = btn.dataset.tmeCounter;
      if (activeCounters.has(id)) activeCounters.delete(id);
      else activeCounters.add(id);
      btn.classList.toggle('active-rx', activeCounters.has(id));
      updateSyncBadge('Manual control', true);
      updateNarrative();
    });
  });

  container.querySelector('[data-tme-reset]')?.addEventListener('click', () => {
    manualOverride = true;
    activeTricks.clear();
    activeTricks.add(1);
    activeCounters.clear();
    syncControlButtons();
    tumors.forEach((t) => {
      t.hp = 1;
      t.respawn = 0;
    });
    updateSyncBadge('Manual control', true);
    updateNarrative();
  });

  updateNarrative();

  function drawFrame(ts, dt) {
    const pd1Blocked = activeCounters.has('pd1') || activeCounters.has('vegf');
    const wallActive = activeTricks.has(6) && !activeCounters.has('tgfb');
    const tregActive = activeTricks.has(2) && !activeCounters.has('ccr8');
    const mhcLost = activeTricks.has(3);
    const hasTce = activeCounters.has('tce');
    const tamActive = activeTricks.has(7) && !activeCounters.has('vegf');
    const acidActive = activeTricks.has(8);
    const pdl1Active = activeTricks.has(1) && !pd1Blocked;
    const extraCk = activeTricks.has(4);
    const plastic = activeTricks.has(5);
    const cd47 = activeTricks.has(9);

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = acidActive ? '#FEF9E7' : '#FAFAF8';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();

    const fs = isNarrow ? 1.24 : 1.0;

    // 1. Background zones: Blood vessel (left) + Tumor stroma (right)
    ctx.fillStyle = acidActive ? '#FEF9E7' : '#FAFAF8';
    ctx.fillRect(0, 0, SIM_W, SIM_H);

    // Blood vessel lumen
    const vesselW = 74;
    ctx.fillStyle = activeCounters.has('vegf') ? '#FEF2F2' : '#FEE2E2';
    ctx.fillRect(0, 0, vesselW, SIM_H);
    ctx.strokeStyle = activeCounters.has('vegf') ? '#0F766E' : '#B91C1C';
    ctx.lineWidth = 2.5;
    if (tamActive) ctx.setLineDash([7, 5]); // leaky tumor vessel
    ctx.beginPath();
    ctx.moveTo(vesselW, 0);
    ctx.lineTo(vesselW, SIM_H);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.save();
    ctx.translate(24, SIM_H / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = '#991B1B';
    ctx.font = `600 ${(10 * fs).toFixed(1)}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(activeCounters.has('vegf') ? 'NORMALIZED VESSEL (VEGF BLOCKED)' : 'TUMOR BLOOD VESSEL', 0, 0, SIM_H - 36);
    ctx.restore();

    // Subtle zone labels
    ctx.fillStyle = '#71717A';
    ctx.font = `600 ${(10 * fs).toFixed(1)}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'left';
    ctx.fillText('TUMOR MARGIN', 92, 22);
    ctx.fillText('TUMOR CORE (TME)', 318, 22);

    // 2. Metabolic poisoning particles (Trick 8)
    if (acidActive) {
      ctx.font = '600 8.5px "JetBrains Mono", monospace';
      for (const m of metabolites) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.x < 285 || m.x > SIM_W - 14) m.vx *= -1;
        if (m.y < 24 || m.y > SIM_H - 16) m.vy *= -1;
        ctx.fillStyle = m.kind === 'ADO' ? 'rgba(180, 83, 9, 0.45)' : 'rgba(185, 28, 28, 0.35)';
        ctx.fillText(m.kind, m.x, m.y);
      }
    }

    // 3. TGF-beta Collagen Wall (Trick 6)
    if (activeTricks.has(6)) {
      ctx.save();
      const dissolved = activeCounters.has('tgfb');
      ctx.strokeStyle = dissolved ? 'rgba(15, 118, 110, 0.35)' : '#B45309';
      ctx.lineWidth = dissolved ? 1.5 : 3.2;
      if (dissolved) ctx.setLineDash([5, 8]);
      for (let k = 0; k < 4; k++) {
        ctx.beginPath();
        const bx = WALL_X - 8 + k * 6;
        for (let y = 26; y <= SIM_H - 18; y += 14) {
          const wx = bx + Math.sin(y * 0.09 + k * 1.4 + ts * 0.001) * 4;
          if (y === 26) ctx.moveTo(wx, y);
          else ctx.lineTo(wx, y);
        }
        ctx.stroke();
      }
      ctx.setLineDash([]);
      // CAF cells along wall
      for (let c = 0; c < 4; c++) {
        const cy = 66 + c * 88;
        ctx.fillStyle = dissolved ? '#CCFBF1' : '#FDE68A';
        ctx.strokeStyle = dissolved ? '#0F766E' : '#B45309';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(WALL_X + 2, cy, 5, 14, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = dissolved ? '#0F766E' : '#92400E';
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(dissolved ? 'WALL DISSOLVED (TGF-β TRAP)' : 'TGF-β COLLAGEN WALL', WALL_X, SIM_H - 8);
      ctx.restore();
    }

    // 4. Tumor cells
    for (const tumor of tumors) {
      if (tumor.hp <= 0) {
        tumor.respawn += dt;
        if (tumor.respawn > 3.6) {
          tumor.hp = 1.0;
          tumor.respawn = 0;
        }
        // Ghost outline while lysed
        ctx.beginPath();
        ctx.arc(tumor.x, tumor.y, tumor.r * 0.72, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(15, 118, 110, 0.32)';
        ctx.setLineDash([3, 3]);
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.setLineDash([]);
        continue;
      }

      const isShifted = plastic && tumor.plastic;
      ctx.beginPath();
      ctx.arc(tumor.x, tumor.y, tumor.r, 0, Math.PI * 2);
      ctx.fillStyle = isShifted ? '#EEF2FF' : '#FEE2E2';
      ctx.strokeStyle = isShifted ? '#4338CA' : '#B91C1C';
      ctx.lineWidth = 1.8;
      ctx.fill();
      ctx.stroke();

      // Nucleus
      ctx.beginPath();
      ctx.arc(tumor.x, tumor.y, tumor.r * 0.44, 0, Math.PI * 2);
      ctx.fillStyle = isShifted ? '#C7D2FE' : '#FECACA';
      ctx.fill();

      // Health bar if damaged
      if (tumor.hp < 0.98) {
        ctx.fillStyle = '#E4E4E7';
        ctx.fillRect(tumor.x - 14, tumor.y + tumor.r + 3, 28, 3.5);
        ctx.fillStyle = '#0F766E';
        ctx.fillRect(tumor.x - 14, tumor.y + tumor.r + 3, 28 * tumor.hp, 3.5);
      }

      // MHC-I plate (blue notch) unless Trick 3 deletes it
      if (!mhcLost) {
        ctx.fillStyle = '#1D4ED8';
        ctx.fillRect(tumor.x - tumor.r - 3, tumor.y - 4, 6, 8);
      }

      // PD-L1 flag (Trick 1)
      if (activeTricks.has(1)) {
        ctx.fillStyle = pd1Blocked ? '#0F766E' : '#B91C1C';
        ctx.beginPath();
        ctx.arc(tumor.x - tumor.r * 0.7, tumor.y - tumor.r * 0.72, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // CD47 shield ring (Trick 9)
      if (cd47) {
        ctx.beginPath();
        ctx.arc(tumor.x, tumor.y, tumor.r + 4, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(180, 83, 9, 0.55)';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([3, 3]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    // 5. Tregs (Trick 2)
    if (activeTricks.has(2)) {
      const depleted = activeCounters.has('ccr8');
      for (const tr of tregs) {
        const tx = tr.x + Math.cos(ts * 0.0012 + tr.phase) * 14;
        const ty = tr.y + Math.sin(ts * 0.0015 + tr.phase) * 12;
        if (depleted) {
          ctx.beginPath();
          ctx.arc(tx, ty, 7, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(15, 118, 110, 0.45)';
          ctx.setLineDash([2, 2]);
          ctx.stroke();
          ctx.setLineDash([]);
          continue;
        }
        // Suppressive halo
        ctx.beginPath();
        ctx.arc(tx, ty, 34, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(180, 83, 9, 0.09)';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(tx, ty, 9, 0, Math.PI * 2);
        ctx.fillStyle = '#FEF3C7';
        ctx.strokeStyle = '#B45309';
        ctx.lineWidth = 1.8;
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#92400E';
        ctx.font = '700 7.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Treg', tx, ty + 2.5);
      }
    }

    // 6. Macrophages / SPP1+ TAMs (Trick 7 & Trick 9)
    for (const mac of macrophages) {
      const mx = mac.x + Math.sin(ts * 0.0009 + mac.phase) * 18;
      const my = mac.y + Math.cos(ts * 0.0011 + mac.phase) * 12;
      ctx.beginPath();
      ctx.arc(mx, my, tamActive ? 13 : 9, 0, Math.PI * 2);
      ctx.fillStyle = tamActive ? '#FED7AA' : '#E2E8F0';
      ctx.strokeStyle = tamActive ? '#C2410C' : '#475569';
      ctx.lineWidth = 1.6;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = tamActive ? '#9A3412' : '#334155';
      ctx.font = '700 7px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(tamActive ? 'TAM' : cd47 ? 'Mφ×' : 'Mφ', mx, my + 2.5);
    }

    // 7. CD8+ Killer T-Cells (or CAR-T / TCE bridged)
    let infiltrating = 0;
    const speedFactor = (acidActive ? 0.42 : 1.0) * (tamActive ? 0.62 : 1.0);

    for (const tc of tcells) {
      let target = tumors[tc.targetIdx];
      if (!target || target.hp <= 0) {
        const aliveIdx = tumors.findIndex((t) => t.hp > 0);
        if (aliveIdx >= 0) {
          tc.targetIdx = aliveIdx;
          target = tumors[aliveIdx];
        }
      }

      const dx = target ? target.x - tc.x : 40;
      const dy = target ? target.y - tc.y : 0;
      const dist = Math.hypot(dx, dy) || 1;

      const blockedByWall = wallActive && tc.x <= WALL_X - 10;
      const blindToTarget = mhcLost && !hasTce;
      const antigenEscaped = plastic && target?.plastic;
      const frozenByBrake = (pdl1Active || (extraCk && !hasTce)) && dist < 44;
      const nearTreg =
        tregActive &&
        tregs.some(
          (tr) =>
            Math.hypot(
              tr.x + Math.cos(ts * 0.0012 + tr.phase) * 14 - tc.x,
              tr.y + Math.sin(ts * 0.0015 + tr.phase) * 12 - tc.y
            ) < 42
        );

      if (blockedByWall) {
        tc.state = 'excluded';
        tc.vx = (WALL_X - 24 - tc.x) * 1.4;
        tc.vy += (Math.sin(ts * 0.003 + tc.targetIdx) * 35 - tc.vy) * dt * 2;
      } else if (blindToTarget || antigenEscaped) {
        tc.state = 'blind';
        tc.vx += ((Math.cos(ts * 0.001 + tc.targetIdx) * 55) - tc.vx) * dt;
        tc.vy += ((Math.sin(ts * 0.0013 + tc.targetIdx) * 55) - tc.vy) * dt;
      } else if (frozenByBrake || nearTreg) {
        tc.state = 'frozen';
        tc.vx *= 0.85;
        tc.vy *= 0.85;
      } else if (target && dist < target.r + 14) {
        tc.state = 'killing';
        tc.vx *= 0.7;
        tc.vy *= 0.7;
        const dps = (hasTce ? 0.62 : 0.42) * (cd47 ? 0.65 : 1.0) * (extraCk ? 0.5 : 1.0) * speedFactor;
        target.hp -= dps * dt;
        if (target.hp <= 0) {
          killEvents.push(ts);
        }
      } else {
        tc.state = 'patrol';
        tc.vx = (dx / dist) * 62 * speedFactor;
        tc.vy = (dy / dist) * 62 * speedFactor;
      }

      tc.x += tc.vx * dt;
      tc.y += tc.vy * dt;
      if (wallActive && tc.x > WALL_X - 14 && tc.x < WALL_X + 16) {
        tc.x = WALL_X - 14;
      }
      tc.x = Math.max(vesselW + 10, Math.min(SIM_W - 14, tc.x));
      tc.y = Math.max(28, Math.min(SIM_H - 18, tc.y));

      if (tc.x > WALL_X + 10) infiltrating++;

      // Draw T-cell
      ctx.beginPath();
      ctx.arc(tc.x, tc.y, 8.5, 0, Math.PI * 2);
      if (tc.state === 'frozen') {
        ctx.fillStyle = '#FEF3C7';
        ctx.strokeStyle = '#B45309';
      } else if (tc.state === 'killing') {
        ctx.fillStyle = '#CCFBF1';
        ctx.strokeStyle = '#0F766E';
      } else if (hasTce) {
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#0F766E';
      } else {
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#1D4ED8';
      }
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();

      // TCE / CAR-T bridge line when killing
      if (tc.state === 'killing' && target) {
        ctx.beginPath();
        ctx.moveTo(tc.x, tc.y);
        ctx.lineTo(target.x, target.y);
        ctx.strokeStyle = hasTce ? '#0F766E' : '#1D4ED8';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      ctx.fillStyle = tc.state === 'frozen' ? '#92400E' : '#1E3A8A';
      ctx.font = '700 7px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(hasTce ? 'TCE' : 'CD8', tc.x, tc.y + 2.5);
    }

    // Update telemetry every frame (prune kills > 6s)
    killEvents = killEvents.filter((t) => ts - t < 6000);
    const rate = killEvents.length;
    killsEl.textContent = rate >= 6 ? 'High (Clearing)' : rate >= 2 ? 'Moderate' : 'Suppressed (0)';
    killsEl.style.color = rate >= 6 ? '#0F766E' : rate >= 2 ? '#1D4ED8' : '#B91C1C';
    infilEl.textContent = `${infiltrating} / ${tcells.length}`;
  }

  function tick(ts) {
    const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;
    drawFrame(ts, dt);
    rafId = requestAnimationFrame(tick);
  }

  drawFrame(performance.now(), 0);
  rafId = requestAnimationFrame(tick);

  return {
    focusTrickFromScroll,
    resize: resizeCanvas,
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
    },
  };
}
