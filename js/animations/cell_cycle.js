// Chapter 1 Interactive Engines:
// 1. Live Cell Cycle, G1/S & G2/M Checkpoints & Oncogenic Stress Simulator
// 2. Interactive Two-Bridge Synthetic Lethality Diagram (BRCA/PARP & MTAP/PRMT5)

const MODES = {
  normal: {
    label: 'Normal Cycle',
    tone: 'wt',
    speed: 0.42,
    arrestPhase: null,
    outcome: 'clean_division',
    meters: { p53: 18, mdm2: 72, p21: 14, rb1p: 68, wee1: 42, dsb: 6 },
    banner:
      'Healthy proliferating cell: MDM2 holds p53 low. Mitogens activate Cyclin D / CDK4-6, phosphorylating RB1 to release E2F for orderly S-phase DNA replication and clean mitosis.',
  },
  dsb: {
    label: 'DNA Double-Strand Break',
    tone: 'brake',
    speed: 0.34,
    arrestPhase: 0.24, // G1/S Restriction Point
    outcome: 'g1_arrest_apoptosis',
    meters: { p53: 94, mdm2: 18, p21: 92, rb1p: 10, wee1: 70, dsb: 88 },
    banner:
      'DNA double-strand break activates ATM/CHK2 → phosphorylates p53 so MDM2 cannot degrade it → p53 tetramers transcribe p21 (locking CDK2/RB1 at G1/S) and PUMA/BAX to trigger apoptosis if damage is irreparable.',
  },
  oncogenic: {
    label: 'Oncogenic Stress (MYC/KRAS)',
    tone: 'brake',
    speed: 0.34,
    arrestPhase: 0.24,
    outcome: 'arf_arrest',
    meters: { p53: 89, mdm2: 12, p21: 86, rb1p: 18, wee1: 50, dsb: 30 },
    banner:
      'Aberrant MYC or KRAS hyper-signaling induces p14ARF (CDKN2A locus), which directly sequesters and inhibits MDM2 in the nucleolus—unleashing p53 → p21 senescence arrest before a rogue clone can expand.',
  },
  tp53_mut: {
    label: 'Mutate TP53 (G1/S Lost)',
    tone: 'mut',
    speed: 0.68,
    arrestPhase: null, // blasts through G1/S, brief pause at G2/M
    g2Pause: true,
    outcome: 'g2_dependent',
    meters: { p53: 5, mdm2: 24, p21: 4, rb1p: 86, wee1: 95, dsb: 72 },
    banner:
      'TP53 mutation destroys the p53 → p21 G1/S brake! Damaged cells blast straight into S-phase and survive ONLY by leaning 100% on the backup G2/M checkpoint (ATR → CHK1 → WEE1 inhibiting CDK1).',
  },
  rb1_mut: {
    label: 'Mutate RB1 (E2F Constitutive)',
    tone: 'mut',
    speed: 0.84,
    arrestPhase: null,
    outcome: 'hyper_prolif',
    meters: { p53: 48, mdm2: 44, p21: 36, rb1p: 100, wee1: 66, dsb: 48 },
    banner:
      'Biallelic RB1 deletion permanently unleashes E2F transcription factors—bypassing the G1/S restriction point even without growth factors or CDK4/6 activity (a hallmark of SCLC and retinoblastoma).',
  },
  wee1_inh: {
    label: 'TP53-Mut + WEE1/ATR Inhibitor',
    tone: 'rx',
    speed: 0.78,
    arrestPhase: 0.74, // collapses at G2/M -> Mitotic catastrophe
    outcome: 'mitotic_catastrophe',
    meters: { p53: 5, mdm2: 20, p21: 4, rb1p: 90, wee1: 6, dsb: 96 },
    banner:
      'Synthetic checkpoint collapse! With G1/S already broken by TP53 loss and the backup G2/M WEE1/ATR brake blocked pharmacologically, unrepaired chromosomes slam prematurely into M-phase—shattering the cell in mitotic catastrophe.',
  },
};

const METER_DEFS = [
  { key: 'p53', label: 'p53 Tetramer (Active)', color: '#1D4ED8' },
  { key: 'mdm2', label: 'MDM2 (p53 E3 Ligase)', color: '#64748B' },
  { key: 'p21', label: 'p21 / CDKN1A (G1 Brake)', color: '#0F766E' },
  { key: 'rb1p', label: 'RB1-P / Free E2F Drive', color: '#B91C1C' },
  { key: 'wee1', label: 'ATR / CHK1 / WEE1 (G2/M)', color: '#B45309' },
  { key: 'dsb', label: 'Unrepaired DNA DSB Load', color: '#991B1B' },
];

export function mountCellCycleSimulator(container) {
  let activeMode = 'normal';
  let phase = 0.05; // 0..1 around the wheel
  let rafId = null;
  let lastTs = performance.now();
  let pauseTimer = 0;
  let catastropheFlash = 0;
  const smoothMeters = { ...MODES.normal.meters };

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 1.1 · LIVE CHECKPOINT SIMULATOR</div>
          <div class="figure-title">Cell-Cycle Wheel, G1/S &amp; G2/M Checkpoints, and Oncogenic Stress</div>
        </div>
        <span class="badge badge-wt" data-cc="state-badge">Normal Cycle</span>
      </div>

      <div class="figure-controls ctrl-strip-scroll" data-cc="controls">
        ${Object.entries(MODES)
          .map(
            ([key, m]) =>
              `<button type="button" class="ctrl-btn ${key === 'normal' ? 'active-wt' : ''}" data-cc-mode="${key}">${m.label}</button>`
          )
          .join('')}
      </div>

      <div class="figure-body">
        <div class="cc-layout">
          <div class="canvas-stage">
            <canvas data-cc="canvas" width="520" height="410" aria-label="Animated cell cycle checkpoint wheel"></canvas>
          </div>
          <div>
            <div class="meter-stack" data-cc="meters">
              ${METER_DEFS.map(
                (m) => `
                <div>
                  <div class="meter-row-head">
                    <span style="font-weight:500;color:var(--ink);">${m.label}</span>
                    <span class="mono" data-cc-val="${m.key}" style="color:var(--ink-muted);">0%</span>
                  </div>
                  <div class="meter-track">
                    <div class="meter-fill" data-cc-bar="${m.key}" style="width:0%;background:${m.color};"></div>
                  </div>
                </div>
              `
              ).join('')}
            </div>
            <div class="status-banner" data-cc="banner">${MODES.normal.banner}</div>
          </div>
        </div>
      </div>

      <div class="figure-caption">
        <strong>Interactive perturbation guide:</strong> Toggle <em>DNA Double-Strand Break</em> to watch intact <code>p53 → p21</code> halt the cell at G1/S, then switch to <em>Mutate TP53</em> to see why cancer cells become completely addicted to the G2/M <code>ATR/WEE1</code> brake—creating a mitotic catastrophe vulnerability when inhibited.
      </div>
    </div>
  `;

  const canvas = container.querySelector('[data-cc="canvas"]');
  const ctx = canvas.getContext('2d');
  const badgeEl = container.querySelector('[data-cc="state-badge"]');
  const bannerEl = container.querySelector('[data-cc="banner"]');

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width < 20) return;
    const isPinned = Boolean(container.closest('.is-mobile-pinned'));
    const cssW = Math.max(240, Math.round(rect.width));
    const cssH = isPinned
      ? Math.min(210, Math.max(185, Math.round(cssW * 0.58)))
      : Math.round(Math.min(420, Math.max(cssW < 400 ? 280 : 320, cssW * 0.82)));
    canvas.style.height = `${cssH}px`;
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeCanvas();
  const ro = new ResizeObserver(resizeCanvas);
  ro.observe(canvas.parentElement);
  ro.observe(container);

  function setMode(key) {
    activeMode = key;
    const m = MODES[key];
    pauseTimer = 0;
    catastropheFlash = 0;
    if (key === 'dsb' || key === 'oncogenic') phase = 0.08;
    if (key === 'wee1_inh') phase = 0.56;

    container.querySelectorAll('[data-cc-mode]').forEach((btn) => {
      btn.classList.remove('active', 'active-wt', 'active-mut', 'active-brake', 'active-rx');
      if (btn.dataset.ccMode === key) {
        btn.classList.add(`active-${m.tone}`);
      }
    });
    badgeEl.className = `badge badge-${m.tone}`;
    badgeEl.textContent = m.label;
    bannerEl.textContent = m.banner;
  }

  container.querySelectorAll('[data-cc-mode]').forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.ccMode));
  });

  function draw(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    const m = MODES[activeMode];

    // Smoothly interpolate protein meters
    for (const def of METER_DEFS) {
      const target = m.meters[def.key];
      smoothMeters[def.key] += (target - smoothMeters[def.key]) * Math.min(1, dt * 6);
      const val = Math.round(smoothMeters[def.key]);
      const bar = container.querySelector(`[data-cc-bar="${def.key}"]`);
      const txt = container.querySelector(`[data-cc-val="${def.key}"]`);
      if (bar) bar.style.width = `${val}%`;
      if (txt) txt.textContent = `${val}%`;
    }

    // Advance orbital phase around cell cycle
    if (m.arrestPhase !== null) {
      const dist = m.arrestPhase - phase;
      if (activeMode === 'wee1_inh') {
        phase = (phase + dt * m.speed * 0.34) % 1;
        if (phase > 0.72 && phase < 0.94) {
          catastropheFlash = 0.5 + 0.5 * Math.sin(ts * 0.02);
        } else {
          catastropheFlash = 0;
        }
      } else if (dist > 0.008) {
        phase += Math.min(dist, dt * m.speed * 0.45);
      } else if (dist < -0.008) {
        phase = (phase + dt * m.speed * 0.45) % 1;
      } else {
        phase = m.arrestPhase + Math.sin(ts * 0.006) * 0.004;
      }
    } else if (m.g2Pause && phase > 0.71 && phase < 0.76 && pauseTimer < 1.1) {
      pauseTimer += dt;
    } else {
      if (phase > 0.78) pauseTimer = 0;
      phase = (phase + dt * m.speed * 0.35) % 1;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = canvas.width / dpr;
    const H = canvas.height / dpr;
    ctx.clearRect(0, 0, W, H);

    const compact = W < 400 || H < 250;
    const cx = W * 0.5;
    const cy = H * 0.52;
    const R = Math.min(W * (compact ? 0.285 : 0.34), H * (compact ? 0.31 : 0.34));
    const ringW = compact ? 18 : 24;

    // Draw 4 Phase Arcs: G1 (0..0.28), S (0.28..0.56), G2 (0.56..0.78), M (0.78..1.0)
    const phases = [
      { name: 'G1', sub: 'Growth', start: 0, end: 0.28, color: '#DBEAFE', stroke: '#1D4ED8' },
      { name: 'S', sub: 'DNA Synth', start: 0.28, end: 0.56, color: '#E0F2FE', stroke: '#0369A1' },
      { name: 'G2', sub: 'DNA QC', start: 0.56, end: 0.78, color: '#FEF3C7', stroke: '#B45309' },
      { name: 'M', sub: 'Mitosis', start: 0.78, end: 1.0, color: '#FEE2E2', stroke: '#B91C1C' },
    ];

    const startOffset = -Math.PI / 2;

    // Subtle G0 off-ramp arc kept safely inside left margin even on 320px screens
    ctx.save();
    const g0R = Math.max(14, R * 0.22);
    const g0X = Math.max(g0R + 18, cx - R * 1.24);
    const g0Y = Math.max(g0R + 24, cy - R * 0.48);
    ctx.beginPath();
    ctx.arc(g0X, g0Y, g0R, -0.3, Math.PI * 1.25);
    ctx.strokeStyle = '#A1A1AA';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#71717A';
    ctx.font = `600 ${compact ? 8.5 : 9.5}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(compact ? 'G0 (Rest)' : 'G0 (Quiescent)', Math.max(34, g0X), Math.max(14, g0Y - g0R - 6));
    ctx.restore();

    for (const p of phases) {
      const a0 = startOffset + p.start * Math.PI * 2 + 0.03;
      const a1 = startOffset + p.end * Math.PI * 2 - 0.03;
      ctx.beginPath();
      ctx.arc(cx, cy, R, a0, a1);
      ctx.strokeStyle = p.color;
      ctx.lineWidth = ringW;
      ctx.lineCap = 'butt';
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, R + ringW / 2, a0, a1);
      ctx.strokeStyle = p.stroke;
      ctx.lineWidth = 2;
      ctx.stroke();

      const mid = (a0 + a1) / 2;
      const labelDist = R + (compact ? 25 : 30);
      const lx = Math.max(28, Math.min(W - 28, cx + Math.cos(mid) * labelDist));
      const ly = Math.max(16, Math.min(H - 18, cy + Math.sin(mid) * labelDist));
      ctx.fillStyle = '#18181B';
      ctx.font = `700 ${compact ? 11 : 12}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(p.name, lx, ly);
      ctx.fillStyle = '#71717A';
      ctx.font = `500 ${compact ? 8.5 : 9.5}px "Inter", sans-serif`;
      ctx.fillText(p.sub, lx, ly + (compact ? 10.5 : 12));
    }

    // Draw Checkpoint Gates: G1/S Restriction Point (0.26) & G2/M Gate (0.76)
    const drawGate = (pos, label, sub, isBroken, isActiveBrake) => {
      const ang = startOffset + pos * Math.PI * 2;
      const halfTick = compact ? 15 : 20;
      const gx0 = cx + Math.cos(ang) * (R - halfTick);
      const gy0 = cy + Math.sin(ang) * (R - halfTick);
      const gx1 = cx + Math.cos(ang) * (R + halfTick);
      const gy1 = cy + Math.sin(ang) * (R + halfTick);

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(gx0, gy0);
      ctx.lineTo(gx1, gy1);
      ctx.lineWidth = isActiveBrake ? 5 : 3;
      ctx.strokeStyle = isBroken ? '#B91C1C' : isActiveBrake ? '#0F766E' : '#52525B';
      if (isBroken) ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      // On compact screens, place gate labels cleanly outside the ring so they never crowd the center cell
      const tx = compact
        ? Math.max(38, Math.min(W - 38, cx + Math.cos(ang) * (R + 36)))
        : cx + Math.cos(ang) * (R - 46);
      const ty = compact
        ? Math.max(18, Math.min(H - 18, cy + Math.sin(ang) * (R + 36)))
        : cy + Math.sin(ang) * (R - 46);
      ctx.fillStyle = isBroken ? '#B91C1C' : isActiveBrake ? '#0F766E' : '#18181B';
      ctx.font = `700 ${compact ? 8.5 : 10}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(compact ? label.replace(' GATE', '') : label, tx, ty);
      ctx.fillStyle = '#52525B';
      ctx.font = `500 ${compact ? 8 : 9}px "Inter", sans-serif`;
      ctx.fillText(isBroken ? 'BROKEN' : sub, tx, ty + (compact ? 10 : 11));
      ctx.restore();
    };

    const g1Broken = activeMode === 'tp53_mut' || activeMode === 'rb1_mut' || activeMode === 'wee1_inh';
    const g1Engaged = activeMode === 'dsb' || activeMode === 'oncogenic';
    const g2Broken = activeMode === 'wee1_inh';
    const g2Engaged = activeMode === 'tp53_mut';

    drawGate(0.26, 'G1/S GATE', compact ? 'p53·RB1' : 'p53/p21 · RB1', g1Broken, g1Engaged);
    drawGate(0.76, 'G2/M GATE', 'ATR/WEE1', g2Broken, g2Engaged);

    // Center Cell Visualization (reflects live biological state)
    ctx.save();
    const cellR = R * 0.42;
    const isMitosis = phase > 0.78;
    const isShatter = activeMode === 'wee1_inh' && phase > 0.74;
    const isApoptosis = activeMode === 'dsb' && Math.abs(phase - 0.24) < 0.03;

    if (isShatter) {
      // Mitotic catastrophe fragments
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + ts * 0.002;
        const d = (compact ? 7 : 10) + (compact ? 11 : 16) * catastropheFlash;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, compact ? 5 : 6.5, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(185, 28, 28, 0.25)' : 'rgba(15, 118, 110, 0.25)';
        ctx.strokeStyle = '#B91C1C';
        ctx.lineWidth = 1.5;
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = '#B91C1C';
      ctx.font = `700 ${compact ? 8.5 : 10}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText('MITOTIC', cx, cy - 3);
      ctx.fillText('CATASTROPHE', cx, cy + 9);
    } else if (isMitosis) {
      // Dividing cell pinching into two daughter nuclei
      const sep = ((phase - 0.78) / 0.22) * (compact ? 13 : 18);
      ctx.fillStyle = '#EFF6FF';
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx - sep, cy, cellR * 0.72, 0, Math.PI * 2);
      ctx.arc(cx + sep, cy, cellR * 0.72, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1D4ED8';
      ctx.font = `600 ${compact ? 8.5 : 9.5}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText('2n → 2×2n', cx, cy + cellR + 12);
    } else {
      // Intact cell membrane + nucleus
      ctx.beginPath();
      ctx.arc(cx, cy, cellR, 0, Math.PI * 2);
      ctx.fillStyle = isApoptosis ? '#FFFBEB' : g1Broken ? '#FEF2F2' : '#F8FAFC';
      ctx.strokeStyle = isApoptosis ? '#B45309' : g1Broken ? '#B91C1C' : '#1D4ED8';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();

      // Nucleus
      ctx.beginPath();
      ctx.arc(cx, cy, cellR * 0.56, 0, Math.PI * 2);
      ctx.fillStyle = isApoptosis ? '#FDE68A' : g1Broken ? '#FEE2E2' : '#DBEAFE';
      ctx.fill();

      // DNA strands or DSB lightning indicator
      ctx.strokeStyle = smoothMeters.dsb > 50 ? '#B91C1C' : '#1D4ED8';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - 10, cy - 5);
      ctx.lineTo(cx - 2, cy - 5);
      if (smoothMeters.dsb > 50) {
        ctx.moveTo(cx + 3, cy - 5);
        ctx.lineTo(cx + 11, cy - 5);
      } else {
        ctx.lineTo(cx + 11, cy - 5);
      }
      ctx.moveTo(cx - 10, cy + 4);
      ctx.lineTo(cx + 11, cy + 4);
      ctx.stroke();

      ctx.fillStyle = '#18181B';
      ctx.font = `600 ${compact ? 8.5 : 9.5}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      const centerTag =
        isApoptosis ? 'G1 ARREST / PUMA' :
        activeMode === 'oncogenic' ? 'p14ARF → p53 STOP' :
        activeMode === 'tp53_mut' ? 'G2/M ADDICTED' :
        activeMode === 'rb1_mut' ? 'E2F RUNAWAY' : 'INTACT CELL';
      ctx.fillText(centerTag, cx, cy + cellR + (compact ? 12 : 14));
    }
    ctx.restore();

    // Orbiting Cell State Marker on the Ring
    const orbAng = startOffset + phase * Math.PI * 2;
    const ox = cx + Math.cos(orbAng) * R;
    const oy = cy + Math.sin(orbAng) * R;

    ctx.beginPath();
    ctx.arc(ox, oy, compact ? 8.5 : 10, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 3.2;
    ctx.strokeStyle =
      m.tone === 'mut' ? '#B91C1C' :
      m.tone === 'rx' ? '#0F766E' :
      m.tone === 'brake' ? '#B45309' : '#1D4ED8';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(ox, oy, compact ? 3.2 : 4, 0, Math.PI * 2);
    ctx.fillStyle = ctx.strokeStyle;
    ctx.fill();

    rafId = requestAnimationFrame(draw);
  }

  rafId = requestAnimationFrame(draw);

  return {
    resize: resizeCanvas,
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
    },
  };
}

export function mountSyntheticLethalityWidget(container) {
  let pair = 'brca'; // 'brca' | 'mtap'
  let cellType = 'cancer'; // 'healthy' | 'cancer'
  let drugOn = true;
  let isNarrow = (container.getBoundingClientRect().width || window.innerWidth || 800) < 480;

  const PAIRS = {
    brca: {
      title: 'DNA Repair Synthetic Lethality (BRCA1/2 + PARP)',
      bridgeA: 'Bridge A: BRCA1/2 (Homologous Recombination)',
      bridgeAShort: 'Bridge A: BRCA1/2 (HR Repair)',
      bridgeB: 'Bridge B: PARP1/2 (Single-Strand Repair)',
      bridgeBShort: 'Bridge B: PARP1/2 (Backup Repair)',
      drugLabel: 'PARP Inhibitor (Olaparib / Saruparib)',
      cancerLoss: 'Cancer lost BRCA1/2 → Bridge A collapsed',
      healthyNote: 'Healthy cells keep Bridge A (BRCA1/2) intact even when PARP is blocked—preserving a clean therapeutic window.',
      cancerAlive: 'Without drug, BRCA-mutant cancer survives by routing all repair traffic over backup Bridge B (PARP).',
      cancerDead: 'Zero bridges left! PARP trapping converts single-strand breaks into lethal double-strand breaks—selectively killing BRCA-mutant cancer.',
    },
    mtap: {
      title: 'Metabolic Synthetic Lethality (MTAP + PRMT5)',
      bridgeA: 'Bridge A: MTAP Enzyme (Clears MTA Waste)',
      bridgeAShort: 'Bridge A: MTAP (Clears MTA)',
      bridgeB: 'Bridge B: PRMT5 (Essential Methylation)',
      bridgeBShort: 'Bridge B: PRMT5 (Methylation)',
      drugLabel: 'MTA-Cooperative PRMT5i (AMG 193 / BMS-986504)',
      cancerLoss: '9p21 co-deletion erased MTAP → MTA builds up 5–20×',
      healthyNote: 'Healthy bone marrow expresses MTAP, keeping MTA low so MTA-cooperative PRMT5 inhibitors cannot bind—sparing blood counts!',
      cancerAlive: 'MTAP-deleted tumors accumulate MTA, partially sensitizing PRMT5—but still survive without pharmacological blockade.',
      cancerDead: 'MTA locks the MTA-cooperative inhibitor directly onto PRMT5 ONLY inside MTAP-deleted cancer cells, collapsing RNA splicing and cell survival.',
    },
  };

  function render() {
    const p = PAIRS[pair];
    const bridgeAIntact = cellType === 'healthy';
    const bridgeBIntact = !(drugOn && (pair === 'brca' || cellType === 'cancer'));
    const cellSurvives = bridgeAIntact || bridgeBIntact;
    const statusText =
      cellType === 'healthy'
        ? p.healthyNote
        : drugOn
        ? p.cancerDead
        : p.cancerAlive;

    const diagramSvg = isNarrow
      ? `<svg viewBox="0 0 360 278" style="width:100%;height:auto;display:block;" role="img" aria-label="Two-bridge synthetic lethality diagram">
          <!-- Top Cell State Card -->
          <rect x="10" y="8" width="340" height="44" rx="8" fill="#F3F1EB" stroke="#D4D4D8" stroke-width="1.4" />
          <text x="180" y="28" text-anchor="middle" font-family="Newsreader, serif" font-size="14.5" font-weight="600" fill="#18181B">${cellType === 'healthy' ? 'Healthy Cell' : 'Mutant Cancer Cell'}</text>
          <text x="180" y="43" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#52525B">NEEDS ≥ 1 INTACT BRIDGE TO SURVIVE</text>

          <!-- Bridge A -->
          <text x="180" y="76" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="${bridgeAIntact ? '#1D4ED8' : '#B91C1C'}">${p.bridgeAShort}</text>
          ${
            bridgeAIntact
              ? `<rect x="14" y="84" width="332" height="32" rx="6" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.8" />
                 <text x="180" y="104" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#1D4ED8">INTACT — Carrying Essential Traffic ↓</text>`
              : `<rect x="14" y="84" width="128" height="32" rx="6" fill="#FEE2E2" stroke="#B91C1C" stroke-width="1.5" stroke-dasharray="4 3" />
                 <rect x="218" y="84" width="128" height="32" rx="6" fill="#FEE2E2" stroke="#B91C1C" stroke-width="1.5" stroke-dasharray="4 3" />
                 <text x="180" y="104" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="#B91C1C">COLLAPSED</text>`
          }

          <!-- Bridge B -->
          <text x="180" y="144" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="${bridgeBIntact ? '#B45309' : '#0F766E'}">${p.bridgeBShort}</text>
          ${
            bridgeBIntact
              ? `<rect x="14" y="152" width="332" height="32" rx="6" fill="#FEF3C7" stroke="#B45309" stroke-width="1.8" />
                 <text x="180" y="172" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#92400E">${
                   pair === 'mtap' && drugOn && cellType === 'healthy'
                     ? 'SPARED (Low MTA — Drug Inactive!)'
                     : 'INTACT — Backup Pathway Active ↓'
                 }</text>`
              : `<rect x="14" y="152" width="122" height="32" rx="6" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.5" stroke-dasharray="4 3" />
                 <rect x="224" y="152" width="122" height="32" rx="6" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.5" stroke-dasharray="4 3" />
                 <text x="180" y="172" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="#0F766E">DRUG BLOCKED</text>`
          }

          <!-- Bottom Verdict Card -->
          <rect x="10" y="206" width="340" height="60" rx="8" fill="${cellSurvives ? '#EFF6FF' : '#F0FDFA'}" stroke="${cellSurvives ? '#BFDBFE' : '#99F6E4'}" stroke-width="1.6" />
          <text x="180" y="233" text-anchor="middle" font-family="Newsreader, serif" font-size="16" font-weight="700" fill="${cellSurvives ? '#1D4ED8' : '#0F766E'}">${cellSurvives ? 'CELL SURVIVES' : 'SELECTIVELY ERADICATED'}</text>
          <text x="180" y="252" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#52525B">${cellSurvives ? 'Essential traffic crosses ≥ 1 bridge safely' : '0 Bridges Remaining · Synthetic Lethal Kill'}</text>
        </svg>`
      : `<svg viewBox="0 0 760 220" style="width:100%;height:auto;display:block;" role="img" aria-label="Two-bridge synthetic lethality diagram">
          <!-- Left & Right Cliffs -->
          <rect x="16" y="34" width="144" height="156" rx="8" fill="#F3F1EB" stroke="#D4D4D8" stroke-width="1.5" />
          <text x="88" y="96" text-anchor="middle" font-family="Newsreader, serif" font-size="16" font-weight="600" fill="#18181B">${cellType === 'healthy' ? 'Healthy Cell' : 'Cancer Cell'}</text>
          <text x="88" y="118" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#52525B">Needs ≥ 1 Bridge</text>

          <rect x="600" y="34" width="144" height="156" rx="8" fill="${cellSurvives ? '#EFF6FF' : '#F0FDFA'}" stroke="${cellSurvives ? '#BFDBFE' : '#99F6E4'}" stroke-width="1.5" />
          <text x="672" y="96" text-anchor="middle" font-family="Newsreader, serif" font-size="16" font-weight="600" fill="${cellSurvives ? '#1D4ED8' : '#0F766E'}">${cellSurvives ? 'SURVIVES' : 'ERADICATED'}</text>
          <text x="672" y="118" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#52525B">${cellSurvives ? 'Traffic crosses safely' : '0 Bridges · Lethal'}</text>

          <!-- Bridge A (Top) -->
          <g>
            <text x="380" y="34" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="${bridgeAIntact ? '#1D4ED8' : '#B91C1C'}">${p.bridgeA}</text>
            ${
              bridgeAIntact
                ? `<rect x="160" y="48" width="440" height="24" rx="4" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.8" />
                   <text x="380" y="64" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="#1D4ED8">INTACT — Carrying Essential Traffic →</text>`
                : `<rect x="160" y="48" width="165" height="24" rx="4" fill="#FEE2E2" stroke="#B91C1C" stroke-width="1.5" stroke-dasharray="4 3" />
                   <rect x="435" y="48" width="165" height="24" rx="4" fill="#FEE2E2" stroke="#B91C1C" stroke-width="1.5" stroke-dasharray="4 3" />
                   <text x="380" y="64" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#B91C1C">COLLAPSED (MUTATED)</text>`
            }
          </g>

          <!-- Bridge B (Bottom) -->
          <g>
            <text x="380" y="128" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="${bridgeBIntact ? '#B45309' : '#0F766E'}">${p.bridgeB}</text>
            ${
              bridgeBIntact
                ? `<rect x="160" y="142" width="440" height="24" rx="4" fill="#FEF3C7" stroke="#B45309" stroke-width="1.8" />
                   <text x="380" y="158" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="#92400E">${
                     pair === 'mtap' && drugOn && cellType === 'healthy'
                       ? 'SPARED (Low MTA in Healthy Marrow — Drug Inactive!)'
                       : 'INTACT — Backup Pathway Active →'
                   }</text>`
                : `<rect x="160" y="142" width="150" height="24" rx="4" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.5" stroke-dasharray="4 3" />
                   <rect x="450" y="142" width="150" height="24" rx="4" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.5" stroke-dasharray="4 3" />
                   <text x="380" y="158" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#0F766E">BLOCKED BY DRUG</text>`
            }
          </g>
        </svg>`;

    container.innerHTML = `
      <div class="figure-plate">
        <div class="figure-head">
          <div>
            <div class="figure-label">FIGURE 1.2 · THE TWO-BRIDGE PRINCIPLE</div>
            <div class="figure-title">${p.title}</div>
          </div>
          <span class="badge ${cellSurvives ? 'badge-wt' : 'badge-rx'}">${
            cellType === 'healthy'
              ? 'Healthy Cell Survives'
              : cellSurvives
              ? 'Cancer Cell Survives'
              : 'Selective Cancer Kill!'
          }</span>
        </div>

        <div class="figure-controls ctrl-strip-scroll">
          <div class="segmented">
            <button type="button" class="ctrl-btn ${pair === 'brca' ? 'active' : ''}" data-sl-pair="brca">BRCA1/2 + PARP</button>
            <button type="button" class="ctrl-btn ${pair === 'mtap' ? 'active' : ''}" data-sl-pair="mtap">MTAP + PRMT5 (MTA-Coop)</button>
          </div>
          <div class="segmented">
            <button type="button" class="ctrl-btn ${cellType === 'healthy' ? 'active-wt' : ''}" data-sl-cell="healthy">Healthy Cell</button>
            <button type="button" class="ctrl-btn ${cellType === 'cancer' ? 'active-mut' : ''}" data-sl-cell="cancer">Mutant Cancer Cell</button>
          </div>
          <button type="button" class="ctrl-btn ${drugOn ? 'active-rx' : ''}" data-sl-drug>
            ${drugOn ? '✓ Drug Active: ' : '+ Add Drug: '}${p.drugLabel}
          </button>
        </div>

        <div class="figure-body">
          ${diagramSvg}
        </div>

        <div class="figure-caption">
          <strong>Engineering insight:</strong> ${statusText}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-sl-pair]').forEach((b) =>
      b.addEventListener('click', () => {
        pair = b.dataset.slPair;
        render();
      })
    );
    container.querySelectorAll('[data-sl-cell]').forEach((b) =>
      b.addEventListener('click', () => {
        cellType = b.dataset.slCell;
        render();
      })
    );
    container.querySelector('[data-sl-drug]')?.addEventListener('click', () => {
      drugOn = !drugOn;
      render();
    });
  }

  function handleResize() {
    const w = container.getBoundingClientRect().width;
    if (w < 20) return;
    const nextNarrow = w < 480;
    if (nextNarrow !== isNarrow) {
      isNarrow = nextNarrow;
      render();
    }
  }
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
  if (ro) ro.observe(container);

  render();
  return {
    resize: handleResize,
    destroy() {
      ro?.disconnect();
    },
  };
}
