// Chapter 7 Interactive Simulators & Biomanufacturing Visualizers:
// 1. mountTranslationalGauntletLab(container) — "Why Mouse Models Lie" 6-Stage Translational Gauntlet Simulator
// 2. mountCmcManufacturingLab(container)      — 5-Modality Biomanufacturing, CMC & Supply-Chain Reality Studio

const PALETTE = {
  paper: '#FAF9F6',
  paperTint: '#F3F1EB',
  paperDeep: '#EAE6DC',
  plate: '#FFFFFF',
  ink: '#18181B',
  inkSecondary: '#52525B',
  inkMuted: '#71717A',
  hairline: '#E4E4E7',
  hairlineStrong: '#D4D4D8',
  wt: '#1D4ED8',
  wtSoft: '#EFF6FF',
  wtBorder: '#BFDBFE',
  mut: '#B91C1C',
  mutSoft: '#FEF2F2',
  mutBorder: '#FECACA',
  brake: '#B45309',
  brakeSoft: '#FFFBEB',
  brakeBorder: '#FDE68A',
  rx: '#0F766E',
  rxSoft: '#F0FDFA',
  rxBorder: '#99F6E4',
  neo: '#4338CA',
  neoSoft: '#EEF2FF',
  neoBorder: '#C7D2FE',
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

function setupHiDpiCanvas(canvas, simW, simH, onResize) {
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
    if (typeof onResize === 'function') onResize();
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

function drawRoundedBox(ctx, x, y, w, h, r, fill, stroke, lineWidth = 1.25) {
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

function drawPill(ctx, x, y, w, h, fill, stroke, label, textColor = PALETTE.ink, fontSize = 9) {
  drawRoundedBox(ctx, x, y, w, h, h / 2, fill, stroke, 1.2);
  ctx.fillStyle = textColor;
  ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w / 2, y + h / 2 + 0.5);
  ctx.textBaseline = 'alphabetic';
}

function drawArrow(ctx, x1, y1, x2, y2, color = '#A1A1AA', width = 1.6, headLen = 6.5) {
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
  ctx.lineTo(x2 - headLen * Math.cos(angle - 0.42), y2 - headLen * Math.sin(angle - 0.42));
  ctx.lineTo(x2 - headLen * Math.cos(angle + 0.42), y2 - headLen * Math.sin(angle + 0.42));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function wrapCanvasText(ctx, text, x, y, maxW, lineH, maxLines = 4) {
  const words = String(text || '').split(' ');
  let line = '';
  let linesDrawn = 0;
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxW && line) {
      linesDrawn += 1;
      if (linesDrawn >= maxLines) {
        ctx.fillText(`${line.slice(0, Math.max(0, line.length - 1))}…`, x, y);
        return y + lineH;
      }
      ctx.fillText(line, x, y);
      line = words[i];
      y += lineH;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, x, y);
    y += lineH;
  }
  return y;
}

// ============================================================================
// 1. "Why Mouse Models Lie" Translational Gauntlet Simulator
// ============================================================================

const GAUNTLET_STAGES = [
  { id: '2d_plastic', num: 1, short: '2D Plastic', label: '1. 2D Plastic Cell Lines (DepMap / IC50)' },
  { id: '3d_pdo', num: 2, short: '3D PDO / ALI', label: '2. 3D Patient-Derived Organoids & ALI' },
  { id: 'cdx_pdx', num: 3, short: 'CDX / PDX (NSG)', label: '3. CDX / PDX Immunodeficient Mice (NSG)' },
  { id: 'syngeneic', num: 4, short: 'Syngeneic Mouse', label: '4. Syngeneic Murine Models (MC38/B16)' },
  { id: 'human_exvivo', num: 5, short: 'Human TMA / CRA', label: '5. Humanized & Ex Vivo TMA / CRA / MAPPs' },
  { id: 'nhp_mabel', num: 6, short: 'GLP NHP & MABEL', label: '6. GLP Cynomolgus Monkey & FIH MABEL' },
];

const GAUNTLET_MODALITIES = {
  small_mol: {
    id: 'small_mol',
    label: 'Targeted Small Molecule',
    example: 'PI3Kα / PI3Kδ / Kinase Inhibitor',
    tone: 'wt',
    stages: [
      {
        preclinicalReadout: 'IC50 = 12 nM · 98% Kill',
        humanReality: 'Insulin Surge Rebounds Tumor',
        fidelityPct: 32,
        alarmTitle: 'ENDOCRINE & NICHE BLIND SPOT',
        alarmLevel: 'mut',
        modelScore: 95,
        humanScore: 38,
        safetyModel: 96,
        safetyHuman: 52,
        alarms: [
          'PI3Kα insulin surge absent in 2D dish (Hopkins 2018)',
          'Misses lymphoid niche (PI3Kδ / duvelisib CLL biology)',
          'No 3D hypoxia gradient or hepatic CYP3A4 clearance',
        ],
        summary:
          '2D plastic lines (DepMap) nail cell-autonomous kinase potency (IC50 = 12 nM) but completely hide systemic PI3Kα hyperglycemia/insulin rebound and lymphoid stromal niches.',
      },
      {
        preclinicalReadout: '68% PDO Growth Arrest',
        humanReality: 'Concordant Intrinsic Sensitivity',
        fidelityPct: 74,
        alarmTitle: 'NO SYSTEMIC PK OR ENDOCRINE AXIS',
        alarmLevel: 'brake',
        modelScore: 72,
        humanScore: 64,
        safetyModel: 80,
        safetyHuman: 58,
        alarms: [
          'Captures real patient clonal architecture (Vlachogiannis 2018)',
          'Still lacks liver first-pass CYP3A4 & pancreatic insulin feedback',
          'Predicts intrinsic tumor response well; cannot predict systemic MTD',
        ],
        summary:
          '3D Patient-Derived Organoids preserve patient polarity, drug efflux, and clonal heterogeneity—predicting clinical drug sensitivity far better than 2D plastic, though lacking systemic organs.',
      },
      {
        preclinicalReadout: '100% NSG Tumor Cure!',
        humanReality: 'Partial Response + Gr 3 Tox',
        fidelityPct: 48,
        alarmTitle: '10× FASTER MURINE CLEARANCE & STROMA',
        alarmLevel: 'mut',
        modelScore: 98,
        humanScore: 46,
        safetyModel: 92,
        safetyHuman: 54,
        alarms: [
          '~10× faster mouse clearance allows extreme mg/kg dosing',
          'Mouse HGF / IL-6 fail to trigger human MET / STAT3 bypass',
          'NSG mice lack human immune editing & chronic human GI/marrow tox',
        ],
        summary:
          'NSG CDX/PDX mice often show dazzling 100% tumor cures because mice clear pills ~10× faster and mouse stromal ligands (HGF, IL-6) fail to activate human bypass pathways.',
      },
      {
        preclinicalReadout: '58% MC38 Regression',
        humanReality: 'Modest Immune-Modulated Activity',
        fidelityPct: 55,
        alarmTitle: 'MURINE ENZYME & IMMUNE DIVERGENCE',
        alarmLevel: 'brake',
        modelScore: 66,
        humanScore: 52,
        safetyModel: 78,
        safetyHuman: 60,
        alarms: [
          'Intact host immunity exposes PI3Kδ Treg vs myeloid trade-offs',
          'Murine Cyp3a isoforms diverge sharply from human CYP3A4',
          'Mouse tumors lack human-specific somatic mutation spectra',
        ],
        summary:
          'Syngeneic models reveal immune-microenvironment consequences of kinase blockade (such as Treg suppression), but murine CYP metabolism and target isoforms still differ from humans.',
      },
      {
        preclinicalReadout: 'Hepatic / hERG Risk Flagged',
        humanReality: 'Manageable via Pulsed / Selective Design',
        fidelityPct: 82,
        alarmTitle: 'HUMAN HEPATOCYTE & CHANNEL SCREEN',
        alarmLevel: 'rx',
        modelScore: 68,
        humanScore: 66,
        safetyModel: 70,
        safetyHuman: 72,
        alarms: [
          'Primary human hepatocytes expose CYP3A4 & DILI liabilities',
          'Human hERG / cardiac & marrow CFU assays quantify safety ceiling',
          'Guides mutant-selective chemistry (e.g., RLY-2608 sparing insulin)',
        ],
        summary:
          'Human primary hepatocytes, bone-marrow CFU progenitors, and ion-channel screens catch human-specific metabolic clearance and toxicity ceilings before animal GLP dosing.',
      },
      {
        preclinicalReadout: 'NOAEL / ICH S9 STD10 Cleared',
        humanReality: 'Predictable FIH Escalation (BOIN)',
        fidelityPct: 88,
        alarmTitle: 'CONCORDANT SMALL-MOLECULE FIH',
        alarmLevel: 'rx',
        modelScore: 72,
        humanScore: 70,
        safetyModel: 82,
        safetyHuman: 80,
        alarms: [
          'Rodent STD10 / NHP HNSTD safely anchors starting oncology dose',
          'Human PK scaling still requires unbound Cu(t) verification',
          'Project Optimus OBD optimization replaces blind MTD escalation',
        ],
        summary:
          'For pathway-blocking small molecules, GLP rodent/NHP toxicology combined with ICH S9 scaling (1/10 STD10 or 1/6 HNSTD) generally yields safe, predictable Phase 1 dose escalation.',
      },
    ],
  },
  tce_cart: {
    id: 'tce_cart',
    label: 'Human-Specific Masked TCE / CAR-T',
    example: 'CD19 CAR-T / Masked EGFR×CD3 TCE',
    tone: 'mut',
    stages: [
      {
        preclinicalReadout: 'EC50 = 4 pM (PBMC Co-Culture)',
        humanReality: 'Severe Off-Tumor & CRS Risk',
        fidelityPct: 24,
        alarmTitle: 'ZERO NORMAL-ORGAN SAFETY SIGNAL',
        alarmLevel: 'mut',
        modelScore: 96,
        humanScore: 62,
        safetyModel: 99,
        safetyHuman: 26,
        alarms: [
          '2D co-culture shows picomolar lysis with zero normal human organs',
          'Cannot measure solid-tumor collagen barrier or protease unmasking',
          'Hides on-target/off-tumor toxicity on rare healthy cell subsets',
        ],
        summary:
          'In 2D PBMC co-cultures, human CD3 engagers and CAR-T cells obliterate cancer cells at picomolar concentrations while displaying zero warning of off-tumor organ injury or CRS.',
      },
      {
        preclinicalReadout: 'ALI Organoid TIL Lysis',
        humanReality: 'Captures TME Penetration & Masking',
        fidelityPct: 68,
        alarmTitle: 'NO DISTANT HUMAN ORGANS PRESENT',
        alarmLevel: 'brake',
        modelScore: 76,
        humanScore: 66,
        safetyModel: 82,
        safetyHuman: 38,
        alarms: [
          'ALI organoids test protease unmasking inside real 3D human stroma',
          'Native TIL exhaustion mimics human solid-tumor resistance (Neal 2018)',
          'Still lacks normal human brain, lung, skin, and gut safety screens',
        ],
        summary:
          '3D PDOs and Air-Liquid Interface co-cultures realistically test whether a masked TCE unmasks in tumor stroma and activates exhausted TILs—but cannot detect distant normal-organ cross-reactivity.',
      },
      {
        preclinicalReadout: '100% NSG Cure · 0% Tox!',
        humanReality: 'FATAL Human Off-Tumor / ICANS!',
        fidelityPct: 14,
        alarmTitle: 'ZERO HUMAN NORMAL-ORGAN ANTIGENS',
        alarmLevel: 'mut',
        modelScore: 100,
        humanScore: 64,
        safetyModel: 100,
        safetyHuman: 18,
        alarms: [
          'DANGER: Mouse organs lack human CD3, EGFR, or high CD19!',
          'Lethal human-only toxicity passes NSG safety 100% SILENT',
          'Adoptive human PBMC grafts trigger rapid GvHD within 3–4 weeks',
        ],
        summary:
          'THE CLASSIC TRAP: A human-specific TCE or CAR-T cures 100% of NSG mice with zero weight loss strictly because healthy mouse lung, brain, and gut lack the human epitope.',
      },
      {
        preclinicalReadout: 'No Cross-Reactivity (Surrogate Req.)',
        humanReality: 'Surrogate Mask/Affinity Mismatch',
        fidelityPct: 38,
        alarmTitle: 'HUMAN BINDER BLIND TO MOUSE CD3',
        alarmLevel: 'mut',
        modelScore: 68,
        humanScore: 56,
        safetyModel: 76,
        safetyHuman: 34,
        alarms: [
          'Clinical human anti-CD3 does not bind mouse CD3ε',
          'Mouse surrogate TCE uses different epitope, affinity & protease profile',
          'Mouse brain mural cells express low Cd19 (misses human ICANS)',
        ],
        summary:
          'Because human CD3 bispecifics do not cross-react with mouse CD3, teams build murine surrogates—yet mouse protease levels and target expression (e.g., low mural Cd19) still mislead.',
      },
      {
        preclinicalReadout: 'ALARM: CD19+ Brain Pericytes & CRS!',
        humanReality: 'Catches ICANS & IL-6 Storm Early',
        fidelityPct: 86,
        alarmTitle: 'HUMAN TMA + scRNA ATLAS CATCHES TOX',
        alarmLevel: 'rx',
        modelScore: 70,
        humanScore: 66,
        safetyModel: 28,
        safetyHuman: 30,
        alarms: [
          'Human scRNA atlas / TMA IHC catches CD19+ brain pericytes (Parker 2020)',
          'Autologous human PBMC CRA quantifies IL-6 / IFN-γ CRS EC20',
          'MAPPs flags immunogenic sequences liable to cause neutralizing ADAs',
        ],
        summary:
          'Ex vivo human Tissue Microarrays, single-cell organ atlases (which uncovered CD19+ brain mural pericytes behind ICANS), and human PBMC CRAs finally expose human-only hazards.',
      },
      {
        preclinicalReadout: 'MABEL (10–30% PA) + Step-Up Dose',
        humanReality: 'Safe Clinical Escalation Achieved',
        fidelityPct: 92,
        alarmTitle: 'FDA MANDATED MABEL + STEP-UP GUARDRAIL',
        alarmLevel: 'rx',
        modelScore: 72,
        humanScore: 70,
        safetyModel: 84,
        safetyHuman: 82,
        alarms: [
          'FDA 17-TCE audit: NOAEL & RO overshoot human MTD (Saber 2017)',
          '10%–30% Pharmacologic Activity MABEL sets safe FIH micro-dose',
          'Intra-patient step-up priming desensitizes Grade 3–4 CRS',
        ],
        summary:
          'Pairing Cynomolgus monkey PK/tox with FDA-mandated MABEL (10%–30% human PBMC pharmacologic activity) and step-up priming turns lethal CRS risk into a controllable clinical protocol.',
      },
    ],
  },
  io_cytokine: {
    id: 'io_cytokine',
    label: 'Immunotherapy / Checkpoint / IL-2',
    example: 'Anti-CD28 Superagonist / IL-2 / PD-1',
    tone: 'brake',
    stages: [
      {
        preclinicalReadout: 'No Direct Tumor Killing',
        humanReality: 'Requires Host Immune Cascade',
        fidelityPct: 12,
        alarmTitle: 'ZERO IMMUNE SYSTEM IN 2D DISH',
        alarmLevel: 'mut',
        modelScore: 10,
        humanScore: 55,
        safetyModel: 100,
        safetyHuman: 35,
        alarms: [
          '2D monoculture completely misses checkpoint & cytokine mechanisms',
          'Soluble aqueous PBMC assays missed TGN1412 storm (Vessillier 2015)',
          'Cannot evaluate peripheral NK sinks or Treg expansion kinetics',
        ],
        summary:
          'Immunotherapies show zero activity in standard 2D cancer monocultures—and even aqueous human PBMC dishes missed TGN1412 because superagonist CD28 clustering required solid-phase presentation.',
      },
      {
        preclinicalReadout: 'Native TIL Activation in ALI PDO',
        humanReality: 'Models Intratumoral PD-1 Rescue',
        fidelityPct: 64,
        alarmTitle: 'NO PERIPHERAL NK SINK OR VASCULATURE',
        alarmLevel: 'brake',
        modelScore: 68,
        humanScore: 54,
        safetyModel: 84,
        safetyHuman: 40,
        alarms: [
          'ALI PDOs preserve native TILs & TCRs for PD-1/PD-L1 testing (Neal 2018)',
          'Cannot model lung endothelial capillary leak syndrome (CLS)',
          'Misses circulating peripheral NK-cell sink (non-α IL-2 bottleneck)',
        ],
        summary:
          'Air-Liquid Interface organoids capture intratumoral PD-1 blockade cleanly, yet lack systemic vasculature (capillary leak) and circulating NK-cell sinks that decide clinical IL-2 dosing.',
      },
      {
        preclinicalReadout: 'Inert (No Host T-Cells in NSG)',
        humanReality: 'Systemic Immune Activity & irAEs',
        fidelityPct: 10,
        alarmTitle: 'IMMUNODEFICIENT HOST IS BLIND',
        alarmLevel: 'mut',
        modelScore: 12,
        humanScore: 56,
        safetyModel: 100,
        safetyHuman: 32,
        alarms: [
          'NSG mice lack endogenous T, B, and NK cells entirely',
          'Cannot model checkpoint priming, colitis, myocarditis, or CRS',
          'Useless for IO efficacy unless reconstituted with human immune cells',
        ],
        summary:
          'Standard immunodeficient NSG xenograft mice lack functional adaptive immunity altogether—making them blind to both immunotherapy efficacy and immune-related adverse events.',
      },
      {
        preclinicalReadout: '85% MC38 Cure · Tolerated!',
        humanReality: '20% Human ORR + FcγR / IL-2R Drift',
        fidelityPct: 42,
        alarmTitle: '65 MYR IMMUNE-WIRING MISMATCH',
        alarmLevel: 'mut',
        modelScore: 86,
        humanScore: 28,
        safetyModel: 90,
        safetyHuman: 42,
        alarms: [
          'Mouse FcγR subclasses & Treg depletion fail to translate 1:1',
          'Mouse blood is 80% lymphocytes vs human 60% neutrophils (Mestas 2004)',
          'Inflamed MC38 exaggerates IO efficacy vs cold human solid tumors',
        ],
        summary:
          'Immunocompetent MC38 mice cure easily with checkpoints and IL-2 muteins, yet FcγR binding hierarchies, Treg density, and inflamed murine tumors routinely over-predict human solid-tumor ORR.',
      },
      {
        preclinicalReadout: 'Immobilized PBMC CRA: IL-2/IFN-γ Spike!',
        humanReality: 'Flags Cytokine Storm Before FIH',
        fidelityPct: 84,
        alarmTitle: 'SOLID-PHASE HUMAN PBMC ALARM',
        alarmLevel: 'rx',
        modelScore: 62,
        humanScore: 58,
        safetyModel: 22,
        safetyHuman: 24,
        alarms: [
          'Immobilized human PBMC assay catches CD4+ TEM cytokine storm',
          'Human CD8 vs NK vs Treg phospho-STAT5 profiling predicts IL-2 sink',
          'MAPPs screens mutein neo-epitopes for neutralizing ADA risk',
        ],
        summary:
          'Modern solid-phase/endothelial co-culture human PBMC CRAs and primary human lymphocyte pSTAT5 profiling directly expose effector-memory T-cell storms and peripheral NK sinks.',
      },
      {
        preclinicalReadout: 'TGN1412: NHP Safe at 50 mg/kg!',
        humanReality: 'HUMAN ICU STORM at 0.1 mg/kg (500×↓)',
        fidelityPct: 90,
        alarmTitle: 'MONKEY LACKS CD28 ON CD4+ TEM CELLS!',
        alarmLevel: 'mut',
        modelScore: 66,
        humanScore: 62,
        safetyModel: 98,
        safetyHuman: 10,
        alarms: [
          '2006 TGN1412: 6 volunteers hit ICU CRS at 1/500th NHP NOAEL!',
          'Cynomolgus CD4+ effector memory T cells lack CD28 (Eastwood 2010)',
          'Mandated global shift from NOAEL to MABEL for immune agonists',
        ],
        summary:
          'HISTORIC LESSON: Cynomolgus monkeys tolerated 50 mg/kg TGN1412 because monkey CD4+ effector memory T cells lack CD28—causing 6 human volunteers to crash at 0.1 mg/kg and birthing the MABEL rule.',
      },
    ],
  },
  stroma_adc: {
    id: 'stroma_adc',
    label: 'Stroma-Targeting ADC',
    example: 'Cleavable-Linker / Bystander ADC',
    tone: 'rx',
    stages: [
      {
        preclinicalReadout: 'Weak Kill (Low Antigen / No Stroma)',
        humanReality: 'Strong Bystander & Stroma Cleavage',
        fidelityPct: 30,
        alarmTitle: 'NO EXTRACELLULAR PROTEASE STROMA',
        alarmLevel: 'brake',
        modelScore: 34,
        humanScore: 72,
        safetyModel: 95,
        safetyHuman: 56,
        alarms: [
          '2D monoculture lacks CAF stroma & extracellular cathepsin/MMPs',
          'Misses bystander payload diffusion across heterogeneous tumor zones',
          'Cannot predict linker plasma stability or pulmonary macrophage ILD',
        ],
        summary:
          'On 2D plastic, stroma-activated and bystander ADCs often look deceptively weak because monolayer dishes lack cancer-associated fibroblasts, protease-rich ECM, and 3D neighbor killing.',
      },
      {
        preclinicalReadout: 'Deep 3D Bystander Spheroid Kill',
        humanReality: 'Captures Diffusion & Heterogeneity',
        fidelityPct: 72,
        alarmTitle: 'NO LIVER KUPFFER / LUNG ILD READOUT',
        alarmLevel: 'brake',
        modelScore: 78,
        humanScore: 70,
        safetyModel: 82,
        safetyHuman: 52,
        alarms: [
          '3D organoids accurately measure bystander killing in antigen-low cells',
          'Exposes real penetration barrier of 150 kDa IgG into dense spheroids',
          'Cannot detect liver Kupffer DAR-8 clearance or lung macrophage ILD',
        ],
        summary:
          '3D organoids excel at quantifying antibody diffusion gradients and bystander killing of antigen-low neighbors, while still missing systemic linker deconjugation and organ-specific ILD.',
      },
      {
        preclinicalReadout: '100% Cure · Zero Neutropenia!',
        humanReality: 'Human ILD, Neutropenia & Linker Drop',
        fidelityPct: 44,
        alarmTitle: 'MOUSE CES1C & ZERO HUMAN NORMAL AG',
        alarmLevel: 'mut',
        modelScore: 98,
        humanScore: 68,
        safetyModel: 94,
        safetyHuman: 48,
        alarms: [
          'Mouse plasma Ces1c enzyme artificially cleaves some val-cit linkers',
          'Zero human target binding in healthy mouse skin, cornea, or lung',
          'Underestimates human FcRn recycling & marrow/pulmonary payload tox',
        ],
        summary:
          'NSG xenografts exaggerate ADC therapeutic index: mouse organs lack human antigen, while mouse-specific plasma carboxylesterase (Ces1c) can distort linker stability in either direction.',
      },
      {
        preclinicalReadout: 'ICD + PD-1 Synergy (Surrogate)',
        humanReality: 'Payload Immunogenic Cell Death',
        fidelityPct: 56,
        alarmTitle: 'SURROGATE ANTIBODY & CES1C ARTIFACT',
        alarmLevel: 'brake',
        modelScore: 74,
        humanScore: 62,
        safetyModel: 80,
        safetyHuman: 54,
        alarms: [
          'Proves TOP1i / MMAE immunogenic cell death recruits host T cells',
          'Murine surrogate mAb alters internalization & DAR clearance kinetics',
          'Does not replicate human ocular (keratopathy) or lung ILD incidence',
        ],
        summary:
          'Syngeneic models help validate ADC + checkpoint combinations via immunogenic cell death, but surrogate murine binders and species-specific linker enzymes limit quantitative safety translation.',
      },
      {
        preclinicalReadout: 'Human TMA + Plasma Stability Clear',
        humanReality: 'Maps Low-Level Normal Tissue Risk',
        fidelityPct: 80,
        alarmTitle: 'EXPOSES LOW-DENSITY NORMAL EPITHELIA',
        alarmLevel: 'rx',
        modelScore: 74,
        humanScore: 70,
        safetyModel: 66,
        safetyHuman: 62,
        alarms: [
          'Human TMA IHC maps normal skin, cornea, gut & lung expression',
          'Human plasma stability assay eliminates mouse Ces1c artifact',
          'Human CD34+ marrow CFU assay predicts payload neutropenia ceiling',
        ],
        summary:
          'Human plasma stability testing (free of mouse Ces1c), normal-tissue TMA staining, and human marrow CFU assays pinpoint both on-target epithelial risk and free-payload hematologic ceilings.',
      },
      {
        preclinicalReadout: 'NHP HNSTD Flags Lung & Marrow Tox',
        humanReality: 'Calibrated FIH Dose + ILD Monitoring',
        fidelityPct: 86,
        alarmTitle: 'PRIMATE FcRn & PULMONARY ILD SIGNAL',
        alarmLevel: 'rx',
        modelScore: 74,
        humanScore: 70,
        safetyModel: 76,
        safetyHuman: 72,
        alarms: [
          'Cynomolgus monkey shares FcRn recycling & close antigen homology',
          'NHP histopathology detects pulmonary macrophage ILD & cytopenias',
          'ICH S9 1/6 HNSTD anchors FIH dosing with proactive steroid ILD rules',
        ],
        summary:
          'Because cynomolgus monkeys match human IgG FcRn half-life and often share cross-reactive target epitopes, GLP NHP tox catches marrow suppression and lung ILD patterns before Phase 1.',
      },
    ],
  },
};

export function mountTranslationalGauntletLab(container) {
  let activeModality = 'tce_cart';
  let activeStageIdx = 2; // Start on Stage 3 (NSG CDX/PDX "100% Cure" mirage!) for instant visual punch
  let autoPlaying = false;
  let autoTimer = 0;
  let rafId = null;
  let animT = 0;
  let lastTs = 0;

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 7.1 · INTERACTIVE PRECLINICAL TRANSLATION SIMULATOR</div>
          <div class="figure-title">"Why Mouse Models Lie": 6-Stage Preclinical Gauntlet vs. Human Phase 1/2 Reality</div>
        </div>
        <span class="badge badge-mut" data-tg="status-badge">Failure-Mode Alarm</span>
      </div>

      <div class="tme-control-groups">
        <div class="tme-group-row ctrl-strip-scroll" role="group" aria-label="Select test modality">
          <span class="tme-group-label">Test Modality</span>
          ${Object.values(GAUNTLET_MODALITIES)
            .map(
              (m) =>
                `<button type="button" class="ctrl-btn ${m.id === activeModality ? `active-${m.tone}` : ''}" data-tg-mod="${m.id}">${escapeHtml(m.label)}</button>`
            )
            .join('')}
        </div>
        <div class="tme-group-row ctrl-strip-scroll" role="group" aria-label="Select preclinical stage">
          <span class="tme-group-label">Gauntlet Stage</span>
          ${GAUNTLET_STAGES.map(
            (s, idx) =>
              `<button type="button" class="ctrl-btn ${idx === activeStageIdx ? 'active' : ''}" data-tg-stage="${idx}">${s.num}. ${escapeHtml(s.short)}</button>`
          ).join('')}
          <button type="button" class="ctrl-btn" data-tg="autorun" style="margin-left:auto;border-color:var(--rx);color:var(--rx);">▶ Auto-Run All 6</button>
        </div>
      </div>

      <div class="figure-body">
        <div class="tme-telemetry">
          <div class="telem-box">
            <div class="telem-label">Preclinical Readout</div>
            <div class="telem-val" data-tg="kpi-pre">—</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Human Phase 1/2 Reality</div>
            <div class="telem-val" data-tg="kpi-hum">—</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Human Predictive Fidelity</div>
            <div class="telem-val" data-tg="kpi-fid">—</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Primary Alarm / Insight</div>
            <div class="telem-val" data-tg="kpi-alarm" style="font-size:0.8rem;">—</div>
          </div>
        </div>

        <div class="canvas-stage" style="border:1px solid var(--hairline);">
          <canvas data-tg="canvas" width="780" height="450" aria-label="Interactive 6-stage preclinical translation simulator comparing mouse model predictions against human clinical trial reality"></canvas>
        </div>

        <div class="status-banner" data-tg="banner"></div>
      </div>

      <div class="figure-caption">
        <strong>How to use this simulator:</strong> Pick any of the four drug modalities and click through Stages 1–6 (or press <strong>Auto-Run All 6</strong>) to compare what the preclinical assay predicts on the left against actual human Phase 1/2 clinical reality on the right. Notice how immunodeficient NSG mice (Stage 3) report "100% Tumor Cure" with zero toxicity for human-specific TCEs/CAR-T, and how Cynomolgus monkeys (Stage 6) missed the 2006 <code>TGN1412</code> cytokine storm because monkey <code>CD4+</code> effector memory T cells lack <code>CD28</code>.
      </div>
    </div>
  `;

  const canvas = container.querySelector('[data-tg="canvas"]');
  const badgeEl = container.querySelector('[data-tg="status-badge"]');
  const bannerEl = container.querySelector('[data-tg="banner"]');
  const kpiPre = container.querySelector('[data-tg="kpi-pre"]');
  const kpiHum = container.querySelector('[data-tg="kpi-hum"]');
  const kpiFid = container.querySelector('[data-tg="kpi-fid"]');
  const kpiAlarm = container.querySelector('[data-tg="kpi-alarm"]');
  const autoBtn = container.querySelector('[data-tg="autorun"]');

  const SIM_W = 780;
  const SIM_H = 450;
  const { ctx, ro } = setupHiDpiCanvas(canvas, SIM_W, SIM_H);

  // Hitboxes for clicking stage nodes directly on canvas
  const stageNodes = GAUNTLET_STAGES.map((s, idx) => ({
    idx,
    x: 24 + idx * 124,
    y: 16,
    w: 112,
    h: 44,
  }));

  function updateDomState() {
    const mod = GAUNTLET_MODALITIES[activeModality];
    const st = mod.stages[activeStageIdx];

    container.querySelectorAll('[data-tg-mod]').forEach((btn) => {
      const id = btn.dataset.tgMod;
      const m = GAUNTLET_MODALITIES[id];
      btn.className = `ctrl-btn ${id === activeModality ? `active-${m.tone}` : ''}`;
    });
    container.querySelectorAll('[data-tg-stage]').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.tgStage) === activeStageIdx);
    });
    autoBtn.textContent = autoPlaying ? '■ Stop Auto-Run' : '▶ Auto-Run All 6';

    kpiPre.textContent = st.preclinicalReadout;
    kpiPre.style.color = st.modelScore >= 85 ? PALETTE.rx : PALETTE.ink;

    kpiHum.textContent = st.humanReality;
    kpiHum.style.color =
      st.alarmLevel === 'mut' ? PALETTE.mut : st.alarmLevel === 'brake' ? PALETTE.brake : PALETTE.rx;

    kpiFid.textContent = `${st.fidelityPct}%`;
    kpiFid.style.color =
      st.fidelityPct >= 75 ? PALETTE.rx : st.fidelityPct >= 50 ? PALETTE.brake : PALETTE.mut;

    kpiAlarm.textContent = st.alarmTitle;
    kpiAlarm.style.color =
      st.alarmLevel === 'mut' ? PALETTE.mut : st.alarmLevel === 'brake' ? PALETTE.brake : PALETTE.rx;

    if (st.alarmLevel === 'mut') {
      badgeEl.className = 'badge badge-mut';
      badgeEl.textContent = 'Critical Translation Blind Spot';
    } else if (st.alarmLevel === 'brake') {
      badgeEl.className = 'badge badge-brake';
      badgeEl.textContent = 'Partial Fidelity · Caution';
    } else {
      badgeEl.className = 'badge badge-rx';
      badgeEl.textContent = 'High Human Concordance';
    }

    bannerEl.innerHTML = `<strong>${escapeHtml(mod.label)} (${escapeHtml(mod.example)}) · ${escapeHtml(GAUNTLET_STAGES[activeStageIdx].label)}:</strong> ${escapeHtml(st.summary)}`;
  }

  function drawStageVisual(stageIdx, mod, st, t) {
    // Left card area: x=24..394, y=78..430 (w=370, h=352)
    const lx = 24;
    const ly = 78;
    const lw = 370;
    const lh = 352;
    drawRoundedBox(ctx, lx, ly, lw, lh, 8, PALETTE.paper, PALETTE.hairline, 1.2);

    // Header
    ctx.fillStyle = PALETTE.inkMuted;
    ctx.font = '600 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`STAGE ${stageIdx + 1} PRECLINICAL MODEL`, lx + 14, ly + 20);

    ctx.fillStyle = PALETTE.ink;
    ctx.font = '600 13.5px "Newsreader", Georgia, serif';
    ctx.fillText(GAUNTLET_STAGES[stageIdx].label.replace(/^\d+\.\s*/, ''), lx + 14, ly + 38);

    // Inner diagram stage box
    const dx = lx + 14;
    const dy = ly + 50;
    const dw = lw - 28;
    const dh = 216;
    drawRoundedBox(ctx, dx, dy, dw, dh, 6, PALETTE.plate, PALETTE.hairline, 1);

    const cx = dx + dw / 2;
    const cy = dy + dh / 2;
    const pulse = 0.5 + 0.5 * Math.sin(t * 3.2);

    if (stageIdx === 0) {
      // Stage 1: 2D Plastic Petri Dish (DepMap / IC50)
      ctx.save();
      ctx.strokeStyle = PALETTE.hairlineStrong;
      ctx.fillStyle = '#F8FAFC';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 16, 128, 52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 4, 128, 48, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Flat monolayer cells
      for (let i = 0; i < 18; i++) {
        const angle = (i / 18) * Math.PI * 2;
        const rad = i % 3 === 0 ? 34 : i % 3 === 1 ? 72 : 102;
        const cellX = cx + Math.cos(angle + i * 0.3) * rad;
        const cellY = cy + 16 + Math.sin(angle + i * 0.3) * (rad * 0.34);
        const dying = mod.id !== 'io_cytokine' && (i + Math.floor(t * 2)) % 3 !== 0;
        ctx.fillStyle = dying ? 'rgba(15, 118, 110, 0.25)' : 'rgba(185, 28, 28, 0.72)';
        ctx.strokeStyle = dying ? PALETTE.rx : PALETTE.mut;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(cellX, cellY, 9, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Pipette drop
      const dropY = dy + 22 + ((t * 58) % 62);
      ctx.fillStyle = PALETTE.wt;
      ctx.beginPath();
      ctx.arc(cx, dropY, 4.5, 0, Math.PI * 2);
      ctx.fill();

      drawPill(ctx, dx + 10, dy + 10, 126, 20, PALETTE.wtSoft, PALETTE.wtBorder, '2D FLAT MONOLAYER', PALETTE.wt, 8.5);
      drawPill(
        ctx,
        dx + dw - 144,
        dy + 10,
        134,
        20,
        PALETTE.mutSoft,
        PALETTE.mutBorder,
        '0% STROMA · 0% INSULIN',
        PALETTE.mut,
        8.2
      );

      ctx.fillStyle = PALETTE.inkSecondary;
      ctx.font = '500 9.5px "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Uniform O₂ & drug diffusion · No host immune or endocrine loop', cx, dy + dh - 14);
      ctx.restore();
    } else if (stageIdx === 1) {
      // Stage 2: 3D Patient-Derived Organoid + ALI TIL Co-Culture
      ctx.save();
      // Air-Liquid Interface line
      ctx.strokeStyle = PALETTE.wtBorder;
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(dx + 16, cy + 4);
      ctx.lineTo(dx + dw - 16, cy + 4);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = PALETTE.wt;
      ctx.font = '600 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText('AIR-LIQUID INTERFACE (ALI)', dx + dw - 16, cy - 2);

      // 3D Organoid sphere with outer normoxic ring and inner hypoxic lumen
      const grad = ctx.createRadialGradient(cx - 10, cy - 4, 8, cx, cy + 4, 62);
      grad.addColorStop(0, '#FEE2E2');
      grad.addColorStop(0.55, '#FECACA');
      grad.addColorStop(1, '#FCA5A5');
      ctx.fillStyle = grad;
      ctx.strokeStyle = PALETTE.mut;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy + 4, 58, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Glandular epithelial cells ringing organoid
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2 + t * 0.12;
        const ex = cx + Math.cos(a) * 44;
        const ey = cy + 4 + Math.sin(a) * 44;
        ctx.fillStyle = i % 4 === 0 ? PALETTE.brake : PALETTE.mut;
        ctx.beginPath();
        ctx.arc(ex, ey, 7.5, 0, Math.PI * 2);
        ctx.fill();
      }
      // Inner necrotic/hypoxic core
      ctx.fillStyle = 'rgba(24, 24, 27, 0.14)';
      ctx.beginPath();
      ctx.arc(cx, cy + 4, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = PALETTE.ink;
      ctx.font = '600 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('3D HYPOXIC', cx, cy + 2);
      ctx.fillText('LUMEN', cx, cy + 12);

      // Embedded autologous TILs orbiting & infiltrating
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2 - t * 0.55;
        const r = 68 + Math.sin(t * 2.2 + i) * 9;
        const tx = cx + Math.cos(a) * r;
        const ty = cy + 4 + Math.sin(a) * r * 0.72;
        ctx.fillStyle = PALETTE.rx;
        ctx.beginPath();
        ctx.arc(tx, ty, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      drawPill(ctx, dx + 10, dy + 10, 146, 20, PALETTE.rxSoft, PALETTE.rxBorder, 'NATIVE PATIENT CLONES', PALETTE.rx, 8.2);
      drawPill(ctx, dx + 10, dy + dh - 30, 128, 20, PALETTE.wtSoft, PALETTE.wtBorder, 'EMBEDDED TILs (TCR)', PALETTE.wt, 8.2);
      drawPill(ctx, dx + dw - 134, dy + dh - 30, 124, 20, PALETTE.brakeSoft, PALETTE.brakeBorder, 'NO SYSTEMIC ORGANS', PALETTE.brake, 8.2);
      ctx.restore();
    } else if (stageIdx === 2) {
      // Stage 3: CDX / PDX Immunodeficient NSG Mouse ("100% CURE!" mirage)
      ctx.save();
      // Stylized clean NSG mouse silhouette
      const mx = cx - 22;
      const my = cy + 10;
      ctx.fillStyle = '#F4F4F5';
      ctx.strokeStyle = '#71717A';
      ctx.lineWidth = 1.8;
      // Body
      ctx.beginPath();
      ctx.ellipse(mx, my, 76, 40, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Head
      ctx.beginPath();
      ctx.ellipse(mx + 74, my - 10, 26, 17, 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Ear
      ctx.beginPath();
      ctx.ellipse(mx + 60, my - 28, 10, 13, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Tail
      ctx.beginPath();
      ctx.moveTo(mx - 74, my + 4);
      ctx.bezierCurveTo(mx - 104, my + 16, mx - 110, my - 18, mx - 96, my - 30);
      ctx.stroke();
      // Eye
      ctx.fillStyle = PALETTE.mut;
      ctx.beginPath();
      ctx.arc(mx + 84, my - 13, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Shrinking human xenograft flank tumor
      const shrink = mod.id === 'io_cytokine' ? 1 : 0.35 + 0.65 * (0.5 + 0.5 * Math.cos(t * 1.4));
      const tumR = 9 + 15 * shrink;
      ctx.fillStyle = mod.id === 'io_cytokine' ? 'rgba(185, 28, 28, 0.78)' : 'rgba(15, 118, 110, 0.25)';
      ctx.strokeStyle = mod.id === 'io_cytokine' ? PALETTE.mut : PALETTE.rx;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(mx - 12, my - 2, tumR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = PALETTE.ink;
      ctx.font = '700 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(mod.id === 'io_cytokine' ? 'NO T-CELLS' : 'HUMAN PDX', mx - 12, my + 2);

      // Glowing Mirage Banner
      if (mod.id !== 'io_cytokine') {
        drawPill(
          ctx,
          dx + 12,
          dy + 10,
          172,
          22,
          PALETTE.rxSoft,
          PALETTE.rx,
          'MOUSE READOUT: "100% CURE!"',
          PALETTE.rx,
          8.5
        );
      } else {
        drawPill(
          ctx,
          dx + 12,
          dy + 10,
          178,
          22,
          PALETTE.brakeSoft,
          PALETTE.brake,
          'NSG: ZERO ADAPTIVE T-CELLS',
          PALETTE.brake,
          8.5
        );
      }

      // Flashing Warning Pill
      const flashBg = pulse > 0.5 ? PALETTE.mutSoft : '#FFFFFF';
      drawPill(
        ctx,
        dx + dw - 148,
        dy + 10,
        138,
        22,
        flashBg,
        PALETTE.mut,
        '0% HUMAN NORMAL Ag',
        PALETTE.mut,
        8.2
      );

      // Bottom flags
      drawPill(ctx, dx + 10, dy + dh - 30, 152, 20, PALETTE.brakeSoft, PALETTE.brakeBorder, '10× MURINE CLEARANCE', PALETTE.brake, 8);
      drawPill(ctx, dx + dw - 166, dy + dh - 30, 156, 20, PALETTE.mutSoft, PALETTE.mutBorder, 'WRONG MOUSE HGF / IL-6', PALETTE.mut, 8);
      ctx.restore();
    } else if (stageIdx === 3) {
      // Stage 4: Syngeneic Immunocompetent Mouse (MC38 / B16)
      ctx.save();
      drawPill(ctx, dx + 10, dy + 10, 150, 20, PALETTE.wtSoft, PALETTE.wtBorder, 'INTACT MOUSE IMMUNITY', PALETTE.wt, 8.2);
      drawPill(ctx, dx + dw - 162, dy + 10, 152, 20, PALETTE.mutSoft, PALETTE.mutBorder, '65 MYR RECEPTOR DRIFT', PALETTE.mut, 8.2);

      // Two side-by-side comparison boxes inside diagram: Mouse Receptor vs Human Receptor
      const b1x = dx + 14;
      const b2x = cx + 10;
      const by = dy + 44;
      const bw = dw / 2 - 24;
      const bh = 122;

      drawRoundedBox(ctx, b1x, by, bw, bh, 6, PALETTE.paper, PALETTE.hairlineStrong, 1);
      drawRoundedBox(ctx, b2x, by, bw, bh, 6, PALETTE.wtSoft, PALETTE.wtBorder, 1);

      ctx.fillStyle = PALETTE.ink;
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('MOUSE (MC38 / C57BL/6)', b1x + bw / 2, by + 18);
      ctx.fillStyle = PALETTE.wt;
      ctx.fillText('HUMAN PATIENT', b2x + bw / 2, by + 18);

      const rows = [
        ['FcγRIV / Treg', 'FcγRIIIa / IIa'],
        ['80% Lymphocyte', '60% Neutrophil'],
        ['Mouse CD3/IL-2R', 'Human CD3/IL-2R'],
      ];
      ctx.font = '500 9px "Inter", sans-serif';
      rows.forEach((r, idx) => {
        const ry = by + 44 + idx * 28;
        ctx.fillStyle = PALETTE.inkSecondary;
        ctx.fillText(r[0], b1x + bw / 2, ry);
        ctx.fillStyle = PALETTE.ink;
        ctx.fillText(r[1], b2x + bw / 2, ry);

        // Mismatch spark in middle
        ctx.fillStyle = PALETTE.mut;
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.fillText('≠', cx, ry);
        ctx.font = '500 9px "Inter", sans-serif';
      });

      ctx.fillStyle = PALETTE.inkSecondary;
      ctx.font = '500 9.5px "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Surrogate mouse antibodies rarely match clinical human affinity or tox', cx, dy + dh - 14);
      ctx.restore();
    } else if (stageIdx === 4) {
      // Stage 5: Ex Vivo Human Tissue Microarray (TMA) + Autologous Whole-Blood CRA / MAPPs
      ctx.save();
      drawPill(ctx, dx + 10, dy + 10, 152, 20, PALETTE.rxSoft, PALETTE.rxBorder, 'HUMAN TMA IHC + scRNA', PALETTE.rx, 8.2);
      drawPill(ctx, dx + dw - 156, dy + 10, 146, 20, PALETTE.wtSoft, PALETTE.wtBorder, 'PBMC CRA + MAPPs QC', PALETTE.wt, 8.2);

      // Left sub-grid: 3x3 Human Tissue Microarray spots
      const organs = ['Heart', 'Lung', 'Liver', 'Brain*', 'Gut', 'Skin', 'Kidney', 'Marrow', 'Tumor'];
      const gx = dx + 18;
      const gy = dy + 46;
      for (let i = 0; i < 9; i++) {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const sx = gx + col * 52 + 22;
        const sy = gy + row * 48 + 18;
        const isTumor = i === 8;
        const isBrainHit = i === 3 && mod.id === 'tce_cart';
        const isLiverHit = i === 2 && mod.id === 'small_mol';
        const isLungHit = i === 1 && mod.id === 'stroma_adc';
        const hit = isBrainHit || isLiverHit || isLungHit;

        ctx.fillStyle = isTumor
          ? PALETTE.rxSoft
          : hit
          ? pulse > 0.45
            ? '#FEE2E2'
            : PALETTE.mutSoft
          : '#F4F4F5';
        ctx.strokeStyle = isTumor ? PALETTE.rx : hit ? PALETTE.mut : '#D4D4D8';
        ctx.lineWidth = hit || isTumor ? 2 : 1.1;
        ctx.beginPath();
        ctx.arc(sx, sy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        if (hit) {
          ctx.fillStyle = PALETTE.mut;
          ctx.beginPath();
          ctx.arc(sx, sy, 4 + 2 * pulse, 0, Math.PI * 2);
          ctx.fill();
        } else if (isTumor) {
          ctx.fillStyle = PALETTE.rx;
          ctx.beginPath();
          ctx.arc(sx, sy, 5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = hit ? PALETTE.mut : PALETTE.inkSecondary;
        ctx.font = `${hit ? '700' : '500'} 8px "JetBrains Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(organs[i], sx, sy + 24);
      }

      // Right sub-panel: Cytokine Release Bar Meter (IL-6, IFN-γ, TNF-α)
      const cx0 = dx + 190;
      const cy0 = dy + 46;
      const cw = dw - 204;
      drawRoundedBox(ctx, cx0, cy0, cw, 142, 6, PALETTE.paper, PALETTE.hairline, 1);
      ctx.fillStyle = PALETTE.ink;
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('HUMAN PBMC CRA', cx0 + 10, cy0 + 18);

      const cytokines =
        mod.id === 'tce_cart' || mod.id === 'io_cytokine'
          ? [
              { name: 'IL-6', val: 0.88, col: PALETTE.mut },
              { name: 'IFN-γ', val: 0.92, col: PALETTE.mut },
              { name: 'TNF-α', val: 0.76, col: PALETTE.brake },
            ]
          : [
              { name: 'IL-6', val: 0.16, col: PALETTE.rx },
              { name: 'IFN-γ', val: 0.14, col: PALETTE.rx },
              { name: 'MAPPs', val: 0.28, col: PALETTE.wt },
            ];

      cytokines.forEach((c, idx) => {
        const by = cy0 + 38 + idx * 32;
        ctx.fillStyle = PALETTE.inkSecondary;
        ctx.font = '600 8.5px "JetBrains Mono", monospace';
        ctx.fillText(c.name, cx0 + 10, by);
        drawRoundedBox(ctx, cx0 + 10, by + 5, cw - 20, 10, 4, PALETTE.paperDeep, null);
        const animW = (cw - 20) * c.val * (0.92 + 0.08 * pulse);
        drawRoundedBox(ctx, cx0 + 10, by + 5, animW, 10, 4, c.col, null);
      });

      ctx.fillStyle = PALETTE.mut;
      ctx.font = '600 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(
        mod.id === 'tce_cart'
          ? '*CD19+ Brain Pericytes caught (Parker 2020)'
          : 'Human-specific tissue & cytokine risks caught pre-FIH',
        cx,
        dy + dh - 10
      );
      ctx.restore();
    } else {
      // Stage 6: GLP Cynomolgus Monkey & NOAEL vs MABEL Dose Ladder
      ctx.save();
      drawPill(ctx, dx + 10, dy + 10, 152, 20, PALETTE.wtSoft, PALETTE.wtBorder, 'NOAEL vs. MABEL LADDER', PALETTE.wt, 8.2);
      drawPill(
        ctx,
        dx + dw - 156,
        dy + 10,
        146,
        20,
        mod.id === 'io_cytokine' ? PALETTE.mutSoft : PALETTE.rxSoft,
        mod.id === 'io_cytokine' ? PALETTE.mut : PALETTE.rx,
        mod.id === 'io_cytokine' ? 'TGN1412: 500× TRAP!' : 'MABEL 10–30% PA SAFE',
        mod.id === 'io_cytokine' ? PALETTE.mut : PALETTE.rx,
        8.2
      );

      // Dose-response plot comparing NHP curve vs Human PBMC activation curve
      const px = dx + 42;
      const py = dy + 44;
      const pw = dw - 60;
      const ph = 132;
      ctx.strokeStyle = PALETTE.hairlineStrong;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px, py + ph);
      ctx.lineTo(px + pw, py + ph);
      ctx.stroke();

      // Axis labels
      ctx.fillStyle = PALETTE.inkMuted;
      ctx.font = '600 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Log Dose (mg/kg) →', px + pw / 2, py + ph + 16);
      ctx.save();
      ctx.translate(px - 24, py + ph / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText('Activation %', 0, 0);
      ctx.restore();

      const drawSigmoid = (xMid, slope, color, dashed) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.2;
        if (dashed) ctx.setLineDash([5, 3]);
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const frac = i / 60;
          const yVal = 1 / (1 + Math.exp(-slope * (frac - xMid)));
          const sx = px + frac * pw;
          const sy = py + ph - yVal * (ph - 12) - 4;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
        ctx.restore();
      };

      const isBiologicShift = mod.id === 'io_cytokine' || mod.id === 'tce_cart';
      // Human activation curve (far left for superagonist/TCE!)
      drawSigmoid(isBiologicShift ? 0.28 : 0.56, 14, PALETTE.mut, false);
      // Monkey NOAEL / tox curve (far right for TGN1412!)
      drawSigmoid(isBiologicShift ? 0.78 : 0.62, 13, PALETTE.wt, true);

      // MABEL vertical marker (10-30% PA on human curve)
      const mabelX = px + (isBiologicShift ? 0.19 : 0.45) * pw;
      ctx.strokeStyle = PALETTE.rx;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(mabelX, py + 4);
      ctx.lineTo(mabelX, py + ph);
      ctx.stroke();
      ctx.fillStyle = PALETTE.rx;
      ctx.font = '700 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('MABEL', mabelX + 4, py + 15);

      // NHP NOAEL/10 vertical marker
      const noaelX = px + (isBiologicShift ? 0.58 : 0.52) * pw;
      ctx.strokeStyle = PALETTE.brake;
      ctx.setLineDash([3, 2]);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(noaelX, py + 4);
      ctx.lineTo(noaelX, py + ph);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = PALETTE.brake;
      ctx.fillText('NHP NOAEL÷10', noaelX + 4, py + 28);

      // Legend
      ctx.fillStyle = PALETTE.mut;
      ctx.fillText('— Human CRS/PA', px + 6, py + ph - 8);
      ctx.fillStyle = PALETTE.wt;
      ctx.fillText('--- Cyno NHP Tox', px + pw - 96, py + ph - 8);

      ctx.fillStyle = PALETTE.inkSecondary;
      ctx.font = '500 8.5px "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        isBiologicShift
          ? 'NHP NOAEL÷10 lands at 100% human storm → MABEL is mandatory'
          : 'For small molecules, NHP & human curves align closely under ICH S9',
        cx,
        dy + dh - 4
      );
      ctx.restore();
    }

    // Bottom score meters inside left card
    const barY = ly + 280;
    ctx.fillStyle = PALETTE.inkMuted;
    ctx.font = '600 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('MODEL PREDICTED EFFICACY', lx + 14, barY);
    ctx.textAlign = 'right';
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText(`${st.modelScore}%`, lx + lw - 14, barY);
    drawRoundedBox(ctx, lx + 14, barY + 6, lw - 28, 9, 4, PALETTE.paperDeep, null);
    drawRoundedBox(ctx, lx + 14, barY + 6, ((lw - 28) * st.modelScore) / 100, 9, 4, PALETTE.wt, null);

    const barY2 = barY + 32;
    ctx.fillStyle = PALETTE.inkMuted;
    ctx.textAlign = 'left';
    ctx.fillText('MODEL PREDICTED SAFETY', lx + 14, barY2);
    ctx.textAlign = 'right';
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText(`${st.safetyModel}%`, lx + lw - 14, barY2);
    drawRoundedBox(ctx, lx + 14, barY2 + 6, lw - 28, 9, 4, PALETTE.paperDeep, null);
    drawRoundedBox(ctx, lx + 14, barY2 + 6, ((lw - 28) * st.safetyModel) / 100, 9, 4, PALETTE.rx, null);
  }

  function drawHumanRealityPanel(mod, st, t) {
    // Right card area: x=408..756, y=78..430 (w=348, h=352)
    const rx = 408;
    const ry = 78;
    const rw = 348;
    const rh = 352;
    const isDanger = st.alarmLevel === 'mut';
    const isWarn = st.alarmLevel === 'brake';
    const accent = isDanger ? PALETTE.mut : isWarn ? PALETTE.brake : PALETTE.rx;
    const softBg = isDanger ? PALETTE.mutSoft : isWarn ? PALETTE.brakeSoft : PALETTE.rxSoft;
    const borderCol = isDanger ? PALETTE.mutBorder : isWarn ? PALETTE.brakeBorder : PALETTE.rxBorder;

    drawRoundedBox(ctx, rx, ry, rw, rh, 8, PALETTE.plate, borderCol, 1.5);

    ctx.fillStyle = accent;
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('ACTUAL HUMAN PHASE 1/2 REALITY', rx + 14, ry + 20);

    ctx.fillStyle = PALETTE.ink;
    ctx.font = '600 13.5px "Newsreader", Georgia, serif';
    ctx.fillText(st.humanReality, rx + 14, ry + 38);

    // Side-by-side Divergence Gauge
    const gapEff = Math.abs(st.modelScore - st.humanScore);
    const gapSaf = Math.abs(st.safetyModel - st.safetyHuman);
    const maxGap = Math.max(gapEff, gapSaf);

    drawRoundedBox(ctx, rx + 14, ry + 50, rw - 28, 86, 6, PALETTE.paper, PALETTE.hairline, 1);

    // Human Efficacy vs Model marker
    const mY1 = ry + 68;
    ctx.fillStyle = PALETTE.inkMuted;
    ctx.font = '600 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('ACTUAL HUMAN EFFICACY', rx + 24, mY1);
    ctx.textAlign = 'right';
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText(`${st.humanScore}% (Model ${st.modelScore}%)`, rx + rw - 24, mY1);
    const bw = rw - 48;
    drawRoundedBox(ctx, rx + 24, mY1 + 6, bw, 9, 4, PALETTE.paperDeep, null);
    drawRoundedBox(ctx, rx + 24, mY1 + 6, (bw * st.humanScore) / 100, 9, 4, PALETTE.wt, null);
    // Dashed tick for where model predicted
    const predX1 = rx + 24 + (bw * st.modelScore) / 100;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(predX1, mY1 + 3);
    ctx.lineTo(predX1, mY1 + 18);
    ctx.stroke();

    // Human Safety vs Model marker
    const mY2 = ry + 106;
    ctx.fillStyle = PALETTE.inkMuted;
    ctx.textAlign = 'left';
    ctx.fillText('ACTUAL HUMAN SAFETY MARGIN', rx + 24, mY2);
    ctx.textAlign = 'right';
    ctx.fillStyle = st.safetyHuman < 45 ? PALETTE.mut : PALETTE.ink;
    ctx.fillText(`${st.safetyHuman}% (Model ${st.safetyModel}%)`, rx + rw - 24, mY2);
    drawRoundedBox(ctx, rx + 24, mY2 + 6, bw, 9, 4, PALETTE.paperDeep, null);
    drawRoundedBox(
      ctx,
      rx + 24,
      mY2 + 6,
      (bw * st.safetyHuman) / 100,
      9,
      4,
      st.safetyHuman < 45 ? PALETTE.mut : st.safetyHuman < 65 ? PALETTE.brake : PALETTE.rx,
      null
    );
    const predX2 = rx + 24 + (bw * st.safetyModel) / 100;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(predX2, mY2 + 3);
    ctx.lineTo(predX2, mY2 + 18);
    ctx.stroke();

    // Explicit Failure-Mode Alarm Box
    const pulse = 0.5 + 0.5 * Math.sin(t * 4);
    const boxY = ry + 148;
    const boxH = 148;
    drawRoundedBox(ctx, rx + 14, boxY, rw - 28, boxH, 6, softBg, accent, isDanger ? 1.5 + 0.5 * pulse : 1.2);

    ctx.fillStyle = accent;
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    const prefix = isDanger ? '▲ FAILURE-MODE ALARM · ' : isWarn ? '◆ PARTIAL MODEL GAP · ' : '✓ TRANSLATIONAL GUARDRAIL · ';
    ctx.fillText(prefix + st.alarmTitle, rx + 24, boxY + 20);

    let lineY = boxY + 40;
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '500 10.5px "Inter", sans-serif';
    for (const item of st.alarms) {
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(rx + 27, lineY - 3.5, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = PALETTE.ink;
      lineY = wrapCanvasText(ctx, item, rx + 36, lineY, rw - 64, 14, 2) + 6;
    }

    // Bottom Translation Gap Readout Strip
    const footY = ry + 308;
    drawRoundedBox(ctx, rx + 14, footY, rw - 28, 30, 5, PALETTE.paperTint, PALETTE.hairline, 1);
    ctx.fillStyle = PALETTE.inkSecondary;
    ctx.font = '600 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`PREDICTION-REALITY DIVERGENCE: ${maxGap} PTS`, rx + 24, footY + 19);
    ctx.textAlign = 'right';
    ctx.fillStyle = accent;
    ctx.fillText(maxGap >= 45 ? 'HIGH CLINICAL RISK' : maxGap >= 20 ? 'MODERATE GAP' : 'ALIGNED', rx + rw - 24, footY + 19);
  }

  function renderFrame(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    animT += dt;

    if (autoPlaying) {
      autoTimer += dt;
      if (autoTimer >= 2.8) {
        autoTimer = 0;
        activeStageIdx = (activeStageIdx + 1) % GAUNTLET_STAGES.length;
        updateDomState();
      }
    }

    const mod = GAUNTLET_MODALITIES[activeModality];
    const st = mod.stages[activeStageIdx];

    ctx.clearRect(0, 0, SIM_W, SIM_H);
    ctx.fillStyle = PALETTE.plate;
    ctx.fillRect(0, 0, SIM_W, SIM_H);

    // Top 6-Stage Gauntlet Pipeline Strip
    for (let i = 0; i < stageNodes.length; i++) {
      const node = stageNodes[i];
      const nSt = mod.stages[i];
      const isCur = i === activeStageIdx;
      const col = nSt.alarmLevel === 'mut' ? PALETTE.mut : nSt.alarmLevel === 'brake' ? PALETTE.brake : PALETTE.rx;
      const bg = isCur
        ? nSt.alarmLevel === 'mut'
          ? PALETTE.mutSoft
          : nSt.alarmLevel === 'brake'
          ? PALETTE.brakeSoft
          : PALETTE.rxSoft
        : PALETTE.paper;

      drawRoundedBox(ctx, node.x, node.y, node.w, node.h, 6, bg, isCur ? col : PALETTE.hairlineStrong, isCur ? 2 : 1);

      // Connector arrow
      if (i < stageNodes.length - 1) {
        drawArrow(ctx, node.x + node.w + 1, node.y + node.h / 2, node.x + node.w + 11, node.y + node.h / 2, PALETTE.hairlineStrong, 1.4, 4.5);
      }

      // Stage dot & label
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(node.x + 12, node.y + 15, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isCur ? PALETTE.ink : PALETTE.inkSecondary;
      ctx.font = `${isCur ? '700' : '600'} 8.5px "JetBrains Mono", monospace`;
      ctx.textAlign = 'left';
      ctx.fillText(`S${i + 1}`, node.x + 20, node.y + 18);

      ctx.textAlign = 'right';
      ctx.fillStyle = col;
      ctx.fillText(`${nSt.fidelityPct}%`, node.x + node.w - 8, node.y + 18);

      ctx.textAlign = 'left';
      ctx.fillStyle = PALETTE.ink;
      ctx.font = `${isCur ? '600' : '500'} 9.5px "Inter", sans-serif`;
      ctx.fillText(GAUNTLET_STAGES[i].short, node.x + 8, node.y + 34);
    }

    // Active pointer indicator connecting active stage node to split panels
    const curNode = stageNodes[activeStageIdx];
    const ptrX = curNode.x + curNode.w / 2;
    ctx.strokeStyle = PALETTE.inkMuted;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(ptrX, curNode.y + curNode.h);
    ctx.lineTo(ptrX, 74);
    ctx.stroke();

    // Draw Left Model Card and Right Human Reality Card
    drawStageVisual(activeStageIdx, mod, st, animT);
    drawHumanRealityPanel(mod, st, animT);

    rafId = requestAnimationFrame(renderFrame);
  }

  // Click directly on top pipeline nodes in canvas
  function onCanvasClick(e) {
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * SIM_W;
    const y = ((e.clientY - rect.top) / rect.height) * SIM_H;
    for (const node of stageNodes) {
      if (x >= node.x && x <= node.x + node.w && y >= node.y && y <= node.y + node.h) {
        autoPlaying = false;
        activeStageIdx = node.idx;
        updateDomState();
        return;
      }
    }
  }
  canvas.style.cursor = 'pointer';
  canvas.addEventListener('click', onCanvasClick);

  container.querySelectorAll('[data-tg-mod]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeModality = btn.dataset.tgMod;
      updateDomState();
    });
  });

  container.querySelectorAll('[data-tg-stage]').forEach((btn) => {
    btn.addEventListener('click', () => {
      autoPlaying = false;
      activeStageIdx = Number(btn.dataset.tgStage);
      updateDomState();
    });
  });

  autoBtn.addEventListener('click', () => {
    autoPlaying = !autoPlaying;
    autoTimer = 0;
    updateDomState();
  });

  updateDomState();
  rafId = requestAnimationFrame(renderFrame);

  return {
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener('click', onCanvasClick);
    },
  };
}

// ============================================================================
// 2. Biomanufacturing, CMC & Supply-Chain Reality Studio (5 Modality Factories)
// ============================================================================

const CMC_TABS = [
  { id: 'small_mol', num: 1, short: 'Small-Mol API & ASD', badge: 'Oral Pill Factory' },
  { id: 'cho_mab', num: 2, short: 'CHO Bioreactors', badge: '2k–15k L Biologics' },
  { id: 'cart_vein', num: 3, short: 'CAR-T Vein-to-Vein', badge: 'Living Cell Factory' },
  { id: 'mrna_lnp', num: 4, short: 'mRNA-LNP Microfluidics', badge: 'Nucleic-Acid Self-Assembly' },
  { id: 'radiopharma', num: 5, short: 'Radiopharma Clock', badge: 'Make-to-Order Decay' },
];

export function mountCmcManufacturingLab(container) {
  let activeTab = 'small_mol';
  let smMode = 'asd'; // 'crystal' | 'asd'
  let choMode = 'fedbatch'; // 'fedbatch' | 'perfusion'
  let cartMode = 'classic'; // 'classic' | 'rapid' | 'invivo'
  let lnpMode = 'm1psi'; // 'unmodified' | 'm1psi'
  let radioIsotope = 'ac225'; // 'ac225' | 'lu177'
  let radioDelayHours = 48; // 0 to 168 h

  let rafId = null;
  let animT = 0;
  let lastTs = 0;

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 7.2 · INTERACTIVE BIOMANUFACTURING, CMC &amp; SUPPLY-CHAIN STUDIO</div>
          <div class="figure-title">How Oncology Therapies Are Built at Scale: From Oral APIs &amp; CHO Tanks to CAR-T, LNPs &amp; Decaying Isotopes</div>
        </div>
        <span class="badge badge-rx" data-cmc="badge">Oral Pill Factory</span>
      </div>

      <div class="tme-control-groups">
        <div class="tme-group-row ctrl-strip-scroll" role="tablist" aria-label="Select manufacturing modality">
          <span class="tme-group-label">Factory Mode</span>
          ${CMC_TABS.map(
            (t) =>
              `<button type="button" role="tab" class="ctrl-btn ${t.id === activeTab ? 'active-rx' : ''}" data-cmc-tab="${t.id}">${t.num}. ${escapeHtml(t.short)}</button>`
          ).join('')}
        </div>
        <div class="tme-group-row ctrl-strip-scroll" data-cmc="subcontrols"></div>
      </div>

      <div class="figure-body">
        <div class="tme-telemetry">
          <div class="telem-box">
            <div class="telem-label">Marginal COGS / Price</div>
            <div class="telem-val" data-cmc="kpi-cogs">—</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Batch Lead Time / Shelf</div>
            <div class="telem-val" data-cmc="kpi-lead">—</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Dominant CMC Bottleneck</div>
            <div class="telem-val" data-cmc="kpi-bottle" style="font-size:0.8rem;">—</div>
          </div>
          <div class="telem-box">
            <div class="telem-label">Exclusivity / Policy Clock</div>
            <div class="telem-val" data-cmc="kpi-policy" style="font-size:0.82rem;">—</div>
          </div>
        </div>

        <div class="canvas-stage" style="border:1px solid var(--hairline);">
          <canvas data-cmc="canvas" width="780" height="440" aria-label="Interactive biomanufacturing and CMC process schematic for five oncology modalities"></canvas>
        </div>

        <div class="status-banner" data-cmc="banner"></div>
      </div>

      <div class="figure-caption">
        <strong>Interactive Factory Explorer:</strong> Switch across all five manufacturing architectures and toggle process-engineering parameters above (such as crystalline vs. Amorphous Solid Dispersion pills, unmodified uridine vs. <code>m1Ψ</code> mRNA-LNP, or real-time transit delay for <code>Ac-225</code> and <code>Lu-177</code> radiopharmaceuticals).
      </div>
    </div>
  `;

  const canvas = container.querySelector('[data-cmc="canvas"]');
  const badgeEl = container.querySelector('[data-cmc="badge"]');
  const subCtrlEl = container.querySelector('[data-cmc="subcontrols"]');
  const bannerEl = container.querySelector('[data-cmc="banner"]');
  const kpiCogs = container.querySelector('[data-cmc="kpi-cogs"]');
  const kpiLead = container.querySelector('[data-cmc="kpi-lead"]');
  const kpiBottle = container.querySelector('[data-cmc="kpi-bottle"]');
  const kpiPolicy = container.querySelector('[data-cmc="kpi-policy"]');

  const SIM_W = 780;
  const SIM_H = 440;
  const { ctx, ro } = setupHiDpiCanvas(canvas, SIM_W, SIM_H);

  function renderSubcontrols() {
    if (activeTab === 'small_mol') {
      subCtrlEl.innerHTML = `
        <span class="tme-group-label">Formulation</span>
        <button type="button" class="ctrl-btn ${smMode === 'crystal' ? 'active-brake' : ''}" data-sm-mode="crystal">Raw Crystalline Salt (Low Solubility)</button>
        <button type="button" class="ctrl-btn ${smMode === 'asd' ? 'active-rx' : ''}" data-sm-mode="asd">Spray-Dried ASD (HPMCAS Polymer)</button>
      `;
      subCtrlEl.querySelectorAll('[data-sm-mode]').forEach((b) =>
        b.addEventListener('click', () => {
          smMode = b.dataset.smMode;
          updateUI();
        })
      );
    } else if (activeTab === 'cho_mab') {
      subCtrlEl.innerHTML = `
        <span class="tme-group-label">Bioreactor</span>
        <button type="button" class="ctrl-btn ${choMode === 'fedbatch' ? 'active-wt' : ''}" data-cho-mode="fedbatch">Fed-Batch (2,000–15,000 L · 14 d)</button>
        <button type="button" class="ctrl-btn ${choMode === 'perfusion' ? 'active-rx' : ''}" data-cho-mode="perfusion">Continuous Perfusion (ATF Filter)</button>
      `;
      subCtrlEl.querySelectorAll('[data-cho-mode]').forEach((b) =>
        b.addEventListener('click', () => {
          choMode = b.dataset.choMode;
          updateUI();
        })
      );
    } else if (activeTab === 'cart_vein') {
      subCtrlEl.innerHTML = `
        <span class="tme-group-label">Cell Process</span>
        <button type="button" class="ctrl-btn ${cartMode === 'classic' ? 'active-mut' : ''}" data-cart-mode="classic">Classic Autologous (21–28 Days)</button>
        <button type="button" class="ctrl-btn ${cartMode === 'rapid' ? 'active-brake' : ''}" data-cart-mode="rapid">Rapid Mfg (&lt;2 Days · YTB323)</button>
        <button type="button" class="ctrl-btn ${cartMode === 'invivo' ? 'active-rx' : ''}" data-cart-mode="invivo">Allogeneic / In Vivo LNP-CAR-T</button>
      `;
      subCtrlEl.querySelectorAll('[data-cart-mode]').forEach((b) =>
        b.addEventListener('click', () => {
          cartMode = b.dataset.cartMode;
          updateUI();
        })
      );
    } else if (activeTab === 'mrna_lnp') {
      subCtrlEl.innerHTML = `
        <span class="tme-group-label">Nucleoside</span>
        <button type="button" class="ctrl-btn ${lnpMode === 'unmodified' ? 'active-mut' : ''}" data-lnp-mode="unmodified">Unmodified Uridine (TLR7/8 Trigger!)</button>
        <button type="button" class="ctrl-btn ${lnpMode === 'm1psi' ? 'active-rx' : ''}" data-lnp-mode="m1psi">N1-Methylpseudouridine (m1Ψ · Stealth)</button>
      `;
      subCtrlEl.querySelectorAll('[data-lnp-mode]').forEach((b) =>
        b.addEventListener('click', () => {
          lnpMode = b.dataset.lnpMode;
          updateUI();
        })
      );
    } else if (activeTab === 'radiopharma') {
      subCtrlEl.innerHTML = `
        <span class="tme-group-label">Isotope</span>
        <button type="button" class="ctrl-btn ${radioIsotope === 'ac225' ? 'active-mut' : ''}" data-rad-iso="ac225">Ac-225 (α · t½ = 9.92 d)</button>
        <button type="button" class="ctrl-btn ${radioIsotope === 'lu177' ? 'active-wt' : ''}" data-rad-iso="lu177">Lu-177 (β · t½ = 6.65 d)</button>
        <div style="display:flex;align-items:center;gap:8px;margin-left:auto;min-width:220px;">
          <label for="cmc-rad-delay" class="mono" style="font-size:0.72rem;color:var(--ink-secondary);white-space:nowrap;">Transit Delay: <strong data-rad="delay-lbl">${radioDelayHours} h</strong></label>
          <input id="cmc-rad-delay" data-rad="delay" type="range" min="12" max="168" step="6" value="${radioDelayHours}" style="width:120px;accent-color:#B91C1C;cursor:pointer;" />
        </div>
      `;
      subCtrlEl.querySelectorAll('[data-rad-iso]').forEach((b) =>
        b.addEventListener('click', () => {
          radioIsotope = b.dataset.radIso;
          updateUI();
        })
      );
      const slider = subCtrlEl.querySelector('[data-rad="delay"]');
      slider?.addEventListener('input', () => {
        radioDelayHours = Number(slider.value);
        const lbl = subCtrlEl.querySelector('[data-rad="delay-lbl"]');
        if (lbl) lbl.textContent = `${radioDelayHours} h`;
        updateKPIsAndBanner();
      });
    }
  }

  function updateKPIsAndBanner() {
    const tabMeta = CMC_TABS.find((t) => t.id === activeTab);
    badgeEl.textContent = tabMeta?.badge || 'CMC Studio';

    if (activeTab === 'small_mol') {
      kpiCogs.textContent = '$0.50–$5 / pill';
      kpiCogs.style.color = PALETTE.rx;
      kpiLead.textContent = 'Multi-ton · 3–5 yr RT';
      kpiLead.style.color = PALETTE.ink;
      kpiBottle.textContent = smMode === 'asd' ? 'ASD Recrystallization Guard' : 'BCS II/IV Insolubility!';
      kpiBottle.style.color = smMode === 'asd' ? PALETTE.rx : PALETTE.brake;
      kpiPolicy.textContent = 'IRA 9-Yr NDA + Generic Cliff';
      kpiPolicy.style.color = PALETTE.mut;
      bannerEl.innerHTML =
        smMode === 'asd'
          ? '<strong>Small-Molecule ASD Strategy:</strong> Spray-drying hydrophobic API with an <code>HPMCAS</code> polymer traps the drug in a high-energy amorphous state, multiplying gut dissolution &amp; oral bioavailability while maintaining $0.50–$5/dose COGS and room-temperature shelf life—though subject to the IRA 9-year Medicare negotiation clock.'
          : '<strong>Crystalline Polymorph Trap:</strong> Tightly packed crystal lattices yield poor aqueous dissolution (brick-dust bRo5 molecules crash out in gut fluid), collapsing oral %F unless converted to an Amorphous Solid Dispersion (ASD) or optimized salt.';
    } else if (activeTab === 'cho_mab') {
      kpiCogs.textContent = '$50–$300 / gram';
      kpiCogs.style.color = PALETTE.wt;
      kpiLead.textContent = choMode === 'fedbatch' ? '4–8 wks · 2–8 °C' : 'Continuous · Compact';
      kpiLead.style.color = PALETTE.ink;
      kpiBottle.textContent = 'Glycans (Afucosylation) & Aggregates';
      kpiBottle.style.color = PALETTE.brake;
      kpiPolicy.textContent = 'IRA 13-Yr BLA Clock';
      kpiPolicy.style.color = PALETTE.rx;
      bannerEl.innerHTML =
        choMode === 'fedbatch'
          ? '<strong>CHO Fed-Batch Bioreactors (2,000–15,000 L):</strong> Mammalian CHO cells secrete folded IgG (3–8+ g/L) captured on Protein A resin, cleared of viruses via low-pH + 20 nm nanofiltration, and released against strict N-glycan (Asn297 afucosylation) and charge-variant CQAs under a 13-year BLA protection window.'
          : '<strong>Continuous Perfusion CHO:</strong> Alternating tangential-flow (ATF) retention filters keep viable CHO density 5–10× higher inside smaller single-use bioreactors, harvesting secreted mAb continuously with tighter glycan uniformity and lower facility CapEx.';
    } else if (activeTab === 'cart_vein') {
      if (cartMode === 'classic') {
        kpiCogs.textContent = '$350k–$500k List';
        kpiCogs.style.color = PALETTE.mut;
        kpiLead.textContent = '21–28 d Vein-to-Vein';
        kpiLead.style.color = PALETTE.mut;
        kpiBottle.textContent = 'Sick T-Cells & 14-d Sterility/RCL';
        kpiBottle.style.color = PALETTE.mut;
        kpiPolicy.textContent = '1 Patient = 1 GMP Batch';
        kpiPolicy.style.color = PALETTE.brake;
        bannerEl.innerHTML =
          '<strong>Classic Autologous CAR-T Reality:</strong> Harvesting leukapheresis from heavily pretreated patients, shipping frozen cells to central GMP, expanding for 10–14 days, and waiting on sterility/RCL release creates a 3–4 week gap where aggressive lymphomas can progress before infusion.';
      } else if (cartMode === 'rapid') {
        kpiCogs.textContent = 'Lower GMP Footprint';
        kpiCogs.style.color = PALETTE.brake;
        kpiLead.textContent = '<2 Days Mfg (YTB323)';
        kpiLead.style.color = PALETTE.brake;
        kpiBottle.textContent = 'Still Patient-Specific Logistics';
        kpiBottle.style.color = PALETTE.brake;
        kpiPolicy.textContent = 'Preserves Tstem Cells';
        kpiPolicy.style.color = PALETTE.rx;
        bannerEl.innerHTML =
          '<strong>Rapid &lt;2-Day CAR-T (T-Charge / YTB323, Dickinson 2023):</strong> Skipping prolonged ex vivo bioreactor expansion lets T cells expand naturally inside the patient after Flu/Cy conditioning—preserving stem-like Tstem cells, cutting factory time, and shrinking wait-time attrition.';
      } else {
        kpiCogs.textContent = 'Off-the-Shelf Scale';
        kpiCogs.style.color = PALETTE.rx;
        kpiLead.textContent = 'Day-1 Bedside Ready';
        kpiLead.style.color = PALETTE.rx;
        kpiBottle.textContent = 'Host Rejection / LNP T-Cell Tropism';
        kpiBottle.style.color = PALETTE.wt;
        kpiPolicy.textContent = 'Eliminates Leukapheresis';
        kpiPolicy.style.color = PALETTE.rx;
        bannerEl.innerHTML =
          '<strong>Allogeneic &amp; In Vivo LNP-CAR-T Frontier:</strong> Off-the-shelf donor banks or T-cell-targeted mRNA-LNPs (Rurik et al., Science 2022) replace bespoke 28-day factories with immediate vial-to-vein dosing—bypassing leukapheresis and potentially lymphodepletion.';
      }
    } else if (activeTab === 'mrna_lnp') {
      kpiCogs.textContent = 'High Scale · Enzymatic';
      kpiCogs.style.color = PALETTE.rx;
      kpiLead.textContent = 'Days · -20 °C / -80 °C';
      kpiLead.style.color = PALETTE.wt;
      kpiBottle.textContent = lnpMode === 'm1psi' ? 'dsRNA Removal & Cold Chain' : 'TLR7/8 Translation Shutdown!';
      kpiBottle.style.color = lnpMode === 'm1psi' ? PALETTE.brake : PALETTE.mut;
      kpiPolicy.textContent = 'Modular Sequence Swap';
      kpiPolicy.style.color = PALETTE.rx;
      bannerEl.innerHTML =
        lnpMode === 'm1psi'
          ? '<strong>Modified m1Ψ mRNA-LNP Factory:</strong> Incorporating N1-methylpseudouridine (Karikó 2005; Andries 2015) evades TLR7/8 innate shutdown while microfluidic T-junction mixing self-assembles 4 lipids around pH 4 mRNA (&gt;90% encapsulation) for sub-zero cold-chain delivery.'
          : '<strong>Unmodified Uridine Failure Mode:</strong> Standard IVT uridine mRNA triggers endosomal TLR7/8 sensors and PKR/OAS pathways, collapsing ribosome translation and provoking systemic reactogenicity—why m1Ψ nucleoside engineering was indispensable.';
    } else if (activeTab === 'radiopharma') {
      const tHalfH = radioIsotope === 'ac225' ? 9.92 * 24 : 6.65 * 24;
      const fracRem = Math.pow(0.5, radioDelayHours / tHalfH);
      const pctRem = (fracRem * 100).toFixed(1);
      const pctLost = ((1 - fracRem) * 100).toFixed(1);
      const overfill = (1 / fracRem).toFixed(2);

      kpiCogs.textContent = `Overfill ${overfill}× at EOS`;
      kpiCogs.style.color = PALETTE.mut;
      kpiLead.textContent = `${radioDelayHours} h → ${pctRem}% Left`;
      kpiLead.style.color = fracRem < 0.65 ? PALETTE.mut : PALETTE.brake;
      kpiBottle.textContent = radioIsotope === 'ac225' ? 'Global Ac-225 Supply (Th-229/Ra-226)' : '6.65-d Decay & Air Logistics';
      kpiBottle.style.color = PALETTE.mut;
      kpiPolicy.textContent = 'Make-to-Order · Zero Stockpile';
      kpiPolicy.style.color = PALETTE.wt;
      bannerEl.innerHTML = `<strong>Real-Time Decay Clock (${radioIsotope === 'ac225' ? 'Actinium-225, t½ = 9.92 d' : 'Lutetium-177, t½ = 6.65 d'}):</strong> After <strong>${radioDelayHours} hours</strong> of hot-cell DOTA chelation, radio-HPLC QC, and overnight air courier, <strong>${pctLost}%</strong> of the isotope has already decayed—leaving <strong>${pctRem}%</strong> active at bedside and forcing ${overfill}× initial radioactivity over-fill.`;
    }
  }

  function updateUI() {
    container.querySelectorAll('[data-cmc-tab]').forEach((b) => {
      b.className = `ctrl-btn ${b.dataset.cmcTab === activeTab ? 'active-rx' : ''}`;
    });
    renderSubcontrols();
    updateKPIsAndBanner();
  }

  // ---- Tab 1 Canvas: Small Molecule API, ASD & IRA 9-yr vs 13-yr Clock ----
  function drawSmallMolTab(t) {
    // Top Flow: Synthesis -> Polymorph/ASD -> Tableting -> Gut Dissolution
    const stages = [
      { x: 24, y: 26, w: 158, title: '1. Multi-Step API', sub: '6–15 Rxn Steps · >99.5% Pure', col: PALETTE.wt },
      {
        x: 204,
        y: 26,
        w: 174,
        title: smMode === 'asd' ? '2. Spray-Dried ASD' : '2. Crystalline Salt',
        sub: smMode === 'asd' ? 'API + HPMCAS Polymer' : 'Tight Crystal Lattice',
        col: smMode === 'asd' ? PALETTE.rx : PALETTE.brake,
      },
      { x: 400, y: 26, w: 156, title: '3. Oral Tablet', sub: '$0.50–$5/dose · 3–5 yr RT', col: PALETTE.ink },
      {
        x: 578,
        y: 26,
        w: 178,
        title: '4. Gut Dissolution',
        sub: smMode === 'asd' ? 'Supersaturated · High %F' : 'Poor Solubility · Low %F',
        col: smMode === 'asd' ? PALETTE.rx : PALETTE.mut,
      },
    ];
    stages.forEach((s, i) => {
      drawRoundedBox(ctx, s.x, s.y, s.w, 66, 6, PALETTE.paper, s.col, 1.5);
      ctx.fillStyle = s.col;
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(s.title, s.x + 10, s.y + 24);
      ctx.fillStyle = PALETTE.inkSecondary;
      ctx.font = '500 9.5px "Inter", sans-serif';
      ctx.fillText(s.sub, s.x + 10, s.y + 44);
      if (i < stages.length - 1) {
        drawArrow(ctx, s.x + s.w + 2, s.y + 33, stages[i + 1].x - 2, s.y + 33, PALETTE.inkMuted, 1.6);
      }
    });

    // Animated particle traveling across top flow
    const pxFlow = 34 + ((t * 140) % 700);
    ctx.fillStyle = smMode === 'asd' ? PALETTE.rx : PALETTE.brake;
    ctx.beginPath();
    ctx.arc(pxFlow, 92, 4, 0, Math.PI * 2);
    ctx.fill();

    // Bottom Left: Dissolution / Supersaturation Curve (Crystalline vs ASD)
    const gx = 24;
    const gy = 114;
    const gw = 356;
    const gh = 304;
    drawRoundedBox(ctx, gx, gy, gw, gh, 8, PALETTE.plate, PALETTE.hairline, 1.2);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('AQUEOUS GUT DISSOLUTION: CRYSTAL vs. ASD', gx + 14, gy + 22);

    const ax = gx + 46;
    const ay = gy + 44;
    const aw = gw - 66;
    const ah = 180;
    ctx.strokeStyle = PALETTE.hairlineStrong;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(ax, ay + ah);
    ctx.lineTo(ax + aw, ay + ah);
    ctx.stroke();

    // Absorption threshold line
    const absY = ay + ah * 0.42;
    ctx.strokeStyle = PALETTE.wtBorder;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(ax, absY);
    ctx.lineTo(ax + aw, absY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = PALETTE.wt;
    ctx.font = '600 8px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('Therapeutic Gut Conc.', ax + aw, absY - 5);

    // Draw Crystal curve (low flat)
    ctx.strokeStyle = PALETTE.brake;
    ctx.lineWidth = smMode === 'crystal' ? 3 : 1.5;
    ctx.beginPath();
    for (let i = 0; i <= 50; i++) {
      const f = i / 50;
      const val = 0.22 * (1 - Math.exp(-f * 5));
      const x = ax + f * aw;
      const y = ay + ah - val * ah;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Draw ASD parachute curve (high supersaturated)
    ctx.strokeStyle = PALETTE.rx;
    ctx.lineWidth = smMode === 'asd' ? 3 : 1.5;
    ctx.beginPath();
    for (let i = 0; i <= 50; i++) {
      const f = i / 50;
      const val = 0.86 * (1 - Math.exp(-f * 9)) * (1 - 0.14 * f);
      const x = ax + f * aw;
      const y = ay + ah - val * ah;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Animated tracer dot on active curve
    const tf = (t * 0.22) % 1;
    const tVal = smMode === 'asd' ? 0.86 * (1 - Math.exp(-tf * 9)) * (1 - 0.14 * tf) : 0.22 * (1 - Math.exp(-tf * 5));
    ctx.fillStyle = smMode === 'asd' ? PALETTE.rx : PALETTE.brake;
    ctx.beginPath();
    ctx.arc(ax + tf * aw, ay + ah - tVal * ah, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.fillStyle = PALETTE.rx;
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.fillText('ASD ("Spring & Parachute")', ax + 8, ay + 24);
    ctx.fillStyle = PALETTE.brake;
    ctx.fillText('Raw Crystal (Low Solubility)', ax + 8, ay + ah - 12);

    ctx.fillStyle = PALETTE.inkSecondary;
    ctx.font = '500 9.5px "Inter", sans-serif';
    wrapCanvasText(
      ctx,
      'Hydrophilic polymers (HPMCAS/PVP-VA) inhibit recrystallization in intestinal fluid so poorly soluble kinase inhibitors & bRo5 PROTACs cross enterocytes.',
      gx + 14,
      gy + 250,
      gw - 28,
      14,
      3
    );

    // Bottom Right: IRA 2022 9-Year Small Molecule vs 13-Year Biologic Commercial Clock
    const ix = 398;
    const iy = 114;
    const iw = 358;
    const ih = 304;
    drawRoundedBox(ctx, ix, iy, iw, ih, 8, PALETTE.paper, PALETTE.hairline, 1.2);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('US IRA (2022) EXCLUSIVITY CLOCK & GENERIC CLIFF', ix + 14, iy + 22);

    const barX = ix + 18;
    const barW = iw - 36;
    const maxYrs = 16;

    // Year axis ticks
    for (let yr = 0; yr <= maxYrs; yr += 4) {
      const tx = barX + (yr / maxYrs) * barW;
      ctx.strokeStyle = PALETTE.hairline;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(tx, iy + 48);
      ctx.lineTo(tx, iy + 206);
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkMuted;
      ctx.font = '500 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`Yr ${yr}`, tx, iy + 220);
    }

    // Small Molecule NDA Bar (9 yrs)
    const sy1 = iy + 62;
    ctx.fillStyle = PALETTE.mut;
    ctx.font = '700 9.5px "Inter", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Small-Molecule Pill (NDA) · 9 Years Until IRA Price Cut', barX, sy1 - 6);
    drawRoundedBox(ctx, barX, sy1, (9 / maxYrs) * barW, 28, 4, PALETTE.mutSoft, PALETTE.mut, 1.5);
    drawRoundedBox(ctx, barX + (9 / maxYrs) * barW, sy1, (7 / maxYrs) * barW, 28, 4, '#FEE2E2', PALETTE.mutBorder, 1);
    ctx.fillStyle = PALETTE.mut;
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('9 YR MARKET', barX + (4.5 / maxYrs) * barW, sy1 + 17);
    ctx.fillText('NEGOTIATED / GENERIC', barX + (12.5 / maxYrs) * barW, sy1 + 17);

    // Biologic BLA Bar (13 yrs)
    const sy2 = iy + 132;
    ctx.fillStyle = PALETTE.rx;
    ctx.font = '700 9.5px "Inter", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('CHO Biologic / ADC / TCE (BLA) · 13 Years Pre-IRA', barX, sy2 - 6);
    drawRoundedBox(ctx, barX, sy2, (13 / maxYrs) * barW, 28, 4, PALETTE.rxSoft, PALETTE.rx, 1.5);
    drawRoundedBox(ctx, barX + (13 / maxYrs) * barW, sy2, (3 / maxYrs) * barW, 28, 4, PALETTE.paperDeep, PALETTE.hairlineStrong, 1);
    ctx.fillStyle = PALETTE.rx;
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('13 YR MARKET (+4 YR ADVANTAGE)', barX + (6.5 / maxYrs) * barW, sy2 + 17);
    ctx.fillStyle = PALETTE.inkSecondary;
    ctx.fillText('IRA', barX + (14.5 / maxYrs) * barW, sy2 + 17);

    // Highlight 4-year "Pill Penalty"
    const pX1 = barX + (9 / maxYrs) * barW;
    const pX2 = barX + (13 / maxYrs) * barW;
    drawRoundedBox(ctx, pX1, iy + 174, pX2 - pX1, 22, 4, PALETTE.brakeSoft, PALETTE.brake, 1.2);
    ctx.fillStyle = PALETTE.brake;
    ctx.font = '700 8px "JetBrains Mono", monospace';
    ctx.fillText('4-YR "PILL PENALTY"', (pX1 + pX2) / 2, iy + 188);

    ctx.fillStyle = PALETTE.inkSecondary;
    ctx.font = '500 9.5px "Inter", sans-serif';
    ctx.textAlign = 'left';
    wrapCanvasText(
      ctx,
      'Under the 2022 US Inflation Reduction Act, small molecules face Medicare negotiation 4 years sooner than biologics—reshaping biotech R&D capital toward BLAs (Vogel 2025).',
      ix + 14,
      iy + 244,
      iw - 28,
      14,
      3
    );
  }

  // ---- Tab 2 Canvas: CHO Bioreactor -> Protein A -> Viral Clearance -> Glycan CQA ----
  function drawChoTab(t) {
    // Bioreactor Vessel (Left)
    const vx = 28;
    const vy = 32;
    const vw = 192;
    const vh = 248;
    drawRoundedBox(ctx, vx, vy, vw, vh, 8, PALETTE.paper, PALETTE.hairline, 1.2);
    ctx.fillStyle = PALETTE.wt;
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(choMode === 'fedbatch' ? '1. CHO FED-BATCH' : '1. CHO PERFUSION', vx + vw / 2, vy + 20);
    ctx.fillStyle = PALETTE.inkMuted;
    ctx.font = '600 8px "JetBrains Mono", monospace';
    ctx.fillText(choMode === 'fedbatch' ? '2,000–15,000 L · 14 d' : '500–2,000 L · ATF Loop', vx + vw / 2, vy + 34);

    // Tank cylinder
    const tx = vx + 36;
    const ty = vy + 52;
    const tw = 120;
    const th = 160;
    drawRoundedBox(ctx, tx, ty, tw, th, 20, '#FFFFFF', PALETTE.inkSecondary, 2);
    // Culture broth fill
    const fillH = choMode === 'fedbatch' ? 112 : 124;
    drawRoundedBox(ctx, tx + 3, ty + th - fillH, tw - 6, fillH - 3, 16, '#DBEAFE', null);

    // Impeller shaft & spinning blades
    ctx.strokeStyle = PALETTE.inkSecondary;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(tx + tw / 2, ty - 8);
    ctx.lineTo(tx + tw / 2, ty + th - 26);
    ctx.stroke();

    const bladeW = 14 + 26 * Math.abs(Math.sin(t * 4.5));
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(tx + tw / 2 - bladeW, ty + th - 36);
    ctx.lineTo(tx + tw / 2 + bladeW, ty + th - 36);
    ctx.moveTo(tx + tw / 2 - bladeW * 0.85, ty + th - 76);
    ctx.lineTo(tx + tw / 2 + bladeW * 0.85, ty + th - 76);
    ctx.stroke();

    // CHO cells & O2 bubbles rising
    const nCells = choMode === 'perfusion' ? 22 : 13;
    for (let i = 0; i < nCells; i++) {
      const cx = tx + 14 + ((i * 23 + Math.sin(t * 1.4 + i) * 10 + 100) % (tw - 28));
      const cy = ty + th - 14 - ((i * 19 + t * 24) % (fillH - 22));
      ctx.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.85)' : PALETTE.wt;
      ctx.beginPath();
      ctx.arc(cx, cy, i % 3 === 0 ? 3 : 4.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = PALETTE.ink;
    ctx.font = '600 8.5px "JetBrains Mono", monospace';
    ctx.fillText(choMode === 'fedbatch' ? 'Titer: 5–8 g/L IgG' : '5× Density · Daily Harvest', vx + vw / 2, vy + vh - 12);

    // Downstream Steps (Middle & Right)
    const steps = [
      { x: 248, y: 32, w: 152, h: 112, title: '2. Protein A Capture', sub: 'Fc-affinity resin binds IgG (>98% purity); washes HCP & DNA', col: PALETTE.rx },
      { x: 422, y: 32, w: 152, h: 112, title: '3. Viral Safety', sub: 'Low-pH (pH 3.5) inactivation + 20 nm viral nanofiltration', col: PALETTE.brake },
      { x: 596, y: 32, w: 156, h: 112, title: '4. Polish / ADC', sub: 'Ion-exchange removes aggregates (+ OEB-5 payload conjugation)', col: PALETTE.neo },
    ];
    drawArrow(ctx, vx + vw + 2, 88, steps[0].x - 3, 88, PALETTE.wt, 2);
    steps.forEach((s, i) => {
      drawRoundedBox(ctx, s.x, s.y, s.w, s.h, 7, PALETTE.plate, s.col, 1.5);
      ctx.fillStyle = s.col;
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(s.title, s.x + 10, s.y + 22);
      ctx.fillStyle = PALETTE.inkSecondary;
      ctx.font = '500 9.5px "Inter", sans-serif';
      wrapCanvasText(ctx, s.sub, s.x + 10, s.y + 42, s.w - 20, 14, 4);
      if (i < steps.length - 1) {
        drawArrow(ctx, s.x + s.w + 2, 88, steps[i + 1].x - 3, 88, PALETTE.inkMuted, 1.6);
      }
    });

    // Analytical CQA Release Panel (Bottom Right spanning under steps 2-4)
    const qx = 248;
    const qy = 164;
    const qw = 504;
    const qh = 250;
    drawRoundedBox(ctx, qx, qy, qw, qh, 8, PALETTE.paper, PALETTE.hairline, 1.2);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('ANALYTICAL CMC QUALITY CONTROL (CQAs): GLYCAN, CHARGE & AGGREGATE PEAKS', qx + 14, qy + 22);

    // Simulated HPLC / SEC Chromatogram
    const chX = qx + 20;
    const chY = qy + 42;
    const chW = qw - 40;
    const chH = 128;
    drawRoundedBox(ctx, chX, chY, chW, chH, 5, PALETTE.plate, PALETTE.hairline, 1);

    const peaks = [
      { pos: 0.18, h: 0.22, w: 0.032, col: PALETTE.mut, label: 'HMW Aggregates', spec: '<2% Spec' },
      { pos: 0.48, h: 0.84, w: 0.045, col: PALETTE.rx, label: 'Main IgG Monomer', spec: '>97% Pure' },
      { pos: 0.67, h: 0.42, w: 0.036, col: PALETTE.wt, label: 'Afucosylated G0', spec: 'ADCC Boost' },
      { pos: 0.85, h: 0.26, w: 0.034, col: PALETTE.brake, label: 'Acidic/Charge Var', spec: 'Deamidation' },
    ];

    // Baseline
    const baseY = chY + chH - 22;
    ctx.strokeStyle = PALETTE.hairlineStrong;
    ctx.beginPath();
    ctx.moveTo(chX + 12, baseY);
    ctx.lineTo(chX + chW - 12, baseY);
    ctx.stroke();

    // Draw chromatogram trace
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (let i = 0; i <= 140; i++) {
      const f = i / 140;
      let ySum = 0;
      for (const p of peaks) {
        const d = (f - p.pos) / p.w;
        const breathe = p.label.includes('Afucosylated') ? 1 + 0.06 * Math.sin(t * 2.4) : 1;
        ySum += p.h * breathe * Math.exp(-0.5 * d * d);
      }
      const px = chX + 12 + f * (chW - 24);
      const py = baseY - ySum * (chH - 42);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Labels for each peak
    peaks.forEach((p) => {
      const px = chX + 12 + p.pos * (chW - 24);
      const py = baseY - p.h * (chH - 42);
      ctx.fillStyle = p.col;
      ctx.beginPath();
      ctx.arc(px, py, 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '700 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(p.label, px, py - 8);
      ctx.fillStyle = PALETTE.inkMuted;
      ctx.font = '500 7.5px "JetBrains Mono", monospace';
      ctx.fillText(p.spec, px, baseY + 13);
    });

    // Bottom left summary box under Bioreactor
    drawRoundedBox(ctx, vx, 296, vw, 118, 8, PALETTE.rxSoft, PALETTE.rxBorder, 1.2);
    ctx.fillStyle = PALETTE.rx;
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('BLA EXCLUSIVITY', vx + 12, 316);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '600 12px "Newsreader", Georgia, serif';
    ctx.fillText('13-Year IRA Window', vx + 12, 336);
    ctx.fillStyle = PALETTE.inkSecondary;
    ctx.font = '500 9.5px "Inter", sans-serif';
    wrapCanvasText(
      ctx,
      'Higher facility CapEx ($100M–$500M) and strict biosimilar comparability, paired with 4 extra years before Medicare negotiation.',
      vx + 12,
      354,
      vw - 24,
      13.5,
      4
    );

    ctx.fillStyle = PALETTE.inkSecondary;
    ctx.font = '500 9.5px "Inter", sans-serif';
    ctx.textAlign = 'left';
    wrapCanvasText(
      ctx,
      'Because living CHO cells attach heterogeneous sugars & disulfide bonds, subtle pH/temperature shifts alter FcγRIIIa ADCC potency (afucosylation) or aggregate immunogenicity—"the process IS the product."',
      qx + 16,
      qy + 188,
      qw - 32,
      14,
      3
    );
  }

  // ---- Tab 3 Canvas: Autologous CAR-T Vein-to-Vein Loop ----
  function drawCartTab(t) {
    // Left 500px: Circular 7-Step Vein-to-Vein Loop
    const cx = 250;
    const cy = 224;
    const rx = 186;
    const ry = 148;

    drawRoundedBox(ctx, 20, 20, 464, 400, 8, PALETTE.paper, PALETTE.hairline, 1.2);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(
      cartMode === 'classic'
        ? 'AUTOLOGOUS VEIN-TO-VEIN LOOP (21–28 DAYS · 1 PATIENT = 1 BATCH)'
        : cartMode === 'rapid'
        ? 'RAPID <2-DAY CAR-T LOOP (YTB323 · IN VIVO EXPANSION)'
        : 'OFF-THE-SHELF / IN VIVO LNP-CAR-T (NO VEIN-TO-VEIN WAIT!)',
      34,
      42
    );

    const nodes = [
      { label: '1. Leukapheresis', sub: 'Day 0 · Harvest', col: PALETTE.wt, skip: cartMode === 'invivo' },
      { label: '2. Cryo Courier', sub: '-180 °C LN₂ Ship', col: PALETTE.wt, skip: cartMode === 'invivo' },
      { label: '3. Central GMP', sub: 'CD4/CD8 Selection', col: PALETTE.neo, skip: cartMode === 'invivo' },
      {
        label: '4. LV Transduce',
        sub: cartMode === 'classic' ? '7–14 d Expand' : cartMode === 'rapid' ? '<48 h Tstem' : 'LNP In Vivo',
        col: PALETTE.rx,
        skip: false,
      },
      {
        label: '5. Release QC',
        sub: cartMode === 'classic' ? '14 d Sterility/RCL' : cartMode === 'rapid' ? 'Rapid PCR QC' : 'Pre-Released Vial',
        col: PALETTE.brake,
        skip: false,
      },
      {
        label: '6. Flu/Cy Deplete',
        sub: cartMode === 'invivo' ? 'Not Required!' : '3 d Conditioning',
        col: PALETTE.mut,
        skip: cartMode === 'invivo',
      },
      { label: '7. Bedside Infusion', sub: 'Thaw & Infuse', col: PALETTE.rx, skip: false },
    ];

    // Connecting oval track
    ctx.strokeStyle = cartMode === 'invivo' ? PALETTE.rxBorder : PALETTE.hairlineStrong;
    ctx.lineWidth = 2.2;
    ctx.setLineDash(cartMode === 'invivo' ? [6, 4] : []);
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Moving cell packet along loop
    const speed = cartMode === 'classic' ? 0.14 : cartMode === 'rapid' ? 0.34 : 0.65;
    const packetAngle = -Math.PI / 2 + ((t * speed) % 1) * Math.PI * 2;
    const pkX = cx + Math.cos(packetAngle) * rx;
    const pkY = cy + Math.sin(packetAngle) * ry;
    ctx.fillStyle = cartMode === 'classic' ? PALETTE.mut : cartMode === 'rapid' ? PALETTE.brake : PALETTE.rx;
    ctx.beginPath();
    ctx.arc(pkX, pkY, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw 7 nodes around oval
    nodes.forEach((n, i) => {
      const a = -Math.PI / 2 + (i / nodes.length) * Math.PI * 2;
      const nx = cx + Math.cos(a) * rx;
      const ny = cy + Math.sin(a) * ry;
      const nw = 114;
      const nh = 38;
      const alpha = n.skip ? 0.34 : 1;
      ctx.save();
      ctx.globalAlpha = alpha;
      drawRoundedBox(ctx, nx - nw / 2, ny - nh / 2, nw, nh, 6, PALETTE.plate, n.col, 1.5);
      ctx.fillStyle = n.col;
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(n.label, nx, ny - 3);
      ctx.fillStyle = PALETTE.inkSecondary;
      ctx.font = '500 8.5px "Inter", sans-serif';
      ctx.fillText(n.sub, nx, ny + 11);
      ctx.restore();
    });

    // Center hub badge
    drawRoundedBox(ctx, cx - 72, cy - 34, 144, 68, 8, PALETTE.plate, PALETTE.hairlineStrong, 1.2);
    ctx.fillStyle = cartMode === 'classic' ? PALETTE.mut : cartMode === 'rapid' ? PALETTE.brake : PALETTE.rx;
    ctx.font = '700 18px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(cartMode === 'classic' ? '21–28 d' : cartMode === 'rapid' ? '7–10 d' : 'Day 1', cx, cy - 2);
    ctx.fillStyle = PALETTE.inkMuted;
    ctx.font = '600 8px "JetBrains Mono", monospace';
    ctx.fillText(cartMode === 'invivo' ? 'DIRECT IV INJECTION' : 'TOTAL VEIN-TO-VEIN', cx, cy + 16);

    // Right Panel: Clinical Attrition & Cost Breakdown
    const rxP = 500;
    const ryP = 20;
    const rwP = 260;
    const rhP = 400;
    drawRoundedBox(ctx, rxP, ryP, rwP, rhP, 8, PALETTE.plate, PALETTE.hairline, 1.2);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('REAL-WORLD BOTTLENECK METRICS', rxP + 14, ryP + 24);

    const metrics =
      cartMode === 'classic'
        ? [
            { label: 'Wait-Time Patient Attrition', pct: 18, val: '9%–20%', col: PALETTE.mut },
            { label: 'T-Cell Exhaustion / OOS Risk', pct: 32, val: 'Moderate-High', col: PALETTE.mut },
            { label: 'Preserved Tstem Stemness', pct: 35, val: 'Depleted (14 d)', col: PALETTE.brake },
            { label: 'US List Price Burden', pct: 95, val: '$350k–$500k', col: PALETTE.mut },
          ]
        : cartMode === 'rapid'
        ? [
            { label: 'Wait-Time Patient Attrition', pct: 8, val: 'Reduced', col: PALETTE.brake },
            { label: 'T-Cell Exhaustion / OOS Risk', pct: 16, val: 'Lower', col: PALETTE.brake },
            { label: 'Preserved Tstem Stemness', pct: 86, val: 'High (YTB323)', col: PALETTE.rx },
            { label: 'Factory Suite Cost', pct: 55, val: '40–60% Less Time', col: PALETTE.wt },
          ]
        : [
            { label: 'Wait-Time Patient Attrition', pct: 2, val: 'Near Zero', col: PALETTE.rx },
            { label: 'T-Cell Exhaustion / OOS Risk', pct: 10, val: 'Healthy Donor/LNP', col: PALETTE.rx },
            { label: 'Scalability (Doses/Batch)', pct: 96, val: '100s–1,000s', col: PALETTE.rx },
            { label: 'Remaining Engineering Wall', pct: 68, val: 'GvHD / Tropism', col: PALETTE.wt },
          ];

    metrics.forEach((m, idx) => {
      const my = ryP + 52 + idx * 62;
      ctx.fillStyle = PALETTE.inkSecondary;
      ctx.font = '600 9px "Inter", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(m.label, rxP + 14, my);
      ctx.textAlign = 'right';
      ctx.fillStyle = m.col;
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.fillText(m.val, rxP + rwP - 14, my);
      drawRoundedBox(ctx, rxP + 14, my + 8, rwP - 28, 12, 5, PALETTE.paperDeep, null);
      drawRoundedBox(ctx, rxP + 14, my + 8, ((rwP - 28) * m.pct) / 100, 12, 5, m.col, null);
    });

    drawRoundedBox(ctx, rxP + 14, ryP + 306, rwP - 28, 80, 6, PALETTE.paperTint, PALETTE.hairline, 1);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('CLINICAL BENCHMARK', rxP + 24, ryP + 324);
    ctx.fillStyle = PALETTE.inkSecondary;
    ctx.font = '500 9px "Inter", sans-serif';
    wrapCanvasText(
      ctx,
      'ZUMA-1 (Neelapu 2017): 111 enrolled → 101 infused. ELIANA (Maude 2018) proved global cryo logistics. Rapid <2-d & in vivo LNP-CAR-T aim to break this bottleneck.',
      rxP + 24,
      ryP + 340,
      rwP - 48,
      13,
      4
    );
  }

  // ---- Tab 4 Canvas: mRNA-LNP IVT + Microfluidic T-Junction Mixing & Cold Chain ----
  function drawMrnaLnpTab(t) {
    const isStealth = lnpMode === 'm1psi';

    // Top-Left: IVT Synthesis Box
    drawRoundedBox(ctx, 24, 24, 210, 146, 8, PALETTE.paper, isStealth ? PALETTE.rx : PALETTE.mut, 1.5);
    ctx.fillStyle = isStealth ? PALETTE.rx : PALETTE.mut;
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('1. ENZYMATIC IVT (pH 4)', 36, 44);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '600 10.5px "Inter", sans-serif';
    ctx.fillText(isStealth ? 'T7 Pol + N1-Methylpseudouridine' : 'T7 Pol + Unmodified Uridine', 36, 64);

    // Animated wavy mRNA strand
    ctx.strokeStyle = isStealth ? PALETTE.rx : PALETTE.mut;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let x = 0; x <= 176; x += 4) {
      const sy = 104 + Math.sin(x * 0.14 - t * 4) * 10;
      if (x === 0) ctx.moveTo(40 + x, sy);
      else ctx.lineTo(40 + x, sy);
    }
    ctx.stroke();

    // Modified m1Ψ nucleotide beads
    for (let i = 0; i < 6; i++) {
      const bx = 56 + i * 28;
      const by = 104 + Math.sin((bx - 40) * 0.14 - t * 4) * 10;
      ctx.fillStyle = isStealth ? PALETTE.wt : PALETTE.mut;
      ctx.beginPath();
      ctx.arc(bx, by, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = PALETTE.inkSecondary;
    ctx.font = '600 8px "JetBrains Mono", monospace';
    ctx.fillText(isStealth ? 'm1Ψ shields TLR7/8 · +dsRNA HPLC' : 'U triggers TLR7/8 innate alarm!', 36, 148);

    // Bottom-Left: 4-Lipid Ethanol Stream Box
    drawRoundedBox(ctx, 24, 190, 210, 146, 8, PALETTE.paper, PALETTE.wt, 1.5);
    ctx.fillStyle = PALETTE.wt;
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.fillText('2. 4-LIPID ETHANOL STREAM', 36, 210);
    const lipids = [
      { name: 'Ionizable Lipid (~50%)', desc: '+charge at pH 4 / neutral pH 7.4', col: PALETTE.wt },
      { name: 'Cholesterol (~38.5%)', desc: 'Membrane rigidity & stability', col: PALETTE.brake },
      { name: 'DSPC Helper (~10%)', desc: 'Bilayer helper phospholipid', col: PALETTE.rx },
      { name: 'PEG-Lipid (~1.5%)', desc: 'Controls 60–100 nm diameter', col: PALETTE.neo },
    ];
    lipids.forEach((l, i) => {
      const ly = 230 + i * 26;
      ctx.fillStyle = l.col;
      ctx.beginPath();
      ctx.arc(42, ly - 3, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = PALETTE.ink;
      ctx.font = '600 9px "Inter", sans-serif';
      ctx.fillText(l.name, 52, ly);
      ctx.fillStyle = PALETTE.inkMuted;
      ctx.font = '500 7.8px "JetBrains Mono", monospace';
      ctx.fillText(l.desc, 52, ly + 11);
    });

    // Center: Microfluidic T-Junction Rapid Mixing Chamber
    const mx = 262;
    const my = 80;
    const mw = 212;
    const mh = 200;
    drawRoundedBox(ctx, mx, my, mw, mh, 8, PALETTE.plate, PALETTE.hairlineStrong, 1.4);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('3. MICROFLUIDIC T-JUNCTION', mx + mw / 2, my + 20);

    // T-channel pipes
    ctx.strokeStyle = PALETTE.paperDeep;
    ctx.lineWidth = 22;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(mx + 30, my + 56);
    ctx.lineTo(mx + 86, my + 106);
    ctx.moveTo(mx + 30, my + 156);
    ctx.lineTo(mx + 86, my + 106);
    ctx.lineTo(mx + mw - 18, my + 106);
    ctx.stroke();

    // Animated fluid droplets colliding into assembled LNPs
    for (let i = 0; i < 6; i++) {
      const prog = ((t * 0.65 + i / 6) % 1);
      if (prog < 0.45) {
        const f = prog / 0.45;
        // Aqueous mRNA dot from top-left
        ctx.fillStyle = isStealth ? PALETTE.rx : PALETTE.mut;
        ctx.beginPath();
        ctx.arc(mx + 30 + f * 56, my + 56 + f * 50, 4, 0, Math.PI * 2);
        ctx.fill();
        // Ethanol lipid dot from bottom-left
        ctx.fillStyle = PALETTE.wt;
        ctx.beginPath();
        ctx.arc(mx + 30 + f * 56, my + 156 - f * 50, 4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Self-assembled LNP exiting right
        const f = (prog - 0.45) / 0.55;
        const lx = mx + 86 + f * (mw - 104);
        const ly = my + 106 + Math.sin(f * 10 + i) * 3;
        ctx.fillStyle = PALETTE.wtSoft;
        ctx.strokeStyle = PALETTE.wt;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(lx, ly, 8.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isStealth ? PALETTE.rx : PALETTE.mut;
        ctx.beginPath();
        ctx.arc(lx, ly, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    drawArrow(ctx, 236, 104, mx + 22, my + 56, isStealth ? PALETTE.rx : PALETTE.mut, 1.6);
    drawArrow(ctx, 236, 250, mx + 22, my + 156, PALETTE.wt, 1.6);

    ctx.fillStyle = PALETTE.inkSecondary;
    ctx.font = '600 8px "JetBrains Mono", monospace';
    ctx.fillText('Millisecond Mixing → TFF pH 7.4', mx + mw / 2, my + mh - 14);

    // Right: Encapsulated LNP Output + Cellular Translation & Cold Chain Panel
    const ox = 496;
    const oy = 24;
    const ow = 260;
    const oh = 392;
    drawRoundedBox(ctx, ox, oy, ow, oh, 8, PALETTE.paper, isStealth ? PALETTE.rxBorder : PALETTE.mutBorder, 1.5);
    drawArrow(ctx, mx + mw + 2, my + 106, ox - 3, my + 106, PALETTE.wt, 2);

    ctx.fillStyle = PALETTE.ink;
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('4. LNP QUALITY & CELL OUTPUT', ox + 14, oy + 24);

    // Magnified LNP cross-section
    const lcx = ox + ow / 2;
    const lcy = oy + 96;
    ctx.fillStyle = PALETTE.wtSoft;
    ctx.strokeStyle = PALETTE.wt;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(lcx, lcy, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // PEG corona ticks
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + t * 0.2;
      ctx.strokeStyle = PALETTE.neo;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(lcx + Math.cos(a) * 44, lcy + Math.sin(a) * 44);
      ctx.lineTo(lcx + Math.cos(a) * 52, lcy + Math.sin(a) * 52);
      ctx.stroke();
    }
    // Coiled mRNA inside
    ctx.strokeStyle = isStealth ? PALETTE.rx : PALETTE.mut;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i < 40; i++) {
      const a = i * 0.45;
      const r = 4 + i * 0.72;
      const sx = lcx + Math.cos(a) * r;
      const sy = lcy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();

    ctx.fillStyle = PALETTE.inkMuted;
    ctx.font = '600 8px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('~80 nm LNP · >90% Encapsulation', lcx, lcy + 66);

    // TLR7/8 Innate Alarm vs Protein Translation Gauges
    const bars = [
      { label: 'TLR7/8 Innate Shutdown', pct: isStealth ? 12 : 94, val: isStealth ? 'Evaded (m1Ψ)' : 'SHUTDOWN!', col: isStealth ? PALETTE.rx : PALETTE.mut },
      { label: 'Ribosome Protein Yield', pct: isStealth ? 92 : 14, val: isStealth ? 'High Antigen' : 'Blocked', col: isStealth ? PALETTE.rx : PALETTE.mut },
      { label: 'Cold-Chain Requirement', pct: 82, val: '-20 to -80 °C', col: PALETTE.wt },
    ];
    bars.forEach((b, i) => {
      const by = oy + 190 + i * 54;
      ctx.fillStyle = PALETTE.inkSecondary;
      ctx.font = '600 9px "Inter", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(b.label, ox + 14, by);
      ctx.textAlign = 'right';
      ctx.fillStyle = b.col;
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.fillText(b.val, ox + ow - 14, by);
      drawRoundedBox(ctx, ox + 14, by + 7, ow - 28, 11, 4, PALETTE.paperDeep, null);
      drawRoundedBox(ctx, ox + 14, by + 7, ((ow - 28) * b.pct) / 100, 11, 4, b.col, null);
    });

    // Bottom cold-chain strip under Left/Middle
    drawRoundedBox(ctx, 24, 354, 450, 62, 6, PALETTE.wtSoft, PALETTE.wtBorder, 1.2);
    ctx.fillStyle = PALETTE.wt;
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('COLD-CHAIN & ANALYTICAL CQA RELEASE', 36, 372);
    ctx.fillStyle = PALETTE.inkSecondary;
    ctx.font = '500 9.5px "Inter", sans-serif';
    wrapCanvasText(
      ctx,
      'mRNA phosphodiester hydrolysis demands -20 °C to -80 °C frozen shipping (or lyophilization). Release QC verifies % intact mRNA, encapsulation (>90%), LNP polydispersity (PDI <0.15), and trace dsRNA.',
      36,
      388,
      426,
      13.5,
      2
    );
  }

  // ---- Tab 5 Canvas: Radiopharma Isotope Supply Chain & Live Exponential Decay Clock ----
  function drawRadiopharmaTab(t) {
    const isAc = radioIsotope === 'ac225';
    const tHalfDays = isAc ? 9.92 : 6.65;
    const tHalfH = tHalfDays * 24;
    const accent = isAc ? PALETTE.mut : PALETTE.wt;

    // Top 4-Step Make-to-Order Logistics Pipeline
    const steps = [
      {
        x: 24,
        y: 24,
        w: 168,
        title: isAc ? '1. Th-229 / Ra-226' : '1. Nuclear Reactor',
        sub: isAc ? 'Generator / Cyclotron' : 'Lu-177 Carrier-Free',
        col: accent,
      },
      { x: 214, y: 24, w: 164, title: '2. DOTA Chelation', sub: 'Hot-Cell Radiolabeling', col: PALETTE.neo },
      { x: 400, y: 24, w: 168, title: '3. Overnight Air', sub: 'Lead-Shielded Courier', col: PALETTE.brake },
      { x: 590, y: 24, w: 166, title: '4. Nuclear Med Suite', sub: 'Patient IV Infusion', col: PALETTE.rx },
    ];

    steps.forEach((s, i) => {
      drawRoundedBox(ctx, s.x, s.y, s.w, 60, 6, PALETTE.paper, s.col, 1.5);
      ctx.fillStyle = s.col;
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(s.title, s.x + 10, s.y + 22);
      ctx.fillStyle = PALETTE.inkSecondary;
      ctx.font = '500 9.5px "Inter", sans-serif';
      ctx.fillText(s.sub, s.x + 10, s.y + 42);
      if (i < steps.length - 1) {
        drawArrow(ctx, s.x + s.w + 2, s.y + 30, steps[i + 1].x - 2, s.y + 30, PALETTE.inkMuted, 1.6);
      }
    });

    // Animated decaying isotope courier dot moving across top bar
    const courierProg = (t * 0.24) % 1;
    const courierX = 40 + courierProg * 680;
    const courierAct = Math.pow(0.5, (courierProg * radioDelayHours) / tHalfH);
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(courierX, 88, 3 + 4 * courierAct, 0, Math.PI * 2);
    ctx.fill();

    // Bottom Left: Exponential Radioactive Decay Curve (0 to 14 days)
    const gx = 24;
    const gy = 104;
    const gw = 468;
    const gh = 314;
    drawRoundedBox(ctx, gx, gy, gw, gh, 8, PALETTE.plate, PALETTE.hairline, 1.2);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('RADIOACTIVE DECAY CLOCK: A(t) = A₀ · e^(−ln(2)·t / t½)', gx + 14, gy + 22);

    const ax = gx + 48;
    const ay = gy + 44;
    const aw = gw - 68;
    const ah = 198;
    const maxDays = 14;

    // Gridlines
    for (let pct = 0; pct <= 100; pct += 25) {
      const py = ay + ah - (pct / 100) * ah;
      ctx.strokeStyle = pct === 50 ? PALETTE.brakeBorder : '#F0EFEA';
      ctx.lineWidth = pct === 50 ? 1.4 : 1;
      ctx.beginPath();
      ctx.moveTo(ax, py);
      ctx.lineTo(ax + aw, py);
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkMuted;
      ctx.font = '500 8px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${pct}%`, ax - 6, py + 3);
    }
    for (let d = 0; d <= maxDays; d += 2) {
      const px = ax + (d / maxDays) * aw;
      ctx.strokeStyle = '#F0EFEA';
      ctx.beginPath();
      ctx.moveTo(px, ay);
      ctx.lineTo(px, ay + ah);
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkMuted;
      ctx.textAlign = 'center';
      ctx.fillText(`Day ${d}`, px, ay + ah + 16);
    }

    // Axes
    ctx.strokeStyle = PALETTE.hairlineStrong;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(ax, ay + ah);
    ctx.lineTo(ax + aw, ay + ah);
    ctx.stroke();

    // Draw both curves (Ac-225 and Lu-177) so learner sees direct comparison
    const plotCurve = (halfDays, color, isPrimary) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = isPrimary ? 2.8 : 1.5;
      if (!isPrimary) ctx.setLineDash([4, 3]);
      ctx.beginPath();
      for (let i = 0; i <= 70; i++) {
        const day = (i / 70) * maxDays;
        const act = Math.pow(0.5, day / halfDays);
        const px = ax + (day / maxDays) * aw;
        const py = ay + ah - act * ah;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    };
    plotCurve(9.92, PALETTE.mut, isAc);
    plotCurve(6.65, PALETTE.wt, !isAc);

    // Transit Delay vertical slice & shaded lost activity
    const delayDays = radioDelayHours / 24;
    const dxPos = ax + (delayDays / maxDays) * aw;
    const remFrac = Math.pow(0.5, delayDays / tHalfDays);
    const dyPos = ay + ah - remFrac * ah;

    // Shade transit window
    ctx.fillStyle = isAc ? 'rgba(185, 28, 28, 0.09)' : 'rgba(29, 78, 216, 0.09)';
    ctx.fillRect(ax, ay, dxPos - ax, ah);

    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(dxPos, ay);
    ctx.lineTo(dxPos, ay + ah);
    ctx.stroke();

    // Pulsing current infusion point
    const pulse = 0.5 + 0.5 * Math.sin(t * 4);
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(dxPos, dyPos, 5.5 + 1.5 * pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Callout pill next to point
    const lblX = dxPos + 10 > ax + aw - 115 ? dxPos - 118 : dxPos + 10;
    drawPill(
      ctx,
      lblX,
      Math.max(ay + 6, dyPos - 14),
      110,
      22,
      PALETTE.plate,
      accent,
      `${(remFrac * 100).toFixed(1)}% ACTIVE`,
      accent,
      8.5
    );

    // Legend
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillStyle = PALETTE.mut;
    ctx.fillText('— Ac-225 (α · 9.92 d)', ax + aw - 6, ay + 16);
    ctx.fillStyle = PALETTE.wt;
    ctx.fillText('--- Lu-177 (β · 6.65 d)', ax + aw - 6, ay + 30);

    ctx.fillStyle = PALETTE.inkSecondary;
    ctx.font = '500 9px "Inter", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(
      `50% of batch decays every ${tHalfDays} days — weather or customs delays destroy clinical doses in transit.`,
      gx + 14,
      gy + gh - 12
    );

    // Bottom Right: Live Dose Meter & Supply Moat Box
    const rxP = 508;
    const ryP = 104;
    const rwP = 248;
    const rhP = 314;
    drawRoundedBox(ctx, rxP, ryP, rwP, rhP, 8, PALETTE.paper, PALETTE.hairline, 1.2);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('LIVE SYRINGE ACTIVITY AUDIT', rxP + 14, ryP + 22);

    const pctRem = remFrac * 100;
    const pctLost = 100 - pctRem;

    // Stacked Activity Bar
    const sbX = rxP + 14;
    const sbY = ryP + 40;
    const sbW = rwP - 28;
    drawRoundedBox(ctx, sbX, sbY, sbW, 24, 5, PALETTE.paperDeep, PALETTE.hairlineStrong, 1);
    drawRoundedBox(ctx, sbX, sbY, (sbW * pctRem) / 100, 24, 5, PALETTE.rx, null);
    drawRoundedBox(ctx, sbX + (sbW * pctRem) / 100, sbY, (sbW * pctLost) / 100, 24, 5, PALETTE.mutSoft, null);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    if (pctRem > 28) ctx.fillText(`${pctRem.toFixed(0)}% DELIVERED`, sbX + (sbW * pctRem) / 200, sbY + 15);
    ctx.fillStyle = PALETTE.mut;
    if (pctLost > 24) ctx.fillText(`${pctLost.toFixed(0)}% LOST`, sbX + (sbW * pctRem) / 100 + (sbW * pctLost) / 200, sbY + 15);

    const facts = isAc
      ? [
          ['Emission Type', '4× α-particles (~28 MeV)'],
          ['Cell Kill Radius', '40–80 µm (2–3 cells)'],
          ['Legacy Source', 'Th-229 Cow (~1–2 Ci/yr)'],
          ['Scaling Route', 'Ra-226 Cyclotron / Th-232'],
          ['Required EOS Overfill', `${(1 / remFrac).toFixed(2)}× Target Dose`],
        ]
      : [
          ['Emission Type', 'β-particle + γ imaging'],
          ['Cell Kill Radius', '~0.6–2 mm (cross-fire)'],
          ['Commercial Source', 'Nuclear Reactor (n,γ)'],
          ['Clinical Benchmark', 'Lu-177-PSMA-617 (VISION)'],
          ['Required EOS Overfill', `${(1 / remFrac).toFixed(2)}× Target Dose`],
        ];

    facts.forEach((f, idx) => {
      const fy = ryP + 92 + idx * 30;
      ctx.fillStyle = PALETTE.inkMuted;
      ctx.font = '600 8.5px "Inter", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(f[0], rxP + 14, fy);
      ctx.fillStyle = idx === 4 ? accent : PALETTE.ink;
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(f[1], rxP + rwP - 14, fy);
      ctx.strokeStyle = PALETTE.hairline;
      ctx.beginPath();
      ctx.moveTo(rxP + 14, fy + 8);
      ctx.lineTo(rxP + rwP - 14, fy + 8);
      ctx.stroke();
    });

    drawRoundedBox(ctx, rxP + 14, ryP + 244, rwP - 28, 56, 6, PALETTE.brakeSoft, PALETTE.brakeBorder, 1);
    ctx.fillStyle = PALETTE.brake;
    ctx.font = '700 8px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('MAKE-TO-ORDER MOAT', rxP + 22, ryP + 260);
    ctx.fillStyle = PALETTE.inkSecondary;
    ctx.font = '500 8.8px "Inter", sans-serif';
    wrapCanvasText(
      ctx,
      'Zero inventory warehousing: isotope contracts, hot-cell slots, and overnight air corridors are as decisive as the chelator.',
      rxP + 22,
      ryP + 275,
      rwP - 44,
      12.5,
      2
    );
  }

  function renderFrame(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    animT += dt;

    ctx.clearRect(0, 0, SIM_W, SIM_H);
    ctx.fillStyle = PALETTE.plate;
    ctx.fillRect(0, 0, SIM_W, SIM_H);

    if (activeTab === 'small_mol') drawSmallMolTab(animT);
    else if (activeTab === 'cho_mab') drawChoTab(animT);
    else if (activeTab === 'cart_vein') drawCartTab(animT);
    else if (activeTab === 'mrna_lnp') drawMrnaLnpTab(animT);
    else if (activeTab === 'radiopharma') drawRadiopharmaTab(animT);

    rafId = requestAnimationFrame(renderFrame);
  }

  container.querySelectorAll('[data-cmc-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.cmcTab;
      updateUI();
    });
  });

  updateUI();
  rafId = requestAnimationFrame(renderFrame);

  return {
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
    },
  };
}
