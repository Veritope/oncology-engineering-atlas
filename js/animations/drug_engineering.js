// Chapter 4 Interactive Engineering Engines:
// 1. mountOralAdmeLab  — Oral Pill Journey, Route-of-Administration & ADME Simulator
// 2. mountHeliconLab   — Helicon Discovery Pipeline & 5-Axis Stapled-Peptide Cytosolic Optimizer
// 3. mountSynBioLab    — Synthetic Biology (6-Letter DNA), Random vs Click PEG, Site-Specific ADC & AI De Novo Design Lab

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

function drawRoundedBox(ctx, x, y, w, h, r, fill, stroke, lineWidth = 1.5) {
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

function drawChip(ctx, cx, cy, w, h, fill, stroke, label, textColor = '#18181B', fontSize = 9.5) {
  drawRoundedBox(ctx, cx - w / 2, cy - h / 2, w, h, h / 2, fill, stroke, 1.8);
  if (label) {
    ctx.fillStyle = textColor;
    ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, cx, cy + 0.5);
    ctx.textBaseline = 'alphabetic';
  }
}

function drawArrow(ctx, x1, y1, x2, y2, color = '#A1A1AA', width = 1.8) {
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

// ============================================================================
// 1. Oral Pill Journey, Route-of-Administration & ADME Simulator
// ============================================================================

const ORAL_ARCHETYPES = [
  {
    id: 'ro5_osi',
    label: 'Oral Ro5 Pill (Osimertinib)',
    badge: 'Oral · BBB Penetrant',
    badgeTone: 'rx',
    bioavail: '70% F',
    portalRatio: '1.4× Portal',
    brainKpuu: '0.39 (High CNS)',
    halfLife: '~48 h (QD)',
    route: 'oral',
    survivesGi: true,
    pgpEfflux: 0.12,
    liverExtraction: 0.2,
    fuPlasma: 0.05,
    bbbCross: 0.85,
    chameleon: false,
    color: '#0F766E',
    caption:
      '<strong>Rule-of-5 oral kinase inhibitor (e.g., osimertinib):</strong> Dissolves cleanly in gut fluid, slips across the enterocyte lipid bilayer with minimal P-gp efflux, experiences modest hepatic first-pass metabolism, and crosses blood-brain barrier tight junctions to achieve clinically active CNS unbound concentration (K<sub>p,uu</sub>).',
  },
  {
    id: 'bro5_cham',
    label: 'Oral bRo5 Chameleon (IMHB)',
    badge: 'Oral · 750–950 Da Fold',
    badgeTone: 'wt',
    bioavail: '42% F',
    portalRatio: '2.1× Portal',
    brainKpuu: '0.04 (Low CNS)',
    halfLife: '~18 h (QD)',
    route: 'oral',
    survivesGi: true,
    pgpEfflux: 0.35,
    liverExtraction: 0.35,
    fuPlasma: 0.02,
    bbbCross: 0.14,
    chameleon: true,
    color: '#1D4ED8',
    caption:
      '<strong>Beyond-Rule-of-5 molecular chameleon (PROTAC / macrocycle):</strong> Exposes polar groups in aqueous GI fluid for solubility, then folds via intramolecular hydrogen bonds (IMHBs) inside the hydrophobic 4.5 nm enterocyte membrane to mask polar surface area—rescuing oral absorption despite MW &gt; 750 Da.',
  },
  {
    id: 'high_cyp',
    label: 'High First-Pass CYP3A4',
    badge: '5–20× Liver Portal Peak!',
    badgeTone: 'brake',
    bioavail: '15% F',
    portalRatio: '12× Portal Spike!',
    brainKpuu: '0.08 (Low CNS)',
    halfLife: '~6 h (BID)',
    route: 'oral',
    survivesGi: true,
    pgpEfflux: 0.22,
    liverExtraction: 0.82,
    fuPlasma: 0.03,
    bbbCross: 0.25,
    chameleon: false,
    color: '#B45309',
    caption:
      '<strong>High hepatic first-pass CYP3A4 liability:</strong> Good gut absorption pushes a high bolus straight into the hepatic portal vein, where CYP3A4 oxidizes &gt;80% before systemic blood. Hepatocytes see a 5–20× transient concentration spike—creating liver injury (DILI) and severe CYP3A4 drug–drug interaction risks.',
  },
  {
    id: 'oral_mab',
    label: 'Oral Antibody Attempt',
    badge: 'Destroyed in Stomach!',
    badgeTone: 'mut',
    bioavail: '<0.1% F',
    portalRatio: '0× (Digested)',
    brainKpuu: '0.001 (Blocked)',
    halfLife: 'Minutes in GI',
    route: 'oral',
    survivesGi: false,
    pgpEfflux: 1.0,
    liverExtraction: 0,
    fuPlasma: 0,
    bbbCross: 0,
    chameleon: false,
    color: '#B91C1C',
    caption:
      '<strong>Why monoclonal antibodies (~150 kDa, 15 nm) cannot be swallowed as standard pills:</strong> Gastric hydrochloric acid (pH 1.5) unfolds IgG domains and pepsin cleaves the peptide backbone into inactive fragments, while intact molecules are far too large to diffuse across enterocytes—requiring IV or subcutaneous routes.',
  },
  {
    id: 'sc_enhanze',
    label: 'SC + Hyaluronidase (ENHANZE)',
    badge: 'SC Push · 3–5 min',
    badgeTone: 'rx',
    bioavail: '~70% F (Lymph)',
    portalRatio: '1.0× (Bypasses)',
    brainKpuu: '0.002 (mAb)',
    halfLife: '~18–21 d (Q3W)',
    route: 'sc',
    survivesGi: true,
    pgpEfflux: 0,
    liverExtraction: 0,
    fuPlasma: 1.0,
    bbbCross: 0.04,
    chameleon: false,
    color: '#0F766E',
    caption:
      '<strong>Subcutaneous mAb co-formulated with recombinant human hyaluronidase (rHuPH20 / ENHANZE):</strong> Transiently depolymerizes subcutaneous hyaluronan gel so 15 mL doses inject in 3–5 minutes instead of multi-hour IV infusions, entering blood smoothly via lymphatics while bypassing gastric acid and hepatic first-pass metabolism.',
  },
  {
    id: 'im_depot',
    label: 'IM Oil Depot (Fulvestrant)',
    badge: '40-Day Slow Release',
    badgeTone: 'wt',
    bioavail: 'Sustained IM',
    portalRatio: '1.0× (Bypasses)',
    brainKpuu: '0.05 (Low CNS)',
    halfLife: '~40–50 d (Q4W)',
    route: 'im',
    survivesGi: true,
    pgpEfflux: 0,
    liverExtraction: 0,
    fuPlasma: 0.01,
    bbbCross: 0.15,
    chameleon: false,
    color: '#4338CA',
    caption:
      '<strong>Intramuscular castor-oil depot (fulvestrant):</strong> Ultra-lipophilic drugs with near-zero oral solubility and rapid hepatic conjugation are injected into gluteal muscle in an oil vehicle. Slow partitioning out of the oil globule sustains flat plasma levels for a ~40–50 day terminal half-life.',
  },
];

export function mountOralAdmeLab(container) {
  let activeId = 'ro5_osi';
  let rafId = null;
  let lastTs = performance.now();
  let t = 0;

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 4.1 · ROUTE OF ADMINISTRATION &amp; ADME BIOPHYSICS</div>
          <div class="figure-title">Oral Pill Gauntlet, First-Pass CYP3A4 &amp; Parenteral Engineering Simulator</div>
        </div>
        <span class="badge badge-rx" data-adme="badge">Oral · BBB Penetrant</span>
      </div>

      <div class="figure-controls ctrl-strip-scroll" data-adme="tabs">
        ${ORAL_ARCHETYPES.map(
          (a) =>
            `<button type="button" class="ctrl-btn ${a.id === activeId ? `active-${a.badgeTone}` : ''}" data-adme-id="${a.id}">${a.label}</button>`
        ).join('')}
      </div>

      <div class="figure-body">
        <div class="tme-telemetry">
          <div class="telem-box">
            <div class="telem-label">Bioavailability (%F)</div>
            <div class="telem-val" data-adme="f">70% F</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Portal / Systemic Peak</div>
            <div class="telem-val" data-adme="portal">1.4× Portal</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Brain K<sub>p,uu</sub> (BBB)</div>
            <div class="telem-val" data-adme="bbb">0.39 (High CNS)</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Terminal Half-Life</div>
            <div class="telem-val" data-adme="hl">~48 h (QD)</div>
          </div>
        </div>

        <div class="canvas-stage" style="border:1px solid var(--hairline);">
          <canvas data-adme="canvas" width="800" height="330" aria-label="Animated oral and parenteral drug ADME flow simulator"></canvas>
        </div>
      </div>

      <div class="figure-caption" data-adme="caption"></div>
    </div>
  `;

  const canvas = container.querySelector('[data-adme="canvas"]');
  const badgeEl = container.querySelector('[data-adme="badge"]');
  const fEl = container.querySelector('[data-adme="f"]');
  const portalEl = container.querySelector('[data-adme="portal"]');
  const bbbEl = container.querySelector('[data-adme="bbb"]');
  const hlEl = container.querySelector('[data-adme="hl"]');
  const captionEl = container.querySelector('[data-adme="caption"]');

  const SIM_W = 800;
  const SIM_H = 330;
  const { ctx, ro } = setupHiDpiCanvas(canvas, SIM_W, SIM_H);

  function getActive() {
    return ORAL_ARCHETYPES.find((a) => a.id === activeId) || ORAL_ARCHETYPES[0];
  }

  function syncUi() {
    const a = getActive();
    badgeEl.textContent = a.badge;
    badgeEl.className = `badge badge-${a.badgeTone}`;
    fEl.textContent = a.bioavail;
    portalEl.textContent = a.portalRatio;
    bbbEl.textContent = a.brainKpuu;
    hlEl.textContent = a.halfLife;
    captionEl.innerHTML = a.caption;
    container.querySelectorAll('[data-adme-id]').forEach((btn) => {
      const item = ORAL_ARCHETYPES.find((x) => x.id === btn.dataset.admeId);
      btn.className = `ctrl-btn ${item.id === activeId ? `active-${item.badgeTone}` : ''}`;
    });
  }

  container.querySelectorAll('[data-adme-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeId = btn.dataset.admeId;
      t = 0;
      syncUi();
    });
  });

  syncUi();

  function drawMolecule(x, y, a, stage, idx) {
    ctx.save();
    if (a.id === 'oral_mab') {
      if (stage === 'shredded') {
        // Digested peptide fragments
        ctx.fillStyle = '#B91C1C';
        for (let k = 0; k < 4; k++) {
          const ang = k * 1.6 + idx;
          ctx.beginPath();
          ctx.arc(x + Math.cos(ang) * 7, y + Math.sin(ang) * 6, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Y-shaped IgG
        ctx.strokeStyle = '#B91C1C';
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x - 6, y);
        ctx.lineTo(x + 1, y);
        ctx.lineTo(x + 7, y - 6);
        ctx.moveTo(x + 1, y);
        ctx.lineTo(x + 7, y + 6);
        ctx.stroke();
      }
    } else if (a.id === 'sc_enhanze') {
      ctx.strokeStyle = '#0F766E';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - 5, y);
      ctx.lineTo(x + 1, y);
      ctx.lineTo(x + 6, y - 5);
      ctx.moveTo(x + 1, y);
      ctx.lineTo(x + 6, y + 5);
      ctx.stroke();
    } else if (a.chameleon) {
      if (stage === 'membrane') {
        // Folded compact IMHB ring inside membrane!
        ctx.beginPath();
        ctx.arc(x, y, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#1D4ED8';
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#0F766E';
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.moveTo(x - 4, y);
        ctx.lineTo(x + 4, y);
        ctx.stroke();
        ctx.setLineDash([]);
      } else {
        // Extended polar conformation in aqueous lumen/blood
        ctx.strokeStyle = '#1D4ED8';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(x - 8, y - 3);
        ctx.lineTo(x, y + 4);
        ctx.lineTo(x + 8, y - 3);
        ctx.stroke();
        ctx.fillStyle = '#0F766E';
        ctx.beginPath();
        ctx.arc(x - 8, y - 3, 2.5, 0, Math.PI * 2);
        ctx.arc(x + 8, y - 3, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fillStyle = a.color;
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.restore();
  }

  function draw(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    t += dt;

    const a = getActive();
    ctx.clearRect(0, 0, SIM_W, SIM_H);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, SIM_W, SIM_H);

    // Top row: Oral GI -> Enterocyte -> Portal/Liver -> Systemic Blood -> BBB / Tumor
    const isOral = a.route === 'oral';

    // 1. GI / Stomach Box
    drawRoundedBox(ctx, 16, 26, 114, 152, 8, isOral ? '#FAF9F6' : '#F4F4F5', isOral ? '#D4D4D8' : '#E4E4E7');
    ctx.fillStyle = isOral ? '#18181B' : '#A1A1AA';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('1. GI TRACT', 73, 44);
    ctx.fillStyle = '#71717A';
    ctx.font = '500 8.5px "Inter", sans-serif';
    ctx.fillText('pH 1.5 · Pepsin', 73, 58);

    // Pepsin hazard icon if oral mAb
    if (a.id === 'oral_mab') {
      drawRoundedBox(ctx, 26, 70, 94, 52, 6, '#FEF2F2', '#FECACA');
      ctx.fillStyle = '#B91C1C';
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.fillText('ACID + PEPSIN', 73, 91);
      ctx.fillText('DENATURES IgG!', 73, 106);
    }

    // 2. Enterocyte / P-gp Box
    drawRoundedBox(ctx, 148, 26, 116, 152, 8, isOral ? '#FFFBEB' : '#F4F4F5', isOral ? '#FDE68A' : '#E4E4E7');
    ctx.fillStyle = isOral ? '#92400E' : '#A1A1AA';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.fillText('2. ENTEROCYTE', 206, 44);
    ctx.fillStyle = '#71717A';
    ctx.font = '500 8.5px "Inter", sans-serif';
    ctx.fillText('4.5 nm Bilayer + P-gp', 206, 58);

    // Lipid bilayer vertical stripe inside enterocyte box
    ctx.fillStyle = isOral ? '#FEF3C7' : '#EAE6DC';
    ctx.fillRect(194, 68, 24, 96);
    ctx.strokeStyle = isOral ? '#D97706' : '#D4D4D8';
    ctx.lineWidth = 1;
    ctx.strokeRect(194, 68, 24, 96);

    if (a.chameleon) {
      ctx.fillStyle = '#1D4ED8';
      ctx.font = '700 8px "JetBrains Mono", monospace';
      ctx.fillText('IMHB FOLD ✓', 206, 173);
    } else if (isOral && a.survivesGi) {
      ctx.fillStyle = '#B45309';
      ctx.font = '600 8px "JetBrains Mono", monospace';
      ctx.fillText(`P-gp efflux ~${Math.round(a.pgpEfflux * 100)}%`, 206, 173);
    }

    // 3. Portal Vein + Liver CYP3A4 Box
    const liverHot = a.id === 'high_cyp';
    drawRoundedBox(
      ctx,
      284,
      26,
      142,
      152,
      8,
      liverHot ? '#FEF2F2' : isOral ? '#FAF9F6' : '#F4F4F5',
      liverHot ? '#B91C1C' : isOral ? '#D4D4D8' : '#E4E4E7',
      liverHot ? 2 : 1.5
    );
    ctx.fillStyle = liverHot ? '#B91C1C' : isOral ? '#18181B' : '#A1A1AA';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.fillText('3. PORTAL → LIVER', 355, 44);
    ctx.fillStyle = liverHot ? '#991B1B' : '#71717A';
    ctx.font = '600 8.5px "Inter", sans-serif';
    ctx.fillText(liverHot ? 'CYP3A4 82% Extraction!' : 'First-Pass CYP3A4', 355, 58);

    // Liver concentration meter bar inside liver box
    const portalBarH = isOral && a.survivesGi ? (liverHot ? 74 : a.id === 'bro5_cham' ? 38 : 26) : 4;
    ctx.fillStyle = '#E4E4E7';
    ctx.fillRect(306, 150 - 76, 22, 76);
    ctx.fillStyle = liverHot ? '#B91C1C' : '#B45309';
    ctx.fillRect(306, 150 - portalBarH, 22, portalBarH);
    ctx.fillStyle = '#52525B';
    ctx.font = '600 7.5px "JetBrains Mono", monospace';
    ctx.fillText('PORTAL', 317, 162);

    const sysBarH = isOral && a.survivesGi ? (liverHot ? 10 : a.id === 'bro5_cham' ? 20 : 22) : a.route !== 'oral' ? 34 : 2;
    ctx.fillStyle = '#E4E4E7';
    ctx.fillRect(344, 150 - 76, 22, 76);
    ctx.fillStyle = '#0F766E';
    ctx.fillRect(344, 150 - sysBarH, 22, sysBarH);
    ctx.fillStyle = '#52525B';
    ctx.fillText('BLOOD', 355, 162);

    if (liverHot) {
      ctx.fillStyle = '#B91C1C';
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.fillText('12× PEAK', 398, 108);
      ctx.fillText('DILI RISK', 398, 121);
    }

    // 4. Systemic Bloodstream (f_u protein binding)
    drawRoundedBox(ctx, 446, 26, 148, 152, 8, '#EFF6FF', '#BFDBFE');
    ctx.fillStyle = '#1D4ED8';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.fillText('4. BLOODSTREAM', 520, 44);
    ctx.fillStyle = '#1E40AF';
    ctx.font = '500 8.5px "Inter", sans-serif';
    ctx.fillText('Albumin Binding (f_u Free)', 520, 58);

    // Albumin blobs in blood
    ctx.fillStyle = '#DBEAFE';
    ctx.strokeStyle = '#93C5FD';
    ctx.lineWidth = 1.2;
    [
      [482, 132],
      [554, 140],
    ].forEach(([ax, ay]) => {
      ctx.beginPath();
      ctx.ellipse(ax, ay, 24, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1E3A8A';
      ctx.font = '600 7.5px "JetBrains Mono", monospace';
      ctx.fillText('Albumin', ax, ay + 2.5);
      ctx.fillStyle = '#DBEAFE';
    });

    // 5. Split right endpoints: Top = CNS / BBB, Bottom = Peripheral Tumor
    drawRoundedBox(ctx, 616, 26, 168, 70, 8, a.bbbCross > 0.5 ? '#F0FDFA' : '#FAF9F6', a.bbbCross > 0.5 ? '#0F766E' : '#D4D4D8');
    ctx.fillStyle = a.bbbCross > 0.5 ? '#0F766E' : '#52525B';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.fillText('5A. BRAIN (BBB)', 700, 44);
    ctx.fillStyle = '#52525B';
    ctx.font = '600 8.5px "Inter", sans-serif';
    ctx.fillText(a.bbbCross > 0.5 ? 'Tight junctions crossed ✓' : 'Blocked by BBB / P-gp ✕', 700, 62);
    ctx.fillStyle = a.bbbCross > 0.5 ? '#0F766E' : '#71717A';
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.fillText(`K_p,uu: ${a.brainKpuu}`, 700, 82);

    drawRoundedBox(
      ctx,
      616,
      108,
      168,
      70,
      8,
      a.id === 'oral_mab' ? '#FEF2F2' : '#F0FDFA',
      a.id === 'oral_mab' ? '#FECACA' : '#99F6E4'
    );
    ctx.fillStyle = a.id === 'oral_mab' ? '#B91C1C' : '#0F766E';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.fillText('5B. SOLID TUMOR', 700, 126);
    ctx.fillStyle = '#52525B';
    ctx.font = '600 8.5px "Inter", sans-serif';
    ctx.fillText(
      a.id === 'oral_mab'
        ? '0% Exposure (GI Destroyed)'
        : a.id === 'high_cyp'
        ? 'Low Exposure (15% F)'
        : 'Target Engaged ✓',
      700,
      146
    );
    ctx.fillStyle = a.id === 'oral_mab' ? '#B91C1C' : '#0F766E';
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.fillText(`Bioavailability: ${a.bioavail}`, 700, 165);

    // Connecting Arrows across oral track
    drawArrow(ctx, 130, 102, 147, 102, isOral ? '#71717A' : '#D4D4D8');
    drawArrow(ctx, 264, 102, 283, 102, isOral && a.survivesGi ? '#71717A' : '#D4D4D8');
    drawArrow(ctx, 426, 102, 445, 102, isOral && a.survivesGi ? '#71717A' : '#D4D4D8');
    drawArrow(ctx, 594, 72, 615, 62, a.bbbCross > 0.5 ? '#0F766E' : '#D4D4D8');
    drawArrow(ctx, 594, 132, 615, 142, a.id === 'oral_mab' ? '#D4D4D8' : '#0F766E');

    // Bottom Track: Parenteral Bypass Chamber (SC + ENHANZE or IM Oil Depot)
    const isPar = !isOral;
    drawRoundedBox(ctx, 16, 200, 410, 106, 8, isPar ? '#F0FDFA' : '#FAF9F6', isPar ? '#0F766E' : '#E4E4E7', isPar ? 2 : 1.2);
    ctx.fillStyle = isPar ? '#0F766E' : '#A1A1AA';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(
      a.id === 'sc_enhanze'
        ? 'PARENTERAL BYPASS: SUBCUTANEOUS + rHuPH20 HYALURONIDASE (ENHANZE)'
        : a.id === 'im_depot'
        ? 'PARENTERAL BYPASS: INTRAMUSCULAR CASTOR-OIL DEPOT (FULVESTRANT)'
        : 'PARENTERAL BYPASS TRACK (SELECT SC OR IM PRESET ABOVE TO ACTIVATE)',
      28,
      220
    );

    if (a.id === 'sc_enhanze') {
      // Hyaluronan mesh being cleared by rHuPH20 enzymes
      const clearance = (Math.sin(t * 1.8) + 1) / 2;
      ctx.strokeStyle = `rgba(180, 83, 9, ${0.75 - clearance * 0.55})`;
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.moveTo(34 + i * 24, 236);
        ctx.bezierCurveTo(44 + i * 24, 255, 24 + i * 24, 272, 42 + i * 24, 290);
        ctx.stroke();
      }
      drawChip(ctx, 210, 262, 114, 24, '#CCFBF1', '#0F766E', 'rHuPH20 CLEARS HA', '#0F766E', 8.5);
      drawChip(ctx, 344, 262, 126, 24, '#EFF6FF', '#1D4ED8', 'LYMPHATIC UPTAKE →', '#1D4ED8', 8.5);
    } else if (a.id === 'im_depot') {
      // Golden castor-oil globule slowly releasing drug
      ctx.beginPath();
      ctx.ellipse(112, 264, 54, 26, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#FEF3C7';
      ctx.strokeStyle = '#B45309';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#92400E';
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CASTOR OIL DEPOT', 112, 262);
      ctx.font = '500 8px "Inter", sans-serif';
      ctx.fillText('Gluteal Muscle', 112, 275);
      drawChip(ctx, 304, 264, 184, 24, '#EEF2FF', '#4338CA', '40–50 DAY SLOW PARTITIONING →', '#4338CA', 8.5);
    } else {
      ctx.fillStyle = '#71717A';
      ctx.font = '500 9.5px "Inter", sans-serif';
      ctx.fillText(
        'Bypasses stomach acid, pepsin, enterocyte P-gp efflux, and hepatic first-pass CYP3A4 completely.',
        28,
        258
      );
      ctx.fillStyle = '#A1A1AA';
      ctx.font = '500 8.5px "JetBrains Mono", monospace';
      ctx.fillText('SC + rHuPH20 (3–5 min mAb push)  ·  IM Oil Depot (40-day Fulvestrant release)', 28, 280);
    }

    // Bypass arrow into Bloodstream
    ctx.save();
    ctx.strokeStyle = isPar ? '#0F766E' : '#E4E4E7';
    ctx.lineWidth = isPar ? 2.5 : 1.5;
    ctx.setLineDash(isPar ? [] : [4, 4]);
    ctx.beginPath();
    ctx.moveTo(426, 256);
    ctx.lineTo(520, 256);
    ctx.lineTo(520, 180);
    ctx.stroke();
    ctx.restore();
    if (isPar) drawArrow(ctx, 520, 195, 520, 179, '#0F766E', 2.5);

    // Bottom right mini summary card
    drawRoundedBox(ctx, 548, 200, 236, 106, 8, '#FAF9F6', '#E4E4E7');
    ctx.fillStyle = '#71717A';
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('ACTIVE BIOPHYSICS SUMMARY', 562, 220);
    ctx.fillStyle = '#18181B';
    ctx.font = '600 10px "Inter", sans-serif';
    const bullets =
      a.id === 'ro5_osi'
        ? ['• MW 499 Da · Passive gut flux', '• Low P-gp efflux → high brain K_p,uu', '• Clean QD trough coverage']
        : a.id === 'bro5_cham'
        ? ['• MW > 750 Da (Beyond Rule of 5)', '• Intramolecular H-bonds hide PSA', '• Rescues oral pill permeability']
        : a.id === 'high_cyp'
        ? ['• Absorbed well, oxidized in liver', '• 5–20× portal peak vs systemic blood', '• Severe CYP3A4 DDI & DILI watchpoint']
        : a.id === 'oral_mab'
        ? ['• 150 kDa (15 nm) IgG denatured', '• Pepsin shreds peptide backbone', '• <0.1% F → must use IV or SC!']
        : a.id === 'sc_enhanze'
        ? ['• rHuPH20 digests SC hyaluronan', '• 15 mL SC push in 3–5 minutes', '• Zero gastric/portal loss; blunted Cmax']
        : ['• Oil vehicle solves water insolubility', '• Slow muscle-to-blood release', '• Terminal t_1/2 ~40–50 days'];
    bullets.forEach((line, i) => {
      ctx.fillText(line, 562, 244 + i * 20);
    });

    // Animate moving drug molecules along the active pathway!
    const count = 9;
    for (let i = 0; i < count; i++) {
      const p = (t * 0.24 + i / count) % 1;
      if (isOral) {
        if (!a.survivesGi) {
          // Oral mAb: enters GI (0..0.45), shredded in stomach!
          const mx = 24 + Math.min(1, p * 2.2) * 86;
          const my = 140 + Math.sin(i * 2.1 + t * 3) * 14;
          drawMolecule(mx, my, a, p > 0.28 ? 'shredded' : 'intact', i);
        } else {
          // Full oral transit: GI (0..0.18) -> Enterocyte (0.18..0.38) -> Liver (0.38..0.58) -> Blood (0.58..0.78) -> Tumor/BBB (0.78..1.0)
          // Drop particles stochastically (deterministically by index) for P-gp efflux & CYP3A4 extraction!
          const ejectedPgp = (i % 5) / 5 < a.pgpEfflux && p > 0.3;
          const oxidizedLiver = !ejectedPgp && (i % 6) / 6 < a.liverExtraction && p > 0.52;
          if (ejectedPgp) {
            // Bounces back left into gut lumen!
            const back = (p - 0.3) * 120;
            drawMolecule(Math.max(150, 206 - back), 86 + (i % 3) * 18, a, 'efflux', i);
          } else if (oxidizedLiver) {
            // Metabolized inside liver (fades out as amber/red metabolite)
            ctx.save();
            ctx.globalAlpha = Math.max(0.15, 1 - (p - 0.52) * 3);
            ctx.beginPath();
            ctx.arc(375 + (p - 0.52) * 35, 90 + (i % 3) * 20, 4, 0, Math.PI * 2);
            ctx.fillStyle = '#B91C1C';
            ctx.fill();
            ctx.restore();
          } else {
            let mx, my, stage = 'aqueous';
            if (p < 0.78) {
              mx = 32 + (p / 0.78) * 540;
              my = 96 + Math.sin(t * 4 + i) * 12;
              if (mx >= 188 && mx <= 224) stage = 'membrane';
            } else {
              const frac = (p - 0.78) / 0.22;
              const goBrain = i % 2 === 0 && a.bbbCross > 0.5;
              mx = 572 + frac * 110;
              my = goBrain ? 96 - frac * 34 : 96 + frac * 46;
            }
            drawMolecule(mx, my, a, stage, i);
          }
        }
      } else {
        // Parenteral bypass: Depot/SC (0..0.42) -> up into Blood (0.42..0.72) -> Tumor (0.72..1.0)
        let mx, my;
        if (p < 0.42) {
          const f = p / 0.42;
          mx = 130 + f * 390;
          my = 256 + Math.sin(t * 3 + i) * 5;
        } else if (p < 0.68) {
          const f = (p - 0.42) / 0.26;
          mx = 520 + Math.sin(i + t * 2) * 12;
          my = 256 - f * 140;
        } else {
          const f = (p - 0.68) / 0.32;
          mx = 520 + f * 175;
          my = 116 + f * 28;
        }
        drawMolecule(mx, my, a, 'parenteral', i);
      }
    }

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
// 2. Helicon Stapling & Multi-Thousand-Variant Discovery/Optimization Simulator
// ============================================================================

const HELICON_STEPS = [
  {
    id: 1,
    short: '1. Flat PPI Target',
    title: 'Flat Intracellular Interface (β-Catenin:TCF4)',
    detail:
      'Small molecules (~1 nm) bounce off β-catenin’s smooth ~2,000 Å² armadillo groove. A broader α-helical contact footprint (~2.8 nm) is needed to displace TCF4.',
  },
  {
    id: 2,
    short: '2. i,i+4 / i,i+7 Ru RCM',
    title: 'α-Helix Extraction & Ruthenium Ring-Closing Metathesis',
    detail:
      'Two α,α-disubstituted olefin amino acids placed at i,i+4 (1 turn) or i,i+7 (2 turns) are stitched by Grubbs Ruthenium catalyst into a rigid all-hydrocarbon arch—cutting entropy loss and blocking proteases.',
  },
  {
    id: 3,
    short: '3. Display (10⁹–10¹³)',
    title: 'Phage & mRNA RaPID Library Screening',
    detail:
      'Massive genetic display libraries (10⁹ phage to 10¹³ cell-free RaPID mRNA macrocycles/helices) screen trillions of sequence variants to find sub-nanomolar binders.',
  },
  {
    id: 4,
    short: '4. Multi-Parameter SAR',
    title: 'Thousands of Variants: CAPA / NanoBiT vs. Hemolysis',
    detail:
      'Tight binding alone fails in vivo. Thousands of sequence, staple-geometry, and charge variants are profiled in CAPA/NanoBiT cytosolic-escape and RBC hemolysis assays to land inside the narrow clinical sweet spot (e.g., zolucatetide).',
  },
];

const HELICON_PRESETS = [
  {
    id: 'unstapled',
    label: 'Unstapled Linear Peptide (Chewed by Proteases)',
    tone: 'mut',
    hydro: 38,
    charge: 2,
    rigidity: 10,
    caption:
      '<strong>Unstapled linear α-helix:</strong> Unravels into a floppy random coil in water (high entropy penalty → weak K<sub>D</sub>) and gets rapidly shredded by serum and endosomal proteases (t<sub>1/2</sub> &lt; 10 min) before reaching β-catenin.',
  },
  {
    id: 'toxic',
    label: 'Too Hydrophobic / Cationic (Hemolysis & Renal Lysis!)',
    tone: 'mut',
    hydro: 90,
    charge: 8,
    rigidity: 82,
    caption:
      '<strong>Membrane-detergent trap (over-hydrophobic &amp; hyper-cationic):</strong> Enters cells rapidly—but by punching nonspecific pores straight through plasma membranes, causing severe RBC hemolysis and renal proximal tubular nephrotoxicity!',
  },
  {
    id: 'trapped',
    label: 'Too Polar (Trapped in Endosome)',
    tone: 'brake',
    hydro: 22,
    charge: 0,
    rigidity: 84,
    caption:
      '<strong>Endosomal trapping trap (too polar):</strong> Tight biochemical K<sub>D</sub> and protease resistance—yet after endocytosis the peptide stays permanently locked inside late endosomes/lysosomes. Fluorescence microscopy looks "bright inside cells," but CAPA/NanoBiT proves zero cytosolic β-catenin engagement!',
  },
  {
    id: 'clinical',
    label: 'Optimized Clinical Helicon (zolucatetide-class Sweet Spot)',
    tone: 'rx',
    hydro: 58,
    charge: 2,
    rigidity: 90,
    caption:
      '<strong>Pareto-optimal clinical Helicon (zolucatetide / FOG-001 class):</strong> Balanced amphipathic staple hydrophobicity, modest net charge (+2), and locked i,i+4/i,i+7 helicity achieve protease stability (&gt;24 h), clean endosomal escape (low CAPA CP50), sub-nM β-catenin:TCF4 displacement, and minimal hemolysis/renal risk.',
  },
];

export function mountHeliconLab(container) {
  let activeStep = 4;
  let activePreset = 'clinical';
  let hydro = 58; // 0..100
  let charge = 2; // -2..+9
  let rigidity = 90; // 0..100
  let rafId = null;
  let lastTs = performance.now();
  let t = 0;

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 4.2 · HELICON STAPLING PIPELINE &amp; 5-AXIS OPTIMIZATION LAB</div>
          <div class="figure-title">From Flat PPI Target &amp; 10<sup>13</sup> Display Libraries to Clean Cytosolic Escape</div>
        </div>
        <span class="badge badge-rx" data-hl="verdict">Pareto Sweet Spot ✓</span>
      </div>

      <!-- Step-by-Step Discovery Pipeline Strip -->
      <div class="tme-control-groups">
        <div class="tme-group-row ctrl-strip-scroll">
          <span class="tme-group-label">Discovery Step</span>
          ${HELICON_STEPS.map(
            (s) =>
              `<button type="button" class="ctrl-btn ${s.id === activeStep ? 'active-wt' : ''}" data-hl-step="${s.id}">${s.short}</button>`
          ).join('')}
        </div>
        <div class="tme-group-row ctrl-strip-scroll">
          <span class="tme-group-label">SAR Presets</span>
          ${HELICON_PRESETS.map(
            (p) =>
              `<button type="button" class="ctrl-btn ${p.id === activePreset ? `active-${p.tone}` : ''}" data-hl-preset="${p.id}">${p.label}</button>`
          ).join('')}
        </div>
      </div>

      <div class="figure-body">
        <div class="status-banner" style="margin-top:0;margin-bottom:14px;" data-hl="step-banner"></div>

        <!-- 3 Interactive Sliders -->
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-bottom:14px;padding:12px 14px;background:var(--paper);border:1px solid var(--hairline);border-radius:var(--radius-md);">
          <div>
            <div style="display:flex;justify-content:space-between;font-size:0.78rem;margin-bottom:4px;">
              <label for="hl-hydro" style="font-weight:600;">Staple Hydrophobicity</label>
              <span class="mono" data-hl="hydro-val">58</span>
            </div>
            <input id="hl-hydro" type="range" min="10" max="100" value="${hydro}" style="width:100%;accent-color:#1D4ED8;" data-hl="hydro" />
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;font-size:0.78rem;margin-bottom:4px;">
              <label for="hl-charge" style="font-weight:600;">Net Positive Charge (+Q)</label>
              <span class="mono" data-hl="charge-val">+2</span>
            </div>
            <input id="hl-charge" type="range" min="-2" max="9" value="${charge}" style="width:100%;accent-color:#0F766E;" data-hl="charge" />
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;font-size:0.78rem;margin-bottom:4px;">
              <label for="hl-rigidity" style="font-weight:600;">Helical Rigidity (RCM Staple)</label>
              <span class="mono" data-hl="rigidity-val">90%</span>
            </div>
            <input id="hl-rigidity" type="range" min="5" max="100" value="${rigidity}" style="width:100%;accent-color:#B45309;" data-hl="rigidity" />
          </div>
        </div>

        <!-- Live 4-Axis Telemetry -->
        <div class="tme-telemetry">
          <div class="telem-box">
            <div class="telem-label">Target K<sub>D</sub> (β-Cat)</div>
            <div class="telem-val" data-hl="kd">1.4 nM</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Cytosolic Escape (CAPA)</div>
            <div class="telem-val" data-hl="capa">0.4 µM · High</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Protease Half-Life</div>
            <div class="telem-val" data-hl="prot">&gt;24 h</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Hemolysis / Renal Risk</div>
            <div class="telem-val" data-hl="tox">Low (1.8%)</div>
          </div>
        </div>

        <div class="canvas-stage" style="border:1px solid var(--hairline);">
          <canvas data-hl="canvas" width="800" height="340" aria-label="Animated Helicon stapling pipeline and cellular membrane escape simulator"></canvas>
        </div>
      </div>

      <div class="figure-caption" data-hl="caption"></div>
    </div>
  `;

  const canvas = container.querySelector('[data-hl="canvas"]');
  const verdictEl = container.querySelector('[data-hl="verdict"]');
  const stepBannerEl = container.querySelector('[data-hl="step-banner"]');
  const hydroSlider = container.querySelector('[data-hl="hydro"]');
  const chargeSlider = container.querySelector('[data-hl="charge"]');
  const rigiditySlider = container.querySelector('[data-hl="rigidity"]');
  const hydroVal = container.querySelector('[data-hl="hydro-val"]');
  const chargeVal = container.querySelector('[data-hl="charge-val"]');
  const rigidityVal = container.querySelector('[data-hl="rigidity-val"]');
  const kdEl = container.querySelector('[data-hl="kd"]');
  const capaEl = container.querySelector('[data-hl="capa"]');
  const protEl = container.querySelector('[data-hl="prot"]');
  const toxEl = container.querySelector('[data-hl="tox"]');
  const captionEl = container.querySelector('[data-hl="caption"]');

  const SIM_W = 800;
  const SIM_H = 340;
  const { ctx, ro } = setupHiDpiCanvas(canvas, SIM_W, SIM_H);

  function computeMetrics() {
    // Biophysical model anchored to Bird et al. Nat Chem Biol 2016 & Peraro CAPA 2018:
    const unstapled = rigidity < 35;
    // Protease stability rises steeply with helical stapling
    const protHours = rigidity < 25 ? 0.12 : rigidity < 55 ? 2.5 : 8 + ((rigidity - 55) / 45) * 24;
    // Hemolysis / renal lysis climbs sharply when hydrophobicity > 70 or charge > 4
    const hydroExcess = Math.max(0, hydro - 64) * 1.45;
    const chargeExcess = Math.max(0, charge - 3.5) * 9.5;
    const lyticScore = Math.min(98, Math.max(1, Math.round(1.5 + hydroExcess * 0.9 + chargeExcess + (hydro > 72 && charge > 4 ? 22 : 0))));
    const isLytic = lyticScore >= 28;
    // Cytosolic escape (CAPA): needs moderate hydrophobicity (45..75), charge (+1..+5), and rigidity (>50)
    const hydroFit = Math.exp(-Math.pow((hydro - 60) / 22, 2));
    const chargeFit = Math.exp(-Math.pow((charge - 2.5) / 2.8, 2));
    const rigFit = Math.min(1, rigidity / 75);
    const escapeEff = unstapled ? 0.04 : isLytic ? 0.85 : Math.max(0.05, Math.min(0.95, hydroFit * chargeFit * rigFit * 1.05));
    const isTrapped = !unstapled && !isLytic && escapeEff < 0.38;

    // Target KD: best when rigidity high and hydrophobicity balanced (50..70)
    const kdNm = unstapled
      ? Math.round(280 + (35 - rigidity) * 14)
      : Number((0.9 + Math.abs(hydro - 58) * 0.14 + Math.max(0, 85 - rigidity) * 0.25).toFixed(1));

    const capaUm = escapeEff > 0.72 ? (0.3 + (1 - escapeEff) * 1.6).toFixed(2) : escapeEff > 0.38 ? (1.8 + (0.72 - escapeEff) * 10).toFixed(1) : '>25';

    let regime = 'sweet';
    let badgeText = 'Pareto Sweet Spot ✓';
    let badgeTone = 'rx';
    if (unstapled) {
      regime = 'chewed';
      badgeText = 'Protease Cleaved ✕';
      badgeTone = 'mut';
    } else if (isLytic) {
      regime = 'lytic';
      badgeText = 'Hemolysis / Renal Lysis ⚠';
      badgeTone = 'mut';
    } else if (isTrapped) {
      regime = 'trapped';
      badgeText = 'Trapped in Endosome ⚠';
      badgeTone = 'brake';
    } else if (escapeEff < 0.65 || kdNm > 12) {
      regime = 'suboptimal';
      badgeText = 'Sub-Optimal Margin';
      badgeTone = 'wt';
    }

    return { protHours, lyticScore, escapeEff, kdNm, capaUm, regime, badgeText, badgeTone };
  }

  function syncUi(customCaption = null) {
    hydroVal.textContent = String(hydro);
    chargeVal.textContent = charge >= 0 ? `+${charge}` : String(charge);
    rigidityVal.textContent = `${rigidity}%`;

    const m = computeMetrics();
    verdictEl.textContent = m.badgeText;
    verdictEl.className = `badge badge-${m.badgeTone}`;

    kdEl.textContent = `${m.kdNm} nM`;
    kdEl.style.color = m.kdNm <= 8 ? '#0F766E' : m.kdNm > 50 ? '#B91C1C' : '#18181B';

    capaEl.textContent =
      m.regime === 'lytic'
        ? 'Lytic Artifact ⚠'
        : m.capaUm === '>25'
        ? '>25 µM (Trapped)'
        : `${m.capaUm} µM · ${m.escapeEff > 0.7 ? 'Clean' : 'Modest'}`;
    capaEl.style.color = m.regime === 'sweet' ? '#0F766E' : m.regime === 'lytic' || m.regime === 'chewed' ? '#B91C1C' : '#B45309';

    protEl.textContent = m.protHours < 1 ? `${Math.round(m.protHours * 60)} min` : m.protHours >= 24 ? '>24 h' : `${m.protHours.toFixed(1)} h`;
    protEl.style.color = m.protHours >= 12 ? '#0F766E' : m.protHours < 2 ? '#B91C1C' : '#B45309';

    toxEl.textContent = m.lyticScore >= 28 ? `SEVERE (${m.lyticScore}%)` : m.lyticScore >= 12 ? `Caution (${m.lyticScore}%)` : `Low (${m.lyticScore}%)`;
    toxEl.style.color = m.lyticScore >= 28 ? '#B91C1C' : m.lyticScore >= 12 ? '#B45309' : '#0F766E';

    const stepObj = HELICON_STEPS.find((s) => s.id === activeStep);
    stepBannerEl.innerHTML = `<strong>Step ${stepObj.id} · ${stepObj.title}:</strong> ${stepObj.detail}`;

    container.querySelectorAll('[data-hl-step]').forEach((b) => {
      b.className = `ctrl-btn ${Number(b.dataset.hlStep) === activeStep ? 'active-wt' : ''}`;
    });
    container.querySelectorAll('[data-hl-preset]').forEach((b) => {
      const p = HELICON_PRESETS.find((x) => x.id === b.dataset.hlPreset);
      b.className = `ctrl-btn ${p.id === activePreset ? `active-${p.tone}` : ''}`;
    });

    if (customCaption) {
      captionEl.innerHTML = customCaption;
    } else if (activePreset) {
      const p = HELICON_PRESETS.find((x) => x.id === activePreset);
      if (p) captionEl.innerHTML = p.caption;
    } else {
      captionEl.innerHTML =
        m.regime === 'sweet'
          ? '<strong>Custom parameters inside Pareto window:</strong> Balanced amphipathic staple hydrophobicity, modest net charge, and locked RCM helicity allow endosomal escape and β-catenin:TCF4 blockade without lysing red blood cells.'
          : m.regime === 'lytic'
          ? '<strong>Membrane-lysis hazard:</strong> Excessive hydrophobicity and/or cationic charge (+Q) turns the stapled helix into a nonspecific detergent—destroying erythrocyte and renal tubular membranes.'
          : m.regime === 'chewed'
          ? '<strong>Proteolytic instability:</strong> Without sufficient i,i+4 / i,i+7 hydrocarbon stapling rigidity, proteases rapidly cleave the exposed peptide backbone.'
          : '<strong>Endosomal trapping:</strong> Peptide enters endosomes but lacks the balanced amphipathic character required to escape into the cytosol (high CAPA CP50).';
    }
  }

  container.querySelectorAll('[data-hl-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeStep = Number(btn.dataset.hlStep);
      syncUi();
    });
  });

  container.querySelectorAll('[data-hl-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = HELICON_PRESETS.find((x) => x.id === btn.dataset.hlPreset);
      activePreset = p.id;
      hydro = p.hydro;
      charge = p.charge;
      rigidity = p.rigidity;
      hydroSlider.value = String(hydro);
      chargeSlider.value = String(charge);
      rigiditySlider.value = String(rigidity);
      syncUi(p.caption);
    });
  });

  [hydroSlider, chargeSlider, rigiditySlider].forEach((sl) => {
    sl.addEventListener('input', () => {
      hydro = Number(hydroSlider.value);
      charge = Number(chargeSlider.value);
      rigidity = Number(rigiditySlider.value);
      activePreset = null;
      syncUi();
    });
  });

  syncUi();

  function drawHelixGlyph(cx, cy, stapled, scale = 1, color = '#0F766E') {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let x = -14; x <= 14; x += 2) {
      const y = stapled ? Math.sin(x * 0.52) * 5 : Math.sin(x * 0.25 + t * 5) * 6;
      if (x === -14) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    if (stapled) {
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -4, 9, Math.PI, 0);
      ctx.stroke();
    }
    ctx.restore();
  }

  function draw(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    t += dt;
    const m = computeMetrics();

    ctx.clearRect(0, 0, SIM_W, SIM_H);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, SIM_W, SIM_H);

    // LEFT PANEL (x: 0..255): Discovery Pipeline Schematic synchronized to activeStep!
    ctx.fillStyle = '#FAF9F6';
    ctx.fillRect(0, 0, 256, SIM_H);
    ctx.strokeStyle = '#E4E4E7';
    ctx.beginPath();
    ctx.moveTo(256, 0);
    ctx.lineTo(256, SIM_H);
    ctx.stroke();

    ctx.fillStyle = '#71717A';
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`PIPELINE FOCUS · STEP ${activeStep}/4`, 14, 22);

    if (activeStep === 1) {
      // Flat β-catenin armadillo surface vs small molecule bouncing off
      drawRoundedBox(ctx, 22, 118, 212, 62, 18, '#FEE2E2', '#B91C1C', 2);
      ctx.fillStyle = '#991B1B';
      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('β-CATENIN GROOVE (~2,000 Å²)', 128, 152);
      const bounceY = 72 + Math.abs(Math.sin(t * 2.6)) * 34;
      drawChip(ctx, 76, bounceY, 86, 22, '#F3F1EB', '#71717A', '1 nm Pill ✕', '#52525B', 8.5);
      drawHelixGlyph(182, 106, true, 1.4, '#0F766E');
      ctx.fillStyle = '#0F766E';
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.fillText('2.8 nm α-Helix ✓', 182, 86);
      ctx.fillStyle = '#52525B';
      ctx.font = '500 9.5px "Inter", sans-serif';
      ctx.fillText('No deep ATP pocket → requires', 128, 224);
      ctx.fillText('broad amphipathic helix grip', 128, 239);
    } else if (activeStep === 2) {
      // Ruthenium RCM closing i,i+4 / i,i+7 olefin chains
      const close = (Math.sin(t * 1.9 - Math.PI / 2) + 1) / 2;
      ctx.strokeStyle = '#0F766E';
      ctx.lineWidth = 4;
      ctx.beginPath();
      for (let x = 36; x <= 220; x += 4) {
        const y = 165 + Math.sin((x - 36) * 0.14) * 18;
        if (x === 36) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Two olefin arms closing together!
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(86, 148);
      ctx.quadraticCurveTo(106, 98, 128 - (1 - close) * 18, 102);
      ctx.moveTo(170, 148);
      ctx.quadraticCurveTo(150, 98, 128 + (1 - close) * 18, 102);
      ctx.stroke();

      drawChip(ctx, 128, 72, 118, 24, '#FEF3C7', '#B45309', close > 0.7 ? 'C=C STAPLED ✓' : 'Grubbs Ru RCM', '#92400E', 8.5);
      ctx.fillStyle = '#1D4ED8';
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('i', 86, 198);
      ctx.fillText('i+4 / i+7', 170, 198);
      ctx.fillStyle = '#52525B';
      ctx.font = '500 9.5px "Inter", sans-serif';
      ctx.fillText('Hydrocarbon brace locks helix', 128, 242);
      ctx.fillText('& shields amide bonds from lysis', 128, 258);
    } else if (activeStep === 3) {
      // Display library funnel: 10^13 -> 10^6 -> 10^3 -> Hits
      const tiers = [
        { y: 56, w: 208, label: 'RaPID mRNA / Phage: 10¹³', fill: '#EFF6FF', stroke: '#1D4ED8' },
        { y: 112, w: 160, label: 'Affinity Panning: ~10⁵', fill: '#EEF2FF', stroke: '#4338CA' },
        { y: 168, w: 118, label: 'Stapled SAR: ~2,000', fill: '#FFFBEB', stroke: '#B45309' },
        { y: 224, w: 86, label: 'Leads: <5', fill: '#F0FDFA', stroke: '#0F766E' },
      ];
      tiers.forEach((tr) => {
        drawRoundedBox(ctx, 128 - tr.w / 2, tr.y, tr.w, 34, 6, tr.fill, tr.stroke, 1.6);
        ctx.fillStyle = '#18181B';
        ctx.font = '600 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(tr.label, 128, tr.y + 20);
      });
      // Animated falling particle through funnel
      const fy = 56 + ((t * 58) % 200);
      ctx.beginPath();
      ctx.arc(128 + Math.sin(t * 6) * 14, fy, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#0F766E';
      ctx.fill();
      ctx.fillStyle = '#52525B';
      ctx.font = '500 9px "Inter", sans-serif';
      ctx.fillText('Trillions screened → thousands', 128, 286);
      ctx.fillText('optimized for cytosolic entry', 128, 300);
    } else {
      // Step 4: Pareto Scatter Plot (CAPA Escape vs Hemolysis Safety)
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(26, 46, 206, 196);
      ctx.strokeStyle = '#D4D4D8';
      ctx.strokeRect(26, 46, 206, 196);

      // Green Pareto sweet spot box in top-right (high escape, low hemolysis)
      ctx.fillStyle = '#F0FDFA';
      ctx.fillRect(142, 46, 90, 82);
      ctx.strokeStyle = '#0F766E';
      ctx.setLineDash([3, 3]);
      ctx.strokeRect(142, 46, 90, 82);
      ctx.setLineDash([]);
      ctx.fillStyle = '#0F766E';
      ctx.font = '700 7.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('PARETO ZONE', 187, 60);

      // Background cloud of ~40 failed SAR variants
      for (let i = 0; i < 42; i++) {
        const vx = 38 + ((i * 47) % 180);
        const vy = 62 + ((i * 73) % 168);
        if (vx > 144 && vy < 126 && i % 7 !== 0) continue; // rare in Pareto zone!
        ctx.beginPath();
        ctx.arc(vx, vy, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = '#D4D4D8';
        ctx.fill();
      }

      // Live active candidate dot!
      const px = 38 + m.escapeEff * 182;
      const py = 56 + (m.lyticScore / 100) * 176;
      ctx.beginPath();
      ctx.arc(px, py, 7, 0, Math.PI * 2);
      ctx.fillStyle = m.regime === 'sweet' ? '#0F766E' : m.regime === 'lytic' || m.regime === 'chewed' ? '#B91C1C' : '#B45309';
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#52525B';
      ctx.font = '600 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CAPA CYTOSOLIC ESCAPE →', 128, 258);
      ctx.save();
      ctx.translate(15, 144);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText('← SAFER · HEMOLYSIS RISK →', 0, 0);
      ctx.restore();
      ctx.fillStyle = '#52525B';
      ctx.font = '500 9px "Inter", sans-serif';
      ctx.fillText('Live dot tracks your 3 sliders', 128, 286);
      ctx.fillText('across ~2,000 SAR variants', 128, 300);
    }

    // RIGHT PANEL (x: 256..800): Live Cell Membrane, Endosome, Cytosol, β-Catenin & RBC Safety Monitor
    ctx.fillStyle = '#71717A';
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('LIVE BIOPHYSICS · MEMBRANE UPTAKE, ENDOSOMAL ESCAPE & SAFETY', 274, 22);

    // Extracellular zone (272..392)
    ctx.fillStyle = '#EFF6FF';
    ctx.fillRect(272, 34, 120, 286);
    ctx.fillStyle = '#1D4ED8';
    ctx.font = '700 8px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('EXTRACELLULAR', 332, 49);

    // Plasma Membrane (392..414) — ruptures visually when lytic!
    ctx.fillStyle = m.regime === 'lytic' ? '#FEE2E2' : '#FEF3C7';
    ctx.fillRect(392, 34, 22, 286);
    ctx.strokeStyle = m.regime === 'lytic' ? '#B91C1C' : '#D97706';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(392, 34, 22, 286);
    if (m.regime === 'lytic') {
      // Jagged pore holes in membrane
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(390, 96, 26, 18);
      ctx.fillRect(390, 174, 26, 22);
      ctx.fillStyle = '#B91C1C';
      ctx.font = '700 8px "JetBrains Mono", monospace';
      ctx.fillText('PORES!', 403, 148);
    }

    // Cytosol & Nucleus zone (414..784)
    ctx.fillStyle = '#FAF9F6';
    ctx.fillRect(414, 34, 370, 286);
    ctx.fillStyle = '#52525B';
    ctx.font = '700 8px "JetBrains Mono", monospace';
    ctx.fillText('CYTOSOL & NUCLEUS (CAPA / NanoBiT READOUT)', 600, 49);

    // Endosome vesicle inside cytosol
    const endoX = 502;
    const endoY = 132;
    ctx.beginPath();
    ctx.arc(endoX, endoY, 44, 0, Math.PI * 2);
    ctx.fillStyle = m.regime === 'trapped' ? '#FEF3C7' : '#F3F1EB';
    ctx.strokeStyle = m.regime === 'trapped' ? '#B45309' : '#A1A1AA';
    ctx.lineWidth = 2;
    ctx.setLineDash(m.regime === 'sweet' ? [6, 4] : []);
    ctx.fill();
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#52525B';
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.fillText('ENDOSOME', endoX, endoY - 26);
    ctx.font = '600 8px "Inter", sans-serif';
    ctx.fillText(m.regime === 'trapped' ? 'TRAPPED!' : m.regime === 'sweet' ? 'Clean Escape →' : 'pH 5.5', endoX, endoY + 34);

    // β-Catenin:TCF4 target complex on far right
    const engaged = m.regime === 'sweet' || m.regime === 'suboptimal';
    drawRoundedBox(ctx, 616, 80, 152, 54, 14, '#FEE2E2', '#B91C1C', 2);
    ctx.fillStyle = '#991B1B';
    ctx.font = '700 10px "JetBrains Mono", monospace';
    ctx.fillText('β-CATENIN', 692, 104);
    ctx.font = '500 8.5px "Inter", sans-serif';
    ctx.fillText(engaged ? 'Helicon Bound ✓' : 'Active Wnt Signal', 692, 120);

    const tcfShift = engaged ? 36 : 0;
    drawChip(
      ctx,
      692,
      154 + tcfShift,
      132,
      26,
      engaged ? '#F3F1EB' : '#FEF2F2',
      engaged ? '#A1A1AA' : '#B91C1C',
      engaged ? 'TCF4 DISPLACED ✕' : 'TCF4 BOUND (ON)',
      engaged ? '#71717A' : '#991B1B',
      8.5
    );

    // Bottom Safety Monitor: RBC & Renal Tubular Cell
    drawRoundedBox(
      ctx,
      432,
      238,
      336,
      68,
      8,
      m.regime === 'lytic' ? '#FEF2F2' : '#F0FDFA',
      m.regime === 'lytic' ? '#B91C1C' : '#99F6E4',
      m.regime === 'lytic' ? 2 : 1.5
    );
    ctx.beginPath();
    ctx.arc(466, 272, 18, 0, Math.PI * 2);
    ctx.fillStyle = m.regime === 'lytic' ? '#FCA5A5' : '#FEE2E2';
    ctx.strokeStyle = '#B91C1C';
    ctx.lineWidth = 2;
    if (m.regime === 'lytic') ctx.setLineDash([4, 3]);
    ctx.fill();
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#991B1B';
    ctx.font = '700 8px "JetBrains Mono", monospace';
    ctx.fillText('RBC', 466, 275);

    ctx.textAlign = 'left';
    ctx.fillStyle = m.regime === 'lytic' ? '#B91C1C' : '#0F766E';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.fillText(
      m.regime === 'lytic' ? '⚠ HEMOLYSIS & RENAL TUBULAR LYSIS!' : 'RBC & RENAL TUBULAR SAFETY: INTACT ✓',
      496,
      264
    );
    ctx.fillStyle = '#52525B';
    ctx.font = '500 9px "Inter", sans-serif';
    ctx.fillText(
      m.regime === 'lytic'
        ? `Estimated lysis: ${m.lyticScore}% — reduce hydrophobicity or +Q charge.`
        : `Estimated lysis: ${m.lyticScore}% · Safe therapeutic window preserved.`,
      496,
      284
    );

    // Animate Peptides based on regime
    for (let i = 0; i < 5; i++) {
      const p = (t * 0.3 + i / 5) % 1;
      if (m.regime === 'chewed') {
        // Proteases snip floppy peptide in extracellular space!
        const px = 294 + p * 84;
        const py = 84 + i * 44;
        if (p < 0.55) {
          drawHelixGlyph(px, py, false, 0.9, '#B45309');
        } else {
          ctx.fillStyle = '#B91C1C';
          ctx.beginPath();
          ctx.arc(px - 6, py - 3, 2.5, 0, Math.PI * 2);
          ctx.arc(px + 5, py + 4, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
        if (i === 2) {
          ctx.fillStyle = '#B91C1C';
          ctx.font = '700 8px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText('PROTEASE', 345, 72);
          ctx.fillText('SNIP ✕', 345, 83);
        }
      } else if (m.regime === 'trapped') {
        // Enters endosome and orbits endlessly inside!
        const ang = t * 2.2 + i * 1.25;
        drawHelixGlyph(endoX + Math.cos(ang) * 18, endoY + Math.sin(ang) * 14, true, 0.85, '#B45309');
      } else if (m.regime === 'lytic') {
        // Blasts straight through ruptured membrane pores & hits RBC!
        const px = 300 + p * 220;
        const py = i < 3 ? 105 + i * 38 : 258 + (i - 3) * 18;
        drawHelixGlyph(px, py, true, 0.9, '#B91C1C');
      } else {
        // Clean endocytosis -> endosomal escape -> binds β-catenin!
        let px, py;
        if (p < 0.35) {
          const f = p / 0.35;
          px = 310 + f * 192;
          py = 132 + Math.sin(t * 3 + i) * 8;
        } else {
          const f = (p - 0.35) / 0.65;
          px = 502 + f * 186;
          py = 132 + (i - 2) * 8 * (1 - f);
        }
        drawHelixGlyph(px, py, true, 0.92, '#0F766E');
      }
    }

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
// 3. Synthetic Biology, Expanded Genetic Code, ADC & AI De Novo Design Lab
// ============================================================================

const SYNBIO_MODES = [
  {
    id: 'random_peg',
    label: '1. Random PEG (NKTR-214)',
    badge: 'Random PEG Hydrolysis Failure',
    tone: 'mut',
    caption:
      '<strong>Random chemical PEGylation (NKTR-214 / bempegaldesleukin):</strong> Releasable PEG esters attached stochastically across lysines hydrolyze continuously in blood at pH 7.4—dripping picomolar active IL-2 onto ultra-high-affinity CD25+ Tregs and lung endothelium (failed Phase 3 PIVOT IO-001: 27.7% vs. 36.0% ORR for nivolumab alone).',
  },
  {
    id: 'six_letter',
    label: '2. 6-Letter DNA (SAR444245)',
    badge: 'dNaM–dTPT3 · P65 Click PEG',
    tone: 'wt',
    caption:
      '<strong>Six-letter semi-synthetic DNA (dNaM–dTPT3, AXC/GYT codons) &amp; honest clinical lesson:</strong> Orthogonal tRNA inserts one click-ready non-natural amino acid (AzK) at P65 in IL-2, where DBCO-PEG (30 kDa) permanently blocks CD25 without blood hydrolysis. Yet SAR444245 (THOR-707) was discontinued in Jan 2025: deleting CD25 fed a massive peripheral βγ NK-cell sink while starving activated CD25+ tumor CD8+ killers—motivating cis-targeted AB248 / PD-1×IL-2, αβ-biased STK-012, and protease-caged WTX-124.',
  },
  {
    id: 'adc_conj',
    label: '3. Site-Specific ADC & Linkers',
    badge: 'THIOMAB · GGFG vs SMCC · Dual',
    tone: 'rx',
    caption:
      '<strong>Precision ADC conjugation &amp; linker math:</strong> Stochastic DAR 0–8 mixtures suffer fast liver clearance of hydrophobic DAR 8 species and target competition from DAR 0 naked mAbs. Site-specific THIOMAB engineering yields uniform DAR 4, hydrophilic GGFG linkers enable uniform DAR 8 with membrane-permeable bystander killing (T-DXd vs. non-cleavable SMCC T-DM1), and Next-Gen dual-payload ADCs (KH815) hit clonal resistance upfront.',
  },
  {
    id: 'ai_denovo',
    label: '4. AI De Novo Design',
    badge: 'RFdiffusion → MPNN → Boltz-2 → FEP+',
    tone: 'rx',
    caption:
      '<strong>Generative structural drug design stack:</strong> RFdiffusion sculpts a novel 4-helix cytokine mimetic (Neo-2/15-class) or smooth-target binder from 3D Gaussian noise; ProteinMPNN predicts foldable sequences; AlphaFold 3 &amp; Boltz-2 co-fold complexes and filter binding affinity; and FEP+ refines small-molecule ΔΔG within ~1 kcal/mol before synthesis.',
  },
];

export function mountSynBioLab(container) {
  let mode = 'six_letter';
  let adcSub = 'thiomab'; // 'random' | 'thiomab' | 'bystander' | 'dual'
  let aiNoiseStep = 0; // 0 = auto cycle, or manual slider 0..50
  let aiAuto = true;
  let rafId = null;
  let lastTs = performance.now();
  let t = 0;

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 4.3 · SYNTHETIC BIOLOGY, BIOCONJUGATION &amp; GENERATIVE AI LAB</div>
          <div class="figure-title" data-sb="title">Expanded Genetic Code (6-Letter DNA) &amp; Precision Biologic Engineering</div>
        </div>
        <span class="badge badge-wt" data-sb="badge">dNaM–dTPT3 · P65 Click PEG</span>
      </div>

      <div class="figure-controls ctrl-strip-scroll" data-sb="tabs">
        ${SYNBIO_MODES.map(
          (m) => `<button type="button" class="ctrl-btn ${m.id === mode ? `active-${m.tone}` : ''}" data-sb-mode="${m.id}">${m.label}</button>`
        ).join('')}
      </div>

      <div class="figure-controls ctrl-strip-scroll" data-sb="subbar" style="display:none;background:#FDFCFA;"></div>

      <div class="figure-body">
        <div class="canvas-stage" style="border:1px solid var(--hairline);">
          <canvas data-sb="canvas" width="800" height="350" aria-label="Interactive synthetic biology, expanded genetic code, ADC conjugation, and AI de novo design visualizer"></canvas>
        </div>
      </div>

      <div class="figure-caption" data-sb="caption"></div>
    </div>
  `;

  const canvas = container.querySelector('[data-sb="canvas"]');
  const titleEl = container.querySelector('[data-sb="title"]');
  const badgeEl = container.querySelector('[data-sb="badge"]');
  const subbarEl = container.querySelector('[data-sb="subbar"]');
  const captionEl = container.querySelector('[data-sb="caption"]');

  const SIM_W = 800;
  const SIM_H = 350;
  const { ctx, ro } = setupHiDpiCanvas(canvas, SIM_W, SIM_H);

  function renderSubbar() {
    const meta = SYNBIO_MODES.find((m) => m.id === mode);
    titleEl.textContent = meta.label;
    badgeEl.textContent = meta.badge;
    badgeEl.className = `badge badge-${meta.tone}`;
    captionEl.innerHTML = meta.caption;

    container.querySelectorAll('[data-sb-mode]').forEach((b) => {
      const item = SYNBIO_MODES.find((x) => x.id === b.dataset.sbMode);
      b.className = `ctrl-btn ${item.id === mode ? `active-${item.tone}` : ''}`;
    });

    if (mode === 'adc_conj') {
      subbarEl.style.display = 'flex';
      subbarEl.innerHTML = `
        <span class="tme-group-label" style="min-width:auto;">ADC Architecture:</span>
        <button type="button" class="ctrl-btn ${adcSub === 'random' ? 'active-mut' : ''}" data-adc="random">Stochastic DAR 0–8 (Liver Sink)</button>
        <button type="button" class="ctrl-btn ${adcSub === 'thiomab' ? 'active-rx' : ''}" data-adc="thiomab">THIOMAB Site-Specific (DAR 4)</button>
        <button type="button" class="ctrl-btn ${adcSub === 'bystander' ? 'active-wt' : ''}" data-adc="bystander">GGFG Bystander vs. SMCC</button>
        <button type="button" class="ctrl-btn ${adcSub === 'dual' ? 'active-rx' : ''}" data-adc="dual">Dual-Payload ADC (KH815)</button>
      `;
      subbarEl.querySelectorAll('[data-adc]').forEach((b) =>
        b.addEventListener('click', () => {
          adcSub = b.dataset.adc;
          renderSubbar();
        })
      );
    } else if (mode === 'ai_denovo') {
      subbarEl.style.display = 'flex';
      subbarEl.innerHTML = `
        <span class="tme-group-label" style="min-width:auto;">Diffusion Denoising:</span>
        <button type="button" class="ctrl-btn ${aiAuto ? 'active-rx' : ''}" data-ai-auto="1">${aiAuto ? 'Auto-Denoising ●' : 'Resume Auto'}</button>
        <label style="font-size:0.78rem;color:var(--ink-secondary);display:inline-flex;align-items:center;gap:8px;">
          Step t = <span class="mono" data-ai-tval>${aiNoiseStep}</span>
          <input type="range" min="0" max="50" value="${aiNoiseStep}" data-ai-slider style="width:150px;accent-color:#0F766E;" />
        </label>
        <span class="mono" style="font-size:0.72rem;color:var(--ink-muted);">50 = Gaussian Noise · 0 = Folded Binder</span>
      `;
      const autoBtn = subbarEl.querySelector('[data-ai-auto]');
      const sl = subbarEl.querySelector('[data-ai-slider]');
      const tv = subbarEl.querySelector('[data-ai-tval]');
      autoBtn.addEventListener('click', () => {
        aiAuto = !aiAuto;
        renderSubbar();
      });
      sl.addEventListener('input', () => {
        aiAuto = false;
        aiNoiseStep = Number(sl.value);
        tv.textContent = String(aiNoiseStep);
        autoBtn.className = 'ctrl-btn';
        autoBtn.textContent = 'Resume Auto';
      });
    } else {
      subbarEl.style.display = 'none';
      subbarEl.innerHTML = '';
    }
  }

  container.querySelectorAll('[data-sb-mode]').forEach((b) => {
    b.addEventListener('click', () => {
      mode = b.dataset.sbMode;
      t = 0;
      renderSubbar();
    });
  });

  renderSubbar();

  function draw(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    t += dt;
    const cyc = (Math.sin(t * 1.5 - Math.PI / 2) + 1) / 2;

    ctx.clearRect(0, 0, SIM_W, SIM_H);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, SIM_W, SIM_H);

    if (mode === 'random_peg') {
      // Left: Heterogeneous random PEG-IL-2 undergoing pH 7.4 blood hydrolysis
      drawRoundedBox(ctx, 18, 22, 370, 304, 8, '#FAF9F6', '#E4E4E7');
      ctx.fillStyle = '#991B1B';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('RANDOM LYSINE PEGYLATION (NKTR-214) IN pH 7.4 BLOOD', 32, 42);

      // Draw 3 heterogeneous positional isomers shedding PEG chains
      const isomers = [
        { x: 105, y: 126, pegs: 6, label: '6-PEG Isomer' },
        { x: 240, y: 112, pegs: 3, label: '3-PEG Isomer' },
        { x: 175, y: 224, pegs: 1, label: '1-PEG (Active!)' },
      ];
      isomers.forEach((iso, idx) => {
        ctx.beginPath();
        ctx.arc(iso.x, iso.y, 26, 0, Math.PI * 2);
        ctx.fillStyle = idx === 2 ? '#FEE2E2' : '#FEF3C7';
        ctx.strokeStyle = idx === 2 ? '#B91C1C' : '#B45309';
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#18181B';
        ctx.font = '700 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('IL-2', iso.x, iso.y + 3);

        // Wavy PEG chains — shedding off via hydrolysis!
        for (let k = 0; k < iso.pegs; k++) {
          const ang = (k / Math.max(1, iso.pegs)) * Math.PI * 2 + idx;
          const detached = (k + idx) % 2 === 0 ? cyc * 24 : 0;
          const sx = iso.x + Math.cos(ang) * (27 + detached);
          const sy = iso.y + Math.sin(ang) * (27 + detached);
          const ex = iso.x + Math.cos(ang) * (46 + detached);
          const ey = iso.y + Math.sin(ang) * (46 + detached);
          ctx.strokeStyle = detached > 8 ? '#B91C1C' : '#B45309';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(ex, ey);
          ctx.stroke();
        }
        ctx.fillStyle = '#52525B';
        ctx.font = '600 8.5px "JetBrains Mono", monospace';
        ctx.fillText(iso.label, iso.x, iso.y + 44);
      });

      ctx.fillStyle = '#B91C1C';
      ctx.font = '700 9px "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('OH⁻ hydrolysis at pH 7.4 snaps PEG esters off in bloodstream →', 203, 304);

      // Right: Downstream picomolar Treg & Endothelial activation + PIVOT IO-001 verdict
      drawRoundedBox(ctx, 412, 22, 370, 304, 8, '#FEF2F2', '#FECACA');
      ctx.fillStyle = '#991B1B';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('CONSEQUENCE: PICOMOLAR CD25 (αβγ) LEAKAGE', 428, 42);

      const targets = [
        { y: 100, title: 'FOXP3+ Treg (High-Affinity αβγ)', note: 'Picomolar shed IL-2 expands Tregs ⚠', color: '#B91C1C' },
        { y: 174, title: 'Lung Endothelium (αβγ)', note: 'Capillary leak & hypotension risk ⚠', color: '#B45309' },
        { y: 248, title: 'PIVOT IO-001 Phase 3 (NCT03635983)', note: '27.7% ORR (+Nivo) vs 36.0% Nivo alone ✕', color: '#991B1B' },
      ];
      targets.forEach((tg) => {
        drawRoundedBox(ctx, 430, tg.y - 26, 334, 56, 6, '#FFFFFF', '#FECACA', 1.4);
        ctx.fillStyle = tg.color;
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.fillText(tg.title, 444, tg.y - 4);
        ctx.fillStyle = '#52525B';
        ctx.font = '600 9.5px "Inter", sans-serif';
        ctx.fillText(tg.note, 444, tg.y + 15);
      });
    } else if (mode === 'six_letter') {
      // Left Half (x: 16..420): Animated Ribosome reading 6-letter synthetic codon (AXC/GYT) -> AzK at P65 -> DBCO-PEG permanent click!
      drawRoundedBox(ctx, 16, 20, 412, 310, 8, '#FAF9F6', '#D4D4D8');
      ctx.fillStyle = '#1D4ED8';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('6-LETTER SEMI-SYNTHETIC DNA (dNaM–dTPT3) → P65 CLICK PEG', 30, 40);

      // Synthetic mRNA track with unnatural base X (dNaM)
      const codons = ['AUG', 'CCG', 'AXC', 'GCA', 'UUC'];
      const riboX = 186;
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(34, 120);
      ctx.lineTo(408, 120);
      ctx.stroke();

      // Ribosome housing around AXC
      drawRoundedBox(ctx, riboX - 44, 62, 88, 76, 22, '#EFF6FF', '#1D4ED8', 2);
      ctx.fillStyle = '#1E3A8A';
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('RIBOSOME', riboX, 78);

      codons.forEach((c, idx) => {
        const cx = 66 + idx * 60;
        const isUnnat = c === 'AXC';
        drawRoundedBox(ctx, cx - 22, 106, 44, 26, 4, isUnnat ? '#CCFBF1' : '#FFFFFF', isUnnat ? '#0F766E' : '#CBD5E1', isUnnat ? 2 : 1.2);
        ctx.fillStyle = isUnnat ? '#0F766E' : '#18181B';
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.fillText(c, cx, 123);
      });

      // Orthogonal tRNA (GYT anticodon) dropping AzK into P65
      const tY = 82 + Math.sin(t * 2.5) * 4;
      drawChip(ctx, riboX, tY + 8, 70, 20, '#EEF2FF', '#4338CA', 'tRNA(GYT)', '#4338CA', 8);
      ctx.fillStyle = '#0F766E';
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.fillText('dNaM–dTPT3 Unnatural Base Pair', 222, 152);

      // Emerging IL-2 protein with single surgical AzK at P65 + Copper-free DBCO-PEG clicking in!
      drawArrow(ctx, 222, 162, 222, 186, '#1D4ED8', 2);
      ctx.beginPath();
      ctx.arc(140, 240, 40, 0, Math.PI * 2);
      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 2.2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1E3A8A';
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText('IL-2', 140, 236);
      ctx.font = '600 8.5px "JetBrains Mono", monospace';
      ctx.fillText('P65 = AzK', 140, 250);

      // DBCO-PEG (30 kDa) snapping permanently onto P65!
      const clickX = 292 - cyc * 88;
      drawChip(ctx, clickX, 240, 126, 28, '#CCFBF1', '#0F766E', 'DBCO-PEG 30 kDa', '#0F766E', 9);
      ctx.fillStyle = '#0F766E';
      ctx.font = '700 9px "Inter", sans-serif';
      ctx.fillText(
        cyc > 0.72 ? 'Permanent covalent triazole lock → CD25 blocked forever ✓' : 'Copper-free click chemistry targeting single P65 AzK site…',
        222,
        304
      );

      // Right Half (x: 444..784): Honest Clinical Ceiling of Non-α IL-2 + Cis/Masked/αβ Pivot
      drawRoundedBox(ctx, 444, 20, 340, 310, 8, '#FFFDF7', '#FDE68A', 1.6);
      ctx.fillStyle = '#92400E';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('WHY EVEN PERFECT NON-α IL-2 HIT A CEILING', 458, 40);

      // Two biological bottlenecks
      drawRoundedBox(ctx, 458, 54, 312, 62, 6, '#FEF2F2', '#FECACA');
      ctx.fillStyle = '#B91C1C';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.fillText('1. Peripheral βγ Blood NK Sink', 470, 74);
      ctx.fillStyle = '#52525B';
      ctx.font = '500 9px "Inter", sans-serif';
      ctx.fillText('Blood NK cells express abundant IL-2Rβγ → soak up', 470, 91);
      ctx.fillText('non-α drug & cap tolerated dose (SAR444245 halted 2025).', 470, 105);

      drawRoundedBox(ctx, 458, 124, 312, 62, 6, '#FFFBEB', '#FDE68A');
      ctx.fillStyle = '#92400E';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.fillText('2. Lost CD25+ Surge on Tumor CD8+ T-Cells', 470, 144);
      ctx.fillStyle = '#52525B';
      ctx.font = '500 9px "Inter", sans-serif';
      ctx.fillText('Antigen-experienced intratumoral CD8+ killers express', 470, 161);
      ctx.fillText('CD25—deleting α stripped their strongest expansion cue.', 470, 175);

      // Next-Gen Cis/Masked/αβ IL-2 Solutions Box
      drawRoundedBox(ctx, 458, 198, 312, 118, 6, '#F0FDFA', '#99F6E4', 1.6);
      ctx.fillStyle = '#0F766E';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.fillText('CIS / MASKED / αβ IL-2 DESIGNS (2025–2026)', 470, 218);
      ctx.fillStyle = '#18181B';
      ctx.font = '600 9px "Inter", sans-serif';
      ctx.fillText('• Cis-Targeted: PD-1×IL-2v (RG6279) & CD8β (AB248)', 470, 240);
      ctx.fillText('• αβ-Biased: STK-012 (keeps CD25+β, spares NK!)', 470, 264);
      ctx.fillText('• Protease-Caged WT: WTX-124 (unmasks in TME)', 470, 288);
    } else if (mode === 'adc_conj') {
      if (adcSub === 'random' || adcSub === 'thiomab') {
        const isRand = adcSub === 'random';
        // Left: DAR Distribution Histogram (DAR 0, 2, 4, 6, 8)
        drawRoundedBox(ctx, 18, 22, 344, 304, 8, '#FAF9F6', '#E4E4E7');
        ctx.fillStyle = isRand ? '#B91C1C' : '#0F766E';
        ctx.font = '700 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText(isRand ? 'STOCHASTIC CONJUGATION (POISSON DAR 0–8)' : 'SITE-SPECIFIC THIOMAB (HOMOGENEOUS DAR 4)', 32, 44);

        const bars = isRand
          ? [
              { dar: 'DAR 0', h: 38, col: '#A1A1AA', note: 'Competes!' },
              { dar: 'DAR 2', h: 86, col: '#1D4ED8', note: '' },
              { dar: 'DAR 4', h: 118, col: '#0F766E', note: 'Optimal' },
              { dar: 'DAR 6', h: 82, col: '#B45309', note: '' },
              { dar: 'DAR 8', h: 46, col: '#B91C1C', note: 'Liver sink!' },
            ]
          : [
              { dar: 'DAR 0', h: 4, col: '#E4E4E7', note: '' },
              { dar: 'DAR 2', h: 8, col: '#E4E4E7', note: '' },
              { dar: 'DAR 4', h: 176, col: '#0F766E', note: '>95% Pure!' },
              { dar: 'DAR 6', h: 6, col: '#E4E4E7', note: '' },
              { dar: 'DAR 8', h: 2, col: '#E4E4E7', note: '' },
            ];
        bars.forEach((b, i) => {
          const bx = 46 + i * 58;
          ctx.fillStyle = b.col;
          ctx.fillRect(bx, 250 - b.h, 38, b.h);
          ctx.fillStyle = '#18181B';
          ctx.font = '600 8.5px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText(b.dar, bx + 19, 268);
          if (b.note) {
            ctx.fillStyle = b.col;
            ctx.font = '700 8px "Inter", sans-serif';
            ctx.fillText(b.note, bx + 19, 242 - b.h);
          }
        });

        // Right: Liver Clearance vs Tumor Delivery animation
        drawRoundedBox(ctx, 382, 22, 400, 304, 8, '#FFFFFF', '#E4E4E7');
        ctx.fillStyle = '#18181B';
        ctx.font = '700 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText('IN VIVO FATE: LIVER CLEARANCE VS. TUMOR DELIVERY', 398, 44);

        drawRoundedBox(ctx, 594, 68, 168, 86, 8, isRand ? '#FEF2F2' : '#FAF9F6', isRand ? '#B91C1C' : '#D4D4D8');
        ctx.fillStyle = isRand ? '#B91C1C' : '#71717A';
        ctx.font = '700 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('LIVER KUPFFER SINK', 678, 92);
        ctx.font = '500 8.5px "Inter", sans-serif';
        ctx.fillText(isRand ? 'DAR 8 cleared rapidly!' : 'Minimal premature loss ✓', 678, 114);
        ctx.fillText(isRand ? 'Blood linker shedding ⚠' : 'Stable disulfide/Cys bond', 678, 130);

        drawRoundedBox(ctx, 594, 184, 168, 96, 8, '#F0FDFA', '#0F766E', 1.8);
        ctx.fillStyle = '#0F766E';
        ctx.font = '700 9.5px "JetBrains Mono", monospace';
        ctx.fillText('TUMOR CELL', 678, 210);
        ctx.font = '600 9px "Inter", sans-serif';
        ctx.fillText(isRand ? 'DAR 0 blocks receptors!' : 'Clean homogeneous DAR 4', 678, 232);
        ctx.fillText(isRand ? 'Narrower therapeutic index' : 'Wider therapeutic index ✓', 678, 250);

        // Moving ADC particles
        for (let i = 0; i < 6; i++) {
          const p = (t * 0.28 + i / 6) % 1;
          const goLiver = isRand && i % 2 === 0;
          const ax = 416 + p * 184;
          const ay = goLiver ? 172 - p * 64 : 172 + p * 56;
          drawChip(
            ctx,
            ax,
            ay,
            56,
            20,
            goLiver ? '#FEE2E2' : '#CCFBF1',
            goLiver ? '#B91C1C' : '#0F766E',
            goLiver ? 'DAR 8' : isRand && i === 1 ? 'DAR 0' : 'DAR 4',
            goLiver ? '#991B1B' : '#0F766E',
            8
          );
        }
      } else if (adcSub === 'bystander') {
        // Side-by-side comparison: Top = GGFG Cleavable Bystander (T-DXd), Bottom = SMCC Non-Cleavable (T-DM1)
        const rows = [
          { y: 24, title: 'CLEAVABLE HYDROPHILIC GGFG LINKER (T-DXd · Uniform DAR 8)', bystander: true, col: '#0F766E', payload: 'Neutral DXd' },
          { y: 184, title: 'NON-CLEAVABLE SMCC THIOETHER LINKER (T-DM1 · DAR ~3.5)', bystander: false, col: '#B45309', payload: 'Charged Lys-DM1⁺' },
        ];
        rows.forEach((r) => {
          drawRoundedBox(ctx, 18, r.y, 764, 144, 8, '#FAF9F6', '#E4E4E7');
          ctx.fillStyle = r.col;
          ctx.font = '700 9.5px "JetBrains Mono", monospace';
          ctx.textAlign = 'left';
          ctx.fillText(r.title, 32, r.y + 22);

          // HER2+ cell & HER2-low neighbor
          drawRoundedBox(ctx, 84, r.y + 38, 200, 88, 16, '#FEE2E2', '#B91C1C', 1.8);
          ctx.fillStyle = '#991B1B';
          ctx.font = '700 9.5px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText('HER2-HIGH CELL', 184, r.y + 58);

          drawRoundedBox(ctx, 344, r.y + 38, 200, 88, 16, r.bystander && cyc > 0.65 ? '#F0FDFA' : '#FEF2F2', r.bystander && cyc > 0.65 ? '#0F766E' : '#B91C1C', 1.8);
          ctx.fillStyle = '#18181B';
          ctx.fillText('HER2-LOW NEIGHBOR', 444, r.y + 58);
          ctx.font = '600 9px "Inter", sans-serif';
          ctx.fillStyle = r.bystander ? '#0F766E' : '#B45309';
          ctx.fillText(r.bystander ? 'Killed by Bystander Flux ✓' : 'Spared (Payload Trapped) ✕', 444, r.y + 108);

          // Moving payload dots
          for (let k = 0; k < 4; k++) {
            const px = r.bystander ? 184 + cyc * 250 : 184 + Math.sin(t * 3 + k) * 48;
            const py = r.y + 82 + (k - 1.5) * 11;
            ctx.beginPath();
            ctx.arc(px, py, 5, 0, Math.PI * 2);
            ctx.fillStyle = r.col;
            ctx.fill();
          }

          ctx.textAlign = 'left';
          ctx.fillStyle = '#18181B';
          ctx.font = '700 9px "JetBrains Mono", monospace';
          ctx.fillText(r.payload, 568, r.y + 72);
          ctx.fillStyle = '#52525B';
          ctx.font = '500 9px "Inter", sans-serif';
          ctx.fillText(r.bystander ? 'Membrane-permeable' : 'Permanently charged', 568, r.y + 90);
          ctx.fillText(r.bystander ? 'Cracks heterogeneous tumors' : 'Zero bystander diffusion', 568, r.y + 106);
        });
      } else {
        // Next-Gen Dual-Payload ADC (KH815-class)
        drawRoundedBox(ctx, 18, 22, 764, 304, 8, '#FAF9F6', '#E4E4E7');
        ctx.fillStyle = '#0F766E';
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText('DUAL-PAYLOAD ADC (KH815-CLASS · DEFEATING TOP1i CROSS-RESISTANCE)', 34, 46);

        // Single antibody carrying two distinct color payloads (Teal TOP1i + Indigo RNA Pol II)
        ctx.strokeStyle = '#1D4ED8';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(150, 218);
        ctx.lineTo(150, 154);
        ctx.lineTo(108, 108);
        ctx.moveTo(150, 154);
        ctx.lineTo(192, 108);
        ctx.stroke();

        // Orthogonal payloads attached to distinct site-specific anchors
        [
          [116, 128, '#0F766E', 'TOP1i'],
          [104, 146, '#0F766E', 'TOP1i'],
          [184, 128, '#4338CA', 'Pol-II'],
          [196, 146, '#4338CA', 'Pol-II'],
        ].forEach(([x, y, col, lbl]) => {
          ctx.beginPath();
          ctx.arc(x, y, 8, 0, Math.PI * 2);
          ctx.fillStyle = col;
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = '700 6.5px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText(lbl, x, y + 2);
        });
        ctx.fillStyle = '#18181B';
        ctx.font = '700 9.5px "JetBrains Mono", monospace';
        ctx.fillText('ORTHOGONAL DUAL-PAYLOAD mAb', 150, 250);

        drawArrow(ctx, 250, 168, 326, 168, '#0F766E', 2.5);

        // Tumor subclones: Clone A (TOP1i-resistant) + Clone B (Sensitive) BOTH eradicated!
        drawRoundedBox(ctx, 344, 78, 200, 180, 14, '#F0FDFA', '#0F766E', 2);
        ctx.fillStyle = '#0F766E';
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.fillText('TOP1i-RESISTANT CLONE', 444, 108);
        ctx.fillStyle = '#52525B';
        ctx.font = '500 9.5px "Inter", sans-serif';
        ctx.fillText('Evades Payload A (TOP1i),', 444, 134);
        ctx.fillText('killed simultaneously by', 444, 152);
        ctx.fillStyle = '#4338CA';
        ctx.font = '700 9.5px "JetBrains Mono", monospace';
        ctx.fillText('Payload B (RNA Pol II) ✓', 444, 178);
        ctx.fillStyle = '#0F766E';
        ctx.fillText('CLONAL ESCAPE BLOCKED', 444, 224);

        drawRoundedBox(ctx, 566, 78, 194, 180, 14, '#EFF6FF', '#BFDBFE', 1.6);
        ctx.fillStyle = '#1D4ED8';
        ctx.font = '700 9.5px "JetBrains Mono", monospace';
        ctx.fillText('ENGINEERING GAINS', 663, 108);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#18181B';
        ctx.font = '500 9.5px "Inter", sans-serif';
        ctx.fillText('• Co-delivers two orthogonal', 580, 138);
        ctx.fillText('  mechanisms into same cell', 580, 154);
        ctx.fillText('• Prevents sequential TOP1i', 580, 180);
        ctx.fillText('  cross-resistance', 580, 196);
        ctx.fillText('• First-in-human: KH815', 580, 222);
        ctx.fillText('  (NCT06885645)', 580, 238);
      }
    } else {
      // Mode 4: AI De Novo Protein Design (RFdiffusion -> ProteinMPNN -> AF3/Boltz-2 -> FEP+)
      if (aiAuto) {
        const phase = (t * 0.25) % 1;
        // Hold briefly at folded state (0) so user appreciates final structure
        aiNoiseStep = phase > 0.72 ? 0 : Math.round((1 - phase / 0.72) * 50);
        const sl = subbarEl.querySelector('[data-ai-slider]');
        const tv = subbarEl.querySelector('[data-ai-tval]');
        if (sl) sl.value = String(aiNoiseStep);
        if (tv) tv.textContent = String(aiNoiseStep);
      }

      const noiseFrac = aiNoiseStep / 50; // 1 = pure Gaussian noise, 0 = crisp 4-helix Neo-2/15 binder!

      // Left / Center: Target Smooth Surface + Diffusing 4-Helix Bundle
      drawRoundedBox(ctx, 18, 20, 496, 310, 8, '#FAF9F6', '#E4E4E7');
      ctx.fillStyle = '#18181B';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`RFDIFFUSION BACKBONE DENOISING (t = ${aiNoiseStep} → 0)`, 34, 42);

      // Smooth target receptor surface at bottom-left
      drawRoundedBox(ctx, 50, 224, 210, 74, 24, '#FEE2E2', '#B91C1C', 2.2);
      ctx.fillStyle = '#991B1B';
      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('SMOOTH TARGET HOTSPOTS', 155, 256);
      ctx.font = '600 8.5px "JetBrains Mono", monospace';
      ctx.fillText('(e.g. IL-2Rβγ · Zero CD25 Interface)', 155, 274);

      // 3 hotspot dots on top rim of target
      [104, 155, 206].forEach((hx) => {
        ctx.beginPath();
        ctx.arc(hx, 224, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#B45309';
        ctx.fill();
      });

      // 4 helices (48 residues total) diffusing from deterministic Gaussian cloud into crisp 4-helix bundle docking hotspots!
      const helixColors = ['#0F766E', '#1D4ED8', '#0F766E', '#4338CA'];
      for (let h = 0; h < 4; h++) {
        const baseX = 94 + h * 40;
        const pts = [];
        for (let r = 0; r < 10; r++) {
          // Target folded coordinate
          const tx = baseX + Math.sin(r * 1.1) * 7;
          const ty = 116 + r * 9.5;
          // Deterministic Gaussian noise offset
          const seed = (h * 17 + r * 31) * 1.37;
          const nx = 260 + Math.cos(seed) * 145;
          const ny = 148 + Math.sin(seed * 1.7) * 90;
          const x = tx * (1 - noiseFrac) + nx * noiseFrac;
          const y = ty * (1 - noiseFrac) + ny * noiseFrac;
          pts.push([x, y]);
        }
        // Backbone trace becomes coherent as noiseFrac -> 0
        ctx.strokeStyle = noiseFrac > 0.55 ? 'rgba(113,113,122,0.35)' : helixColors[h];
        ctx.lineWidth = 3.2 - noiseFrac * 1.8;
        ctx.beginPath();
        pts.forEach(([x, y], idx) => (idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
        ctx.stroke();

        // Residue beads (colored by ProteinMPNN sequence assignment once folded!)
        pts.forEach(([x, y]) => {
          ctx.beginPath();
          ctx.arc(x, y, 3.6, 0, Math.PI * 2);
          ctx.fillStyle = noiseFrac < 0.25 ? helixColors[h] : '#71717A';
          ctx.fill();
        });
      }

      // Docked label when converged
      if (noiseFrac < 0.18) {
        drawChip(ctx, 376, 152, 198, 28, '#CCFBF1', '#0F766E', 'DE NOVO 4-HELIX BINDER ✓', '#0F766E', 9);
        ctx.fillStyle = '#0F766E';
        ctx.font = '600 9px "Inter", sans-serif';
        ctx.fillText('Neo-2/15-class topology', 376, 184);
        ctx.fillText('Zero sequence homology to WT', 376, 199);
      } else {
        drawChip(ctx, 376, 152, 198, 28, '#F3F1EB', '#71717A', 'DENOISING RESIDUE FRAMES…', '#52525B', 8.5);
      }

      // Right Pipeline Stack Cards (4 stages lighting up in sequence!)
      const stages = [
        { num: '1', name: 'RFdiffusion', metric: `t = ${aiNoiseStep} (Backbone)`, active: noiseFrac > 0.35 },
        { num: '2', name: 'ProteinMPNN', metric: noiseFrac < 0.35 ? 'Seq Recovery: Folded ✓' : 'Waiting for backbone…', active: noiseFrac <= 0.35 && noiseFrac > 0.15 },
        { num: '3', name: 'AF3 / Boltz-2', metric: noiseFrac < 0.15 ? 'ipTM 0.89 · Pred K_D 1.8 nM' : 'Co-fold & affinity gate', active: noiseFrac <= 0.15 },
        { num: '4', name: 'FEP+ Physics', metric: noiseFrac < 0.15 ? 'ΔΔG ±0.9 kcal/mol triage' : 'Alchemical analog ranking', active: noiseFrac <= 0.08 },
      ];
      stages.forEach((st, idx) => {
        const sy = 20 + idx * 79;
        drawRoundedBox(ctx, 532, sy, 250, 68, 8, st.active ? '#F0FDFA' : '#FFFFFF', st.active ? '#0F766E' : '#E4E4E7', st.active ? 2 : 1.3);
        ctx.fillStyle = st.active ? '#0F766E' : '#18181B';
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`${st.num}. ${st.name}`, 546, sy + 26);
        ctx.fillStyle = '#52525B';
        ctx.font = '600 9.5px "Inter", sans-serif';
        ctx.fillText(st.metric, 546, sy + 48);
      });
    }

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
