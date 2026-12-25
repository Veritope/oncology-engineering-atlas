// Chapter 5 Interactive Visualizers — Next-Generation Oncology Engineering
// Exports:
//   1. mountCarTWorkbench(container)          — Figure 5.1: Armored, Logic-Gated, Allo & In Vivo CAR-T Workbench
//   2. mountTceEngineeringLab(container)      — Figure 5.2: Classic, Masked TRACTr, Signal-2 & ImmTAC Simulator
//   3. mountFrontierModalitiesStudio(container) — Figure 5.3: 6-Tab Frontier Modalities Animation Studio

const PALETTE = {
  paper: '#FAF9F6',
  paperTint: '#F3F1EB',
  plate: '#FFFFFF',
  ink: '#18181B',
  inkSec: '#52525B',
  inkMuted: '#71717A',
  hairline: '#E4E4E7',
  wt: '#1D4ED8',
  wtSoft: '#EFF6FF',
  wtMid: '#BFDBFE',
  mut: '#B91C1C',
  mutSoft: '#FEF2F2',
  mutMid: '#FECACA',
  brake: '#B45309',
  brakeSoft: '#FFFBEB',
  brakeMid: '#FDE68A',
  rx: '#0F766E',
  rxSoft: '#F0FDFA',
  rxMid: '#99F6E4',
  neo: '#4338CA',
  neoSoft: '#EEF2FF',
  neoMid: '#C7D2FE',
};

function bindCanvas(canvas, ctx, simW, simH) {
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
  return ro;
}

function drawRoundedBox(ctx, x, y, w, h, r, fill, stroke, lw = 1.4) {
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
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

function drawBadge(ctx, cx, cy, text, bg, fg, border) {
  ctx.save();
  ctx.font = '700 9px "JetBrains Mono", monospace';
  const w = ctx.measureText(text).width + 12;
  const h = 16;
  drawRoundedBox(ctx, cx - w / 2, cy - h / 2, w, h, 4, bg, border || fg, 1);
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, cy + 0.5);
  ctx.restore();
}

function drawArrow(ctx, x1, y1, x2, y2, color, lw = 1.8, dashed = false) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lw;
  if (dashed) ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.setLineDash([]);
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const head = 6.5;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
  ctx.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// ============================================================================
// 1. FIGURE 5.1 — Armored & Logic-Gated CAR-T Engineering Workbench
// ============================================================================

const CART_MODES = [
  { id: 'gen2', label: '1. 2nd-Gen CAR' },
  { id: 'armored', label: '2. 4th-Gen Armored / TRUCK' },
  { id: 'and_gate', label: '3. AND-Gate (SynNotch)' },
  { id: 'not_gate', label: '4. NOT-Gate (Tmod HLA-LOH)' },
  { id: 'allo_invivo', label: '5. Allo & In Vivo CAR-T' },
];

export function mountCarTWorkbench(container) {
  let mode = 'gen2';
  let costim = 'cd28'; // 'cd28' | '41bb'
  let delivery = 'allo'; // 'allo' | 'invivo'
  let tgfbOn = true;
  let pdl1On = true;

  let rafId = null;
  let lastTs = performance.now();
  let t = 0;

  const SIM_W = 780;
  const SIM_H = 380;

  // Dynamic simulation state for modes 1-4
  let tumorHp = 1.0;
  let healthyHp = 1.0;
  let carEnergy = 1.0;
  let synNotchPrimed = 0.0; // 0..1 priming on Antigen A
  let pulses = [];

  const tgfbParticles = Array.from({ length: 18 }, (_, i) => ({
    x: 410 + (i * 47) % 340,
    y: 44 + (i * 63) % 290,
    vx: ((i % 2 === 0 ? 1 : -1) * (10 + (i % 5) * 3)),
    vy: ((i % 3 === 0 ? 1 : -1) * (8 + (i % 4) * 3)),
  }));

  const il18Waves = [];
  let il18Timer = 0;

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 5.1 · ARMORED &amp; LOGIC-GATED CAR-T ENGINEERING WORKBENCH</div>
          <div class="figure-title">Compare 2nd-Gen, 4th-Gen Armored, Boolean Logic Gates &amp; Off-the-Shelf / In Vivo CAR-T</div>
        </div>
        <button type="button" class="ctrl-btn" data-cart="reset">Reset Cells</button>
      </div>

      <div class="tme-control-groups">
        <div class="tme-group-row ctrl-strip-scroll">
          <span class="tme-group-label">Architecture</span>
          ${CART_MODES.map(
            (m) =>
              `<button type="button" class="ctrl-btn ${m.id === mode ? 'active' : ''}" data-cart-mode="${m.id}">${m.label}</button>`
          ).join('')}
        </div>
        <div class="tme-group-row ctrl-strip-scroll" data-cart="subbar"></div>
      </div>

      <div class="figure-body">
        <div class="tme-telemetry">
          <div class="telem-box">
            <div class="telem-label">Tumor Clearance</div>
            <div class="telem-val" data-cart="t-tumor">Stalled</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Healthy Organ Safety</div>
            <div class="telem-val" data-cart="t-healthy">At Risk</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">CAR-T Metabolic State</div>
            <div class="telem-val" data-cart="t-state">Exhausting</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Manufacturing / Access</div>
            <div class="telem-val" data-cart="t-mfg">Autologous (~3–4 wk)</div>
          </div>
        </div>

        <div class="canvas-stage" style="border:1px solid var(--hairline);">
          <canvas data-cart="canvas" width="780" height="380" aria-label="Interactive CAR-T architecture workbench comparing tumor lysis and healthy organ safety"></canvas>
        </div>
      </div>

      <div class="figure-caption" data-cart="caption"></div>
    </div>
  `;

  const canvas = container.querySelector('[data-cart="canvas"]');
  const ctx = canvas.getContext('2d');
  const subbarEl = container.querySelector('[data-cart="subbar"]');
  const tTumor = container.querySelector('[data-cart="t-tumor"]');
  const tHealthy = container.querySelector('[data-cart="t-healthy"]');
  const tState = container.querySelector('[data-cart="t-state"]');
  const tMfg = container.querySelector('[data-cart="t-mfg"]');
  const captionEl = container.querySelector('[data-cart="caption"]');

  const ro = bindCanvas(canvas, ctx, SIM_W, SIM_H);

  function resetSim() {
    tumorHp = 1.0;
    healthyHp = 1.0;
    carEnergy = 1.0;
    synNotchPrimed = 0.0;
    pulses = [];
    il18Waves.length = 0;
  }

  function renderSubbar() {
    if (mode === 'gen2') {
      subbarEl.innerHTML = `
        <span class="tme-group-label">Co-Stim &amp; TME</span>
        <div class="segmented">
          <button type="button" class="ctrl-btn ${costim === 'cd28' ? 'active-mut' : ''}" data-cart-costim="cd28">CD28 (Fast Glycolytic Burst)</button>
          <button type="button" class="ctrl-btn ${costim === '41bb' ? 'active-wt' : ''}" data-cart-costim="41bb">4-1BB (OXPHOS Memory)</button>
        </div>
        <button type="button" class="ctrl-btn ${tgfbOn ? 'active-brake' : ''}" data-cart-tme="tgfb">TGF-β Cloud: ${tgfbOn ? 'ON' : 'OFF'}</button>
        <button type="button" class="ctrl-btn ${pdl1On ? 'active-mut' : ''}" data-cart-tme="pdl1">PD-L1 Brake: ${pdl1On ? 'ON' : 'OFF'}</button>
      `;
    } else if (mode === 'allo_invivo') {
      subbarEl.innerHTML = `
        <span class="tme-group-label">Delivery Mode</span>
        <div class="segmented">
          <button type="button" class="ctrl-btn ${delivery === 'allo' ? 'active-wt' : ''}" data-cart-deliv="allo">Allogeneic (TRAC / B2M KO + HLA-E NK-Cloak)</button>
          <button type="button" class="ctrl-btn ${delivery === 'invivo' ? 'active-rx' : ''}" data-cart-deliv="invivo">In Vivo CAR-T (CD8-tLNP mRNA Infusion)</button>
        </div>
      `;
    } else {
      subbarEl.innerHTML = `
        <span class="tme-group-label">TME Stressors</span>
        <button type="button" class="ctrl-btn ${tgfbOn ? 'active-brake' : ''}" data-cart-tme="tgfb">TGF-β Cloud: ${tgfbOn ? 'ON' : 'OFF'}</button>
        <button type="button" class="ctrl-btn ${pdl1On ? 'active-mut' : ''}" data-cart-tme="pdl1">PD-L1 Brake: ${pdl1On ? 'ON' : 'OFF'}</button>
      `;
    }

    subbarEl.querySelectorAll('[data-cart-costim]').forEach((b) => {
      b.addEventListener('click', () => {
        costim = b.dataset.cartCostim;
        resetSim();
        renderSubbar();
        updateReadouts();
      });
    });
    subbarEl.querySelectorAll('[data-cart-deliv]').forEach((b) => {
      b.addEventListener('click', () => {
        delivery = b.dataset.cartDeliv;
        renderSubbar();
        updateReadouts();
      });
    });
    subbarEl.querySelectorAll('[data-cart-tme]').forEach((b) => {
      b.addEventListener('click', () => {
        if (b.dataset.cartTme === 'tgfb') tgfbOn = !tgfbOn;
        if (b.dataset.cartTme === 'pdl1') pdl1On = !pdl1On;
        resetSim();
        renderSubbar();
        updateReadouts();
      });
    });
  }

  function updateReadouts() {
    if (mode === 'gen2') {
      const suppressed = tgfbOn || pdl1On;
      tTumor.textContent = suppressed ? 'Blunted (TME Brake)' : 'Rapid Lysis';
      tTumor.style.color = suppressed ? PALETTE.brake : PALETTE.rx;
      tHealthy.textContent = 'COLLATERAL DAMAGE';
      tHealthy.style.color = PALETTE.mut;
      tState.textContent = costim === 'cd28' ? 'CD28 · Rapid Exhaustion' : '4-1BB · Slower Memory';
      tState.style.color = costim === 'cd28' ? PALETTE.mut : PALETTE.wt;
      tMfg.textContent = 'Autologous (~3–4 wk)';
      tMfg.style.color = PALETTE.ink;
      captionEl.innerHTML =
        costim === 'cd28'
          ? '<strong>2nd-Gen CAR (CD28):</strong> Glycolytic signaling drives explosive early attack, but the cell exhausts quickly under chronic antigen stimulation, stalls under TGF-β / PD-L1 suppression, and attacks healthy normal epithelium sharing low-density Antigen A.'
          : '<strong>2nd-Gen CAR (4-1BB):</strong> Mitochondrial oxidative phosphorylation (OXPHOS) sustains central-memory persistence longer than CD28 (Kawalekar, Immunity 2016), yet a bare 2nd-gen CAR still lacks TME armor and cannot spare healthy cells wearing shared Antigen A.';
    } else if (mode === 'armored') {
      tTumor.textContent = 'High (TME Overcome)';
      tTumor.style.color = PALETTE.rx;
      tHealthy.textContent = 'Caution (Shared Ag A)';
      tHealthy.style.color = PALETTE.brake;
      tState.textContent = 'c-Jun + Switch · Active';
      tState.style.color = PALETTE.rx;
      tMfg.textContent = 'Rapid Auto (3 d, IL-18)';
      tMfg.style.color = PALETTE.wt;
      captionEl.innerHTML =
        '<strong>4th-Gen Armored CAR / TRUCK:</strong> Decoy <code>dnTGFβRII</code> absorbs TGF-β harmlessly (Narayan, Nat Med 2022), the <code>PD-1:CD28</code> switch flips tumor PD-L1 into a costimulatory activation signal (Liu, Cancer Res 2016), <code>c-Jun</code> resists exhaustion (Lynn, Nature 2019), and secreted <code>IL-18</code> recruits host CD8+ killers (huCART19-IL18, Svoboda, NEJM 2025). Note: stronger armor still demands clean target hygiene!';
    } else if (mode === 'and_gate') {
      tTumor.textContent = 'Selective Lysis (A+B+)';
      tTumor.style.color = PALETTE.rx;
      tHealthy.textContent = 'SPARED (A+ Only)';
      tHealthy.style.color = PALETTE.rx;
      tState.textContent = 'SynNotch Primed → Kill';
      tState.style.color = PALETTE.wt;
      tMfg.textContent = 'Dual-Construct Auto';
      tMfg.style.color = PALETTE.ink;
      captionEl.innerHTML =
        '<strong>AND-Gate (SynNotch / Split-CAR):</strong> Engaging Antigen A cleaves the SynNotch receptor, releasing a transcription factor that turns on CAR expression against Antigen B (Roybal, Cell 2016). Single-positive healthy organs (A+ B-) stay unharmed, whereas dual-positive tumors (A+ B+) trigger cytolysis.';
    } else if (mode === 'not_gate') {
      tTumor.textContent = 'Obliterated (HLA-LOH)';
      tTumor.style.color = PALETTE.rx;
      tHealthy.textContent = 'VETOED BY LIR-1 (Safe)';
      tHealthy.style.color = PALETTE.rx;
      tState.textContent = 'Tmod Blocker Active';
      tState.style.color = PALETTE.wt;
      tMfg.textContent = 'HLA-A*02+ Selected';
      tMfg.style.color = PALETTE.ink;
      captionEl.innerHTML =
        '<strong>NOT-Gate (iCAR / Tmod HLA-LOH Logic):</strong> Healthy epithelial tissue retains <code>HLA-A*02</code>, engaging the CAR-T cell’s inhibitory <code>LIR-1</code> blocker to veto killing instantaneously. Because the tumor permanently lost <code>HLA-A*02</code> via loss of heterozygosity (LOH), the activator fires unopposed (Hamburger, Mol Immunol 2020; A2B530 / A2B694).';
    } else {
      if (delivery === 'allo') {
        tTumor.textContent = 'Immediate Infusion';
        tTumor.style.color = PALETTE.rx;
        tHealthy.textContent = 'Zero GvHD (TRAC KO)';
        tHealthy.style.color = PALETTE.rx;
        tState.textContent = 'NK-Cloaked (HLA-E+)';
        tState.style.color = PALETTE.wt;
        tMfg.textContent = 'Off-the-Shelf Vial';
        tMfg.style.color = PALETTE.rx;
        captionEl.innerHTML =
          '<strong>Allogeneic Off-the-Shelf CAR-T:</strong> CRISPR knockout of <code>TRAC</code> removes the endogenous TCR (preventing GvHD; Eyquem, Nature 2017) and <code>B2M</code> knockout hides the donor cell from host T-cells—while knocking in <code>HLA-E</code> engages host NK-cell NKG2A brakes to prevent missing-self NK destruction (Gornalusse, Nat Biotechnol 2017).';
      } else {
        tTumor.textContent = 'In Situ Reprogramming';
        tTumor.style.color = PALETTE.rx;
        tHealthy.textContent = 'Zero Lymphodepletion';
        tHealthy.style.color = PALETTE.rx;
        tState.textContent = 'Transient mRNA CAR';
        tState.style.color = PALETTE.neo;
        tMfg.textContent = 'Direct IV tLNP Vial';
        tMfg.style.color = PALETTE.rx;
        captionEl.innerHTML =
          '<strong>In Vivo CAR-T (Targeted CD8-tLNP mRNA):</strong> Anti-CD8 lipid nanoparticles infused directly into the bloodstream dock selectively onto circulating CD8+ T-cells and deliver CAR mRNA—generating functional CAR-T cells inside the patient without a 4-week ex vivo factory or toxic lymphodepleting chemo (Hunter, Science 2025).';
      }
    }
  }

  container.querySelectorAll('[data-cart-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.cartMode;
      container.querySelectorAll('[data-cart-mode]').forEach((b) => b.classList.toggle('active', b.dataset.cartMode === mode));
      resetSim();
      renderSubbar();
      updateReadouts();
    });
  });

  container.querySelector('[data-cart="reset"]')?.addEventListener('click', () => {
    resetSim();
  });

  renderSubbar();
  updateReadouts();

  function drawAlloOrInVivo() {
    ctx.fillStyle = PALETTE.paper;
    ctx.fillRect(0, 0, SIM_W, SIM_H);

    if (delivery === 'allo') {
      // Header strip
      ctx.fillStyle = PALETTE.inkMuted;
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('ALLOGENEIC HEALTHY-DONOR CAR-T: 3-EDIT IMMUNE CLOAK ARCHITECTURE', 22, 24);

      // Left box: Donor T-Cell CRISPR Engineering
      drawRoundedBox(ctx, 20, 42, 290, 314, 10, PALETTE.plate, PALETTE.hairline, 1.4);
      ctx.fillStyle = PALETTE.ink;
      ctx.font = '700 11px "Inter", sans-serif';
      ctx.fillText('1. Healthy Donor T-Cell (CRISPR Edits)', 36, 66);

      // Donor CAR-T large circle
      const cx = 165, cy = 178, r = 58;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.wtSoft;
      ctx.strokeStyle = PALETTE.wt;
      ctx.lineWidth = 2.4;
      ctx.fill();
      ctx.stroke();

      // Nucleus with CRISPR scissors
      ctx.beginPath();
      ctx.arc(cx, cy, 24, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.wtMid;
      ctx.fill();
      ctx.fillStyle = PALETTE.wt;
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CAR+', cx, cy - 3);
      ctx.fillText('CRISPR', cx, cy + 9);

      // Surface edits around circumference
      // Top: CAR
      ctx.strokeStyle = PALETTE.rx;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy - r);
      ctx.lineTo(cx, cy - r - 18);
      ctx.moveTo(cx - 8, cy - r - 24);
      ctx.lineTo(cx, cy - r - 18);
      ctx.lineTo(cx + 8, cy - r - 24);
      ctx.stroke();
      drawBadge(ctx, cx, cy - r - 35, 'CAR Inserted @ TRAC', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);

      // Left: TRAC KO (crossed out TCR)
      drawBadge(ctx, cx - 82, cy - 8, 'TRAC KO', PALETTE.mutSoft, PALETTE.mut, PALETTE.mutMid);
      ctx.fillStyle = PALETTE.inkSec;
      ctx.font = '500 8.5px "Inter", sans-serif';
      ctx.fillText('No TCR → No GvHD', cx - 82, cy + 10);

      // Bottom: B2M KO
      drawBadge(ctx, cx - 52, cy + r + 24, 'B2M KO (MHC-I Off)', PALETTE.brakeSoft, PALETTE.brake, PALETTE.brakeMid);

      // Right: HLA-E Cloak
      drawBadge(ctx, cx + 62, cy + r + 24, 'HLA-E Knock-In', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);

      // Bottom summary
      ctx.fillStyle = PALETTE.inkSec;
      ctx.font = '500 10px "Inter", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('1 healthy donor batch → 50–100+ frozen', 36, 318);
      ctx.fillText('off-the-shelf patient doses (zero 4-wk wait).', 36, 334);

      // Right box: Host Patient Immune Surveillance
      drawRoundedBox(ctx, 330, 42, 430, 314, 10, PALETTE.plate, PALETTE.hairline, 1.4);
      ctx.fillStyle = PALETTE.ink;
      ctx.font = '700 11px "Inter", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('2. Inside Patient: Evading Rejection While Killing Tumor', 348, 66);

      // Animated donor CAR-T in center-left of right pane
      const ax = 480 + Math.sin(t * 1.4) * 10;
      const ay = 198 + Math.cos(t * 1.2) * 8;
      ctx.beginPath();
      ctx.arc(ax, ay, 28, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.rxSoft;
      ctx.strokeStyle = PALETTE.rx;
      ctx.lineWidth = 2.4;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.rx;
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('ALLO', ax, ay - 2);
      ctx.fillText('CAR-T', ax, ay + 9);

      // Host CD8 T-cell bouncing off (B2M KO)
      const htx = 388 + Math.sin(t * 2.1) * 12;
      const hty = 122 + Math.cos(t * 1.7) * 8;
      ctx.beginPath();
      ctx.arc(htx, hty, 18, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.wtSoft;
      ctx.strokeStyle = PALETTE.wt;
      ctx.lineWidth = 1.6;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.wt;
      ctx.font = '700 7.5px "JetBrains Mono", monospace';
      ctx.fillText('Host T', htx, hty + 2.5);
      drawArrow(ctx, htx + 14, hty + 14, ax - 24, ay - 24, PALETTE.inkMuted, 1.4, true);
      drawBadge(ctx, 415, 162, 'Cannot See (B2M KO)', PALETTE.paperTint, PALETTE.inkSec, PALETTE.hairline);

      // Host NK cell pacified by HLA-E
      const nkx = 392 + Math.cos(t * 1.9) * 10;
      const nky = 282 + Math.sin(t * 1.6) * 8;
      ctx.beginPath();
      ctx.arc(nkx, nky, 19, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.neoSoft;
      ctx.strokeStyle = PALETTE.neo;
      ctx.lineWidth = 1.6;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.neo;
      ctx.font = '700 7.5px "JetBrains Mono", monospace';
      ctx.fillText('Host NK', nkx, nky + 2.5);
      ctx.beginPath();
      ctx.moveTo(nkx + 15, nky - 12);
      ctx.lineTo(ax - 18, ay + 20);
      ctx.strokeStyle = PALETTE.rx;
      ctx.lineWidth = 2;
      ctx.stroke();
      drawBadge(ctx, 434, 246, 'HLA-E ↔ NKG2A Brake', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);

      // Target Tumor cell being lysed on right
      const tx = 678, ty = 198;
      const pulse = 0.5 + 0.5 * Math.sin(t * 4);
      ctx.beginPath();
      ctx.arc(tx, ty, 36, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.mutSoft;
      ctx.strokeStyle = PALETTE.mut;
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.mut;
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.fillText('TUMOR', tx, ty - 2);
      ctx.fillText('LYSIS', tx, ty + 11);

      // Cytolytic beam from allo CAR-T to tumor
      drawArrow(ctx, ax + 30, ay, tx - 40, ty, PALETTE.rx, 2.4);
      ctx.beginPath();
      ctx.arc(ax + 30 + (tx - ax - 70) * ((t * 0.9) % 1), ay, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.rx;
      ctx.fill();
      drawBadge(ctx, 578, 174, 'Active CAR Killing', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);

      ctx.beginPath();
      ctx.arc(tx, ty, 38 + pulse * 6, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(15, 118, 110, ${0.45 * (1 - pulse)})`;
      ctx.lineWidth = 2;
      ctx.stroke();
    } else {
      // IN VIVO CAR-T via CD8-targeted LNP (Capstan / Hunter Science 2025)
      ctx.fillStyle = PALETTE.inkMuted;
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('IN VIVO CAR-T: DIRECT BLOODSTREAM REPROGRAMMING VIA CD8-TARGETED LNP mRNA', 22, 24);

      // Bloodstream vessel band across top-middle
      drawRoundedBox(ctx, 20, 44, 740, 142, 10, '#FEF2F2', '#FECACA', 1.6);
      ctx.fillStyle = '#991B1B';
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.fillText('CIRCULATING BLOODSTREAM (IV INFUSION · ZERO LYMPHODEPLETION)', 36, 64);

      // Animated tLNPs flowing left -> right docking onto CD8+ T-cell
      for (let i = 0; i < 4; i++) {
        const prog = ((t * 0.28 + i * 0.25) % 1);
        const lx = 50 + prog * 280;
        const ly = 114 + Math.sin(t * 2 + i * 1.8) * 16;
        ctx.beginPath();
        ctx.arc(lx, ly, 11, 0, Math.PI * 2);
        ctx.fillStyle = PALETTE.neoSoft;
        ctx.strokeStyle = PALETTE.neo;
        ctx.lineWidth = 1.8;
        ctx.fill();
        ctx.stroke();
        // mRNA squiggle inside LNP
        ctx.beginPath();
        ctx.moveTo(lx - 5, ly);
        ctx.quadraticCurveTo(lx, ly - 5, lx + 5, ly);
        ctx.strokeStyle = PALETTE.rx;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        // Anti-CD8 surface antibody studs
        ctx.fillStyle = PALETTE.wt;
        ctx.fillRect(lx + 9, ly - 3, 4, 6);
      }
      drawBadge(ctx, 130, 162, 'CD8-tLNP (CAR mRNA)', PALETTE.neoSoft, PALETTE.neo, PALETTE.neoMid);

      // Endogenous CD8+ T-cell in bloodstream receiving tLNP
      const tx = 415, ty = 115;
      ctx.beginPath();
      ctx.arc(tx, ty, 34, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.wtSoft;
      ctx.strokeStyle = PALETTE.wt;
      ctx.lineWidth = 2.2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.wt;
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Host CD8+', tx, ty - 6);
      ctx.fillStyle = PALETTE.rx;
      ctx.fillText('Translating', tx, ty + 7);
      ctx.fillText('CAR mRNA', tx, ty + 18);

      // Reprogrammed CAR-T exiting blood into tumor on right
      drawArrow(ctx, 456, 115, 540, 115, PALETTE.rx, 2.2);
      const rxX = 595, rxY = 115;
      ctx.beginPath();
      ctx.arc(rxX, rxY, 32, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.rxSoft;
      ctx.strokeStyle = PALETTE.rx;
      ctx.lineWidth = 2.4;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.rx;
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.fillText('IN VIVO', rxX, rxY - 2);
      ctx.fillText('CAR-T', rxX, rxY + 10);

      // CAR Y-arms on reprogrammed cell
      for (const ang of [-0.5, 0, 0.5]) {
        const bx = rxX + Math.cos(ang) * 32;
        const by = rxY + Math.sin(ang) * 32;
        ctx.strokeStyle = PALETTE.rx;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(ang) * 11, by + Math.sin(ang) * 11);
        ctx.stroke();
      }

      // Tumor cell targeted on far right
      const tumX = 708, tumY = 115;
      ctx.beginPath();
      ctx.arc(tumX, tumY, 29, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.mutSoft;
      ctx.strokeStyle = PALETTE.mut;
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.mut;
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.fillText('TARGET', tumX, tumY + 3);
      drawArrow(ctx, rxX + 44, rxY, tumX - 33, tumY, PALETTE.rx, 2);

      // Bottom comparison cards: Autologous Factory vs In Vivo tLNP
      drawRoundedBox(ctx, 20, 206, 358, 152, 10, PALETTE.plate, PALETTE.hairline, 1.4);
      ctx.fillStyle = PALETTE.mut;
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('CLASSIC AUTOLOGOUS EX VIVO CAR-T', 36, 230);
      ctx.fillStyle = PALETTE.inkSec;
      ctx.font = '500 10.5px "Inter", sans-serif';
      ctx.fillText('• Leukapheresis → viral vector → 3–4 wk GMP factory', 36, 256);
      ctx.fillText('• Requires toxic fludarabine/cyclophosphamide chemo', 36, 278);
      ctx.fillText('• Permanent genomic integration (secondary risk)', 36, 300);
      ctx.fillText('• High cost & delayed access for rapidly progressing disease', 36, 322);

      drawRoundedBox(ctx, 398, 206, 362, 152, 10, PALETTE.rxSoft, PALETTE.rxMid, 1.5);
      ctx.fillStyle = PALETTE.rx;
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillText('IN VIVO CD8-tLNP mRNA CAR-T (SCIENCE 2025)', 414, 230);
      ctx.fillStyle = PALETTE.ink;
      ctx.font = '500 10.5px "Inter", sans-serif';
      ctx.fillText('• Direct off-the-shelf IV infusion — zero custom factory', 414, 256);
      ctx.fillText('• Spares host marrow: zero lymphodepletion needed', 414, 278);
      ctx.fillText('• Transient mRNA CAR (titratable, repeat-dosable)', 414, 300);
      ctx.fillText('• Trade-off: non-permanent persistence vs integrating CAR', 414, 322);
    }
  }

  function tick(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    t += dt;

    ctx.clearRect(0, 0, SIM_W, SIM_H);

    if (mode === 'allo_invivo') {
      drawAlloOrInVivo();
      rafId = requestAnimationFrame(tick);
      return;
    }

    // Background Split: Left = Healthy Normal Organ (0..320), Right = Immunosuppressive TME (320..780)
    ctx.fillStyle = '#F7FAFF';
    ctx.fillRect(0, 0, 320, SIM_H);
    ctx.fillStyle = tgfbOn && mode !== 'armored' ? '#FFFBF0' : '#FAF9F6';
    ctx.fillRect(320, 0, SIM_W - 320, SIM_H);

    // Dividing tissue boundary
    ctx.strokeStyle = PALETTE.hairline;
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(320, 0);
    ctx.lineTo(320, SIM_H);
    ctx.stroke();
    ctx.setLineDash([]);

    // Zone labels
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = PALETTE.wt;
    ctx.fillText('HEALTHY NORMAL ORGAN (ON-TARGET SAFETY CHECK)', 16, 22);
    ctx.fillStyle = PALETTE.mut;
    ctx.fillText('SOLID TUMOR MICROENVIRONMENT (TME)', 338, 22);

    // Coordinates of Healthy Cell (left) and Tumor Cell (right)
    const hx = 148, hy = 205, hr = 52;
    const tx = 612, ty = 205, tr = 56;

    // Floating TGF-beta molecules in TME
    if (tgfbOn) {
      for (const p of tgfbParticles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x < 336 || p.x > SIM_W - 18) p.vx *= -1;
        if (p.y < 38 || p.y > SIM_H - 22) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = mode === 'armored' ? 'rgba(15, 118, 110, 0.25)' : 'rgba(180, 83, 9, 0.38)';
        ctx.fill();
        ctx.fillStyle = mode === 'armored' ? PALETTE.rx : PALETTE.brake;
        ctx.font = '700 6.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('β', p.x, p.y + 2.2);
      }
    }

    // Determine engagement dynamics per architecture
    const cycle = (t * 0.35) % 2; // 0..1 engages healthy organ; 1..2 engages tumor
    const onHealthy = cycle < 1;
    const phase = cycle % 1;

    // CAR-T position smoothly patrols between healthy organ and tumor
    const homeX = 365, homeY = 205;
    let carX = homeX;
    let carY = homeY;
    if (onHealthy) {
      const reach = Math.sin(phase * Math.PI);
      carX = homeX - reach * (homeX - (hx + hr + 34));
      carY = homeY + Math.sin(t * 2) * 5;
    } else {
      const reach = Math.sin(phase * Math.PI);
      carX = homeX + reach * ((tx - tr - 34) - homeX);
      carY = homeY + Math.cos(t * 2) * 5;
    }

    const engagedHealthy = onHealthy && phase > 0.22 && phase < 0.78;
    const engagedTumor = !onHealthy && phase > 0.22 && phase < 0.78;

    // Logic evaluation
    let killsHealthy = false;
    let killsTumor = false;
    let tumorStatusTag = '';
    let healthyStatusTag = '';

    if (mode === 'gen2') {
      killsHealthy = engagedHealthy;
      const damp = (tgfbOn ? 0.45 : 1.0) * (pdl1On ? 0.35 : 1.0) * (costim === 'cd28' ? Math.max(0.35, carEnergy) : 0.85);
      killsTumor = engagedTumor && damp > 0.4;
      if (engagedTumor && !killsTumor) tumorStatusTag = pdl1On ? 'STALLED BY PD-L1' : 'STALLED BY TGF-β';
      else if (killsTumor) tumorStatusTag = 'PARTIAL LYSIS';
      if (engagedHealthy) healthyStatusTag = 'ON-TARGET TOXICITY!';
      if (engagedTumor) carEnergy = Math.max(0.25, carEnergy - (costim === 'cd28' ? 0.22 : 0.06) * dt);
    } else if (mode === 'armored') {
      killsHealthy = engagedHealthy;
      killsTumor = engagedTumor;
      if (engagedTumor) tumorStatusTag = pdl1On ? 'PD-L1 → CD28 GAS! LYSIS' : 'ARMORED LYSIS';
      if (engagedHealthy) healthyStatusTag = 'SHARED Ag A RISK!';
      // IL-18 recruitment ripples
      il18Timer += dt;
      if (il18Timer > 0.75) {
        il18Timer = 0;
        il18Waves.push({ x: carX, y: carY, r: 12, alpha: 0.75 });
      }
    } else if (mode === 'and_gate') {
      killsHealthy = false;
      if (engagedHealthy) healthyStatusTag = 'A+ ONLY (NO Ag B) → SPARED';
      if (engagedTumor) {
        synNotchPrimed = Math.min(1, synNotchPrimed + dt * 1.4);
        killsTumor = synNotchPrimed > 0.45;
        tumorStatusTag = killsTumor ? 'A+ AND B+ → LYSIS!' : 'SYNNOTCH PRIMING CAR...';
      } else {
        synNotchPrimed = Math.max(0, synNotchPrimed - dt * 0.4);
      }
    } else if (mode === 'not_gate') {
      killsHealthy = false;
      killsTumor = engagedTumor;
      if (engagedHealthy) healthyStatusTag = 'HLA-A*02 + LIR-1 → VETOED!';
      if (engagedTumor) tumorStatusTag = 'HLA-A*02 LOST (LOH) → LYSIS!';
    }

    if (killsHealthy) healthyHp = Math.max(0.22, healthyHp - 0.22 * dt);
    else healthyHp = Math.min(1.0, healthyHp + 0.12 * dt);

    if (killsTumor) tumorHp = Math.max(0.15, tumorHp - 0.34 * dt);
    else tumorHp = Math.min(1.0, tumorHp + 0.08 * dt);

    // Draw IL-18 ripples & endogenous bystander CD8+ cells in Armored mode
    if (mode === 'armored') {
      for (let i = il18Waves.length - 1; i >= 0; i--) {
        const w = il18Waves[i];
        w.r += 54 * dt;
        w.alpha -= 0.45 * dt;
        if (w.alpha <= 0) {
          il18Waves.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(15, 118, 110, ${w.alpha})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      // Recruited endogenous host CD8+ T-cells drawn in TME
      for (let k = 0; k < 3; k++) {
        const bx = 468 + Math.cos(t * 1.2 + k * 2.1) * 32;
        const by = 84 + k * 116 + Math.sin(t * 1.4 + k) * 14;
        ctx.beginPath();
        ctx.arc(bx, by, 13, 0, Math.PI * 2);
        ctx.fillStyle = PALETTE.wtSoft;
        ctx.strokeStyle = PALETTE.wt;
        ctx.lineWidth = 1.6;
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = PALETTE.wt;
        ctx.font = '700 7px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Host CD8', bx, by + 2.5);
      }
      drawBadge(ctx, 488, 50, 'IL-18 Recruits Host T-Cells', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);
    }

    // ---- Draw Healthy Normal Organ Cell (Left) ----
    ctx.save();
    ctx.beginPath();
    ctx.arc(hx, hy, hr, 0, Math.PI * 2);
    ctx.fillStyle = killsHealthy ? '#FEE2E2' : PALETTE.wtSoft;
    ctx.strokeStyle = killsHealthy ? PALETTE.mut : PALETTE.wt;
    ctx.lineWidth = killsHealthy ? 2.8 : 2.2;
    ctx.fill();
    ctx.stroke();

    // Nucleus
    ctx.beginPath();
    ctx.arc(hx - 6, hy + 4, 20, 0, Math.PI * 2);
    ctx.fillStyle = killsHealthy ? PALETTE.mutMid : PALETTE.wtMid;
    ctx.fill();

    // Healthy antigen markers on right edge
    // Shared Antigen A (blue square)
    ctx.fillStyle = PALETTE.wt;
    ctx.fillRect(hx + hr - 2, hy - 20, 10, 10);
    ctx.font = '700 8px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('Ag A', hx + hr + 11, hy - 12);

    // HLA-A*02 badge (retained on healthy tissue!)
    if (mode === 'not_gate') {
      ctx.fillStyle = PALETTE.rx;
      ctx.beginPath();
      ctx.arc(hx + hr + 4, hy + 16, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText('HLA-A*02+', hx + hr + 13, hy + 19);
    } else if (mode === 'and_gate') {
      ctx.fillStyle = PALETTE.inkMuted;
      ctx.fillText('Ag B: ABSENT', hx + hr + 11, hy + 16);
    }

    ctx.fillStyle = killsHealthy ? PALETTE.mut : PALETTE.wt;
    ctx.font = '700 9.5px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Healthy Organ Cell', hx, hy - hr - 16);

    // Healthy integrity bar
    ctx.fillStyle = PALETTE.hairline;
    ctx.fillRect(hx - 40, hy + hr + 14, 80, 6);
    ctx.fillStyle = healthyHp > 0.7 ? PALETTE.wt : PALETTE.mut;
    ctx.fillRect(hx - 40, hy + hr + 14, 80 * healthyHp, 6);
    ctx.fillStyle = PALETTE.inkMuted;
    ctx.font = '600 8px "JetBrains Mono", monospace';
    ctx.fillText(`Integrity ${Math.round(healthyHp * 100)}%`, hx, hy + hr + 32);

    if (healthyStatusTag) {
      drawBadge(
        ctx,
        hx,
        hy - hr - 36,
        healthyStatusTag,
        killsHealthy ? PALETTE.mutSoft : PALETTE.rxSoft,
        killsHealthy ? PALETTE.mut : PALETTE.rx,
        killsHealthy ? PALETTE.mutMid : PALETTE.rxMid
      );
    }
    ctx.restore();

    // ---- Draw Tumor Cell (Right) ----
    ctx.save();
    ctx.beginPath();
    ctx.arc(tx, ty, tr, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.mutSoft;
    ctx.strokeStyle = PALETTE.mut;
    ctx.lineWidth = 2.4;
    ctx.fill();
    ctx.stroke();

    // Irregular malignant nucleus
    ctx.beginPath();
    ctx.ellipse(tx + 5, ty + 4, 24, 19, 0.3, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.mutMid;
    ctx.fill();

    // Tumor surface markers on left edge
    // Antigen A
    ctx.fillStyle = PALETTE.wt;
    ctx.fillRect(tx - tr - 8, ty - 24, 10, 10);
    ctx.font = '700 8px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('Ag A', tx - tr - 12, ty - 16);

    if (mode === 'and_gate') {
      ctx.fillStyle = PALETTE.rx;
      ctx.beginPath();
      ctx.moveTo(tx - tr - 9, ty + 6);
      ctx.lineTo(tx - tr + 1, ty);
      ctx.lineTo(tx - tr + 1, ty + 12);
      ctx.closePath();
      ctx.fill();
      ctx.fillText('Ag B+', tx - tr - 12, ty + 9);
    } else if (mode === 'not_gate') {
      ctx.fillStyle = PALETTE.mut;
      ctx.fillText('HLA-A*02 LOST', tx - tr - 12, ty + 10);
    }

    if (pdl1On) {
      ctx.fillStyle = mode === 'armored' ? PALETTE.rx : PALETTE.mut;
      ctx.beginPath();
      ctx.arc(tx - tr - 3, ty + 26, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText(mode === 'armored' ? 'PD-L1→GAS' : 'PD-L1', tx - tr - 12, ty + 29);
    }

    ctx.fillStyle = PALETTE.mut;
    ctx.font = '700 9.5px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Solid Tumor Cell', tx, ty - tr - 16);

    // Tumor viability bar
    ctx.fillStyle = PALETTE.hairline;
    ctx.fillRect(tx - 40, ty + tr + 14, 80, 6);
    ctx.fillStyle = PALETTE.mut;
    ctx.fillRect(tx - 40, ty + tr + 14, 80 * tumorHp, 6);
    ctx.fillStyle = PALETTE.inkMuted;
    ctx.font = '600 8px "JetBrains Mono", monospace';
    ctx.fillText(`Tumor Viability ${Math.round(tumorHp * 100)}%`, tx, ty + tr + 32);

    if (tumorStatusTag) {
      drawBadge(
        ctx,
        tx,
        ty - tr - 36,
        tumorStatusTag,
        killsTumor ? PALETTE.rxSoft : PALETTE.brakeSoft,
        killsTumor ? PALETTE.rx : PALETTE.brake,
        killsTumor ? PALETTE.rxMid : PALETTE.brakeMid
      );
    }
    ctx.restore();

    // ---- Draw Engineered CAR-T Cell (Center patrolling) ----
    ctx.save();
    const carR = 30;
    const isVetoed = mode === 'not_gate' && engagedHealthy;
    const isStalled = mode === 'gen2' && engagedTumor && !killsTumor;
    const carStroke = isVetoed ? PALETTE.wt : isStalled ? PALETTE.brake : PALETTE.rx;
    const carFill = isVetoed ? PALETTE.wtSoft : isStalled ? PALETTE.brakeSoft : PALETTE.rxSoft;

    ctx.beginPath();
    ctx.arc(carX, carY, carR, 0, Math.PI * 2);
    ctx.fillStyle = carFill;
    ctx.strokeStyle = carStroke;
    ctx.lineWidth = 2.6;
    ctx.fill();
    ctx.stroke();

    // Label inside CAR-T
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    if (mode === 'gen2') {
      ctx.fillText('2nd-Gen', carX, carY - 3);
      ctx.fillStyle = costim === 'cd28' ? PALETTE.mut : PALETTE.wt;
      ctx.fillText(costim === 'cd28' ? 'CD28ζ' : '4-1BBζ', carX, carY + 9);
    } else if (mode === 'armored') {
      ctx.fillText('TRUCK', carX, carY - 5);
      ctx.fillStyle = PALETTE.rx;
      ctx.fillText('IL-18/c-Jun', carX, carY + 7);
    } else if (mode === 'and_gate') {
      ctx.fillText('SynNotch', carX, carY - 5);
      ctx.fillStyle = synNotchPrimed > 0.45 ? PALETTE.rx : PALETTE.inkMuted;
      ctx.fillText(synNotchPrimed > 0.45 ? 'CAR: ON' : 'CAR: OFF', carX, carY + 7);
    } else if (mode === 'not_gate') {
      ctx.fillText('Tmod', carX, carY - 5);
      ctx.fillStyle = isVetoed ? PALETTE.wt : PALETTE.rx;
      ctx.fillText(isVetoed ? 'LIR-1 OFF' : 'CAR+LIR1', carX, carY + 7);
    }

    // Active engagement synapse beam
    if (killsTumor) {
      ctx.beginPath();
      ctx.moveTo(carX + carR, carY);
      ctx.lineTo(tx - tr, ty);
      ctx.strokeStyle = PALETTE.rx;
      ctx.lineWidth = 3;
      ctx.stroke();
      // Perforin/granzyme burst dots
      for (let g = 0; g < 3; g++) {
        const f = ((t * 2.2 + g * 0.33) % 1);
        ctx.beginPath();
        ctx.arc(carX + carR + (tx - tr - carX - carR) * f, carY + Math.sin(g * 3 + t * 8) * 6, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = PALETTE.rx;
        ctx.fill();
      }
    } else if (killsHealthy) {
      ctx.beginPath();
      ctx.moveTo(carX - carR, carY);
      ctx.lineTo(hx + hr, hy);
      ctx.strokeStyle = PALETTE.mut;
      ctx.lineWidth = 3;
      ctx.stroke();
    } else if (isVetoed) {
      // Inhibitory LIR-1 stop shield between healthy cell and CAR-T
      ctx.beginPath();
      ctx.moveTo(carX - carR, carY + 12);
      ctx.lineTo(hx + hr + 4, hy + 16);
      ctx.strokeStyle = PALETTE.wt;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      drawBadge(ctx, (carX - carR + hx + hr) / 2, carY + 34, 'LIR-1 STOP SIGNAL', PALETTE.wtSoft, PALETTE.wt, PALETTE.wtMid);
    }

    // Legend strip along bottom
    drawRoundedBox(ctx, 16, SIM_H - 36, SIM_W - 32, 24, 5, PALETTE.plate, PALETTE.hairline, 1);
    ctx.fillStyle = PALETTE.inkSec;
    ctx.font = '600 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    const legendText =
      mode === 'gen2'
        ? 'ACTIVE MODULES: [scFv → Ag A] + [CD3ζ] + [' + (costim === 'cd28' ? 'CD28' : '4-1BB') + ']   ·   MISSING: TME Armor & Normal-Organ Logic Gate'
        : mode === 'armored'
        ? 'ACTIVE ARMOR: [dnTGFβRII Decoy] + [PD-1:CD28 Switch] + [c-Jun Anti-Exhaustion] + [Secreted IL-18]'
        : mode === 'and_gate'
        ? 'BOOLEAN LOGIC: IF (Ag A → SynNotch TF) AND (Ag B → CAR) THEN KILL   ·   Single-Positive Normal Organ = SAFE'
        : 'BOOLEAN LOGIC: IF (Tumor Ag A) AND NOT (HLA-A*02 → LIR-1 Blocker) THEN KILL   ·   Healthy HLA-A*02+ Organ = SAFE';
    ctx.fillText(legendText, 28, SIM_H - 21);
    ctx.restore();

    rafId = requestAnimationFrame(tick);
  }

  rafId = requestAnimationFrame(tick);

  return {
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
    },
  };
}

// ============================================================================
// 2. FIGURE 5.2 — Next-Gen T-Cell Engager (TCE) & ImmTAC Simulator
// ============================================================================

const TCE_MODES = [
  { id: 'classic', label: '1. Classic CD3 × TAA' },
  { id: 'masked', label: '2. Protease-Masked TRACTr' },
  { id: 'signal2', label: '3. Signal 1 + Signal 2 (CD28)' },
  { id: 'immtac', label: '4. ImmTAC / pMHC TCR-Mimic' },
];

export function mountTceEngineeringLab(container) {
  let mode = 'classic';
  let tractrTarget = 'psma'; // 'psma' (JANX007) | 'egfr' (JANX008)
  let rafId = null;
  let lastTs = performance.now();
  let t = 0;

  const SIM_W = 780;
  const SIM_H = 370;

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 5.2 · NEXT-GEN T-CELL ENGAGER (TCE) &amp; ImmTAC SIMULATOR</div>
          <div class="figure-title">Compare Blood CRS, Protease Unmasking Math, CD28 Signal-2 Proliferation &amp; Intracellular pMHC Recognition</div>
        </div>
      </div>

      <div class="tme-control-groups">
        <div class="tme-group-row ctrl-strip-scroll">
          <span class="tme-group-label">TCE Platform</span>
          ${TCE_MODES.map(
            (m) =>
              `<button type="button" class="ctrl-btn ${m.id === mode ? 'active' : ''}" data-tce-mode="${m.id}">${m.label}</button>`
          ).join('')}
        </div>
        <div class="tme-group-row ctrl-strip-scroll" data-tce="subbar" style="display:none;"></div>
      </div>

      <div class="figure-body">
        <div class="tme-telemetry">
          <div class="telem-box">
            <div class="telem-label">Blood CRS Risk</div>
            <div class="telem-val" data-tce="t-crs">High (Unmasked)</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Normal Organ Safety</div>
            <div class="telem-val" data-tce="t-organ">Target-Dependent</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">T-Cell Durability</div>
            <div class="telem-val" data-tce="t-prolif">Signal-1 Exhaustion</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Target Compartment</div>
            <div class="telem-val" data-tce="t-comp">Surface Only</div>
          </div>
        </div>

        <div class="canvas-stage" style="border:1px solid var(--hairline);">
          <canvas data-tce="canvas" width="780" height="370" aria-label="Interactive T-cell engager and ImmTAC mechanism simulator"></canvas>
        </div>
      </div>

      <div class="figure-caption" data-tce="caption"></div>
    </div>
  `;

  const canvas = container.querySelector('[data-tce="canvas"]');
  const ctx = canvas.getContext('2d');
  const subbarEl = container.querySelector('[data-tce="subbar"]');
  const tCrs = container.querySelector('[data-tce="t-crs"]');
  const tOrgan = container.querySelector('[data-tce="t-organ"]');
  const tProlif = container.querySelector('[data-tce="t-prolif"]');
  const tComp = container.querySelector('[data-tce="t-comp"]');
  const captionEl = container.querySelector('[data-tce="caption"]');

  const ro = bindCanvas(canvas, ctx, SIM_W, SIM_H);

  function renderSubbar() {
    if (mode === 'masked') {
      subbarEl.style.display = 'flex';
      subbarEl.innerHTML = `
        <span class="tme-group-label">Target Hygiene</span>
        <div class="segmented">
          <button type="button" class="ctrl-btn ${tractrTarget === 'psma' ? 'active-rx' : ''}" data-tractr="psma">JANX007 (PSMA · Clean Window)</button>
          <button type="button" class="ctrl-btn ${tractrTarget === 'egfr' ? 'active-mut' : ''}" data-tractr="egfr">JANX008 (EGFR · Skin/GI Leak)</button>
        </div>
      `;
      subbarEl.querySelectorAll('[data-tractr]').forEach((b) => {
        b.addEventListener('click', () => {
          tractrTarget = b.dataset.tractr;
          renderSubbar();
          updateMeta();
        });
      });
    } else {
      subbarEl.style.display = 'none';
      subbarEl.innerHTML = '';
    }
  }

  function updateMeta() {
    if (mode === 'classic') {
      tCrs.textContent = 'High (Step-Up Dosing)';
      tCrs.style.color = PALETTE.mut;
      tOrgan.textContent = 'Clean Ag Required';
      tOrgan.style.color = PALETTE.brake;
      tProlif.textContent = 'Signal-1 Exhaustion';
      tProlif.style.color = PALETTE.brake;
      tComp.textContent = 'Surface TAA (MHC-Free)';
      tComp.style.color = PALETTE.wt;
      captionEl.innerHTML =
        '<strong>Classic CD3 × TAA TCE (tarlatamab DLL3, teclistamab BCMA, blinatumomab CD19):</strong> Completely bypasses MHC-I loss with an off-the-shelf biologic, but exposed CD3 binding causes acute CRS spikes in blood (managed via step-up dosing) and Signal-1-only engagement exhausts T-cells inside solid tumors.';
    } else if (mode === 'masked') {
      if (tractrTarget === 'psma') {
        tCrs.textContent = 'Silenced (~100× Mask)';
        tCrs.style.color = PALETTE.rx;
        tOrgan.textContent = 'Manageable (PSMA)';
        tOrgan.style.color = PALETTE.rx;
        tProlif.textContent = 'Active in TME';
        tProlif.style.color = PALETTE.wt;
        tComp.textContent = 'Protease-Gated Surface';
        tComp.style.color = PALETTE.rx;
        captionEl.innerHTML =
          '<strong>Protease-Masked TRACTr — JANX007 (PSMA, NCT05519449):</strong> A steric peptide mask + albumin half-life extender keeps CD3 silent in blood. Tumor proteases (MMP/uPA) cleave both mask and albumin inside the TME, unleashing cytolysis while any leaked active drug washes out via kidneys in minutes.';
      } else {
        tCrs.textContent = 'Blunted in Blood';
        tCrs.style.color = PALETTE.wt;
        tOrgan.textContent = 'SKIN / GI TOX (Halted)';
        tOrgan.style.color = PALETTE.mut;
        tProlif.textContent = 'Off-Tumor Activation';
        tProlif.style.color = PALETTE.mut;
        tComp.textContent = 'Ubiquitous Epithelial EGFR';
        tComp.style.color = PALETTE.mut;
        captionEl.innerHTML =
          '<strong>Honest Clinical Wall — JANX008 (EGFR, halted April 2026):</strong> Normal skin and GI epithelium express abundant EGFR and non-zero baseline protease activity. Because CD3 kills at picomolar concentrations, even ~1% background unmasking breached the epithelial toxicity cliff—motivating double-masked architectures (JANX014).';
      }
    } else if (mode === 'signal2') {
      tCrs.textContent = 'Zero TGN1412 Storm';
      tCrs.style.color = PALETTE.rx;
      tOrgan.textContent = 'Requires Clean TAA';
      tOrgan.style.color = PALETTE.wt;
      tProlif.textContent = '2× Durable Expansion!';
      tProlif.style.color = PALETTE.rx;
      tComp.textContent = 'Dual Tumor Bridge';
      tComp.style.color = PALETTE.rx;
      captionEl.innerHTML =
        '<strong>Signal 1 + Signal 2 (CD3 × TAA + CD28 × TAA; Skokos, Sci Transl Med 2020; JANX007 + JANX013):</strong> Unlike the 2006 superagonist TGN1412 that triggered systemic cytokine storm in blood, tumor-anchored CD28 bispecifics are inert in solution and deliver Signal 2 exclusively when crosslinked on the tumor—restoring IL-2 production and clonal T-cell proliferation.';
    } else {
      tCrs.textContent = 'Mild / Step-Up (Gr 1–2)';
      tCrs.style.color = PALETTE.wt;
      tOrgan.textContent = 'Ultra-Clean (Intracellular)';
      tOrgan.style.color = PALETTE.rx;
      tProlif.textContent = 'Polyclonal CD3 Recruit';
      tProlif.style.color = PALETTE.rx;
      tComp.textContent = 'Intracellular pMHC (HLA-A*02)';
      tComp.style.color = PALETTE.neo;
      captionEl.innerHTML =
        '<strong>ImmTAC / pMHC Bispecific (tebentafusp gp100 FDA Jan 2022; brenetafusp PRAME Nat Cancer 2026; H2-scDb p53 R175H):</strong> An affinity-enhanced soluble TCR (picomolar affinity) locks onto an intracellular cancer peptide presented on HLA-A*02:01 while recruiting CD3+ killer T-cells—unlocking ~80% of the proteome off the shelf (trade-off: HLA-allele restriction & vulnerability to B2M/MHC-I loss).';
    }
  }

  container.querySelectorAll('[data-tce-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.tceMode;
      container.querySelectorAll('[data-tce-mode]').forEach((b) => b.classList.toggle('active', b.dataset.tceMode === mode));
      renderSubbar();
      updateMeta();
    });
  });

  renderSubbar();
  updateMeta();

  function drawTceMolecule(x, y, masked, hasAlbumin, cleaved) {
    ctx.save();
    ctx.translate(x, y);
    // CD3 arm (left blue) + TAA arm (right teal)
    ctx.fillStyle = PALETTE.wt;
    ctx.beginPath();
    ctx.arc(-8, 0, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.rx;
    ctx.beginPath();
    ctx.arc(8, 0, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-3, 0);
    ctx.lineTo(3, 0);
    ctx.stroke();

    if (masked && !cleaved) {
      // Amber steric mask cap over CD3 arm
      ctx.beginPath();
      ctx.arc(-8, 0, 9.5, Math.PI * 0.4, Math.PI * 1.6);
      ctx.strokeStyle = PALETTE.brake;
      ctx.lineWidth = 2.6;
      ctx.stroke();
    }
    if (hasAlbumin && !cleaved) {
      // Albumin extender sphere above
      ctx.beginPath();
      ctx.arc(0, -14, 7, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.brakeSoft;
      ctx.strokeStyle = PALETTE.brake;
      ctx.lineWidth = 1.4;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.brake;
      ctx.font = '700 6px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Alb', 0, -12);
    }
    ctx.restore();
  }

  function tick(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    t += dt;

    ctx.clearRect(0, 0, SIM_W, SIM_H);

    // Left panel: Bloodstream & Healthy Epithelium (0..335)
    // Right panel: Solid Tumor Microenvironment (335..780)
    ctx.fillStyle = '#FDF7F7';
    ctx.fillRect(0, 0, 335, 190);
    ctx.fillStyle = '#F7FAFF';
    ctx.fillRect(0, 190, 335, SIM_H - 190);
    ctx.fillStyle = PALETTE.paper;
    ctx.fillRect(335, 0, SIM_W - 335, SIM_H);

    // Dividers
    ctx.strokeStyle = PALETTE.hairline;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(335, 0);
    ctx.lineTo(335, SIM_H);
    ctx.moveTo(0, 190);
    ctx.lineTo(335, 190);
    ctx.stroke();

    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = PALETTE.mut;
    ctx.fillText('BLOODSTREAM (SYSTEMIC PK / CRS)', 14, 20);
    ctx.fillStyle = PALETTE.wt;
    ctx.fillText('HEALTHY NORMAL EPITHELIUM (SKIN / GI)', 14, 210);
    ctx.fillStyle = PALETTE.rx;
    ctx.fillText('SOLID TUMOR MICROENVIRONMENT (TME)', 352, 20);

    // ---- BLOODSTREAM ZONE (Top-Left) ----
    const bloodTcx = 92, bloodTcy = 104;
    ctx.beginPath();
    ctx.arc(bloodTcx, bloodTcy, 24, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.wtSoft;
    ctx.strokeStyle = PALETTE.wt;
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE.wt;
    ctx.font = '700 8px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Blood T', bloodTcx, bloodTcy + 3);

    if (mode === 'classic') {
      // Unmasked TCEs bumping blood T-cell -> CRS sparks!
      for (let i = 0; i < 3; i++) {
        const mx = 148 + Math.sin(t * 2.1 + i * 2) * 32;
        const my = 66 + i * 38 + Math.cos(t * 1.9 + i) * 8;
        drawTceMolecule(mx, my, false, false, false);
      }
      const crsPulse = 0.5 + 0.5 * Math.sin(t * 5);
      ctx.beginPath();
      ctx.arc(bloodTcx, bloodTcy, 28 + crsPulse * 14, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(185, 28, 28, ${0.7 * (1 - crsPulse)})`;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      drawBadge(ctx, 224, 152, 'IL-6 / IFN-γ CRS SPIKE!', PALETTE.mutSoft, PALETTE.mut, PALETTE.mutMid);
    } else if (mode === 'masked') {
      for (let i = 0; i < 3; i++) {
        const mx = 162 + Math.sin(t * 1.4 + i * 2.1) * 44;
        const my = 72 + i * 36;
        drawTceMolecule(mx, my, true, true, false);
      }
      drawBadge(ctx, 226, 154, 'MASKED + ALBUMIN: QUIET', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);
    } else if (mode === 'signal2') {
      for (let i = 0; i < 2; i++) {
        const mx = 170 + Math.sin(t * 1.5 + i * 2.4) * 36;
        const my = 80 + i * 44;
        drawTceMolecule(mx, my, false, false, false);
        // Inert CD28 bispecific
        ctx.beginPath();
        ctx.arc(mx + 44, my + 8, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = PALETTE.neoSoft;
        ctx.strokeStyle = PALETTE.neo;
        ctx.lineWidth = 1.6;
        ctx.fill();
        ctx.stroke();
      }
      drawBadge(ctx, 222, 154, 'CD28 INERT IN BLOOD (NO TGN1412)', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);
    } else {
      // ImmTAC in blood
      for (let i = 0; i < 3; i++) {
        const mx = 165 + Math.sin(t * 1.5 + i * 2) * 42;
        const my = 70 + i * 36;
        drawRoundedBox(ctx, mx - 12, my - 5, 24, 10, 4, PALETTE.neoSoft, PALETTE.neo, 1.4);
      }
      drawBadge(ctx, 226, 154, 'SOLUBLE TCR · LOW CRS', PALETTE.wtSoft, PALETTE.wt, PALETTE.wtMid);
    }

    // ---- HEALTHY EPITHELIUM ZONE (Bottom-Left) ----
    const epiCells = [74, 166, 258];
    const egfrLeak = mode === 'masked' && tractrTarget === 'egfr';
    for (const ex of epiCells) {
      drawRoundedBox(
        ctx,
        ex - 36,
        252,
        72,
        56,
        10,
        egfrLeak ? '#FEE2E2' : PALETTE.wtSoft,
        egfrLeak ? PALETTE.mut : PALETTE.wt,
        egfrLeak ? 2.2 : 1.6
      );
      ctx.fillStyle = egfrLeak ? PALETTE.mut : PALETTE.wt;
      ctx.font = '700 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(egfrLeak ? 'EGFR+++' : 'Healthy', ex, 280);
      ctx.font = '600 7px "JetBrains Mono", monospace';
      ctx.fillText(egfrLeak ? 'Skin / Gut' : 'Normal Cell', ex, 294);
    }
    if (egfrLeak) {
      // Show ~1% leaked unmasked TCE attacking skin/GI!
      const lx = 166 + Math.sin(t * 3) * 48;
      drawTceMolecule(lx, 240, false, false, true);
      drawBadge(ctx, 168, 334, '~1% PROTEASE LEAK × HIGH EGFR = SKIN/GI TOX!', PALETTE.mutSoft, PALETTE.mut, PALETTE.mutMid);
    } else if (mode === 'immtac') {
      drawBadge(ctx, 168, 334, 'NO PRAME / p53-R175H PEPTIDE → SPARED', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);
    } else {
      drawBadge(ctx, 168, 334, 'LOW / ABSENT TARGET → EPITHELIUM SPARED', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);
    }

    // ---- SOLID TUMOR MICROENVIRONMENT (Right Panel) ----
    const tumX = 635, tumY = 186, tumR = 72;
    ctx.beginPath();
    ctx.arc(tumX, tumY, tumR, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.mutSoft;
    ctx.strokeStyle = PALETTE.mut;
    ctx.lineWidth = 2.4;
    ctx.fill();
    ctx.stroke();

    // Nucleus inside tumor cell
    ctx.beginPath();
    ctx.arc(tumX + 14, tumY + 6, 30, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.mutMid;
    ctx.fill();

    if (mode === 'immtac') {
      // Show Intracellular protein -> Proteasome -> ER -> HLA-A*02:01 peptide presentation!
      ctx.fillStyle = PALETTE.mut;
      ctx.font = '700 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Intracellular', tumX + 14, tumY - 4);
      ctx.fillText('PRAME / p53*', tumX + 14, tumY + 8);
      ctx.fillText('→ Proteasome', tumX + 14, tumY + 20);

      // Peptide moving from nucleus to HLA-A*02 cradle on left membrane
      const pFrac = (t * 0.55) % 1;
      const px = tumX - 10 - pFrac * 52;
      const py = tumY + Math.sin(pFrac * Math.PI) * -12;
      ctx.beginPath();
      ctx.arc(px, py, 4, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.neo;
      ctx.fill();

      // HLA-A*02 cradle on tumor membrane
      ctx.fillStyle = PALETTE.wt;
      ctx.fillRect(tumX - tumR - 10, tumY - 12, 12, 24);
      ctx.fillStyle = PALETTE.neo;
      ctx.fillRect(tumX - tumR - 12, tumY - 5, 6, 10);
      drawBadge(ctx, tumX - tumR - 4, tumY - 34, 'pMHC (HLA-A*02:01)', PALETTE.neoSoft, PALETTE.neo, PALETTE.neoMid);
    } else {
      ctx.fillStyle = PALETTE.mut;
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('SOLID TUMOR', tumX + 14, tumY + 3);
      ctx.fillText('CELL', tumX + 14, tumY + 16);

      // Surface TAA receptor(s)
      ctx.fillStyle = PALETTE.rx;
      ctx.fillRect(tumX - tumR - 8, tumY - 22, 10, 12);
      ctx.fillRect(tumX - tumR - 8, tumY + 10, 10, 12);
      ctx.font = '700 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      const taaLbl = mode === 'masked' ? (tractrTarget === 'psma' ? 'PSMA' : 'EGFR') : 'TAA';
      ctx.fillText(taaLbl, tumX - tumR - 12, tumY - 13);
    }

    // Infiltrating T-cell(s) on left side of TME
    const tceX = 435, tceY = 186;
    const exhausted = mode === 'classic' && Math.sin(t * 1.1) > 0.2;

    // Main CD8+ T-cell
    ctx.beginPath();
    ctx.arc(tceX, tceY, 32, 0, Math.PI * 2);
    ctx.fillStyle = exhausted ? PALETTE.brakeSoft : PALETTE.wtSoft;
    ctx.strokeStyle = exhausted ? PALETTE.brake : PALETTE.wt;
    ctx.lineWidth = 2.4;
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = exhausted ? PALETTE.brake : PALETTE.wt;
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('CD8+ T', tceX, tceY - 3);
    ctx.fillText(exhausted ? 'EXHAUSTED' : 'ACTIVE', tceX, tceY + 9);

    // CD3 receptor + CD28 receptor on T-cell right edge
    ctx.fillStyle = PALETTE.wt;
    ctx.fillRect(tceX + 30, tceY - 20, 8, 10);
    if (mode === 'signal2') {
      ctx.fillStyle = PALETTE.neo;
      ctx.fillRect(tceX + 30, tceY + 10, 8, 10);
    }

    // Bridge graphics between T-cell and Tumor
    const midX = (tceX + 36 + tumX - tumR - 10) / 2;
    if (mode === 'classic') {
      ctx.strokeStyle = exhausted ? PALETTE.brake : PALETTE.rx;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(tceX + 38, tceY - 15);
      ctx.lineTo(tumX - tumR - 8, tumY - 16);
      ctx.stroke();
      drawTceMolecule(midX, tceY - 16, false, false, false);
      drawBadge(
        ctx,
        midX,
        tceY + 30,
        exhausted ? 'SIGNAL 1 ONLY → ANERGY' : 'CD3 × TAA BRIDGE (SIGNAL 1)',
        exhausted ? PALETTE.brakeSoft : PALETTE.wtSoft,
        exhausted ? PALETTE.brake : PALETTE.wt,
        exhausted ? PALETTE.brakeMid : PALETTE.wtMid
      );
    } else if (mode === 'masked') {
      // Protease scissors cleaving mask above bridge
      const cutX = midX;
      const cutY = 92;
      drawTceMolecule(cutX - 42, cutY, true, true, false);
      drawArrow(ctx, cutX - 18, cutY, cutX + 18, cutY, PALETTE.brake, 1.8);
      drawBadge(ctx, cutX, cutY - 24, 'TME PROTEASES (MMP / uPA) CLEAVE MASK', PALETTE.brakeSoft, PALETTE.brake, PALETTE.brakeMid);
      drawTceMolecule(cutX + 42, cutY, true, true, true);
      drawArrow(ctx, cutX + 42, cutY + 14, midX, tceY - 30, PALETTE.rx, 1.8, true);

      // Active cleaved bridge
      ctx.strokeStyle = PALETTE.rx;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(tceX + 38, tceY - 15);
      ctx.lineTo(tumX - tumR - 8, tumY - 16);
      ctx.stroke();
      drawTceMolecule(midX, tceY - 16, true, true, true);
      drawBadge(ctx, midX, tceY + 34, 'ACTIVE UNMASKED BRIDGE', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);
    } else if (mode === 'signal2') {
      // Signal 1 bridge (top)
      ctx.strokeStyle = PALETTE.rx;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(tceX + 38, tceY - 15);
      ctx.lineTo(tumX - tumR - 8, tumY - 16);
      ctx.stroke();
      drawTceMolecule(midX, tceY - 16, false, false, false);
      drawBadge(ctx, midX, tceY - 40, 'SIGNAL 1: CD3 × TAA', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);

      // Signal 2 bridge (bottom)
      ctx.strokeStyle = PALETTE.neo;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(tceX + 38, tceY + 15);
      ctx.lineTo(tumX - tumR - 8, tumY + 16);
      ctx.stroke();
      drawBadge(ctx, midX, tceY + 42, 'SIGNAL 2: CD28 × TAA', PALETTE.neoSoft, PALETTE.neo, PALETTE.neoMid);

      // Animated proliferating daughter T-cells spawning cleanly!
      for (let d = 0; d < 2; d++) {
        const sp = ((t * 0.45 + d * 0.5) % 1);
        const dx = tceX - 18 - sp * 46;
        const dy = tceY + (d === 0 ? -1 : 1) * (36 + sp * 44);
        ctx.globalAlpha = 1 - sp * 0.45;
        ctx.beginPath();
        ctx.arc(dx, dy, 16, 0, Math.PI * 2);
        ctx.fillStyle = PALETTE.rxSoft;
        ctx.strokeStyle = PALETTE.rx;
        ctx.lineWidth = 1.8;
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = PALETTE.rx;
        ctx.font = '700 7px "JetBrains Mono", monospace';
        ctx.fillText('2× T', dx, dy + 2.5);
        ctx.globalAlpha = 1;
      }
      drawBadge(ctx, 435, 326, 'IL-2 + Bcl-xL SURVIVAL & PROLIFERATION', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);
    } else {
      // ImmTAC soluble TCR-CD3 bridge docking directly into pMHC
      ctx.strokeStyle = PALETTE.neo;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(tceX + 38, tceY);
      ctx.lineTo(tumX - tumR - 12, tumY);
      ctx.stroke();
      drawRoundedBox(ctx, midX - 28, tceY - 10, 56, 20, 6, PALETTE.neoSoft, PALETTE.neo, 1.8);
      ctx.fillStyle = PALETTE.neo;
      ctx.font = '700 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('ImmTAC', midX, tceY + 3);
      drawBadge(ctx, midX, tceY + 34, 'PICOMOLAR TCR × CD3', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);
      drawBadge(ctx, 560, 326, 'OFF-THE-SHELF INTRACELLULAR KILLING', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);
    }

    rafId = requestAnimationFrame(tick);
  }

  rafId = requestAnimationFrame(tick);

  return {
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
    },
  };
}

// ============================================================================
// 3. FIGURE 5.3 — Frontier Modalities Animation Studio (6 Interactive Tabs)
// ============================================================================

const STUDIO_TABS = [
  { id: 'degraders', short: '1. LYTAC / AbTAC' },
  { id: 'mrna_sort', short: '2. mRNA & SORT LNPs' },
  { id: 'viruses', short: '3. Oncolytic Viruses' },
  { id: 'dual_adc', short: '4. Dual ADC & ISAC' },
  { id: 'epigenetics', short: '5. Epigenetics' },
  { id: 'radiopharma', short: '6. Ac-225 vs Lu-177' },
];

export function mountFrontierModalitiesStudio(container) {
  let tab = 'degraders';
  let subMode = 'a'; // 'a' | 'b' per-tab toggle
  let rafId = null;
  let lastTs = performance.now();
  let t = 0;

  const SIM_W = 780;
  const SIM_H = 370;

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 5.3 · FRONTIER MODALITIES ANIMATION STUDIO (6 PLATFORMS)</div>
          <div class="figure-title">Extracellular Degraders, SORT LNPs, Oncolytic Viruses, Dual-Payload ADCs, Epigenetics &amp; Alpha-Therapy</div>
        </div>
      </div>

      <div class="tme-control-groups">
        <div class="tme-group-row ctrl-strip-scroll">
          <span class="tme-group-label">Modality Tab</span>
          ${STUDIO_TABS.map(
            (s) =>
              `<button type="button" class="ctrl-btn ${s.id === tab ? 'active' : ''}" data-fs-tab="${s.id}">${s.short}</button>`
          ).join('')}
        </div>
        <div class="tme-group-row ctrl-strip-scroll" data-fs="subbar"></div>
      </div>

      <div class="figure-body">
        <div class="tme-telemetry">
          <div class="telem-box">
            <div class="telem-label" data-fs="l1">Compartment</div>
            <div class="telem-val" data-fs="v1">—</div>
          </div>
          <div class="telem-box">
            <div class="telem-label" data-fs="l2">Mechanism</div>
            <div class="telem-val" data-fs="v2">—</div>
          </div>
          <div class="telem-box">
            <div class="telem-label" data-fs="l3">Clinical Benchmark</div>
            <div class="telem-val" data-fs="v3">—</div>
          </div>
          <div class="telem-box">
            <div class="telem-label" data-fs="l4">Key Engineering Wall</div>
            <div class="telem-val" data-fs="v4">—</div>
          </div>
        </div>

        <div class="canvas-stage" style="border:1px solid var(--hairline);">
          <canvas data-fs="canvas" width="780" height="370" aria-label="Interactive frontier oncology modalities animation studio"></canvas>
        </div>
      </div>

      <div class="figure-caption" data-fs="caption"></div>
    </div>
  `;

  const canvas = container.querySelector('[data-fs="canvas"]');
  const ctx = canvas.getContext('2d');
  const subbarEl = container.querySelector('[data-fs="subbar"]');
  const l1 = container.querySelector('[data-fs="l1"]');
  const v1 = container.querySelector('[data-fs="v1"]');
  const l2 = container.querySelector('[data-fs="l2"]');
  const v2 = container.querySelector('[data-fs="v2"]');
  const l3 = container.querySelector('[data-fs="l3"]');
  const v3 = container.querySelector('[data-fs="v3"]');
  const l4 = container.querySelector('[data-fs="l4"]');
  const v4 = container.querySelector('[data-fs="v4"]');
  const captionEl = container.querySelector('[data-fs="caption"]');

  const ro = bindCanvas(canvas, ctx, SIM_W, SIM_H);

  const SUB_LABELS = {
    degraders: ['LYTAC / AbTAC / KineTAC (Lysosome)', 'Compare: Intracellular PROTAC (Proteasome)'],
    mrna_sort: ['Standard LNP (ApoE → Liver + 1–2% Escape)', 'SORT LNP (Lung / Spleen) + Neoantigen mRNA'],
    viruses: ['Local Intratumoral / Intravesical (T-VEC / CG0070)', 'Systemic IV Wall (Antibodies & Kupffer Cells)'],
    dual_adc: ['Dual-Payload ADC (KH815: TOP1i + RNA Pol II / ATRi)', '1st-Gen ISAC Wall (BDC-1001 TLR7/8 FcγR Tox)'],
    epigenetics: ['Menin–MLL (Revumenib Differentiation)', 'EZH2i (MHC-I Unlock) & SMARCA2 Degrader'],
    radiopharma: ['Ac-225 α-Particle (~60 µm · mAb vs Ligand)', 'Lu-177 β-Electron (~2 mm Crossfire · Pluvicto)'],
  };

  function renderSubbar() {
    const [la, lb] = SUB_LABELS[tab];
    subbarEl.innerHTML = `
      <span class="tme-group-label">View Mode</span>
      <div class="segmented">
        <button type="button" class="ctrl-btn ${subMode === 'a' ? 'active-rx' : ''}" data-fs-sub="a">${la}</button>
        <button type="button" class="ctrl-btn ${subMode === 'b' ? 'active-wt' : ''}" data-fs-sub="b">${lb}</button>
      </div>
    `;
    subbarEl.querySelectorAll('[data-fs-sub]').forEach((b) => {
      b.addEventListener('click', () => {
        subMode = b.dataset.fsSub;
        renderSubbar();
        updateMeta();
      });
    });
  }

  function setTelemetry(items) {
    [l1, l2, l3, l4].forEach((el, i) => (el.textContent = items[i].l));
    [v1, v2, v3, v4].forEach((el, i) => {
      el.textContent = items[i].v;
      el.style.color = items[i].c || PALETTE.ink;
    });
  }

  function updateMeta() {
    if (tab === 'degraders') {
      if (subMode === 'a') {
        setTelemetry([
          { l: 'Target Space', v: 'Surface & Secreted', c: PALETTE.rx },
          { l: 'Disposal Engine', v: 'Lysosome (CI-M6PR/ASGPR)', c: PALETTE.wt },
          { l: 'Platforms', v: 'LYTAC · AbTAC · KineTAC', c: PALETTE.neo },
          { l: 'Bottleneck', v: 'Shuttler Organ Overlap', c: PALETTE.brake },
        ]);
        captionEl.innerHTML =
          '<strong>Extracellular Degraders (LYTAC / AbTAC / KineTAC):</strong> Bridges cell-surface or secreted targets (PD-L1, EGFR) to lysosome-shuttling receptors (<code>CI-M6PR</code>, liver-specific <code>ASGPR</code>, transmembrane E3 <code>RNF43</code>, or <code>CXCR7</code>) so endocytosis drags the target into the acidic lysosome trash compactor while the receptor recycles (Banik, Nature 2020; Cotton, JACS 2021; Pance, Nat Biotechnol 2023).';
      } else {
        setTelemetry([
          { l: 'Target Space', v: 'Intracellular Only', c: PALETTE.wt },
          { l: 'Disposal Engine', v: '26S Proteasome (CRBN/VHL)', c: PALETTE.rx },
          { l: 'Advantage', v: 'Oral Catalytic Destruction', c: PALETTE.rx },
          { l: 'Blind Spot', v: '~40% Extracellular Proteome', c: PALETTE.mut },
        ]);
        captionEl.innerHTML =
          '<strong>Why Extracellular Degraders Were Needed:</strong> Intracellular small-molecule PROTACs excel at tagging cytosolic/nuclear proteins with ubiquitin for the 26S proteasome, but cannot degrade secreted cytokines or extracellular receptor ectodomains lacking cytoplasmic E3-accessible lysines.';
      }
    } else if (tab === 'mrna_sort') {
      if (subMode === 'a') {
        setTelemetry([
          { l: 'Endosomal Escape', v: '~1%–2% ONLY!', c: PALETTE.mut },
          { l: 'Default Organ', v: '>80% Liver (ApoE-LDLR)', c: PALETTE.brake },
          { l: 'Key Landmark', v: 'Gilleron (Nat Biotech 2013)', c: PALETTE.wt },
          { l: 'Core Bottleneck', v: 'Lysosomal Destruction', c: PALETTE.mut },
        ]);
        captionEl.innerHTML =
          '<strong>The Two Physical Walls of LNP Delivery:</strong> Once endocytosed, ~98%–99% of LNP mRNA/siRNA cargo is degraded in lysosomes or exocytosed—only ~1%–2% escapes into the cytoplasm via ionizable-lipid membrane disruption (Gilleron, Nat Biotechnol 2013). Meanwhile, serum ApoE coats standard LNPs and funnels them straight to liver LDLR (Akinc, Mol Ther 2010).';
      } else {
        setTelemetry([
          { l: 'SORT Tuning', v: 'Lung (+DOTAP) / Spleen (-18PA)', c: PALETTE.rx },
          { l: 'Neoantigen Vaccine', v: 'mRNA-4157 (34 Neoantigens)', c: PALETTE.wt },
          { l: 'KEYNOTE-942', v: '79% vs 62% 18m RFS (HR 0.56)', c: PALETTE.rx },
          { l: 'Core Bottleneck', v: 'Custom Turnaround & T-Cell Priming', c: PALETTE.brake },
        ]);
        captionEl.innerHTML =
          '<strong>SORT LNPs & Personalized Neoantigen mRNA:</strong> Adding a fifth permanently charged SORT lipid rewrites the serum protein corona to steer mRNA cleanly to lung or spleen (Cheng, Nat Nanotechnol 2020). Clinically, personalized neoantigen mRNA-4157 (intismeran autogene) + pembrolizumab cut melanoma recurrence risk by 44% in KEYNOTE-942 (Weber, Lancet 2024; NCT03897881).';
      }
    } else if (tab === 'viruses') {
      if (subMode === 'a') {
        setTelemetry([
          { l: 'Selectivity', v: 'RB1 / IFN-Defective Tumors', c: PALETTE.rx },
          { l: 'T-VEC (OPTiM)', v: 'FDA Oct 2015 · 16.3% DRR', c: PALETTE.wt },
          { l: 'Cretostimogene', v: '75% CR · 0% Gr3–4 (BOND-003)', c: PALETTE.rx },
          { l: 'Immune Bonus', v: 'GM-CSF + Immunogenic Burst', c: PALETTE.neo },
        ]);
        captionEl.innerHTML =
          '<strong>Local Oncolytic Virotherapy (T-VEC HSV-1 & Cretostimogene CG0070):</strong> Healthy cells sense viral DNA via IFN/RB1 pathways and abort infection; RB1/IFN-defective cancer cells burst with progeny virus and secrete GM-CSF to summon dendritic cells. In Phase 3 BOND-003 Cohort C, intravesical cretostimogene achieved 75% CR in BCG-unresponsive bladder CIS with zero Grade 3–4 TRAEs (Tyson, Lancet Oncol 2026).';
      } else {
        setTelemetry([
          { l: 'Delivery Route', v: 'Systemic Intravenous (IV)', c: PALETTE.mut },
          { l: 'Blood Neutralization', v: 'Pre-Existing IgG + Complement', c: PALETTE.mut },
          { l: 'Organ Sink', v: 'Liver Kupffer Macrophages', c: PALETTE.brake },
          { l: 'Clinical Lesson', v: 'Local Delivery Wins Today', c: PALETTE.wt },
        ]);
        captionEl.innerHTML =
          '<strong>Why Systemic IV Oncolytic Viruses Struggle:</strong> Infusing naked viruses into blood exposes them to neutralizing antibodies, complement lysis, and rapid sequestration by liver Kupffer macrophages before meaningful titers reach distant solid metastases—motivating polymer cloaking, carrier cells, or local/regional delivery.';
      }
    } else if (tab === 'dual_adc') {
      if (subMode === 'a') {
        setTelemetry([
          { l: 'Dual Warheads', v: 'TOP1i + RNA Pol II / ATRi', c: PALETTE.rx },
          { l: 'Target Problem', v: 'Single-Payload TOP1i Resistance', c: PALETTE.mut },
          { l: 'First-in-Human', v: 'KH815 (TROP2 · NCT06885645)', c: PALETTE.wt },
          { l: 'Chemistry Wall', v: 'Hydrophobicity, DAR & ILD', c: PALETTE.brake },
        ]);
        captionEl.innerHTML =
          '<strong>Dual-Payload ADCs (Yamazaki, Nat Commun 2021; KH815 NCT06885645):</strong> Conjugating two orthogonal cytotoxic payloads onto one antibody kills both TOP1i-sensitive and TOP1i-resistant subclones simultaneously—breaking the single-payload TOP1i cross-resistance trap while requiring hydrophilic linkers to prevent aggregation and lung ILD.';
      } else {
        setTelemetry([
          { l: 'ISAC Payload', v: 'TLR7/8 or STING Agonist', c: PALETTE.neo },
          { l: '1st-Gen Reality', v: 'BDC-1001 Terminated', c: PALETTE.mut },
          { l: 'Toxicity Driver', v: 'FcγR Myeloid Cytokine Storm', c: PALETTE.mut },
          { l: 'Next-Gen Fix', v: 'Fc-Silencing / Masked Linkers', c: PALETTE.wt },
        ]);
        captionEl.innerHTML =
          '<strong>1st-Gen ISAC Lesson (BDC-1001, NCT04278144 terminated; Fu, JITC 2025):</strong> Swapping chemo for innate TLR7/8 agonists aimed to turn tumor macrophages into antigen-presenting killers, but FcγR-mediated uptake on peripheral blood monocytes and systemic cytokine spikes narrowed the therapeutic window.';
      }
    } else if (tab === 'epigenetics') {
      if (subMode === 'a') {
        setTelemetry([
          { l: 'Drug & Approval', v: 'Revumenib (FDA Nov 2024)', c: PALETTE.rx },
          { l: 'AUGMENT-101', v: '63.2% ORR · 22.8% CR+CRh', c: PALETTE.rx },
          { l: 'Mechanism', v: 'Menin Eviction → Differentiation', c: PALETTE.wt },
          { l: 'On-Target Risk', v: 'Diff. Syndrome (16% Gr ≥3)', c: PALETTE.brake },
        ]);
        captionEl.innerHTML =
          '<strong>Menin–KMT2A Blockade (Revumenib; Issa, JCO 2025; FDA Nov 15, 2024):</strong> Displacing Menin from KMT2A-rearranged chromatin shuts off HOXA/MEIS1 stemness genes and forces arrested leukemic blasts to differentiate into mature myeloid cells—requiring vigilant monitoring for differentiation syndrome and QTc prolongation.';
      } else {
        setTelemetry([
          { l: 'EZH2 / PRC2', v: 'Tazemetostat (FDA 2020)', c: PALETTE.wt },
          { l: 'IO Unlock', v: 'Erases H3K27me3 → MHC-I ON', c: PALETTE.rx },
          { l: 'SWI/SNF', v: 'SMARCA2 Degrader (PRT3789)', c: PALETTE.neo },
          { l: 'Key Biology', v: 'Synthetic Lethality in SMARCA4-Mut', c: PALETTE.rx },
        ]);
        captionEl.innerHTML =
          '<strong>Chromatin Reprogramming & Synthetic Lethality:</strong> Blocking PRC2/EZH2 strips repressive H3K27me3 marks off MHC Class I genes so invisible neuroendocrine/SCLC tumors regain T-cell visibility (Burr, Cancer Cell 2019), while SMARCA2 degraders (Farnaby, Nat Chem Biol 2019; PRT3789 NCT05639751) selectively collapse SMARCA4-deficient tumors.';
      }
    } else {
      if (subMode === 'a') {
        setTelemetry([
          { l: 'Track & LET', v: '~60 µm · ~100 keV/µm (4 α)', c: PALETTE.mut },
          { l: 'DNA Damage', v: 'Clustered Double-Strand Breaks', c: PALETTE.rx },
          { l: 'Small Ligand', v: 'WARMTH Act: 68% Dry Mouth', c: PALETTE.brake },
          { l: 'Full mAb (J591)', v: 'Spares Salivary · Split Marrow', c: PALETTE.rx },
        ]);
        captionEl.innerHTML =
          '<strong>Actinium-225 Alpha-Therapy (~60 µm Cannonball):</strong> Fires four high-LET helium nuclei causing irreparable clustered DNA breaks even in hypoxic/dormant cells. Small ligands (225Ac-PSMA-617; Sathekge, Lancet Oncol 2024) injure salivary glands (68% xerostomia) and kidneys; full-size antibodies (225Ac-J591 / CONV01-α; Tagawa, JCO 2024) spare salivary/kidney organs and manage longer marrow exposure via split dosing.';
      } else {
        setTelemetry([
          { l: 'Track & LET', v: '~2 mm · ~0.2 keV/µm (β-)', c: PALETTE.wt },
          { l: 'DNA Damage', v: 'Crossfire Single-Strand Breaks', c: PALETTE.wt },
          { l: 'Pluvicto (VISION)', v: 'FDA Mar 2022 · mOS 15.3 vs 11.3m', c: PALETTE.rx },
          { l: 'Limit', v: 'Misses Isolated Micrometastases', c: PALETTE.brake },
        ]);
        captionEl.innerHTML =
          '<strong>Lutetium-177 Beta-Therapy (Pluvicto; Sartor, NEJM 2021; NCT03511664):</strong> Beta electrons travel ~1–2 mm across 50–100 cells, creating a crossfire field that compensates for patchy PSMA expression in bulky lesions (HR 0.62 OS win in VISION), though low-LET single-strand breaks are easier for tumor cells to repair than alpha double-strand breaks.';
      }
    }
  }

  container.querySelectorAll('[data-fs-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      tab = btn.dataset.fsTab;
      subMode = 'a';
      container.querySelectorAll('[data-fs-tab]').forEach((b) => b.classList.toggle('active', b.dataset.fsTab === tab));
      renderSubbar();
      updateMeta();
    });
  });

  renderSubbar();
  updateMeta();

  // ---- Individual Tab Canvas Renderers ----

  function drawTabDegraders() {
    ctx.fillStyle = PALETTE.paper;
    ctx.fillRect(0, 0, SIM_W, SIM_H);

    // Cell membrane band horizontally at y = 148
    ctx.fillStyle = '#FFFBEB';
    ctx.fillRect(0, 140, SIM_W, 18);
    ctx.strokeStyle = PALETTE.brake;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, 140);
    ctx.lineTo(SIM_W, 140);
    ctx.moveTo(0, 158);
    ctx.lineTo(SIM_W, 158);
    ctx.stroke();

    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = PALETTE.inkMuted;
    ctx.fillText('EXTRACELLULAR SPACE / CELL SURFACE', 18, 22);
    ctx.fillText('CYTOPLASM (INTRACELLULAR COMPARTMENT)', 18, 180);

    if (subMode === 'a') {
      // Animated LYTAC dragging PD-L1/EGFR via CI-M6PR into Lysosome!
      const prog = (t * 0.34) % 1; // 0..0.35 surface bind, 0.35..0.75 endocytosis, 0.75..1.0 lysosome shred

      // Left: Surface Ternary Complex (Target + LYTAC + CI-M6PR/ASGPR)
      ctx.fillStyle = PALETTE.ink;
      ctx.font = '700 10px "Inter", sans-serif';
      ctx.fillText('1. Surface Ternary Capture', 38, 48);

      // PD-L1 / EGFR on membrane
      drawRoundedBox(ctx, 76, 98, 26, 48, 6, PALETTE.mutSoft, PALETTE.mut, 2);
      ctx.fillStyle = PALETTE.mut;
      ctx.font = '700 7.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('PD-L1', 89, 120);
      ctx.fillText('EGFR', 89, 132);

      // CI-M6PR / ASGPR recycling receptor
      drawRoundedBox(ctx, 168, 98, 32, 48, 6, PALETTE.wtSoft, PALETTE.wt, 2);
      ctx.fillStyle = PALETTE.wt;
      ctx.fillText('CI-M6PR', 184, 118);
      ctx.fillText('ASGPR', 184, 130);

      // LYTAC bridge connecting them
      ctx.strokeStyle = PALETTE.rx;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(89, 98);
      ctx.quadraticCurveTo(136, 62, 184, 98);
      ctx.stroke();
      drawBadge(ctx, 136, 66, 'LYTAC / KineTAC', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);

      // Center: Animated Endosome Vesicle Descending into Cytoplasm
      const endX = 370;
      const endY = 170 + prog * 115;
      drawArrow(ctx, 214, 114, 325, 195, PALETTE.rx, 1.8, true);

      ctx.beginPath();
      ctx.arc(endX, endY, 34, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = PALETTE.brake;
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = PALETTE.mut;
      ctx.fillRect(endX - 18, endY - 8, 12, 16);
      ctx.fillStyle = PALETTE.wt;
      ctx.fillRect(endX + 6, endY - 8, 12, 16);
      ctx.strokeStyle = PALETTE.rx;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(endX - 6, endY);
      ctx.lineTo(endX + 6, endY);
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkSec;
      ctx.font = '700 8px "JetBrains Mono", monospace';
      ctx.fillText('ENDOSOME (pH 6.0)', endX, endY - 40);

      // Recycling arrow sending CI-M6PR back to surface!
      drawArrow(ctx, endX - 24, endY - 22, 194, 164, PALETTE.wt, 1.8, true);
      drawBadge(ctx, 260, 224, 'Receptor Recycles!', PALETTE.wtSoft, PALETTE.wt, PALETTE.wtMid);

      // Right: Acidic Lysosome Trash Compactor (pH 4.5)
      const lyX = 612, lyY = 266;
      drawArrow(ctx, endX + 36, Math.min(266, endY + 12), lyX - 66, lyY, PALETTE.mut, 2.2);

      ctx.beginPath();
      ctx.arc(lyX, lyY, 58, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.mutSoft;
      ctx.strokeStyle = PALETTE.mut;
      ctx.lineWidth = 2.6;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.mut;
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillText('LYSOSOME (pH 4.5)', lyX, lyY - 18);
      ctx.font = '600 8.5px "Inter", sans-serif';
      ctx.fillText('Cathepsin Proteases', lyX, lyY - 2);
      ctx.fillText('Degrade Target → Peptides', lyX, lyY + 14);

      // Animated shredded fragments inside lysosome
      for (let f = 0; f < 6; f++) {
        const ang = t * 2.2 + f * 1.05;
        ctx.fillStyle = PALETTE.mut;
        ctx.fillRect(lyX + Math.cos(ang) * 26, lyY + 26 + Math.sin(ang) * 10, 4, 4);
      }

      // AbTAC note box top-right
      drawRoundedBox(ctx, 480, 36, 276, 86, 8, PALETTE.plate, PALETTE.hairline, 1.3);
      ctx.fillStyle = PALETTE.neo;
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('GENETICALLY ENCODED VARIANTS', 494, 56);
      ctx.fillStyle = PALETTE.inkSec;
      ctx.font = '500 9.5px "Inter", sans-serif';
      ctx.fillText('• AbTAC: Bispecific mAb recruiting RNF43 E3', 494, 76);
      ctx.fillText('• KineTAC: Cytokine-Fab hijacking CXCR7', 494, 94);
      ctx.fillText('• GalNAc-LYTAC: Liver-restricted via ASGPR', 494, 112);
    } else {
      // Compare: Intracellular PROTAC (Proteasome) vs Extracellular blind spot
      drawRoundedBox(ctx, 26, 36, 330, 88, 8, PALETTE.mutSoft, PALETTE.mutMid, 1.4);
      ctx.fillStyle = PALETTE.mut;
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('PROTAC BLIND SPOT: EXTRACELLULAR TARGETS', 42, 58);
      ctx.fillStyle = PALETTE.inkSec;
      ctx.font = '500 10px "Inter", sans-serif';
      ctx.fillText('Secreted ligands (VEGF, ApoE) & surface ectodomains', 42, 78);
      ctx.fillText('(PD-L1) lack intracellular CRBN/VHL access.', 42, 96);

      // Cytoplasmic PROTAC cycle
      const px = 220, py = 266;
      drawRoundedBox(ctx, 64, 232, 84, 52, 8, PALETTE.wtSoft, PALETTE.wt, 2);
      ctx.fillStyle = PALETTE.wt;
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Intracellular', 106, 254);
      ctx.fillText('Target (AR/ER)', 106, 268);

      drawRoundedBox(ctx, 272, 232, 84, 52, 8, PALETTE.neoSoft, PALETTE.neo, 2);
      ctx.fillStyle = PALETTE.neo;
      ctx.fillText('E3 Ligase', 314, 254);
      ctx.fillText('CRBN / VHL', 314, 268);

      // Dumbbell PROTAC linking them
      ctx.strokeStyle = PALETTE.rx;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(148, 258);
      ctx.lineTo(272, 258);
      ctx.stroke();
      drawBadge(ctx, 210, 234, 'Oral PROTAC (~850 Da)', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);

      // Ubiquitin chain animation
      for (let u = 0; u < 4; u++) {
        const uy = 216 - u * 12 + Math.sin(t * 3 + u) * 2;
        ctx.beginPath();
        ctx.arc(106 + u * 6, uy, 6, 0, Math.PI * 2);
        ctx.fillStyle = PALETTE.brakeSoft;
        ctx.strokeStyle = PALETTE.brake;
        ctx.lineWidth = 1.4;
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = PALETTE.brake;
        ctx.font = '700 6px "JetBrains Mono", monospace';
        ctx.fillText('Ub', 106 + u * 6, uy + 2);
      }

      // 26S Proteasome shredder on right
      drawArrow(ctx, 368, 258, 496, 258, PALETTE.rx, 2.4);
      drawRoundedBox(ctx, 512, 216, 170, 86, 14, PALETTE.rxSoft, PALETTE.rx, 2.4);
      ctx.fillStyle = PALETTE.rx;
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillText('26S PROTEASOME', 597, 248);
      ctx.font = '600 9px "Inter", sans-serif';
      ctx.fillStyle = PALETTE.inkSec;
      ctx.fillText('Catalytic Intracellular', 597, 266);
      ctx.fillText('Protein Shredding', 597, 282);
    }
  }

  function drawTabMrnaSort() {
    ctx.fillStyle = PALETTE.paper;
    ctx.fillRect(0, 0, SIM_W, SIM_H);

    if (subMode === 'a') {
      // Left: Endosomal Escape Bottleneck (~1-2% escapes, 98% trapped!)
      drawRoundedBox(ctx, 18, 20, 444, 330, 10, PALETTE.plate, PALETTE.hairline, 1.4);
      ctx.fillStyle = PALETTE.ink;
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('THE BRUTAL ~1%–2% ENDOSOMAL ESCAPE BOTTLENECK', 34, 44);

      // Entering LNPs at top-left
      const inX = 92, inY = 98;
      ctx.beginPath();
      ctx.arc(inX, inY, 22, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.neoSoft;
      ctx.strokeStyle = PALETTE.neo;
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.neo;
      ctx.font = '700 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('100 LNPs', inX, inY - 2);
      ctx.fillText('Endocytosed', inX, inY + 9);

      // Early Endosome
      drawArrow(ctx, 118, 98, 178, 134, PALETTE.wt, 2);
      ctx.beginPath();
      ctx.arc(218, 162, 42, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.brakeSoft;
      ctx.strokeStyle = PALETTE.brake;
      ctx.lineWidth = 2.2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.brake;
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.fillText('ENDOSOME', 218, 156);
      ctx.fillText('pH Drops → 5.5', 218, 169);
      ctx.fillText('Ionizable Lipid +', 218, 181);

      // 98% arrow down to Lysosomal Degradation
      drawArrow(ctx, 218, 206, 218, 266, PALETTE.mut, 3.2);
      drawRoundedBox(ctx, 118, 272, 200, 58, 10, PALETTE.mutSoft, PALETTE.mut, 2);
      ctx.fillStyle = PALETTE.mut;
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.fillText('~98%–99% TRAPPED / DESTROYED', 218, 296);
      ctx.font = '500 8.5px "Inter", sans-serif';
      ctx.fillText('Lysosomal nucleases & exocytosis', 218, 314);

      // 1-2% tiny dashed arrow right to Cytoplasmic Ribosome!
      drawArrow(ctx, 262, 152, 336, 128, PALETTE.rx, 1.8, true);
      const escFrac = (t * 0.65) % 1;
      ctx.beginPath();
      ctx.arc(262 + escFrac * 72, 152 - escFrac * 24, 3.8, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.rx;
      ctx.fill();

      drawRoundedBox(ctx, 340, 88, 108, 76, 8, PALETTE.rxSoft, PALETTE.rx, 2);
      ctx.fillStyle = PALETTE.rx;
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.fillText('~1%–2% ESCAPE', 394, 110);
      ctx.font = '600 8.5px "Inter", sans-serif';
      ctx.fillStyle = PALETTE.ink;
      ctx.fillText('80S Ribosome', 394, 128);
      ctx.fillText('→ Protein Made!', 394, 144);

      // Right: ApoE-LDLR Default Liver Tropism
      drawRoundedBox(ctx, 480, 20, 282, 330, 10, PALETTE.plate, PALETTE.hairline, 1.4);
      ctx.fillStyle = PALETTE.ink;
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('STANDARD IV LNP = LIVER SINK', 496, 44);

      // LNP coated with ApoE
      const ax = 620, ay = 114;
      ctx.beginPath();
      ctx.arc(ax, ay, 24, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.wtSoft;
      ctx.strokeStyle = PALETTE.wt;
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.wt;
      ctx.textAlign = 'center';
      ctx.font = '700 8px "JetBrains Mono", monospace';
      ctx.fillText('Std LNP', ax, ay + 3);
      for (let k = 0; k < 6; k++) {
        const ang = t + k * (Math.PI / 3);
        ctx.beginPath();
        ctx.arc(ax + Math.cos(ang) * 30, ay + Math.sin(ang) * 30, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = PALETTE.brake;
        ctx.fill();
      }
      drawBadge(ctx, ax, ay + 46, 'Serum ApoE Protein Corona', PALETTE.brakeSoft, PALETTE.brake, PALETTE.brakeMid);

      drawArrow(ctx, ax, ay + 58, ax, 224, PALETTE.brake, 2.8);

      // Hepatocyte liver box
      drawRoundedBox(ctx, 512, 232, 218, 94, 10, PALETTE.brakeSoft, PALETTE.brake, 2);
      ctx.fillStyle = PALETTE.brake;
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillText('HEPATOCYTE (LDLR)', 621, 260);
      ctx.font = '600 9.5px "Inter", sans-serif';
      ctx.fillStyle = PALETTE.ink;
      ctx.fillText('>80% of standard IV LNPs', 621, 282);
      ctx.fillText('captured by liver hepatocytes.', 621, 300);
    } else {
      // SORT LNP organ redirection + KEYNOTE-942 personalized neoantigen mRNA
      drawRoundedBox(ctx, 18, 20, 386, 330, 10, PALETTE.plate, PALETTE.hairline, 1.4);
      ctx.fillStyle = PALETTE.ink;
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('SORT LIPID ENGINEERING (CHENG, NAT NANOTECH 2020)', 32, 44);

      const origins = [
        { y: 112, label: '+50% Cationic DOTAP', organ: 'LUNG', sub: 'Vitronectin corona', col: PALETTE.wt, bg: PALETTE.wtSoft },
        { y: 200, label: '+20% Ionizable DODAP', organ: 'LIVER', sub: 'ApoE → LDLR uptake', col: PALETTE.brake, bg: PALETTE.brakeSoft },
        { y: 288, label: '+30% Anionic 18PA', organ: 'SPLEEN', sub: 'β2-GPI → APCs / T-cells', col: PALETTE.rx, bg: PALETTE.rxSoft },
      ];
      for (const o of origins) {
        drawRoundedBox(ctx, 32, o.y - 24, 152, 48, 8, o.bg, o.col, 1.6);
        ctx.fillStyle = o.col;
        ctx.font = '700 8.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(o.label, 108, o.y - 4);
        ctx.fillStyle = PALETTE.inkSec;
        ctx.font = '500 8.5px "Inter", sans-serif';
        ctx.fillText(o.sub, 108, o.y + 12);

        drawArrow(ctx, 188, o.y, 246, o.y, o.col, 2);
        const dotX = 188 + ((t * 48) % 54);
        ctx.beginPath();
        ctx.arc(dotX, o.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = o.col;
        ctx.fill();

        drawRoundedBox(ctx, 252, o.y - 24, 134, 48, 8, o.bg, o.col, 2);
        ctx.fillStyle = o.col;
        ctx.font = '700 10.5px "JetBrains Mono", monospace';
        ctx.fillText(o.organ, 319, o.y + 4);
      }

      // Right: Personalized Neoantigen mRNA (mRNA-4157 / V940 KEYNOTE-942)
      drawRoundedBox(ctx, 420, 20, 342, 330, 10, PALETTE.rxSoft, PALETTE.rxMid, 1.5);
      ctx.fillStyle = PALETTE.rx;
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('PERSONALIZED NEOANTIGEN mRNA (KEYNOTE-942)', 436, 44);

      const steps = [
        { y: 86, t: '1. Resect Tumor → WES + RNA-Seq', d: 'Rank up to 34 patient-specific neoantigens' },
        { y: 152, t: '2. Synthesize Single mRNA-4157 (V940)', d: 'Formulate in LNP; IM injection + pembrolizumab' },
        { y: 218, t: '3. Dendritic Cell MHC-I / II Presentation', d: 'Expands de novo polyclonal CD8+ & CD4+ killers' },
        { y: 284, t: '4. Phase 2b Clinical Proof (Lancet 2024)', d: '18-mo RFS 79% vs 62% (HR 0.561) · Ph3 V940-001' },
      ];
      steps.forEach((st, idx) => {
        drawRoundedBox(ctx, 436, st.y - 22, 310, 48, 7, PALETTE.plate, PALETTE.rxMid, 1.2);
        ctx.fillStyle = PALETTE.ink;
        ctx.font = '700 9.5px "Inter", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(st.t, 448, st.y - 4);
        ctx.fillStyle = PALETTE.inkSec;
        ctx.font = '500 9px "Inter", sans-serif';
        ctx.fillText(st.d, 448, st.y + 13);
        if (idx < steps.length - 1) drawArrow(ctx, 590, st.y + 26, 590, st.y + 42, PALETTE.rx, 1.6);
      });
    }
  }

  function drawTabViruses() {
    ctx.fillStyle = PALETTE.paper;
    ctx.fillRect(0, 0, SIM_W, SIM_H);

    if (subMode === 'a') {
      // Left: Healthy Cell blocks virus (RB1 + IFN intact)
      drawRoundedBox(ctx, 18, 22, 240, 326, 10, PALETTE.wtSoft, PALETTE.wtMid, 1.5);
      ctx.fillStyle = PALETTE.wt;
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('HEALTHY CELL (SPARED)', 138, 46);

      ctx.beginPath();
      ctx.arc(138, 178, 56, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.plate;
      ctx.strokeStyle = PALETTE.wt;
      ctx.lineWidth = 2.4;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.wt;
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.fillText('Intact RB1', 138, 172);
      ctx.fillText('& IFN Sensor', 138, 186);

      // Virus bouncing off healthy cell
      const bounce = Math.abs(Math.sin(t * 2.2)) * 26;
      const vx = 138, vy = 82 - bounce * 0.4;
      ctx.beginPath();
      ctx.arc(vx, vy, 9, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.neoSoft;
      ctx.strokeStyle = PALETTE.neo;
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      drawBadge(ctx, 138, 266, 'PKR / IFN SHUTS DOWN VIRUS', PALETTE.plate, PALETTE.wt, PALETTE.wtMid);
      ctx.fillStyle = PALETTE.inkSec;
      ctx.font = '500 9.5px "Inter", sans-serif';
      ctx.fillText('Normal epithelium aborts', 138, 300);
      ctx.fillText('viral replication immediately.', 138, 316);

      // Right: Tumor Cell (RB1/IFN Defective) -> Replication -> Immunogenic Burst + GM-CSF DC Recruitment!
      drawRoundedBox(ctx, 276, 22, 486, 326, 10, PALETTE.plate, PALETTE.hairline, 1.4);
      ctx.fillStyle = PALETTE.mut;
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('RB1 / IFN-DEFECTIVE TUMOR: SELECTIVE REPLICATION & IMMUNOGENIC BURST', 292, 46);

      const burstPhase = (t * 0.4) % 1;
      const cx = 420, cy = 186;

      // Tumor cell expanding & bursting
      ctx.beginPath();
      ctx.arc(cx, cy, 58 + (burstPhase > 0.7 ? (burstPhase - 0.7) * 35 : 0), 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.mutSoft;
      ctx.strokeStyle = PALETTE.mut;
      ctx.lineWidth = 2.4;
      if (burstPhase > 0.72) ctx.setLineDash([5, 4]);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);

      // Viral progeny multiplying inside & bursting out
      const nVir = Math.floor(2 + burstPhase * 12);
      for (let i = 0; i < nVir; i++) {
        const ang = i * 2.399 + t * 0.8;
        const rad = burstPhase > 0.7 ? 24 + (burstPhase - 0.7) * 190 : 12 + (i / 14) * 36;
        const px = cx + Math.cos(ang) * rad;
        const py = cy + Math.sin(ang) * rad;
        ctx.beginPath();
        ctx.arc(px, py, 5.2, 0, Math.PI * 2);
        ctx.fillStyle = PALETTE.neo;
        ctx.fill();
      }

      drawBadge(
        ctx,
        cx,
        cy + 88,
        burstPhase > 0.7 ? 'ONCOLYTIC BURST + NEOANTIGEN RELEASE!' : 'SELECTIVE VIRAL REPLICATION (E2F-1 ON)',
        burstPhase > 0.7 ? PALETTE.rxSoft : PALETTE.mutSoft,
        burstPhase > 0.7 ? PALETTE.rx : PALETTE.mut,
        burstPhase > 0.7 ? PALETTE.rxMid : PALETTE.mutMid
      );

      // Dendritic Cell & CD8+ Priming on far right
      drawArrow(ctx, 496, 174, 584, 146, PALETTE.rx, 2.2);
      drawBadge(ctx, 540, 134, 'GM-CSF + DAMPs', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);

      // Star-like Dendritic Cell
      const dcx = 656, dcy = 148;
      ctx.beginPath();
      for (let s = 0; s < 14; s++) {
        const a = (s / 14) * Math.PI * 2 + t * 0.3;
        const rr = s % 2 === 0 ? 30 : 16;
        if (s === 0) ctx.moveTo(dcx + Math.cos(a) * rr, dcy + Math.sin(a) * rr);
        else ctx.lineTo(dcx + Math.cos(a) * rr, dcy + Math.sin(a) * rr);
      }
      ctx.closePath();
      ctx.fillStyle = PALETTE.rxSoft;
      ctx.strokeStyle = PALETTE.rx;
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.rx;
      ctx.font = '700 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('DC', dcx, dcy + 3);

      drawArrow(ctx, dcx, dcy + 34, dcx, 240, PALETTE.wt, 2);
      drawRoundedBox(ctx, 578, 248, 158, 66, 8, PALETTE.wtSoft, PALETTE.wt, 1.8);
      ctx.fillStyle = PALETTE.wt;
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.fillText('SYSTEMIC CD8+ T-CELLS', 657, 274);
      ctx.font = '500 8.5px "Inter", sans-serif';
      ctx.fillStyle = PALETTE.inkSec;
      ctx.fillText('In-situ cancer vaccination', 657, 294);
    } else {
      // Systemic IV Viral Barrier
      drawRoundedBox(ctx, 18, 22, 744, 326, 10, '#FDF7F7', '#FECACA', 1.6);
      ctx.fillStyle = PALETTE.mut;
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('WHY SYSTEMIC IV ONCOLYTIC VIRUSES FAIL TO REACH DISTANT METASTASES', 34, 46);

      // IV Injection on left
      drawRoundedBox(ctx, 34, 140, 114, 72, 8, PALETTE.neoSoft, PALETTE.neo, 1.8);
      ctx.fillStyle = PALETTE.neo;
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('IV VIRUS', 91, 170);
      ctx.fillText('10^11 vp', 91, 186);

      // Gauntlet 1: Neutralizing IgG + Complement
      drawArrow(ctx, 152, 176, 214, 176, PALETTE.mut, 2);
      drawRoundedBox(ctx, 220, 86, 174, 180, 10, PALETTE.plate, PALETTE.mut, 2);
      ctx.fillStyle = PALETTE.mut;
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.fillText('1. NEUTRALIZING IgG', 307, 112);
      ctx.fillText('& COMPLEMENT', 307, 126);
      // Animated Y-shaped antibodies swarming virus
      for (let i = 0; i < 4; i++) {
        const ax = 262 + (i % 2) * 86;
        const ay = 166 + Math.floor(i / 2) * 52;
        ctx.beginPath();
        ctx.arc(ax, ay, 8, 0, Math.PI * 2);
        ctx.fillStyle = PALETTE.neoSoft;
        ctx.strokeStyle = PALETTE.mut;
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = PALETTE.mut;
        ctx.font = '700 8px "JetBrains Mono", monospace';
        ctx.fillText('Y', ax + 11, ay + 3);
      }

      // Gauntlet 2: Liver Kupffer Macrophage Trap
      drawArrow(ctx, 398, 176, 456, 176, PALETTE.brake, 2);
      drawRoundedBox(ctx, 462, 86, 164, 180, 10, PALETTE.brakeSoft, PALETTE.brake, 2);
      ctx.fillStyle = PALETTE.brake;
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.fillText('2. LIVER KUPFFER', 544, 112);
      ctx.fillText('MACROPHAGE SINK', 544, 126);
      ctx.beginPath();
      ctx.arc(544, 192, 34, 0, Math.PI * 2);
      ctx.fillStyle = '#FED7AA';
      ctx.strokeStyle = PALETTE.brake;
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.brake;
      ctx.fillText('Eats >90%', 544, 196);

      // Distant Tumor (barely any virus arrives)
      drawArrow(ctx, 630, 176, 666, 176, PALETTE.inkMuted, 1.4, true);
      ctx.beginPath();
      ctx.arc(710, 176, 36, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.mutSoft;
      ctx.strokeStyle = PALETTE.mut;
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.mut;
      ctx.font = '700 8px "JetBrains Mono", monospace';
      ctx.fillText('METASTASIS', 710, 172);
      ctx.fillText('<0.1% Dose', 710, 186);

      drawBadge(ctx, 390, 308, 'SOLUTION: INTRALESIONAL (T-VEC), INTRAVESICAL (CG0070), OR STEALTH CELL CARRIERS', PALETTE.plate, PALETTE.ink, PALETTE.hairline);
    }
  }

  function drawTabDualAdc() {
    ctx.fillStyle = PALETTE.paper;
    ctx.fillRect(0, 0, SIM_W, SIM_H);

    if (subMode === 'a') {
      // Dual-Payload ADC overcoming heterogeneous TOP1i-resistant tumor
      ctx.fillStyle = PALETTE.inkMuted;
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('DUAL-PAYLOAD ADC (KH815 / ORTHOGONAL WARHEADS): DEFEATING SINGLE-PAYLOAD RESISTANCE', 20, 24);

      // Large schematic Dual-Payload ADC on left
      drawRoundedBox(ctx, 20, 42, 248, 308, 10, PALETTE.plate, PALETTE.hairline, 1.4);
      ctx.fillStyle = PALETTE.ink;
      ctx.font = '700 10px "Inter", sans-serif';
      ctx.fillText('Dual-Payload mAb (e.g., KH815)', 36, 66);

      // Draw Y-shaped antibody
      const ay = 165, ax = 144;
      ctx.strokeStyle = PALETTE.wt;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(ax, ay + 48);
      ctx.lineTo(ax, ay);
      ctx.lineTo(ax - 36, ay - 36);
      ctx.moveTo(ax, ay);
      ctx.lineTo(ax + 36, ay - 36);
      ctx.stroke();

      // Payload 1 (TOP1i, crimson spheres on left arm)
      for (const [ox, oy] of [[-42, -16], [-32, 16]]) {
        ctx.beginPath();
        ctx.arc(ax + ox, ay + oy, 8, 0, Math.PI * 2);
        ctx.fillStyle = PALETTE.mut;
        ctx.fill();
      }
      drawBadge(ctx, 84, 246, 'Warhead A: TOP1i', PALETTE.mutSoft, PALETTE.mut, PALETTE.mutMid);

      // Payload 2 (RNA Pol II / ATRi, teal diamonds on right arm)
      for (const [ox, oy] of [[42, -16], [32, 16]]) {
        ctx.beginPath();
        ctx.arc(ax + ox, ay + oy, 8, 0, Math.PI * 2);
        ctx.fillStyle = PALETTE.rx;
        ctx.fill();
      }
      drawBadge(ctx, 202, 246, 'Warhead B: Pol II / ATRi', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);

      ctx.fillStyle = PALETTE.inkSec;
      ctx.font = '500 9.5px "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Site-specific hydrophilic linkers', 144, 294);
      ctx.fillText('prevent aggregation & lung ILD.', 144, 310);

      // Right: Heterogeneous Tumor with 2 subclones
      drawRoundedBox(ctx, 286, 42, 474, 308, 10, PALETTE.plate, PALETTE.hairline, 1.4);
      ctx.fillStyle = PALETTE.ink;
      ctx.font = '700 10px "Inter", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Heterogeneous Solid Tumor (Post-1st-Gen ADC)', 304, 66);

      // Clone 1: TOP1i-Sensitive (top-right)
      const pulse = 0.5 + 0.5 * Math.sin(t * 3.2);
      ctx.beginPath();
      ctx.arc(445, 166, 46, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.mutSoft;
      ctx.strokeStyle = PALETTE.mut;
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.mut;
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Clone 1', 445, 160);
      ctx.fillText('TOP1i-Sensitive', 445, 173);
      drawBadge(ctx, 445, 232, 'KILLED BY WARHEAD A', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);

      // Clone 2: TOP1i-Resistant (ABCG2 Efflux / SLFN11 Loss)
      ctx.beginPath();
      ctx.arc(638, 166, 46, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.neoSoft;
      ctx.strokeStyle = PALETTE.neo;
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.neo;
      ctx.fillText('Clone 2', 638, 156);
      ctx.fillText('TOP1i-RESISTANT', 638, 169);
      ctx.fillText('(ABCG2 / DDR)', 638, 182);
      drawBadge(ctx, 638, 232, 'KILLED BY WARHEAD B!', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);

      // Animated warhead particles flying into both clones
      const f = (t * 0.7) % 1;
      ctx.beginPath();
      ctx.arc(320 + f * 120, 166, 5, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.mut;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(496 + f * 135, 166 + Math.sin(f * Math.PI) * -28, 5, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.rx;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(638, 166, 48 + pulse * 8, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(15, 118, 110, ${0.5 * (1 - pulse)})`;
      ctx.lineWidth = 2;
      ctx.stroke();

      drawBadge(ctx, 524, 304, 'SIMULTANEOUS ORTHOGONAL KILLING PREVENTS RELAPSE', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);
    } else {
      // 1st-Gen ISAC (BDC-1001) Toxicity Lesson
      ctx.fillStyle = PALETTE.mut;
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('1ST-GEN ISAC WALL (e.g., BDC-1001 HER2-TLR7/8 TERMINATED): FcγR MYELOID TOXICITY', 20, 24);

      // Left: Intended TME Macrophage Activation
      drawRoundedBox(ctx, 20, 44, 355, 304, 10, PALETTE.rxSoft, PALETTE.rxMid, 1.5);
      ctx.fillStyle = PALETTE.rx;
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.fillText('INTENDED: INTRATUMORAL MYELOID IGNITION', 36, 68);
      ctx.beginPath();
      ctx.arc(118, 186, 40, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.mutSoft;
      ctx.strokeStyle = PALETTE.mut;
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.mut;
      ctx.textAlign = 'center';
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.fillText('HER2+', 118, 183);
      ctx.fillText('Tumor', 118, 195);

      drawArrow(ctx, 164, 186, 224, 186, PALETTE.rx, 2.2);
      ctx.beginPath();
      ctx.arc(276, 186, 42, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.plate;
      ctx.strokeStyle = PALETTE.rx;
      ctx.lineWidth = 2.2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.rx;
      ctx.fillText('Tumor Mφ', 276, 180);
      ctx.fillText('TLR7/8 ON', 276, 194);
      drawBadge(ctx, 196, 286, 'Ag Presentation → T-Cell Priming', PALETTE.plate, PALETTE.rx, PALETTE.rxMid);

      // Right: Real-World Peripheral Wall
      drawRoundedBox(ctx, 394, 44, 366, 304, 10, PALETTE.mutSoft, PALETTE.mutMid, 1.5);
      ctx.fillStyle = PALETTE.mut;
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('CLINICAL WALL: PERIPHERAL FcγR & ADA', 410, 68);

      const pRad = 0.5 + 0.5 * Math.sin(t * 4.5);
      ctx.beginPath();
      ctx.arc(576, 174, 46, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.plate;
      ctx.strokeStyle = PALETTE.mut;
      ctx.lineWidth = 2.4;
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(576, 174, 48 + pRad * 16, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(185, 28, 28, ${0.65 * (1 - pRad)})`;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = PALETTE.mut;
      ctx.textAlign = 'center';
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.fillText('Blood Monocyte', 576, 168);
      ctx.fillText('FcγR Uptake!', 576, 182);

      ctx.fillStyle = PALETTE.ink;
      ctx.font = '500 9.5px "Inter", sans-serif';
      ctx.fillText('• Systemic TNF-α / IL-6 cytokine spikes', 576, 258);
      ctx.fillText('• High anti-drug antibodies (ADA) clear drug', 576, 278);
      ctx.fillText('• Narrow TI forced 1st-Gen clinical halts', 576, 298);
    }
  }

  function drawTabEpigenetics() {
    ctx.fillStyle = PALETTE.paper;
    ctx.fillRect(0, 0, SIM_W, SIM_H);

    if (subMode === 'a') {
      // Menin-MLL Revumenib Differentiation Animation
      ctx.fillStyle = PALETTE.inkMuted;
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('MENIN–KMT2A INHIBITION (REVUMENIB · FDA APPROVED NOV 2024): FORCED DIFFERENTIATION', 20, 24);

      const phase = (t * 0.35) % 2; // 0..1 blocked arrest -> 1..2 revumenib rescues
      const treated = phase >= 1;

      // Top chromatin track
      drawRoundedBox(ctx, 24, 44, 732, 134, 10, PALETTE.plate, PALETTE.hairline, 1.4);
      // DNA line
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(54, 126);
      ctx.lineTo(724, 126);
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkMuted;
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('HOXA9 / MEIS1 LEUKEMIC PROMOTER', 388, 152);

      // KMT2A fusion block on DNA
      drawRoundedBox(ctx, 244, 88, 120, 38, 6, PALETTE.mutSoft, PALETTE.mut, 2);
      ctx.fillStyle = PALETTE.mut;
      ctx.fillText('KMT2A Fusion', 304, 111);

      // Menin adaptor (docked if untreated; evicted by revumenib if treated!)
      const evictOffset = treated ? Math.min(1, (phase - 1) * 2.2) * 56 : 0;
      drawRoundedBox(ctx, 372 + evictOffset, 72 - evictOffset * 0.4, 90, 34, 6, PALETTE.brakeSoft, PALETTE.brake, 2);
      ctx.fillStyle = PALETTE.brake;
      ctx.fillText('MENIN', 417 + evictOffset, 93 - evictOffset * 0.4);

      if (treated) {
        drawBadge(ctx, 398, 110, 'REVUMENIB', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);
        drawBadge(ctx, 616, 108, 'HOXA / MEIS1: SILENCED!', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);
      } else {
        drawBadge(ctx, 616, 108, 'HOXA / MEIS1: STUCK ON!', PALETTE.mutSoft, PALETTE.mut, PALETTE.mutMid);
      }

      // Bottom cell fate transformation: Arrested Blast -> Mature Myeloid Cell
      drawRoundedBox(ctx, 24, 198, 732, 150, 10, treated ? PALETTE.rxSoft : PALETTE.mutSoft, treated ? PALETTE.rxMid : PALETTE.mutMid, 1.5);
      // Left: Leukemic Blast
      ctx.beginPath();
      ctx.arc(178, 272, 46, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.plate;
      ctx.strokeStyle = PALETTE.mut;
      ctx.lineWidth = 2.4;
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(178, 272, 30, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.mutMid;
      ctx.fill();
      ctx.fillStyle = PALETTE.mut;
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.fillText('LEUKEMIC', 178, 269);
      ctx.fillText('BLAST', 178, 281);

      drawArrow(ctx, 242, 272, 480, 272, treated ? PALETTE.rx : PALETTE.inkMuted, 2.6, !treated);
      drawBadge(
        ctx,
        362,
        252,
        treated ? 'REVUMENIB UNLOCKS MATURATION!' : 'DIFFERENTIATION ARRESTED',
        PALETTE.plate,
        treated ? PALETTE.rx : PALETTE.mut,
        treated ? PALETTE.rxMid : PALETTE.mutMid
      );

      // Right: Mature Differentiated Granulocyte (multi-lobed nucleus)
      ctx.beginPath();
      ctx.arc(572, 272, 46, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.plate;
      ctx.strokeStyle = treated ? PALETTE.rx : PALETTE.inkMuted;
      ctx.lineWidth = 2.4;
      ctx.fill();
      ctx.stroke();
      for (const [lx, ly] of [[-14, -6], [2, 10], [16, -6]]) {
        ctx.beginPath();
        ctx.arc(572 + lx, 272 + ly, 11, 0, Math.PI * 2);
        ctx.fillStyle = treated ? PALETTE.rxMid : PALETTE.hairline;
        ctx.fill();
      }
      ctx.fillStyle = treated ? PALETTE.rx : PALETTE.inkMuted;
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.fillText('MATURE MYELOID', 572, 334);
    } else {
      // EZH2i MHC-I Unlock (Left) + SMARCA2 Synthetic Lethality (Right)
      drawRoundedBox(ctx, 18, 24, 376, 324, 10, PALETTE.plate, PALETTE.hairline, 1.4);
      ctx.fillStyle = PALETTE.wt;
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('EZH2i (TAZEMETOSTAT): UNLOCKING MHC-I', 34, 48);

      const unlock = Math.sin(t * 1.4) > 0;
      ctx.beginPath();
      ctx.arc(140, 194, 52, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.mutSoft;
      ctx.strokeStyle = PALETTE.mut;
      ctx.lineWidth = 2.2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.mut;
      ctx.textAlign = 'center';
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.fillText('SCLC / Tumor', 140, 188);
      ctx.fillText(unlock ? 'H3K27me3 ERASED' : 'PRC2 SILENCED', 140, 202);

      if (unlock) {
        // MHC-I plates pop onto surface!
        for (const oy of [-24, 0, 24]) {
          ctx.fillStyle = PALETTE.wt;
          ctx.fillRect(190, 194 + oy - 4, 12, 8);
        }
        drawArrow(ctx, 278, 194, 210, 194, PALETTE.rx, 2.4);
      }
      // Patrolling CD8+ T-cell
      ctx.beginPath();
      ctx.arc(312, 194, 26, 0, Math.PI * 2);
      ctx.fillStyle = unlock ? PALETTE.rxSoft : PALETTE.paperTint;
      ctx.strokeStyle = unlock ? PALETTE.rx : PALETTE.inkMuted;
      ctx.lineWidth = 2.2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = unlock ? PALETTE.rx : PALETTE.inkMuted;
      ctx.fillText('CD8+ T', 312, 191);
      ctx.fillText(unlock ? 'SEES MHC!' : 'BLIND', 312, 203);

      drawBadge(
        ctx,
        206,
        304,
        unlock ? 'EZH2i RESTORES MHC-I VISIBILITY (BURR 2019)' : 'PRC2 / H3K27me3 HIDES MHC-I PLATES',
        unlock ? PALETTE.rxSoft : PALETTE.brakeSoft,
        unlock ? PALETTE.rx : PALETTE.brake,
        unlock ? PALETTE.rxMid : PALETTE.brakeMid
      );

      // Right: SMARCA2/4 Synthetic-Lethal Degrader
      drawRoundedBox(ctx, 412, 24, 350, 324, 10, PALETTE.plate, PALETTE.hairline, 1.4);
      ctx.fillStyle = PALETTE.neo;
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('SMARCA2 DEGRADER (SMARCA4-MUTANT)', 428, 48);

      // Healthy cell: both bridges
      drawRoundedBox(ctx, 430, 80, 314, 104, 8, PALETTE.wtSoft, PALETTE.wtMid, 1.4);
      ctx.fillStyle = PALETTE.wt;
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.fillText('HEALTHY CELL (2 BAF ATPase BRIDGES)', 444, 102);
      drawBadge(ctx, 514, 138, 'SMARCA4: INTACT', PALETTE.plate, PALETTE.wt, PALETTE.wtMid);
      drawBadge(ctx, 654, 138, 'SMARCA2: Degraded', PALETTE.paperTint, PALETTE.inkMuted, PALETTE.hairline);
      ctx.fillStyle = PALETTE.wt;
      ctx.font = '600 9px "Inter", sans-serif';
      ctx.fillText('→ Healthy cells survive cleanly on SMARCA4.', 444, 170);

      // Tumor cell: SMARCA4 already mutated -> degrading SMARCA2 collapses chromatin!
      drawRoundedBox(ctx, 430, 206, 314, 118, 8, PALETTE.mutSoft, PALETTE.mutMid, 1.6);
      ctx.fillStyle = PALETTE.mut;
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.fillText('SMARCA4-MUTANT TUMOR (0 BRIDGES!)', 444, 228);
      drawBadge(ctx, 514, 264, 'SMARCA4: DELETED', PALETTE.plate, PALETTE.mut, PALETTE.mutMid);
      drawBadge(ctx, 654, 264, 'SMARCA2: DEGRADED', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);
      ctx.fillStyle = PALETTE.rx;
      ctx.font = '700 9.5px "Inter", sans-serif';
      ctx.fillText('→ Synthetic-lethal chromatin collapse (PRT3789).', 444, 304);
    }
  }

  function drawTabRadiopharma() {
    ctx.fillStyle = PALETTE.paper;
    ctx.fillRect(0, 0, SIM_W, SIM_H);

    // Top half: Animated Track Comparison (Ac-225 alpha vs Lu-177 beta)
    drawRoundedBox(ctx, 18, 18, 744, 202, 10, PALETTE.plate, PALETTE.hairline, 1.4);

    const isAlpha = subMode === 'a';
    ctx.fillStyle = isAlpha ? PALETTE.mut : PALETTE.wt;
    ctx.font = '700 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(
      isAlpha
        ? 'ACTINIUM-225 α-PARTICLE TRACK (~60 µm · 2–4 CELL WIDTHS · HIGH LET ~100 keV/µm)'
        : 'LUTETIUM-177 β-ELECTRON TRACK (~2 mm · 50–100 CELL WIDTHS · LOW LET ~0.2 keV/µm)',
      34,
      40
    );

    // Draw a row of 7 tumor cells across the tumor nest
    const originIdx = 2;
    for (let i = 0; i < 7; i++) {
      const cx = 104 + i * 94;
      const cy = 128;
      const hitByAlpha = isAlpha && Math.abs(i - originIdx) <= 1;
      const hitByBeta = !isAlpha;
      ctx.beginPath();
      ctx.arc(cx, cy, 34, 0, Math.PI * 2);
      ctx.fillStyle = i === originIdx ? '#FEE2E2' : hitByAlpha ? '#FEF2F2' : hitByBeta ? '#EFF6FF' : PALETTE.paper;
      ctx.strokeStyle = i === originIdx ? PALETTE.mut : hitByAlpha ? PALETTE.mut : hitByBeta ? PALETTE.wt : PALETTE.hairline;
      ctx.lineWidth = i === originIdx ? 2.6 : 1.6;
      ctx.fill();
      ctx.stroke();

      // DNA helix / nucleus icon
      ctx.beginPath();
      ctx.arc(cx, cy, 13, 0, Math.PI * 2);
      ctx.fillStyle = hitByAlpha ? PALETTE.mutMid : PALETTE.wtMid;
      ctx.fill();
      ctx.fillStyle = PALETTE.ink;
      ctx.font = '700 7px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(i === originIdx ? 'PSMA+' : i === 4 ? 'PSMA-' : 'Tumor', cx, cy + 25);
    }

    const srcX = 104 + originIdx * 94;
    const srcY = 128;

    if (isAlpha) {
      // 4 heavy alpha cannonball rays firing ~95 px (2-3 cell widths) with DSB sparks!
      const prog = (t * 0.9) % 1;
      const angles = [-0.25, 0.3, Math.PI - 0.25, Math.PI + 0.35];
      for (const a of angles) {
        const len = 108;
        const ex = srcX + Math.cos(a) * len * prog;
        const ey = srcY + Math.sin(a) * len * prog;
        ctx.strokeStyle = PALETTE.mut;
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.moveTo(srcX, srcY);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(ex, ey, 6, 0, Math.PI * 2);
        ctx.fillStyle = PALETTE.mut;
        ctx.fill();
      }
      drawBadge(ctx, srcX, 72, '4 α CANNONBALLS → CLUSTERED DNA DSBs!', PALETTE.mutSoft, PALETTE.mut, PALETTE.mutMid);
      drawBadge(ctx, 578, 128, 'SPARED OUTSIDE ~60 µm', PALETTE.rxSoft, PALETTE.rx, PALETTE.rxMid);
    } else {
      // Long wavy beta electron track zipping across all 7 cells (crossfire!)
      const prog = (t * 0.75) % 1;
      const maxX = srcX + prog * 430;
      ctx.strokeStyle = PALETTE.wt;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(srcX, srcY);
      for (let x = srcX; x <= maxX; x += 12) {
        ctx.lineTo(x, srcY + Math.sin(x * 0.08 + t * 5) * 14);
      }
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(maxX, srcY + Math.sin(maxX * 0.08 + t * 5) * 14, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.wt;
      ctx.fill();
      drawBadge(ctx, 480, 72, 'LONG ~2 mm CROSSFIRE HITS PSMA- NEIGHBORS (LOW-LET SSBs)', PALETTE.wtSoft, PALETTE.wt, PALETTE.wtMid);
    }

    // Bottom half: Organ Biodistribution Trade-Off (Small Ligand vs Full-Size mAb)
    drawRoundedBox(ctx, 18, 234, 364, 118, 10, PALETTE.brakeSoft, PALETTE.brakeMid, 1.5);
    ctx.fillStyle = PALETTE.brake;
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('SMALL LIGAND (~1 kDa: Pluvicto / 225Ac-PSMA-617)', 34, 256);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '500 9.5px "Inter", sans-serif';
    ctx.fillText('• Fast blood clearance → lower bone-marrow exposure', 34, 280);
    ctx.fillText('• Penetrates salivary glands (68% xerostomia w/ Ac-225)', 34, 300);
    ctx.fillText('• Filters through renal tubules → cumulative kidney dose', 34, 320);

    drawRoundedBox(ctx, 398, 234, 364, 118, 10, PALETTE.rxSoft, PALETTE.rxMid, 1.5);
    ctx.fillStyle = PALETTE.rx;
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.fillText('FULL-SIZE mAb (~150 kDa: 225Ac-J591 / CONV01-α)', 414, 256);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '500 9.5px "Inter", sans-serif';
    ctx.fillText('• Too large to enter salivary glands or kidney glomeruli', 414, 280);
    ctx.fillText('• Virtually eliminates severe dry mouth & renal injury', 414, 300);
    ctx.fillText('• Trade-off: marrow hematologic tox → managed by split dosing', 414, 320);
  }

  function tick(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    t += dt;

    ctx.clearRect(0, 0, SIM_W, SIM_H);

    if (tab === 'degraders') drawTabDegraders();
    else if (tab === 'mrna_sort') drawTabMrnaSort();
    else if (tab === 'viruses') drawTabViruses();
    else if (tab === 'dual_adc') drawTabDualAdc();
    else if (tab === 'epigenetics') drawTabEpigenetics();
    else drawTabRadiopharma();

    rafId = requestAnimationFrame(tick);
  }

  rafId = requestAnimationFrame(tick);

  return {
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
    },
  };
}
