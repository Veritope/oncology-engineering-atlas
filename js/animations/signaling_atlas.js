// Animated Time-Unfolded Multi-Pathway Cell Signaling & Cross-Talk Atlas
// Solves the classic static biology "spaghetti diagram" problem by unfolding all 6 parallel
// human cancer-signaling highways step-by-step across time (t = 0..5), with Solo Highway
// isolation, toggleable Cross-Talk & Feedback Arrows, Live Perturbation Presets, and
// clickable Human Protein Family Trees linked directly to Part II driver monographs.

import { SIGNALING_HIGHWAYS, PROTEIN_FAMILY_TREES } from '../data/proteome_families.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const LOG_W = 942;
const LOG_H = 496;
const NODE_W = 136;
const NODE_H = 42;

const COL_X = [86, 240, 394, 548, 702, 856];
const ROW_Y = [66, 160, 250, 360, 444];

const HIGHWAY_BY_ID = Object.fromEntries(SIGNALING_HIGHWAYS.map((h) => [h.id, h]));

const NODES = [
  // H1 · Surface & Nuclear Receptors (Col 0)
  { id: 'rtks', hw: 'receptors', col: 0, row: 0, step: 0, label: 'RTKs (~58)', sub: 'ERBB·FGFR·MET·ALK·KIT', token: 'Ligand', tree: 'rtk_superfamily' },
  { id: 'adapters', hw: 'receptors', col: 0, row: 1, step: 1, label: 'GRB2·SOS1·IRS1', sub: 'RTK Adapter Hub', token: '+P', tree: 'adapters_hub' },
  { id: 'nrs', hw: 'receptors', col: 0, row: 3, step: 4, label: 'ESR1 / AR (48)', sub: 'Nuclear Receptors', token: 'Steroid', tree: 'nuclear_receptors' },

  // H2 · MAPK Cascade (Col 1)
  { id: 'ras', hw: 'mapk', col: 1, row: 0, step: 1, label: 'RAS (K/N/H)', sub: 'GTPase · ~150 fam', token: 'GTP', tree: 'ras_family' },
  { id: 'raf', hw: 'mapk', col: 1, row: 1, step: 2, label: 'RAF (A/B/C)', sub: 'BRAF · CRAF dimer', token: '+P', tree: 'raf_family' },
  { id: 'mek_erk', hw: 'mapk', col: 1, row: 2, step: 3, label: 'MEK1/2 → ERK', sub: 'Dual +P Relay', token: '+P', tree: 'mek_erk_family' },
  { id: 'ap1', hw: 'mapk', col: 1, row: 4, step: 5, label: 'FOS/JUN · CCND1', sub: 'Mitogenic Drive', token: 'mRNA', tree: 'mapk_nuclear' },

  // H3 · PI3K–AKT–mTOR (Col 2)
  { id: 'pi3k', hw: 'pi3k', col: 2, row: 0, step: 1, label: 'PI3K ↔ PTEN', sub: 'p110α/β/γ/δ · PIP3', token: 'PIP3', tree: 'pi3k_pten' },
  { id: 'akt', hw: 'pi3k', col: 2, row: 1, step: 2, label: 'AKT1–3', sub: 'PDK1 · mTORC2 +P', token: '+P', tree: 'akt_family' },
  { id: 'mtor', hw: 'pi3k', col: 2, row: 2, step: 3, label: 'mTORC1 → S6K1', sub: 'TSC1/2 · 4EBP1', token: '+P', tree: 'mtor_s6k' },
  { id: 'anabolic', hw: 'pi3k', col: 2, row: 4, step: 5, label: 'Ribosome·Lipids', sub: 'eIF4E · SREBP', token: 'ATP/AA', tree: 'anabolic_output' },

  // H4 · WNT / Hippo / TGF-β (Col 3)
  { id: 'morph_rec', hw: 'dev', col: 3, row: 0, step: 0, label: 'WNT/FZD·TGFβR', sub: 'Morphogen Sensors', token: 'WNT/β', tree: 'morphogen_receptors' },
  { id: 'apc_gsk', hw: 'dev', col: 3, row: 1, step: 2, label: 'APC/Axin/GSK3β', sub: 'Destruction Complex', token: 'Ub', tree: 'wnt_destruction' },
  { id: 'hippo', hw: 'dev', col: 3, row: 2, step: 2, label: 'NF2 → LATS1/2', sub: 'Hippo Kinase Brake', token: '+P', tree: 'hippo_brake' },
  { id: 'bcat_yap', hw: 'dev', col: 3, row: 3, step: 4, label: 'β-Cat · YAP:TEAD', sub: 'TEAD1–4 Nuclear', token: 'mRNA', tree: 'wnt_hippo_nuclear' },
  { id: 'smad', hw: 'dev', col: 3, row: 4, step: 4, label: 'SMAD2/3 : SMAD4', sub: 'Cytostatic Brake', token: '+P', tree: 'smad_family' },

  // H5 · Checkpoints & DNA Repair (Col 4)
  { id: 'atm_atr', hw: 'checkpoints', col: 4, row: 1, step: 2, label: 'ATM/ATR → CHK', sub: 'DNA Damage Sensor', token: '+P', tree: 'ddr_kinases' },
  { id: 'cdkn2a_rb', hw: 'checkpoints', col: 4, row: 2, step: 3, label: 'CDKN2A → RB1', sub: 'p16/ARF · CDK4/6', token: 'G1 Gate', tree: 'cdkn2a_cdk_rb' },
  { id: 'tp53', hw: 'checkpoints', col: 4, row: 3, step: 4, label: 'TP53 → p21', sub: 'p53/p63/p73 Brake', token: 'Arrest', tree: 'tp53_family' },
  { id: 'brca_parp', hw: 'checkpoints', col: 4, row: 4, step: 5, label: 'BRCA1/2 ↔ PARP', sub: 'HR vs BER Repair', token: 'Repair', tree: 'brca_parp' },

  // H6 · Metabolism, Redox & MYC (Col 5)
  { id: 'stk11', hw: 'metabolism', col: 5, row: 1, step: 2, label: 'STK11 → AMPK', sub: 'LKB1 Energy Brake', token: 'AMP/P', tree: 'stk11_ampk' },
  { id: 'keap1', hw: 'metabolism', col: 5, row: 2, step: 3, label: 'KEAP1 ↔ NRF2', sub: 'CUL3-Ub Redox', token: 'Ub', tree: 'keap1_nrf2' },
  { id: 'idh_mtap', hw: 'metabolism', col: 5, row: 3, step: 4, label: 'IDH1/2 · MTAP', sub: '2-HG · MTA/PRMT5', token: 'Metab', tree: 'metabolic_neoenzyme' },
  { id: 'myc', hw: 'metabolism', col: 5, row: 4, step: 5, label: 'MYC/N/L : MAX', sub: 'Global Amplifier', token: 'mRNA', tree: 'myc_family' },
].map((n) => ({
  ...n,
  x: COL_X[n.col],
  y: ROW_Y[n.row],
  w: NODE_W,
  h: NODE_H,
}));

const NODE_BY_ID = Object.fromEntries(NODES.map((n) => [n.id, n]));

// Core intra-highway edges
const CORE_EDGES = [
  // H1 Receptors -> Adapters -> MAPK & PI3K & NRs
  { id: 'e_rtk_adp', from: 'rtks', to: 'adapters', hw: 'receptors', kind: 'activate', step: 1, token: '+P' },
  { id: 'e_adp_ras', from: 'adapters', to: 'ras', hw: 'mapk', kind: 'activate', step: 1, token: 'GTP' },
  { id: 'e_adp_pi3k', from: 'adapters', to: 'pi3k', hw: 'pi3k', kind: 'activate', step: 1, token: 'PIP3' },
  { id: 'e_rtk_nr', from: 'rtks', to: 'nrs', hw: 'receptors', kind: 'activate', step: 4, token: 'Hormone', curve: -26 },

  // H2 MAPK
  { id: 'e_ras_raf', from: 'ras', to: 'raf', hw: 'mapk', kind: 'activate', step: 2, token: 'GTP' },
  { id: 'e_raf_erk', from: 'raf', to: 'mek_erk', hw: 'mapk', kind: 'activate', step: 3, token: '+P' },
  { id: 'e_erk_ap1', from: 'mek_erk', to: 'ap1', hw: 'mapk', kind: 'activate', step: 5, token: '+P' },

  // H3 PI3K-AKT-mTOR
  { id: 'e_pi3k_akt', from: 'pi3k', to: 'akt', hw: 'pi3k', kind: 'activate', step: 2, token: 'PIP3' },
  { id: 'e_akt_mtor', from: 'akt', to: 'mtor', hw: 'pi3k', kind: 'activate', step: 3, token: '+P' },
  { id: 'e_mtor_ana', from: 'mtor', to: 'anabolic', hw: 'pi3k', kind: 'activate', step: 5, token: '4EBP1' },

  // H4 WNT / Hippo / TGF-beta
  { id: 'e_morph_apc', from: 'morph_rec', to: 'apc_gsk', hw: 'dev', kind: 'inhibit', step: 2, token: 'DVL' },
  { id: 'e_apc_bcat', from: 'apc_gsk', to: 'bcat_yap', hw: 'dev', kind: 'inhibit', step: 4, token: 'Ub', curve: -32 },
  { id: 'e_hippo_yap', from: 'hippo', to: 'bcat_yap', hw: 'dev', kind: 'inhibit', step: 4, token: '+P' },
  { id: 'e_morph_smad', from: 'morph_rec', to: 'smad', hw: 'dev', kind: 'activate', step: 4, token: '+P', curve: 44 },

  // H5 Checkpoints & Repair
  { id: 'e_atm_p53', from: 'atm_atr', to: 'tp53', hw: 'checkpoints', kind: 'activate', step: 4, token: '+P', curve: -34 },
  { id: 'e_cdkn_p53', from: 'cdkn2a_rb', to: 'tp53', hw: 'checkpoints', kind: 'activate', step: 4, token: 'ARF' },
  { id: 'e_p53_brca', from: 'tp53', to: 'brca_parp', hw: 'checkpoints', kind: 'activate', step: 5, token: 'Arrest' },

  // H6 Metabolism, Redox & MYC
  { id: 'e_stk_keap', from: 'stk11', to: 'keap1', hw: 'metabolism', kind: 'activate', step: 3, token: 'Redox' },
  { id: 'e_keap_idh', from: 'keap1', to: 'idh_mtap', hw: 'metabolism', kind: 'activate', step: 4, token: 'NADPH' },
  { id: 'e_idh_myc', from: 'idh_mtap', to: 'myc', hw: 'metabolism', kind: 'activate', step: 5, token: 'Metab' },
];

// Explicit Cross-Talk & Feedback Arrows across highways
const CROSSTALK_EDGES = [
  {
    id: 'xt_ras_pi3k',
    from: 'ras',
    to: 'pi3k',
    kind: 'activate',
    step: 2,
    label: 'RAS → PI3Kα',
    token: 'GTP',
    curve: -34,
    detail: 'Active GTP-bound RAS directly binds the RBD of PI3K p110α, firing PI3K–AKT even without RTK input.',
  },
  {
    id: 'xt_erk_rtk',
    from: 'mek_erk',
    to: 'rtks',
    kind: 'inhibit',
    step: 3,
    label: 'ERK/SPRY ⊣ EGFR',
    token: 'FB',
    curve: -52,
    detail: 'ERK induces DUSP/SPRY and phosphorylates EGFR Thr669 to damp upstream RTKs. Blocking BRAF in CRC breaks this brake and triggers massive EGFR rebound.',
  },
  {
    id: 'xt_s6k_irs',
    from: 'mtor',
    to: 'adapters',
    kind: 'inhibit',
    step: 3,
    label: 'S6K1 ⊣ IRS1',
    token: 'FB',
    curve: 56,
    detail: 'S6K1 phosphorylates and degrades IRS1. Blocking PI3Kα or mTORC1 shuts off S6K1, unleashing IRS1 reactivation and insulin-driven rebound.',
  },
  {
    id: 'xt_erk_mtor',
    from: 'mek_erk',
    to: 'mtor',
    kind: 'activate',
    step: 3,
    label: 'ERK ⊣ TSC2 → mTOR',
    token: '+P',
    curve: 28,
    detail: 'ERK and RSK phosphorylate and inactivate TSC2, boosting mTORC1 anabolic output alongside AKT.',
  },
  {
    id: 'xt_akt_gsk',
    from: 'akt',
    to: 'apc_gsk',
    kind: 'inhibit',
    step: 3,
    label: 'AKT ⊣ GSK3β',
    token: '+P',
    curve: -28,
    detail: 'AKT phosphorylates and inhibits GSK3β, slowing destruction of β-catenin and stabilizing MYC.',
  },
  {
    id: 'xt_ampk_mtor',
    from: 'stk11',
    to: 'mtor',
    kind: 'inhibit',
    step: 3,
    label: 'AMPK ⊣ mTORC1',
    token: 'AMP',
    curve: -48,
    detail: 'Under low ATP, STK11/LKB1 activates AMPK to inhibit mTORC1 via TSC2 and RAPTOR. Losing STK11 removes this metabolic brake.',
  },
  {
    id: 'xt_erk_myc',
    from: 'mek_erk',
    to: 'myc',
    kind: 'activate',
    step: 4,
    label: 'ERK → MYC (S62)',
    token: '+P',
    curve: 54,
    detail: 'ERK stabilizes MYC protein via Ser62 phosphorylation, coupling MAPK surges directly to global transcription.',
  },
  {
    id: 'xt_smad_p53',
    from: 'smad',
    to: 'tp53',
    kind: 'activate',
    step: 4,
    label: 'SMAD4 → p21',
    token: 'Brake',
    curve: -22,
    detail: 'TGF-β/SMAD4 cooperates with p53 to transcribe p21 and p15, halting G1/S progression in healthy epithelium.',
  },
];

const TIME_STEPS = [
  { t: 0, short: 't=0 · Input', label: 'Extracellular Ligand & Morphogen Arrival' },
  { t: 1, short: 't=1 · Membrane', label: 'RTK Docking, GTP-RAS & PIP3 Lipid Switch' },
  { t: 2, short: 't=2 · Relay', label: 'Cytoplasmic Kinase & Destruction-Complex Relays' },
  { t: 3, short: 't=3 · Cross-Talk', label: 'Feedback Loops (ERK ⊣ EGFR, S6K1 ⊣ IRS1) & G1 Gate' },
  { t: 4, short: 't=4 · Nucleus', label: 'Transcription Factors (β-cat, YAP:TEAD, p53, NRs)' },
  { t: 5, short: 't=5 · Fate', label: 'Cell-Cycle Entry, Anabolism, DNA Repair & MYC Output' },
];

const PERTURBATIONS = {
  healthy: {
    id: 'healthy',
    label: 'Healthy Steady-State',
    tone: 'wt',
    defaultCrossTalk: false,
    defaultHighway: 'all',
    nodeStates: {},
    highlightCrossTalk: [],
    reboundEdges: [],
    blockedEdges: [],
    stepNotes: [
      't=0 (Input): Transient physiological growth factors (EGF, FGF, WNT, TGF-β) bind surface RTKs and morphogen receptors only when tissue repair is needed.',
      't=1 (Membrane): Adapters (GRB2/SOS1/IRS1) briefly load GTP onto RAS and activate PI3Kα while PTEN keeps PIP3 low.',
      't=2 (Relay): Controlled RAF → MEK and AKT relays fire alongside intact APC/GSK3β, NF2/Hippo, ATM/ATR, and STK11/AMPK brakes.',
      't=3 (Cross-Talk & Feedback): Negative feedback loops (ERK/SPRY ⊣ EGFR and S6K1 ⊣ IRS1) automatically damp receptor input so growth pulses self-terminate.',
      't=4 (Nucleus): Intact TP53, SMAD4, and hypophosphorylated RB1 guard the G1/S restriction point; β-catenin and YAP/TAZ stay restrained.',
      't=5 (Cell Fate): Balanced proliferation, error-free BRCA1/2 homologous recombination repair, and orderly quiescence.',
    ],
  },
  kras_mut: {
    id: 'kras_mut',
    label: 'Mutate KRAS (MAPK + PI3K Cross-Talk!)',
    tone: 'mut',
    defaultCrossTalk: true,
    defaultHighway: 'all',
    nodeStates: {
      ras: 'mutated',
      raf: 'hyper',
      mek_erk: 'hyper',
      ap1: 'hyper',
      pi3k: 'hyper',
      akt: 'hyper',
      mtor: 'hyper',
      anabolic: 'hyper',
      myc: 'hyper',
    },
    highlightCrossTalk: ['xt_ras_pi3k', 'xt_erk_mtor', 'xt_erk_myc', 'xt_akt_gsk'],
    reboundEdges: [],
    blockedEdges: [],
    stepNotes: [
      't=0 (Input): Even WITHOUT extracellular growth factors at the RTK surface, mutant KRAS (G12D/G12V/G12C) ignores upstream ligand requirements.',
      't=1 (Membrane): GTP-locked KRAS fires continuously at the inner membrane—simultaneously recruiting RAF AND cross-activating PI3K p110α directly.',
      't=2 (Relay): Dual highways ignite in parallel: BRAF/CRAF dimers drive MEK/ERK while PIP3 drives AKT1–3.',
      't=3 (Cross-Talk Surge): ERK phosphorylates TSC2 to supercharge mTORC1 while AKT inhibits GSK3β—explaining why blocking MEK alone fails.',
      't=4 (Nucleus): ERK Ser62 phosphorylation stabilizes MYC, while AP-1/CCND1 push CDK4/6 to hyperphosphorylate RB1.',
      't=5 (Cell Fate): Relentless mitogenic + anabolic expansion. Engineering fix: pan-RAS(ON) glues (daraxonrasib) shut the shared trunk before the split!',
    ],
  },
  braf_crc: {
    id: 'braf_crc',
    label: 'Block BRAF in CRC (EGFR Rebound!)',
    tone: 'brake',
    defaultCrossTalk: true,
    defaultHighway: 'all',
    nodeStates: {
      raf: 'blocked',
      mek_erk: 'dimmed',
      rtks: 'rebound',
      adapters: 'rebound',
      ras: 'rebound',
      pi3k: 'rebound',
      akt: 'rebound',
    },
    highlightCrossTalk: ['xt_erk_rtk', 'xt_ras_pi3k'],
    reboundEdges: ['e_rtk_adp', 'e_adp_ras', 'e_adp_pi3k', 'xt_ras_pi3k'],
    blockedEdges: ['e_raf_erk'],
    stepNotes: [
      't=0 (Input): Colorectal epithelium expresses high baseline EGFR. Before therapy, BRAF V600E kept ERK high, which suppressed EGFR via SPRY/DUSP feedback.',
      't=1 (Drug Block): Adding a BRAF monomer inhibitor (encorafenib/vemurafenib) shuts down BRAF V600E output toward MEK/ERK.',
      't=2 (Feedback Loss): As ERK levels drop, DUSP/SPRY transcription collapses and inhibitory EGFR Thr669 phosphorylation vanishes.',
      't=3 (EGFR Rebound!): Unshackled EGFR hyper-fires GRB2/SOS1 → wild-type RAS → CRAF dimers AND PI3K–AKT bypass within hours!',
      't=4 (Clinical Consequence): Monotherapy BRAF ORR in CRC is only ~5% (vs. >50% in low-EGFR melanoma).',
      't=5 (Engineering Fix): Vertical co-blockade (Encorafenib + Cetuximab anti-EGFR, BEACON trial) closes the rebound loop and restores clinical response.',
    ],
  },
  pi3k_block: {
    id: 'pi3k_block',
    label: 'Block PI3Kα (S6K1→IRS1 & Insulin Surge!)',
    tone: 'brake',
    defaultCrossTalk: true,
    defaultHighway: 'all',
    nodeStates: {
      pi3k: 'blocked',
      akt: 'dimmed',
      mtor: 'dimmed',
      rtks: 'rebound',
      adapters: 'rebound',
      nrs: 'rebound',
    },
    highlightCrossTalk: ['xt_s6k_irs'],
    reboundEdges: ['e_rtk_adp', 'e_adp_pi3k'],
    blockedEdges: ['e_pi3k_akt', 'e_akt_mtor'],
    stepNotes: [
      't=0 (Input): Blocking wild-type PI3Kα (alpelisib) inhibits insulin signaling in liver and skeletal muscle, triggering systemic hyperglycemia and a compensatory pancreatic insulin surge.',
      't=1 (Membrane): PI3Kα catalytic activity drops sharply, lowering PIP3 and quieting AKT and mTORC1.',
      't=2 (Feedback Collapse): As mTORC1 → S6K1 shuts down, S6K1 stops phosphorylating and degrading the IRS1 adapter.',
      't=3 (S6K1 ⊣ IRS1 Rebound!): Stabilized IRS1 + surging blood insulin hyper-activate INSR/IGF1R and FOXO-induced HER3/ESR1, reactivating PI3K signaling in the tumor!',
      't=4 (Nuclear Adaptation): In ER+ breast cancer, PI3K blockade also induces compensatory ESR1 transcription (requiring fulvestrant/endocrine co-blockade).',
      't=5 (Engineering Fix): Mutant-selective PI3Kα inhibitors (inavolisib, RLY-2608, STX-478) spare wild-type p110α in liver/muscle, preventing the insulin rebound surge.',
    ],
  },
  tp53_rb1_loss: {
    id: 'tp53_rb1_loss',
    label: 'Lose TP53 + RB1 (G1/S Collapse → G2/M Reliance!)',
    tone: 'mut',
    defaultCrossTalk: false,
    defaultHighway: 'checkpoints',
    nodeStates: {
      tp53: 'lost',
      cdkn2a_rb: 'lost',
      atm_atr: 'g2_addicted',
      brca_parp: 'hyper',
      myc: 'hyper',
    },
    highlightCrossTalk: ['xt_smad_p53'],
    reboundEdges: [],
    blockedEdges: ['e_atm_p53', 'e_cdkn_p53'],
    stepNotes: [
      't=0–1 (Hallmark of SCLC): Universal biallelic loss of BOTH TP53 and RB1 (present in >90% of human small-cell lung cancers) removes the entire G1/S restriction architecture.',
      't=2 (Broken G1/S): Without RB1, E2F transcription factors fire constitutively even without growth factors or CDK4/6 activity—making CDK4/6 inhibitors futile.',
      't=3 (Broken Guardian): Without TP53 → p21, DNA double-strand breaks can no longer halt cells before S-phase; damaged chromosomes rush straight into replication.',
      't=4 (100% G2/M Addiction): Cells survive ONLY by leaning on the backup replication-stress axis: ATR → CHK1 → WEE1 (preventing premature mitotic entry) and PARP/BRCA repair.',
      't=5 (Synthetic Lethality): Blocking ATR, CHK1, WEE1, or Aurora A/B collapses the last remaining brake—shattering TP53/RB1-null cells in mitotic catastrophe while sparing p53-intact healthy tissues!',
    ],
  },
};

function drawRoundedRect(ctx, x, y, w, h, r) {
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
}

function quadPoint(x1, y1, cx, cy, x2, y2, t) {
  const mt = 1 - t;
  return {
    x: mt * mt * x1 + 2 * mt * t * cx + t * t * x2,
    y: mt * mt * y1 + 2 * mt * t * cy + t * t * y2,
    dx: 2 * mt * (cx - x1) + 2 * t * (x2 - cx),
    dy: 2 * mt * (cy - y1) + 2 * t * (y2 - cy),
  };
}

function getEdgeAnchors(a, b, curve = 0) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  let x1 = a.x;
  let y1 = a.y;
  let x2 = b.x;
  let y2 = b.y;

  if (Math.abs(dy) >= Math.abs(dx) * 0.65) {
    y1 = dy > 0 ? a.y + a.h / 2 : a.y - a.h / 2;
    y2 = dy > 0 ? b.y - b.h / 2 : b.y + b.h / 2;
  } else {
    x1 = dx > 0 ? a.x + a.w / 2 : a.x - a.w / 2;
    x2 = dx > 0 ? b.x - b.w / 2 : b.x + b.w / 2;
  }

  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const nx = -(y2 - y1) / len;
  const ny = (x2 - x1) / len;
  const cx = mx + nx * curve;
  const cy = my + ny * curve;

  return { x1, y1, cx, cy, x2, y2 };
}

export function mountSignalingHighwayAtlas(container) {
  let activePerturbation = 'healthy';
  let soloHighway = 'all';
  let showCrossTalk = true;
  let currentStep = 5;
  let isPlaying = true;
  let selectedNodeId = 'ras';
  let hoveredNodeId = null;

  let rafId = null;
  let lastTs = performance.now();
  let animClock = 0;
  let stepClock = 0;
  let cssW = 720;
  let cssH = 400;

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">FIGURE 1.2 · TIME-UNFOLDED MULTI-PATHWAY SIGNALING &amp; CROSS-TALK ATLAS</div>
          <div class="figure-title">All 6 Parallel Human Cancer-Signaling Highways Untangled Through Time</div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <button type="button" class="ctrl-btn active-wt" data-sa="play">Pause</button>
          <button type="button" class="ctrl-btn active-mut" data-sa="xt-toggle" aria-pressed="true">Cross-Talk Arrows: ON (8)</button>
        </div>
      </div>

      <div class="tme-control-groups">
        <div class="tme-group-row ctrl-strip-scroll">
          <span class="tme-group-label">Live Perturbation</span>
          ${Object.values(PERTURBATIONS)
            .map(
              (p) =>
                `<button type="button" class="ctrl-btn ${p.id === activePerturbation ? `active-${p.tone}` : ''}" data-sa-pert="${p.id}">${esc(p.label)}</button>`
            )
            .join('')}
        </div>

        <div class="tme-group-row ctrl-strip-scroll">
          <span class="tme-group-label">Untangle Highway</span>
          <button type="button" class="ctrl-btn active" data-sa-hw="all">All 6 Highways</button>
          ${SIGNALING_HIGHWAYS.map(
            (h) => `<button type="button" class="ctrl-btn" data-sa-hw="${h.id}">${esc(h.short)}</button>`
          ).join('')}
        </div>

        <div class="tme-group-row ctrl-strip-scroll">
          <span class="tme-group-label">Time Step (t=0→5)</span>
          ${TIME_STEPS.map(
            (s) =>
              `<button type="button" class="ctrl-btn ${s.t === currentStep ? 'active' : ''}" data-sa-step="${s.t}">${esc(s.short)}</button>`
          ).join('')}
        </div>
      </div>

      <div class="figure-body">
        <div class="status-banner" data-sa="step-banner" style="margin-top:0;margin-bottom:12px;"></div>

        <div
          data-sa="pan-bar"
          hidden
          style="display:none;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;padding:4px 8px;background:var(--paper);border:1px solid var(--hairline);border-radius:6px;font-family:var(--font-mono);font-size:0.66rem;color:var(--ink-muted);"
        >
          <span>↔ Swipe 6 highways · Tap any node</span>
          <button type="button" class="ctrl-btn" data-sa="fit-toggle" style="padding:2px 8px;font-size:0.66rem;">Fit Screen</button>
        </div>

        <div class="canvas-stage" data-sa="stage" style="border:1px solid var(--hairline);">
          <canvas data-sa="canvas" width="${LOG_W}" height="${LOG_H}" aria-label="Interactive time-unfolded cell signaling highway map across membrane, cytoplasm, and nucleus"></canvas>
        </div>

        <div class="vx-inspector-card" data-sa="tree-inspector" style="margin-top:12px;"></div>
      </div>

      <div class="figure-caption">
        <strong>Why untangling through time beats static spaghetti diagrams:</strong> Real human cells run all 6 signaling highways concurrently across ~10,000–12,000 expressed proteins. Solo any highway to read it cleanly, toggle <em>Cross-Talk Arrows</em> to reveal why single-agent BRAF or PI3K blockade rebounds, and tap any protein node to inspect its full <strong>Human Protein Family Tree</strong> and jump directly to Part II drivers.
      </div>
    </div>
  `;

  const stageEl = container.querySelector('[data-sa="stage"]');
  const panBarEl = container.querySelector('[data-sa="pan-bar"]');
  const fitToggleBtn = container.querySelector('[data-sa="fit-toggle"]');
  const canvas = container.querySelector('[data-sa="canvas"]');
  const ctx = canvas.getContext('2d');
  const playBtn = container.querySelector('[data-sa="play"]');
  const xtBtn = container.querySelector('[data-sa="xt-toggle"]');
  const bannerEl = container.querySelector('[data-sa="step-banner"]');
  const inspectorEl = container.querySelector('[data-sa="tree-inspector"]');

  let mobileFit = false;
  let isNarrowStage = false;
  let isPinnedStage = false;

  const HW_COL_INDEX = {
    receptors: 0,
    mapk: 1,
    pi3k: 2,
    dev: 3,
    checkpoints: 4,
    metabolism: 5,
  };

  function scrollToHighway(hwId) {
    if (!stageEl || !isNarrowStage || mobileFit || isPinnedStage) return;
    if (hwId === 'all') {
      stageEl.scrollTo({ left: 0, behavior: 'smooth' });
      return;
    }
    const colIdx = HW_COL_INDEX[hwId];
    if (colIdx === undefined) return;
    const targetX = (COL_X[colIdx] / LOG_W) * cssW;
    const viewW = stageEl.clientWidth || 340;
    stageEl.scrollTo({ left: Math.max(0, targetX - viewW / 2), behavior: 'smooth' });
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = stageEl.getBoundingClientRect();
    if (rect.width < 20) return;
    isPinnedStage = Boolean(container.closest('.is-mobile-pinned'));
    const availW = Math.max(240, Math.round(rect.width));
    isNarrowStage = availW < 560;

    if (isPinnedStage) {
      cssW = availW;
      cssH = Math.min(205, Math.max(150, Math.round(cssW * (LOG_H / LOG_W))));
      stageEl.style.overflowX = 'hidden';
      canvas.style.width = '100%';
      canvas.style.maxWidth = '100%';
      if (panBarEl) {
        panBarEl.hidden = true;
        panBarEl.style.display = 'none';
      }
    } else if (isNarrowStage) {
      if (panBarEl) {
        panBarEl.hidden = false;
        panBarEl.style.display = 'flex';
      }
      if (fitToggleBtn) {
        fitToggleBtn.textContent = mobileFit ? 'Zoom 1.9×' : 'Fit Screen';
      }
      if (mobileFit) {
        cssW = availW;
        cssH = Math.round(cssW * (LOG_H / LOG_W));
        stageEl.style.overflowX = 'hidden';
        canvas.style.width = '100%';
        canvas.style.maxWidth = '100%';
      } else {
        cssW = Math.max(availW, 680);
        cssH = Math.round(cssW * (LOG_H / LOG_W));
        stageEl.style.overflowX = 'auto';
        stageEl.style.webkitOverflowScrolling = 'touch';
        stageEl.style.touchAction = 'pan-x pan-y';
        canvas.style.maxWidth = 'none';
        canvas.style.width = `${cssW}px`;
      }
    } else {
      cssW = availW;
      cssH = Math.round(Math.min(540, Math.max(330, cssW * (LOG_H / LOG_W))));
      stageEl.style.overflowX = '';
      stageEl.style.touchAction = '';
      canvas.style.width = '100%';
      canvas.style.maxWidth = '100%';
      if (panBarEl) {
        panBarEl.hidden = true;
        panBarEl.style.display = 'none';
      }
    }

    canvas.style.height = `${cssH}px`;
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);
    const dimsChanged = canvas.width !== targetW || canvas.height !== targetH;
    if (dimsChanged) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (dimsChanged && typeof drawScene === 'function') drawScene();
  }

  resizeCanvas();
  const ro = new ResizeObserver(resizeCanvas);
  ro.observe(stageEl);
  ro.observe(container);

  fitToggleBtn?.addEventListener('click', () => {
    mobileFit = !mobileFit;
    resizeCanvas();
  });

  function updateStepBanner() {
    const pert = PERTURBATIONS[activePerturbation];
    const st = TIME_STEPS[currentStep] || TIME_STEPS[0];
    const toneColor =
      pert.tone === 'mut' ? '#B91C1C' : pert.tone === 'brake' ? '#B45309' : '#1D4ED8';
    bannerEl.style.borderLeft = `3px solid ${toneColor}`;
    bannerEl.innerHTML = `<strong class="mono" style="color:${toneColor};font-size:0.74rem;text-transform:uppercase;letter-spacing:0.05em;">${esc(pert.label)} · ${esc(st.label)}</strong><br/><span>${esc(pert.stepNotes[currentStep] || pert.stepNotes[0])}</span>`;
  }

  function renderTreeInspector() {
    const node = NODE_BY_ID[selectedNodeId] || NODES[0];
    const hw = HIGHWAY_BY_ID[node.hw];
    const tree = PROTEIN_FAMILY_TREES[node.tree];
    const pert = PERTURBATIONS[activePerturbation];
    const state = pert.nodeStates[node.id] || 'normal';

    const stateTag =
      state === 'mutated'
        ? '<span class="badge badge-mut">Oncogenic Lock-ON</span>'
        : state === 'blocked'
          ? '<span class="badge badge-rx">Pharmacologically Blocked</span>'
          : state === 'rebound'
            ? '<span class="badge badge-brake">Feedback Rebound Surge!</span>'
            : state === 'lost'
              ? '<span class="badge badge-mut">Biallelic Loss / Broken Brake</span>'
              : state === 'g2_addicted'
                ? '<span class="badge badge-rx">Last Survival Brake (G2/M Synthetic Lethal)</span>'
                : state === 'hyper'
                  ? '<span class="badge badge-mut">Hyper-Activated Downstream</span>'
                  : `<span class="badge badge-wt">${esc(hw.code)} · ${esc(hw.name)}</span>`;

    inspectorEl.style.borderLeft = `3px solid ${hw.color}`;
    inspectorEl.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:6px;">
        <div>
          <span class="mono" style="font-size:0.68rem;text-transform:uppercase;color:var(--ink-muted);display:block;">SELECTED NODE · HUMAN PROTEIN FAMILY TREE · ${esc(tree.compartment)}</span>
          <strong style="font-family:var(--font-serif);font-size:1.1rem;color:var(--ink);">${esc(tree.title)}</strong>
        </div>
        ${stateTag}
      </div>
      <div class="mono" style="font-size:0.72rem;color:${hw.color};font-weight:600;margin-bottom:6px;">${esc(tree.superfamily)}</div>
      <p style="margin:0 0 10px;font-size:0.84rem;color:var(--ink-secondary);line-height:1.52;">${esc(tree.summary)}</p>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:8px;margin-bottom:10px;">
        ${tree.branches
          .map(
            (b) => `
          <div style="padding:8px 10px;background:#FFFFFF;border:1px solid var(--hairline);border-radius:6px;">
            <div class="mono" style="font-size:0.66rem;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:5px;">${esc(b.group)}</div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;">
              ${b.members.map((m) => `<span class="badge" style="font-size:0.69rem;padding:1px 6px;">${esc(m)}</span>`).join('')}
            </div>
          </div>`
          )
          .join('')}
      </div>

      <div class="pathway-hook-box" style="margin-top:0;margin-bottom:9px;">
        <strong>Engineering &amp; Druggability:</strong> ${esc(tree.druggability)}
      </div>

      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
        <span class="mono" style="font-size:0.68rem;text-transform:uppercase;color:var(--ink-muted);font-weight:600;">Part II Driver Monographs:</span>
        ${(tree.driverLinks || [])
          .map(
            (d) =>
              `<a href="#driver/${esc(d.id)}" class="badge badge-wt" style="text-decoration:none;">${esc(d.label)} ↗</a>`
          )
          .join('')}
      </div>
    `;
  }

  function syncButtons() {
    playBtn.textContent = isPlaying ? 'Pause' : 'Play (t=0→5)';
    playBtn.className = `ctrl-btn ${isPlaying ? 'active-wt' : ''}`;

    xtBtn.textContent = `Cross-Talk Arrows: ${showCrossTalk ? 'ON (8)' : 'OFF'}`;
    xtBtn.setAttribute('aria-pressed', String(showCrossTalk));
    xtBtn.className = `ctrl-btn ${showCrossTalk ? 'active-mut' : ''}`;

    container.querySelectorAll('[data-sa-pert]').forEach((b) => {
      const p = PERTURBATIONS[b.dataset.saPert];
      b.className = `ctrl-btn ${b.dataset.saPert === activePerturbation ? `active-${p.tone}` : ''}`;
    });

    container.querySelectorAll('[data-sa-hw]').forEach((b) => {
      b.classList.toggle('active', b.dataset.saHw === soloHighway);
    });

    container.querySelectorAll('[data-sa-step]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.saStep) === currentStep);
    });
  }

  function setPerturbation(pid) {
    activePerturbation = pid;
    const p = PERTURBATIONS[pid];
    soloHighway = p.defaultHighway;
    if (p.defaultCrossTalk) showCrossTalk = true;
    currentStep = 0;
    stepClock = 0;
    isPlaying = true;
    if (pid === 'kras_mut') selectedNodeId = 'ras';
    else if (pid === 'braf_crc') selectedNodeId = 'raf';
    else if (pid === 'pi3k_block') selectedNodeId = 'pi3k';
    else if (pid === 'tp53_rb1_loss') selectedNodeId = 'tp53';
    else selectedNodeId = 'rtks';
    syncButtons();
    updateStepBanner();
    renderTreeInspector();
    scrollToHighway(soloHighway);
  }

  // Event listeners
  playBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    syncButtons();
  });

  xtBtn.addEventListener('click', () => {
    showCrossTalk = !showCrossTalk;
    syncButtons();
  });

  container.querySelectorAll('[data-sa-pert]').forEach((btn) => {
    btn.addEventListener('click', () => setPerturbation(btn.dataset.saPert));
  });

  container.querySelectorAll('[data-sa-hw]').forEach((btn) => {
    btn.addEventListener('click', () => {
      soloHighway = btn.dataset.saHw;
      syncButtons();
      scrollToHighway(soloHighway);
    });
  });

  container.querySelectorAll('[data-sa-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentStep = Number(btn.dataset.saStep);
      isPlaying = false;
      syncButtons();
      updateStepBanner();
    });
  });

  function canvasCoordsFromEvent(ev) {
    const rect = canvas.getBoundingClientRect();
    const sx = LOG_W / rect.width;
    const sy = LOG_H / rect.height;
    return {
      lx: (ev.clientX - rect.left) * sx,
      ly: (ev.clientY - rect.top) * sy,
    };
  }

  function findNodeAt(lx, ly) {
    for (const n of NODES) {
      if (lx >= n.x - n.w / 2 && lx <= n.x + n.w / 2 && ly >= n.y - n.h / 2 && ly <= n.y + n.h / 2) {
        return n;
      }
    }
    return null;
  }

  canvas.addEventListener('mousemove', (ev) => {
    const { lx, ly } = canvasCoordsFromEvent(ev);
    const hit = findNodeAt(lx, ly);
    hoveredNodeId = hit ? hit.id : null;
    canvas.style.cursor = hit ? 'pointer' : 'default';
  });

  canvas.addEventListener('mouseleave', () => {
    hoveredNodeId = null;
    canvas.style.cursor = 'default';
  });

  canvas.addEventListener('click', (ev) => {
    const { lx, ly } = canvasCoordsFromEvent(ev);
    const hit = findNodeAt(lx, ly);
    if (hit) {
      selectedNodeId = hit.id;
      renderTreeInspector();
    }
  });

  function drawArrowHead(x, y, dx, dy, color, isInhibit) {
    const ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    if (isInhibit) {
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-2, -6.5);
      ctx.lineTo(-2, 6.5);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-8.5, -4.5);
      ctx.lineTo(-8.5, 4.5);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawEdge(edge, isCrossTalk, pert) {
    const a = NODE_BY_ID[edge.from];
    const b = NODE_BY_ID[edge.to];
    if (!a || !b) return;

    const hwMatch =
      soloHighway === 'all' ||
      a.hw === soloHighway ||
      b.hw === soloHighway ||
      (edge.hw && edge.hw === soloHighway);

    const isHighlightedXT = isCrossTalk && pert.highlightCrossTalk.includes(edge.id);
    const isRebound = pert.reboundEdges.includes(edge.id);
    const isBlocked = pert.blockedEdges.includes(edge.id);
    const stepReached = edge.step <= currentStep;

    let alpha = 0.85;
    if (!hwMatch) alpha = 0.1;
    else if (!stepReached) alpha = 0.18;
    else if (isBlocked) alpha = 0.35;

    const baseColor = isRebound
      ? '#B45309'
      : isHighlightedXT
        ? '#B91C1C'
        : isCrossTalk
          ? '#B45309'
          : HIGHWAY_BY_ID[edge.hw]?.color || '#52525B';

    const { x1, y1, cx, cy, x2, y2 } = getEdgeAnchors(a, b, edge.curve || 0);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = baseColor;
    ctx.lineWidth = isRebound || isHighlightedXT ? 2.6 : isCrossTalk ? 1.9 : 1.75;
    if (isCrossTalk || isBlocked) {
      ctx.setLineDash(isBlocked ? [4, 4] : [6, 3.5]);
    }

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);

    const endP = quadPoint(x1, y1, cx, cy, x2, y2, 0.99);
    drawArrowHead(x2, y2, endP.dx, endP.dy, baseColor, edge.kind === 'inhibit');

    // Draw blocked X marker
    if (isBlocked && stepReached && hwMatch) {
      const mid = quadPoint(x1, y1, cx, cy, x2, y2, 0.5);
      ctx.fillStyle = '#0F766E';
      ctx.beginPath();
      ctx.arc(mid.x, mid.y, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(mid.x - 3.5, mid.y - 3.5);
      ctx.lineTo(mid.x + 3.5, mid.y + 3.5);
      ctx.moveTo(mid.x + 3.5, mid.y - 3.5);
      ctx.lineTo(mid.x - 3.5, mid.y + 3.5);
      ctx.stroke();
    }

    // Animated signal pulse packet along active edges
    if (stepReached && hwMatch && !isBlocked) {
      const speed = isRebound || isHighlightedXT ? 0.62 : 0.36;
      const u = (animClock * speed + (edge.step * 0.19) % 1) % 1;
      const pt = quadPoint(x1, y1, cx, cy, x2, y2, u);
      const r = isRebound || isHighlightedXT ? 5.2 : 4.0;

      ctx.globalAlpha = Math.min(1, alpha + 0.15);
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, r + 3.5, 0, Math.PI * 2);
      ctx.fillStyle = isRebound ? 'rgba(180, 83, 9, 0.22)' : isHighlightedXT ? 'rgba(185, 28, 28, 0.22)' : 'rgba(29, 78, 216, 0.14)';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
      ctx.fillStyle = baseColor;
      ctx.fill();

      // Token micro-pill on key active edges
      if (isRebound || isHighlightedXT || soloHighway !== 'all') {
        const label = isRebound ? 'SURGE' : edge.token || '+P';
        ctx.font = '700 8px "JetBrains Mono", monospace';
        const tw = ctx.measureText(label).width + 8;
        drawRoundedRect(ctx, pt.x - tw / 2, pt.y - 16, tw, 12, 3);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.strokeStyle = baseColor;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = baseColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, pt.x, pt.y - 10);
      }
    }

    // Label on highlighted cross-talk edges
    if (isCrossTalk && hwMatch && (isHighlightedXT || soloHighway !== 'all')) {
      const mid = quadPoint(x1, y1, cx, cy, x2, y2, 0.5);
      ctx.globalAlpha = stepReached ? 0.96 : 0.4;
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      const txt = edge.label;
      const tw = ctx.measureText(txt).width + 10;
      drawRoundedRect(ctx, mid.x - tw / 2, mid.y - 7.5, tw, 15, 4);
      ctx.fillStyle = isHighlightedXT ? '#FEF2F2' : '#FFFBEB';
      ctx.fill();
      ctx.strokeStyle = baseColor;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = baseColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(txt, mid.x, mid.y);
    }

    ctx.restore();
  }

  function drawScene() {
    const scaleX = cssW / LOG_W;
    const scaleY = cssH / LOG_H;

    ctx.save();
    ctx.clearRect(0, 0, cssW, cssH);
    ctx.scale(scaleX, scaleY);

    // Paper canvas background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, LOG_W, LOG_H);

    // 1. Three Anatomical Compartment Bands
    // Plasma Membrane Band
    ctx.fillStyle = '#F5F7FA';
    ctx.fillRect(10, 26, LOG_W - 20, 82);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(10, 26);
    ctx.lineTo(LOG_W - 10, 26);
    ctx.moveTo(10, 108);
    ctx.lineTo(LOG_W - 10, 108);
    ctx.stroke();

    // Cytoplasm Band
    ctx.fillStyle = '#FAF9F6';
    ctx.fillRect(10, 114, LOG_W - 20, 194);
    ctx.strokeStyle = '#E4E4E7';
    ctx.lineWidth = 1;
    ctx.strokeRect(10, 114, LOG_W - 20, 194);

    // Nucleus & Metabolic Core Band
    drawRoundedRect(ctx, 10, 314, LOG_W - 20, 172, 12);
    ctx.fillStyle = '#F5F3FF';
    ctx.fill();
    ctx.setLineDash([6, 4]);
    ctx.strokeStyle = '#C7D2FE';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.setLineDash([]);

    // Zone labels (top-right subtle mono tags)
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#64748B';
    ctx.fillText('PLASMA MEMBRANE (t=0–1)', LOG_W - 18, 30);
    ctx.fillStyle = '#71717A';
    ctx.fillText('CYTOPLASM & FEEDBACK RELAYS (t=2–3)', LOG_W - 18, 120);
    ctx.fillStyle = '#4338CA';
    ctx.fillText('NUCLEUS, DNA REPAIR & METABOLIC EFFECTORS (t=4–5)', LOG_W - 18, 320);

    // 2. Six Highway Lane Headers (top strip)
    SIGNALING_HIGHWAYS.forEach((hw, idx) => {
      const cx = COL_X[idx];
      const active = soloHighway === 'all' || soloHighway === hw.id;
      ctx.save();
      ctx.globalAlpha = active ? 1 : 0.22;
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = hw.color;
      ctx.fillText(hw.short.toUpperCase(), cx, 13);

      // Vertical subtle lane guide
      ctx.fillStyle = hw.soft;
      ctx.globalAlpha = active ? 0.32 : 0.05;
      ctx.fillRect(cx - 72, 27, 144, LOG_H - 36);
      ctx.restore();
    });

    const pert = PERTURBATIONS[activePerturbation];

    // 3. Draw Intra-Highway Edges
    for (const e of CORE_EDGES) {
      drawEdge(e, false, pert);
    }

    // 4. Draw Cross-Talk Edges (when enabled)
    if (showCrossTalk) {
      for (const e of CROSSTALK_EDGES) {
        drawEdge(e, true, pert);
      }
    }

    // 5. Draw Nodes
    for (const n of NODES) {
      const hw = HIGHWAY_BY_ID[n.hw];
      const hwActive = soloHighway === 'all' || soloHighway === n.hw;
      const reached = n.step <= currentStep;
      const state = pert.nodeStates[n.id] || 'normal';
      const isSelected = n.id === selectedNodeId;
      const isHovered = n.id === hoveredNodeId;

      let alpha = 1;
      if (!hwActive) alpha = 0.12;
      else if (!reached) alpha = 0.36;

      let fill = '#FFFFFF';
      let stroke = hw.color;
      let strokeW = isSelected ? 2.6 : isHovered ? 2.0 : 1.3;
      let dashed = false;

      if (reached && hwActive) {
        if (state === 'mutated' || state === 'hyper') {
          fill = '#FEF2F2';
          stroke = '#B91C1C';
          strokeW = state === 'mutated' ? 2.6 : 2.0;
        } else if (state === 'blocked') {
          fill = '#F0FDFA';
          stroke = '#0F766E';
          strokeW = 2.4;
        } else if (state === 'rebound') {
          fill = '#FFFBEB';
          stroke = '#B45309';
          strokeW = 2.4;
        } else if (state === 'lost') {
          fill = '#FEF2F2';
          stroke = '#B91C1C';
          dashed = true;
          strokeW = 2.0;
        } else if (state === 'g2_addicted') {
          fill = '#F0FDFA';
          stroke = '#0F766E';
          strokeW = 2.5;
        } else if (state === 'dimmed') {
          fill = '#F8FAFC';
          stroke = '#94A3B8';
        }
      }

      ctx.save();
      ctx.globalAlpha = alpha;

      // Animated pulse halo for mutated / rebound / g2_addicted / selected nodes
      if (hwActive && reached && (state === 'mutated' || state === 'rebound' || state === 'g2_addicted')) {
        const pulse = 0.5 + 0.5 * Math.sin(animClock * 5.2);
        drawRoundedRect(
          ctx,
          n.x - n.w / 2 - 4 - pulse * 2.5,
          n.y - n.h / 2 - 4 - pulse * 2.5,
          n.w + 8 + pulse * 5,
          n.h + 8 + pulse * 5,
          10
        );
        ctx.fillStyle =
          state === 'rebound'
            ? `rgba(180, 83, 9, ${0.12 + pulse * 0.12})`
            : state === 'g2_addicted'
              ? `rgba(15, 118, 110, ${0.12 + pulse * 0.14})`
              : `rgba(185, 28, 28, ${0.12 + pulse * 0.14})`;
        ctx.fill();
      }

      drawRoundedRect(ctx, n.x - n.w / 2, n.y - n.h / 2, n.w, n.h, 7);
      ctx.fillStyle = fill;
      ctx.fill();
      if (dashed) ctx.setLineDash([4, 3]);
      ctx.strokeStyle = isSelected ? '#18181B' : stroke;
      ctx.lineWidth = strokeW;
      ctx.stroke();
      ctx.setLineDash([]);

      // Left highway accent bar
      drawRoundedRect(ctx, n.x - n.w / 2 + 1, n.y - n.h / 2 + 1, 4, n.h - 2, 2);
      ctx.fillStyle = stroke;
      ctx.fill();

      // Primary title
      ctx.fillStyle = '#18181B';
      ctx.font = '700 10.2px "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(n.label, n.x + 2, n.y - 6.5);

      // Subtitle
      ctx.fillStyle = '#52525B';
      ctx.font = '500 8.5px "JetBrains Mono", monospace';
      ctx.fillText(n.sub, n.x + 2, n.y + 9);

      // Mini state badge at top-right corner of node
      if (hwActive && reached && state !== 'normal' && state !== 'dimmed') {
        const badgeText =
          state === 'mutated'
            ? 'MUT ON'
            : state === 'blocked'
              ? 'DRUG'
              : state === 'rebound'
                ? 'REBOUND'
                : state === 'lost'
                  ? 'LOST'
                  : state === 'g2_addicted'
                    ? 'G2/M!'
                    : 'HIGH';
        const badgeCol =
          state === 'blocked' || state === 'g2_addicted'
            ? '#0F766E'
            : state === 'rebound'
              ? '#B45309'
              : '#B91C1C';
        ctx.font = '700 7.2px "JetBrains Mono", monospace';
        const bw = ctx.measureText(badgeText).width + 8;
        drawRoundedRect(ctx, n.x + n.w / 2 - bw - 3, n.y - n.h / 2 - 7, bw, 12, 3);
        ctx.fillStyle = badgeCol;
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(badgeText, n.x + n.w / 2 - bw / 2 - 3, n.y - n.h / 2 - 1);
      }

      ctx.restore();
    }

    ctx.restore();
  }

  function tick(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    animClock += dt;

    if (isPlaying) {
      stepClock += dt;
      if (stepClock >= 2.35) {
        stepClock = 0;
        currentStep = (currentStep + 1) % TIME_STEPS.length;
        syncButtons();
        updateStepBanner();
      }
    }

    drawScene();
    rafId = requestAnimationFrame(tick);
  }

  syncButtons();
  updateStepBanner();
  renderTreeInspector();
  rafId = requestAnimationFrame(tick);

  return {
    resize: resizeCanvas,
    destroy() {
      if (rafId !== null) cancelAnimationFrame(rafId);
      ro.disconnect();
    },
  };
}
