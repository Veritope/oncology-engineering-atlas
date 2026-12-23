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
import { mountCellCycleSimulator, mountSyntheticLethalityWidget } from './animations/cell_cycle.js';
import { mountImmuneTmeSimulator } from './animations/immune_tme.js';
import { mountScaleExplorer, mountModalitiesStudio, mountPkPhysicsWidget } from './animations/scale_modalities.js';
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

// Unified ordered driver list (merges loaded rich driver objects with canonical 1..25 stubs)
const ORDERED_DRIVERS = CANONICAL_DRIVER_STUBS.map((stub) => DRIVERS_BY_ID[stub.id] || stub);

// Linear textbook pagination sequence
const PAGE_SEQUENCE = [
  { hash: '#home', title: 'Atlas Overview & Directory' },
  ...FOUNDATION_CHAPTERS.map((c) => ({ hash: `#foundations/${c.slug}`, title: `${c.num}: ${c.shortTitle}` })),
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

  const foundationsFiltered = FOUNDATION_CHAPTERS.filter(
    (c) => !q || `${c.num} ${c.shortTitle} ${c.title} ${c.lead}`.toLowerCase().includes(q)
  );
  const driversFiltered = ORDERED_DRIVERS.filter((d) => !q || driverSearchBlob(d).includes(q));

  const homeHtml = !q
    ? `<a href="#home" class="nav-item ${activeHash === '#home' ? 'active' : ''}">
         <span class="nav-num">§</span>
         <span>Monograph Overview</span>
       </a>`
    : '';

  const foundHtml = foundationsFiltered.length
    ? `<div class="nav-section-label">Part I · Foundations (4)</div>` +
      foundationsFiltered
        .map((c) => {
          const h = `#foundations/${c.slug}`;
          return `<a href="${h}" class="nav-item ${activeHash === h ? 'active' : ''}">
            <span class="nav-num">${c.num.replace('Ch. ', '0')}</span>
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
        A visual, first-principles textbook connecting cell-cycle checkpoints, all 9 Darwinian immune-escape mechanisms, physical scale across 10 modern drug modalities, verified 3D RCSB protein structures, and the 25 master driver genes behind human cancer.
      </p>
      <div class="meta-strip">
        <div class="meta-cell"><span class="meta-label">Part I · Foundations</span><span class="meta-value">4 Interactive Chapters</span></div>
        <div class="meta-cell"><span class="meta-label">Part II · Master Drivers</span><span class="meta-value">${ALL_DRIVERS.length} / 25 Loaded</span></div>
        <div class="meta-cell"><span class="meta-label">3D Coordinates</span><span class="meta-value">Bundled RCSB PDBs</span></div>
        <div class="meta-cell"><span class="meta-label">Color Grammar</span><span class="meta-value"><span style="color:var(--wt);">WT</span> · <span style="color:var(--mut);">Mutant</span> · <span style="color:var(--brake);">Brake/Tox</span> · <span style="color:var(--rx);">Rescue</span></span></div>
      </div>
    </section>

    <h2 class="section-heading" style="margin-top:12px;border-top:none;padding-top:0;">Part I · Foundations of Cancer &amp; Drug Engineering</h2>
    <div class="part-grid">
      ${FOUNDATION_CHAPTERS.map(
        (c) => `
        <a href="#foundations/${c.slug}" class="chapter-card">
          <span class="chapter-card-num">${escapeHtml(c.num)}</span>
          <h3 class="chapter-card-title">${escapeHtml(c.shortTitle)}</h3>
          <p class="chapter-card-desc">${escapeHtml(c.lead)}</p>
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

function renderFoundationPhysicsWalls() {
  const ch = FOUNDATION_CHAPTERS[3];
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

  activeCleanups.push(mountPkPhysicsWidget(document.getElementById('mount-pk-physics')));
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
