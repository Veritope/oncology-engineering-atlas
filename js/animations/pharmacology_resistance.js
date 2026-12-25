// Chapter 6 Interactive Simulators & Clinical Explainers:
// 1. mountPkPdWindowSim(container)         — Therapeutic Window, PK/PD & Pulsed-Dosing ODE Simulator
// 2. mountResistanceEvolutionSim(container) — Darwinian Clonal Resistance & Combination Therapy Simulator
// 3. mountTrialArchitectureGuide(container) — Clinical Trial Phases, Project Optimus & Kaplan-Meier HR Explainer

const PALETTE = {
  paper: '#FAF9F6',
  paperTint: '#F3F1EB',
  plate: '#FFFFFF',
  ink: '#18181B',
  inkSecondary: '#52525B',
  inkMuted: '#71717A',
  hairline: '#E4E4E7',
  wt: '#1D4ED8',
  wtSoft: '#EFF6FF',
  mut: '#B91C1C',
  mutSoft: '#FEF2F2',
  brake: '#B45309',
  brakeSoft: '#FFFBEB',
  rx: '#0F766E',
  rxSoft: '#F0FDFA',
  neo: '#4338CA',
  neoSoft: '#EEF2FF',
};

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ============================================================================
// 1. Therapeutic Window, PK/PD & Pulsed-Dosing Simulator (28-Day Coupled ODEs)
// ============================================================================

const PK_PRESETS = {
  pan_qd: {
    label: 'Continuous Pan-Inhibitor (1× Sel, QD)',
    shortLabel: 'Pan-Inhibitor (QD Crash)',
    dose: 1.4,
    tHalf: 24,
    schedule: 'QD',
    selectivity: 1,
    tone: 'mut',
    note:
      'Continuous unselective daily dosing (1× selectivity) holds free drug Cu(t) above Tumor IC80—but simultaneously breaches the normal-organ toxicity cliff. Delayed Friberg bone marrow neutropenia plunges below 25% by Days 10–16 while Lgr5+ GI crypts (τ = 84 h) collapse.',
  },
  pulsed_biw: {
    label: 'Pulsed Rescue (Selinexor BIW / VT3989)',
    shortLabel: 'Pulsed Rescue (BIW)',
    dose: 1.8,
    tHalf: 10,
    schedule: 'BIW',
    selectivity: 3,
    tone: 'brake',
    note:
      'Pulsed twice-weekly dosing with short half-life (t1/2 = 10 h) delivers sharp tumor-killing peaks (> IC80) followed by scheduled drug-free washout intervals. Normal bone marrow progenitors and Lgr5+ GI crypts rebound between pulses while tumor burden steadily recedes—the kinetic principle behind selinexor BIW (STORM) and intermittent VT3989.',
  },
  mutant_selective: {
    label: 'Mutant-Selective Pill (25× · RLY-2608 / Dabogratinib)',
    shortLabel: 'Mutant-Selective (25× QD)',
    dose: 1.4,
    tHalf: 24,
    schedule: 'QD',
    selectivity: 25,
    tone: 'rx',
    note:
      'Engineering 25× mutant-over-WT or isoform selectivity (e.g., allosteric PI3Kα RLY-2608 or FGFR3-selective dabogratinib) lifts the normal-organ toxicity ceiling far above Tumor IC80. Continuous QD dosing achieves sustained deep tumor regression with marrow and GI reserves staying above 88%.',
  },
  long_mab: {
    label: 'Long-Half-Life Antibody (t1/2 = 168 h, Q3W)',
    shortLabel: 'Long-t1/2 Antibody (Q3W)',
    dose: 1.8,
    tHalf: 168,
    schedule: 'Q3W',
    selectivity: 32,
    tone: 'wt',
    note:
      'FcRn recycling grants IgG monoclonal antibodies a ~168 h (7-day) to 21-day half-life. Every-3-week (Q3W) dosing holds smooth, uninterrupted unbound target coverage above IC80 without daily peak-to-trough swings while keeping normal-organ reserves above 70%.',
  },
};

function getDoseTimesHours(schedule, totalHours) {
  const times = [];
  if (schedule === 'QD') {
    for (let h = 0; h < totalHours; h += 24) times.push(h);
  } else if (schedule === 'BIW') {
    // Mon / Thu pattern (0h, 72h each week)
    for (let w = 0; w < 4; w++) {
      const base = w * 168;
      if (base < totalHours) times.push(base);
      if (base + 72 < totalHours) times.push(base + 72);
    }
  } else if (schedule === 'QW') {
    for (let h = 0; h < totalHours; h += 168) times.push(h);
  } else if (schedule === 'Q3W') {
    for (let h = 0; h < totalHours; h += 504) times.push(h);
  }
  return times;
}

function runPkPdOde({ dose, tHalf, schedule, selectivity }) {
  const totalDays = 28;
  const totalHours = totalDays * 24; // 672 h
  const dt = 0.5; // 30-min integration step
  const steps = Math.round(totalHours / dt);

  const doseTimes = getDoseTimesHours(schedule, totalHours);
  const doseStepSet = new Set(doseTimes.map((h) => Math.round(h / dt)));

  // Pharmacologically calibrated single-dose impulse scaling by schedule
  const scheduleImpulse =
    schedule === 'QD' ? 0.92 : schedule === 'BIW' ? 2.25 : schedule === 'QW' ? 3.4 : 4.6;
  const ka = schedule === 'Q3W' ? 1.8 : 0.75; // absorption/infusion rate (1/h)
  const ke = Math.LN2 / Math.max(2, tHalf); // elimination rate (1/h)

  // Normalized concentration thresholds (in Tumor IC80 = 1.0 units)
  const ic80Tumor = 1.0;
  const ic50Tumor = 0.45;
  const toxCeiling = 0.92 * selectivity;

  // Friberg 5-compartment myelosuppression constants (MTT = 108 h, gamma = 0.17)
  const mttMarrow = 108;
  const kTr = 4 / mttMarrow;
  const gammaMarrow = 0.17;
  const ic50Marrow = 0.88 * selectivity;

  // GI Crypt stem-to-villus turnover model (tau = 84 h across 2 compartments)
  const tauGi = 84;
  const kGi = 2 / tauGi;
  const gammaGi = 0.24;
  const ic50Gi = 0.98 * selectivity;

  // Tumor PD effect compartment (captures intracellular target residence / apoptotic lag)
  const ke0Tum = 0.038;

  // State variables
  let gut = 0;
  let cu = 0;
  let ceTum = 0;
  let tumor = 100;
  let prol = 100;
  let tr1 = 100;
  let tr2 = 100;
  let tr3 = 100;
  let circ = 100;
  let gStem = 100;
  let gBar = 100;

  const series = [];
  let cMax = 0;
  let cMinLate = Infinity;
  let marrowNadir = 100;
  let giNadir = 100;
  let timeAboveFloor = 0;
  let timeAboveCeiling = 0;

  for (let i = 0; i <= steps; i++) {
    const tHour = i * dt;
    const tDay = tHour / 24;

    if (doseStepSet.has(i)) {
      gut += dose * scheduleImpulse;
    }

    if (i % 2 === 0) {
      series.push({
        day: tDay,
        cu,
        tumor,
        marrow: circ,
        gi: gBar,
      });
    }

    if (cu > cMax) cMax = cu;
    if (tDay >= 7 && cu < cMinLate) cMinLate = cu;
    if (circ < marrowNadir) marrowNadir = circ;
    if (gBar < giNadir) giNadir = gBar;
    if (cu >= ic80Tumor) timeAboveFloor += dt;
    if (cu > toxCeiling) timeAboveCeiling += dt;

    // 1-Compartment PK + tumor effect compartment
    const dGut = -ka * gut;
    const dCu = ka * gut - ke * cu;
    const dCeTum = ke0Tum * (cu - ceTum);

    // Tumor burden dynamics (logistic growth minus Hill drug kill driven by effect conc)
    const hillTum = Math.pow(Math.max(ceTum, 0), 1.65) / (Math.pow(ic50Tumor, 1.65) + Math.pow(Math.max(ceTum, 0), 1.65));
    const dTumor = 0.0021 * tumor * (1 - tumor / 155) - 0.0072 * hillTum * tumor;

    // Friberg 5-compartment neutrophil dynamics (Prol -> Tr1 -> Tr2 -> Tr3 -> Circ)
    const eMarrow =
      0.98 * (Math.pow(Math.max(cu, 0), 1.7) / (Math.pow(ic50Marrow, 1.7) + Math.pow(Math.max(cu, 0), 1.7)));
    const fbMarrow = Math.pow(100 / Math.max(circ, 4), gammaMarrow);
    const dProl = kTr * prol * (1 - eMarrow) * fbMarrow - kTr * prol;
    const dTr1 = kTr * (prol - tr1);
    const dTr2 = kTr * (tr1 - tr2);
    const dTr3 = kTr * (tr2 - tr3);
    const dCirc = kTr * (tr3 - circ);

    // GI Crypt Stem Reserve dynamics (tau = 84 h)
    const eGi =
      0.94 * (Math.pow(Math.max(cu, 0), 1.6) / (Math.pow(ic50Gi, 1.6) + Math.pow(Math.max(cu, 0), 1.6)));
    const fbGi = Math.pow(100 / Math.max(gBar, 6), gammaGi);
    const dGstem = kGi * gStem * (1 - eGi) * fbGi - kGi * gStem;
    const dGbar = kGi * (gStem - gBar);

    gut = Math.max(0, gut + dGut * dt);
    cu = Math.max(0, cu + dCu * dt);
    ceTum = Math.max(0, ceTum + dCeTum * dt);
    tumor = clamp(tumor + dTumor * dt, 1, 155);
    prol = clamp(prol + dProl * dt, 1, 160);
    tr1 = clamp(tr1 + dTr1 * dt, 1, 160);
    tr2 = clamp(tr2 + dTr2 * dt, 1, 160);
    tr3 = clamp(tr3 + dTr3 * dt, 1, 160);
    circ = clamp(circ + dCirc * dt, 2, 130);
    gStem = clamp(gStem + dGstem * dt, 2, 140);
    gBar = clamp(gBar + dGbar * dt, 3, 125);
  }

  return {
    series,
    doseDays: doseTimes.map((h) => h / 24),
    ic80Tumor,
    toxCeiling,
    metrics: {
      cMax,
      cMinLate: isFinite(cMinLate) ? cMinLate : 0,
      day28Tumor: tumor,
      marrowNadir,
      giNadir,
      pctAboveFloor: (timeAboveFloor / totalHours) * 100,
      pctAboveCeiling: (timeAboveCeiling / totalHours) * 100,
    },
  };
}

export function mountPkPdWindowSim(container) {
  let state = {
    dose: PK_PRESETS.mutant_selective.dose,
    tHalf: PK_PRESETS.mutant_selective.tHalf,
    schedule: PK_PRESETS.mutant_selective.schedule,
    selectivity: PK_PRESETS.mutant_selective.selectivity,
    activePreset: 'mutant_selective',
  };

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 6.1 · INTERACTIVE PK/PD &amp; ORGAN-CLOCK SIMULATOR</div>
          <div class="figure-title">Therapeutic Window, Pulsed Dosing &amp; Normal-Tissue Recovery Clocks</div>
        </div>
        <span class="badge badge-rx" data-pk="status-badge">Clean Therapeutic Window</span>
      </div>

      <div class="figure-controls ctrl-strip-scroll" data-pk="presets">
        ${Object.entries(PK_PRESETS)
          .map(
            ([key, p]) =>
              `<button type="button" class="ctrl-btn ${key === state.activePreset ? `active-${p.tone}` : ''}" data-pk-preset="${key}">${escapeHtml(p.shortLabel)}</button>`
          )
          .join('')}
      </div>

      <div class="figure-body">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,195px),1fr));gap:12px 16px;padding:12px 14px;background:var(--paper);border:1px solid var(--hairline);border-radius:var(--radius-md);margin-bottom:14px;">
          <div>
            <div style="display:flex;justify-content:space-between;font-size:0.78rem;margin-bottom:4px;">
              <label for="pk-dose-slider" style="font-weight:600;color:var(--ink);">Dose Level</label>
              <span class="mono" data-pk="dose-val" style="color:var(--wt);font-weight:600;">1.4×</span>
            </div>
            <input id="pk-dose-slider" data-pk="dose" type="range" min="0.2" max="3.0" step="0.1" value="${state.dose}" style="width:100%;accent-color:#1D4ED8;cursor:pointer;" />
          </div>

          <div>
            <div style="display:flex;justify-content:space-between;font-size:0.78rem;margin-bottom:4px;">
              <label for="pk-thalf-slider" style="font-weight:600;color:var(--ink);">Half-Life t½</label>
              <span class="mono" data-pk="thalf-val" style="color:var(--wt);font-weight:600;">24 h</span>
            </div>
            <input id="pk-thalf-slider" data-pk="thalf" type="range" min="6" max="168" step="2" value="${state.tHalf}" style="width:100%;accent-color:#1D4ED8;cursor:pointer;" />
          </div>

          <div>
            <div style="display:flex;justify-content:space-between;font-size:0.78rem;margin-bottom:4px;">
              <label for="pk-sel-slider" style="font-weight:600;color:var(--ink);">Mutant-vs-WT Selectivity</label>
              <span class="mono" data-pk="sel-val" style="color:var(--rx);font-weight:600;">25×</span>
            </div>
            <input id="pk-sel-slider" data-pk="selectivity" type="range" min="1" max="50" step="1" value="${state.selectivity}" style="width:100%;accent-color:#0F766E;cursor:pointer;" />
          </div>

          <div>
            <div style="font-size:0.78rem;font-weight:600;color:var(--ink);margin-bottom:4px;">Dosing Schedule</div>
            <div class="segmented" style="width:100%;justify-content:space-between;">
              ${['QD', 'BIW', 'QW', 'Q3W']
                .map(
                  (sch) =>
                    `<button type="button" class="ctrl-btn ${state.schedule === sch ? 'active' : ''}" data-pk-sched="${sch}" style="flex:1;justify-content:center;padding:4px 6px;font-family:var(--font-mono);font-size:0.74rem;">${sch}</button>`
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="tme-telemetry">
          <div class="telem-box">
            <div class="telem-label">Peak / Trough Cu</div>
            <div class="telem-val" data-pk="kpi-cmax">—</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Day-28 Tumor Burden</div>
            <div class="telem-val" data-pk="kpi-tumor">—</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Marrow Nadir (Friberg)</div>
            <div class="telem-val" data-pk="kpi-marrow">—</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">GI Crypt Nadir (τ = 84h)</div>
            <div class="telem-val" data-pk="kpi-gi">—</div>
          </div>
        </div>

        <div class="canvas-stage" style="border:1px solid var(--hairline);">
          <canvas data-pk="canvas" width="760" height="470" aria-label="28-day pharmacokinetic concentration and coupled tumor, bone marrow, and GI crypt pharmacodynamic curves"></canvas>
        </div>

        <div class="status-banner" data-pk="banner">${escapeHtml(PK_PRESETS.mutant_selective.note)}</div>
      </div>

      <div class="figure-caption">
        <strong>Coupled ODE engine (28 days):</strong> Top panel plots unbound plasma concentration <code>Cu(t)</code> on a log scale against the <code>Tumor IC80</code> efficacy floor and the selectivity-scaled normal-organ toxicity ceiling. Bottom panel integrates tumor growth-kill kinetics alongside the 5-compartment Friberg myelosuppression model (mean transit time 108 h) and <code>Lgr5+</code> intestinal crypt turnover (<code>τ = 84 h</code>).
      </div>
    </div>
  `;

  const canvas = container.querySelector('[data-pk="canvas"]');
  const ctx = canvas.getContext('2d');
  const badgeEl = container.querySelector('[data-pk="status-badge"]');
  const bannerEl = container.querySelector('[data-pk="banner"]');

  const doseSlider = container.querySelector('[data-pk="dose"]');
  const tHalfSlider = container.querySelector('[data-pk="thalf"]');
  const selSlider = container.querySelector('[data-pk="selectivity"]');
  const doseValEl = container.querySelector('[data-pk="dose-val"]');
  const tHalfValEl = container.querySelector('[data-pk="thalf-val"]');
  const selValEl = container.querySelector('[data-pk="sel-val"]');

  const kpiCmax = container.querySelector('[data-pk="kpi-cmax"]');
  const kpiTumor = container.querySelector('[data-pk="kpi-tumor"]');
  const kpiMarrow = container.querySelector('[data-pk="kpi-marrow"]');
  const kpiGi = container.querySelector('[data-pk="kpi-gi"]');

  let cssW = 760;
  let cssH = 470;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width < 20) return;
    const isPinned = Boolean(container.closest('.is-mobile-pinned'));
    cssW = Math.max(240, Math.round(rect.width));
    cssH = isPinned ? 240 : cssW < 480 ? 430 : 470;
    canvas.style.height = `${cssH}px`;
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function updateControlsUI() {
    doseSlider.value = String(state.dose);
    tHalfSlider.value = String(state.tHalf);
    selSlider.value = String(state.selectivity);
    doseValEl.textContent = `${state.dose.toFixed(1)}×`;
    tHalfValEl.textContent = `${state.tHalf} h`;
    selValEl.textContent = `${state.selectivity}×`;

    container.querySelectorAll('[data-pk-sched]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.pkSched === state.schedule);
    });
    container.querySelectorAll('[data-pk-preset]').forEach((btn) => {
      const key = btn.dataset.pkPreset;
      const p = PK_PRESETS[key];
      btn.className = `ctrl-btn ${key === state.activePreset ? `active-${p.tone}` : ''}`;
    });
  }

  function draw() {
    const res = runPkPdOde(state);
    const { series, doseDays, ic80Tumor, toxCeiling, metrics } = res;

    // Update KPIs & clinical status badge
    kpiCmax.textContent = `${metrics.cMax.toFixed(1)}× / ${metrics.cMinLate.toFixed(2)}×`;
    kpiTumor.textContent = `${Math.round(metrics.day28Tumor)}%`;
    kpiTumor.style.color =
      metrics.day28Tumor <= 45 ? PALETTE.rx : metrics.day28Tumor <= 85 ? PALETTE.brake : PALETTE.mut;

    const marrowGrade =
      metrics.marrowNadir < 25 ? ' · Gr 4!' : metrics.marrowNadir < 45 ? ' · Gr 3' : ' · Safe';
    kpiMarrow.textContent = `${Math.round(metrics.marrowNadir)}%${marrowGrade}`;
    kpiMarrow.style.color =
      metrics.marrowNadir < 35 ? PALETTE.mut : metrics.marrowNadir < 60 ? PALETTE.brake : PALETTE.wt;

    const giGrade = metrics.giNadir < 40 ? ' · Mucositis!' : metrics.giNadir < 65 ? ' · Caution' : ' · Safe';
    kpiGi.textContent = `${Math.round(metrics.giNadir)}%${giGrade}`;
    kpiGi.style.color =
      metrics.giNadir < 40 ? PALETTE.mut : metrics.giNadir < 65 ? PALETTE.brake : PALETTE.rx;

    const toxCrash = metrics.marrowNadir < 40 || metrics.giNadir < 45;
    const goodKill = metrics.day28Tumor < 55;
    if (toxCrash) {
      badgeEl.className = 'badge badge-mut';
      badgeEl.textContent = 'Toxicity Ceiling Breached!';
    } else if (goodKill) {
      badgeEl.className = 'badge badge-rx';
      badgeEl.textContent = 'Clean Therapeutic Window';
    } else if (metrics.day28Tumor < 85) {
      badgeEl.className = 'badge badge-brake';
      badgeEl.textContent = 'Partial Suppression · Check Trough';
    } else {
      badgeEl.className = 'badge badge-brake';
      badgeEl.textContent = 'Sub-Therapeutic Exposure';
    }

    if (state.activePreset && PK_PRESETS[state.activePreset]) {
      bannerEl.textContent = PK_PRESETS[state.activePreset].note;
    } else if (toxCrash) {
      bannerEl.textContent = `Custom regimen breaches normal-organ reserves (Marrow nadir ${Math.round(metrics.marrowNadir)}%, GI crypt nadir ${Math.round(metrics.giNadir)}%). Lower the dose, switch to an intermittent BIW/QW schedule, or increase Mutant-vs-WT Selectivity to reopen the window.`;
    } else if (goodKill) {
      bannerEl.textContent = `Custom regimen stays safely inside the therapeutic corridor: Day-28 tumor burden falls to ${Math.round(metrics.day28Tumor)}% while Friberg marrow (${Math.round(metrics.marrowNadir)}%) and GI crypts (${Math.round(metrics.giNadir)}%) remain protected.`;
    } else {
      bannerEl.textContent = `Custom regimen is safe (Marrow nadir ${Math.round(metrics.marrowNadir)}%) but leaves unbound exposure below Tumor IC80 too often (${Math.round(metrics.pctAboveFloor)}% time above floor), allowing tumor burden to stay at ${Math.round(metrics.day28Tumor)}%.`;
    }

    // Clear canvas
    ctx.clearRect(0, 0, cssW, cssH);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, cssW, cssH);

    const compact = cssW < 500;
    const padL = compact ? 44 : 58;
    const padR = compact ? 14 : 22;
    const plotW = cssW - padL - padR;

    // Top Panel: Unbound PK Concentration Cu(t) (Log10 scale from 0.08 to 80)
    const isTinyH = cssH < 300;
    const topY = isTinyH ? 20 : 30;
    const topH = isTinyH ? Math.round((cssH - 68) * 0.5) : Math.round((cssH - 118) * 0.5);
    const botY = topY + topH + (isTinyH ? 24 : 50);
    const botH = Math.max(60, cssH - botY - (isTinyH ? 20 : 38));

    const logMin = Math.log10(0.08);
    const logMax = Math.log10(80);
    const mapX = (day) => padL + (day / 28) * plotW;
    const mapLogY = (val) => {
      const lv = Math.log10(clamp(val, 0.08, 80));
      return topY + topH - ((lv - logMin) / (logMax - logMin)) * topH;
    };
    const mapPctY = (pct) => botY + botH - (clamp(pct, 0, 130) / 130) * botH;

    // Panel titles
    ctx.font = `700 ${compact ? 9 : 10.5}px "JetBrains Mono", monospace`;
    ctx.fillStyle = PALETTE.ink;
    ctx.textAlign = 'left';
    ctx.fillText(
      compact ? 'PANEL A · PLASMA Cu(t) vs. FLOOR & CEILING' : 'PANEL A · UNBOUND PLASMA CONC. Cu(t) vs. EFFICACY FLOOR & TOXICITY CEILING',
      padL,
      isTinyH ? 13 : 18,
      plotW
    );
    ctx.fillText(
      compact ? 'PANEL B · TUMOR vs. MARROW & GI RESERVES (%)' : 'PANEL B · TUMOR BURDEN vs. FRIBERG MARROW & GI CRYPT RESERVES (%)',
      padL,
      botY - (isTinyH ? 7 : 12),
      plotW
    );

    // Top Panel Corridor Shaded Bands
    const yFloor = mapLogY(ic80Tumor);
    const yCeil = mapLogY(toxCeiling);
    // Danger zone above toxicity ceiling
    ctx.fillStyle = 'rgba(185, 28, 28, 0.075)';
    ctx.fillRect(padL, topY, plotW, Math.max(0, yCeil - topY));
    // Therapeutic corridor (if ceiling > floor)
    if (yCeil < yFloor) {
      ctx.fillStyle = 'rgba(15, 118, 110, 0.08)';
      ctx.fillRect(padL, yCeil, plotW, yFloor - yCeil);
    }
    // Sub-therapeutic zone below IC80
    ctx.fillStyle = 'rgba(180, 83, 9, 0.055)';
    ctx.fillRect(padL, yFloor, plotW, topY + topH - yFloor);

    // Horizontal log gridlines (0.1, 1, 10)
    const logTicks = [0.1, 1, 10, 50];
    ctx.font = '500 9px "JetBrains Mono", monospace';
    for (const tk of logTicks) {
      const ty = mapLogY(tk);
      ctx.strokeStyle = '#ECECE8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, ty);
      ctx.lineTo(padL + plotW, ty);
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkMuted;
      ctx.textAlign = 'right';
      ctx.fillText(`${tk}×`, padL - 6, ty + 3);
    }

    // Vertical week gridlines across both panels
    for (let d = 0; d <= 28; d += 7) {
      const vx = mapX(d);
      ctx.strokeStyle = '#F0EFEA';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(vx, topY);
      ctx.lineTo(vx, topY + topH);
      ctx.moveTo(vx, botY);
      ctx.lineTo(vx, botY + botH);
      ctx.stroke();

      ctx.fillStyle = PALETTE.inkMuted;
      ctx.textAlign = 'center';
      ctx.font = '500 9.5px "JetBrains Mono", monospace';
      ctx.fillText(`Day ${d}`, vx, botY + botH + 17);
    }

    // Threshold dashed lines (Top Panel)
    ctx.save();
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = PALETTE.mut;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(padL, yCeil);
    ctx.lineTo(padL + plotW, yCeil);
    ctx.stroke();

    ctx.strokeStyle = PALETTE.brake;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(padL, yFloor);
    ctx.lineTo(padL + plotW, yFloor);
    ctx.stroke();
    ctx.restore();

    // Threshold labels (carefully placed to avoid overlap)
    ctx.font = `600 ${compact ? 8.5 : 9.2}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'right';
    ctx.fillStyle = PALETTE.mut;
    const ceilLabelY = yCeil < topY + 14 ? yCeil + 12 : yCeil - 5;
    ctx.fillText(
      compact ? `TOX CEILING (${toxCeiling.toFixed(1)}×)` : `TOXICITY CEILING · MARROW / GI / hERG (${toxCeiling.toFixed(1)}×)`,
      padL + plotW - 4,
      ceilLabelY
    );

    ctx.fillStyle = '#92400E';
    const floorLabelY = Math.abs(yFloor - ceilLabelY) < 15 ? yFloor + 13 : yFloor + 12;
    ctx.fillText(
      compact ? 'EFFICACY FLOOR (IC80)' : 'EFFICACY FLOOR · TUMOR TARGET IC80 (1.0×)',
      padL + plotW - 4,
      Math.min(topY + topH - 5, floorLabelY)
    );

    // Therapeutic window watermark if wide enough
    if (yFloor - yCeil > 26) {
      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(15, 118, 110, 0.72)';
      ctx.font = '600 9px "JetBrains Mono", monospace';
      ctx.fillText('THERAPEUTIC WINDOW', padL + 8, (yCeil + yFloor) / 2 + 3);
    }

    // Dose event ticks along top-panel x-axis
    ctx.fillStyle = PALETTE.wt;
    for (const dd of doseDays) {
      const dx = mapX(dd);
      ctx.beginPath();
      ctx.moveTo(dx, topY + topH + 1);
      ctx.lineTo(dx - 3, topY + topH + 7);
      ctx.lineTo(dx + 3, topY + topH + 7);
      ctx.closePath();
      ctx.fill();
    }

    // Draw Cu(t) curve (Top Panel)
    ctx.strokeStyle = PALETTE.wt;
    ctx.lineWidth = 2.4;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let i = 0; i < series.length; i++) {
      const pt = series[i];
      const px = mapX(pt.day);
      const py = mapLogY(pt.cu);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Top Panel Axes Frame
    ctx.strokeStyle = PALETTE.inkSecondary;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(padL, topY);
    ctx.lineTo(padL, topY + topH);
    ctx.lineTo(padL + plotW, topY + topH);
    ctx.stroke();

    // Bottom Panel: Shaded Grade 3/4 Neutropenia Danger Zone (<35%)
    const yDanger = mapPctY(35);
    ctx.fillStyle = 'rgba(185, 28, 28, 0.065)';
    ctx.fillRect(padL, yDanger, plotW, botY + botH - yDanger);

    // Horizontal percent gridlines (0, 50, 100)
    const pctTicks = [0, 35, 70, 100];
    ctx.font = '500 9px "JetBrains Mono", monospace';
    for (const pt of pctTicks) {
      const ty = mapPctY(pt);
      ctx.strokeStyle = pt === 35 ? 'rgba(185, 28, 28, 0.45)' : '#ECECE8';
      ctx.lineWidth = 1;
      ctx.save();
      if (pt === 35) ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(padL, ty);
      ctx.lineTo(padL + plotW, ty);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = pt === 35 ? PALETTE.mut : PALETTE.inkMuted;
      ctx.textAlign = 'right';
      ctx.fillText(`${pt}%`, padL - 6, ty + 3);
    }
    ctx.textAlign = 'right';
    ctx.fillStyle = PALETTE.mut;
    ctx.font = '600 8.5px "JetBrains Mono", monospace';
    ctx.fillText('GRADE 3/4 ORGAN CRASH ZONE (<35%)', padL + plotW - 4, yDanger + 12);

    // Draw Bottom Panel 3 Curves: Tumor, Friberg Marrow, GI Crypts
    const drawCurve = (key, color, width, dash = []) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineJoin = 'round';
      if (dash.length) ctx.setLineDash(dash);
      ctx.beginPath();
      for (let i = 0; i < series.length; i++) {
        const pt = series[i];
        const px = mapX(pt.day);
        const py = mapPctY(pt[key]);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    };

    drawCurve('gi', PALETTE.brake, 2.2, [6, 3]);
    drawCurve('marrow', PALETTE.wt, 2.5);
    drawCurve('tumor', PALETTE.mut, 2.8);

    // Bottom Panel Legend Pill Row (top-right inside panel)
    const legItems = [
      { label: 'Tumor Burden', color: PALETTE.mut, dashed: false },
      { label: 'Marrow ANC (Friberg)', color: PALETTE.wt, dashed: false },
      { label: 'GI Crypts (τ=84h)', color: PALETTE.brake, dashed: true },
    ];
    let lx = padL + 8;
    const ly = botY + 12;
    ctx.font = `600 ${compact ? 8.3 : 9.3}px "Inter", sans-serif`;
    ctx.textAlign = 'left';
    for (const item of legItems) {
      ctx.save();
      ctx.strokeStyle = item.color;
      ctx.lineWidth = 2.5;
      if (item.dashed) ctx.setLineDash([4, 2]);
      ctx.beginPath();
      ctx.moveTo(lx, ly - 3);
      ctx.lineTo(lx + 14, ly - 3);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = PALETTE.ink;
      ctx.fillText(item.label, lx + 18, ly);
      lx += ctx.measureText(item.label).width + (compact ? 26 : 34);
    }

    // Bottom Panel Axes Frame
    ctx.strokeStyle = PALETTE.inkSecondary;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(padL, botY);
    ctx.lineTo(padL, botY + botH);
    ctx.lineTo(padL + plotW, botY + botH);
    ctx.stroke();

    // X-axis caption
    ctx.textAlign = 'center';
    ctx.fillStyle = PALETTE.inkMuted;
    ctx.font = '600 9px "JetBrains Mono", monospace';
    ctx.fillText(
      compact ? '28-DAY CYCLE (TRIANGLES = DOSES)' : 'TREATMENT DURATION (28-DAY CYCLE · TRIANGLES MARK DOSING EVENTS)',
      padL + plotW / 2,
      cssH - 6,
      plotW
    );
  }

  // Event bindings
  container.querySelectorAll('[data-pk-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.pkPreset;
      const p = PK_PRESETS[key];
      state = {
        dose: p.dose,
        tHalf: p.tHalf,
        schedule: p.schedule,
        selectivity: p.selectivity,
        activePreset: key,
      };
      updateControlsUI();
      draw();
    });
  });

  container.querySelectorAll('[data-pk-sched]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.schedule = btn.dataset.pkSched;
      state.activePreset = null;
      updateControlsUI();
      draw();
    });
  });

  const onSlider = () => {
    state.dose = parseFloat(doseSlider.value);
    state.tHalf = parseInt(tHalfSlider.value, 10);
    state.selectivity = parseInt(selSlider.value, 10);
    state.activePreset = null;
    updateControlsUI();
    draw();
  };
  doseSlider.addEventListener('input', onSlider);
  tHalfSlider.addEventListener('input', onSlider);
  selSlider.addEventListener('input', onSlider);

  const ro = new ResizeObserver(resizeCanvas);
  ro.observe(canvas.parentElement);
  ro.observe(container);
  updateControlsUI();
  resizeCanvas();

  return {
    resize: resizeCanvas,
    destroy() {
      ro.disconnect();
    },
  };
}

// ============================================================================
// 2. Darwinian Clonal Resistance & Combination Therapy Simulator (18 Months)
// ============================================================================

const RESISTANCE_STRATEGIES = {
  single_tki: {
    label: 'Single-Agent Targeted TKI',
    shortLabel: 'Single-Agent TKI',
    tone: 'mut',
    toxLevel: 'Low · Single-Agent Ceiling (Gr 3+ ~12%)',
    toxPct: 24,
    summary:
      'Drug A rapidly eliminates 99.7% sensitive truncal cells (deep Partial Response by Month 3), clearing ecological space for the pre-existing 0.1% Gatekeeper/Solvent-Front mutant (e.g., EGFR T790M or ALK G1202R) to expand and drive frank radiographic relapse by Month 9.',
  },
  sequential: {
    label: 'Sequential Monotherapy (Drug A → Relapse → Drug B)',
    shortLabel: 'Sequential (A → B)',
    tone: 'brake',
    toxLevel: 'Moderate · Non-Overlapping Lines (Gr 3+ ~18%)',
    toxPct: 38,
    summary:
      'Switching to Drug B at Month 9 CT relapse rescues the Gatekeeper-mutant wave (second Partial Response around Month 11.5), avoiding stacked toxicity. However, letting tumor burden rebound between lines allows pre-existing Bypass-Signaling (MET/HER3) and Lineage-Plasticity (ASCL1 → POU2F3) clones to seed a second relapse by Month 15–17.',
  },
  upfront_combo: {
    label: 'Upfront Orthogonal Combination (Drug A + Drug B)',
    shortLabel: 'Upfront Orthogonal Combo',
    tone: 'rx',
    toxLevel: 'Elevated · Overlapping Tox Trade-Off (Gr 3+ ~45–55%)',
    toxPct: 76,
    summary:
      'Simultaneous blockade of two non-cross-resistant mechanisms suppresses both Sensitive and single-mutant Gatekeeper/Bypass clones upfront, preventing rapid relapse through Month 16+. Honest clinical trade-off: Palmer & Sorger (Cell 2017) proved most combination trials win largely through Independent Drug Action across heterogeneous patients while stacking overlapping marrow/GI/skin toxicity that can force dose reductions.',
  },
  adaptive_ctdna: {
    label: 'Adaptive / ctDNA-Guided Switching',
    shortLabel: 'Adaptive / ctDNA-Guided',
    tone: 'wt',
    toxLevel: 'Low-Moderate · Reduced Cumulative Dose (~55%)',
    toxPct: 32,
    summary:
      'Serial liquid biopsies detect rising Gatekeeper-mutant ctDNA at Month 4.2—nearly 5 months BEFORE CT scan progression at Month 9.1! Proactive early switching paired with adaptive on/off pulses intercepts escape clones at microscopic burden while reducing cumulative drug exposure.',
  },
};

function simulateClonalEvolution(strategyKey) {
  // 0 to 18 months, step dt = 0.05 mo (360 steps)
  const totalMonths = 18;
  const dt = 0.05;
  const steps = Math.round(totalMonths / dt);

  // Units: 10^9 cells (1.00 = 10^9 cells ~ 1 cm^3 clinical lesion)
  let S = 0.997; // Sensitive truncal clone (99.7%)
  let G = 0.001; // Gatekeeper / Solvent-Front mutant (0.1%)
  let B = 0.001; // Bypass-signaling clone MET/HER3 (0.1%)
  let P = 0.001; // Lineage plasticity ASCL1 -> POU2F3 (0.1%)

  const K = 2.6; // Tumor carrying capacity (2.6 x 10^9 cells)
  const snapshots = [];

  let switchedToB = false;
  let switchMonth = null;
  let ctDnaAlertMonth = null;
  let ctRelapseMonth = null;
  let adaptivePhase = 'drugA'; // 'drugA' | 'holiday' | 'drugB'

  for (let i = 0; i <= steps; i++) {
    const mo = i * dt;
    const total = S + G + B + P;

    // ctDNA molecular alert triggers when resistant burden exceeds 0.022 x 10^9 cells (~2.2% of initial mass)
    const resLoad = G + B + P;
    if (ctDnaAlertMonth === null && mo > 1.0 && resLoad >= 0.022) {
      ctDnaAlertMonth = mo;
    }
    // Radiographic CT relapse triggers after initial nadir when total exceeds 0.72 x 10^9 and is resistant-driven
    if (ctRelapseMonth === null && mo > 4.5 && total >= 0.72 && resLoad > 0.55) {
      ctRelapseMonth = mo;
    }

    // Strategy-specific clinical switching logic
    let activeRegimen = 'Drug A';
    if (strategyKey === 'sequential') {
      if (!switchedToB && mo >= 9.0) {
        switchedToB = true;
        switchMonth = mo;
      }
      activeRegimen = switchedToB ? 'Drug B (2L Rescue)' : 'Drug A (1L TKI)';
    } else if (strategyKey === 'upfront_combo') {
      activeRegimen = 'Drug A + Drug B (Upfront)';
    } else if (strategyKey === 'adaptive_ctdna') {
      if (ctDnaAlertMonth === null) {
        adaptivePhase = 'drugA';
        activeRegimen = 'Drug A (ctDNA Monitored)';
      } else if (mo < ctDnaAlertMonth + 3.2) {
        adaptivePhase = 'drugB';
        activeRegimen = 'ctDNA Early Switch → Drug B';
      } else {
        const cyclePos = (mo - (ctDnaAlertMonth + 3.2)) % 4.2;
        if (cyclePos < 1.4) {
          adaptivePhase = 'holiday';
          activeRegimen = 'Adaptive Holiday (Low Burden)';
        } else if (cyclePos < 2.8) {
          adaptivePhase = 'drugA';
          activeRegimen = 'Adaptive Pulse · Drug A';
        } else {
          adaptivePhase = 'drugB';
          activeRegimen = 'Adaptive Pulse · Drug B';
        }
      }
    }

    if (i % 2 === 0) {
      snapshots.push({
        mo,
        S,
        G,
        B,
        P,
        total,
        resLoad,
        activeRegimen,
      });
    }

    // Lotka-Volterra competitive crowding factor (sensitive cells competitively restrain slower resistant clones)
    const crowd = Math.max(0.05, 1 - total / K);

    // Intrinsic growth rates (per month) and drug kill rates
    let rS = 0.62 * crowd;
    let rG = 0.86 * crowd;
    let rB = 0.42 * crowd;
    let rP = 0.32 * crowd;

    let killS = 0;
    let killG = 0;
    let killB = 0;
    let killP = 0;

    if (strategyKey === 'single_tki') {
      killS = 1.42;
      killG = 0.04; // Gatekeeper escapes Drug A
      killB = 0.06;
      killP = 0.05;
    } else if (strategyKey === 'sequential') {
      if (!switchedToB) {
        killS = 1.42;
        killG = 0.04;
        killB = 0.06;
        killP = 0.05;
      } else {
        // Drug B kills Gatekeeper + Sensitive (2nd Partial Response!), then Bypass (MET/HER3) & Plasticity emerge
        killS = 1.25;
        killG = 1.55;
        killB = 0.02;
        killP = 0.02;
        rB = 0.74 * crowd;
        rP = 0.46 * crowd;
      }
    } else if (strategyKey === 'upfront_combo') {
      // Orthogonal A + B suppresses S, G, and B strongly; only slow Lineage Plasticity persists at very low level
      killS = 1.55;
      killG = 1.18;
      killB = 0.96;
      killP = 0.22;
    } else if (strategyKey === 'adaptive_ctdna') {
      if (adaptivePhase === 'drugA') {
        killS = 1.42;
        killG = 0.04;
        killB = 0.45;
        killP = 0.12;
      } else if (adaptivePhase === 'drugB') {
        killS = 0.55;
        killG = 1.38;
        killB = 0.72;
        killP = 0.24;
      } else {
        // Holiday: zero drug kill, modest regrowth of sensitive cells while total remains deeply suppressed
        killS = 0;
        killG = 0.15;
        killB = 0.10;
        killP = 0.05;
      }
    }

    S = clamp(S + (rS - killS) * S * dt, 0.0002, K);
    G = clamp(G + (rG - killG) * G * dt, 0.0001, K);
    B = clamp(B + (rB - killB) * B * dt, 0.0001, K);
    P = clamp(P + (rP - killP) * P * dt, 0.0001, K);
  }

  return {
    snapshots,
    ctDnaAlertMonth,
    ctRelapseMonth,
    switchMonth,
  };
}

// Deterministic cell positions inside a circular tumor bed (144 animated colonies)
function buildColonyLayout(count) {
  const cells = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const r = Math.sqrt((i + 0.5) / count);
    const theta = i * goldenAngle;
    cells.push({
      nx: Math.cos(theta) * r,
      ny: Math.sin(theta) * r,
      phase: (i * 1.37) % (Math.PI * 2),
      jitter: ((i * 29) % 100) / 100,
    });
  }
  return cells;
}

export function mountResistanceEvolutionSim(container) {
  let strategy = 'single_tki';
  let sim = simulateClonalEvolution(strategy);
  let playing = true;
  let speed = 1;
  let playMonth = 0;
  let rafId = null;
  let lastTs = performance.now();
  const colonyNodes = buildColonyLayout(144);

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 6.2 · DARWINIAN CLONAL RESISTANCE SIMULATOR</div>
          <div class="figure-title">Pre-Existing Subclonal Selection, Orthogonal Combinations &amp; ctDNA Lead Time</div>
        </div>
        <span class="badge badge-mut" data-res="status-badge">Single-Agent TKI</span>
      </div>

      <div class="figure-controls ctrl-strip-scroll" data-res="strategy-controls">
        ${Object.entries(RESISTANCE_STRATEGIES)
          .map(
            ([key, s]) =>
              `<button type="button" class="ctrl-btn ${key === strategy ? `active-${s.tone}` : ''}" data-res-strat="${key}">${escapeHtml(s.shortLabel)}</button>`
          )
          .join('')}
      </div>

      <div class="figure-body">
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:10px 12px;background:var(--paper);border:1px solid var(--hairline);border-radius:var(--radius-md);margin-bottom:14px;">
          <button type="button" class="ctrl-btn active" data-res="play-btn">Pause</button>
          <button type="button" class="ctrl-btn" data-res="reset-btn">Reset</button>
          <button type="button" class="ctrl-btn" data-res="speed-btn">1× Speed</button>
          <div style="flex:1;min-width:160px;display:flex;align-items:center;gap:8px;">
            <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);white-space:nowrap;">Month</span>
            <input type="range" data-res="scrub" min="0" max="18" step="0.1" value="0" style="flex:1;accent-color:#18181B;cursor:pointer;" aria-label="Timeline month scrubber" />
            <span class="mono" data-res="month-val" style="font-size:0.78rem;font-weight:700;color:var(--ink);min-width:44px;text-align:right;">0.0 mo</span>
          </div>
        </div>

        <div class="tme-telemetry">
          <div class="telem-box">
            <div class="telem-label">Tumor Mass (×10⁹ cells)</div>
            <div class="telem-val" data-res="kpi-mass">1.00 ×10⁹</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Dominant Clone</div>
            <div class="telem-val" data-res="kpi-dom" style="font-size:0.84rem;">Sensitive (99.7%)</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Active Regimen</div>
            <div class="telem-val" data-res="kpi-reg" style="font-size:0.82rem;">Drug A</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Toxicity Stack</div>
            <div class="telem-val" data-res="kpi-tox" style="font-size:0.78rem;">Low (~12% Gr3+)</div>
          </div>
        </div>

        <div class="canvas-stage" style="border:1px solid var(--hairline);">
          <canvas data-res="canvas" width="760" height="390" aria-label="Animated heterogeneous tumor clonal colonies and 18-month clonal volume trajectories"></canvas>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px 18px;margin-top:10px;font-size:0.77rem;color:var(--ink-secondary);">
          <span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#1D4ED8;margin-right:5px;"></span>Sensitive Truncal (99.7% at t=0)</span>
          <span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#B91C1C;margin-right:5px;"></span>Gatekeeper/Solvent-Front 0.1% (T790M/C797S/G1202R)</span>
          <span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#B45309;margin-right:5px;"></span>Bypass Clone 0.1% (MET/HER3 amp)</span>
          <span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#4338CA;margin-right:5px;"></span>Lineage Plasticity 0.1% (ASCL1 → POU2F3)</span>
        </div>

        <div class="status-banner" data-res="banner">${escapeHtml(RESISTANCE_STRATEGIES[strategy].summary)}</div>
      </div>

      <div class="figure-caption">
        <strong>Evolutionary intuition:</strong> A 1 cm³ tumor (10⁹ cells) already harbors pre-existing resistant subclones before pill #1. Compare how monotherapy selects a fast clonal sweep, how sequential therapy buys time before a second escape wave, how upfront orthogonal combos suppress single mutants at the cost of overlapping toxicity (and Palmer–Sorger IDA scrutiny), and how liquid-biopsy <code>ctDNA</code> flags molecular relapse months before CT scan progression.
      </div>
    </div>
  `;

  const canvas = container.querySelector('[data-res="canvas"]');
  const ctx = canvas.getContext('2d');
  const playBtn = container.querySelector('[data-res="play-btn"]');
  const resetBtn = container.querySelector('[data-res="reset-btn"]');
  const speedBtn = container.querySelector('[data-res="speed-btn"]');
  const scrub = container.querySelector('[data-res="scrub"]');
  const monthValEl = container.querySelector('[data-res="month-val"]');
  const badgeEl = container.querySelector('[data-res="status-badge"]');
  const bannerEl = container.querySelector('[data-res="banner"]');
  const kpiMass = container.querySelector('[data-res="kpi-mass"]');
  const kpiDom = container.querySelector('[data-res="kpi-dom"]');
  const kpiReg = container.querySelector('[data-res="kpi-reg"]');
  const kpiTox = container.querySelector('[data-res="kpi-tox"]');

  let cssW = 760;
  let cssH = 390;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width < 20) return;
    const isPinned = Boolean(container.closest('.is-mobile-pinned'));
    cssW = Math.max(240, Math.round(rect.width));
    cssH = isPinned ? 225 : cssW < 580 ? 500 : 385;
    canvas.style.height = `${cssH}px`;
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function getSnapshotAt(month) {
    const idx = clamp(Math.round((month / 18) * (sim.snapshots.length - 1)), 0, sim.snapshots.length - 1);
    return sim.snapshots[idx];
  }

  function updateStrategyUI() {
    const s = RESISTANCE_STRATEGIES[strategy];
    badgeEl.className = `badge badge-${s.tone}`;
    badgeEl.textContent = s.shortLabel;
    bannerEl.textContent = s.summary;
    kpiTox.textContent = s.toxLevel.split('·')[0].trim() + ' (' + s.toxLevel.match(/\(([^)]+)\)/)[1] + ')';
    kpiTox.style.color = s.toxPct > 60 ? PALETTE.mut : s.toxPct > 35 ? PALETTE.brake : PALETTE.rx;

    container.querySelectorAll('[data-res-strat]').forEach((btn) => {
      const k = btn.dataset.resStrat;
      const st = RESISTANCE_STRATEGIES[k];
      btn.className = `ctrl-btn ${k === strategy ? `active-${st.tone}` : ''}`;
    });
  }

  function drawFrame(nowTs) {
    const snap = getSnapshotAt(playMonth);
    const { S, G, B, P, total, resLoad, activeRegimen } = snap;

    monthValEl.textContent = `${playMonth.toFixed(1)} mo`;
    scrub.value = playMonth.toFixed(1);
    kpiMass.textContent = `${total.toFixed(2)} ×10⁹`;
    kpiMass.style.color = total > 0.75 ? PALETTE.mut : total < 0.35 ? PALETTE.rx : PALETTE.ink;

    const clones = [
      { name: 'Sensitive', val: S, color: PALETTE.wt },
      { name: 'Gatekeeper', val: G, color: PALETTE.mut },
      { name: 'Bypass', val: B, color: PALETTE.brake },
      { name: 'Plasticity', val: P, color: PALETTE.neo },
    ];
    clones.sort((a, b) => b.val - a.val);
    const domPct = Math.round((clones[0].val / Math.max(total, 1e-6)) * 100);
    kpiDom.textContent = `${clones[0].name} (${domPct}%)`;
    kpiDom.style.color = clones[0].color;
    kpiReg.textContent = activeRegimen;

    ctx.clearRect(0, 0, cssW, cssH);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, cssW, cssH);

    const stacked = cssW < 580 && cssH >= 320;

    // Region A: Live Tumor Colony Cross-Section
    const colX = 14;
    const colY = 14;
    const colW = stacked ? cssW - 28 : Math.round(cssW * 0.40);
    const colH = stacked ? 240 : cssH - 28;

    // Region B: 18-Month Quantitative Trajectory Chart
    const chX = stacked ? 14 : colX + colW + 16;
    const chY = stacked ? colY + colH + 14 : 14;
    const chW = stacked ? cssW - 28 : cssW - chX - 14;
    const chH = stacked ? cssH - chY - 14 : cssH - 28;

    // ---- Draw Region A: Tumor Colony ----
    ctx.fillStyle = PALETTE.paper;
    ctx.strokeStyle = PALETTE.hairline;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(colX, colY, colW, colH, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = PALETTE.ink;
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('LIVE TUMOR COLONY (10⁹ SCALE)', colX + 12, colY + 18);

    // Clinical status pill in top-right of colony box
    let statusText = 'BASELINE';
    let statusCol = PALETTE.wt;
    if (playMonth > 0.6) {
      if (total <= 0.45) {
        statusText = 'PARTIAL RESPONSE';
        statusCol = PALETTE.rx;
      } else if (sim.ctRelapseMonth && playMonth >= sim.ctRelapseMonth) {
        statusText = 'CT RELAPSE!';
        statusCol = PALETTE.mut;
      } else if (sim.ctDnaAlertMonth && playMonth >= sim.ctDnaAlertMonth) {
        statusText = 'ctDNA ALERT';
        statusCol = PALETTE.brake;
      } else {
        statusText = 'SHRINKING';
        statusCol = PALETTE.wt;
      }
    }
    ctx.textAlign = 'right';
    ctx.fillStyle = statusCol;
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.fillText(statusText, colX + colW - 12, colY + 18);

    // Draw tumor stroma circle scaled by sqrt(total)
    const cx = colX + colW / 2;
    const cy = colY + (colH - 34) / 2 + 12;
    const maxR = Math.min(colW * 0.40, (colH - 64) * 0.46);
    const curR = clamp(maxR * Math.sqrt(total / 1.35), 24, maxR);

    // Original baseline dashed outline (1.0 x 10^9 cells)
    const baseR = clamp(maxR * Math.sqrt(1.0 / 1.35), 24, maxR);
    ctx.save();
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = '#D4D4D8';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, cy, baseR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Active tumor bed
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = total > 0.78 && playMonth > 5 ? PALETTE.mut : '#D4D4D8';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, curR + 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Allocate visible cells proportionally to clonal populations
    const activeCount = clamp(Math.round(colonyNodes.length * clamp(total / 1.45, 0.08, 1)), 12, colonyNodes.length);
    const nG = Math.max(G > 0.0008 ? 1 : 0, Math.round((G / Math.max(total, 1e-6)) * activeCount));
    const nB = Math.max(B > 0.0008 ? 1 : 0, Math.round((B / Math.max(total, 1e-6)) * activeCount));
    const nP = Math.max(P > 0.0008 ? 1 : 0, Math.round((P / Math.max(total, 1e-6)) * activeCount));
    const nS = Math.max(0, activeCount - nG - nB - nP);

    const pulseT = nowTs * 0.003;
    for (let i = 0; i < activeCount; i++) {
      const node = colonyNodes[i];
      let fill = PALETTE.wt;
      if (i < nG) fill = PALETTE.mut;
      else if (i < nG + nB) fill = PALETTE.brake;
      else if (i < nG + nB + nP) fill = PALETTE.neo;
      else fill = PALETTE.wt;

      // Cluster resistant clones gently in distinct quadrants so clonal sweeps look visually unmistakable
      let ox = node.nx * curR * 0.92;
      let oy = node.ny * curR * 0.92;
      if (i < nG && nG < activeCount * 0.85) {
        ox = (node.nx * 0.55 - 0.32) * curR;
        oy = (node.ny * 0.55 - 0.22) * curR;
      } else if (i >= nG && i < nG + nB && nB < activeCount * 0.85) {
        ox = (node.nx * 0.55 + 0.30) * curR;
        oy = (node.ny * 0.55 - 0.18) * curR;
      } else if (i >= nG + nB && i < nG + nB + nP && nP < activeCount * 0.85) {
        ox = (node.nx * 0.55 + 0.12) * curR;
        oy = (node.ny * 0.55 + 0.30) * curR;
      }

      const wobble = Math.sin(pulseT + node.phase) * 1.1;
      const cellR = clamp(3.0 + (curR / maxR) * 2.1, 2.6, 5.2);
      ctx.beginPath();
      ctx.arc(cx + ox + wobble, cy + oy - wobble * 0.6, cellR, 0, Math.PI * 2);
      ctx.fillStyle = fill;
      ctx.globalAlpha = i >= nG + nB + nP && activeCount < 55 ? 0.65 : 0.9;
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Liquid Biopsy ctDNA Vessel Strip at bottom of Colony Box
    const stripY = colY + colH - 30;
    const ctAlertActive = sim.ctDnaAlertMonth !== null && playMonth >= sim.ctDnaAlertMonth;
    ctx.fillStyle = ctAlertActive ? '#FEF2F2' : '#EFF6FF';
    ctx.strokeStyle = ctAlertActive ? '#FECACA' : '#BFDBFE';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(colX + 10, stripY, colW - 20, 22, 4);
    ctx.fill();
    ctx.stroke();

    ctx.font = '600 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = ctAlertActive ? PALETTE.mut : PALETTE.wt;
    const ctMsg = ctAlertActive
      ? `BLOOD ctDNA: MUTANT CLONE DETECTED (${(resLoad * 100).toFixed(1)}% eq.)`
      : 'BLOOD ctDNA: QUIET (< DETECTION FLOOR)';
    ctx.fillText(ctMsg, colX + 16, stripY + 14);

    // ---- Draw Region B: 18-Month Clonal Trajectory Plot ----
    const padL = 44;
    const padR = 14;
    const padT = 28;
    const padB = 34;
    const pw = chW - padL - padR;
    const ph = chH - padT - padB;
    const ox0 = chX + padL;
    const oy0 = chY + padT;

    ctx.fillStyle = PALETTE.ink;
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(
      cssW < 420 ? 'SUBCLONAL TRAJECTORIES (0–18 MO)' : 'TUMOR VOLUME & SUBCLONAL TRAJECTORIES (0–18 MONTHS)',
      ox0,
      chY + 16,
      pw
    );

    const mapX = (m) => ox0 + (m / 18) * pw;
    const yMax = 2.0;
    const mapY = (v) => oy0 + ph - (clamp(v, 0, yMax) / yMax) * ph;

    // Gridlines
    const yTicks = [0, 0.5, 1.0, 1.5, 2.0];
    ctx.font = '500 8.8px "JetBrains Mono", monospace';
    for (const yt of yTicks) {
      const py = mapY(yt);
      ctx.strokeStyle = '#F0EFEA';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(ox0, py);
      ctx.lineTo(ox0 + pw, py);
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkMuted;
      ctx.textAlign = 'right';
      ctx.fillText(`${yt.toFixed(1)}`, ox0 - 6, py + 3);
    }

    for (let m = 0; m <= 18; m += 3) {
      const px = mapX(m);
      ctx.strokeStyle = '#F0EFEA';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px, oy0);
      ctx.lineTo(px, oy0 + ph);
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkMuted;
      ctx.textAlign = 'center';
      ctx.fillText(`${m}m`, px, oy0 + ph + 15);
    }

    // RECIST PR (-30% volume eq ~0.45) dashed line
    const yPR = mapY(0.45);
    ctx.save();
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = 'rgba(15, 118, 110, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(ox0, yPR);
    ctx.lineTo(ox0 + pw, yPR);
    ctx.stroke();
    ctx.restore();
    ctx.textAlign = 'right';
    ctx.fillStyle = PALETTE.rx;
    ctx.font = '600 8.2px "JetBrains Mono", monospace';
    ctx.fillText('PARTIAL RESPONSE ZONE', ox0 + pw - 2, yPR + 10);

    // Event markers: ctDNA alert & CT relapse / Drug B switch
    if (sim.ctDnaAlertMonth !== null) {
      const ax = mapX(sim.ctDnaAlertMonth);
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = PALETTE.brake;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(ax, oy0);
      ctx.lineTo(ax, oy0 + ph);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = PALETTE.brake;
      ctx.textAlign = 'left';
      ctx.font = '700 8px "JetBrains Mono", monospace';
      ctx.fillText(`ctDNA ${sim.ctDnaAlertMonth.toFixed(1)}m`, Math.min(ax + 3, ox0 + pw - 68), oy0 + 11);
    }

    if (sim.ctRelapseMonth !== null) {
      const rx = mapX(sim.ctRelapseMonth);
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = PALETTE.mut;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(rx, oy0);
      ctx.lineTo(rx, oy0 + ph);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = PALETTE.mut;
      ctx.textAlign = 'left';
      ctx.font = '700 8px "JetBrains Mono", monospace';
      ctx.fillText(
        strategy === 'sequential' ? `Switch B ${sim.ctRelapseMonth.toFixed(1)}m` : `CT Relapse ${sim.ctRelapseMonth.toFixed(1)}m`,
        Math.min(rx + 3, ox0 + pw - 78),
        oy0 + 23
      );
    }

    // Draw clone curves + bold Total Burden curve
    const drawSeries = (key, color, width, dash = []) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineJoin = 'round';
      if (dash.length) ctx.setLineDash(dash);
      ctx.beginPath();
      for (let i = 0; i < sim.snapshots.length; i++) {
        const pt = sim.snapshots[i];
        const px = mapX(pt.mo);
        const py = mapY(pt[key]);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    };

    drawSeries('S', PALETTE.wt, 1.8, [4, 2]);
    drawSeries('G', PALETTE.mut, 2.0);
    drawSeries('B', PALETTE.brake, 1.9);
    drawSeries('P', PALETTE.neo, 1.8);
    drawSeries('total', PALETTE.ink, 2.8);

    // Live vertical playback cursor
    const curX = mapX(playMonth);
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(curX, oy0);
    ctx.lineTo(curX, oy0 + ph);
    ctx.stroke();

    // Dot on total curve at current month
    ctx.beginPath();
    ctx.arc(curX, mapY(total), 4.5, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.ink;
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Axes frame
    ctx.strokeStyle = PALETTE.inkSecondary;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(ox0, oy0);
    ctx.lineTo(ox0, oy0 + ph);
    ctx.lineTo(ox0 + pw, oy0 + ph);
    ctx.stroke();

    // Total curve label hint
    ctx.fillStyle = PALETTE.inkMuted;
    ctx.font = '600 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(
      cssW < 420 ? 'BLACK = TOTAL MASS · COLORS = SUBCLONES' : 'BLACK LINE = TOTAL TUMOR MASS (×10⁹ CELLS) · COLORED = SUBCLONES',
      ox0 + pw / 2,
      oy0 + ph + 28,
      pw
    );
  }

  function tick(ts) {
    const dtSec = Math.min(0.1, (ts - lastTs) / 1000);
    lastTs = ts;
    if (playing) {
      playMonth += dtSec * 1.45 * speed;
      if (playMonth > 18) {
        playMonth = 0;
      }
    }
    drawFrame(ts);
    rafId = requestAnimationFrame(tick);
  }

  container.querySelectorAll('[data-res-strat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      strategy = btn.dataset.resStrat;
      sim = simulateClonalEvolution(strategy);
      playMonth = 0;
      playing = true;
      playBtn.textContent = 'Pause';
      updateStrategyUI();
    });
  });

  playBtn.addEventListener('click', () => {
    playing = !playing;
    playBtn.textContent = playing ? 'Pause' : 'Play';
    playBtn.classList.toggle('active', playing);
  });

  resetBtn.addEventListener('click', () => {
    playMonth = 0;
    playing = true;
    playBtn.textContent = 'Pause';
    playBtn.classList.add('active');
  });

  speedBtn.addEventListener('click', () => {
    speed = speed === 1 ? 2 : 1;
    speedBtn.textContent = `${speed}× Speed`;
  });

  scrub.addEventListener('input', () => {
    playing = false;
    playBtn.textContent = 'Play';
    playBtn.classList.remove('active');
    playMonth = parseFloat(scrub.value);
  });

  const ro = new ResizeObserver(resizeCanvas);
  ro.observe(canvas.parentElement);
  ro.observe(container);
  updateStrategyUI();
  resizeCanvas();
  rafId = requestAnimationFrame(tick);

  return {
    resize: resizeCanvas,
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
    },
  };
}

// ============================================================================
// 3. Clinical Trial Architecture, Project Optimus & Kaplan-Meier HR Explainer
// ============================================================================

const TRIAL_STAGES = [
  {
    id: 'ind',
    num: '01',
    short: 'Preclinical & IND',
    title: 'Preclinical Pharmacology, GLP Toxicology & IND Filing',
    tone: 'wt',
    goal: 'Confirm human target selectivity, unbound PK/PD relationship, and safe first-in-human (FIH) starting dose.',
    design: 'In vitro biochemical/cellular IC80 + xenograft PK/PD + 28-day GLP rodent and non-rodent toxicology + hERG cardiac safety.',
    endpoints: 'FIH starting dose set by 1/10 of rodent STD10 or 1/6 of non-rodent HNSTD (ICH S9); MABEL for high-risk immune agonists.',
    trap: 'Confusing nanomolar total plasma concentration with unbound free drug Cu(t), or missing human-specific normal-organ expression.',
    benchmark: 'Free-Drug Hypothesis (Smith, Di & Kerns, Nat Rev Drug Discov 2010, PMID:21119731).',
  },
  {
    id: 'ph1',
    num: '02',
    short: 'Phase 1 · Project Optimus',
    title: 'Phase 1 Dose Escalation: Legacy 3+3 MTD vs. FDA Project Optimus OBD',
    tone: 'rx',
    goal: 'Identify the Optimal Biological Dose (OBD) that maximizes chronic efficacy and tolerability—not merely the highest dose before acute collapse.',
    design: 'Model-assisted escalation (BOIN, Yuan et al. 2016) + randomized multi-dose backfilling comparing >=2 active doses (Zhao et al. 2024).',
    endpoints: 'Cycle-1 DLT rate, unbound PK (Cmax, Cmin, AUC), on-target PD biopsy/ctDNA suppression, and chronic Grade 2–3 dose reductions.',
    trap: 'Legacy 3+3 MTD chasing: pushing targeted pills or ADCs to acute toxicity ceilings causes chronic diarrhea/fatigue and early discontinuation.',
    benchmark: 'FDA Project Optimus (Shah et al., N Engl J Med 2021, PMID:34623789; Fourie Zirkelbach et al., J Clin Oncol 2022, PMID:36095296).',
  },
  {
    id: 'ph2',
    num: '03',
    short: 'Phase 2 · Signal & Biomarkers',
    title: 'Phase 2 Signal Finding: ORR, DoR, PFS & Single-Arm vs. Randomized Rigor',
    tone: 'brake',
    goal: 'Prove meaningful antitumor activity in a biomarker-defined human cohort and validate the dose/schedule before a $200M+ Phase 3 bet.',
    design: 'Single-arm expansion (n = 40–120) for rapid RECIST v1.1 signal, or randomized Phase 2 vs standard of care to eliminate selection bias.',
    endpoints: 'Objective Response Rate (ORR: >=30% tumor shrinkage), Duration of Response (DoR), Disease Control Rate (DCR), and median PFS.',
    trap: 'Small single-arm Phase 1/2 mirages (e.g., NKTR-214 n=11 optimism) that collapse in randomized Phase 3 when selection bias vanishes.',
    benchmark: 'VT3989 Phase 1/2 dose/UACR optimization (32% ORR, 10-mo mPFS in optimized mesothelioma; Yap et al., Nat Med 2025, PMID:41111090).',
  },
  {
    id: 'ph3',
    num: '04',
    short: 'Phase 3 · OS & Survival Curves',
    title: 'Phase 3 Pivotal Randomized Trial: PFS, Overall Survival & Hazard Ratios',
    tone: 'mut',
    goal: 'Definitively prove superiority (or noninferiority) over standard of care across global multi-regional centers.',
    design: 'Prospective 1:1 or 2:1 randomized controlled trial (n = 300–1,000+) stratified by key prognostic biomarkers (PD-L1, mutation class, CNS mets).',
    endpoints: 'Overall Survival (OS, gold standard), blinded independent central review PFS, Hazard Ratio (HR), and patient-reported quality of life.',
    trap: 'Broad unstratified enrollment with arm imbalance or heavy crossover masking OS—or ignoring overlapping toxicity in combinations.',
    benchmark: 'CROWN 5-yr ALK NSCLC (lorlatinib HR 0.19, 60% vs 8% 5-yr PFS, PMID:38819031); RASolute 302 PDAC (daraxonrasib doubled mOS, NCT06625320).',
  },
  {
    id: 'reg',
    num: '05',
    short: 'FDA Approval & ctDNA MRD',
    title: 'FDA Accelerated vs. Regular Approval & ctDNA Minimal Residual Disease',
    tone: 'neo',
    goal: 'Deliver transformative drugs rapidly via surrogate endpoints while confirming true survival benefit and tailoring adjuvant treatment via liquid biopsy.',
    design: 'Accelerated Approval on durable ORR/DoR (mandatory confirmatory trial) vs Regular Approval on randomized OS/PFS; ctDNA-guided MRD trials.',
    endpoints: 'Confirmatory OS/PFS, ctDNA clearance / 2-year Recurrence-Free Survival (RFS), and post-marketing safety surveillance.',
    trap: 'Delayed confirmatory trials or failing to confirm survival benefit—triggering FDA accelerated approval withdrawal.',
    benchmark: 'DYNAMIC Stage II colon cancer (Tie et al., N Engl J Med 2022, PMID:35657320: ctDNA halved chemo 15% vs 28%, noninferior 2-yr RFS 93.5% vs 92.4%).',
  },
];

const KM_PRESETS = {
  null_hr: {
    label: 'Null Trial (HR = 1.00)',
    hr: 1.0,
    controlMed: 9.0,
    ioTail: false,
    tone: 'brake',
    note:
      'HR = 1.00 means zero difference in the instantaneous risk of progression or death between experimental and control arms. Curves overlap completely (median 9.0 vs 9.0 months).',
  },
  modest_hr: {
    label: 'Modest Gain (HR = 0.75)',
    hr: 0.75,
    controlMed: 9.0,
    ioTail: false,
    tone: 'wt',
    note:
      'HR = 0.75 reflects a 25% instantaneous risk reduction—extending median survival by ~33% (from 9.0 to 12.0 months). Clinically meaningful if chronic toxicity is low, but vulnerable if Grade 3+ side effects erode quality of life.',
  },
  transform_hr: {
    label: 'Transformative (HR = 0.50 · RASolute 302)',
    hr: 0.5,
    controlMed: 6.5,
    ioTail: false,
    tone: 'rx',
    note:
      'HR = 0.50 cuts the instantaneous hazard of death or progression in half—doubling median survival (6.5 → 13.0 months under proportional hazards), matching the magnitude of daraxonrasib doubling median OS in Phase 3 RASolute 302 (NCT06625320).',
  },
  crown_hr: {
    label: 'Next-Gen TKI (HR = 0.19 · CROWN)',
    hr: 0.19,
    controlMed: 9.1,
    ioTail: false,
    tone: 'rx',
    note:
      'CROWN 5-year benchmark (Solomon et al., J Clin Oncol 2024; PMID:38819031): lorlatinib vs crizotinib in ALK+ NSCLC achieved HR = 0.19 (median PFS Not Reached vs 9.1 months; 5-year PFS 60% vs 8%) by blocking CNS relapse and ALK solvent-front mutations upfront.',
  },
  io_tail: {
    label: 'Immunotherapy Tail (CheckMate 067)',
    hr: 0.53,
    controlMed: 19.9,
    ioTail: true,
    tone: 'wt',
    note:
      'Non-proportional hazards ("the IO tail"): checkpoint immunotherapy curves often track closely during initial months while T-cells prime, then diverge into a durable long-term plateau—as in CheckMate 067 (Wolchok et al., N Engl J Med 2025; PMID:39282897), where nivolumab + ipilimumab reached 71.9-mo mOS vs 19.9-mo ipilimumab (HR 0.53) with a durable multi-year survival plateau.',
  },
};

export function mountTrialArchitectureGuide(container) {
  let activeStageId = 'ph1';
  let activeKmKey = 'transform_hr';
  let customHr = KM_PRESETS.transform_hr.hr;
  let controlMed = KM_PRESETS.transform_hr.controlMed;
  let ioTail = false;

  function render() {
    const stage = TRIAL_STAGES.find((s) => s.id === activeStageId) || TRIAL_STAGES[1];

    // Compute Kaplan-Meier curves over 0..60 months
    const maxMo = 60;
    const lambdaCtrl = Math.LN2 / controlMed;
    const lambdaExp = lambdaCtrl * customHr;

    const survCtrl = (t) => {
      if (ioTail) {
        // CheckMate 067 ipilimumab-like curve: mOS ~19.9m, ~18% 5-yr tail
        return 0.18 + 0.82 * Math.exp(-t / 20.5);
      }
      return Math.exp(-lambdaCtrl * t);
    };

    const survExp = (t) => {
      if (ioTail) {
        // CheckMate 067 nivo+ipi-like curve: delayed separation months 0-3, plateau ~45-50% at 5y
        const plateau = 0.46;
        const earlyBlend = 1 / (1 + Math.exp(-(t - 3.5) / 1.8));
        const pureCtrl = survCtrl(t);
        const ioCurve = plateau + (1 - plateau) * Math.exp(-t / 28);
        return pureCtrl * (1 - earlyBlend) + ioCurve * earlyBlend;
      }
      return Math.exp(-lambdaExp * t);
    };

    // Find medians numerically
    const findMedian = (fn) => {
      for (let t = 0; t <= maxMo; t += 0.25) {
        if (fn(t) <= 0.5) return t;
      }
      return null; // Not Reached (NR)
    };
    const medCtrl = findMedian(survCtrl);
    const medExp = findMedian(survExp);
    const l36Ctrl = Math.round(survCtrl(36) * 100);
    const l36Exp = Math.round(survExp(36) * 100);

    // Build SVG paths (viewBox 0 0 760 258)
    const padL = 56;
    const padR = 24;
    const padT = 22;
    const padB = 40;
    const pw = 760 - padL - padR;
    const ph = 258 - padT - padB;
    const mx = (t) => padL + (t / maxMo) * pw;
    const my = (s) => padT + (1 - clamp(s, 0, 1)) * ph;

    // Stepped Kaplan-Meier aesthetic (realistic clinical trial stairsteps every 1.5 mo)
    const buildStepPath = (fn) => {
      const pts = [];
      let prevY = my(fn(0));
      pts.push(`M ${mx(0).toFixed(1)} ${prevY.toFixed(1)}`);
      for (let t = 1.5; t <= maxMo; t += 1.5) {
        const x = mx(t);
        const y = my(fn(t));
        pts.push(`L ${x.toFixed(1)} ${prevY.toFixed(1)}`);
        pts.push(`L ${x.toFixed(1)} ${y.toFixed(1)}`);
        prevY = y;
      }
      return pts.join(' ');
    };

    // Area polygon between experimental and control curves
    const buildGainArea = () => {
      const upper = [];
      const lower = [];
      for (let t = 0; t <= maxMo; t += 1.5) {
        upper.push(`${mx(t).toFixed(1)},${my(survExp(t)).toFixed(1)}`);
        lower.unshift(`${mx(t).toFixed(1)},${my(survCtrl(t)).toFixed(1)}`);
      }
      return `M ${upper.join(' L ')} L ${lower.join(' L ')} Z`;
    };

    const ctrlPath = buildStepPath(survCtrl);
    const expPath = buildStepPath(survExp);
    const gainArea = buildGainArea();
    const y50 = my(0.5);

    const kmNote =
      activeKmKey && KM_PRESETS[activeKmKey]
        ? KM_PRESETS[activeKmKey].note
        : `Custom proportional-hazards simulation (HR = ${customHr.toFixed(2)}): Experimental median survival is ${
            medExp === null ? 'Not Reached (>60 mo)' : `${medExp.toFixed(1)} months`
          } versus ${medCtrl ? `${medCtrl.toFixed(1)} months` : 'NR'} on control, lifting 36-month landmark survival from ${l36Ctrl}% to ${l36Exp}%.`;

    container.innerHTML = `
      <div class="figure-plate">
        <div class="figure-head">
          <div>
            <div class="figure-label">FIGURE 6.3 · TRANSLATIONAL PIPELINE &amp; SURVIVAL ENDPOINTS</div>
            <div class="figure-title">Clinical Trial Phases, FDA Project Optimus &amp; Kaplan–Meier Hazard Ratio Visualizer</div>
          </div>
          <span class="badge badge-${stage.tone}">Stage ${stage.num} · ${escapeHtml(stage.short)}</span>
        </div>

        <div class="figure-body">
          <!-- Part A: Interactive 5-Stage Pipeline -->
          <div style="font-family:var(--font-mono);font-size:0.7rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:var(--ink-muted);margin-bottom:8px;">
            PART A · CLICK ANY STAGE TO INSPECT DESIGN, GATES &amp; FAILURE TRAPS
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,132px),1fr));gap:8px;margin-bottom:14px;">
            ${TRIAL_STAGES.map(
              (s) => `
              <button type="button" class="step-chip ${s.id === activeStageId ? 'active' : ''}" data-ta-stage="${s.id}" style="border-top:3px solid ${
                s.id === activeStageId ? `var(--${s.tone})` : 'transparent'
              };">
                <span class="step-chip-idx">STAGE ${s.num}</span>
                <span class="step-chip-title">${escapeHtml(s.short)}</span>
              </button>
            `
            ).join('')}
          </div>

          <div style="padding:15px 17px;background:var(--paper);border:1px solid var(--hairline);border-left:3px solid var(--${stage.tone});border-radius:var(--radius-md);margin-bottom:24px;">
            <div style="font-family:var(--font-serif);font-size:1.12rem;font-weight:600;color:var(--ink);margin-bottom:10px;">
              ${escapeHtml(stage.title)}
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:10px 18px;font-size:0.84rem;line-height:1.5;">
              <div><strong style="color:var(--ink);">Core Question:</strong> <span style="color:var(--ink-secondary);">${escapeHtml(stage.goal)}</span></div>
              <div><strong style="color:var(--ink);">Modern Design:</strong> <span style="color:var(--ink-secondary);">${escapeHtml(stage.design)}</span></div>
              <div><strong style="color:var(--ink);">Endpoints &amp; Gates:</strong> <span style="color:var(--ink-secondary);">${escapeHtml(stage.endpoints)}</span></div>
              <div><strong style="color:var(--mut);">Common Failure Trap:</strong> <span style="color:var(--ink-secondary);">${escapeHtml(stage.trap)}</span></div>
            </div>
            <div style="margin-top:10px;padding-top:8px;border-top:1px solid var(--hairline);font-size:0.8rem;color:var(--ink-secondary);">
              <strong style="color:var(--rx);">Verified Benchmark:</strong> ${escapeHtml(stage.benchmark)}
            </div>
          </div>

          <!-- Part B: Interactive Kaplan-Meier Hazard Ratio Visualizer -->
          <div style="font-family:var(--font-mono);font-size:0.7rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:var(--ink-muted);margin-bottom:8px;">
            PART B · INTERACTIVE KAPLAN–MEIER SURVIVAL &amp; HAZARD RATIO VISUALIZER
          </div>

          <div class="ctrl-strip-scroll" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
            ${Object.entries(KM_PRESETS)
              .map(
                ([k, p]) =>
                  `<button type="button" class="ctrl-btn ${k === activeKmKey ? `active-${p.tone}` : ''}" data-km-preset="${k}">${escapeHtml(p.label)}</button>`
              )
              .join('')}
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;padding:10px 14px;background:var(--paper);border:1px solid var(--hairline);border-radius:var(--radius-md);margin-bottom:12px;">
            <div style="flex:1;min-width:200px;">
              <div style="display:flex;justify-content:space-between;font-size:0.78rem;margin-bottom:3px;">
                <label for="km-hr-slider" style="font-weight:600;color:var(--ink);">Continuous Hazard Ratio (HR) Explorer</label>
                <span class="mono" style="font-weight:700;color:${customHr <= 0.6 ? 'var(--rx)' : customHr < 0.95 ? 'var(--wt)' : 'var(--mut)'};">HR = ${customHr.toFixed(2)}${ioTail ? ' (Non-PH Tail)' : ''}</span>
              </div>
              <input id="km-hr-slider" data-km="slider" type="range" min="0.19" max="1.10" step="0.01" value="${customHr.toFixed(2)}" style="width:100%;accent-color:#0F766E;cursor:pointer;" />
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              <span class="badge">Ctrl Median: ${medCtrl ? `${medCtrl.toFixed(1)} mo` : 'NR'}</span>
              <span class="badge badge-rx">Exp Median: ${medExp ? `${medExp.toFixed(1)} mo` : 'NR (>60 mo)'}</span>
              <span class="badge badge-wt">36-mo Landmark: ${l36Ctrl}% → ${l36Exp}%</span>
            </div>
          </div>

          <div style="border:1px solid var(--hairline);border-radius:var(--radius-md);background:#FFFFFF;overflow-x:auto;-webkit-overflow-scrolling:touch;">
            <svg viewBox="0 0 760 258" style="width:100%;min-width:min(100%,480px);height:auto;display:block;" role="img" aria-label="Interactive Kaplan-Meier survival curve comparing experimental versus control hazard ratio">
              <!-- Horizontal Gridlines -->
              ${[0, 25, 50, 75, 100]
                .map((pct) => {
                  const gy = my(pct / 100);
                  return `
                  <line x1="${padL}" y1="${gy.toFixed(1)}" x2="${padL + pw}" y2="${gy.toFixed(1)}" stroke="${pct === 50 ? '#D4D4D8' : '#F0EFEA'}" stroke-width="${pct === 50 ? 1.2 : 1}" ${pct === 50 ? 'stroke-dasharray="5 4"' : ''} />
                  <text x="${padL - 8}" y="${(gy + 3.5).toFixed(1)}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#71717A">${pct}%</text>`;
                })
                .join('')}

              <!-- Vertical Time Gridlines -->
              ${[0, 12, 24, 36, 48, 60]
                .map((m) => {
                  const gx = mx(m);
                  return `
                  <line x1="${gx.toFixed(1)}" y1="${padT}" x2="${gx.toFixed(1)}" y2="${padT + ph}" stroke="#F0EFEA" stroke-width="1" />
                  <text x="${gx.toFixed(1)}" y="${padT + ph + 16}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#71717A">${m} mo</text>`;
                })
                .join('')}

              <!-- Shaded Survival Benefit Area -->
              <path d="${gainArea}" fill="${customHr <= 1.0 ? 'rgba(15, 118, 110, 0.11)' : 'rgba(185, 28, 28, 0.10)'}" />

              <!-- 50% Median Drop-Lines -->
              ${
                medCtrl
                  ? `<line x1="${mx(medCtrl).toFixed(1)}" y1="${y50.toFixed(1)}" x2="${mx(medCtrl).toFixed(1)}" y2="${padT + ph}" stroke="#71717A" stroke-width="1.2" stroke-dasharray="3 3" />
                     <circle cx="${mx(medCtrl).toFixed(1)}" cy="${y50.toFixed(1)}" r="3.5" fill="#71717A" />`
                  : ''
              }
              ${
                medExp
                  ? `<line x1="${mx(medExp).toFixed(1)}" y1="${y50.toFixed(1)}" x2="${mx(medExp).toFixed(1)}" y2="${padT + ph}" stroke="#0F766E" stroke-width="1.2" stroke-dasharray="3 3" />
                     <circle cx="${mx(medExp).toFixed(1)}" cy="${y50.toFixed(1)}" r="4" fill="#0F766E" />`
                  : ''
              }

              <!-- Control & Experimental KM Curves -->
              <path d="${ctrlPath}" fill="none" stroke="#71717A" stroke-width="2.4" stroke-dasharray="6 3" />
              <path d="${expPath}" fill="none" stroke="${customHr <= 1.0 ? '#0F766E' : '#B91C1C'}" stroke-width="3" />

              <!-- Axes -->
              <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + ph}" stroke="#52525B" stroke-width="1.4" />
              <line x1="${padL}" y1="${padT + ph}" x2="${padL + pw}" y2="${padT + ph}" stroke="#52525B" stroke-width="1.4" />

              <!-- Axis Titles -->
              <text x="16" y="${padT + ph / 2}" transform="rotate(-90 16 ${padT + ph / 2})" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#52525B">SURVIVAL / PFS (%)</text>
              <text x="${padL + pw / 2}" y="250" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#52525B">FOLLOW-UP TIME (MONTHS) · DASHED HORIZONTAL LINE = 50% MEDIAN (mPFS / mOS)</text>

              <!-- Direct Legend Box -->
              <rect x="${padL + pw - 246}" y="${padT + 8}" width="238" height="46" rx="5" fill="rgba(255,255,255,0.94)" stroke="#E4E4E7" stroke-width="1" />
              <line x1="${padL + pw - 234}" y1="${padT + 23}" x2="${padL + pw - 210}" y2="${padT + 23}" stroke="${customHr <= 1.0 ? '#0F766E' : '#B91C1C'}" stroke-width="3" />
              <text x="${padL + pw - 204}" y="${padT + 26.5}" font-family="Inter, sans-serif" font-size="10.5" font-weight="600" fill="#18181B">Experimental Arm (HR = ${customHr.toFixed(2)})</text>
              <line x1="${padL + pw - 234}" y1="${padT + 41}" x2="${padL + pw - 210}" y2="${padT + 41}" stroke="#71717A" stroke-width="2.4" stroke-dasharray="5 3" />
              <text x="${padL + pw - 204}" y="${padT + 44.5}" font-family="Inter, sans-serif" font-size="10.5" fill="#52525B">Control / Standard of Care</text>

              ${
                ioTail
                  ? `<text x="${mx(47).toFixed(1)}" y="${(my(0.51)).toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#1D4ED8">DURABLE IO PLATEAU ("TAIL")</text>`
                  : ''
              }
            </svg>
          </div>

          <div class="status-banner">${escapeHtml(kmNote)}</div>
        </div>

        <div class="figure-caption">
          <strong>Statistical literacy for drug engineers:</strong> Drag the Hazard Ratio slider or toggle between proportional-hazards targeted wins (<code>RASolute 302</code>, <code>CROWN</code>) and non-proportional immunotherapy plateaus (<code>CheckMate 067</code>) to see why median survival alone misses long-term immune cures.
        </div>
      </div>
    `;

    container.querySelectorAll('[data-ta-stage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeStageId = btn.dataset.taStage;
        render();
      });
    });

    container.querySelectorAll('[data-km-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.kmPreset;
        const p = KM_PRESETS[key];
        activeKmKey = key;
        customHr = p.hr;
        controlMed = p.controlMed;
        ioTail = p.ioTail;
        render();
      });
    });

    const slider = container.querySelector('[data-km="slider"]');
    slider?.addEventListener('input', () => {
      activeKmKey = null;
      ioTail = false;
      controlMed = 9.0;
      customHr = parseFloat(slider.value);
      render();
    });
  }

  render();
  return { destroy() {} };
}
