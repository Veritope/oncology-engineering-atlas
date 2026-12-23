// Extra Interactive Visual Plates for Scrollytelling Beats
// 1. mountTumorTypesVisual (Ch. 1 Beat 1 — Lineages, Truncal vs. Branch Trees & Metastasis)
// 2. mountPhysicsWallsVisual (Ch. 9 Beat 1 — 4 Quantitative Physics Walls Diagnostic Matrix)
// 3. mountIndustryTimelineVisual (Ch. 9 Beat 3 — 1992–2026 Oncology Breakthrough Timeline)
// 4. mountBattlefieldSummaryVisual (Drivers 1–25 Beat 5 — 20-Year Modality Outcome Matrix & Inspector)

import {
  TUMOR_TYPES,
  PHYSICS_WALLS,
  INDUSTRY_BATTLEFIELD,
  IMMUNE_ESCAPE_TRICKS,
} from '../data/foundations.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtInline(str) {
  return esc(str)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

function linkRef(refStr) {
  const s = String(refStr ?? '').trim();
  if (!s) return '';
  if (/^PMID:\s*\d+/i.test(s)) {
    const num = s.replace(/^PMID:\s*/i, '');
    return `<a href="https://pubmed.ncbi.nlm.nih.gov/${num}/" target="_blank" rel="noopener noreferrer" class="mono">${esc(s)}</a>`;
  }
  if (/^NCT\d+/i.test(s)) {
    return `<a href="https://clinicaltrials.gov/study/${encodeURIComponent(s)}" target="_blank" rel="noopener noreferrer" class="mono">${esc(s)}</a>`;
  }
  if (/^10\.\d{4,9}\//.test(s)) {
    return `<a href="https://doi.org/${encodeURIComponent(s)}" target="_blank" rel="noopener noreferrer" class="mono">${esc(s)}</a>`;
  }
  if (/^https?:\/\//i.test(s)) {
    return `<a href="${esc(s)}" target="_blank" rel="noopener noreferrer" class="mono">${esc(s)}</a>`;
  }
  return `<span class="mono">${esc(s)}</span>`;
}

function statusClass(status) {
  const s = String(status || '').toLowerCase();
  if (s.includes('approved')) return 'badge-approved';
  if (s.includes('active')) return 'badge-active';
  if (s.includes('failed') || s.includes('halted')) return 'badge-failed';
  return 'badge-early';
}

const DRIVER_SLUG_MAP = {
  TP53: 'tp53',
  KRAS: 'kras',
  APC: 'apc',
  CTNNB1: 'ctnnb1',
  PIK3CA: 'pik3ca',
  EGFR: 'egfr',
  MYC: 'myc',
  BRAF: 'braf',
  RB1: 'rb1',
  PTEN: 'pten',
  'BRCA1/2': 'brca1_2',
  FGFR3: 'fgfr3',
  ERBB2: 'erbb2',
  SMAD4: 'smad4',
  'CDKN2A+MTAP': 'cdkn2a_mtap',
  STK11: 'stk11',
  'BCR-ABL': 'bcr_abl',
  'NF2/YAP/TEAD': 'nf2_yap_tead',
  'KIT/PDGFRA': 'kit_pdgfra',
  'IDH1/2': 'idh1_2',
  NTRK: 'ntrk',
};

// ============================================================================
// 1. Ch. 1 Beat 1: Tumor Types, Truncal vs. Branch Evolution & Metastasis
// ============================================================================

export function mountTumorTypesVisual(container) {
  let activeTab = 'lineages'; // 'lineages' | 'tree' | 'metastasis'
  let selectedLineageIdx = 0;
  let treeDrugMode = 'none'; // 'none' | 'truncal' | 'branch'
  let selectedMetStage = 0;

  const SHARE_PCTS = [82, 3, 10, 2, 3];
  const LINEAGE_COLORS = ['#1D4ED8', '#7C3AED', '#B91C1C', '#0F766E', '#B45309'];

  const MET_STAGES = [
    {
      num: '01',
      title: 'Localized Primary Tumor',
      tag: 'Curable by Surgery / Radiation',
      color: '#1D4ED8',
      desc: 'Cancer cells proliferate inside their tissue of origin, still bounded by an intact basement membrane. Complete local excision or stereotactic radiation can eradicate 100% of clones.',
    },
    {
      num: '02',
      title: 'Basement Membrane Breach',
      tag: 'MMP-2/9/14 & uPA Proteases',
      color: '#B45309',
      desc: 'Invasive subclones secrete extracellular matrix proteases (MMP-2, MMP-9, MMP-14, uPA) and undergo epithelial-to-mesenchymal transition (EMT), dissolving collagen walls to invade surrounding stroma.',
    },
    {
      num: '03',
      title: 'Intravasation & Circulation',
      tag: 'CTCs & Platelet Cloaking',
      color: '#B91C1C',
      desc: 'Cells squeeze into leaky tumor blood or lymphatic vessels. Most circulating tumor cells (CTCs) die from shear stress or NK-cell patrol; survivors cloak themselves in platelets to reach distant capillary beds.',
    },
    {
      num: '04',
      title: 'Extravasation & Dormancy',
      tag: 'Seed-and-Soil Micro-niches',
      color: '#7C3AED',
      desc: 'Surviving cells arrest in narrow capillaries of the liver, lung, bone marrow, or brain, exit into tissue parenchyma, and either enter quiescent dormancy or awaken via local growth cues.',
    },
    {
      num: '05',
      title: 'Distant Organ Colonization (Stage IV)',
      tag: 'Requires Systemic Engineering',
      color: '#0F766E',
      desc: 'Macroscopic metastases remodel distant organs and spawn secondary branches. Because lesions are distributed systemically (including behind the blood-brain barrier), durable control requires systemic targeted or immune therapies.',
    },
  ];

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 1.1 · TUMOR LINEAGES, CLONAL TREES &amp; METASTASIS</div>
          <div class="figure-title">What Cancer Is: Tissue Lineages, Truncal Evolution &amp; Distant Spread</div>
        </div>
        <div class="segmented" role="tablist" aria-label="Tumor biology views">
          <button type="button" class="ctrl-btn active" data-tt-tab="lineages">5 Lineages</button>
          <button type="button" class="ctrl-btn" data-tt-tab="tree">Truncal vs. Branch</button>
          <button type="button" class="ctrl-btn" data-tt-tab="metastasis">Metastasis Cascade</button>
        </div>
      </div>

      <div class="figure-body" data-tt="body"></div>

      <div class="figure-caption" data-tt="caption"></div>
    </div>
  `;

  const bodyEl = container.querySelector('[data-tt="body"]');
  const captionEl = container.querySelector('[data-tt="caption"]');

  function renderLineagesTab() {
    const item = TUMOR_TYPES[selectedLineageIdx] || TUMOR_TYPES[0];
    const color = LINEAGE_COLORS[selectedLineageIdx % LINEAGE_COLORS.length];

    bodyEl.innerHTML = `
      <div class="vx-prop-bar" role="group" aria-label="Approximate share of human cancers">
        ${TUMOR_TYPES.map((t, i) => {
          const pct = SHARE_PCTS[i] || 5;
          const active = i === selectedLineageIdx;
          return `<button type="button" class="vx-prop-seg ${active ? 'active' : ''}" data-tt-lin="${i}" style="flex:${Math.max(pct, 9)} 1 0;background:${LINEAGE_COLORS[i]};opacity:${active ? '1' : '0.45'};" title="${esc(t.name)} (${esc(t.share)})">
            <span class="mono">${esc(t.name.split(' ')[0])}</span>
          </button>`;
        }).join('')}
      </div>

      <div class="vx-chip-row" style="margin:10px 0 14px;">
        ${TUMOR_TYPES.map(
          (t, i) => `
          <button type="button" class="ctrl-btn ${i === selectedLineageIdx ? 'active' : ''}" data-tt-lin="${i}">
            ${esc(t.name.split(' (')[0])}
          </button>`
        ).join('')}
      </div>

      <div class="vx-inspector-card" style="border-left:3px solid ${color};">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:6px;">
          <strong style="font-family:var(--font-serif);font-size:1.12rem;color:var(--ink);">${esc(item.name)}</strong>
          <span class="badge" style="border-color:${color};color:${color};background:#FFFFFF;">${esc(item.share)}</span>
        </div>
        <p style="margin:0 0 8px;font-size:0.84rem;color:var(--ink);"><strong>Tissue of Origin:</strong> ${esc(item.origin)}</p>
        <p style="margin:0 0 10px;font-size:0.84rem;color:var(--ink-secondary);">${esc(item.biology)}</p>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
          <span class="mono" style="font-size:0.68rem;text-transform:uppercase;color:var(--ink-muted);">Signature Drivers:</span>
          ${(item.keyDrivers || [])
            .map((g) => {
              const slug = DRIVER_SLUG_MAP[g];
              return slug
                ? `<a href="#driver/${slug}" class="badge badge-mut" style="text-decoration:none;">${esc(g)} ↗</a>`
                : `<span class="badge">${esc(g)}</span>`;
            })
            .join('')}
        </div>
      </div>
    `;

    captionEl.innerHTML =
      '<strong>Lineage architecture:</strong> Roughly <strong>80–85%</strong> of adult malignancies are epithelial <em>carcinomas</em>, while smaller lineages (hematologic, sarcomas, gliomas, neuroendocrine SCLC) obey distinct driver rules and drug-delivery physics.';

    bodyEl.querySelectorAll('[data-tt-lin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedLineageIdx = Number(btn.dataset.ttLin);
        renderLineagesTab();
      });
    });
  }

  function renderTreeTab() {
    const truncalHit = treeDrugMode === 'truncal';
    const branchHit = treeDrugMode === 'branch';

    bodyEl.innerHTML = `
      <div class="vx-chip-row" style="margin-bottom:12px;">
        <button type="button" class="ctrl-btn ${treeDrugMode === 'none' ? 'active' : ''}" data-tree-mode="none">Untreated Tumor Tree</button>
        <button type="button" class="ctrl-btn ${truncalHit ? 'active-rx' : ''}" data-tree-mode="truncal">Drug Hits Truncal Driver</button>
        <button type="button" class="ctrl-btn ${branchHit ? 'active-brake' : ''}" data-tree-mode="branch">Drug Hits Branch Subclone</button>
      </div>

      <div class="pathway-svg-wrap" style="padding:10px;">
        <svg viewBox="0 0 640 275" width="100%" role="img" aria-label="Truncal versus branch clonal evolution diagram">
          <rect x="0" y="0" width="640" height="275" fill="#FFFFFF" />

          <!-- Axis labels -->
          <text x="20" y="22" font-family="JetBrains Mono, monospace" font-size="10" fill="#71717A" font-weight="600">EVOLUTIONARY TIME →</text>
          <text x="20" y="258" font-family="JetBrains Mono, monospace" font-size="10" fill="#71717A">FOUNDING CELL</text>
          <text x="195" y="258" font-family="JetBrains Mono, monospace" font-size="10" fill="#B91C1C" font-weight="600">TRUNCAL DRIVER (100% CELLS)</text>
          <text x="455" y="258" font-family="JetBrains Mono, monospace" font-size="10" fill="#52525B">BRANCH SUBCLONES</text>

          <!-- Healthy cell to Trunk -->
          <line x1="78" y1="138" x2="210" y2="138" stroke="#1D4ED8" stroke-width="5" />
          <line x1="210" y1="138" x2="345" y2="138" stroke="${truncalHit ? '#0F766E' : '#B91C1C'}" stroke-width="10" stroke-dasharray="${truncalHit ? '6 4' : 'none'}" />

          <!-- Branches -->
          <path d="M 345 138 C 400 138, 415 62, 520 56" fill="none" stroke="${truncalHit ? '#CBD5E1' : '#B91C1C'}" stroke-width="${branchHit ? '7' : '5'}" stroke-dasharray="${truncalHit ? '5 5' : 'none'}" />
          <path d="M 345 138 C 405 138, 425 138, 520 138" fill="none" stroke="${truncalHit || branchHit ? '#CBD5E1' : '#B45309'}" stroke-width="5" stroke-dasharray="${truncalHit || branchHit ? '5 5' : 'none'}" />
          <path d="M 345 138 C 400 138, 415 212, 520 218" fill="none" stroke="${truncalHit ? '#CBD5E1' : '#4338CA'}" stroke-width="${branchHit ? '7' : '5'}" stroke-dasharray="${truncalHit ? '5 5' : 'none'}" />

          <!-- Founding Cell Node -->
          <circle cx="70" cy="138" r="22" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2" />
          <text x="70" y="135" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" fill="#1D4ED8">NORMAL</text>
          <text x="70" y="147" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#1D4ED8">CELL</text>

          <!-- Truncal Node -->
          <rect x="195" y="114" width="142" height="48" rx="8" fill="${truncalHit ? '#F0FDFA' : '#FEF2F2'}" stroke="${truncalHit ? '#0F766E' : '#B91C1C'}" stroke-width="2.2" />
          <text x="266" y="134" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="${truncalHit ? '#0F766E' : '#B91C1C'}">${truncalHit ? 'TRUNCAL BLOCKED' : 'TRUNCAL HIT'}</text>
          <text x="266" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#52525B">e.g. KRAS / APC / EGFR</text>

          <!-- Subclone A -->
          <rect x="478" y="34" width="144" height="44" rx="7" fill="${truncalHit ? '#F8FAFC' : '#FEF2F2'}" stroke="${truncalHit ? '#CBD5E1' : '#B91C1C'}" stroke-width="1.8" />
          <text x="550" y="53" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600" fill="${truncalHit ? '#94A3B8' : '#991B1B'}">SUBCLONE A (Primary)</text>
          <text x="550" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" fill="${truncalHit ? '#94A3B8' : '#52525B'}">${truncalHit ? 'Collapses' : branchHit ? 'Expands to relapse!' : 'Trunk + Branch A'}</text>

          <!-- Subclone B -->
          <rect x="478" y="116" width="144" height="44" rx="7" fill="${truncalHit || branchHit ? '#F0FDFA' : '#FFFBEB'}" stroke="${truncalHit || branchHit ? '#0F766E' : '#B45309'}" stroke-width="1.8" stroke-dasharray="${truncalHit || branchHit ? '4 3' : 'none'}" />
          <text x="550" y="135" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600" fill="${truncalHit || branchHit ? '#0F766E' : '#92400E'}">SUBCLONE B (Target)</text>
          <text x="550" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" fill="${truncalHit || branchHit ? '#0F766E' : '#52525B'}">${truncalHit || branchHit ? 'Eliminated' : 'Trunk + Branch B'}</text>

          <!-- Subclone C -->
          <rect x="478" y="196" width="144" height="44" rx="7" fill="${truncalHit ? '#F8FAFC' : '#EEF2FF'}" stroke="${truncalHit ? '#CBD5E1' : '#4338CA'}" stroke-width="1.8" />
          <text x="550" y="215" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600" fill="${truncalHit ? '#94A3B8' : '#3730A3'}">SUBCLONE C (Metastasis)</text>
          <text x="550" y="230" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" fill="${truncalHit ? '#94A3B8' : '#52525B'}">${truncalHit ? 'Collapses' : branchHit ? 'Expands to relapse!' : 'Trunk + Branch C'}</text>
        </svg>
      </div>
    `;

    const msg =
      treeDrugMode === 'truncal'
        ? '<strong>Truncal targeting:</strong> Cutting the shared founding mutation hits 100% of cells across primary and metastatic sites simultaneously (e.g., <code>EGFR</code>, <code>KRAS</code>, <code>BCR-ABL</code>).'
        : treeDrugMode === 'branch'
          ? '<strong>Branch targeting trap:</strong> Eliminating only Subclone B leaves Subclones A and C completely untouched—causing rapid Darwinian outgrowth and clinical relapse.'
          : '<strong>Clonal architecture:</strong> Click the buttons above to compare hitting the founding <em>truncal</em> driver versus pruning a late <em>branch</em> subclone.';
    captionEl.innerHTML = msg;

    bodyEl.querySelectorAll('[data-tree-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        treeDrugMode = btn.dataset.treeMode;
        renderTreeTab();
      });
    });
  }

  function renderMetastasisTab() {
    const st = MET_STAGES[selectedMetStage] || MET_STAGES[0];
    bodyEl.innerHTML = `
      <div class="pathway-svg-wrap" style="padding:10px;margin-bottom:12px;">
        <svg viewBox="0 0 640 168" width="100%" role="img" aria-label="Five-stage metastatic cascade">
          <rect x="0" y="0" width="640" height="168" fill="#FFFFFF" />
          <!-- Blood vessel band -->
          <rect x="242" y="18" width="156" height="132" rx="8" fill="#FEF2F2" stroke="#FECACA" stroke-width="1.4" />
          <text x="320" y="34" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" fill="#B91C1C">BLOOD / LYMPHATICS</text>

          <!-- Flow arrows -->
          <line x1="94" y1="88" x2="546" y2="88" stroke="#D4D4D8" stroke-width="2.5" stroke-dasharray="4 4" />

          ${MET_STAGES.map((m, i) => {
            const cx = 68 + i * 126;
            const active = i === selectedMetStage;
            return `
              <g data-met-node="${i}" style="cursor:pointer;">
                <circle cx="${cx}" cy="88" r="${active ? 26 : 21}" fill="${active ? m.color : '#FFFFFF'}" stroke="${m.color}" stroke-width="${active ? 2.6 : 1.8}" />
                <text x="${cx}" y="92" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="${active ? '#FFFFFF' : m.color}">${m.num}</text>
                <text x="${cx}" y="134" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.2" font-weight="${active ? 700 : 500}" fill="${active ? '#18181B' : '#52525B'}">${esc(m.title.split(' ')[0])}</text>
                <text x="${cx}" y="147" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.6" fill="#71717A">${esc(m.title.split(' ').slice(1, 2).join(' '))}</text>
              </g>
            `;
          }).join('')}
        </svg>
      </div>

      <div class="vx-chip-row" style="margin-bottom:10px;">
        ${MET_STAGES.map(
          (m, i) =>
            `<button type="button" class="ctrl-btn ${i === selectedMetStage ? 'active' : ''}" data-met-btn="${i}">${m.num}. ${esc(m.title.split(' (')[0])}</button>`
        ).join('')}
      </div>

      <div class="vx-inspector-card" style="border-left:3px solid ${st.color};">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:5px;">
          <strong style="font-family:var(--font-serif);font-size:1.06rem;">Stage ${st.num} — ${esc(st.title)}</strong>
          <span class="badge" style="color:${st.color};border-color:${st.color};background:#FFFFFF;">${esc(st.tag)}</span>
        </div>
        <p style="margin:0;font-size:0.84rem;color:var(--ink-secondary);">${esc(st.desc)}</p>
      </div>
    `;

    captionEl.innerHTML =
      '<strong>Why Stage IV changes the engineering problem:</strong> Localized tumors are cured physically; metastatic spread demands systemic medicines that reach liver, lung, bone, and brain while sparing healthy organs.';

    bodyEl.querySelectorAll('[data-met-node], [data-met-btn]').forEach((el) => {
      el.addEventListener('click', () => {
        selectedMetStage = Number(el.dataset.metNode ?? el.dataset.metBtn);
        renderMetastasisTab();
      });
    });
  }

  function render() {
    container.querySelectorAll('[data-tt-tab]').forEach((b) =>
      b.classList.toggle('active', b.dataset.ttTab === activeTab)
    );
    if (activeTab === 'lineages') renderLineagesTab();
    else if (activeTab === 'tree') renderTreeTab();
    else renderMetastasisTab();
  }

  container.querySelectorAll('[data-tt-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.ttTab;
      render();
    });
  });

  render();
  return { resize() {}, destroy() {} };
}

// ============================================================================
// 2. Ch. 9 Beat 1: 4 Quantitative Physics Walls Diagnostic Matrix
// ============================================================================

export function mountPhysicsWallsVisual(container) {
  let activeWallIdx = 0;

  const WALL_SPECS = [
    {
      idx: 0,
      short: 'Wall 1 · PK Corridor',
      accent: '#1D4ED8',
      failed: ['Unmodified IL-2 (15 kDa renal washout / CLS)', 'Low trough dabogratinib 60 mg (~20% under-exposed)'],
      fixed: ['VT3989 intermittent dosing (spares kidney UACR)', 'WTX-124 albumin-tethered prodrug (days in blood, rapid renal flush if leaked)'],
      svg: `
        <svg viewBox="0 0 600 185" width="100%" role="img" aria-label="PK exposure corridor diagram">
          <rect x="0" y="0" width="600" height="185" fill="#FFFFFF" />
          <!-- Toxicity Ceiling -->
          <rect x="44" y="16" width="532" height="36" fill="#FEF2F2" />
          <line x1="44" y1="52" x2="576" y2="52" stroke="#B91C1C" stroke-width="1.6" stroke-dasharray="5 4" />
          <text x="52" y="38" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600" fill="#B91C1C">TOXICITY CEILING (Cmax — CRS, Marrow, Kidney)</text>
          <!-- Safe Corridor -->
          <rect x="44" y="52" width="532" height="66" fill="#F0FDFA" />
          <text x="310" y="88" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600" fill="#0F766E">THERAPEUTIC CORRIDOR</text>
          <!-- Efficacy Floor -->
          <rect x="44" y="118" width="532" height="42" fill="#FFFBEB" />
          <line x1="44" y1="118" x2="576" y2="118" stroke="#B45309" stroke-width="1.6" stroke-dasharray="5 4" />
          <text x="52" y="143" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600" fill="#92400E">EFFICACY FLOOR (Trough Cmin — Signaling Rebound Below)</text>
          <!-- Spiky curve (bad) -->
          <path d="M 48 148 Q 95 16 142 138 T 242 142 T 342 144" fill="none" stroke="#B91C1C" stroke-width="2" opacity="0.55" />
          <!-- Controlled curve (good) -->
          <path d="M 48 112 Q 110 62 175 104 T 310 100 T 445 98 T 565 96" fill="none" stroke="#0F766E" stroke-width="3" />
          <text x="455" y="72" font-family="Inter, sans-serif" font-size="9.5" font-weight="600" fill="#0F766E">Engineered PK</text>
          <text x="115" y="28" font-family="Inter, sans-serif" font-size="9" fill="#B91C1C">Cmax spike</text>
          <text x="310" y="175" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#71717A">DOSING INTERVAL (TIME) · 60 kDa KIDNEY FILTRATION CUTOFF</text>
        </svg>`,
    },
    {
      idx: 1,
      short: 'Wall 2 · Target Hygiene',
      accent: '#B91C1C',
      failed: ['Magrolimab (CD47 on healthy RBCs → anemia)', 'JANX008 (EGFR on skin/gut)', 'OPB-101 (Mesothelin on pleura/pericardium)'],
      fixed: ['Dabogratinib (>14–20× FGFR3 vs FGFR1/2/4)', 'OPB-201 (Intracellular PRAME cancer-testis on HLA-A*02)', 'Yescarta (Expendable CD19 B-cell lineage)'],
      svg: `
        <svg viewBox="0 0 600 185" width="100%" role="img" aria-label="Target hygiene expression comparison">
          <rect x="0" y="0" width="600" height="185" fill="#FFFFFF" />
          <text x="20" y="22" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600" fill="#71717A">TUMOR VS. VITAL ORGAN TARGET EXPRESSION</text>
          <!-- Row 1 Dirty Target -->
          <text x="20" y="54" font-family="Inter, sans-serif" font-size="10.5" font-weight="600" fill="#18181B">Dirty Surface (EGFR / CD47)</text>
          <rect x="210" y="42" width="220" height="14" rx="3" fill="#B91C1C" />
          <text x="438" y="53" font-family="JetBrains Mono, monospace" font-size="9" fill="#B91C1C">Tumor + Skin / RBCs (TOX!)</text>
          <rect x="210" y="60" width="185" height="10" rx="3" fill="#FCA5A5" />
          <text x="403" y="68" font-family="Inter, sans-serif" font-size="8.5" fill="#71717A">Healthy organ copy #</text>
          <!-- Row 2 Clean Target -->
          <text x="20" y="106" font-family="Inter, sans-serif" font-size="10.5" font-weight="600" fill="#18181B">Clean Firewall (PRAME / DLL3)</text>
          <rect x="210" y="94" width="235" height="14" rx="3" fill="#0F766E" />
          <text x="453" y="105" font-family="JetBrains Mono, monospace" font-size="9" fill="#0F766E">Tumor-restricted</text>
          <rect x="210" y="112" width="10" height="10" rx="2" fill="#99F6E4" />
          <text x="228" y="121" font-family="Inter, sans-serif" font-size="8.5" fill="#0F766E">Near-zero vital organ expression</text>
          <!-- Row 3 Isoform -->
          <text x="20" y="156" font-family="Inter, sans-serif" font-size="10.5" font-weight="600" fill="#18181B">Isoform-Selective (FGFR3)</text>
          <rect x="210" y="144" width="215" height="14" rx="3" fill="#1D4ED8" />
          <text x="433" y="155" font-family="JetBrains Mono, monospace" font-size="9" fill="#1D4ED8">&gt;14–20× selectivity vs FGFR1</text>
        </svg>`,
    },
    {
      idx: 2,
      short: 'Wall 3 · Protease Math',
      accent: '#B45309',
      failed: ['Single-masked EGFR TCE (JANX008 halted Apr 2026: 1% leakage × picomolar CD3 potency breaks skin/gut)'],
      fixed: ['WTX-124 masked IL-2 (99% attenuation → 0% CLS outpatient)', 'JANX014 double-masked AND-gate PSMA TCE'],
      svg: `
        <svg viewBox="0 0 600 185" width="100%" role="img" aria-label="Protease masking threshold math">
          <rect x="0" y="0" width="600" height="185" fill="#FFFFFF" />
          <text x="20" y="22" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600" fill="#71717A">WHY 1% MASK LEAKAGE BEHAVES DIFFERENTLY BY MODALITY</text>
          <!-- Left Box: IL-2 -->
          <rect x="20" y="36" width="272" height="132" rx="8" fill="#F0FDFA" stroke="#99F6E4" stroke-width="1.5" />
          <text x="34" y="57" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#0F766E">MASKED CYTOKINE (WTX-124)</text>
          <text x="34" y="77" font-family="Inter, sans-serif" font-size="10" fill="#18181B">99% mask → 1% blood leakage</text>
          <text x="34" y="96" font-family="Inter, sans-serif" font-size="9.5" fill="#52525B">1% active IL-2 stays BELOW</text>
          <text x="34" y="111" font-family="Inter, sans-serif" font-size="9.5" fill="#52525B">endothelial CLS threshold.</text>
          <rect x="34" y="126" width="188" height="26" rx="4" fill="#0F766E" />
          <text x="128" y="143" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600" fill="#FFFFFF">RESULT: 0% CLS OUTPATIENT</text>

          <!-- Right Box: CD3 TCE -->
          <rect x="308" y="36" width="272" height="132" rx="8" fill="#FEF2F2" stroke="#FECACA" stroke-width="1.5" />
          <text x="322" y="57" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#B91C1C">PICOMOLAR CD3 TCE + EGFR</text>
          <text x="322" y="77" font-family="Inter, sans-serif" font-size="10" fill="#18181B">99% mask → 1% active TCE in skin/gut</text>
          <text x="322" y="96" font-family="Inter, sans-serif" font-size="9.5" fill="#52525B">Picomolar CD3 potency STILL crosses</text>
          <text x="322" y="111" font-family="Inter, sans-serif" font-size="9.5" fill="#52525B">healthy-organ cytolysis cliff.</text>
          <rect x="322" y="126" width="240" height="26" rx="4" fill="#B45309" />
          <text x="442" y="143" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" fill="#FFFFFF">FIX: CLEAN TARGET + DOUBLE MASK</text>
        </svg>`,
    },
    {
      idx: 3,
      short: 'Wall 4 · Synergy vs. IDA',
      accent: '#0F766E',
      failed: ['Wave-1 TIGIT + PD-L1 SKYSCRAPER Phase 3 misses (failed to beat IDA / stacked irAEs)'],
      fixed: ['Daraxonrasib RAS(ON) + Zolucatetide (β-catenin) or VT3989 (TEAD)', 'JANX007 (PSMA TCE) + JANX013 (CD28 Signal 2)'],
      svg: `
        <svg viewBox="0 0 600 185" width="100%" role="img" aria-label="Independent drug action versus true mechanistic synergy">
          <rect x="0" y="0" width="600" height="185" fill="#FFFFFF" />
          <text x="20" y="22" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600" fill="#71717A">INDEPENDENT DRUG ACTION (IDA) VS. MECHANISTIC ESCAPE BLOCKADE</text>
          <rect x="20" y="38" width="268" height="130" rx="8" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1.5" />
          <text x="34" y="59" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#92400E">PALMER–SORGER IDA (2 LOTTERY TICKETS)</text>
          <text x="34" y="81" font-family="Inter, sans-serif" font-size="9.5" fill="#52525B">Drug A + Drug B act independently:</text>
          <text x="34" y="98" font-family="Inter, sans-serif" font-size="9.5" fill="#52525B">Each patient responds to their better</text>
          <text x="34" y="113" font-family="Inter, sans-serif" font-size="9.5" fill="#52525B">drug, while Grade 3+ toxicities STACK.</text>
          <text x="34" y="144" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" fill="#B45309">P(A∪B) = P(A) + P(B) − P(A)P(B)</text>

          <rect x="308" y="38" width="272" height="130" rx="8" fill="#F0FDFA" stroke="#99F6E4" stroke-width="1.5" />
          <text x="322" y="59" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#0F766E">TRUE SYNERGY (ESCAPE BLOCKADE)</text>
          <text x="322" y="81" font-family="Inter, sans-serif" font-size="9.5" fill="#52525B">Drug A shuts truncal RAS(ON) engine;</text>
          <text x="322" y="98" font-family="Inter, sans-serif" font-size="9.5" fill="#52525B">Drug B locks the exact bypass route</text>
          <text x="322" y="113" font-family="Inter, sans-serif" font-size="9.5" fill="#52525B">(YAP/TEAD, β-catenin, or PRMT5)</text>
          <text x="322" y="144" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" fill="#0F766E">NON-OVERLAPPING TOX + DEEP RESPONSE</text>
        </svg>`,
    },
  ];

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 9.1 · 4 PHYSICS WALLS DIAGNOSTIC MATRIX</div>
          <div class="figure-title">Inspect Each Physical Boundary, Clinical Failure Mode &amp; Engineering Fix</div>
        </div>
      </div>

      <div class="figure-controls" role="tablist" aria-label="Four physics walls">
        ${WALL_SPECS.map(
          (w, i) =>
            `<button type="button" class="ctrl-btn ${i === 0 ? 'active' : ''}" data-pw-btn="${i}">${esc(w.short)}</button>`
        ).join('')}
      </div>

      <div class="figure-body" data-pw="body"></div>
      <div class="figure-caption" data-pw="caption"></div>
    </div>
  `;

  const bodyEl = container.querySelector('[data-pw="body"]');
  const captionEl = container.querySelector('[data-pw="caption"]');

  function render() {
    const wall = PHYSICS_WALLS[activeWallIdx] || PHYSICS_WALLS[0];
    const spec = WALL_SPECS[activeWallIdx] || WALL_SPECS[0];

    container.querySelectorAll('[data-pw-btn]').forEach((b) =>
      b.classList.toggle('active', Number(b.dataset.pwBtn) === activeWallIdx)
    );

    bodyEl.innerHTML = `
      <div class="pathway-svg-wrap" style="padding:8px;margin-bottom:12px;">
        ${spec.svg}
      </div>

      <div class="vx-inspector-card" style="border-left:3px solid ${spec.accent};margin-bottom:10px;">
        <div class="mono" style="font-size:0.68rem;text-transform:uppercase;color:${spec.accent};font-weight:700;margin-bottom:4px;">${esc(wall.num)}</div>
        <strong style="font-family:var(--font-serif);font-size:1.05rem;display:block;margin-bottom:6px;">${esc(wall.title)}</strong>
        <p style="margin:0;font-size:0.84rem;color:var(--ink-secondary);">${esc(wall.summary)}</p>
      </div>

      <div class="vx-dual-cols">
        <div class="vx-mini-box vx-mini-fail">
          <div class="mono vx-mini-head">Hit the Wall (Failure Mode)</div>
          <ul>${spec.failed.map((f) => `<li>${fmtInline(f)}</li>`).join('')}</ul>
        </div>
        <div class="vx-mini-box vx-mini-fix">
          <div class="mono vx-mini-head">Engineered Around the Wall</div>
          <ul>${spec.fixed.map((f) => `<li>${fmtInline(f)}</li>`).join('')}</ul>
        </div>
      </div>
    `;

    captionEl.innerHTML = `<strong>Quantitative rule (${esc(wall.num)}):</strong> ${esc((wall.details || [])[0] || wall.summary)}`;
  }

  container.querySelectorAll('[data-pw-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeWallIdx = Number(btn.dataset.pwBtn);
      render();
    });
  });

  render();
  return { resize() {}, destroy() {} };
}

// ============================================================================
// 3. Ch. 9 Beat 3: 1992–2026 Oncology Breakthrough Timeline
// ============================================================================

export function mountIndustryTimelineVisual(container) {
  let filter = 'all';
  let selectedIdx = 9; // Default to Aug 2026 Daraxonrasib (RASONQUE) milestone

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 9.3 · 1992–2026 CLINICAL BREAKTHROUGH TIMELINE</div>
          <div class="figure-title">Scrub Three Decades of Oncology Trials: Approved, Active &amp; Halted</div>
        </div>
      </div>

      <div class="figure-controls">
        <button type="button" class="ctrl-btn active" data-tl-filter="all">All (${INDUSTRY_BATTLEFIELD.length})</button>
        <button type="button" class="ctrl-btn" data-tl-filter="FDA Approved">FDA Approved</button>
        <button type="button" class="ctrl-btn" data-tl-filter="Active Clinical">Active Clinical</button>
        <button type="button" class="ctrl-btn" data-tl-filter="Failed / Halted">Failed / Halted</button>
      </div>

      <div class="figure-body" data-tl="body"></div>
      <div class="figure-caption" data-tl="caption"></div>
    </div>
  `;

  const bodyEl = container.querySelector('[data-tl="body"]');
  const captionEl = container.querySelector('[data-tl="caption"]');

  function render() {
    const filtered = INDUSTRY_BATTLEFIELD.map((item, origIdx) => ({ item, origIdx })).filter(
      ({ item }) => filter === 'all' || item.status === filter
    );
    if (!filtered.some((x) => x.origIdx === selectedIdx) && filtered.length) {
      selectedIdx = filtered[0].origIdx;
    }
    const current = INDUSTRY_BATTLEFIELD[selectedIdx] || INDUSTRY_BATTLEFIELD[0];
    const posInFiltered = filtered.findIndex((x) => x.origIdx === selectedIdx);

    bodyEl.innerHTML = `
      <div class="vx-timeline-track" role="listbox" aria-label="Oncology milestones 1992 to 2026">
        ${filtered
          .map(({ item, origIdx }) => {
            const active = origIdx === selectedIdx;
            const stCls = statusClass(item.status);
            return `
            <button type="button" class="vx-tl-node ${active ? 'active' : ''} ${stCls}" data-tl-idx="${origIdx}">
              <span class="mono vx-tl-era">${esc(item.era)}</span>
              <span class="vx-tl-drug">${esc(item.drug.split(' (')[0])}</span>
            </button>`;
          })
          .join('')}
      </div>

      <div class="vx-inspector-card" style="margin-top:14px;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
          <div>
            <span class="mono" style="font-size:0.7rem;color:var(--ink-muted);display:block;">${esc(current.era)} · ${esc(current.category)}</span>
            <strong style="font-family:var(--font-serif);font-size:1.14rem;color:var(--ink);">${esc(current.drug)}</strong>
          </div>
          <span class="badge ${statusClass(current.status)}">${esc(current.status)}</span>
        </div>
        <p style="margin:0 0 8px;font-size:0.84rem;"><strong>Engineering Strategy:</strong> ${esc(current.strategy)}</p>
        <p style="margin:0 0 8px;font-size:0.84rem;"><strong>Clinical Outcome:</strong> ${esc(current.outcome)}</p>
        <div class="pathway-hook-box" style="margin-top:8px;">
          <strong>Enduring Lesson:</strong> ${esc(current.lesson)}
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:12px;">
          <button type="button" class="ctrl-btn" data-tl-step="-1" ${posInFiltered <= 0 ? 'disabled' : ''}>← Previous Era</button>
          <span class="mono" style="font-size:0.72rem;color:var(--ink-muted);align-self:center;">${posInFiltered + 1} / ${filtered.length}</span>
          <button type="button" class="ctrl-btn" data-tl-step="1" ${posInFiltered >= filtered.length - 1 ? 'disabled' : ''}>Next Era →</button>
        </div>
      </div>
    `;

    captionEl.innerHTML =
      '<strong>34-year trajectory:</strong> From ICU-bound native IL-2 (1992) and single-arm Phase 1 mirages (<code>NKTR-214</code>) to August 2026 pan-RAS(ON) molecular glues (<code>RASONQUE</code>), stapled Helicons (<code>zolucatetide</code>), and isoform-pure kinase inhibitors.';

    bodyEl.querySelectorAll('[data-tl-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedIdx = Number(btn.dataset.tlIdx);
        render();
      });
    });

    bodyEl.querySelectorAll('[data-tl-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const delta = Number(btn.dataset.tlStep);
        const nextPos = posInFiltered + delta;
        if (nextPos >= 0 && nextPos < filtered.length) {
          selectedIdx = filtered[nextPos].origIdx;
          render();
        }
      });
    });
  }

  container.querySelectorAll('[data-tl-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      filter = btn.dataset.tlFilter;
      container.querySelectorAll('[data-tl-filter]').forEach((b) => b.classList.toggle('active', b === btn));
      render();
    });
  });

  render();
  return { resize() {}, destroy() {} };
}

// ============================================================================
// 4. Drivers 1–25 Beat 5: 20-Year Modality Outcome Matrix & Drug Inspector
// ============================================================================

export function mountBattlefieldSummaryVisual(container, driver) {
  const programs = Array.isArray(driver?.biotechBattlefield) ? driver.biotechBattlefield : [];
  const tricks = Array.isArray(driver?.immuneEscapeTricks) ? driver.immuneEscapeTricks : [];

  const defaultIdx = Math.max(
    0,
    programs.findIndex((p) => String(p.status || '').toLowerCase().includes('approved'))
  );
  let selectedIdx = programs.length ? defaultIdx : -1;

  // Group programs by Modality while retaining original index
  const byModality = new Map();
  programs.forEach((p, idx) => {
    const mod = p.modality || 'Other Modality';
    if (!byModality.has(mod)) byModality.set(mod, []);
    byModality.get(mod).push({ program: p, idx });
  });

  const counts = {
    approved: programs.filter((p) => String(p.status || '').toLowerCase().includes('approved')).length,
    active: programs.filter((p) => String(p.status || '').toLowerCase().includes('active')).length,
    failed: programs.filter((p) => /failed|halted/i.test(String(p.status || ''))).length,
    early: programs.filter((p) => /preclinical|early/i.test(String(p.status || ''))).length,
  };

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">INTERACTIVE 20-YEAR MODALITY OUTCOME MATRIX</div>
          <div class="figure-title">${esc(driver?.symbol || '')} Drug-Engineering Battlefield (${programs.length} Programs)</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;">
          <span class="badge badge-approved">${counts.approved} Approved</span>
          <span class="badge badge-active">${counts.active} Active</span>
          <span class="badge badge-failed">${counts.failed} Failed/Halted</span>
          ${counts.early ? `<span class="badge badge-early">${counts.early} Early</span>` : ''}
        </div>
      </div>

      <div class="figure-body" data-bfv="body"></div>
      <div class="figure-caption" data-bfv="caption"></div>
    </div>
  `;

  const bodyEl = container.querySelector('[data-bfv="body"]');
  const captionEl = container.querySelector('[data-bfv="caption"]');

  function render() {
    if (!programs.length) {
      bodyEl.innerHTML = '<p class="mono" style="color:var(--ink-muted);">No clinical programs listed for this driver yet.</p>';
      return;
    }

    const active = programs[selectedIdx] || programs[0];
    const refsHtml = (active.refs || []).map(linkRef).join(' · ');

    bodyEl.innerHTML = `
      <div class="vx-matrix">
        ${Array.from(byModality.entries())
          .map(
            ([mod, entries]) => `
          <div class="vx-matrix-row">
            <div class="vx-matrix-mod mono">${esc(mod)}</div>
            <div class="vx-matrix-pills">
              ${entries
                .map(({ program, idx }) => {
                  const isSel = idx === selectedIdx;
                  return `<button type="button" class="vx-drug-pill ${statusClass(program.status)} ${isSel ? 'is-selected' : ''}" data-bf-idx="${idx}">
                    <span>${esc(program.drugName)}</span>
                  </button>`;
                })
                .join('')}
            </div>
          </div>`
          )
          .join('')}
      </div>

      <div class="vx-inspector-card" style="margin-top:14px;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:6px;">
          <div>
            <strong style="font-family:var(--font-serif);font-size:1.12rem;color:var(--ink);">${esc(active.drugName)}</strong>
            <span class="mono" style="font-size:0.72rem;color:var(--ink-muted);margin-left:8px;">${esc(active.company || '')} · ${esc(active.era || '')}</span>
          </div>
          <span class="badge ${statusClass(active.status)}">${esc(active.status)}</span>
        </div>
        <div style="margin-bottom:8px;"><span class="badge">${esc(active.modality || '')}</span></div>
        <p style="margin:0 0 7px;font-size:0.84rem;"><strong>Mechanism:</strong> ${fmtInline(active.mechanism || '')}</p>
        <p style="margin:0 0 7px;font-size:0.84rem;"><strong>Clinical Outcome:</strong> ${fmtInline(active.clinicalOutcome || '')}</p>
        <p style="margin:0 0 7px;font-size:0.84rem;color:var(--ink-secondary);"><strong>Why It Succeeded or Failed:</strong> ${fmtInline(active.whySucceededOrFailed || '')}</p>
        ${
          active.sideEffects
            ? `<div class="vx-tox-box"><strong>Real-World Side Effects / Toxicity:</strong> ${fmtInline(active.sideEffects)}</div>`
            : ''
        }
        ${refsHtml ? `<div style="margin-top:8px;font-size:0.74rem;color:var(--ink-muted);"><strong>Refs:</strong> ${refsHtml}</div>` : ''}
      </div>

      ${
        tricks.length
          ? `<div class="vx-escape-strip">
              <span class="mono" style="font-size:0.68rem;text-transform:uppercase;color:var(--ink-muted);font-weight:600;">Linked Immune-Escape Tricks:</span>
              ${tricks
                .map((tr) => {
                  const meta = IMMUNE_ESCAPE_TRICKS.find((t) => t.trickId === Number(tr.trickId));
                  return `<a href="#foundations/immune-escape" class="badge badge-brake" style="text-decoration:none;">#${esc(tr.trickId)} ${esc(meta?.name || 'Escape Trick')} ↗</a>`;
                })
                .join('')}
            </div>`
          : ''
      }
    `;

    captionEl.innerHTML = `<strong>Inspect any program pill above</strong> to compare approved therapies, active clinical trials, and failed programs for <code>${esc(driver?.symbol || '')}</code> — including exact side-effect ceilings and why each modality won or stalled.`;

    bodyEl.querySelectorAll('[data-bf-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedIdx = Number(btn.dataset.bfIdx);
        render();
      });
    });
  }

  render();
  return { resize() {}, destroy() {} };
}
