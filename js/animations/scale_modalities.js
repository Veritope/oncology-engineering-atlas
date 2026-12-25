// Chapter 3 & Chapter 4 Interactive Engines:
// 1. mountScaleExplorer — Logarithmic 0.5 nm -> 15,000 nm Scale Explorer + Side-by-Side + Membrane-Crossing Physics
// 2. mountModalitiesStudio — Interactive Animated Studio for all 10+ Modern Drug Modalities (including 4-way IL-2 engineering!)
// 3. mountPkPhysicsWidget — Chapter 4 PK Exposure (Cmax/Cmin/Renal Cutoff) & Protease Masking Margin Visualizer

const SCALE_OBJECTS = [
  { id: 'small_mol', name: 'Small-Molecule Pill', nm: 1.0, kda: '~0.45 kDa', crosses: true, color: '#0F766E', note: 'Diffuses freely across the 4.5 nm lipid bilayer and often crosses the blood-brain barrier.' },
  { id: 'glue_protac', name: 'PROTAC / Molecular Glue', nm: 1.5, kda: '~0.85 kDa', crosses: true, color: '#0F766E', note: 'Beyond Rule-of-5 oral chemistry; still slips across membranes to recruit CypA or E3 ligases.' },
  { id: 'helicon', name: 'Stapled Helicon Peptide', nm: 2.8, kda: '~2.5 kDa', crosses: true, color: '#0F766E', note: 'Hydrocarbon-stapled α-helix engineered to cross cell membranes and palm flat PPI targets (β-catenin).' },
  { id: 'kras', name: 'KRAS GTPase Protein', nm: 4.2, kda: '21 kDa', crosses: false, color: '#1D4ED8', note: 'Compact intracellular signaling switch anchored to the inner leaflet of the plasma membrane.' },
  { id: 'bilayer', name: 'Cell Membrane Lipid Bilayer', nm: 4.5, kda: 'Barrier', crosses: false, color: '#B45309', note: 'Hydrophobic fatty-acid barrier (~4.5 nm thick) separating bloodstream/TME from the cytoplasm.' },
  { id: 'p53', name: 'p53 Active Tetramer', nm: 8.5, kda: '175 kDa', crosses: false, color: '#1D4ED8', note: 'Four-subunit nuclear guardian gripping consensus DNA response elements.' },
  { id: 'mab', name: 'IgG mAb / ADC / Masked TCE', nm: 15, kda: '~150 kDa', crosses: false, color: '#B91C1C', note: '3.3× wider than the lipid bilayer—cannot diffuse inside cells; restricted to surface/TME unless endocytosed.' },
  { id: 'ribosome', name: 'Human 80S Ribosome', nm: 25, kda: '4,300 kDa', crosses: false, color: '#475569', note: 'Molecular factory translating mRNA into proteins inside the cytoplasm.' },
  { id: 'lnp', name: 'Adenovirus / LNP-mRNA', nm: 95, kda: '~100 MDa', crosses: false, color: '#4338CA', note: 'Enters cells only via active receptor-mediated endocytosis and endosomal escape.' },
  { id: 'tcell', name: 'Killer CD8+ T-Cell / CAR-T', nm: 10000, kda: 'Living Cell', crosses: false, color: '#1D4ED8', note: '10 µm living effector that crawls through capillary walls and kills tumor cells on contact.' },
  { id: 'cancer_cell', name: 'Human Cancer Cell', nm: 15000, kda: 'Living Cell', crosses: false, color: '#B91C1C', note: '15 µm epithelial tumor cell—15,000× wider than a 1 nm small-molecule inhibitor.' },
];

export function mountScaleExplorer(container) {
  let leftId = 'small_mol';
  let rightId = 'mab';
  let rafId = null;
  let lastTs = performance.now();
  let t = 0;

  const minLog = Math.log10(0.5);
  const maxLog = Math.log10(20000);
  const posPct = (nm) => ((Math.log10(nm) - minLog) / (maxLog - minLog)) * 92 + 4;

  const optsHtml = (selected) =>
    SCALE_OBJECTS.map(
      (o) => `<option value="${o.id}" ${o.id === selected ? 'selected' : ''}>${o.name} (${o.nm >= 1000 ? `${o.nm / 1000} µm` : `${o.nm} nm`})</option>`
    ).join('');

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 3.1 · RELATIVE PHYSICAL SCALE (0.5 nm → 15,000 nm)</div>
          <div class="figure-title">Logarithmic Scale Ruler, Side-by-Side Comparison &amp; Lipid Bilayer Physics</div>
        </div>
        <span class="badge badge-wt" data-sc="ratio">15× Size Ratio</span>
      </div>

      <div class="figure-body">
        <!-- Logarithmic Ruler -->
        <div class="scale-ruler" data-sc="ruler">
          <svg viewBox="0 0 780 74" style="width:100%;height:100%;display:block;" role="img" aria-label="Logarithmic molecular scale ruler from 0.5 nm to 15000 nm">
            <line x1="20" y1="38" x2="760" y2="38" stroke="#A1A1AA" stroke-width="2" />
            ${[1, 10, 100, 1000, 10000]
              .map((tick) => {
                const x = (posPct(tick) / 100) * 780;
                const lbl = tick >= 1000 ? `${tick / 1000} µm` : `${tick} nm`;
                return `<line x1="${x}" y1="32" x2="${x}" y2="44" stroke="#71717A" stroke-width="1.5" />
                        <text x="${x}" y="60" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#71717A">${lbl}</text>`;
              })
              .join('')}
            ${SCALE_OBJECTS.map((o, idx) => {
              const x = (posPct(o.nm) / 100) * 780;
              const yOff = idx % 2 === 0 ? 18 : 26;
              return `<g data-sc-dot="${o.id}" style="cursor:pointer;">
                <title>${o.name}: ${o.nm} nm</title>
                <circle cx="${x}" cy="38" r="5.5" fill="${o.color}" stroke="#FFFFFF" stroke-width="1.6" />
                ${idx === 0 || idx === 2 || idx === 4 || idx === 6 || idx === 8 || idx === 10 ? `<text x="${x}" y="${yOff}" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="600" fill="#18181B">${o.name.split(' ')[0]}</text>` : ''}
              </g>`;
            }).join('')}
          </svg>
        </div>

        <div class="scale-compare-grid">
          <div>
            <label class="meta-label" for="sc-left">Compare Object A</label>
            <select id="sc-left" class="scale-select" data-sc="left">${optsHtml(leftId)}</select>
          </div>
          <div>
            <label class="meta-label" for="sc-right">Compare Object B</label>
            <select id="sc-right" class="scale-select" data-sc="right">${optsHtml(rightId)}</select>
          </div>
        </div>

        <div class="canvas-stage" style="border:1px solid var(--hairline);">
          <canvas data-sc="canvas" width="780" height="270" aria-label="Side-by-side scale and membrane crossing physics"></canvas>
        </div>
      </div>

      <div class="figure-caption" data-sc="caption"></div>
    </div>
  `;

  const canvas = container.querySelector('[data-sc="canvas"]');
  const ctx = canvas.getContext('2d');
  const ratioEl = container.querySelector('[data-sc="ratio"]');
  const captionEl = container.querySelector('[data-sc="caption"]');
  const leftSel = container.querySelector('[data-sc="left"]');
  const rightSel = container.querySelector('[data-sc="right"]');

  const SIM_W = 780;
  const SIM_H = 270;
  const stageEl = canvas.parentElement;
  let mobileFit = false;
  let panBar = null;
  let fitBtn = null;

  if (stageEl && stageEl.parentElement) {
    panBar = document.createElement('div');
    panBar.hidden = true;
    panBar.style.cssText =
      'display:none;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;padding:4px 8px;background:var(--paper);border:1px solid var(--hairline);border-radius:6px;font-family:var(--font-mono);font-size:0.66rem;color:var(--ink-muted);';
    panBar.innerHTML =
      '<span>↔ Swipe scale comparison</span><button type="button" class="ctrl-btn" style="padding:2px 8px;font-size:0.66rem;">Fit Screen</button>';
    fitBtn = panBar.querySelector('button');
    stageEl.parentElement.insertBefore(panBar, stageEl);
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = stageEl.getBoundingClientRect();
    if (rect.width < 20) return;
    const isPinned = Boolean(container.closest('.is-mobile-pinned'));
    const availW = Math.max(240, Math.round(rect.width));
    const isNarrow = availW < 540;

    let cssW = availW;
    let cssH = Math.round(cssW * (SIM_H / SIM_W));
    if (isPinned) {
      cssH = Math.min(185, Math.max(135, cssH));
      stageEl.style.overflowX = 'hidden';
      stageEl.style.touchAction = '';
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
        stageEl.style.overflowX = 'hidden';
        stageEl.style.touchAction = '';
        canvas.style.width = '100%';
        canvas.style.maxWidth = '100%';
      } else {
        cssW = Math.min(SIM_W, Math.max(availW, 560));
        cssH = Math.round(cssW * (SIM_H / SIM_W));
        stageEl.style.overflowX = 'auto';
        stageEl.style.webkitOverflowScrolling = 'touch';
        stageEl.style.touchAction = 'pan-x pan-y';
        canvas.style.maxWidth = 'none';
        canvas.style.width = `${cssW}px`;
      }
    } else {
      stageEl.style.overflowX = '';
      stageEl.style.touchAction = '';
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
    const scale = Math.min(canvas.width / SIM_W, canvas.height / SIM_H);
    const ox = (canvas.width - SIM_W * scale) / 2;
    const oy = (canvas.height - SIM_H * scale) / 2;
    ctx.setTransform(scale, 0, 0, scale, ox, oy);
  }
  fitBtn?.addEventListener('click', () => {
    mobileFit = !mobileFit;
    resize();
  });
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(stageEl);
  ro.observe(container);

  function updateMeta() {
    const A = SCALE_OBJECTS.find((o) => o.id === leftId);
    const B = SCALE_OBJECTS.find((o) => o.id === rightId);
    const big = Math.max(A.nm, B.nm);
    const small = Math.min(A.nm, B.nm);
    const ratio = big / small;
    ratioEl.textContent = `${ratio >= 100 ? Math.round(ratio).toLocaleString() : ratio.toFixed(1)}× Size Ratio`;
    captionEl.innerHTML = `<strong>${A.name} (${A.nm} nm):</strong> ${A.note} <br /><strong>${B.name} (${B.nm} nm):</strong> ${B.note}`;
  }

  leftSel.addEventListener('change', () => {
    leftId = leftSel.value;
    updateMeta();
  });
  rightSel.addEventListener('change', () => {
    rightId = rightSel.value;
    updateMeta();
  });
  container.querySelectorAll('[data-sc-dot]').forEach((g) => {
    g.addEventListener('click', () => {
      rightId = g.dataset.scDot;
      rightSel.value = rightId;
      updateMeta();
    });
  });

  updateMeta();

  function draw(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    t += dt;

    const A = SCALE_OBJECTS.find((o) => o.id === leftId);
    const B = SCALE_OBJECTS.find((o) => o.id === rightId);

    ctx.clearRect(0, 0, SIM_W, SIM_H);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, SIM_W, SIM_H);

    // Left half: True Relative Scale Comparison (x: 0..375)
    ctx.fillStyle = '#FAF9F6';
    ctx.fillRect(0, 0, 385, SIM_H);
    ctx.strokeStyle = '#E4E4E7';
    ctx.beginPath();
    ctx.moveTo(385, 0);
    ctx.lineTo(385, SIM_H);
    ctx.stroke();

    ctx.fillStyle = '#71717A';
    ctx.font = '600 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('SIDE-BY-SIDE RELATIVE DIAMETER', 16, 22);

    const maxNm = Math.max(A.nm, B.nm);
    const maxR = 68;
    const rA = Math.max(4, (A.nm / maxNm) * maxR);
    const rB = Math.max(4, (B.nm / maxNm) * maxR);

    // Draw A
    ctx.beginPath();
    ctx.arc(110, 134, rA, 0, Math.PI * 2);
    ctx.fillStyle = A.color + '22';
    ctx.strokeStyle = A.color;
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#18181B';
    ctx.font = '600 11px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(A.name, 110, 228);
    ctx.fillStyle = '#52525B';
    ctx.font = '500 10px "JetBrains Mono", monospace';
    ctx.fillText(`${A.nm >= 1000 ? `${A.nm / 1000} µm` : `${A.nm} nm`} · ${A.kda}`, 110, 244);

    // Draw B
    ctx.beginPath();
    ctx.arc(282, 134, rB, 0, Math.PI * 2);
    ctx.fillStyle = B.color + '22';
    ctx.strokeStyle = B.color;
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#18181B';
    ctx.font = '600 11px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(B.name, 282, 228);
    ctx.fillStyle = '#52525B';
    ctx.font = '500 10px "JetBrains Mono", monospace';
    ctx.fillText(`${B.nm >= 1000 ? `${B.nm / 1000} µm` : `${B.nm} nm`} · ${B.kda}`, 282, 244);

    // Right half: Live 4.5 nm Lipid Bilayer Membrane-Crossing Physics (x: 385..780)
    ctx.fillStyle = '#71717A';
    ctx.font = '600 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('4.5 nm LIPID BILAYER CROSSING PHYSICS', 404, 22);

    const memX = 576;
    const memW = 24;
    // Zones
    ctx.fillStyle = '#EFF6FF';
    ctx.fillRect(398, 36, memX - 398, 214);
    ctx.fillStyle = '#FAF9F6';
    ctx.fillRect(memX + memW, 36, 766 - (memX + memW), 214);

    ctx.fillStyle = '#1D4ED8';
    ctx.font = '600 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('OUTSIDE CELL (TME)', 486, 52);
    ctx.fillStyle = '#52525B';
    ctx.fillText('CYTOPLASM (INSIDE)', 682, 52);

    // Lipid bilayer heads & tails
    ctx.fillStyle = '#FEF3C7';
    ctx.fillRect(memX, 36, memW, 214);
    for (let y = 44; y <= 242; y += 11) {
      ctx.fillStyle = '#D97706';
      ctx.beginPath();
      ctx.arc(memX + 3, y, 3, 0, Math.PI * 2);
      ctx.arc(memX + memW - 3, y, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(memX + 6, y);
      ctx.lineTo(memX + memW - 6, y);
      ctx.stroke();
    }
    ctx.fillStyle = '#92400E';
    ctx.font = '700 8px "JetBrains Mono", monospace';
    ctx.fillText('4.5 nm', memX + memW / 2, 261);

    // 1. Small molecule (1 nm) smoothly diffusing across membrane
    const smProg = (t * 0.36) % 1;
    const smX = 420 + smProg * 310;
    const smY = 92 + Math.sin(t * 4) * 4;
    ctx.beginPath();
    ctx.arc(smX, smY, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#0F766E';
    ctx.fill();
    ctx.fillStyle = '#0F766E';
    ctx.font = '600 9px "Inter", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('1 nm Pill ✓ crosses', 406, 76);

    // 2. Stapled Helicon (2.8 nm) crossing membrane
    const helProg = ((t * 0.28) + 0.45) % 1;
    const helX = 420 + helProg * 310;
    const helY = 148 + Math.cos(t * 3.5) * 4;
    ctx.save();
    ctx.strokeStyle = '#0F766E';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = -8; i <= 8; i += 2) {
      const px = helX + i;
      const py = helY + Math.sin(i * 0.7) * 4.5;
      if (i === -8) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#0F766E';
    ctx.font = '600 9px "Inter", sans-serif';
    ctx.fillText('2.8 nm Helicon ✓ crosses', 406, 132);

    // 3. IgG mAb (15 nm) bouncing off lipid bilayer!
    const bounce = Math.abs(Math.sin(t * 1.9));
    const mabX = 445 + (1 - bounce) * 98;
    const mabY = 208;
    ctx.save();
    ctx.strokeStyle = '#B91C1C';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    // Y-shaped IgG antibody
    ctx.moveTo(mabX - 18, mabY);
    ctx.lineTo(mabX + 2, mabY);
    ctx.lineTo(mabX + 18, mabY - 14);
    ctx.moveTo(mabX + 2, mabY);
    ctx.lineTo(mabX + 18, mabY + 14);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#B91C1C';
    ctx.font = '600 9px "Inter", sans-serif';
    ctx.fillText('15 nm IgG mAb ✕ blocked!', 406, 186);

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
// Part B: All 10+ Modern Drug Modalities Interactive Studio
// ============================================================================

const MODALITY_DEMOS = [
  { id: 'small_mol', label: '1. Small Molecule', badge: '~1 nm · Oral Pocket Pill', desc: 'Diffuses through cell and nuclear membranes to occupy deep ATP or allosteric pockets (e.g., osimertinib, dabogratinib, vorasidenib).' },
  { id: 'glue', label: '2. Molecular Glue (CypA)', badge: '~1.5 nm · Tri-Complex', desc: 'Daraxonrasib (RASONQUE) first binds abundant cyclophilin A (CypA), creating a composite clamp that locks active GTP-bound RAS(ON) and blocks RAF.' },
  { id: 'protac', label: '3. PROTAC Degrader', badge: '~1.6 nm · E3 Ubiquitin', desc: 'Heterobifunctional molecule linking a target protein to an E3 ubiquitin ligase (CRBN/VHL), tagging the target for catalytic 26S proteasome destruction.' },
  { id: 'helicon', label: '4. Stapled Helicon', badge: '~2.8 nm · Flat PPIs', desc: 'Hydrocarbon-stapled peptide (e.g., Parabilis zolucatetide) crosses membranes to grip broad, flat intracellular protein-protein interfaces like β-catenin:TCF.' },
  { id: 'mab', label: '5. Monoclonal Antibody', badge: '~15 nm · Surface/TME', desc: 'High-affinity IgG operating outside the cell to block receptor dimerization (trastuzumab) or checkpoint handshakes (pembrolizumab).' },
  { id: 'trap', label: '6. Bifunctional Trap / Bispecific', badge: '~16 nm · Dual Action', desc: 'Anchors onto tumor surface markers (EGFR) while sponging stromal TGF-β (ficerafusp), or blocks PD-1 and VEGF simultaneously (ivonescimab).' },
  { id: 'adc', label: '7. Bystander ADC', badge: '~15 nm · Guided Missile', desc: 'Binds HER2/TROP2, internalizes to lysosome, cleaves linker, and releases membrane-permeable TOP1i payload that kills neighboring antigen-low cells (Enhertu).' },
  { id: 'radio', label: '8. Radiopharma (α vs β)', badge: 'Ac-225 α vs Lu-177 β', desc: 'Delivers localized ionizing radiation without T-cells. Compare high-LET short-range alpha particles (mAb CONV01-α) vs longer-range beta emitters (small-ligand Pluvicto).' },
  { id: 'il2', label: '9. Engineered IL-2 (4-Way)', badge: 'αβγ vs βγ vs Caged vs αβ', desc: 'Compare Native IL-2 (CLS tox), NKTR-214 (blood PEG hydrolysis → Treg/CLS), WTX-124 (protease cage → TME only), and STK-012 (αβ-biased → CD25+ CD8+ killers, spares NK!).' },
  { id: 'tce', label: '10. Masked TCE', badge: 'Protease Cap + CD3/CD28', desc: 'Stays sterically masked in healthy blood, unmasks via tumor proteases in the TME to handcuff CD3+ T-cells onto tumor surface antigens (bypasses MHC-I).' },
  { id: 'cart', label: '11. CAR-T Cell', badge: '10 µm · Living Drug', desc: 'Engineered T-cells equipped with synthetic scFv + CD28/4-1BB + CD3ζ receptors recognize intact surface proteins without MHC-I and multiply 1,000×.' },
  { id: 'tcrt', label: '12. TCR-T Cell', badge: '10 µm · Intracellular pMHC', desc: 'Uses an engineered TCR to read clean intracellular cancer-testis peptides (such as PRAME) presented on HLA/MHC-I—sparing normal surface organs.' },
  { id: 'gene', label: '13. LNP-mRNA / Viral', badge: '~95 nm · Genetic Payload', desc: 'Lipid nanoparticles or viral vectors enter via endocytosis, escape endosomes, and harness host ribosomes to express therapeutic antigens or proteins.' },
];

export function mountModalitiesStudio(container) {
  let activeId = 'glue';
  let il2Variant = 'stk012'; // 'native' | 'nktr214' | 'wtx124' | 'stk012'
  let radioVariant = 'alpha_mab'; // 'alpha_mab' | 'beta_small'
  let rafId = null;
  let lastTs = performance.now();
  let t = 0;

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 3.2 · ALL 10+ MODERN ONCOLOGY MODALITIES</div>
          <div class="figure-title" data-mod="title">Interactive Molecular Mechanism Studio</div>
        </div>
        <span class="badge badge-rx" data-mod="badge">~1.5 nm · Tri-Complex</span>
      </div>

      <div class="figure-controls ctrl-strip-scroll" data-mod="tabs">
        ${MODALITY_DEMOS.map(
          (m) => `<button type="button" class="ctrl-btn ${m.id === activeId ? 'active-rx' : ''}" data-mod-id="${m.id}">${m.label}</button>`
        ).join('')}
      </div>

      <div class="figure-controls ctrl-strip-scroll" data-mod="subbar" style="display:none;background:#FDFCFA;"></div>

      <div class="figure-body">
        <div class="canvas-stage" style="border:1px solid var(--hairline);">
          <canvas data-mod="canvas" width="780" height="320" aria-label="Animated drug modality mechanism studio"></canvas>
        </div>
      </div>

      <div class="figure-caption" data-mod="caption"></div>
    </div>
  `;

  const canvas = container.querySelector('[data-mod="canvas"]');
  const ctx = canvas.getContext('2d');
  const titleEl = container.querySelector('[data-mod="title"]');
  const badgeEl = container.querySelector('[data-mod="badge"]');
  const subbarEl = container.querySelector('[data-mod="subbar"]');
  const captionEl = container.querySelector('[data-mod="caption"]');

  const SIM_W = 780;
  const SIM_H = 320;
  const stageEl = canvas.parentElement;
  let mobileFit = false;
  let panBar = null;
  let fitBtn = null;

  if (stageEl && stageEl.parentElement) {
    panBar = document.createElement('div');
    panBar.hidden = true;
    panBar.style.cssText =
      'display:none;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;padding:4px 8px;background:var(--paper);border:1px solid var(--hairline);border-radius:6px;font-family:var(--font-mono);font-size:0.66rem;color:var(--ink-muted);';
    panBar.innerHTML =
      '<span>↔ Swipe modality studio</span><button type="button" class="ctrl-btn" style="padding:2px 8px;font-size:0.66rem;">Fit Screen</button>';
    fitBtn = panBar.querySelector('button');
    stageEl.parentElement.insertBefore(panBar, stageEl);
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = stageEl.getBoundingClientRect();
    if (rect.width < 20) return;
    const isPinned = Boolean(container.closest('.is-mobile-pinned'));
    const availW = Math.max(240, Math.round(rect.width));
    const isNarrow = availW < 540;

    let cssW = availW;
    let cssH = Math.round(cssW * (SIM_H / SIM_W));
    if (isPinned) {
      cssH = Math.min(195, Math.max(145, cssH));
      stageEl.style.overflowX = 'hidden';
      stageEl.style.touchAction = '';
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
        stageEl.style.overflowX = 'hidden';
        stageEl.style.touchAction = '';
        canvas.style.width = '100%';
        canvas.style.maxWidth = '100%';
      } else {
        cssW = Math.min(SIM_W, Math.max(availW, 560));
        cssH = Math.round(cssW * (SIM_H / SIM_W));
        stageEl.style.overflowX = 'auto';
        stageEl.style.webkitOverflowScrolling = 'touch';
        stageEl.style.touchAction = 'pan-x pan-y';
        canvas.style.maxWidth = 'none';
        canvas.style.width = `${cssW}px`;
      }
    } else {
      stageEl.style.overflowX = '';
      stageEl.style.touchAction = '';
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
    const scale = Math.min(canvas.width / SIM_W, canvas.height / SIM_H);
    const ox = (canvas.width - SIM_W * scale) / 2;
    const oy = (canvas.height - SIM_H * scale) / 2;
    ctx.setTransform(scale, 0, 0, scale, ox, oy);
  }
  fitBtn?.addEventListener('click', () => {
    mobileFit = !mobileFit;
    resize();
  });
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(stageEl);
  ro.observe(container);

  function renderSubbar() {
    const meta = MODALITY_DEMOS.find((m) => m.id === activeId);
    titleEl.textContent = meta.label;
    badgeEl.textContent = meta.badge;
    captionEl.innerHTML = `<strong>Mechanism:</strong> ${meta.desc}`;

    if (activeId === 'il2') {
      subbarEl.style.display = 'flex';
      subbarEl.innerHTML = `
        <span class="tme-group-label" style="min-width:auto;">Compare IL-2 Generation:</span>
        <button type="button" class="ctrl-btn ${il2Variant === 'native' ? 'active-mut' : ''}" data-il2="native">Native IL-2 (Proleukin · CLS Tox)</button>
        <button type="button" class="ctrl-btn ${il2Variant === 'nktr214' ? 'active-brake' : ''}" data-il2="nktr214">NKTR-214 (PEG Blood Hydrolysis)</button>
        <button type="button" class="ctrl-btn ${il2Variant === 'wtx124' ? 'active-rx' : ''}" data-il2="wtx124">WTX-124 (Protease Cage)</button>
        <button type="button" class="ctrl-btn ${il2Variant === 'stk012' ? 'active-rx' : ''}" data-il2="stk012">STK-012 (αβ-Biased · Spares NK)</button>
      `;
      subbarEl.querySelectorAll('[data-il2]').forEach((b) =>
        b.addEventListener('click', () => {
          il2Variant = b.dataset.il2;
          renderSubbar();
        })
      );
    } else if (activeId === 'radio') {
      subbarEl.style.display = 'flex';
      subbarEl.innerHTML = `
        <span class="tme-group-label" style="min-width:auto;">Compare Carrier &amp; Isotope:</span>
        <button type="button" class="ctrl-btn ${radioVariant === 'alpha_mab' ? 'active-rx' : ''}" data-rad="alpha_mab">Full mAb + Actinium-225 (α · CONV01-α)</button>
        <button type="button" class="ctrl-btn ${radioVariant === 'beta_small' ? 'active-brake' : ''}" data-rad="beta_small">Small Ligand + Lutetium-177 (β · Pluvicto)</button>
      `;
      subbarEl.querySelectorAll('[data-rad]').forEach((b) =>
        b.addEventListener('click', () => {
          radioVariant = b.dataset.rad;
          renderSubbar();
        })
      );
    } else {
      subbarEl.style.display = 'none';
      subbarEl.innerHTML = '';
    }
  }

  container.querySelectorAll('[data-mod-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeId = btn.dataset.modId;
      t = 0;
      container.querySelectorAll('[data-mod-id]').forEach((b) => b.classList.toggle('active-rx', b === btn));
      renderSubbar();
    });
  });

  renderSubbar();

  function drawPill(x, y, w, h, fill, stroke, text, textColor = '#18181B') {
    ctx.beginPath();
    ctx.roundRect(x - w / 2, y - h / 2, w, h, h / 2);
    ctx.fillStyle = fill;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();
    if (text) {
      ctx.fillStyle = textColor;
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(text, x, y + 4);
    }
  }

  function drawMembrane(x) {
    ctx.fillStyle = '#FEF3C7';
    ctx.fillRect(x - 9, 26, 18, SIM_H - 52);
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x - 9, 26, 18, SIM_H - 52);
    ctx.save();
    ctx.translate(x, SIM_H / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = '#92400E';
    ctx.font = '600 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('PLASMA MEMBRANE (4.5 nm)', 0, 3);
    ctx.restore();
  }

  function drawScene(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    t += dt;
    const cyc = (Math.sin(t * 1.4 - Math.PI / 2) + 1) / 2; // smooth 0..1

    ctx.clearRect(0, 0, SIM_W, SIM_H);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, SIM_W, SIM_H);

    if (activeId === 'small_mol') {
      drawMembrane(220);
      // Kinase with deep ATP pocket
      ctx.fillStyle = '#FEE2E2';
      ctx.strokeStyle = '#B91C1C';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(540, 165, 76, 0.35, Math.PI * 2 - 0.35);
      ctx.lineTo(506, 165);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#991B1B';
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('MUTANT KINASE', 552, 130);
      ctx.fillText('(Deep ATP Pocket)', 552, 210);

      // Pill flying through membrane straight into cleft
      const px = 70 + cyc * 452;
      drawPill(px, 165, 58, 22, '#CCFBF1', '#0F766E', 'PILL', '#0F766E');

      // ATP blocked outside pocket
      const atpX = 670 + cyc * 32;
      drawPill(atpX, 165, 62, 24, '#F3F1EB', '#A1A1AA', 'ATP ✕', '#71717A');
      ctx.fillStyle = '#0F766E';
      ctx.font = '600 11px "Inter", sans-serif';
      ctx.fillText(cyc > 0.78 ? 'Pocket occupied → ATP displaced → Signaling OFF' : '1 nm oral pill diffusing across lipid bilayer…', 530, 278);
    } else if (activeId === 'glue') {
      // Smooth billiard-ball RAS(ON)-GTP on right, CypA on top-left, daraxonrasib in middle
      const clamp = Math.min(1, Math.max(0, (cyc - 0.15) / 0.7));
      // Smooth KRAS(ON)
      ctx.beginPath();
      ctx.arc(520, 175, 64, 0, Math.PI * 2);
      ctx.fillStyle = '#FEE2E2';
      ctx.strokeStyle = '#B91C1C';
      ctx.lineWidth = 2.5;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#991B1B';
      ctx.font = '700 13px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('KRAS (ON)', 520, 170);
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillText('GTP-bound · Smooth', 520, 188);
      drawPill(520, 114, 48, 20, '#FEF3C7', '#B45309', 'GTP', '#92400E');

      // RAF effector pushed away as tri-complex clamps
      const rafX = 660 + clamp * 52;
      drawPill(rafX, 175, 86, 44, '#F3F1EB', '#71717A', clamp > 0.6 ? 'RAF BLOCKED' : 'RAF BINDING', '#52525B');

      // Abundant Cyclophilin A (CypA) + Daraxonrasib moving in to clamp KRAS
      const cypX = 185 + clamp * 208;
      const cypY = 175;
      ctx.beginPath();
      ctx.arc(cypX, cypY, 54, 0, Math.PI * 2);
      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 2.2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1E3A8A';
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillText('Cyclophilin A', cypX, cypY - 4);
      ctx.font = '500 9.5px "Inter", sans-serif';
      ctx.fillText('(Helper Protein)', cypX, cypY + 12);

      // Daraxonrasib molecular glue sitting at the interface!
      const glueX = cypX + 54 + (1 - clamp) * 20;
      drawPill(glueX, 175, 84, 24, '#CCFBF1', '#0F766E', 'DARAXONRASIB', '#0F766E');

      ctx.fillStyle = '#0F766E';
      ctx.font = '600 11.5px "Inter", sans-serif';
      ctx.fillText(
        clamp > 0.72
          ? 'Tri-Complex (CypA · Daraxonrasib · RAS-ON) sterically blocks RAF effector binding!'
          : 'Step 1: Oral glue recruits abundant intracellular CypA to form a composite binding surface…',
        390,
        290
      );
    } else if (activeId === 'protac') {
      const link = Math.min(1, Math.max(0, (cyc - 0.1) / 0.55));
      const degrade = Math.max(0, (cyc - 0.65) / 0.35);

      // E3 Ligase (left)
      drawPill(175, 165, 130, 74, '#DBEAFE', '#1D4ED8', 'E3 LIGASE (CRBN)', '#1E3A8A');
      // Target POI (middle-right, fades on degradation)
      ctx.save();
      ctx.globalAlpha = 1 - degrade * 0.75;
      drawPill(435 - link * 60, 165, 128, 74, '#FEE2E2', '#B91C1C', 'ONCOPROTEIN', '#991B1B');
      ctx.restore();

      // PROTAC dumbbell bridging E3 and POI
      const bx1 = 242;
      const bx2 = 370 - link * 60;
      ctx.strokeStyle = '#0F766E';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(bx1, 165);
      ctx.lineTo(bx2, 165);
      ctx.stroke();
      ctx.fillStyle = '#0F766E';
      ctx.beginPath();
      ctx.arc(bx1, 165, 8, 0, Math.PI * 2);
      ctx.arc(bx2, 165, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('PROTAC', (bx1 + bx2) / 2, 146);

      // Ubiquitin chain sprouting once bridged
      if (link > 0.7) {
        for (let u = 0; u < 4; u++) {
          ctx.beginPath();
          ctx.arc(375 + u * 16, 108 - u * 8, 9, 0, Math.PI * 2);
          ctx.fillStyle = '#FEF3C7';
          ctx.strokeStyle = '#B45309';
          ctx.lineWidth = 1.6;
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#92400E';
          ctx.font = '700 7.5px "JetBrains Mono", monospace';
          ctx.fillText('Ub', 375 + u * 16, 111 - u * 8);
        }
      }

      // 26S Proteasome (far right)
      drawPill(650, 165, 148, 86, '#F0FDFA', '#0F766E', '26S PROTEASOME', '#0F766E');
      ctx.fillStyle = '#52525B';
      ctx.font = '600 11px "Inter", sans-serif';
      ctx.fillText(
        degrade > 0.2
          ? 'Poly-ubiquitinated target shredded into peptides → PROTAC recycles catalytically!'
          : 'PROTAC pulls E3 ligase onto target protein to attach a ubiquitin chain…',
        390,
        286
      );
    } else if (activeId === 'helicon') {
      drawMembrane(195);
      // Flat β-catenin armadillo surface
      ctx.fillStyle = '#FEE2E2';
      ctx.strokeStyle = '#B91C1C';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(450, 86, 210, 68, 22);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#991B1B';
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('β-CATENIN (Flat PPI Surface)', 555, 124);

      // TCF transcription factor pushed away
      const tcfY = 200 + cyc * 45;
      drawPill(555, tcfY, 170, 42, '#F3F1EB', '#71717A', cyc > 0.65 ? 'TCF DISPLACED ✕' : 'TCF / LEF', '#52525B');

      // Hydrocarbon-stapled Helicon flying across membrane to palm the flat bottom groove
      const hx = 92 + cyc * 462;
      const hy = 166;
      ctx.save();
      ctx.strokeStyle = '#0F766E';
      ctx.lineWidth = 4;
      ctx.beginPath();
      for (let i = -38; i <= 38; i += 4) {
        const py = hy + Math.sin(i * 0.28) * 7;
        if (i === -38) ctx.moveTo(hx + i, py);
        else ctx.lineTo(hx + i, py);
      }
      ctx.stroke();
      // Hydrocarbon staple arch
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(hx, hy - 8, 20, Math.PI, 0);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#0F766E';
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillText('STAPLED HELICON (Zolucatetide)', hx, hy + 24);
    } else if (activeId === 'mab' || activeId === 'trap') {
      drawMembrane(470);
      // Surface RTK receptor (EGFR / HER2)
      ctx.fillStyle = '#FEE2E2';
      ctx.strokeStyle = '#B91C1C';
      ctx.lineWidth = 2.5;
      ctx.fillRect(390, 130, 145, 22);
      ctx.strokeRect(390, 130, 145, 22);
      ctx.fillRect(390, 182, 145, 22);
      ctx.strokeRect(390, 182, 145, 22);
      ctx.fillStyle = '#991B1B';
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(activeId === 'trap' ? 'EGFR ANCHOR' : 'SURFACE RECEPTOR', 425, 118);

      // Y-shaped mAb / Trap docking outside membrane
      const ax = 210 + cyc * 140;
      ctx.strokeStyle = '#0F766E';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ax - 35, 165);
      ctx.lineTo(ax + 6, 165);
      ctx.lineTo(ax + 38, 141);
      ctx.moveTo(ax + 6, 165);
      ctx.lineTo(ax + 38, 193);
      ctx.stroke();

      if (activeId === 'trap') {
        // TGF-beta sponge tail on Fc end
        ctx.beginPath();
        ctx.arc(ax - 55, 165, 24, 0, Math.PI * 2);
        ctx.fillStyle = '#CCFBF1';
        ctx.strokeStyle = '#0F766E';
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0F766E';
        ctx.font = '700 9px "JetBrains Mono", monospace';
        ctx.fillText('TGF-β', ax - 55, 163);
        ctx.fillText('TRAP', ax - 55, 174);
        // Floating TGF-beta ligands pulled into sponge
        for (let k = 0; k < 4; k++) {
          const ang = k * 1.5 + t * 1.5;
          const d = 56 - cyc * 24;
          ctx.beginPath();
          ctx.arc(ax - 55 + Math.cos(ang) * d, 165 + Math.sin(ang) * d, 5.5, 0, Math.PI * 2);
          ctx.fillStyle = '#B45309';
          ctx.fill();
        }
      }
      ctx.fillStyle = '#52525B';
      ctx.font = '600 11px "Inter", sans-serif';
      ctx.fillText(
        activeId === 'trap'
          ? 'Tumor-anchored EGFR×TGF-β trap (ficerafusp) locally sponges stromal TGF-β without systemic bleeding.'
          : '15 nm mAb operates strictly outside the plasma membrane—blocking receptor dimerization or PD-1.',
        390,
        292
      );
    } else if (activeId === 'adc') {
      // Two adjacent cancer cells: Left = Antigen-High (HER2+), Right = Antigen-Low neighbor!
      ctx.beginPath();
      ctx.arc(250, 165, 92, 0, Math.PI * 2);
      ctx.fillStyle = '#FEE2E2';
      ctx.strokeStyle = '#B91C1C';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#991B1B';
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('HER2+ TUMOR CELL', 250, 96);

      ctx.beginPath();
      ctx.arc(535, 165, 92, 0, Math.PI * 2);
      ctx.fillStyle = cyc > 0.68 ? '#F0FDFA' : '#FEF2F2';
      ctx.strokeStyle = cyc > 0.68 ? '#0F766E' : '#B91C1C';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#18181B';
      ctx.fillText('HER2-LOW NEIGHBOR', 535, 96);

      // ADC docking & internalizing in left cell -> lysosome cleavage -> permeable DXd payload crosses to right cell!
      const adcX = 90 + Math.min(1, cyc * 2) * 140;
      if (cyc < 0.55) {
        drawPill(adcX, 165, 86, 26, '#DBEAFE', '#1D4ED8', 'ADC + DXd', '#1E3A8A');
      } else {
        // Lysosome cleaved -> 6 tiny DXd payloads diffusing into BOTH cells!
        const spread = (cyc - 0.55) / 0.45;
        for (let p = 0; p < 6; p++) {
          const px = 250 + spread * (p < 3 ? 285 : -30 + p * 22);
          const py = 140 + (p % 3) * 26;
          ctx.beginPath();
          ctx.arc(px, py, 6, 0, Math.PI * 2);
          ctx.fillStyle = '#0F766E';
          ctx.fill();
        }
      }
      ctx.fillStyle = '#0F766E';
      ctx.font = '600 11px "Inter", sans-serif';
      ctx.fillText(
        cyc > 0.55
          ? 'Cleavable linker releases membrane-permeable TOP1i payload → Bystander killing of HER2-low neighbor!'
          : 'Step 1: ADC binds surface antigen (HER2) and internalizes into the lysosome…',
        390,
        292
      );
    } else if (activeId === 'radio') {
      const isAlpha = radioVariant === 'alpha_mab';
      // Organ row at left: Salivary/Kidney vs Bone Marrow vs Tumor Cluster
      drawPill(135, 96, 175, 48, isAlpha ? '#F0FDFA' : '#FEE2E2', isAlpha ? '#0F766E' : '#B91C1C', isAlpha ? 'Salivary / Kidney ✓ SPARED' : 'Salivary / Kidney ⚠ HIT', isAlpha ? '#0F766E' : '#991B1B');
      drawPill(135, 200, 175, 48, isAlpha ? '#FEF3C7' : '#F3F1EB', isAlpha ? '#B45309' : '#71717A', isAlpha ? 'Bone Marrow (Split Dose)' : 'Bone Marrow (Lower)', isAlpha ? '#92400E' : '#52525B');

      // Tumor nest at right
      ctx.beginPath();
      ctx.arc(540, 152, 86, 0, Math.PI * 2);
      ctx.fillStyle = '#FEE2E2';
      ctx.strokeStyle = '#B91C1C';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#991B1B';
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('PSMA+ TUMOR NEST', 540, 88);

      // Radiation tracks
      const rayCount = isAlpha ? 5 : 14;
      const rayLen = isAlpha ? 44 : 112;
      for (let i = 0; i < rayCount; i++) {
        const a = (i / rayCount) * Math.PI * 2 + t * 0.4;
        const pulse = ((t * 1.4 + i * 0.2) % 1) * rayLen;
        ctx.beginPath();
        ctx.moveTo(540, 152);
        ctx.lineTo(540 + Math.cos(a) * pulse, 152 + Math.sin(a) * pulse);
        ctx.strokeStyle = isAlpha ? '#0F766E' : '#B45309';
        ctx.lineWidth = isAlpha ? 4.2 : 1.5;
        ctx.stroke();
      }
      ctx.fillStyle = '#18181B';
      ctx.font = '600 11px "Inter", sans-serif';
      ctx.fillText(
        isAlpha
          ? 'Ac-225 α-particles: ultra-short 2–3 cell track shatters dsDNA cleanly; full mAb spares salivary glands & kidneys.'
          : 'Lu-177 β-electrons: millimeter crossfire track; small ligand clears via kidney & hits PSMA+ salivary glands.',
        390,
        290
      );
    } else if (activeId === 'il2') {
      // 4-Way IL-2 Receptor Comparison!
      // 4 target cell columns across the canvas: Endothelium (αβγ), Treg (αβγ), Blood NK (βγ), Tumor CD25+ CD8+ Killer (αβγ)
      const cols = [
        { x: 112, name: 'Endothelium', sub: 'αβγ (CLS Risk)', hit: il2Variant === 'native' || il2Variant === 'nktr214', bad: true },
        { x: 298, name: 'FOXP3+ Treg', sub: 'αβγ (Brake)', hit: il2Variant === 'native' || il2Variant === 'nktr214', bad: true },
        { x: 484, name: 'Blood NK Cell', sub: 'βγ (Sink/Tox)', hit: il2Variant === 'native', bad: true },
        { x: 668, name: 'Tumor CD8+', sub: 'CD25+ αβγ (Goal)', hit: true, bad: false },
      ];

      ctx.fillStyle = '#71717A';
      ctx.font = '600 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(
        il2Variant === 'native'
          ? 'NATIVE IL-2 (PROLEUKIN): FIRES ALL RECEPTORS IN BLOOD → ICU CAPILLARY LEAK SYNDROME'
          : il2Variant === 'nktr214'
          ? 'NKTR-214 (RANDOM PEG-IL-2): HYDROLYZES IN BLOODSTREAM → SLOW-DRIP TREG & ENDOTHELIAL ACTIVATION'
          : il2Variant === 'wtx124'
          ? 'WTX-124 (PROTEASE CAGE): LOCKED IN BLOOD → TUMOR PROTEASES UNMASK WT IL-2 ONLY IN TME'
          : 'STK-012 (αβ-BIASED): RETAINS CD25 (α) + β, WEAKENS γ → SELECTIVELY FIRES CD25+ TUMOR CD8+ KILLERS!',
        390,
        24
      );

      for (const c of cols) {
        const pulse = c.hit ? 0.5 + 0.5 * Math.sin(t * 5) : 0;
        ctx.beginPath();
        ctx.arc(c.x, 166, 54 + pulse * 4, 0, Math.PI * 2);
        ctx.fillStyle = !c.hit ? '#F4F4F5' : c.bad ? '#FEE2E2' : '#CCFBF1';
        ctx.strokeStyle = !c.hit ? '#D4D4D8' : c.bad ? '#B91C1C' : '#0F766E';
        ctx.lineWidth = c.hit ? 3 : 1.5;
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#18181B';
        ctx.font = '700 11px "Inter", sans-serif';
        ctx.fillText(c.name, c.x, 162);
        ctx.fillStyle = '#52525B';
        ctx.font = '500 9px "JetBrains Mono", monospace';
        ctx.fillText(c.sub, c.x, 178);

        // Status tag below
        ctx.fillStyle = !c.hit ? '#0F766E' : c.bad ? '#B91C1C' : '#0F766E';
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.fillText(!c.hit ? 'SPARED ✓' : c.bad ? 'ACTIVATED ⚠' : 'EXPANDED ★', c.x, 242);

        // Animated cytokine molecule approaching active targets
        if (c.hit) {
          const my = 66 + cyc * 46;
          drawPill(c.x, my, 72, 20, c.bad ? '#FEF3C7' : '#CCFBF1', c.bad ? '#B45309' : '#0F766E', il2Variant === 'wtx124' ? 'UNMASKED' : 'IL-2', '#18181B');
        } else if (il2Variant === 'wtx124') {
          drawPill(c.x, 76, 78, 22, '#F3F1EB', '#71717A', 'CAGED (OFF)', '#52525B');
        }
      }

      ctx.fillStyle = '#52525B';
      ctx.font = '600 11px "Inter", sans-serif';
      ctx.fillText(
        il2Variant === 'stk012'
          ? 'Why STK-012 broke 1st-Gen non-α dogma: activated intratumoral CD8+ killers express CD25, whereas blood NK cells lack CD25!'
          : il2Variant === 'wtx124'
          ? 'Albumin tail keeps caged WTX-124 circulating in blood for days; any active IL-2 that leaks out flushes rapidly via kidneys (<60 kDa).'
          : il2Variant === 'nktr214'
          ? 'Lesson of PIVOT IO-001: releasable PEG chains shed gradually in the bloodstream, reproducing systemic αβγ Treg & endothelial exposure.'
          : 'Unmodified IL-2 proved solid-tumor cures (~6–8%) in 1992, motivating three decades of receptor-bias and conditional-masking engineering.',
        390,
        290
      );
    } else if (activeId === 'tce') {
      // Blood (left) = Masked safety cap; TME (right) = Protease scissors cleave mask -> bridges CD8 T-cell to Tumor!
      ctx.fillStyle = '#FEF2F2';
      ctx.fillRect(16, 32, 260, 225);
      ctx.fillStyle = '#F0FDFA';
      ctx.fillRect(290, 32, 474, 225);
      ctx.fillStyle = '#991B1B';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('BLOODSTREAM (LOW PROTEASE)', 146, 52);
      ctx.fillStyle = '#0F766E';
      ctx.fillText('TUMOR MICROENVIRONMENT (HIGH MMP/MATRIPTASE)', 527, 52);

      // Masked TCE in blood
      drawPill(146, 145, 136, 44, '#F3F1EB', '#71717A', 'MASKED TCE (QUIET)', '#52525B');
      ctx.fillStyle = '#71717A';
      ctx.font = '500 9.5px "Inter", sans-serif';
      ctx.fillText('CD3 arm capped → minimal CRS', 146, 188);

      // In TME: CD8 T-cell + Tumor bridged by unmasked TCE
      ctx.beginPath();
      ctx.arc(415, 148, 42, 0, Math.PI * 2);
      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1E3A8A';
      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.fillText('CD8+ T-CELL', 415, 146);
      ctx.fillText('(CD3 + CD28)', 415, 160);

      ctx.beginPath();
      ctx.arc(645, 148, 48, 0, Math.PI * 2);
      ctx.fillStyle = '#FEE2E2';
      ctx.strokeStyle = '#B91C1C';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#991B1B';
      ctx.fillText('TUMOR CELL', 645, 146);
      ctx.fillText('(PSMA / DLL3)', 645, 160);

      // Unmasked bridge locking them together
      drawPill(528, 148, 132, 26, '#CCFBF1', '#0F766E', 'UNMASKED TCE BRIDGE', '#0F766E');
      ctx.fillStyle = '#0F766E';
      ctx.font = '600 11px "Inter", sans-serif';
      ctx.fillText('Bypasses MHC-I deletion completely; pairing with CD28 co-stimulation prevents T-cell burnout.', 390, 290);
    } else if (activeId === 'cart' || activeId === 'tcrt') {
      const isTcr = activeId === 'tcrt';
      // Living T-cell on left engaging Tumor cell on right
      ctx.beginPath();
      ctx.arc(230, 156, 74, 0, Math.PI * 2);
      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 2.5;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1E3A8A';
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(isTcr ? 'ENGINEERED TCR-T' : 'ARMORED CAR-T', 230, 148);
      ctx.font = '500 10px "Inter", sans-serif';
      ctx.fillText(isTcr ? 'HLA-Restricted TCR' : 'scFv + CD28 + CD3ζ', 230, 166);

      ctx.beginPath();
      ctx.arc(560, 156, 80, 0, Math.PI * 2);
      ctx.fillStyle = '#FEE2E2';
      ctx.strokeStyle = '#B91C1C';
      ctx.lineWidth = 2.5;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#991B1B';
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillText('TUMOR CELL', 560, 128);

      if (isTcr) {
        // Show intracellular PRAME protein processed into peptide on MHC-I plate!
        drawPill(568, 168, 112, 24, '#FEF3C7', '#B45309', 'Intracellular PRAME', '#92400E');
        drawPill(458, 156, 78, 24, '#1D4ED8', '#1E3A8A', 'HLA · pMHC', '#FFFFFF');
        drawPill(358, 156, 98, 24, '#CCFBF1', '#0F766E', 'TCR ENGAGED', '#0F766E');
      } else {
        drawPill(466, 156, 90, 26, '#B91C1C', '#991B1B', 'CD19 / Surface', '#FFFFFF');
        drawPill(356, 156, 108, 26, '#CCFBF1', '#0F766E', 'CAR (No MHC!)', '#0F766E');
      }
      ctx.fillStyle = '#52525B';
      ctx.font = '600 11px "Inter", sans-serif';
      ctx.fillText(
        isTcr
          ? 'TCR-T reads clean intracellular cancer-testis peptides (PRAME) presented on HLA—avoiding dirty surface targets.'
          : 'CAR-T bypasses MHC-I completely and expands 1,000× in vivo—but requires ultra-clean surface target hygiene.',
        390,
        290
      );
    } else {
      // Viral / LNP-mRNA
      drawMembrane(240);
      const lx = 90 + cyc * 240;
      ctx.beginPath();
      ctx.arc(lx, 150, 32, 0, Math.PI * 2);
      ctx.fillStyle = '#EEF2FF';
      ctx.strokeStyle = '#4338CA';
      ctx.lineWidth = 2.5;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#3730A3';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('95 nm LNP', lx, 148);
      ctx.fillText('mRNA', lx, 161);

      drawPill(520, 150, 148, 56, '#F3F1EB', '#475569', '80S RIBOSOME', '#18181B');
      drawPill(694, 150, 118, 42, '#CCFBF1', '#0F766E', 'PROTEIN OUTPUT', '#0F766E');
      ctx.fillStyle = '#52525B';
      ctx.font = '600 11px "Inter", sans-serif';
      ctx.fillText('Endocytosis + ionizable-lipid endosomal escape delivers intact mRNA directly to host ribosomes.', 390, 290);
    }

    rafId = requestAnimationFrame(drawScene);
  }

  rafId = requestAnimationFrame(drawScene);

  return {
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
    },
  };
}

// ============================================================================
// Part C: Chapter 4 Interactive PK Exposure & Therapeutic Window Simulator
// ============================================================================

export function mountPkPhysicsWidget(container) {
  let profile = 'daily_ok'; // 'daily_low' | 'daily_ok' | 'intermittent' | 'unmasked_renal'

  const PROFILES = {
    daily_low: {
      title: 'Under-Exposed Trough (Cmin < Efficacy Floor)',
      badge: 'Tumor Rebounds at Trough',
      tone: 'brake',
      caption: 'When Cmin dips below the target-coverage floor before the next pill (~20% of patients at 60 mg dabogratinib), pathway signaling wakes back up overnight—motivating dose optimization (70 mg).',
      curve: (x) => 34 + 34 * Math.exp(-((x % 1) * 2.2)),
    },
    daily_ok: {
      title: 'Clean Oral Therapeutic Corridor (Cmin > Floor, Cmax < Ceiling)',
      badge: 'Inside Safety Window',
      tone: 'rx',
      caption: 'Ideal selective small-molecule PK: trough stays above the IC90 efficacy floor while isoform selectivity (>14–20×) raises the toxicity ceiling safely above Cmax.',
      curve: (x) => 56 + 24 * Math.exp(-((x % 1) * 1.4)),
    },
    intermittent: {
      title: 'Intermittent Dosing Schedule (Vivace VT3989 Strategy)',
      badge: 'Avoids Cumulative Organ Tox',
      tone: 'wt',
      caption: 'High-potency agents with reversible cumulative organ signals (e.g., kidney UACR on TEAD inhibitors) use scheduled off-days so normal tissues recover while tumor suppression persists.',
      curve: (x) => (Math.floor(x) % 2 === 0 ? 52 + 36 * Math.exp(-((x % 1) * 1.3)) : 28 * Math.exp(-((x % 1) * 2.4))),
    },
    unmasked_renal: {
      title: 'Albumin-Tethered Prodrug vs. Fast Renal Flush (<60 kDa)',
      badge: 'Days in Blood · Minutes If Leaked',
      tone: 'rx',
      caption: 'A protease-removable albumin tail keeps caged cytokines (WTX-124) above the 60 kDa kidney filter for days; any unmasked <15 kDa active drug escaping the tumor flushes out via the kidneys in minutes.',
      curve: (x) => 72 * Math.exp(-x * 0.25),
      leakCurve: (x) => 64 * Math.exp(-x * 3.8),
    },
  };

  function render() {
    const p = PROFILES[profile];
    const pts = [];
    const leakPts = [];
    for (let i = 0; i <= 120; i++) {
      const x = (i / 120) * 4; // 4 dosing intervals
      const sx = 64 + (i / 120) * 660;
      const yVal = p.curve(x);
      const sy = 210 - (yVal / 100) * 170;
      pts.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
      if (p.leakCurve) {
        const ly = 210 - (p.leakCurve(x) / 100) * 170;
        leakPts.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${ly.toFixed(1)}`);
      }
    }

    container.innerHTML = `
      <div class="figure-plate">
        <div class="figure-head">
          <div>
            <div class="figure-label">FIGURE 4.1 · PHARMACOKINETIC CORRIDOR EXPLORER</div>
            <div class="figure-title">${p.title}</div>
          </div>
          <span class="badge badge-${p.tone}">${p.badge}</span>
        </div>

        <div class="figure-controls ctrl-strip-scroll">
          <button type="button" class="ctrl-btn ${profile === 'daily_ok' ? 'active-rx' : ''}" data-pk="daily_ok">Clean Daily Corridor</button>
          <button type="button" class="ctrl-btn ${profile === 'daily_low' ? 'active-brake' : ''}" data-pk="daily_low">Low Trough (Cmin Miss)</button>
          <button type="button" class="ctrl-btn ${profile === 'intermittent' ? 'active-wt' : ''}" data-pk="intermittent">Intermittent Schedule</button>
          <button type="button" class="ctrl-btn ${profile === 'unmasked_renal' ? 'active-rx' : ''}" data-pk="unmasked_renal">Albumin Tail vs. 60 kDa Kidney Flush</button>
        </div>

        <div class="figure-body">
          <div class="pathway-svg-wrap" style="border:none;padding:0;-webkit-overflow-scrolling:touch;">
            <svg viewBox="0 0 760 245" style="width:100%;min-width:min(100%,460px);height:auto;display:block;" role="img" aria-label="Pharmacokinetic concentration versus time corridor">
            <!-- Corridor Bands -->
            <rect x="64" y="24" width="660" height="44" fill="#FEF2F2" />
            <rect x="64" y="68" width="660" height="72" fill="#F0FDFA" />
            <rect x="64" y="140" width="660" height="70" fill="#FFFBEB" />

            <!-- Threshold Lines -->
            <line x1="64" y1="68" x2="724" y2="68" stroke="#B91C1C" stroke-width="1.5" stroke-dasharray="5 4" />
            <text x="720" y="62" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600" fill="#B91C1C">TOXICITY CEILING (Cmax Limit · CRS / Organ Tox)</text>

            <line x1="64" y1="140" x2="724" y2="140" stroke="#B45309" stroke-width="1.5" stroke-dasharray="5 4" />
            <text x="720" y="155" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600" fill="#92400E">EFFICACY FLOOR (Cmin Target Coverage)</text>

            <text x="76" y="108" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#0F766E" opacity="0.75">THERAPEUTIC WINDOW</text>

            <!-- Axes -->
            <line x1="64" y1="24" x2="64" y2="210" stroke="#52525B" stroke-width="1.5" />
            <line x1="64" y1="210" x2="724" y2="210" stroke="#52525B" stroke-width="1.5" />
            <text x="20" y="122" transform="rotate(-90 20 122)" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#52525B">PLASMA CONC.</text>
            <text x="394" y="234" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#52525B">TIME ACROSS DOSING CYCLES (DAYS)</text>

            <!-- Concentration Curve -->
            <path d="${pts.join(' ')}" fill="none" stroke="#1D4ED8" stroke-width="3" stroke-linejoin="round" />
            ${
              leakPts.length
                ? `<path d="${leakPts.join(' ')}" fill="none" stroke="#B91C1C" stroke-width="2.4" stroke-dasharray="4 3" />
                   <text x="155" y="196" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#B91C1C">Unmasked &lt;60 kDa drug flushes fast</text>`
                : ''
            }
            </svg>
          </div>
        </div>

        <div class="figure-caption">
          <strong>Trial engineering lesson:</strong> ${p.caption}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-pk]').forEach((b) =>
      b.addEventListener('click', () => {
        profile = b.dataset.pk;
        render();
      })
    );
  }

  render();
  return { destroy() {} };
}
