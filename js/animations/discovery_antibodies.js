// Chapter 4 Interactive Engineering Studios:
// 1. mountHitDiscoveryLab       — Small-Molecule Hit-to-Lead Discovery Engine Studio (DEL, FBDD, isoTOP-ABPP, HTS vs Ultra-Large Docking)
// 2. mountAntibodyDiscoveryLab  — Antibody & Biologic Binder Discovery + Developability Workbench (Transgenic/Beacon, Phage/Yeast FACS, VHH, Developability)
// 3. mountFcBispecificLab       — Bispecific Chain-Pairing (10 -> 1) & Fc / FcRn Effector & Sweeping Studio

function setupHiDpiCanvas(canvas, simW, simH) {
  const ctx = canvas.getContext('2d');
  const parent = canvas.parentElement;
  let mobileFit = false;
  let panBar = null;
  let fitBtn = null;

  if (parent && parent.parentElement) {
    panBar = document.createElement('div');
    panBar.hidden = true;
    panBar.style.cssText =
      'display:none;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;padding:4px 8px;background:var(--paper);border:1px solid var(--hairline);border-radius:6px;font-family:var(--font-mono);font-size:0.66rem;color:var(--ink-muted);';
    panBar.innerHTML =
      '<span>↔ Swipe diagram left/right</span><button type="button" class="ctrl-btn" style="padding:2px 8px;font-size:0.66rem;">Fit Screen</button>';
    fitBtn = panBar.querySelector('button');
    parent.parentElement.insertBefore(panBar, parent);
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = parent ? parent.getBoundingClientRect() : { width: simW };
    if (parent && rect.width < 20) return;
    const isPinned = Boolean(parent && parent.closest('.is-mobile-pinned'));
    const availW = Math.max(240, Math.round(rect.width || simW));
    const isNarrow = availW < 540;

    let cssW = availW;
    let cssH = Math.round(cssW * (simH / simW));
    if (isPinned) {
      cssH = Math.min(200, Math.max(145, cssH));
      if (parent) {
        parent.style.overflowX = 'hidden';
        parent.style.touchAction = '';
      }
      canvas.style.width = '100%';
      canvas.style.maxWidth = '100%';
      if (panBar) {
        panBar.hidden = true;
        panBar.style.display = 'none';
      }
    } else if (isNarrow) {
      if (panBar) {
        panBar.hidden = false;
        panBar.style.display = 'flex';
      }
      if (fitBtn) fitBtn.textContent = mobileFit ? 'Zoom 1.6×' : 'Fit Screen';
      if (mobileFit) {
        if (parent) {
          parent.style.overflowX = 'hidden';
          parent.style.touchAction = '';
        }
        canvas.style.width = '100%';
        canvas.style.maxWidth = '100%';
      } else {
        cssW = Math.min(simW, Math.max(availW, 560));
        cssH = Math.round(cssW * (simH / simW));
        if (parent) {
          parent.style.overflowX = 'auto';
          parent.style.webkitOverflowScrolling = 'touch';
          parent.style.touchAction = 'pan-x pan-y';
        }
        canvas.style.maxWidth = 'none';
        canvas.style.width = `${cssW}px`;
      }
    } else {
      if (parent) {
        parent.style.overflowX = '';
        parent.style.touchAction = '';
      }
      canvas.style.width = '100%';
      canvas.style.maxWidth = '100%';
      if (panBar) {
        panBar.hidden = true;
        panBar.style.display = 'none';
      }
    }

    canvas.style.height = `${cssH}px`;
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    const scale = Math.min(canvas.width / simW, canvas.height / simH);
    const ox = (canvas.width - simW * scale) / 2;
    const oy = (canvas.height - simH * scale) / 2;
    ctx.setTransform(scale, 0, 0, scale, ox, oy);
  }

  fitBtn?.addEventListener('click', () => {
    mobileFit = !mobileFit;
    resize();
  });

  resize();
  const ro = new ResizeObserver(resize);
  if (parent) ro.observe(parent);
  const plate = parent?.closest('.figure-plate') || parent?.parentElement;
  if (plate && plate !== parent) ro.observe(plate);
  return { ctx, ro, resize };
}

function drawRoundedBox(ctx, x, y, w, h, r, fill, stroke, lineWidth = 1.4) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

function drawPill(ctx, cx, cy, w, h, fill, stroke, label, textColor = '#18181B', fontSize = 9) {
  drawRoundedBox(ctx, cx - w / 2, cy - h / 2, w, h, h / 2, fill, stroke, 1.5);
  if (label) {
    ctx.fillStyle = textColor;
    ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, cx, cy + 0.5);
    ctx.textBaseline = 'alphabetic';
  }
}

function drawArrow(ctx, x1, y1, x2, y2, color = '#71717A', width = 1.8) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - 7 * Math.cos(angle - 0.42), y2 - 7 * Math.sin(angle - 0.42));
  ctx.lineTo(x2 - 7 * Math.cos(angle + 0.42), y2 - 7 * Math.sin(angle + 0.42));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawDnaHelixSegment(ctx, x, y, len, amp, phase, colorA, colorB) {
  ctx.save();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = colorA;
  ctx.beginPath();
  for (let i = 0; i <= len; i += 2) {
    const yy = y + Math.sin(i * 0.24 + phase) * amp;
    if (i === 0) ctx.moveTo(x + i, yy);
    else ctx.lineTo(x + i, yy);
  }
  ctx.stroke();

  ctx.strokeStyle = colorB;
  ctx.beginPath();
  for (let i = 0; i <= len; i += 2) {
    const yy = y - Math.sin(i * 0.24 + phase) * amp;
    if (i === 0) ctx.moveTo(x + i, yy);
    else ctx.lineTo(x + i, yy);
  }
  ctx.stroke();

  ctx.strokeStyle = '#A1A1AA';
  ctx.lineWidth = 1;
  for (let i = 4; i < len; i += 7) {
    const y1 = y + Math.sin(i * 0.24 + phase) * amp;
    const y2 = y - Math.sin(i * 0.24 + phase) * amp;
    ctx.beginPath();
    ctx.moveTo(x + i, y1);
    ctx.lineTo(x + i, y2);
    ctx.stroke();
  }
  ctx.restore();
}

// ============================================================================
// 1. Small-Molecule Hit-to-Lead Discovery Engine Studio
// ============================================================================

const HIT_MODES = [
  {
    id: 'del',
    label: '1. DNA-Encoded Libraries (DEL)',
    badge: '10⁹–10¹¹ in 1 Microtube',
    tone: 'wt',
    caption:
      '<strong>DNA-Encoded Libraries (Brenner &amp; Lerner 1992; Clark 2009):</strong> Split-and-pool synthesis tags every chemical structure with a unique double-stranded DNA barcode so billions of compounds fit inside one Eppendorf tube. Affinity panning on immobilized target washes away non-binders; PCR + NGS sequencing decodes enriched hits in days, followed by mandatory off-DNA resynthesis.',
  },
  {
    id: 'fbdd',
    label: '2. Fragment-Based (FBDD)',
    badge: '>10,000× Affinity Jump',
    tone: 'rx',
    caption:
      '<strong>Fragment-Based Drug Discovery (SAR by NMR 1996; Venetoclax &amp; Vemurafenib):</strong> Tiny 150–250 Da Rule-of-3 fragments bind weakly (100 µM–1 mM) with high ligand efficiency. Linking two adjacent sub-pocket fragments (BCL-2 venetoclax) pays rigid-body entropy loss once instead of twice—leaping &gt;10,000× into sub-nanomolar potency—while growing from a 7-azaindole hinge anchor yielded vemurafenib.',
  },
  {
    id: 'abpp',
    label: '3. Chemoproteomics (isoTOP-ABPP)',
    badge: 'Whole-Proteome Cys Map',
    tone: 'mut',
    caption:
      '<strong>Covalent Chemoproteomics (isoTOP-ABPP · Backus/Cravatt 2016; Ostrem/Shokat 2013):</strong> Mild acrylamide or chloroacetamide scout fragments compete against an iodoacetamide-alkyne isotopic probe across thousands of reactive cysteines in intact cancer cells—uncovering cryptic druggable pockets (KRAS G12C, BTK C481, EGFR C797, TEAD palmitate Cys).',
  },
  {
    id: 'hts_dock',
    label: '4. HTS vs. Ultra-Large Docking',
    badge: '10⁶ Physical vs. 10¹⁰ Virtual',
    tone: 'brake',
    caption:
      '<strong>Classical HTS vs. Ultra-Large Virtual Docking (Lyu/Shoichet 2019; Baell PAINS 2010):</strong> Robotic HTS screens ~10⁶ archived compounds at high cost with familiar scaffolds, whereas make-on-demand docking (Enamine REAL) interrogates 10⁹–10¹⁰ virtual molecules before synthesizing ~100 novel hits. Strict PAINS and detergent-aggregator filters are essential to quarantine false positives.',
  },
];

const ABPP_TARGETS = {
  kras: {
    name: 'KRAS G12C (Cys12)',
    drug: 'Sotorasib / Adagrasib',
    pocket: 'Cryptic Switch-II Pocket (GDP-bound)',
    ratioR: '14.8',
    occupancy: '93%',
    warhead: 'Acrylamide',
    note: 'Somatic G12C creates a tumor-exclusive nucleophilic Cys12 absent from wild-type KRAS.',
  },
  btk: {
    name: 'BTK (Cys481)',
    drug: 'Ibrutinib / Zanubrutinib',
    pocket: 'ATP Hinge Rim (B-Cell Signaling)',
    ratioR: '19.2',
    occupancy: '95%',
    warhead: 'Acrylamide',
    note: 'Irreversible C481 engagement drives durable B-cell lymphoma remissions even with rapid plasma clearance.',
  },
  egfr: {
    name: 'EGFR (Cys797)',
    drug: 'Osimertinib (AZD9291)',
    pocket: 'Kinase Lip (Overcomes T790M Gatekeeper)',
    ratioR: '16.4',
    occupancy: '94%',
    warhead: 'Acrylamide',
    note: 'Covalent C797 bond restores picomolar potency against T790M-mutant lung cancer while sparing WT EGFR.',
  },
  tead: {
    name: 'TEAD1–4 (Palmitate Cys)',
    drug: 'Covalent Auto-Palmitoylation Blockers',
    pocket: 'Buried Central Hydrophobic Lipid Cavity',
    ratioR: '11.6',
    occupancy: '91%',
    warhead: 'Chloroacetamide / Acrylamide',
    note: 'Blocks endogenous palmitoylation of TEAD, collapsing YAP/TAZ Hippo-pathway transcription in NF2-null tumors.',
  },
};

export function mountHitDiscoveryLab(container) {
  let mode = 'del';
  let delStage = 0; // 0 = auto, 1..4 manual
  let fbddCase = 'venetoclax'; // 'venetoclax' | 'vemurafenib'
  let fbddStep = 2; // 0 = fragments, 1 = mapped, 2 = linked/grown
  let abppKey = 'kras';
  let painsFilter = true;
  let rafId = null;
  let lastTs = performance.now();
  let t = 0;

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 4.1 · SMALL-MOLECULE HIT DISCOVERY ENGINES</div>
          <div class="figure-title" data-hd="title">Hit-to-Lead Discovery Studio: DELs, FBDD, isoTOP-ABPP &amp; Ultra-Large Docking</div>
        </div>
        <span class="badge badge-wt" data-hd="badge">10⁹–10¹¹ in 1 Microtube</span>
      </div>

      <div class="figure-controls ctrl-strip-scroll" data-hd="tabs">
        ${HIT_MODES.map(
          (m) =>
            `<button type="button" class="ctrl-btn ${m.id === mode ? `active-${m.tone}` : ''}" data-hd-mode="${m.id}">${m.label}</button>`
        ).join('')}
      </div>

      <div class="figure-controls ctrl-strip-scroll" data-hd="subbar" style="background:#FDFCFA;"></div>

      <div class="figure-body">
        <div class="tme-telemetry">
          <div class="telem-box">
            <div class="telem-label" data-hd="k1l">Library Scale</div>
            <div class="telem-val" data-hd="k1v">10¹⁰ Clones</div>
          </div>
          <div class="telem-box">
            <div class="telem-label" data-hd="k2l">Primary Readout</div>
            <div class="telem-val" data-hd="k2v">PCR + NGS</div>
          </div>
          <div class="telem-box">
            <div class="telem-label" data-hd="k3l">Potency / Signal</div>
            <div class="telem-val" data-hd="k3v">&gt;10,000× Enriched</div>
          </div>
          <div class="telem-box">
            <div class="telem-label" data-hd="k4l">Critical Gate</div>
            <div class="telem-val" data-hd="k4v">Off-DNA Resynth</div>
          </div>
        </div>

        <div class="canvas-stage" style="border:1px solid var(--hairline);">
          <canvas data-hd="canvas" width="800" height="360" aria-label="Interactive small-molecule hit discovery visualizer"></canvas>
        </div>
      </div>

      <div class="figure-caption" data-hd="caption"></div>
    </div>
  `;

  const canvas = container.querySelector('[data-hd="canvas"]');
  const badgeEl = container.querySelector('[data-hd="badge"]');
  const subbarEl = container.querySelector('[data-hd="subbar"]');
  const captionEl = container.querySelector('[data-hd="caption"]');
  const kEls = [1, 2, 3, 4].map((i) => ({
    l: container.querySelector(`[data-hd="k${i}l"]`),
    v: container.querySelector(`[data-hd="k${i}v"]`),
  }));

  const SIM_W = 800;
  const SIM_H = 360;
  const { ctx, ro } = setupHiDpiCanvas(canvas, SIM_W, SIM_H);

  function setKpis(arr) {
    arr.forEach((item, idx) => {
      kEls[idx].l.textContent = item[0];
      kEls[idx].v.textContent = item[1];
      kEls[idx].v.style.color = item[2] || 'var(--ink)';
    });
  }

  function updateUI() {
    const meta = HIT_MODES.find((m) => m.id === mode);
    badgeEl.textContent = meta.badge;
    badgeEl.className = `badge badge-${meta.tone}`;
    captionEl.innerHTML = meta.caption;

    container.querySelectorAll('[data-hd-mode]').forEach((b) => {
      const m = HIT_MODES.find((x) => x.id === b.dataset.hdMode);
      b.className = `ctrl-btn ${m.id === mode ? `active-${m.tone}` : ''}`;
    });

    if (mode === 'del') {
      subbarEl.innerHTML = `
        <span class="tme-group-label" style="min-width:auto;">DEL Stage:</span>
        <button type="button" class="ctrl-btn ${delStage === 0 ? 'active-wt' : ''}" data-del="0">Auto-Cycle ●</button>
        <button type="button" class="ctrl-btn ${delStage === 1 ? 'active-wt' : ''}" data-del="1">1. Split &amp; Pool</button>
        <button type="button" class="ctrl-btn ${delStage === 2 ? 'active-rx' : ''}" data-del="2">2. Affinity Panning</button>
        <button type="button" class="ctrl-btn ${delStage === 3 ? 'active-brake' : ''}" data-del="3">3. Wash Non-Binders</button>
        <button type="button" class="ctrl-btn ${delStage === 4 ? 'active-rx' : ''}" data-del="4">4. PCR + NGS Decode</button>
      `;
      subbarEl.querySelectorAll('[data-del]').forEach((b) =>
        b.addEventListener('click', () => {
          delStage = Number(b.dataset.del);
          updateUI();
        })
      );
      setKpis([
        ['Library Scale', '10⁹–10¹¹ / Tube', '#1D4ED8'],
        ['Selection Time', '3–5 Days', '#18181B'],
        ['NGS Enrichment', '>10,000× Peak', '#0F766E'],
        ['Mandatory Gate', 'Off-DNA Resynth', '#B45309'],
      ]);
    } else if (mode === 'fbdd') {
      subbarEl.innerHTML = `
        <span class="tme-group-label" style="min-width:auto;">Clinical Archetype:</span>
        <button type="button" class="ctrl-btn ${fbddCase === 'venetoclax' ? 'active-rx' : ''}" data-fc="venetoclax">Linking · Venetoclax (BCL-2)</button>
        <button type="button" class="ctrl-btn ${fbddCase === 'vemurafenib' ? 'active-wt' : ''}" data-fc="vemurafenib">Growing · Vemurafenib (BRAF)</button>
        <span class="tme-group-label" style="min-width:auto;margin-left:8px;">Stage:</span>
        <button type="button" class="ctrl-btn ${fbddStep === 0 ? 'active-brake' : ''}" data-fs="0">1. Weak Fragments</button>
        <button type="button" class="ctrl-btn ${fbddStep === 1 ? 'active-wt' : ''}" data-fs="1">2. X-Ray / NMR Map</button>
        <button type="button" class="ctrl-btn ${fbddStep === 2 ? 'active-rx' : ''}" data-fs="2">3. ${fbddCase === 'venetoclax' ? 'Linked Lead' : 'Grown Lead'}</button>
      `;
      subbarEl.querySelectorAll('[data-fc]').forEach((b) =>
        b.addEventListener('click', () => {
          fbddCase = b.dataset.fc;
          updateUI();
        })
      );
      subbarEl.querySelectorAll('[data-fs]').forEach((b) =>
        b.addEventListener('click', () => {
          fbddStep = Number(b.dataset.fs);
          updateUI();
        })
      );
      const isVen = fbddCase === 'venetoclax';
      if (fbddStep === 0) {
        setKpis([
          ['Fragment MW', isVen ? '185 & 210 Da' : '118 Da (7-Azaindole)', '#1D4ED8'],
          ['Dissociation K_D', isVen ? '300 µM / 1 mM' : '~200 µM', '#B45309'],
          ['Ligand Efficiency', 'LE = 0.36–0.44', '#0F766E'],
          ['Status', 'Fast Off-Rate', '#B45309'],
        ]);
      } else if (fbddStep === 1) {
        setKpis([
          ['Detection Method', isVen ? 'SAR by NMR + X-Ray' : 'Co-Crystal X-Ray', '#1D4ED8'],
          ['Sub-Pockets Mapped', isVen ? 'BCL-2 P2 + P4' : 'BRAF Hinge + DFG-out', '#1D4ED8'],
          ['Entropy Opportunity', isVen ? 'Save ~4 kcal/mol' : 'H-Bond + Hydrophobic', '#0F766E'],
          ['Next Chemistry', isVen ? 'Acylsulfonamide Link' : 'Sulfonamide Growth', '#18181B'],
        ]);
      } else {
        setKpis([
          ['Final Potency', isVen ? 'K_i < 0.01 nM (BCL-2)' : 'IC50 = 31 nM (V600E)', '#0F766E'],
          ['Affinity Gain', isVen ? '>100,000× Jump!' : '>6,000× Jump!', '#0F766E'],
          ['Selectivity Win', isVen ? 'Spares BCL-XL Platelets' : 'BRAF V600E Selective', '#1D4ED8'],
          ['Clinical Outcome', isVen ? 'FDA Approved (CLL/AML)' : 'FDA Approved (Melanoma)', '#0F766E'],
        ]);
      }
    } else if (mode === 'abpp') {
      subbarEl.innerHTML = `
        <span class="tme-group-label" style="min-width:auto;">Cryptic Cysteine Pocket:</span>
        ${Object.entries(ABPP_TARGETS)
          .map(
            ([k, v]) =>
              `<button type="button" class="ctrl-btn ${abppKey === k ? 'active-mut' : ''}" data-abpp="${k}">${v.name}</button>`
          )
          .join('')}
      `;
      subbarEl.querySelectorAll('[data-abpp]').forEach((b) =>
        b.addEventListener('click', () => {
          abppKey = b.dataset.abpp;
          updateUI();
        })
      );
      const tgt = ABPP_TARGETS[abppKey];
      setKpis([
        ['Target Cysteine', tgt.name, '#B91C1C'],
        ['isoTOP Ratio (R)', `R = ${tgt.ratioR} (${tgt.occupancy})`, '#0F766E'],
        ['Scout Warhead', tgt.warhead, '#1D4ED8'],
        ['Clinical Anchor', tgt.drug, '#18181B'],
      ]);
    } else if (mode === 'hts_dock') {
      subbarEl.innerHTML = `
        <span class="tme-group-label" style="min-width:auto;">False-Positive Defense:</span>
        <button type="button" class="ctrl-btn ${painsFilter ? 'active-rx' : ''}" data-pains="1">PAINS + Detergent Filter ON</button>
        <button type="button" class="ctrl-btn ${!painsFilter ? 'active-mut' : ''}" data-pains="0">No PAINS Filter (Danger!)</button>
      `;
      subbarEl.querySelectorAll('[data-pains]').forEach((b) =>
        b.addEventListener('click', () => {
          painsFilter = b.dataset.pains === '1';
          updateUI();
        })
      );
      setKpis([
        ['HTS vs. Virtual Space', '10⁶ vs. 10⁹–10¹⁰', '#1D4ED8'],
        ['Docking Hit Rate', painsFilter ? '12–24% Validated' : '45% Raw (Mostly Junk)', painsFilter ? '#0F766E' : '#B91C1C'],
        ['PAINS / Aggregators', painsFilter ? 'Quarantined (0% Leak)' : '38% False Positives!', painsFilter ? '#0F766E' : '#B91C1C'],
        ['Scaffold Novelty', '10.7M+ Unseen Scaffolds', '#1D4ED8'],
      ]);
    }
  }

  container.querySelectorAll('[data-hd-mode]').forEach((b) => {
    b.addEventListener('click', () => {
      mode = b.dataset.hdMode;
      t = 0;
      updateUI();
    });
  });

  updateUI();

  function drawDel() {
    const activeStep = delStage === 0 ? (Math.floor(t / 2.6) % 4) + 1 : delStage;
    const phase = (t % 2.6) / 2.6;

    // 4-panel horizontal pipeline
    const panels = [
      { x: 16, w: 182, title: '1. SPLIT & POOL', sub: '10⁹–10¹¹ in 1 Tube', step: 1 },
      { x: 210, w: 182, title: '2. AFFINITY PAN', sub: 'Immobilized Target', step: 2 },
      { x: 404, w: 182, title: '3. STRINGENT WASH', sub: 'Flush Non-Binders', step: 3 },
      { x: 598, w: 186, title: '4. PCR + NGS READ', sub: 'Enriched Barcodes', step: 4 },
    ];

    panels.forEach((p, idx) => {
      const isActive = activeStep === p.step;
      drawRoundedBox(
        ctx,
        p.x,
        18,
        p.w,
        324,
        8,
        isActive ? '#FFFFFF' : '#FAF9F6',
        isActive ? (p.step === 4 || p.step === 2 ? '#0F766E' : '#1D4ED8') : '#E4E4E7',
        isActive ? 2 : 1.2
      );
      ctx.fillStyle = isActive ? '#18181B' : '#52525B';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(p.title, p.x + 12, 38);
      ctx.fillStyle = '#71717A';
      ctx.font = '500 8.5px "Inter", sans-serif';
      ctx.fillText(p.sub, p.x + 12, 52);

      if (idx < 3) {
        drawArrow(ctx, p.x + p.w + 2, 180, p.x + p.w + 10, 180, isActive ? '#0F766E' : '#A1A1AA', 1.8);
      }
    });

    // Panel 1: Split-and-pool cycles -> microtube
    const bbColors = ['#1D4ED8', '#0F766E', '#B45309'];
    for (let c = 0; c < 3; c++) {
      const cy = 78 + c * 42;
      ctx.fillStyle = '#52525B';
      ctx.font = '600 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`Cycle ${c + 1}`, 28, cy + 3);
      for (let w = 0; w < 3; w++) {
        const wx = 86 + w * 32;
        const pulse = activeStep === 1 ? Math.sin(t * 4 + c + w) * 1.5 : 0;
        drawRoundedBox(ctx, wx, cy - 11, 24, 22, 4, '#FFFFFF', bbColors[c], 1.3);
        ctx.fillStyle = bbColors[c];
        ctx.beginPath();
        ctx.arc(wx + 12, cy + pulse, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    drawArrow(ctx, 107, 198, 107, 218, '#1D4ED8', 1.6);
    // Microtube containing barcoded molecule
    drawRoundedBox(ctx, 42, 222, 130, 104, 10, '#EFF6FF', '#BFDBFE', 1.4);
    ctx.fillStyle = '#1D4ED8';
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('1 MICROTUBE', 107, 238);
    // Draw chemical head + linker + DNA barcode
    const hx = 64, hy = 270;
    ctx.fillStyle = '#0F766E';
    ctx.beginPath();
    ctx.arc(hx, hy, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1D4ED8';
    ctx.fillRect(hx + 8, hy - 5, 9, 10);
    ctx.strokeStyle = '#71717A';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(hx + 17, hy);
    ctx.lineTo(hx + 28, hy);
    ctx.stroke();
    drawDnaHelixSegment(ctx, hx + 28, hy, 62, 6, t * 3, '#1D4ED8', '#B45309');
    ctx.fillStyle = '#52525B';
    ctx.font = '600 8px "JetBrains Mono", monospace';
    ctx.fillText('Compound + DNA Tag', 107, 298);
    ctx.fillStyle = '#71717A';
    ctx.font = '500 8px "Inter", sans-serif';
    ctx.fillText('10³ × 10³ × 10³ = 10⁹+', 107, 314);

    // Panel 2: Immobilized target beads capturing rare true binders
    const beadY = [125, 200, 275];
    beadY.forEach((by, bi) => {
      // Magnetic resin bead
      ctx.fillStyle = '#F3F1EB';
      ctx.strokeStyle = '#A1A1AA';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(255, by, 21, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#71717A';
      ctx.font = '600 7.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('BEAD', 255, by + 3);

      // Immobilized Target Protein pocket
      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(294, by, 16, 0.35, Math.PI * 2 - 0.35);
      ctx.lineTo(294, by);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Rare true binder docking cleanly into pocket
      const dockOff = activeStep === 2 ? (1 - Math.min(1, phase * 1.5)) * 28 : 0;
      const bx = 307 + dockOff;
      ctx.fillStyle = '#0F766E';
      ctx.beginPath();
      ctx.arc(bx, by, 6, 0, Math.PI * 2);
      ctx.fill();
      drawDnaHelixSegment(ctx, bx + 6, by, 44, 4.5, t * 3 + bi, '#0F766E', '#1D4ED8');
    });
    // Floating non-binders in Pan panel
    for (let i = 0; i < 6; i++) {
      const fx = 342 + Math.sin(t * 2 + i * 1.7) * 28;
      const fy = 86 + i * 42 + Math.cos(t * 1.8 + i) * 7;
      ctx.fillStyle = '#D4D4D8';
      ctx.beginPath();
      ctx.arc(fx, fy, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#A1A1AA';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(fx + 5, fy);
      ctx.lineTo(fx + 22, fy);
      ctx.stroke();
    }
    drawPill(ctx, 301, 322, 152, 20, '#F0FDFA', '#99F6E4', 'Target Captures Rare Hits', '#0F766E', 8);

    // Panel 3: Stringent buffer wash removing 99.999% non-binders
    // Wash flow arrows
    for (let i = 0; i < 4; i++) {
      const wy = 92 + i * 56;
      const fx = 420 + ((t * 70 + i * 35) % 130);
      ctx.strokeStyle = '#BFDBFE';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(fx, wy);
      ctx.lineTo(fx + 26, wy);
      ctx.stroke();
    }
    // Retained true binders on beads
    [130, 225].forEach((by, bi) => {
      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(445, by, 16, 0.35, Math.PI * 2 - 0.35);
      ctx.lineTo(445, by);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0F766E';
      ctx.beginPath();
      ctx.arc(458, by, 6.5, 0, Math.PI * 2);
      ctx.fill();
      drawDnaHelixSegment(ctx, 464, by, 40, 4, t * 2 + bi, '#0F766E', '#1D4ED8');
    });
    // Washed-out gray molecules streaming right/down
    for (let i = 0; i < 8; i++) {
      const prog = ((t * 0.65 + i * 0.14) % 1);
      const wx = 485 + prog * 88;
      const wy = 90 + (i % 4) * 52 + prog * 34;
      ctx.globalAlpha = 1 - prog * 0.7;
      ctx.fillStyle = '#B91C1C';
      ctx.beginPath();
      ctx.arc(wx, wy, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FCA5A5';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(wx + 4, wy);
      ctx.lineTo(wx + 16, wy);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    drawPill(ctx, 495, 322, 156, 20, '#FFFBEB', '#FDE68A', '99.999% Non-Binders Washed', '#B45309', 8);

    // Panel 4: PCR + NGS Barcode Enrichment Spectrum
    const gx = 616, gy = 250, gw = 152, gh = 158;
    ctx.strokeStyle = '#D4D4D8';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(gx, gy - gh);
    ctx.lineTo(gx, gy);
    ctx.lineTo(gx + gw, gy);
    ctx.stroke();
    ctx.fillStyle = '#71717A';
    ctx.font = '600 7.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Library Chemotypes (Barcode ID)', gx + gw / 2, gy + 14);
    ctx.save();
    ctx.translate(gx - 8, gy - gh / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('NGS Enrichment', 0, 0);
    ctx.restore();

    const bars = [12, 18, 9, 14, 138, 126, 15, 11, 20, 92, 14, 10];
    const bw = 9;
    bars.forEach((h, bi) => {
      const isHit = h > 60;
      const animH = activeStep === 4 ? h * (0.45 + 0.55 * Math.min(1, phase * 1.4)) : h;
      const bx = gx + 7 + bi * 12;
      ctx.fillStyle = isHit ? '#0F766E' : '#D4D4D8';
      ctx.fillRect(bx, gy - animH, bw, animH);
      if (bi === 4) {
        ctx.fillStyle = '#0F766E';
        ctx.font = '700 8px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('14,200×', bx + 8, gy - animH - 6);
      }
    });

    // Off-DNA Resynthesis callout box
    drawRoundedBox(ctx, 610, 276, 162, 54, 6, '#F0FDFA', '#99F6E4', 1.3);
    ctx.fillStyle = '#0F766E';
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('✓ OFF-DNA VALIDATION', 691, 294);
    ctx.fillStyle = '#52525B';
    ctx.font = '500 8px "Inter", sans-serif';
    ctx.fillText('Resynthesize without DNA tag', 691, 309);
    ctx.fillText('Confirm K_D by SPR / ITC', 691, 321);
  }

  function drawFbdd() {
    const isVen = fbddCase === 'venetoclax';

    // Left large pocket viewport
    drawRoundedBox(ctx, 18, 18, 494, 324, 8, '#FAF9F6', '#E4E4E7', 1.4);
    ctx.fillStyle = '#18181B';
    ctx.font = '700 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(
      isVen ? 'BCL-2 SHALLOW BH3 GROOVE (P2 & P4 SUB-POCKETS)' : 'BRAF V600E KINASE HINGE & DFG-OUT POCKET',
      32,
      38
    );

    // Draw shallow protein surface with 2 distinct sub-pockets
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(42, 265);
    ctx.lineTo(42, 182);
    ctx.quadraticCurveTo(95, 178, 130, 186);
    // Sub-pocket 1 (P2 / Hinge)
    ctx.quadraticCurveTo(155, 255, 198, 255);
    ctx.quadraticCurveTo(232, 255, 252, 190);
    // Ridge between pockets
    ctx.quadraticCurveTo(280, 184, 305, 190);
    // Sub-pocket 2 (P4 / DFG-out)
    ctx.quadraticCurveTo(328, 252, 372, 252);
    ctx.quadraticCurveTo(410, 252, 434, 184);
    ctx.lineTo(486, 182);
    ctx.lineTo(486, 265);
    ctx.closePath();
    ctx.fillStyle = '#EFF6FF';
    ctx.strokeStyle = '#1D4ED8';
    ctx.lineWidth = 2.2;
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#1D4ED8';
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(isVen ? 'P2 Sub-Pocket' : 'ATP Hinge (Cys532)', 192, 282);
    ctx.fillText(isVen ? 'P4 Sub-Pocket' : 'Hydrophobic Back Pocket', 368, 282);

    // Animate fragments vs linked/grown lead
    if (fbddStep === 0) {
      // Weakly binding fragments bouncing in and out (high k_off)
      const off1 = Math.max(0, Math.sin(t * 2.8)) * 52;
      const off2 = Math.max(0, Math.sin(t * 2.8 + 1.8)) * 56;
      drawPill(ctx, 192, 212 - off1, 78, 30, '#FEF3C7', '#B45309', isVen ? 'Frag A (185 Da)' : '7-Azaindole', '#92400E', 8.5);
      if (isVen) {
        drawPill(ctx, 368, 212 - off2, 78, 30, '#FEF3C7', '#B45309', 'Frag B (210 Da)', '#92400E', 8.5);
      } else {
        ctx.fillStyle = '#71717A';
        ctx.font = '500 8.5px "Inter", sans-serif';
        ctx.fillText('Empty DFG-out cavity', 368, 214);
      }
      ctx.fillStyle = '#B45309';
      ctx.font = '600 8.5px "JetBrains Mono", monospace';
      ctx.fillText('Weak K_D (~200–1,000 µM) · Fast k_off dissociation', 265, 96);
    } else if (fbddStep === 1) {
      // Locked in X-ray / NMR electron density mesh with H-bond vectors
      drawPill(ctx, 192, 216, 82, 32, '#DBEAFE', '#1D4ED8', isVen ? 'Frag A (P2)' : '7-Azaindole', '#1E3A8A', 8.5);
      if (isVen) {
        drawPill(ctx, 368, 216, 82, 32, '#DBEAFE', '#1D4ED8', 'Frag B (P4)', '#1E3A8A', 8.5);
        // Vector dashed line showing optimal linker distance
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = '#0F766E';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(234, 216);
        ctx.quadraticCurveTo(280, 178, 326, 216);
        ctx.stroke();
        ctx.restore();
        drawPill(ctx, 280, 152, 128, 22, '#F0FDFA', '#0F766E', 'Link Vector: 4.8 Å', '#0F766E', 8.5);
      } else {
        drawArrow(ctx, 236, 214, 340, 214, '#0F766E', 2.4);
        drawPill(ctx, 368, 216, 108, 24, '#F0FDFA', '#99F6E4', 'Growth Vector →', '#0F766E', 8.5);
      }
      // NMR / X-ray contour rings
      ctx.strokeStyle = 'rgba(29, 78, 216, 0.35)';
      ctx.lineWidth = 1.2;
      const pulse = 2 + Math.sin(t * 3) * 3;
      ctx.beginPath();
      ctx.ellipse(192, 216, 50 + pulse, 24 + pulse * 0.4, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#1D4ED8';
      ctx.font = '600 8.5px "JetBrains Mono", monospace';
      ctx.fillText('Co-Crystal X-Ray / 15N-HSQC NMR Resolves Exact Vectors', 265, 96);
    } else {
      // Linked / Grown Clinical Lead locked tightly in pocket!
      const glow = 0.25 + 0.15 * Math.sin(t * 3);
      ctx.fillStyle = `rgba(15, 118, 110, ${glow})`;
      ctx.beginPath();
      ctx.roundRect(142, 186, 276, 56, 24);
      ctx.fill();

      // Solid covalently linked / grown scaffold
      ctx.strokeStyle = '#0F766E';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(222, 216);
      ctx.quadraticCurveTo(280, 184, 338, 216);
      ctx.stroke();

      drawPill(ctx, 192, 216, 86, 34, '#0F766E', '#115E59', isVen ? 'P2 Anchor' : 'Azaindole', '#FFFFFF', 8.5);
      drawPill(ctx, 368, 216, 94, 34, '#0F766E', '#115E59', isVen ? 'P4 + Asp103' : 'Sulfonamide', '#FFFFFF', 8.5);
      drawPill(ctx, 280, 174, 134, 22, '#FFFFFF', '#0F766E', isVen ? 'Acylsulfonamide Link' : 'Grown Linker Arm', '#0F766E', 8);

      // H-bond stars / tight contacts
      [168, 212, 348, 392].forEach((hx) => {
        ctx.fillStyle = '#0F766E';
        ctx.beginPath();
        ctx.arc(hx, 242, 3.2, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = '#0F766E';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.fillText(
        isVen ? 'VENETOCLAX (ABT-199): K_i < 0.01 nM (>100,000× Gain!)' : 'VEMURAFENIB (PLX4032): IC50 31 nM (>6,000× Gain!)',
        265,
        96
      );
    }

    // Bottom note bar inside left panel
    drawRoundedBox(ctx, 34, 300, 462, 30, 6, '#FFFFFF', '#E4E4E7', 1);
    ctx.fillStyle = '#52525B';
    ctx.font = '500 8.5px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      isVen
        ? 'Single rigid-body entropy cost (ΔG = ΔG_A + ΔG_B − ΔG_rigid) unlocks sub-nM PPI blockade.'
        : 'Growing from a 118 Da hinge anchor reaches the BRAF V600E-selective back pocket cleanly.',
      265,
      319
    );

    // Right panel: Live Affinity Ladder (Log10 K_D) & ΔG Meter
    drawRoundedBox(ctx, 526, 18, 256, 324, 8, '#FFFFFF', '#E4E4E7', 1.4);
    ctx.fillStyle = '#18181B';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('POTENCY LADDER (LOG SCALE)', 542, 38);

    const levels = [
      { label: '1 mM', y: 76, active: fbddStep === 0, col: '#B45309' },
      { label: '100 µM', y: 120, active: fbddStep === 0, col: '#B45309' },
      { label: '1 µM', y: 164, active: fbddStep === 1, col: '#1D4ED8' },
      { label: '10 nM', y: 208, active: fbddStep === 2 && !isVen, col: '#0F766E' },
      { label: '0.1 nM', y: 252, active: fbddStep === 2 && isVen, col: '#0F766E' },
    ];

    // Vertical scale track
    ctx.fillStyle = '#F3F1EB';
    ctx.fillRect(610, 68, 24, 196);
    const fillTargetY = fbddStep === 0 ? 115 : fbddStep === 1 ? 164 : isVen ? 256 : 218;
    const barGrad = ctx.createLinearGradient(0, 68, 0, 264);
    barGrad.addColorStop(0, '#FDE68A');
    barGrad.addColorStop(0.5, '#93C5FD');
    barGrad.addColorStop(1, '#0F766E');
    ctx.fillStyle = barGrad;
    ctx.fillRect(610, 68, 24, fillTargetY - 68);

    levels.forEach((lv) => {
      ctx.strokeStyle = '#A1A1AA';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(602, lv.y);
      ctx.lineTo(640, lv.y);
      ctx.stroke();
      ctx.fillStyle = lv.active ? lv.col : '#71717A';
      ctx.font = `${lv.active ? '700' : '500'} 8.5px "JetBrains Mono", monospace`;
      ctx.textAlign = 'right';
      ctx.fillText(lv.label, 596, lv.y + 3);
    });

    // Pointer marker
    ctx.fillStyle = fbddStep === 2 ? '#0F766E' : fbddStep === 1 ? '#1D4ED8' : '#B45309';
    ctx.beginPath();
    ctx.moveTo(642, fillTargetY);
    ctx.lineTo(652, fillTargetY - 6);
    ctx.lineTo(652, fillTargetY + 6);
    ctx.closePath();
    ctx.fill();
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(
      fbddStep === 0 ? 'Fragment Hit' : fbddStep === 1 ? 'Mapped Complex' : isVen ? '<0.01 nM Lead' : '31 nM Lead',
      658,
      fillTargetY + 3
    );

    // ΔG Box
    drawRoundedBox(ctx, 542, 282, 224, 46, 6, '#FAF9F6', '#E4E4E7', 1);
    ctx.fillStyle = '#18181B';
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(
      fbddStep === 0 ? 'ΔG ≈ −4.8 kcal/mol' : fbddStep === 1 ? 'ΔG Target ≈ −11 to −15 kcal/mol' : isVen ? 'ΔG ≈ −14.9 kcal/mol (Sub-nM)' : 'ΔG ≈ −10.3 kcal/mol (Clinical)',
      654,
      301
    );
    ctx.fillStyle = '#71717A';
    ctx.font = '500 8px "Inter", sans-serif';
    ctx.fillText('Every −1.36 kcal/mol = 10× tighter K_D', 654, 318);
  }

  function drawAbpp() {
    const tgt = ABPP_TARGETS[abppKey];

    // Left: Intact cancer proteome with electrophile scout vs IA-alkyne competition
    drawRoundedBox(ctx, 18, 18, 378, 324, 8, '#FAF9F6', '#E4E4E7', 1.4);
    ctx.fillStyle = '#18181B';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('INTACT PROTEOME · ELECTROPHILE SCOUT PROFILING', 32, 38);

    // Draw 9 native cellular proteins in a grid, highlighting the target cryptic cysteine
    const targetIdx = abppKey === 'kras' ? 4 : abppKey === 'btk' ? 1 : abppKey === 'egfr' ? 7 : 5;
    for (let i = 0; i < 9; i++) {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const px = 86 + col * 116;
      const py = 92 + row * 72;
      const isTgt = i === targetIdx;

      ctx.fillStyle = isTgt ? '#FEF2F2' : '#FFFFFF';
      ctx.strokeStyle = isTgt ? '#B91C1C' : '#D4D4D8';
      ctx.lineWidth = isTgt ? 2.2 : 1.3;
      ctx.beginPath();
      ctx.roundRect(px - 44, py - 24, 88, 48, 12);
      ctx.fill();
      ctx.stroke();

      // Cysteine -SH hook
      ctx.fillStyle = isTgt ? '#B91C1C' : '#71717A';
      ctx.font = '700 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(isTgt ? tgt.name.split(' ')[0] : `Prot-${i + 1}`, px - 10, py - 4);
      ctx.fillText(isTgt ? 'Cys-S⁻' : 'Cys-SH', px - 10, py + 11);

      if (isTgt) {
        // Electrophile scout covalently reacting onto target Cys!
        const pulse = 0.5 + 0.5 * Math.sin(t * 4);
        ctx.strokeStyle = '#0F766E';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(px + 18, py + 3);
        ctx.lineTo(px + 28, py + 3);
        ctx.stroke();
        ctx.fillStyle = '#0F766E';
        ctx.beginPath();
        ctx.arc(px + 32, py + 3, 7 + pulse * 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 7px "JetBrains Mono", monospace';
        ctx.fillText('COV', px + 32, py + 5.5);
      } else {
        // Unliganded cysteines get labeled by generic IA-alkyne probe
        ctx.fillStyle = '#BFDBFE';
        ctx.beginPath();
        ctx.arc(px + 30, py + 3, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    drawRoundedBox(ctx, 32, 286, 350, 42, 6, '#FFFFFF', '#FECACA', 1.2);
    ctx.fillStyle = '#B91C1C';
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${tgt.name} · ${tgt.pocket}`, 207, 303);
    ctx.fillStyle = '#52525B';
    ctx.font = '500 8px "Inter", sans-serif';
    ctx.fillText(tgt.note.slice(0, 72) + (tgt.note.length > 72 ? '…' : ''), 207, 319);

    // Right: Live isoTOP-ABPP Quantitative MS Competition Plot (Ratio R = Heavy/Light)
    drawRoundedBox(ctx, 410, 18, 372, 324, 8, '#FFFFFF', '#E4E4E7', 1.4);
    ctx.fillStyle = '#18181B';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('isoTOP-ABPP MASS-SPEC COMPETITION (3,000+ CYS)', 426, 38);

    const gx = 456, gy = 238, gw = 306, gh = 166;
    ctx.strokeStyle = '#D4D4D8';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(gx, gy - gh);
    ctx.lineTo(gx, gy);
    ctx.lineTo(gx + gw, gy);
    ctx.stroke();

    // Hit threshold line R = 4 (75% competition)
    const threshY = gy - 72;
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#B91C1C';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(gx, threshY);
    ctx.lineTo(gx + gw, threshY);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#B91C1C';
    ctx.font = '600 8px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('Liganded Cutoff (R ≥ 4 · ≥75% Occ.)', gx + gw - 4, threshY - 5);

    // Background proteome cysteines clustered at R ~ 1.0
    for (let i = 0; i < 42; i++) {
      const rx = gx + 10 + ((i * 37) % (gw - 24));
      const ry = gy - 14 - ((i * 19) % 34);
      ctx.fillStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.arc(rx, ry, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Highlighted hit cysteine soaring to R = 11–19!
    const hitX = gx + (abppKey === 'kras' ? 130 : abppKey === 'btk' ? 195 : abppKey === 'egfr' ? 245 : 85);
    const hitY = gy - 134 + Math.sin(t * 3) * 2.5;
    ctx.fillStyle = 'rgba(185, 28, 28, 0.16)';
    ctx.beginPath();
    ctx.arc(hitX, hitY, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#B91C1C';
    ctx.beginPath();
    ctx.arc(hitX, hitY, 6, 0, Math.PI * 2);
    ctx.fill();
    drawPill(ctx, Math.min(hitX, gx + gw - 74), hitY - 20, 134, 19, '#FEF2F2', '#FECACA', `${tgt.name.split(' ')[0]} R=${tgt.ratioR}`, '#B91C1C', 8);

    ctx.fillStyle = '#71717A';
    ctx.font = '600 8px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Identified Human Proteome Cysteines (Ranked)', gx + gw / 2, gy + 16);

    // Bottom covalent reaction equation box
    drawRoundedBox(ctx, 426, 268, 340, 58, 6, '#F0FDFA', '#99F6E4', 1.2);
    ctx.fillStyle = '#0F766E';
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('MICHAEL ADDITION · COVALENT WARHEAD LOCK', 596, 286);
    ctx.fillStyle = '#18181B';
    ctx.font = '600 9px "JetBrains Mono", monospace';
    ctx.fillText('Target Cys–S⁻  +  CH₂=CH–CO–Scaffold  →  Cys–S–CH₂–CH₂–CO–Drug', 596, 304);
    ctx.fillStyle = '#52525B';
    ctx.font = '500 8px "Inter", sans-serif';
    ctx.fillText(`Clinical validation: ${tgt.drug} (${tgt.occupancy} target occupancy)`, 596, 319);
  }

  function drawHtsDock() {
    // Side-by-side comparison funnels
    drawRoundedBox(ctx, 18, 18, 374, 324, 8, '#FAF9F6', '#E4E4E7', 1.4);
    drawRoundedBox(ctx, 408, 18, 374, 324, 8, '#FFFFFF', '#0F766E', 1.6);

    ctx.fillStyle = '#52525B';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('CLASSICAL ROBOTIC HTS (PHYSICAL ARCHIVE)', 32, 38);
    ctx.fillStyle = '#0F766E';
    ctx.fillText('ULTRA-LARGE VIRTUAL DOCKING (ENAMINE REAL)', 422, 38);

    // Left funnel (HTS)
    const htsStages = [
      { y: 56, w: 300, label: '10⁶ Physical Archive Compounds', col: '#E4E4E7', txt: '#18181B' },
      { y: 112, w: 220, label: '1,536-Well Plate Screen (~$500k–$1M)', col: '#FEF3C7', txt: '#92400E' },
      { y: 168, w: painsFilter ? 140 : 185, label: painsFilter ? 'PAINS & Detergent Quarantine ✓' : 'NO PAINS FILTER (Redox/Aggs Leak!)', col: painsFilter ? '#F0FDFA' : '#FEE2E2', txt: painsFilter ? '#0F766E' : '#B91C1C' },
      { y: 224, w: 110, label: painsFilter ? '0.05–0.2% True Hits' : 'High False-Positive Trap!', col: painsFilter ? '#DBEAFE' : '#FECACA', txt: painsFilter ? '#1D4ED8' : '#991B1B' },
    ];
    htsStages.forEach((s) => {
      drawRoundedBox(ctx, 205 - s.w / 2, s.y, s.w, 38, 6, s.col, '#D4D4D8', 1.2);
      ctx.fillStyle = s.txt;
      ctx.font = '600 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(s.label, 205, s.y + 22);
    });

    // Right funnel (Ultra-Large Virtual Docking)
    const dockStages = [
      { y: 56, w: 332, label: '10⁹–10¹⁰ Make-on-Demand Virtual Space', col: '#EFF6FF', txt: '#1D4ED8' },
      { y: 112, w: 244, label: 'Structure-Based 3D Docking + Strain Filter', col: '#DBEAFE', txt: '#1E40AF' },
      { y: 168, w: painsFilter ? 174 : 206, label: painsFilter ? 'PAINS + Aggregator Filter ON ✓' : 'UNFILTERED: PAINS Sneak Into Top 100!', col: painsFilter ? '#F0FDFA' : '#FEE2E2', txt: painsFilter ? '#0F766E' : '#B91C1C' },
      { y: 224, w: 146, label: painsFilter ? 'Synthesize ~100 → 12–24% Hits!' : 'Wasted Synthesis on False Hits!', col: painsFilter ? '#0F766E' : '#B91C1C', txt: '#FFFFFF' },
    ];
    dockStages.forEach((s) => {
      drawRoundedBox(ctx, 595 - s.w / 2, s.y, s.w, 38, 6, s.col, '#99F6E4', 1.2);
      ctx.fillStyle = s.txt;
      ctx.font = '600 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(s.label, 595, s.y + 22);
    });

    // Animated particles flowing down both funnels, with red PAINS bouncing out when filter is ON!
    for (let i = 0; i < 10; i++) {
      const prog = (t * 0.45 + i * 0.1) % 1;
      const isPains = i % 3 === 0;
      [205, 595].forEach((cx, side) => {
        let px = cx + Math.sin(i * 2.1 + prog * 5) * (1 - prog) * 75;
        let py = 65 + prog * 185;
        if (isPains && painsFilter && prog > 0.55) {
          // Deflected sideways into PAINS quarantine bin!
          px += (side === 0 ? -1 : 1) * (prog - 0.55) * 210;
        }
        ctx.fillStyle = isPains ? '#B91C1C' : side === 1 ? '#0F766E' : '#1D4ED8';
        ctx.beginPath();
        ctx.arc(px, py, isPains ? 4.2 : 3.5, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Bottom summary strips
    drawRoundedBox(ctx, 32, 280, 346, 46, 6, '#FFFFFF', '#E4E4E7', 1);
    ctx.fillStyle = '#52525B';
    ctx.font = '500 8px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Best for: targets without 3D structures or functional cellular screens.', 205, 299);
    ctx.fillText('Weakness: historic scaffold overlap & costly robotic campaigns.', 205, 315);

    drawRoundedBox(ctx, 422, 280, 346, 46, 6, '#F0FDFA', '#99F6E4', 1);
    ctx.fillStyle = '#115E59';
    ctx.font = '500 8px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Best for: 3D-resolved pockets needing unprecedented novel scaffolds.', 595, 299);
    ctx.fillText(painsFilter ? 'PAINS filter blocks redox cyclers & colloidal aggregators upfront.' : 'WARNING: Turn PAINS filter ON to stop false-positive washout!', 595, 315);
  }

  function draw(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    t += dt;

    ctx.clearRect(0, 0, SIM_W, SIM_H);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, SIM_W, SIM_H);

    if (mode === 'del') drawDel();
    else if (mode === 'fbdd') drawFbdd();
    else if (mode === 'abpp') drawAbpp();
    else drawHtsDock();

    rafId = requestAnimationFrame(draw);
  }

  rafId = requestAnimationFrame(draw);

  return {
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
    },
  };
}

// ============================================================================
// 2. Antibody & Biologic Binder Discovery + Developability Workbench
// ============================================================================

const AB_MODES = [
  {
    id: 'transgenic',
    label: '1. Transgenic Mice & Beacon',
    badge: 'In Vivo SHM + 1-Day NanoPens',
    tone: 'wt',
    caption:
      '<strong>Humanized Transgenic Mice (VelocImmune / XenoMouse) + Optofluidic Beacon:</strong> Megabase human Ig variable loci undergo natural in vivo somatic hypermutation and folding QC inside germinal centers. Light-actuated NanoPens then isolate 10,000+ single plasma cells on-chip to read live antigen binding and blocking in under 24 hours.',
  },
  {
    id: 'display',
    label: '2. Phage & Yeast Display (FACS)',
    badge: '10¹⁰ Clones · Dual-Axis Gate',
    tone: 'rx',
    caption:
      '<strong>Phage &amp; Yeast Surface Display (Winter &amp; Smith; Boder &amp; Wittrup; Adimab):</strong> In vitro display breaks immune tolerance against conserved/toxic targets. Yeast display adds eukaryotic ER quality control and 2-color FACS gating so engineers select sub-nanomolar affinity AND low polyspecificity (PSR) simultaneously.',
  },
  {
    id: 'vhh',
    label: '3. Camelid Nanobodies (VHH)',
    badge: '15 kDa · Convex CDR3 Finger',
    tone: 'rx',
    caption:
      '<strong>Camelid VHH Nanobodies (Hamers-Casterman 1993; Caplacizumab):</strong> At 2.5 × 4 nm (15 kDa vs. 150 kDa IgG), heavy-chain-only VHH domains extend a long convex CDR3 finger into recessed enzyme clefts and diffuse ~5× faster through dense solid tumors—but pass straight through the 60 kDa kidney sieve unless fused to anti-albumin or Fc.',
  },
  {
    id: 'dev',
    label: '4. Developability Gauntlet',
    badge: 'Jain PNAS 2017 · 5-Axis Fixes',
    tone: 'brake',
    caption:
      '<strong>Clinical Developability &amp; Humanization Gauntlet (Jain et al., PNAS 2017):</strong> Toggle each engineering fix below to watch a raw high-affinity discovery hit transform from an uninjectable, fast-clearing, immunogenic failure into a clinic-ready biologic.',
  },
];

export function mountAntibodyDiscoveryLab(container) {
  let mode = 'transgenic';
  let dualGate = true; // Tab 2 FACS gate
  let vhhFormat = 'vhh_naked'; // 'vhh_naked' | 'vhh_alb' | 'igg'
  const devFixes = {
    viscosity: false,
    pi: false,
    hotspots: false,
    psr: false,
    ada: false,
  };
  let rafId = null;
  let lastTs = performance.now();
  let t = 0;

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 4.2 · ANTIBODY DISCOVERY &amp; DEVELOPABILITY WORKBENCH</div>
          <div class="figure-title">Transgenic Optofluidics, Phage/Yeast FACS, Camelid VHHs &amp; Developability Gauntlet</div>
        </div>
        <span class="badge badge-wt" data-ab="badge">In Vivo SHM + 1-Day NanoPens</span>
      </div>

      <div class="figure-controls ctrl-strip-scroll" data-ab="tabs">
        ${AB_MODES.map(
          (m) =>
            `<button type="button" class="ctrl-btn ${m.id === mode ? `active-${m.tone}` : ''}" data-ab-mode="${m.id}">${m.label}</button>`
        ).join('')}
      </div>

      <div class="figure-controls ctrl-strip-scroll" data-ab="subbar" style="background:#FDFCFA;"></div>

      <div class="figure-body">
        <div class="tme-telemetry">
          <div class="telem-box">
            <div class="telem-label" data-ab="k1l">Discovery Engine</div>
            <div class="telem-val" data-ab="k1v">6 Mb Human Loci</div>
          </div>
          <div class="telem-box">
            <div class="telem-label" data-ab="k2l">Screening Speed</div>
            <div class="telem-val" data-ab="k2v">10,000 B-Cells / Day</div>
          </div>
          <div class="telem-box">
            <div class="telem-label" data-ab="k3l">Typical Affinity</div>
            <div class="telem-val" data-ab="k3v">0.05–1 nM (SHM)</div>
          </div>
          <div class="telem-box">
            <div class="telem-label" data-ab="k4l">Developability Risk</div>
            <div class="telem-val" data-ab="k4v">Low (In Vivo QC)</div>
          </div>
        </div>

        <div class="canvas-stage" style="border:1px solid var(--hairline);">
          <canvas data-ab="canvas" width="800" height="360" aria-label="Interactive antibody discovery and developability workbench"></canvas>
        </div>
      </div>

      <div class="figure-caption" data-ab="caption"></div>
    </div>
  `;

  const canvas = container.querySelector('[data-ab="canvas"]');
  const badgeEl = container.querySelector('[data-ab="badge"]');
  const subbarEl = container.querySelector('[data-ab="subbar"]');
  const captionEl = container.querySelector('[data-ab="caption"]');
  const kEls = [1, 2, 3, 4].map((i) => ({
    l: container.querySelector(`[data-ab="k${i}l"]`),
    v: container.querySelector(`[data-ab="k${i}v"]`),
  }));

  const SIM_W = 800;
  const SIM_H = 360;
  const { ctx, ro } = setupHiDpiCanvas(canvas, SIM_W, SIM_H);

  function setKpis(arr) {
    arr.forEach((item, idx) => {
      kEls[idx].l.textContent = item[0];
      kEls[idx].v.textContent = item[1];
      kEls[idx].v.style.color = item[2] || 'var(--ink)';
    });
  }

  function updateUI() {
    const meta = AB_MODES.find((m) => m.id === mode);
    badgeEl.textContent = meta.badge;
    badgeEl.className = `badge badge-${meta.tone}`;
    captionEl.innerHTML = meta.caption;

    container.querySelectorAll('[data-ab-mode]').forEach((b) => {
      const m = AB_MODES.find((x) => x.id === b.dataset.abMode);
      b.className = `ctrl-btn ${m.id === mode ? `active-${m.tone}` : ''}`;
    });

    if (mode === 'transgenic') {
      subbarEl.style.display = 'none';
      subbarEl.innerHTML = '';
      setKpis([
        ['Humanization', 'VelocImmune / XenoMouse', '#1D4ED8'],
        ['Beacon Throughput', '10,000+ Single B-Cells/d', '#0F766E'],
        ['Affinity Maturation', 'In Vivo SHM (Sub-nM)', '#0F766E'],
        ['Hybridoma Loss Avoided', '99% → 0% Fusion Loss', '#18181B'],
      ]);
    } else if (mode === 'display') {
      subbarEl.style.display = 'flex';
      subbarEl.innerHTML = `
        <span class="tme-group-label" style="min-width:auto;">FACS Sort Strategy:</span>
        <button type="button" class="ctrl-btn ${!dualGate ? 'active-mut' : ''}" data-fg="0">Single-Axis: Affinity Only (Sticky Trap)</button>
        <button type="button" class="ctrl-btn ${dualGate ? 'active-rx' : ''}" data-fg="1">Dual-Axis: High Affinity + Low PSR (Adimab)</button>
      `;
      subbarEl.querySelectorAll('[data-fg]').forEach((b) =>
        b.addEventListener('click', () => {
          dualGate = b.dataset.fg === '1';
          updateUI();
        })
      );
      setKpis([
        ['Library Diversity', '10¹⁰ Fab / scFv Clones', '#1D4ED8'],
        ['Target Binding', 'K_D = 0.2 nM', '#0F766E'],
        ['PSR Stickiness', dualGate ? 'Low (Clean PK)' : 'High (Fast Clearance!)', dualGate ? '#0F766E' : '#B91C1C'],
        ['Clinical Survival', dualGate ? 'High (Zero-Flag)' : 'Poor (PK / Agg Fail)', dualGate ? '#0F766E' : '#B91C1C'],
      ]);
    } else if (mode === 'vhh') {
      subbarEl.style.display = 'flex';
      subbarEl.innerHTML = `
        <span class="tme-group-label" style="min-width:auto;">Biologic Format:</span>
        <button type="button" class="ctrl-btn ${vhhFormat === 'vhh_naked' ? 'active-brake' : ''}" data-vf="vhh_naked">Naked VHH (15 kDa)</button>
        <button type="button" class="ctrl-btn ${vhhFormat === 'vhh_alb' ? 'active-rx' : ''}" data-vf="vhh_alb">VHH–Anti-Albumin / Fc (~75 kDa)</button>
        <button type="button" class="ctrl-btn ${vhhFormat === 'igg' ? 'active-wt' : ''}" data-vf="igg">Conventional IgG (150 kDa)</button>
      `;
      subbarEl.querySelectorAll('[data-vf]').forEach((b) =>
        b.addEventListener('click', () => {
          vhhFormat = b.dataset.vf;
          updateUI();
        })
      );
      if (vhhFormat === 'vhh_naked') {
        setKpis([
          ['Molecular Weight', '15 kDa (2.5 × 4 nm)', '#0F766E'],
          ['Recessed Cleft Access', 'YES (Convex CDR3)', '#0F766E'],
          ['Tumor Diffusion', '~5× Faster than IgG', '#0F766E'],
          ['Renal Half-Life', '<1 h (Kidney Sieve!)', '#B45309'],
        ]);
      } else if (vhhFormat === 'vhh_alb') {
        setKpis([
          ['Effective Complex', '~75–85 kDa (Alb/Fc)', '#0F766E'],
          ['Recessed Cleft Access', 'YES (Convex CDR3)', '#0F766E'],
          ['Tumor Diffusion', '~2–3× Faster than IgG', '#1D4ED8'],
          ['Serum Half-Life', '10–19 Days (FcRn!)', '#0F766E'],
        ]);
      } else {
        setKpis([
          ['Molecular Weight', '150 kDa (14 × 10 nm)', '#1D4ED8'],
          ['Recessed Cleft Access', 'Blocked (Flat Paratope)', '#B91C1C'],
          ['Tumor Diffusion', '1× Baseline (Slow)', '#B45309'],
          ['Serum Half-Life', '~21 Days (FcRn)', '#0F766E'],
        ]);
      }
    } else if (mode === 'dev') {
      subbarEl.style.display = 'flex';
      const fixList = [
        ['viscosity', '1. Fix Charge Viscosity'],
        ['pi', '2. Tune pI (9.5→7.8)'],
        ['hotspots', '3. Scrub NG/DG Hotspots'],
        ['psr', '4. Scrub Polyspecificity'],
        ['ada', '5. Humanize / De-Immunize'],
      ];
      subbarEl.innerHTML = `
        ${fixList
          .map(
            ([k, lbl]) =>
              `<button type="button" class="ctrl-btn ${devFixes[k] ? 'active-rx' : ''}" data-df="${k}">${devFixes[k] ? '✓ ' : ''}${lbl}</button>`
          )
          .join('')}
        <button type="button" class="ctrl-btn active-wt" data-df-all="1">Apply All 5</button>
        <button type="button" class="ctrl-btn" data-df-reset="1">Reset Raw Hit</button>
      `;
      subbarEl.querySelectorAll('[data-df]').forEach((b) =>
        b.addEventListener('click', () => {
          const k = b.dataset.df;
          devFixes[k] = !devFixes[k];
          updateUI();
        })
      );
      subbarEl.querySelector('[data-df-all]').addEventListener('click', () => {
        Object.keys(devFixes).forEach((k) => (devFixes[k] = true));
        updateUI();
      });
      subbarEl.querySelector('[data-df-reset]').addEventListener('click', () => {
        Object.keys(devFixes).forEach((k) => (devFixes[k] = false));
        updateUI();
      });

      const count = Object.values(devFixes).filter(Boolean).length;
      const visc = devFixes.viscosity ? '7.8 cP (SC Ready)' : '48 cP (Uninjectable!)';
      const pk = devFixes.pi && devFixes.psr ? '21 d (Normal PK)' : devFixes.pi || devFixes.psr ? '9 d (Suboptimal)' : '3.2 d (Fast Sink!)';
      const ada = devFixes.ada ? '<4% ADA Risk' : '>50% Neutralizing ADA!';
      setKpis([
        ['Developability Flags', `${5 - count} / 5 Red Flags`, count === 5 ? '#0F766E' : '#B91C1C'],
        ['SC Viscosity (150 mg/mL)', visc, devFixes.viscosity ? '#0F766E' : '#B91C1C'],
        ['Serum Half-Life', pk, devFixes.pi && devFixes.psr ? '#0F766E' : '#B45309'],
        ['Clinical ADA Risk', ada, devFixes.ada ? '#0F766E' : '#B91C1C'],
      ]);
    }
  }

  container.querySelectorAll('[data-ab-mode]').forEach((b) => {
    b.addEventListener('click', () => {
      mode = b.dataset.abMode;
      t = 0;
      updateUI();
    });
  });

  updateUI();

  function drawTransgenic() {
    // Left panel: Humanized Transgenic Mouse Germinal Center SHM
    drawRoundedBox(ctx, 18, 18, 366, 324, 8, '#FAF9F6', '#E4E4E7', 1.4);
    ctx.fillStyle = '#1D4ED8';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('1. HUMANIZED TRANSGENIC MOUSE (IN VIVO SHM)', 32, 38);

    // Human Ig locus bar
    drawRoundedBox(ctx, 32, 52, 338, 42, 6, '#EFF6FF', '#BFDBFE', 1.3);
    ctx.fillStyle = '#1D4ED8';
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('6 Mb In Situ Humanized VH / Vκ / Vλ Loci', 201, 69);
    ctx.fillStyle = '#52525B';
    ctx.font = '500 8px "Inter", sans-serif';
    ctx.fillText('VelocImmune / XenoMouse · Native B-cell affinity maturation', 201, 85);

    // Germinal center somatic hypermutation loop
    ctx.beginPath();
    ctx.arc(201, 200, 74, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#93C5FD';
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#18181B';
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('GERMINAL CENTER', 201, 194);
    ctx.fillStyle = '#0F766E';
    ctx.font = '600 8px "JetBrains Mono", monospace';
    ctx.fillText('K_D: 100 nM → 0.2 nM', 201, 209);
    ctx.fillStyle = '#71717A';
    ctx.font = '500 7.5px "Inter", sans-serif';
    ctx.fillText('Self-reactive / misfolded', 201, 224);
    ctx.fillText('clones deleted in vivo', 201, 235);

    // Orbiting B-cells maturing around germinal center
    for (let i = 0; i < 6; i++) {
      const ang = t * 0.9 + (i / 6) * Math.PI * 2;
      const bx = 201 + Math.cos(ang) * 74;
      const by = 200 + Math.sin(ang) * 74;
      const matured = Math.sin(ang) > 0;
      ctx.fillStyle = matured ? '#0F766E' : '#1D4ED8';
      ctx.beginPath();
      ctx.arc(bx, by, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 7px "JetBrains Mono", monospace';
      ctx.fillText('B', bx, by + 2.5);
    }

    drawPill(ctx, 201, 314, 290, 22, '#F0FDFA', '#99F6E4', 'Paired Human VH + VL · Natural Solubility', '#0F766E', 8.5);

    // Connector arrow
    drawArrow(ctx, 386, 180, 408, 180, '#0F766E', 2.2);

    // Right panel: Beacon Optofluidic NanoPen Chip (Live Single B-Cell Assay!)
    drawRoundedBox(ctx, 412, 18, 370, 324, 8, '#FFFFFF', '#0F766E', 1.6);
    ctx.fillStyle = '#0F766E';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('2. OPTOFLUIDIC BEACON CHIP (10,000+ NANOPENS)', 426, 38);

    // Main microfluidic channel across top
    drawRoundedBox(ctx, 428, 54, 338, 34, 4, '#EFF6FF', '#BFDBFE', 1.2);
    ctx.fillStyle = '#1D4ED8';
    ctx.font = '600 8px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('Antigen-Coated Beads + Fluorescent Detection Channel →', 438, 74);

    // Flowing antigen beads in channel
    for (let i = 0; i < 8; i++) {
      const bx = 438 + ((t * 52 + i * 44) % 318);
      ctx.fillStyle = '#3B82F6';
      ctx.beginPath();
      ctx.arc(bx, 63, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // 6 NanoPen wells hanging off the main channel!
    const penHits = [false, true, false, false, true, false];
    for (let i = 0; i < 6; i++) {
      const px = 434 + i * 55;
      const py = 92;
      const isHit = penHits[i];
      drawRoundedBox(ctx, px, py, 46, 152, 6, isHit ? '#F0FDFA' : '#FAF9F6', isHit ? '#0F766E' : '#D4D4D8', isHit ? 2 : 1.2);

      // Single plasma B-cell seated at bottom of NanoPen
      ctx.fillStyle = isHit ? '#0F766E' : '#71717A';
      ctx.beginPath();
      ctx.arc(px + 23, py + 124, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 7.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('B', px + 23, py + 127);

      // Secreted antibodies diffusing upward into channel -> glowing bloom for hits!
      if (isHit) {
        const bloom = 0.35 + 0.35 * Math.sin(t * 3.5 + i);
        const grad = ctx.createRadialGradient(px + 23, py + 14, 2, px + 23, py + 14, 28);
        grad.addColorStop(0, `rgba(15, 118, 110, ${bloom + 0.35})`);
        grad.addColorStop(1, 'rgba(15, 118, 110, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px + 23, py + 14, 28, 0, Math.PI * 2);
        ctx.fill();

        for (let k = 0; k < 4; k++) {
          const ay = py + 106 - ((t * 26 + k * 24) % 92);
          ctx.fillStyle = '#0F766E';
          ctx.font = '700 8px "JetBrains Mono", monospace';
          ctx.fillText('Y', px + 18 + (k % 2) * 10, ay);
        }
        ctx.fillStyle = '#0F766E';
        ctx.font = '700 7.5px "JetBrains Mono", monospace';
        ctx.fillText('HIT ✓', px + 23, py + 22);
      } else {
        ctx.fillStyle = '#A1A1AA';
        ctx.font = '600 7px "JetBrains Mono", monospace';
        ctx.fillText('Non-bind', px + 23, py + 22);
      }
    }

    drawRoundedBox(ctx, 428, 258, 338, 68, 6, '#FAF9F6', '#E4E4E7', 1);
    ctx.fillStyle = '#18181B';
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('LIGHT-CAGE EXPORT → PAIRED VH/VL SEQUENCING', 597, 277);
    ctx.fillStyle = '#52525B';
    ctx.font = '500 8px "Inter", sans-serif';
    ctx.fillText('Export only glowing functional blockers in 1 day (vs. 8–12 wk hybridoma).', 597, 294);
    ctx.fillText('Direct single-cell RT-PCR recovers exact cognate heavy + light pairs.', 597, 310);
  }

  function drawDisplay() {
    // Left: Yeast cell displaying 50,000 Fabs interacting with Antigen + PSR
    drawRoundedBox(ctx, 18, 18, 320, 324, 8, '#FAF9F6', '#E4E4E7', 1.4);
    ctx.fillStyle = '#18181B';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('YEAST SURFACE DISPLAY (ER QUALITY CONTROL)', 32, 38);

    // Yeast cell body
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#1D4ED8';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(178, 168, 56, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#1D4ED8';
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('YEAST CLONE', 178, 163);
    ctx.fillStyle = '#71717A';
    ctx.font = '500 8px "Inter", sans-serif';
    ctx.fillText('~50,000 Fabs/cell', 178, 178);
    ctx.fillText('Aga1p–Aga2p tether', 178, 191);

    // Displayed Fabs radially around surface
    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2 + t * 0.25;
      const x1 = 178 + Math.cos(ang) * 56;
      const y1 = 168 + Math.sin(ang) * 56;
      const x2 = 178 + Math.cos(ang) * 76;
      const y2 = 168 + Math.sin(ang) * 76;
      ctx.strokeStyle = '#0F766E';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      // Target Antigen (teal) bound to Fab tips
      ctx.fillStyle = '#0F766E';
      ctx.beginPath();
      ctx.arc(x2 + Math.cos(ang) * 6, y2 + Math.sin(ang) * 6, 4.5, 0, Math.PI * 2);
      ctx.fill();

      // If single-axis mode, sticky red PSR debris ALSO sticks to Fabs!
      if (!dualGate && i % 2 === 0) {
        ctx.fillStyle = '#B91C1C';
        ctx.beginPath();
        ctx.arc(x2 + Math.cos(ang + 0.14) * 11, y2 + Math.sin(ang + 0.14) * 11, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    drawRoundedBox(ctx, 32, 266, 292, 62, 6, '#FFFFFF', '#E4E4E7', 1);
    ctx.fillStyle = '#0F766E';
    ctx.beginPath();
    ctx.arc(48, 285, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#18181B';
    ctx.font = '600 8px "Inter", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Teal: Fluorescent Target Antigen (Affinity)', 59, 288);
    ctx.fillStyle = '#B91C1C';
    ctx.beginPath();
    ctx.arc(48, 307, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#18181B';
    ctx.fillText('Crimson: Polyspecificity Reagent (PSR Stickiness)', 59, 310);

    // Right: Live 2D FACS Scatter Plot (Target Affinity vs. PSR Polyspecificity)
    drawRoundedBox(ctx, 352, 18, 430, 324, 8, '#FFFFFF', '#E4E4E7', 1.4);
    ctx.fillStyle = '#18181B';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('LIVE 2-COLOR FACS SORTING (10¹⁰ LIBRARY)', 368, 38);

    const gx = 412, gy = 278, gw = 342, gh = 216;
    ctx.strokeStyle = '#71717A';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(gx, gy - gh);
    ctx.lineTo(gx, gy);
    ctx.lineTo(gx + gw, gy);
    ctx.stroke();

    ctx.fillStyle = '#52525B';
    ctx.font = '600 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Target Antigen Binding (Affinity →)', gx + gw / 2, gy + 20);
    ctx.save();
    ctx.translate(gx - 28, gy - gh / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Polyspecificity / Stickiness (PSR ↑)', 0, 0);
    ctx.restore();

    // Sort gate polygon!
    if (dualGate) {
      drawRoundedBox(ctx, gx + 210, gy - 82, 124, 74, 6, 'rgba(15, 118, 110, 0.12)', '#0F766E', 2);
      ctx.fillStyle = '#0F766E';
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CLEAN SORT GATE ✓', gx + 272, gy - 64);
      ctx.font = '500 7.5px "Inter", sans-serif';
      ctx.fillText('High Affinity + Low PSR', gx + 272, gy - 50);
    } else {
      drawRoundedBox(ctx, gx + 210, gy - 208, 124, 200, 6, 'rgba(185, 28, 28, 0.09)', '#B91C1C', 2);
      ctx.fillStyle = '#B91C1C';
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('AFFINITY-ONLY GATE!', gx + 272, gy - 190);
      ctx.font = '500 7.5px "Inter", sans-serif';
      ctx.fillText('Captures sticky PSR+ clones', gx + 272, gy - 176);
    }

    // Deterministic animated FACS dot clouds:
    // 1. Non-binders (bottom-left gray)
    for (let i = 0; i < 48; i++) {
      const x = gx + 16 + ((i * 53) % 140) + Math.sin(t * 1.5 + i) * 2;
      const y = gy - 14 - ((i * 31) % 72) + Math.cos(t * 1.3 + i) * 2;
      ctx.fillStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.arc(x, y, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
    // 2. Sticky polyspecific traps (top-right crimson)
    for (let i = 0; i < 28; i++) {
      const x = gx + 198 + ((i * 41) % 126) + Math.sin(t * 2 + i) * 2.5;
      const y = gy - 104 - ((i * 29) % 88) + Math.cos(t * 2 + i) * 2.5;
      ctx.fillStyle = dualGate ? 'rgba(185, 28, 28, 0.32)' : '#B91C1C';
      ctx.beginPath();
      ctx.arc(x, y, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    // 3. Elite clean sub-nM clones (bottom-right teal)
    for (let i = 0; i < 18; i++) {
      const x = gx + 220 + ((i * 37) % 102) + Math.sin(t * 2.2 + i) * 2;
      const y = gy - 14 - ((i * 19) % 44) + Math.cos(t * 2.2 + i) * 2;
      ctx.fillStyle = '#0F766E';
      ctx.beginPath();
      ctx.arc(x, y, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#B91C1C';
    ctx.font = '700 8px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(dualGate ? '✕ Rejected: Sticky PSR+ Traps' : '⚠ Sorted: Sticky PSR+ PK Failures!', gx + 14, gy - 186);
  }

  function drawVhh() {
    // Left: To-scale Recessed Enzyme Cleft Access (VHH convex CDR3 vs flat IgG paratope)
    drawRoundedBox(ctx, 18, 18, 378, 324, 8, '#FAF9F6', '#E4E4E7', 1.4);
    ctx.fillStyle = '#18181B';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('EPITOPE ACCESS: RECESSED ENZYME / GPCR CLEFT', 32, 38);

    // Target enzyme with narrow deep catalytic cleft
    ctx.fillStyle = '#EFF6FF';
    ctx.strokeStyle = '#1D4ED8';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(46, 312);
    ctx.lineTo(46, 210);
    ctx.lineTo(164, 210);
    ctx.lineTo(176, 286);
    ctx.lineTo(234, 286);
    ctx.lineTo(246, 210);
    ctx.lineTo(368, 210);
    ctx.lineTo(368, 312);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#1D4ED8';
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Recessed Catalytic Active Site', 205, 303);

    const bob = Math.sin(t * 2.6) * 5;
    if (vhhFormat === 'igg') {
      // Bulky 150 kDa IgG bouncing off the top rim, unable to reach the cleft!
      const gy = 132 + Math.abs(bob) * 1.4;
      // Fc stalk
      drawRoundedBox(ctx, 188, gy - 60, 34, 52, 8, '#DBEAFE', '#1D4ED8', 2);
      // Left & Right bulky Fab arms (VH + VL flat paratope)
      drawRoundedBox(ctx, 126, gy - 8, 72, 46, 10, '#DBEAFE', '#1D4ED8', 2);
      drawRoundedBox(ctx, 212, gy - 8, 72, 46, 10, '#DBEAFE', '#1D4ED8', 2);
      ctx.fillStyle = '#1E3A8A';
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.fillText('IgG 150 kDa', 205, gy - 32);
      ctx.fillText('Flat VH+VL', 162, gy + 18);
      ctx.fillText('Flat VH+VL', 248, gy + 18);

      drawPill(ctx, 205, 194, 216, 22, '#FEF2F2', '#FECACA', '✕ STERICALLY BLOCKED FROM CLEFT', '#B91C1C', 8);
    } else {
      // Compact 15 kDa VHH (2.5 x 4 nm) extending convex CDR3 finger straight into cleft!
      const vy = 176 + bob * 0.5;
      if (vhhFormat === 'vhh_alb') {
        // Anti-albumin / Fc half-life extension module floating safely above
        drawRoundedBox(ctx, 165, vy - 78, 80, 38, 12, '#EFF6FF', '#1D4ED8', 1.8);
        ctx.fillStyle = '#1D4ED8';
        ctx.font = '700 8px "JetBrains Mono", monospace';
        ctx.fillText('Albumin / Fc', 205, vy - 56);
        ctx.strokeStyle = '#71717A';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(205, vy - 40);
        ctx.lineTo(205, vy - 18);
        ctx.stroke();
      }

      drawRoundedBox(ctx, 183, vy - 18, 44, 52, 12, '#0F766E', '#115E59', 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.fillText('VHH', 205, vy + 6);
      ctx.font = '600 7px "JetBrains Mono", monospace';
      ctx.fillText('15 kDa', 205, vy + 18);

      // Long convex CDR3 finger reaching deep into active site!
      ctx.strokeStyle = '#F59E0B';
      ctx.fillStyle = '#FDE68A';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(197, vy + 32, 16, 60, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#92400E';
      ctx.font = '700 7.5px "JetBrains Mono", monospace';
      ctx.fillText('CDR3', 205, vy + 65);

      drawPill(ctx, 205, 68, 224, 22, '#F0FDFA', '#99F6E4', '✓ CONVEX CDR3 FINGER LOCKS CLEFT', '#0F766E', 8);
    }

    // Right: Dense Tumor Diffusion vs. 60 kDa Kidney Glomerular Sieve
    drawRoundedBox(ctx, 410, 18, 372, 324, 8, '#FFFFFF', '#E4E4E7', 1.4);
    ctx.fillStyle = '#18181B';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('TUMOR PENETRATION VS. RENAL CLEARANCE (60 kDa)', 424, 38);

    // Top sub-box: Solid tumor stroma diffusion race
    drawRoundedBox(ctx, 426, 54, 340, 124, 6, '#FAF9F6', '#E4E4E7', 1.2);
    ctx.fillStyle = '#52525B';
    ctx.font = '700 8px "JetBrains Mono", monospace';
    ctx.fillText('DENSE TUMOR STROMA DIFFUSION (BLOOD → CORE)', 438, 70);

    // Blood vessel on left
    ctx.fillStyle = '#FEE2E2';
    ctx.fillRect(434, 80, 26, 88);
    ctx.fillStyle = '#B91C1C';
    ctx.save();
    ctx.translate(450, 124);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.fillText('VESSEL', 0, 0);
    ctx.restore();

    const speed = vhhFormat === 'vhh_naked' ? 1.0 : vhhFormat === 'vhh_alb' ? 0.62 : 0.24;
    const maxReach = 466 + speed * 282;
    const fillCol = vhhFormat === 'igg' ? '#1D4ED8' : '#0F766E';
    ctx.fillStyle = vhhFormat === 'igg' ? 'rgba(29,78,216,0.12)' : 'rgba(15,118,110,0.14)';
    ctx.fillRect(464, 82, maxReach - 464, 84);

    for (let i = 0; i < 8; i++) {
      const prog = ((t * speed * 0.75 + i * 0.13) % 1);
      const px = 466 + prog * (maxReach - 466);
      const py = 92 + (i % 4) * 20;
      ctx.fillStyle = fillCol;
      ctx.beginPath();
      ctx.arc(px, py, vhhFormat === 'igg' ? 5.5 : vhhFormat === 'vhh_alb' ? 4.2 : 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = fillCol;
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(
      vhhFormat === 'vhh_naked' ? '~5× Faster Deep Core Penetration' : vhhFormat === 'vhh_alb' ? '~2.5× Penetration + Sustained Exposure' : '1× Slow Perivascular Binding-Site Barrier',
      756,
      166
    );

    // Bottom sub-box: 60 kDa Glomerular Filtration Wall
    drawRoundedBox(ctx, 426, 192, 340, 134, 6, '#FAF9F6', '#E4E4E7', 1.2);
    ctx.fillStyle = '#52525B';
    ctx.font = '700 8px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('KIDNEY GLOMERULAR SIEVE (60 kDa CUTOFF)', 438, 210);

    // Sieve barrier bars
    for (let s = 0; s < 5; s++) {
      ctx.fillStyle = '#A1A1AA';
      ctx.fillRect(584, 218 + s * 20, 10, 11);
    }
    ctx.fillStyle = '#71717A';
    ctx.font = '600 7.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('60 kDa', 589, 320);
    ctx.fillText('BLOOD', 506, 320);
    ctx.fillText('URINE (EXCRETED)', 686, 320);

    for (let i = 0; i < 6; i++) {
      const p = (t * 0.6 + i * 0.17) % 1;
      const py = 228 + (i % 4) * 20;
      if (vhhFormat === 'vhh_naked') {
        // Passes right through sieve into urine!
        const px = 450 + p * 270;
        ctx.fillStyle = '#B45309';
        ctx.beginPath();
        ctx.arc(px, py, 3.8, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Bounces off sieve and stays in blood!
        const px = 450 + Math.sin(p * Math.PI) * 116;
        ctx.fillStyle = '#0F766E';
        ctx.beginPath();
        ctx.arc(px, py, vhhFormat === 'igg' ? 6.5 : 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    drawPill(
      ctx,
      686,
      258,
      142,
      22,
      vhhFormat === 'vhh_naked' ? '#FFFBEB' : '#F0FDFA',
      vhhFormat === 'vhh_naked' ? '#FDE68A' : '#99F6E4',
      vhhFormat === 'vhh_naked' ? 't1/2 < 1 h (Cleared!)' : vhhFormat === 'vhh_alb' ? 'Retained (10–19 d)' : 'Retained (~21 d)',
      vhhFormat === 'vhh_naked' ? '#B45309' : '#0F766E',
      8
    );
  }

  function drawDev() {
    // Left: 5-Axis Developability Radar Chart (Jain PNAS 2017)
    drawRoundedBox(ctx, 18, 18, 378, 324, 8, '#FAF9F6', '#E4E4E7', 1.4);
    ctx.fillStyle = '#18181B';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('5-AXIS DEVELOPABILITY RADAR (JAIN PNAS 2017)', 32, 38);

    const cx = 207, cy = 192, R = 104;
    const axes = [
      { key: 'viscosity', label: 'SC Viscosity', passVal: 0.92, failVal: 0.22 },
      { key: 'pi', label: 'Balanced pI', passVal: 0.9, failVal: 0.25 },
      { key: 'hotspots', label: 'Chem Stability', passVal: 0.94, failVal: 0.28 },
      { key: 'psr', label: 'Low PSR', passVal: 0.92, failVal: 0.2 },
      { key: 'ada', label: 'Low ADA', passVal: 0.93, failVal: 0.22 },
    ];

    // Concentric rings
    [0.33, 0.66, 1.0].forEach((frac, ri) => {
      ctx.beginPath();
      axes.forEach((_, i) => {
        const ang = -Math.PI / 2 + (i / 5) * Math.PI * 2;
        const x = cx + Math.cos(ang) * R * frac;
        const y = cy + Math.sin(ang) * R * frac;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.strokeStyle = ri === 2 ? '#99F6E4' : '#E4E4E7';
      ctx.lineWidth = ri === 2 ? 1.6 : 1;
      ctx.stroke();
    });

    // Axis spokes & labels
    axes.forEach((ax, i) => {
      const ang = -Math.PI / 2 + (i / 5) * Math.PI * 2;
      const x = cx + Math.cos(ang) * R;
      const y = cy + Math.sin(ang) * R;
      ctx.strokeStyle = '#D4D4D8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(x, y);
      ctx.stroke();

      const lx = cx + Math.cos(ang) * (R + 22);
      const ly = cy + Math.sin(ang) * (R + 18);
      ctx.fillStyle = devFixes[ax.key] ? '#0F766E' : '#B91C1C';
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(ax.label, lx, ly + 3);
    });

    // Polygon score
    const passCount = Object.values(devFixes).filter(Boolean).length;
    const polyCol = passCount === 5 ? '#0F766E' : passCount >= 3 ? '#B45309' : '#B91C1C';
    ctx.beginPath();
    axes.forEach((ax, i) => {
      const ang = -Math.PI / 2 + (i / 5) * Math.PI * 2;
      const val = devFixes[ax.key] ? ax.passVal : ax.failVal;
      const x = cx + Math.cos(ang) * R * val;
      const y = cy + Math.sin(ang) * R * val;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = passCount === 5 ? 'rgba(15,118,110,0.18)' : passCount >= 3 ? 'rgba(180,83,9,0.16)' : 'rgba(185,28,28,0.16)';
    ctx.strokeStyle = polyCol;
    ctx.lineWidth = 2.4;
    ctx.fill();
    ctx.stroke();

    // Right Top: SC Syringe Viscosity & Shelf Stability Live Gauge
    drawRoundedBox(ctx, 410, 18, 372, 152, 8, '#FFFFFF', '#E4E4E7', 1.4);
    ctx.fillStyle = '#18181B';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('150 mg/mL SC INJECTABILITY & SHELF LIFE', 426, 38);

    // Syringe barrel & flow
    drawRoundedBox(ctx, 434, 62, 130, 34, 4, devFixes.viscosity ? '#F0FDFA' : '#FEF2F2', devFixes.viscosity ? '#0F766E' : '#B91C1C', 1.6);
    ctx.fillStyle = devFixes.viscosity ? '#0F766E' : '#B91C1C';
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(devFixes.viscosity ? '7.8 cP · Smooth Flow' : '48 cP · JAMMED GEL!', 499, 82);
    // Needle
    ctx.strokeStyle = '#71717A';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(564, 79);
    ctx.lineTo(604, 79);
    ctx.stroke();
    // Fluid droplets
    const dropSpeed = devFixes.viscosity ? 78 : 10;
    for (let d = 0; d < 5; d++) {
      const dx = 610 + ((t * dropSpeed + d * 28) % 134);
      ctx.fillStyle = devFixes.viscosity ? '#0F766E' : '#B91C1C';
      ctx.beginPath();
      ctx.arc(dx, 79, devFixes.viscosity ? 3.5 : 5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Chemical hotspot bar
    drawRoundedBox(ctx, 434, 114, 332, 40, 6, '#FAF9F6', '#E4E4E7', 1);
    ctx.fillStyle = devFixes.hotspots ? '#0F766E' : '#B45309';
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(
      devFixes.hotspots ? '✓ CDR NG/DG Hotspots Removed → 24-Mo Potency >97%' : '⚠ CDR Asn-Gly Deamidation / Asp-Gly Isom. → Loss at 37 °C',
      446,
      138
    );

    // Right Bottom: Live 28-Day Human Serum PK Curve (Impact of pI + PSR + ADA)
    drawRoundedBox(ctx, 410, 182, 372, 160, 8, '#FFFFFF', '#E4E4E7', 1.4);
    ctx.fillStyle = '#18181B';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('28-DAY HUMAN SERUM PK CURVE (pI + PSR + ADA)', 426, 202);

    const gx = 446, gy = 314, gw = 316, gh = 92;
    ctx.strokeStyle = '#D4D4D8';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(gx, gy - gh);
    ctx.lineTo(gx, gy);
    ctx.lineTo(gx + gw, gy);
    ctx.stroke();

    // Target therapeutic threshold
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#0F766E';
    ctx.beginPath();
    ctx.moveTo(gx, gy - 34);
    ctx.lineTo(gx + gw, gy - 34);
    ctx.stroke();
    ctx.restore();

    // Compute decay rate from toggles
    const hl = (devFixes.pi ? 7 : 1.8) + (devFixes.psr ? 10 : 1.4) + (devFixes.ada ? 4 : 0);
    ctx.beginPath();
    for (let x = 0; x <= gw; x += 3) {
      const day = (x / gw) * 28;
      let conc = Math.exp((-0.693 * day) / hl);
      if (!devFixes.ada && day > 12) {
        // Sudden ADA crash after day 12!
        conc *= Math.exp(-0.55 * (day - 12));
      }
      const py = gy - conc * (gh - 8);
      if (x === 0) ctx.moveTo(gx + x, py);
      else ctx.lineTo(gx + x, py);
    }
    ctx.strokeStyle = devFixes.pi && devFixes.psr && devFixes.ada ? '#0F766E' : '#B91C1C';
    ctx.lineWidth = 2.6;
    ctx.stroke();

    ctx.fillStyle = '#71717A';
    ctx.font = '600 7.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(!devFixes.ada ? 'Day 14: Neutralizing ADA Crash!' : 'Day 28: Sustained Exposure ✓', gx + gw, gy - gh + 10);
    ctx.textAlign = 'center';
    ctx.fillText('Day 0                              Day 14                              Day 28', gx + gw / 2, gy + 14);
  }

  function draw(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    t += dt;

    ctx.clearRect(0, 0, SIM_W, SIM_H);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, SIM_W, SIM_H);

    if (mode === 'transgenic') drawTransgenic();
    else if (mode === 'display') drawDisplay();
    else if (mode === 'vhh') drawVhh();
    else drawDev();

    rafId = requestAnimationFrame(draw);
  }

  rafId = requestAnimationFrame(draw);

  return {
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
    },
  };
}

// ============================================================================
// 3. Bispecific Chain-Pairing (10 -> 1) & Fc / FcRn Engineering Studio
// ============================================================================

const PAIR_PRESETS = [
  {
    id: 'uneng',
    label: 'Unengineered (10 Species)',
    purity: '~12.5%',
    hcSolved: 'NO (3 HC Pairs)',
    lcSolved: 'NO (Scrambled)',
    tone: 'mut',
    caption:
      '<strong>Unengineered 4-chain co-expression:</strong> Expressing 2 heavy (H<sub>A</sub>, H<sub>B</sub>) and 2 light (L<sub>A</sub>, L<sub>B</sub>) chains in one CHO cell generates 10 distinct IgG species—~87.5%–90% useless homodimers and scrambled mispairs that cannot be purified economically.',
  },
  {
    id: 'kih',
    label: 'Knobs-into-Holes (T366W/SAV)',
    purity: '~25–50%*',
    hcSolved: 'YES (>95% CH3)',
    lcSolved: 'Still Scrambles!',
    tone: 'brake',
    caption:
      '<strong>Knobs-into-Holes alone (Ridgway 1996; Atwell 1997):</strong> Installing bulky T366W ("knob") on CH3<sub>A</sub> and carving cavity T366S:L368A:Y407V ("hole") on CH3<sub>B</sub> locks heavy-chain heterodimerization (&gt;95%), collapsing 10 species to 4—but light chains still mispair without a light-chain solution.',
  },
  {
    id: 'crossmab',
    label: 'KiH + CrossMab (CH1–CL)',
    purity: '>95%',
    hcSolved: 'YES (KiH CH3)',
    lcSolved: 'YES (CH1–CL Swap)',
    tone: 'rx',
    caption:
      '<strong>Roche CrossMab<sup>CH1-CL</sup> + KiH (Schaefer 2011; Faricimab):</strong> Swapping the CH1 and CL constant domains on Arm B enforces orthogonal heavy–light docking without touching either antigen-binding Fv tip—jumping functional bispecific purity past 95%.',
  },
  {
    id: 'common_lc',
    label: 'KiH + Common Light Chain',
    purity: '>95%',
    hcSolved: 'YES (KiH CH3)',
    lcSolved: 'YES (1 Shared VL)',
    tone: 'wt',
    caption:
      '<strong>Common Light Chain + KiH (Merchant 1998):</strong> Selecting both VH<sub>A</sub> and VH<sub>B</sub> paired with one identical light chain eliminates light-chain scrambling mathematically—delivering &gt;95% pure bispecific IgG with native Fab geometry.',
  },
  {
    id: 'duobody',
    label: 'DuoBody (F405L / K409R)',
    purity: '>95%',
    hcSolved: 'YES (Post-Express)',
    lcSolved: 'YES (Never Mixed!)',
    tone: 'rx',
    caption:
      '<strong>Genmab DuoBody Controlled Fab-Arm Exchange (Labrijn 2013; Amivantamab, Epcoritamab):</strong> Two pure parental IgG1s carrying matched CH3 mutations (F405L and K409R) are produced separately—so light chains can never scramble—then mixed with mild reductant (2-MEA) to reassemble spontaneously to &gt;95% pure native IgG1 bispecific.',
  },
];

const FC_PRESETS = [
  {
    id: 'wt_igg1',
    label: 'Wild-Type IgG1',
    fcr3a: '1× Baseline',
    effector: 'Moderate ADCC/CDC',
    hl: '~21 Days (FcRn)',
    benchmark: 'Trastuzumab / Rituximab',
    tone: 'wt',
    caption:
      '<strong>Wild-Type Human IgG1:</strong> Balanced effector baseline—core-fucosylated Asn297 glycan engages FcγRIIIa on NK cells moderately, while pH-dependent FcRn binding in acidic pH 6.0 endosomes recycles IgG back to pH 7.4 blood for a ~21-day serum half-life.',
  },
  {
    id: 'fc_enh',
    label: 'Fc-Enhanced (Afuc / S239D:I332E)',
    fcr3a: '10–50× Stronger!',
    effector: 'Supercharged NK ADCC',
    hl: '~21 Days (Preserved)',
    benchmark: 'Obinutuzumab, Amivantamab, CCR8',
    tone: 'rx',
    caption:
      '<strong>Fc-Enhanced (Afucosylation · Shields 2002; S239D/I332E · Lazar 2006):</strong> Removing Asn297 core fucose eliminates steric clash with NK-cell FcγRIIIa Asn162—boosting affinity up to 50× to drive potent ADCC tumor and intratumoral CCR8+ Treg depletion.',
  },
  {
    id: 'fc_silent',
    label: 'Fc-Silent (LALA-PG / IgG4 S228P)',
    fcr3a: '0× (Abolished)',
    effector: 'Zero T-Cell Fratricide',
    hl: '~21 Days (Preserved)',
    benchmark: 'Keytruda (S228P), TCEs (LALA-PG)',
    tone: 'brake',
    caption:
      '<strong>Fc-Silent (LALA-PG L234A/L235A/P329G · Schlothauer 2016; IgG4 S228P · Angal 1993):</strong> Completely abolishes FcγR and C1q engagement so NK/myeloid cells cannot kill antibody-bound T-cells or trigger tumor-independent CD3 cytokine storm—while preserving normal ~21-day FcRn recycling.',
  },
  {
    id: 'fcrn_ext',
    label: 'FcRn Extended (YTE / LS)',
    fcr3a: 'Tunable / Preserved',
    effector: '10× Tighter pH 6.0 FcRn',
    hl: '~60–90+ Days (3–4×!)',
    benchmark: 'M252Y/S254T/T256E · M428L/N434S',
    tone: 'wt',
    caption:
      '<strong>FcRn Half-Life Extension (YTE · Dall’Acqua 2006; LS M428L/N434S · Zalevsky 2010):</strong> Tightens FcRn affinity ~10× specifically at endosomal pH 6.0 while preserving clean pH 7.4 blood release—stretching serum half-life 3–4× to enable quarterly or biannual dosing.',
  },
  {
    id: 'sweeping',
    label: 'pH-Sweeping mAb (Chugai)',
    fcr3a: 'Tuned Neutral FcRn',
    effector: '50–1,000× Ag Clearance!',
    hl: 'Catalytic Antigen Sink',
    benchmark: 'Igawa 2010/2013 · Satralizumab',
    tone: 'rx',
    caption:
      '<strong>pH-Dependent Recycling &amp; "Sweeping" Antibody (Igawa Nat Biotechnol 2010; PLoS One 2013):</strong> Histidine-engineered CDRs bind soluble antigen at blood pH 7.4, drop it inside acidic pH 6.0 endosomes for lysosomal destruction, and ride FcRn back to blood empty to sweep 50–1,000× more soluble antigen.',
  },
];

export function mountFcBispecificLab(container) {
  let topMode = 'pairing'; // 'pairing' | 'fc'
  let pairId = 'uneng';
  let fcId = 'fc_enh';
  let rafId = null;
  let lastTs = performance.now();
  let t = 0;

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 4.3 · BISPECIFIC ASSEMBLY &amp; FC / FCRN ENGINEERING STUDIO</div>
          <div class="figure-title" data-fb="title">Bispecific Chain-Pairing (10 → 1) &amp; Fc Effector / FcRn Sweeping Lab</div>
        </div>
        <span class="badge badge-mut" data-fb="badge">~12.5% Purity</span>
      </div>

      <div class="figure-controls ctrl-strip-scroll" style="justify-content:space-between;">
        <div class="segmented" data-fb="topmode">
          <button type="button" class="ctrl-btn active" data-tm="pairing">Mode A · Bispecific Chain-Pairing (10 → 1)</button>
          <button type="button" class="ctrl-btn" data-tm="fc">Mode B · Fc Effector &amp; FcRn Sweeping</button>
        </div>
        <span class="mono" style="font-size:0.72rem;color:var(--ink-muted);">EU IgG1 Numbering Verified</span>
      </div>

      <div class="figure-controls ctrl-strip-scroll" data-fb="subbar" style="background:#FDFCFA;"></div>

      <div class="figure-body">
        <div class="tme-telemetry">
          <div class="telem-box">
            <div class="telem-label" data-fb="k1l">Bispecific Purity</div>
            <div class="telem-val" data-fb="k1v">~12.5%</div>
          </div>
          <div class="telem-box">
            <div class="telem-label" data-fb="k2l">Heavy-Chain Lock</div>
            <div class="telem-val" data-fb="k2v">NO (3 HC Pairs)</div>
          </div>
          <div class="telem-box">
            <div class="telem-label" data-fb="k3l">Light-Chain Lock</div>
            <div class="telem-val" data-fb="k3v">NO (Scrambled)</div>
          </div>
          <div class="telem-box">
            <div class="telem-label" data-fb="k4l">Species Count</div>
            <div class="telem-val" data-fb="k4v">10 Mixed Species</div>
          </div>
        </div>

        <div class="canvas-stage" style="border:1px solid var(--hairline);">
          <canvas data-fb="canvas" width="800" height="370" aria-label="Interactive bispecific chain-pairing and Fc/FcRn engineering simulator"></canvas>
        </div>
      </div>

      <div class="figure-caption" data-fb="caption"></div>
    </div>
  `;

  const canvas = container.querySelector('[data-fb="canvas"]');
  const badgeEl = container.querySelector('[data-fb="badge"]');
  const subbarEl = container.querySelector('[data-fb="subbar"]');
  const captionEl = container.querySelector('[data-fb="caption"]');
  const kEls = [1, 2, 3, 4].map((i) => ({
    l: container.querySelector(`[data-fb="k${i}l"]`),
    v: container.querySelector(`[data-fb="k${i}v"]`),
  }));

  const SIM_W = 800;
  const SIM_H = 370;
  const { ctx, ro } = setupHiDpiCanvas(canvas, SIM_W, SIM_H);

  function setKpis(arr) {
    arr.forEach((item, idx) => {
      kEls[idx].l.textContent = item[0];
      kEls[idx].v.textContent = item[1];
      kEls[idx].v.style.color = item[2] || 'var(--ink)';
    });
  }

  function updateUI() {
    container.querySelectorAll('[data-tm]').forEach((b) => {
      b.className = `ctrl-btn ${b.dataset.tm === topMode ? 'active' : ''}`;
    });

    if (topMode === 'pairing') {
      const p = PAIR_PRESETS.find((x) => x.id === pairId);
      badgeEl.textContent = `Purity: ${p.purity}`;
      badgeEl.className = `badge badge-${p.tone}`;
      captionEl.innerHTML = p.caption;

      subbarEl.innerHTML = PAIR_PRESETS.map(
        (item) =>
          `<button type="button" class="ctrl-btn ${item.id === pairId ? `active-${item.tone}` : ''}" data-pid="${item.id}">${item.label}</button>`
      ).join('');
      subbarEl.querySelectorAll('[data-pid]').forEach((b) =>
        b.addEventListener('click', () => {
          pairId = b.dataset.pid;
          t = 0;
          updateUI();
        })
      );

      setKpis([
        ['Functional Purity', p.purity, p.tone === 'rx' || p.tone === 'wt' ? '#0F766E' : p.tone === 'brake' ? '#B45309' : '#B91C1C'],
        ['Heavy-Chain Lock', p.hcSolved, p.id === 'uneng' ? '#B91C1C' : '#0F766E'],
        ['Light-Chain Lock', p.lcSolved, p.id === 'uneng' || p.id === 'kih' ? '#B91C1C' : '#0F766E'],
        ['Species Formed', p.id === 'uneng' ? '10 Mixed Species' : p.id === 'kih' ? '4 Species (LC Mix)' : '1 Pure Bispecific ✓', p.id === 'uneng' ? '#B91C1C' : p.id === 'kih' ? '#B45309' : '#0F766E'],
      ]);
    } else {
      const f = FC_PRESETS.find((x) => x.id === fcId);
      badgeEl.textContent = f.hl;
      badgeEl.className = `badge badge-${f.tone}`;
      captionEl.innerHTML = f.caption;

      subbarEl.innerHTML = FC_PRESETS.map(
        (item) =>
          `<button type="button" class="ctrl-btn ${item.id === fcId ? `active-${item.tone}` : ''}" data-fid="${item.id}">${item.label}</button>`
      ).join('');
      subbarEl.querySelectorAll('[data-fid]').forEach((b) =>
        b.addEventListener('click', () => {
          fcId = b.dataset.fid;
          t = 0;
          updateUI();
        })
      );

      setKpis([
        ['FcγRIIIa / FcRn', f.fcr3a, f.tone === 'rx' ? '#0F766E' : f.tone === 'brake' ? '#B45309' : '#1D4ED8'],
        ['Immune Effector', f.effector, f.id === 'fc_enh' ? '#0F766E' : f.id === 'fc_silent' ? '#B45309' : '#18181B'],
        ['Serum Half-Life', f.hl, '#1D4ED8'],
        ['Clinical Anchor', f.benchmark, '#52525B'],
      ]);
    }
  }

  container.querySelectorAll('[data-tm]').forEach((b) => {
    b.addEventListener('click', () => {
      topMode = b.dataset.tm;
      t = 0;
      updateUI();
    });
  });

  updateUI();

  // Helper to draw a mini IgG molecule for chain-pairing visualization
  function drawMiniIgG(cx, cy, hL, hR, lL, lR, scale, crossedRight = false, kih = false, valid = false) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    const col = (c) => (c === 'A' ? '#1D4ED8' : c === 'B' ? '#0F766E' : '#71717A');

    // Left heavy chain (Fc + Fab)
    ctx.strokeStyle = col(hL);
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-4, 24);
    ctx.lineTo(-4, 0);
    ctx.lineTo(-18, -18);
    ctx.stroke();

    // Right heavy chain (Fc + Fab)
    ctx.strokeStyle = col(hR);
    ctx.beginPath();
    ctx.moveTo(4, 24);
    ctx.lineTo(4, 0);
    ctx.lineTo(18, -18);
    ctx.stroke();

    // KiH steric knob/hole badge in CH3
    if (kih) {
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(0, 17, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Left light chain
    ctx.strokeStyle = col(lL);
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.moveTo(-12, -3);
    ctx.lineTo(-24, -15);
    ctx.stroke();

    // Right light chain (with optional CrossMab swap stripe!)
    ctx.strokeStyle = col(lR);
    ctx.beginPath();
    ctx.moveTo(12, -3);
    ctx.lineTo(24, -15);
    ctx.stroke();

    if (crossedRight) {
      ctx.fillStyle = '#B45309';
      ctx.fillRect(10, -11, 7, 7);
    }

    // Valid vs Mispaired status dot
    ctx.fillStyle = valid ? '#0F766E' : '#B91C1C';
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(valid ? '✓' : '✕', 0, 36);

    ctx.restore();
  }

  function drawPairing() {
    if (pairId === 'uneng') {
      drawRoundedBox(ctx, 18, 18, 764, 334, 8, '#FAF9F6', '#E4E4E7', 1.4);
      ctx.fillStyle = '#B91C1C';
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('THE 10-SPECIES COMBINATORIAL EXPLOSION (CO-EXPRESSING H_A + H_B + L_A + L_B)', 34, 40);

      // Legend
      ctx.fillStyle = '#1D4ED8';
      ctx.fillRect(540, 29, 10, 10);
      ctx.fillStyle = '#52525B';
      ctx.font = '600 8.5px "JetBrains Mono", monospace';
      ctx.fillText('Arm A (Blue)', 556, 38);
      ctx.fillStyle = '#0F766E';
      ctx.fillRect(654, 29, 10, 10);
      ctx.fillStyle = '#52525B';
      ctx.fillText('Arm B (Teal)', 670, 38);

      const species = [
        ['A', 'B', 'A', 'B', true, 'Pure Bispecific (12.5%)'],
        ['A', 'A', 'A', 'A', false, 'Homodimer A'],
        ['B', 'B', 'B', 'B', false, 'Homodimer B'],
        ['A', 'B', 'B', 'A', false, 'Swapped LCs'],
        ['A', 'B', 'A', 'A', false, 'L_A Mispaired'],
        ['A', 'B', 'B', 'B', false, 'L_B Mispaired'],
        ['A', 'A', 'A', 'B', false, 'H_A + Mixed LC'],
        ['A', 'A', 'B', 'B', false, 'H_A + Wrong LC'],
        ['B', 'B', 'A', 'B', false, 'H_B + Mixed LC'],
        ['B', 'B', 'A', 'A', false, 'H_B + Wrong LC'],
      ];

      species.forEach((sp, idx) => {
        const col = idx % 5;
        const row = Math.floor(idx / 5);
        const cx = 104 + col * 148;
        const cy = 114 + row * 124;
        const bob = Math.sin(t * 2 + idx) * 2.5;
        drawRoundedBox(
          ctx,
          cx - 64,
          cy - 48,
          128,
          106,
          8,
          sp[4] ? '#F0FDFA' : '#FFFFFF',
          sp[4] ? '#0F766E' : '#FECACA',
          sp[4] ? 2.2 : 1.2
        );
        drawMiniIgG(cx, cy - 4 + bob, sp[0], sp[1], sp[2], sp[3], 1.0, false, false, sp[4]);
        ctx.fillStyle = sp[4] ? '#0F766E' : '#71717A';
        ctx.font = `${sp[4] ? '700' : '500'} 8px "JetBrains Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(sp[5], cx, cy + 50);
      });

      drawPill(ctx, 400, 330, 510, 22, '#FEF2F2', '#FECACA', 'ONLY 1 OF 10 SPECIES IS FUNCTIONAL (~87.5% MISPAIRED JUNK!)', '#B91C1C', 8.5);
      return;
    }

    if (pairId === 'duobody') {
      // Genmab DuoBody Separate-Tank Controlled Fab-Arm Exchange animation!
      drawRoundedBox(ctx, 18, 18, 764, 334, 8, '#FAF9F6', '#E4E4E7', 1.4);
      ctx.fillStyle = '#0F766E';
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('GENMAB DUOBODY · CONTROLLED FAB-ARM EXCHANGE (F405L × K409R)', 34, 40);

      // Tank A & Tank B on left
      drawRoundedBox(ctx, 34, 64, 178, 114, 8, '#EFF6FF', '#BFDBFE', 1.6);
      ctx.fillStyle = '#1D4ED8';
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('TANK A: PURE mAb-A', 123, 82);
      ctx.fillText('CH3 Mutation: F405L', 123, 96);
      drawMiniIgG(123, 134, 'A', 'A', 'A', 'A', 1.0, false, false, true);

      drawRoundedBox(ctx, 34, 198, 178, 114, 8, '#F0FDFA', '#99F6E4', 1.6);
      ctx.fillStyle = '#0F766E';
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('TANK B: PURE mAb-B', 123, 216);
      ctx.fillText('CH3 Mutation: K409R', 123, 230);
      drawMiniIgG(123, 268, 'B', 'B', 'B', 'B', 1.0, false, false, true);

      // Center reaction vessel: mild 2-MEA reduction splitting into HL half-molecules
      drawArrow(ctx, 216, 122, 266, 168, '#1D4ED8', 2);
      drawArrow(ctx, 216, 254, 266, 208, '#0F766E', 2);

      drawRoundedBox(ctx, 272, 78, 224, 220, 10, '#FFFFFF', '#B45309', 1.8);
      ctx.fillStyle = '#B45309';
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('MIX + MILD REDUCTANT (2-MEA)', 384, 98);
      ctx.fillStyle = '#52525B';
      ctx.font = '500 8px "Inter", sans-serif';
      ctx.fillText('Hinge opens → HL half-arms swap', 384, 113);

      const sep = (Math.sin(t * 2.2) + 1) / 2; // animates splitting & snapping together!
      const dx = 8 + sep * 26;
      // Left HL half-arm (Blue)
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(384 - dx, 236);
      ctx.lineTo(384 - dx, 182);
      ctx.lineTo(360 - dx, 152);
      ctx.stroke();
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(372 - dx, 174);
      ctx.lineTo(350 - dx, 152);
      ctx.stroke();

      // Right HL half-arm (Teal)
      ctx.strokeStyle = '#0F766E';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(384 + dx, 236);
      ctx.lineTo(384 + dx, 182);
      ctx.lineTo(408 + dx, 152);
      ctx.stroke();
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(396 + dx, 174);
      ctx.lineTo(418 + dx, 152);
      ctx.stroke();

      drawPill(ctx, 384, 268, 176, 22, '#FFFBEB', '#FDE68A', 'F405L · K409R Locks Heterodimer', '#92400E', 8);

      // Right: Pure >95% Native IgG1 Bispecific Output
      drawArrow(ctx, 500, 188, 540, 188, '#0F766E', 2.4);
      drawRoundedBox(ctx, 546, 64, 218, 248, 10, '#F0FDFA', '#0F766E', 2.2);
      ctx.fillStyle = '#0F766E';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('>95% PURE DUOBODY IgG1', 655, 88);
      drawMiniIgG(655, 178, 'A', 'B', 'A', 'B', 1.9, false, true, true);
      ctx.fillStyle = '#115E59';
      ctx.font = '600 8px "Inter", sans-serif';
      ctx.fillText('Zero light-chain scrambling!', 655, 276);
      ctx.fillText('Amivantamab · Teclistamab · Epcoritamab', 655, 294);
      return;
    }

    // KiH alone, KiH + CrossMab, or KiH + Common Light Chain:
    // Left panel: Zoomed Structural Engineering Lock; Right panel: Resulting Purity Output!
    drawRoundedBox(ctx, 18, 18, 434, 334, 8, '#FAF9F6', '#E4E4E7', 1.4);
    drawRoundedBox(ctx, 466, 18, 316, 334, 8, '#FFFFFF', pairId === 'kih' ? '#B45309' : '#0F766E', 1.8);

    ctx.fillStyle = '#18181B';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(
      pairId === 'kih'
        ? 'KNOBS-INTO-HOLES (CH3 LOCK ONLY — LC STILL UNLOCKED)'
        : pairId === 'crossmab'
        ? 'KiH + CROSSMAB (CH1–CL DOMAIN SWAP ON ARM B)'
        : 'KiH + COMMON LIGHT CHAIN (1 SHARED VL FOR BOTH ARMS)',
      32,
      38
    );

    // Draw zoomed asymmetric bispecific IgG in center of left panel
    const cx = 235, cy = 200;
    // Left CH2/CH3 Heavy Chain A (Blue) with protruding KNOB (T366W)
    ctx.fillStyle = '#DBEAFE';
    ctx.strokeStyle = '#1D4ED8';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(cx - 46, cy - 10, 40, 108, 8);
    ctx.fill();
    ctx.stroke();
    // Knob protrusion!
    ctx.fillStyle = '#1D4ED8';
    ctx.beginPath();
    ctx.arc(cx - 2, cy + 68, 11, 0, Math.PI * 2);
    ctx.fill();

    // Right CH2/CH3 Heavy Chain B (Teal) with matching HOLE (T366S:L368A:Y407V)
    ctx.fillStyle = '#CCFBF1';
    ctx.strokeStyle = '#0F766E';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(cx + 6, cy - 10, 40, 108, 8);
    ctx.fill();
    ctx.stroke();
    // Carved pocket around knob
    ctx.fillStyle = '#FAF9F6';
    ctx.beginPath();
    ctx.arc(cx + 6, cy + 68, 12, Math.PI * 0.5, Math.PI * 1.5);
    ctx.fill();

    ctx.fillStyle = '#1E3A8A';
    ctx.font = '700 8px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('Knob: T366W →', cx - 54, cy + 71);
    ctx.fillStyle = '#0F766E';
    ctx.textAlign = 'left';
    ctx.fillText('← Hole: T366S:L368A:Y407V', cx + 54, cy + 71);

    // Left Fab Arm A (Blue VH + CH1 paired with Light Chain A or Common LC)
    drawRoundedBox(ctx, cx - 108, cy - 86, 46, 72, 8, '#DBEAFE', '#1D4ED8', 2);
    ctx.fillStyle = '#1E3A8A';
    ctx.font = '700 8px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('VH_A', cx - 85, cy - 60);
    ctx.fillText('CH1', cx - 85, cy - 34);

    const lcACol = pairId === 'common_lc' ? '#F3F1EB' : '#EFF6FF';
    const lcAStroke = pairId === 'common_lc' ? '#52525B' : '#1D4ED8';
    drawRoundedBox(ctx, cx - 156, cy - 86, 42, 72, 8, lcACol, lcAStroke, 2);
    ctx.fillStyle = lcAStroke;
    ctx.fillText(pairId === 'common_lc' ? 'VL*' : 'VL_A', cx - 135, cy - 60);
    ctx.fillText(pairId === 'common_lc' ? 'CL*' : 'CL', cx - 135, cy - 34);

    // Right Fab Arm B (Teal)
    if (pairId === 'crossmab') {
      // CrossMab swaps CH1 and CL on Arm B!
      drawRoundedBox(ctx, cx + 62, cy - 86, 46, 34, 6, '#CCFBF1', '#0F766E', 2);
      drawRoundedBox(ctx, cx + 62, cy - 48, 46, 34, 6, '#FEF3C7', '#B45309', 2); // CL swapped onto Heavy!
      ctx.fillStyle = '#0F766E';
      ctx.fillText('VH_B', cx + 85, cy - 66);
      ctx.fillStyle = '#92400E';
      ctx.fillText('CL⇄', cx + 85, cy - 28);

      drawRoundedBox(ctx, cx + 114, cy - 86, 42, 34, 6, '#F0FDFA', '#0F766E', 2);
      drawRoundedBox(ctx, cx + 114, cy - 48, 42, 34, 6, '#FEF3C7', '#B45309', 2); // CH1 swapped onto Light!
      ctx.fillStyle = '#0F766E';
      ctx.fillText('VL_B', cx + 135, cy - 66);
      ctx.fillStyle = '#92400E';
      ctx.fillText('CH1⇄', cx + 135, cy - 28);
      drawPill(ctx, cx + 110, cy - 106, 152, 20, '#FFFBEB', '#FDE68A', 'CH1–CL Swapped Lock ✓', '#92400E', 8);
    } else if (pairId === 'common_lc') {
      drawRoundedBox(ctx, cx + 62, cy - 86, 46, 72, 8, '#CCFBF1', '#0F766E', 2);
      ctx.fillStyle = '#0F766E';
      ctx.fillText('VH_B', cx + 85, cy - 60);
      ctx.fillText('CH1', cx + 85, cy - 34);

      drawRoundedBox(ctx, cx + 114, cy - 86, 42, 72, 8, '#F3F1EB', '#52525B', 2);
      ctx.fillStyle = '#52525B';
      ctx.fillText('VL*', cx + 135, cy - 60);
      ctx.fillText('CL*', cx + 135, cy - 34);
      drawPill(ctx, cx, cy - 112, 240, 20, '#EFF6FF', '#BFDBFE', 'Shared Identical Light Chain (VL* / CL*)', '#1D4ED8', 8);
    } else {
      // KiH alone: LC_A and LC_B still bouncing/swapping between arms!
      drawRoundedBox(ctx, cx + 62, cy - 86, 46, 72, 8, '#CCFBF1', '#0F766E', 2);
      ctx.fillStyle = '#0F766E';
      ctx.fillText('VH_B', cx + 85, cy - 60);
      ctx.fillText('CH1', cx + 85, cy - 34);

      const swap = Math.sin(t * 2.8) > 0;
      drawRoundedBox(ctx, cx + 114, cy - 86, 42, 72, 8, swap ? '#FEE2E2' : '#F0FDFA', swap ? '#B91C1C' : '#0F766E', 2);
      ctx.fillStyle = swap ? '#B91C1C' : '#0F766E';
      ctx.fillText(swap ? 'VL_A?' : 'VL_B', cx + 135, cy - 60);
      ctx.fillText(swap ? 'MIS!' : 'CL', cx + 135, cy - 34);
      drawPill(ctx, cx, cy - 112, 232, 20, '#FEF2F2', '#FECACA', '⚠ Light Chains Still Mispair!', '#B91C1C', 8);
    }

    drawPill(ctx, cx, 326, 260, 22, '#F0FDFA', '#99F6E4', 'CH3 Inter-Disulfide S354C / Y349C Reinforced', '#0F766E', 8);

    // Right panel: Output Purity Tank
    ctx.fillStyle = pairId === 'kih' ? '#B45309' : '#0F766E';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('PURIFIED PRODUCT COMPOSITION', 482, 38);

    const outSpecs =
      pairId === 'kih'
        ? [
            ['A', 'B', 'A', 'B', true],
            ['A', 'B', 'B', 'A', false],
            ['A', 'B', 'A', 'A', false],
            ['A', 'B', 'B', 'B', false],
          ]
        : [
            ['A', 'B', pairId === 'common_lc' ? 'C' : 'A', pairId === 'common_lc' ? 'C' : 'B', true],
            ['A', 'B', pairId === 'common_lc' ? 'C' : 'A', pairId === 'common_lc' ? 'C' : 'B', true],
            ['A', 'B', pairId === 'common_lc' ? 'C' : 'A', pairId === 'common_lc' ? 'C' : 'B', true],
            ['A', 'B', pairId === 'common_lc' ? 'C' : 'A', pairId === 'common_lc' ? 'C' : 'B', true],
          ];

    outSpecs.forEach((sp, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const mx = 554 + col * 140;
      const my = 114 + row * 94 + Math.sin(t * 2 + i) * 2;
      drawMiniIgG(mx, my, sp[0], sp[1], sp[2], sp[3], 1.15, pairId === 'crossmab', true, sp[4]);
    });

    // Purity bar at bottom of right panel
    const pct = pairId === 'kih' ? 0.35 : 0.96;
    drawRoundedBox(ctx, 486, 278, 276, 20, 10, '#F3F1EB', '#D4D4D8', 1);
    drawRoundedBox(ctx, 486, 278, 276 * pct, 20, 10, pairId === 'kih' ? '#B45309' : '#0F766E', null);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(pairId === 'kih' ? '~25–50% (Needs LC Lock)' : '>95% Pure Clinical Bispecific ✓', 486 + 138 * pct + (pairId === 'kih' ? 70 : 0), 291);

    ctx.fillStyle = '#52525B';
    ctx.font = '500 8px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      pairId === 'kih'
        ? 'Combine KiH with CrossMab or Common LC to reach >95%.'
        : 'Manufacturable in a single CHO cell line at GMP scale.',
      624,
      324
    );
  }

  function drawFc() {
    const isEndosome = fcId === 'fcrn_ext' || fcId === 'sweeping';

    // Left panel: Mechanistic Cellular / Endosomal Animation
    drawRoundedBox(ctx, 18, 18, 434, 334, 8, '#FAF9F6', '#E4E4E7', 1.4);

    if (!isEndosome) {
      ctx.fillStyle = '#18181B';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Fc–FcγRIIIa IMMUNE SYNAPSE (NK CELL VS. TARGET)', 32, 38);

      // Left cell: Tumor cell (or Bound T-cell for Fc-Silent!)
      const isSilent = fcId === 'fc_silent';
      const isEnh = fcId === 'fc_enh';
      ctx.fillStyle = isSilent ? '#EFF6FF' : '#FEF2F2';
      ctx.strokeStyle = isSilent ? '#1D4ED8' : '#B91C1C';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(92, 186, 56, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isSilent ? '#1D4ED8' : '#B91C1C';
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(isSilent ? 'KILLER' : 'TUMOR /', 92, 180);
      ctx.fillText(isSilent ? 'T-CELL' : 'CCR8+ TREG', 92, 194);

      // Antibody bound on right side of left cell (facing NK cell)
      ctx.strokeStyle = '#0F766E';
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      // Fab bound to surface
      ctx.beginPath();
      ctx.moveTo(152, 168);
      ctx.lineTo(182, 186);
      ctx.moveTo(152, 204);
      ctx.lineTo(182, 186);
      // Fc stalk pointing right
      ctx.lineTo(234, 186);
      ctx.stroke();

      // Glycan / Mutation tag on Fc stalk
      if (isEnh) {
        drawPill(ctx, 206, 152, 146, 20, '#F0FDFA', '#0F766E', 'Afucosylated / S239D:I332E', '#0F766E', 7.5);
      } else if (isSilent) {
        drawPill(ctx, 206, 152, 152, 20, '#FFFBEB', '#B45309', 'LALA-PG / IgG4 S228P Shield', '#92400E', 7.5);
        // Shield halo around Fc
        ctx.strokeStyle = '#B45309';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(236, 186, 16, -Math.PI * 0.65, Math.PI * 0.65);
        ctx.stroke();
      } else {
        drawPill(ctx, 206, 152, 128, 20, '#EFF6FF', '#BFDBFE', 'WT Core Fucose (1×)', '#1D4ED8', 7.5);
        // Core fucose red dot slightly pushing receptor away
        ctx.fillStyle = '#B45309';
        ctx.beginPath();
        ctx.arc(232, 186, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // NK Cell on right engaging (or bouncing off!) FcγRIIIa
      const nkX = isSilent ? 366 + Math.sin(t * 3) * 14 : isEnh ? 336 : 348 + Math.sin(t * 2) * 5;
      ctx.fillStyle = isEnh ? '#CCFBF1' : '#FFFFFF';
      ctx.strokeStyle = isEnh ? '#0F766E' : '#52525B';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(nkX, 186, 52, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#18181B';
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.fillText('NK CELL', nkX, 182);
      ctx.fillStyle = '#52525B';
      ctx.font = '600 7.5px "JetBrains Mono", monospace';
      ctx.fillText('FcγRIIIa (CD16a)', nkX, 196);

      // FcγRIIIa receptor claw
      ctx.strokeStyle = isEnh ? '#0F766E' : '#71717A';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(nkX - 52, 186);
      ctx.lineTo(nkX - 76, 186);
      ctx.arc(nkX - 84, 186, 8, -0.8, 0.8);
      ctx.stroke();

      if (isEnh) {
        // Intense Perforin/Granzyme ADCC burst flying into tumor/Treg!
        for (let g = 0; g < 8; g++) {
          const gp = (t * 1.4 + g * 0.13) % 1;
          const gx = nkX - 48 - gp * 168;
          const gy = 186 + Math.sin(g * 1.9 + gp * 5) * 28;
          ctx.fillStyle = '#0F766E';
          ctx.beginPath();
          ctx.arc(gx, gy, 3.8, 0, Math.PI * 2);
          ctx.fill();
        }
        drawPill(ctx, 235, 316, 336, 24, '#F0FDFA', '#99F6E4', '10–50× FcγRIIIa LOCK → MASSIVE PERFORIN / GRANZYME ADCC!', '#0F766E', 8);
      } else if (isSilent) {
        ctx.fillStyle = '#B45309';
        ctx.font = '700 13px "JetBrains Mono", monospace';
        ctx.fillText('✕ NO BIND', 274, 214);
        drawPill(ctx, 235, 316, 356, 24, '#FFFBEB', '#FDE68A', 'ZERO FcγR / C1q CROSSLINKING → SPARES T-CELLS & BLOCKS CRS!', '#92400E', 8);
      } else {
        for (let g = 0; g < 3; g++) {
          const gp = (t * 0.8 + g * 0.33) % 1;
          const gx = nkX - 48 - gp * 150;
          const gy = 186 + Math.sin(g * 2) * 14;
          ctx.fillStyle = '#1D4ED8';
          ctx.beginPath();
          ctx.arc(gx, gy, 3, 0, Math.PI * 2);
          ctx.fill();
        }
        drawPill(ctx, 235, 316, 336, 24, '#EFF6FF', '#BFDBFE', '1× BASELINE ADCC · CORE FUCOSE PARTIALLY HINDERS CD16a', '#1D4ED8', 8);
      }
    } else {
      // Endosomal FcRn Recycling (YTE/LS) vs. pH-Dependent Sweeping Antibody!
      const isSweep = fcId === 'sweeping';
      ctx.fillStyle = '#18181B';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(
        isSweep ? 'pH-DEPENDENT SWEEPING ANTIBODY (pH 7.4 → pH 6.0 DROP!)' : 'FcRn ENDOSOMAL SALVAGE (YTE / LS M428L/N434S)',
        32,
        38
      );

      // Top band: Bloodstream (pH 7.4)
      drawRoundedBox(ctx, 32, 54, 406, 68, 6, '#FEF2F2', '#FECACA', 1.2);
      ctx.fillStyle = '#991B1B';
      ctx.font = '700 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('BLOODSTREAM (pH 7.4) · Soluble Antigen Bound Tightly', 44, 70);

      // Middle: Endothelial Sorting Endosome (pH 6.0)
      drawRoundedBox(ctx, 64, 146, 224, 118, 28, '#EFF6FF', '#1D4ED8', 2);
      ctx.fillStyle = '#1D4ED8';
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('SORTING ENDOSOME (pH 6.0)', 176, 168);
      ctx.fillStyle = '#52525B';
      ctx.font = '600 7.5px "JetBrains Mono", monospace';
      ctx.fillText(isSweep ? 'CDR His+ Protonates → Drops Ag!' : 'YTE/LS Binds FcRn 10× Tighter!', 176, 184);

      // Bottom-Right: Lysosome (pH 4.5)
      drawRoundedBox(ctx, 314, 212, 122, 86, 16, '#FFFBEB', '#B45309', 1.8);
      ctx.fillStyle = '#B45309';
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('LYSOSOME', 375, 236);
      ctx.fillStyle = '#92400E';
      ctx.font = '600 7.5px "Inter", sans-serif';
      ctx.fillText(isSweep ? 'Destroys Dropped' : 'Spared by FcRn', 375, 254);
      ctx.fillText(isSweep ? 'Soluble Antigen!' : 'Salvage Cycle', 375, 268);

      // Animated mAb + Antigen cycle loop!
      const p = (t * 0.34) % 1;
      let mx, my, hasAg;
      if (p < 0.3) {
        // Entry from blood (pH 7.4) into endosome (pH 6.0)
        const f = p / 0.3;
        mx = 110;
        my = 88 + f * 124;
        hasAg = true;
      } else if (p < 0.65) {
        // Bound to FcRn along endosomal wall
        const f = (p - 0.3) / 0.35;
        mx = 110 + f * 130;
        my = 212;
        hasAg = !isSweep; // Sweeping antibody DROPS antigen here!
      } else {
        // Recycled back up to blood (pH 7.4)
        const f = (p - 0.65) / 0.35;
        mx = 240;
        my = 212 - f * 124;
        hasAg = !isSweep;
      }

      // Draw mAb chip
      drawPill(ctx, mx, my, 46, 20, '#0F766E', '#115E59', 'mAb', '#FFFFFF', 8);
      if (hasAg) {
        ctx.fillStyle = '#B91C1C';
        ctx.beginPath();
        ctx.arc(mx - 28, my, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 6.5px "JetBrains Mono", monospace';
        ctx.fillText('Ag', mx - 28, my + 2.5);
      }

      // If sweeping, animate the dropped soluble antigen traveling into the lysosome and degrading!
      if (isSweep) {
        const dp = (t * 0.34 + 0.65) % 1;
        const ax = 176 + dp * 194;
        const ay = 214 + dp * 44;
        ctx.fillStyle = '#B91C1C';
        ctx.globalAlpha = 1 - dp * 0.55;
        ctx.beginPath();
        ctx.arc(ax, ay, 6.5 * (1 - dp * 0.4), 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        drawArrow(ctx, 286, 224, 312, 244, '#B91C1C', 1.8);
      }

      // Arrows showing recycle loop
      drawArrow(ctx, 84, 126, 84, 152, '#1D4ED8', 1.6);
      drawArrow(ctx, 266, 152, 266, 126, '#0F766E', 1.8);

      drawPill(
        ctx,
        235,
        326,
        378,
        22,
        '#F0FDFA',
        '#99F6E4',
        isSweep ? '1 mAb DESTROYS 50–1,000× MORE SOLUBLE ANTIGEN CATALYTICALLY!' : '3–4× LONGER HALF-LIFE (~60–90+ DAYS) → QUARTERLY DOSING!',
        '#0F766E',
        7.8
      );
    }

    // Right panel: Live Quantitative Serum PK & Effector / Soluble Antigen Curve
    drawRoundedBox(ctx, 466, 18, 316, 334, 8, '#FFFFFF', '#E4E4E7', 1.4);
    ctx.fillStyle = '#18181B';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(isEndosome ? '90-DAY SERUM PK & SOLUBLE ANTIGEN' : 'DOSE–RESPONSE EFFECTOR PROFILE', 482, 38);

    const gx = 506, gy = 266, gw = 254, gh = 186;
    ctx.strokeStyle = '#71717A';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(gx, gy - gh);
    ctx.lineTo(gx, gy);
    ctx.lineTo(gx + gw, gy);
    ctx.stroke();

    if (!isEndosome) {
      // Sigmoid ADCC killing curves comparing WT IgG1 vs Active Preset
      const drawCurve = (ec50Shift, maxKill, col, dashed) => {
        ctx.save();
        if (dashed) ctx.setLineDash([4, 4]);
        ctx.strokeStyle = col;
        ctx.lineWidth = dashed ? 1.8 : 2.8;
        ctx.beginPath();
        for (let x = 0; x <= gw; x += 3) {
          const logC = (x / gw) * 6 - 3; // -3 to +3
          const yVal = maxKill / (1 + Math.exp(-(logC - ec50Shift) * 2.4));
          const py = gy - yVal * (gh - 12);
          if (x === 0) ctx.moveTo(gx + x, py);
          else ctx.lineTo(gx + x, py);
        }
        ctx.stroke();
        ctx.restore();
      };

      // WT dashed reference
      drawCurve(0.4, 0.58, '#94A3B8', true);
      if (fcId === 'fc_enh') drawCurve(-1.4, 0.96, '#0F766E', false);
      else if (fcId === 'fc_silent') drawCurve(0, 0.02, '#B45309', false);
      else drawCurve(0.4, 0.58, '#1D4ED8', false);

      ctx.fillStyle = '#71717A';
      ctx.font = '600 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Antibody Concentration (Log10 nM)', gx + gw / 2, gy + 18);
      ctx.save();
      ctx.translate(gx - 22, gy - gh / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText('NK-Cell ADCC Lysis (%)', 0, 0);
      ctx.restore();

      drawRoundedBox(ctx, 482, 298, 284, 40, 6, '#FAF9F6', '#E4E4E7', 1);
      ctx.fillStyle = fcId === 'fc_enh' ? '#0F766E' : fcId === 'fc_silent' ? '#B45309' : '#1D4ED8';
      ctx.font = '700 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(
        fcId === 'fc_enh'
          ? 'Teal: 10–50× Left-Shifted EC50 & Higher Max Kill'
          : fcId === 'fc_silent'
          ? 'Amber: Flat 0% ADCC/CDC (Gray Dashed = WT IgG1)'
          : 'Blue: Native IgG1 Baseline Effector Activity',
        624,
        322
      );
    } else {
      // 90-Day PK & Soluble Antigen Curve
      const drawDecay = (hlDays, col, dashed) => {
        ctx.save();
        if (dashed) ctx.setLineDash([4, 4]);
        ctx.strokeStyle = col;
        ctx.lineWidth = dashed ? 1.8 : 2.6;
        ctx.beginPath();
        for (let x = 0; x <= gw; x += 3) {
          const day = (x / gw) * 90;
          const val = Math.exp((-0.693 * day) / hlDays);
          const py = gy - val * (gh - 12);
          if (x === 0) ctx.moveTo(gx + x, py);
          else ctx.lineTo(gx + x, py);
        }
        ctx.stroke();
        ctx.restore();
      };

      // WT 21-day IgG dashed reference
      drawDecay(21, '#94A3B8', true);

      if (fcId === 'fcrn_ext') {
        drawDecay(78, '#1D4ED8', false);
      } else {
        // Sweeping: mAb stays up while Free Soluble Antigen plummets!
        drawDecay(42, '#0F766E', false);
        // Soluble antigen plummeting in crimson
        ctx.strokeStyle = '#B91C1C';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let x = 0; x <= gw; x += 3) {
          const day = (x / gw) * 90;
          const ag = 0.04 + 0.88 * Math.exp(-day / 4.5);
          const py = gy - ag * (gh - 12);
          if (x === 0) ctx.moveTo(gx + x, py);
          else ctx.lineTo(gx + x, py);
        }
        ctx.stroke();
      }

      ctx.fillStyle = '#71717A';
      ctx.font = '600 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Day 0                 Day 45                 Day 90', gx + gw / 2, gy + 18);
      ctx.save();
      ctx.translate(gx - 22, gy - gh / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText('Relative Serum Level', 0, 0);
      ctx.restore();

      drawRoundedBox(ctx, 482, 298, 284, 40, 6, '#FAF9F6', '#E4E4E7', 1);
      ctx.fillStyle = fcId === 'sweeping' ? '#0F766E' : '#1D4ED8';
      ctx.font = '700 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(
        fcId === 'sweeping'
          ? 'Teal: Sweeping mAb · Crimson: Soluble Ag Wiped Out!'
          : 'Blue: YTE/LS (~75–90 d) vs. Dashed WT (~21 d)',
        624,
        322
      );
    }
  }

  function draw(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    t += dt;

    ctx.clearRect(0, 0, SIM_W, SIM_H);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, SIM_W, SIM_H);

    if (topMode === 'pairing') drawPairing();
    else drawFc();

    rafId = requestAnimationFrame(draw);
  }

  rafId = requestAnimationFrame(draw);

  return {
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
    },
  };
}
