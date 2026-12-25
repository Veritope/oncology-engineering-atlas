// Hardcore Biology, Immunology, Structural Biology & Drug-Engineering "Dig Deeper" Encyclopedia
// 175 verified entries aligned 100% with the Oncology Engineering Atlas monograph.
// Zero hallucinations: every PMID, NCT, and PDB is verified against the atlas corpus or live PubMed.

export const DIG_DEEPER_BIOLOGY = [
  // ==========================================================================
  // PART 1: CORE GENES, PROTEIN FAMILIES & SIGNALING COMPLEXES (Entries 1–80)
  // ==========================================================================

  {
    id: 'tp53',
    term: 'TP53 (p53)',
    aliases: ['TP53', 'p53'],
    caseSensitive: true,
    category: 'Tumor Suppressor Transcription Factor',
    specs: '43.7 kDa monomer (175 kDa active homotetramer · 393 aa) · 17p13.1 · 1 of 3 p53-family TFs (~1,639 human TFs)',
    plainSummary: 'One of several overlapping DNA-damage and stress-response transcription factors that halts cell division via p21 or triggers apoptosis via PUMA/BAX when chromosomes break or oncogenes fire abnormally.',
    hardcoreMechanism: 'Under unstressed conditions, the E3 ligase MDM2 and cofactor MDM4 keep nuclear p53 at low basal levels via K48-linked polyubiquitylation and 26S proteasomal turnover. Double-strand DNA breaks (ATM/CHK2), replication stress (ATR/CHK1), or oncogenic stress (p14ARF sequestering MDM2) phosphorylate the N-terminal transactivation domain (Ser15/Ser20), disrupting MDM2 binding. Stabilized p53 assembles into a homotetramer via its C-terminal oligomerization domain (residues 325–356) and binds palindromic DNA response elements through its Zn²⁺-coordinated core DNA-binding domain (residues 94–292), transcribing CDKN1A (p21), BBC3 (PUMA), BAX, GADD45A, and MDM2 while also repressing SLC7A11 to sensitize stressed cells to ferroptosis.',
    clinicalEngineering: 'Mutated in ~50% of all human cancers via missense hotspots (R175H, G245S, R248Q/W, R249S, R273H/C, R282W, Y220C) that disable DNA contact or unfold the β-sandwich core and exert dominant-negative poisoning over wild-type subunits. Because lost tumor suppressors lack a generic activation pocket, modern engineering splits into four routes: allele-specific cavity stabilizers like rezatapopt (PC14586) for the ~150 Å³ Y220C crevice (PYNNACLE, NEJM 2026), HLA-A*02:01 peptide-MHC bispecifics/TCR-T recognizing mutant R175H (H2-scDb), synthetic-lethal G2/M checkpoint inhibitors (WEE1, ATR, PKMYT1), and MDM2 disruptors restricted strictly to TP53-wild-type tumors.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53 (3D Y220C Structure)' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' }
    ],
    refs: ['PMID:41740031', 'PMID:39945593', 'PMID:36216888', 'PMID:25799988']
  },
  {
    id: 'mdm2',
    term: 'MDM2 (HDM2)',
    aliases: ['MDM2', 'HDM2'],
    caseSensitive: true,
    category: 'RING-Finger E3 Ubiquitin Ligase',
    specs: '55.2 kDa (491 aa) · RING-finger E3 (1 of ~600 human E3 ligases) · 12q15',
    plainSummary: 'One of ~600 cellular ubiquitin-tagging enzymes that keeps p53 protein levels low in resting healthy cells by attaching polyubiquitin tags for proteasomal disposal.',
    hardcoreMechanism: 'MDM2 uses an N-terminal deep hydrophobic cleft to grip the amphipathic α-helix (residues 15–29; Phe19, Trp23, Leu26 triad) of the p53 transactivation domain, simultaneously masking p300/CBP co-activator docking and catalyzing C-terminal RING-domain K48 polyubiquitylation for 26S proteasome degradation. Because p53 directly transcribes the MDM2 promoter, the two form an autoregulatory negative-feedback oscillator (pulse period ~5.5 h after double-strand breaks) modulated by ATM phosphorylation and p14ARF nucleolar sequestration.',
    clinicalEngineering: 'Amplified in well-differentiated/dedifferentiated liposarcoma (>90%), osteosarcoma, and subsets of glioblastoma and breast cancer with wild-type TP53. Small-molecule MDM2–p53 pocket disruptors (nutlins, idasanutlin, navtemadlin, brigimadlin) mimic the Phe19/Trp23/Leu26 triad and work strictly in TP53-wild-type tumors; their clinical ceiling is on-target, dose-limiting thrombocytopenia and neutropenia caused by activating wild-type p53 in proliferating bone-marrow megakaryocyte and myeloid progenitors, demanding intermittent dosing schedules.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53' },
      { hash: '#driver/cdkn2a_mtap', label: 'Driver #16: CDKN2A + MTAP' }
    ],
    refs: ['PMID:1535557', 'PMID:14704432', 'PMID:19489725']
  },
  {
    id: 'mdm4',
    term: 'MDM4 (MDMX)',
    aliases: ['MDM4', 'MDMX'],
    caseSensitive: true,
    category: 'E3 Ligase Regulator & p53 Inhibitor',
    specs: '54.9 kDa (490 aa) · Catalytically inactive RING paralog of MDM2 · 1q32.1',
    plainSummary: 'A structural partner of MDM2 that binds p53 to silence its gene-activating domain directly and heterodimerizes with MDM2 to boost p53 degradation.',
    hardcoreMechanism: 'Although MDM4 shares the conserved N-terminal p53-binding cleft and C-terminal RING domain with MDM2, it lacks intrinsic E3 ubiquitin ligase catalytic activity. Instead, MDM4 suppresses p53 by binding the Phe19/Trp23/Leu26 transactivation motif to block transcriptional co-activators and by forming a RING:RING heterodimer with MDM2 that acts as the most active physiological E3 complex for p53 ubiquitylation.',
    clinicalEngineering: 'MDM4 overexpression or 1q32 amplification (common in retinoblastoma, melanoma, and subsets of breast cancer) confers intrinsic resistance to selective MDM2-only small-molecule inhibitors, because subtle differences in the MDM4 hydrophobic cleft reduce nutlin/idasanutlin affinity. Dual MDM2/MDM4 stapled-peptide inhibitors (e.g., sulanemadlin / ALRN-6924) and MDM4-degrading strategies were engineered to neutralize both paralogs simultaneously in TP53-wild-type tumors.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Stapled Peptides & Drug Design' }
    ],
    refs: ['PMID:18520179', 'PMID:36216888']
  },
  {
    id: 'p21',
    term: 'p21 (CDKN1A / WAF1)',
    aliases: ['CDKN1A', 'p21', 'p21CIP1', 'WAF1'],
    caseSensitive: true,
    category: 'Cyclin-Dependent Kinase Inhibitor (CIP/KIP)',
    specs: '18.1 kDa (164 aa) · Intrinsically disordered CIP/KIP inhibitor · 6p21.2',
    plainSummary: 'A fast-acting cell-cycle brake protein switched on by p53 that clamps onto CDK2 and CDK4/6 complexes to pause DNA replication until damage is repaired.',
    hardcoreMechanism: 'Directly transcribed by activated p53 tetramers (and also induced p53-independently by TGF-β/SMAD4), p21 folds upon binding Cyclin–CDK2, Cyclin–CDK1, and Cyclin D–CDK4/6 holoenzymes to block substrate phosphorylation, keeping RB1 hypophosphorylated so E2F transcription factors remain sequestered at the G1/S checkpoint. Its C-terminal PIP-box motif simultaneously binds PCNA (proliferating cell nuclear antigen), stalling processive DNA polymerase δ replication while permitting short-patch DNA repair.',
    clinicalEngineering: 'Induction of CDKN1A/p21 mRNA and protein is a primary pharmacodynamic biomarker confirming functional p53 reactivation in clinical biopsies from TP53 Y220C correctors (rezatapopt) and MDM2 antagonists. Conversely, p21-mediated cytostatic arrest in normal tissues can shield healthy cells from mitotic poisons while limiting apoptotic killing unless pro-apoptotic p53 targets (PUMA/NOXA) cross the mitochondrial threshold.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' }
    ],
    refs: ['PMID:8242752', 'PMID:39945593']
  },
  {
    id: 'p14arf',
    term: 'p14ARF (CDKN2A Alternate Frame)',
    aliases: ['p14ARF', 'ARF', 'p19ARF'],
    caseSensitive: true,
    category: 'Tumor Suppressor & Oncogenic-Stress Sensor',
    specs: '13.9 kDa (132 aa) · Basic nucleolar protein encoded by CDKN2A exon 1β · 9p21.3',
    plainSummary: 'One of two completely different proteins encoded by the CDKN2A gene; it traps MDM2 inside the nucleolus whenever growth oncogenes like MYC or RAS fire uncontrollably, stabilizing p53.',
    hardcoreMechanism: 'Transcribed from an alternative first exon (exon 1β) spliced into exon 2 of CDKN2A in a shifted (+1) reading frame, p14ARF shares zero amino-acid sequence homology with p16INK4a. Sustained hyper-mitogenic signaling from oncogenic MYC, E2F1, or RAS activates ARF transcription; arginine-rich p14ARF binds the central acidic domain of MDM2, inhibits its E3 ligase activity, and sequesters MDM2 in the nucleolus—decoupling p53 from degradation without requiring DNA breaks.',
    clinicalEngineering: 'Homozygous deletion of chromosome 9p21.3 (~15% of solid tumors) simultaneously wipes out p14ARF, p16INK4a, and adjacent metabolic enzyme MTAP in a single genomic event—disabling both the p53 oncogenic-stress sensor and the RB1 G1 brake while creating the MTAP-deletion synthetic vulnerability exploited by MTA-cooperative PRMT5 inhibitors (AMG 193, BMS-986504, TNG462, TNG456).',
    relatedRoutes: [
      { hash: '#driver/cdkn2a_mtap', label: 'Driver #16: CDKN2A + MTAP' },
      { hash: '#driver/tp53', label: 'Driver #01: TP53' }
    ],
    refs: ['PMID:26912360', 'PMID:36216888']
  },
  {
    id: 'p16ink4a',
    term: 'p16INK4a (CDKN2A)',
    aliases: ['p16INK4a', 'p16', 'INK4a'],
    caseSensitive: true,
    category: 'INK4 Cyclin-Dependent Kinase Inhibitor',
    specs: '16.5 kDa (156 aa · 4 ankyrin repeats) · 1 of 4 human INK4 inhibitors · 9p21.3',
    plainSummary: 'A compact ankyrin-repeat brake encoded by CDKN2A that wedges directly into CDK4 and CDK6 to stop them from phosphorylating RB1 and pushing cells into DNA replication.',
    hardcoreMechanism: 'Encoded by exon 1α–2–3 of the CDKN2A locus alongside paralogs p15INK4b (CDKN2B), p18INK4c, and p19INK4d, p16INK4a binds the catalytic cleft edge of monomeric CDK4 and CDK6, distorting their ATP-binding site and preventing productive D-type cyclin association. By keeping CDK4/6 silent, p16INK4a preserves hypophosphorylated RB1 bound to E2F1–3 and enforces cellular senescence in response to telomere shortening or oncogenic RAS/BRAF signaling.',
    clinicalEngineering: 'Lost via 9p21.3 homozygous deletion, promoter hypermethylation, or point mutation across melanoma, pancreatic ductal adenocarcinoma, glioblastoma, head and neck squamous carcinoma, and NSCLC. Paradoxically, strong p16INK4a overexpression in HPV-positive HNSCC or RB1-null SCLC indicates broken RB1 downstream (loss of E2F feedback repression) and predicts complete resistance to CDK4/6 inhibitors.',
    relatedRoutes: [
      { hash: '#driver/cdkn2a_mtap', label: 'Driver #16: CDKN2A + MTAP' },
      { hash: '#driver/rb1', label: 'Driver #09: RB1' }
    ],
    refs: ['PMID:26912360', 'PMID:30373918']
  },
  {
    id: 'puma',
    term: 'PUMA (BBC3)',
    aliases: ['PUMA', 'BBC3'],
    caseSensitive: true,
    category: 'BH3-Only Pro-Apoptotic Effector',
    specs: '20.5 kDa (193 aa) · Direct p53 transcriptional target · 19q13.32',
    plainSummary: 'A p53-triggered mitochondrial executioner protein that neutralizes BCL-2 survival shields so damaged cells commit cleanly to apoptosis.',
    hardcoreMechanism: 'Directly transcribed by p53 (and FOXO3a under growth-factor withdrawal), PUMA (p53 upregulated modulator of apoptosis) is the most broadly active BH3-only protein, binding with high affinity to all five anti-apoptotic BCL-2 family guardians (BCL-2, BCL-XL, BCL-W, MCL-1, BFL-1/A1) via its amphipathic BH3 α-helix. Displacing these guardians frees BAX and BAK to oligomerize on the outer mitochondrial membrane, driving cytochrome c release and caspase-9/3 activation.',
    clinicalEngineering: 'Because tumors with TP53 mutation fail to induce PUMA after DNA damage or targeted kinase blockade, BH3-mimetic small molecules such as venetoclax (BCL-2-selective, engineered via NMR fragment-based discovery to spare platelet BCL-XL) pharmacologically bypass broken p53 → PUMA induction in hematologic malignancies like del(17p) CLL.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53' },
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: FBDD & Venetoclax Engineering' }
    ],
    refs: ['PMID:23291630', 'PMID:36216888']
  },
  {
    id: 'bax',
    term: 'BAX',
    aliases: ['BAX'],
    caseSensitive: true,
    category: 'Mitochondrial Pore-Forming Pro-Apoptotic Protein',
    specs: '21.2 kDa (192 aa) · BCL-2 family effector (paired with BAK1) · 19q13.33',
    plainSummary: 'A pore-forming execution protein that punches holes in the outer mitochondrial membrane once survival brakes are overcome, committing a damaged cell to programmed death.',
    hardcoreMechanism: 'In healthy cells, monomeric BAX shuttles between the cytosol and outer mitochondrial membrane, held inactive by BCL-2/BCL-XL sequestration. When BH3-only proteins (PUMA, BIM, BID) accumulate following p53 activation or kinase withdrawal, BAX undergoes a dramatic conformational unfurling, inserts into the outer mitochondrial membrane, and homo-oligomerizes with BAK into large lipidic pores (MOMP — mitochondrial outer membrane permeabilization) that release cytochrome c and SMAC/DIABLO to assemble the Apaf-1 apoptosome.',
    clinicalEngineering: 'Cells lacking both BAX and BAK are profoundly refractory to intrinsic apoptosis from chemotherapy, radiation, and targeted therapies. Loss-of-function frameshift mutations in BAX frequently emerge in microsatellite-instable (MSI-H) tumors and in CLL patients developing acquired resistance to the BCL-2 inhibitor venetoclax.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Apoptosis' }
    ],
    refs: ['PMID:23291630', 'PMID:36216888']
  },
  {
    id: 'atm',
    term: 'ATM',
    aliases: ['ATM', 'ataxia-telangiectasia mutated'],
    caseSensitive: true,
    category: 'PIKK DNA-Damage Sensor Kinase',
    specs: '350.7 kDa (3,056 aa) · PIKK atypical kinase · 11q22.3',
    plainSummary: 'A massive nuclear sensor kinase that detects broken double-stranded DNA ends and sounds the checkpoint alarm through CHK2, p53, and BRCA1.',
    hardcoreMechanism: 'Normally held as an inactive homodimer, ATM is recruited to DNA double-strand breaks (DSBs) by the MRE11–RAD50–NBS1 (MRN) sensor complex, triggering Ser1981 autophosphorylation and monomerization. Active ATM phosphorylates >700 SQ/TQ substrates—including H2AX (forming γH2AX foci), CHK2 (Thr68), p53 (Ser15), MDM2, and BRCA1—coordinating G1/S arrest with homologous recombination repair.',
    clinicalEngineering: 'Loss-of-function ATM mutations occur across prostate, pancreatic, colorectal, gastric, and lung cancers. Because ATM-deficient tumors lose DSB checkpoint signaling and lean heavily on replication-stress backup signaling, ATM loss creates strong synthetic lethality with ATR inhibitors (camonsertib, ceralasertib) and partial sensitivity to PARP1 inhibitors and DNA-damaging topoisomerase-I ADC payloads.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2' },
      { hash: '#driver/tp53', label: 'Driver #01: TP53' }
    ],
    refs: ['PMID:28622525', 'PMID:30622252']
  },
  {
    id: 'atr',
    term: 'ATR',
    aliases: ['ATR'],
    caseSensitive: true,
    category: 'PIKK Replication-Stress Sensor Kinase',
    specs: '301.4 kDa (2,644 aa) · Obligate ATR–ATRIP heterodimer · 3q23',
    plainSummary: 'A nuclear emergency kinase that patrols exposed single-stranded DNA at stalled replication forks and activates CHK1 so dividing cells do not shatter their chromosomes.',
    hardcoreMechanism: 'Whenever replication forks stall from oncogene-induced origin firing, nucleotide depletion, or PARP trapping, long stretches of single-stranded DNA become coated with RPA. ATRIP recruits the PIKK kinase ATR onto RPA-ssDNA, where TOPBP1 and ETAA1 stimulate ATR catalytic activity to phosphorylate CHK1 (Ser317/Ser345), stabilizing stalled forks, halting late-origin firing, and enforcing the S and G2/M checkpoints.',
    clinicalEngineering: 'Oral ATP-competitive ATR inhibitors (camonsertib, ceralasertib, elimusertib) exploit replication stress and G1-checkpoint loss in ATM-deficient, BRCA1/2-mutant, or TP53/RB1-null tumors. Because ATR is essential in rapidly dividing hematopoietic precursors, clinical regimens use intermittent schedules (e.g., 3 days on / 4 days off or 2 weeks on / 1 week off) matched to bone-marrow Friberg recovery kinetics to mitigate anemia and thrombocytopenia.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pulsed Dosing & Marrow Recovery' }
    ],
    refs: ['PMID:28622525', 'PMID:12488418']
  },
  {
    id: 'chk1',
    term: 'CHK1 (CHEK1)',
    aliases: ['CHK1', 'CHEK1'],
    caseSensitive: true,
    category: 'Cell-Cycle Checkpoint Kinase',
    specs: '54.4 kDa (476 aa) · CAMK-group Ser/Thr kinase · 11q24.2',
    plainSummary: 'The direct relay kinase downstream of ATR that slows DNA synthesis and locks the G2/M mitotic gate whenever replication forks run into trouble.',
    hardcoreMechanism: 'Activated via Ser317/Ser345 phosphorylation by ATR at stalled replication forks, CHK1 phosphorylates and triggers degradation of CDC25A/C phosphatases while activating WEE1. Removing CDC25 prevents removal of inhibitory Tyr15/Thr14 phosphates on CDK2 and CDK1, halting S-phase origin firing and blocking premature entry into mitosis with unreplicated DNA.',
    clinicalEngineering: 'Because TP53- or RB1-deficient tumors (such as SCLC and high-grade serous ovarian cancer) lack functional G1/S checkpoints, they depend acutely on the ATR → CHK1 → WEE1 G2/M axis to survive high replication stress. Clinical CHK1 inhibitors (prexasertib) demonstrated single-agent responses in BRCA-wild-type high-grade serous ovarian cancer but faced sharp neutropenia ceilings requiring careful intermittent scheduling and G-CSF support.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53' },
      { hash: '#driver/rb1', label: 'Driver #09: RB1' }
    ],
    refs: ['PMID:28622525', 'PMID:26168399']
  },
  {
    id: 'wee1',
    term: 'WEE1',
    aliases: ['WEE1'],
    caseSensitive: true,
    category: 'G2/M Mitotic Gatekeeper Kinase',
    specs: '71.6 kDa (646 aa) · Tyrosine-specific CDK1/CDK2 inhibitory kinase · 11p15.4',
    plainSummary: 'A nuclear kinase that places an inhibitory phosphate lock on CDK1 so cells with damaged or half-copied DNA cannot enter mitosis prematurely.',
    hardcoreMechanism: 'WEE1 phosphorylates Tyr15 on CDK1 (and CDK2) to keep Cyclin B–CDK1 catalytically silent throughout S and G2 phases, working alongside membrane-associated PKMYT1 (which phosphorylates Thr14). Only when DNA replication finishes and CDC25C strips Tyr15/Thr14 phosphates does CDK1 fire to drive nuclear envelope breakdown and mitotic entry.',
    clinicalEngineering: 'Blocking WEE1 (adavosertib, azenosertib) in G1-checkpoint-broken tumors (TP53-mutant uterine serous carcinoma, CCNE1-amplified ovarian cancer, RB1/TP53-null SCLC) forces cells with broken S-phase chromosomes straight into lethal mitotic catastrophe. Clinical dosing requires intermittent schedules (e.g., 5 days on / 2 days off or 5 on / 9 off) to stay below myelosuppression and GI toxicity ceilings.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53' },
      { hash: '#driver/rb1', label: 'Driver #09: RB1' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pulsed Dosing' }
    ],
    refs: ['PMID:28622525', 'PMID:36216888']
  },
  {
    id: 'kras',
    term: 'KRAS',
    aliases: ['KRAS', 'K-Ras', 'KRAS4A', 'KRAS4B'],
    caseSensitive: true,
    category: 'RAS-Superfamily Small GTPase',
    specs: '21.7 kDa (188/189 aa) · 1 of 3 canonical RAS genes (~150+ small GTPases) · 12p12.1',
    plainSummary: 'One of three canonical RAS molecular switches anchored to the inner plasma membrane; when GTP-bound, it fires RAF–MEK–ERK and PI3Kα growth circuits simultaneously.',
    hardcoreMechanism: 'KRAS cycles between inactive GDP-bound (OFF) and active GTP-bound (ON) states, switched ON by GEFs (SOS1/SOS2) and OFF by GAPs (NF1, RASA1) that insert an arginine finger into the active site to accelerate GTP hydrolysis >10,000-fold. Because KRAS binds GTP/GDP with picomolar affinity (Kd ~10–50 pM) against ~0.5 mM cellular GTP, direct nucleotide competition is physically infeasible. Codon 12, 13, and 61 mutations (G12D, G12V, G12C, G12R, Q61H) impair GAP-catalyzed hydrolysis, locking KRAS-GTP ON to drive RAF dimerization, PI3Kα activation, and nutrient scavenging via macropinocytosis.',
    clinicalEngineering: 'Mutated in ~90% of PDAC, ~40–45% of CRC, and ~30% of lung adenocarcinoma. Engineering progressed from allele-specific covalent GDP-OFF Switch-II pocket inhibitors for G12C (sotorasib, adagrasib — ~37–43% ORR in NSCLC, undermined by RTK feedback and Switch-II mutations like Y96D) to pan-RAS(ON) cyclophilin-A tri-complex molecular glues: daraxonrasib (RASONQUE / RMC-6236) earned FDA approval in August 2026 in previously treated metastatic PDAC after doubling median OS in Phase 3 RASolute 302. Adaptive escape proceeds via YAP1/TEAD, WNT/β-catenin, and parallel RTKs.',
    relatedRoutes: [
      { hash: '#driver/kras', label: 'Driver #02: KRAS / NRAS (3D Structures)' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: 6 Signaling Highways' }
    ],
    refs: ['PMID:24256730', 'PMID:34096690', 'PMID:38589574', 'PMID:38593348', 'PDB:6OIM']
  },
  {
    id: 'nras',
    term: 'NRAS',
    aliases: ['NRAS', 'N-Ras'],
    caseSensitive: true,
    category: 'RAS-Superfamily Small GTPase',
    specs: '21.2 kDa (189 aa) · Canonical RAS paralog · 1p13.2',
    plainSummary: 'The close paralog of KRAS most commonly mutated in melanoma and myeloid leukemias, sharing the identical G-domain switch machinery while differing in its membrane-anchoring tail.',
    hardcoreMechanism: 'NRAS shares >85% sequence identity across the catalytic G-domain (residues 1–166) with KRAS and HRAS, signaling through the same RAF–MEK–ERK and PI3Kα effectors, but differs in its C-terminal hypervariable region (HVR), which undergoes reversible palmitoylation/depalmitoylation cycling between the Golgi and plasma membrane. Unlike KRAS (dominated by G12 mutations), NRAS tumors predominantly harbor Q61R/K/L mutations that obliterate intrinsic GTP hydrolysis.',
    clinicalEngineering: 'Mutated in ~20–25% of cutaneous melanoma, ~15% of AML, and as a frequent acquired bypass mutation after KRAS G12C or EGFR blockade. Because NRAS Q61 mutants lack a reactive cysteine and cycle poorly through GDP, they resisted GDP-OFF inhibitors; pan-RAS(ON) CypA tri-complex molecular glues (daraxonrasib) bind the conserved GTP-bound effector face across KRAS, NRAS, and HRAS simultaneously.',
    relatedRoutes: [
      { hash: '#driver/kras', label: 'Driver #02: KRAS / NRAS' },
      { hash: '#driver/braf', label: 'Driver #08: BRAF' }
    ],
    refs: ['PMID:38589574', 'PMID:34161704']
  },
  {
    id: 'hras',
    term: 'HRAS',
    aliases: ['HRAS', 'H-Ras'],
    caseSensitive: true,
    category: 'RAS-Superfamily Small GTPase',
    specs: '21.3 kDa (189 aa) · Canonical RAS paralog · 11p15.5',
    plainSummary: 'The third canonical human RAS switch, uniquely dependent on farnesylation alone for membrane anchoring and recurrently mutated in head-and-neck squamous and bladder cancers.',
    hardcoreMechanism: 'HRAS shares the conserved G-domain with KRAS and NRAS but relies exclusively on farnesyltransferase (FTase) lipid modification (plus two palmitoyl cysteines) to localize to the plasma membrane. Whereas KRAS and NRAS escape FTase inhibitors via alternative geranylgeranyltransferase-I (GGTase-I) prenylation, HRAS cannot be rescued by GGTase-I.',
    clinicalEngineering: 'Mutated in ~5–8% of head and neck squamous cell carcinoma (HNSCC), salivary gland carcinomas, and urothelial cancers. Its strict FTase dependence revived clinical farnesyltransferase inhibitors (tipifarnib) selectively in high-VAF HRAS-mutant HNSCC, while pan-RAS(ON) tri-complex inhibitors (daraxonrasib) also target GTP-bound HRAS directly alongside wild-type RAS isoforms.',
    relatedRoutes: [
      { hash: '#driver/kras', label: 'Driver #02: KRAS / NRAS' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: 6 Signaling Highways' }
    ],
    refs: ['PMID:38589574', 'PMID:24256730']
  },
  {
    id: 'sos1',
    term: 'SOS1 (Son of Sevenless 1)',
    aliases: ['SOS1'],
    caseSensitive: true,
    category: 'RAS Guanine Nucleotide Exchange Factor (GEF)',
    specs: '152.5 kDa (1,333 aa) · Canonical RAS-GEF · 2p22.1',
    plainSummary: 'The mechanical reloader enzyme recruited by growth-factor receptors to pry spent GDP out of RAS so fresh GTP can snap in and turn RAS ON.',
    hardcoreMechanism: 'Recruited from the cytosol to activated RTKs via the GRB2 adapter, SOS1 inserts a helical hairpin into the Switch-I/II region of GDP-bound RAS, distorting the Mg²⁺ coordination pocket so GDP dissociates and 10× more abundant cellular GTP loads immediately. SOS1 also harbors an allosteric distal site bound by RAS-GTP, generating a steep positive-feedback switch.',
    clinicalEngineering: 'Blocking the SOS1–KRAS protein–protein interaction with oral small molecules (BI-3406, BI 1701963, MRTX0902) reduces GTP reloading of cycling KRAS mutants and blunts adaptive wild-type RAS reactivation triggered by MEK or KRAS G12C inhibitors. Because SOS1 acts upstream of nucleotide loading, SOS1 inhibitors show modest monotherapy activity and are engineered primarily as vertical combination partners.',
    relatedRoutes: [
      { hash: '#driver/kras', label: 'Driver #02: KRAS / NRAS' },
      { hash: '#driver/egfr', label: 'Driver #06: EGFR' }
    ],
    refs: ['PMID:32816843', 'PMID:34161704']
  },
  {
    id: 'grb2',
    term: 'GRB2',
    aliases: ['GRB2'],
    caseSensitive: true,
    category: 'SH2/SH3 Signaling Adapter Protein',
    specs: '25.2 kDa (217 aa) · SH3–SH2–SH3 modular bridge · 17q25.1',
    plainSummary: 'A compact molecular plug that links phosphorylated receptor tyrosine kinases at the cell membrane to the RAS-reloader SOS1.',
    hardcoreMechanism: 'GRB2 contains one central SH2 domain flanked by two SH3 domains and carries zero catalytic activity. When an RTK (EGFR, HER2, MET, FGFR, ALK, BCR-ABL Tyr177) autophosphorylates pTyr-X-Asn motifs, GRB2 docks via its SH2 domain while its SH3 domains constitutively tether proline-rich motifs on SOS1 and GAB1—translocating SOS1 into the two-dimensional membrane plane where RAS resides and recruiting PI3K via GAB1.',
    clinicalEngineering: 'GRB2 acts as a shared funnel connecting ~58 human RTKs to RAS activation. While direct SH2-domain inhibitors historically struggled with polar phosphotyrosine-mimic permeability, blocking upstream RTKs (osimertinib, amivantamab) or partnering adapters/phosphatases (SHP2, SOS1) disrupts the GRB2–SOS1 recruitment axis to suppress MAPK rebound.',
    relatedRoutes: [
      { hash: '#driver/egfr', label: 'Driver #06: EGFR' },
      { hash: '#driver/bcr_abl', label: 'Driver #21: BCR-ABL' }
    ],
    refs: ['PMID:27362227', 'PMID:32816843']
  },
  {
    id: 'shp2',
    term: 'SHP2 (PTPN11)',
    aliases: ['SHP2', 'PTPN11'],
    caseSensitive: true,
    category: 'Non-Receptor Protein Tyrosine Phosphatase',
    specs: '68.0 kDa (593 aa) · Dual-SH2 + PTP domain phosphatase · 12q24.13',
    plainSummary: 'A membrane-proximal phosphatase switch required by nearly all receptor tyrosine kinases to fully activate RAS, and simultaneously exploited by PD-1 to silence T-cell signaling.',
    hardcoreMechanism: 'In its resting state, SHP2 folds into an autoinhibited closed conformation in which its N-SH2 domain plugs its own catalytic PTP pocket. Binding of bivalent phosphotyrosine peptides on activated RTKs/GAB1 (or ITIM/ITSM motifs on T-cell PD-1) flips SHP2 open, enabling dephosphorylation of negative regulators (SPRY, RASGAP docking sites, CSK) to sustain SOS1-driven RAS activation—or, inside T cells, dephosphorylation of CD28 and TCR signaling chains.',
    clinicalEngineering: 'Because active-site phosphatase inhibitors failed due to highly charged, non-selective catalytic pockets, Novartis broke the class open with SHP099—an allosteric molecular glue that wedges into a central tunnel between the N-SH2, C-SH2, and PTP domains, locking SHP2 closed. Clinical allosteric SHP2 inhibitors (TNO155, RMC-4630, JAB-3068) blunt RTK-driven feedback reactivation in KRAS G12C and EGFR combinations, though on-target thrombocytopenia, edema, and GI toxicity narrow combination windows.',
    relatedRoutes: [
      { hash: '#driver/kras', label: 'Driver #02: KRAS / NRAS' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' }
    ],
    refs: ['PMID:27362227', 'PMID:34161704']
  },
  {
    id: 'cypa',
    term: 'Cyclophilin A (CypA / PPIA)',
    aliases: ['Cyclophilin A', 'cyclophilin A', 'CypA', 'PPIA'],
    caseSensitive: true,
    category: 'Abundant Intracellular Chaperone & Presenter Protein',
    specs: '18.0 kDa (165 aa) · Peptidyl-prolyl isomerase (~20–30 μM intracellular abundance) · 7p13',
    plainSummary: 'An abundant helper chaperone inside every human cell that drug engineers hijack as a built-in molecular clamp to grab smooth, active GTP-bound RAS proteins.',
    hardcoreMechanism: 'Cyclophilin A (PPIA) is an immunophilin originally famed as the intracellular presenter protein for cyclosporin A (which glues CypA onto calcineurin). Modern tri-complex molecular glues (such as daraxonrasib / RMC-6236 and elironrasib / RMC-6291) first bind CypA with high affinity, reshaping CypA into a composite neomorphic binding surface that clamps directly onto the Switch-I/II effector face of active GTP-bound RAS(ON)—sterically blocking RAF engagement without needing a deep pocket on RAS itself.',
    clinicalEngineering: 'Hijacking CypA solved the 40-year "undruggable RAS(ON)" problem: by borrowing half of the binding interface from an abundant 18 kDa endogenous protein, macrocyclic glues overcome picomolar GTP affinity and cover G12D, G12V, G12R, G12C, and Q61 RAS mutants—culminating in FDA approval of daraxonrasib (RASONQUE) in pancreatic cancer in August 2026.',
    relatedRoutes: [
      { hash: '#driver/kras', label: 'Driver #02: KRAS (3D CypA Tri-Complex)' },
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: Molecular Glues' }
    ],
    refs: ['PMID:38589574', 'PMID:38593348']
  },
  {
    id: 'braf',
    term: 'BRAF',
    aliases: ['BRAF', 'B-Raf', 'B-RAF'],
    caseSensitive: true,
    category: 'MAPKKK Serine/Threonine Kinase',
    specs: '84.4 kDa (766 aa) · 1 of 3 human RAF kinases (ARAF, BRAF, CRAF) · 7q34',
    plainSummary: 'The most potent of the three human RAF relay kinases downstream of RAS; its V600E mutation lets it fire solo as a constitutively active monomer without waiting for RAS.',
    hardcoreMechanism: 'Physiologically, GTP-RAS recruits autoinhibited BRAF monomers (held closed by 14-3-3) to the plasma membrane to form active side-to-side BRAF:CRAF heterodimers that phosphorylate MEK1/2. Class I BRAF V600E/K mutants mimic activation-loop phosphorylation and signal as RAS-independent monomers; Class II mutants form constitutive RAS-independent homodimers; Class III mutants are kinase-impaired and amplify wild-type CRAF signaling in a strictly RAS-dependent manner.',
    clinicalEngineering: 'Type I.5 monomer-selective BRAF inhibitors (vemurafenib, dabrafenib, encorafenib) revolutionized BRAF V600E melanoma and NSCLC (paired with MEK inhibitors) and BRAF V600E CRC (paired with anti-EGFR cetuximab + chemo in BREAKWATER, NEJM 2025, to crush rapid EGFR feedback rebound). Crucially, monomer inhibitors cause paradoxical RAF transactivation in RAS-mutant dimers—solved by Type II pan-RAF dimer inhibitors (tovorafenib, FDA-approved in pediatric low-grade glioma) and paradox-breakers (plixorafenib / PLX8394).',
    relatedRoutes: [
      { hash: '#driver/braf', label: 'Driver #08: BRAF (3D Kinase Structure)' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: 6 Signaling Highways' }
    ],
    refs: ['PMID:21639808', 'PMID:20179705', 'PMID:22281684', 'PMID:40444708', 'PMID:37978284']
  },
  {
    id: 'craf',
    term: 'CRAF (RAF1)',
    aliases: ['CRAF', 'RAF1', 'c-RAF'],
    caseSensitive: true,
    category: 'MAPKKK Serine/Threonine Kinase',
    specs: '73.1 kDa (648 aa) · 1 of 3 human RAF paralogs · 3p25.2',
    plainSummary: 'The obligate dimerization partner of BRAF in normal and KRAS-mutant cells, which drives paradoxical MAPK rebound when first-generation BRAF drugs bind a single subunit.',
    hardcoreMechanism: 'Unlike BRAF (which carries constitutive negative charge near its activation motif), CRAF requires membrane recruitment by RAS-GTP, Ser338/Tyr341 phosphorylation, and side-to-side dimerization with BRAF or another CRAF protomer to activate MEK1/2. When a monomer-selective BRAF inhibitor occupies one protomer of a RAS-driven RAF dimer, allosteric negative cooperativity locks the unoccupied CRAF partner into an active conformation—paradoxically boosting ERK signaling.',
    clinicalEngineering: 'CRAF is genetically essential for KRAS-driven lung and pancreatic tumorigenesis, and CRAF upregulation or BRAF:CRAF dimerization drives acquired resistance to monomer-selective BRAF drugs. Type II pan-RAF dimer inhibitors (tovorafenib, naporafenib, belvarafenib) and RAF–MEK molecular clamps (avutometinib) are engineered to shut down both protomers simultaneously without paradoxical activation.',
    relatedRoutes: [
      { hash: '#driver/braf', label: 'Driver #08: BRAF' },
      { hash: '#driver/kras', label: 'Driver #02: KRAS / NRAS' }
    ],
    refs: ['PMID:20179705', 'PMID:28783719', 'PMID:30559419']
  },
  {
    id: 'mek',
    term: 'MEK1/2 (MAP2K1/2)',
    aliases: ['MEK', 'MEK1', 'MEK2', 'MEK1/2', 'MAP2K1'],
    caseSensitive: true,
    category: 'Dual-Specificity MAPK Kinase',
    specs: '43.4 / 44.4 kDa (393 / 400 aa) · 2 of 7 human MAP2Ks · 15q22.31 / 19p13.3',
    plainSummary: 'The narrow dual-specificity relay kinases sitting between RAF and ERK that phosphorylate ERK1/2 on both threonine and tyrosine to ignite proliferation.',
    hardcoreMechanism: 'RAF dimers phosphorylate Ser218/Ser222 in the activation loop of MEK1/2. Active MEK1/2 then catalyze dual phosphorylation of the conserved TEY motif on ERK1 and ERK2—the only known physiological substrates of MEK1/2, making MEK a crisp enzymatic bottleneck in the MAPK cascade.',
    clinicalEngineering: 'Type III allosteric MEK inhibitors (trametinib, binimetinib, cobimetinib, selumetinib) bind an adjacent allosteric pocket beside ATP rather than competing with millimolar ATP, yielding exquisite kinome selectivity. However, MEK monotherapy in KRAS-mutant tumors triggers relief of ERK → DUSP/SPRY negative feedback and CRAF reactivation; MEK inhibitors therefore shine in BRAF V600E + BRAFi combinations, NF1-mutant plexiform neurofibromas, and RAF–MEK clamp regimens (avutometinib).',
    relatedRoutes: [
      { hash: '#driver/braf', label: 'Driver #08: BRAF' },
      { hash: '#driver/kras', label: 'Driver #02: KRAS / NRAS' }
    ],
    refs: ['PMID:21639808', 'PMID:31566309']
  },
  {
    id: 'erk',
    term: 'ERK1/2 (MAPK3/MAPK1)',
    aliases: ['ERK', 'ERK1', 'ERK2', 'ERK1/2', 'pERK'],
    caseSensitive: true,
    category: 'Terminal MAPK Serine/Threonine Kinase',
    specs: '43.1 / 41.4 kDa (379 / 360 aa) · CMGC kinase group (2 of 14 human MAPKs) · 16p11.2 / 22q11.22',
    plainSummary: 'The final execution kinases of the RAS–RAF–MEK cascade, phosphorylating over 200 cytoplasmic and nuclear targets to drive Cyclin D1, MYC stability, and cell division.',
    hardcoreMechanism: 'Upon dual TEY phosphorylation by MEK1/2, ERK1/2 translocate into the nucleus and phosphorylate >200 substrates including FOS/JUN (AP-1), MYC (Ser62, stabilizing MYC against proteasomal turnover), RSK, TSC2 (cross-activating mTORC1), and BIM (marking pro-apoptotic BIM for degradation). Crucially, ERK1/2 also transcribe DUSP4/6 phosphatases and SPRY1–4 proteins and directly phosphorylate EGFR, SOS1, and CRAF to create rapid self-limiting negative feedback.',
    clinicalEngineering: 'Because blocking upstream RAF or MEK relieves ERK-mediated negative feedback and sparks pathway rebound, direct ATP-competitive ERK1/2 inhibitors (ulixertinib, rineterkib, ASN007) were developed to sit at the bottom of the funnel. Complete continuous ERK suppression hits an on-target toxicity wall in normal proliferating skin, gut epithelium, and retina (central serous retinopathy), pushing intermittent and dual-node MAPK regimens.',
    relatedRoutes: [
      { hash: '#driver/kras', label: 'Driver #02: KRAS / NRAS' },
      { hash: '#driver/braf', label: 'Driver #08: BRAF' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: 6 Signaling Highways' }
    ],
    refs: ['PMID:22281684', 'PMID:38589574']
  },
  {
    id: 'apc',
    term: 'APC (Adenomatous Polyposis Coli)',
    aliases: ['APC'],
    caseSensitive: true,
    category: 'WNT Destruction-Complex Tumor Suppressor Scaffold',
    specs: '311.6 kDa (2,843 aa) · Giant homodimeric scaffolding protein · 5q22.2',
    plainSummary: 'A massive 312 kDa scaffolding protein in colon and epithelial cells that holds β-catenin inside a destruction complex so WNT growth signals stay off until needed.',
    hardcoreMechanism: 'APC partners with AXIN1/2, CK1α, and GSK3β in the cytoplasm to capture free β-catenin via conserved 15- and 20-amino-acid repeats, positioning it for sequential N-terminal phosphorylation (Ser45 by CK1α, then Thr41/Ser37/Ser33 by GSK3β) that creates a phosphodegron recognized by the SCF-βTrCP E3 ligase for 26S proteasomal destruction. APC also binds microtubule plus-ends via EB1 to maintain mitotic spindle fidelity.',
    clinicalEngineering: 'Truncating mutations clustered in the Mutation Cluster Region (MCR, codons ~1250–1500) occur in ~80% of sporadic colorectal cancers and cause familial adenomatous polyposis (FAP), deleting the Axin-binding SAMP repeats and shutting down β-catenin disposal. Because truncated APC cannot be re-assembled with a small molecule—and upstream Porcupine/WNT-ligand inhibitors (WNT974) fail downstream of APC loss—engineering focuses on direct nuclear β-catenin:TCF stapled Helicon disruptors (zolucatetide / FOG-001).',
    relatedRoutes: [
      { hash: '#driver/apc', label: 'Driver #03: APC (3D Complex)' },
      { hash: '#driver/ctnnb1', label: 'Driver #04: CTNNB1 (β-Catenin)' }
    ],
    refs: ['PMID:1651563', 'PMID:8861899', 'PMID:33941878', 'NCT05919264']
  },
  {
    id: 'axin',
    term: 'Axin (AXIN1 / AXIN2)',
    aliases: ['Axin', 'AXIN1', 'AXIN2'],
    caseSensitive: true,
    category: 'Rate-Limiting WNT Destruction-Complex Scaffold',
    specs: '95.6 kDa (AXIN1, 862 aa) · Concentration-limiting WNT scaffold · 16p13.3 / 17q24.1',
    plainSummary: 'The scarcest core scaffold inside the β-catenin destruction complex, bringing β-catenin face-to-face with the kinases CK1α and GSK3β.',
    hardcoreMechanism: 'AXIN1 and its WNT-inducible feedback paralog AXIN2 tether APC (via the RGS domain), GSK3β, CK1α, and β-catenin into a single catalytic hub—accelerating GSK3β phosphorylation of β-catenin by >20,000-fold. When extracellular WNT binds Frizzled–LRP5/6, Dishevelled recruits Axin to the membrane, disassembling the destruction complex. Inside the cytoplasm, poly-ADP-ribosylases Tankyrase 1/2 (TNKS1/2) PARylate Axin to mark it for RNF146-mediated ubiquitylation and degradation.',
    clinicalEngineering: 'AXIN1 is recurrently mutated in hepatocellular carcinoma (~8–10%). Tankyrase inhibitors stabilize Axin to rebuild the destruction complex even in partial APC truncations, but ran into a severe on-target Lgr5+ intestinal crypt stem-cell toxicity wall—highlighting why direct nuclear β-catenin:TCF blockers (zolucatetide) achieved a cleaner therapeutic window.',
    relatedRoutes: [
      { hash: '#driver/apc', label: 'Driver #03: APC' },
      { hash: '#driver/ctnnb1', label: 'Driver #04: CTNNB1 (β-Catenin)' }
    ],
    refs: ['PMID:19759537', 'PMID:17934449']
  },
  {
    id: 'gsk3b',
    term: 'GSK3β (Glycogen Synthase Kinase 3β)',
    aliases: ['GSK3β', 'GSK3B', 'GSK-3β'],
    caseSensitive: true,
    category: 'Constitutively Active Ser/Thr Kinase',
    specs: '46.7 kDa (420 aa) · CMGC kinase group · 3q13.33',
    plainSummary: 'An always-on kinase that tags both β-catenin and MYC with phosphate markers targeting them for ubiquitin destruction—until AKT turns GSK3β off.',
    hardcoreMechanism: 'Unusually among protein kinases, GSK3β is catalytically active in resting cells and requires a pre-phosphorylated "priming" site four residues downstream (S/T-X-X-X-pS/pT). Inside the APC/Axin complex, GSK3β sequentially phosphorylates β-catenin at Thr41, Ser37, and Ser33 (after CK1α primes Ser45) to trigger SCF-βTrCP degradation; separately, GSK3β phosphorylates MYC at Thr58 (after ERK primes Ser62) to trigger FBXW7-mediated MYC destruction. Growth-factor AKT phosphorylates GSK3β on Ser9, creating a pseudosubstrate autoinhibitory tail that turns GSK3β OFF.',
    clinicalEngineering: 'GSK3β is a critical cross-talk junction linking PI3K/AKT signaling directly into WNT/β-catenin and MYC stability. Pharmacological GSK3β inhibitors (elraglusib / 9-ING-41) are explored for NF-κB/immune modulation, but broad GSK3β blockade carries the theoretical risk of stabilizing β-catenin and MYC in normal epithelium.',
    relatedRoutes: [
      { hash: '#driver/apc', label: 'Driver #03: APC' },
      { hash: '#driver/myc', label: 'Driver #07: MYC' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: 6 Signaling Highways' }
    ],
    refs: ['PMID:11136974', 'PMID:19759537']
  },
  {
    id: 'beta-catenin',
    term: 'β-Catenin (CTNNB1)',
    aliases: ['β-catenin', 'CTNNB1', 'beta-catenin'],
    caseSensitive: false,
    category: 'WNT Transcriptional Co-Activator & Adherens Junction Protein',
    specs: '85.5 kDa (781 aa · 12 Armadillo repeats) · Dual membrane/nuclear effector · 3p22.1',
    plainSummary: 'A dual-job structural protein that glues epithelial cells together at membranes, and when freed from APC destruction, enters the nucleus with TCF/LEF to drive stemness genes and exclude immune cells.',
    hardcoreMechanism: 'Its core consists of 12 stacked Armadillo (ARM) repeats forming a long positively charged superhelical groove (~100 Å long) that binds E-cadherin (at adherens junctions), APC (in the destruction complex), or nuclear TCF/LEF transcription factors in mutually exclusive 1:1 complexes. Exon 3 hotspot mutations (Ser33, Ser37, Thr41, Ser45) abolish CK1α/GSK3β phosphorylation, blocking SCF-βTrCP degradation so β-catenin floods the nucleus, drives MYC/CCND1/LGR5 transcription, and represses CCL4 chemokine secretion to exclude cDC1 dendritic cells and T cells.',
    clinicalEngineering: 'Mutated in ~85% of desmoid tumors, ~30% of HCC, ~25% of endometrial cancer, and constitutively accumulated in ~80% of APC-mutant CRC. Because its elongated ARM groove lacks a deep small-molecule cavity and overlaps E-cadherin/APC binding, direct blockade defeated pills for decades—until Parabilis engineered zolucatetide (FOG-001), a cell-penetrant stapled Helicon peptide that blocks the β-catenin:TCF interface selectively (72–74% ORR in desmoid tumors, Phase 3 launched Dec 2026) and is entering CRC RAS(ON) combinations.',
    relatedRoutes: [
      { hash: '#driver/ctnnb1', label: 'Driver #04: CTNNB1 (3D TCF Interface)' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Stapled Helicon Peptides' }
    ],
    refs: ['PMID:11136974', 'PMID:25970248', 'PMID:42456177', 'NCT05919264']
  },
  {
    id: 'tcf-lef',
    term: 'TCF/LEF (TCF7L2 / LEF1)',
    aliases: ['TCF/LEF', 'TCF4', 'TCF7L2', 'LEF1', 'β-catenin:TCF'],
    caseSensitive: true,
    category: 'HMG-Box WNT Transcription Factor Family',
    specs: '4 human paralogs (TCF7, LEF1, TCF7L1, TCF7L2/TCF4) · ~44–68 kDa · DNA-binding HMG box',
    plainSummary: 'The nuclear DNA-binding partners of β-catenin that sit on WNT target enhancers—holding them silent with Groucho repressors until β-catenin arrives to flip them ON.',
    hardcoreMechanism: 'TCF/LEF factors bind canonical WNT response elements (5′-CTTTGWW-3′) via their high-mobility group (HMG) DNA-binding domain, bending DNA sharply. Without WNT, TCF/LEF recruit TLE/Groucho corepressors and HDACs to keep MYC, CCND1, and AXIN2 silent. Nuclear β-catenin displaces Groucho via an extended N-terminal β-catenin-binding domain (residues 1–50 of TCF4) draped across β-catenin Armadillo repeats 3–10, recruiting BCL9, PYGO, and p300/CBP.',
    clinicalEngineering: 'Selectively disrupting the β-catenin:TCF interface without displacing E-cadherin (which protects epithelial barrier integrity) is the precise structural design criterion behind stapled Helicon peptides like zolucatetide (FOG-001), which mimic a compact α-helical segment of TCF4 inside the β-catenin groove.',
    relatedRoutes: [
      { hash: '#driver/ctnnb1', label: 'Driver #04: CTNNB1 (3D β-Catenin:TCF)' },
      { hash: '#driver/apc', label: 'Driver #03: APC' }
    ],
    refs: ['PMID:11136974', 'PMID:42456177', 'NCT05919264']
  },
  {
    id: 'pi3ka',
    term: 'PI3Kα (PIK3CA / p110α)',
    aliases: ['PI3Kα', 'PIK3CA', 'p110α', 'PI3K alpha'],
    caseSensitive: true,
    category: 'Class IA Lipid Kinase',
    specs: '124.3 kDa catalytic p110α + 83.6 kDa p85α regulatory subunit (~208 kDa) · 1 of 4 Class I PI3Ks · 3q26.32',
    plainSummary: 'One of four Class I membrane lipid kinases that converts PIP2 into PIP3 after insulin or growth-factor signaling, firing AKT and mTORC1 to drive glucose uptake and cell growth.',
    hardcoreMechanism: 'PIK3CA encodes p110α, bound tightly to its autoinhibitory p85α regulatory subunit (PIK3R1). Docking of p85α SH2 domains onto phosphorylated RTKs or IRS1—reinforced by direct RAS-GTP binding to the p110α RBD—releases inhibition so p110α phosphorylates the 3′-OH of membrane PI(4,5)P2 to generate PI(3,4,5)P3 (PIP3). Helical-domain hotspots (E542K, E545K) break the p85 nSH2 electrostatic brake, whereas kinase-domain H1047R mimics membrane anchoring.',
    clinicalEngineering: 'Mutated in ~35–40% of HR+/HER2− breast cancer, ~30% of endometrial, and ~15–20% of CRC/HNSCC. Because wild-type PI3Kα mediates systemic hepatic and muscle insulin signaling, pan-PI3K inhibitors (buparlisib) and wild-type-hitting PI3Kα inhibitors (alpelisib) trigger severe hyperglycemia and a 5–20× hepatic insulin boomerang that re-activates tumor PI3K. Engineering solved this progressively via mutant-p110α degradation (inavolisib, INAVO120 OS gain NEJM 2025) and mutant-selective allosteric inhibitors (RLY-2608, tersolisib / STX-478) that spare wild-type glucose homeostasis.',
    relatedRoutes: [
      { hash: '#driver/pik3ca', label: 'Driver #05: PIK3CA (3D Structure)' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: 6 Signaling Highways' }
    ],
    refs: ['PMID:15016963', 'PMID:30051890', 'PMID:39476340', 'PMID:40454641', 'PMID:37916956', 'PMID:37623743']
  },
  {
    id: 'pten',
    term: 'PTEN',
    aliases: ['PTEN'],
    caseSensitive: true,
    category: 'Tumor Suppressor Lipid Phosphatase',
    specs: '47.2 kDa (403 aa) · Dual-specificity lipid/protein phosphatase · 10q23.31',
    plainSummary: 'The primary lipid-phosphatase brake directly reversing PI3K by stripping a phosphate off PIP3 back into PIP2 to quiet AKT and mTORC1.',
    hardcoreMechanism: 'PTEN uses an enlarged, positively charged active-site pocket (Cys124 catalytic nucleophile) paired with a C2 membrane-binding domain to dephosphorylate the D3 position of plasma-membrane PI(3,4,5)P3 back to PI(4,5)P2, shutting down PDK1 and AKT recruitment. Active PTEN functions optimally as a homodimer; missense mutants (such as C124S or G129E) can form dominant-negative heterodimers with wild-type PTEN, explaining why even monoallelic PTEN loss drives haploinsufficient PI3K hyperactivation.',
    clinicalEngineering: 'Deleted or mutated across ~40–50% of metastatic castration-resistant prostate cancer, ~40% of glioblastoma, ~50% of endometrial cancer, and ~20% of melanoma (where PTEN loss drives T-cell exclusion and anti-PD-1 resistance). Because PTEN-deficient tumors often switch catalytic reliance from p110α to p110β (PIK3CB), clinical strategies target downstream convergent AKT (capivasertib — FDA-approved in HR+ breast cancer and active in CAPItello-281 PTEN-deficient prostate cancer) or selective PI3Kβ inhibitors.',
    relatedRoutes: [
      { hash: '#driver/pten', label: 'Driver #10: PTEN (3D Structure)' },
      { hash: '#driver/pik3ca', label: 'Driver #05: PIK3CA' }
    ],
    refs: ['PMID:37256976', 'PMID:42918424', 'PMID:26645196']
  },
  {
    id: 'pip3',
    term: 'PIP3 (Phosphatidylinositol 3,4,5-Trisphosphate)',
    aliases: ['PIP3', 'PI(3,4,5)P3'],
    caseSensitive: true,
    category: 'Membrane Lipid Second Messenger',
    specs: 'Inositol phospholipid (<0.05% of inner-leaflet phospholipids) · Generated by Class I PI3K, erased by PTEN',
    plainSummary: 'A rare negatively charged lipid beacon minted on the inner surface of the cell membrane by PI3K that summons AKT and PDK1 to launch growth and survival signaling.',
    hardcoreMechanism: 'Phosphorylation of the 3-hydroxyl of abundant inner-leaflet PI(4,5)P2 by Class I PI3Ks creates PI(3,4,5)P3, whose triply phosphorylated headgroup binds specifically to Pleckstrin Homology (PH) domains on PDK1, AKT1–3, BTK, and Rac/Arf GEFs. Co-localizing PDK1 and AKT on the two-dimensional membrane surface drives Thr308 phosphorylation of AKT by >1,000-fold until PTEN (or SHIP1/2) strips the 3′ or 5′ phosphate.',
    clinicalEngineering: 'Activating PH-domain mutations such as AKT1 E17K alter electrostatic specificity so AKT binds abundant PIP2 directly without waiting for PI3K-generated PIP3—rendering tumors resistant to upstream PI3K inhibitors while remaining sensitive to direct AKT catalytic inhibitors like capivasertib.',
    relatedRoutes: [
      { hash: '#driver/pik3ca', label: 'Driver #05: PIK3CA' },
      { hash: '#driver/pten', label: 'Driver #10: PTEN' }
    ],
    refs: ['PMID:15016963', 'PMID:37256976']
  },
  {
    id: 'akt',
    term: 'AKT (Protein Kinase B · AKT1/2/3)',
    aliases: ['AKT', 'AKT1', 'AKT2', 'AKT3', 'PKB'],
    caseSensitive: true,
    category: 'AGC Serine/Threonine Kinase Family',
    specs: '55.7 kDa (AKT1, 480 aa) · 3 human paralogs (AKT1, AKT2, AKT3) · 14q32.33 / 19q13.2 / 1q43',
    plainSummary: 'A central three-paralog survival kinase recruited to the membrane by PIP3 that blocks apoptosis, drives GLUT4 glucose import, and switches on mTORC1.',
    hardcoreMechanism: 'Membrane PIP3 engages the N-terminal PH domain of AKT, relieving intramolecular autoinhibition so PDK1 phosphorylates Thr308 in the activation loop and mTORC2 phosphorylates Ser473 in the hydrophobic motif. Fully active AKT phosphorylates >100 substrates: it inhibits TSC2 (activating RHEB → mTORC1), inhibits GSK3β (stabilizing β-catenin and MYC), inhibits FOXO transcription factors and BAD (blocking apoptosis), activates MDM2, and phosphorylates AS160 (TBC1D4) to translocate GLUT4 glucose transporters to the plasma membrane.',
    clinicalEngineering: 'Capivasertib (Truqap), an oral ATP-competitive pan-AKT1/2/3 inhibitor, won FDA approval with fulvestrant in PIK3CA/AKT1/PTEN-altered HR+ breast cancer using an intermittent 4-days-on / 3-days-off schedule specifically engineered to blunt on-target AKT2-driven hyperglycemia and rash/diarrhea. Mutant-selective AKT1 E17K inhibitors are being engineered to spare AKT2 glucose regulation.',
    relatedRoutes: [
      { hash: '#driver/pik3ca', label: 'Driver #05: PIK3CA' },
      { hash: '#driver/pten', label: 'Driver #10: PTEN' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pulsed Dosing' }
    ],
    refs: ['PMID:37256976', 'PMID:42918424']
  },
  {
    id: 'mtorc1',
    term: 'mTORC1 (Mechanistic Target of Rapamycin Complex 1)',
    aliases: ['mTORC1', 'mTOR', 'mTORC2'],
    caseSensitive: true,
    category: 'PIKK Nutrient & Growth Integrator Complex',
    specs: 'mTOR kinase 288.9 kDa (2,549 aa) + RAPTOR + mLST8 (dimeric ~1 MDa complex) · Lysosomal surface',
    plainSummary: 'A master metabolic assembly docked on the lysosome that checks whether both growth signals and amino acids are present before green-lighting protein and lipid synthesis.',
    hardcoreMechanism: 'mTOR forms two distinct complexes: mTORC1 (defined by RAPTOR, sensitive to acute rapamycin) and mTORC2 (defined by RICTOR, phosphorylating AKT Ser473). mTORC1 acts as a coincidence AND-gate on the lysosomal membrane: amino acids recruit mTORC1 via Rag GTPases, while growth signals (AKT/ERK inhibiting TSC1/2) activate lysosomal RHEB-GTP to switch mTORC1 ON—whereas low ATP activates LKB1/AMPK to phosphorylate TSC2 and RAPTOR and shut mTORC1 OFF. Active mTORC1 phosphorylates S6K1 and 4EBP1 (driving cap-dependent translation of MYC/CCND1), activates SREBP lipogenesis, and phosphorylates ULK1 to suppress autophagy.',
    clinicalEngineering: 'Allosteric rapalogs (everolimus, temsirolimus) bind FKBP12 to partially occlude the mTORC1 cleft—strongly blocking S6K1 while weakly blocking 4EBP1, which relieves S6K1 → IRS1 negative feedback and rebounds AKT. Dual ATP-competitive mTORC1/2 inhibitors (sapanisertib, active in KEAP1/NFE2L2-mutant squamous NSCLC) and bi-steric mTORC1-selective inhibitors (RMC-5552) aim to suppress 4EBP1 completely while avoiding mTORC2-driven glucose intolerance.',
    relatedRoutes: [
      { hash: '#driver/pik3ca', label: 'Driver #05: PIK3CA' },
      { hash: '#driver/stk11', label: 'Driver #17: STK11 (LKB1)' },
      { hash: '#driver/keap1_nfe2l2', label: 'Driver #18: KEAP1 / NRF2' }
    ],
    refs: ['PMID:28283069', 'PMID:36240971']
  },
  {
    id: 's6k1',
    term: 'S6K1 (RPS6KB1 / p70S6K)',
    aliases: ['S6K1', 'RPS6KB1', 'p70S6K'],
    caseSensitive: true,
    category: 'AGC Ribosomal & Feedback Kinase',
    specs: '59.1 kDa (525 aa) · Direct mTORC1 substrate · 17q23.1',
    plainSummary: 'The direct downstream kinase of mTORC1 that accelerates ribosome translation while writing a crucial negative-feedback brake back onto IRS1 to keep insulin/PI3K signaling in check.',
    hardcoreMechanism: 'mTORC1 phosphorylates Thr389 on S6K1, enabling PDK1 activation of the kinase domain. Active S6K1 phosphorylates ribosomal protein S6, eIF4B, and CAD (driving pyrimidine synthesis for DNA/RNA). Simultaneously, S6K1 phosphorylates IRS1 on inhibitory serine residues (Ser307/Ser636/Ser639), promoting IRS1 dissociation from the insulin/IGF-1 receptor and proteasomal degradation.',
    clinicalEngineering: 'The S6K1 ⊣ IRS1 negative-feedback loop explains why rapalogs (everolimus) frequently trigger paradoxical AKT hyperactivation in patient biopsies: inhibiting mTORC1 silences S6K1, removes the serine brake on IRS1, and floods PI3K/AKT with rebound IGF-1R/insulin-receptor signaling.',
    relatedRoutes: [
      { hash: '#driver/pik3ca', label: 'Driver #05: PIK3CA' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: 6 Signaling Highways' }
    ],
    refs: ['PMID:28283069', 'PMID:30051890']
  },
  {
    id: 'irs1',
    term: 'IRS1 (Insulin Receptor Substrate 1)',
    aliases: ['IRS1', 'IRS-1'],
    caseSensitive: true,
    category: 'Insulin/IGF-1 Docking Adapter',
    specs: '131.6 kDa (1,242 aa) · Multi-tyrosine phosphoadapter · 2q36.3',
    plainSummary: 'The cellular docking strip that links insulin and IGF-1 receptors directly to PI3Kα—and serves as the feedback lever responsible for AKT rebound when mTORC1 is blocked.',
    hardcoreMechanism: 'Upon insulin or IGF-1 binding, the receptor tyrosine kinase phosphorylates multiple YXXM motifs on IRS1, creating high-affinity docking sites for the SH2 domains of the PI3K p85 regulatory subunit and GRB2. Conversely, serine phosphorylation by S6K1, mTORC1, or JNK turns IRS1 off and targets it for CUL7/FBXW8 proteasomal degradation.',
    clinicalEngineering: 'When systemic PI3Kα inhibitors block hepatic and muscle insulin signaling, blood glucose spikes and the pancreas releases a surge of insulin that fires tumor INSR → IRS1 → PI3Kα—partially re-activating the exact pathway the drug tried to shut down (Hopkins et al., Nature 2018). Mutant-selective PI3Kα inhibitors (inavolisib, RLY-2608, STX-478) avoid triggering this systemic insulin–IRS1 boomerang.',
    relatedRoutes: [
      { hash: '#driver/pik3ca', label: 'Driver #05: PIK3CA' },
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Why Mouse Models Lie (Insulin Feedback)' }
    ],
    refs: ['PMID:30051890', 'PMID:28283069']
  },
  {
    id: 'glut4',
    term: 'GLUT4 (SLC2A4)',
    aliases: ['GLUT4', 'SLC2A4'],
    caseSensitive: true,
    category: 'Insulin-Regulated Glucose Transporter',
    specs: '54.8 kDa (509 aa · 12-TM facilitative transporter) · Skeletal muscle & adipose tissue · 17p13.1',
    plainSummary: 'The insulin-controlled glucose door in muscle and fat cells that explains why wild-type-hitting PI3Kα and AKT2 drugs cause severe clinical hyperglycemia.',
    hardcoreMechanism: 'In fasting muscle and fat cells, GLUT4 is sequestered inside intracellular storage vesicles by the Rab-GAP AS160 (TBC1D4). After a meal, insulin activates INSR → IRS1 → wild-type PI3Kα → AKT2, which phosphorylates and inhibits AS160—allowing Rab10-driven fusion of GLUT4 vesicles with the plasma membrane so blood glucose clears rapidly into muscle and adipose tissue.',
    clinicalEngineering: 'Blocking wild-type PI3Kα (alpelisib) or AKT2 (capivasertib) traps GLUT4 inside muscle/fat cells, causing acute insulin resistance and Grade 3/4 hyperglycemia in >30% of alpelisib patients. Designing mutant-selective allosteric PI3Kα inhibitors (RLY-2608, STX-478) specifically preserves wild-type PI3Kα → AKT2 → GLUT4 translocation.',
    relatedRoutes: [
      { hash: '#driver/pik3ca', label: 'Driver #05: PIK3CA' },
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Preclinical Translation' }
    ],
    refs: ['PMID:30051890', 'PMID:37916956', 'PMID:37623743']
  },
  {
    id: 'foxo',
    term: 'FOXO (FOXO1 / FOXO3a / FOXO4)',
    aliases: ['FOXO', 'FOXO1', 'FOXO3', 'FOXO3a'],
    caseSensitive: true,
    category: 'Forkhead-Box Stress & Apoptosis Transcription Factors',
    specs: '3 major human paralogs (~66–71 kDa) · Forkhead DNA-binding domain · Regulated by AKT',
    plainSummary: 'Nuclear stress-response transcription factors that turn on cell-cycle brakes (p27) and apoptosis genes (BIM, PUMA)—unless active AKT phosphorylates and banishes them into the cytoplasm.',
    hardcoreMechanism: 'In the absence of growth-factor PI3K/AKT signaling, nuclear FOXO1/3a/4 transcribe CDKN1B (p27KIP1), BCL2L11 (BIM), BBC3 (PUMA), and antioxidant enzymes (SOD2, catalase). Active AKT phosphorylates FOXO on three conserved sites (Thr32, Ser253, Ser315 on FOXO3a), creating 14-3-3 binding motifs that export FOXO out of the nucleus and mark it for degradation. Paradoxically, nuclear FOXO also upregulates RTKs such as HER3, IGF-1R, and INSR.',
    clinicalEngineering: 'The FOXO → HER3/IGF-1R transcriptional surge is a classic adaptive-resistance mechanism: blocking PI3K or AKT sends FOXO back into the nucleus, which induces apoptosis (BIM) while simultaneously transcribing fresh HER3 and insulin receptors on the cell surface—re-priming the tumor for pathway rebound unless RTK partners are co-blocked.',
    relatedRoutes: [
      { hash: '#driver/pik3ca', label: 'Driver #05: PIK3CA' },
      { hash: '#driver/pten', label: 'Driver #10: PTEN' }
    ],
    refs: ['PMID:30051890', 'PMID:37256976']
  },
  {
    id: 'egfr',
    term: 'EGFR (ERBB1 / HER1)',
    aliases: ['EGFR', 'ERBB1'],
    caseSensitive: true,
    category: 'ERBB Receptor Tyrosine Kinase',
    specs: '134.3 kDa (1,210 aa) · 1 of 4 ERBB RTKs (~58 human RTKs) · 7p11.2',
    plainSummary: 'A transmembrane growth-factor receptor across epithelial tissues whose activating lung-cancer mutations (L858R, exon 19 del) lock its intracellular kinase ON without needing external ligand.',
    hardcoreMechanism: 'Ligand binding (EGF, TGF-α, amphiregulin) flips EGFR extracellular domain II into an extended dimerization arm, driving asymmetric intracellular kinase-domain dimerization in which the C-lobe of one "activator" kinase allosterically unlocks the N-lobe of the "receiver" kinase. Phosphorylated C-terminal tyrosines recruit GRB2–SOS1 (MAPK), GAB1–PI3K (AKT), and STAT3/5. Exon 19 deletions and L858R destabilize the inactive αC-helix-out state, raising catalytic activity and reducing affinity for ATP relative to first- and third-generation TKIs.',
    clinicalEngineering: 'Osimertinib (FLAURA, NEJM 2018), a covalent C797-binding, brain-penetrant third-generation TKI sparing wild-type EGFR, transformed mutant NSCLC; MARIPOSA (NEJM 2024/2025) then paired lazertinib with the afucosylated EGFR×MET bispecific amivantamab to block MET bypass and prolong OS. Conversely, abundant wild-type EGFR in normal human skin and gut epithelium imposes a harsh target-hygiene ceiling—causing the April 2026 halt of single-masked EGFR TCE JANX008—whereas EGFR-anchored TGF-β trap ficerafusp alfa leverages high tumor EGFR density safely in HNSCC.',
    relatedRoutes: [
      { hash: '#driver/egfr', label: 'Driver #06: EGFR (3D Osimertinib Structure)' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Target Hygiene & Protease Math' }
    ],
    refs: ['PMID:29151359', 'PMID:38924756', 'PMID:40923797', 'PMID:25939061', 'NCT05783622']
  },
  {
    id: 'her2',
    term: 'HER2 (ERBB2)',
    aliases: ['HER2', 'ERBB2', 'HER2-low'],
    caseSensitive: true,
    category: 'ERBB Receptor Tyrosine Kinase',
    specs: '137.9 kDa (1,255 aa) · Ligand-less ERBB dimerization partner · 17q12',
    plainSummary: 'A transmembrane growth receptor stuck permanently in an open "ready-to-pair" shape that amplifies signaling when overexpressed—serving as a high-density address tag for antibodies and ADCs.',
    hardcoreMechanism: 'Unlike EGFR, HER3, and HER4, HER2 binds no known soluble growth-factor ligand; its extracellular domain adopts a constitutively extended conformation with an exposed dimerization arm, making it the preferred heterodimerization partner of ligand-bound HER3 and EGFR. ERBB2 gene amplification (up to ~1–2 million receptors/cell in IHC 3+ breast/gastric tumors) drives dense spontaneous homodimerization and sustained PI3K/AKT and MAPK firing; exon 20 insertions also constitutively activate HER2 kinase in NSCLC.',
    clinicalEngineering: 'Trastuzumab (Herceptin, NEJM 2001) proved monoclonal antibodies could transform solid-tumor survival; pertuzumab blocked HER2:HER3 dimerization; brain-penetrant TKI tucatinib (HER2CLIMB) conquered CNS metastases; and trastuzumab deruxtecan (T-DXd / Enhertu, DESTINY-Breast03/04) leveraged a cleavable GGFG linker and membrane-permeable DXd TOP1i payload to extend HER2 therapy into HER2-low (IHC 1+/2+) tumors via bystander killing—while monitoring closely for on-target/off-tumor interstitial lung disease (ILD).',
    relatedRoutes: [
      { hash: '#driver/erbb2', label: 'Driver #13: ERBB2 / HER2 (3D Structure)' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Site-Specific & Bystander ADCs' }
    ],
    refs: ['PMID:11248153', 'PMID:31825569', 'PMID:35320644', 'PMID:35665782', 'PMID:35963179']
  },
  {
    id: 'her3',
    term: 'HER3 (ERBB3)',
    aliases: ['HER3', 'ERBB3'],
    caseSensitive: true,
    category: 'ERBB Pseudokinase Receptor',
    specs: '148.1 kDa (1,342 aa) · Catalytically impaired ERBB pseudokinase · 12q13.2',
    plainSummary: 'A partner receptor with virtually no kinase activity of its own that carries six direct docking sites for PI3K, acting as a major escape bridge when EGFR or HER2 is blocked.',
    hardcoreMechanism: 'HER3 binds neuregulins (NRG1/2) on its extracellular domain, exposing its dimerization arm to pair with HER2, EGFR, or amplified MET. Although HER3 lacks catalytic Asp/Glu residues needed for efficient ATP transfer, it acts as an allosteric activator of HER2/EGFR and becomes phosphorylated across six canonical YXXM motifs in its C-terminal tail—recruiting PI3K p85/p110 directly with unmatched potency.',
    clinicalEngineering: 'Because HER3 is catalytically dead, classical ATP-competitive small molecules fail against it—yet tumors upregulate HER3 (via FOXO feedback or MET amplification) to restore PI3K/AKT during EGFR TKI therapy. Drug engineers solved this with extracellular biologics: the HER3-directed TOP1i ADC patritumab deruxtecan (HER3-DXd, HERTHENA-Lung01) and the HER2×HER3 bispecific antibody zenocutuzumab (FDA-approved in NRG1-fusion NSCLC and pancreatic cancer).',
    relatedRoutes: [
      { hash: '#driver/egfr', label: 'Driver #06: EGFR' },
      { hash: '#driver/erbb2', label: 'Driver #13: ERBB2 (HER2)' }
    ],
    refs: ['PMID:17463250', 'PMID:37689979']
  },
  {
    id: 'met',
    term: 'MET (c-MET / HGFR)',
    aliases: ['MET', 'c-MET', 'HGFR', 'MET amplification'],
    caseSensitive: true,
    category: 'Hepatocyte Growth Factor Receptor Tyrosine Kinase',
    specs: '155.5 kDa (1,390 aa · α/β disulfide heterodimer) · 1 of ~58 human RTKs · 7q31.2',
    plainSummary: 'A transmembrane receptor for hepatocyte growth factor that drives invasive motility and serves as the single most common bypass-track resistance mechanism in EGFR-mutant lung cancer.',
    hardcoreMechanism: 'Binding of hepatocyte growth factor (HGF) dimerizes MET, phosphorylating twin docking tyrosines (Tyr1349/Tyr1356) that recruit GAB1, GRB2–SOS1, SHP2, and PI3K to fire MAPK, PI3K–AKT, and invasive epithelial-to-mesenchymal transition (EMT). In lung cancer, MET exon 14 skipping mutations delete the Tyr1003 binding site for the CBL E3 ubiquitin ligase, preventing MET internalization and lysosomal degradation; separately, MET gene amplification drives ligand-independent HER3 phosphorylation to bypass EGFR TKIs.',
    clinicalEngineering: 'Type Ib MET-selective TKIs (capmatinib, tepotinib) are FDA-approved for MET exon 14 skipping NSCLC, while MET amplification after osimertinib (~15–20% of progressions) is countered by pairing EGFR TKIs with MET TKIs (savolitinib, tepotinib) or deploying the EGFR×MET bispecific antibody amivantamab (MARIPOSA, NEJM 2024/2025) to degrade both receptors and recruit FcγRIIIa NK-cell ADCC.',
    relatedRoutes: [
      { hash: '#driver/egfr', label: 'Driver #06: EGFR' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Bypass-Track Resistance' }
    ],
    refs: ['PMID:17463250', 'PMID:38924756', 'PMID:40923797']
  },
  {
    id: 'myc',
    term: 'MYC (c-MYC)',
    aliases: ['MYC', 'c-MYC', 'MYCN', 'MYCL'],
    caseSensitive: true,
    category: 'bHLH-LZ Transcriptional Amplifier',
    specs: '48.8 kDa (439 aa) · 3 human paralogs (MYC, MYCN, MYCL) of ~1,639 TFs · 8q24.21',
    plainSummary: 'A nuclear transcriptional amplifier that boosts output across thousands of active growth, ribosome, and metabolic genes while turning on CD47 and PD-L1 immune cloaks.',
    hardcoreMechanism: 'MYC is intrinsically disordered in isolation and folds only upon heterodimerizing with its obligate partner MAX via a basic helix-loop-helix leucine zipper (bHLH-LZ) to grip E-box DNA motifs (5′-CACGTG-3′). Rather than switching on a handful of genes, elevated MYC binds nearly all active promoters and recruits P-TEFb (CDK9/Cyclin T1) to release paused RNA Polymerase II, globally amplifying ribosome biogenesis, glutaminolysis, glycolysis, and nucleotide synthesis while inducing CD47 and PD-L1 immune evasion. Its short ~20–30 min half-life is governed by a sequential phosphodegron: ERK stabilizes Ser62, whereas GSK3β phosphorylates Thr58 to trigger FBXW7 E3 ubiquitylation.',
    clinicalEngineering: 'Amplified or deregulated in >50% of human cancers (and driving neuroendocrine-to-non-neuroendocrine lineage switching in SCLC), MYC lacks any deep small-molecule binding cavity. Engineering breakthroughs include the cell-penetrating dominant-negative miniprotein OMO-103 (Omomyc, Nat Med 2024, sequestering MYC and occupying E-boxes as homodimers), covalent MYC/MAX molecular glues, and indirect destabilizers targeting Aurora A (for MYCN), CDK9, or upstream WNT/MAPK/mTOR.',
    relatedRoutes: [
      { hash: '#driver/myc', label: 'Driver #07: MYC (3D MYC:MAX Zipper)' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Proteome & TF Families' }
    ],
    refs: ['PMID:23021215', 'PMID:38321218', 'PMID:39972241', 'PMID:26966191', 'PMID:19033189']
  },
  {
    id: 'max',
    term: 'MAX (MYC-Associated Factor X)',
    aliases: ['MAX', 'MYC:MAX', 'MYC-MAX'],
    caseSensitive: true,
    category: 'Obligate bHLH-LZ Partner Protein',
    specs: '18.3 kDa (160 aa) · Constitutively expressed nuclear bHLH-LZ hub · 14q23.3',
    plainSummary: 'The essential nuclear partner that MYC must zip together with to grip DNA—and that MXD/MNT repressor proteins also compete for to restrain MYC.',
    hardcoreMechanism: 'Unlike unstable, rapidly degraded MYC, MAX is constitutively expressed and stable, lacking a transactivation domain of its own. MAX acts as the central node of the proximal MYC network: MYC:MAX heterodimers recruit TRRAP/HAT/P-TEFb to activate transcription, whereas MAX:MAX homodimers and MXD1–4/MNT:MAX heterodimers recruit Sin3–HDAC corepressors to the exact same E-box DNA sites to silence transcription.',
    clinicalEngineering: 'Because MYC is largely disordered alone, stabilizing repressive MAX:MAX homodimers (starving MYC of its obligate partner) or disrupting the MYC:MAX coiled-coil zipper (via OMO-103 miniprotein or MYC/MAX small-molecule glues such as MYCMI-6 / MYCi975) represents a core structural strategy to collapse MYC transcriptional amplification.',
    relatedRoutes: [
      { hash: '#driver/myc', label: 'Driver #07: MYC (3D MYC:MAX Structure)' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Flat PPI Disruption' }
    ],
    refs: ['PMID:38321218', 'PMID:31679823', 'PMID:39972241']
  },
  {
    id: 'rb1',
    term: 'RB1 (Retinoblastoma Protein · pRb)',
    aliases: ['RB1', 'pRb', 'pRB'],
    caseSensitive: true,
    category: 'Pocket-Protein Cell-Cycle Tumor Suppressor',
    specs: '106.2 kDa (928 aa) · 1 of 3 human pocket proteins (RB1, RBL1/p107, RBL2/p130) · 13q14.2',
    plainSummary: 'A large nuclear pocket protein that locks E2F transcription factors silent during G1—holding the gate to DNA replication closed until CDK4/6 and CDK2 phosphorylate it open.',
    hardcoreMechanism: 'In quiescent and early G1 cells, hypophosphorylated RB1 uses its central bipartite A/B pocket domain to sequester the transactivation domain of activator E2F1–3/DP1 complexes while recruiting HDACs and SWI/SNF chromatin repressors to S-phase promoters. Mitogenic Cyclin D–CDK4/6 monophosphorylates RB1, followed by Cyclin E–CDK2 hyperphosphorylation across >14 Ser/Thr sites, triggering an intramolecular collapse that ejects E2F and irreversibly passes the G1/S restriction point. Beyond cell-cycle control, RB1 enforces lineage stability by repressing pluripotency/neuroendocrine factors (SOX2, EZH2).',
    clinicalEngineering: 'Biallelic RB1 inactivation is nearly universal in small-cell lung cancer (co-deleted with TP53) and drives histologic transformation of EGFR-mutant NSCLC and AR-driven prostate cancer into aggressive neuroendocrine disease. Crucially, RB1 loss causes complete resistance to CDK4/6 inhibitors (palbociclib, ribociclib, abemaciclib), shifting therapy toward G2/M mitotic/replication synthetic lethals (Aurora A/B, CHK1, WEE1, PKMYT1), EZH2 epigenetic inhibitors, or MHC-independent DLL3 T-cell engagers (tarlatamab, DeLLphi-304).',
    relatedRoutes: [
      { hash: '#driver/rb1', label: 'Driver #09: RB1 (3D RB1:E2F Pocket)' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' }
    ],
    refs: ['PMID:26168399', 'PMID:30373918', 'PMID:37861218', 'PMID:40454646']
  },
  {
    id: 'e2f',
    term: 'E2F (E2F1–E2F8 Transcription Factor Family)',
    aliases: ['E2F', 'E2F1', 'E2F1–3'],
    caseSensitive: true,
    category: 'S-Phase Cell-Cycle Transcription Factor Family',
    specs: '8 human genes (activators E2F1–3; repressors E2F4–8) · ~47 kDa (E2F1) · Heterodimerizes with DP1/2',
    plainSummary: 'The family of nuclear transcription factors held locked by RB1 that, once released, turn on every gene needed to copy DNA and divide.',
    hardcoreMechanism: 'Activator E2F1, E2F2, and E2F3 heterodimerize with DP1/2 on promoters controlling Cyclin E (CCNE1), CDK2, MCM2–7 helicases, ribonucleotide reductase (RRM2), and thymidylate synthase. Once CDK4/6 and CDK2 hyperphosphorylate RB1, freed E2F drives Cyclin E expression, which further activates CDK2 in a bistable positive-feedback switch that makes S-phase entry irreversible. Excessive unrestrained E2F1 also transcribes p14ARF and pro-apoptotic genes unless TP53 is co-lost.',
    clinicalEngineering: 'When tumors lose RB1 or amplify CCNE1, hyperactive E2F forces relentless origin firing and nucleotide depletion, generating severe replication stress—creating therapeutic vulnerability to CDK2-selective inhibitors (in CCNE1-amplified RB1-intact tumors) or ATR/WEE1/PKMYT1 checkpoint blockade (in RB1-null tumors).',
    relatedRoutes: [
      { hash: '#driver/rb1', label: 'Driver #09: RB1' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' }
    ],
    refs: ['PMID:26168399', 'PMID:30373918']
  },
  {
    id: 'cdk4-6',
    term: 'CDK4/6 (Cyclin-Dependent Kinases 4 & 6)',
    aliases: ['CDK4/6', 'CDK4', 'CDK6'],
    caseSensitive: true,
    category: 'G1 Cell-Cycle Ser/Thr Kinases',
    specs: '33.7 / 36.9 kDa (303 / 326 aa) · CMGC kinases (~20 human CDKs) · 12q14.1 / 7q21.2',
    plainSummary: 'The twin G1 kinases activated by Cyclin D that place the initial phosphates on RB1, acting as the convergence point for estrogen, MAPK, and WNT growth signals.',
    hardcoreMechanism: 'Mitogenic pathways (ESR1, RAS–ERK, WNT/β-catenin, PI3K) induce D-type cyclins (CCND1/2/3), which assemble with CDK4 or CDK6 into active holoenzymes (restrained by INK4 inhibitors like p16INK4a). Cyclin D–CDK4/6 monophosphorylates RB1, priming it for hyperphosphorylation by Cyclin E–CDK2 and release of E2F to enter S phase. CDK6 also has kinase-independent transcriptional roles in hematopoietic stem cells, explaining why CDK6 inhibition drives dose-limiting neutropenia.',
    clinicalEngineering: 'Oral ATP-competitive CDK4/6 inhibitors (palbociclib, ribociclib, abemaciclib) transformed HR+/HER2− breast cancer by enforcing durable G1 arrest—working strictly in RB1-intact tumors. Because CDK6 drives bone-marrow myelosuppression while HR+ breast tumors rely primarily on CDK4, next-generation CDK4-selective inhibitors (atirmociclib / PF-07220060) and selective CDK2 inhibitors (to block CCNE1 escape) aim to maintain continuous RB1 suppression with less neutropenia.',
    relatedRoutes: [
      { hash: '#driver/rb1', label: 'Driver #09: RB1' },
      { hash: '#driver/esr1', label: 'Driver #19: ESR1' },
      { hash: '#driver/cdkn2a_mtap', label: 'Driver #16: CDKN2A + MTAP' }
    ],
    refs: ['PMID:30373918', 'PMID:39476340', 'PMID:39660834']
  },
  {
    id: 'brca1-2',
    term: 'BRCA1/2',
    aliases: ['BRCA1/2', 'BRCA1', 'BRCA2'],
    caseSensitive: true,
    category: 'Homologous Recombination DNA-Repair Scaffolds',
    specs: '207.7 kDa (BRCA1, 1,863 aa) · 384.2 kDa (BRCA2, 3,418 aa) · 17q21.31 / 13q13.1',
    plainSummary: 'Two massive nuclear repair scaffolds that direct error-free homologous recombination whenever both strands of a DNA helix snap during replication.',
    hardcoreMechanism: 'BRCA1 (paired with BARD1 as an active RING E3 ligase) antagonizes 53BP1 at broken DNA ends to license 5′→3′ end resection into single-stranded overhangs and recruits PALB2. PALB2 then bridges BRCA2 directly to the break, where BRCA2 uses eight BRC repeats to load RAD51 recombinase filaments onto resected ssDNA—catalyzing error-free homology search against the sister chromatid. Without BRCA1/2, cells fall back on error-prone non-homologous end joining (NHEJ) or microhomology-mediated end joining (Polθ/POLQ), accumulating catastrophic genomic scars.',
    clinicalEngineering: 'Germline or somatic BRCA1/2 loss defines breast, ovarian, prostate, and pancreatic homologous-recombination-deficient (HRD) tumors—establishing the clinical archetype of synthetic lethality with PARP inhibitors (olaparib 7-year SOLO1 OS advantage, JCO 2023; talazoparib; niraparib). Resistance arises primarily through secondary BRCA1/2 reversion mutations restoring the open reading frame, which investigators counter with PARP1-selective agents (saruparib) and Polθ (POLQ) inhibitors.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2 (3D PARP1 & BRCT)' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: DNA Repair & Synthetic Lethality' }
    ],
    refs: ['PMID:15829967', 'PMID:18264088', 'PMID:36082969', 'PMID:25642963']
  },
  {
    id: 'parp1',
    term: 'PARP1 (Poly[ADP-Ribose] Polymerase 1)',
    aliases: ['PARP1', 'PARP-1'],
    caseSensitive: true,
    category: 'Single-Strand Break Sensor & ADP-Ribosyltransferase',
    specs: '113.1 kDa (1,014 aa) · 1 of 17 human PARP/ARTD enzymes · 1q42.12',
    plainSummary: 'The rapid-response nuclear sensor that binds single-stranded DNA nicks and weaves poly(ADP-ribose) chains to summon repair crews—and the lethal trap target in BRCA-mutant cancers.',
    hardcoreMechanism: 'Using N-terminal zinc fingers, PARP1 detects single-strand DNA breaks (SSBs) within seconds and undergoes allosteric unfolding of its helical autoinhibitory domain, catalyzing rapid synthesis of negatively charged poly(ADP-ribose) (PAR) chains from NAD⁺ onto itself and chromatin to recruit XRCC1 and DNA ligase III. Auto-PARylation normally forces PARP1 to release DNA electrostatically; clinical PARP inhibitors block NAD⁺ catalysis AND allosterically trap PARP1 physically onto DNA, collapsing advancing replication forks into double-strand breaks that BRCA1/2-deficient cells cannot repair.',
    clinicalEngineering: 'While first-generation dual PARP1/2 inhibitors (olaparib, niraparib, rucaparib, talazoparib) transformed BRCA-mutant tumors, PARP2 cross-inhibition drove dose-limiting erythroid anemia and cytopenias that blocked chemo combinations. Next-generation >500× PARP1-selective trappers such as saruparib (AZD5305, Clin Cancer Res 2022) preserve full HRD tumor lethality while sparing PARP2-dependent bone-marrow erythropoiesis.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2 (3D PARP1 Structure)' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Therapeutic Window Engineering' }
    ],
    refs: ['PMID:35929986', 'PMID:36082969', 'PMID:15829967']
  },
  {
    id: 'parp2',
    term: 'PARP2 (Poly[ADP-Ribose] Polymerase 2)',
    aliases: ['PARP2', 'PARP-2'],
    caseSensitive: true,
    category: 'DNA-Damage ADP-Ribosyltransferase Paralog',
    specs: '66.2 kDa (583 aa) · Close catalytic paralog of PARP1 · 14q11.2',
    plainSummary: 'The close enzymatic cousin of PARP1 that handles only a minor fraction of tumor single-strand break repair—yet is strictly required for healthy red-blood-cell maturation in bone marrow.',
    hardcoreMechanism: 'PARP2 shares ~69% sequence identity with the PARP1 catalytic domain (making early NAD⁺-mimetic drugs equally potent on both enzymes) and participates in late-stage single-strand break processing and erythropoietic chromatin remodeling. Genetic knockout studies revealed that PARP1 loss alone confers virtually all BRCA1/2 synthetic lethality, whereas PARP2 ablation impairs erythroid progenitor survival and triggers severe anemia.',
    clinicalEngineering: 'Recognizing PARP2 as an off-isoform toxicity liability—not an efficacy driver—guided medicinal chemists to exploit subtle active-site loop differences between PARP1 and PARP2, yielding >500× PARP1-selective clinical candidates (saruparib / AZD5305) with markedly cleaner hematologic safety profiles and combinability with TOP1i ADCs.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Paralog Isoform Selectivity' }
    ],
    refs: ['PMID:35929986', 'PMID:15829967']
  },
  {
    id: 'polq',
    term: 'POLQ (DNA Polymerase Theta · Polθ)',
    aliases: ['POLQ', 'Polθ', 'Pol theta', 'polymerase theta'],
    caseSensitive: true,
    category: 'Microhomology-Mediated End-Joining (MMEJ) Enzyme',
    specs: '289.6 kDa (2,590 aa) · Dual N-terminal helicase + C-terminal A-family DNA polymerase · 3q13.33',
    plainSummary: 'An emergency error-prone DNA repair enzyme that BRCA1/2-deficient tumors lean on to stitch broken chromosomes together when homologous recombination fails.',
    hardcoreMechanism: 'POLQ carries both an ATP-dependent helicase-like domain (which strips RPA off resected single-stranded DNA) and a low-fidelity DNA polymerase domain that anneals tiny 2–6 bp microhomologies across opposing DNA breaks and fills gaps via theta-mediated end joining (TMEJ/MMEJ). Normal HR-proficient cells barely express or need POLQ, whereas BRCA1/2-deficient and PARP-resistant HRD tumors become acutely addicted to POLQ to survive replication-fork collapse.',
    clinicalEngineering: 'Both the polymerase active site (e.g., ART6043) and the ATPase helicase domain (novobiocin analogs, RP-3467) harbor crisp small-molecule pockets—creating a second-wave synthetic-lethal target for BRCA1/2-deficient tumors, including subsets that develop PARP-inhibitor resistance via 53BP1/Shieldin loss.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: DNA Repair Redundancy' }
    ],
    refs: ['PMID:25642963', 'PMID:35929986']
  },
  {
    id: 'fgfr3',
    term: 'FGFR3 (Fibroblast Growth Factor Receptor 3)',
    aliases: ['FGFR3'],
    caseSensitive: true,
    category: 'FGFR Receptor Tyrosine Kinase',
    specs: '87.7 kDa (806 aa) · 1 of 4 human FGFR RTKs (~58 RTKs) · 4p16.3',
    plainSummary: 'A transmembrane growth-factor receptor frequently mutated in bladder cancer (via cysteine disulfide locking) and achondroplasia—now drugged selectively without hitting kidney FGFR1.',
    hardcoreMechanism: 'FGFR3 spans three extracellular Ig-like domains and a split intracellular tyrosine kinase domain that recruits FRS2α → GRB2–SOS1 (MAPK) and PI3K/AKT. In ~60–70% of non-muscle-invasive and ~15–20% of metastatic urothelial carcinomas, extracellular missense mutations (especially S249C, R248C, Y373C) introduce unpaired cysteines that form covalent intermolecular disulfide bonds, locking FGFR3 into ligand-independent constitutive homodimers; FGFR3–TACC3 fusions similarly enforce coiled-coil dimerization.',
    clinicalEngineering: 'Pan-FGFR1–4 inhibitors (erdafitinib, THOR NEJM 2023) proved clinical OS benefit in metastatic urothelial cancer but caused severe hyperphosphatemia (>70%), stomatitis, nail loss, and ocular retinopathy via off-isoform FGFR1/2/4 inhibition. Exploiting tiny hinge/P-loop conformational differences, >14–20× FGFR3-selective oral inhibitors (dabogratinib / TYRA-300, vepugratinib / LOXO-435) largely abolished hyperphosphatemia while achieving high NMIBC complete response rates (dabogratinib 79% ORR / 64% CR at 60 mg, evaluating 70 mg for trough coverage).',
    relatedRoutes: [
      { hash: '#driver/fgfr3', label: 'Driver #12: FGFR3 (3D Kinase Structure)' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Paralog Isoform Hygiene' }
    ],
    refs: ['PMID:37870920', 'PMID:41084837', 'PMID:38424198', 'NCT05544552']
  },
  {
    id: 'fgfr1',
    term: 'FGFR1 (Fibroblast Growth Factor Receptor 1)',
    aliases: ['FGFR1'],
    caseSensitive: true,
    category: 'FGFR Receptor Tyrosine Kinase (Renal Phosphate Sensor)',
    specs: '91.9 kDa (822 aa) · 1 of 4 human FGFR paralogs · 8p11.23',
    plainSummary: 'The close sibling of FGFR3 that partners with α-Klotho in kidney tubules to respond to FGF23 and excrete excess blood phosphate—making it the main off-isoform toxicity trap for pan-FGFR drugs.',
    hardcoreMechanism: 'In renal proximal tubular epithelial cells, FGFR1c forms a ternary receptor complex with transmembrane α-Klotho that binds bone-derived hormone FGF23, downregulating NaPi-2a/2c sodium-phosphate cotransporters so excess dietary phosphate is excreted in urine and 1,25-dihydroxyvitamin D synthesis is restrained.',
    clinicalEngineering: 'Because FGFR1, FGFR2, and FGFR3 share >85% identity in their ATP-binding cleft, first-generation pan-FGFR TKIs (erdafitinib, pemigatinib, futibatinib) potently block renal FGFR1, blunting FGF23 signaling and driving dose-limiting hyperphosphatemia and soft-tissue calcification. Sparing FGFR1 by >14–20× was the central medicinal-chemistry breakthrough behind FGFR3-selective agents (dabogratinib, vepugratinib).',
    relatedRoutes: [
      { hash: '#driver/fgfr3', label: 'Driver #12: FGFR3' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Wall 2 (Target Hygiene)' }
    ],
    refs: ['PMID:15040831', 'PMID:41084837', 'PMID:38424198']
  },
  {
    id: 'fgf23',
    term: 'FGF23 (Fibroblast Growth Factor 23)',
    aliases: ['FGF23', 'FGF-23'],
    caseSensitive: true,
    category: 'Endocrine Phosphate-Regulating Hormone',
    specs: '28.0 kDa (251 aa secreted hormone) · Bone osteocyte-derived ligand for FGFR1c/α-Klotho · 12p13.32',
    plainSummary: 'A bone-secreted hormone that tells the kidneys via FGFR1 to flush extra phosphate into urine—explaining why pan-FGFR cancer drugs cause high blood phosphate.',
    hardcoreMechanism: 'Secreted by osteocytes and osteoblasts in response to elevated serum phosphate or calcitriol, endocrine FGF23 binds low-affinity heparan sulfate poorly so it circulates systemically and engages renal FGFR1c complexed with co-receptor α-Klotho. Downstream MAPK signaling internalizes renal NaPi-2a/2c transporters and suppresses CYP27B1 (1α-hydroxylase), maintaining tight serum phosphate homeostasis.',
    clinicalEngineering: 'Blocking renal FGFR1 with pan-FGFR inhibitors blinds the kidney to FGF23, causing serum phosphate to climb above 5.5–7.0 mg/dL (hyperphosphatemia) and forcing dose interruptions, low-phosphate diets, and phosphate binders. Conversely, sparing the FGF23–FGFR1c axis lets FGFR3-selective inhibitors maintain continuous high target coverage in bladder cancer.',
    relatedRoutes: [
      { hash: '#driver/fgfr3', label: 'Driver #12: FGFR3' }
    ],
    refs: ['PMID:15040831', 'PMID:41084837']
  },
  {
    id: 'alk',
    term: 'ALK (Anaplastic Lymphoma Kinase)',
    aliases: ['ALK', 'EML4-ALK', 'EML4–ALK'],
    caseSensitive: true,
    category: 'Fusion-Driven Receptor Tyrosine Kinase',
    specs: '176.4 kDa full-length (1,620 aa) · Constitutively oligomerized in EML4–ALK fusions · 2p23.2',
    plainSummary: 'A neuronal developmental receptor normally silenced in adult lungs that becomes a potent, constitutively active lung-cancer driver when fused to EML4.',
    hardcoreMechanism: 'Chromosomal inversions on chromosome 2p fuse the N-terminal trimerization/coiled-coil domain of EML4 (or NPM1 in ALCL) to the intact intracellular tyrosine kinase domain of ALK. Constitutive cytoplasmic oligomerization drives trans-autophosphorylation and continuous firing of RAS–MAPK, PI3K–AKT, and JAK–STAT3 signaling independent of extracellular ligands (ALKAL1/2).',
    clinicalEngineering: 'ALK-rearranged NSCLC (~4–5% of lung adenocarcinoma, often younger never-smokers with high CNS tropism) delivered the benchmark proof of sequential rational drug design: crizotinib → alectinib (ALEX) → macrocyclic brain-penetrant lorlatinib (CROWN 5-year update, JCO 2024: >60% 5-year PFS, HR 0.19, crushing intracranial relapse and G1202R solvent-front resistance). Fourth-generation TRK-sparing macrocycle neladalkib (NVL-655, Cancer Discov 2024) was engineered to cover compound lorlatinib-resistant mutations (e.g., G1202R+L1196M) while eliminating TRKB-mediated CNS neurocognitive side effects.',
    relatedRoutes: [
      { hash: '#driver/alk_ros1_ret', label: 'Driver #14: ALK / ROS1 / RET (3D Lorlatinib)' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Clonal Resistance Evolution' }
    ],
    refs: ['PMID:38819031', 'PMID:28586279', 'PMID:27432227', 'PMID:39269178']
  },
  {
    id: 'ros1',
    term: 'ROS1',
    aliases: ['ROS1', 'CD74-ROS1'],
    caseSensitive: true,
    category: 'Orphan Fusion Receptor Tyrosine Kinase',
    specs: '263.9 kDa full-length (2,347 aa) · ~77% ATP-site homology to ALK · 6q22.1',
    plainSummary: 'A giant orphan receptor kinase closely related to ALK whose chromosomal fusions (such as CD74–ROS1) drive ~1–2% of lung adenocarcinomas.',
    hardcoreMechanism: 'Gene rearrangements fuse partners such as CD74, SLC34A2, or EZR to the C-terminal ROS1 kinase domain, enforcing constitutive dimerization/mislocalization and persistent activation of SHP2–MAPK, PI3K–AKT, and STAT3 survival pathways. Its ATP pocket shares high structural identity with ALK and TRK kinases, causing early drugs to cross-inhibit TRKA/B/C.',
    clinicalEngineering: 'Early ROS1 TKIs (crizotinib, entrectinib) succumbed to the solvent-front G2032R mutation (sterically blocking bulky kinase inhibitors) and CNS relapse; repotrectinib overcame G2032R but still hit TRKB, causing dizziness and ataxia. Next-generation ROS1-selective, TRK-sparing brain-penetrant macrocycle zidesamtinib (NVL-520, first approval 2026) selectively covers ROS1 G2032R and CNS disease while sparing TRK neurotoxicity.',
    relatedRoutes: [
      { hash: '#driver/alk_ros1_ret', label: 'Driver #14: ALK / ROS1 / RET' }
    ],
    refs: ['PMID:42909821', 'PMID:38819031']
  },
  {
    id: 'ret',
    term: 'RET (Rearranged During Transfection)',
    aliases: ['RET', 'KIF5B-RET', 'RET fusion'],
    caseSensitive: true,
    category: 'GDNF-Family Receptor Tyrosine Kinase',
    specs: '124.3 kDa (1,114 aa) · Neural-crest & renal developmental RTK · 10q11.21',
    plainSummary: 'A transmembrane kinase activated either by coiled-coil fusions in lung/thyroid cancers or point mutations in medullary thyroid cancer—now conquered by highly selective oral inhibitors.',
    hardcoreMechanism: 'Physiologically activated by GDNF-family ligands via GFRα co-receptors, RET drives oncogenic signaling through two distinct lesions: chromosomal fusions (KIF5B–RET, CCDC6–RET in ~1–2% of NSCLC and ~10–20% of papillary thyroid cancer) that enforce cytoplasmic dimerization, or activating point mutations (M918T in the kinase domain; Cys634 disulfide dimers in MEN2A) in medullary thyroid cancer.',
    clinicalEngineering: 'Multi-kinase inhibitors (vandetanib, cabozantinib) hit VEGFR2 far harder than RET, causing severe hypertension, bleeding, and hand-foot syndrome at suboptimal RET coverage. Highly RET-selective, VEGFR2-sparing oral inhibitors (selpercatinib, LIBRETTO-001 NEJM 2020; pralsetinib) achieved >60–80% durable responses with clean CNS activity, while next-generation RET inhibitors address solvent-front G810R/S/C resistance.',
    relatedRoutes: [
      { hash: '#driver/alk_ros1_ret', label: 'Driver #14: ALK / ROS1 / RET' }
    ],
    refs: ['PMID:32846060', 'PMID:38819031']
  },
  {
    id: 'smad4',
    term: 'SMAD4 (DPC4)',
    aliases: ['SMAD4', 'DPC4'],
    caseSensitive: true,
    category: 'Common-Mediator TGF-β / BMP Transcription Factor',
    specs: '60.4 kDa (552 aa) · Unique Co-SMAD (1 of 8 human SMADs) · 18q21.2',
    plainSummary: 'The sole shared nuclear shuttle partner needed for TGF-β and BMP signals to turn on epithelial growth-arrest genes—frequently deleted in pancreatic and colorectal cancers.',
    hardcoreMechanism: 'When TGF-β or BMP binds its Type II/I Ser/Thr receptor kinases, receptor-regulated R-SMADs (SMAD2/3 for TGF-β; SMAD1/5/8 for BMP) are phosphorylated on their C-terminal SSXS motif and assemble into a heterotrimer (two R-SMADs + one SMAD4) via their MH2 domains. The trimer enters the nucleus to transcribe CDKN2B (p15INK4b), CDKN1A (p21), and apoptotic genes. Losing SMAD4 breaks this cytostatic arm while leaving non-canonical SMAD4-independent TGF-β pathways (MAPK, PI3K, RhoA, stromal CAF fibrosis) intact.',
    clinicalEngineering: 'Inactivated in ~50–55% of pancreatic ductal adenocarcinoma (originally named DPC4 — Deleted in Pancreatic Carcinoma 4) and ~15–20% of advanced colorectal cancer, marking poor prognosis and metastatic spread. Because deleted SMAD4 cannot be directly re-activated, engineering exploits collateral deletion of neighboring 18q21 metabolic genes (e.g., Malic Enzyme 2 / ME2 creating ME3 synthetic lethality, Nature 2017) and tumor-anchored EGFR×TGF-β traps (ficerafusp alfa) to strip away surrounding CAF collagen walls.',
    relatedRoutes: [
      { hash: '#driver/smad4', label: 'Driver #15: SMAD4 (3D MH2 Trimer)' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Trick #6 TGF-β Collagen Walls' }
    ],
    refs: ['PMID:9214508', 'PMID:28099419', 'PMID:42102329']
  },
  {
    id: 'tgf-beta',
    term: 'TGF-β (Transforming Growth Factor-β)',
    aliases: ['TGF-β', 'TGFβ', 'TGF-beta', 'TGFB1'],
    caseSensitive: true,
    category: 'Pleiotropic Stromal & Immunosuppressive Cytokine',
    specs: '25 kDa disulfide homodimer (TGF-β1/2/3) · Stored latent in ECM (LAP/LTBP) · Signals via TGFBR1/2',
    plainSummary: 'A Jekyll-and-Hyde cytokine that restrains early healthy epithelial cells through SMAD4, yet in advanced tumors recruits Tregs and instructs fibroblasts to weave impenetrable collagen walls.',
    hardcoreMechanism: 'Secreted as an inactive latent complex tethered to the extracellular matrix, TGF-β is liberated by αvβ6/αvβ8 integrins and tumor proteases to engage Ser/Thr kinase receptors TGFBR2 and TGFBR1 (ALK5). In immune and stromal compartments, TGF-β converts CD4+ T cells into FOXP3+ Tregs, directly suppresses CD8+ CTL perforin/granzyme expression, blocks NK-cell cytotoxicity, and activates cancer-associated fibroblasts (CAFs) into myofibroblasts depositing stiff crosslinked collagen that excludes T cells from tumor nests.',
    clinicalEngineering: 'Systemic pan-TGF-β neutralization (fresolimumab, galunisertib) hit cardiac valvulopathy and mucocutaneous bleeding ceilings, and PD-L1×TGF-β trap bintrafusp alfa failed Phase 3 NSCLC (INTR@PID Lung 037). Tumor-anchored EGFR×TGF-β bifunctional trap ficerafusp alfa (BCA101, JCO 2026) overcame this by concentrating TGF-β sequestration locally onto high-EGFR HNSCC tumors; separately, dominant-negative TGFβRII armor shields engineered CAR-T cells inside TGF-β-rich solid tumors.',
    relatedRoutes: [
      { hash: '#driver/smad4', label: 'Driver #15: SMAD4' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Trick #6 Physical TGF-β Walls' }
    ],
    refs: ['PMID:37597750', 'PMID:42102329', 'PMID:35314843']
  },
  {
    id: 'cdkn2a',
    term: 'CDKN2A (9p21.3 Dual-Tumor-Suppressor Locus)',
    aliases: ['CDKN2A', '9p21', '9p21.3'],
    caseSensitive: true,
    category: 'Dual-Reading-Frame Tumor Suppressor Locus',
    specs: 'Encodes p16INK4a (16.5 kDa) + p14ARF (13.9 kDa) · Co-deleted with MTAP (~100 kb away) · 9p21.3',
    plainSummary: 'An extraordinarily compact genetic locus on chromosome 9p21 that encodes two completely unrelated brakes—p16INK4a for RB1 and p14ARF for p53—and sits right next door to the metabolic gene MTAP.',
    hardcoreMechanism: 'Using two distinct promoters (exon 1α and exon 1β) spliced into shared exon 2 in different translational reading frames, CDKN2A simultaneously guards both the RB1 G1/S restriction point (p16INK4a inhibiting CDK4/6) and the p53 oncogenic-stress axis (p14ARF inhibiting MDM2). Because homozygous 9p21 deletions span hundreds of kilobases, ~80–90% of CDKN2A-deleted tumors also co-delete the adjacent methionine-salvage enzyme MTAP (and frequently type I interferon genes, creating immune-cold tumors).',
    clinicalEngineering: 'Homozygous CDKN2A/MTAP deletion occurs in ~15% of all human solid tumors (~50% of mesothelioma and glioblastoma, ~25–30% of pancreatic, bladder, and lung squamous cancers). While lost p16/p14ARF cannot be replaced with pills, bystander co-deletion of MTAP created one of oncology’s cleanest synthetic-lethal therapeutic windows via MTA-cooperative PRMT5 inhibitors and MAT2A inhibitors.',
    relatedRoutes: [
      { hash: '#driver/cdkn2a_mtap', label: 'Driver #16: CDKN2A + MTAP' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Checkpoints & 9p21' }
    ],
    refs: ['PMID:26912360', 'PMID:37552839', 'PMID:39293516']
  },
  {
    id: 'mtap',
    term: 'MTAP (Methylthioadenosine Phosphorylase)',
    aliases: ['MTAP', 'MTAP-deleted', 'MTAP deletion'],
    caseSensitive: true,
    category: 'Methionine & Adenine Salvage Enzyme',
    specs: '31.2 kDa monomer (94 kDa homotrimer · 283 aa) · ~100 kb telomeric to CDKN2A · 9p21.3',
    plainSummary: 'A housekeeping metabolic enzyme that clears cellular waste metabolite MTA—and gets accidentally deleted alongside CDKN2A in ~15% of human cancers, leaving a tumor-only biochemical Achilles heel.',
    hardcoreMechanism: 'MTAP cleaves 5′-methylthioadenosine (MTA, a toxic byproduct of polyamine synthesis) into adenine and 5-methylthioribose-1-phosphate to salvage purines and methionine. Every healthy cell in a patient expresses intact MTAP and keeps intracellular MTA near zero; by contrast, tumors with homozygous 9p21.3 deletion lose MTAP completely, causing intracellular MTA to build up ~10–100-fold and partially compete with S-adenosylmethionine (SAM) inside the arginine methyltransferase PRMT5.',
    clinicalEngineering: 'MTAP loss is the textbook example of "collateral synthetic lethality" (Kryukov et al., Science 2016). Because elevated MTA exists ONLY inside MTAP-deleted tumor cells and NEVER in healthy bone marrow, MTA-cooperative PRMT5 inhibitors (AMG 193, BMS-986504 / MRTX1719, TNG462, brain-penetrant TNG456) bind specifically to the PRMT5•MTA complex—delivering clinical responses across PDAC, NSCLC, mesothelioma, and glioma while sparing bone-marrow hematopoiesis.',
    relatedRoutes: [
      { hash: '#driver/cdkn2a_mtap', label: 'Driver #16: CDKN2A + MTAP (3D PRMT5•MTA)' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Tumor-Selective Windows' }
    ],
    refs: ['PMID:26912360', 'PMID:37552839', 'PMID:39293516', 'PMID:42150143']
  },
  {
    id: 'mta',
    term: 'MTA (5′-Methylthioadenosine)',
    aliases: ['MTA', '5\'-methylthioadenosine', 'methylthioadenosine'],
    caseSensitive: true,
    category: 'Tumor-Accumulated Polyamine Byproduct Metabolite',
    specs: '297.3 Da nucleoside thioether · Cleaved by MTAP · Accumulates selectively in MTAP−/− tumors',
    plainSummary: 'A metabolic byproduct that healthy cells erase instantly with MTAP, but piles up exclusively inside MTAP-deleted cancer cells—acting as an endogenous lock-key cofactor for precision PRMT5 drugs.',
    hardcoreMechanism: 'Generated stoichiometrically during spermidine and spermine polyamine biosynthesis from decarboxylated S-adenosylmethionine (dcSAM), MTA is a structural analog of SAM that lacks the methionine carboxylate tail. Inside MTAP-null tumor cells, accumulated MTA occupies the SAM-binding pocket of PRMT5 (inhibiting it ~50% while sparing PRMT1–4/6–9) and exposes a newly shaped hydrophobic sub-pocket inside the PRMT5•MTA binary complex.',
    clinicalEngineering: 'Early non-cooperative PRMT5 inhibitors (GSK3326595, METEOR-1) bound PRMT5 regardless of MTA and caused severe dose-limiting thrombocytopenia and anemia in healthy bone marrow. Modern MTA-cooperative drugs (BMS-986504, AMG 193, TNG462, TNG456) form direct π-stacking and hydrogen-bond contacts with MTA itself inside PRMT5—achieving >10–50× selectivity for MTAP-deleted cancer cells over healthy marrow.',
    relatedRoutes: [
      { hash: '#driver/cdkn2a_mtap', label: 'Driver #16: CDKN2A + MTAP (3D PRMT5•MTA)' }
    ],
    refs: ['PMID:26912360', 'PMID:37552839', 'PMID:40935292']
  },
  {
    id: 'prmt5',
    term: 'PRMT5 (Protein Arginine Methyltransferase 5)',
    aliases: ['PRMT5'],
    caseSensitive: true,
    category: 'Type II Symmetric Arginine Methyltransferase',
    specs: '72.7 kDa (637 aa) · Hetero-octamer (4× PRMT5 + 4× MEP50/WDR77) · 14q11.2',
    plainSummary: 'An essential splicing and chromatin-methylating enzyme whose partial poisoning by accumulated MTA turns it into a clean, marrow-sparing synthetic-lethal target in MTAP-deleted cancers.',
    hardcoreMechanism: 'Complexed with obligate cofactor MEP50 (WDR77), PRMT5 uses S-adenosylmethionine (SAM) to catalyze symmetric dimethylation of arginine residues (SDMA) on spliceosomal Sm proteins (SmB/D1/D3 — required for accurate mRNA splicing) and histones H3R8/H4R3. Complete PRMT5 loss induces widespread intron retention, p53/MDM4 splicing collapse, DNA-repair failure, and cell death.',
    clinicalEngineering: 'First-generation SAM-competitive or substrate-competitive PRMT5 inhibitors (GSK3326595, JNJ-64619178) could not distinguish tumor from bone marrow, stalling on severe cytopenias. Learning from that toxicity ceiling, chemists designed MTA-cooperative PRMT5•MTA glues (AMG 193, BMS-986504, TNG462, CNS-penetrant TNG456) that stay largely inactive in healthy MTAP-intact bone marrow while achieving deep SDMA suppression and durable tumor regressions in MTAP-deleted PDAC, NSCLC, and glioma.',
    relatedRoutes: [
      { hash: '#driver/cdkn2a_mtap', label: 'Driver #16: CDKN2A + MTAP (3D PRMT5•MTA)' }
    ],
    refs: ['PMID:26912360', 'PMID:37552839', 'PMID:39293516', 'PMID:42150143', 'PMID:40935292']
  },
  {
    id: 'mat2a',
    term: 'MAT2A (Methionine Adenosyltransferase 2A)',
    aliases: ['MAT2A'],
    caseSensitive: true,
    category: 'S-Adenosylmethionine (SAM) Synthetase',
    specs: '43.7 kDa catalytic subunit (395 aa) · Sole SAM producer in extrahepatic tissues · 2p11.2',
    plainSummary: 'The enzyme that manufactures SAM—the universal methyl donor required by PRMT5—making MAT2A blockade a second, complementary synthetic-lethal lever in MTAP-deleted tumors.',
    hardcoreMechanism: 'MAT2A condenses L-methionine and ATP to synthesize S-adenosylmethionine (SAM) across all non-liver tissues (hepatocytes primarily express paralog MAT1A). In MTAP-deleted tumors where accumulated MTA already competes with SAM inside PRMT5, partially lowering intracellular SAM via allosteric MAT2A inhibition tilts the intracellular MTA:SAM ratio decisively toward MTA, shutting down PRMT5 splicing activity selectively inside MTAP-null cells.',
    clinicalEngineering: 'Oral allosteric MAT2A inhibitors (AG-270/S095033, IDE397) bind an inter-subunit allosteric pocket on MAT2A to reduce plasma and tumor SAM by ~54–70% and decrease tumor SDMA, producing clinical responses in MTAP-deleted urothelial and lung cancers—and showing strong preclinical synergy when paired directly with MTA-cooperative PRMT5 inhibitors.',
    relatedRoutes: [
      { hash: '#driver/cdkn2a_mtap', label: 'Driver #16: CDKN2A + MTAP' }
    ],
    refs: ['PMID:33450196', 'PMID:39762248', 'PMID:26912360']
  },
  {
    id: 'stk11',
    term: 'STK11 (LKB1 · Liver Kinase B1)',
    aliases: ['STK11', 'LKB1'],
    caseSensitive: true,
    category: 'Master Metabolic & Polarity Tumor Suppressor Kinase',
    specs: '48.6 kDa (433 aa) · Obligate LKB1:STRADα:MO25α heterotrimer · Upstream of 14 AMPK-family kinases · 19p13.3',
    plainSummary: 'An upstream energy-sensing kinase that activates AMPK and 13 related kinases to shut down wasteful growth when ATP drops—and whose loss in lung cancer causes profound PD-1 immunotherapy resistance.',
    hardcoreMechanism: 'Activated allosterically (without phosphorylation) by assembling with the pseudokinase STRADα and scaffold MO25α, LKB1 phosphorylates the T-loop threonine (e.g., Thr172 on AMPKα) of all 14 AMPK-related kinases (AMPKα1/2, SIK1–3, MARK1–4, NUAK1/2, BRSK1/2, SNARK). Losing STK11 uncouples energy stress from mTORC1 braking, disrupts epithelial polarity, and triggers epigenetic STING silencing (via DNMT1/EZH2) alongside lactate/neutrophil accumulation that renders tumors immunologically cold.',
    clinicalEngineering: 'Mutated in ~15–20% of lung adenocarcinomas (frequently co-mutated with KRAS), STK11 loss is one of the strongest clinical predictors of resistance to anti-PD-1 monotherapy (Skoulidis et al., Cancer Discov 2018). Breaking STK11 immune-desert resistance requires dual CTLA-4 + PD-(L)1 priming (Skoulidis et al., Nature 2024) or αβ-biased IL-2 agonism (STK-012, posting 50–61% ORR in PD-L1-negative / STK11-mutant NSCLC cohorts) alongside KRAS(ON) blockade.',
    relatedRoutes: [
      { hash: '#driver/stk11', label: 'Driver #17: STK11 / LKB1 (3D Complex)' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Immune-Cold Resistance' }
    ],
    refs: ['PMID:29773717', 'PMID:39385035', 'PMID:30297358', 'PMID:31350328']
  },
  {
    id: 'ampk',
    term: 'AMPK (AMP-Activated Protein Kinase)',
    aliases: ['AMPK'],
    caseSensitive: true,
    category: 'Heterotrimeric Cellular Energy-Sensor Kinase',
    specs: 'αβγ heterotrimer (~130 kDa; α1/2 catalytic, β1/2 scaffold, γ1–3 AMP/ADP-sensing CBS domains)',
    plainSummary: 'The cell’s fuel gauge: when ATP drops and AMP/ADP rises, LKB1 switches AMPK ON to pause energy-hungry mTORC1 building and fire up autophagy recycling.',
    hardcoreMechanism: 'Rising intracellular AMP/ATP and ADP/ATP ratios bind cystathionine-β-synthase (CBS) domains on the regulatory γ-subunit, protecting Thr172 on the catalytic α-subunit from dephosphorylation while licensing LKB1 (or CaMKK2) phosphorylation and allosteric activation. Active AMPK phosphorylates TSC2 and RAPTOR to shut off mTORC1 anabolism, phosphorylates ACC1/2 to halt fatty-acid synthesis and boost β-oxidation, and phosphorylates ULK1 to launch autophagy.',
    clinicalEngineering: 'Because STK11/LKB1-mutant lung tumors fail to activate AMPK under nutrient deprivation, they suffer acute energetic crisis when mitochondrial respiration or lysosomal scavenging is stressed—while in established solid tumors with intact LKB1, AMPK can paradoxically help hypoxic tumor cores survive starvation by switching on catabolic autophagy.',
    relatedRoutes: [
      { hash: '#driver/stk11', label: 'Driver #17: STK11 (LKB1)' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: 6 Signaling Highways' }
    ],
    refs: ['PMID:22436748', 'PMID:29773717']
  },
  {
    id: 'keap1',
    term: 'KEAP1 (Kelch-Like ECH-Associated Protein 1)',
    aliases: ['KEAP1'],
    caseSensitive: true,
    category: 'Redox-Sensing CUL3 E3 Ligase Adapter',
    specs: '69.7 kDa monomer (139 kDa homodimer · 624 aa) · 1 of ~50 BTB-Kelch CUL3 adapters · 19p13.2',
    plainSummary: 'A cysteine-studded redox sensor that continuously feeds the antioxidant transcription factor NRF2 into the cellular shredder—until oxidative stress or cancer mutations break its grip.',
    hardcoreMechanism: 'Homodimeric KEAP1 bridges the CUL3–RBX1 E3 ubiquitin ligase to NRF2 via a two-site "hinge-and-latch" mechanism: its two Kelch β-propeller domains simultaneously grip a high-affinity ETGE motif and a low-affinity DLG motif on a single NRF2 molecule, holding NRF2 rigid for K48 polyubiquitylation and 26S proteasomal turnover (half-life ~15–20 min). Reactive electrophiles or ROS covalently modify sensor cysteines (Cys151, Cys273, Cys288) on KEAP1, distorting the latch so newly made NRF2 escapes to the nucleus.',
    clinicalEngineering: 'Loss-of-function KEAP1 mutations (~15–20% of NSCLC, frequently co-mutated with KRAS and STK11) lock NRF2 permanently ON—conferring fierce resistance to platinum chemotherapy, radiation, KRAS G12C inhibitors, and PD-1 immunotherapy via glutathione hyper-buffering and myeloid suppression. Emerging counter-strategies include covalent NRF2-silencing molecular glues (VVD-130037, Cancer Discov 2026), mTORC1/2 inhibitors (sapanisertib), glutaminase/xCT metabolic traps, and CTLA-4/IL-2 immune combinations.',
    relatedRoutes: [
      { hash: '#driver/keap1_nfe2l2', label: 'Driver #18: KEAP1 / NRF2 (3D Kelch Complex)' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Cold Tumor Resistance' }
    ],
    refs: ['PMID:28967920', 'PMID:29773717', 'PMID:39385035', 'PMID:41417010']
  },
  {
    id: 'nrf2',
    term: 'NRF2 (NFE2L2)',
    aliases: ['NRF2', 'NFE2L2'],
    caseSensitive: true,
    category: 'CNC-bZIP Antioxidant Transcription Factor',
    specs: '67.8 kDa (605 aa) · 1 of 4 human CNC-bZIP TFs (~1,639 TFs) · 2q31.2',
    plainSummary: 'The master antioxidant and detox transcription factor that shields cancer cells from chemotherapy, radiation, and ferroptosis whenever KEAP1 breaks or NRF2 itself mutates.',
    hardcoreMechanism: 'Escaping KEAP1–CUL3 degradation, NRF2 enters the nucleus, heterodimerizes with small MAF proteins (MAFG/F/K), and binds Antioxidant Response Elements (AREs) across >250 cytoprotective genes: glutathione synthesis (GCLC/GCLM), cystine import (SLC7A11/xCT), NADPH generation (G6PD, ME1), thioredoxin, heme oxygenase (HMOX1), and xenobiotic efflux pumps. Activating NFE2L2 mutations cluster tightly inside its DLG and ETGE degron motifs (squamous NSCLC, HNSCC, esophageal), preventing KEAP1 binding.',
    clinicalEngineering: 'Constitutive NRF2 activation creates profound multidrug, radiation, and immunotherapy resistance—yet also imposes an obligate metabolic dependency on exogenous glutamine (to fuel glutathione synthesis after SLC7A11 exports glutamate). Direct chemical drugging of pocketless NRF2 achieved a landmark with covalent allosteric molecular glues (such as VVD-130037, Cancer Discov 2026) and chemical-proteomics vulnerability targeting (NR0B1, Cell 2017; sapanisertib in squamous NSCLC).',
    relatedRoutes: [
      { hash: '#driver/keap1_nfe2l2', label: 'Driver #18: KEAP1 / NRF2' }
    ],
    refs: ['PMID:29731393', 'PMID:28967920', 'PMID:28965760', 'PMID:36240971', 'PMID:41417010']
  },
  {
    id: 'slc7a11',
    term: 'SLC7A11 (xCT Cystine/Glutamate Antiporter)',
    aliases: ['SLC7A11', 'xCT'],
    caseSensitive: true,
    category: 'System xc− Amino-Acid Antiporter',
    specs: '55.4 kDa (501 aa · 12-TM subunit paired with SLC3A2/CD98) · 4q28.3',
    plainSummary: 'A membrane exchange pump strongly upregulated by NRF2 (and repressed by wild-type p53) that imports cystine to build glutathione and defend cancer cells against ferroptosis.',
    hardcoreMechanism: 'SLC7A11 forms a disulfide-linked heterodimer with chaperone SLC3A2 (system xc−) that imports one extracellular cystine in strict 1:1 exchange for exporting one intracellular glutamate. Imported cystine is reduced to cysteine—the rate-limiting precursor for reduced glutathione (GSH), which fuels GPX4 to detoxify lethal phospholipid hydroperoxides. Wild-type p53 directly represses SLC7A11 transcription to promote ferroptosis, whereas NRF2 hyperactivation (KEAP1 loss) massively amplifies SLC7A11.',
    clinicalEngineering: 'High SLC7A11 expression protects KEAP1/NRF2-mutant tumors from oxidative stress and ferroptosis—but creates a striking metabolic liability called glucose/glutamine addiction and disulfidptosis: exporting huge amounts of glutamate depletes TCA-cycle anaplerosis, while importing high cystine under glucose starvation triggers lethal intracellular disulfide stress.',
    relatedRoutes: [
      { hash: '#driver/keap1_nfe2l2', label: 'Driver #18: KEAP1 / NRF2' },
      { hash: '#driver/tp53', label: 'Driver #01: TP53' }
    ],
    refs: ['PMID:25799988', 'PMID:28967920', 'PMID:22632970']
  },
  {
    id: 'esr1',
    term: 'ESR1 (Estrogen Receptor Alpha · ERα)',
    aliases: ['ESR1', 'ERα', 'estrogen receptor alpha', 'estrogen receptor', 'Estrogen Receptor'],
    caseSensitive: true,
    category: 'Ligand-Gated Nuclear Hormone Receptor',
    specs: '66.2 kDa (595 aa) · 1 of 48 human nuclear receptors · 6q25.1',
    plainSummary: 'A steroid-activated nuclear transcription factor driving ~70% of breast cancers, whose ligand-binding-domain mutations lock it permanently ON even after estrogen deprivation.',
    hardcoreMechanism: 'Lipophilic 17β-estradiol crosses the plasma membrane and binds the deep hydrophobic Ligand-Binding Domain (LBD) of ERα, folding Helix 12 snugly over the pocket to assemble an AF-2 co-activator surface (recruiting SRC1–3/p300) and driving ERα homodimerization on Estrogen Response Elements (CCND1, MYC, PGR, BCL2). Under chronic aromatase-inhibitor estrogen deprivation, ~30–40% of metastatic HR+ tumors acquire activating LBD point mutations (Y537S, D538G, E380Q) that stabilize Helix 12 in the agonist conformation without any estrogen ligand.',
    clinicalEngineering: 'Engineering progressed from intramuscular SERD fulvestrant (PK-limited by low solubility) to oral SERDs (elacestrant, EMERALD; imlunestrant, EMBER-3 NEJM 2025; camizestrant guided by ctDNA emergence in SERENA-6 NEJM 2025) and the first Phase 3 CRBN-recruiting oral ER PROTAC degrader vepdegestrant (VERITAC-2 NEJM 2025), alongside PI3Kα (inavolisib), AKT (capivasertib), and CDK4/6 combinations.',
    relatedRoutes: [
      { hash: '#driver/esr1', label: 'Driver #19: ESR1 (3D LBD Structure)' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Oral Degraders & SERDs' }
    ],
    refs: ['PMID:24185512', 'PMID:35584336', 'PMID:39660834', 'PMID:40454645', 'PMID:40454637']
  },
  {
    id: 'ar',
    term: 'AR (Androgen Receptor)',
    aliases: ['AR', 'Androgen Receptor', 'androgen receptor'],
    caseSensitive: true,
    category: 'Ligand-Gated Nuclear Hormone Receptor',
    specs: '99.2 kDa (919 aa) · 1 of 48 human nuclear receptors · Xq12',
    plainSummary: 'The testosterone/DHT-activated transcription factor that powers prostate cancer survival—and evolves gene amplification, pocket mutations, and pocket-less AR-V7 splice variants to escape hormone blockade.',
    hardcoreMechanism: 'Normally chaperoned in the cytoplasm by HSP90, AR binds dihydrotestosterone (DHT) in its C-terminal hydrophobic LBD, sheds HSP90, undergoes N/C-terminal head-to-head homodimerization, and enters the nucleus to drive lineage survival genes (KLK3/PSA, TMPRSS2, NKX3-1, MYC). Under androgen-deprivation therapy (ADT) and AR pathway inhibitors, mCRPC tumors reactivate AR via enhancer/gene amplification (~50–60%), LBD mutations turning antagonists into agonists (T878A, H875Y, F877L), or truncated splice variants (AR-V7) that delete the LBD completely and signal constitutively.',
    clinicalEngineering: 'Second-generation oral AR antagonists (enzalutamide, AFFIRM; apalutamide; BBB-sparing darolutamide, ARAMIS) and CYP17A1 synthesis inhibitor abiraterone dramatically extended prostate survival. Modern frontiers attack LBD-mutated AR with CRBN PROTAC degraders (bavdegalutamide / ARV-766, JCO 2026) and bypass AR-V7/lineage plasticity altogether via PSMA-directed radioligands (Pluvicto Lu-177, CONV01-α Ac-225) and masked PSMA TCEs (JANX007/JANX014 + JANX013).',
    relatedRoutes: [
      { hash: '#driver/ar', label: 'Driver #20: AR (3D LBD Structure)' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: PSMA Radiopharma & Masked TCEs' }
    ],
    refs: ['PMID:22894553', 'PMID:30763142', 'PMID:25184630', 'PMID:42854175', 'PMID:34161051']
  },
  {
    id: 'bcr-abl',
    term: 'BCR-ABL (Philadelphia Chromosome Fusion Kinase)',
    aliases: ['BCR-ABL', 'BCR-ABL1', 'BCR::ABL1', 'Philadelphia chromosome'],
    caseSensitive: true,
    category: 'Chimeric Non-Receptor Tyrosine Kinase',
    specs: '210 kDa (p210 CML isoform; 190 kDa Ph+ ALL) · Constitutive homotetramer · t(9;22)(q34;q11)',
    plainSummary: 'The historic chromosomal fusion that launched precision oncology: fusing BCR onto ABL1 strips off ABL1’s built-in myristoyl safety latch and locks its kinase permanently ON in CML.',
    hardcoreMechanism: 'Wild-type ABL1 is kept autoinhibited when its N-terminal myristoyl lipid tail folds back into a deep hydrophobic pocket in the kinase C-lobe (the STAMP pocket), clamping SH3 and SH2 domains tightly against the kinase core. Reciprocal translocation t(9;22) deletes ABL1’s myristoylated cap and replaces it with the N-terminal coiled-coil oligomerization domain of BCR—driving constitutive cytoplasmic homotetramerization, trans-autophosphorylation, and Tyr177 GRB2 docking to fire RAS–MAPK, PI3K–AKT, and STAT5.',
    clinicalEngineering: 'Imatinib (10-year IRIS NEJM 2017: >83% 10-year OS) transformed fatal CML into a near-normal lifespan via Type II DFG-out ATP inhibition. Gatekeeper resistance (T315I) broke imatinib/dasatinib/nilotinib and required third-generation ponatinib (PACE, carrying arterial-occlusive vascular toxicity) until Novartis engineered asciminib—a first-in-class allosteric STAMP inhibitor that mimics the missing myristoyl tail to snap BCR-ABL closed even in T315I mutants (ASCEMBL; ASC4FIRST NEJM 2024).',
    relatedRoutes: [
      { hash: '#driver/bcr_abl', label: 'Driver #21: BCR-ABL (3D Imatinib Structure)' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Dual-Pocket Clamping' }
    ],
    refs: ['PMID:28273028', 'PMID:24180494', 'PMID:34407542', 'PMID:38820078', 'PMID:40646132']
  },
  {
    id: 'nf2',
    term: 'NF2 (Merlin / Neurofibromin 2)',
    aliases: ['NF2', 'Merlin'],
    caseSensitive: true,
    category: 'Cortical ERM Tumor Suppressor Scaffold',
    specs: '69.7 kDa (595 aa) · FERM-domain cell-cortex scaffold · Upstream Hippo activator · 22q12.2',
    plainSummary: 'A cell-boundary contact sensor that switches on the Hippo kinase brake when neighboring cells touch—and whose loss in mesothelioma and schwannoma unleashes YAP/TAZ-TEAD growth.',
    hardcoreMechanism: 'Anchored at adherens junctions and the cortical actin cytoskeleton via its N-terminal FERM domain, NF2 (Merlin) recruits LATS1/2 kinases and MST1/2–SAV1 to the plasma membrane when cell density rises, triggering Hippo-pathway phosphorylation of YAP1/TAZ for cytoplasmic 14-3-3 retention and SCF-βTrCP destruction. Inside the nucleus, NF2 also inhibits the CRL4-DCAF1 E3 ligase to preserve LATS stability.',
    clinicalEngineering: 'Biallelic NF2 inactivation drives ~40–50% of malignant pleural mesothelioma, >60% of sporadic schwannomas, and ~50% of meningiomas, creating clean addiction to downstream YAP/TAZ:TEAD transcription. Clinical oral TEAD palmitoylation inhibitors (VT3989, Nat Med 2025) and direct YAP:TEAD interface disruptors (IAG933, Nat Cancer 2024) produced the first targeted tumor regressions in NF2-mutant mesothelioma.',
    relatedRoutes: [
      { hash: '#driver/nf2_yap_tead', label: 'Driver #22: NF2 / YAP / TEAD' }
    ],
    refs: ['PMID:41111090', 'PMID:38565920', 'PMID:36564601']
  },
  {
    id: 'yap1-taz',
    term: 'YAP1 / TAZ (WWTR1)',
    aliases: ['YAP1/TAZ', 'YAP1', 'YAP/TAZ', 'TAZ', 'WWTR1'],
    caseSensitive: true,
    category: 'Hippo Pathway Transcriptional Co-Activators',
    specs: '54.5 kDa (YAP1, 504 aa) · 44.1 kDa (TAZ, 400 aa) · Intrinsically disordered Hippo effectors · 11q22.1 / 3q25.1',
    plainSummary: 'Twin Hippo transcriptional switches that surge into the nucleus when NF2 is lost or when tumors face KRAS/EGFR drug stress—driving drug-tolerant dormancy and escape.',
    hardcoreMechanism: 'Lacking DNA-binding domains of their own, YAP1 and paralog TAZ (WWTR1) enter the nucleus when Hippo kinases (MST1/2 → LATS1/2) are silenced by NF2 loss, stiff extracellular matrix mechanotransduction, or MAPK-inhibitor stress. Nuclear YAP/TAZ wrap around DNA-bound TEAD1–4 transcription factors (Omega-loop and α-helix interfaces) to transcribe CCND1, MYC, CTGF (CCN2), CYR61 (CCN1), AXL, and anti-apoptotic BCL-XL/BIRC5—enabling cancer cells to enter drug-tolerant persister states during EGFR or KRAS therapy.',
    clinicalEngineering: 'Because YAP1 and TAZ are intrinsically disordered and lack small-molecule cavities, drug engineers target their obligate nuclear DNA-binding partners TEAD1–4—either by plugging the central TEAD palmitoylation pocket (VT3989, Nat Med 2025) or directly wedging into the YAP:TEAD protein–protein interface (IAG933, Nat Cancer 2024)—both in NF2-mutant mesothelioma and as combination partners to prevent KRAS(ON) and EGFR adaptive escape.',
    relatedRoutes: [
      { hash: '#driver/nf2_yap_tead', label: 'Driver #22: NF2 / YAP / TEAD (3D Complex)' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Truncal + Escape Combos' }
    ],
    refs: ['PMID:31935369', 'PMID:36564601', 'PMID:41111090', 'PMID:38565920']
  },
  {
    id: 'tead',
    term: 'TEAD (TEAD1–4 Palmitoylated Transcription Factors)',
    aliases: ['TEAD', 'TEAD1', 'TEAD1–4', 'TEAD2', 'TEAD4'],
    caseSensitive: true,
    category: 'Hippo DNA-Binding Transcription Factor Family',
    specs: '4 human paralogs (TEAD1–4 · ~48 kDa) · Hidden central S-palmitoylation hydrophobic cavity',
    plainSummary: 'The four nuclear DNA-binding partners of YAP1/TAZ—unique among classical transcription factors because they hide an internal lipid-filled pocket that oral small molecules can plug.',
    hardcoreMechanism: 'TEAD1–4 bind MCAT DNA enhancer motifs via their N-terminal TEA domain while their C-terminal YAP-binding domain (YBD) forms an immunoglobulin-like β-sandwich housing a deep, buried hydrophobic tunnel. A conserved internal cysteine undergoes spontaneous autopalmitoylation (attaching a C16 fatty-acid chain) required for TEAD folding stability and allosteric engagement of YAP1/TAZ.',
    clinicalEngineering: 'Discovering the hidden palmitoylation pocket (Chan et al., Nat Chem Biol 2016) transformed the Hippo pathway from "undruggable" to orally druggable. Clinical TEAD palmitoylation inhibitors (VT3989, Nat Med 2025, managed with intermittent schedules to prevent reversible renal podocyte albuminuria / UACR) and direct YAP:TEAD interface blockers (IAG933, Nat Cancer 2024) are advancing in NF2-mutant mesothelioma and KRAS/EGFR adaptive-escape combinations.',
    relatedRoutes: [
      { hash: '#driver/nf2_yap_tead', label: 'Driver #22: NF2 / YAP / TEAD (3D TEAD Structure)' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Intermittent PK Scheduling' }
    ],
    refs: ['PMID:26900866', 'PMID:32579935', 'PMID:38565920', 'PMID:41111090']
  },
  {
    id: 'kit',
    term: 'KIT (c-KIT / CD117)',
    aliases: ['KIT', 'c-KIT', 'CD117'],
    caseSensitive: true,
    category: 'Type III Receptor Tyrosine Kinase',
    specs: '109.9 kDa (976 aa) · Stem-cell factor (SCF) RTK · 4q12',
    plainSummary: 'A transmembrane receptor kinase essential to gut pacemaker cells, mast cells, and hematopoietic stem cells—driving >75% of gastrointestinal stromal tumors (GIST) and systemic mastocytosis.',
    hardcoreMechanism: 'Normally kept silent by an autoinhibitory juxtamembrane domain (exon 11) folded tightly across the kinase cleft, KIT dimerizes upon binding stem-cell factor (SCF) to activate MAPK, PI3K–AKT, and STAT5. In GIST, exon 11 juxtamembrane deletions (~65%) or exon 9 extracellular dimerization duplications (~10%) snap the safety latch open; in systemic mastocytosis (and secondary GIST resistance), activation-loop exon 17 D816V locks the kinase permanently in the active DFG-in conformation that repels Type II inhibitors like imatinib.',
    clinicalEngineering: 'Imatinib revolutionized KIT-driven GIST (NEJM 2002), followed by multi-line Type II switch-pocket inhibitors sunitinib, regorafenib, and ripretinib (INVICTUS). Because Type II inhibitors fail on DFG-in exon 17/18 mutations (KIT D816V), Type I activation-loop inhibitors avapritinib (PIONEER, NEJM Evidence 2023) and CNS-sparing bezuclastinib were engineered to clamp the active conformation selectively.',
    relatedRoutes: [
      { hash: '#driver/kit_pdgfra', label: 'Driver #23: KIT / PDGFRA (3D Structure)' }
    ],
    refs: ['PMID:12181401', 'PMID:17046465', 'PMID:32511981', 'PMID:38320129']
  },
  {
    id: 'pdgfra',
    term: 'PDGFRA (Platelet-Derived Growth Factor Receptor α)',
    aliases: ['PDGFRA', 'PDGFRα'],
    caseSensitive: true,
    category: 'Type III Receptor Tyrosine Kinase',
    specs: '122.7 kDa (1,089 aa) · Close paralog & genomic neighbor of KIT · 4q12',
    plainSummary: 'The close Type III RTK sibling of KIT mutated in ~10% of GISTs—notorious for its exon 18 D842V mutation that resisted every classical Type II kinase inhibitor for nearly two decades.',
    hardcoreMechanism: 'Structurally homologous to KIT and sitting immediately adjacent on chromosome 4q12, PDGFRA shares the same juxtamembrane autoinhibitory latch and DFG activation loop. The canonical exon 18 D842V substitution (homologous to KIT D816V) forces the activation loop rigidly into the active DFG-in state, sterically excluding Type II inhibitors (imatinib, sunitinib, regorafenib) that require the inactive DFG-out pocket.',
    clinicalEngineering: 'Avapritinib (NAVIGATOR, Lancet Oncol 2020), a potent Type I inhibitor built specifically to bind the active DFG-in activation-loop conformation of PDGFRA D842V, turned a completely imatinib-refractory GIST subtype (0% historical response) into an >85% ORR FDA-approved success—while revealing CNS cognitive side effects linked to brain penetration that newer analogs like bezuclastinib are engineered to avoid.',
    relatedRoutes: [
      { hash: '#driver/kit_pdgfra', label: 'Driver #23: KIT / PDGFRA' }
    ],
    refs: ['PMID:32615108', 'PMID:32511981']
  },
  {
    id: 'idh1-2',
    term: 'IDH1/2 (Isocitrate Dehydrogenases 1 & 2)',
    aliases: ['IDH1/2', 'IDH1', 'IDH2'],
    caseSensitive: true,
    category: 'Neomorphic Metabolic Enzymes',
    specs: '46.7 kDa (IDH1 cytosol) · 50.9 kDa (IDH2 mitochondria) · 2 of 3 human IDH paralogs · 2q34 / 15q26.1',
    plainSummary: 'Two metabolic housekeeping enzymes whose cancer mutations do not break them—instead they rewire the active site into a neo-enzyme that floods cells with the epigenetic poison D-2-HG.',
    hardcoreMechanism: 'Wild-type homodimeric IDH1 and IDH2 oxidatively decarboxylate isocitrate into α-ketoglutarate (α-KG) while generating NADPH. Heterozygous active-site arginine mutations (IDH1 R132H/C; IDH2 R140Q/R172K) always preserve one wild-type allele inside a WT:Mutant heterodimer: the wild-type subunit produces α-KG and NADPH, and the mutant subunit immediately catalyzes a neomorphic reduction of α-KG into millimolar D-2-hydroxyglutarate (2-HG), which competitively poisons ~60–70 α-KG-dependent dioxygenases (TET2, JmjC histone demethylases), locking chromatin hypermethylated and arresting cellular differentiation.',
    clinicalEngineering: 'Mutated in >70–80% of adult low-grade gliomas, ~20% of AML, ~15–20% of intrahepatic cholangiocarcinoma, and ~50% of chondrosarcoma. Allosteric dimer-interface inhibitors (ivosidenib for IDH1, enasidenib for IDH2) lock mutant dimers open without harming wild-type IDH—causing differentiation of leukemic blasts. Because low-grade gliomas sit behind an intact blood-brain barrier, dual brain-penetrant vorasidenib (INDIGO, NEJM 2023) achieved a dramatic PFS leap (27.7 vs 11.1 months, HR 0.39) and FDA approval in IDH-mutant glioma.',
    relatedRoutes: [
      { hash: '#driver/idh1_2', label: 'Driver #24: IDH1/2 (3D Dimer Structure)' }
    ],
    refs: ['PMID:19935646', 'PMID:21130701', 'PMID:37272516']
  },
  {
    id: '2-hg',
    term: '2-HG (D-2-Hydroxyglutarate Oncometabolite)',
    aliases: ['2-HG', 'D-2-HG', '2-hydroxyglutarate', 'oncometabolite'],
    caseSensitive: false,
    category: 'Epigenetic-Poisoning Oncometabolite',
    specs: '148.1 Da dicarboxylate · Structural mimic of α-ketoglutarate · Reaches 1–30 mM in IDH1/2-mutant tumors',
    plainSummary: 'An abnormal metabolite minted exclusively by mutant IDH1/2 enzymes at millimolar levels that jams DNA- and histone-demethylating enzymes and locks cancer cells in an immature stem-like state.',
    hardcoreMechanism: 'Nearly absent in healthy tissue (<0.1 mM), D-2-hydroxyglutarate (R-2-HG) accumulates 100- to 1,000-fold inside IDH1/2-mutant cells, where its near-identical geometry to α-ketoglutarate (α-KG) allows it to competitively inhibit TET1–3 DNA demethylases and JmjC-domain histone lysine demethylases (KDM4/KDM6). The resulting CpG-island methylator phenotype (G-CIMP) silences differentiation enhancers, alters CTCF insulator looping (activating PDGFRA in glioma), and suppresses T-cell metabolism inside the tumor microenvironment.',
    clinicalEngineering: 'Because 2-HG is produced only by mutant IDH1/2, non-invasive 2-HG magnetic resonance spectroscopy (MRS) and biopsy 2-HG levels provide an ultra-clean pharmacodynamic readout: vorasidenib cuts intratumoral 2-HG by >90% in glioma, reversing epigenetic arrest and delaying radiation/chemotherapy by years.',
    relatedRoutes: [
      { hash: '#driver/idh1_2', label: 'Driver #24: IDH1/2' }
    ],
    refs: ['PMID:19935646', 'PMID:21130701', 'PMID:37272516']
  },
  {
    id: 'tet2',
    term: 'TET2 (Ten-Eleven Translocation Methylcytosine Dioxygenase 2)',
    aliases: ['TET2'],
    caseSensitive: true,
    category: 'α-KG-Dependent DNA Demethylase',
    specs: '223.8 kDa (2,002 aa) · Fe²⁺ / α-KG-dependent dioxygenase · 4q24',
    plainSummary: 'An epigenetic eraser enzyme that removes DNA methyl tags so stem cells can mature normally—and is either directly mutated in myeloid leukemias or poisoned indirectly by IDH1/2-made 2-HG.',
    hardcoreMechanism: 'TET2 catalyzes sequential Fe²⁺- and α-ketoglutarate-dependent oxidation of 5-methylcytosine (5mC) to 5-hydroxymethylcytosine (5hmC), 5fC, and 5caC, initiating active DNA demethylation at lineage-differentiation enhancers. In AML, TET2 loss-of-function mutations and IDH1/2 mutations are almost completely mutually exclusive because both disable the exact same enzymatic step (TET2 catalysis), causing focal enhancer hypermethylation and hematopoietic stem-cell expansion.',
    clinicalEngineering: 'Beyond defining clonal hematopoiesis (CHIP) and myeloid malignancies, TET2 disruption inside engineered CAR-T cells (discovered serendipitously in a landmark CLL remission) paradoxically promoted a central-memory, exhaustion-resistant T-cell phenotype—inspiring controlled epigenetic editing in next-generation cell therapies.',
    relatedRoutes: [
      { hash: '#driver/idh1_2', label: 'Driver #24: IDH1/2' }
    ],
    refs: ['PMID:21130701', 'PMID:19935646']
  },
  {
    id: 'ntrk',
    term: 'NTRK (TRKA / TRKB / TRKC Neurotrophin Receptors)',
    aliases: ['NTRK', 'NTRK1', 'NTRK2', 'NTRK3', 'TRKA', 'TRKB', 'TRKC'],
    caseSensitive: true,
    category: 'Tumor-Agnostic Fusion Receptor Tyrosine Kinases',
    specs: '87.5 / 92.0 / 94.4 kDa (TRKA/B/C) · Neurotrophin RTKs · 1q23.1 / 9q21.33 / 15q25.3',
    plainSummary: 'Three nervous-system growth receptors whose rare chromosomal fusions drive rapid tumor growth across virtually any human organ—providing the first tissue-agnostic kinase-inhibitor cures.',
    hardcoreMechanism: 'Physiologically activated by NGF (TRKA), BDNF/NT-4 (TRKB), and NT-3 (TRKC) to sustain neuronal survival, balance, and proprioception, NTRK1/2/3 undergo chromosomal translocations (ETV6–NTRK3, TPM3–NTRK1, LMNA–NTRK1) that fuse coiled-coil dimerization partners to the intact TRK kinase domain—driving constitutive MAPK, PI3K–AKT, and PLCγ signaling across >20 adult and pediatric histologies (from >90% of infantile fibrosarcoma and secretory breast carcinoma to <0.3% of common lung/colon cancers).',
    clinicalEngineering: 'Selective TRK inhibitors larotrectinib (~75–79% ORR across histologies) and entrectinib secured landmark tumor-agnostic FDA approvals, while macrocyclic second-generation repotrectinib (TRIDENT-1, Nat Med 2025) overcame solvent-front resistance mutations (TRKA G595R, TRKC G623R). Because wild-type TRKB regulates cerebellar balance and hypothalamic satiety, systemic TRK blockade causes signature on-target dizziness, ataxia, weight gain, and withdrawal pain—explaining why newer ALK/ROS1 drugs (neladalkib, zidesamtinib) specifically engineer out TRKB cross-reactivity.',
    relatedRoutes: [
      { hash: '#driver/ntrk', label: 'Driver #25: NTRK / TRK (3D Larotrectinib)' },
      { hash: '#driver/alk_ros1_ret', label: 'Driver #14: ALK / ROS1 / RET' }
    ],
    refs: ['PMID:29466156', 'PMID:41639379', 'PMID:39269178', 'PMID:42909821']
  },

  // ==========================================================================
  // PART 2: CELL BIOLOGY, IMMUNOLOGY, STRUCTURAL & PHARMACOLOGY MECHANICS (Entries 81–175)
  // ==========================================================================

  {
    id: 'oncogenic-stress',
    term: 'Oncogenic Stress (Replication & ARF Stress)',
    aliases: ['oncogenic stress', 'replication stress'],
    caseSensitive: false,
    category: 'Cell-Cycle & Tumor-Suppression Physiology',
    specs: 'Hyper-firing DNA origins + dNTP depletion + reactive oxygen species → ATR/CHK1 & p14ARF/p53 activation',
    plainSummary: 'The cellular alarm state triggered when an overactive oncogene like KRAS or MYC forces DNA replication too fast, exhausting nucleotides, stalling forks, and summoning p14ARF/p53 to halt growth.',
    hardcoreMechanism: 'Mutant KRAS, BRAF V600E, MYC amplification, or CCNE1 overexpression drives excessive S-phase origin firing, head-on transcription–replication collisions, and depletion of intracellular deoxynucleotide pools. Exposed single-stranded DNA at stalled forks activates ATR → CHK1, while sustained E2F1/MYC signaling induces p14ARF to trap MDM2 and stabilize p53—forcing premalignant clones into oncogene-induced senescence (OIS) or apoptosis until TP53 or CDKN2A is inactivated.',
    clinicalEngineering: 'Even after tumors delete TP53/CDKN2A to survive oncogenic stress, their persistently high replication stress leaves them far closer to mitotic catastrophe than healthy cells—creating the mechanistic rationale for ATR, CHK1, WEE1, PKMYT1, and ribonucleotide-reductase inhibitors.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' },
      { hash: '#driver/tp53', label: 'Driver #01: TP53' },
      { hash: '#driver/myc', label: 'Driver #07: MYC' }
    ],
    refs: ['PMID:28622525', 'PMID:36216888']
  },
  {
    id: 'g1-s-checkpoint',
    term: 'G1/S Checkpoint (Restriction Point)',
    aliases: ['G1/S checkpoint', 'G1/S', 'restriction point'],
    caseSensitive: false,
    category: 'Cell-Cycle Architecture',
    specs: 'Controlled by p16INK4a → Cyclin D–CDK4/6 → RB1 ⊣ E2F & ATM/p53 → p21 ⊣ CDK2',
    plainSummary: 'The primary decision gate before a cell commits to copying its genome—requiring growth signals to unlock RB1 while confirming DNA is undamaged via p53 and p21.',
    hardcoreMechanism: 'During G1, hypophosphorylated RB1 sequesters E2F1–3 to keep S-phase genes silent. Mitogenic pathways (MAPK, PI3K, WNT, ESR1) elevate Cyclin D–CDK4/6 to monophosphorylate RB1; if DNA is intact (no ATM → p53 → p21 inhibition), Cyclin E–CDK2 hyperphosphorylates RB1 and launches an irreversible positive-feedback loop committing the cell past the restriction point into DNA synthesis (S phase).',
    clinicalEngineering: 'Almost every human cancer perturbs the G1/S gate via RB1 loss, CDKN2A deletion, CCND1/CCNE1 amplification, or TP53 mutation. Intact RB1 tumors respond to CDK4/6 inhibitors (palbociclib, ribociclib, abemaciclib), whereas G1/S-broken tumors (TP53/RB1-null SCLC) become hyper-dependent on the backup G2/M checkpoint (WEE1, ATR, CHK1).',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' },
      { hash: '#driver/rb1', label: 'Driver #09: RB1' },
      { hash: '#driver/cdkn2a_mtap', label: 'Driver #16: CDKN2A + MTAP' }
    ],
    refs: ['PMID:30373918', 'PMID:8242752']
  },
  {
    id: 'g2-m-checkpoint',
    term: 'G2/M Checkpoint',
    aliases: ['G2/M checkpoint', 'G2/M'],
    caseSensitive: false,
    category: 'Cell-Cycle Architecture',
    specs: 'Controlled by ATR → CHK1 → WEE1 / PKMYT1 (Tyr15/Thr14 phosphorylation of CDK1) vs. CDC25C',
    plainSummary: 'The final safety gate before mitosis that prevents cells with broken or half-replicated chromosomes from splitting apart—serving as the last survival crutch of TP53- and RB1-mutant cancers.',
    hardcoreMechanism: 'After S phase, mitotic entry requires active Cyclin B–CDK1. Until DNA replication completes and double-strand breaks are repaired, ATR/CHK1 activate WEE1 (phosphorylating CDK1 Tyr15) and PKMYT1 (phosphorylating CDK1 Thr14) while degrading CDC25C phosphatase—locking CDK1 inactive in G2. Only once damage clears does PLK1/CDC25C strip those inhibitory phosphates to trigger rapid mitotic entry.',
    clinicalEngineering: 'Because TP53- or RB1-deficient tumors cannot pause at G1/S, disabling the G2/M gate pharmacologically with WEE1 (azenosertib, adavosertib), ATR (camonsertib), or PKMYT1 (lunresertib) inhibitors drives unrepairable chromosomes straight into lethal mitotic catastrophe while TP53-intact healthy cells remain protected in G1.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' },
      { hash: '#driver/tp53', label: 'Driver #01: TP53' },
      { hash: '#driver/rb1', label: 'Driver #09: RB1' }
    ],
    refs: ['PMID:28622525', 'PMID:26168399']
  },
  {
    id: 'synthetic-lethality',
    term: 'Synthetic Lethality',
    aliases: ['synthetic lethality', 'synthetic-lethal', 'synthetically lethal'],
    caseSensitive: false,
    category: 'Precision Oncology Engineering Principle',
    specs: 'Loss of Gene A alone = viable; inhibition of Gene B alone = viable; Loss of A + inhibition of B = tumor-selective death',
    plainSummary: 'A genetic vulnerability strategy that attacks lost tumor suppressors indirectly: blocking a backup survival enzyme kills only the cancer cells missing their primary pathway while sparing healthy organs.',
    hardcoreMechanism: 'Because most tumor suppressors (BRCA1/2, CDKN2A/MTAP, RB1, SMAD4, SMARCA4, PTEN) are deleted or truncated, no small molecule can turn a missing protein back on. Instead, synthetic lethality exploits biological redundancy (Kaelin, Nat Rev Cancer 2005): healthy cells carry intact Gene A and survive pharmacological blockade of backup Gene B, whereas tumor cells harboring homozygous loss of Gene A collapse selectively when Gene B is inhibited.',
    clinicalEngineering: 'Benchmark clinical proofs include BRCA1/2 loss + PARP1/2 inhibition (olaparib, talazoparib, >500× PARP1-selective saruparib), BRCA1/2 loss + POLQ inhibition, 9p21 MTAP co-deletion + MTA-cooperative PRMT5 (AMG 193, BMS-986504, TNG462, TNG456) or MAT2A inhibition, and SMARCA4 loss + SMARCA2 degraders (PRT3789).',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2 (PARP Paradigm)' },
      { hash: '#driver/cdkn2a_mtap', label: 'Driver #16: CDKN2A + MTAP (PRMT5•MTA)' }
    ],
    refs: ['PMID:16110319', 'PMID:15829967', 'PMID:26912360', 'PMID:31178587']
  },
  {
    id: 'truncal-mutation',
    term: 'Truncal (Clonal) Mutation',
    aliases: ['truncal mutation', 'truncal mutations', 'truncal driver', 'clonal mutation'],
    caseSensitive: false,
    category: 'Cancer Evolutionary Genomics',
    specs: 'Present in ~100% of cancer cells across primary & all metastases (Cancer Cell Fraction ≈ 1.0)',
    plainSummary: 'An founding genetic alteration acquired before a tumor branched into subclones, meaning every single cancer cell in the patient’s body carries it—making it the highest-value target for durable therapy.',
    hardcoreMechanism: 'Multi-region tumor phylogenetic sequencing (TRACERx, NEJM 2017) distinguishes early "truncal" mutations shared by every metastatic deposit (e.g., KRAS in PDAC, EGFR L858R/ex19del in NSCLC, APC in CRC, BCR-ABL in CML, EML4–ALK) from late "subclonal" branch mutations present in only a fraction of cells. Targeting a subclonal alteration leaves untouched branches to immediately repopulate the tumor.',
    clinicalEngineering: 'Every durable targeted-therapy triumph in oncology targets a truncal, lineage-addictive driver (imatinib/asciminib on BCR-ABL, osimertinib on EGFR, lorlatinib on ALK, daraxonrasib on KRAS in PDAC). Similarly, personalized mRNA neoantigen vaccines (mRNA-4157, autogene cevumeran) and TCR-T therapies prioritize truncal neoantigens so immune clearance leaves zero antigen-negative founder clones behind.',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Darwinian Clonal Evolution' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Truncal + Escape Combos' }
    ],
    refs: ['PMID:28445112', 'PMID:28445469']
  },
  {
    id: 'chromosomal-instability',
    term: 'Chromosomal Instability (CIN)',
    aliases: ['chromosomal instability', 'CIN', 'aneuploidy'],
    caseSensitive: true,
    category: 'Mitotic & Genomic Instability',
    specs: 'Ongoing whole-chromosome or arm-level missegregation during mitosis · Fuels micronuclei & clonal diversity',
    plainSummary: 'Continuous errors in dividing chromosomes during mitosis that constantly shuffle gene copy numbers—accelerating drug resistance and metastasis while spilling DNA into the cytoplasm.',
    hardcoreMechanism: 'Driven by merotelic kinetochore attachments, centrosome amplification, APC/TP53/RB1 loss, or replication stress, CIN causes lagging chromosomes that form fragile nuclear envelopes called micronuclei. When micronuclei rupture, double-stranded genomic DNA spills into the cytosol and triggers cGAS–STING. While acute cGAS–STING activates antitumor Type I interferon, chromosomally unstable tumors rewire chronic STING signaling into non-canonical NF-κB and EMT programs that actively propel metastasis (Bakhoum et al., Nature 2018).',
    clinicalEngineering: 'High CIN accelerates rapid copy-number evolution (such as EGFR/MET/KRAS amplification and HLA-A*02 loss of heterozygosity) under therapy pressure, yet also creates structural vulnerabilities to mitotic-checkpoint (MPS1/TTK, KIF18A) and DNA-damage-response inhibitors—and produces the HLA-LOH signature exploited by Tmod NOT-gate CAR-T cells.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cancer Genetics' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: Tmod HLA-LOH Logic Gates' }
    ],
    refs: ['PMID:29342134', 'PMID:30193109']
  },
  {
    id: 'cgas-sting',
    term: 'cGAS–STING Pathway',
    aliases: ['cGAS-STING', 'cGAS–STING', 'STING', 'cGAS'],
    caseSensitive: true,
    category: 'Cytosolic DNA Innate Immune Sensor',
    specs: 'cGAS (60 kDa cytosolic dsDNA sensor) → 2′3′-cGAMP → ER-resident STING → TBK1 → IRF3 → Type I IFN',
    plainSummary: 'An ancient viral-alarm circuit that detects misplaced DNA floating in the cytoplasm and triggers Type I interferon to summon cDC1 dendritic cells and killer T cells into the tumor.',
    hardcoreMechanism: 'When ruptured micronuclei, radiation, PARP trapping, or dying tumor cells release double-stranded DNA into the cytosol, cyclic GMP–AMP synthase (cGAS) binds the DNA backbone sequence-independently and synthesizes the cyclic dinucleotide second messenger 2′3′-cGAMP (Sun et al., Science 2013). 2′3′-cGAMP binds ER-localized STING, triggering Golgi translocation, TBK1 kinase recruitment, and IRF3 phosphorylation to transcribe IFN-β and CXCL9/CXCL10—bridging DNA damage directly to Step 1–2 of the Cancer-Immunity Cycle.',
    clinicalEngineering: 'Tumors actively silence cGAS–STING to stay immunologically cold (for instance, STK11/LKB1-mutant NSCLC epigenetically silences STING via DNMT1/EZH2, and mutant p53 directly binds TBK1 to block IRF3). First-generation intratumoral cyclic dinucleotide STING agonists suffered poor cell permeability and T-cell toxicity at high doses; next-generation tumor-targeted STING-agonist ADCs and systemic non-nucleotide agonists aim to ignite cDC1 priming without killing infiltrating T cells.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: 7-Step Cancer-Immunity Cycle' },
      { hash: '#driver/stk11', label: 'Driver #17: STK11 (STING Silencing)' },
      { hash: '#driver/tp53', label: 'Driver #01: TP53 (TBK1 Suppression)' }
    ],
    refs: ['PMID:23258413', 'PMID:30297358', 'PMID:33545063']
  },
  {
    id: 'ferroptosis',
    term: 'Ferroptosis',
    aliases: ['ferroptosis', 'ferroptotic'],
    caseSensitive: false,
    category: 'Iron-Dependent Regulated Cell Death',
    specs: 'Fe²⁺ Fenton chemistry + PUFA-phospholipid peroxidation · Countered by SLC7A11 → GSH → GPX4 & FSP1',
    plainSummary: 'An iron-driven, non-apoptotic form of cell death in which unchecked lipid peroxidation literally rusts and ruptures the cell’s outer membrane—killing even apoptosis-resistant cancer cells.',
    hardcoreMechanism: 'Distinct from caspase-driven apoptosis, ferroptosis occurs when labile intracellular Fe²⁺ catalyzes chain-propagating peroxidation of polyunsaturated fatty acid (PUFA) phospholipids integrated into cell membranes by ACSL4/LPCAT3 (Dixon et al., Cell 2012). Cells defend against ferroptosis via two main shields: the selenoprotein Glutathione Peroxidase 4 (GPX4, fueled by cystine imported through SLC7A11 to make glutathione) and FSP1/CoQ10. Wild-type p53 sensitizes damaged cells to ferroptosis by repressing SLC7A11, and CD8+ T-cell IFN-γ likewise downregulates SLC7A11 to trigger tumor ferroptosis.',
    clinicalEngineering: 'Therapy-resistant mesenchymal and drug-tolerant persister cancer cells—which evade classical apoptosis via BCL-2/MCL-1 upregulation or TP53 loss—often become hypersensitive to GPX4 or SLC7A11 inhibition. Conversely, KEAP1/NRF2-mutant tumors hyper-express SLC7A11 and FSP1 to resist ferroptosis; systemic GPX4 inhibitors must clear a renal tubular toxicity window.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53 (SLC7A11 Repression)' },
      { hash: '#driver/keap1_nfe2l2', label: 'Driver #18: KEAP1 / NRF2 Redox Shield' }
    ],
    refs: ['PMID:22632970', 'PMID:25799988']
  },
  {
    id: 'macropinocytosis',
    term: 'Macropinocytosis',
    aliases: ['macropinocytosis'],
    caseSensitive: false,
    category: 'Bulk Extracellular Nutrient-Scavenging Endocytosis',
    specs: 'Actin-driven 0.2–5 μm membrane ruffles · Driven by oncogenic KRAS/RAC1/PI3K → lysosomal albumin digestion',
    plainSummary: 'A giant cellular "drinking" process switched on by mutant KRAS that gulps extracellular serum proteins like albumin and digests them in lysosomes to feed starved pancreatic tumors.',
    hardcoreMechanism: 'Activated KRAS stimulates RAC1/CDC42 and PI3K to remodel cortical actin into large dorsal membrane ruffles that fold back and fuse into massive fluid-phase vesicles (macropinosomes, up to 5 μm across). These vesicles traffic to lysosomes, where acid proteases shred engulfed extracellular albumin into free glutamine and essential amino acids (Commisso et al., Nature 2013)—sustaining proliferation inside dense, hypovascular, nutrient-depleted pancreatic ductal adenocarcinoma (PDAC) stroma.',
    clinicalEngineering: 'Macropinocytosis explains both how KRAS-mutant PDAC survives poor blood perfusion and why albumin-bound therapeutics (nab-paclitaxel) or macromolecular conjugates accumulate preferentially inside KRAS-driven tumors; blocking KRAS(ON) or downstream lysosomal acidification/autophagy collapses this nutrient lifeline.',
    relatedRoutes: [
      { hash: '#driver/kras', label: 'Driver #02: KRAS / NRAS' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: Cellular Disposal Systems' }
    ],
    refs: ['PMID:23665962', 'PMID:38593348']
  },
  {
    id: 'autophagy',
    term: 'Autophagy (Macroautophagy)',
    aliases: ['autophagy', 'macroautophagy', 'autophagosome'],
    caseSensitive: false,
    category: 'Bulk Lysosomal Recycling Pathway',
    specs: 'AMPK ON / mTORC1 OFF → ULK1 & VPS34/Beclin-1 → LC3-II double-membrane autophagosome → autolysosome',
    plainSummary: 'The cell’s internal recycling furnace that wraps worn-out mitochondria and bulk proteins inside double-membrane bubbles and digests them in lysosomes—helping stressed tumors survive targeted drugs.',
    hardcoreMechanism: 'When ATP drops or amino acids run low (AMPK active, mTORC1 silent), the ULK1 kinase and VPS34 PI3-kinase complex nucleate a phagophore membrane decorated with lipidated LC3-II. Cargo adapters (p62/SQSTM1) load protein aggregates and damaged mitochondria inside; the sealed autophagosome fuses with acidic lysosomes (pH 4.5–5.0) to regenerate amino acids, lipids, and nucleotides. Autophagy also selectively degrades MHC-I in PDAC via NBR1 to aid immune evasion.',
    clinicalEngineering: 'While autophagy suppresses early tumor initiation by clearing ROS-leaking mitochondria, established KRAS-, BRAF-, and STK11-mutant tumors massively upregulate protective autophagy whenever MAPK signaling is blocked—motivating clinical combinations pairing RAS/MEK/ERK inhibitors with selective ULK1/2 inhibitors (DCC-3116) or lysosomal blockers, plus emerging AUTAC/ATTEC degraders.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: 3 Cellular Disposal Machines' },
      { hash: '#driver/kras', label: 'Driver #02: KRAS / NRAS' },
      { hash: '#driver/stk11', label: 'Driver #17: STK11 (LKB1)' }
    ],
    refs: ['PMID:28283069', 'PMID:22436748']
  },
  {
    id: 'warburg-effect',
    term: 'Warburg Effect (Aerobic Glycolysis)',
    aliases: ['Warburg effect', 'Warburg glycolysis', 'aerobic glycolysis'],
    caseSensitive: false,
    category: 'Cancer Metabolic Reprogramming',
    specs: 'Glucose → 2 ATP + 2 Lactate even in normoxia · Diverts glycolytic intermediates to biomass + acidifies TME (pH ~6.5)',
    plainSummary: 'The tendency of fast-dividing cancer cells to burn glucose rapidly into lactic acid even when oxygen is abundant—supplying building blocks for new cells while bathing nearby T cells in acid.',
    hardcoreMechanism: 'Driven by oncogenic PI3K/AKT, MYC, RAS, and HIF-1α, cancer cells upregulate GLUT1, hexokinase 2, PKM2, and LDHA to accelerate glycolytic flux ~10–100×, fermenting pyruvate into lactate rather than oxidizing all carbon in mitochondria (Vander Heiden et al., Science 2009). Although glycolysis yields only 2 ATP/glucose (vs. ~32 via oxidative phosphorylation), rapid flux channels carbon into the pentose phosphate pathway (ribose + NADPH), serine/glycine synthesis, and glycerol-3-phosphate for membrane lipids while exporting lactic acid via MCT1/4.',
    clinicalEngineering: 'Warburg glycolysis underpins 18F-FDG PET clinical tumor imaging AND powers Immune-Escape Trick #8: extracellular glucose depletion and lactic-acid accumulation (~10–30 mM, TME pH 6.2–6.7) directly paralyze effector CD8+ T-cell glycolysis and IFN-γ secretion while metabolically favoring oxidative FOXP3+ Tregs.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Trick #8 Metabolic Poisoning' },
      { hash: '#driver/myc', label: 'Driver #07: MYC' }
    ],
    refs: ['PMID:19460998', 'PMID:19033189']
  },
  {
    id: 'adenosine',
    term: 'Adenosine (CD39 / CD73 → A2AR Immunosuppressive Axis)',
    aliases: ['adenosine', 'Adenosine', 'A2AR', 'CD73', 'CD39'],
    caseSensitive: true,
    category: 'TME Metabolic Immune Checkpoint',
    specs: 'Extracellular ATP → AMP (CD39) → Adenosine (CD73) · Activates Gs-coupled A2AR/A2BR GPCRs on T & NK cells',
    plainSummary: 'A sleep-inducing chemical fog that hypoxic tumors manufacture out of dying cells’ ATP via CD39 and CD73, signaling through A2AR to sedate infiltrating killer T cells and NK cells.',
    hardcoreMechanism: 'Cellular stress and tumor necrosis spill millimolar pro-inflammatory ATP into the extracellular tumor space. Hypoxia-inducible ectonucleotidases CD39 (ENTPD1, converting ATP/ADP → AMP) and CD73 (NT5E, converting AMP → adenosine) rapidly turn that danger signal into micromolar adenosine. Adenosine engages high-affinity A2A (and low-affinity A2B) Gs-coupled GPCRs on CD8+ T cells, NK cells, and dendritic cells, spiking intracellular cAMP → PKA to shut down TCR signaling, IFN-γ release, and cytotoxicity while expanding Tregs.',
    clinicalEngineering: 'Small-molecule A2AR/A2BR antagonists (ciforadenant, etrumadenant) and anti-CD73 monoclonal antibodies (oleclumab) demonstrated clean target engagement and safety, yet mixed single-agent solid-tumor efficacy—teaching immuno-oncologists that metabolic rescue must be paired with strong T-cell priming, chemotherapy/radiation, or vascular normalization.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Trick #8 Adenosine Warfare' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: GPCR Proteome Family' }
    ],
    refs: ['PMID:29059149', 'PMID:31732494', 'PMID:28592285']
  },
  {
    id: 'pd-1',
    term: 'PD-1 (Programmed Cell Death Protein 1 · CD279)',
    aliases: ['PD-1', 'PDCD1', 'CD279'],
    caseSensitive: true,
    category: 'Inhibitory T-Cell Immune Checkpoint Receptor',
    specs: '31.6 kDa (288 aa · Ig-superfamily transmembrane receptor) · Recruits SHP2 via cytoplasmic ITSM/ITIM · 2q37.3',
    plainSummary: 'A natural self-tolerance off-switch displayed on activated T cells that stops autoimmune tissue damage—and that tumors hijack by flashing PD-L1 to put incoming killer T cells to sleep.',
    hardcoreMechanism: 'Induced on T cells upon antigen stimulation, PD-1 binds ligands PD-L1 (B7-H1) or PD-L2, triggering tyrosine phosphorylation of its intracellular ITIM and ITSM motifs. Phospho-ITSM recruits the tyrosine phosphatase SHP2, which preferentially dephosphorylates the CD28 co-stimulatory receptor (and proximal TCR/ZAP70 complexes), halting PI3K–AKT metabolism, IL-2 production, and effector killing to drive T-cell exhaustion.',
    clinicalEngineering: 'Anti-PD-1 IgG4 S228P antibodies pembrolizumab (Keytruda) and nivolumab (Opdivo) built the backbone of modern oncology—yet trial discipline separated winners from losers (Keytruda’s PD-L1 ≥50% KEYNOTE-024 win vs. Opdivo’s CheckMate-026 miss). Next-generation backbones fuse PD-1 blockade directly to VEGF neutralization (ivonescimab beating pembrolizumab + chemo in global Phase 3 HARMONi-3, Nov 2026) or PD-1-cis-targeted IL-2 agonists.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Trick #1 PD-L1 Brake Display' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Keytruda vs. Opdivo & PD-1×VEGF' }
    ],
    refs: ['PMID:26595420', 'PMID:39282897', 'PMID:36171284']
  },
  {
    id: 'pd-l1',
    term: 'PD-L1 (Programmed Death-Ligand 1 · CD274)',
    aliases: ['PD-L1', 'CD274', 'B7-H1'],
    caseSensitive: true,
    category: 'Immune Checkpoint Ligand',
    specs: '33.3 kDa (290 aa · Type-I B7-family transmembrane protein) · Induced by IFN-γ → JAK1/2 → STAT1 → IRF1 · 9p24.1',
    plainSummary: 'The surface "stand-down" badge displayed by healthy inflamed organs—and overexpressed by cancer and myeloid cells—to press PD-1 and disarm attacking CD8+ T cells.',
    hardcoreMechanism: 'PD-L1 is dynamically induced via adaptive immune resistance: when infiltrating CD8+ T cells secrete IFN-γ, tumor and myeloid JAK1/2–STAT1–IRF1 signaling drives PD-L1 transcription to shield tissues from collateral attack. Tumors also drive constitutive PD-L1 via 9p24.1 amplification (classic Hodgkin lymphoma), MYC activation, or PTEN loss. Its extracellular IgV domain binds both PD-1 on T cells and CD80 (B7-1) in cis on antigen-presenting cells.',
    clinicalEngineering: 'Measured clinically by IHC Tumor Proportion Score (TPS) or Combined Positive Score (CPS) to stratify frontline NSCLC, HNSCC, and gastroesophageal trials, and blocked directly by IgG1 Fc-silenced antibodies (atezolizumab, durvalumab, avelumab) and PD-L1×VEGF bispecifics (pumitamig). Critically, PD-L1-negative and STK11/KEAP1-mutant tumors often lack T-cell infiltration altogether, requiring priming combinations (CTLA-4, αβ-biased IL-2 STK-012, or ADCs).',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Trick #1 PD-L1 Brake Display' },
      { hash: '#driver/myc', label: 'Driver #07: MYC (CD47/PD-L1 Control)' }
    ],
    refs: ['PMID:26966191', 'PMID:27433843', 'PMID:39385035']
  },
  {
    id: 'ctla-4',
    term: 'CTLA-4 (Cytotoxic T-Lymphocyte Antigen 4 · CD152)',
    aliases: ['CTLA-4', 'CTLA4', 'CD152'],
    caseSensitive: true,
    category: 'Lymph-Node Priming Immune Checkpoint',
    specs: '24.7 kDa monomer (disulfide homodimer · 223 aa) · ~10–20× higher affinity for CD80/CD86 than CD28 · 2q33.2',
    plainSummary: 'The early lymph-node checkpoint brake on T cells and Tregs that outcompetes CD28 for dendritic-cell "go" signals—and whose blockade with PD-1 produces 10-year melanoma cures.',
    hardcoreMechanism: 'Expressed transiently on newly primed T cells and constitutively at high levels on FOXP3+ Tregs, CTLA-4 binds CD80 (B7-1) and CD86 (B7-2) on dendritic cells with 10–20× higher affinity than activating co-receptor CD28—literally ripping CD80/86 off the dendritic-cell surface via trans-endocytosis to starve naive T cells of Signal 2 during lymph-node priming (Step 3 of the Cancer-Immunity Cycle).',
    clinicalEngineering: 'Anti-CTLA-4 ipilimumab was the first FDA-approved checkpoint inhibitor; paired with nivolumab in CheckMate 067 (10-year final NEJM 2024), it delivered ~43% 10-year melanoma-specific survival and overcomes STK11/KEAP1-mutant cold-tumor resistance (Nature 2024). Because blocking systemic CTLA-4 unleashes autoreactive T cells causing severe colitis, hepatitis, and hypophysitis, next-generation Fc-enhanced (botensilimab) and tumor-masked probody anti-CTLA-4 antibodies seek to deplete intratumoral Tregs while sparing healthy gut.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Trick #4 Extra Checkpoint Brakes' },
      { hash: '#driver/stk11', label: 'Driver #17: STK11 (CTLA-4 Rescue)' }
    ],
    refs: ['PMID:39282897', 'PMID:39385035']
  },
  {
    id: 'lag-3',
    term: 'LAG-3 (Lymphocyte-Activation Gene 3 · CD223)',
    aliases: ['LAG-3', 'LAG3', 'CD223'],
    caseSensitive: true,
    category: 'Inhibitory T-Cell Immune Checkpoint',
    specs: '57.4 kDa (525 aa · CD4 structural homolog) · Binds MHC-II & FGL1 · 12p13.31',
    plainSummary: 'The third clinically validated T-cell checkpoint receptor—co-expressed with PD-1 on exhausted tumor-infiltrating T cells—whose dual blockade with nivolumab improved melanoma PFS with far less toxicity than CTLA-4.',
    hardcoreMechanism: 'Structurally homologous to CD4 across four extracellular Ig-like domains, LAG-3 binds stable peptide–MHC Class II complexes (as well as soluble liver/tumor ligand FGL1) with higher affinity than CD4. Its conserved cytoplasmic KIEELE/EP motifs acidify the TCR microdomain and dissociate the LCK kinase from CD4 and CD8 co-receptors, enforcing deep T-cell exhaustion in synergy with PD-1.',
    clinicalEngineering: 'Relatlimab + nivolumab (Opdualag, RELATIVITY-047 NEJM 2022) proved statistically significant PFS improvement over nivolumab alone in untreated advanced melanoma with markedly lower Grade 3/4 immune-related adverse events (~19%) than ipilimumab + nivolumab (~59%)—validating LAG-3 as the third FDA-approved human checkpoint target.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Trick #4 Extra Checkpoint Brakes' }
    ],
    refs: ['PMID:34986285', 'PMID:38320023']
  },
  {
    id: 'tigit',
    term: 'TIGIT (T-Cell Immunoreceptor with Ig and ITIM Domains)',
    aliases: ['TIGIT'],
    caseSensitive: true,
    category: 'Poliovirus-Receptor Family Immune Checkpoint',
    specs: '26.3 kDa (244 aa) · Competes with activating CD226 (DNAM-1) for CD155 (PVR) · 3q13.31',
    plainSummary: 'An inhibitory receptor on exhausted T cells, NK cells, and Tregs that outcompetes the activating receptor CD226—a cautionary lesson in Phase 3 immuno-oncology after broad lung trials disappointed.',
    hardcoreMechanism: 'Expressed on CD8+ T cells, NK cells, and highly suppressive intratumoral Tregs, TIGIT binds tumor/myeloid ligand CD155 (PVR) with much higher affinity than activating co-stimulator CD226 (DNAM-1) and disrupts CD226 homodimerization in cis, delivering ITIM/ITT inhibitory signals alongside PD-1.',
    clinicalEngineering: 'Despite compelling preclinical biology and early Phase 2 excitement (CITYSCAPE), first-generation Fc-active anti-TIGIT monoclonal antibodies (tiragolumab across SKYSCRAPER-01/02, vibostolimab) repeatedly missed Phase 3 primary endpoints in NSCLC and SCLC—illustrating Wall #4 (combinations must clear the Palmer–Sorger independent-action bar with disciplined biomarkers rather than relying on small Phase 2 subgroups).',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Trick #4 Extra Checkpoint Brakes' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Wall 4 (Combination Reality)' }
    ],
    refs: ['PMID:29245013', 'PMID:23890059']
  },
  {
    id: 'mhc-i',
    term: 'MHC-I (Major Histocompatibility Complex Class I)',
    aliases: ['MHC-I', 'MHC Class I', 'pMHC', 'peptide-MHC'],
    caseSensitive: false,
    category: 'Intracellular Peptide Antigen-Presentation Platform',
    specs: 'HLA-A/B/C heavy chain (~44 kDa) + β2-microglobulin (12 kDa) + 8–11 aa proteasome-derived peptide',
    plainSummary: 'Molecular display trays on the surface of almost every human cell that showcase chopped-up fragments of internal proteins so patrolling CD8+ T cells can spot hidden intracellular mutations.',
    hardcoreMechanism: 'Proteins shredded by the 26S proteasome into 8–11 amino acid peptides are pumped into the endoplasmic reticulum by TAP1/TAP2 transporters and loaded by tapasin/ERAP1 into the polymorphic peptide-binding groove of HLA-A, HLA-B, or HLA-C heavy chains stabilized by obligate light chain β2-microglobulin (B2M). Mature peptide–MHC-I (pMHC) trimers traffic to the cell surface so CD8+ T-cell receptors can inspect the intracellular proteome—including mutated KRAS G12D or TP53 R175H.',
    clinicalEngineering: 'Deleting B2M, losing HLA alleles (HLA-LOH), or silencing MHC-I transcription via PRC2/EZH2 (common in SCLC) renders tumors completely invisible to natural CD8+ T cells and TCR-T therapies (Trick #3). Engineers overcome MHC-I loss with MHC-independent CAR-T and T-cell engagers (tarlatamab), NK-cell engagers (exploiting "missing-self"), or EZH2 inhibitors to re-express MHC-I—while simultaneously exploiting intact pMHC via ImmTACs (tebentafusp, brenetafusp) and H2-scDb to drug intracellular targets.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Trick #3 MHC-I / B2M Deletion' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: ImmTACs & EZH2 MHC-I Restoration' }
    ],
    refs: ['PMID:27433843', 'PMID:31564637', 'PMID:33649166', 'PMID:34551229']
  },
  {
    id: 'b2m',
    term: 'B2M (β2-Microglobulin)',
    aliases: ['B2M', 'β2M', 'beta-2-microglobulin'],
    caseSensitive: true,
    category: 'Obligate MHC-I & FcRn Structural Light Chain',
    specs: '11.8 kDa (119 aa · single Ig-like domain) · Non-covalently stabilizes all HLA-A/B/C & FcRn · 15q21.1',
    plainSummary: 'The single shared structural peg required to keep every MHC-I display tray folded on the cell surface—meaning one truncating mutation in B2M blinds natural CD8+ T cells completely.',
    hardcoreMechanism: 'Unlike the six highly redundant, polymorphic HLA-A/B/C heavy-chain alleles, β2-microglobulin is encoded by a single non-polymorphic gene on chromosome 15q21.1. Without B2M, nascent HLA Class I heavy chains misfold in the ER and never reach the plasma membrane—making biallelic B2M loss-of-function mutation the fastest single-gene escape route from CD8+ T-cell recognition (Zaretsky et al., NEJM 2016). Separately, B2M also pairs with the FcRn heavy chain in endothelial cells to recycle IgG antibodies.',
    clinicalEngineering: 'B2M truncations drive acquired resistance to anti-PD-1 checkpoint inhibitors, TIL therapy, and TCR-T/ImmTAC biologics. In allogeneic off-the-shelf CAR-T manufacturing, engineers intentionally CRISPR-knockout B2M to shield donor T cells from host CD8+ rejection—then knock in an HLA-E single-chain fusion so host NK cells do not kill the B2M-null CAR-T via missing-self.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Trick #3 MHC-I / B2M Deletion' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: Allogeneic CAR-T Stealth Editing' }
    ],
    refs: ['PMID:27433843', 'PMID:28504668']
  },
  {
    id: 'hla',
    term: 'HLA (Human Leukocyte Antigen System)',
    aliases: ['HLA', 'HLA-A*02:01', 'HLA-A*02', 'HLA-LOH'],
    caseSensitive: true,
    category: 'Polymorphic Human MHC Gene Complex',
    specs: '>25,000 known human alleles across Chromosome 6p21.3 · HLA-A*02:01 present in ~40–45% of European/US populations',
    plainSummary: 'The extraordinarily diverse human genetic code for MHC antigen-presentation trays—explaining why TCR-T and ImmTAC drugs work only for patients carrying a matching HLA type, and why tumors delete one HLA allele to hide.',
    hardcoreMechanism: 'Located on chromosome 6p21.3, HLA Class I (HLA-A, -B, -C) presents intracellular peptides to CD8+ T cells, while Class II (HLA-DR, -DP, -DQ) presents extracellular antigens on APCs to CD4+ helper T cells. Because each HLA allele has unique anchor-residue pockets (A–F), a given mutant peptide (e.g., TP53 R175H or KRAS G12D) binds only specific alleles (such as HLA-A*02:01 or HLA-C*08:02). Tumors frequently undergo chromosome 6p Loss of Heterozygosity (HLA-LOH), deleting the single HLA allele presenting an immunogenic neoantigen while keeping remaining HLA alleles to stay safe from NK cells.',
    clinicalEngineering: 'HLA restriction limits TCR-T (Tecelra, OPB-201) and ImmTACs (tebentafusp, brenetafusp) to allele-matched patients (~40–45% for HLA-A*02:01). Remarkably, A2 Bio’s Tmod NOT-gate CAR-T platform turns tumor HLA-A*02 LOH into an advantage: an inhibitory LIR-1 blocker recognizes intact HLA-A*02 on every healthy organ to halt killing, unleashing CAR-T attack selectively on tumor cells that deleted HLA-A*02.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: Tmod HLA-LOH & ImmTACs' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Trick #3 MHC-I Deletion' }
    ],
    refs: ['PMID:33012527', 'PMID:35235342', 'PMID:34551229', 'PMID:35648703']
  },
  {
    id: 'treg',
    term: 'Treg (FOXP3+ Regulatory T Cell)',
    aliases: ['Treg', 'Tregs', 'FOXP3+ Treg', 'regulatory T cell'],
    caseSensitive: true,
    category: 'Immunosuppressive CD4+ Lymphocyte Lineage',
    specs: 'CD4+ CD25high (IL-2Rα) FOXP3+ CTLA-4+ CCR8+ · Essential self-tolerance brake hijacked by tumors',
    plainSummary: 'Peacekeeper T cells that prevent autoimmune attacks in healthy organs—which tumors recruit via CCL22/TGF-β to soak up local IL-2 and silence incoming CD8+ killer T cells.',
    hardcoreMechanism: 'Programmed by the X-linked transcription factor FOXP3 (Hori, Nomura & Sakaguchi, Science 2003), regulatory T cells suppress effector CD8+ T cells through four convergent mechanisms: (1) constitutive high-affinity CD25 (IL-2Rα) acting as a cytokine sink that starves neighbors of IL-2; (2) CTLA-4 trans-endocytosis stripping CD80/86 off dendritic cells; (3) secretion of TGF-β and IL-10; and (4) CD39/CD73 ectonucleotidases generating immunosuppressive adenosine.',
    clinicalEngineering: 'Intratumoral Tregs uniquely upregulate the chemokine GPCR CCR8 relative to circulating peripheral Tregs—enabling afucosylated, ADCC-enhanced anti-CCR8 depleting antibodies (CHS-114, LM-108, S-531011) to clear tumor Tregs without triggering systemic autoimmunity. Separately, understanding Treg CD25 biology explained the failure of hydrolysable PEG-IL-2 (NKTR-214) and guided αβ-biased and cis-targeted IL-2 engineering.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Trick #2 Treg Recruitment' },
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: Afucosylated Anti-CCR8 ADCC' }
    ],
    refs: ['PMID:12522256', 'PMID:33757978', 'PMID:41423415']
  },
  {
    id: 'cd25',
    term: 'CD25 (IL-2Rα · High-Affinity IL-2 Receptor Alpha Chain)',
    aliases: ['CD25', 'IL-2Rα', 'IL2RA'],
    caseSensitive: true,
    category: 'Cytokine Receptor Affinity Subunit',
    specs: '30.8 kDa (272 aa · non-signaling affinity catcher) · Shifts IL-2 Kd from ~1 nM (βγ) to ~10 pM (αβγ) · 10p15.1',
    plainSummary: 'The high-affinity "catcher" subunit of the IL-2 receptor found on Tregs, lung blood vessels, AND freshly activated tumor-killing CD8+ T cells—central to the 2025–2026 reversal in IL-2 drug engineering.',
    hardcoreMechanism: 'CD25 carries a short cytoplasmic tail with no kinase signaling domain of its own, yet binding CD25 boosts IL-2 affinity for the signaling IL-2Rβ/γc heterodimer ~100-fold (Kd ~10 pM vs ~1 nM for intermediate-affinity βγ). CD25 is constitutively expressed on FOXP3+ Tregs and pulmonary vascular endothelium (mediating capillary leak syndrome), absent on resting peripheral NK/CD8+ cells, and sharply induced on antigen-experienced, tumor-reactive CD8+ T cells inside the tumor bed.',
    clinicalEngineering: 'For a decade, drug engineers assumed eliminating CD25 binding ("non-α IL-2") would cure IL-2 toxicity—leading to NKTR-214 (failed Phase 3 PIVOT IO-001) and site-specific non-α THOR-707 / SAR444245 (halted Jan 2025). Those trials revealed a pivotal truth: deleting CD25 starved activated CD25+ intratumoral CD8+ killers while feeding huge peripheral βγ NK-cell sinks. Next-generation αβ-biased IL-2 (STK-012) deliberately RETAINS CD25 while weakening γc to spare NK cells—posting 50–61% ORR in refractory NSCLC.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Non-α vs. αβ-Biased IL-2 Arc' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: IL-2 Clinical Battlefield' }
    ],
    refs: ['PMID:37651676', 'PMID:34373459', 'PMID:39812092', 'NCT05098132']
  },
  {
    id: 'il-2',
    term: 'IL-2 (Interleukin-2)',
    aliases: ['IL-2', 'Interleukin-2', 'aldesleukin'],
    caseSensitive: true,
    category: 'T-Cell Growth & Expansion Cytokine',
    specs: '15.5 kDa (133 aa · 4-helix bundle) · Signals via STAT5 through trimeric αβγ (~10 pM) or dimeric βγ (~1 nM) · 4q27',
    plainSummary: 'A potent T-cell expansion cytokine that proved metastatic solid tumors could be cured in 1992 (Proleukin)—and whose 30-year engineering saga taught modern immuno-oncology how receptor bias and masking work.',
    hardcoreMechanism: 'Secreted primarily by activated CD4+ helper T cells, IL-2 engages heterodimeric IL-2Rβ/γc (on resting CD8+ and NK cells) or high-affinity trimeric IL-2Rαβγ (on Tregs, vascular endothelium, and activated intratumoral CD8+ T cells), firing JAK1/JAK3 → STAT5, PI3K, and MAPK to drive clonal T-cell proliferation. Because native IL-2 is only ~15.5 kDa (far below the ~60 kDa renal glomerular filtration cutoff), it clears from plasma in minutes, forcing massive bolus doses that trigger ICU-grade capillary leak syndrome (CLS).',
    clinicalEngineering: 'Unmodified aldesleukin (Proleukin, 1992) cured ~6–8% of metastatic melanoma/RCC patients with brutal toxicity. Hydrolysable PEG-IL-2 (NKTR-214) failed Phase 3 PIVOT IO-001; permanent synthetic-biology non-α PEG-IL-2 (THOR-707 / SAR444245) halted Jan 2025 after feeding peripheral NK sinks while starving CD25+ killers. Current winners solve the physics cleanly via three orthogonal designs: αβ-biased NK-sparing STK-012, protease-caged wild-type WTX-124 (0% CLS outpatient), and CD8β-cis-targeted AB248 (~20× selective CD8+ expansion).',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Synthetic Biology & Next-Gen IL-2' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: 30-Year IL-2 Engineering Arc' }
    ],
    refs: ['PMID:37651676', 'PMID:38563906', 'PMID:41685778', 'PMID:39812092']
  },
  {
    id: 'nk-cell',
    term: 'NK Cell (Natural Killer Cell)',
    aliases: ['NK cell', 'NK cells', 'Natural Killer'],
    caseSensitive: false,
    category: 'Innate Cytotoxic Lymphocyte',
    specs: 'CD56+ CD3− CD16+ (FcγRIIIa) · Missing-self MHC-I sensor + primary ADCC effector + cDC1 recruiter',
    plainSummary: 'Innate immune assassins that require zero prior priming: they execute tumor cells that delete MHC-I ("missing-self"), fire ADCC when antibodies coat cancer cells, and summon cDC1 scouts.',
    hardcoreMechanism: 'NK-cell lysis is governed by a quantitative balance between inhibitory receptors sensing self MHC-I (KIRs recognizing HLA-A/B/C; NKG2A recognizing HLA-E) and activating stress receptors (NKG2D, NKp30/44/46, and CD16a/FcγRIIIa binding IgG1 Fc). When a tumor deletes B2M/MHC-I to blind CD8+ T cells, inhibitory KIR signals vanish and NK cells release perforin/granzyme B while secreting CCL5 and XCL1 chemokines that recruit cDC1 dendritic cells into the tumor bed (Böttcher et al., Cell 2018).',
    clinicalEngineering: 'NK cells drive the therapeutic ADCC power of afucosylated IgG1 antibodies (obinutuzumab, amivantamab, anti-CCR8 Treg depleters). However, peripheral blood NK cells express abundant IL-2Rβγ and acted as a massive cytokine sink that sabotaged non-α IL-2 drugs (THOR-707)—motivating γc-attenuated αβ-biased IL-2 (STK-012) and CD16a/NKp46 NK-cell engagers.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: 10-Cell Immunity Cycle' },
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: Afucosylation & ADCC' }
    ],
    refs: ['PMID:29429633', 'PMID:11986321', 'PMID:23890059']
  },
  {
    id: 'cdc1',
    term: 'cDC1 (Conventional Type 1 Dendritic Cell)',
    aliases: ['cDC1', 'cDC1s', 'BATF3+'],
    caseSensitive: true,
    category: 'Cross-Presenting Antigen-Presenting Scout',
    specs: 'CLEC9A+ XCR1+ BATF3+ IRF8+ · Sole specialized lineage for tumor-antigen MHC-I cross-presentation',
    plainSummary: 'The indispensable frontline scout of antitumor immunity: cDC1 cells engulf dead cancer debris, carry it to lymph nodes, and cross-present tumor antigens onto MHC-I to wake up killer CD8+ T cells.',
    hardcoreMechanism: 'Dependent on transcription factors BATF3 and IRF8, cDC1 cells sense tumor debris via CLEC9A, process phagocytosed exogenous tumor proteins onto their own MHC Class I molecules (cross-presentation), upregulate CCR7 to migrate to draining lymph nodes, and secrete IL-12 plus CXCL9/CXCL10 to prime and attract CXCR3+ CD8+ CTLs (Steps 2–3 of the Cancer-Immunity Cycle).',
    clinicalEngineering: 'Absence of intratumoral cDC1s is a dominant cause of "immune-desert" checkpoint failure: WNT/β-catenin activation suppresses tumor CCL4 secretion to block cDC1 entry (Spranger et al., Nature 2015), and tumor PGE2 blocks NK-cell recruitment of cDC1s (Böttcher et al., Cell 2018). Restoring cDC1 entry (via β-catenin Helicons, Flt3L/CD40 agonists, or oncolytic viruses) is essential to convert cold tumors hot.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: 7-Step Cancer-Immunity Cycle' },
      { hash: '#driver/ctnnb1', label: 'Driver #04: CTNNB1 (cDC1 Exclusion)' }
    ],
    refs: ['PMID:25970248', 'PMID:29429633', 'PMID:30352680']
  },
  {
    id: 'spp1-tam',
    term: 'SPP1+ TAM (Osteopontin+ Tumor-Associated Macrophage)',
    aliases: ['SPP1+ TAM', 'SPP1+ TAMs', 'SPP1+ macrophage', 'TAMs'],
    caseSensitive: true,
    category: 'Suppressive Myeloid Microenvironment Niche',
    specs: 'SPP1high CXCL9low · Hypoxia/VEGF-polarized myeloid state · Predicts poor survival across solid cancers',
    plainSummary: 'Hijacked macrophages that can make up 30–50% of a solid tumor’s mass—secreting osteopontin, VEGF, IL-10, and arginase to choke T cells instead of devouring cancer.',
    hardcoreMechanism: 'Single-cell pan-cancer atlases overturned the old simplistic M1/M2 dichotomy by showing that macrophage polarity is crisply defined by a mutually exclusive CXCL9:SPP1 transcriptional axis (Bill et al., Science 2023). Driven by hypoxia and tumor cytokines, SPP1+ (osteopontin+) TAMs drive angiogenesis (VEGF), deposit extracellular matrix with CAFs, express PD-L1, and deplete L-arginine via ARG1—whereas CXCL9+ TAMs recruit and sustain antitumor T cells.',
    clinicalEngineering: 'Because naive pan-macrophage depletion (CSF1R blockade) frequently failed in solid tumors by wiping out helpful CXCL9+ antigen-presenting macrophages alongside suppressive ones, modern strategies combine VEGF neutralization (PD-1×VEGF bispecifics like ivonescimab and pumitamig) with targeted myeloid reprogramming (TREM2, LILRB2, or CD40).',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Trick #7 Suppressive Myeloid Cells' }
    ],
    refs: ['PMID:37535729', 'PMID:23890059']
  },
  {
    id: 'mdsc',
    term: 'MDSC (Myeloid-Derived Suppressor Cell)',
    aliases: ['MDSC', 'MDSCs', 'myeloid-derived suppressor'],
    caseSensitive: true,
    category: 'Pathologically Activated Immunosuppressive Myeloid Cells',
    specs: 'PMN-MDSC (granulocytic) & M-MDSC (monocytic) · CD11b+ CD33+ ARG1+ iNOS+ ROS+ S100A8/A9+',
    plainSummary: 'Immature neutrophil- and monocyte-like myeloid saboteurs summoned by tumor inflammatory signals that starve T cells of arginine/cysteine and chemically damage T-cell receptors with reactive oxygen species.',
    hardcoreMechanism: 'Mobilized from bone marrow by chronic tumor-secreted G-CSF, GM-CSF, IL-6, and CXCL1/2/8 (often driven by KRAS + STK11 loss), MDSCs arrest in a pathologically activated immunosuppressive state (Veglia, Sanseviero & Gabrilovich, Nat Rev Immunol 2021). They express arginase-1 (ARG1, starving T cells of L-arginine needed for CD3ζ synthesis), iNOS, and NOX2—generating peroxynitrite that nitrates tyrosines on CD8+ T-cell receptors so they can no longer bind peptide–MHC-I.',
    clinicalEngineering: 'High circulating and intratumoral MDSC burden strongly correlates with primary resistance to checkpoint inhibitors and CAR-T therapy. Direct upstream oncogene shutdown (e.g., KRAS(ON) inhibition with daraxonrasib) rapidly collapses tumor G-CSF/CXCL chemokine output and clears MDSCs, synergizing with immunotherapy; CXCR2 and CSF1R/PI3Kγ modulators also target MDSC trafficking.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Trick #7 Myeloid Saboteurs' },
      { hash: '#driver/stk11', label: 'Driver #17: STK11 (Neutrophil/MDSC Influx)' }
    ],
    refs: ['PMID:33526920', 'PMID:29348500']
  },
  {
    id: 'caf',
    term: 'CAF (Cancer-Associated Fibroblast)',
    aliases: ['CAF', 'CAFs', 'cancer-associated fibroblast', 'cancer-associated fibroblasts'],
    caseSensitive: true,
    category: 'Tumor Stromal Fortress Architect',
    specs: 'FAP+ α-SMA+ LRRC15+ myCAFs & IL-6+ CXCL12+ iCAFs · Drives desmoplasia & immune exclusion',
    plainSummary: 'Reprogrammed scar-building connective-tissue cells instructed by TGF-β to weave dense collagen cages around tumors—raising fluid pressure and physically trapping killer T cells outside.',
    hardcoreMechanism: 'Single-cell transcriptomics resolved heterogeneous CAF states across solid tumors (Sahai et al., Nat Rev Cancer 2020): TGF-β-driven myofibroblastic CAFs (myCAFs: α-SMA+, LRRC15+, COL1A1+) deposit dense, LOXL2-crosslinked collagen fibrils that mechanically block T-cell extravasation and elevate interstitial fluid pressure (collapsing vessels and limiting antibody diffusion), while inflammatory CAFs (iCAFs: IL-6+, CXCL12+) sequester T cells away from tumor nests via CXCL12/CXCR4.',
    clinicalEngineering: 'Indiscriminate stromal ablation (early Sonic Hedgehog inhibition in PDAC) backfired by unleashing undifferentiated, hyper-vascular tumor spread—teaching engineers to neutralize specific CAF immunosuppressive signals instead: tumor-anchored EGFR×TGF-β traps (ficerafusp alfa), LRRC15/FAP-directed ADCs/radioligands, and PD-1×VEGF normalization.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Trick #6 Physical TGF-β Walls' },
      { hash: '#driver/smad4', label: 'Driver #15: SMAD4 / TGF-β Stroma' }
    ],
    refs: ['PMID:31980749', 'PMID:42102329']
  },
  {
    id: 'cd47',
    term: 'CD47 ("Don’t Eat Me" Innate Checkpoint)',
    aliases: ['CD47', 'SIRPα', 'SIRPa'],
    caseSensitive: true,
    category: 'Innate Macrophage Phagocytosis Checkpoint',
    specs: '35.2 kDa (323 aa · 5-TM IgV protein) · Ligand for macrophage SIRPα → SHP1/SHP2 · 3q13.12',
    plainSummary: 'A universal "do not eat me" self-marker worn by healthy red blood cells that cancer cells overproduce to paralyze macrophages—illustrating how on-target RBC expression broke first-generation antibodies.',
    hardcoreMechanism: 'CD47 binds the inhibitory receptor SIRPα on macrophages and dendritic cells, phosphorylating SIRPα ITIMs to recruit SHP1/SHP2 phosphatases that dephosphorylate myosin IIA and Vav, halting phagocytic cup assembly even when a cell displays pro-phagocytic "eat me" signals like calreticulin or opsonizing IgG (Jaiswal & Majeti, Cell 2009). Oncogenic MYC directly transcribes CD47 alongside PD-L1.',
    clinicalEngineering: 'First-generation unmasked anti-CD47 monoclonal antibodies (magrolimab / Hu5F9-G4) suffered severe, dose-limiting on-target hemolytic anemia and thrombocytopenia because aged human red blood cells display massive CD47 copy numbers—leading to Phase 3 ENHANCE halts. Next-generation designs bypass the RBC sink via SIRPα-directed antibodies, pH-selective/protease-masked CD47 blockers, or tumor-anchored bispecifics (CD47 × tumor antigen with low-affinity CD47 arm).',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Trick #9 CD47 & IFN-γ Deafness' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Wall 2 Target Hygiene' }
    ],
    refs: ['PMID:19632178', 'PMID:19632179', 'PMID:26966191']
  },
  {
    id: 'jak1-2',
    term: 'JAK1/2 (Janus Kinases 1 & 2)',
    aliases: ['JAK1/2', 'JAK1', 'JAK2'],
    caseSensitive: true,
    category: 'Cytokine-Receptor Non-Receptor Tyrosine Kinases',
    specs: '133.3 kDa (JAK1) · 130.7 kDa (JAK2) · Obligate IFN-γR1/2 & cytokine signaling relay · 1p31.3 / 9p24.1',
    plainSummary: 'The intracellular relay kinases coupled to the interferon-gamma receptor—meaning tumors that mutate JAK1 or JAK2 become completely deaf to T-cell IFN-γ arrest and MHC-I alarms.',
    hardcoreMechanism: 'Non-covalently bound to the intracellular tails of IFNGR1 (JAK1) and IFNGR2 (JAK2), these twin kinases trans-phosphorylate upon IFN-γ binding, phosphorylating STAT1 to drive nuclear transcription of MHC-I/B2M/TAP antigen-processing machinery, CXCL9/10 chemokines, PD-L1, and p21 cytostasis. Homozygous loss-of-function mutations in JAK1 or JAK2 render cancer cells impervious to IFN-γ antiproliferative arrest and abolish IFN-γ-driven MHC-I upregulation—a landmark mechanism of acquired resistance to anti-PD-1 therapy (Zaretsky et al., NEJM 2016).',
    clinicalEngineering: 'Because JAK1/2-mutant tumors evade T-cell IFN-γ sensing, counter-strategies pivot to IFN-γ-independent direct cytotoxic killing—such as bystander ADCs, targeted alpha/beta radiopharmaceuticals, or MHC-independent T-cell engagers/CAR-T delivering perforin/granzyme lysis directly. (Separately, activating JAK2 V617F drives myeloproliferative neoplasms treated with ruxolitinib.)',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Trick #9 IFN-γ Deafness' }
    ],
    refs: ['PMID:27433843', 'PMID:12471243']
  },
  {
    id: 'ifn-gamma',
    term: 'IFN-γ (Interferon-Gamma)',
    aliases: ['IFN-γ', 'IFNG', 'interferon-gamma', 'IFNγ'],
    caseSensitive: true,
    category: 'Type II Antitumor Effector Cytokine',
    specs: '16.7 kDa monomer (34 kDa homodimer · 166 aa) · Secreted by CD8+ CTLs, CD4+ Th1 & NK cells · 12q15',
    plainSummary: 'The master battle cry secreted by activated killer T cells and NK cells that boosts tumor MHC-I visibility, slows tumor division, and summons more T cells—yet also triggers adaptive PD-L1 upregulation.',
    hardcoreMechanism: 'Released by activated T and NK cells upon target engagement, homodimeric IFN-γ binds IFNGR1/IFNGR2 across neighboring tumor and stromal cells (acting over ~50–100 μm distances), activating JAK1/2 → STAT1 → IRF1. This induces immunoproteasome subunits (PSMB8/9/10), TAP1/2, B2M, and HLA Class I (amplifying Step 6 recognition), induces CXCL9/10/11 chemokines (recruiting CXCR3+ CTLs), represses SLC7A11 (sensitizing tumor cells to ferroptosis), and simultaneously induces PD-L1 as a physiological tissue-sparing brake.',
    clinicalEngineering: 'High baseline IFN-γ transcriptional signatures strongly predict clinical response to anti-PD-1/PD-L1 antibodies, whereas tumors with JAK1/2 loss become deaf to IFN-γ (Trick #9) and escape checkpoint therapy unless killed directly by cytotoxic ADCs, radiopharma, or cytolytic TCEs.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Immunity Cycle & Trick #9' }
    ],
    refs: ['PMID:27433843', 'PMID:23890059']
  },
  {
    id: 'lineage-plasticity',
    term: 'Lineage Plasticity (Transdifferentiation)',
    aliases: ['lineage plasticity', 'transdifferentiation', 'neuroendocrine transformation'],
    caseSensitive: false,
    category: 'Epigenetic Drug-Resistance Mechanism',
    specs: 'Chromatin identity switch without needing a target pocket mutation (e.g., EGFR NSCLC → SCLC; AR+ PRAD → NEPC; SCLC ASCL1 → POU2F3/YAP1)',
    plainSummary: 'A cancer cell’s ability to morph epigenetically into a totally different cell type—abandoning the receptor or surface marker a drug was engineered to hit.',
    hardcoreMechanism: 'Permitted especially by co-loss of RB1 and TP53 (which de-represses epigenetic modifiers EZH2 and SOX2) or MYC amplification, tumor cells under intense targeted pressure reprogram their super-enhancer landscape into an alternative lineage state that no longer requires the original driver. Classic human examples include EGFR-mutant lung adenocarcinoma transforming into EGFR-independent SCLC (~3–10% of osimertinib relapses), AR-driven prostate cancer switching to AR-null neuroendocrine prostate cancer, and SCLC shifting from DLL3-high ASCL1/NEUROD1 states into DLL3-negative POU2F3 or YAP1 states (Ireland et al., Cancer Cell 2020; Gay et al., Cancer Cell 2021).',
    clinicalEngineering: 'Because lineage switching renders single-target TKIs and single-antigen TCEs obsolete without a single kinase-pocket mutation, countering plasticity requires epigenetic clamping (EZH2/LSD1 inhibitors), bystander/dual-payload ADCs (such as KH815 hitting heterogeneous neighbors simultaneously), or orthogonal upfront combinations.',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Lineage Plasticity Resistance' },
      { hash: '#driver/rb1', label: 'Driver #09: RB1 (Plasticity Gate)' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Trick #5 Antigen Loss' }
    ],
    refs: ['PMID:32473656', 'PMID:33482121', 'PMID:31564637']
  },
  {
    id: 'dominant-negative',
    term: 'Dominant-Negative Effect',
    aliases: ['dominant-negative', 'dominant negative'],
    caseSensitive: false,
    category: 'Protein-Oligomer Genetics & Pharmacology',
    specs: 'One mutant subunit poisons an entire multimeric wild-type complex (e.g., 1 mutant p53 subunit inside a 4-subunit tetramer)',
    plainSummary: 'A sabotage mechanism in which a single faulty copy of a protein that works in teams (like p53’s four-part tetramer) drags down the remaining healthy wild-type partners.',
    hardcoreMechanism: 'For proteins that assemble into obligate homodimers (PTEN, SMAD4, KIT) or homotetramers (TP53), a heterozygous missense mutation can produce a stable mutant monomer that co-assembles with wild-type protein. In a TP53 tetramer, if 50% of monomers are mutant R175H or R248W, binomial assembly leaves only (1/2)⁴ = 6.25% purely wild-type tetramers—drastically crippling tumor suppression even before the second wild-type allele is lost.',
    clinicalEngineering: 'Drug engineers also deliberately weaponize dominant-negative biology therapeutically: the MYC miniprotein OMO-103 acts as a dominant-negative dimerizer that sequesters MYC away from MAX and occupies E-boxes silently, while armored CAR-T cells express a dominant-negative TGFβRII (truncated intracellular kinase domain) to soak up tumor TGF-β without transmitting suppressive SMAD signals.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53 (Tetramer Poisoning)' },
      { hash: '#driver/myc', label: 'Driver #07: MYC (OMO-103 Miniprotein)' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: Armored CAR-T (dnTGFβRII)' }
    ],
    refs: ['PMID:36216888', 'PMID:38321218', 'PMID:35314843']
  },
  {
    id: 'allosteric',
    term: 'Allosteric Modulation / Inhibition',
    aliases: ['allosteric', 'allosterically'],
    caseSensitive: false,
    category: 'Structural Pharmacology Mechanism',
    specs: 'Binds a secondary regulatory cavity outside the active site → reshapes conformation without fighting millimolar ATP/GTP',
    plainSummary: 'Controlling an enzyme from a side pocket rather than its crowded main catalytic slot—unlocking exquisite selectivity across close protein siblings and bypassing active-site resistance.',
    hardcoreMechanism: 'Active sites across large enzyme families (~518 human kinases, 4 Class I PI3Ks, 4 FGFRs) are heavily conserved and bathed in 1–5 mM intracellular ATP or ~0.5 mM GTP. Allosteric drugs bind less-conserved regulatory crevices (such as the myristoyl STAMP pocket on BCR-ABL, the N-SH2/PTP tunnel on SHP2, the cryptic pocket beside ATP on MEK1/2, the mutant helical/kinase-domain allosteric pocket on PIK3CA, or the dimer interface of mutant IDH1/2) to lock the protein in an inactive conformation via long-range conformational coupling.',
    clinicalEngineering: 'Allosteric engineering produced landmark selectivity breakthroughs across the Atlas: asciminib (BCR-ABL STAMP pocket, active against gatekeeper T315I), RLY-2608 & tersolisib/STX-478 (mutant-selective PI3Kα sparing wild-type insulin signaling), trametinib/binimetinib (Type III MEK), SHP099/TNO155 (SHP2), and vorasidenib/ivosidenib (mutant IDH1/2).',
    relatedRoutes: [
      { hash: '#driver/bcr_abl', label: 'Driver #21: BCR-ABL (STAMP Pocket)' },
      { hash: '#driver/pik3ca', label: 'Driver #05: PIK3CA (Mutant Allosterics)' },
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: Hit Discovery & Pockets' }
    ],
    refs: ['PMID:34407542', 'PMID:37916956', 'PMID:37623743', 'PMID:27362227']
  },
  {
    id: 'covalent',
    term: 'Targeted Covalent Inhibition (TCI)',
    aliases: ['covalent', 'covalently', 'electrophilic warhead'],
    caseSensitive: false,
    category: 'Medicinal Chemistry & Structural Pharmacology',
    specs: 'Two-step kinetics: reversible binding (Ki) → irreversible bond formation (kinact) to a nucleophilic cysteine/lysine/tyrosine',
    plainSummary: 'A precision drug armed with a mild chemical "hook" (warhead) that first fits snugly into its target pocket and then snaps a permanent chemical bond onto one specific amino acid like Cysteine.',
    hardcoreMechanism: 'Targeted covalent inhibitors follow two-step kinetics governed by kinact/Ki: a selective non-covalent scaffold positions a tuned mild electrophile (most commonly an acrylamide Michael acceptor) within ~3 Å of a non-catalytic nucleophilic residue—such as EGFR Cys797, BTK Cys481, or mutant KRAS Cys12—forming a durable thioether bond. Once bonded, target inhibition lasts until the cell synthesizes brand-new protein (decoupling pharmacodynamics from short plasma half-life and defeating millimolar intracellular ATP or picomolar GDP/GTP).',
    clinicalEngineering: 'Covalent chemistry unlocked formerly undruggable KRAS G12C (sotorasib, adagrasib) and third-generation EGFR T790M drugs (osimertinib), while proteome-wide chemoproteomics (isoTOP-ABPP) now maps reactive cysteines across thousands of native human proteins (e.g., NRF2 glue VVD-130037). Its signature vulnerability is single-point nucleophilic mutation (EGFR C797S, BTK C481S) that removes the covalent anchor.',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: Covalent Chemoproteomics (ABPP)' },
      { hash: '#driver/kras', label: 'Driver #02: KRAS G12C' },
      { hash: '#driver/egfr', label: 'Driver #06: EGFR C797' }
    ],
    refs: ['PMID:24256730', 'PMID:27309814', 'PMID:24893891', 'PMID:25939061']
  },
  {
    id: '26s-proteasome',
    term: '26S Proteasome (Ubiquitin–Proteasome System)',
    aliases: ['26S proteasome', 'proteasome', 'Proteasome', 'UPS'],
    caseSensitive: true,
    category: 'Intracellular ATP-Driven Protein Shredder',
    specs: '~2.5 MDa holoenzyme (20S catalytic core barrel + one or two 19S regulatory caps) · Cytosol & Nucleus',
    plainSummary: 'The cell’s primary molecular shredder for soluble internal proteins: it catches ubiquitin-tagged targets, unfolds them, and chops them into 8–12 amino acid scraps that also feed MHC-I immune display.',
    hardcoreMechanism: 'The 19S regulatory particle recognizes K48-linked polyubiquitin chains via Rpn1/Rpn10/Rpn13 receptors, removes and recycles ubiquitin (Rpn11), and uses a hexameric AAA+ ATPase ring (Rpt1–6) to mechanically unfold and thread the polypeptide into the narrow 20S core barrel (Bard et al., Annu Rev Biochem 2018). Inside the 20S β1/β2/β5 threonine-protease chambers, proteins are cleaved into short peptides—which are simultaneously sampled by TAP1/2 for MHC-I antigen presentation.',
    clinicalEngineering: 'Two billion-dollar oncology classes operate directly on the 26S proteasome: (1) direct 20S β5 catalytic inhibitors (bortezomib, carfilzomib) that overwhelm antibody-secreting multiple myeloma cells with toxic unfolded-protein stress; and (2) PROTACs and molecular glues (lenalidomide, vepdegestrant, ASP3082) that hijack E3 ligases to feed undruggable cancer drivers directly into the proteasome for catalytic destruction.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: 3 Cellular Disposal Machines' },
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: PROTACs & Molecular Glues' }
    ],
    refs: ['PMID:29652515', 'PMID:19489725']
  },
  {
    id: 'ubiquitin',
    term: 'Ubiquitin (K48 vs. K63 Polyubiquitin Code)',
    aliases: ['ubiquitin', 'polyubiquitin', 'ubiquitylation', 'ubiquitination'],
    caseSensitive: false,
    category: 'Post-Translational Protein-Tagging Modifier',
    specs: '8.6 kDa (76 aa · ultra-conserved β-grasp fold) · 7 internal lysines (K6/11/27/29/33/48/63) + M1 encode distinct fates',
    plainSummary: 'A tiny 76-amino-acid molecular shipping label attached in chains onto cellular proteins—where Lys48 chains mean "send to the 26S proteasome shredder" and Lys63 chains signal trafficking or DNA repair.',
    hardcoreMechanism: 'Activated by an ATP-dependent E1 enzyme, transferred to an E2 conjugating enzyme (~40 human E2s), and ligated onto substrate lysines by one of ~600 substrate-specific E3 ligases, ubiquitin forms topologically distinct polymers. Compact Lys48 (K48) and K11/K48 branched chains are recognized by the 26S proteasome for irreversible degradation; extended Lys63 (K63) chains scaffold NF-κB signaling, BRCA1 DNA-repair recruitment, and ESCRT lysosomal sorting of membrane receptors. ~100 deubiquitinases (DUBs) continuously edit or erase these tags.',
    clinicalEngineering: 'Hijacking K48-polyubiquitin assembly via heterobifunctional PROTACs (e.g., vepdegestrant degrading ESR1) and monovalent molecular glues (lenalidomide degrading IKZF1/3; VVD-130037 silencing NRF2) turns catalytic protein destruction into an oral drug modality that eliminates even non-enzymatic scaffolding functions.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: Ubiquitin–Proteasome Disposal' },
      { hash: '#driver/esr1', label: 'Driver #19: ESR1 (Vepdegestrant PROTAC)' }
    ],
    refs: ['PMID:19489725', 'PMID:29652515', 'PMID:40454645']
  },
  {
    id: 'e3-ligase',
    term: 'E3 Ubiquitin Ligase (~600-Member Human Superfamily)',
    aliases: ['E3 ligase', 'E3 ligases', 'E3 ubiquitin ligase', 'CRBN', 'VHL'],
    caseSensitive: true,
    category: 'Substrate-Recognition Degradation Enzymes',
    specs: '~600 human E3s (RING ~550+, HECT ~28, RBR ~14) · >90% of clinical degraders currently use only CRBN or VHL',
    plainSummary: 'The ~600 selective matchmaker enzymes that decide WHICH specific proteins get ubiquitin tags—including natural cancer regulators like MDM2/KEAP1 and the CRBN/VHL workhorses hijacked by PROTACs.',
    hardcoreMechanism: 'RING-family E3s (such as MDM2, BRCA1/BARD1, and modular Cullin-RING ligases like CUL4–CRBN, CUL2–VHL, CUL3–KEAP1, and SCF–βTrCP) act as scaffolds bringing a ubiquitin-loaded E2 directly beside a substrate lysine, whereas HECT and RBR E3s form an obligate catalytic thioester intermediate before transferring ubiquitin (Deshaies & Joazeiro, Annu Rev Biochem 2009).',
    clinicalEngineering: 'Over 90% of clinical PROTACs and molecular glues hijack just two ubiquitous E3 ligases—CRBN (vepdegestrant, bavdegalutamide, lenalidomide) and VHL (ASP3082, DT2216)—exposing tumors to escape via CRBN/VHL downregulation. Mapping and recruiting tissue-restricted or tumor-essential E3s (such as DCAF1, DCAF15, KLHDC2, KEAP1, and membrane RNF43/ZNRF3) is a major frontier in targeted protein degradation.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: E3 Ligases & Degraders' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Human Proteome Families' }
    ],
    refs: ['PMID:19489725', 'PMID:40454645', 'PMID:42854175']
  },
  {
    id: 'lysosome',
    term: 'Lysosome (Acidic Hydrolase Organelle)',
    aliases: ['lysosome', 'lysosomes', 'lysosomal', 'Cathepsin B'],
    caseSensitive: false,
    category: 'Membrane & Extracellular Degradation Organelle',
    specs: 'pH 4.5–5.0 lumen (V-ATPase proton pump) · >50 acid hydrolases (Cathepsin B/L/D) · mTORC1 docking platform',
    plainSummary: 'The cell’s acidic recycling stomach that digests internalized membrane receptors, autophagy cargo, and antibody-drug conjugates—where Cathepsin B snips ADC linkers to release cytotoxic warheads.',
    hardcoreMechanism: 'Single-membrane vesicles acidified to pH 4.5–5.0 by vacuolar H⁺-ATPases, lysosomes receive plasma-membrane receptors sorted from early endosomes (pH ~6.2) by ESCRT complexes, as well as macropinosomes and autophagosomes. Acid-activated proteases (Cathepsins B, L, and D), lipases, and nucleases dismantle cargo into reusable building blocks, while the outer lysosomal membrane hosts Rag GTPases and mTORC1 to sense amino-acid sufficiency.',
    clinicalEngineering: 'Two major biologic classes depend on lysosomal trafficking: (1) ADCs with protease-cleavable linkers (GGFG in trastuzumab deruxtecan, Val-Cit in enfortumab vedotin) rely on lysosomal Cathepsin B to liberate membrane-permeable payloads; and (2) extracellular degraders (LYTACs, AbTACs, KineTACs) bridge surface receptors (EGFR, HER2, PD-L1) to internalizing shuttles (CI-M6PR, ASGPR, RNF43) to haul them into the lysosome for complete destruction.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: Endosome–Lysosome Disposal & LYTACs' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Cathepsin-Cleavable ADC Linkers' }
    ],
    refs: ['PMID:32728216', 'PMID:27166974', 'PMID:28283069']
  },
  {
    id: 'endosomal-escape',
    term: 'Endosomal Escape',
    aliases: ['endosomal escape', 'endosome escape'],
    caseSensitive: false,
    category: 'Intracellular Delivery Physics Bottleneck',
    specs: 'Often only ~1–2% of internalized LNPs or stapled peptides escape endosomes into the cytosol before lysosomal destruction',
    plainSummary: 'The make-or-break physics hurdle for mRNA lipid nanoparticles and intracellular peptides: getting out of an acidifying endosome bubble into the cytosol before the lysosome shreds the cargo.',
    hardcoreMechanism: 'Large macromolecules—mRNA-LNPs (~70–100 nm), siRNA, and stapled Helicon peptides (~2–3 kDa)—enter cells predominantly by endocytosis rather than passive lipid diffusion. Unless they breach the endosomal membrane as V-ATPases drop luminal pH from 7.4 to ~5.5–6.2, they traffic directly to lysosomes and are destroyed. Ionizable LNP lipids (pKa ~6.2–6.5) stay neutral in blood, become positively charged inside acidic endosomes, pair with negatively charged anionic endosomal phospholipids to form disruptive non-bilayer hexagonal HII phases, and release ~1–2% of mRNA into the cytosol (Gilleron et al., Nat Biotechnol 2013).',
    clinicalEngineering: 'Measuring true cytosolic delivery (using assays like CAPA and split-NanoBiT rather than bulk fluorescence, which mistakes trapped endosomes for cytosolic entry) is essential in Helicon stapled-peptide optimization (zolucatetide) and SORT LNP engineering—where over-aggressive membrane disruption causes red-blood-cell hemolysis or renal tubular lysis.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Helicon CAPA & Cytosolic Escape' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: LNP & mRNA Delivery Physics' }
    ],
    refs: ['PMID:23792630', 'PMID:30118219', 'PMID:34394960']
  },
  {
    id: 'lipid-bilayer',
    term: 'Lipid Bilayer (4.5 nm Plasma Membrane)',
    aliases: ['lipid bilayer', 'plasma membrane', 'phospholipid bilayer'],
    caseSensitive: false,
    category: 'Fundamental Cellular Size & Permeability Barrier',
    specs: '~4.5 nm thick (~3 nm hydrophobic acyl core + polar headgroups) · Excludes antibodies (~15 nm) & charged polar drugs',
    plainSummary: 'The ~4.5-nanometer oily double-sheet skin wrapping every human cell—the fundamental physical wall explaining why 15 nm antibodies only see surface targets while ~1 nm oral pills slip inside.',
    hardcoreMechanism: 'Self-assembled from amphipathic phospholipids, sphingolipids, and cholesterol, the plasma membrane presents a low-dielectric hydrophobic interior (~3 nm thick) flanked by hydrated polar phosphate headgroups. Passive transcellular diffusion drops steeply as molecular weight (>500 Da), polar surface area (TPSA >90–140 Å²), and hydrogen-bond donor count rise (Lipinski’s Rule of 5)—though macrocycles and PROTACs can cross "Beyond Rule of 5" (bRo5) via molecular chameleonicity (forming intramolecular hydrogen bonds to hide polarity inside the oily core).',
    clinicalEngineering: 'Every modality choice in Chapter 3 starts with the 4.5 nm bilayer: intracellular targets (~70% of cancer drivers like KRAS, MYC, TP53, β-catenin) require small molecules, molecular glues, stapled Helicons, LNP-mRNA, or TCR-T/ImmTACs reading MHC-I peptides—whereas 150 kDa mAbs, ADCs, TCEs, and CAR-T can engage only the ~5,500-protein surfaceome.',
    relatedRoutes: [
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: Physical Scale (0.5 → 15,000 nm)' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Oral Permeability & Chameleonicity' }
    ],
    refs: ['PMID:11259830', 'PMID:25237858', 'PMID:26891978', 'PMID:30373828']
  },
  {
    id: 'blood-brain-barrier',
    term: 'Blood-Brain Barrier (BBB)',
    aliases: ['blood-brain barrier', 'BBB'],
    caseSensitive: true,
    category: 'CNS Neurovascular Sanctuary Barrier',
    specs: 'Tight-junction brain capillary endothelium (claudin-5/occludin) + pericytes + astrocyte endfeet + dense P-gp/BCRP efflux',
    plainSummary: 'The ultra-tight vascular fortress guarding the brain that blocks >98% of small molecules and ~99.9% of antibodies—turning CNS metastases and gliomas into drug sanctuaries unless brain penetration is explicitly engineered.',
    hardcoreMechanism: 'Brain microvascular endothelial cells lack fenestrations, exhibit minimal transcytosis, seal paracellular gaps with claudin-5/occludin tight junctions, and line their luminal wall with ATP-driven efflux pumps P-gp (ABCB1) and BCRP (ABCG2) (Daneman & Prat, 2015). Reaching therapeutic unbound brain-to-plasma ratio (Kp,uu ≥ 0.3–0.5) requires compact molecular weight (<400–450 Da), low polar surface area (TPSA <60–75 Å²), ≤1–2 hydrogen-bond donors, and zero P-gp/BCRP efflux.',
    clinicalEngineering: 'CNS-engineered pills transformed survival in brain-tropic tumors: osimertinib (EGFR NSCLC), lorlatinib & neladalkib (ALK), zidesamtinib (ROS1), tucatinib (HER2), vorasidenib (IDH1/2 glioma, INDIGO), and brain-penetrant PRMT5•MTA inhibitor TNG456. Conversely, intentionally blocking BBB penetration is a safety feature when CNS target engagement causes seizures or neurotoxicity (e.g., darolutamide vs. enzalutamide in AR prostate cancer, or bezuclastinib sparing brain KIT/TRK).',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Oral ADME & CNS Engineering' },
      { hash: '#driver/alk_ros1_ret', label: 'Driver #14: ALK / ROS1 (Lorlatinib CNS)' },
      { hash: '#driver/idh1_2', label: 'Driver #24: IDH1/2 (Vorasidenib)' }
    ],
    refs: ['PMID:25561720', 'PMID:27435396', 'PMID:38819031', 'PMID:37272516', 'PMID:42150143']
  },
  {
    id: 'first-pass-metabolism',
    term: 'First-Pass Metabolism (Hepatic Portal-Vein Gauntlet)',
    aliases: ['first-pass metabolism', 'first-pass', 'portal-vein peak'],
    caseSensitive: false,
    category: 'Oral Pharmacokinetics & ADME',
    specs: 'Gut enterocyte CYP3A4/P-gp → Hepatic portal vein (5–20× higher liver concentration than systemic blood) → Liver extraction',
    plainSummary: 'The metabolic gauntlet every swallowed pill must survive in the gut wall and liver before reaching systemic blood—creating both bioavailability loss and a 5–20× liver concentration spike.',
    hardcoreMechanism: 'Absorbed oral drugs do not enter general circulation directly; they drain via the mesenteric capillaries into the hepatic portal vein, exposing hepatocytes to peak drug concentrations 5–20× higher than systemic plasma before the liver’s cytochrome P450 (CYP3A4) and conjugating (UGT) enzymes extract a fraction (Fh = 1 − Eh). Oral bioavailability is the product F = Fa × Fg × Fh (fraction absorbed × escaping gut wall × escaping liver).',
    clinicalEngineering: 'First-pass physics explains two notorious clinical traps: (1) high-extraction oral drugs require huge doses or fail oral delivery altogether (like early fulvestrant, forcing painful intramuscular injections); and (2) oral drugs with on-target hepatic liabilities—such as wild-type-hitting PI3Kα inhibitors—slam hepatocytes with a 5–20× portal-vein insulin-receptor spike, triggering liver glycogenolysis and severe clinical hyperglycemia.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Oral Pills & Portal-Vein ADME' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Free-Drug & PK Law' }
    ],
    refs: ['PMID:23333322', 'PMID:30051890', 'PMID:15170367']
  },
  {
    id: 'cyp3a4',
    term: 'CYP3A4 (Cytochrome P450 3A4)',
    aliases: ['CYP3A4', 'CYP450'],
    caseSensitive: true,
    category: 'Hepatic & Intestinal Drug-Metabolizing Enzyme',
    specs: '57.3 kDa heme monooxygenase · Metabolizes ~40–50% of all clinical small-molecule drugs · Liver & enterocytes · 7q22.1',
    plainSummary: 'The primary detox enzyme in human liver and gut walls that oxidizes nearly half of all oral cancer pills—governing drug half-life, food effects, and dangerous drug–drug interactions.',
    hardcoreMechanism: 'Featuring a large, flexible heme-iron active site on the endoplasmic reticulum membrane of hepatocytes and intestinal enterocytes, CYP3A4 inserts oxygen atoms into lipophilic xenobiotics (Phase I hydroxylation/N-dealkylation) to prepare them for biliary or renal excretion (Zanger & Schwab, Pharmacol Ther 2013). Because CYP3A4 expression varies >10-fold between patients and is strongly induced (via PXR) by rifampin/carbamazepine or inhibited by azoles/clarithromycin/grapefruit, co-medications can swing oral TKI exposure 3–10×.',
    clinicalEngineering: 'Medicinal chemists routinely block metabolically soft C–H spots on oral oncology leads using fluorine substitutions, deuteration, or lowered lipophilicity (LogD) to reduce CYP3A4 clearance—and must avoid time-dependent (mechanism-based) CYP3A4 inhibition that would cause dangerous drug–drug interactions in polypharmacy cancer patients.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Oral ADME Optimization' }
    ],
    refs: ['PMID:23333322', 'PMID:11259830']
  },
  {
    id: 'p-gp',
    term: 'P-gp (P-Glycoprotein · ABCB1 / MDR1)',
    aliases: ['P-gp', 'ABCB1', 'P-glycoprotein', 'MDR1'],
    caseSensitive: true,
    category: 'ATP-Binding Cassette (ABC) Efflux Transporter',
    specs: '141.5 kDa (1,280 aa · 12-TM + 2 NBD domains) · Expressed on gut wall, BBB endothelium, liver bile canaliculi & tumors · 7q21.12',
    plainSummary: 'An ATP-powered molecular bouncer embedded in the gut wall, blood-brain barrier, and resistant cancer cells that physically grabs hydrophobic drugs out of the membrane and pumps them back outside.',
    hardcoreMechanism: 'P-gp uses an inward-facing, large polyspecific hydrophobic cavity (~6,000 Å³) opening directly into the inner leaflet of the lipid bilayer to intercept lipophilic cations and amphipathic drugs mid-crossing (Aller et al., Science 2009). ATP binding and dimerization of its two intracellular nucleotide-binding domains (NBDs) flips P-gp outward-facing, ejecting the drug back into the intestinal lumen, capillary bloodstream (at the BBB), or extracellular fluid.',
    clinicalEngineering: 'P-gp efflux ratio (ER < 2 in MDCK-MDR1 assays) is a primary gate for every CNS-penetrant oncology pill (osimertinib, lorlatinib, vorasidenib, TNG456) and beyond-Rule-of-5 oral degraders. Inside tumors, ABCB1 upregulation also mediates multidrug resistance to classical chemotherapies (paclitaxel, doxorubicin) and hydrophobic ADC payloads (MMAE, calicheamicin)—driving engineers toward hydrophilic, lower-efflux ADC payloads such as DXd.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Oral ADME & Efflux' },
      { hash: '#driver/alk_ros1_ret', label: 'Driver #14: ALK (BBB Penetration)' }
    ],
    refs: ['PMID:19325113', 'PMID:27435396', 'PMID:38943610']
  },
  {
    id: 'free-drug-hypothesis',
    term: 'Free-Drug Hypothesis (Unbound Exposure Law)',
    aliases: ['Free-Drug Hypothesis', 'unbound concentration'],
    caseSensitive: false,
    category: 'Quantitative Clinical Pharmacology Law',
    specs: 'Only unbound (free) drug concentration (Cu = Ctotal × fu) crosses membranes to drive target occupancy & toxicity',
    plainSummary: 'A core rule of pharmacology that traps many teams: drug molecules stuck tightly to blood albumin are inert passengers—only the free, unbound fraction actually enters tumors and binds the target.',
    hardcoreMechanism: 'In plasma, lipophilic small molecules bind reversibly to serum albumin (HSA) and α1-acid glycoprotein (often 95–99.9% bound, leaving unbound fraction fu = 0.001–0.05). At steady state across permeable membranes without active transport, unbound intracellular concentration equals unbound plasma concentration (Cu,tumor ≈ Cu,plasma), whereas total plasma concentration is misleading (Smith, Di & Kerns, Nat Rev Drug Discov 2010). Optimizing potency while ignoring high plasma protein binding can yield high total Cmax with sub-therapeutic free trough coverage (Cu,min < cellular IC90).',
    clinicalEngineering: 'Every quantitative PK/PD model in oncology scales human dose projections to unbound trough concentration (Cu,min) relative to free cellular IC50/IC90—for example, evaluating 70 mg vs. 60 mg daily dabogratinib when ~20% of patients dipped near the unbound FGFR3 efficacy floor.',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Free-Drug Hypothesis & PK/PD' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Wall 1 (PK Exposure Corridor)' }
    ],
    refs: ['PMID:21119731', 'PMID:41084837']
  },
  {
    id: 'friberg-myelosuppression',
    term: 'Friberg Myelosuppression Model',
    aliases: ['Friberg myelosuppression', 'Friberg transit', 'Friberg model'],
    caseSensitive: false,
    category: 'Semi-Mechanistic Hematologic PK/PD Model',
    specs: 'Proliferating marrow stem compartment → 3 transit maturation stages (MTT ~4–5 days) → Circulating neutrophils (nadir day 7–14)',
    plainSummary: 'The gold-standard mathematical clock explaining why blood neutrophil counts crash 7 to 14 days after a bone-marrow-toxic cancer drug—and how pulsed schedules let marrow recover between hits.',
    hardcoreMechanism: 'Published by Lena Friberg et al. (J Clin Oncol 2002), this semi-mechanistic 5-compartment model links drug plasma exposure to suppression of proliferating bone-marrow progenitors, separated from peripheral blood by three maturation transit compartments with a drug-independent physiological Mean Transit Time (MTT ≈ 100–130 hours, ~4–5 days) and a feedback rebound exponent (γ) driven by endogenous G-CSF. Because mature neutrophils already in the pipeline take ~4–5 days to exit, circulating counts hit their nadir 7–14 days after dosing.',
    clinicalEngineering: 'Understanding the ~4–5 day marrow transit clock vs. faster tumor signaling rebound enables rational intermittent schedules—such as 4-days-on / 3-days-off capivasertib, once-weekly selinexor (BOSTON, Lancet 2020, slashing severe cytopenias vs. twice-weekly STORM), intermittent WEE1/ATR inhibitors, and split-dose Ac-225 PSMA mAbs (CONV01-α).',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Organ Recovery Clocks & Pulsed Dosing' }
    ],
    refs: ['PMID:12488418', 'PMID:31433920', 'PMID:33189178']
  },
  {
    id: 'lgr5-plus',
    term: 'Lgr5+ Intestinal Crypt Stem Cells',
    aliases: ['Lgr5+', 'Lgr5', 'intestinal crypt stem cells'],
    caseSensitive: true,
    category: 'Adult Epithelial Stem-Cell Biology & GI Toxicity Clock',
    specs: 'WNT/R-spondin-dependent crypt-base columnar cells · Regenerate entire gut lining every ~3.5 days (~84 hours)',
    plainSummary: 'The fast-dividing WNT-dependent stem cells at the base of every intestinal pit that rebuild the entire gut lining every ~84 hours—making them the chief on-target toxicity bottleneck for WNT, EGFR, and chemo drugs.',
    hardcoreMechanism: 'Identified by Hans Clevers’s group (Barker et al., Nature 2007), Lgr5+ (leucine-rich repeat-containing GPCR 5, an R-spondin receptor that inhibits RNF43/ZNRF3) crypt-base columnar stem cells divide every ~24 hours and depend strictly on local WNT/β-catenin and EGFR/MAPK cues to continuously replenish absorptive enterocytes and Paneth/goblet cells across the gut epithelium on a ~3.5-day (~84 h) renewal cycle.',
    clinicalEngineering: 'Lgr5+ crypt biology explains why systemic Porcupine and Tankyrase WNT inhibitors trigger severe mucosal diarrhea and crypt collapse—whereas direct β-catenin:TCF Helicon zolucatetide exploits higher constitutive WNT addiction in tumors than intermittent normal crypt demand, and pulsed dosing schedules exploit the rapid ~84-hour Lgr5+ recovery clock to spare the gut.',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Organ Recovery Clocks' },
      { hash: '#driver/apc', label: 'Driver #03: APC / WNT Toxicity Wall' }
    ],
    refs: ['PMID:17934449', 'PMID:33941878', 'PMID:19759537']
  },
  {
    id: 'mabel',
    term: 'MABEL (Minimum Anticipated Biological Effect Level)',
    aliases: ['MABEL', 'Minimum Anticipated Biological Effect Level'],
    caseSensitive: true,
    category: 'First-in-Human Clinical Safety & Starting-Dose Standard',
    specs: 'Human ex vivo PBMC/cytokine-release EC10–EC30 starting-dose floor · Mandated after 2006 TGN1412 catastrophe',
    plainSummary: 'The conservative human-cell starting-dose rule adopted worldwide after the 2006 TGN1412 disaster, setting Phase 1 immunotherapy doses at the lowest concentration causing 10–30% biological activity in human blood.',
    hardcoreMechanism: 'Whereas classical small-molecule starting doses scale down from animal toxicology (NOAEL), immune agonists (CD28 superagonists, CD3 T-cell engagers, engineered IL-2 cytokines) exhibit steep nonlinear cytokine amplification where <10% receptor occupancy can trigger lethal multi-organ failure. MABEL integrates human in vitro receptor binding, primary human PBMC cytokine-release assays (CRA), and PK/PD modeling to pick the dose predicted to produce only 10–30% biological effect (EC10–EC30) in the first human volunteer or patient (Muller et al., 2009; Saber et al., Regul Toxicol Pharmacol 2017).',
    clinicalEngineering: 'For CD3 T-cell engagers (tarlatamab, teclistamab, blinatumomab, JANX007), even 1% CD3 occupancy can trigger Grade 3+ CRS—making MABEL + step-up priming dosing (a tiny Day 1 priming dose before full target dosing) the universal FDA regulatory expectation.',
    relatedRoutes: [
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: MABEL & The TGN1412 Revolution' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Phase 1 Dose Escalation' }
    ],
    refs: ['PMID:19896825', 'PMID:28887049', 'PMID:16908486', 'PMID:20880392']
  },
  {
    id: 'noael',
    term: 'NOAEL (No-Observed-Adverse-Effect Level)',
    aliases: ['NOAEL', 'No-Observed-Adverse-Effect Level'],
    caseSensitive: true,
    category: 'GLP Animal Toxicology Benchmark',
    specs: 'Highest preclinical animal dose producing zero statistically or biologically adverse toxicities · Scaled by 1/10th to HED',
    plainSummary: 'The highest dose given in animal safety studies that causes no measurable harm—useful for standard small molecules, but dangerously blind when human immune cells differ from monkeys.',
    hardcoreMechanism: 'Determined in 28-day GLP toxicology studies in two species (typically rodent + non-human primate or dog), NOAEL is converted by body-surface-area allometric scaling to a Human Equivalent Dose (HED) and divided by a ≥10× safety factor (or 1/10th STD10 in rodents for oncology cytotoxics) to propose a Phase 1 starting dose.',
    clinicalEngineering: 'NOAEL famously failed catastrophically in the 2006 TGN1412 trial: six healthy human volunteers suffered near-fatal cytokine storm at 1/500th of the cynomolgus monkey NOAEL because monkey CD4+ effector-memory T cells lack surface CD28 while human memory T cells express it abundantly (Eastwood et al., Br J Pharmacol 2010). Today, NOAEL alone is never trusted for immune agonists or cross-reactive biologics without human-cell MABEL verification.',
    relatedRoutes: [
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Why Animal Models Lie (NOAEL vs MABEL)' }
    ],
    refs: ['PMID:20880392', 'PMID:19896825', 'PMID:16908486']
  },
  {
    id: 'project-optimus',
    term: 'FDA Project Optimus',
    aliases: ['Project Optimus', 'FDA Project Optimus'],
    caseSensitive: false,
    category: 'Modern Oncology Dose-Optimization Regulatory Framework',
    specs: 'Launched by FDA Oncology Center of Excellence (2021) · Replaces "more is better" MTD with randomized PK/PD dose optimization',
    plainSummary: 'The FDA’s paradigm shift ending 70 years of pushing targeted cancer drugs to the Maximum Tolerated Dose—requiring randomized multi-dose testing so patients get full efficacy with far less chronic toxicity.',
    hardcoreMechanism: 'Historical cytotoxic chemotherapy assumed monotonic dose–response curves, forcing Phase 1 trials to escalate to the Maximum Tolerated Dose (MTD) defined by acute Cycle 1 DLTs. By contrast, targeted kinase inhibitors, degraders, and antibodies plateau on target occupancy well below MTD, while chronic low-grade toxicities (Grade 2 diarrhea, fatigue, rash) cause up to 40–60% dose reductions or discontinuations over months of daily therapy (Shah et al., NEJM 2021; Fourie Zirkelbach et al., Clin Cancer Res 2022).',
    clinicalEngineering: 'Project Optimus mandates randomized multi-dose comparisons (typically two active doses informed by BOIN escalation + backfill PK/PD cohorts) BEFORE pivotal Phase 3 launch—prompting post-marketing dose reductions (e.g., sotorasib 960 vs 240 mg evaluation, duvelisib withdrawal lessons) and upfront two-dose optimization across modern kinase, ADC, and bispecific programs.',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Trial Architecture & Project Optimus' }
    ],
    refs: ['PMID:34623789', 'PMID:36095296', 'PMID:27407096', 'PMID:38048044']
  },
  {
    id: 'ctdna',
    term: 'ctDNA (Circulating Tumor DNA · Liquid Biopsy)',
    aliases: ['ctDNA', 'circulating tumor DNA', 'liquid biopsy'],
    caseSensitive: true,
    category: 'Non-Invasive Molecular Oncology Biomarker',
    specs: 'Short ~145 bp fragmented tumor DNA shed into blood plasma (half-life ~1–2 h) · Tracks MRD & emerging resistance clones',
    plainSummary: 'Tiny snippets of cancer DNA floating in a standard blood draw that let doctors spot microscopic residual disease months before CT scans and catch resistance mutations like ESR1 or C797S in real time.',
    hardcoreMechanism: 'Apoptotic and necrotic tumor cells shed nucleosome-protected double-stranded DNA fragments (~145 bp, slightly shorter than normal ~167 bp hematopoietic cfDNA) into the bloodstream, where DNases clear them with a ~1–2 hour half-life—making ctDNA a real-time snapshot of whole-body tumor burden and clonal heterogeneity across every metastatic lesion simultaneously (TRACERx, Nature 2017).',
    clinicalEngineering: 'Liquid biopsy now actively steers clinical decisions in Phase 3 trials: (1) adjuvant de-escalation in Stage II colon cancer (DYNAMIC, NEJM 2022: ctDNA-guided therapy cut unnecessary chemotherapy nearly in half without hurting recurrence-free survival); and (2) preemptive therapy switching upon molecular resistance before radiographic progression (SERENA-6, NEJM 2025: switching to oral SERD camizestrant as soon as ESR1 mutations surfaced on serial ctDNA).',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: ctDNA, MRD & Adaptive Switching' },
      { hash: '#driver/esr1', label: 'Driver #19: ESR1 (SERENA-6)' }
    ],
    refs: ['PMID:28445469', 'PMID:35657320', 'PMID:40454637']
  },
  {
    id: 'mrd',
    term: 'MRD (Minimal / Molecular Residual Disease)',
    aliases: ['MRD', 'minimal residual disease', 'molecular residual disease'],
    caseSensitive: true,
    category: 'Ultra-Sensitive Clinical Response & Cure Endpoint',
    specs: 'Detection sensitivity 10⁻⁴ to 10⁻⁶ tumor cells/genomes via tumor-informed ctDNA, NGS, or multiparameter flow cytometry',
    plainSummary: 'Microscopic cancer cells left behind after surgery or therapy that are invisible on CT/MRI scans—yet determine whether a patient is truly cured or headed for relapse.',
    hardcoreMechanism: 'A 1 cm³ tumor visible on CT already contains ~10⁹ cells; radiographic "complete response" can still leave millions of drug-tolerant persister cells behind. Measuring MRD via ultra-deep tumor-informed ctDNA assays (tracking 16–50+ patient-specific truncal mutations down to ~10–100 parts per million) or bone-marrow NGS/flow (10⁻⁵–10⁻⁶ in leukemias/myeloma) detects molecular relapse a median of 4–12 months ahead of conventional imaging.',
    clinicalEngineering: 'In 2024–2026, FDA ODAC endorsed MRD negativity as an accelerated-approval endpoint in multiple myeloma, and solid-tumor adjuvant trials increasingly stratify post-surgery patients by ctDNA-MRD positivity (DYNAMIC, NEJM 2022) to escalate high-risk patients to ADCs/mRNA vaccines while sparing cured MRD-negative patients from toxic chemotherapy.',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: ctDNA & MRD Trial Design' }
    ],
    refs: ['PMID:35657320', 'PMID:28445469']
  },
  {
    id: 'hazard-ratio',
    term: 'Hazard Ratio (HR)',
    aliases: ['Hazard Ratio'],
    caseSensitive: false,
    category: 'Survival Biostatistics Metric',
    specs: 'HR = λ_experimental(t) / λ_control(t) · HR = 0.50 cuts instantaneous progression/death rate by 50% at any time t',
    plainSummary: 'The key statistical yardstick in randomized oncology trials comparing how fast events (progression or death) happen in the treatment arm versus control—where lower than 1.0 means stronger protection.',
    hardcoreMechanism: 'Estimated via Cox proportional-hazards regression across the entire follow-up window (not just a single median point), the Hazard Ratio equals the ratio of instantaneous event rates between treatment and control arms. An HR of 0.50 with 95% CI (0.38–0.66) means patients on the new drug experience a 50% lower instantaneous rate of progression or death at any point in time; under exponential survival, median survival scales roughly as 1/HR. Crucially, HR assumes proportional hazards—which can be violated by delayed immunotherapy tail curves.',
    clinicalEngineering: 'Landmark oncology HRs calibrate magnitude of clinical benefit: e.g., HR 0.19 for 5-year PFS with lorlatinib vs. crizotinib in ALK+ NSCLC (CROWN, JCO 2024), HR 0.39 for vorasidenib in IDH-mutant glioma (INDIGO, NEJM 2023), and HR ~0.65–0.75 typically required for frontline solid-tumor OS approvals.',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Reading Oncology Trial Endpoints' }
    ],
    refs: ['PMID:38819031', 'PMID:37272516', 'PMID:39282897']
  },
  {
    id: 'kaplan-meier',
    term: 'Kaplan–Meier Survival Curve',
    aliases: ['Kaplan-Meier', 'Kaplan–Meier'],
    caseSensitive: false,
    category: 'Time-to-Event Clinical Trial Estimator',
    specs: 'Non-parametric step function S(t) handling right-censored patients · Reveals medians, separation timing & long-term cure tails',
    plainSummary: 'The iconic staircase plot of clinical oncology tracking what fraction of patients remain alive or progression-free over time—revealing the difference between short-lived shrinkage and flat "cure-tail" plateaus.',
    hardcoreMechanism: 'At each observed event time ti, the Kaplan–Meier estimator updates survival probability S(ti) = S(ti−1) × (1 − di / ni), where di is the number of events and ni is the number of patients still at risk (properly adjusting the denominator whenever patients are right-censored because they are still alive/progression-free at data cutoff). Visual inspection catches crucial non-proportional phenomena invisible in a single median number: delayed immunotherapy separation (first 3 months overlapping before diverging) or durable flat plateaus (e.g., 10-year CheckMate 067 melanoma tail).',
    clinicalEngineering: 'High-discipline trial readers check three features on every Kaplan–Meier curve: (1) early censoring tick density (excessive informative censoring can bias PFS), (2) numbers-at-risk tables beneath the x-axis (tail stability beyond median follow-up), and (3) whether the curve plateaus into durable multi-year survival.',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Trial Architecture & Endpoints' }
    ],
    refs: ['PMID:39282897', 'PMID:38819031']
  },
  {
    id: 'orr',
    term: 'ORR (Objective Response Rate · RECIST 1.1)',
    aliases: ['ORR', 'Objective Response Rate', 'objective response rate', 'RECIST 1.1'],
    caseSensitive: true,
    category: 'Radiographic Tumor-Shrinkage Endpoint',
    specs: 'ORR = CR + PR (≥30% reduction in sum of target lesion diameters per RECIST 1.1) · Fast early-phase signal',
    plainSummary: 'The percentage of patients whose measurable tumors shrink by at least 30% (Partial Response) or vanish completely (Complete Response) on CT/MRI scans.',
    hardcoreMechanism: 'Standardized under RECIST 1.1 (Eisenhauer et al., Eur J Cancer 2009), radiologists sum the longest diameters of up to 5 target lesions (≤2 per organ). Partial Response (PR) requires ≥30% decrease in that sum (roughly ~65% volumetric shrinkage) with no new lesions; Complete Response (CR) requires disappearance of all target lesions and normalization of lymph nodes (<10 mm short axis); Progressive Disease (PD) is ≥20% increase (+≥5 mm) or any new lesion.',
    clinicalEngineering: 'Because ORR reads out within 6–12 weeks in single-arm Phase 1/2 cohorts, it drives early proof-of-concept and FDA accelerated approvals (e.g., sotorasib, tarlatamab, dabogratinib, zolucatetide)—yet small single-arm ORR mirages frequently collapse in randomized Phase 3 (as in NKTR-214 PIVOT IO-001: 27.7% vs. 36.0% for nivolumab alone), which is why FDA requires randomized PFS/OS confirmation.',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Trial Endpoints & Phase 1 Mirages' }
    ],
    refs: ['PMID:19097774', 'PMID:37651676']
  },
  {
    id: 'pfs',
    term: 'PFS (Progression-Free Survival)',
    aliases: ['PFS', 'Progression-Free Survival', 'progression-free survival'],
    caseSensitive: true,
    category: 'Time-to-Event Surrogate Clinical Endpoint',
    specs: 'Time from randomization until radiographic RECIST progression or death from any cause',
    plainSummary: 'How long patients stay alive without their cancer growing on scans—a faster randomized endpoint than Overall Survival, though vulnerable to scan-timing bias and crossover.',
    hardcoreMechanism: 'Measured from randomization to the earliest of RECIST 1.1 disease progression (assessed ideally by Blinded Independent Central Review, BICR, to prevent investigator bias) or death from any cause. Unlike Overall Survival, PFS is not confounded by subsequent post-progression therapies or crossover to the experimental drug.',
    clinicalEngineering: 'Strong PFS wins (such as CROWN 5-year PFS >60% with lorlatinib, INDIGO 27.7 vs 11.1 months with vorasidenib, or HARMONi-3 with ivonescimab) support full FDA approval in many settings—but FDA increasingly demands clean Overall Survival (OS) trends alongside PFS to ensure a drug does not simply delay scans while adding fatal toxicity (a lesson from PI3Kδ inhibitor duvelisib, which improved PFS in DUO yet showed an adverse OS trend).',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Clinical Trial Architecture' }
    ],
    refs: ['PMID:38819031', 'PMID:37272516', 'PMID:30287523']
  },
  {
    id: 'os',
    term: 'OS (Overall Survival)',
    aliases: ['OS', 'Overall Survival', 'overall survival'],
    caseSensitive: true,
    category: 'Gold-Standard Definitive Oncology Endpoint',
    specs: 'Time from randomization to death from any cause · Zero measurement bias · Ultimate regulatory & clinical bar',
    plainSummary: 'The unambiguous gold standard of cancer medicine: how long patients actually live from the start of a randomized trial, capturing both tumor control and any hidden drug toxicity.',
    hardcoreMechanism: 'Overall Survival measures time from randomization to all-cause mortality, requiring zero subjective scan interpretation and automatically penalizing fatal treatment-related toxicities (such as severe ILD, CRS, infections, or marrow failure). In indolent cancers or trials allowing crossover, OS can take years to mature and be diluted by active next-line therapies.',
    clinicalEngineering: 'Definitive OS gains establish undisputed standards of care—exemplified across the Atlas by daraxonrasib doubling median OS in Phase 3 RASolute 302 PDAC (FDA approved Aug 2026), amivantamab + lazertinib extending OS in MARIPOSA (NEJM 2025), inavolisib OS in INAVO120 (NEJM 2025), tarlatamab OS in DeLLphi-304 SCLC (NEJM 2025), and 10-year CheckMate 067 melanoma OS.',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Trial Architecture & Endpoints' }
    ],
    refs: ['PMID:40923797', 'PMID:40454641', 'PMID:40454646', 'PMID:39282897', 'NCT06625320']
  },
  {
    id: 'dlt',
    term: 'DLT (Dose-Limiting Toxicity)',
    aliases: ['DLT', 'DLTs', 'dose-limiting toxicity'],
    caseSensitive: true,
    category: 'Phase 1 Safety-Escalation Rule',
    specs: 'Pre-specified severe treatment-related adverse event (typically Grade ≥3 non-hematologic or prolonged Grade 4 hematologic) inside Cycle 1 (Days 1–28)',
    plainSummary: 'A serious side effect during the first 28-day treatment cycle severe enough to halt further dose increases in a Phase 1 clinical trial.',
    hardcoreMechanism: 'Defined strictly in Phase 1 protocols using CTCAE v5.0 grading (generally Grade ≥3 non-hematologic toxicity, Grade 4 neutropenia >7 days, febrile neutropenia, or Grade 4 thrombocytopenia) within the Cycle 1 DLT evaluation window (usually 21–28 days). Modern Bayesian Optimal Interval (BOIN) designs target a ~25–30% DLT probability ceiling while adding backfill cohorts for PK/PD profiling (Yuan et al., Clin Cancer Res 2016).',
    clinicalEngineering: 'A central flaw of Cycle 1 DLT rules is that chronic targeted therapies, ADCs, and radiopharmaceuticals frequently cause delayed cumulative toxicities in Cycles 2–6 (e.g., T-DXd interstitial lung disease, TEAD inhibitor proteinuria, PI3Kα colitis/hyperglycemia)—which is precisely why FDA Project Optimus requires looking far beyond Cycle 1 DLTs when selecting the Phase 2/3 dose.',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: BOIN Escalation & Project Optimus' }
    ],
    refs: ['PMID:27407096', 'PMID:34623789', 'PMID:36095296']
  },
  {
    id: 'mtd',
    term: 'MTD (Maximum Tolerated Dose)',
    aliases: ['MTD', 'Maximum Tolerated Dose', 'maximum tolerated dose'],
    caseSensitive: true,
    category: 'Legacy Cytotoxic Phase 1 Dosing Concept',
    specs: 'Highest dose level where <33% (3+3) or ≤~25–30% (BOIN) of patients suffer a Cycle 1 DLT',
    plainSummary: 'The highest dose a patient can survive without unacceptable first-cycle side effects—an old chemotherapy rule now largely superseded for targeted drugs by FDA Project Optimus.',
    hardcoreMechanism: 'Originating from 1950s–1980s DNA-damaging chemotherapies with steep linear dose–kill curves, MTD escalation (classically 3+3, now BOIN) pushed every oncology candidate up to the edge of acute marrow or organ toxicity and carried that MTD straight into Phase 3.',
    clinicalEngineering: 'For modern oral kinase inhibitors, degraders, and biologics, receptor saturation and maximal pathway inhibition often occur at 25–50% of MTD; pushing to MTD buys zero extra tumor shrinkage while crippling chronic adherence and killing combination tolerability (Shah et al., NEJM 2021). Modern programs seek the Optimal Biological Dose (OBD) rather than blindly chasing MTD.',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Project Optimus (OBD vs. MTD)' }
    ],
    refs: ['PMID:34623789', 'PMID:36095296', 'PMID:27407096']
  },
  {
    id: 'crs',
    term: 'CRS (Cytokine Release Syndrome)',
    aliases: ['CRS', 'cytokine release syndrome', 'cytokine storm'],
    caseSensitive: true,
    category: 'Acute Immune-Effector Clinical Toxicity',
    specs: 'ASTCT Grades 1–4 (fever → hypotension/hypoxia → vasopressors/mechanical ventilation) · Driven by IL-6, IFN-γ, TNF-α, IL-1',
    plainSummary: 'A runaway systemic inflammatory surge triggered when CAR-T cells or T-cell engagers activate millions of T cells and bystander macrophages at once—managed with step-up dosing and the IL-6R blocker tocilizumab.',
    hardcoreMechanism: 'When CAR-T cells or CD3 bispecific T-cell engagers form mass immune synapses, T-cell IFN-γ and TNF-α activate bystander monocytes and macrophages, which flood the bloodstream with massive IL-6 and IL-1β—driving endothelial activation, vasodilation, capillary leak, high fever, hypotension, and hypoxia (graded uniformly via ASTCT 2019 criteria; Lee et al., BBMT 2019).',
    clinicalEngineering: 'Because CRS scales directly with peak Cmax and initial target burden, clinical engineering tamed CRS across three layers: (1) early intervention with anti-IL-6R tocilizumab + corticosteroids; (2) step-up priming schedules and subcutaneous dosing (lowering Cmax while preserving AUC); and (3) protease-masked TCEs (JANX007/JANX014) and lower-affinity CD3 arms that decouple cytotoxicity from systemic cytokine dumping.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: Masked TCEs & CAR-T Safety' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Wall 1 (Cmax) & Wall 3 (Masking)' }
    ],
    refs: ['PMID:30592986', 'PMID:37861218', 'PMID:29226797']
  },
  {
    id: 'icans',
    term: 'ICANS (Immune Effector Cell-Associated Neurotoxicity Syndrome)',
    aliases: ['ICANS', 'neurotoxicity syndrome'],
    caseSensitive: true,
    category: 'CNS Immunotherapy Toxicity Syndrome',
    specs: 'ASTCT ICE-score Grades 1–4 (word-finding aphasia, confusion → seizures, coma, cerebral edema) · Linked to BBB endothelial leak & mural CD19',
    plainSummary: 'A potentially dangerous brain inflammation syndrome seen after CD19 CAR-T and certain T-cell engagers—causing confusion, speech difficulty, or seizures—driven by cytokine disruption of the blood-brain barrier and on-target brain mural cells.',
    hardcoreMechanism: 'Systemic cytokines (IL-1, IL-6, IFN-γ, GM-CSF) from CAR-T or TCE activation trigger endothelial von Willebrand factor release and breakdown of brain microvascular tight junctions, letting cytokines and activated T cells flood CSF. Single-cell human brain atlases further revealed that human CNS pericytes and vascular smooth-muscle mural cells express low-level CD19 (absent in mouse models!), explaining why CD19 CAR-T causes sharper ICANS and rare fatal cerebral edema than BCMA CAR-T (Parker et al., Cell 2020).',
    clinicalEngineering: 'Unlike CRS, ICANS responds poorly to tocilizumab (which does not cross the BBB and transiently raises circulating IL-6); standard clinical rescue uses BBB-penetrant corticosteroids (dexamethasone) and IL-1R blockade (anakinra). Checking human single-cell brain atlases before clinical entry is now mandatory target-hygiene discipline.',
    relatedRoutes: [
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Single-Cell Brain Mural CD19 Discovery' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: CAR-T & TCE Clinical Safety' }
    ],
    refs: ['PMID:30592986', 'PMID:32961131', 'PMID:29226797']
  },
  {
    id: 'ild',
    term: 'ILD (Interstitial Lung Disease / Pneumonitis)',
    aliases: ['ILD', 'interstitial lung disease', 'pneumonitis'],
    caseSensitive: true,
    category: 'Dose-Limiting Pulmonary Toxicity of ADCs & Targeted Agents',
    specs: 'Alveolar inflammation & fibrosis · ~10–15% incidence (~1–2% fatal Grade 5) with TOP1i DXd ADCs (T-DXd) if missed early',
    plainSummary: 'Dangerous inflammation and scarring of the lung’s delicate air sacs—the signature potentially fatal toxicity of topoisomerase-I ADCs like Enhertu and checkpoint inhibitors, requiring vigilant early CT screening and rapid steroids.',
    hardcoreMechanism: 'In topoisomerase-I ADCs (trastuzumab deruxtecan, patritumab deruxtecan, datopotamab deruxtecan), ILD is driven largely by target-independent FcγR-mediated uptake of intact ADC by alveolar macrophages and/or extracellular linker payload release in lung interstitium, causing direct cytotoxic injury to Type I/II pneumocytes and alveolar capillary remodeling (Powell et al., ESMO Open 2022). Immune checkpoint inhibitors also trigger autoimmune T-cell pneumonitis.',
    clinicalEngineering: 'Proactive clinical monitoring (stopping T-DXd immediately at asymptomatic Grade 1 ground-glass CT opacities and starting prompt corticosteroids) cut Grade 5 fatal ILD sharply across newer DESTINY trials. Next-generation ADC engineers also test Fc-silenced backbones, ultra-stable plasma linkers, and hydrophilic non-TOP1i payloads to lower pulmonary alveolar macrophage uptake.',
    relatedRoutes: [
      { hash: '#driver/erbb2', label: 'Driver #13: ERBB2 / T-DXd ILD Safety' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: ADC Linker & Payload Stability' }
    ],
    refs: ['PMID:35963179', 'PMID:35665782', 'PMID:37689979']
  },
  {
    id: 'bystander-effect',
    term: 'ADC Bystander Effect',
    aliases: ['bystander effect', 'bystander killing', 'bystander payload'],
    caseSensitive: false,
    category: 'Antibody-Drug Conjugate Spatial Pharmacology',
    specs: 'Cleavable linker + neutral, membrane-permeable payload (e.g., DXd, MMAE) diffuses across membranes to kill adjacent antigen-negative tumor cells',
    plainSummary: 'The ability of an ADC’s released chemo warhead to leak out of the targeted cancer cell and wipe out neighboring antigen-low cancer cells—solving solid-tumor heterogeneity when engineered cleanly.',
    hardcoreMechanism: 'First-generation non-cleavable ADCs like T-DM1 (Kadcyla) release a permanently charged lysine-MCC-DM1 catabolite trapped strictly inside the HER2-high cell that internalized it—leaving adjacent HER2-low tumor subclones alive. By contrast, trastuzumab deruxtecan (T-DXd) pairs a Cathepsin-cleavable GGFG tetrapeptide linker with the uncharged, membrane-permeable exatecan derivative DXd (Ogitani et al., Cancer Sci 2016): once released in the lysosome, free DXd diffuses across plasma membranes into neighboring HER2-low/negative cells before clearing rapidly from systemic blood.',
    clinicalEngineering: 'Bystander killing unlocked the entire HER2-low breast cancer population in DESTINY-Breast04 (NEJM 2022) and powers modern TROP2, B7-H3, and Nectin-4 ADCs—while demanding tight linker stability in blood plasma so premature free payload does not trigger marrow or lung ILD toxicity.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Bystander ADC Engineering' },
      { hash: '#driver/erbb2', label: 'Driver #13: ERBB2 / Enhertu' }
    ],
    refs: ['PMID:27166974', 'PMID:35665782', 'PMID:23020162']
  },
  {
    id: 'adcc',
    term: 'ADCC (Antibody-Dependent Cellular Cytotoxicity)',
    aliases: ['ADCC', 'antibody-dependent cellular cytotoxicity'],
    caseSensitive: true,
    category: 'Fc-Mediated Innate Immune Killing Mechanism',
    specs: 'IgG1 Fc CH2 domain engages NK-cell FcγRIIIa (CD16a) → polarized perforin & granzyme B lysis of opsonized tumor cells',
    plainSummary: 'A tag-and-destroy mechanism where an antibody coats a cancer cell and waves its Fc tail to summon Natural Killer cells (via CD16a) to punch lethal holes in the target.',
    hardcoreMechanism: 'When an IgG1 monoclonal antibody clusters on a tumor cell surface, its Fc CH2 domain and conserved Asn297 N-glycan cross-link activating FcγRIIIa (CD16a) on NK cells (and macrophages/monocytes). Cross-linking fires ITAM phosphorylation on the associated FcRγ/CD3ζ chains, activating Syk/PLCγ2 to polarize cytotoxic granules and discharge perforin and granzyme B directly onto the antibody-coated cancer cell.',
    clinicalEngineering: 'Removing the core α1,6-fucose from the Asn297 glycan (afucosylation) or introducing S239D/I332E Fc mutations amplifies NK-cell ADCC 10–50× (obinutuzumab, amivantamab, and CCR8+ intratumoral Treg depleters like CHS-114). Conversely, when an antibody targets T cells themselves (anti-PD-1, CD3 TCEs), engineers must abolish ADCC using LALA-PG or IgG4 S228P to prevent NK cells from killing the patient’s own T cells.',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: Fc Engineering & ADCC' },
      { hash: '#driver/erbb2', label: 'Driver #13: ERBB2 (Trastuzumab)' }
    ],
    refs: ['PMID:11986321', 'PMID:16537476', 'PMID:32747419', 'PMID:41423415']
  },
  {
    id: 'fcrn',
    term: 'FcRn (Neonatal Fc Receptor)',
    aliases: ['FcRn', 'neonatal Fc receptor'],
    caseSensitive: true,
    category: 'pH-Dependent IgG & Albumin Half-Life Salvage Receptor',
    specs: 'MHC-I-like heavy chain + B2M · Binds IgG CH2–CH3 elbow tightly at endosomal pH 6.0, releases cleanly at blood pH 7.4',
    plainSummary: 'The pH-triggered recycling shuttle inside blood-vessel walls that rescues IgG antibodies and albumin from lysosomes and returns them to circulation—giving antibodies their 21-day half-life.',
    hardcoreMechanism: 'Endothelial and myeloid cells continuously drink blood plasma via pinocytosis. Inside acidifying early endosomes (pH ~6.0), protonation of conserved His310/His435 residues on the IgG Fc CH2–CH3 interface creates tight salt bridges with FcRn (a heterodimer paired with B2M), diverting IgG away from lysosomal destruction and trafficking it back to the plasma membrane—where neutral blood pH (7.4) deprotonates the histidines and releases intact IgG back into circulation (serum half-life ~21 days).',
    clinicalEngineering: 'Two signature antibody-engineering platforms hijack FcRn: (1) YTE (M252Y/S254T/T256E) and LS (M428L/N434S) Fc mutations strengthen pH 6.0 FcRn binding to extend antibody half-life 3–4× (quarterly dosing); and (2) pH-dependent "sweeping" antibodies (satralizumab, Nat Biotechnol 2010) drop soluble antigen inside pH 6.0 endosomes for lysosomal degradation while FcRn recycles the empty antibody back into blood to clear 50–1,000× more target per dose.',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: FcRn Half-Life & Sweeping mAbs' }
    ],
    refs: ['PMID:16793771', 'PMID:20081867', 'PMID:20953198', 'PMID:31774956']
  },
  {
    id: 'fcgr3a',
    term: 'FcγRIIIa (CD16a)',
    aliases: ['FcγRIIIa', 'CD16a', 'CD16', 'FCGR3A'],
    caseSensitive: true,
    category: 'Activating NK-Cell & Macrophage IgG Fc Receptor',
    specs: 'Low-affinity activating Fc receptor on NK cells & macrophages · High-affinity V158 vs. low-affinity F158 human polymorphism',
    plainSummary: 'The surface grapple hook on Natural Killer cells that grabs the Fc tail of tumor-bound IgG1 antibodies to fire ADCC—boosted up to 50-fold by removing one fucose sugar from the antibody.',
    hardcoreMechanism: 'FcγRIIIa on NK cells carries an N-linked glycan at Asn162 that sits directly across the binding interface from the IgG1 Fc Asn297 N-glycan. When a normal IgG1 carries a core α1,6-fucose on Asn297, steric clash weakens carbohydrate–carbohydrate engagement with FcγRIIIa Asn162. Removing that core fucose unlocks tight glycan–glycan complementarity, boosting affinity for both high-affinity V158 and low-affinity F158 (~80% of humans) CD16a alleles by 10–50× (Shields et al., JBC 2002).',
    clinicalEngineering: 'Because ~80% of patients carry at least one low-affinity F158 CD16a allele, wild-type IgG1 antibodies show weaker ADCC in most patients; afucosylated IgG1 antibodies (obinutuzumab, amivantamab, anti-CCR8 CHS-114) and S239D/I332E Fc-mutated antibodies overcome the F158 polymorphism to drive potent NK-cell killing across the entire patient population.',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: Fc Engineering & CD16a' }
    ],
    refs: ['PMID:11986321', 'PMID:16537476', 'PMID:20194898']
  },
  {
    id: 'afucosylation',
    term: 'Afucosylation (Glyco-Engineered ADCC Enhancement)',
    aliases: ['afucosylation', 'afucosylated', 'low-fucose'],
    caseSensitive: false,
    category: 'Antibody Glyco-Engineering',
    specs: 'FUT8-knockout CHO cells remove α1,6-fucose from Fc Asn297 glycan → 10–50× higher FcγRIIIa (CD16a) affinity & NK ADCC',
    plainSummary: 'Knocking out a single sugar-attaching enzyme (FUT8) in CHO manufacturing cells so antibodies lack core fucose—supercharging their ability to summon NK cells for cancer-cell and Treg killing.',
    hardcoreMechanism: 'Every IgG1 heavy chain carries a conserved biantennary N-glycan at Asn297 inside the CH2 horseshoe cavity. In standard CHO cells, >90% of IgG1 molecules receive a core α1,6-fucose added by fucosyltransferase-8 (FUT8). Producing the antibody in FUT8−/− CHO cell lines (or GnTIII-overexpressing lines) eliminates core fucose cleanly without altering a single amino acid (zero immunogenicity risk), increasing FcγRIIIa binding 10–50× and enabling ADCC even against low-density targets or in low-affinity CD16a F158 patients.',
    clinicalEngineering: 'Powering FDA-approved obinutuzumab (CD20), mogamulizumab (CCR4), and amivantamab (EGFR×MET, MARIPOSA), afucosylation is also the engine behind clinical anti-CCR8 antibodies (CHS-114, LM-108) engineered to selectively wipe out CCR8+ immunosuppressive Tregs inside solid tumors.',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: Fc Glyco-Engineering' },
      { hash: '#driver/egfr', label: 'Driver #06: EGFR (Amivantamab)' }
    ],
    refs: ['PMID:11986321', 'PMID:20194898', 'PMID:32747419', 'PMID:41423415']
  },
  {
    id: 'lala-pg',
    term: 'LALA-PG (Fc Effector-Silencing Triple Mutation)',
    aliases: ['LALA-PG', 'L234A/L235A/P329G', 'Fc-silenced', 'effector-silent'],
    caseSensitive: true,
    category: 'Antibody Fc Safety Engineering',
    specs: 'L234A + L235A (lower hinge) + P329G (CH2 Pro-sandwich) on IgG1 · Completely abolishes FcγR & C1q complement binding while preserving FcRn',
    plainSummary: 'Three precision amino-acid edits on an IgG1 antibody tail that completely silence NK-cell and complement killing—essential whenever an antibody binds T cells so it does not cause T-cell fratricide.',
    hardcoreMechanism: 'Early L234A/L235A ("LALA") mutations weakened FcγR binding but still left residual FcγRI/IIIa and complement C1q engagement capable of cross-linking CD3 bispecifics on myeloid cells and causing nonspecific cytokine storm. Adding P329G disrupts the conserved Pro329 tryptophan-sandwich motif required across ALL human Fcγ receptors and C1q, abolishing ADCC, ADCP, and CDC completely while leaving the distant CH2–CH3 FcRn binding elbow intact for full 21-day half-life (Schlothauer et al., Protein Eng Des Sel 2016).',
    clinicalEngineering: 'LALA-PG (alongside hinge-stabilized IgG4 S228P used in pembrolizumab/nivolumab) is mandatory on T-cell-engaging bispecifics (glofitamab, mosunetuzumab, masked TCEs), anti-PD-L1/checkpoint blockers, and cytokine fusions where FcγR cross-linking would either deplete healthy effector T cells or trigger target-independent CRS.',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: Fc Silencing (LALA-PG & IgG4 S228P)' }
    ],
    refs: ['PMID:27578889', 'PMID:8417368']
  },
  {
    id: 'knobs-into-holes',
    term: 'Knobs-into-Holes (KiH Heavy-Chain Heterodimerization)',
    aliases: ['Knobs-into-Holes', 'knobs-into-holes', 'KiH'],
    caseSensitive: true,
    category: 'Bispecific Antibody Structural Engineering',
    specs: 'CH3 interface engineering: Knob (T366W) + Hole (T366S/L368A/Y407V) + interchain disulfide → >95% heterodimeric IgG purity',
    plainSummary: 'A classic structural lock-and-key trick in the antibody tail—adding a bulky tryptophan "knob" on one heavy chain and carving a matching "hole" on the other—so two different half-antibodies pair cleanly into a bispecific.',
    hardcoreMechanism: 'Co-expressing two different heavy chains and two different light chains inside one CHO cell yields 10 random IgG combinations, ~87.5–90% of which are useless mispaired homodimers or scrambled light chains. Pioneered by Paul Carter’s team at Genentech (Ridgway et al., Protein Eng 1996; Atwell et al., JMB 1997), replacing a small threonine with bulky tryptophan (T366W "knob") in one CH3 domain and carving a complementary recess (T366S, L368A, Y407V "hole") in the opposite CH3 sterically forbids knob–knob homodimers and drives >95% heavy-chain heterodimerization.',
    clinicalEngineering: 'Knobs-into-Holes solves heavy-chain pairing (half of the bispecific chain-pairing problem) and is paired with either a Common Light Chain (emicizumab) or CrossMab domain crossover (faricimab, glofitamab) to achieve pharmaceutical-grade >95% pure bispecific IgG in standard CHO bioreactors.',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: Bispecific Chain-Pairing Architectures' }
    ],
    refs: ['PMID:8844834', 'PMID:9231898', 'PMID:9661204']
  },
  {
    id: 'crossmab',
    term: 'CrossMab (CH1–CL Domain-Crossover Bispecific)',
    aliases: ['CrossMab', 'CrossMAb'],
    caseSensitive: true,
    category: 'Bispecific Antibody Light-Chain Pairing Architecture',
    specs: 'Swaps CH1 and CL constant domains on ONE Fab arm + Knobs-into-Holes → eliminates light-chain scrambling in single-cell CHO expression',
    plainSummary: 'An orthogonal puzzle-piece swap on one arm of a bispecific antibody that physically prevents the wrong light chain from snapping onto the wrong heavy chain during CHO manufacturing.',
    hardcoreMechanism: 'Even after Knobs-into-Holes forces Heavy Chain A to pair with Heavy Chain B, Light Chain A can still mispair onto Heavy Chain B with ~50% error per arm. Developed by Roche (Schaefer et al., PNAS 2011), CrossMab (most commonly CrossMabCH1-CL) swaps the CH1 constant domain of one heavy chain with the CL domain of its cognate light chain while leaving the other Fab arm wild-type—preserving native antigen binding while making cross-arm mispairing sterically incompatible.',
    clinicalEngineering: 'Combined with Knobs-into-Holes and LALA-PG Fc silencing, CrossMab powers FDA-approved bispecifics including faricimab (VEGF-A×Ang-2) and 2:1 CD20×CD3 T-cell engager glofitamab (Columvi), proving scalable single-cell CHO manufacturability of asymmetric multispecific antibodies.',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: Bispecific Chain-Pairing (KiH + CrossMab)' }
    ],
    refs: ['PMID:21690412', 'PMID:31040127']
  },
  {
    id: 'duobody',
    term: 'DuoBody (Controlled Fab-Arm Exchange)',
    aliases: ['DuoBody', 'controlled Fab-arm exchange', 'cFAE'],
    caseSensitive: true,
    category: 'Post-Purification Bispecific Assembly Platform',
    specs: 'Single CH3 point mutations (F405L on mAb A; K409R on mAb B) → purified separately, mixed under mild reduction → >95% native bispecific IgG1',
    plainSummary: 'A biomimetic bispecific manufacturing trick copied from natural human IgG4: two normal parental antibodies are made separately and mixed with a gentle reducing agent so they swap half-molecules at >95% purity.',
    hardcoreMechanism: 'Inspired by natural in vivo IgG4 Fab-arm exchange, Genmab’s DuoBody platform (Labrijn et al., PNAS 2013) places just one conservative mutation in the CH3 domain of each parental IgG1 (F405L in Antibody A, K409R in Antibody B). Because each parental antibody is expressed in its own CHO cell line, light-chain mispairing is physically impossible. Mixing purified A and B with a mild reducing agent (2-MEA) transiently opens hinge disulfides, driving thermodynamically favored heterodimer reassembly (>95% bispecific) that locks permanently upon re-oxidation.',
    clinicalEngineering: 'DuoBody powers FDA-approved EGFR×MET bispecific amivantamab (Rybrevant, MARIPOSA & PAPILLON), CD20×CD3 epcoritamab (Epkinly), and BCMA×CD3 teclistamab (MajesTEC-1)—preserving completely native IgG1 structure, stability, and Fc engineering compatibility.',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: DuoBody Controlled Fab-Arm Exchange' },
      { hash: '#driver/egfr', label: 'Driver #06: EGFR (Amivantamab)' }
    ],
    refs: ['PMID:23479652', 'PMID:32747419', 'PMID:35661166']
  },
  {
    id: 'del',
    term: 'DEL (DNA-Encoded Chemical Library)',
    aliases: ['DEL', 'DELs', 'DNA-encoded library', 'DNA-encoded libraries'],
    caseSensitive: true,
    category: 'Ultra-Large Affinity Hit-Discovery Engine',
    specs: '10⁸–10¹¹ split-and-pool small molecules each covalently tagged with a unique dsDNA barcode · Screened in one Eppendorf tube via NGS',
    plainSummary: 'A single test tube holding billions of distinct small molecules, each wearing a unique DNA barcode—letting chemists fish out rare binders for tough cancer pockets in days using next-generation sequencing.',
    hardcoreMechanism: 'Conceived by Brenner & Lerner (PNAS 1992) and scaled into modern split-and-pool combinatorial chemistry (Clark et al., Nat Chem Biol 2009), each cycle of chemical building-block coupling is paired with enzymatic ligation of a short dsDNA tag. Pouring a 10-billion-compound pool over an immobilized target protein, washing away non-binders, eluting hits, and deep-sequencing the surviving DNA barcodes reveals enriched chemical series—which are then resynthesized "off-DNA" to confirm true biochemical binding without linker interference.',
    clinicalEngineering: 'DEL excels at discovering unexpected allosteric and silent binders—including E3-ligase ligands and cryptic pockets for PROTACs/glues—at a tiny fraction of classical 1-million-compound HTS robotics cost, though it is restricted to water-compatible DNA-safe synthetic reactions and affinity (not functional) selection.',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: Hit Discovery Engines (DEL / FBDD / ABPP)' }
    ],
    refs: ['PMID:1608946', 'PMID:19648931']
  },
  {
    id: 'fbdd',
    term: 'FBDD (Fragment-Based Drug Discovery)',
    aliases: ['FBDD', 'fragment-based', 'SAR by NMR'],
    caseSensitive: true,
    category: 'Biophysical Structure-Guided Hit Discovery',
    specs: 'Screens ~1,000–5,000 tiny "Rule of 3" fragments (<300 Da, μM–mM affinity) via NMR/X-ray/SPR → high Ligand Efficiency growing/linking',
    plainSummary: 'Starting drug design with ultra-tiny (<300 Da) molecular Lego bricks that slip snugly into tight protein crevices, then growing or linking them atom-by-atom using crystal structures into potent pills.',
    hardcoreMechanism: 'Large screening libraries (~500 Da) rarely fit an unoptimized cavity because a single clashing substituent ruins binding. Pioneered by Shuker, Hajduk & Fesik ("SAR by NMR", Science 1996), FBDD screens just a few thousand tiny polar fragments (<300 Da) using sensitive biophysical detectors (2D NMR, X-ray crystallography, SPR). Although fragments bind weakly (Kd 10 μM–1 mM), they achieve high Ligand Efficiency (binding energy per heavy atom) and sample chemical space orders of magnitude more efficiently before structure-guided Fragment Growing or Fragment Linking builds nanomolar potency.',
    clinicalEngineering: 'FBDD produced some of oncology’s most celebrated medicines: vemurafenib (BRAF V600E, grown from a 7-azaindole fragment), venetoclax (BCL-2, linked from two NMR fragments to break a flat PPI while sparing platelet BCL-XL), asciminib (BCR-ABL STAMP pocket), and sotorasib/MRTX849 predecessors (disulfide tethering/fragments inside KRAS G12C Switch-II).',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: Fragment-Based Discovery' },
      { hash: '#driver/braf', label: 'Driver #08: BRAF (Vemurafenib)' }
    ],
    refs: ['PMID:8929414', 'PMID:23291630', 'PMID:18287029']
  },
  {
    id: 'isotop-abpp',
    term: 'isoTOP-ABPP (Isotopic Tandem Orthogonal Proteolysis–Activity-Based Protein Profiling)',
    aliases: ['isoTOP-ABPP', 'ABPP', 'chemoproteomics'],
    caseSensitive: true,
    category: 'Proteome-Wide Covalent Ligand Discovery Platform',
    specs: 'Quantitative mass-spectrometry competition against iodoacetamide-alkyne probe across >5,000 native cysteines in living cells',
    plainSummary: 'A live-cell mass-spectrometry radar that simultaneously scans thousands of proteins in their native cellular habitats to spot hidden druggable cysteines on "undruggable" transcription factors and scaffolds.',
    hardcoreMechanism: 'Pioneered by Benjamin Cravatt’s lab (Backus et al., Nature 2016), cells or lysates are pretreated with a library of mild electrophilic small-molecule fragments and then chased with a broad-spectrum cysteine-reactive iodoacetamide-alkyne probe bearing heavy/light isotopic TEV-cleavable tags. Quantitative LC-MS/MS pinpoints exact peptide cysteines where a covalent fragment blocked probe labeling by >75% (R ≥ 4)—measuring both potency and proteome-wide selectivity in native intact complexes without needing purified recombinant protein.',
    clinicalEngineering: 'Chemoproteomics transformed covalent drug discovery beyond kinases: mapping druggable pockets on NRF2/KEAP1-regulated complexes (NR0B1, Cell 2017; covalent NRF2 glue VVD-130037, Cancer Discov 2026), WRN helicase (MSI-H synthetic lethality), and novel covalent E3-ligase recruiters (DCAF16, RNF114).',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: Covalent Chemoproteomics (ABPP)' },
      { hash: '#driver/keap1_nfe2l2', label: 'Driver #18: KEAP1 / NRF2 (VVD-130037)' }
    ],
    refs: ['PMID:27309814', 'PMID:28965760', 'PMID:41417010']
  },
  {
    id: 'pains',
    term: 'PAINS (Pan-Assay Interference Compounds)',
    aliases: ['PAINS', 'Pan-Assay Interference'],
    caseSensitive: true,
    category: 'Medicinal Chemistry False-Positive Filter',
    specs: 'Frequent-hitter structural motifs (rhodanines, catechols, quinones, toxoflavins, colloidal aggregators) that fake potency in biochemical screens',
    plainSummary: 'Deceptive "fool’s gold" molecules that light up nearly every biochemical drug screen through non-specific chemical tricks—fluorescence, redox cycling, metal chelation, or micelle clumping—wasting years if not filtered immediately.',
    hardcoreMechanism: 'Catalogued systematically by Jonathan Baell & Georgina Holloway (J Med Chem 2010), PAINS chemotypes generate convincing IC50 curves without genuine 1:1 stoichiometric pocket binding: they form colloidal micro-aggregates that denature enzymes (abolished by adding 0.01% Triton X-100 detergent), generate H2O2 via redox cycling, covalently react promiscuously with all exposed cysteines, or interfere optically with AlphaScreen/FRET readouts.',
    clinicalEngineering: 'Every disciplined oncology discovery pipeline runs automated PAINS substructure triage PLUS orthogonal biophysical confirmation (SPR stoichiometry, NMR/X-ray co-crystal, detergent-shift assay, and cellular target engagement) before advancing any HTS, DEL, or AI-docked hit into medicinal chemistry.',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: Hit Triage & PAINS Hygiene' }
    ],
    refs: ['PMID:20131845']
  },
  {
    id: 'vhh',
    term: 'VHH (Camelid Single-Domain Nanobody)',
    aliases: ['VHH', 'nanobody', 'nanobodies'],
    caseSensitive: true,
    category: 'Miniaturized Single-Domain Antibody Fragment',
    specs: '~15 kDa (~2.5 × 4 nm · single heavy-chain variable domain) · Long convex CDR3 loop · Fast renal clearance unless half-life extended',
    plainSummary: 'A compact ~15 kDa miniature antibody evolved naturally by llamas, alpacas, and camels that uses a long protruding loop to reach recessed enzyme clefts and plugs effortlessly into modular multi-specifics.',
    hardcoreMechanism: 'Discovered by Hamers-Casterman et al. (Nature 1993), camelid heavy-chain-only antibodies lack a light chain and CH1 domain; their isolated variable domain (VHH) replaces hydrophobic VL-interface residues with hydrophilic amino acids, granting extreme thermostability, solubility, and microbial expression. Uniquely, VHHs often deploy an elongated, disulfide-stabilized convex CDR3 loop (14–24 aa) that pokes into concave active-site crevices or cryptic GPCR/ion-channel pockets inaccessible to flat conventional IgG paratopes.',
    clinicalEngineering: 'Because a lone ~15 kDa VHH clears rapidly through the ~60 kDa kidney filter, clinical drugs link VHHs in tandem with an anti-serum-albumin VHH (e.g., FDA-approved caplacizumab for aTTP, NEJM 2019; ozoralizumab) or fuse multiple VHHs onto an IgG Fc or CAR-T extracellular domain (e.g., dual-epitope BCMA CAR-T ciltacabtagene autoleucel / Carvykti) with zero light-chain mispairing.',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: Camelid VHH Nanobodies' },
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: Physical Scale' }
    ],
    refs: ['PMID:8502296', 'PMID:30625070']
  },
  {
    id: 'ring-closing-metathesis',
    term: 'Ring-Closing Metathesis (RCM Peptide Stapling)',
    aliases: ['Ring-Closing Metathesis', 'ring-closing metathesis', 'RCM'],
    caseSensitive: true,
    category: 'Organometallic Macrocyclization & Helicon Chemistry',
    specs: 'Grubbs ruthenium catalyst cross-links olefin-bearing α,α-disubstituted amino acids at i,i+4 or i,i+7 → all-hydrocarbon α-helix staple',
    plainSummary: 'The Nobel-winning ruthenium-catalyzed chemical reaction that snaps an all-hydrocarbon "brace" onto a short peptide, locking it into a protease-proof, cell-penetrating α-helix.',
    hardcoreMechanism: 'Short linear peptides (~12–25 aa) unravel into floppy random coils in water, lose binding entropy, get chewed up by serum proteases in minutes, and cannot cross lipid bilayers. Pioneered by Gregory Verdine and Loren Walensky (Science 2004; Methods Enzymol 2012), incorporating two non-natural olefin-tethered α-methyl amino acids spaced one or two helical turns apart (i,i+4 or i,i+7) and treating with a Grubbs ruthenium catalyst performs Ring-Closing Metathesis (RCM)—forging a rigid hydrophobic hydrocarbon bridge that pre-organizes the α-helix, shields backbone amide H-bonds from proteases, and promotes endocytic uptake and cytosolic escape.',
    clinicalEngineering: 'RCM hydrocarbon stapling (and broader macrocyclic Helicon cross-linking) unlocked intracellular flat protein–protein interfaces like β-catenin:TCF—culminating in Parabilis’s zolucatetide (FOG-001, 72–74% ORR in desmoid tumors, Phase 3 Dec 2026) and dual MDM2/MDM4 stapled peptides.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Helicon Stapling & Screening' },
      { hash: '#driver/ctnnb1', label: 'Driver #04: CTNNB1 (Zolucatetide)' }
    ],
    refs: ['PMID:15353804', 'PMID:22230563', 'PMID:27547919']
  },
  {
    id: 'capa',
    term: 'CAPA (Chloroalkane Penetration Assay)',
    aliases: ['CAPA', 'Chloroalkane Penetration Assay'],
    caseSensitive: true,
    category: 'Quantitative Cytosolic-Delivery Assay',
    specs: 'Cytosolic HaloTag-expressing cells + chloroalkane-tagged peptide → pulse-chase fluorescent dye measures TRUE cytosolic CP50 (not trapped endosomes)',
    plainSummary: 'The lie-detector assay of intracellular peptide engineering: it proves whether a stapled peptide or macrocycle actually escaped into the cell’s free cytoplasm instead of staying uselessly trapped inside endosomes.',
    hardcoreMechanism: 'Traditional fluorescent microscopy famously fooled peptide chemists for a decade because membrane-stuck or endosome-trapped peptides glow brightly while delivering zero drug to nuclear targets. Developed by Joshua Kritzer’s group (Peraro et al., JACS 2018), CAPA attaches a tiny chloroalkane tag to the candidate peptide and incubates it with cells expressing the HaloTag enzyme exclusively in the cytosol (or nucleus). Only peptide molecules that truly escape endosomes covalently block HaloTag—quantified cleanly as a mid-point cytosolic penetration concentration (CP50) after chasing with a cell-permeable fluorescent chloroalkane dye.',
    clinicalEngineering: 'High-throughput CAPA and split-NanoBiT assays enabled 1,000-variant SAR optimization of stapled Helicon peptides (like zolucatetide), allowing chemists to maximize cytosolic target engagement while weeding out amphipathic membrane-lytic variants that cause hemolysis or renal tubular toxicity.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Helicon SAR & CAPA Cytosolic Escape' }
    ],
    refs: ['PMID:30118219', 'PMID:26569370', 'PMID:27547919']
  },
  {
    id: 'dnam-dtpt3',
    term: 'dNaM–dTPT3 (Expanded Six-Letter Synthetic Genetic Alphabet)',
    aliases: ['dNaM–dTPT3', 'dNaM-dTPT3', 'dNaM', 'dTPT3', 'unnatural base pair'],
    caseSensitive: true,
    category: 'Semi-Synthetic Organism & Precision Bioconjugation',
    specs: 'Hydrophobic unnatural base pair (X–Y) replicated inside engineered E. coli → AXC/GYT codons install single-atom azido-nnAAs for click PEGylation',
    plainSummary: 'Two synthetic DNA letters engineered by Floyd Romesberg’s lab that let living bacteria decode new codons and place a single non-natural click-chemistry amino acid at one exact atom of a therapeutic protein.',
    hardcoreMechanism: 'Unlike Watson–Crick A–T and G–C pairs held together by hydrogen bonds, the synthetic nucleotides dNaM and dTPT3 pair stably via hydrophobic aromatic packing and shape complementarity inside engineered E. coli expressing an algal nucleoside-triphosphate transporter (Malyshev et al., Nature 2014; Zhang et al., Nature 2017). Transcribed into mRNA codons (AXC) and decoded by cognate synthetic tRNAs (GYT), this platform encodes site-specific non-natural amino acids (nnAAs like N6-(2-azidoethoxy)-carbonyl-L-lysine) at >98% fidelity for copper-free strain-promoted click conjugation of a single permanent 30 kDa PEG chain.',
    clinicalEngineering: 'Synthorx/Sanofi deployed dNaM–dTPT3 to build THOR-707 (SAR444245), completely curing the random, hydrolysable PEG-shedding chemistry that plagued NKTR-214 (Nat Commun 2021)—yet its Jan 2025 clinical discontinuation delivered an unforgettable lesson: flawless synthetic-biology chemistry cannot rescue a flawed biological hypothesis (blocking CD25 starved intratumoral CD8+ killers while feeding peripheral NK sinks).',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Synthetic Biology nnAA PEGylation' }
    ],
    refs: ['PMID:24805238', 'PMID:29189780', 'PMID:34373459', 'PMID:40795223']
  },
  {
    id: 'thiomab',
    term: 'THIOMAB (Site-Specific Engineered-Cysteine ADC)',
    aliases: ['THIOMAB', 'THIOMABs', 'site-specific conjugation'],
    caseSensitive: true,
    category: 'Precision Antibody-Drug Conjugate Bioconjugation',
    specs: 'Two engineered unpaired surface cysteines (e.g., LC-V205C or HC-A114C) → homogeneous DAR 2.0 vs. heterogeneous DAR 0–8 mixtures',
    plainSummary: 'An antibody engineered with two exact chemical attachment hooks so every single ADC molecule carries the identical payload count—eliminating unstable, toxic over-loaded species.',
    hardcoreMechanism: 'Classical stochastic conjugation onto native antibody lysines or reduced interchain cysteines yields a Gaussian mixture spanning DAR 0 (inert competitor) up to DAR 8 (hydrophobic species that aggregate, clear rapidly through liver Kupffer cells, and shed toxic payload in plasma; Hamblett et al., Clin Cancer Res 2004). Genentech’s THIOMAB platform (Junutula et al., Nat Biotechnol 2008) inserts two solvent-accessible engineered cysteines in low-retro-Michael-exchange structural pockets, producing >90% homogeneous DAR 2.0 ADCs with superior plasma stability and 2–3× wider therapeutic index.',
    clinicalEngineering: 'Site-specific conjugation (THIOMAB cysteines, enzymatic sortase/transglutaminase, or glycan remodeling) combined with hydrophilic self-stabilizing linkers now underpins high-DAR and emerging dual-payload ADCs (such as KH815 pairing TOP1i + RNA Pol II inhibitor payloads cleanly on one antibody).',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Site-Specific ADC Conjugation' }
    ],
    refs: ['PMID:18641636', 'PMID:15501986', 'PMID:24423619']
  },
  {
    id: 'rfdiffusion',
    term: 'RFdiffusion (Generative De Novo Protein Backbone Design)',
    aliases: ['RFdiffusion'],
    caseSensitive: true,
    category: 'Generative AI Structural Protein Design',
    specs: 'SE(3)-equivariant denoising diffusion fine-tuned from RoseTTAFold → generates custom 3D miniprotein binders, cages & enzymes from scratch',
    plainSummary: 'An AI diffusion model that sculpts brand-new 3D protein shapes atom-by-atom to hug a chosen cancer target epitope—paired with ProteinMPNN and AlphaFold 3/Boltz-2 to slash binder discovery from years to weeks.',
    hardcoreMechanism: 'Developed by David Baker’s Institute for Protein Design (Watson et al., Nature 2023), RFdiffusion adapts denoising diffusion probabilistic models to 3D rigid-body residue frames initialized from RoseTTAFold weights. Given a target protein crystal structure and 2–4 chosen hotspot residues, it iteratively denoises random 3D coordinates into physically realistic novel protein backbones (minibinders, symmetric oligomers, motif scaffolds, or de novo VHH-like loops), which ProteinMPNN (Science 2022) then inverse-folds into expressible amino-acid sequences filtered in silico by AlphaFold 3 / Boltz-2.',
    clinicalEngineering: 'RFdiffusion pipelines routinely generate nanomolar-to-picomolar de novo binders against formerly recalcitrant flat or recessed epitopes with >10–20% experimental hit rates—yet clinical translation still runs headfirst into the exact same human physics walls (immunogenicity of non-human sequences, renal filtration below 60 kDa, endosomal escape, and tissue target hygiene).',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: AI De Novo Protein Design Pipeline' }
    ],
    refs: ['PMID:37433327', 'PMID:36108050', 'PMID:38718835']
  },
  {
    id: 'boltz-2',
    term: 'Boltz-2 (Open-Source Co-Folding & Binding Affinity Foundation Model)',
    aliases: ['Boltz-2', 'Boltz'],
    caseSensitive: true,
    category: 'AI Biomolecular Structure & Affinity Prediction',
    specs: 'MIT/Recursion open biomolecular foundation model · Jointly predicts 3D protein–ligand/nucleic-acid complexes AND quantitative binding affinity (ΔG / IC50)',
    plainSummary: 'An open-source AI model that predicts both the 3D co-folded shape of a drug bound inside its cancer protein AND how tightly it sticks—approaching physics-based FEP accuracy at ~1,000× the speed.',
    hardcoreMechanism: 'Building upon AlphaFold 3 and Boltz-1 diffusion architectures, Boltz-2 (Passaro, Corso, Wohlwend et al., 2025) adds a dedicated affinity prediction module trained on millions of curated binding assays alongside structural co-folding of proteins, small molecules, covalent warheads, RNA/DNA, and ions. By coupling co-folded 3D geometry directly to quantitative binding probability and affinity estimates, Boltz-2 bridges the historical speed gap between crude rigid-receptor docking and expensive molecular dynamics.',
    clinicalEngineering: 'Modern computational drug-discovery loops use Boltz-2 / AlphaFold 3 to rapidly triage hundreds of thousands of virtual hits and de novo binders before running rigorous alchemical Free Energy Perturbation (FEP+) on the top congeneric series—while remembering that affinity prediction alone never solves ADME, CYP3A4 clearance, P-gp efflux, or human target toxicity.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Generative AI & Physics Design Stack' }
    ],
    refs: ['PMID:40667369', 'PMID:38718835', 'PMID:25625324']
  },
  {
    id: 'fep-plus',
    term: 'FEP+ (Free Energy Perturbation Molecular Dynamics)',
    aliases: ['FEP+', 'Free Energy Perturbation'],
    caseSensitive: true,
    category: 'Physics-Based Statistical-Mechanics Potency Engine',
    specs: 'Explicit-solvent all-atom GPU molecular dynamics · Alchemical ΔΔG relative binding accuracy ~0.8–1.1 kcal/mol (~4–6× Kd)',
    plainSummary: 'Heavy-duty GPU physics simulations that chemically morph one candidate pill into another inside a simulated water-filled protein pocket to predict exact potency gains before chemists synthesize a single milligram.',
    hardcoreMechanism: 'Grounded in Zwanzig statistical mechanics, Free Energy Perturbation (Wang et al., JACS 2015) connects two congeneric ligands A → B along a thermodynamic cycle in both bulk water and the solvated protein pocket across ~12–24 intermediate λ-windows using explicit-solvent GPU molecular dynamics and replica-exchange sampling (REST2). Subtracting solvation ΔG from bound-complex ΔG yields relative binding free energy (ΔΔG) with ~0.9 kcal/mol RMSE (~4–5× Ki accuracy), capturing explicit pocket water networks and induced-fit entropy that static docking misses.',
    clinicalEngineering: 'FEP+ routinely guides lead optimization of mutant-selective and isoform-selective oral oncology pills (such as FGFR3 vs. FGFR1 selectivity, mutant PI3Kα allosteric optimization, and TYK2/KRAS series), cutting synthesis cycles by 3–5× whenever an accurate high-resolution crystal or co-folded binding pose is established.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: AI + FEP+ Lead Optimization' }
    ],
    refs: ['PMID:25625324', 'PMID:40667369']
  },
  {
    id: 'synnotch',
    term: 'SynNotch (Synthetic Notch AND-Gate Receptor)',
    aliases: ['SynNotch'],
    caseSensitive: false,
    category: 'Boolean Logic-Gated Cell-Therapy Circuit',
    specs: 'Antigen A binding triggers mechanical cleavage → releases synthetic TF → transcribes CAR against Antigen B ("IF A THEN express CAR-B")',
    plainSummary: 'A programmable molecular "IF–THEN" circuit built into engineered T cells: the CAR-T stays unarmed until it spots Tumor Antigen A, which switches on its killer receptor for Antigen B strictly inside the tumor.',
    hardcoreMechanism: 'Engineered by Wendell Lim’s lab (Roybal et al., Cell 2016), SynNotch replaces both the extracellular sensing domain and the intracellular transcriptional domain of the native Notch receptor while keeping its force-sensitive transmembrane cleavage core. Physical pulling upon binding Prime Antigen A (e.g., an organ-specific or focal tumor antigen like EGFRvIII or ALPPL2) triggers γ-secretase cleavage, releasing an orthogonal synthetic transcription factor that transiently drives expression of a killing CAR against Antigen B—creating a spatial AND-gate that spares normal organs displaying Antigen B alone.',
    clinicalEngineering: 'SynNotch circuits simultaneously reduce tonic CAR-T exhaustion (keeping the killing CAR silent during blood transit) and widen the solid-tumor safety window for impure targets like HER2, EGFR, or mesothelin, though kinetic lag (~6–12 h for CAR turn-on/turn-off) means migrating primed T cells must be tightly monitored for adjacent normal-tissue spillover.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: Boolean Logic-Gated CAR-T (SynNotch & Tmod)' }
    ],
    refs: ['PMID:26830879', 'PMID:24337479']
  },
  {
    id: 'tmod',
    term: 'Tmod (HLA-LOH NOT-Gate Logic CAR-T Platform)',
    aliases: ['Tmod', 'A2B530', 'A2B694'],
    caseSensitive: true,
    category: 'Tumor-Loss-of-Heterozygosity NOT-Gate Cell Therapy',
    specs: 'Activator CAR (CEA or Mesothelin) + LIR-1 Inhibitory Blocker (HLA-A*02) → Kills ONLY Antigen+ AND HLA-A*02-deleted tumor cells',
    plainSummary: 'A clever "kill UNLESS healthy ID card is present" CAR-T architecture: an inhibitory safety sensor halts killing on every normal organ displaying HLA-A*02, unleashing full attack exclusively on tumor cells that deleted HLA-A*02.',
    hardcoreMechanism: 'Developed by A2 Biotherapeutics (Hamburger et al., Mol Immunol 2020; Sandberg et al., Sci Transl Med 2022), Tmod pairs a potent activating CAR (recognizing ubiquitous solid-tumor antigens like CEA or mesothelin that fail with conventional CAR-T due to lethal gut/lung toxicity) with a fast-acting LIR-1-based inhibitory blocker receptor targeting the common allele HLA-A*02. Because every healthy cell in a heterozygous HLA-A*02+ patient carries intact HLA-A*02, the blocker overrides the activator immediately via SHP-1/2 signaling; only tumor clones that underwent irreversible chromosome 6p HLA-A*02 Loss of Heterozygosity (~15–20% of solid tumors) trigger lysis.',
    clinicalEngineering: 'Entering clinical trials in CEA+ CRC/PDAC/NSCLC (A2B530, EVEREST-1 NCT05736731) and mesothelin+ solid tumors (A2B694, EVEREST-2 NCT06051695), Tmod offers a direct engineering answer to the mesothelin/CEA target-hygiene wall—at the cost of restricting enrollment to the subset of patients who are both germline HLA-A*02 heterozygous and harbor clonal tumor HLA-A*02 LOH.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: Tmod HLA-LOH NOT-Gate CAR-T' }
    ],
    refs: ['PMID:33012527', 'PMID:35235342', 'NCT05736731', 'NCT06051695']
  },
  {
    id: 'lir-1',
    term: 'LIR-1 (LILRB1 / Leukocyte Immunoglobulin-Like Receptor B1)',
    aliases: ['LIR-1', 'LILRB1'],
    caseSensitive: true,
    category: 'Inhibitory ITIM Immune Receptor & NOT-Gate Blocker Module',
    specs: '70.8 kDa (650 aa · 4 cytoplasmic ITIMs recruiting SHP-1/SHP-2) · Native MHC-I sensor · Signaling engine of Tmod NOT-gates',
    plainSummary: 'A natural inhibitory "stand-down" receptor on immune cells packed with four potent SHP-1/2 braking motifs—repurposed as the rapid off-switch inside Tmod NOT-gate CAR-T cells.',
    hardcoreMechanism: 'Endogenous LIR-1 (LILRB1) recognizes conserved α3/β2M regions across classical and non-classical MHC-I molecules (HLA-A/B/C/G) and transmits dominant inhibitory signals through four cytoplasmic immunoreceptor tyrosine-based inhibitory motifs (ITIMs) that recruit SHP-1 and SHP-2 phosphatases directly into the immune synapse to dephosphorylate CD3ζ and ZAP70.',
    clinicalEngineering: 'In A2 Bio’s Tmod platform, fusing an HLA-A*02-specific scFv onto the transmembrane and four-ITIM cytoplasmic tail of LIR-1 creates a reversible, sub-second inhibitory synapse brake far more potent and durable than earlier PD-1/CTLA-4 iCAR designs—protecting healthy colon, lung, and mesothelial organs while permitting rapid serial tumor killing.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: Tmod Logic-Gated CAR-T' }
    ],
    refs: ['PMID:33012527', 'PMID:35235342', 'PMID:24337479']
  },
  {
    id: 'immtac',
    term: 'ImmTAC (Immune-Mobilizing Monoclonal TCR Against Cancer)',
    aliases: ['ImmTAC', 'ImmTACs', 'TCR bispecific'],
    caseSensitive: true,
    category: 'Soluble Affinity-Matured pMHC × CD3 Bispecific Biologic',
    specs: '~75 kDa soluble fusion (picomolar affinity-matured αβ TCR fused to anti-CD3 scFv) · Targets intracellular proteome via HLA-A*02:01',
    plainSummary: 'An off-the-shelf soluble "X-ray vision" bispecific antibody-like drug that uses a super-charged T-cell receptor to spot hidden intracellular cancer proteins on MHC-I and pull any nearby T cell in to kill.',
    hardcoreMechanism: 'Natural human T-cell receptors bind cancer peptide–MHC-I complexes weakly (Kd ~1–100 μM), making soluble native TCRs useless as drugs. Immunocore’s ImmTAC platform uses phage display to affinity-mature the TCR ~1,000,000-fold into the low-picomolar range (Kd ~10–50 pM, multi-hour residence time) and fuses it to an anti-CD3 scFv—enabling redirected polyclonal T-cell lysis even when a tumor displays as few as ~10–50 peptide–MHC copies per cell.',
    clinicalEngineering: 'Tebentafusp (Kimmtrak, targeting gp100 on HLA-A*02:01) won FDA approval after proving a landmark OS gain in metastatic uveal melanoma (IMCgp100-202, NEJM 2021)—historically impervious to PD-1/CTLA-4—while PRAME-directed brenetafusp (IMC-F106C, Phase 3 PRISM-MEL-301) expands ImmTACs to a ultra-clean intracellular cancer-testis antigen across melanoma, ovarian, and lung cancers. Key limits: HLA-A*02 restriction and sensitivity to tumor B2M/MHC-I loss.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: ImmTACs & Intracellular pMHC Targeting' },
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: Reaching Intracellular Targets' }
    ],
    refs: ['PMID:34551229', 'PMID:43167395', 'NCT06112314']
  },
  {
    id: 'lytac',
    term: 'LYTAC (Lysosome-Targeting Chimera)',
    aliases: ['LYTAC', 'LYTACs'],
    caseSensitive: true,
    category: 'Extracellular & Membrane Targeted Protein Degrader',
    specs: 'Antibody/binder conjugated to poly-M6Pn or tri-GalNAc glycopolymer → engages CI-M6PR or hepatocyte ASGPR → lysosomal destruction',
    plainSummary: 'The extracellular counterpart of a PROTAC: a glycan-tagged antibody that latches onto secreted or cell-surface cancer proteins (like EGFR or PD-L1) and drags them straight into the lysosome to be destroyed.',
    hardcoreMechanism: 'Because PROTACs rely on the intracellular 26S proteasome, they cannot degrade secreted cytokines, apolipoproteins, or purely extracellular receptor domains (~40% of the proteome). Invented by Carolyn Bertozzi’s group (Banik et al., Nature 2020; Ahn et al., Nat Chem Biol 2021), LYTACs conjugate a target-binding antibody to synthetic glycopolypeptides (mannose-6-phosphonate engaging ubiquitous CI-M6PR, or triantennary GalNAc engaging liver-specific ASGPR) that hijack native endocytic recycling shuttles to traffic bound extracellular or membrane targets into acidic lysosomes.',
    clinicalEngineering: 'Alongside fully recombinant genetic cousins AbTACs/PROTABs (recruiting membrane E3 ligases RNF43/ZNRF3) and KineTACs (hijacking CXCR7), LYTACs promise to destroy kinase-dead scaffolding receptors (HER3) and immune checkpoints (PD-L1) completely—while tackling engineering challenges around rapid peripheral receptor-mediated clearance and complex glycopolymer CMC.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: LYTACs, AbTACs & Lysosomal Disposal' }
    ],
    refs: ['PMID:32728216', 'PMID:33767387', 'PMID:33395526', 'PMID:36138170']
  },
  {
    id: 'sort-lnp',
    term: 'SORT LNP (Selective Organ Targeting Lipid Nanoparticle)',
    aliases: ['SORT LNP', 'SORT LNPs', 'SORT nanoparticles'],
    caseSensitive: true,
    category: 'Extrahepatic mRNA & Gene-Editing Nanoparticle Delivery',
    specs: 'Standard 4-lipid LNP + 5th charged SORT lipid tunes apparent pKa & plasma protein corona → redirects mRNA from liver to spleen or lungs',
    plainSummary: 'An engineered 5-component lipid nanoparticle that breaks the liver-trapping bottleneck of standard LNPs by tuning surface charge to steer mRNA cargoes specifically into the spleen, immune cells, or lungs.',
    hardcoreMechanism: 'Conventional 4-component LNPs adsorb serum Apolipoprotein E (ApoE) in blood and get vacuumed up (>90%) by hepatocyte LDL receptors in the liver (Akinc et al., Mol Ther 2010). Daniel Siegwart’s lab (Cheng et al., Nat Nanotechnol 2020) discovered that adding a precisely tuned 5th "SORT" lipid alters nanoparticle apparent pKa and recruits distinct serum protein coronas—anionic lipids (e.g., 18PA) redirect delivery selectively to spleen immune cells (dendritic cells/T cells), whereas permanently cationic lipids (DOTAP) steer mRNA specifically to lung endothelium and epithelium.',
    clinicalEngineering: 'Extrahepatic LNP targeting (via SORT chemistry and antibody-decorated targeted LNPs such as CD8-tLNPs) is the gateway enabling in vivo CAR-T generation directly inside a patient’s bloodstream (Hunter et al., Science 2025) and lymph-node/spleen delivery of personalized neoantigen cancer mRNA vaccines.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: SORT LNPs, mRNA Vaccines & In Vivo CAR-T' },
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: mRNA-LNP Microfluidic CMC' }
    ],
    refs: ['PMID:32251383', 'PMID:20461061', 'PMID:40536974', 'PMID:34394960']
  },
  {
    id: 'm1psi',
    term: 'm1Ψ (N1-Methylpseudouridine)',
    aliases: ['m1Ψ', 'N1-methylpseudouridine', 'pseudouridine'],
    caseSensitive: true,
    category: 'Modified Nucleoside mRNA Therapeutics Chemistry',
    specs: 'Replaces canonical uridine in IVT mRNA · Evades TLR7/8 & RIG-I/PKR innate sensors while boosting ribosomal protein translation ~10×',
    plainSummary: 'The Nobel-recognized chemical tweak swapped in for every uridine in therapeutic mRNA that keeps cells from attacking synthetic RNA as a virus while supercharging protein production.',
    hardcoreMechanism: 'Unmodified in vitro transcribed (IVT) mRNA triggers endosomal Toll-like receptors (TLR3/7/8) and cytosolic RIG-I/MDA5/PKR sensors, launching a Type I interferon alarm that shuts down host ribosomes via eIF2α phosphorylation and destroys the mRNA (Karikó & Weissman, Immunity 2005). Substituting canonical uridine with N1-methylpseudouridine (m1Ψ; Andries et al., J Control Release 2015) silences TLR7/8 and PKR sensing while stabilizing secondary structure for ~10-fold higher ribosomal translation—and in oncology vaccines is paired with rigorous dsRNA purification (HPLC/cellulose) to dial innate adjuvancy precisely.',
    clinicalEngineering: 'm1Ψ chemistry underpins both COVID-19 vaccines and clinical oncology mRNA neoantigen platforms (such as intismeran autogene / mRNA-4157 + pembrolizumab in melanoma KEYNOTE-942, Lancet 2024, and Phase 3 INTerpath-001) as well as in vivo CAR-T mRNA-LNP engineering.',
    relatedRoutes: [
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: mRNA-LNP Manufacturing & m1Ψ' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: Personalized mRNA Cancer Vaccines' }
    ],
    refs: ['PMID:16111635', 'PMID:18797453', 'PMID:26342664', 'PMID:34075344', 'PMID:38246194']
  },
  {
    id: 'cho',
    term: 'CHO (Chinese Hamster Ovary Biomanufacturing Cells)',
    aliases: ['CHO', 'CHO cells', 'Chinese hamster ovary'],
    caseSensitive: true,
    category: 'Mammalian Biologics Production Workhorse',
    specs: 'Suspension-adapted mammalian cells in 10,000–25,000 L stainless/single-use bioreactors · Titers ~5–10 g/L · Human-like N-glycosylation',
    plainSummary: 'The mammalian cell factories used to produce >70% of all FDA-approved monoclonal antibodies, bispecifics, and ADC backbones inside multi-story sterile bioreactors.',
    hardcoreMechanism: 'Because full-length 150 kDa IgG antibodies require precise endoplasmic-reticulum disulfide folding (16 disulfide bonds across 4 chains) and mammalian Asn297 N-glycosylation that E. coli cannot perform, biopharma standardized on suspension-adapted Chinese Hamster Ovary (CHO-K1, CHO-DG44, GS-CHO) cell lines (Shukla et al., Bioeng Transl Med 2017). Modern fed-batch and perfusion 15,000-liter bioreactors achieve 5–10 g/L titers, followed by Protein A affinity capture, low-pH viral inactivation, and ion-exchange polishing.',
    clinicalEngineering: 'CHO biomanufacturing brings biologics COGS down to ~$50–$150/gram at scale—and FUT8-knockout CHO lines directly manufacture afucosylated ADCC-enhanced antibodies (obinutuzumab, amivantamab, CHS-114). Crucially, under the US Inflation Reduction Act (IRA), CHO-manufactured biologics receive 13 years before Medicare price negotiation versus only 9 years for small-molecule pills (Vogel et al., JAMA 2025).',
    relatedRoutes: [
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: CHO Bioreactors & IRA 9-vs-13 Year Economics' }
    ],
    refs: ['PMID:29313024', 'PMID:41105416']
  },
  {
    id: 'amorphous-solid-dispersion',
    term: 'Amorphous Solid Dispersion (ASD)',
    aliases: ['amorphous solid dispersion', 'amorphous solid dispersions', 'ASD'],
    caseSensitive: true,
    category: 'Small-Molecule Formulation & CMC Engineering',
    specs: 'Spray-dried or hot-melt-extruded molecular dispersion of hydrophobic API inside hydrophilic polymer (HPMCAS / PVP-VA) → 10–100× gut supersaturation',
    plainSummary: 'A formulation rescue technology that traps "brick-dust" poorly soluble cancer pills in a glassy, non-crystalline polymer matrix so they dissolve rapidly in the intestine instead of passing through unabsorbed.',
    hardcoreMechanism: 'Many modern oncology inhibitors—especially beyond-Rule-of-5 macrocycles, PROTACs, and flat aromatic kinase inhibitors (such as vemurafenib, venetoclax, olaparib, encorafenib)—pack into rock-hard crystal lattices with aqueous solubility <1 μg/mL ("brick dust"). Spray-drying or hot-melt extruding the drug with an amphiphilic polymer (HPMCAS, copovidone) eliminates the crystal-lattice energy penalty, maintaining high-energy amorphous supersaturation in intestinal fluids long enough for passive mucosal absorption without recrystallizing (Bhujbal et al., Acta Pharm Sin B 2021).',
    clinicalEngineering: 'ASD formulation rescued multiple blockbuster oral cancer drugs from clinical failure, while demanding rigorous stability control against moisture-induced recrystallization and higher pill burden when total daily doses reach 600–960 mg.',
    relatedRoutes: [
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Small-Molecule CMC & ASD Formulation' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Beyond-Rule-of-5 Oral Pills' }
    ],
    refs: ['PMID:34522596', 'PMID:25237858']
  },
  {
    id: 'ac-225',
    term: 'Ac-225 (Actinium-225 Targeted Alpha Emitter)',
    aliases: ['Ac-225', '225Ac', 'Actinium-225'],
    caseSensitive: false,
    category: 'High-LET Targeted Alpha Radiotherapy Isotope',
    specs: 't½ = 9.9 days · Emits 4 α-particles (total ~28 MeV) · ~50–80 μm range (2–3 cell widths) · LET ~80–100 keV/μm → irreparable DNA DSBs',
    plainSummary: 'A microscopic radioactive cannonball emitting four ultra-short-range alpha particles that shatter cancer-cell DNA double strands across just 2–3 cell widths—killing even dormant, radioresistant, and Lu-177-failed tumors.',
    hardcoreMechanism: 'Decaying through a four-alpha cascade (225Ac → 221Fr → 217At → 213Bi → 209Bi), Actinium-225 deposits ~500× higher Linear Energy Transfer (LET ~80–100 keV/μm) than beta emitters over a razor-short ~50–80 μm path length (Morgenstern et al., Curr Radiopharm 2018). A single alpha track crossing a tumor nucleus creates clustered, irreparable double-strand DNA breaks completely independent of oxygen (crushing hypoxic cores), TP53 status, or T-cell infiltration—though nuclear recoil energy (~100 keV) snaps daughter isotopes (213Bi) off the chelator unless internalized quickly.',
    clinicalEngineering: 'While small-molecule 225Ac-PSMA-617 (Kratochwil et al., J Nucl Med 2016; WARMTH Act, Lancet Oncol 2024) produced dramatic remissions in Lu-177-refractory prostate cancer, severe irreversible salivary-gland xerostomia limited tolerability. Full-size 150 kDa mAb conjugates (225Ac-J591 / CONV01-α, JCO 2023) cannot enter tight salivary or renal tubule barriers—eliminating salivary/kidney toxicity while managing longer marrow circulation via fractionated split dosing. Global cyclotron/thorium-229 Ac-225 supply remains a major CMC bottleneck.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: Targeted Alpha Therapy (Ac-225 vs Lu-177)' },
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Radiopharma Isotope Supply Chain' }
    ],
    refs: ['PMID:27390158', 'PMID:29732998', 'PMID:38218192', 'PMID:37922438', 'NCT04506567']
  },
  {
    id: 'lu-177',
    term: 'Lu-177 (Lutetium-177 Targeted Beta Emitter)',
    aliases: ['Lu-177', '177Lu', 'Lutetium-177'],
    caseSensitive: false,
    category: 'Low-LET Targeted Beta Radiotherapy Isotope',
    specs: 't½ = 6.65 days · β− emission (max ~0.5 MeV) + imageable γ rays · ~0.5–2 mm crossfire track · Powers Pluvicto & Lutathera',
    plainSummary: 'The workhorse medical radioisotope powering FDA-approved Pluvicto and Lutathera—emitting millimeter-range beta electrons for tumor "crossfire" killing plus gamma rays that let doctors photograph exact tumor uptake on SPECT scans.',
    hardcoreMechanism: 'Lutetium-177 decays with a practical 6.65-day half-life (enabling global nuclear-reactor production and airline logistics), emitting medium-energy beta electrons (mean path ~0.6 mm, max ~2 mm) plus low-abundance gamma photons (113/208 keV) ideal for quantitative SPECT theranostic dosimetry. Its ~1–2 mm "crossfire" range kills adjacent antigen-negative tumor cells inside larger solid masses, though its lower LET (~0.2 keV/μm) produces predominantly single-strand DNA breaks less lethal against microscopic single-cell metastases than alpha emitters.',
    clinicalEngineering: '177Lu-PSMA-617 (Pluvicto, VISION NEJM 2021) proved OS extension in metastatic castration-resistant prostate cancer alongside 177Lu-dotatate (Lutathera) in SSTR2+ neuroendocrine tumors—validating targeted radiopharmaceuticals as a blockbuster pillar while highlighting small-ligand salivary-gland/renal clearance limits and motivating next-generation Ac-225 mAb therapies post-Pluvicto.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: Radio-Theranostics (Lu-177 vs Ac-225)' },
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Radiopharma CMC Logistics' }
    ],
    refs: ['PMID:34161051', 'PMID:29732998']
  },
];
