// Oncology Engineering Atlas — v4 Scrollytelling Router, 3-Level Depth Engine & Sticky Visual Stage
import { ALL_DRIVERS, DRIVERS_BY_ID, CANONICAL_DRIVER_STUBS } from './data/all_drivers.js';
import {
  FOUNDATION_CHAPTERS,
  TUMOR_TYPES,
  IMMUNE_ESCAPE_TRICKS,
  MODALITIES_TABLE,
  PHYSICS_WALLS,
  INDUSTRY_BATTLEFIELD,
  NEXTGEN_LESSONS,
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
import {
  mountTumorTypesVisual,
  mountPhysicsWallsVisual,
  mountIndustryTimelineVisual,
  mountBattlefieldSummaryVisual,
} from './animations/visual_extras.js';
import { mountSignalingHighwayAtlas } from './animations/signaling_atlas.js';
import {
  mountImmuneCastCycle,
  mountProteomeDruggabilityMap,
  mountCellularDisposalLab,
} from './animations/systems_context.js';
import {
  loadDigDeeperData,
  annotateDigDeeperHtml,
  annotateDigDeeperElement,
  resetPageDigTerms,
  renderDigDeeperHintHtml,
  wireDigDeeperHints,
  initDigDeeperSheet,
  openDigDeeperGlossary,
  closeDigDeeperSheet,
  isDigDeeperOpen,
} from './dig_deeper.js?v=7.1';
import { getDriverVideo, VIDEO_SERIES_STATS } from './data/driver_videos.js?v=7.2';
import {
  renderDriverDocumentaryCardHtml,
  wireDriverDocumentaryCard,
  mountVideoSeriesPage,
} from './video_player.js?v=7.2';

// ============================================================================
// DOM References & Global State
// ============================================================================

const shellEl = document.getElementById('atlas-shell');
const sidebarEl = document.getElementById('sidebar');
const sidebarNavEl = document.getElementById('sidebar-nav');
const sidebarSearchEl = document.getElementById('sidebar-search');
const sidebarCollapseBtn = document.getElementById('sidebar-collapse-btn');
const sidebarCloseBtn = document.getElementById('sidebar-close-btn');
const brandHomeLink = document.getElementById('brand-home-link');
const sidebarGlossaryBtn = document.getElementById('sidebar-glossary-btn');
const sidebarGlossaryCountEl = document.getElementById('sidebar-glossary-count');
const sidebarBtnLabelEl = sidebarCollapseBtn?.querySelector('[data-sidebar-btn-label]');
const sidebarBackdropEl = document.getElementById('sidebar-backdrop');
const topbarBreadcrumbEl = document.getElementById('topbar-breadcrumb');
const topbarGlossaryBtn = document.getElementById('topbar-glossary-btn');
const readingProgressFillEl = document.getElementById('reading-progress-fill');
const levelSwitcherEl = document.getElementById('level-switcher');
const pageContentEl = document.getElementById('page-content');
const chapterFooterEl = document.getElementById('chapter-footer');

// Mobile bottom bar & Visuals quick-jump sheet
const mbarPrevEl = document.getElementById('mbar-prev');
const mbarNextEl = document.getElementById('mbar-next');
const mbarVisualsBtn = document.getElementById('mbar-visuals');
const mbarGlossaryBtn = document.getElementById('mbar-glossary');
const mobileVisualsBackdropEl = document.getElementById('mobile-visuals-backdrop');
const mobileVisualsSheetEl = document.getElementById('mobile-visuals-sheet');
const mobileVisualsCloseBtn = document.getElementById('mobile-visuals-close');
const mobileVisualsListEl = document.getElementById('mobile-visuals-list');

const STORAGE_SIDEBAR_KEY = 'atlas-sidebar-collapsed';
const STORAGE_LEVEL_KEY = 'atlas-reading-level';
const VALID_LEVELS = new Set(['eli5', 'hs', 'phd']);

let FOUNDATION_LEVELS = {};
let DRIVER_LEVELS = {};

let currentLevel = (() => {
  try {
    const saved = localStorage.getItem(STORAGE_LEVEL_KEY);
    return VALID_LEVELS.has(saved) ? saved : 'hs';
  } catch (_e) {
    return 'hs';
  }
})();

let desktopSidebarCollapsed = (() => {
  try {
    return localStorage.getItem(STORAGE_SIDEBAR_KEY) === '1';
  } catch (_e) {
    return false;
  }
})();

let activeCleanups = [];
let activePageLevelUpdater = null;
let activeLayoutSync = null;
let activeMobileVisualsItems = [];
let mobileVisualsOpen = false;

async function loadLevelsModules() {
  const [fRes, d1Res, d2Res] = await Promise.allSettled([
    import('./data/levels_foundations.js'),
    import('./data/levels_drivers_1_to_12.js'),
    import('./data/levels_drivers_13_to_25.js'),
  ]);
  if (fRes.status === 'fulfilled' && fRes.value?.FOUNDATION_LEVELS) {
    FOUNDATION_LEVELS = fRes.value.FOUNDATION_LEVELS;
  }
  if (d1Res.status === 'fulfilled' && d1Res.value?.DRIVER_LEVELS_1_TO_12) {
    Object.assign(DRIVER_LEVELS, d1Res.value.DRIVER_LEVELS_1_TO_12);
  }
  if (d2Res.status === 'fulfilled' && d2Res.value?.DRIVER_LEVELS_13_TO_25) {
    Object.assign(DRIVER_LEVELS, d2Res.value.DRIVER_LEVELS_13_TO_25);
  }
}

// ============================================================================
// Text & Formatting Utilities
// ============================================================================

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
  if (roleType === 'gas_pedal') return 'Oncogene (1 of Many Growth Accelerators)';
  if (roleType === 'brake') return 'Tumor Suppressor (1 of Many Checkpoints)';
  if (roleType === 'neo_enzyme') return 'Neo-Enzyme (Altered Metabolic Pathway)';
  if (roleType === 'brake_to_gas') return 'Suppressor → Oncogene Circuit';
  return roleType || 'Spotlight Driver Hub';
}

function levelDisplayName(lvl) {
  if (lvl === 'eli5') return 'ELI5';
  if (lvl === 'phd') return 'PhD';
  return 'High School';
}

// ============================================================================
// Unified 9-Chapter Foundations Sequence & 25 Master Drivers
// ============================================================================

const ACT_LABELS = {
  'cell-cycle': 'Act I · The Enemy',
  'immune-escape': 'Act I · The Enemy',
  'scale-modalities': 'Act II · The Arsenal',
  'discovery-antibodies': 'Act II · The Arsenal',
  'drug-engineering': 'Act II · The Arsenal',
  'nextgen-modalities': 'Act II · The Arsenal',
  'translation-cmc': 'Act III · The Gauntlet',
  'pharmacology-resistance': 'Act III · The Gauntlet',
  'physics-walls': 'Act III · The Gauntlet',
};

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

const ORDERED_DRIVERS = CANONICAL_DRIVER_STUBS.map((stub) => DRIVERS_BY_ID[stub.id] || stub);

const PAGE_SEQUENCE = [
  { hash: '#home', title: 'Atlas Overview & Directory' },
  ...ALL_FOUNDATIONS.map((c) => ({ hash: `#foundations/${c.slug}`, title: `${c.num}: ${c.shortTitle}` })),
  ...ORDERED_DRIVERS.map((d) => ({ hash: `#driver/${d.id}`, title: `#${d.rank} ${d.symbol}` })),
];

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

function driverSearchBlob(d) {
  const parts = [
    d.id,
    d.symbol,
    d.proteinName,
    d.roleLabel,
    d.familyAndPathwayContext,
    d.oneLineHook,
    d.subcellularLocation,
    ...(d.cancers ?? []).map((c) => c.cancerName),
    ...(d.biotechBattlefield ?? []).map((b) => `${b.drugName} ${b.company} ${b.modality}`),
  ];
  return parts.filter(Boolean).join(' ').toLowerCase();
}

// ============================================================================
// Sidebar Collapse (Desktop + Mobile), Topbar & 3-Level Switcher
// ============================================================================

function isMobileViewport() {
  return window.innerWidth <= 960;
}

function isSplitViewport() {
  if (isMobileViewport()) return false;
  const collapsed = shellEl?.classList.contains('sidebar-collapsed');
  return collapsed ? window.innerWidth >= 920 : window.innerWidth >= 1080;
}

function syncSidebarUI() {
  if (!shellEl || !sidebarCollapseBtn) return;
  const mobile = isMobileViewport();
  if (mobile) {
    shellEl.classList.remove('sidebar-collapsed');
    const isOpen = sidebarEl.classList.contains('open');
    sidebarCollapseBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (sidebarBtnLabelEl) sidebarBtnLabelEl.textContent = isOpen ? 'Close' : 'Contents';
  } else {
    closeMobileSidebar();
    shellEl.classList.toggle('sidebar-collapsed', desktopSidebarCollapsed);
    sidebarCollapseBtn.setAttribute('aria-expanded', desktopSidebarCollapsed ? 'false' : 'true');
    if (sidebarBtnLabelEl) sidebarBtnLabelEl.textContent = desktopSidebarCollapsed ? 'Contents' : 'Hide Contents';
  }
}

function closeMobileSidebar() {
  sidebarEl?.classList.remove('open');
  document.body.classList.remove('mobile-drawer-open');
  if (sidebarBackdropEl) sidebarBackdropEl.hidden = true;
  if (isMobileViewport() && sidebarCollapseBtn) {
    sidebarCollapseBtn.setAttribute('aria-expanded', 'false');
    if (sidebarBtnLabelEl) sidebarBtnLabelEl.textContent = 'Contents';
  }
}

function openMobileSidebar() {
  closeMobileVisualsSheet();
  sidebarEl?.classList.add('open');
  document.body.classList.add('mobile-drawer-open');
  if (sidebarBackdropEl) sidebarBackdropEl.hidden = false;
  if (sidebarCollapseBtn) {
    sidebarCollapseBtn.setAttribute('aria-expanded', 'true');
    if (sidebarBtnLabelEl) sidebarBtnLabelEl.textContent = 'Close';
  }
}

function toggleSidebar() {
  if (isMobileViewport()) {
    if (sidebarEl.classList.contains('open')) closeMobileSidebar();
    else openMobileSidebar();
  } else {
    desktopSidebarCollapsed = !desktopSidebarCollapsed;
    try {
      localStorage.setItem(STORAGE_SIDEBAR_KEY, desktopSidebarCollapsed ? '1' : '0');
    } catch (_e) {
      // ignore storage failure
    }
    syncSidebarUI();
    activeLayoutSync?.();
    requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
    setTimeout(() => {
      activeLayoutSync?.();
      window.dispatchEvent(new Event('resize'));
    }, 230);
  }
}

sidebarCollapseBtn?.addEventListener('click', toggleSidebar);
sidebarCloseBtn?.addEventListener('click', closeMobileSidebar);
brandHomeLink?.addEventListener('click', closeMobileSidebar);
sidebarBackdropEl?.addEventListener('click', closeMobileSidebar);

sidebarGlossaryBtn?.addEventListener('click', () => {
  closeMobileSidebar();
  openDigDeeperGlossary('page');
});
topbarGlossaryBtn?.addEventListener('click', () => openDigDeeperGlossary('page'));
mbarGlossaryBtn?.addEventListener('click', () => {
  closeMobileVisualsSheet();
  openDigDeeperGlossary('page');
});

// ============================================================================
// Live 2px Reading Progress Bar
// ============================================================================

let progressRafPending = false;
function updateReadingProgress() {
  if (!readingProgressFillEl) return;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const ratio = maxScroll > 8 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
  readingProgressFillEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
}

window.addEventListener(
  'scroll',
  () => {
    if (progressRafPending) return;
    progressRafPending = true;
    requestAnimationFrame(() => {
      progressRafPending = false;
      updateReadingProgress();
    });
  },
  { passive: true }
);

// ============================================================================
// Mobile Visuals Quick-Jump Bottom Sheet
// ============================================================================

function isMobileVisualsOpen() {
  return mobileVisualsOpen;
}

function closeMobileVisualsSheet() {
  if (!mobileVisualsOpen || !mobileVisualsSheetEl || !mobileVisualsBackdropEl) return;
  mobileVisualsOpen = false;
  mobileVisualsSheetEl.classList.remove('is-open');
  mobileVisualsBackdropEl.classList.remove('is-open');
  document.body.classList.remove('visuals-sheet-open');
  mbarVisualsBtn?.setAttribute('aria-expanded', 'false');
  setTimeout(() => {
    if (!mobileVisualsOpen) {
      mobileVisualsSheetEl.hidden = true;
      mobileVisualsBackdropEl.hidden = true;
    }
  }, 220);
}

function openMobileVisualsSheet() {
  if (!mobileVisualsSheetEl || !mobileVisualsBackdropEl || !mobileVisualsListEl) return;
  closeMobileSidebar();
  closeDigDeeperSheet();

  if (!activeMobileVisualsItems.length) {
    mobileVisualsListEl.innerHTML = `<p class="dig-empty-note mono">Select a chapter or cancer driver to explore interactive labs and 3D structures.</p>`;
  } else {
    mobileVisualsListEl.innerHTML = activeMobileVisualsItems
      .map(
        (item, idx) => `
        <div class="mvis-item">
          <button type="button" class="mvis-jump-btn" data-mvis-jump="${idx}">
            <span class="mvis-num mono">${escapeHtml(item.kicker || `Visual ${idx + 1}`)}</span>
            <span class="mvis-name">${escapeHtml(item.label)}</span>
          </button>
          ${
            typeof item.onPin === 'function'
              ? `<button type="button" class="mvis-pin-action" data-mvis-pin="${idx}">📌 Pin</button>`
              : ''
          }
        </div>
      `
      )
      .join('');

    mobileVisualsListEl.querySelectorAll('[data-mvis-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = activeMobileVisualsItems[Number(btn.dataset.mvisJump)];
        closeMobileVisualsSheet();
        item?.onJump?.();
      });
    });

    mobileVisualsListEl.querySelectorAll('[data-mvis-pin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = activeMobileVisualsItems[Number(btn.dataset.mvisPin)];
        closeMobileVisualsSheet();
        item?.onPin?.();
      });
    });
  }

  mobileVisualsOpen = true;
  mobileVisualsBackdropEl.hidden = false;
  mobileVisualsSheetEl.hidden = false;
  document.body.classList.add('visuals-sheet-open');
  mbarVisualsBtn?.setAttribute('aria-expanded', 'true');
  requestAnimationFrame(() => {
    mobileVisualsBackdropEl.classList.add('is-open');
    mobileVisualsSheetEl.classList.add('is-open');
  });
}

mbarVisualsBtn?.addEventListener('click', () => {
  if (mobileVisualsOpen) closeMobileVisualsSheet();
  else openMobileVisualsSheet();
});
mobileVisualsCloseBtn?.addEventListener('click', closeMobileVisualsSheet);
mobileVisualsBackdropEl?.addEventListener('click', closeMobileVisualsSheet);

function syncLevelSwitcherUI() {
  if (!levelSwitcherEl) return;
  levelSwitcherEl.querySelectorAll('[data-level]').forEach((btn) => {
    const active = btn.dataset.level === currentLevel;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-checked', active ? 'true' : 'false');
  });
}

function setReadingLevel(newLevel) {
  if (!VALID_LEVELS.has(newLevel) || newLevel === currentLevel) return;
  currentLevel = newLevel;
  try {
    localStorage.setItem(STORAGE_LEVEL_KEY, currentLevel);
  } catch (_e) {
    // ignore
  }
  syncLevelSwitcherUI();
  if (typeof activePageLevelUpdater === 'function') {
    activePageLevelUpdater(currentLevel);
  }
  requestAnimationFrame(updateReadingProgress);
}

levelSwitcherEl?.querySelectorAll('[data-level]').forEach((btn) => {
  btn.addEventListener('click', () => setReadingLevel(btn.dataset.level));
});

function deriveCompactBreadcrumb(fullText) {
  const s = String(fullText || '').trim();
  if (s.startsWith('Part II · ')) return s.slice('Part II · '.length);
  const chMatch = s.match(/(Ch\.\s*\d+)\s*[—–-]\s*(.+)/);
  if (chMatch) return `${chMatch[1]} · ${chMatch[2]}`;
  if (s.includes('Overview')) return 'Atlas Overview';
  return s;
}

function applyBreadcrumbForViewport() {
  if (!topbarBreadcrumbEl) return;
  const full = topbarBreadcrumbEl.dataset.fullCrumb || topbarBreadcrumbEl.textContent || '';
  const compact = topbarBreadcrumbEl.dataset.compactCrumb || deriveCompactBreadcrumb(full);
  topbarBreadcrumbEl.textContent = window.innerWidth <= 640 ? compact : full;
}

function setBreadcrumb(text, compactOverride = null) {
  if (!topbarBreadcrumbEl) return;
  topbarBreadcrumbEl.dataset.fullCrumb = text;
  topbarBreadcrumbEl.dataset.compactCrumb = compactOverride || deriveCompactBreadcrumb(text);
  applyBreadcrumbForViewport();
}

let resizeTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    syncSidebarUI();
    applyBreadcrumbForViewport();
    activeLayoutSync?.();
    updateReadingProgress();
  }, 60);
});

// ============================================================================
// Sidebar Renderer (Zero .role-dot Elements!)
// ============================================================================

function renderSidebar(activeHash, query = '') {
  const q = query.trim().toLowerCase();

  const foundationsFiltered = ALL_FOUNDATIONS.filter((c) => !q || foundationSearchBlob(c).includes(q));
  const driversFiltered = ORDERED_DRIVERS.filter((d) => !q || driverSearchBlob(d).includes(q));

  const showVideosItem = !q || '25 driver video series narrated documentary films movies mp4'.includes(q);
  const homeHtml = !q
    ? `<a href="#home" class="nav-item ${activeHash === '#home' ? 'active' : ''}">
         <span class="nav-num">§</span>
         <span>Monograph Overview</span>
       </a>`
    : '';
  const videosNavHtml = showVideosItem
    ? `<a href="#videos" class="nav-item nav-video-item ${activeHash === '#videos' || activeHash.startsWith('#videos/') ? 'active' : ''}">
         <span class="nav-num">▶</span>
         <span>25 Driver Video Series</span>
         <span class="nav-video-count mono">${VIDEO_SERIES_STATS.totalCount}</span>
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
    ? `<div class="nav-section-label">Part II · 25 Spotlight Drivers</div>` +
      driversFiltered
        .map((d) => {
          const h = `#driver/${d.id}`;
          const num = String(d.rank).padStart(2, '0');
          return `<a href="${h}" class="nav-item ${activeHash === h ? 'active' : ''}">
            <span class="nav-num">${num}</span>
            <span class="nav-driver-symbol">${escapeHtml(d.symbol)}</span>
            <span class="nav-driver-sub">${escapeHtml(d.proteinName || '')}</span>
          </a>`;
        })
        .join('')
    : '';

  const emptyNote =
    !foundHtml && !driversHtml && !videosNavHtml
      ? `<p class="mono" style="padding:14px 10px;font-size:0.78rem;color:var(--ink-muted);">No matching chapter, gene, or drug.</p>`
      : '';

  sidebarNavEl.innerHTML = homeHtml + videosNavHtml + foundHtml + driversHtml + emptyNote;
  sidebarNavEl.querySelectorAll('a.nav-item').forEach((a) => {
    a.addEventListener('click', closeMobileSidebar);
  });
}

sidebarSearchEl?.addEventListener('input', () => {
  renderSidebar(normalizeHash(window.location.hash), sidebarSearchEl.value);
});

function cleanupCurrentPage() {
  for (const inst of activeCleanups) {
    try {
      inst?.destroy?.();
    } catch (_e) {
      // ignore
    }
  }
  activeCleanups = [];
  activePageLevelUpdater = null;
  activeLayoutSync = null;
  activeMobileVisualsItems = [];
  closeMobileVisualsSheet();
}

// ============================================================================
// Reusable Editorial HTML Helpers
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

function renderKeyTakeawaysHtml(takeaways, title = 'Key Takeaways') {
  if (!Array.isArray(takeaways) || !takeaways.length) return '';
  return `
    <aside class="key-takeaways-plate" aria-label="Chapter key takeaways">
      <div class="key-takeaways-head">
        <h2 class="key-takeaways-title">${escapeHtml(title)}</h2>
        <span class="mono" style="font-size:0.68rem;color:var(--ink-muted);">${takeaways.length} CORE IDEAS</span>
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
    </aside>
  `;
}

function renderRichSectionBodyHtml(sec) {
  const secLead = sec.lead || sec.subtitle || sec.summary || '';
  const bullets = sec.bullets || sec.keyPoints || sec.points || [];
  const cards = sec.cards || sec.panels || [];
  const subsections = sec.subsections || [];
  const tables = [sec.table, ...(sec.tables || [])].filter(Boolean);
  const callouts = [sec.callout, ...(sec.callouts || [])].filter(Boolean);
  const deepDive = sec.deepDive || sec.details || sec.collapsible || null;

  return `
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
  `;
}

function syncPaneFigureNumber(paneEl, chNum, figIndex) {
  if (!paneEl || !chNum) return;
  const apply = () => {
    paneEl.querySelectorAll('.figure-label').forEach((lbl) => {
      const cur = lbl.textContent || '';
      const next = cur.replace(/^(\s*FIGURE\s+)\d+\.\d+/i, `$1${chNum}.${figIndex}`);
      if (next !== cur) lbl.textContent = next;
    });
  };
  apply();
  const obs = new MutationObserver(apply);
  obs.observe(paneEl, { childList: true, subtree: true });
  activeCleanups.push({ destroy: () => obs.disconnect() });
}

function mountInteractiveIntoPane(paneEl, spec) {
  const probe = document.createElement('div');
  paneEl.appendChild(probe);
  const handle = spec.mount(probe) || {};
  activeCleanups.push(handle);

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
      ${
        spec.caption
          ? `<div class="figure-caption"><strong>Interactive Lab:</strong> ${annotateDigDeeperHtml(formatRichInline(spec.caption), new Set())}</div>`
          : ''
      }
    `;
    plate.querySelector('.figure-body').appendChild(probe);
    paneEl.innerHTML = '';
    paneEl.appendChild(plate);
  }

  // Annotate all mounted figure captions (and re-annotate dynamically stepped captions like driver lifecycle steps)
  const captionEls = Array.from(paneEl.querySelectorAll('.figure-caption'));
  if (captionEls.length) {
    let annotating = false;
    const runCaptionAnnotation = (el) => {
      if (annotating) return;
      annotating = true;
      try {
        delete el.dataset.digAnnotated;
        annotateDigDeeperElement(el, { recordOnPage: true });
      } finally {
        annotating = false;
      }
    };
    captionEls.forEach((capEl) => {
      runCaptionAnnotation(capEl);
      const capObs = new MutationObserver(() => runCaptionAnnotation(capEl));
      capObs.observe(capEl, { childList: true, characterData: true, subtree: true });
      activeCleanups.push({ destroy: () => capObs.disconnect() });
    });
  }

  return handle;
}

// ============================================================================
// Core Scrollytelling Split-Stage Engine (Used by All 9 Foundations + 25 Drivers)
// ============================================================================

function mountScrollyPage(config) {
  pageContentEl.classList.add('is-scrolly-page');
  chapterFooterEl.classList.add('is-scrolly-page');

  const visualSpecs = config.visualSpecs || [];
  const aliasToCanonical = new Map();
  for (const spec of visualSpecs) {
    aliasToCanonical.set(String(spec.id).toLowerCase(), spec.id);
    for (const a of spec.aliases || []) {
      aliasToCanonical.set(String(a).toLowerCase(), spec.id);
    }
  }

  function resolveVisualId(rawId) {
    const norm = String(rawId || '').toLowerCase().trim();
    if (aliasToCanonical.has(norm)) return aliasToCanonical.get(norm);
    return visualSpecs[0]?.id || '';
  }

  const stageTabsHtml =
    visualSpecs.length > 1
      ? visualSpecs
          .map(
            (spec, idx) => `
          <button type="button" class="stage-tab ${idx === 0 ? 'active' : ''}" data-stage-tab="${escapeHtml(spec.id)}">
            <span class="stage-tab-num">${idx + 1}.</span>
            <span>${escapeHtml(spec.tabLabel || spec.title || spec.id)}</span>
          </button>`
          )
          .join('')
      : `<span class="mono" style="font-size:0.72rem;color:var(--ink-secondary);padding:2px 4px;">${escapeHtml(visualSpecs[0]?.tabLabel || 'Live Interactive Stage · Scroll-Synced')}</span>`;

  pageContentEl.innerHTML = `
    <div class="scrolly-header">
      <p class="chapter-kicker">${config.kickerHtml}</p>
      ${config.titleHtml}
      <div data-level-slot="lead"></div>
      ${config.subheadHtml || ''}
    </div>

    <div class="scrolly-grid ${isSplitViewport() ? 'is-split' : ''}" data-scrolly="grid">
      <div class="mobile-pinned-dock" data-scrolly="mobile-pin-dock" hidden>
        <div class="mobile-pinned-dock-bar">
          <span class="mobile-pinned-dock-title" data-scrolly="mobile-pin-title"></span>
          <button type="button" class="mobile-unpin-btn" data-scrolly="mobile-unpin-btn">✕ Unpin</button>
        </div>
        <div class="mobile-pinned-dock-body" data-scrolly="mobile-pin-body"></div>
      </div>
      <div class="scrolly-prose" data-scrolly="prose"></div>
      <aside class="scrolly-stage" data-scrolly="stage" aria-label="Sticky interactive visual stage">
        <div class="scrolly-stage-bar" data-scrolly="stage-bar" role="tablist" aria-label="Chapter visual plates">
          ${stageTabsHtml}
        </div>
        <div class="scrolly-stage-body" data-scrolly="stage-body"></div>
      </aside>
    </div>
  `;

  const gridEl = pageContentEl.querySelector('[data-scrolly="grid"]');
  const proseEl = pageContentEl.querySelector('[data-scrolly="prose"]');
  const stageBarEl = pageContentEl.querySelector('[data-scrolly="stage-bar"]');
  const stageBodyEl = pageContentEl.querySelector('[data-scrolly="stage-body"]');
  const leadSlotEl = pageContentEl.querySelector('[data-level-slot="lead"]');
  const mobilePinDockEl = pageContentEl.querySelector('[data-scrolly="mobile-pin-dock"]');
  const mobilePinTitleEl = pageContentEl.querySelector('[data-scrolly="mobile-pin-title"]');
  const mobilePinBodyEl = pageContentEl.querySelector('[data-scrolly="mobile-pin-body"]');
  const mobileUnpinBtn = pageContentEl.querySelector('[data-scrolly="mobile-unpin-btn"]');

  // Mount every unique visual ONCE inside its own persistent .stage-pane
  const mountedVisuals = new Map();
  const handlesMap = new Map();
  let pinnedVisualId = null;

  function ensureMobilePinButton(paneEl, spec) {
    if (paneEl.querySelector('[data-pin-visual]')) return;
    const pinBtn = document.createElement('button');
    pinBtn.type = 'button';
    pinBtn.className = 'mobile-pin-btn';
    pinBtn.dataset.pinVisual = spec.id;
    pinBtn.innerHTML = '📌 Pin while reading';
    pinBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      pinMobileVisual(spec.id);
    });

    const headEl = paneEl.querySelector('.figure-head');
    if (headEl) {
      headEl.appendChild(pinBtn);
    } else {
      const wrap = document.createElement('div');
      wrap.style.cssText = 'display:flex;justify-content:flex-end;margin-bottom:6px;';
      wrap.appendChild(pinBtn);
      paneEl.prepend(wrap);
    }
  }

  visualSpecs.forEach((spec, idx) => {
    const paneEl = document.createElement('div');
    paneEl.className = `stage-pane ${idx === 0 ? 'is-active' : ''}`;
    paneEl.dataset.stageVisualId = spec.id;
    stageBodyEl.appendChild(paneEl);
    const handle = mountInteractiveIntoPane(paneEl, spec);
    if (config.chNum) {
      syncPaneFigureNumber(paneEl, config.chNum, idx + 1);
    }
    ensureMobilePinButton(paneEl, spec);
    mountedVisuals.set(spec.id, { paneEl, handle, spec });
    handlesMap.set(spec.id, handle);
  });

  let activeVisualId = visualSpecs[0]?.id || '';
  let activeBeatIdx = 0;
  let beatObserver = null;
  let programmaticScrollUntil = 0;
  let scrollRafPending = false;

  function triggerVisualResize(visId) {
    const entry = mountedVisuals.get(visId);
    requestAnimationFrame(() => {
      window.dispatchEvent(new Event('resize'));
      entry?.handle?.resize?.();
    });
    setTimeout(() => {
      entry?.handle?.resize?.();
    }, 90);
  }

  function renderPinnedSlotPlaceholder(visId) {
    const inlineSlot = proseEl.querySelector(`.inline-visual-slot[data-inline-visual-id="${CSS.escape(visId)}"]`);
    if (!inlineSlot) return;
    const label = mountedVisuals.get(visId)?.spec?.tabLabel || 'Visual';
    inlineSlot.innerHTML = `
      <div class="mobile-pinned-placeholder">
        <span>📌 <strong>${escapeHtml(label)}</strong> is pinned at the top while you read</span>
        <button type="button" data-unpin-inline>Unpin</button>
      </div>
    `;
    inlineSlot.querySelector('[data-unpin-inline]')?.addEventListener('click', () => unpinMobileVisual());
  }

  function unpinMobileVisual({ restoreToSlot = true } = {}) {
    if (!pinnedVisualId) return;
    const prevId = pinnedVisualId;
    pinnedVisualId = null;

    const entry = mountedVisuals.get(prevId);
    if (entry) {
      entry.paneEl.classList.remove('is-mobile-pinned');
    }
    mobilePinDockEl.classList.remove('is-mobile-pinned');
    mobilePinDockEl.hidden = true;
    mobilePinTitleEl.textContent = '';

    const inlineSlot = proseEl.querySelector(`.inline-visual-slot[data-inline-visual-id="${CSS.escape(prevId)}"]`);
    if (inlineSlot) inlineSlot.innerHTML = '';

    if (entry) {
      if (restoreToSlot && !isSplitViewport() && inlineSlot) {
        inlineSlot.appendChild(entry.paneEl);
      } else {
        stageBodyEl.appendChild(entry.paneEl);
      }
      triggerVisualResize(prevId);
    }
  }

  function pinMobileVisual(visId) {
    if (isSplitViewport()) return;
    const canonical = resolveVisualId(visId);
    const entry = mountedVisuals.get(canonical);
    if (!entry) return;

    if (pinnedVisualId && pinnedVisualId !== canonical) {
      unpinMobileVisual({ restoreToSlot: true });
    }
    if (pinnedVisualId === canonical) return;

    pinnedVisualId = canonical;
    const visualTitle =
      entry.paneEl.querySelector('.figure-title')?.textContent?.trim() ||
      entry.spec.tabLabel ||
      entry.spec.title ||
      canonical;

    renderPinnedSlotPlaceholder(canonical);
    mobilePinTitleEl.textContent = `📌 Pinned · ${visualTitle}`;
    entry.paneEl.classList.add('is-mobile-pinned');
    mobilePinBodyEl.innerHTML = '';
    mobilePinBodyEl.appendChild(entry.paneEl);
    mobilePinDockEl.hidden = false;
    mobilePinDockEl.classList.add('is-mobile-pinned');
    triggerVisualResize(canonical);
  }

  mobileUnpinBtn?.addEventListener('click', () => unpinMobileVisual({ restoreToSlot: true }));

  function setActiveVisual(visId, { beatEl = null, forceResize = false } = {}) {
    const canonical = resolveVisualId(visId);
    const changed = canonical !== activeVisualId;
    activeVisualId = canonical;

    stageBarEl.querySelectorAll('[data-stage-tab]').forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.stageTab === canonical);
    });

    mountedVisuals.forEach(({ paneEl }, id) => {
      paneEl.classList.toggle('is-active', id === canonical);
    });

    if (beatEl) {
      proseEl.querySelectorAll('.story-beat').forEach((b) => b.classList.toggle('is-active', b === beatEl));
      activeBeatIdx = Number(beatEl.dataset.beatIndex) || 0;
      if (typeof config.onBeatActive === 'function') {
        config.onBeatActive(
          {
            beatIndex: activeBeatIdx,
            visualId: canonical,
            trickSync: beatEl.dataset.trickSync !== undefined ? Number(beatEl.dataset.trickSync) : undefined,
          },
          handlesMap
        );
      }
    }

    if (changed || forceResize) {
      triggerVisualResize(canonical);
    }
  }

  function placePanesForViewport() {
    const split = isSplitViewport();
    gridEl.classList.toggle('is-split', split);

    if (split) {
      if (pinnedVisualId) {
        unpinMobileVisual({ restoreToSlot: false });
      }
      mountedVisuals.forEach(({ paneEl }) => {
        if (paneEl.parentElement !== stageBodyEl) {
          stageBodyEl.appendChild(paneEl);
        }
      });
      triggerVisualResize(activeVisualId);
    } else {
      mountedVisuals.forEach(({ paneEl, handle }, id) => {
        if (id === pinnedVisualId) {
          if (paneEl.parentElement !== mobilePinBodyEl) {
            mobilePinBodyEl.appendChild(paneEl);
          }
          renderPinnedSlotPlaceholder(id);
          requestAnimationFrame(() => handle?.resize?.());
          return;
        }
        const inlineSlot = proseEl.querySelector(`.inline-visual-slot[data-inline-visual-id="${CSS.escape(id)}"]`);
        if (inlineSlot && paneEl.parentElement !== inlineSlot) {
          inlineSlot.innerHTML = '';
          inlineSlot.appendChild(paneEl);
        } else if (!inlineSlot && paneEl.parentElement !== stageBodyEl) {
          stageBodyEl.appendChild(paneEl);
        }
        requestAnimationFrame(() => handle?.resize?.());
      });
      requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
    }
  }

  function detectActiveBeatByScroll() {
    if (!isSplitViewport()) return;
    if (Date.now() < programmaticScrollUntil) return;
    const beats = Array.from(proseEl.querySelectorAll('.story-beat'));
    if (!beats.length) return;

    const anchorY = window.innerHeight * 0.3;
    let best = beats[0];
    let bestDist = Infinity;

    for (const b of beats) {
      const r = b.getBoundingClientRect();
      if (r.top <= anchorY && r.bottom >= anchorY) {
        best = b;
        break;
      }
      const dist = Math.abs(r.top - anchorY);
      if (dist < bestDist) {
        bestDist = dist;
        best = b;
      }
    }

    const visId = best.dataset.visualId;
    const bIdx = Number(best.dataset.beatIndex) || 0;
    if (bIdx !== activeBeatIdx || visId !== activeVisualId || !best.classList.contains('is-active')) {
      setActiveVisual(visId, { beatEl: best });
    }
  }

  function onWindowScroll() {
    if (scrollRafPending) return;
    scrollRafPending = true;
    requestAnimationFrame(() => {
      scrollRafPending = false;
      detectActiveBeatByScroll();
    });
  }

  window.addEventListener('scroll', onWindowScroll, { passive: true });
  activeCleanups.push({
    destroy() {
      window.removeEventListener('scroll', onWindowScroll);
      beatObserver?.disconnect();
    },
  });

  function setupBeatObserver() {
    beatObserver?.disconnect();
    const beats = Array.from(proseEl.querySelectorAll('.story-beat'));
    if (!beats.length) return;

    beatObserver = new IntersectionObserver(
      (entries) => {
        if (!isSplitViewport() || Date.now() < programmaticScrollUntil) return;
        const visible = entries.filter((e) => e.isIntersecting);
        if (!visible.length) return;
        detectActiveBeatByScroll();
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.1, 0.25] }
    );

    beats.forEach((b) => beatObserver.observe(b));
  }

  // Stage tab click: switch visual immediately & gently scroll to its beat
  stageBarEl.querySelectorAll('[data-stage-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const visId = tab.dataset.stageTab;
      const targetBeat = proseEl.querySelector(`.story-beat[data-visual-id="${CSS.escape(visId)}"]`);
      programmaticScrollUntil = Date.now() + 650;
      setActiveVisual(visId, { beatEl: targetBeat, forceResize: true });
      if (targetBeat && isSplitViewport()) {
        targetBeat.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Register visuals for the Mobile Bottom Bar "Visuals" quick-jump sheet
  activeMobileVisualsItems = visualSpecs.map((spec, idx) => ({
    kicker: `Visual ${String(idx + 1).padStart(2, '0')} of ${String(visualSpecs.length).padStart(2, '0')}`,
    label: spec.tabLabel || spec.title || spec.id,
    onJump: () => {
      const slot = proseEl.querySelector(`.inline-visual-slot[data-inline-visual-id="${CSS.escape(spec.id)}"]`);
      const beat = proseEl.querySelector(`.story-beat[data-visual-id="${CSS.escape(spec.id)}"]`);
      const target = slot || beat;
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    },
    onPin: () => pinMobileVisual(spec.id),
  }));

  function renderProseForLevel(level, { preserveActiveVisual = false } = {}) {
    let prevTopOffset = null;
    if (preserveActiveVisual) {
      programmaticScrollUntil = Date.now() + 700;
      const prevBeatEl =
        proseEl.querySelector('.story-beat.is-active') ||
        proseEl.querySelector(`.story-beat[data-visual-id="${CSS.escape(activeVisualId)}"]`);
      if (prevBeatEl) prevTopOffset = prevBeatEl.getBoundingClientRect().top;
    }

    // Detach non-pinned panes currently mounted in inline mobile slots before replacing proseEl.innerHTML
    mountedVisuals.forEach(({ paneEl }, id) => {
      if (id === pinnedVisualId) return;
      if (paneEl.parentElement !== stageBodyEl) {
        stageBodyEl.appendChild(paneEl);
      }
    });

    resetPageDigTerms();

    const content = config.getLevelContent(level);
    leadSlotEl.innerHTML = annotateDigDeeperHtml(content.leadHtml || '', new Set());

    const ownedInlineSlots = new Set();
    const beatsHtml = (content.beats || [])
      .map((beat, idx) => {
        const canonicalVis = resolveVisualId(beat.visualId);
        const spec = mountedVisuals.get(canonicalVis)?.spec;
        const ownsInline = canonicalVis && !ownedInlineSlots.has(canonicalVis);
        if (ownsInline) ownedInlineSlots.add(canonicalVis);

        const isAct = preserveActiveVisual
          ? canonicalVis === activeVisualId && idx === activeBeatIdx
          : idx === 0;

        // Per-paragraph / per-item / per-row Dig Deeper annotation (zero artificial choke cap)
        const annotatedBody = annotateDigDeeperHtml(beat.bodyHtml || '', new Set());

        return `
          <article class="story-beat ${config.compactBeats ? 'is-compact-beat' : ''} ${isAct ? 'is-active' : ''}"
                   data-beat-index="${idx}"
                   data-visual-id="${escapeHtml(canonicalVis)}"
                   ${beat.trickSync !== undefined ? `data-trick-sync="${beat.trickSync}"` : ''}>
            <div class="story-beat-kicker">
              <span class="beat-index-pill">${escapeHtml(beat.kicker || `Beat ${String(idx + 1).padStart(2, '0')}`)}</span>
              ${spec?.tabLabel ? `<span class="beat-visual-tag">→ ${escapeHtml(spec.tabLabel)}</span>` : ''}
            </div>
            <h2 class="story-beat-title">${formatRichInline(beat.title)}</h2>
            <div class="story-beat-body">${annotatedBody}</div>
            ${ownsInline ? `<div class="inline-visual-slot" data-inline-visual-id="${escapeHtml(canonicalVis)}"></div>` : ''}
          </article>
        `;
      })
      .join('');

    const annotatedBridgeIn = annotateDigDeeperHtml(content.bridgeInHtml || '', new Set());
    const annotatedTakeaways = annotateDigDeeperHtml(content.takeawaysHtml || '', new Set());
    const annotatedBridgeOut = annotateDigDeeperHtml(content.bridgeOutHtml || '', new Set());
    const annotatedPhdDrawer = annotateDigDeeperHtml(content.phdDrawerHtml || '', new Set());

    proseEl.innerHTML = `
      ${renderDigDeeperHintHtml()}
      ${annotatedBridgeIn}
      ${annotatedTakeaways}
      ${beatsHtml}
      ${annotatedBridgeOut}
      ${annotatedPhdDrawer}
    `;

    wireDigDeeperHints(proseEl);

    // Clicking a beat header on desktop focuses its sticky visual cleanly
    proseEl.querySelectorAll('.story-beat').forEach((b) => {
      b.addEventListener('click', (e) => {
        if (e.target.closest('a, button, summary, details, input, select')) return;
        if (!isSplitViewport()) return;
        setActiveVisual(b.dataset.visualId, { beatEl: b });
      });
    });

    if (typeof config.wireProseExtras === 'function') {
      config.wireProseExtras(proseEl, level);
    }

    placePanesForViewport();

    if (!preserveActiveVisual) {
      setupBeatObserver();
      const firstBeat = proseEl.querySelector('.story-beat');
      setActiveVisual(firstBeat?.dataset.visualId || visualSpecs[0]?.id, {
        beatEl: firstBeat,
        forceResize: true,
      });
    } else {
      const matchingBeat =
        proseEl.querySelector(`.story-beat[data-beat-index="${activeBeatIdx}"][data-visual-id="${CSS.escape(activeVisualId)}"]`) ||
        proseEl.querySelector(`.story-beat[data-visual-id="${CSS.escape(activeVisualId)}"]`) ||
        proseEl.querySelector('.story-beat');
      if (matchingBeat) {
        proseEl.querySelectorAll('.story-beat').forEach((b) => b.classList.toggle('is-active', b === matchingBeat));
        activeBeatIdx = Number(matchingBeat.dataset.beatIndex) || 0;
        if (isSplitViewport() && prevTopOffset !== null) {
          const targetAnchor = Math.max(68, Math.min(window.innerHeight * 0.45, prevTopOffset));
          const delta = matchingBeat.getBoundingClientRect().top - targetAnchor;
          if (Math.abs(delta) > 8) {
            window.scrollBy({ top: delta, behavior: 'instant' });
          }
        }
      }
      stageBarEl.querySelectorAll('[data-stage-tab]').forEach((tab) => {
        tab.classList.toggle('active', tab.dataset.stageTab === activeVisualId);
      });
      mountedVisuals.forEach(({ paneEl }, id) => {
        paneEl.classList.toggle('is-active', id === activeVisualId);
      });
      setupBeatObserver();
    }
  }

  activePageLevelUpdater = (newLevel) => {
    renderProseForLevel(newLevel, { preserveActiveVisual: true });
  };
  activeLayoutSync = () => {
    placePanesForViewport();
  };

  renderProseForLevel(currentLevel, { preserveActiveVisual: false });
}

// ============================================================================
// Home Directory Page (Zero .role-dot Elements!)
// ============================================================================

function renderHome() {
  pageContentEl.classList.remove('is-scrolly-page');
  chapterFooterEl.classList.remove('is-scrolly-page');
  document.title = 'Oncology Engineering Atlas — Interactive Visual Textbook';
  setBreadcrumb('Monograph Overview & Directory', 'Atlas Overview');
  resetPageDigTerms();

  let roleFilter = 'all';

  const HOME_LEADS = {
    eli5: 'Welcome to a visual, plain-English journey inside a ~10,000-protein human cell, how cancer hijacks parallel biological circuits, and how modern drugs fight back—with live interactive animations pinned right beside the story and instant switching between ELI5, High School, and PhD depth.',
    hs: 'An interactive scrollytelling textbook connecting multi-pathway cell-signaling & checkpoint networks, all 9 Darwinian immune-escape defenses, physical drug scale, antibody & molecular-glue engineering, clinical translation, verified 3D protein structures, and 25 spotlight cancer driver hubs (out of ~300–500 known drivers).',
    phd: 'A first-principles molecular oncology & drug-engineering monograph covering whole-cell signaling networks, cell-cycle genetics, TME immune-escape layers, DEL/FBDD/isoTOP-ABPP & bispecific Fc/FcRn design, oral/helicon/synthetic-biology engineering, next-gen cell/TCE/LNP/alpha modalities, translational MABEL/CMC, PK/PD/resistance, RCSB 3D coordinates, and 25 spotlight cancer driver hubs.',
  };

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
        const leadDrug =
          (d.biotechBattlefield ?? []).find((b) => b.status === 'FDA Approved') || (d.biotechBattlefield ?? [])[0];
        const rowHtml = `<tr class="clickable-row" data-go-driver="${d.id}">
          <td class="mono" style="color:var(--ink-muted);">${String(d.rank).padStart(2, '0')}</td>
          <td><a href="#driver/${d.id}" style="font-family:var(--font-mono);font-weight:700;color:var(--ink);text-decoration:none;">${escapeHtml(d.symbol)}</a><div style="font-size:0.76rem;color:var(--ink-muted);">${escapeHtml(d.proteinName || '')}</div></td>
          <td><span class="badge badge-${escapeHtml(d.roleType || 'wt')}">${escapeHtml(roleLabelShort(d.roleType))}</span></td>
          <td style="font-size:0.82rem;">${escapeHtml(d.subcellularLocation || '—')}</td>
          <td style="font-size:0.82rem;">${escapeHtml(cancerLabel)}</td>
          <td style="font-size:0.82rem;">${leadDrug ? `<strong>${escapeHtml(leadDrug.drugName)}</strong> <span class="badge ${statusBadgeClass(leadDrug.status)}" style="margin-left:4px;">${escapeHtml(leadDrug.status)}</span>` : escapeHtml(d.druggabilityRating || 'In progress')}</td>
        </tr>`;
        return annotateDigDeeperHtml(rowHtml, new Set());
      })
      .join('');

    const tbody = pageContentEl.querySelector('[data-home="tbody"]');
    if (tbody) {
      tbody.innerHTML = rows;
      tbody.querySelectorAll('[data-go-driver]').forEach((tr) => {
        tr.addEventListener('click', (e) => {
          if (e.target.closest('button, a')) return;
          window.location.hash = `#driver/${tr.dataset.goDriver}`;
        });
      });
    }
  }

  const homeLeadHtml = annotateDigDeeperHtml(escapeHtml(HOME_LEADS[currentLevel] || HOME_LEADS.hs), new Set());
  const homePart2IntroHtml = annotateDigDeeperHtml(
    '<p>Every human cell expresses ~10,000 proteins from ~20,000 genes wired into dozens of parallel signaling, checkpoint, DNA-repair, and metabolic networks. Although roughly 300–500 genes can act as recurrent cancer drivers, these 25 spotlight hubs span the highest-prevalence solid and hematologic malignancies and teach the core drug-engineering archetypes. Select any gene to inspect its protein family context, organ map, live lifecycle simulator, 3D crystal structure, time-unfolded 3-degree causal network, and 20-year clinical battlefield.</p>',
    new Set()
  );

  pageContentEl.innerHTML = `
    <section class="hero-block">
      <p class="chapter-kicker">INTERACTIVE MOLECULAR ONCOLOGY &amp; DRUG-ENGINEERING MONOGRAPH · 2026 EDITION</p>
      <h1 class="chapter-title">Oncology Engineering Atlas</h1>
      <p class="chapter-lead" data-home="lead">${homeLeadHtml}</p>
      <div class="meta-strip">
        <div class="meta-cell"><span class="meta-label">Part I · Foundations</span><span class="meta-value">${ALL_FOUNDATIONS.length} Scrollytelling Chapters</span></div>
        <div class="meta-cell"><span class="meta-label">Part II · Spotlight Drivers</span><span class="meta-value">${ALL_DRIVERS.length} / 25 Loaded (of ~300–500)</span></div>
        <div class="meta-cell"><span class="meta-label">Reading Depth</span><span class="meta-value" data-home="depth-val">${escapeHtml(levelDisplayName(currentLevel))} (Switch Anytime)</span></div>
        <div class="meta-cell"><span class="meta-label">Color Grammar</span><span class="meta-value"><span style="color:var(--wt);">WT</span> · <span style="color:var(--mut);">Mutant</span> · <span style="color:var(--brake);">Brake/Tox</span> · <span style="color:var(--rx);">Rescue</span></span></div>
      </div>
    </section>

    <h2 class="section-heading" id="home-part-1" style="margin-top:12px;border-top:none;padding-top:0;">Part I · Foundations of Cancer &amp; Drug Engineering</h2>
    <div class="part-grid">
      ${ALL_FOUNDATIONS.map(
        (c) => `
        <a href="#foundations/${c.slug}" class="chapter-card">
          <span class="chapter-card-num">${escapeHtml(ACT_LABELS[c.slug] || 'Part I')} · ${escapeHtml(c.num)}</span>
          <h3 class="chapter-card-title">${escapeHtml(c.shortTitle)}</h3>
          <p class="chapter-card-desc">${formatRichInline(c.lead)}</p>
        </a>
      `
      ).join('')}
    </div>

    <h2 class="section-heading" id="home-part-2">Part II · 25 Spotlight Cancer Drivers (Out of ~300–500 Known Drivers)</h2>
    <div class="prose">
      ${homePart2IntroHtml}
    </div>

    <a href="#videos" class="home-video-banner">
      <div class="home-video-banner-icon mono" aria-hidden="true">▶</div>
      <div class="home-video-banner-copy">
        <div class="home-video-banner-kicker mono">1080P NARRATED DOCUMENTARY SERIES · 25 FILMS · 200 CHAPTERS</div>
        <div class="home-video-banner-title">Watch All 25 Driver Documentaries (~9 min each)</div>
        <div class="home-video-banner-sub">Stream any driver film directly with 8-Act clickable chapter markers—or watch embedded inside each chapter page below.</div>
      </div>
      <span class="home-video-banner-cta mono">Open Series →</span>
    </a>

    <div class="filter-bar" role="group" aria-label="Filter drivers by mechanism">
      <button type="button" class="ctrl-btn active" data-home-filter="all">All 25 Drivers</button>
      <button type="button" class="ctrl-btn" data-home-filter="gas_pedal">Growth Accelerators (Oncogenes)</button>
      <button type="button" class="ctrl-btn" data-home-filter="brake">Safety Checkpoints (Tumor Suppressors)</button>
      <button type="button" class="ctrl-btn" data-home-filter="special">Neo-Enzyme / Suppressor→Oncogene</button>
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

  activeMobileVisualsItems = [
    {
      kicker: '25 Films · 1080p',
      label: '25 Driver Narrated Video Series',
      onJump: () => {
        window.location.hash = '#videos';
      },
    },
    {
      kicker: 'Part I · 9 Chapters',
      label: 'Foundations of Cancer & Drug Engineering',
      onJump: () => document.getElementById('home-part-1')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
    },
    {
      kicker: 'Part II · 25 Hubs',
      label: 'Spotlight Cancer Drivers Directory',
      onJump: () => document.getElementById('home-part-2')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
    },
    ...ALL_FOUNDATIONS.slice(0, 4).map((c) => ({
      kicker: c.num,
      label: c.shortTitle,
      onJump: () => {
        window.location.hash = `#foundations/${c.slug}`;
      },
    })),
  ];

  pageContentEl.querySelectorAll('[data-home-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      roleFilter = btn.dataset.homeFilter;
      pageContentEl.querySelectorAll('[data-home-filter]').forEach((b) => b.classList.toggle('active', b === btn));
      renderDriverDirectoryTable();
    });
  });

  renderDriverDirectoryTable();

  activePageLevelUpdater = (lvl) => {
    const leadEl = pageContentEl.querySelector('[data-home="lead"]');
    const depthEl = pageContentEl.querySelector('[data-home="depth-val"]');
    if (leadEl) {
      leadEl.innerHTML = annotateDigDeeperHtml(escapeHtml(HOME_LEADS[lvl] || HOME_LEADS.hs), new Set());
    }
    if (depthEl) depthEl.textContent = `${levelDisplayName(lvl)} (Switch Anytime)`;
  };
}

// ============================================================================
// Helper: Build Level Beats from FOUNDATION_LEVELS[slug] with PhD Fallback
// ============================================================================

function buildNarrativeLevelContent(slug, level, phdFallbackFn, phdDrawerInnerHtml) {
  const lvEntry = FOUNDATION_LEVELS[slug];
  if (level === 'phd' || !lvEntry || !lvEntry[level]?.beats?.length) {
    return phdFallbackFn();
  }

  const pack = lvEntry[level];
  return {
    leadHtml: `<p class="chapter-lead">${formatRichInline(pack.subtitle || '')}</p>`,
    bridgeInHtml: lvEntry.narrativeBridgeIn
      ? `<div class="narrative-bridge"><strong>Story So Far</strong>${formatRichInline(lvEntry.narrativeBridgeIn)}</div>`
      : '',
    takeawaysHtml: renderKeyTakeawaysHtml(
      pack.keyTakeaways,
      level === 'eli5' ? 'Big Ideas in Plain English' : 'Key Concepts to Remember'
    ),
    beats: pack.beats.map((b, idx) => ({
      visualId: b.visualId,
      trickSync: b.trickSync,
      kicker:
        b.trickSync >= 1 && b.trickSync <= 9
          ? `Trick ${b.trickSync} of 9`
          : `Beat ${String(idx + 1).padStart(2, '0')}`,
      title: b.title,
      bodyHtml: renderParagraphsHtml(b.paragraphs),
    })),
    bridgeOutHtml: lvEntry.narrativeBridgeOut
      ? `<div class="narrative-bridge bridge-out"><strong>Next Chapter</strong>${formatRichInline(lvEntry.narrativeBridgeOut)}</div>`
      : '',
    phdDrawerHtml: phdDrawerInnerHtml
      ? `<details class="editorial-details phd-drawer">
           <summary>Deep Reference Tables &amp; Primary Citations (PhD)</summary>
           <div class="editorial-details-body">${phdDrawerInnerHtml}</div>
         </details>`
      : '',
  };
}

// ============================================================================
// Part I Foundations Renderers (Ch. 1–9) — Full Scrollytelling
// ============================================================================

function renderFoundationCellCycle() {
  const ch = FOUNDATION_CHAPTERS[0];
  document.title = `${ch.num}: ${ch.shortTitle} — Oncology Engineering Atlas`;
  setBreadcrumb(`${ACT_LABELS[ch.slug]} · ${ch.num} — ${ch.shortTitle}`);

  const lineagesTableHtml = `
    <div class="table-scroll">
      <table class="editorial-table">
        <thead>
          <tr><th>Tumor Class</th><th>Share</th><th>Tissue Origin &amp; Biology</th><th>Signature Drivers</th></tr>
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
  `;

  const gasBrakeHtml = `
    <div class="two-col-grid">
      <div class="info-panel">
        <span class="badge badge-gas_pedal" style="margin-bottom:8px;">Oncogenes · Many Parallel Growth Accelerators</span>
        <h3>Gain-of-Function Signaling Hubs</h3>
        <p>Inside a cell running ~10,000 proteins across parallel signaling circuits, a point mutation, amplification, or gene fusion can lock one growth-signaling node permanently <strong>ON</strong> (such as <code>KRAS</code>, <code>EGFR</code>, <code>BRAF</code>, <code>FGFR3</code>, <code>CTNNB1</code>, or <code>MYC</code>). Because one hyperactive allele overrides normal restraint in its pathway, mutating <strong>a single copy</strong> drives proliferation.</p>
        <p><strong>Drug-engineering implication:</strong> Directly inhibiting, clamping, or degrading the overactive protein shuts off that oncogenic highway—though parallel circuits can still mediate bypass escape.</p>
      </div>
      <div class="info-panel">
        <span class="badge badge-brake" style="margin-bottom:8px;">Tumor Suppressors · Layered Safety Checkpoints</span>
        <h3>Loss-of-Function Restraint Gates</h3>
        <p>Mutations truncate, delete, or unfold protective checkpoint and DNA-repair proteins across multiple redundant systems (<code>TP53</code>, <code>RB1</code>, <code>APC</code>, <code>PTEN</code>, <code>SMAD4</code>, <code>BRCA1/2</code>, <code>STK11</code>). Typically a cell must lose <strong>both copies</strong> (Knudson’s two-hit hypothesis) before a given checkpoint fails completely.</p>
        <p><strong>Why lost suppressors are hard to drug:</strong> If a tumor-suppressor gene is deleted from the DNA, a small molecule cannot weld a missing protein back into existence—forcing either <strong>downstream pathway blockade</strong> or <strong>synthetic lethality</strong>.</p>
      </div>
    </div>
  `;

  const truncalMetHtml = `
    <div class="two-col-grid">
      <div class="info-panel">
        <h3>Truncal vs. Branch Clonal Architecture</h3>
        <p>A <strong>truncal mutation</strong> is the founding genetic break present in <strong>100% of cancer cells</strong> across both primary and metastatic sites (such as <code>APC</code> loss in ~80% of colorectal cancers or <code>KRAS</code> in ~90% of pancreatic ductal adenocarcinomas).</p>
        <p>Later <strong>branch mutations</strong> arise in subclones during tumor evolution. Targeting a branch mutation shrinks only that subclone, whereas targeting truncal dependencies hits the entire tumor tree.</p>
      </div>
      <div class="info-panel">
        <h3>Localized Primary vs. Metastatic Cascade</h3>
        <p><strong>Localized disease</strong> remains confined within its organ of origin, where surgery or radiation can be curative. <strong>Metastatic (Stage IV)</strong> cancer occurs when malignant cells secrete extracellular proteases (<code>MMP-2/9/14</code>, <code>uPA</code>), breach basement membranes, survive shear stress in blood or lymphatics, and colonize distant organs—requiring systemic therapy.</p>
      </div>
    </div>
  `;

  const signalingAtlasBeatByLevel = {
    eli5: {
      visualId: 'signaling-highway-atlas',
      kicker: 'Beat 02 · Interactive Map',
      title: 'Untangling 6 Parallel Cell Highways Through Time (Without Spaghetti)',
      bodyHtml: `<div class="prose">
        <p>Textbook cell diagrams often dump forty overlapping arrows onto one frozen page—leaving readers lost—while oversimplified cartoons pretend a single protein runs the cell. Neither picture tells the truth.</p>
        <p>Use the live <strong>6-Highway Signaling Atlas</strong> on the right to watch real multi-pathway biology unfold step-by-step from the outer membrane (<code>t=0</code>) through the cytoplasm (<code>t=2–3</code>) into the nucleus (<code>t=4–5</code>). Click <strong>Solo</strong> on any highway to isolate it, toggle <strong>Cross-Talk Arrows</strong> to watch signals jump between <code>MAPK</code>, <code>PI3K</code>, <code>WNT</code>, <code>Hippo</code>, and checkpoints, or inject a live mutation like <code>Mutate KRAS</code> or <code>Block BRAF in CRC</code> to see why tumors rewire around single drugs.</p>
      </div>`,
    },
    hs: {
      visualId: 'signaling-highway-atlas',
      kicker: 'Beat 02 · Systems Biology',
      title: 'Six Parallel Signaling Highways, Cross-Talk Feedback & Human Protein Families',
      bodyHtml: `<div class="prose">
        <p>Inside any human cell, roughly 58 surface receptor tyrosine kinases, 3 <code>RAS</code> paralogs, 4 Class-I <code>PI3K</code> catalytic subunits, developmental <code>WNT</code>/<code>Hippo</code>/<code>TGF-β</code> circuits, layered checkpoints, and metabolic sensors all fire simultaneously—with real biochemical cross-talk connecting them.</p>
        <p>Step through the <strong>Time-Unfolded Signaling Atlas</strong> on the right (<code>t=0→5</code>) to watch phosphorylation, <code>GTP</code>, <code>PIP3</code>, and ubiquitin pulses propagate in real time. Toggle <strong>Cross-Talk Arrows</strong> to see why blocking <code>BRAF</code> in colorectal cancer unleashes an <code>EGFR</code> rebound or why blocking <code>PI3Kα</code> triggers <code>S6K1→IRS1</code> insulin feedback, and click any node to inspect its full human protein family tree.</p>
      </div>`,
    },
    phd: {
      visualId: 'signaling-highway-atlas',
      kicker: 'Section 1.2 · PhD',
      title: 'Time-Unfolded Multi-Pathway Signaling, Feedback Loops & Paralog Architecture',
      bodyHtml: `<div class="prose">
        <p>Static pathway diagrams obscure two defining realities of oncology pharmacology: <strong>paralog redundancy</strong> (e.g., <code>ERBB1–4</code>, <code>FGFR1–4</code>, <code>KRAS/NRAS/HRAS</code>, <code>ARAF/BRAF/CRAF</code>, <code>p110α/β/γ/δ</code>) and <strong>dynamic negative-feedback relief</strong> (such as <code>ERK/SPRY ⊣ EGFR</code> in <code>BRAF V600E</code> colorectal cancer and <code>S6K1 ⊣ IRS1</code> under <code>PI3Kα</code> inhibition).</p>
        <p>Use the time-unfolded 6-highway simulator on the right to isolate individual signaling axes, reveal animated cross-talk edges, inject canonical clinical perturbations, and inspect human paralog family trees linked directly to Part II driver monographs.</p>
      </div>`,
    },
  };

  const phdContent = () => ({
    leadHtml: `<p class="chapter-lead">${escapeHtml(ch.lead)}</p>`,
    beats: [
      {
        visualId: 'tumor-types-visual',
        kicker: 'Section 1.1 · PhD',
        title: 'The ~20,000-Gene Cell, Major Tumor Lineages, Truncal Clones & Metastasis',
        bodyHtml: lineagesTableHtml + truncalMetHtml,
      },
      signalingAtlasBeatByLevel.phd,
      {
        visualId: 'cell-cycle-sim',
        kicker: 'Section 1.3 · PhD',
        title: 'Cell-Cycle Checkpoints: Growth Accelerators vs. Layered Safety Brakes',
        bodyHtml:
          `<div class="prose"><p>Proliferation is policed by multiple parallel checkpoint circuits—including the <code>G1/S</code> restriction point (<code>CDK4/6–Cyclin D → RB1 → E2F</code>), the <code>p14ARF → MDM2 → p53 → p21</code> stress-surveillance hub, and the backup <code>ATR → CHK1 → WEE1</code> G2/M gate. Use the live simulator on the right to perturb <code>KRAS</code>, <code>TP53</code>, or <code>RB1</code> and test targeted rescue.</p></div>` +
          gasBrakeHtml,
      },
      {
        visualId: 'synth-lethality-sim',
        kicker: 'Section 1.4 · PhD',
        title: 'Drugging Deleted Tumor Suppressors via Synthetic Lethality',
        bodyHtml: `<div class="prose"><p>When a tumor suppressor is deleted rather than mutated into a druggable pocket, engineers exploit <strong>synthetic lethality</strong>—knocking out the single remaining redundant survival bridge that healthy cells do not exclusively depend on. Clinical proof includes <strong>PARP inhibitors</strong> in <code>BRCA1/2</code>-deficient homologous-recombination-defective tumors and <strong>MTA-cooperative PRMT5 inhibitors</strong> in <code>MTAP</code>-co-deleted tumors.</p></div>`,
      },
    ],
  });

  mountScrollyPage({
    chNum: 1,
    kickerHtml: `ACT I · ${ch.num.toUpperCase()}`,
    titleHtml: `<h1 class="chapter-title">${escapeHtml(ch.title)}</h1>`,
    visualSpecs: [
      { id: 'tumor-types-visual', tabLabel: 'Whole-Cell & Lineages', mount: mountTumorTypesVisual },
      { id: 'signaling-highway-atlas', tabLabel: '6 Signaling Highways', mount: mountSignalingHighwayAtlas },
      { id: 'cell-cycle-sim', tabLabel: 'Cell-Cycle Sim', mount: mountCellCycleSimulator },
      { id: 'synth-lethality-sim', tabLabel: 'Synthetic Lethality', mount: mountSyntheticLethalityWidget },
    ],
    getLevelContent: (level) => {
      const content = buildNarrativeLevelContent('cell-cycle', level, phdContent, lineagesTableHtml + gasBrakeHtml + truncalMetHtml);
      if (level !== 'phd' && Array.isArray(content.beats) && !content.beats.some((b) => b.visualId === 'signaling-highway-atlas')) {
        const extra = signalingAtlasBeatByLevel[level] || signalingAtlasBeatByLevel.hs;
        const updatedBeats = [
          content.beats[0],
          extra,
          ...content.beats.slice(1).map((b, i) => ({
            ...b,
            kicker: `Beat ${String(i + 3).padStart(2, '0')}`,
          })),
        ];
        return { ...content, beats: updatedBeats };
      }
      return content;
    },
  });
}

function renderFoundationImmuneEscape() {
  const ch = FOUNDATION_CHAPTERS[1];
  document.title = `${ch.num}: ${ch.shortTitle} — Oncology Engineering Atlas`;
  setBreadcrumb(`${ACT_LABELS[ch.slug]} · ${ch.num} — ${ch.shortTitle}`);

  const driversByTrick = new Map();
  for (const d of ALL_DRIVERS) {
    for (const tr of d.immuneEscapeTricks ?? []) {
      const tid = Number(tr.trickId);
      if (!driversByTrick.has(tid)) driversByTrick.set(tid, []);
      driversByTrick.get(tid).push(d);
    }
  }

  const phdTrickListHtml = `
    <div class="trick-list">
      ${IMMUNE_ESCAPE_TRICKS.map((tr) => {
        const linked = (driversByTrick.get(tr.trickId) ?? []).slice(0, 6);
        return `
        <article class="trick-item">
          <div class="trick-num">${tr.trickId}</div>
          <div>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:5px;">
              <strong style="font-family:var(--font-serif);font-size:1.06rem;">${escapeHtml(tr.name)}</strong>
              <span class="badge">${escapeHtml(tr.layer)}</span>
            </div>
            <p style="margin:0 0 6px;font-size:0.86rem;color:var(--ink);">${escapeHtml(tr.plainEnglish)}</p>
            <p style="margin:0 0 6px;font-size:0.82rem;color:var(--ink-secondary);"><strong>2026 Clinical Reality:</strong> ${escapeHtml(tr.clinicalReality)}</p>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
              <span class="badge badge-rx">Counter: ${escapeHtml(tr.counterModality)}</span>
              ${linked.map((d) => `<a href="#driver/${d.id}" class="badge badge-mut" style="text-decoration:none;">${escapeHtml(d.symbol)} ↗</a>`).join('')}
            </div>
          </div>
        </article>`;
      }).join('')}
    </div>
  `;

  const phdContent = () => ({
    leadHtml: `<p class="chapter-lead">${escapeHtml(ch.lead)}</p>`,
    beats: [
      {
        visualId: 'immune-cast-cycle',
        trickSync: 0,
        kicker: 'Overview · PhD',
        title: 'The 10-Lineage Immune Ecosystem & 7-Step Cancer-Immunity Cycle',
        bodyHtml: `<div class="prose"><p>Anti-tumor immunity is never a one-on-one duel between a lone T-cell and a tumor cell. It is a multi-organ relay spanning <strong>10 distinct immune and stromal lineages</strong> (<code>cDC1</code> dendritic cells, <code>CD8+</code> cytotoxic T-cells, <code>CD4+ Th1</code> helpers, <code>FOXP3+</code> Tregs, <code>NK</code> cells, <code>M1/M2</code> macrophages, <code>MDSCs</code>, <code>B/plasma</code> cells, <code>CAFs</code>, and tumor endothelium) executing the 7-step Chen–Mellman Cancer-Immunity Cycle. Inspect the full ecosystem on the right, then scroll into <strong>Tricks 1–9</strong> below to watch tumors sabotage each layer inside the live TME battlefield.</p></div>`,
      },
      ...IMMUNE_ESCAPE_TRICKS.map((tr) => {
        const linked = (driversByTrick.get(tr.trickId) ?? []).slice(0, 6);
        return {
          visualId: 'immune-tme-sim',
          trickSync: tr.trickId,
          kicker: `Trick ${tr.trickId} · ${tr.layer}`,
          title: tr.name,
          bodyHtml: `
            <div class="prose">
              <p>${escapeHtml(tr.plainEnglish)}</p>
              <p><strong>2026 Clinical Reality:</strong> ${escapeHtml(tr.clinicalReality)}</p>
            </div>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:8px;">
              <span class="badge badge-rx">Counter: ${escapeHtml(tr.counterModality)}</span>
              ${linked.map((d) => `<a href="#driver/${d.id}" class="badge badge-mut" style="text-decoration:none;">${escapeHtml(d.symbol)} ↗</a>`).join('')}
            </div>
          `,
        };
      }),
    ],
  });

  mountScrollyPage({
    chNum: 2,
    compactBeats: true,
    kickerHtml: `ACT I · ${ch.num.toUpperCase()}`,
    titleHtml: `<h1 class="chapter-title">${escapeHtml(ch.title)}</h1>`,
    visualSpecs: [
      {
        id: 'immune-cast-cycle',
        tabLabel: '10-Cell Immunity Cycle',
        mount: mountImmuneCastCycle,
      },
      {
        id: 'immune-tme-sim',
        tabLabel: '9 Escape Tricks (TME)',
        mount: mountImmuneTmeSimulator,
      },
    ],
    getLevelContent: (level) => {
      const content = buildNarrativeLevelContent('immune-escape', level, phdContent, phdTrickListHtml);
      if (level !== 'phd' && Array.isArray(content.beats) && content.beats.length) {
        const updatedBeats = content.beats.map((b, idx) =>
          idx === 0 || b.trickSync === 0 ? { ...b, visualId: 'immune-cast-cycle' } : b
        );
        return { ...content, beats: updatedBeats };
      }
      return content;
    },
    onBeatActive: (beatMeta, handlesMap) => {
      const tmeHandle = handlesMap.get('immune-tme-sim');
      if (tmeHandle?.focusTrickFromScroll && beatMeta.trickSync !== undefined && beatMeta.trickSync > 0) {
        tmeHandle.focusTrickFromScroll(beatMeta.trickSync);
      }
    },
  });
}

function renderFoundationScaleModalities() {
  const ch = FOUNDATION_CHAPTERS[2];
  document.title = `${ch.num}: ${ch.shortTitle} — Oncology Engineering Atlas`;
  setBreadcrumb(`${ACT_LABELS[ch.slug]} · ${ch.num} — ${ch.shortTitle}`);

  const modalitiesTableHtml = `
    <div class="table-scroll">
      <table class="editorial-table">
        <thead>
          <tr><th>Modality &amp; Scale</th><th>Compartment</th><th>Core Strengths</th><th>Fatal Weakness / Trade-Off</th><th>Flagship Examples</th></tr>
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

  const phdContent = () => ({
    leadHtml: `<p class="chapter-lead">${escapeHtml(ch.lead)}</p>`,
    beats: [
      {
        visualId: 'scale-explorer',
        kicker: 'Section 3.1 · PhD',
        title: 'Relative Physical Scale: From 0.5 nm Oral Pills to 15,000 nm Cancer Cells',
        bodyHtml: `<div class="prose"><p>Biophysical accessibility is dictated by the <strong>4.5 nm hydrophobic lipid bilayer</strong> and the <strong>60 kDa renal glomerular filtration cutoff</strong>. Sub-nanometer small molecules (~0.8–1.2 nm) and engineered stapled peptides (~2.5–3.2 nm) cross membranes to reach cytoplasmic and nuclear drivers (<code>KRAS</code>, <code>TP53</code>, <code>CTNNB1</code>), whereas ~15 nm monoclonal antibodies (~150 kDa) operate strictly outside the cell door unless internalized as an ADC.</p></div>`,
      },
      {
        visualId: 'modalities-studio',
        kicker: 'Section 3.2 · PhD',
        title: 'Engineering Comparison of All 10 Modern Drug Modalities',
        bodyHtml: modalitiesTableHtml,
      },
    ],
  });

  mountScrollyPage({
    chNum: 3,
    kickerHtml: `ACT II · ${ch.num.toUpperCase()}`,
    titleHtml: `<h1 class="chapter-title">${escapeHtml(ch.title)}</h1>`,
    visualSpecs: [
      { id: 'scale-explorer', tabLabel: '1. Physical Scale', mount: mountScaleExplorer },
      { id: 'modalities-studio', tabLabel: '2. 10 Modalities', mount: mountModalitiesStudio },
    ],
    getLevelContent: (level) => buildNarrativeLevelContent('scale-modalities', level, phdContent, modalitiesTableHtml),
  });
}

// ============================================================================
// Rich Monograph Scrollytelling Renderer for Chapters 4, 5, 6, 7, 8
// ============================================================================

function renderRichFoundationChapter(chMeta, chapterData, interactiveSpecs, extraOpts = {}) {
  const chNum = chMeta.number;
  document.title = `${chMeta.num}: ${chMeta.shortTitle} — Oncology Engineering Atlas`;
  setBreadcrumb(`${ACT_LABELS[chMeta.slug] || 'Part I'} · ${chMeta.num} — ${chMeta.shortTitle}`);

  const sections = Array.isArray(chapterData?.sections) ? chapterData.sections : [];
  const takeaways = Array.isArray(chapterData?.keyTakeaways) ? chapterData.keyTakeaways : [];
  const references = Array.isArray(chapterData?.references) ? chapterData.references : [];

  const specByAlias = new Map();
  for (const spec of interactiveSpecs) {
    for (const alias of [spec.id, ...(spec.aliases || [])]) {
      specByAlias.set(String(alias).toLowerCase(), spec.id);
    }
  }

  function mapSectionToVisualId(sec, idx) {
    const raw =
      sec.interactiveId ||
      sec.widgetId ||
      sec.figureId ||
      sec.mountKey ||
      (typeof sec.interactive === 'string' ? sec.interactive : sec.interactive?.id);
    if (raw) {
      const norm = String(raw).toLowerCase().trim();
      if (specByAlias.has(norm)) return specByAlias.get(norm);
      for (const spec of interactiveSpecs) {
        if ((spec.aliases || []).some((a) => norm.includes(a) || a.includes(norm))) return spec.id;
      }
    }
    const bucket = Math.min(interactiveSpecs.length - 1, Math.floor((idx * interactiveSpecs.length) / Math.max(1, sections.length)));
    return interactiveSpecs[bucket]?.id || interactiveSpecs[0]?.id;
  }

  const referencesHtml = references.length
    ? `<h3 class="subsection-heading" style="margin-top:20px;">Verified Primary References (${references.length})</h3>
       <ol class="ref-list">${references.map(renderReferenceItemHtml).join('')}</ol>`
    : '';

  const allPhdTablesHtml = sections
    .flatMap((s) => [s.table, ...(s.tables || []), ...(s.subsections || []).map((sub) => sub.table)])
    .filter(Boolean)
    .map(renderTableHtml)
    .join('');

  const phdDrawerInner = `${allPhdTablesHtml}${referencesHtml}`;

  const phdContent = () => ({
    leadHtml: `<p class="chapter-lead">${formatRichInline(chapterData?.subtitle || chMeta.lead)}</p>`,
    takeawaysHtml: renderKeyTakeawaysHtml(takeaways, 'Key Engineering Takeaways (PhD)'),
    beats: sections.map((sec, idx) => ({
      visualId: mapSectionToVisualId(sec, idx),
      kicker: `Section ${chNum}.${idx + 1} · PhD`,
      title: sec.heading || sec.title || `Section ${chNum}.${idx + 1}`,
      bodyHtml:
        renderRichSectionBodyHtml(sec) + (idx === sections.length - 1 && referencesHtml ? referencesHtml : ''),
    })),
  });

  const subheadHtml = `
    <div class="chapter-meta-row" style="margin-top:0;">
      ${chapterData?.readingTime ? `<span class="badge">Reading time · ${escapeHtml(chapterData.readingTime)}</span>` : ''}
      <span class="badge badge-rx">${interactiveSpecs.length} Sticky Interactive Labs</span>
      ${references.length ? `<span class="badge badge-wt">${references.length} Verified References</span>` : ''}
    </div>
  `;

  mountScrollyPage({
    chNum,
    kickerHtml: `${(ACT_LABELS[chMeta.slug] || 'PART I').toUpperCase()} · ${escapeHtml(chMeta.num.toUpperCase())}`,
    titleHtml: `<h1 class="chapter-title">${formatRichInline(chapterData?.title || chMeta.title)}</h1>`,
    subheadHtml,
    visualSpecs: interactiveSpecs,
    getLevelContent: (level) => {
      const content = buildNarrativeLevelContent(chMeta.slug, level, phdContent, phdDrawerInner);
      let beats = Array.isArray(content.beats) ? [...content.beats] : [];
      if (extraOpts.prependBeatByLevel) {
        const pre = extraOpts.prependBeatByLevel[level] || extraOpts.prependBeatByLevel.hs;
        if (pre && !beats.some((b) => b.visualId === pre.visualId)) {
          beats = [pre, ...beats];
        }
      }
      if (extraOpts.appendBeatByLevel) {
        const app = extraOpts.appendBeatByLevel[level] || extraOpts.appendBeatByLevel.hs;
        if (app && !beats.some((b) => b.visualId === app.visualId)) {
          beats = [...beats, app];
        }
      }
      return { ...content, beats };
    },
  });
}

function renderFoundationDiscoveryAntibodies() {
  const chMeta = ALL_FOUNDATIONS.find((c) => c.slug === 'discovery-antibodies');
  renderRichFoundationChapter(
    chMeta,
    CH_DISCOVERY_ANTIBODIES,
    [
      {
        id: 'proteome-druggability-map',
        tabLabel: '~20k Proteome Map',
        aliases: ['proteome', 'proteome-map', 'proteome_druggability', 'mountproteomedruggabilitymap'],
        figureLabel: 'FIGURE 4.1 · HUMAN PROTEOME STRUCTURAL FAMILIES & MODALITY REACH',
        title: 'The ~20,000-Gene Human Proteome: Which Discovery Engines & Modalities Reach Each Family',
        badge: 'Proteome Landscape',
        mount: mountProteomeDruggabilityMap,
      },
      {
        id: 'hit-discovery-lab',
        tabLabel: 'Hit Discovery',
        aliases: ['hit-discovery', 'hit_discovery', 'mounthitdiscoverylab', 'del', 'fbdd', 'abpp'],
        figureLabel: 'FIGURE 4.2 · SMALL-MOLECULE HIT DISCOVERY ENGINES',
        title: 'DNA-Encoded Libraries, Fragment Linking, isoTOP-ABPP & Ultra-Large Docking',
        badge: '4-Engine Discovery Lab',
        mount: mountHitDiscoveryLab,
      },
      {
        id: 'antibody-discovery-lab',
        tabLabel: 'Antibody Lab',
        aliases: ['antibody-discovery', 'antibody_discovery', 'mountantibodydiscoverylab', 'vhh', 'developability', 'display'],
        figureLabel: 'FIGURE 4.3 · ANTIBODY DISCOVERY & DEVELOPABILITY WORKBENCH',
        title: 'Transgenic Mice, Phage/Yeast FACS, Camelid VHH & 5-Axis Developability Gauntlet',
        badge: 'Biologic Discovery Lab',
        mount: mountAntibodyDiscoveryLab,
      },
      {
        id: 'fc-bispecific-lab',
        tabLabel: 'Bispecific & Fc',
        aliases: ['fc-bispecific', 'fc_bispecific', 'mountfcbispecificlab', 'kih', 'crossmab', 'duobody', 'fcrn', 'sweeping'],
        figureLabel: 'FIGURE 4.4 · BISPECIFIC ASSEMBLY & Fc / FcRn ENGINEERING STUDIO',
        title: 'Chain-Pairing (KiH/CrossMab/DuoBody), Fc Effector Tuning & pH-Dependent Sweeping',
        badge: 'Bispecific & Fc Studio',
        mount: mountFcBispecificLab,
      },
    ],
    {
      prependBeatByLevel: {
        eli5: {
          visualId: 'proteome-druggability-map',
          kicker: 'Overview · Proteome Map',
          title: 'Mapping All ~20,000 Human Proteins Before Picking a Drug Tool',
          bodyHtml: `<div class="prose">
            <p>Before chemists screen a single library or grow an antibody, they ask a bigger question: <strong>what shape and neighborhood does this protein live in among all ~20,000 human proteins?</strong></p>
            <p>Explore the proportional <strong>Human Proteome Map</strong> on the right. Roughly <strong>518 kinases</strong> and <strong>800 GPCRs</strong> have deep built-in pockets that oral pills love, ~<strong>5,500 surface proteins</strong> sit outside where antibodies and ADCs can grab them, while ~<strong>1,600 transcription factors</strong> and ~<strong>150 small GTPases</strong> have smooth or floppy surfaces that pushed scientists to invent covalent screens, molecular glues, and stapled peptides.</p>
          </div>`,
        },
        hs: {
          visualId: 'proteome-druggability-map',
          kicker: 'Overview · Proteome Map',
          title: 'The ~20,000-Gene Human Proteome & Modality-to-Family Reach Matrix',
          bodyHtml: `<div class="prose">
            <p>Drug discovery starts by classifying a target inside the full human proteome: ~518 protein kinases, ~800 GPCRs, ~1,600 transcription factors, 48 nuclear hormone receptors, ~150+ RAS-superfamily GTPases, ~600 E3 ligases, ~600 proteases, ~5,500 surfaceome proteins, and ~10,000+ structural/metabolic enzymes.</p>
            <p>Filter by modality on the right (<code>Small Molecule</code>, <code>Covalent/ABPP</code>, <code>mAb/ADC/TCE</code>, <code>PROTAC/Glue</code>, <code>Helicon/Macrocycle</code>) to see which protein families each discovery engine can actually reach—and why historically "undruggable" families drove the invention of DELs, fragment linking, and chemoproteomics.</p>
          </div>`,
        },
        phd: {
          visualId: 'proteome-druggability-map',
          kicker: 'Section 4.0 · PhD',
          title: 'Structural Taxonomy of the ~20,000-Protein Human Proteome & Tractability Boundaries',
          bodyHtml: `<div class="prose">
            <p>Classical small-molecule tractability concentrates heavily in deep, ligand-evolved catalytic or allosteric cavities (~518 kinases [Manning 2002], ~800 GPCRs, 48 nuclear receptors, and select proteases/metabolic enzymes), leaving flat protein-protein interfaces, ~1,600 transcription factors [Lambert 2018], and ~150+ picomolar-GTP small GTPases largely refractory to occupancy-driven inhibitors.</p>
            <p>Use the interactive <strong>Proteome Druggability Map</strong> on the right to cross-filter structural families against hit-finding engines (<code>HTS</code>, <code>DEL</code>, <code>FBDD</code>, <code>isoTOP-ABPP</code>, phage/yeast display) and therapeutic modalities before diving into each discovery platform below.</p>
          </div>`,
        },
      },
    }
  );
}

function renderFoundationDrugEngineering() {
  const chMeta = ALL_FOUNDATIONS.find((c) => c.slug === 'drug-engineering');
  renderRichFoundationChapter(chMeta, CH_DRUG_ENGINEERING, [
    {
      id: 'oral-adme-lab',
      tabLabel: 'Oral ADME',
      aliases: ['oral_adme', 'oral-adme', 'mountoraladmelab', 'adme', 'pill', 'oral'],
      figureLabel: 'FIGURE 5.1 · ORAL DELIVERY, FIRST-PASS METABOLISM & ROUTE PHYSICS',
      title: 'Oral Pill Journey, Route-of-Administration & ADME Simulator',
      badge: 'Interactive ADME Lab',
      mount: mountOralAdmeLab,
    },
    {
      id: 'helicon-lab',
      tabLabel: 'Helicon SAR',
      aliases: ['helicon', 'helicon_lab', 'mountheliconlab', 'stapled', 'peptide', 'rapid'],
      figureLabel: 'FIGURE 5.2 · HELICON STAPLING & MULTI-PARAMETER SAR LAB',
      title: 'Hydrocarbon Stapling, Display Screening & Cytosolic Escape Optimization',
      badge: '5-Axis SAR Lab',
      mount: mountHeliconLab,
    },
    {
      id: 'synbio-lab',
      tabLabel: 'SynBio & AI',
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
  renderRichFoundationChapter(
    chMeta,
    CH_NEXTGEN_MODALITIES,
    [
      {
        id: 'cart-workbench',
        tabLabel: 'CAR-T Workbench',
        aliases: ['cart', 'car-t', 'car_t', 'cart_workbench', 'mountcartworkbench', 'armored-cart', 'tmod'],
        figureLabel: 'FIGURE 6.1 · ARMORED & LOGIC-GATED CAR-T WORKBENCH',
        title: '2nd-Gen vs. Armored TRUCK, SynNotch AND-Gate, Tmod NOT-Gate & In Vivo CAR-T',
        badge: 'Cell-Engineering Lab',
        mount: mountCarTWorkbench,
      },
      {
        id: 'tce-lab',
        tabLabel: 'TCE & ImmTAC',
        aliases: ['tce', 'tce_lab', 'tce-engineering', 'mounttceengineeringlab', 'immtac', 'tractr'],
        figureLabel: 'FIGURE 6.2 · T-CELL ENGAGER & ImmTAC ARCHITECTURE LAB',
        title: 'Classic BiTE vs. Protease-Masked TRACTr, CD28 Signal-2 & Soluble pMHC ImmTAC',
        badge: 'Bispecific & pMHC Lab',
        mount: mountTceEngineeringLab,
      },
      {
        id: 'frontier-studio',
        tabLabel: 'Frontier Studio',
        aliases: ['frontier', 'frontier_studio', 'frontier-modalities', 'mountfrontiermodalitiesstudio', 'lytac', 'lnp', 'virus', 'radiopharma'],
        figureLabel: 'FIGURE 6.3 · FRONTIER MODALITIES ANIMATION STUDIO',
        title: 'LYTACs, SORT LNPs, Oncolytic Viruses, Dual-Payload ADCs, Epigenetics & α-Therapy',
        badge: '6-Modality Studio',
        mount: mountFrontierModalitiesStudio,
      },
      {
        id: 'cellular-disposal-lab',
        tabLabel: 'Cell Disposal Lab',
        aliases: ['disposal', 'cellular-disposal', 'proteasome-lysosome', 'mountcellulardisposallab'],
        figureLabel: 'FIGURE 6.4 · CELLULAR PROTEIN-DISPOSAL ENGINES & THERAPEUTIC HIJACKING',
        title: '26S Proteasome (UPS) vs. Endosome–Lysosome vs. Autophagosome',
        badge: '3-Machine Disposal Lab',
        mount: mountCellularDisposalLab,
      },
    ],
    {
      appendBeatByLevel: {
        eli5: {
          visualId: 'cellular-disposal-lab',
          kicker: 'Systems Deep-Dive · Recycling',
          title: 'How Cells Recycle Old Proteins—and How Degraders & ADCs Hijack All Three Machines',
          bodyHtml: `<div class="prose">
            <p>Every healthy cell already runs <strong>three separate protein-recycling machines</strong> in parallel: the <strong>26S proteasome</strong> (a barrel shredder guided by ~600 E3 ligase taggers inside the cell), the <strong>endosome–lysosome</strong> (an acid digestion bubble for surface and outside proteins), and the <strong>autophagosome</strong> (a bulk recycler that swallows damaged parts and feeds starved cancer cells).</p>
            <p>Toggle between <strong>Native Physiology</strong> and <strong>Therapeutic Hijacking</strong> on the right to watch how oral <code>PROTAC</code>s and molecular glues redirect E3 ligases into the proteasome, how <code>LYTAC</code>s and cleavable <code>ADC</code>s use the acidic lysosome, and how <code>KRAS</code>/<code>STK11</code> tumors lean on autophagy to survive metabolic stress.</p>
          </div>`,
        },
        hs: {
          visualId: 'cellular-disposal-lab',
          kicker: 'Systems Deep-Dive · Proteostasis',
          title: 'The Three Cellular Protein-Disposal Engines: Proteasome, Lysosome & Autophagy',
          bodyHtml: `<div class="prose">
            <p>Modern targeted protein degradation and ADC linkers do not invent new demolition chemistry—they co-opt the cell’s three native proteostasis machines: the <strong>ubiquitin–proteasome system (UPS)</strong> driven by ~600 E3 ligases (<code>MDM2</code>, <code>KEAP1</code>, <code>SCF-βTrCP</code>, <code>CRBN</code>, <code>VHL</code>), the <strong>endosomal–lysosomal pathway</strong> (<code>CI-M6PR</code>, <code>ASGPR</code>, cathepsin cleavage), and <strong>macroautophagy</strong>.</p>
            <p>Use the side-by-side animated cross-section on the right to compare native recycling against therapeutic hijacking across <code>PROTAC</code>s/glues, <code>LYTAC</code>s/<code>AbTAC</code>s/<code>ADC</code>s, and autophagy-dependent <code>KRAS</code>/<code>STK11</code> tumors.</p>
          </div>`,
        },
        phd: {
          visualId: 'cellular-disposal-lab',
          kicker: 'Section 6.5 · PhD',
          title: 'Native Proteostasis Architecture: UPS, Endolysosomal Trafficking & Autophagy Co-Option',
          bodyHtml: `<div class="prose">
            <p>Selecting an event-driven modality requires matching target topology to the cell’s three orthogonal clearance machineries: cytosolic/nuclear targets accessible to ~600 E3 ubiquitin ligases feed the <strong>26S proteasome</strong> (co-opted by heterobifunctional <code>PROTAC</code>s and molecular glues via <code>CRBN</code>/<code>VHL</code>); transmembrane and secreted targets (~40% of the proteome) traffic through <strong>endosome–lysosome</strong> shuttlers (<code>CI-M6PR</code>, <code>ASGPR</code>, <code>RNF43</code>, co-opted by <code>LYTAC</code>s, <code>AbTAC</code>s, and cathepsin-cleavable <code>ADC</code>s); and bulk organelle/nutrient turnover runs through <strong>autophagosome–lysosome fusion</strong> (a key survival escape in <code>KRAS</code>-driven and <code>STK11</code>-deficient tumors).</p>
          </div>`,
        },
      },
    }
  );
}

function renderFoundationTranslationCmc() {
  const chMeta = ALL_FOUNDATIONS.find((c) => c.slug === 'translation-cmc');
  renderRichFoundationChapter(chMeta, CH_TRANSLATION_CMC, [
    {
      id: 'translational-gauntlet-lab',
      tabLabel: 'Mouse → Human',
      aliases: ['translational-gauntlet', 'translational_gauntlet', 'mounttranslationalgauntletlab', 'mouse', 'mabel', 'pdx', 'pdo'],
      figureLabel: 'FIGURE 7.1 · INTERACTIVE PRECLINICAL TRANSLATION SIMULATOR',
      title: 'Why Mouse Models Lie: 6-Stage Preclinical Gauntlet vs. Human Phase 1/2 Reality',
      badge: 'Translational Gauntlet',
      mount: mountTranslationalGauntletLab,
    },
    {
      id: 'cmc-manufacturing-lab',
      tabLabel: 'CMC Factories',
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
      id: 'pk-pd-window-sim',
      tabLabel: 'PK/PD Window',
      aliases: ['pkpd-window-sim', 'pkpd', 'pk-pd', 'pk_pd', 'pkpd_sim', 'mountpkpdwindowsim', 'window', 'pulsed'],
      figureLabel: 'FIGURE 8.1 · THERAPEUTIC WINDOW, PK/PD & PULSED-DOSING SIMULATOR',
      title: '28-Day Unbound Exposure, Tumor Burden & Friberg Marrow / GI Crypt Dynamics',
      badge: 'Live ODE Simulator',
      mount: mountPkPdWindowSim,
    },
    {
      id: 'resistance-evolution-sim',
      tabLabel: 'Clonal Resistance',
      aliases: ['resistance-sim', 'resistance', 'resistance_sim', 'clonal', 'mountresistanceevolutionsim', 'evolution', 'ctdna'],
      figureLabel: 'FIGURE 8.2 · DARWINIAN CLONAL RESISTANCE & COMBINATION SIMULATOR',
      title: 'Pre-Existing Resistant Clones, Orthogonal Combos & ctDNA-Guided Switching',
      badge: '18-Month Evolution Lab',
      mount: mountResistanceEvolutionSim,
    },
    {
      id: 'trial-architecture-guide',
      tabLabel: 'Clinical Trials',
      aliases: ['trial-architecture', 'trials', 'trial', 'trial_architecture', 'mounttrialarchitectureguide', 'optimus', 'kaplan-meier'],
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
  setBreadcrumb(`${ACT_LABELS[ch.slug]} · ${ch.num} — ${ch.shortTitle}`);

  const wallsCardsHtml = `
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
        </article>`
      ).join('')}
    </div>
  `;

  const nextGenLessonsHtml = `
    <div class="trick-list">
      ${NEXTGEN_LESSONS.map(
        (l) => `
        <article class="trick-item">
          <div class="trick-num">${l.num}</div>
          <div>
            <strong style="font-family:var(--font-serif);font-size:1.06rem;display:block;margin-bottom:4px;">${escapeHtml(l.title)}</strong>
            <p style="margin:0;font-size:0.86rem;color:var(--ink-secondary);">${escapeHtml(l.text)}</p>
          </div>
        </article>`
      ).join('')}
    </div>
  `;

  const battlefieldTableShell = `
    <div class="filter-bar">
      <button type="button" class="ctrl-btn active" data-bf-filter="all">All Trials (${INDUSTRY_BATTLEFIELD.length})</button>
      <button type="button" class="ctrl-btn" data-bf-filter="FDA Approved">FDA Approved</button>
      <button type="button" class="ctrl-btn" data-bf-filter="Active Clinical">Active Clinical</button>
      <button type="button" class="ctrl-btn" data-bf-filter="Failed / Halted">Failed / Halted</button>
    </div>
    <div class="table-scroll">
      <table class="editorial-table">
        <thead>
          <tr><th>Era</th><th>Program &amp; Strategy</th><th>Status</th><th>Clinical Outcome</th><th>Engineering Lesson</th></tr>
        </thead>
        <tbody data-pw="tbody"></tbody>
      </table>
    </div>
  `;

  const phdContent = () => ({
    leadHtml: `<p class="chapter-lead">${escapeHtml(ch.lead)}</p>`,
    beats: [
      {
        visualId: 'physics-walls-visual',
        kicker: 'Section 9.1 · PhD',
        title: 'The Four Quantitative Physics Walls',
        bodyHtml: wallsCardsHtml,
      },
      {
        visualId: 'pk-physics-widget',
        kicker: 'Section 9.2 · PhD',
        title: 'Five Iterative Drug-Engineering Lessons of Late 2026',
        bodyHtml: nextGenLessonsHtml,
      },
      {
        visualId: 'industry-timeline-visual',
        kicker: 'Section 9.3 · PhD',
        title: 'The Grand Clinical Battlefield (1992 → Dec 2026)',
        bodyHtml: battlefieldTableShell,
      },
    ],
  });

  function wireCh9BattlefieldTable(proseEl) {
    let statusFilter = 'all';
    function renderRows() {
      const tbody = proseEl.querySelector('[data-pw="tbody"]');
      if (!tbody) return;
      tbody.innerHTML = INDUSTRY_BATTLEFIELD.filter((r) => statusFilter === 'all' || r.status === statusFilter)
        .map((r) => {
          const rowHtml = `<tr>
          <td class="mono" style="font-size:0.76rem;white-space:nowrap;">${escapeHtml(r.era)}</td>
          <td><strong>${escapeHtml(r.drug)}</strong><div style="font-size:0.78rem;color:var(--ink-muted);margin-top:2px;">${escapeHtml(r.strategy)}</div></td>
          <td><span class="badge ${statusBadgeClass(r.status)}">${escapeHtml(r.status)}</span></td>
          <td style="font-size:0.82rem;">${escapeHtml(r.outcome)}</td>
          <td style="font-size:0.82rem;color:var(--ink-secondary);">${escapeHtml(r.lesson)}</td>
        </tr>`;
          return annotateDigDeeperHtml(rowHtml, new Set());
        })
        .join('');
    }
    proseEl.querySelectorAll('[data-bf-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        statusFilter = btn.dataset.bfFilter;
        proseEl.querySelectorAll('[data-bf-filter]').forEach((b) => b.classList.toggle('active', b === btn));
        renderRows();
      });
    });
    renderRows();
  }

  mountScrollyPage({
    chNum: 9,
    kickerHtml: `ACT III · ${ch.num.toUpperCase()}`,
    titleHtml: `<h1 class="chapter-title">${escapeHtml(ch.title)}</h1>`,
    visualSpecs: [
      { id: 'physics-walls-visual', tabLabel: '1. 4 Physics Walls', mount: mountPhysicsWallsVisual },
      { id: 'pk-physics-widget', tabLabel: '2. PK Corridor', mount: mountPkPhysicsWidget },
      { id: 'industry-timeline-visual', tabLabel: '3. 1992–2026 Timeline', mount: mountIndustryTimelineVisual },
    ],
    getLevelContent: (level) =>
      buildNarrativeLevelContent(
        'physics-walls',
        level,
        phdContent,
        wallsCardsHtml + '<h3 class="subsection-heading">Grand Clinical Battlefield (1992–2026)</h3>' + battlefieldTableShell + nextGenLessonsHtml
      ),
    wireProseExtras: (proseEl) => wireCh9BattlefieldTable(proseEl),
  });
}

// ============================================================================
// Part II Master Driver Scrollytelling Page (Drivers 1–25)
// ============================================================================

function renderDriverPage(driverId) {
  const driver = DRIVERS_BY_ID[driverId];
  const stub = CANONICAL_DRIVER_STUBS.find((s) => s.id === driverId);

  if (!driver) {
    pageContentEl.classList.remove('is-scrolly-page');
    chapterFooterEl.classList.remove('is-scrolly-page');
    document.title = `${stub?.symbol || driverId} — Oncology Engineering Atlas`;
    setBreadcrumb(`Part II · ${stub?.symbol || driverId}`);
    pageContentEl.innerHTML = `
      <p class="chapter-kicker">PART II · DRIVER #${stub?.rank ?? '—'}</p>
      <h1 class="chapter-title">${escapeHtml(stub?.symbol || driverId)} — ${escapeHtml(stub?.proteinName || 'Driver Entry')}</h1>
      <div class="editorial-callout warn">
        <div class="editorial-callout-title">Data Module Loading</div>
        <p>The full curated monograph module for <code>${escapeHtml(driverId)}</code> is being compiled into its data batch.</p>
      </div>
    `;
    return;
  }

  const rankPad = String(driver.rank).padStart(2, '0');
  document.title = `#${driver.rank} ${driver.symbol} (${driver.proteinName}) — Oncology Engineering Atlas`;
  setBreadcrumb(`Part II · #${rankPad} ${driver.symbol}`);

  const hotspots = driver.mutantLifecycle?.hotspotMutations ?? [];
  const escapeTricks = driver.immuneEscapeTricks ?? [];
  const refs = driver.keyReferences ?? [];
  const p3 = driver.pathwaysThreeDegrees ?? {};

  const hotspotsHtml = hotspots.length
    ? `<h3 class="subsection-heading">Canonical Somatic Hotspot Mutations</h3>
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
    : '';

  const pathwaysSummaryHtml = `
    <div class="prose">
      <p>Tracing causal propagation outward from <code>${escapeHtml(driver.symbol)}</code> exposes both immediate signaling effectors (1st degree), downstream transcription/survival nodes (2nd degree), and actionable metabolic or synthetic-lethal hooks (3rd degree):</p>
      <ul>
        ${(p3.thirdDegree || [])
          .map(
            (n) =>
              `<li><strong>${escapeHtml(n.label)}:</strong> ${formatRichInline(n.detail || '')}${
                n.therapeuticHook ? ` <span class="badge badge-rx" style="margin-left:4px;">Hook: ${escapeHtml(n.therapeuticHook)}</span>` : ''
              }</li>`
          )
          .join('')}
      </ul>
    </div>
  `;

  const escapeTricksHtml = escapeTricks.length
    ? `<h3 class="subsection-heading">Darwinian Immune-Escape Tricks Linked to ${escapeHtml(driver.symbol)}</h3>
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
                 <p style="margin:0;font-size:0.85rem;color:var(--ink-secondary);">${formatRichInline(tr.mechanism || '')}</p>
               </div>
             </article>`;
           })
           .join('')}
       </div>`
    : '';

  const battlefieldTableShell = `
    <h3 class="subsection-heading">Complete Biotech &amp; Clinical Trial Battlefield</h3>
    <div class="filter-bar">
      <button type="button" class="ctrl-btn active" data-drv-bf="all">All (${(driver.biotechBattlefield ?? []).length})</button>
      <button type="button" class="ctrl-btn" data-drv-bf="FDA Approved">FDA Approved</button>
      <button type="button" class="ctrl-btn" data-drv-bf="Active Clinical">Active Clinical</button>
      <button type="button" class="ctrl-btn" data-drv-bf="Failed / Halted">Failed / Halted</button>
      <button type="button" class="ctrl-btn" data-drv-bf="Preclinical / Early">Preclinical / Early</button>
    </div>
    <div class="table-scroll">
      <table class="editorial-table">
        <thead>
          <tr><th>Drug / Company / Modality</th><th>Status</th><th>Mechanism &amp; Outcome</th><th>Why Succeeded / Failed &amp; Toxicity</th><th>Refs</th></tr>
        </thead>
        <tbody data-drv="bf-tbody"></tbody>
      </table>
    </div>
  `;

  const refsHtml = refs.length
    ? `<h3 class="subsection-heading">Verified Key References</h3>
       <ol class="ref-list">
         ${refs.map((r) => `<li>${formatRichInline(r.citation)} ${r.id ? `(${linkifyRef(r.id)})` : ''}</li>`).join('')}
       </ol>`
    : '';

  const phdDrawerInner = `${hotspotsHtml}${escapeTricksHtml}${battlefieldTableShell}${refsHtml}`;

  function buildDriverPhdContent() {
    return {
      leadHtml: `<p class="chapter-lead">${formatRichInline(driver.oneLineHook)}</p>`,
      beats: [
        {
          visualId: 'organ-map',
          kicker: 'Beat 01 · PhD',
          title: 'Overview & Anatomical Cancer Prevalence',
          bodyHtml: `<div class="prose"><p>${formatRichInline(driver.overview)}</p></div>`,
        },
        {
          visualId: 'mechanism',
          kicker: 'Beat 02 · PhD',
          title: 'Healthy vs. Mutant Lifecycle & Somatic Hotspots',
          bodyHtml: `
            <div class="prose">
              <p><strong>Wild-Type Function:</strong> ${formatRichInline(driver.normalLifecycle?.summary || '')}</p>
              <p><strong>Oncogenic Disruption:</strong> ${formatRichInline(driver.mutantLifecycle?.summary || '')}</p>
            </div>
            ${hotspotsHtml}
          `,
        },
        {
          visualId: 'structure-3d',
          kicker: 'Beat 03 · PhD',
          title: '3D Structural Biology & Druggability Challenge',
          bodyHtml: `
            <div class="editorial-callout">
              <div class="editorial-callout-title">Physical Shape Analogy</div>
              <p>${formatRichInline(driver.structuralChallenge?.shapeAnalogy || '')}</p>
            </div>
            <div class="prose"><p>${formatRichInline(driver.structuralChallenge?.pocketDetails || '')}</p></div>
          `,
        },
        {
          visualId: 'pathways',
          kicker: 'Beat 04 · PhD',
          title: 'Three Degrees of Separation & Downstream Hooks',
          bodyHtml: pathwaysSummaryHtml,
        },
        {
          visualId: 'battlefield',
          kicker: 'Beat 05 · PhD',
          title: 'Immune Evasion, 20-Year Clinical Battlefield & References',
          bodyHtml: `${escapeTricksHtml}${battlefieldTableShell}${refsHtml}`,
        },
      ],
    };
  }

  function wireDriverBattlefieldTable(proseEl) {
    let battleFilter = 'all';
    function renderTable() {
      const tbody = proseEl.querySelector('[data-drv="bf-tbody"]');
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
          const rHtml = (b.refs ?? []).map(linkifyRef).join(' · ');
          const rowHtml = `<tr>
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
            <td style="font-size:0.75rem;">${rHtml || '—'}</td>
          </tr>`;
          return annotateDigDeeperHtml(rowHtml, new Set());
        })
        .join('');
    }

    proseEl.querySelectorAll('[data-drv-bf]').forEach((btn) => {
      btn.addEventListener('click', () => {
        battleFilter = btn.dataset.drvBf;
        proseEl.querySelectorAll('[data-drv-bf]').forEach((b) => b.classList.toggle('active', b === btn));
        renderTable();
      });
    });
    renderTable();
  }

  const familyContextHtml = driver.familyAndPathwayContext
    ? `<div class="family-context-bar" data-driver-family-context>
         <span class="family-context-label">Protein Family &amp; Parallel-Pathway Context</span>
         <span class="family-context-text">${annotateDigDeeperHtml(formatRichInline(driver.familyAndPathwayContext), new Set())}</span>
       </div>`
    : '';

  const driverVideo = getDriverVideo(driver.id);
  const documentaryCardHtml = driverVideo
    ? renderDriverDocumentaryCardHtml(driverVideo, driver, {
        collapsible: true,
        startExpanded: true,
        showAllFilmsLink: true,
        showReadChapterLink: false,
      })
    : '';

  const subheadHtml = `
    ${familyContextHtml}
    <div class="meta-strip" style="margin-bottom:0;">
      <div class="meta-cell"><span class="meta-label">Compartment</span><span class="meta-value">${escapeHtml(driver.subcellularLocation || '—')}</span></div>
      <div class="meta-cell"><span class="meta-label">Molecular Weight</span><span class="meta-value mono">${driver.molecularWeightKda ? `${driver.molecularWeightKda} kDa` : '—'}</span></div>
      <div class="meta-cell"><span class="meta-label">Oligomer State</span><span class="meta-value">${escapeHtml(driver.oligomerState || '—')}</span></div>
      <div class="meta-cell"><span class="meta-label">Physical Size</span><span class="meta-value mono">${driver.physicalSizeNm ? `~${driver.physicalSizeNm} nm` : '—'}</span></div>
      <div class="meta-cell"><span class="meta-label">2026 Druggability</span><span class="meta-value">${escapeHtml(driver.druggabilityRating || '—')}</span></div>
    </div>
    ${documentaryCardHtml}
  `;

  mountScrollyPage({
    kickerHtml: `PART II · SPOTLIGHT CANCER DRIVER #${rankPad} OF 25 (OUT OF ~300–500 KNOWN DRIVERS)`,
    titleHtml: `
      <div style="display:flex;flex-wrap:wrap;align-items:baseline;gap:10px 12px;margin-bottom:6px;">
        <h1 class="chapter-title" style="margin:0;">${escapeHtml(driver.symbol)}</h1>
        <span class="badge driver-role-badge badge-${escapeHtml(driver.roleType || 'wt')}">${escapeHtml(roleLabelShort(driver.roleType))}</span>
      </div>
      <p style="font-family:var(--font-serif);font-size:1.08rem;color:var(--ink-muted);margin:0 0 10px;">${escapeHtml(driver.proteinName)}</p>
    `,
    subheadHtml,
    visualSpecs: [
      { id: 'organ-map', tabLabel: 'Organ Map', mount: (el) => mountOrganMap(el, driver) },
      { id: 'mechanism', tabLabel: 'Lifecycle', mount: (el) => mountDriverMechanism(el, driver) },
      { id: 'structure-3d', tabLabel: '3D Structure', mount: (el) => mountStructureViewer(el, driver) },
      { id: 'pathways', tabLabel: '3-Degree Map', mount: (el) => mountPathwayNetwork(el, driver) },
      { id: 'battlefield', tabLabel: '20-Yr Race', mount: (el) => mountBattlefieldSummaryVisual(el, driver) },
    ],
    getLevelContent: (level) => {
      const lvEntry = DRIVER_LEVELS[driver.id];
      if (level === 'phd' || !lvEntry || !lvEntry[level]?.beats?.length) {
        return buildDriverPhdContent();
      }
      const pack = lvEntry[level];
      return {
        leadHtml: `<p class="chapter-lead">${formatRichInline(pack.hook || driver.oneLineHook)}</p>`,
        bridgeInHtml: lvEntry.narrativeBridgeIn
          ? `<div class="narrative-bridge"><strong>Story Bridge</strong>${formatRichInline(lvEntry.narrativeBridgeIn)}</div>`
          : '',
        beats: pack.beats.map((b, idx) => ({
          visualId: b.visualId,
          kicker: `Beat ${String(idx + 1).padStart(2, '0')} · ${levelDisplayName(level)}`,
          title: b.title,
          bodyHtml: renderParagraphsHtml(b.paragraphs),
        })),
        bridgeOutHtml: lvEntry.narrativeBridgeOut
          ? `<div class="narrative-bridge bridge-out"><strong>Up Next</strong>${formatRichInline(lvEntry.narrativeBridgeOut)}</div>`
          : '',
        phdDrawerHtml: `
          <details class="editorial-details phd-drawer">
            <summary>Deep Reference Tables, Hotspot Mutations &amp; Primary Citations (PhD)</summary>
            <div class="editorial-details-body">${phdDrawerInner}</div>
          </details>
        `,
      };
    },
    wireProseExtras: (proseEl) => wireDriverBattlefieldTable(proseEl),
  });

  if (driverVideo) {
    const docHandle = wireDriverDocumentaryCard(pageContentEl, driverVideo);
    activeCleanups.push(docHandle);
    activeMobileVisualsItems.unshift({
      kicker: `1080p Film · ${driverVideo.durationLabel || '~9:00'}`,
      label: `${driver.symbol} Narrated Documentary`,
      onJump: () => {
        document.getElementById('driver-documentary-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
    });
  }
}

// ============================================================================
// 25-Driver Narrated Video Documentary Series Page (#videos)
// ============================================================================

function renderVideoSeriesPage(initialDriverId = null) {
  pageContentEl.classList.remove('is-scrolly-page');
  chapterFooterEl.classList.remove('is-scrolly-page');
  document.title = '25 Driver Video Series — Oncology Engineering Atlas';
  setBreadcrumb('25 Driver Narrated Video Series', '25 Driver Videos');
  resetPageDigTerms();

  const handle = mountVideoSeriesPage(pageContentEl, {
    driversById: DRIVERS_BY_ID,
    orderedDrivers: ORDERED_DRIVERS,
    roleLabelShort,
    initialDriverId,
  });
  activeCleanups.push(handle);

  activeMobileVisualsItems = [
    {
      kicker: 'Cinema Player',
      label: 'Featured Documentary Player',
      onJump: () => document.getElementById('videos-featured-slot')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
    },
    ...ORDERED_DRIVERS.slice(0, 6).map((d) => ({
      kicker: `#${String(d.rank).padStart(2, '0')} Chapter`,
      label: `${d.symbol} — ${d.proteinName}`,
      onJump: () => {
        window.location.hash = `#driver/${d.id}`;
      },
    })),
  ];
}

// ============================================================================
// Footer Pagination, Mobile Bottom Bar Sync, Router & Keyboard Shortcuts
// ============================================================================

function renderPager(activeHash) {
  let prev = null;
  let next = null;
  if (activeHash === '#videos' || activeHash.startsWith('#videos/')) {
    prev = { hash: '#home', title: 'Atlas Overview & Directory' };
    next = { hash: '#driver/tp53', title: '#1 TP53' };
  } else {
    const idx = PAGE_SEQUENCE.findIndex((p) => p.hash === activeHash);
    prev = idx > 0 ? PAGE_SEQUENCE[idx - 1] : null;
    next = idx >= 0 && idx < PAGE_SEQUENCE.length - 1 ? PAGE_SEQUENCE[idx + 1] : null;
  }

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

  if (mbarPrevEl) {
    if (prev) {
      mbarPrevEl.href = prev.hash;
      mbarPrevEl.classList.remove('is-disabled');
      mbarPrevEl.removeAttribute('aria-disabled');
      mbarPrevEl.title = `Previous: ${prev.title}`;
    } else {
      mbarPrevEl.href = activeHash;
      mbarPrevEl.classList.add('is-disabled');
      mbarPrevEl.setAttribute('aria-disabled', 'true');
      mbarPrevEl.title = 'Start of Atlas';
    }
  }

  if (mbarNextEl) {
    if (next) {
      mbarNextEl.href = next.hash;
      mbarNextEl.classList.remove('is-disabled');
      mbarNextEl.removeAttribute('aria-disabled');
      mbarNextEl.title = `Next: ${next.title}`;
    } else {
      mbarNextEl.href = activeHash;
      mbarNextEl.classList.add('is-disabled');
      mbarNextEl.setAttribute('aria-disabled', 'true');
      mbarNextEl.title = 'End of Atlas';
    }
  }
}

function normalizeHash(raw) {
  const h = (raw || '').trim();
  if (!h || h === '#' || h === '#/') return '#home';
  return h;
}

function route() {
  const activeHash = normalizeHash(window.location.hash);
  cleanupCurrentPage();
  closeDigDeeperSheet();
  closeMobileSidebar();
  renderSidebar(activeHash, sidebarSearchEl?.value || '');
  syncSidebarUI();
  syncLevelSwitcherUI();

  const topbarVideosLink = document.getElementById('topbar-videos-link');
  topbarVideosLink?.classList.toggle('is-active', activeHash === '#videos' || activeHash.startsWith('#videos/'));

  if (activeHash === '#home') {
    renderHome();
  } else if (activeHash === '#videos') {
    renderVideoSeriesPage(null);
  } else if (activeHash.startsWith('#videos/')) {
    renderVideoSeriesPage(activeHash.slice('#videos/'.length));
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
  requestAnimationFrame(updateReadingProgress);
}

// Keyboard Shortcuts: / search, [ toggle sidebar, Left/Right prev/next chapter, Escape close drawers/sheets
document.addEventListener('keydown', (e) => {
  const tag = document.activeElement?.tagName;
  const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

  if (e.key === 'Escape') {
    if (isDigDeeperOpen()) {
      closeDigDeeperSheet();
      return;
    }
    if (isMobileVisualsOpen()) {
      closeMobileVisualsSheet();
      return;
    }
    if (document.activeElement === sidebarSearchEl) {
      sidebarSearchEl.blur();
    }
    closeMobileSidebar();
    return;
  }

  if (e.key === '/' && !typing) {
    e.preventDefault();
    if (!isMobileViewport() && desktopSidebarCollapsed) toggleSidebar();
    else if (isMobileViewport() && !sidebarEl.classList.contains('open')) openMobileSidebar();
    sidebarSearchEl?.focus();
    sidebarSearchEl?.select();
    return;
  }
  if (e.key === '[' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
    e.preventDefault();
    toggleSidebar();
    return;
  }
  if (typing || e.metaKey || e.ctrlKey || e.altKey) return;

  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    if (isDigDeeperOpen() || isMobileVisualsOpen()) return;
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

// Bootstrap: load 3-level narrative modules + Dig Deeper encyclopedia defensively before initial route
async function bootstrap() {
  syncSidebarUI();
  syncLevelSwitcherUI();
  initDigDeeperSheet({
    onNavigateRoute: (hash) => {
      window.location.hash = hash;
    },
  });
  const [, digMeta] = await Promise.all([loadLevelsModules(), loadDigDeeperData()]);
  if (digMeta?.count > 0) {
    const countStr = String(digMeta.count);
    if (sidebarGlossaryCountEl) {
      sidebarGlossaryCountEl.textContent = countStr;
    }
    if (topbarGlossaryBtn) {
      topbarGlossaryBtn.title = `Open Dig Deeper Hardcore Glossary (${countStr} cards)`;
      let countBadge = topbarGlossaryBtn.querySelector('.topbar-glossary-count');
      if (!countBadge) {
        countBadge = document.createElement('span');
        countBadge.className = 'topbar-glossary-count mono';
        topbarGlossaryBtn.appendChild(countBadge);
      }
      countBadge.textContent = countStr;
    }
    if (mbarGlossaryBtn) {
      mbarGlossaryBtn.title = `Dig Deeper Hardcore Glossary (${countStr} cards)`;
      mbarGlossaryBtn.setAttribute('aria-label', `Dig Deeper Glossary (${countStr} cards)`);
      const lbl = mbarGlossaryBtn.querySelector('.mbar-label');
      if (lbl) lbl.textContent = `Glossary (${countStr})`;
    }
  }
  window.addEventListener('hashchange', route);
  route();
}

bootstrap();
