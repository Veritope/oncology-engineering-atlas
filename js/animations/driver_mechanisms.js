// Animated Wild-Type vs. Mutant vs. Therapeutic Rescue Lifecycle Engine for ALL 25 Master Drivers!
// Maps every driver to a bespoke, scientifically faithful HTML5 Canvas molecular archetype.

const ARCHETYPE_BY_DRIVER_ID = {
  tp53: 'tp53_tetramer',
  kras: 'kras_switch',
  apc: 'destruction_complex',
  ctnnb1: 'destruction_complex',
  pik3ca: 'lipid_brake',
  egfr: 'rtk_dimer',
  myc: 'tf_amplifier',
  braf: 'raf_dimer',
  rb1: 'g1_checkpoint',
  pten: 'lipid_brake',
  brca1_2: 'synthetic_lethality_dna',
  fgfr3: 'rtk_dimer',
  erbb2: 'rtk_dimer',
  alk_ros1_ret: 'rtk_dimer',
  smad4: 'tf_amplifier',
  cdkn2a_mtap: 'mtap_prmt5',
  stk11: 'energy_sensor',
  keap1_nfe2l2: 'redox_switch',
  esr1: 'hormone_receptor',
  ar: 'hormone_receptor',
  bcr_abl: 'allosteric_kinase',
  nf2_yap_tead: 'tf_amplifier',
  kit_pdgfra: 'rtk_dimer',
  idh1_2: 'neo_enzyme',
  ntrk: 'rtk_dimer',
};

const PARALLEL_CONTEXT_BY_DRIVER_ID = {
  tp53: {
    active: 'STRESS CHECKPOINT (p53 / p63 / p73)',
    parallel: 'RB1 · ATR/WEE1 · BRCA/HR · MAPK · PI3K',
  },
  kras: {
    active: 'MAPK (KRAS / NRAS / HRAS)',
    parallel: '~58 RTKs · PI3K/AKT · WNT · HIPPO · CHECKPOINTS',
  },
  apc: {
    active: 'WNT DESTRUCTION COMPLEX',
    parallel: 'MAPK · PI3K/AKT · HIPPO · TGF-β · CHECKPOINTS',
  },
  ctnnb1: {
    active: 'WNT / β-CATENIN AXIS',
    parallel: 'MAPK · PI3K/AKT · HIPPO · TGF-β · CHECKPOINTS',
  },
  pik3ca: {
    active: 'PI3K–AKT–mTOR (1 OF 4 CLASS-I PI3Ks)',
    parallel: 'MAPK · WNT · ~58 RTKs · CHECKPOINTS',
  },
  egfr: {
    active: '1 OF ~58 RTKs (ERBB1–4 FAMILY)',
    parallel: 'HER2/MET/FGFR · MAPK · PI3K/AKT · WNT · HIPPO',
  },
  myc: {
    active: '1 OF ~1,600 TFs (MYC / MYCN / MYCL)',
    parallel: 'MAPK · PI3K · WNT · RB1/TP53 · DNA REPAIR',
  },
  braf: {
    active: 'RAF–MEK–ERK (ARAF / BRAF / CRAF)',
    parallel: 'PI3K/AKT · WNT · HIPPO · ~58 RTKs · CHECKPOINTS',
  },
  rb1: {
    active: 'G1/S CHECKPOINT (RB1 / p107 / p130)',
    parallel: 'TP53/p21 · CDKN2A · ATR/WEE1 · MAPK · PI3K',
  },
  pten: {
    active: 'PI3K LIPID PHOSPHATASE',
    parallel: 'TP53 · RB1 · STK11/AMPK · WNT · DNA REPAIR',
  },
  brca1_2: {
    active: 'HR DNA REPAIR (BRCA1/2 / PALB2)',
    parallel: 'PARP/BER · NHEJ · ATM/ATR · TP53 · MAPK',
  },
  fgfr3: {
    active: '1 OF ~58 RTKs (FGFR1–4 FAMILY)',
    parallel: 'EGFR/ERBB2 · MAPK · PI3K/AKT · WNT · CHECKPOINTS',
  },
  erbb2: {
    active: '1 OF ~58 RTKs (ERBB1–4 FAMILY)',
    parallel: 'EGFR/HER3 · MAPK · PI3K/AKT · ESR1 · CHECKPOINTS',
  },
  alk_ros1_ret: {
    active: '3 OF ~58 RTKs (ALK / ROS1 / RET)',
    parallel: 'EGFR/MET · MAPK · PI3K/AKT · JAK/STAT',
  },
  smad4: {
    active: 'TGF-β/BMP CO-SMAD (1 OF 8 SMADs)',
    parallel: 'TP53 · RB1 · HIPPO · WNT · MAPK',
  },
  cdkn2a_mtap: {
    active: '9p21 (p16/p14ARF + MTAP SALVAGE)',
    parallel: 'RB1 · TP53 · PRMT5 · MAPK · PI3K',
  },
  stk11: {
    active: 'LKB1–AMPK AXIS (~518 KINASES)',
    parallel: 'mTOR · PI3K/AKT · KEAP1 · MAPK · STING',
  },
  keap1_nfe2l2: {
    active: 'KEAP1–NRF2 REDOX (~600 E3 ADAPTORS)',
    parallel: 'STK11 · FOXO · DNA REPAIR · MAPK · PI3K',
  },
  esr1: {
    active: 'ERα (1 OF 48 NUCLEAR RECEPTORS)',
    parallel: 'CDK4/6 · PI3K/AKT · HER2/RTKs · MAPK',
  },
  ar: {
    active: 'AR (1 OF 48 NUCLEAR RECEPTORS)',
    parallel: 'PI3K/PTEN · MAPK · DNA REPAIR · WNT',
  },
  bcr_abl: {
    active: 'ABL1/2 (~32 NON-RECEPTOR TKs)',
    parallel: 'JAK/STAT · RAS/MAPK · PI3K/AKT · CHECKPOINTS',
  },
  nf2_yap_tead: {
    active: 'HIPPO–YAP/TAZ–TEAD1–4',
    parallel: 'WNT · MAPK · PI3K/AKT · TGF-β · CHECKPOINTS',
  },
  kit_pdgfra: {
    active: 'TYPE III RTKs (2 OF ~58 RTKs)',
    parallel: 'MAPK · PI3K/AKT · JAK/STAT · CHECKPOINTS',
  },
  idh1_2: {
    active: 'IDH1/2 (~60–70 α-KG DIOXYGENASES)',
    parallel: 'TET2 · JmjC · TCA METABOLISM · CHECKPOINTS',
  },
  ntrk: {
    active: 'TRKA/B/C (3 OF ~58 RTKs)',
    parallel: 'EGFR/ALK/RET · MAPK · PI3K/AKT · PLCγ',
  },
};

function resolveArchetype(driver) {
  if (driver?.id && ARCHETYPE_BY_DRIVER_ID[driver.id]) {
    return ARCHETYPE_BY_DRIVER_ID[driver.id];
  }
  return driver?.animationArchetype || 'rtk_dimer';
}

function buildDrugSteps(driver) {
  const drugs = Array.isArray(driver?.biotechBattlefield) ? driver.biotechBattlefield : [];
  const lead = drugs.find((d) => d.status === 'FDA Approved') || drugs.find((d) => d.status === 'Active Clinical') || drugs[0];
  const backup = drugs.find((d) => d !== lead && (d.status === 'Active Clinical' || d.status === 'FDA Approved'));
  return [
    {
      title: lead ? `Engage ${lead.drugName}` : 'Therapeutic Entry',
      actor: lead?.modality || 'Targeted Modality',
      detail: lead?.mechanism || 'Therapeutic agent engages the mutant protein pocket, composite glue interface, or downstream vulnerability.',
    },
    {
      title: 'Pathway Shutoff / Rescue',
      actor: driver?.symbol || 'Driver',
      detail: lead?.clinicalOutcome || 'Oncogenic signaling collapses or synthetic-lethal lethality selectively eliminates tumor clones.',
    },
    {
      title: backup ? `Next-Gen / Resistance Counter (${backup.drugName})` : 'Durability & Safety Window',
      actor: backup?.modality || 'Combination / Next-Gen',
      detail: backup?.mechanism || lead?.whySucceededOrFailed || 'Maintaining trough coverage while respecting normal-tissue target hygiene prevents relapse.',
    },
  ];
}

export function mountDriverMechanism(container, driver) {
  const archetype = resolveArchetype(driver);
  let mode = 'wt'; // 'wt' | 'mut' | 'drug'
  let playing = true;
  let stepIdx = 0;
  let stepClock = 0;
  let t = 0;
  let rafId = null;
  let lastTs = performance.now();

  const normalSteps = driver?.normalLifecycle?.steps?.length
    ? driver.normalLifecycle.steps
    : [{ title: 'Homeostasis', actor: driver?.symbol ?? 'Protein', detail: driver?.normalLifecycle?.summary ?? '' }];
  const mutantSteps = driver?.mutantLifecycle?.steps?.length
    ? driver.mutantLifecycle.steps
    : [{ title: 'Oncogenic Breakdown', actor: driver?.symbol ?? 'Mutant', detail: driver?.mutantLifecycle?.summary ?? '' }];
  const drugSteps = buildDrugSteps(driver);

  const getSteps = () => (mode === 'wt' ? normalSteps : mode === 'mut' ? mutantSteps : drugSteps);

  const drugs = Array.isArray(driver?.biotechBattlefield) ? driver.biotechBattlefield : [];
  const heroDrug = drugs.find((d) => d.status === 'FDA Approved') || drugs.find((d) => d.status === 'Active Clinical') || drugs[0];
  const drugShortName = heroDrug?.drugName ? heroDrug.drugName.split('(')[0].trim() : 'Targeted Therapy';

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">INTERACTIVE MOLECULAR LIFECYCLE · ${archetype.replace(/_/g, ' ').toUpperCase()}</div>
          <div class="figure-title">Wild-Type vs. Mutant Cancer vs. Therapeutic Intervention — ${driver?.symbol ?? ''}</div>
        </div>
        <button type="button" class="ctrl-btn" data-dm="play">⏸ Pause</button>
      </div>

      <div class="figure-controls ctrl-strip-scroll">
        <div class="segmented" role="group" aria-label="Lifecycle biological state">
          <button type="button" class="ctrl-btn active-wt" data-dm-mode="wt">Wild-Type (Healthy)</button>
          <button type="button" class="ctrl-btn" data-dm-mode="mut">Mutant (Cancer)</button>
          <button type="button" class="ctrl-btn" data-dm-mode="drug">Drug Intervention (${drugShortName})</button>
        </div>
      </div>

      <div class="figure-body">
        <div class="canvas-stage" style="border:1px solid var(--hairline);">
          <canvas data-dm="canvas" width="780" height="338" aria-label="Animated molecular mechanism for ${driver?.symbol ?? ''}"></canvas>
        </div>
        <div
          data-dm="mobile-ctx"
          hidden
          style="margin-top:8px;padding:7px 10px;background:#FAF9F6;border:1px solid var(--hairline);border-radius:6px;font-family:var(--font-mono);font-size:0.68rem;line-height:1.45;color:var(--ink-secondary);word-break:break-word;"
        ></div>
        <div class="step-timeline" data-dm="steps"></div>
      </div>

      <div class="figure-caption" data-dm="summary"></div>
    </div>
  `;

  const canvas = container.querySelector('[data-dm="canvas"]');
  const ctx = canvas.getContext('2d');
  const stepsEl = container.querySelector('[data-dm="steps"]');
  const summaryEl = container.querySelector('[data-dm="summary"]');
  const playBtn = container.querySelector('[data-dm="play"]');
  const mobileCtxEl = container.querySelector('[data-dm="mobile-ctx"]');

  const SIM_W = 780;
  const SIM_H = 338;
  const NARROW_SIM_H = 294;
  let isNarrow = false;
  let isPinned = false;
  let activeSimH = SIM_H;

  function renderMobileContextStrip() {
    if (!mobileCtxEl) return;
    if (!isNarrow || isPinned) {
      mobileCtxEl.hidden = true;
      return;
    }
    const pCtx = PARALLEL_CONTEXT_BY_DRIVER_ID[driver?.id] || {
      active: `${driver?.symbol || 'DRIVER'} CIRCUIT`,
      parallel: 'MAPK · PI3K/AKT · WNT · HIPPO · CHECKPOINTS',
    };
    const dotCol = mode === 'wt' ? '#1D4ED8' : mode === 'mut' ? '#B91C1C' : '#0F766E';
    mobileCtxEl.hidden = false;
    mobileCtxEl.innerHTML = `<span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:${dotCol};margin-right:6px;vertical-align:middle;"></span><strong style="color:var(--ink);">ACTIVE:</strong> ${formatInline(pCtx.active)}<br/><span style="color:var(--ink-muted);">PARALLEL (~10k proteins): ${formatInline(pCtx.parallel)}</span>`;
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width < 20) return;
    isPinned = Boolean(container.closest('.is-mobile-pinned'));
    const availW = Math.max(240, Math.round(rect.width));
    isNarrow = availW < 480;
    activeSimH = isNarrow || isPinned ? NARROW_SIM_H : SIM_H;

    let cssW = availW;
    let cssH = Math.round(cssW * (activeSimH / SIM_W));
    if (isPinned) {
      cssH = Math.min(185, Math.max(145, cssH));
    } else if (isNarrow) {
      cssH = Math.max(185, cssH);
    }

    canvas.style.width = '100%';
    canvas.style.height = `${cssH}px`;
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    // Uniform centered scale so circles never distort into ovals
    const scale = Math.min(canvas.width / SIM_W, canvas.height / activeSimH);
    const ox = (canvas.width - SIM_W * scale) / 2;
    const oy = (canvas.height - activeSimH * scale) / 2;
    ctx.setTransform(scale, 0, 0, scale, ox, oy);
    renderMobileContextStrip();
  }
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas.parentElement);
  ro.observe(container);

  function formatInline(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  function renderStepsUI() {
    const steps = getSteps();
    if (stepIdx >= steps.length) stepIdx = 0;
    stepsEl.innerHTML = steps
      .map(
        (s, i) => `
        <button type="button" class="step-chip ${i === stepIdx ? 'active' : ''}" data-dm-step="${i}">
          <span class="step-chip-idx">STEP ${i + 1} · ${formatInline(s.actor || '')}</span>
          <span class="step-chip-title">${formatInline(s.title)}</span>
          <span class="step-chip-detail">${formatInline(s.detail)}</span>
        </button>
      `
      )
      .join('');
    stepsEl.querySelectorAll('[data-dm-step]').forEach((b) =>
      b.addEventListener('click', () => {
        stepIdx = Number(b.dataset.dmStep);
        stepClock = 0;
        renderStepsUI();
      })
    );

    const sumText =
      mode === 'wt'
        ? `<strong>Wild-Type Physiology:</strong> ${formatInline(driver?.normalLifecycle?.summary ?? '')}`
        : mode === 'mut'
        ? `<strong>Mutant Pathology:</strong> ${formatInline(driver?.mutantLifecycle?.summary ?? '')}`
        : `<strong>Therapeutic Rescue (${formatInline(drugShortName)}):</strong> ${formatInline(heroDrug?.mechanism ?? '')}${heroDrug?.clinicalOutcome ? ` — ${formatInline(heroDrug.clinicalOutcome)}` : ''}`;
    summaryEl.innerHTML = sumText;
  }

  container.querySelectorAll('[data-dm-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.dmMode;
      stepIdx = 0;
      stepClock = 0;
      container.querySelectorAll('[data-dm-mode]').forEach((b) => {
        b.classList.remove('active-wt', 'active-mut', 'active-rx');
        if (b === btn) {
          b.classList.add(mode === 'wt' ? 'active-wt' : mode === 'mut' ? 'active-mut' : 'active-rx');
        }
      });
      renderStepsUI();
      renderMobileContextStrip();
    });
  });

  playBtn.addEventListener('click', () => {
    playing = !playing;
    playBtn.textContent = playing ? '⏸ Pause' : '▶ Play';
  });

  renderStepsUI();
  renderMobileContextStrip();

  // Drawing Helpers
  function pill(x, y, w, h, fill, stroke, label, textCol = '#18181B', fontSize = 11) {
    ctx.beginPath();
    ctx.roundRect(x - w / 2, y - h / 2, w, h, Math.min(14, h / 2));
    ctx.fillStyle = fill;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();
    if (label) {
      ctx.fillStyle = textCol;
      ctx.font = `700 ${fontSize}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(label, x, y + fontSize * 0.35, w - 12);
    }
  }

  function arrow(x1, y1, x2, y2, color, inhibited = false) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    const ang = Math.atan2(y2 - y1, x2 - x1);
    if (inhibited) {
      // T-bar inhibition head
      ctx.beginPath();
      ctx.moveTo(x2 + Math.cos(ang + Math.PI / 2) * 8, y2 + Math.sin(ang + Math.PI / 2) * 8);
      ctx.lineTo(x2 + Math.cos(ang - Math.PI / 2) * 8, y2 + Math.sin(ang - Math.PI / 2) * 8);
      ctx.stroke();
    } else {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - Math.cos(ang - 0.4) * 10, y2 - Math.sin(ang - 0.4) * 10);
      ctx.lineTo(x2 - Math.cos(ang + 0.4) * 10, y2 - Math.sin(ang + 0.4) * 10);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawDna(y, startX, endX, phase) {
    ctx.save();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#1D4ED8';
    ctx.beginPath();
    for (let x = startX; x <= endX; x += 6) {
      const yy = y + Math.sin(x * 0.06 + phase) * 9;
      if (x === startX) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
    ctx.strokeStyle = '#60A5FA';
    ctx.beginPath();
    for (let x = startX; x <= endX; x += 6) {
      const yy = y - Math.sin(x * 0.06 + phase) * 9;
      if (x === startX) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawHeaderBand() {
    const modeLabel =
      mode === 'wt'
        ? `WILD-TYPE PHYSIOLOGY · STEP ${stepIdx + 1}`
        : mode === 'mut'
        ? `MUTANT CANCER STATE · STEP ${stepIdx + 1}`
        : `THERAPEUTIC INTERVENTION (${drugShortName.toUpperCase()}) · STEP ${stepIdx + 1}`;
    const col = mode === 'wt' ? '#1D4ED8' : mode === 'mut' ? '#B91C1C' : '#0F766E';
    ctx.fillStyle = col;
    ctx.font = '700 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(modeLabel, 18, 22);
  }

  // Bespoke 15 Archetype Renderers
  function renderArchetype(p) {
    const pulse = 0.5 + 0.5 * Math.sin(t * 3.2);
    const colMode = mode === 'wt' ? '#1D4ED8' : mode === 'mut' ? '#B91C1C' : '#0F766E';

    if (archetype === 'tp53_tetramer') {
      drawDna(236, 170, 610, t * 1.2);
      ctx.fillStyle = '#52525B';
      ctx.font = '600 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('p21 / PUMA RESPONSE ELEMENT DNA', 390, 266);

      if (mode === 'wt') {
        // 4-subunit tetramer docking crisply onto DNA
        const yDock = 128 + p * 74;
        for (let i = 0; i < 4; i++) {
          const sx = 285 + i * 70;
          ctx.beginPath();
          ctx.arc(sx, yDock, 26, 0, Math.PI * 2);
          ctx.fillStyle = '#DBEAFE';
          ctx.strokeStyle = '#1D4ED8';
          ctx.lineWidth = 2.4;
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#1E3A8A';
          ctx.font = '700 10px "JetBrains Mono", monospace';
          ctx.fillText(`p53 #${i + 1}`, sx, yDock + 3);
        }
        pill(125, 92, 134, 34, '#F3F1EB', '#71717A', 'MDM2 BLOCKED', '#52525B', 9.5);
        pill(665, 92, 148, 34, '#F0FDFA', '#0F766E', 'p21 ARREST / PUMA', '#0F766E', 9.5);
      } else if (mode === 'mut') {
        // Y220C crevice -> unfolding & misfolded amyloid-like clump floating away from DNA!
        for (let i = 0; i < 4; i++) {
          const sx = 270 + i * 72 + Math.sin(t * 2 + i) * 14;
          const sy = 104 + Math.cos(t * 1.8 + i) * 12;
          ctx.beginPath();
          ctx.ellipse(sx, sy, 28, 19, i * 0.6 + t * 0.3, 0, Math.PI * 2);
          ctx.fillStyle = '#FEE2E2';
          ctx.strokeStyle = '#B91C1C';
          ctx.lineWidth = 2;
          ctx.fill();
          ctx.stroke();
          // Y220C hollow cavity
          ctx.beginPath();
          ctx.arc(sx + 6, sy, 6, 0, Math.PI * 2);
          ctx.fillStyle = '#991B1B';
          ctx.fill();
        }
        ctx.fillStyle = '#B91C1C';
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText('Y220C CAVITY UNFOLDS CORE → NO DNA BINDING → G1/S BRAKE LOST!', 390, 174);
      } else {
        // Rezatapopt (PC14586) plugging Y220C cleft -> refolds tetramer -> binds DNA!
        const yDock = 132 + p * 70;
        for (let i = 0; i < 4; i++) {
          const sx = 285 + i * 70;
          ctx.beginPath();
          ctx.arc(sx, yDock, 26, 0, Math.PI * 2);
          ctx.fillStyle = '#CCFBF1';
          ctx.strokeStyle = '#0F766E';
          ctx.lineWidth = 2.4;
          ctx.fill();
          ctx.stroke();
          // Rezatapopt plug inside Y220C crevice
          ctx.beginPath();
          ctx.arc(sx + 8, yDock - 6, 6.5, 0, Math.PI * 2);
          ctx.fillStyle = '#0F766E';
          ctx.fill();
          ctx.fillStyle = '#115E59';
          ctx.font = '700 9.5px "JetBrains Mono", monospace';
          ctx.fillText('Y220C', sx - 4, yDock + 6);
        }
        pill(390, 68, 290, 30, '#F0FDFA', '#0F766E', 'REZATAPOPT PLUGS Y220C → REFOLDS WT!', '#0F766E', 9.5);
      }
      return;
    }

    if (archetype === 'kras_switch') {
      // Smooth billiard ball GTPase + RAF effector
      ctx.beginPath();
      ctx.arc(360, 155, 64, 0, Math.PI * 2);
      ctx.fillStyle = mode === 'wt' ? '#DBEAFE' : mode === 'mut' ? '#FEE2E2' : '#CCFBF1';
      ctx.strokeStyle = colMode;
      ctx.lineWidth = 2.6;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#18181B';
      ctx.font = '700 13px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('KRAS', 360, 152);
      ctx.font = '600 10px "JetBrains Mono", monospace';
      const stateTxt = mode === 'wt' ? (p > 0.5 ? 'GDP (OFF)' : 'GTP (ON)') : 'GTP (JAMMED ON)';
      ctx.fillText(stateTxt, 360, 170);

      if (mode === 'wt') {
        pill(150, 155, 130, 38, '#EFF6FF', '#1D4ED8', p > 0.5 ? 'GAP → OFF' : 'SOS1 → ON', '#1D4ED8', 10);
        pill(600, 155, 146, 44, p > 0.5 ? '#F3F1EB' : '#DBEAFE', p > 0.5 ? '#A1A1AA' : '#1D4ED8', p > 0.5 ? 'RAF QUIET' : 'BRIEF RAF PULSE', '#18181B', 10);
        arrow(430, 155, 520, 155, p > 0.5 ? '#A1A1AA' : '#1D4ED8', p > 0.5);
      } else if (mode === 'mut') {
        pill(150, 155, 146, 38, '#FEF2F2', '#B91C1C', 'G12D/V/C · GAP BLOCKED', '#991B1B', 9.5);
        pill(605, 155, 154, 48, '#FEE2E2', '#B91C1C', 'RUNAWAY RAF→ERK!', '#991B1B', 10);
        arrow(430, 155, 522, 155, '#B91C1C');
        // Pulsing oncogenic waves
        ctx.beginPath();
        ctx.arc(605, 155, 36 + pulse * 14, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(185, 28, 28, 0.35)';
        ctx.lineWidth = 2;
        ctx.stroke();
      } else {
        // ON-state pan-RAS molecular glue (CypA + daraxonrasib tri-complex clamp)
        const cypX = 165 + p * 98;
        ctx.beginPath();
        ctx.arc(cypX, 155, 48, 0, Math.PI * 2);
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#1D4ED8';
        ctx.lineWidth = 2.2;
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#1E3A8A';
        ctx.font = '700 10.5px "JetBrains Mono", monospace';
        ctx.fillText('CypA', cypX, 158);
        pill(cypX + 52, 155, 84, 24, '#0F766E', '#115E59', 'GLUE / G12Ci', '#FFFFFF', 9);
        pill(630, 155, 138, 44, '#F3F1EB', '#71717A', 'RAF BLOCKED ✕', '#52525B', 10);
        arrow(430, 155, 550, 155, '#0F766E', true);
      }
      return;
    }

    if (archetype === 'destruction_complex') {
      // Cytoplasm (left) | Nuclear Membrane (x=475) | Nucleus (right)
      ctx.fillStyle = '#FAF9F6';
      ctx.fillRect(16, 36, 448, 244);
      ctx.fillStyle = '#EFF6FF';
      ctx.fillRect(476, 36, 288, 244);
      ctx.strokeStyle = '#93C5FD';
      ctx.setLineDash([6, 4]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(470, 36);
      ctx.lineTo(470, 280);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#71717A';
      ctx.font = '600 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CYTOPLASM', 240, 54);
      ctx.fillText('NUCLEUS (MYC / CCND1 GENES)', 620, 54);

      if (mode === 'wt') {
        pill(195, 158, 175, 68, '#DBEAFE', '#1D4ED8', 'APC · AXIN · GSK3β', '#1E3A8A', 10.5);
        pill(360, 158, 102, 34, '#FEF3C7', '#B45309', 'β-Cat + Ub', '#92400E', 10);
        arrow(288, 158, 308, 158, '#1D4ED8');
        pill(615, 158, 146, 42, '#F3F1EB', '#94A3B8', 'TCF SILENT', '#52525B', 10);
      } else if (mode === 'mut') {
        pill(160, 158, 165, 58, '#FEE2E2', '#B91C1C', driver.id === 'apc' ? 'APC TRUNCATED ✕' : 'DEGRON MUTATED ✕', '#991B1B', 9.5);
        // β-catenin flooding across nuclear membrane to bind TCF!
        const bx = 285 + p * 235;
        pill(bx, 158, 104, 34, '#FEE2E2', '#B91C1C', 'β-CATENIN', '#991B1B', 10);
        pill(640, 158, 118, 44, '#FEE2E2', '#B91C1C', 'TCF → MYC ON!', '#991B1B', 9.5);
      } else {
        // Parabilis stapled helicon zolucatetide palming β-catenin inside nucleus!
        pill(555, 158, 116, 40, '#CCFBF1', '#0F766E', 'β-CATENIN', '#0F766E', 10);
        pill(555, 112, 168, 28, '#0F766E', '#115E59', 'ZOLUCATETIDE HELICON', '#FFFFFF', 9);
        pill(675, 224, 118, 36, '#F3F1EB', '#71717A', 'TCF BLOCKED ✕', '#52525B', 9.5);
        arrow(555, 128, 555, 138, '#0F766E', true);
      }
      return;
    }

    if (archetype === 'rtk_dimer') {
      // Horizontal plasma membrane at y = 128
      ctx.fillStyle = '#FEF3C7';
      ctx.fillRect(16, 116, SIM_W - 32, 22);
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(16, 116, SIM_W - 32, 22);
      ctx.fillStyle = '#92400E';
      ctx.font = '600 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText('CELL MEMBRANE', SIM_W - 26, 130);

      // Two RTK monomers dimerizing
      const sep = mode === 'wt' ? 70 - p * 28 : 34;
      const drawRtk = (cx) => {
        ctx.fillStyle = mode === 'wt' ? '#DBEAFE' : mode === 'mut' ? '#FEE2E2' : '#CCFBF1';
        ctx.strokeStyle = colMode;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(cx - 22, 62, 44, 54, 10); // extracellular
        ctx.roundRect(cx - 8, 116, 16, 30, 4); // TM
        ctx.roundRect(cx - 28, 146, 56, 58, 12); // kinase domain
        ctx.fill();
        ctx.stroke();
      };
      drawRtk(310 - sep);
      drawRtk(310 + sep);
      ctx.fillStyle = '#18181B';
      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(driver?.symbol || 'RTK', 310, 178);

      if (mode === 'wt') {
        pill(310, 44, 130, 24, '#EFF6FF', '#1D4ED8', 'LIGAND-GATED', '#1D4ED8', 9.5);
        pill(590, 178, 190, 44, '#EFF6FF', '#1D4ED8', 'REGULATED MAPK / PI3K', '#1E3A8A', 9.5);
        arrow(390, 178, 490, 178, '#1D4ED8');
      } else if (mode === 'mut') {
        pill(310, 44, 190, 24, '#FEE2E2', '#B91C1C', 'CONSTITUTIVE / FUSION ON!', '#991B1B', 9.5);
        pill(595, 178, 198, 48, '#FEE2E2', '#B91C1C', 'HYPER-PHOSPHORYLATION', '#991B1B', 9.5);
        arrow(384, 178, 490, 178, '#B91C1C');
      } else {
        pill(310, 224, 210, 28, '#0F766E', '#115E59', `${drugShortName.toUpperCase()} LOCKED`, '#FFFFFF', 9.5);
        pill(595, 178, 190, 44, '#F3F1EB', '#71717A', 'KINASE SIGNALING OFF', '#52525B', 9.5);
        arrow(384, 178, 492, 178, '#0F766E', true);
      }
      return;
    }

    if (archetype === 'synthetic_lethality_dna' || archetype === 'mtap_prmt5') {
      const isMtap = archetype === 'mtap_prmt5';
      pill(135, 155, 150, 74, '#F3F1EB', '#52525B', isMtap ? '9p21 LOCUS' : 'DNA REPLICATION', '#18181B', 10);
      const topBroken = mode !== 'wt';
      const botBlocked = mode === 'drug';

      // Top pathway
      pill(390, 96, 210, 46, topBroken ? '#FEE2E2' : '#DBEAFE', topBroken ? '#B91C1C' : '#1D4ED8', isMtap ? (topBroken ? 'MTAP DELETED → MTA ↑' : 'MTAP INTACT (Low MTA)') : (topBroken ? 'BRCA1/2 LOST ✕' : 'BRCA1/2 HR REPAIR ✓'), topBroken ? '#991B1B' : '#1E3A8A', 9.5);
      // Bottom pathway
      pill(390, 214, 210, 46, botBlocked ? '#CCFBF1' : '#FEF3C7', botBlocked ? '#0F766E' : '#B45309', isMtap ? (botBlocked ? 'PRMT5·MTA LOCKED!' : 'PRMT5 ACTIVE') : (botBlocked ? 'PARP TRAPPED!' : 'PARP BACKUP REPAIR'), botBlocked ? '#0F766E' : '#92400E', 9.5);

      arrow(212, 138, 280, 102, topBroken ? '#B91C1C' : '#1D4ED8', topBroken);
      arrow(212, 172, 280, 208, botBlocked ? '#0F766E' : '#B45309', botBlocked);

      const dead = topBroken && botBlocked;
      pill(650, 155, 168, 76, dead ? '#F0FDFA' : '#FEE2E2', dead ? '#0F766E' : '#B91C1C', dead ? 'SYNTHETIC LETHAL KILL' : mode === 'wt' ? 'GENOME INTACT' : 'TUMOR SURVIVES', dead ? '#0F766E' : '#991B1B', 9.5);
      arrow(498, 104, 560, 140, topBroken ? '#D4D4D8' : '#1D4ED8');
      arrow(498, 206, 560, 170, botBlocked ? '#0F766E' : '#B45309', botBlocked);
      return;
    }

    if (archetype === 'lipid_brake') {
      // PIP2 <-> PIP3 at inner membrane -> AKT -> mTOR
      ctx.fillStyle = '#FEF3C7';
      ctx.fillRect(16, 62, SIM_W - 32, 20);
      ctx.fillStyle = '#92400E';
      ctx.font = '600 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('INNER PLASMA MEMBRANE (PIP2 ⇄ PIP3 LIPID SWITCH)', 390, 75);

      pill(165, 155, 136, 48, '#DBEAFE', '#1D4ED8', 'PIP2 (Quiet)', '#1E3A8A', 10.5);
      const pip3High = mode === 'mut';
      pill(425, 155, 148, 52, pip3High ? '#FEE2E2' : '#EFF6FF', pip3High ? '#B91C1C' : '#1D4ED8', pip3High ? 'PIP3 FLOOD!' : 'PIP3 Controlled', pip3High ? '#991B1B' : '#1E3A8A', 10.5);
      arrow(238, 145, 345, 145, mode === 'drug' ? '#0F766E' : '#B91C1C', mode === 'drug' && driver.id === 'pik3ca');
      arrow(345, 168, 238, 168, mode === 'mut' && driver.id === 'pten' ? '#D4D4D8' : '#1D4ED8', mode === 'mut' && driver.id === 'pten');

      ctx.fillStyle = '#52525B';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.fillText('PI3Kα (Kinase) →', 292, 132);
      ctx.fillText('← PTEN (Phosphatase)', 292, 190);

      pill(655, 155, 164, 54, mode === 'mut' ? '#FEE2E2' : mode === 'drug' ? '#F0FDFA' : '#F3F1EB', colMode, mode === 'drug' ? `${drugShortName.toUpperCase()} OFF` : mode === 'mut' ? 'AKT → mTOR ON!' : 'AKT REGULATED', '#18181B', 9.5);
      arrow(502, 155, 568, 155, colMode, mode === 'drug');
      return;
    }

    if (archetype === 'neo_enzyme') {
      // IDH1/2: Isocitrate -> alpha-KG (WT) vs alpha-KG -> 2-HG oncometabolite (Mut) vs Vorasidenib blocks 2-HG (Drug)
      pill(135, 155, 142, 46, '#EFF6FF', '#1D4ED8', 'ISOCITRATE', '#1E3A8A', 10.5);
      pill(380, 155, 152, 64, mode === 'wt' ? '#DBEAFE' : mode === 'mut' ? '#EEF2FF' : '#CCFBF1', mode === 'wt' ? '#1D4ED8' : mode === 'mut' ? '#4338CA' : '#0F766E', mode === 'wt' ? 'WT IDH1/2' : 'MUTANT R132H', '#18181B', 11);
      arrow(210, 155, 300, 155, '#1D4ED8');

      if (mode === 'wt') {
        pill(635, 155, 168, 48, '#DBEAFE', '#1D4ED8', 'α-KG → TET2 ACTIVE', '#1E3A8A', 10);
        arrow(460, 155, 546, 155, '#1D4ED8');
      } else if (mode === 'mut') {
        pill(635, 118, 174, 42, '#EEF2FF', '#4338CA', '2-HG ONCOMETABOLITE!', '#3730A3', 9.5);
        pill(635, 206, 174, 42, '#FEE2E2', '#B91C1C', 'TET2/HISTONE FROZEN', '#991B1B', 9.5);
        arrow(460, 145, 544, 122, '#4338CA');
        arrow(635, 142, 635, 180, '#B91C1C', true);
      } else {
        pill(380, 92, 198, 28, '#0F766E', '#115E59', `${drugShortName.toUpperCase()} (BBB+)`, '#FFFFFF', 9.5);
        pill(635, 155, 174, 48, '#F0FDFA', '#0F766E', '2-HG ↓ 95% · DIFFERENTIATION', '#0F766E', 9.5);
        arrow(460, 155, 544, 155, '#0F766E', true);
      }
      return;
    }

    if (archetype === 'allosteric_kinase') {
      // BCR-ABL: Myristoyl cap vs Fusion constitutively open -> Imatinib (ATP) & Asciminib (Myristoyl STAMP pocket)
      pill(160, 155, 156, 56, mode === 'wt' ? '#DBEAFE' : '#FEE2E2', mode === 'wt' ? '#1D4ED8' : '#B91C1C', mode === 'wt' ? 'MYRISTOYL CAP ON' : 'BCR FUSION (CAP LOST)', '#18181B', 9.5);
      pill(405, 155, 164, 72, mode === 'drug' ? '#CCFBF1' : mode === 'mut' ? '#FEE2E2' : '#DBEAFE', colMode, 'ABL1 KINASE', '#18181B', 11);
      arrow(242, 155, 318, 155, colMode, mode === 'wt');

      if (mode === 'drug') {
        pill(405, 86, 188, 26, '#0F766E', '#115E59', 'IMATINIB (ATP POCKET)', '#FFFFFF', 9);
        pill(405, 226, 210, 26, '#1D4ED8', '#1E3A8A', 'ASCIMINIB (MYRISTOYL STAMP)', '#FFFFFF', 9);
      }
      pill(650, 155, 158, 48, mode === 'mut' ? '#FEE2E2' : '#F0FDFA', colMode, mode === 'mut' ? 'CML CLONAL EXPANSION' : 'HEMATOLOGIC REMISSION', '#18181B', 9.5);
      arrow(492, 155, 566, 155, colMode, mode !== 'mut');
      return;
    }

    // Unified clean 3-stage biochemical cascade renderer for g1_checkpoint, raf_dimer, tf_amplifier, hormone_receptor, redox_switch, energy_sensor
    const LABELS = {
      g1_checkpoint: {
        wt: ['HYPO-P RB1 CLAMP', 'E2F HELD SILENT', 'ORDERLY G1/S GATE'],
        mut: ['RB1 BIALLELIC LOSS', 'E2F CONSTITUTIVE ON', 'SCLC PLASTICITY / PROLIF'],
        drug: ['CELL-CYCLE VULNERABILITY', drugShortName.toUpperCase(), 'MITOTIC / CHECKPOINT KILL'],
      },
      raf_dimer: {
        wt: ['RAS-GATED RAF DIMER', 'CONTROLLED MEK1/2', 'REGULATED ERK PULSE'],
        mut: ['BRAF V600E MONOMER', 'CONSTITUTIVE MEK/ERK', 'MELANOMA / CRC DRIVE'],
        drug: ['RAF + MEK (+ EGFR)', 'VERTICAL PATHWAY BLOCK', 'FEEDBACK REBOUND STOPPED'],
      },
      tf_amplifier: {
        wt: [driver.id === 'nf2_yap_tead' ? 'NF2 HIPPO BRAKE ON' : driver.id === 'smad4' ? 'SMAD2/3/4 TRIMER' : 'TIGHT MYC:MAX CONTROL', 'BALANCED TRANSCRIPTION', 'TISSUE HOMEOSTASIS'],
        mut: [driver.id === 'nf2_yap_tead' ? 'NF2 LOST → YAP NUCLEAR' : driver.id === 'smad4' ? 'SMAD4 LOST ✕' : 'MYC AMPLIFIED 20×', 'SUPER-ENHANCER FLOOD', 'GROWTH & ESCAPE'],
        drug: [drugShortName.toUpperCase(), driver.id === 'nf2_yap_tead' ? 'TEAD PALMITOYL BLOCK' : 'TRANSCRIPTIONAL BLOCK', 'TUMOR PROGRAM SILENCED'],
      },
      hormone_receptor: {
        wt: [driver.id === 'ar' ? 'DHT + AR DIMER' : 'ESTROGEN + ERα', 'NUCLEAR HRE BINDING', 'PHYSIOLOGIC RESPONSE'],
        mut: [driver.id === 'ar' ? 'AR AMP / LBD MUT' : 'ESR1 Y537S/D538G LOCK', 'LIGAND-FREE HELIX-12 ON', 'ENDOCRINE RESISTANCE'],
        drug: [drugShortName.toUpperCase(), 'SERD / AR ANTAGONIST', 'RECEPTOR DEGRADED / OFF'],
      },
      redox_switch: {
        wt: ['KEAP1-CUL3 E3 TRAP', 'NRF2 DEGRADED', 'NORMAL REDOX BALANCE'],
        mut: ['KEAP1 / NRF2 MUTATED', 'NRF2 NUCLEAR FLOOD', 'ANTIOXIDANT CHEMO/IO SHIELD'],
        drug: [drugShortName.toUpperCase(), 'BYPASSES REDOX SHIELD', 'RESTORES TUMOR KILL'],
      },
      energy_sensor: {
        wt: ['LKB1 (STK11) ACTIVE', 'AMPK PHOSPHORYLATED', 'mTORC1 BRAKED · HOT TME'],
        mut: ['STK11 LOST ✕', 'AMPK OFF → mTOR HIGH', 'COLD KEYTRUDA-RESISTANT TME'],
        drug: [drugShortName.toUpperCase(), 'αβ-IL-2 / METABOLIC RESCUE', 'CD8+ KILLERS RE-IGNITED'],
      },
    };

    const set = (LABELS[archetype] || LABELS.tf_amplifier)[mode];
    const xs = [148, 390, 632];
    const bg = mode === 'wt' ? '#EFF6FF' : mode === 'mut' ? '#FEE2E2' : '#F0FDFA';

    for (let i = 0; i < 3; i++) {
      const activeGlow = i === stepIdx % 3;
      if (activeGlow) {
        ctx.beginPath();
        ctx.roundRect(xs[i] - 96, 114, 192, 82, 16);
        ctx.fillStyle = colMode + '14';
        ctx.fill();
      }
      pill(xs[i], 155, 178, 66, bg, colMode, set[i], '#18181B', 9.5);
    }
    arrow(242, 155, 296, 155, colMode, mode === 'drug' && archetype !== 'energy_sensor');
    arrow(484, 155, 538, 155, colMode, mode === 'drug' && archetype !== 'energy_sensor');

    // Animated signal particle traveling along active step
    const partX = 244 + p * 290;
    ctx.beginPath();
    ctx.arc(partX, 155, 6, 0, Math.PI * 2);
    ctx.fillStyle = colMode;
    ctx.fill();
  }

  function drawParallelContextStrip() {
    if (isNarrow || isPinned) return;
    const pCtx = PARALLEL_CONTEXT_BY_DRIVER_ID[driver?.id] || {
      active: `${driver?.symbol || 'DRIVER'} CIRCUIT`,
      parallel: 'MAPK · PI3K/AKT · WNT · HIPPO · CHECKPOINTS',
    };
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(14, 294, SIM_W - 28, 36, 6);
    ctx.fillStyle = '#FAF9F6';
    ctx.strokeStyle = '#E4E4E7';
    ctx.lineWidth = 1.2;
    ctx.fill();
    ctx.stroke();

    // Small glowing active-circuit dot
    ctx.beginPath();
    ctx.arc(28, 312, 3.8, 0, Math.PI * 2);
    ctx.fillStyle = mode === 'wt' ? '#1D4ED8' : mode === 'mut' ? '#B91C1C' : '#0F766E';
    ctx.fill();

    ctx.textAlign = 'left';
    const maxLineW = SIM_W - 56;
    ctx.font = '700 8.2px "JetBrains Mono", monospace';
    const prefix = `ACTIVE: ${pCtx.active}`;
    const prefixW = ctx.measureText(prefix).width;
    ctx.font = '500 8px "JetBrains Mono", monospace';
    const suffix = `  ·  PARALLEL: ${pCtx.parallel} (~10k PROTEINS)`;
    const suffixW = ctx.measureText(suffix).width;

    if (prefixW + suffixW <= maxLineW) {
      ctx.font = '700 8.2px "JetBrains Mono", monospace';
      ctx.fillStyle = '#18181B';
      ctx.fillText(prefix, 38, 315);
      ctx.font = '500 8px "JetBrains Mono", monospace';
      ctx.fillStyle = '#52525B';
      ctx.fillText(suffix, 38 + prefixW, 315);
    } else {
      // Clean two-line wrap so zero characters ever clip
      ctx.font = '700 8.2px "JetBrains Mono", monospace';
      ctx.fillStyle = '#18181B';
      ctx.fillText(prefix, 38, 308, maxLineW);
      ctx.font = '500 7.8px "JetBrains Mono", monospace';
      ctx.fillStyle = '#52525B';
      ctx.fillText(`PARALLEL RUNNING: ${pCtx.parallel} (~10,000 PROTEINS)`, 38, 322, maxLineW);
    }
    ctx.restore();
  }

  function tick(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    if (playing) {
      t += dt;
      stepClock += dt;
      if (stepClock > 3.8) {
        stepClock = 0;
        const steps = getSteps();
        stepIdx = (stepIdx + 1) % steps.length;
        renderStepsUI();
      }
    }

    const p = (Math.sin(t * 1.6 - Math.PI / 2) + 1) / 2;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    drawHeaderBand();
    renderArchetype(p);
    drawParallelContextStrip();

    rafId = requestAnimationFrame(tick);
  }

  rafId = requestAnimationFrame(tick);

  return {
    resize,
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
    },
  };
}
