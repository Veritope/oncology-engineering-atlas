// Oncology Engineering Atlas — Site-Wide "Dig Deeper" Hardcore Knowledge Engine (v7)
// Defensively merges all 5 Dig Deeper modules (~700+ hardcore entries) into an
// uncluttered per-paragraph tap-to-drill & desktop double-click engine with a
// responsive Bottom Sheet (mobile) / Right Drawer (desktop).

const HINT_STORAGE_KEY = 'atlas-dig-hint-dismissed';

// Common English words that must NEVER be auto-linked case-insensitively
const GENERIC_ENGLISH_BLOCKLIST = new Set([
  'a', 'an', 'as', 'at', 'be', 'by', 'do', 'go', 'if', 'in', 'is', 'it', 'no', 'of', 'on', 'or', 'so', 'to', 'up', 'us', 'we',
  'act', 'ada', 'add', 'age', 'aid', 'aim', 'air', 'ali', 'all', 'alt', 'and', 'any', 'api', 'arc', 'are', 'arm', 'art', 'ast',
  'bad', 'bar', 'bat', 'bet', 'big', 'bit', 'box', 'bud', 'bug', 'but', 'can', 'cap', 'car', 'cat', 'cls', 'cut', 'dar', 'day',
  'did', 'dig', 'dog', 'dot', 'dub', 'end', 'era', 'far', 'fat', 'few', 'fit', 'fix', 'for', 'gap', 'gas', 'get', 'got', 'had',
  'has', 'hat', 'her', 'him', 'his', 'hit', 'hot', 'how', 'ind', 'ira', 'jam', 'key', 'kit', 'let', 'log', 'lot', 'low', 'man',
  'map', 'mat', 'max', 'may', 'men', 'met', 'new', 'not', 'now', 'off', 'old', 'one', 'our', 'out', 'own', 'pad', 'pan', 'pat',
  'pay', 'peg', 'per', 'pin', 'pit', 'pot', 'put', 'ran', 'rat', 'raw', 'red', 'ret', 'run', 'sar', 'sat', 'saw', 'say', 'see',
  'set', 'she', 'sit', 'six', 'sum', 'tag', 'tam', 'ten', 'the', 'tip', 'too', 'top', 'try', 'two', 'use', 'via', 'was', 'way',
  'who', 'why', 'win', 'won', 'yes', 'yet', 'you',
  'acid', 'base', 'bind', 'cell', 'core', 'data', 'dose', 'drug', 'fold', 'gain', 'gene', 'half', 'head', 'heat', 'high',
  'hook', 'kill', 'line', 'link', 'live', 'lock', 'long', 'loop', 'loss', 'mark', 'mass', 'mice', 'mode', 'more', 'most',
  'name', 'near', 'next', 'node', 'open', 'oral', 'pair', 'part', 'path', 'peak', 'pill', 'plan', 'pool', 'port', 'pump',
  'push', 'race', 'rate', 'real', 'rest', 'ring', 'risk', 'role', 'rule', 'safe', 'salt', 'same', 'scan', 'self', 'show',
  'side', 'sign', 'site', 'size', 'skin', 'slow', 'step', 'stop', 'tail', 'take', 'talk', 'task', 'team', 'term', 'test',
  'text', 'time', 'tool', 'trap', 'tree', 'true', 'tube', 'turn', 'type', 'unit', 'very', 'view', 'wall', 'warm', 'wave',
  'weak', 'wide', 'wild', 'wire', 'work', 'year', 'zero',
  'cells', 'drugs', 'genes', 'rates', 'doses', 'tumor', 'tumors', 'cancer', 'cancers', 'protein', 'proteins', 'target', 'targets',
  'blood', 'brain', 'liver', 'heart', 'colon', 'breast', 'lung', 'bone', 'body', 'stage', 'stages', 'phase', 'phases',
  'trial', 'trials', 'mouse', 'human', 'humans', 'tissue', 'tissues', 'organ', 'organs', 'signal', 'signals',
  'pathway', 'pathways', 'switch', 'switches', 'bridge', 'bridges', 'walls', 'brake', 'brakes', 'local', 'system', 'systems',
  'model', 'models', 'level', 'levels', 'class', 'classes', 'family', 'families', 'group', 'groups', 'state', 'states',
  'shape', 'scale', 'speed', 'force', 'power', 'light', 'water', 'repair', 'growth', 'stress', 'damage', 'escape',
  'immune', 'normal', 'active', 'silent', 'stable', 'simple', 'single', 'double', 'triple', 'random', 'direct', 'global',
  'living', 'broken', 'safety', 'pocket', 'pockets', 'surface', 'membrane', 'nucleus', 'clinical', 'therapy', 'therapies',
  'medicine', 'medicines', 'patient', 'patients', 'treatment', 'treatments', 'response', 'responses', 'survival',
  'resistance', 'toxicity', 'toxicities', 'mutation', 'mutations', 'mutant', 'mutants', 'driver', 'drivers',
  'receptor', 'receptors', 'inhibitor', 'inhibitors', 'antibody', 'antibodies', 'molecule', 'molecules',
  'peptide', 'peptides', 'complex', 'complexes', 'enzyme', 'enzymes', 'binder', 'binders', 'blocker', 'blockers',
  'marker', 'markers', 'factory', 'factories', 'disease', 'diseases', 'lineage', 'lineages', 'clone', 'clones',
  'branch', 'branches', 'trunk', 'trunks', 'pills', 'study', 'studies', 'design', 'method', 'assay', 'assays',
  'screen', 'screens', 'panel', 'matrix', 'atlas', 'chart', 'table', 'figure', 'chapter', 'section',
]);

// Function words ignored on accidental desktop double-click (never triggers empty search noise)
const DBLCLICK_STOPWORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'because', 'been', 'before', 'being', 'between', 'both', 'but', 'by',
  'can', 'could', 'did', 'do', 'does', 'done', 'during', 'each', 'even', 'every', 'for', 'from', 'had', 'has', 'have',
  'having', 'he', 'her', 'here', 'hers', 'him', 'his', 'how', 'however', 'if', 'in', 'instead', 'into', 'is', 'it',
  'its', 'just', 'like', 'make', 'many', 'may', 'more', 'most', 'much', 'must', 'neither', 'no', 'nor', 'not', 'now',
  'of', 'off', 'often', 'on', 'once', 'one', 'only', 'onto', 'or', 'other', 'our', 'out', 'over', 'own', 'rather',
  'same', 'she', 'should', 'since', 'so', 'some', 'still', 'such', 'than', 'that', 'the', 'their', 'them', 'then',
  'there', 'these', 'they', 'this', 'those', 'though', 'through', 'thus', 'to', 'too', 'two', 'under', 'until', 'up',
  'us', 'very', 'was', 'way', 'we', 'well', 'were', 'what', 'when', 'where', 'whereas', 'which', 'while', 'who', 'whom',
  'whose', 'why', 'will', 'with', 'within', 'without', 'would', 'yet', 'you', 'your',
]);

// Safe all-caps / mixed-case acronyms whose plural + 's' is also unambiguous in prose
const AUTO_PLURAL_ALLOW = new Set([
  'PROTAC', 'LYTAC', 'AbTAC', 'ADC', 'TCE', 'BiTE', 'ImmTAC', 'CAR-T', 'TCR-T',
  'Treg', 'MDSC', 'CAF', 'TAM', 'DC', 'DEL', 'VHH', 'LNP', 'ASD', 'mAb', 'TKI', 'SERD', 'PARPi',
  'RTK', 'NRTK', 'GPCR', 'TF', 'DUB', 'HDAC', 'MMP', 'TIMP', 'PDO', 'PDX', 'CDX',
  'DSB', 'SSB', 'CTL', 'ISAC', 'TRUCK', 'TRACTr', 'nnAA', 'ADA', 'irAE', 'CQA', 'DTP',
]);

// Countable scientific noun endings eligible for safe automatic +s pluralization (>= 5 chars)
const COUNTABLE_SCIENTIFIC_SUFFIX_RE =
  /(?:oma|cyte|blast|phage|phil|some|mere|clone|gene|zyme|kine|stat|tide|cide|oid|ase|mutation|translocation|deletion|amplification|fusion|interaction|lesion|alteration|aberration|variation|infusion|injection|reaction|receptor|inhibitor|suppressor|effector|regulator|transporter|remodeler|degrader|linker|binder|blocker|marker|driver|persister|checkpoint|organoid|subclone|protease|kinase|phosphatase|macrophage|lymphocyte|cytokine|chemokine|pericyte|megakaryocyte|hepatocyte|cardiomyocyte|podocyte|pneumocyte|enterocyte|erythrocyte|cholangiocyte|neutrophil|fibroblast|ribosome|proteasome|lysosome|endosome|autophagosome|telomere|neoantigen|antigen|mitogen|oncometabolite|metabolite|variant|mutant|ligand|substrate|electrophile|warhead|payload|scaffold|fragment|peptide|protein|enzyme|channel|domain|bromodomain|motif|pocket|bridge|pathway|circuit|network|cascade|model|assay|trial|cohort|primate|xenograft|bioreactor|particle|vesicle|lipid|conjugate|prodrug|analog|mimetic|agonist|antagonist|modulator|corrector|stabilizer|engager|depleter|vaccine|virus|vector|codon|exon|intron|allele|chromosome|histone|nucleosome|microtubule|junction|barrier|membrane|organelle|granule|tubule|crypt|vessel|capillary|tumor|event|syndrome|cancer|depot|regimen|window|attribute|endpoint|biomarker|signature|compound|molecule|macrocycle|helicon|biologic|chaperone|cathepsin|integrin|cadherin|serpin|chelator|cell|neuron|break|fork|point)$/i;

// Countable -y -> -ies scientific nouns
const COUNTABLE_Y_NOUN_RE =
  /(?:antibody|nanobody|minibody|diabody|therapy|malignancy|toxicity|modality|factory|library|cavity|artery|colony|biopsy|strategy|dependency|vulnerability|deficiency|retinopathy|neuropathy|affinity|specificity|liability|property|moiety)$/i;

// Countable -ies -> -y reverse singularization
const COUNTABLE_IES_NOUN_RE =
  /(?:antibodies|nanobodies|minibodies|diabodies|therapies|malignancies|toxicities|modalities|factories|libraries|cavities|arteries|colonies|biopsies|strategies|dependencies|vulnerabilities|deficiencies|retinopathies|neuropathies|affinities|specificities|liabilities|properties|moieties)$/i;

// HTML tags inside which we must NEVER inject .dig-term buttons
const SKIP_TAG_NAMES = new Set([
  'a', 'button', 'summary', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'kbd', 'script', 'style', 'svg', 'option', 'select', 'textarea', 'input', 'title',
]);

// Void HTML tags that never close
const VOID_TAG_NAMES = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr',
]);

// Block boundaries that reset per-paragraph / per-row / per-card deduplication
const BLOCK_RESET_TAGS = new Set([
  'p', 'li', 'tr', 'article', 'section', 'blockquote', 'dd', 'figcaption',
]);

let loaded = false;
let entriesById = new Map();
let allEntries = [];
let aliasLookup = new Map(); // normalized lowerAlias -> [{ alias, id, caseSensitive }]
let masterRegex = null;
let pageTermIds = new Set();

// Sheet UI state
let sheetMounted = false;
let sheetBackdropEl = null;
let sheetEl = null;
let sheetContentEl = null;
let onNavigateRouteCb = null;
let sheetOpen = false;
let currentMode = 'term'; // 'term' | 'browse'
let currentTermId = null;
let browseTab = 'page'; // 'page' | 'all'
let browseQuery = '';
let browseCategory = 'all';
let browseOriginHint = ''; // optional banner when opened from desktop dblclick
let historyStack = []; // [{ mode, id, label, browseQuery?, browseTab? }]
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

function normalizeAliasKey(str) {
  return String(str ?? '')
    .trim()
    .toLowerCase()
    .replace(/[–‑]/g, '-')
    .replace(/’/g, "'");
}

function normalizeCaseText(str) {
  return String(str ?? '')
    .trim()
    .replace(/[–‑]/g, '-')
    .replace(/’/g, "'");
}

function escapeRegExp(str) {
  return str
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/[-–‑]/g, '[-–‑]')
    .replace(/['’]/g, "['’]");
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
    // Short tokens (e.g. AR, OS, ER, MET, KIT, RET, MYC, ALK, RAS, WNT, JAK, STAT, SMAD, PK, PD, CR, PR, IV, SC)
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
    // Allow ONLY if case-sensitive AND has at least one uppercase letter or non-alpha symbol (e.g. "MET", "KIT", "RET", "OS", "AR", "MAX", "DEL", "TAM", "BET", "DUB")
    if (!caseSensitive) return false;
    if (trimmed === lower) return false;
  }
  return true;
}

/**
 * Generates safe plural & singular morphological variants for multi-char (>= 5)
 * scientific nouns and noun phrases while respecting GENERIC_ENGLISH_BLOCKLIST.
 */
function generateMorphVariants(alias, caseSensitive) {
  const variants = [];
  const trimmed = String(alias || '').trim();
  if (!trimmed) return variants;

  // 1. Safe explicit acronym plurals (PROTACs, ADCs, TCEs, Tregs, RTKs, MMPs, etc.)
  if (AUTO_PLURAL_ALLOW.has(trimmed)) {
    variants.push({ text: `${trimmed}s`, caseSensitive: true });
    return variants;
  }

  if (trimmed.length < 5) return variants;

  // Only generate English noun inflections when the final word is lowercase-ending (>= 4 chars)
  const wordMatch = trimmed.match(/^(.*?)([A-Za-z][a-z]{3,})$/);
  if (!wordMatch) return variants;

  const prefix = wordMatch[1];
  const lastWord = wordMatch[2];
  const lastLower = lastWord.toLowerCase();
  const hasPrefix = prefix.trim().length > 0;

  // Irregular scientific plurals & singulars
  if (lastLower === 'metastasis') {
    variants.push({ text: `${prefix}${lastWord.slice(0, -3)}ses`, caseSensitive: false });
    return variants;
  }
  if (lastLower === 'metastases') {
    variants.push({ text: `${prefix}${lastWord.slice(0, -3)}sis`, caseSensitive: false });
    return variants;
  }
  if (lastLower === 'hypothesis') {
    variants.push({ text: `${prefix}${lastWord.slice(0, -3)}ses`, caseSensitive: false });
    return variants;
  }
  if (lastLower === 'mouse' && hasPrefix) {
    variants.push({ text: `${prefix}${lastWord[0] === 'M' ? 'Mice' : 'mice'}`, caseSensitive: false });
    return variants;
  }
  if (lastLower === 'matrix' && hasPrefix) {
    variants.push({ text: `${prefix}${lastWord.slice(0, -2)}ices`, caseSensitive: false });
    return variants;
  }
  if (lastLower === 'index' && hasPrefix) {
    variants.push({ text: `${prefix}${lastWord.slice(0, -2)}ices`, caseSensitive: false });
    return variants;
  }
  if (lastLower === 'micronucleus') {
    variants.push({ text: `${prefix}${lastWord.slice(0, -2)}i`, caseSensitive: false });
    return variants;
  }
  if (lastLower === 'micronuclei') {
    variants.push({ text: `${prefix}${lastWord.slice(0, -1)}us`, caseSensitive: false });
    return variants;
  }

  // Already plural -ies -> -y singular
  if (COUNTABLE_IES_NOUN_RE.test(lastLower)) {
    variants.push({ text: `${prefix}${lastWord.slice(0, -3)}y`, caseSensitive });
    return variants;
  }

  // Countable -y -> -ies plural
  if (COUNTABLE_Y_NOUN_RE.test(lastLower)) {
    variants.push({ text: `${prefix}${lastWord.slice(0, -1)}ies`, caseSensitive });
    return variants;
  }

  // Countable -ch / -sh / -x -> +es (only for multi-word scientific phrases or specific nouns)
  if (/(?:complex|branch|switch|batch|rash)$/i.test(lastLower) && hasPrefix) {
    variants.push({ text: `${prefix}${lastWord}es`, caseSensitive });
    return variants;
  }

  // Already plural ending in -s -> try safe singular if stem matches countable scientific suffix
  if (lastLower.endsWith('s') && !lastLower.endsWith('ss') && !lastLower.endsWith('is') && !lastLower.endsWith('us')) {
    const stem = lastWord.slice(0, -1);
    if (stem.length >= 4 && COUNTABLE_SCIENTIFIC_SUFFIX_RE.test(stem.toLowerCase())) {
      const singularCandidate = `${prefix}${stem}`;
      if (singularCandidate.length >= 5) {
        variants.push({ text: singularCandidate, caseSensitive });
      }
    }
    return variants;
  }

  // Countable scientific noun -> +s plural
  if (COUNTABLE_SCIENTIFIC_SUFFIX_RE.test(lastLower)) {
    variants.push({ text: `${prefix}${lastWord}s`, caseSensitive });
  }

  return variants;
}

function resolveCandidateFromMap(matchedText, lookupMap) {
  const key = normalizeAliasKey(matchedText);
  const candidates = lookupMap.get(key);
  if (!candidates || !candidates.length) return null;

  const normMatched = normalizeCaseText(matchedText);
  // Prefer exact-case match first
  for (const c of candidates) {
    if (normalizeCaseText(c.alias) === normMatched) {
      return c;
    }
  }
  // Otherwise allow first case-insensitive candidate
  for (const c of candidates) {
    if (!c.caseSensitive) return c;
  }
  return null;
}

function resolveCandidateEntry(matchedText) {
  return resolveCandidateFromMap(matchedText, aliasLookup);
}

function buildMatcherIndex() {
  aliasLookup = new Map();
  const uniquePatternMap = new Map(); // normalized key -> canonical alias string

  const registerAlias = (rawAlias, entryId, entryCaseSensitive, { isAutoVariant = false } = {}) => {
    const alias = String(rawAlias || '').trim();
    if (!alias) return false;
    const caseSensitive = shouldEnforceCaseSensitivity(alias, entryCaseSensitive);
    if (!isSafeAlias(alias, caseSensitive)) return false;

    const key = normalizeAliasKey(alias);
    // Explicit aliases from data modules always take priority over auto-generated variants
    if (isAutoVariant && aliasLookup.has(key)) return false;

    if (!aliasLookup.has(key)) aliasLookup.set(key, []);
    const list = aliasLookup.get(key);
    if (!list.some((item) => item.id === entryId && item.alias === alias)) {
      list.push({ alias, id: entryId, caseSensitive });
    }
    if (!uniquePatternMap.has(key)) {
      uniquePatternMap.set(key, alias);
    }
    return true;
  };

  // Pass 1: Register all explicit aliases from all 5 loaded data modules
  for (const entry of allEntries) {
    const aliases = Array.isArray(entry.aliases) && entry.aliases.length ? entry.aliases : [entry.term];
    for (const raw of aliases) {
      registerAlias(raw, entry.id, entry.caseSensitive, { isAutoVariant: false });
    }
  }

  // Safe fallback bridge for YAP (in Hippo/YAP-TEAD) if not already claimed by any module
  if (entriesById.has('yap1-taz') && !aliasLookup.has('yap')) {
    registerAlias('YAP', 'yap1-taz', true, { isAutoVariant: true });
  }

  // Pass 2: Register safe morphological plurals & singulars without overriding explicit aliases
  for (const entry of allEntries) {
    const aliases = Array.isArray(entry.aliases) && entry.aliases.length ? entry.aliases : [entry.term];
    for (const raw of aliases) {
      const a = String(raw || '').trim();
      const baseCS = shouldEnforceCaseSensitivity(a, entry.caseSensitive);
      const variants = generateMorphVariants(a, baseCS);
      for (const v of variants) {
        registerAlias(v.text, entry.id, v.caseSensitive, { isAutoVariant: true });
      }
    }
  }

  // Pass 3: Filter compound slash aliases (e.g. "WNT/β-catenin", "JAK/STAT", "MAPK/ERK", "PK/PD")
  // out of masterRegex ONLY when every slash-separated segment already maps independently to
  // distinct entries — so each individual scientific term inside `<code>` chips & prose is tappable!
  // Atomic slashed terms (e.g. BRCA1/2, MEK1/2, MMP-2/9/14, G1/S, YAP1/TAZ, TCF/LEF) stay intact.
  const regexAliases = [];
  for (const alias of uniquePatternMap.values()) {
    if (alias.includes('/')) {
      const segments = alias.split('/').map((s) => s.trim()).filter(Boolean);
      if (segments.length >= 2) {
        const resolvedIds = segments.map((seg) => resolveCandidateFromMap(seg, aliasLookup)?.id || null);
        if (resolvedIds.every(Boolean) && new Set(resolvedIds).size >= 2) {
          continue;
        }
      }
    }
    regexAliases.push(alias);
  }

  // Sort longest aliases first so multi-word phrases & specific variants win over substrings
  const sortedAliases = regexAliases.sort((a, b) => b.length - a.length || a.localeCompare(b));
  if (!sortedAliases.length) {
    masterRegex = null;
    return;
  }

  const alternation = sortedAliases.map(escapeRegExp).join('|');
  // Unicode-aware letter/digit boundary so hyphenated, Greek, '+', and slash-separated terms match cleanly
  masterRegex = new RegExp(
    `(?<![A-Za-z0-9_\\u0370-\\u03FF])(?:${alternation})(?![A-Za-z0-9_\\u0370-\\u03FF])`,
    'gi'
  );
}

/**
 * Defensively loads all 5 Dig Deeper data modules (~700+ hardcore entries).
 * Safe to call repeatedly; returns per-module and total counts once merged.
 */
export async function loadDigDeeperData() {
  if (loaded) {
    return { count: allEntries.length };
  }

  const [bioRes, drugRes, pathRes, targetRes, pharmRes] = await Promise.allSettled([
    import('./data/dig_deeper_biology.js'),
    import('./data/dig_deeper_drugs_trials.js'),
    import('./data/dig_deeper_pathways_cancer.js'),
    import('./data/dig_deeper_targets_immune.js'),
    import('./data/dig_deeper_pharma_tox.js'),
  ]);

  const bioList =
    bioRes.status === 'fulfilled' && Array.isArray(bioRes.value?.DIG_DEEPER_BIOLOGY)
      ? bioRes.value.DIG_DEEPER_BIOLOGY
      : [];
  const drugList =
    drugRes.status === 'fulfilled' && Array.isArray(drugRes.value?.DIG_DEEPER_DRUGS)
      ? drugRes.value.DIG_DEEPER_DRUGS
      : [];
  const pathList =
    pathRes.status === 'fulfilled' && Array.isArray(pathRes.value?.DIG_DEEPER_PATHWAYS_CANCER)
      ? pathRes.value.DIG_DEEPER_PATHWAYS_CANCER
      : [];
  const targetList =
    targetRes.status === 'fulfilled' && Array.isArray(targetRes.value?.DIG_DEEPER_TARGETS_IMMUNE)
      ? targetRes.value.DIG_DEEPER_TARGETS_IMMUNE
      : [];
  const pharmList =
    pharmRes.status === 'fulfilled' && Array.isArray(pharmRes.value?.DIG_DEEPER_PHARMA_TOX)
      ? pharmRes.value.DIG_DEEPER_PHARMA_TOX
      : [];

  entriesById = new Map();
  for (const item of [...bioList, ...drugList, ...pathList, ...targetList, ...pharmList]) {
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
    pathwaysCount: pathList.length,
    targetsCount: targetList.length,
    pharmaCount: pharmList.length,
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

/**
 * Annotates an HTML string with subtle dotted `.dig-term` buttons.
 * - Never corrupts HTML tags, attributes, HTML entities, <a> links, <button>, headings, or existing .dig-term elements.
 * - Default `maxTerms = Infinity` (zero artificial choke cap starving later paragraphs).
 * - Default `perBlock = true`: resets seen-set per paragraph (`<p>`), list item (`<li>`), table row (`<tr>`),
 *   or card (`<article>`), so every distinct scientific term is cleanly underlined ONCE right where you read.
 */
export function annotateDigDeeperHtml(htmlString, seenSet = new Set(), options = {}) {
  const html = String(htmlString ?? '');
  if (!html || !masterRegex || !allEntries.length) return html;

  const maxTerms = options.maxTerms !== undefined ? options.maxTerms : Infinity;
  const excludeIds = options.excludeIds instanceof Set ? options.excludeIds : null;
  const recordOnPage = options.recordOnPage !== false;
  const perBlock = options.perBlock !== false;

  let activeSeen = seenSet instanceof Set ? seenSet : new Set();
  let totalLinked = 0;

  if (totalLinked >= maxTerms) return html;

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
        if (perBlock && skipStack.length === 0 && BLOCK_RESET_TAGS.has(tagName)) {
          activeSeen = new Set();
        }
      } else if (!isSelfClosing && tagName && !VOID_TAG_NAMES.has(tagName)) {
        const hasSkipClass = /\bclass\s*=\s*["'][^"']*\b(dig-term|no-dig|badge)\b/i.test(tok);
        if (
          SKIP_TAG_NAMES.has(tagName) ||
          hasSkipClass ||
          (skipStack.length > 0 && skipStack[skipStack.length - 1] === tagName)
        ) {
          skipStack.push(tagName);
        } else if (perBlock && skipStack.length === 0 && BLOCK_RESET_TAGS.has(tagName)) {
          activeSeen = new Set();
        }
      }
      continue;
    }

    if (skipStack.length > 0) continue;
    if (totalLinked >= maxTerms) continue;
    if (!/[A-Za-z0-9\u0370-\u03FF]/.test(tok)) continue;

    // Split text node around HTML entities so we never match inside &amp;, &lt;, etc.
    const parts = tok.split(/(&(?:[a-zA-Z0-9]+|#\d+|#x[0-9a-fA-F]+);)/g);
    let changed = false;

    for (let p = 0; p < parts.length; p += 1) {
      const seg = parts[p];
      if (!seg || (seg.startsWith('&') && seg.endsWith(';'))) continue;
      if (totalLinked >= maxTerms) break;
      if (!/[A-Za-z0-9\u0370-\u03FF]/.test(seg)) continue;

      masterRegex.lastIndex = 0;
      const replaced = seg.replace(masterRegex, (match) => {
        if (totalLinked >= maxTerms) return match;
        const cand = resolveCandidateEntry(match);
        if (!cand) return match;
        if (excludeIds && excludeIds.has(cand.id)) return match;
        if (activeSeen.has(cand.id)) return match;

        activeSeen.add(cand.id);
        totalLinked += 1;
        if (recordOnPage) pageTermIds.add(cand.id);
        return `<button type="button" class="dig-term" data-dig-id="${escapeHtml(cand.id)}" aria-haspopup="dialog">${match}</button>`;
      });

      if (replaced !== seg) {
        parts[p] = replaced;
        changed = true;
      }
    }

    if (changed) {
      tokens[i] = parts.join('');
    }
  }

  return tokens.join('');
}

/**
 * Safely annotates text nodes inside mounted `.figure-caption` elements without
 * destroying existing child references or event listeners.
 */
export function annotateDigDeeperElement(rootEl, options = {}) {
  if (!rootEl || !masterRegex || !allEntries.length) return;
  const targets = rootEl.matches?.('.figure-caption')
    ? [rootEl]
    : Array.from(rootEl.querySelectorAll('.figure-caption'));

  for (const el of targets) {
    if (el.dataset.digAnnotated === '1') continue;
    const seen = new Set();
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !/[A-Za-z0-9\u0370-\u03FF]/.test(node.nodeValue)) {
          return NodeFilter.FILTER_REJECT;
        }
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest('a, button, .dig-term, .no-dig, .badge, kbd, script, style, svg')) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    });

    const textNodes = [];
    let cur = walker.nextNode();
    while (cur) {
      textNodes.push(cur);
      cur = walker.nextNode();
    }

    for (const tn of textNodes) {
      const escaped = escapeHtml(tn.nodeValue);
      const annotated = annotateDigDeeperHtml(escaped, seen, { ...options, perBlock: false });
      if (annotated !== escaped) {
        const frag = document.createRange().createContextualFragment(annotated);
        tn.parentNode?.replaceChild(frag, tn);
      }
    }
    el.dataset.digAnnotated = '1';
  }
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
      <span class="dig-hint-text">Tap any <span class="dig-hint-sample">dotted term</span> (or double-click any word) to dig deeper into ${escapeHtml(allEntries.length)} hardcore biochemistry, target &amp; clinical cards.</span>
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

  // Allow full nested drilling across plainSummary, hardcoreMechanism, and clinicalEngineering!
  const plainHtml = annotateDigDeeperHtml(formatInlineLite(entry.plainSummary || ''), new Set(), {
    excludeIds: selfExclude,
    recordOnPage: false,
  });
  const hardcoreHtml = annotateDigDeeperHtml(formatInlineLite(entry.hardcoreMechanism || ''), new Set(), {
    excludeIds: selfExclude,
    recordOnPage: false,
  });
  const clinicalHtml = annotateDigDeeperHtml(formatInlineLite(entry.clinicalEngineering || ''), new Set(), {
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

function scoreEntryForQuery(entry, qNorm) {
  const termLow = normalizeAliasKey(entry.term);
  const aliasesLow = (entry.aliases || []).map(normalizeAliasKey);
  if (termLow === qNorm || aliasesLow.includes(qNorm)) return 100;
  if (termLow.startsWith(qNorm) || aliasesLow.some((a) => a.startsWith(qNorm))) return 75;
  if (termLow.includes(qNorm) || aliasesLow.some((a) => a.includes(qNorm))) return 55;
  const metaHay = `${entry.category || ''} ${entry.specs || ''}`.toLowerCase();
  if (metaHay.includes(qNorm)) return 30;
  const bodyHay = `${entry.plainSummary || ''} ${entry.hardcoreMechanism || ''} ${entry.clinicalEngineering || ''}`.toLowerCase();
  if (bodyHay.includes(qNorm)) return 12;
  return 0;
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

  const qNorm = normalizeAliasKey(browseQuery);
  if (qNorm) {
    const scored = [];
    for (const e of base) {
      const score = scoreEntryForQuery(e, qNorm);
      if (score > 0) scored.push({ entry: e, score });
    }
    scored.sort((a, b) => b.score - a.score || String(a.entry.term).localeCompare(String(b.entry.term), 'en', { sensitivity: 'base' }));
    return scored.map((s) => s.entry);
  }
  return base;
}

function renderBrowseListHtml() {
  const list = getBrowseFilteredEntries();
  const originBanner =
    browseOriginHint && browseQuery.trim()
      ? `<div class="dig-search-banner mono">
           <span>Deep-drill lookup for “<strong>${escapeHtml(browseQuery.trim())}</strong>” · ${list.length} matching ${list.length === 1 ? 'card' : 'cards'}</span>
         </div>`
      : '';

  if (!list.length) {
    return `${originBanner}
      <div class="dig-empty-note mono">
        <p style="margin:0 0 10px;">No exact match for “${escapeHtml(browseQuery)}” in ${allEntries.length} hardcore cards.</p>
        ${
          browseQuery.trim()
            ? `<button type="button" class="dig-clear-search-btn" data-dig-clear-search>Clear filter &amp; browse all ${allEntries.length} cards</button>`
            : ''
        }
      </div>`;
  }
  return (
    originBanner +
    list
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
      .join('')
  );
}

function renderBrowseShellHtml() {
  const pageCount = pageTermIds.size;
  const prevItem = historyStack.length ? historyStack[historyStack.length - 1] : null;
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
        ${
          prevItem
            ? `<button type="button" class="dig-back-btn" data-dig-back>← Back to ${escapeHtml(prevItem.label)}</button>`
            : `<span class="dig-cat-pill mono">DIG DEEPER · HARDCORE ENCYCLOPEDIA</span>`
        }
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
          placeholder="Search ${allEntries.length} pathways, genes, drugs, toxicities, trials…"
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
      resetSheetScrollTop();
      return;
    }
  }

  sheetContentEl.innerHTML = renderBrowseShellHtml();
  wireSheetContentEvents();
  resetSheetScrollTop();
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
      if (prev.browseQuery !== undefined) browseQuery = prev.browseQuery;
      if (prev.browseTab !== undefined) browseTab = prev.browseTab;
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
    browseOriginHint = '';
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
      browseOriginHint = '';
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
      historyStack.push({
        mode: 'browse',
        id: null,
        label: browseQuery.trim() ? `“${browseQuery.trim()}”` : 'Glossary',
        browseQuery,
        browseTab,
      });
      currentMode = 'term';
      currentTermId = id;
      renderSheetContent();
    });
  });

  container.querySelector('[data-dig-clear-search]')?.addEventListener('click', () => {
    browseQuery = '';
    browseOriginHint = '';
    browseCategory = 'all';
    browseTab = 'all';
    renderSheetContent();
  });
}

function syncMobileSheetViewport() {
  if (!sheetEl) return;
  if (window.innerWidth > 960) {
    sheetEl.style.removeProperty('--dig-vv-height');
    sheetEl.style.removeProperty('--dig-vv-top');
    sheetEl.style.removeProperty('--dig-safe-top');
    return;
  }
  const vv = window.visualViewport;
  const visH = vv && vv.height > 120 ? vv.height : window.innerHeight;
  const vvTop = vv && typeof vv.offsetTop === 'number' ? Math.max(0, vv.offsetTop) : 0;
  const topClearance = visH < 480 ? 24 : 56;
  sheetEl.style.setProperty('--dig-vv-height', `${Math.round(visH)}px`);
  sheetEl.style.setProperty('--dig-vv-top', `${Math.round(vvTop)}px`);
  sheetEl.style.setProperty('--dig-safe-top', `calc(env(safe-area-inset-top, 0px) + ${topClearance}px)`);
}

function resetSheetScrollTop() {
  const scrollEl = sheetContentEl?.querySelector('.dig-sheet-scroll');
  if (scrollEl) {
    scrollEl.scrollTop = 0;
  }
}

function showSheet() {
  if (!sheetBackdropEl || !sheetEl) return;
  if (!sheetOpen) {
    lastFocusedEl = document.activeElement;
  }
  sheetOpen = true;
  syncMobileSheetViewport();
  sheetBackdropEl.hidden = false;
  sheetEl.hidden = false;
  sheetEl.style.transform = '';
  document.body.classList.add('dig-sheet-open');
  resetSheetScrollTop();
  // Force layout flush so WebKit/iOS Safari reliably runs the slide-up transition from translateY(100%)
  void sheetEl.offsetHeight;
  requestAnimationFrame(() => {
    if (!sheetOpen) return;
    syncMobileSheetViewport();
    sheetBackdropEl.classList.add('is-open');
    sheetEl.classList.add('is-open');
    resetSheetScrollTop();
  });
  // Re-sync after mobile Safari / Chrome address-bar transitions settle
  setTimeout(() => {
    if (sheetOpen) syncMobileSheetViewport();
  }, 80);
  setTimeout(() => {
    if (sheetOpen) syncMobileSheetViewport();
  }, 280);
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
  browseOriginHint = '';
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
  browseOriginHint = '';
  browseTab = initialTab === 'page' && pageTermIds.size > 0 ? 'page' : 'all';
  renderSheetContent();
  showSheet();
}

export function openDigDeeperSearch(query = '', { pushHistory = false, fromDoubleClick = false } = {}) {
  if (!sheetMounted) initDigDeeperSheet();
  if (pushHistory && sheetOpen && currentMode === 'term' && currentTermId) {
    const prev = entriesById.get(currentTermId);
    if (prev) {
      historyStack.push({ mode: 'term', id: prev.id, label: prev.term });
    }
  } else if (!pushHistory) {
    historyStack = [];
  }
  currentMode = 'browse';
  currentTermId = null;
  browseQuery = String(query || '').trim();
  browseCategory = 'all';
  browseTab = 'all';
  browseOriginHint = fromDoubleClick ? 'dblclick' : '';
  renderSheetContent();
  showSheet();
}

// ============================================================================
// Desktop Double-Click Deep-Drill Resolver ("Double-Click Into Anything")
// ============================================================================

function cleanSelectionToken(raw) {
  return String(raw || '')
    .trim()
    .replace(/^[\s.,;:!?()[\]{}"'“”‘’`~–—/]+|[\s.,;:!?()[\]{}"'“”‘’`~–—/]+$/g, '');
}

function extractExpandedTokenAtSelection(sel, fallbackWord) {
  try {
    if (!sel || !sel.rangeCount) return fallbackWord;
    const range = sel.getRangeAt(0);
    const node = range.startContainer;
    if (!node || node.nodeType !== Node.TEXT_NODE) return fallbackWord;
    const text = node.textContent || '';
    let start = range.startOffset;
    let end = range.endOffset;
    const isTokenChar = (ch) => /[A-Za-z0-9_\u0370-\u03FF\-–‑.+']/.test(ch);
    while (start > 0 && isTokenChar(text[start - 1])) start -= 1;
    while (end < text.length && isTokenChar(text[end])) end += 1;
    const expanded = cleanSelectionToken(text.slice(start, end));
    return expanded && expanded.length <= 48 ? expanded : fallbackWord;
  } catch (_e) {
    return fallbackWord;
  }
}

function resolveDirectDblClickEntry(word, expandedToken) {
  const probes = [];
  if (expandedToken && expandedToken !== word) probes.push(expandedToken);
  probes.push(word);

  // 1. Exact alias lookup (respecting case-sensitivity rules for short tokens)
  for (const probe of probes) {
    const cand = resolveCandidateEntry(probe);
    if (cand && entriesById.has(cand.id)) {
      return entriesById.get(cand.id);
    }
  }

  // 2. Exact match on entry.term or alias (case-insensitive for >= 4-char tokens)
  for (const probe of probes) {
    const norm = normalizeAliasKey(probe);
    if (norm.length < 4) continue;
    for (const entry of allEntries) {
      if (normalizeAliasKey(entry.term) === norm) return entry;
      if ((entry.aliases || []).some((a) => normalizeAliasKey(a) === norm)) return entry;
    }
  }

  // 3. Stem / singular-plural match (e.g. double-clicking a plural or singular form)
  for (const probe of probes) {
    const norm = normalizeAliasKey(probe);
    if (norm.length < 4) continue;
    const stems = new Set();
    if (norm.endsWith('ies') && norm.length >= 5) stems.add(`${norm.slice(0, -3)}y`);
    if (norm.endsWith('ses') && norm.length >= 5) stems.add(`${norm.slice(0, -3)}sis`);
    if (norm.endsWith('es') && norm.length >= 5) stems.add(norm.slice(0, -2));
    if (norm.endsWith('s') && norm.length >= 5) stems.add(norm.slice(0, -1));
    stems.add(`${norm}s`);
    for (const stem of stems) {
      const candidates = aliasLookup.get(stem);
      if (candidates && candidates.length) {
        const match = candidates.find((c) => !c.caseSensitive) || candidates[0];
        if (match && entriesById.has(match.id)) return entriesById.get(match.id);
      }
    }
  }

  // 4. Single unambiguous term/alias substring match for >= 5-char scientific words
  const wordNorm = normalizeAliasKey(word);
  if (wordNorm.length >= 5 && !DBLCLICK_STOPWORDS.has(wordNorm)) {
    const hits = allEntries.filter(
      (e) =>
        normalizeAliasKey(e.term).includes(wordNorm) ||
        (e.aliases || []).some((a) => normalizeAliasKey(a).includes(wordNorm))
    );
    if (hits.length === 1) return hits[0];
  }

  return null;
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
      if (e.target.closest('button, a, input, select, textarea')) return;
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
 * Mounts the Dig Deeper sheet/drawer DOM and registers global delegation for:
 * 1. Single-tap / single-click on any `.dig-term` (in prose or nested inside the sheet)
 * 2. Desktop double-click on ANY word/phrase inside `.reading-container` or `.dig-sheet-scroll`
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

  const onViewportChange = () => {
    if (sheetOpen) syncMobileSheetViewport();
  };
  window.addEventListener('resize', onViewportChange, { passive: true });
  window.addEventListener('orientationchange', onViewportChange, { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', onViewportChange, { passive: true });
    window.visualViewport.addEventListener('scroll', onViewportChange, { passive: true });
  }

  // Global event delegation for tapping any `.dig-term` anywhere in the page OR nested inside the sheet
  document.addEventListener('click', (e) => {
    const termBtn = e.target.closest?.('.dig-term[data-dig-id]');
    if (!termBtn) return;
    e.preventDefault();
    e.stopPropagation();
    const id = termBtn.dataset.digId;
    if (!id) return;
    const insideSheet = Boolean(sheetEl && sheetEl.contains(termBtn));
    openDigDeeperTerm(id, { pushHistory: insideSheet });
  });

  // Desktop double-click on ANY word/phrase inside `.reading-container` (or nested inside sheet)
  document.addEventListener('dblclick', (e) => {
    if (!allEntries.length) return;
    const target = e.target;
    if (!target || typeof target.closest !== 'function') return;
    const inReading = Boolean(target.closest('.reading-container'));
    const inSheet = Boolean(sheetEl && sheetEl.contains(target) && target.closest('.dig-sheet-scroll'));
    if (!inReading && !inSheet) return;
    if (
      target.closest(
        '.dig-term, a, button, input, textarea, select, option, canvas, svg, .viewer3d-wrap, .figure-controls, .ctrl-btn, summary, kbd, [data-no-dblclick]'
      )
    ) {
      return;
    }

    const sel = window.getSelection?.();
    const rawSel = String(sel?.toString() || '').trim();
    const cleanWord = cleanSelectionToken(rawSel);
    if (!cleanWord || cleanWord.length < 2) return;

    const expandedToken = extractExpandedTokenAtSelection(sel, cleanWord);
    const directEntry = resolveDirectDblClickEntry(cleanWord, expandedToken);
    if (directEntry) {
      openDigDeeperTerm(directEntry.id, { pushHistory: inSheet });
      return;
    }

    if (DBLCLICK_STOPWORDS.has(cleanWord.toLowerCase())) return;
    const expandedNorm = normalizeAliasKey(expandedToken);
    const hasExpandedHit =
      expandedToken &&
      expandedToken !== cleanWord &&
      expandedToken.length <= 42 &&
      allEntries.some((entry) => scoreEntryForQuery(entry, expandedNorm) > 0);
    const query = hasExpandedHit ? expandedToken : cleanWord;
    openDigDeeperSearch(query, { pushHistory: inSheet, fromDoubleClick: true });
  });
}
