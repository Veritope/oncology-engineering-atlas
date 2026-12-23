// Oncology Engineering Atlas — Main Textbook Router, Sidebar & Page Renderer
import { ALL_DRIVERS, DRIVERS_BY_ID, CANONICAL_DRIVER_STUBS } from './data/all_drivers.js';
import {
  FOUNDATION_CHAPTERS,
  TUMOR_TYPES,
  IMMUNE_ESCAPE_TRICKS,
  MODALITIES_TABLE,
  PHYSICS_WALLS,
  INDUSTRY_BATTLEFIELD,
  WAVE2_LESSONS,
} from './data/foundations.js';
import { CH_DISCOVERY_ANTIBODIES } from './data/ch_discovery_antibodies.js';
import { CH_DRUG_ENGINEERING } from './data/ch_drug_engineering.js';
import { CH_NEXTGEN_MODALITIES } from './data/ch_nextgen_modalities.js';
import { CH_TRANSLATION_CMC } from './data/ch_translation_cmc.js';
import { CH_PHARMACOLOGY_RESISTANCE } from './data/ch_pharmacology_resistance.js';
import { mountCellCycleSimulator, mountSyntheticLethalityWidget } from './animations/cell_cycle.js';
import { mountImmuneTmeSimulator } from './animations/immune_tme.js';
import { mountScaleExplorer, mountModalitiesStudio, mountPkPhysicsWidget } from './animations/scale_modalities.js';
import {
  mountHitDiscoveryLab,
  mountAntibodyDiscoveryLab,
  mountFcBispecificLab,
} from './animations/discovery_antibodies.js';
import { mountHeliconLab, mountOralAdmeLab, mountSynBioLab } from './animations/drug_engineering.js';
import {
  mountCarTWorkbench,
  mountTceEngineeringLab,
  mountFrontierModalitiesStudio,
} from './animations/nextgen_modalities.js';
import { mountTranslationalGauntletLab, mountCmcManufacturingLab } from './animations/translation_cmc.js';
import {
  mountPkPdWindowSim,
  mountResistanceEvolutionSim,
  mountTrialArchitectureGuide,
} from './animations/pharmacology_resistance.js';
import { mountStructureViewer } from './viewer3d.js';
import { mountDriverMechanism } from './animations/driver_mechanisms.js';
import { mountPathwayNetwork } from './animations/pathway_network.js';
import { mountOrganMap } from './animations/organ_map.js';

const sidebarEl = document.getElementById('sidebar');
const sidebarNavEl = document.getElementById('sidebar-nav');
const sidebarSearchEl = document.getElementById('sidebar-search');
const sidebarToggleEl = document.getElementById('sidebar-toggle');
const sidebarBackdropEl = document.getElementById('sidebar-backdrop');
const pageContentEl = document.getElementById('page-content');
const chapterFooterEl = document.getElementById('chapter-footer');

let activeCleanups = [];

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatRichInline(str) {
  return escapeHtml(str)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

function linkifyRef(refStr) {
  const s = String(refStr ?? '').trim();
  if (!s) return '';
  if (/^PMID:\s*\d+/i.test(s)) {
    const num = s.replace(/^PMID:\s*/i, '');
    return `<a href="https://pubmed.ncbi.nlm.nih.gov/${num}/" target="_blank" rel="noopener noreferrer" class="mono">${escapeHtml(s)}</a>`;
  }
  if (/^NCT\d+/i.test(s)) {
    return `<a href="https://clinicaltrials.gov/study/${encodeURIComponent(s)}" target="_blank" rel="noopener noreferrer" class="mono">${escapeHtml(s)}</a>`;
  }
  if (/^10\.\d{4,9}\//.test(s)) {
    return `<a href="https://doi.org/${encodeURIComponent(s)}" target="_blank" rel="noopener noreferrer" class="mono">${escapeHtml(s)}</a>`;
  }
  if (/^https?:\/\//i.test(s)) {
    return `<a href="${escapeHtml(s)}" target="_blank" rel="noopener noreferrer" class="mono">${escapeHtml(s)}</a>`;
  }
  return `<span class="mono">${escapeHtml(s)}</span>`;
}

function statusBadgeClass(status) {
  const s = String(status || '').toLowerCase();
  if (s.includes('approved')) return 'badge-approved';
  if (s.includes('active')) return 'badge-active';
  if (s.includes('failed') || s.includes('halted')) return 'badge-failed';
  return 'badge-early';
}

function roleLabelShort(roleType) {
  if (roleType === 'gas_pedal') return 'Stuck Gas Pedal';
  if (roleType === 'brake') return 'Missing Brake';
  if (roleType === 'neo_enzyme') return 'Neo-Enzyme';
  if (roleType === 'brake_to_gas') return 'Brake → Gas';
  return roleType || 'Driver';
}

// Unified 9-chapter Part I Foundations sequence
const ALL_FOUNDATIONS = [
  FOUNDATION_CHAPTERS.find((c) => c.slug === 'cell-cycle'),
  FOUNDATION_CHAPTERS.find((c) => c.slug === 'immune-escape'),
  FOUNDATION_CHAPTERS.find((c) => c.slug === 'scale-modalities'),
  {
    id: CH_DISCOVERY_ANTIBODIES?.id || 'discovery-antibodies',
    slug: 'discovery-antibodies',
    number: 4,
    num: 'Ch. 4',
    shortTitle: 'Hit Discovery & Antibody Eng.',
    title:
      CH_DISCOVERY_ANTIBODIES?.title ||
      'Hit Discovery & Antibody Engineering: DELs, Fragments, Chemoproteomics, Display, Bispecifics & Fc Tuning',
    lead:
      CH_DISCOVERY_ANTIBODIES?.subtitle ||
      CH_DISCOVERY_ANTIBODIES?.lead ||
      'How small-molecule hits emerge from DNA-encoded libraries, fragment linking, covalent chemoproteomics, and ultra-large docking—and how antibodies are discovered, matured, paired into bispecifics, and Fc/FcRn-tuned.',
    readingTime: CH_DISCOVERY_ANTIBODIES?.readingTime || '18 min',
    data: CH_DISCOVERY_ANTIBODIES,
  },
  {
    id: CH_DRUG_ENGINEERING?.id || 'drug-engineering',
    slug: 'drug-engineering',
    number: 5,
    num: 'Ch. 5',
    shortTitle: 'How Drugs Are Engineered',
    title: CH_DRUG_ENGINEERING?.title || 'How Drugs Are Actually Engineered: Pills, Helicons, Synthetic Biology & AI Design',
    lead:
      CH_DRUG_ENGINEERING?.subtitle ||
      CH_DRUG_ENGINEERING?.lead ||
      'How oral pills survive first-pass metabolism, how hydrocarbon-stapled helicons are screened across trillions of sequences, how expanded-code synthetic biology hardwires conjugates, and how AI diffusion designs binders from scratch.',
    readingTime: CH_DRUG_ENGINEERING?.readingTime || '18 min',
    data: CH_DRUG_ENGINEERING,
  },
  {
    id: CH_NEXTGEN_MODALITIES?.id || 'nextgen-modalities',
    slug: 'nextgen-modalities',
    number: 6,
    num: 'Ch. 6',
    shortTitle: 'Next-Gen Engineering',
    title:
      CH_NEXTGEN_MODALITIES?.title ||
      'Next-Generation Engineering: Armored CAR-T, Masked TCEs, RNA/LNP, Viruses, Degraders & Alpha-Therapy',
    lead:
      CH_NEXTGEN_MODALITIES?.subtitle ||
      CH_NEXTGEN_MODALITIES?.lead ||
      'Armored and logic-gated CAR-T circuits, masked and Signal-2 T-cell engagers, soluble pMHC ImmTACs, extracellular LYTAC degraders, SORT lipid nanoparticles, oncolytic viruses, dual-payload ADCs, epigenetic reprogrammers, and targeted alpha-therapy.',
    readingTime: CH_NEXTGEN_MODALITIES?.readingTime || '20 min',
    data: CH_NEXTGEN_MODALITIES,
  },
  {
    id: CH_TRANSLATION_CMC?.id || 'translation-cmc',
    slug: 'translation-cmc',
    number: 7,
    num: 'Ch. 7',
    shortTitle: 'Translation & Biomanufacturing',
    title:
      CH_TRANSLATION_CMC?.title ||
      'Preclinical Translation & Biomanufacturing (CMC): Why Mouse Models Lie & How Therapies Are Built at Scale',
    lead:
      CH_TRANSLATION_CMC?.subtitle ||
      CH_TRANSLATION_CMC?.lead ||
      'Why ~95% of oncology candidates fail between mouse efficacy and human Phase 3—from organoids, PDX, and MABEL first-in-human safety to CHO bioreactors, autologous CAR-T factories, mRNA-LNP microfluidics, and Ac-225 radioisotope logistics.',
    readingTime: CH_TRANSLATION_CMC?.readingTime || '16 min',
    data: CH_TRANSLATION_CMC,
  },
  {
    id: CH_PHARMACOLOGY_RESISTANCE?.id || 'pharmacology-resistance',
    slug: 'pharmacology-resistance',
    number: 8,
    num: 'Ch. 8',
    shortTitle: 'Pharmacology & Resistance',
    title: CH_PHARMACOLOGY_RESISTANCE?.title || 'Clinical Pharmacology, Therapeutic Windows & Darwinian Resistance',
    lead:
      CH_PHARMACOLOGY_RESISTANCE?.subtitle ||
      CH_PHARMACOLOGY_RESISTANCE?.lead ||
      'Quantitative PK/PD exposure corridors and pulsed dosing, Darwinian clonal evolution under targeted and combination pressure, ctDNA-guided adaptation, and modern Phase 1–3 oncology trial architecture under FDA Project Optimus.',
    readingTime: CH_PHARMACOLOGY_RESISTANCE?.readingTime || '16 min',
    data: CH_PHARMACOLOGY_RESISTANCE,
  },
  FOUNDATION_CHAPTERS.find((c) => c.slug === 'physics-walls'),
].filter(Boolean);

function foundationSearchBlob(c) {
  const parts = [c.num, c.slug, c.shortTitle, c.title, c.lead];
  if (c.data) {
    for (const kt of c.data.keyTakeaways ?? []) {
      parts.push(typeof kt === 'string' ? kt : `${kt.title || ''} ${kt.text || ''}`);
    }
    for (const s of c.data.sections ?? []) {
      parts.push(s.id, s.shortTitle, s.heading, s.title, s.subtitle, s.lead, s.collapsible?.summary);
    }
  }
  return parts.filter(Boolean).join(' ').toLowerCase();
}

// Unified ordered driver list (merges loaded rich driver objects with canonical 1..25 stubs)
const ORDERED_DRIVERS = CANONICAL_DRIVER_STUBS.map((stub) => DRIVERS_BY_ID[stub.id] || stub);

// Linear textbook pagination sequence (35 routes: #home + 9 Foundations + 25 Drivers)
const PAGE_SEQUENCE = [
  { hash: '#home', title: 'Atlas Overview & Directory' },
  ...ALL_FOUNDATIONS.map((c) => ({ hash: `#foundations/${c.slug}`, title: `${c.num}: ${c.shortTitle}` })),
  ...ORDERED_DRIVERS.map((d) => ({ hash: `#driver/${d.id}`, title: `#${d.rank} ${d.symbol}` })),
];

function cleanupCurrentPage() {
  for (const inst of activeCleanups) {
    try {
      inst?.destroy?.();
    } catch (_e) {
      // ignore
    }
  }
  activeCleanups = [];
}

function closeMobileSidebar() {
  sidebarEl.classList.remove('open');
  sidebarBackdropEl.hidden = true;
  sidebarToggleEl.setAttribute('aria-expanded', 'false');
}

function openMobileSidebar() {
  sidebarEl.classList.add('open');
  sidebarBackdropEl.hidden = false;
  sidebarToggleEl.setAttribute('aria-expanded', 'true');
}

sidebarToggleEl?.addEventListener('click', () => {
  if (sidebarEl.classList.contains('open')) closeMobileSidebar();
  else openMobileSidebar();
});
sidebarBackdropEl?.addEventListener('click', closeMobileSidebar);

// ============================================================================
// Sidebar Renderer & Instant Filter
// ============================================================================

function driverSearchBlob(d) {
  const parts = [
    d.id,
    d.symbol,
    d.proteinName,
    d.roleLabel,
    d.oneLineHook,
    d.subcellularLocation,
    ...(d.cancers ?? []).map((c) => c.cancerName),
    ...(d.biotechBattlefield ?? []).map((b) => `${b.drugName} ${b.company} ${b.modality}`),
  ];
  return parts.filter(Boolean).join(' ').toLowerCase();
}

function renderSidebar(activeHash, query = '') {
  const q = query.trim().toLowerCase();

  const foundationsFiltered = ALL_FOUNDATIONS.filter((c) => !q || foundationSearchBlob(c).includes(q));
  const driversFiltered = ORDERED_DRIVERS.filter((d) => !q || driverSearchBlob(d).includes(q));

  const homeHtml = !q
    ? `<a href="#home" class="nav-item ${activeHash === '#home' ? 'active' : ''}">
         <span class="nav-num">§</span>
         <span>Monograph Overview</span>
       </a>`
    : '';

  const foundHtml = foundationsFiltered.length
    ? `<div class="nav-section-label">Part I · Foundations (${ALL_FOUNDATIONS.length})</div>` +
      foundationsFiltered
        .map((c) => {
          const h = `#foundations/${c.slug}`;
          const numStr = String(c.number ?? c.num.replace(/\D+/g, '')).padStart(2, '0');
          return `<a href="${h}" class="nav-item ${activeHash === h ? 'active' : ''}">
            <span class="nav-num">${numStr}</span>
            <span>${escapeHtml(c.shortTitle)}</span>
          </a>`;
        })
        .join('')
    : '';

  const driversHtml = driversFiltered.length
    ? `<div class="nav-section-label">Part II · 25 Master Drivers</div>` +
      driversFiltered
        .map((d) => {
          const h = `#driver/${d.id}`;
          const num = String(d.rank).padStart(2, '0');
          return `<a href="${h}" class="nav-item ${activeHash === h ? 'active' : ''}">
            <span class="nav-num">${num}</span>
            <span class="nav-driver-symbol">${escapeHtml(d.symbol)}</span>
            <span class="nav-driver-sub">${escapeHtml(d.proteinName || '')}</span>
            <span class="role-dot ${escapeHtml(d.roleType || '')}" title="${escapeHtml(roleLabelShort(d.roleType))}"></span>
          </a>`;
        })
        .join('')
    : '';

  const emptyNote = !foundHtml && !driversHtml
    ? `<p class="mono" style="padding:14px 10px;font-size:0.78rem;color:var(--ink-muted);">No matching chapter, gene, or drug.</p>`
    : '';

  sidebarNavEl.innerHTML = homeHtml + foundHtml + driversHtml + emptyNote;
  sidebarNavEl.querySelectorAll('a.nav-item').forEach((a) => {
    a.addEventListener('click', closeMobileSidebar);
  });
}

sidebarSearchEl?.addEventListener('input', () => {
  renderSidebar(normalizeHash(window.location.hash), sidebarSearchEl.value);
});

// ============================================================================
// Page Renderers
// ============================================================================

function renderHome() {
  document.title = 'Oncology Engineering Atlas — Interactive Visual Textbook';
  let roleFilter = 'all';

  function renderDriverDirectoryTable() {
    const rows = ORDERED_DRIVERS.filter((d) => {
      if (roleFilter === 'all') return true;
      if (roleFilter === 'gas_pedal') return d.roleType === 'gas_pedal';
      if (roleFilter === 'brake') return d.roleType === 'brake';
      if (roleFilter === 'special') return d.roleType === 'neo_enzyme' || d.roleType === 'brake_to_gas';
      return true;
    })
      .map((d) => {
        const topCancer = (d.cancers ?? [])[0];
        const cancerLabel = topCancer ? `${topCancer.cancerName} (~${topCancer.prevalencePct}%)` : 'Multi-lineage';
        const leadDrug = (d.biotechBattlefield ?? []).find((b) => b.status === 'FDA Approved') || (d.biotechBattlefield ?? [])[0];
        return `<tr class="clickable-row" data-go-driver="${d.id}">
          <td class="mono" style="color:var(--ink-muted);">${String(d.rank).padStart(2, '0')}</td>
          <td><a href="#driver/${d.id}" style="font-family:var(--font-mono);font-weight:700;color:var(--ink);text-decoration:none;">${escapeHtml(d.symbol)}</a><div style="font-size:0.76rem;color:var(--ink-muted);">${escapeHtml(d.proteinName || '')}</div></td>
          <td><span class="badge badge-${escapeHtml(d.roleType || 'wt')}">${escapeHtml(roleLabelShort(d.roleType))}</span></td>
          <td style="font-size:0.82rem;">${escapeHtml(d.subcellularLocation || '—')}</td>
          <td style="font-size:0.82rem;">${escapeHtml(cancerLabel)}</td>
          <td style="font-size:0.82rem;">${leadDrug ? `<strong>${escapeHtml(leadDrug.drugName)}</strong> <span class="badge ${statusBadgeClass(leadDrug.status)}" style="margin-left:4px;">${escapeHtml(leadDrug.status)}</span>` : escapeHtml(d.druggabilityRating || 'In progress')}</td>
        </tr>`;
      })
      .join('');

    const tbody = pageContentEl.querySelector('[data-home="tbody"]');
    if (tbody) {
      tbody.innerHTML = rows;
      tbody.querySelectorAll('[data-go-driver]').forEach((tr) => {
        tr.addEventListener('click', () => {
          window.location.hash = `#driver/${tr.dataset.goDriver}`;
        });
      });
    }
  }

  pageContentEl.innerHTML = `
    <section class="hero-block">
      <p class="chapter-kicker">INTERACTIVE MOLECULAR ONCOLOGY &amp; DRUG-ENGINEERING MONOGRAPH · 2026 EDITION</p>
      <h1 class="chapter-title">Oncology Engineering Atlas</h1>
      <p class="chapter-lead">
        A visual, first-principles textbook connecting cell-cycle checkpoints, all 9 Darwinian immune-escape mechanisms, physical scale, hit discovery &amp; antibody/Fc engineering, oral/helicon/synthetic-biology formulation, next-generation modalities, preclinical translation &amp; biomanufacturing (CMC), clinical pharmacology &amp; resistance, verified 3D RCSB protein structures, and the 25 master driver genes behind human cancer.
      </p>
      <div class="meta-strip">
        <div class="meta-cell"><span class="meta-label">Part I · Foundations</span><span class="meta-value">${ALL_FOUNDATIONS.length} Interactive Chapters</span></div>
        <div class="meta-cell"><span class="meta-label">Part II · Master Drivers</span><span class="meta-value">${ALL_DRIVERS.length} / 25 Loaded</span></div>
        <div class="meta-cell"><span class="meta-label">3D Coordinates</span><span class="meta-value">Bundled RCSB PDBs</span></div>
        <div class="meta-cell"><span class="meta-label">Color Grammar</span><span class="meta-value"><span style="color:var(--wt);">WT</span> · <span style="color:var(--mut);">Mutant</span> · <span style="color:var(--brake);">Brake/Tox</span> · <span style="color:var(--rx);">Rescue</span></span></div>
      </div>
    </section>

    <h2 class="section-heading" style="margin-top:12px;border-top:none;padding-top:0;">Part I · Foundations of Cancer &amp; Drug Engineering</h2>
    <div class="part-grid">
      ${ALL_FOUNDATIONS.map(
        (c) => `
        <a href="#foundations/${c.slug}" class="chapter-card">
          <span class="chapter-card-num">${escapeHtml(c.num)}${c.readingTime ? ` · ${escapeHtml(c.readingTime)}` : ''}</span>
          <h3 class="chapter-card-title">${escapeHtml(c.shortTitle)}</h3>
          <p class="chapter-card-desc">${formatRichInline(c.lead)}</p>
        </a>
      `
      ).join('')}
    </div>

    <h2 class="section-heading">Part II · The 25 Master Cancer Drivers</h2>
    <div class="prose">
      <p>Although roughly 300–500 genes can act as cancer drivers, human oncology obeys a steep Pareto distribution: these 25 master drivers explain the majority of solid and hematologic malignancies. Select any gene to inspect its live Wild-Type vs. Mutant vs. Therapeutic Rescue animation, interactive 3D crystal structure, anatomical prevalence map, 3-degrees causal network, and verified 1992–2026 clinical battlefield.</p>
    </div>

    <div class="filter-bar" role="group" aria-label="Filter drivers by mechanism">
      <button type="button" class="ctrl-btn active" data-home-filter="all">All 25 Drivers</button>
      <button type="button" class="ctrl-btn" data-home-filter="gas_pedal">Stuck Gas Pedals (Oncogenes)</button>
      <button type="button" class="ctrl-btn" data-home-filter="brake">Missing Brakes (Tumor Suppressors)</button>
      <button type="button" class="ctrl-btn" data-home-filter="special">Neo-Enzyme / Brake→Gas</button>
    </div>

    <div class="table-scroll">
      <table class="editorial-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Gene / Protein</th>
            <th>Class</th>
            <th>Compartment</th>
            <th>Flagship Cancer</th>
            <th>Clinical Landmark</th>
          </tr>
        </thead>
        <tbody data-home="tbody"></tbody>
      </table>
    </div>
  `;

  pageContentEl.querySelectorAll('[data-home-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      roleFilter = btn.dataset.homeFilter;
      pageContentEl.querySelectorAll('[data-home-filter]').forEach((b) => b.classList.toggle('active', b === btn));
      renderDriverDirectoryTable();
    });
  });

  renderDriverDirectoryTable();
}

function renderFoundationCellCycle() {
  const ch = FOUNDATION_CHAPTERS[0];
  document.title = `${ch.num}: ${ch.shortTitle} — Oncology Engineering Atlas`;

  pageContentEl.innerHTML = `
    <p class="chapter-kicker">PART I · ${ch.num.toUpperCase()}</p>
    <h1 class="chapter-title">${escapeHtml(ch.title)}</h1>
    <p class="chapter-lead">${escapeHtml(ch.lead)}</p>

    <div id="mount-cell-cycle"></div>

    <h2 class="section-heading">Gas Pedals vs. Missing Brakes</h2>
    <div class="two-col-grid">
      <div class="info-panel">
        <span class="badge badge-gas_pedal" style="margin-bottom:8px;">Oncogenes · Stuck Gas Pedals</span>
        <h3>Gain-of-Function Accelerators</h3>
        <p>A point mutation, amplification, or gene fusion locks a growth protein permanently <strong>ON</strong> (<code>KRAS</code>, <code>EGFR</code>, <code>BRAF</code>, <code>FGFR3</code>, <code>CTNNB1</code>, <code>MYC</code>). Because one stuck pedal overrides the healthy copy, mutating <strong>a single allele</strong> drives proliferation.</p>
        <p><strong>Drug-engineering implication:</strong> Directly inhibiting, clamping, or degrading the overactive protein shuts off the oncogenic signal.</p>
      </div>
      <div class="info-panel">
        <span class="badge badge-brake" style="margin-bottom:8px;">Tumor Suppressors · Missing Brakes</span>
        <h3>Loss-of-Function Safety Gates</h3>
        <p>Mutations truncate, delete, or unfold protective checkpoints (<code>TP53</code>, <code>RB1</code>, <code>APC</code>, <code>PTEN</code>, <code>SMAD4</code>, <code>BRCA1/2</code>, <code>STK11</code>). Typically a cell must lose <strong>both copies</strong> (Knudson’s two-hit hypothesis) before the brake fails completely.</p>
        <p><strong>Why missing brakes are hard to drug:</strong> If a brake pedal was ripped out of the DNA, a small molecule cannot weld a missing protein back into existence—forcing either <strong>downstream blockade</strong> (e.g., blocking β-catenin after <code>APC</code> loss, or <code>TEAD</code> after <code>NF2</code> loss) or <strong>synthetic lethality</strong>.</p>
      </div>
    </div>

    <div id="mount-synthetic-lethality"></div>

    <h2 class="section-heading">Major Human Tumor Lineages</h2>
    <div class="table-scroll">
      <table class="editorial-table">
        <thead>
          <tr>
            <th>Tumor Class</th>
            <th>Share</th>
            <th>Tissue Origin &amp; Biology</th>
            <th>Signature Drivers</th>
          </tr>
        </thead>
        <tbody>
          ${TUMOR_TYPES.map(
            (t) => `<tr>
              <td><strong>${escapeHtml(t.name)}</strong></td>
              <td class="mono" style="font-size:0.78rem;">${escapeHtml(t.share)}</td>
              <td><div>${escapeHtml(t.origin)}</div><div style="color:var(--ink-secondary);margin-top:4px;font-size:0.82rem;">${escapeHtml(t.biology)}</div></td>
              <td>${t.keyDrivers.map((g) => `<span class="badge" style="margin:2px;">${escapeHtml(g)}</span>`).join('')}</td>
            </tr>`
          ).join('')}
        </tbody>
      </table>
    </div>

    <h2 class="section-heading">Truncal vs. Branch Mutations &amp; Metastasis</h2>
    <div class="two-col-grid">
      <div class="info-panel">
        <h3>Truncal vs. Branch Clonal Architecture</h3>
        <p>A <strong>truncal mutation</strong> is the founding genetic break present in <strong>100% of cancer cells</strong> across both primary and metastatic sites (such as <code>APC</code> loss in ~80% of colorectal cancers or <code>KRAS</code> in ~90% of pancreatic ductal adenocarcinomas).</p>
        <p>Later <strong>branch mutations</strong> arise in subclones during tumor evolution. Targeting a branch mutation shrinks only that subclone, whereas targeting truncal dependencies hits the entire tumor tree.</p>
      </div>
      <div class="info-panel">
        <h3>Localized Primary vs. Metastatic Cascade</h3>
        <p><strong>Localized disease</strong> remains confined within its organ of origin, where surgery or radiation can be curative. <strong>Metastatic (Stage IV)</strong> cancer occurs when malignant cells secrete extracellular proteases (<code>MMP-2/9/14</code>, <code>uPA</code>), breach basement membranes, survive shear stress in blood or lymphatics, and colonize distant organs (liver, lung, brain, bone)—requiring systemic therapy.</p>
      </div>
    </div>
  `;

  activeCleanups.push(mountCellCycleSimulator(document.getElementById('mount-cell-cycle')));
  activeCleanups.push(mountSyntheticLethalityWidget(document.getElementById('mount-synthetic-lethality')));
}

function renderFoundationImmuneEscape() {
  const ch = FOUNDATION_CHAPTERS[1];
  document.title = `${ch.num}: ${ch.shortTitle} — Oncology Engineering Atlas`;

  // Map drivers that list each trickId in their immuneEscapeTricks[]
  const driversByTrick = new Map();
  for (const d of ALL_DRIVERS) {
    for (const tr of d.immuneEscapeTricks ?? []) {
      const tid = Number(tr.trickId);
      if (!driversByTrick.has(tid)) driversByTrick.set(tid, []);
      driversByTrick.get(tid).push(d);
    }
  }

  pageContentEl.innerHTML = `
    <p class="chapter-kicker">PART I · ${ch.num.toUpperCase()}</p>
    <h1 class="chapter-title">${escapeHtml(ch.title)}</h1>
    <p class="chapter-lead">${escapeHtml(ch.lead)}</p>

    <div id="mount-immune-tme"></div>

    <h2 class="section-heading">Complete Taxonomy of All 9 Immune-Escape Defenses</h2>
    <div class="prose">
      <p>Immune escape organizes cleanly into three concentric defenses: <strong>Layer A</strong> (alterations on the cancer cell surface or lineage identity), <strong>Layer B</strong> (physical collagen walls and cellular bodyguards in the tumor microenvironment), and <strong>Layer C</strong> (metabolic poisoning and cytokine deafness).</p>
    </div>

    <div class="trick-list">
      ${IMMUNE_ESCAPE_TRICKS.map((tr) => {
        const linked = (driversByTrick.get(tr.trickId) ?? []).slice(0, 6);
        return `
        <article class="trick-item">
          <div class="trick-num">${tr.trickId}</div>
          <div>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:5px;">
              <strong style="font-family:var(--font-serif);font-size:1.12rem;">${escapeHtml(tr.name)}</strong>
              <span class="badge">${escapeHtml(tr.layer)}</span>
            </div>
            <p style="margin:0 0 8px;font-size:0.9rem;color:var(--ink);">${escapeHtml(tr.plainEnglish)}</p>
            <p style="margin:0 0 8px;font-size:0.84rem;color:var(--ink-secondary);"><strong>2026 Clinical Reality:</strong> ${escapeHtml(tr.clinicalReality)}</p>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
              <span class="badge badge-rx">Counter: ${escapeHtml(tr.counterModality)}</span>
              ${linked
                .map(
                  (d) =>
                    `<a href="#driver/${d.id}" class="badge badge-mut" style="text-decoration:none;">${escapeHtml(d.symbol)} ↗</a>`
                )
                .join('')}
            </div>
          </div>
        </article>`;
      }).join('')}
    </div>
  `;

  activeCleanups.push(mountImmuneTmeSimulator(document.getElementById('mount-immune-tme')));
}

function renderFoundationScaleModalities() {
  const ch = FOUNDATION_CHAPTERS[2];
  document.title = `${ch.num}: ${ch.shortTitle} — Oncology Engineering Atlas`;

  pageContentEl.innerHTML = `
    <p class="chapter-kicker">PART I · ${ch.num.toUpperCase()}</p>
    <h1 class="chapter-title">${escapeHtml(ch.title)}</h1>
    <p class="chapter-lead">${escapeHtml(ch.lead)}</p>

    <div id="mount-scale-explorer"></div>

    <div id="mount-modalities-studio"></div>

    <h2 class="section-heading">Engineering Comparison of All 10 Modern Drug Modalities</h2>
    <div class="table-scroll">
      <table class="editorial-table">
        <thead>
          <tr>
            <th>Modality &amp; Scale</th>
            <th>Compartment</th>
            <th>Core Strengths</th>
            <th>Fatal Weakness / Trade-Off</th>
            <th>Flagship Examples</th>
          </tr>
        </thead>
        <tbody>
          ${MODALITIES_TABLE.map(
            (m) => `<tr>
              <td><strong>${escapeHtml(m.name)}</strong><div class="mono" style="font-size:0.74rem;color:var(--ink-muted);margin-top:3px;">${escapeHtml(m.size)}</div></td>
              <td style="font-size:0.82rem;">${escapeHtml(m.compartment)}</td>
              <td style="font-size:0.82rem;">${escapeHtml(m.strengths)}</td>
              <td style="font-size:0.82rem;color:#7C2D12;">${escapeHtml(m.weakness)}</td>
              <td style="font-size:0.82rem;">${escapeHtml(m.examples)}</td>
            </tr>`
          ).join('')}
        </tbody>
      </table>
    </div>
  `;

  activeCleanups.push(mountScaleExplorer(document.getElementById('mount-scale-explorer')));
  activeCleanups.push(mountModalitiesStudio(document.getElementById('mount-modalities-studio')));
}

// ============================================================================
// Rich Editorial Monograph Renderer for Chapters 4, 5, 6
// ============================================================================

function normalizeCalloutClass(tone) {
  const t = String(tone || '').toLowerCase();
  if (t.includes('warn') || t.includes('caution') || t.includes('amber') || t.includes('brake')) return 'warn';
  if (t.includes('rescue') || t.includes('success') || t.includes('rx') || t.includes('teal') || t.includes('tip')) return 'rescue';
  if (t.includes('danger') || t.includes('risk') || t.includes('mut') || t.includes('crimson') || t.includes('fail')) return 'danger';
  return '';
}

function renderParagraphsHtml(content) {
  if (!content) return '';
  const list = Array.isArray(content)
    ? content
    : String(content)
        .split(/\n{2,}/)
        .map((s) => s.trim())
        .filter(Boolean);
  if (!list.length) return '';
  return `<div class="prose">${list.map((p) => `<p>${formatRichInline(p)}</p>`).join('')}</div>`;
}

function renderTableHtml(table) {
  if (!table || !Array.isArray(table.headers) || !Array.isArray(table.rows)) return '';
  return `
    ${table.caption || table.title ? `<h3 class="subsection-heading">${formatRichInline(table.caption || table.title)}</h3>` : ''}
    <div class="table-scroll" style="margin:14px 0 22px;">
      <table class="editorial-table">
        <thead>
          <tr>${table.headers.map((h) => `<th>${formatRichInline(h)}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${table.rows
            .map((row) => {
              const cells = Array.isArray(row) ? row : Object.values(row);
              return `<tr>${cells
                .map((cell, idx) =>
                  idx === 0
                    ? `<td><strong>${formatRichInline(cell)}</strong></td>`
                    : `<td style="font-size:0.84rem;">${formatRichInline(cell)}</td>`
                )
                .join('')}</tr>`;
            })
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderCalloutHtml(callout) {
  if (!callout) return '';
  if (typeof callout === 'string') {
    return `<div class="editorial-callout"><p>${formatRichInline(callout)}</p></div>`;
  }
  const cls = normalizeCalloutClass(callout.tone || callout.type || callout.variant);
  const title = callout.title || callout.label || '';
  const body = callout.text || callout.body || callout.content || '';
  const paragraphs = Array.isArray(body) ? body : String(body).split(/\n{2,}/).filter(Boolean);
  return `
    <div class="editorial-callout ${cls}">
      ${title ? `<div class="editorial-callout-title">${formatRichInline(title)}</div>` : ''}
      ${paragraphs.map((p) => `<p style="margin-bottom:6px;">${formatRichInline(p)}</p>`).join('')}
    </div>
  `;
}

function renderReferenceItemHtml(r) {
  if (!r) return '';
  if (typeof r === 'string') return `<li>${formatRichInline(r)}</li>`;
  const citation = r.citation || r.text || r.title || '';
  const idParts = [];
  if (r.id) idParts.push(linkifyRef(r.id));
  if (r.pmid && !String(r.id || '').includes(String(r.pmid))) {
    idParts.push(linkifyRef(/^PMID:/i.test(String(r.pmid)) ? String(r.pmid) : `PMID:${r.pmid}`));
  }
  if (r.nct && !String(r.id || '').includes(String(r.nct))) {
    idParts.push(linkifyRef(String(r.nct)));
  }
  if (r.doi && !String(r.id || '').includes(String(r.doi))) {
    idParts.push(linkifyRef(String(r.doi)));
  }
  if (r.url && !idParts.length) {
    idParts.push(linkifyRef(r.url));
  }
  return `<li>${formatRichInline(citation)}${idParts.length ? ` (${idParts.join(' · ')})` : ''}</li>`;
}

function mountInteractivePlate(slotEl, spec) {
  if (!slotEl || typeof spec?.mount !== 'function') return;
  const probe = document.createElement('div');
  slotEl.appendChild(probe);
  const cleanup = spec.mount(probe);
  if (cleanup) activeCleanups.push(cleanup);

  // If the module did not render its own .figure-plate shell, wrap it in the canonical editorial figure plate
  if (!probe.querySelector('.figure-plate')) {
    const plate = document.createElement('div');
    plate.className = 'figure-plate';
    plate.innerHTML = `
      <div class="figure-head">
        <div>
          <div class="figure-label">${escapeHtml(spec.figureLabel || 'INTERACTIVE FIGURE')}</div>
          <div class="figure-title">${escapeHtml(spec.title || '')}</div>
        </div>
        ${spec.badge ? `<span class="badge badge-rx">${escapeHtml(spec.badge)}</span>` : ''}
      </div>
      <div class="figure-body"></div>
      ${spec.caption ? `<div class="figure-caption"><strong>Interactive Lab:</strong> ${formatRichInline(spec.caption)}</div>` : ''}
    `;
    const bodyEl = plate.querySelector('.figure-body');
    bodyEl.appendChild(probe);
    slotEl.innerHTML = '';
    slotEl.appendChild(plate);
  }
}

function renderRichFoundationChapter(chMeta, chapterData, interactiveSpecs) {
  const chNum = chMeta.number;
  document.title = `${chMeta.num}: ${chMeta.shortTitle} — Oncology Engineering Atlas`;

  const sections = Array.isArray(chapterData?.sections) ? chapterData.sections : [];
  const takeaways = Array.isArray(chapterData?.keyTakeaways) ? chapterData.keyTakeaways : [];
  const references = Array.isArray(chapterData?.references) ? chapterData.references : [];

  // Map each interactive spec by canonical id & aliases so sections can reference them flexibly
  const specByAlias = new Map();
  for (const spec of interactiveSpecs) {
    for (const alias of [spec.key, ...(spec.aliases || [])]) {
      specByAlias.set(String(alias).toLowerCase(), spec);
    }
  }

  function resolveInteractiveForSection(sec) {
    const raw =
      sec.interactiveId ||
      sec.widgetId ||
      sec.figureId ||
      sec.mountKey ||
      (typeof sec.interactive === 'string' ? sec.interactive : sec.interactive?.id);
    if (!raw) return null;
    const norm = String(raw).toLowerCase().trim();
    if (specByAlias.has(norm)) return specByAlias.get(norm);
    for (const spec of interactiveSpecs) {
      if (spec.aliases.some((a) => norm.includes(a) || a.includes(norm))) return spec;
    }
    return null;
  }

  const placedSpecs = new Set();
  const sectionMountAssignments = sections.map((sec) => {
    const match = resolveInteractiveForSection(sec);
    if (match && !placedSpecs.has(match.key)) {
      placedSpecs.add(match.key);
      return match;
    }
    return null;
  });

  // Ensure every interactive lab for the chapter is mounted even if sections didn't specify interactiveId
  const unplacedSpecs = interactiveSpecs.filter((s) => !placedSpecs.has(s.key));
  const fallbackMountsBySectionIdx = new Map();
  if (unplacedSpecs.length && sections.length) {
    unplacedSpecs.forEach((spec, idx) => {
      const targetIdx = Math.min(
        sections.length - 1,
        Math.floor(((idx + 1) * sections.length) / (unplacedSpecs.length + 1))
      );
      if (!fallbackMountsBySectionIdx.has(targetIdx)) fallbackMountsBySectionIdx.set(targetIdx, []);
      fallbackMountsBySectionIdx.get(targetIdx).push(spec);
      placedSpecs.add(spec.key);
    });
  }
  const trailingSpecs = interactiveSpecs.filter((s) => !placedSpecs.has(s.key));

  const sectionsHtml = sections
    .map((sec, idx) => {
      const secId = `ch${chNum}-sec-${idx + 1}`;
      const secHeading = sec.heading || sec.title || `Section ${chNum}.${idx + 1}`;
      const secLead = sec.lead || sec.subtitle || sec.summary || '';
      const bullets = sec.bullets || sec.keyPoints || sec.points || [];
      const cards = sec.cards || sec.panels || [];
      const subsections = sec.subsections || [];
      const tables = [sec.table, ...(sec.tables || [])].filter(Boolean);
      const callouts = [sec.callout, ...(sec.callouts || [])].filter(Boolean);
      const deepDive = sec.deepDive || sec.details || sec.collapsible || null;

      const assignedSpecs = [
        sectionMountAssignments[idx],
        ...(fallbackMountsBySectionIdx.get(idx) || []),
      ].filter(Boolean);

      return `
        <section class="chapter-section" id="${secId}">
          <div class="section-heading-row">
            <span class="section-num">${chNum}.${idx + 1}</span>
            <h2 class="section-heading">${formatRichInline(secHeading)}</h2>
          </div>
          ${secLead ? `<p class="section-lead">${formatRichInline(secLead)}</p>` : ''}
          ${renderParagraphsHtml(sec.paragraphs || sec.body)}
          ${
            Array.isArray(bullets) && bullets.length
              ? `<ul class="section-bullets">
                  ${bullets
                    .map((b) => {
                      if (typeof b === 'string') return `<li>${formatRichInline(b)}</li>`;
                      const lbl = b.title || b.label || b.term || '';
                      const txt = b.text || b.detail || b.description || '';
                      return `<li>${lbl ? `<strong>${formatRichInline(lbl)}:</strong> ` : ''}${formatRichInline(txt)}</li>`;
                    })
                    .join('')}
                </ul>`
              : ''
          }
          ${
            Array.isArray(cards) && cards.length
              ? `<div class="two-col-grid">
                  ${cards
                    .map(
                      (card) => `
                    <article class="info-panel">
                      ${card.badge ? `<span class="badge ${card.badgeClass ? escapeHtml(card.badgeClass) : ''}" style="margin-bottom:8px;">${escapeHtml(card.badge)}</span>` : ''}
                      ${card.title || card.heading ? `<h3>${formatRichInline(card.title || card.heading)}</h3>` : ''}
                      ${renderParagraphsHtml(card.paragraphs || card.body || card.text)}
                    </article>
                  `
                    )
                    .join('')}
                </div>`
              : ''
          }
          ${
            Array.isArray(subsections) && subsections.length
              ? subsections
                  .map(
                    (sub) => `
                <h3 class="subsection-heading">${formatRichInline(sub.heading || sub.title || '')}</h3>
                ${renderParagraphsHtml(sub.paragraphs || sub.body || sub.text)}
                ${sub.table ? renderTableHtml(sub.table) : ''}
                ${sub.callout ? renderCalloutHtml(sub.callout) : ''}
              `
                  )
                  .join('')
              : ''
          }
          ${tables.map(renderTableHtml).join('')}
          ${callouts.map(renderCalloutHtml).join('')}
          ${
            deepDive
              ? `<details class="editorial-details">
                  <summary>${formatRichInline(deepDive.title || deepDive.summary || 'Technical Deep-Dive')}</summary>
                  <div class="editorial-details-body">${renderParagraphsHtml(deepDive.paragraphs || deepDive.body || deepDive.text)}</div>
                </details>`
              : ''
          }
          ${assignedSpecs
            .map((spec) => `<div class="interactive-slot" data-mount-key="${escapeHtml(spec.key)}"></div>`)
            .join('')}
        </section>
      `;
    })
    .join('');

  pageContentEl.innerHTML = `
    <p class="chapter-kicker">PART I · ${escapeHtml(chMeta.num.toUpperCase())}</p>
    <h1 class="chapter-title">${formatRichInline(chapterData?.title || chMeta.title)}</h1>
    <p class="chapter-lead">${formatRichInline(chapterData?.subtitle || chMeta.lead)}</p>

    <div class="chapter-meta-row">
      ${chapterData?.readingTime ? `<span class="badge">Reading time · ${escapeHtml(chapterData.readingTime)}</span>` : ''}
      <span class="badge badge-rx">${interactiveSpecs.length} Interactive Labs</span>
      ${references.length ? `<span class="badge badge-wt">${references.length} Verified References</span>` : ''}
    </div>

    ${
      takeaways.length
        ? `<aside class="key-takeaways-plate" aria-label="Chapter key takeaways">
            <div class="key-takeaways-head">
              <h2 class="key-takeaways-title">Key Engineering Takeaways</h2>
              <span class="mono" style="font-size:0.68rem;color:var(--ink-muted);">${takeaways.length} CORE PRINCIPLES</span>
            </div>
            <ol class="key-takeaways-list">
              ${takeaways
                .map((kt, idx) => {
                  const text =
                    typeof kt === 'string'
                      ? formatRichInline(kt)
                      : `${kt.title ? `<strong>${formatRichInline(kt.title)}:</strong> ` : ''}${formatRichInline(kt.text || kt.detail || '')}`;
                  return `<li><span class="takeaway-idx">${String(idx + 1).padStart(2, '0')}</span><span>${text}</span></li>`;
                })
                .join('')}
            </ol>
          </aside>`
        : ''
    }

    ${
      sections.length > 1
        ? `<nav class="chapter-toc" aria-label="In this chapter">
            <span class="chapter-toc-label">In This Chapter</span>
            ${sections
              .map(
                (sec, idx) =>
                  `<button type="button" class="chapter-toc-link" data-jump-sec="ch${chNum}-sec-${idx + 1}">
                    <span class="chapter-toc-num">${chNum}.${idx + 1}</span>
                    <span>${escapeHtml(sec.shortTitle || sec.heading || sec.title || `Section ${idx + 1}`)}</span>
                  </button>`
              )
              .join('')}
          </nav>`
        : ''
    }

    ${sectionsHtml}

    ${trailingSpecs
      .map((spec) => `<div class="interactive-slot" data-mount-key="${escapeHtml(spec.key)}"></div>`)
      .join('')}

    ${
      references.length
        ? `<h2 class="section-heading">Verified Primary References</h2>
           <ol class="ref-list">
             ${references.map(renderReferenceItemHtml).join('')}
           </ol>`
        : ''
    }
  `;

  // Smooth in-chapter scroll without mutating location.hash
  pageContentEl.querySelectorAll('[data-jump-sec]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.jumpSec);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Mount every interactive simulator plate cleanly & keep FIGURE X.Y prefixes aligned to chapter number
  const specMap = new Map(interactiveSpecs.map((s) => [s.key, s]));
  pageContentEl.querySelectorAll('[data-mount-key]').forEach((slotEl) => {
    const spec = specMap.get(slotEl.dataset.mountKey);
    if (spec) mountInteractivePlate(slotEl, spec);
  });

  syncChapterFigureNumbers(pageContentEl, chNum);
}

function syncChapterFigureNumbers(rootEl, chNum) {
  if (!rootEl || !chNum) return;
  const apply = () => {
    rootEl.querySelectorAll('.figure-label').forEach((lbl) => {
      const cur = lbl.textContent || '';
      const next = cur.replace(/^(\s*FIGURE\s+)\d+(\.\d+)/i, `$1${chNum}$2`);
      if (next !== cur) lbl.textContent = next;
    });
  };
  apply();
  const obs = new MutationObserver(apply);
  obs.observe(rootEl, { childList: true, subtree: true });
  activeCleanups.push({ destroy: () => obs.disconnect() });
}

function renderFoundationDiscoveryAntibodies() {
  const chMeta = ALL_FOUNDATIONS.find((c) => c.slug === 'discovery-antibodies');
  renderRichFoundationChapter(chMeta, CH_DISCOVERY_ANTIBODIES, [
    {
      key: 'hit-discovery-lab',
      aliases: ['hit-discovery', 'hit_discovery', 'mounthitdiscoverylab', 'del', 'fbdd', 'abpp'],
      figureLabel: 'FIGURE 4.1 · SMALL-MOLECULE HIT DISCOVERY ENGINES',
      title: 'DNA-Encoded Libraries, Fragment Linking, isoTOP-ABPP & Ultra-Large Docking',
      badge: '4-Engine Discovery Lab',
      mount: mountHitDiscoveryLab,
    },
    {
      key: 'antibody-discovery-lab',
      aliases: ['antibody-discovery', 'antibody_discovery', 'mountantibodydiscoverylab', 'vhh', 'developability', 'display'],
      figureLabel: 'FIGURE 4.2 · ANTIBODY DISCOVERY & DEVELOPABILITY WORKBENCH',
      title: 'Transgenic Mice, Phage/Yeast FACS, Camelid VHH & 5-Axis Developability Gauntlet',
      badge: 'Biologic Discovery Lab',
      mount: mountAntibodyDiscoveryLab,
    },
    {
      key: 'fc-bispecific-lab',
      aliases: ['fc-bispecific', 'fc_bispecific', 'mountfcbispecificlab', 'kih', 'crossmab', 'duobody', 'fcrn', 'sweeping'],
      figureLabel: 'FIGURE 4.3 · BISPECIFIC ASSEMBLY & Fc / FcRn ENGINEERING STUDIO',
      title: 'Chain-Pairing (KiH/CrossMab/DuoBody), Fc Effector Tuning & pH-Dependent Sweeping',
      badge: 'Bispecific & Fc Studio',
      mount: mountFcBispecificLab,
    },
  ]);
}

function renderFoundationDrugEngineering() {
  const chMeta = ALL_FOUNDATIONS.find((c) => c.slug === 'drug-engineering');
  renderRichFoundationChapter(chMeta, CH_DRUG_ENGINEERING, [
    {
      key: 'oral-adme-lab',
      aliases: ['oral_adme', 'oral-adme', 'mountoraladmelab', 'adme', 'pill', 'oral'],
      figureLabel: 'FIGURE 5.1 · ORAL DELIVERY, FIRST-PASS METABOLISM & ROUTE PHYSICS',
      title: 'Oral Pill Journey, Route-of-Administration & ADME Simulator',
      badge: 'Interactive ADME Lab',
      mount: mountOralAdmeLab,
    },
    {
      key: 'helicon-lab',
      aliases: ['helicon', 'helicon_lab', 'mountheliconlab', 'stapled', 'peptide', 'rapid'],
      figureLabel: 'FIGURE 5.2 · HELICON STAPLING & MULTI-PARAMETER SAR LAB',
      title: 'Hydrocarbon Stapling, Display Screening & Cytosolic Escape Optimization',
      badge: '5-Axis SAR Lab',
      mount: mountHeliconLab,
    },
    {
      key: 'synbio-lab',
      aliases: ['synbio', 'synbio_lab', 'mountsynbiolab', 'pegylation', 'adc-conjugation', 'ai-design', 'nnaa'],
      figureLabel: 'FIGURE 5.3 · SYNTHETIC BIOLOGY, SITE-SPECIFIC CONJUGATION & AI DESIGN',
      title: 'Expanded Genetic Code (dNaM–dTPT3), Homogeneous ADCs & RFdiffusion',
      badge: '4-Mode Bioengineering Lab',
      mount: mountSynBioLab,
    },
  ]);
}

function renderFoundationNextGenModalities() {
  const chMeta = ALL_FOUNDATIONS.find((c) => c.slug === 'nextgen-modalities');
  renderRichFoundationChapter(chMeta, CH_NEXTGEN_MODALITIES, [
    {
      key: 'cart-workbench',
      aliases: ['cart', 'car-t', 'car_t', 'cart_workbench', 'mountcartworkbench', 'armored-cart', 'tmod'],
      figureLabel: 'FIGURE 6.1 · ARMORED & LOGIC-GATED CAR-T WORKBENCH',
      title: '2nd-Gen vs. Armored TRUCK, SynNotch AND-Gate, Tmod NOT-Gate & In Vivo CAR-T',
      badge: 'Cell-Engineering Lab',
      mount: mountCarTWorkbench,
    },
    {
      key: 'tce-lab',
      aliases: ['tce', 'tce_lab', 'tce-engineering', 'mounttceengineeringlab', 'immtac', 'tractr'],
      figureLabel: 'FIGURE 6.2 · T-CELL ENGAGER & ImmTAC ARCHITECTURE LAB',
      title: 'Classic BiTE vs. Protease-Masked TRACTr, CD28 Signal-2 & Soluble pMHC ImmTAC',
      badge: 'Bispecific & pMHC Lab',
      mount: mountTceEngineeringLab,
    },
    {
      key: 'frontier-studio',
      aliases: ['frontier', 'frontier_studio', 'frontier-modalities', 'mountfrontiermodalitiesstudio', 'lytac', 'lnp', 'virus', 'radiopharma'],
      figureLabel: 'FIGURE 6.3 · FRONTIER MODALITIES ANIMATION STUDIO',
      title: 'LYTACs, SORT LNPs, Oncolytic Viruses, Dual-Payload ADCs, Epigenetics & α-Therapy',
      badge: '6-Modality Studio',
      mount: mountFrontierModalitiesStudio,
    },
  ]);
}

function renderFoundationTranslationCmc() {
  const chMeta = ALL_FOUNDATIONS.find((c) => c.slug === 'translation-cmc');
  renderRichFoundationChapter(chMeta, CH_TRANSLATION_CMC, [
    {
      key: 'translational-gauntlet-lab',
      aliases: ['translational-gauntlet', 'translational_gauntlet', 'mounttranslationalgauntletlab', 'mouse', 'mabel', 'pdx', 'pdo'],
      figureLabel: 'FIGURE 7.1 · INTERACTIVE PRECLINICAL TRANSLATION SIMULATOR',
      title: 'Why Mouse Models Lie: 6-Stage Preclinical Gauntlet vs. Human Phase 1/2 Reality',
      badge: 'Translational Gauntlet',
      mount: mountTranslationalGauntletLab,
    },
    {
      key: 'cmc-manufacturing-lab',
      aliases: ['cmc-manufacturing', 'cmc_manufacturing', 'mountcmcmanufacturinglab', 'cmc', 'cho', 'factory', 'supply-chain'],
      figureLabel: 'FIGURE 7.2 · INTERACTIVE BIOMANUFACTURING, CMC & SUPPLY-CHAIN STUDIO',
      title: 'API/ASD, CHO Bioreactors, CAR-T Factories, mRNA-LNP Microfluidics & Ac-225 Decay',
      badge: '5-Factory CMC Studio',
      mount: mountCmcManufacturingLab,
    },
  ]);
}

function renderFoundationPharmacologyResistance() {
  const chMeta = ALL_FOUNDATIONS.find((c) => c.slug === 'pharmacology-resistance');
  renderRichFoundationChapter(chMeta, CH_PHARMACOLOGY_RESISTANCE, [
    {
      key: 'pkpd-window-sim',
      aliases: ['pkpd', 'pk-pd', 'pk_pd', 'pkpd_sim', 'mountpkpdwindowsim', 'window', 'pulsed'],
      figureLabel: 'FIGURE 8.1 · THERAPEUTIC WINDOW, PK/PD & PULSED-DOSING SIMULATOR',
      title: '28-Day Unbound Exposure, Tumor Burden & Friberg Marrow / GI Crypt Dynamics',
      badge: 'Live ODE Simulator',
      mount: mountPkPdWindowSim,
    },
    {
      key: 'resistance-sim',
      aliases: ['resistance', 'resistance_sim', 'clonal', 'mountresistanceevolutionsim', 'evolution', 'ctdna'],
      figureLabel: 'FIGURE 8.2 · DARWINIAN CLONAL RESISTANCE & COMBINATION SIMULATOR',
      title: 'Pre-Existing Resistant Clones, Orthogonal Combos & ctDNA-Guided Switching',
      badge: '18-Month Evolution Lab',
      mount: mountResistanceEvolutionSim,
    },
    {
      key: 'trial-architecture',
      aliases: ['trials', 'trial', 'trial_architecture', 'mounttrialarchitectureguide', 'optimus', 'kaplan-meier'],
      figureLabel: 'FIGURE 8.3 · CLINICAL TRIAL PHASES, PROJECT OPTIMUS & HAZARD RATIO GUIDE',
      title: 'Preclinical IND → Phase 1–3 Architecture & Interactive Kaplan-Meier Visualizer',
      badge: 'Trial Design Guide',
      mount: mountTrialArchitectureGuide,
    },
  ]);
}

function renderFoundationPhysicsWalls() {
  const ch = ALL_FOUNDATIONS.find((c) => c.slug === 'physics-walls');
  document.title = `${ch.num}: ${ch.shortTitle} — Oncology Engineering Atlas`;

  let statusFilter = 'all';

  function renderBattlefieldRows() {
    const tbody = pageContentEl.querySelector('[data-pw="tbody"]');
    if (!tbody) return;
    tbody.innerHTML = INDUSTRY_BATTLEFIELD.filter((r) => statusFilter === 'all' || r.status === statusFilter)
      .map(
        (r) => `<tr>
        <td class="mono" style="font-size:0.76rem;white-space:nowrap;">${escapeHtml(r.era)}</td>
        <td><strong>${escapeHtml(r.drug)}</strong><div style="font-size:0.78rem;color:var(--ink-muted);margin-top:2px;">${escapeHtml(r.strategy)}</div></td>
        <td><span class="badge ${statusBadgeClass(r.status)}">${escapeHtml(r.status)}</span></td>
        <td style="font-size:0.82rem;">${escapeHtml(r.outcome)}</td>
        <td style="font-size:0.82rem;color:var(--ink-secondary);">${escapeHtml(r.lesson)}</td>
      </tr>`
      )
      .join('');
  }

  pageContentEl.innerHTML = `
    <p class="chapter-kicker">PART I · ${ch.num.toUpperCase()}</p>
    <h1 class="chapter-title">${escapeHtml(ch.title)}</h1>
    <p class="chapter-lead">${escapeHtml(ch.lead)}</p>

    <div id="mount-pk-physics"></div>

    <h2 class="section-heading">The Four Quantitative Physics Walls</h2>
    <div class="two-col-grid">
      ${PHYSICS_WALLS.map(
        (w) => `
        <article class="info-panel">
          <span class="badge badge-brake" style="margin-bottom:8px;">${escapeHtml(w.num)}</span>
          <h3>${escapeHtml(w.title)}</h3>
          <p style="font-weight:500;color:var(--ink);">${escapeHtml(w.summary)}</p>
          <ul style="padding-left:18px;margin:8px 0 0;font-size:0.84rem;color:var(--ink-secondary);">
            ${w.details.map((d) => `<li style="margin-bottom:6px;">${escapeHtml(d)}</li>`).join('')}
          </ul>
        </article>
      `
      ).join('')}
    </div>

    <h2 class="section-heading">The Grand Clinical Battlefield (1992 → Dec 2026)</h2>
    <div class="filter-bar">
      <button type="button" class="ctrl-btn active" data-bf-filter="all">All Trials (${INDUSTRY_BATTLEFIELD.length})</button>
      <button type="button" class="ctrl-btn" data-bf-filter="FDA Approved">FDA Approved</button>
      <button type="button" class="ctrl-btn" data-bf-filter="Active Clinical">Active Clinical</button>
      <button type="button" class="ctrl-btn" data-bf-filter="Failed / Halted">Failed / Halted</button>
    </div>
    <div class="table-scroll">
      <table class="editorial-table">
        <thead>
          <tr>
            <th>Era</th>
            <th>Program &amp; Strategy</th>
            <th>Status</th>
            <th>Clinical Outcome</th>
            <th>Engineering Lesson</th>
          </tr>
        </thead>
        <tbody data-pw="tbody"></tbody>
      </table>
    </div>

    <h2 class="section-heading">Five Wave-1 → Wave-2 Engineering Lessons of Late 2026</h2>
    <div class="trick-list">
      ${WAVE2_LESSONS.map(
        (l) => `
        <article class="trick-item">
          <div class="trick-num">${l.num}</div>
          <div>
            <strong style="font-family:var(--font-serif);font-size:1.08rem;display:block;margin-bottom:4px;">${escapeHtml(l.title)}</strong>
            <p style="margin:0;font-size:0.88rem;color:var(--ink-secondary);">${escapeHtml(l.text)}</p>
          </div>
        </article>
      `
      ).join('')}
    </div>
  `;

  const pkMountEl = document.getElementById('mount-pk-physics');
  activeCleanups.push(mountPkPhysicsWidget(pkMountEl));
  syncChapterFigureNumbers(pkMountEl, ch.number);

  pageContentEl.querySelectorAll('[data-bf-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      statusFilter = btn.dataset.bfFilter;
      pageContentEl.querySelectorAll('[data-bf-filter]').forEach((b) => b.classList.toggle('active', b === btn));
      renderBattlefieldRows();
    });
  });
  renderBattlefieldRows();
}

function renderDriverPage(driverId) {
  const driver = DRIVERS_BY_ID[driverId];
  const stub = CANONICAL_DRIVER_STUBS.find((s) => s.id === driverId);

  if (!driver) {
    document.title = `${stub?.symbol || driverId} — Oncology Engineering Atlas`;
    pageContentEl.innerHTML = `
      <p class="chapter-kicker">PART II · DRIVER #${stub?.rank ?? '—'}</p>
      <h1 class="chapter-title">${escapeHtml(stub?.symbol || driverId)} — ${escapeHtml(stub?.proteinName || 'Driver Entry')}</h1>
      <div class="editorial-callout warn">
        <div class="editorial-callout-title">Data Module Loading</div>
        <p>The full curated monograph module for <code>${escapeHtml(driverId)}</code> is being compiled into its data batch. Reload once the corresponding <code>js/data/drivers_*.js</code> file is published.</p>
      </div>
    `;
    return;
  }

  document.title = `#${driver.rank} ${driver.symbol} (${driver.proteinName}) — Oncology Engineering Atlas`;

  let battleFilter = 'all';

  function renderBattlefieldTable() {
    const tbody = pageContentEl.querySelector('[data-drv="bf-tbody"]');
    if (!tbody) return;
    const list = (driver.biotechBattlefield ?? []).filter(
      (b) => battleFilter === 'all' || b.status === battleFilter
    );
    if (!list.length) {
      tbody.innerHTML = `<tr><td colspan="5" class="mono" style="color:var(--ink-muted);text-align:center;">No entries in this status filter.</td></tr>`;
      return;
    }
    tbody.innerHTML = list
      .map((b) => {
        const refsHtml = (b.refs ?? []).map(linkifyRef).join(' · ');
        return `<tr>
          <td>
            <strong>${escapeHtml(b.drugName)}</strong>
            <div style="font-size:0.78rem;color:var(--ink-muted);margin-top:2px;">${escapeHtml(b.company || '')} · ${escapeHtml(b.era || '')}</div>
            <div style="margin-top:4px;"><span class="badge">${escapeHtml(b.modality || '')}</span></div>
          </td>
          <td><span class="badge ${statusBadgeClass(b.status)}">${escapeHtml(b.status)}</span></td>
          <td style="font-size:0.82rem;">
            <div><strong>Mechanism:</strong> ${formatRichInline(b.mechanism || '')}</div>
            <div style="margin-top:5px;"><strong>Outcome:</strong> ${formatRichInline(b.clinicalOutcome || '')}</div>
          </td>
          <td style="font-size:0.82rem;">
            <div>${formatRichInline(b.whySucceededOrFailed || '')}</div>
            ${b.sideEffects ? `<div style="margin-top:5px;color:#92400E;"><strong>Toxicity:</strong> ${formatRichInline(b.sideEffects)}</div>` : ''}
          </td>
          <td style="font-size:0.75rem;">${refsHtml || '—'}</td>
        </tr>`;
      })
      .join('');
  }

  const hotspots = driver.mutantLifecycle?.hotspotMutations ?? [];
  const escapeTricks = driver.immuneEscapeTricks ?? [];
  const refs = driver.keyReferences ?? [];

  pageContentEl.innerHTML = `
    <p class="chapter-kicker">PART II · MASTER CANCER DRIVER #${String(driver.rank).padStart(2, '0')} OF 25</p>
    <div style="display:flex;flex-wrap:wrap;align-items:baseline;gap:12px;margin-bottom:8px;">
      <h1 class="chapter-title" style="margin:0;">${escapeHtml(driver.symbol)}</h1>
      <span class="badge badge-${escapeHtml(driver.roleType || 'wt')}">${escapeHtml(driver.roleLabel || roleLabelShort(driver.roleType))}</span>
    </div>
    <p style="font-family:var(--font-serif);font-size:1.1rem;color:var(--ink-muted);margin:0 0 12px;">${escapeHtml(driver.proteinName)}</p>
    <p class="chapter-lead">${formatRichInline(driver.oneLineHook)}</p>

    <div class="meta-strip">
      <div class="meta-cell"><span class="meta-label">Compartment</span><span class="meta-value">${escapeHtml(driver.subcellularLocation || '—')}</span></div>
      <div class="meta-cell"><span class="meta-label">Molecular Weight</span><span class="meta-value mono">${driver.molecularWeightKda ? `${driver.molecularWeightKda} kDa` : '—'}</span></div>
      <div class="meta-cell"><span class="meta-label">Oligomer State</span><span class="meta-value">${escapeHtml(driver.oligomerState || '—')}</span></div>
      <div class="meta-cell"><span class="meta-label">Physical Size</span><span class="meta-value mono">${driver.physicalSizeNm ? `~${driver.physicalSizeNm} nm` : '—'}</span></div>
      <div class="meta-cell"><span class="meta-label">2026 Druggability</span><span class="meta-value">${escapeHtml(driver.druggabilityRating || '—')}</span></div>
    </div>

    <div class="prose">
      <p>${formatRichInline(driver.overview)}</p>
    </div>

    <!-- 1. Live Animated Lifecycle Mechanism -->
    <div id="mount-driver-mechanism"></div>

    <!-- 2. Canonical Hotspot Mutations -->
    ${
      hotspots.length
        ? `<h2 class="section-heading">Canonical Somatic Hotspot Mutations</h2>
           <div class="hotspot-list">
             ${hotspots
               .map(
                 (h) => `<article class="hotspot-card">
                   <div class="hotspot-variant">${escapeHtml(h.variant)}</div>
                   <div class="hotspot-meta">${escapeHtml(h.class || '')}${h.freqNote ? ` · ${escapeHtml(h.freqNote)}` : ''}</div>
                   <p class="hotspot-effect">${formatRichInline(h.effect || '')}</p>
                 </article>`
               )
               .join('')}
           </div>`
        : ''
    }

    <!-- 3. 3D Structural Biology & Druggability Challenge -->
    <h2 class="section-heading">3D Structural Biology &amp; Druggability Challenge</h2>
    <div class="editorial-callout">
      <div class="editorial-callout-title">Physical Shape Analogy</div>
      <p>${formatRichInline(driver.structuralChallenge?.shapeAnalogy || '')}</p>
    </div>
    <div class="prose"><p>${formatRichInline(driver.structuralChallenge?.pocketDetails || '')}</p></div>
    <div id="mount-viewer3d"></div>

    <!-- 4. Human Organ Prevalence Map -->
    <h2 class="section-heading">Anatomical Cancer Prevalence</h2>
    <div id="mount-organ-map"></div>

    <!-- 5. Three Degrees of Separation Pathway Network -->
    <h2 class="section-heading">Three Degrees of Separation &amp; Downstream Hooks</h2>
    <div id="mount-pathway-network"></div>

    <!-- 6. Immune-Escape Tricks Exploited -->
    ${
      escapeTricks.length
        ? `<h2 class="section-heading">Darwinian Immune-Escape Tricks Linked to ${escapeHtml(driver.symbol)}</h2>
           <div class="trick-list">
             ${escapeTricks
               .map((tr) => {
                 const meta = IMMUNE_ESCAPE_TRICKS.find((t) => t.trickId === Number(tr.trickId));
                 return `<article class="trick-item">
                   <div class="trick-num">${escapeHtml(tr.trickId)}</div>
                   <div>
                     <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:4px;">
                       <strong>${escapeHtml(meta?.name || `Trick #${tr.trickId}`)}</strong>
                       ${tr.strength ? `<span class="badge badge-brake">${escapeHtml(tr.strength)}</span>` : ''}
                       <a href="#foundations/immune-escape" class="mono" style="font-size:0.74rem;margin-left:auto;">Simulate in Ch. 2 ↗</a>
                     </div>
                     <p style="margin:0;font-size:0.86rem;color:var(--ink-secondary);">${formatRichInline(tr.mechanism || '')}</p>
                   </div>
                 </article>`;
               })
               .join('')}
           </div>`
        : ''
    }

    <!-- 7. Biotech & Clinical Trial Battlefield -->
    <h2 class="section-heading">Biotech &amp; Clinical Trial Battlefield</h2>
    <div class="filter-bar">
      <button type="button" class="ctrl-btn active" data-drv-bf="all">All Programs (${(driver.biotechBattlefield ?? []).length})</button>
      <button type="button" class="ctrl-btn" data-drv-bf="FDA Approved">FDA Approved</button>
      <button type="button" class="ctrl-btn" data-drv-bf="Active Clinical">Active Clinical</button>
      <button type="button" class="ctrl-btn" data-drv-bf="Failed / Halted">Failed / Halted</button>
      <button type="button" class="ctrl-btn" data-drv-bf="Preclinical / Early">Preclinical / Early</button>
    </div>
    <div class="table-scroll">
      <table class="editorial-table">
        <thead>
          <tr>
            <th>Drug / Company / Modality</th>
            <th>Status</th>
            <th>Mechanism &amp; Clinical Outcome</th>
            <th>Why It Succeeded or Failed / Toxicity</th>
            <th>Refs</th>
          </tr>
        </thead>
        <tbody data-drv="bf-tbody"></tbody>
      </table>
    </div>

    <!-- 8. Verified Key References -->
    ${
      refs.length
        ? `<h2 class="section-heading">Verified Key References</h2>
           <ol class="ref-list">
             ${refs.map((r) => `<li>${escapeHtml(r.citation)} ${r.id ? `(${linkifyRef(r.id)})` : ''}</li>`).join('')}
           </ol>`
        : ''
    }
  `;

  activeCleanups.push(mountDriverMechanism(document.getElementById('mount-driver-mechanism'), driver));
  activeCleanups.push(mountStructureViewer(document.getElementById('mount-viewer3d'), driver));
  activeCleanups.push(mountOrganMap(document.getElementById('mount-organ-map'), driver));
  activeCleanups.push(mountPathwayNetwork(document.getElementById('mount-pathway-network'), driver));

  pageContentEl.querySelectorAll('[data-drv-bf]').forEach((btn) => {
    btn.addEventListener('click', () => {
      battleFilter = btn.dataset.drvBf;
      pageContentEl.querySelectorAll('[data-drv-bf]').forEach((b) => b.classList.toggle('active', b === btn));
      renderBattlefieldTable();
    });
  });
  renderBattlefieldTable();
}

// ============================================================================
// Footer Pagination & Hash Router
// ============================================================================

function renderPager(activeHash) {
  const idx = PAGE_SEQUENCE.findIndex((p) => p.hash === activeHash);
  const prev = idx > 0 ? PAGE_SEQUENCE[idx - 1] : null;
  const next = idx >= 0 && idx < PAGE_SEQUENCE.length - 1 ? PAGE_SEQUENCE[idx + 1] : null;

  chapterFooterEl.innerHTML = `
    ${
      prev
        ? `<a href="${prev.hash}" class="pager-link prev"><span class="pager-dir">← Previous</span><span class="pager-title">${escapeHtml(prev.title)}</span></a>`
        : '<div></div>'
    }
    ${
      next
        ? `<a href="${next.hash}" class="pager-link next"><span class="pager-dir">Next →</span><span class="pager-title">${escapeHtml(next.title)}</span></a>`
        : '<div></div>'
    }
  `;
}

function normalizeHash(raw) {
  const h = (raw || '').trim();
  if (!h || h === '#' || h === '#/') return '#home';
  return h;
}

function route() {
  const activeHash = normalizeHash(window.location.hash);
  cleanupCurrentPage();
  renderSidebar(activeHash, sidebarSearchEl?.value || '');

  if (activeHash === '#home') {
    renderHome();
  } else if (activeHash === '#foundations/cell-cycle') {
    renderFoundationCellCycle();
  } else if (activeHash === '#foundations/immune-escape') {
    renderFoundationImmuneEscape();
  } else if (activeHash === '#foundations/scale-modalities') {
    renderFoundationScaleModalities();
  } else if (activeHash === '#foundations/discovery-antibodies') {
    renderFoundationDiscoveryAntibodies();
  } else if (activeHash === '#foundations/drug-engineering') {
    renderFoundationDrugEngineering();
  } else if (activeHash === '#foundations/nextgen-modalities') {
    renderFoundationNextGenModalities();
  } else if (activeHash === '#foundations/translation-cmc') {
    renderFoundationTranslationCmc();
  } else if (activeHash === '#foundations/pharmacology-resistance') {
    renderFoundationPharmacologyResistance();
  } else if (activeHash === '#foundations/physics-walls') {
    renderFoundationPhysicsWalls();
  } else if (activeHash.startsWith('#driver/')) {
    const id = activeHash.slice('#driver/'.length);
    renderDriverPage(id);
  } else {
    renderHome();
  }

  renderPager(activeHash);
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// Keyboard Shortcuts: / focuses search, Left/Right moves between chapters, Escape closes drawer
document.addEventListener('keydown', (e) => {
  const tag = document.activeElement?.tagName;
  const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

  if (e.key === '/' && !typing) {
    e.preventDefault();
    sidebarSearchEl?.focus();
    sidebarSearchEl?.select();
    return;
  }
  if (e.key === 'Escape') {
    if (document.activeElement === sidebarSearchEl) {
      sidebarSearchEl.blur();
    }
    closeMobileSidebar();
    return;
  }
  if (typing || e.metaKey || e.ctrlKey || e.altKey) return;

  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    const activeHash = normalizeHash(window.location.hash);
    const idx = PAGE_SEQUENCE.findIndex((p) => p.hash === activeHash);
    if (idx < 0) return;
    if (e.key === 'ArrowRight' && idx < PAGE_SEQUENCE.length - 1) {
      window.location.hash = PAGE_SEQUENCE[idx + 1].hash;
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      window.location.hash = PAGE_SEQUENCE[idx - 1].hash;
    }
  }
});

window.addEventListener('hashchange', route);
route();
