// Oncology Engineering Atlas — Site-Wide "Dig Deeper" Hardcore Knowledge Engine
// Defensively merges DIG_DEEPER_BIOLOGY + DIG_DEEPER_DRUGS into an uncluttered
// in-text tap-to-drill engine and a responsive Bottom Sheet (mobile) / Right Drawer (desktop).

const HINT_STORAGE_KEY = 'atlas-dig-hint-dismissed';

// Common English words that must NEVER be auto-linked case-insensitively
const GENERIC_ENGLISH_BLOCKLIST = new Set([
  'a', 'an', 'as', 'at', 'be', 'by', 'do', 'go', 'if', 'in', 'is', 'it', 'no', 'of', 'on', 'or', 'so', 'to', 'up', 'us', 'we',
  'act', 'age', 'aim', 'air', 'all', 'and', 'any', 'are', 'arm', 'art', 'bad', 'bar', 'bit', 'box', 'but', 'can', 'cap', 'car',
  'cut', 'day', 'did', 'end', 'era', 'far', 'few', 'fit', 'fix', 'for', 'gap', 'gas', 'get', 'had', 'has', 'her', 'him', 'his',
  'hit', 'how', 'jam', 'key', 'kit', 'let', 'low', 'man', 'map', 'max', 'may', 'men', 'met', 'new', 'not', 'now', 'off', 'old',
  'one', 'our', 'out', 'own', 'pad', 'pan', 'pay', 'per', 'pin', 'put', 'ran', 'raw', 'red', 'ret', 'run', 'sat', 'saw', 'say',
  'see', 'set', 'she', 'six', 'sum', 'tag', 'ten', 'the', 'tip', 'too', 'top', 'try', 'two', 'use', 'via', 'was', 'way', 'who',
  'why', 'win', 'won', 'yes', 'yet', 'you',
  'acid', 'base', 'bind', 'cell', 'core', 'data', 'dose', 'drug', 'fold', 'gain', 'gene', 'half', 'head', 'heat', 'high',
  'hook', 'kill', 'line', 'link', 'live', 'lock', 'long', 'loop', 'loss', 'mark', 'mass', 'mice', 'mode', 'more', 'most',
  'name', 'near', 'next', 'node', 'open', 'oral', 'pair', 'part', 'path', 'peak', 'pill', 'plan', 'pool', 'port', 'pump',
  'push', 'race', 'rate', 'real', 'rest', 'ring', 'risk', 'role', 'rule', 'safe', 'salt', 'same', 'scan', 'self', 'show',
  'side', 'sign', 'site', 'size', 'skin', 'slow', 'step', 'stop', 'tail', 'take', 'talk', 'task', 'team', 'term', 'test',
  'text', 'time', 'tool', 'trap', 'tree', 'true', 'tube', 'turn', 'type', 'unit', 'very', 'view', 'wall', 'warm', 'wave',
  'weak', 'wide', 'wild', 'wire', 'work', 'year', 'zero',
  'cells', 'drugs', 'genes', 'rates', 'doses', 'tumor', 'tumors', 'cancer', 'cancers', 'protein', 'proteins', 'target', 'targets',
]);

// Safe all-caps / mixed-case acronyms whose plural + 's' is also unambiguous in prose
const AUTO_PLURAL_ALLOW = new Set([
  'PROTAC', 'LYTAC', 'AbTAC', 'ADC', 'TCE', 'BiTE', 'ImmTAC', 'CAR-T', 'TCR-T',
  'Treg', 'MDSC', 'CAF', 'DEL', 'VHH', 'LNP', 'ASD', 'mAb', 'TKI', 'SERD', 'PARPi',
]);

// HTML tags inside which we must NEVER inject .dig-term buttons
const SKIP_TAG_NAMES = new Set([
  'a', 'button', 'summary', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'kbd', 'script', 'style', 'svg', 'option', 'select', 'textarea', 'input', 'title',
]);

let loaded = false;
let entriesById = new Map();
let allEntries = [];
let aliasLookup = new Map(); // lowerAlias -> [{ alias, id, caseSensitive }]
let masterRegex = null;
let pageTermIds = new Set();

// Sheet UI state
let sheetMounted = false;
let sheetBackdropEl = null;
let sheetEl = null;
let sheetContentEl = null;
let sheetTitleEl = null;
let onNavigateRouteCb = null;
let sheetOpen = false;
let currentMode = 'term'; // 'term' | 'browse'
let currentTermId = null;
let browseTab = 'page'; // 'page' | 'all'
let browseQuery = '';
let browseCategory = 'all';
let historyStack = []; // [{ mode, id, label }]
let lastFocusedEl = null;

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatInlineLite(str) {
  return escapeHtml(str)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/[-–]/g, '[-–]');
}

function linkifyDigRef(refStr) {
  const s = String(refStr ?? '').trim();
  if (!s) return '';
  if (/^PMID:\s*\d+/i.test(s)) {
    const num = s.replace(/^PMID:\s*/i, '').trim();
    return `<a href="https://pubmed.ncbi.nlm.nih.gov/${num}/" target="_blank" rel="noopener noreferrer" class="dig-ref-chip mono">${escapeHtml(s)} ↗</a>`;
  }
  if (/^NCT\d+/i.test(s)) {
    const code = s.match(/NCT\d+/i)[0].toUpperCase();
    return `<a href="https://clinicaltrials.gov/study/${encodeURIComponent(code)}" target="_blank" rel="noopener noreferrer" class="dig-ref-chip mono">${escapeHtml(s)} ↗</a>`;
  }
  if (/^PDB:\s*[A-Z0-9]{4}/i.test(s)) {
    const pdb = s.replace(/^PDB:\s*/i, '').trim().toUpperCase();
    return `<a href="https://www.rcsb.org/structure/${encodeURIComponent(pdb)}" target="_blank" rel="noopener noreferrer" class="dig-ref-chip mono">PDB:${escapeHtml(pdb)} ↗</a>`;
  }
  if (/^10\.\d{4,9}\//.test(s)) {
    return `<a href="https://doi.org/${encodeURIComponent(s)}" target="_blank" rel="noopener noreferrer" class="dig-ref-chip mono">${escapeHtml(s)} ↗</a>`;
  }
  if (/^https?:\/\//i.test(s)) {
    return `<a href="${escapeHtml(s)}" target="_blank" rel="noopener noreferrer" class="dig-ref-chip mono">${escapeHtml(s)} ↗</a>`;
  }
  return `<span class="dig-ref-chip mono">${escapeHtml(s)}</span>`;
}

function shouldEnforceCaseSensitivity(alias, entryCaseSensitive) {
  if (entryCaseSensitive === true) return true;
  if (alias.length <= 4) {
    // Short tokens (e.g. AR, OS, ER, MET, KIT, RET, MYC, ALK, DEL, CAF, CRS, MTD, DLT, ORR, PFS, ILD, VHH, RCM, ASD, CHO, MTA, MRD, TME, ADC, TCE, B2M, ATM, ATR, MAX, RB1)
    // must match exact case so they never collide with everyday prose words.
    if (/^[A-Z0-9α-ωΑ-ΩβγδΨμ+/_-]+$/.test(alias)) return true;
    if (GENERIC_ENGLISH_BLOCKLIST.has(alias.toLowerCase())) return true;
  }
  if (GENERIC_ENGLISH_BLOCKLIST.has(alias.toLowerCase())) return true;
  return false;
}

function isSafeAlias(alias, caseSensitive) {
  const trimmed = String(alias || '').trim();
  if (trimmed.length < 2) return false;
  if (trimmed.length === 2 && !caseSensitive) return false;
  const lower = trimmed.toLowerCase();
  if (GENERIC_ENGLISH_BLOCKLIST.has(lower)) {
    // Allow ONLY if case-sensitive AND has at least one uppercase letter or non-alpha symbol (e.g. "MET", "KIT", "RET", "OS", "AR", "MAX", "DEL")
    if (!caseSensitive) return false;
    if (trimmed === lower) return false;
  }
  return true;
}

function buildMatcherIndex() {
  aliasLookup = new Map();
  const uniquePatternMap = new Map(); // normalized pattern key -> canonical alias string

  const registerAlias = (rawAlias, entryId, entryCaseSensitive) => {
    const alias = String(rawAlias || '').trim();
    if (!alias) return;
    const caseSensitive = shouldEnforceCaseSensitivity(alias, entryCaseSensitive);
    if (!isSafeAlias(alias, caseSensitive)) return;

    const key = alias.toLowerCase().replace(/–/g, '-');
    if (!aliasLookup.has(key)) aliasLookup.set(key, []);
    const list = aliasLookup.get(key);
    if (!list.some((item) => item.id === entryId && item.alias === alias)) {
      list.push({ alias, id: entryId, caseSensitive });
    }
    if (!uniquePatternMap.has(key)) {
      uniquePatternMap.set(key, alias);
    }
  };

  for (const entry of allEntries) {
    const aliases = Array.isArray(entry.aliases) && entry.aliases.length ? entry.aliases : [entry.term];
    for (const raw of aliases) {
      const a = String(raw || '').trim();
      registerAlias(a, entry.id, entry.caseSensitive);
      if (AUTO_PLURAL_ALLOW.has(a)) {
        registerAlias(`${a}s`, entry.id, true);
      }
    }
  }

  // Sort longest aliases first so multi-word phrases & specific variants win over substrings
  const sortedAliases = Array.from(uniquePatternMap.values()).sort((a, b) => b.length - a.length);
  if (!sortedAliases.length) {
    masterRegex = null;
    return;
  }

  const alternation = sortedAliases.map(escapeRegExp).join('|');
  // Unicode-aware letter/digit boundary so terms with hyphens, Greek letters, or '+' match cleanly
  masterRegex = new RegExp(
    `(?<![A-Za-z0-9_\\u0370-\\u03FF])(?:${alternation})(?![A-Za-z0-9_\\u0370-\\u03FF])`,
    'gi'
  );
}

/**
 * Defensively loads DIG_DEEPER_BIOLOGY and DIG_DEEPER_DRUGS data modules.
 * Safe to call repeatedly; returns counts once merged.
 */
export async function loadDigDeeperData() {
  if (loaded) {
    return { count: allEntries.length };
  }

  const [bioRes, drugRes] = await Promise.allSettled([
    import('./data/dig_deeper_biology.js'),
    import('./data/dig_deeper_drugs_trials.js'),
  ]);

  const bioList =
    bioRes.status === 'fulfilled' && Array.isArray(bioRes.value?.DIG_DEEPER_BIOLOGY)
      ? bioRes.value.DIG_DEEPER_BIOLOGY
      : [];
  const drugList =
    drugRes.status === 'fulfilled' && Array.isArray(drugRes.value?.DIG_DEEPER_DRUGS)
      ? drugRes.value.DIG_DEEPER_DRUGS
      : [];

  entriesById = new Map();
  for (const item of [...bioList, ...drugList]) {
    if (!item || !item.id || !item.term) continue;
    if (!entriesById.has(item.id)) {
      entriesById.set(item.id, item);
    }
  }

  allEntries = Array.from(entriesById.values()).sort((a, b) =>
    String(a.term).localeCompare(String(b.term), 'en', { sensitivity: 'base' })
  );

  buildMatcherIndex();
  loaded = true;
  return {
    count: allEntries.length,
    bioCount: bioList.length,
    drugCount: drugList.length,
  };
}

export function getDigDeeperEntry(id) {
  return entriesById.get(id) || null;
}

export function getAllDigDeeperEntries() {
  return allEntries;
}

export function resetPageDigTerms() {
  pageTermIds = new Set();
}

export function getPageDigTermIds() {
  return Array.from(pageTermIds);
}

function resolveCandidateEntry(matchedText) {
  const key = matchedText.toLowerCase().replace(/–/g, '-');
  const candidates = aliasLookup.get(key);
  if (!candidates || !candidates.length) return null;

  // Prefer exact-case match first
  for (const c of candidates) {
    if (c.alias.replace(/–/g, '-') === matchedText.replace(/–/g, '-')) {
      return c;
    }
  }
  // Otherwise allow first case-insensitive candidate
  for (const c of candidates) {
    if (!c.caseSensitive) return c;
  }
  return null;
}

/**
 * Annotates an HTML string with subtle dotted `.dig-term` buttons.
 * - Never corrupts HTML tags, attributes, <a> links, <button>, headings, or existing .dig-term elements.
 * - Tracks `seenSet` per beat/section so each term is underlined only on first appearance.
 * - Caps linked terms at `maxTerms` (default 10) per beat/section to keep prose airy & serene.
 */
export function annotateDigDeeperHtml(htmlString, seenSet = new Set(), options = {}) {
  const html = String(htmlString ?? '');
  if (!html || !masterRegex || !allEntries.length) return html;

  const maxTerms = Number.isFinite(options.maxTerms) ? options.maxTerms : 10;
  const excludeIds = options.excludeIds instanceof Set ? options.excludeIds : null;
  const recordOnPage = options.recordOnPage !== false;

  if (seenSet.size >= maxTerms) return html;

  // Tokenize into HTML tags vs text nodes
  const tokens = html.split(/(<[^>]+>)/g);
  const skipStack = [];

  for (let i = 0; i < tokens.length; i += 1) {
    const tok = tokens[i];
    if (!tok) continue;

    if (tok.startsWith('<')) {
      const isClosing = /^<\s*\//.test(tok);
      const isSelfClosing = /\/\s*>$/.test(tok) || /^<!--/.test(tok) || /^<!/.test(tok);
      const tagMatch = tok.match(/^<\s*\/?\s*([a-zA-Z0-9]+)/);
      const tagName = tagMatch ? tagMatch[1].toLowerCase() : '';

      if (isClosing) {
        if (skipStack.length && skipStack[skipStack.length - 1] === tagName) {
          skipStack.pop();
        }
      } else if (!isSelfClosing && tagName) {
        const hasSkipClass = /\bclass\s*=\s*["'][^"']*\b(dig-term|no-dig|badge)\b/i.test(tok);
        if (SKIP_TAG_NAMES.has(tagName) || hasSkipClass) {
          skipStack.push(tagName);
        }
      }
      continue;
    }

    if (skipStack.length > 0) continue;
    if (seenSet.size >= maxTerms) continue;
    // Skip pure whitespace or HTML entities only
    if (!/[A-Za-z0-9\u0370-\u03FF]/.test(tok)) continue;

    masterRegex.lastIndex = 0;
    tokens[i] = tok.replace(masterRegex, (match) => {
      if (seenSet.size >= maxTerms) return match;
      const cand = resolveCandidateEntry(match);
      if (!cand) return match;
      if (excludeIds && excludeIds.has(cand.id)) return match;
      if (seenSet.has(cand.id)) return match;

      seenSet.add(cand.id);
      if (recordOnPage) pageTermIds.add(cand.id);
      return `<button type="button" class="dig-term" data-dig-id="${escapeHtml(cand.id)}" aria-haspopup="dialog">${match}</button>`;
    });
  }

  return tokens.join('');
}

// ============================================================================
// Dismissible 1-Line Reading Hint
// ============================================================================

export function isDigHintDismissed() {
  try {
    return localStorage.getItem(HINT_STORAGE_KEY) === '1';
  } catch (_e) {
    return false;
  }
}

export function renderDigDeeperHintHtml() {
  if (!allEntries.length || isDigHintDismissed()) return '';
  return `
    <div class="dig-reading-hint" data-dig-hint role="note">
      <span class="dig-hint-dot" aria-hidden="true"></span>
      <span class="dig-hint-text">Tap any <span class="dig-hint-sample">dotted term</span> to dig deeper into its hardcore biochemistry &amp; clinical data.</span>
      <button type="button" class="dig-hint-dismiss" data-dig-hint-close aria-label="Dismiss reading tip" title="Dismiss">✕</button>
    </div>
  `;
}

export function wireDigDeeperHints(rootEl) {
  if (!rootEl) return;
  rootEl.querySelectorAll('[data-dig-hint-close]').forEach((btn) => {
    btn.addEventListener('click', () => {
      try {
        localStorage.setItem(HINT_STORAGE_KEY, '1');
      } catch (_e) {
        // ignore
      }
      btn.closest('[data-dig-hint]')?.remove();
    });
  });
}

// ============================================================================
// Dig Deeper Bottom Sheet (Mobile <= 960px) / Slide-In Drawer (Desktop > 960px)
// ============================================================================

function ensureSheetDom() {
  sheetBackdropEl = document.getElementById('dig-deeper-backdrop');
  sheetEl = document.getElementById('dig-deeper-sheet');

  if (!sheetBackdropEl) {
    sheetBackdropEl = document.createElement('div');
    sheetBackdropEl.id = 'dig-deeper-backdrop';
    sheetBackdropEl.className = 'dig-sheet-backdrop';
    sheetBackdropEl.hidden = true;
    document.body.appendChild(sheetBackdropEl);
  }

  if (!sheetEl) {
    sheetEl = document.createElement('aside');
    sheetEl.id = 'dig-deeper-sheet';
    sheetEl.className = 'dig-sheet';
    sheetEl.setAttribute('role', 'dialog');
    sheetEl.setAttribute('aria-modal', 'true');
    sheetEl.setAttribute('aria-labelledby', 'dig-sheet-title');
    sheetEl.hidden = true;
    document.body.appendChild(sheetEl);
  }

  sheetEl.innerHTML = `
    <div class="dig-sheet-handle-bar" data-dig-drag-handle aria-hidden="true">
      <span class="dig-sheet-handle-pill"></span>
    </div>
    <div class="dig-sheet-body" id="dig-sheet-content"></div>
  `;
  sheetContentEl = sheetEl.querySelector('#dig-sheet-content');
}

function renderTermDetailHtml(entry) {
  const prevItem = historyStack.length ? historyStack[historyStack.length - 1] : null;
  const selfExclude = new Set([entry.id]);

  // Allow nested drilling across plainSummary, hardcoreMechanism, and clinicalEngineering!
  const sheetSeen = new Set();
  const plainHtml = annotateDigDeeperHtml(formatInlineLite(entry.plainSummary || ''), sheetSeen, {
    maxTerms: 6,
    excludeIds: selfExclude,
    recordOnPage: false,
  });
  const hardcoreHtml = annotateDigDeeperHtml(formatInlineLite(entry.hardcoreMechanism || ''), sheetSeen, {
    maxTerms: 14,
    excludeIds: selfExclude,
    recordOnPage: false,
  });
  const clinicalHtml = annotateDigDeeperHtml(formatInlineLite(entry.clinicalEngineering || ''), sheetSeen, {
    maxTerms: 18,
    excludeIds: selfExclude,
    recordOnPage: false,
  });

  const routes = Array.isArray(entry.relatedRoutes) ? entry.relatedRoutes : [];
  const refs = Array.isArray(entry.refs) ? entry.refs : [];

  return `
    <div class="dig-sheet-top">
      <div class="dig-sheet-top-left">
        ${
          prevItem
            ? `<button type="button" class="dig-back-btn" data-dig-back>← Back to ${escapeHtml(prevItem.label)}</button>`
            : `<span class="dig-cat-pill mono">${escapeHtml(entry.category || 'Molecular Oncology')}</span>`
        }
      </div>
      <div class="dig-sheet-top-actions">
        <button type="button" class="dig-index-btn mono" data-dig-open-browse title="Browse full Dig Deeper index">Index (${allEntries.length})</button>
        <button type="button" class="dig-close-btn" data-dig-close aria-label="Close Dig Deeper panel">✕</button>
      </div>
    </div>

    <div class="dig-sheet-scroll">
      <header class="dig-entry-header">
        ${prevItem ? `<div class="dig-cat-pill mono" style="margin-bottom:6px;">${escapeHtml(entry.category || 'Molecular Oncology')}</div>` : ''}
        <h2 id="dig-sheet-title" class="dig-entry-title">${escapeHtml(entry.term)}</h2>
        ${entry.specs ? `<div class="dig-specs-bar mono">${escapeHtml(entry.specs)}</div>` : ''}
      </header>

      ${
        entry.plainSummary
          ? `<section class="dig-section dig-section-plain">
               <h3 class="dig-section-label mono">Plain-English Core</h3>
               <p>${plainHtml}</p>
             </section>`
          : ''
      }

      ${
        entry.hardcoreMechanism
          ? `<section class="dig-section dig-section-hardcore">
               <h3 class="dig-section-label mono">Hardcore Molecular &amp; Quantitative Mechanics</h3>
               <p>${hardcoreHtml}</p>
             </section>`
          : ''
      }

      ${
        entry.clinicalEngineering
          ? `<section class="dig-section dig-section-clinical">
               <h3 class="dig-section-label mono">Clinical &amp; Drug-Engineering Reality</h3>
               <p>${clinicalHtml}</p>
             </section>`
          : ''
      }

      ${
        routes.length
          ? `<section class="dig-section">
               <h3 class="dig-section-label mono">Jump Inside the Atlas</h3>
               <div class="dig-route-chips">
                 ${routes
                   .map(
                     (r) =>
                       `<a href="${escapeHtml(r.hash)}" class="dig-route-chip" data-dig-route="${escapeHtml(r.hash)}">${escapeHtml(r.label || r.hash)} ↗</a>`
                   )
                   .join('')}
               </div>
             </section>`
          : ''
      }

      ${
        refs.length
          ? `<section class="dig-section">
               <h3 class="dig-section-label mono">Verified Primary References</h3>
               <div class="dig-ref-chips">
                 ${refs.map(linkifyDigRef).join('')}
               </div>
             </section>`
          : ''
      }
    </div>
  `;
}

function getBrowseFilteredEntries() {
  const pageIds = pageTermIds;
  let base =
    browseTab === 'page' && pageIds.size > 0
      ? allEntries.filter((e) => pageIds.has(e.id))
      : allEntries;

  if (browseTab === 'all' && browseCategory !== 'all') {
    base = base.filter((e) => (e.category || '') === browseCategory);
  }

  const q = browseQuery.trim().toLowerCase();
  if (q) {
    base = base.filter((e) => {
      const hay = [
        e.term,
        e.category,
        e.specs,
        ...(e.aliases || []),
        e.plainSummary,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }
  return base;
}

function renderBrowseListHtml() {
  const list = getBrowseFilteredEntries();
  if (!list.length) {
    return `<p class="dig-empty-note mono">No matching hardcore entries for "${escapeHtml(browseQuery)}".</p>`;
  }
  return list
    .map(
      (e) => `
      <button type="button" class="dig-browse-card" data-dig-pick="${escapeHtml(e.id)}">
        <div class="dig-browse-card-top">
          <span class="dig-browse-term">${escapeHtml(e.term)}</span>
          <span class="dig-browse-cat mono">${escapeHtml(e.category || '')}</span>
        </div>
        <div class="dig-browse-summary">${escapeHtml(e.plainSummary || e.specs || '')}</div>
      </button>
    `
    )
    .join('');
}

function renderBrowseShellHtml() {
  const pageCount = pageTermIds.size;
  const topCategories = (() => {
    const counts = new Map();
    for (const e of allEntries) {
      const c = e.category || 'Other';
      counts.set(c, (counts.get(c) || 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([c]) => c);
  })();

  return `
    <div class="dig-sheet-top">
      <div class="dig-sheet-top-left">
        <span class="dig-cat-pill mono">DIG DEEPER · HARDCORE ENCYCLOPEDIA</span>
      </div>
      <div class="dig-sheet-top-actions">
        <button type="button" class="dig-close-btn" data-dig-close aria-label="Close Glossary">✕</button>
      </div>
    </div>

    <div class="dig-browse-controls">
      <h2 id="dig-sheet-title" class="sr-only">Dig Deeper Hardcore Glossary</h2>
      <div class="dig-browse-search-wrap">
        <input
          type="search"
          class="dig-browse-search"
          id="dig-browse-search"
          placeholder="Search ${allEntries.length} genes, drugs, mutations, trials…"
          value="${escapeHtml(browseQuery)}"
          autocomplete="off"
          spellcheck="false"
        />
      </div>
      <div class="dig-browse-tabs" role="tablist">
        <button type="button" class="dig-tab-btn ${browseTab === 'page' ? 'active' : ''}" data-dig-tab="page" role="tab" aria-selected="${browseTab === 'page' ? 'true' : 'false'}">
          On This Page (${pageCount})
        </button>
        <button type="button" class="dig-tab-btn ${browseTab === 'all' ? 'active' : ''}" data-dig-tab="all" role="tab" aria-selected="${browseTab === 'all' ? 'true' : 'false'}">
          Full Atlas (${allEntries.length})
        </button>
      </div>
      ${
        browseTab === 'all'
          ? `<div class="dig-cat-strip ctrl-strip-scroll">
               <button type="button" class="dig-cat-chip ${browseCategory === 'all' ? 'active' : ''}" data-dig-cat="all">All</button>
               ${topCategories
                 .map(
                   (cat) =>
                     `<button type="button" class="dig-cat-chip ${browseCategory === cat ? 'active' : ''}" data-dig-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
                 )
                 .join('')}
             </div>`
          : ''
      }
    </div>

    <div class="dig-sheet-scroll dig-browse-list" id="dig-browse-list">
      ${renderBrowseListHtml()}
    </div>
  `;
}

function renderSheetContent() {
  if (!sheetContentEl) return;
  if (currentMode === 'term' && currentTermId) {
    const entry = entriesById.get(currentTermId);
    if (!entry) {
      currentMode = 'browse';
    } else {
      sheetContentEl.innerHTML = renderTermDetailHtml(entry);
      wireSheetContentEvents();
      return;
    }
  }

  sheetContentEl.innerHTML = renderBrowseShellHtml();
  wireSheetContentEvents();
}

function wireSheetContentEvents() {
  if (!sheetContentEl) return;

  sheetContentEl.querySelectorAll('[data-dig-close]').forEach((btn) => {
    btn.addEventListener('click', closeDigDeeperSheet);
  });

  sheetContentEl.querySelector('[data-dig-back]')?.addEventListener('click', () => {
    const prev = historyStack.pop();
    if (!prev) {
      closeDigDeeperSheet();
      return;
    }
    if (prev.mode === 'browse') {
      currentMode = 'browse';
      currentTermId = null;
      renderSheetContent();
    } else {
      currentMode = 'term';
      currentTermId = prev.id;
      renderSheetContent();
    }
  });

  sheetContentEl.querySelector('[data-dig-open-browse]')?.addEventListener('click', () => {
    if (currentMode === 'term' && currentTermId) {
      const cur = entriesById.get(currentTermId);
      if (cur) historyStack.push({ mode: 'term', id: cur.id, label: cur.term });
    }
    currentMode = 'browse';
    browseTab = 'all';
    renderSheetContent();
  });

  sheetContentEl.querySelectorAll('[data-dig-route]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const targetHash = a.dataset.digRoute;
      if (targetHash) {
        e.preventDefault();
        closeDigDeeperSheet();
        if (typeof onNavigateRouteCb === 'function') {
          onNavigateRouteCb(targetHash);
        } else {
          window.location.hash = targetHash;
        }
      }
    });
  });

  const searchInput = sheetContentEl.querySelector('#dig-browse-search');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      browseQuery = searchInput.value;
      const listEl = sheetContentEl.querySelector('#dig-browse-list');
      if (listEl) {
        listEl.innerHTML = renderBrowseListHtml();
        wireBrowsePickers(listEl);
      }
    });
  }

  sheetContentEl.querySelectorAll('[data-dig-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      browseTab = btn.dataset.digTab;
      if (browseTab === 'page' && pageTermIds.size === 0) {
        browseTab = 'all';
      }
      renderSheetContent();
    });
  });

  sheetContentEl.querySelectorAll('[data-dig-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      browseCategory = btn.dataset.digCat;
      renderSheetContent();
    });
  });

  wireBrowsePickers(sheetContentEl);
}

function wireBrowsePickers(container) {
  container.querySelectorAll('[data-dig-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.digPick;
      if (!id || !entriesById.has(id)) return;
      historyStack.push({ mode: 'browse', id: null, label: 'Glossary' });
      currentMode = 'term';
      currentTermId = id;
      renderSheetContent();
    });
  });
}

function showSheet() {
  if (!sheetBackdropEl || !sheetEl) return;
  if (!sheetOpen) {
    lastFocusedEl = document.activeElement;
  }
  sheetOpen = true;
  sheetBackdropEl.hidden = false;
  sheetEl.hidden = false;
  sheetEl.style.transform = '';
  document.body.classList.add('dig-sheet-open');
  requestAnimationFrame(() => {
    sheetBackdropEl.classList.add('is-open');
    sheetEl.classList.add('is-open');
  });
}

export function closeDigDeeperSheet() {
  if (!sheetOpen || !sheetEl || !sheetBackdropEl) return;
  sheetOpen = false;
  sheetBackdropEl.classList.remove('is-open');
  sheetEl.classList.remove('is-open');
  sheetEl.style.transform = '';
  document.body.classList.remove('dig-sheet-open');
  setTimeout(() => {
    if (!sheetOpen) {
      sheetBackdropEl.hidden = true;
      sheetEl.hidden = true;
    }
  }, 220);
  if (lastFocusedEl && typeof lastFocusedEl.focus === 'function' && document.contains(lastFocusedEl)) {
    try {
      lastFocusedEl.focus({ preventScroll: true });
    } catch (_e) {
      // ignore
    }
  }
}

export function isDigDeeperOpen() {
  return sheetOpen;
}

export function openDigDeeperTerm(id, { pushHistory = false } = {}) {
  if (!sheetMounted) initDigDeeperSheet();
  const entry = entriesById.get(id);
  if (!entry) return false;

  if (pushHistory && sheetOpen && currentMode === 'term' && currentTermId && currentTermId !== id) {
    const prev = entriesById.get(currentTermId);
    if (prev) {
      historyStack.push({ mode: 'term', id: prev.id, label: prev.term });
    }
  } else if (!pushHistory) {
    historyStack = [];
  }

  currentMode = 'term';
  currentTermId = id;
  renderSheetContent();
  showSheet();
  return true;
}

export function openDigDeeperGlossary(initialTab = 'page') {
  if (!sheetMounted) initDigDeeperSheet();
  historyStack = [];
  currentMode = 'browse';
  currentTermId = null;
  browseQuery = '';
  browseCategory = 'all';
  browseTab = initialTab === 'page' && pageTermIds.size > 0 ? 'page' : 'all';
  renderSheetContent();
  showSheet();
}

function wireSwipeToClose() {
  if (!sheetEl) return;
  let startY = 0;
  let currentDy = 0;
  let dragging = false;

  sheetEl.addEventListener(
    'touchstart',
    (e) => {
      if (window.innerWidth > 960) return;
      const handle = e.target.closest('[data-dig-drag-handle], .dig-sheet-top');
      if (!handle) return;
      startY = e.touches[0].clientY;
      currentDy = 0;
      dragging = true;
      sheetEl.classList.add('is-dragging');
    },
    { passive: true }
  );

  sheetEl.addEventListener(
    'touchmove',
    (e) => {
      if (!dragging) return;
      const dy = e.touches[0].clientY - startY;
      if (dy > 0) {
        currentDy = dy;
        sheetEl.style.transform = `translateY(${dy}px)`;
      }
    },
    { passive: true }
  );

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    sheetEl.classList.remove('is-dragging');
    if (currentDy > 82) {
      closeDigDeeperSheet();
    } else {
      sheetEl.style.transform = '';
    }
    currentDy = 0;
  };

  sheetEl.addEventListener('touchend', endDrag, { passive: true });
  sheetEl.addEventListener('touchcancel', endDrag, { passive: true });
}

/**
 * Mounts the Dig Deeper sheet/drawer DOM and registers global delegation for `.dig-term` clicks.
 */
export function initDigDeeperSheet({ onNavigateRoute } = {}) {
  if (typeof onNavigateRoute === 'function') {
    onNavigateRouteCb = onNavigateRoute;
  }
  if (sheetMounted) return;
  sheetMounted = true;

  ensureSheetDom();
  sheetBackdropEl.addEventListener('click', closeDigDeeperSheet);
  wireSwipeToClose();

  // Global event delegation for tapping any `.dig-term` anywhere in the page OR nested inside the sheet
  document.addEventListener('click', (e) => {
    const termBtn = e.target.closest('.dig-term[data-dig-id]');
    if (!termBtn) return;
    e.preventDefault();
    e.stopPropagation();
    const id = termBtn.dataset.digId;
    if (!id) return;
    const insideSheet = Boolean(sheetEl && sheetEl.contains(termBtn));
    openDigDeeperTerm(id, { pushHistory: insideSheet });
  });
}
