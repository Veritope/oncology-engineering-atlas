// Curated Human Proteome Families, Signaling Highways, Immune Cast & Cellular Disposal Reference Data
// Grounded in peer-reviewed human genome/proteome counts (HGNC, Manning 2002, Lambert 2018,
// Bausch-Fluck 2018, Chen & Mellman 2013, Deshaies & Joazeiro 2009, COSMIC/IntOGen).

export const PROTEOME_OVERVIEW = {
  proteinCodingGenes: '~20,000',
  expressedPerCell: '~10,000–12,000',
  recurrentCancerDrivers: '~300–500',
  surfaceomeTotal: '~5,500 predicted (~2,886 validated)',
  references: [
    { label: 'Manning et al., Science (2002) — Human Kinome (~518 kinases)', id: 'PMID:12471243' },
    { label: 'Lambert et al., Cell (2018) — Human Transcription Factors (~1,639 TFs)', id: 'PMID:29425488' },
    { label: 'Bausch-Fluck et al., PNAS (2018) — Human Surfaceome', id: 'PMID:30373828' },
    { label: 'Chen & Mellman, Immunity (2013) — Cancer-Immunity Cycle', id: 'PMID:23890059' },
    { label: 'Deshaies & Joazeiro, Annu Rev Biochem (2009) — ~600 RING/HECT/RBR E3 Ligases', id: 'PMID:19489725' },
  ],
};

// ============================================================================
// 1. Major Human Proteome Families (~20,000 Protein-Coding Genes)
// ============================================================================

export const HUMAN_PROTEOME_FAMILIES = [
  {
    id: 'kinases',
    name: 'Protein Kinases (Human Kinome)',
    shortName: 'Kinases',
    countLabel: '~518',
    countNum: 518,
    areaWeight: 11,
    compartment: 'Membrane (~58 RTKs) & Cytoplasm/Nucleus (~460)',
    color: '#1D4ED8',
    pocketPhysics: 'Deep, structured ATP-binding cleft with conserved hinge hydrogen bonds and gatekeeper residue.',
    cancerRole:
      'Primary phosphorylation switches driving proliferation and survival. Includes ~58 receptor tyrosine kinases (RTKs: ERBB, FGFR, MET, ALK, RET, ROS1, KIT, NTRK), ~32 non-receptor tyrosine kinases (ABL, SRC, JAK, BTK), and ~428 Ser/Thr or dual-specificity kinases (BRAF, PI3K lipid kinases, CDK4/6, ATM/ATR, STK11).',
    discoveryMethods: ['HTS', 'FBDD', 'DEL', 'Structure-Guided', 'ABPP'],
    modalities: [
      {
        name: 'ATP-Competitive & Allosteric Small Molecules',
        reach: 'high',
        rationale: 'Conserved ATP cleft accepts oral small molecules; Type I, Type II, Type III (allosteric), and Type IV (myristoyl pocket) inhibitors achieve nanomolar potency.',
        examples: 'Osimertinib (EGFR), Imatinib & Asciminib (BCR-ABL), Sotorasib-adjacent MEK/RAF inhibitors, Dabogratinib (FGFR3)',
      },
      {
        name: 'Covalent Inhibitors (ABPP-Guided)',
        reach: 'high',
        rationale: 'Solvent-front cysteines near the ATP pocket (EGFR C797, BTK C481, FGFR4 C552) allow irreversible occupancy that outcompetes millimolar intracellular ATP.',
        examples: 'Osimertinib (EGFR C797), Ibrutinib (BTK C481), Afatinib (ERBB)',
      },
      {
        name: 'PROTACs & Molecular Glues',
        reach: 'high',
        rationale: 'Eliminates kinase scaffolding functions that survive catalytic inhibition (e.g., kinase-dead HER3 or BTK C481S resistance).',
        examples: 'NX-2127 / BGB-16673 (BTK degraders), EGFR degraders',
      },
      {
        name: 'mAbs, ADCs & TCEs (RTK Ectodomains Only)',
        reach: 'high',
        rationale: 'The ~58 transmembrane RTKs expose large extracellular domains accessible to antibodies, ADCs, and bispecifics; intracellular kinases remain unreachable by biologics.',
        examples: 'Trastuzumab deruxtecan (HER2 ADC), Cetuximab (EGFR mAb), Amivantamab (EGFR×MET)',
      },
    ],
    drivers: ['egfr', 'erbb2', 'fgfr3', 'alk_ros1_ret', 'kit_pdgfra', 'ntrk', 'bcr_abl', 'braf', 'pik3ca', 'stk11'],
    ref: 'PMID:12471243',
  },
  {
    id: 'gtpases',
    name: 'RAS-Superfamily Small GTPases',
    shortName: 'Small GTPases',
    countLabel: '~150+',
    countNum: 155,
    areaWeight: 8,
    compartment: 'Inner Plasma Membrane Leaflet & Cytosol',
    color: '#B91C1C',
    pocketPhysics: 'Picomolar affinity for GTP/GDP (Kd ~10–50 pM) against ~0.5 mM cellular GTP makes direct nucleotide competition physically impossible; smooth globular surface with dynamic Switch-II pocket.',
    cancerRole:
      'Molecular binary switches (RAS, RHO, RAB, ARF, RAN subfamilies) toggled ON by GEFs (SOS1) and OFF by GAPs (NF1). KRAS, NRAS, and HRAS mutations lock the switch in the GTP-bound ON state across ~20–25% of human cancers.',
    discoveryMethods: ['ABPP', 'FBDD', 'Structure-Guided', 'Macrocycle/Tri-Complex'],
    modalities: [
      {
        name: 'Covalent Switch-II Pocket (GDP-OFF) Inhibitors',
        reach: 'high',
        rationale: 'Exploits mutant Cys12 (KRAS G12C) to trap inactive GDP-bound RAS inside the cryptic Switch-II pocket.',
        examples: 'Sotorasib, Adagrasib, Divarasib (KRAS G12C)',
      },
      {
        name: 'Tri-Complex Molecular Glues (GTP-ON)',
        reach: 'high',
        rationale: 'Recruits abundant intracellular chaperone cyclophilin A (CypA) to form a neo-interface that sterically blocks active RAS(ON) from binding RAF.',
        examples: 'Daraxonrasib / RMC-6236 (pan-RAS(ON)), RMC-6291 (G12C-ON)',
      },
      {
        name: 'PROTACs & Pan-KRAS Non-Covalent Binders',
        reach: 'emerging',
        rationale: 'New non-covalent Switch-II binders (e.g., MRTX1133 for G12D) and VHL-recruiting KRAS degraders (ASP3082) expand beyond G12C.',
        examples: 'MRTX1133 (G12D), ASP3082 (KRAS G12D degrader)',
      },
      {
        name: 'Antibodies / ADCs / Classic ATP-style HTS',
        reach: 'blocked',
        rationale: 'Strictly intracellular (invisible to antibodies) and picomolar GTP binding defeats classical competitive small-molecule screens.',
        examples: 'TCR-T / TCR-mimics targeting KRAS mutant peptides on HLA are the only immune route',
      },
    ],
    drivers: ['kras'],
    ref: 'PMID:24256730',
  },
  {
    id: 'tfs',
    name: 'Transcription Factors (TFs)',
    shortName: 'Transcription Factors',
    countLabel: '~1,600',
    countNum: 1639,
    areaWeight: 13,
    compartment: 'Nucleus (DNA-Binding & Co-Activator Complexes)',
    color: '#4338CA',
    pocketPhysics: 'Large, flat protein–protein and protein–DNA interfaces (>1,500 Å²) rich in intrinsically disordered transactivation domains (IDRs) with no canonical deep enzyme cavity.',
    cancerRole:
      'Master gene-expression programmers (~1,639 sequence-specific human TFs; Lambert et al. 2018). Includes oncogenic drivers (MYC/MYCN/MYCL, β-catenin:TCF, YAP/TAZ:TEAD1–4, E2F, NRF2) and tumor-suppressor guardians (TP53, SMAD4).',
    discoveryMethods: ['DEL', 'ABPP', 'Molecular Glue Screen', 'Stapled Peptides', 'RNAi/CRISPR'],
    modalities: [
      {
        name: 'Molecular Glue Degraders',
        reach: 'high',
        rationale: 'Reprograms CRBN or DCAF E3 ligases to recognize compact β-hairpin zinc-finger degrons directly on pocketless TFs.',
        examples: 'Lenalidomide / Pomalidomide (IKZF1/3), Iberdomide, Mezigdomide',
      },
      {
        name: 'Cell-Penetrant Stapled Peptides (Helicons) & Macrocycles',
        reach: 'emerging',
        rationale: 'Chemically stapled α-helices mimic native protein-interaction domains to disrupt flat nuclear interfaces like β-catenin:TCF or MYC:MAX.',
        examples: 'Zolucatetide / FOG-001 (β-catenin:TCF), OMO-103 (MYC miniprotein)',
      },
      {
        name: 'Cryptic Lipid / Allosteric Pocket Inhibitors',
        reach: 'emerging',
        rationale: 'Selected TF co-factors hide druggable cavities, such as the palmitoylation pocket inside TEAD1–4 or mutant-specific Y220C crevice in TP53.',
        examples: 'VT3989 (TEAD autopalmitoylation), Rezatapopt / PC14586 (TP53 Y220C)',
      },
      {
        name: 'Classical Small-Molecule Competitive Inhibitors & mAbs',
        reach: 'blocked',
        rationale: 'Nuclear localization excludes antibodies, and disordered transactivation domains lack deep small-molecule pockets.',
        examples: 'Indirect chromatin/cofactor blockade (BET, Menin, p300) used when direct pockets are absent',
      },
    ],
    drivers: ['tp53', 'myc', 'ctnnb1', 'nf2_yap_tead', 'smad4', 'keap1_nfe2l2'],
    ref: 'PMID:29425488',
  },
  {
    id: 'nuclear_receptors',
    name: 'Nuclear Hormone Receptors',
    shortName: 'Nuclear Receptors',
    countLabel: '48',
    countNum: 48,
    areaWeight: 6,
    compartment: 'Cytoplasm → Nucleus (Ligand-Gated TFs)',
    color: '#0F766E',
    pocketPhysics: 'The one transcription-factor superfamily that evolved a deep, hydrophobic ligand-binding pocket (LBD) for steroids, retinoids, and thyroid hormones.',
    cancerRole:
      'Lineage-survival engines in hormone-driven cancers: estrogen receptor alpha (ESR1) in ~70% of breast cancers and androgen receptor (AR) in prostate cancer. Resistance arises via LBD point mutations (ESR1 Y537S/D538G) or LBD-deleted splice variants (AR-V7).',
    discoveryMethods: ['HTS', 'Structure-Guided', 'PROTAC/SERD Chemistry'],
    modalities: [
      {
        name: 'Oral Antagonists & SERMs',
        reach: 'high',
        rationale: 'Directly outcompete estradiol or dihydrotestosterone in the hydrophobic LBD to shift Helix 12 into an antagonist conformation.',
        examples: 'Tamoxifen (ESR1), Enzalutamide & Darolutamide (AR)',
      },
      {
        name: 'SERDs & Heterobifunctional PROTAC Degraders',
        reach: 'high',
        rationale: 'Destabilize Helix 12 or recruit CRBN/VHL to destroy mutant receptors completely, preventing agonist conversion and overcoming ESR1 LBD resistance.',
        examples: 'Elacestrant & Camizestrant (oral SERDs), Vepdegestrant (ER PROTAC), Bavdegalutamide / ARV-766 (AR PROTAC)',
      },
      {
        name: 'N-Terminal / DBD Inhibitors (For Splice Variants)',
        reach: 'emerging',
        rationale: 'Required when AR-V7 deletes the ligand-binding pocket entirely.',
        examples: 'EPI-series / Masofaniten (AR N-terminal domain attempts)',
      },
    ],
    drivers: ['esr1', 'ar'],
    ref: 'PMID:16221671',
  },
  {
    id: 'surfaceome',
    name: 'Surfaceome & Transmembrane Receptors',
    shortName: 'Surfaceome',
    countLabel: '~5,500',
    countNum: 5500,
    areaWeight: 20,
    compartment: 'Plasma Membrane (Extracellular-Facing Ectodomains)',
    color: '#0369A1',
    pocketPhysics: 'Exposed to blood and interstitial fluid; accessible to 150 kDa IgG antibodies, nanobodies, ADCs, T-cell engagers, and CAR-T receptors regardless of intracellular enzymatic activity.',
    cancerRole:
      'Includes adhesion molecules, lineage antigens (CD19, BCMA, DLL3, PSMA, TROP2, CLDN18.2, Nectin-4), immune checkpoints (PD-L1, CTLA-4, TIGIT, CD47), cytokine receptors, and nutrient transporters. Target hygiene (tumor vs. vital organ copy number) governs clinical safety.',
    discoveryMethods: ['Phage/Yeast Display', 'Single B-Cell', 'Transgenic Mouse', 'Surface Proteomics'],
    modalities: [
      {
        name: 'Monoclonal & Bispecific Antibodies',
        reach: 'high',
        rationale: 'Bind flat extracellular epitopes with picomolar affinity, blocking ligand binding, receptor dimerization, or immune checkpoints.',
        examples: 'Pembrolizumab (PD-1), Cetuximab (EGFR), Amivantamab (EGFR×MET), Ivonescimab (PD-1×VEGF)',
      },
      {
        name: 'Antibody-Drug Conjugates (ADCs)',
        reach: 'high',
        rationale: 'Uses surface antigen density as an address label to internalize cytotoxic topoisomerase-I or tubulin payloads into lysosomes.',
        examples: 'Trastuzumab deruxtecan (HER2), Enfortumab vedotin (Nectin-4), Sacituzumab govitecan (TROP2)',
      },
      {
        name: 'T-Cell Engagers (TCEs), Masked TCEs & CAR-T',
        reach: 'high',
        rationale: 'Forces synthetic immune synapses independent of MHC-I, eliminating even low-density lineage antigens like DLL3, CD19, or PSMA.',
        examples: 'Tarlatamab (DLL3×CD3 in SCLC), Blinatumomab (CD19×CD3), Yescarta (CD19 CAR-T)',
      },
      {
        name: 'LYTACs & AbTACs (Extracellular Degraders)',
        reach: 'emerging',
        rationale: 'Bridges membrane targets to CI-M6PR, ASGPR, or RNF43 to drag surface receptors into the lysosome for destruction.',
        examples: 'EGFR / PD-L1 / Integrin LYTAC & PROTAB preclinical/early programs',
      },
    ],
    drivers: ['egfr', 'erbb2', 'fgfr3', 'kit_pdgfra', 'ntrk'],
    ref: 'PMID:30373828',
  },
  {
    id: 'gpcrs',
    name: 'G-Protein-Coupled Receptors (GPCRs)',
    shortName: 'GPCRs',
    countLabel: '~800',
    countNum: 800,
    areaWeight: 10,
    compartment: 'Plasma Membrane (7-Transmembrane Helices)',
    color: '#0D9488',
    pocketPhysics: '7-transmembrane helical bundle with an extracellular-facing orthosteric binding cavity; historically accounts for ~30–35% of all FDA-approved drugs across medicine.',
    cancerRole:
      'In oncology, GPCRs govern tumor chemotaxis and immune trafficking (CXCR4, CCR8 on intratumoral Tregs, CCR4), adenosine immunosuppression (A2AR/A2BR), and developmental signaling (Frizzled/Smoothened in WNT and Hedgehog pathways).',
    discoveryMethods: ['HTS', 'DEL', 'Cryo-EM Structure', 'Antibody Display'],
    modalities: [
      {
        name: 'Orthosteric & Allosteric Small Molecules',
        reach: 'high',
        rationale: 'Deep transmembrane cavity binds orally bioavailable antagonists and inverse agonists.',
        examples: 'Vismodegib (Smoothened), Ciforadenant / Etrumadenant (A2AR/A2BR), Plerixafor (CXCR4)',
      },
      {
        name: 'Depleting / Antagonist Monoclonal Antibodies',
        reach: 'high',
        rationale: 'Afucosylated Fc-enhanced antibodies against chemokine GPCRs selectively deplete immunosuppressive intratumoral Tregs via ADCC.',
        examples: 'Mogamulizumab (CCR4), LM-108 / S-531011 / CHS-114 (CCR8 Treg depleters)',
      },
      {
        name: 'Peptide Ligands & Radioligands',
        reach: 'high',
        rationale: 'Somatostatin receptor (SSTR2) peptide-receptor radionuclide therapy delivers beta/alpha emitters selectively to neuroendocrine tumors.',
        examples: '177Lu-dotatate / Lutathera (SSTR2)',
      },
    ],
    drivers: ['apc', 'ctnnb1'],
    ref: 'PMID:28679693',
  },
  {
    id: 'e3_ligases',
    name: 'E3 Ubiquitin Ligases',
    shortName: 'E3 Ligases',
    countLabel: '~600',
    countNum: 600,
    areaWeight: 9,
    compartment: 'Cytoplasm, Nucleus & Membranes',
    color: '#B45309',
    pocketPhysics: 'Modular substrate-recognition adapters (RING, HECT, RBR families) that position substrates beside ubiquitin-loaded E2 enzymes; key cancer switches and the workhorse machinery hijacked by PROTACs and molecular glues.',
    cancerRole:
      'Controls protein half-life across every signaling pathway: MDM2 degrades TP53, KEAP1 (CUL3 adapter) degrades NRF2, SCF-βTrCP degrades phosphorylated β-catenin, VHL degrades HIF-1α, and BRCA1/BARD1 acts as a DNA-repair RING E3 ligase.',
    discoveryMethods: ['ABPP', 'DEL', 'FBDD', 'Functional Glue Screens'],
    modalities: [
      {
        name: 'PROTAC & Molecular Glue Hijacking (Recruiting E3s)',
        reach: 'high',
        rationale: 'Today over 90% of clinical degraders hijack just 2 of ~600 human E3s (CRBN and VHL), leaving ~598 tissue- or tumor-restricted E3s (DCAF1, DCAF15, KLHDC2, KEAP1) as an enormous engineering frontier.',
        examples: 'CRBN (Vepdegestrant, Lenalidomide), VHL (ASP3082, DT2216)',
      },
      {
        name: 'PPI Inhibitors Blocking E3–Substrate Degradation',
        reach: 'emerging',
        rationale: 'Blocks an oncogenic E3 from destroying a wild-type tumor suppressor (e.g., MDM2–p53 PPI inhibitors).',
        examples: 'Brigimadlin / Navtemadlin (MDM2–p53; limited by marrow thrombocytopenia)',
      },
      {
        name: 'Covalent E3 Modulators (ABPP)',
        reach: 'emerging',
        rationale: 'Electrophilic ligands covalently engage reactive cysteines on E3 adapters (DCAF16, RNF114, KEAP1) for tumor-selective degradation.',
        examples: 'DCAF16 / RNF114 covalent recruiter platforms',
      },
    ],
    drivers: ['tp53', 'keap1_nfe2l2', 'brca1_2', 'apc'],
    ref: 'PMID:19489725',
  },
  {
    id: 'proteases',
    name: 'Proteases (Human Degradome)',
    shortName: 'Proteases',
    countLabel: '~600',
    countNum: 600,
    areaWeight: 8,
    compartment: 'Extracellular Matrix, Lysosomes & Cytosol',
    color: '#9333EA',
    pocketPhysics: 'Catalytic active sites (serine, cysteine, metallo, aspartic, threonine) recognizing specific 4–8 amino acid cleavage motifs.',
    cancerRole:
      'Tumors overexpress extracellular matrix and pericellular proteases (MMP-2/9/14, uPA, Matriptase, Legumain) to breach basement membranes—and lysosomal cathepsins (Cathepsin B/L/D) degrade endocytosed cargo. Drug engineers turn this pathology into a spatial activation trigger.',
    discoveryMethods: ['Substrate Profiling', 'ABPP', 'Peptide Library Screens'],
    modalities: [
      {
        name: 'Protease-Activated Masked Prodrugs (Cytokines & TCEs)',
        reach: 'high',
        rationale: 'Engineers a peptide mask linked via an MMP/uPA/matriptase-cleavable substrate so the drug stays silent in blood and unmasks inside the tumor microenvironment.',
        examples: 'WTX-124 (masked IL-2), JANX007 / JANX014 (masked PSMA TCEs)',
      },
      {
        name: 'Cathepsin-Cleavable ADC Linkers',
        reach: 'high',
        rationale: 'Val-Cit or GGFG tetrapeptide linkers stay intact in plasma and release cytotoxic payload rapidly when cleaved by lysosomal cathepsins.',
        examples: 'Trastuzumab deruxtecan (GGFG linker), Brentuximab vedotin (Val-Cit)',
      },
      {
        name: 'Direct Catalytic Protease Inhibitors',
        reach: 'high',
        rationale: 'Direct inhibition succeeds for intracellular proteasome β-subunits (Bortezomib, Carfilzomib), while broad-spectrum MMP inhibitors historically failed due to musculoskeletal toxicity.',
        examples: 'Bortezomib, Carfilzomib (20S proteasome threonine protease)',
      },
    ],
    drivers: ['smad4', 'egfr'],
    ref: 'PMID:12894218',
  },
  {
    id: 'scaffolds_metabolic',
    name: 'Metabolic Enzymes, Scaffolds & Chromatin Complexes',
    shortName: 'Metabolic & Scaffolds',
    countLabel: '~10,000+',
    countNum: 10200,
    areaWeight: 22,
    compartment: 'Cytosol, Mitochondria & Chromatin',
    color: '#475569',
    pocketPhysics: 'Bimodal: metabolic and DNA-repair enzymes (IDH1/2, PRMT5, PARP1/2, MAT2A, WEE1) carry crisp cofactor pockets, whereas massive structural tumor-suppressor scaffolds (APC 312 kDa, BRCA1/2, RB1, NF2) are deleted or truncated and cannot be directly re-activated by small molecules.',
    cancerRole:
      'Houses both direct neo-enzyme targets (mutant IDH1/2 producing 2-HG) and the synthetic-lethal partners of deleted tumor suppressors (PARP1/2 for BRCA1/2 loss; MTA-cooperative PRMT5 for MTAP/CDKN2A 9p21 co-deletion; WEE1/ATR for TP53/RB1 loss).',
    discoveryMethods: ['CRISPR Synthetic-Lethal Screens', 'HTS', 'FBDD', 'Metabolomics'],
    modalities: [
      {
        name: 'Synthetic-Lethal Enzyme Inhibitors',
        reach: 'high',
        rationale: 'When a tumor deletes a scaffold or metabolic gene (BRCA1/2, MTAP, RB1), inhibiting the backup enzyme kills tumor cells while sparing heterozygous normal cells.',
        examples: 'Olaparib (PARP1/2), BMS-986504 / AMG 193 (MTA-cooperative PRMT5), Vorasidenib (mutant IDH1/2)',
      },
      {
        name: 'mRNA / Gene / Cell-Therapy Restoration',
        reach: 'emerging',
        rationale: 'Only direct way to restore a lost structural scaffold, though solid-tumor delivery efficiency remains the limiting physics wall.',
        examples: 'LNP-mRNA & viral delivery research; clinical focus remains on synthetic-lethal enzyme hooks',
      },
      {
        name: 'Direct Small-Molecule Restoration of Deleted Scaffolds',
        reach: 'blocked',
        rationale: 'You cannot bind a protein that the tumor cell has genetically deleted (APC truncations, CDKN2A/MTAP homozygous deletion, RB1 loss).',
        examples: 'Solved via 2nd/3rd-degree pathway hooks (e.g., β-catenin Helicons for APC loss)',
      },
    ],
    drivers: ['idh1_2', 'cdkn2a_mtap', 'brca1_2', 'rb1', 'apc', 'pten', 'nf2_yap_tead'],
    ref: 'PMID:30305737',
  },
];

// ============================================================================
// 2. Human Protein Family Trees (Clicked from Signaling Highway Atlas Nodes)
// ============================================================================

export const PROTEIN_FAMILY_TREES = {
  rtk_superfamily: {
    title: 'Receptor Tyrosine Kinases (RTKs)',
    superfamily: 'Human Kinome (~518 kinases) → 20 RTK Subfamilies (~58 human RTKs)',
    compartment: 'Plasma Membrane (Transmembrane)',
    summary:
      'Ligand-induced dimerization activates the intracellular tyrosine kinase domain, creating phosphotyrosine docking sites that simultaneously fire MAPK, PI3K–AKT, and JAK–STAT highways.',
    branches: [
      { group: 'ERBB / HER (4)', members: ['EGFR (ERBB1)', 'HER2 (ERBB2)', 'HER3 (ERBB3)', 'HER4 (ERBB4)'] },
      { group: 'FGFR (4)', members: ['FGFR1', 'FGFR2', 'FGFR3', 'FGFR4'] },
      { group: 'ALK / ROS1 / RET / MET', members: ['MET', 'ALK', 'ROS1', 'RET', 'RON'] },
      { group: 'Type III & TRK', members: ['KIT', 'PDGFRA', 'PDGFRB', 'FLT3', 'NTRK1/2/3'] },
    ],
    druggability:
      'Dual-accessible: oral kinase inhibitors target the intracellular ATP pocket while mAbs, ADCs, and bispecifics target the extracellular domain.',
    driverLinks: [
      { id: 'egfr', label: 'EGFR' },
      { id: 'erbb2', label: 'ERBB2 (HER2)' },
      { id: 'fgfr3', label: 'FGFR3' },
      { id: 'alk_ros1_ret', label: 'ALK/ROS1/RET' },
      { id: 'kit_pdgfra', label: 'KIT/PDGFRA' },
      { id: 'ntrk', label: 'NTRK' },
    ],
  },
  adapters_hub: {
    title: 'RTK Adapter & GEF Hub (GRB2 / SOS1 / SHP2 / IRS1)',
    superfamily: 'SH2/SH3 Scaffolding & Tyrosine Phosphatase Relay Modules',
    compartment: 'Sub-Membrane Cytoplasm',
    summary:
      'Phosphotyrosines on activated RTKs recruit GRB2–SOS1 (which loads GTP onto RAS), SHP2 (PTPN11), and IRS1/IRS2 (which recruits PI3K p85/p110). Both S6K1 and ERK write negative-feedback brakes directly onto this hub.',
    branches: [
      { group: 'RAS Activation Axis', members: ['GRB2', 'SOS1', 'SOS2', 'SHP2 (PTPN11)', 'GAB1/2'] },
      { group: 'Insulin / PI3K Adapters', members: ['IRS1', 'IRS2', 'IRS4', 'SHC1'] },
      { group: 'Feedback Dampers', members: ['SPRY1–4', 'DUSP4/6', 'MIG6 (ERRFI1)'] },
    ],
    druggability:
      'Allosteric SHP2 inhibitors (TNO155, RMC-4630) and SOS1:KRAS PPI disruptors (BI 1701963) suppress RTK feedback rebound when combined with RAS or MAPK blockade.',
    driverLinks: [
      { id: 'egfr', label: 'EGFR' },
      { id: 'kras', label: 'KRAS' },
      { id: 'pik3ca', label: 'PIK3CA' },
    ],
  },
  nuclear_receptors: {
    title: 'Nuclear Hormone Receptor Superfamily',
    superfamily: '48 Human Ligand-Gated Transcription Factors (NR1–NR6)',
    compartment: 'Cytoplasm → Nucleus',
    summary:
      'Lipophilic steroid hormones cross the plasma membrane directly, bind the hydrophobic ligand-binding domain (LBD), trigger receptor dimerization, and drive tissue-specific survival transcription.',
    branches: [
      { group: 'Steroid Receptors (NR3)', members: ['ESR1 (ERα)', 'ESR2 (ERβ)', 'AR', 'PGR (PR)', 'NR3C1 (GR)'] },
      { group: 'Metabolic / Retinoid (NR1/2)', members: ['RARA/B/G', 'RXRA/B/G', 'PPARA/D/G', 'VDR', 'THRA/B'] },
    ],
    druggability:
      'Highly druggable LBD pocket via oral antagonists, SERDs, and CRBN/VHL PROTAC degraders; cross-talk with PI3K and CDK4/6 drives endocrine resistance.',
    driverLinks: [
      { id: 'esr1', label: 'ESR1' },
      { id: 'ar', label: 'AR' },
    ],
  },
  ras_family: {
    title: 'RAS Small GTPase Family',
    superfamily: 'RAS Superfamily (~150+ Small GTPases across RAS, RHO, RAB, ARF, RAN)',
    compartment: 'Inner Plasma Membrane Leaflet (Farnesylated/Palmitoylated)',
    summary:
      'Binary molecular switches cycling between inactive GDP-bound and active GTP-bound states. Oncogenic codon 12/13/61 mutations impair GAP-mediated GTP hydrolysis, locking both MAPK and PI3Kα ON.',
    branches: [
      { group: 'Canonical Oncogenic RAS (3 genes / 4 isoforms)', members: ['KRAS4A', 'KRAS4B', 'NRAS', 'HRAS'] },
      { group: 'RAS-Like Cousins (~35)', members: ['MRAS', 'RRAS', 'RRAS2', 'RALA/B', 'RAP1A/B', 'RHEB'] },
      { group: 'GTPase Regulators', members: ['NF1 (RAS-GAP)', 'RASA1', 'SOS1/2 (RAS-GEF)'] },
    ],
    druggability:
      'Cracked via covalent GDP-state Switch-II inhibitors (G12C) and pan-RAS(ON) cyclophilin-A tri-complex molecular glues (Daraxonrasib / RASONQUE).',
    driverLinks: [{ id: 'kras', label: 'KRAS / NRAS' }],
  },
  raf_family: {
    title: 'RAF Serine/Threonine Kinase Family',
    superfamily: 'Human Kinome (~518 kinases) → TKL Group → RAF Family (3 Paralogs)',
    compartment: 'Membrane-Recruited Dimers',
    summary:
      'GTP-RAS recruits RAF monomers to the membrane where BRAF–CRAF heterodimerization activates kinase output. Class I BRAF V600E signals as a RAS-independent monomer, whereas Class II/III require dimers.',
    branches: [
      { group: 'RAF Kinases (3)', members: ['ARAF', 'BRAF', 'RAF1 (CRAF)'] },
      { group: 'Pseudokinase Scaffolds (2)', members: ['KSR1', 'KSR2'] },
    ],
    druggability:
      'Monomer-selective BRAF inhibitors (vemurafenib, encorafenib) cause paradoxical activation in RAS-mutant dimers; dimer-breaker pan-RAF inhibitors (tovorafenib, naporafenib) address dimer signaling.',
    driverLinks: [
      { id: 'braf', label: 'BRAF' },
      { id: 'kras', label: 'KRAS' },
    ],
  },
  mek_erk_family: {
    title: 'MEK1/2 & ERK1/2 MAPK Relay',
    superfamily: 'Human Kinome (~518) → STE7 (MAP2K) & CMGC (MAPK) Families',
    compartment: 'Cytoplasm → Nuclear Translocation',
    summary:
      'RAF phosphorylates dual-specificity MEK1/2, which phosphorylates ERK1/2 on its TEY motif. Active ERK phosphorylates >200 substrates including FOS/JUN, MYC (Ser62), TSC2 (cross-talk to mTOR), and feedback brakes SPRY/DUSP.',
    branches: [
      { group: 'MAP2K (7 total)', members: ['MAP2K1 (MEK1)', 'MAP2K2 (MEK2)', 'MKK3/4/6/7', 'MEK5'] },
      { group: 'MAPK (14 total)', members: ['MAPK3 (ERK1)', 'MAPK1 (ERK2)', 'p38α/β/γ/δ', 'JNK1/2/3', 'ERK5'] },
    ],
    druggability:
      'Allosteric Type III MEK inhibitors (trametinib, binimetinib, cobimetinib) and ATP-competitive ERK1/2 inhibitors (ulixertinib); RAF/MEK clamps (avutometinib) blunt feedback reactivation.',
    driverLinks: [
      { id: 'braf', label: 'BRAF' },
      { id: 'kras', label: 'KRAS' },
    ],
  },
  mapk_nuclear: {
    title: 'AP-1 (FOS/JUN) & Cyclin D1 Mitogenic Output',
    superfamily: 'Immediate-Early bZIP Transcription Factors & G1 Cyclins',
    compartment: 'Nucleus',
    summary:
      'Nuclear ERK1/2 induces FOS, JUN, and Cyclin D1 (CCND1), directly connecting mitogenic growth signals to CDK4/6 activation and RB1 phosphorylation.',
    branches: [
      { group: 'AP-1 Complex', members: ['FOS', 'FOSL1 (FRA1)', 'JUN', 'JUNB', 'ATF2'] },
      { group: 'D-Type Cyclins (3)', members: ['CCND1', 'CCND2', 'CCND3'] },
    ],
    druggability:
      'Targeted upstream via RAS/RAF/MEK or downstream at the Cyclin D–CDK4/6 holoenzyme (palbociclib, ribociclib, abemaciclib).',
    driverLinks: [
      { id: 'braf', label: 'BRAF' },
      { id: 'rb1', label: 'RB1' },
    ],
  },
  pi3k_pten: {
    title: 'Class I PI3K Lipid Kinases & PTEN Phosphatase',
    superfamily: 'PI3K Lipid Kinase Family (8 Catalytic Isoforms) vs. PTEN Dual-Specificity Phosphatase',
    compartment: 'Inner Plasma Membrane (PIP2 ↔ PIP3 Lipid Switch)',
    summary:
      'Class IA PI3K catalytic subunit p110α (PIK3CA) converts membrane PIP2 into PIP3, recruiting AKT and PDK1. PTEN directly reverses this reaction (PIP3 → PIP2); losing PTEN locks the PI3K highway open.',
    branches: [
      { group: 'Class IA Catalytic (3)', members: ['PIK3CA (p110α)', 'PIK3CB (p110β)', 'PIK3CD (p110δ)'] },
      { group: 'Class IB & Regulatory', members: ['PIK3CG (p110γ)', 'PIK3R1 (p85α)', 'PIK3R2 (p85β)'] },
      { group: 'Lipid Phosphatase Brakes', members: ['PTEN', 'INPP4B', 'SHIP1/2'] },
    ],
    druggability:
      'Wild-type p110α mediates systemic insulin signaling, so non-selective PI3Kα inhibitors cause severe hyperglycemia; mutant-selective allosteric inhibitors (inavolisib, RLY-2608, STX-478) widen the window.',
    driverLinks: [
      { id: 'pik3ca', label: 'PIK3CA' },
      { id: 'pten', label: 'PTEN' },
    ],
  },
  akt_family: {
    title: 'AKT (PKB) Serine/Threonine Kinase Family',
    superfamily: 'Human Kinome (~518) → AGC Kinase Group (3 AKT Paralogs)',
    compartment: 'Plasma Membrane → Cytoplasm & Nucleus',
    summary:
      'PIP3 recruits AKT1–3 via its PH domain for activation by PDK1 (Thr308) and mTORC2 (Ser473). AKT inhibits TSC2 (activating mTORC1), inhibits GSK3β (stabilizing β-catenin and MYC), inhibits BAD/FOXO (blocking apoptosis), and activates MDM2.',
    branches: [
      { group: 'AKT Paralogs (3)', members: ['AKT1 (PKBα)', 'AKT2 (PKBβ — insulin)', 'AKT3 (PKBγ)'] },
      { group: 'Activating Kinases', members: ['PDPK1 (PDK1)', 'mTORC2 (RICTOR)'] },
    ],
    druggability:
      'Capivasertib (ATP-competitive AKT1–3 inhibitor) is FDA-approved with fulvestrant in PIK3CA/AKT1/PTEN-altered HR+ breast cancer; AKT2 inhibition still drives glucose toxicity.',
    driverLinks: [
      { id: 'pik3ca', label: 'PIK3CA' },
      { id: 'pten', label: 'PTEN' },
      { id: 'esr1', label: 'ESR1' },
    ],
  },
  mtor_s6k: {
    title: 'mTORC1/2 & S6K1 Growth Hub',
    superfamily: 'PIKK Atypical Kinase Family (mTOR, ATM, ATR, DNA-PKcs) & AGC Kinases',
    compartment: 'Lysosomal Surface & Cytoplasm',
    summary:
      'mTORC1 integrates growth signals (AKT/ERK inhibiting TSC1/2) with energy (AMPK) and amino acids (Rag GTPases) to drive protein translation via S6K1 and 4EBP1. Crucially, S6K1 phosphorylates and degrades IRS1—creating the famous PI3K/mTOR rebound feedback loop.',
    branches: [
      { group: 'mTOR Complexes (2)', members: ['mTORC1 (RAPTOR)', 'mTORC2 (RICTOR)'] },
      { group: 'Upstream Brake & GTPase', members: ['TSC1', 'TSC2', 'RHEB'] },
      { group: 'Effectors', members: ['RPS6KB1 (S6K1)', 'EIF4EBP1 (4EBP1)', 'ULK1'] },
    ],
    druggability:
      'Allosteric rapalogs (everolimus) partially inhibit mTORC1 and trigger S6K1→IRS1→AKT rebound; bi-steric mTORC1-selective inhibitors (RMC-5552) aim to close 4EBP1 escape.',
    driverLinks: [
      { id: 'pik3ca', label: 'PIK3CA' },
      { id: 'pten', label: 'PTEN' },
      { id: 'stk11', label: 'STK11 (LKB1)' },
    ],
  },
  anabolic_output: {
    title: 'Anabolic Translation & Lipid Biosynthesis',
    superfamily: 'eIF4F Translation Initiation & SREBP Lipogenesis Programs',
    compartment: 'Cytoplasm / ER / Ribosomes',
    summary:
      'mTORC1 phosphorylation of 4EBP1 frees eIF4E to translate MYC, Cyclin D1, and anti-apoptotic MCL-1 mRNAs while SREBP1/2 synthesizes membrane lipids for rapid cell division.',
    branches: [
      { group: 'Cap-Dependent Translation', members: ['EIF4E', 'EIF4G1', 'EIF4A1', 'RPS6'] },
      { group: 'Anabolic Metabolism', members: ['SREBF1/2', 'FASN', 'ACLY'] },
    ],
    druggability:
      'eIF4A helicase inhibitors (zotatifin) and FASN inhibitors are explored to block oncogenic translation convergence.',
    driverLinks: [
      { id: 'pik3ca', label: 'PIK3CA' },
      { id: 'myc', label: 'MYC' },
    ],
  },
  morphogen_receptors: {
    title: 'WNT / Frizzled & TGF-β Receptor Superfamilies',
    superfamily: '10 Frizzled GPCRs + LRP5/6 Co-Receptors & 12 TGF-β Ser/Thr Receptor Kinases',
    compartment: 'Plasma Membrane',
    summary:
      'Developmental morphogen sensors governing stem-cell renewal (WNT/FZD) and epithelial growth restraint (TGF-βR1/2). RNF43/ZNRF3 E3 ligases normally internalize FZD receptors into lysosomes.',
    branches: [
      { group: 'WNT Receptors', members: ['FZD1–10', 'LRP5', 'LRP6', 'RNF43 / ZNRF3'] },
      { group: 'TGF-β / BMP Receptors', members: ['TGFBR1 (ALK5)', 'TGFBR2', 'ACVR1B', 'BMPR1A/2'] },
    ],
    druggability:
      'Porcupine inhibitors block WNT ligand secretion in RNF43-mutant tumors (ineffective downstream of APC/CTNNB1 mutations); TGF-β traps neutralize stromal immune exclusion.',
    driverLinks: [
      { id: 'apc', label: 'APC' },
      { id: 'ctnnb1', label: 'CTNNB1' },
      { id: 'smad4', label: 'SMAD4' },
    ],
  },
  wnt_destruction: {
    title: 'APC / Axin / GSK3β Destruction Complex',
    superfamily: 'Multiprotein Phosphodegron Scaffold & SCF-βTrCP E3 Axis',
    compartment: 'Cytoplasm',
    summary:
      'In the absence of WNT, APC (312 kDa) and AXIN1/2 scaffold CK1α and GSK3β to phosphorylate β-catenin on Ser33/37/Thr41/Ser45, marking it for SCF-βTrCP ubiquitination and 26S proteasome destruction.',
    branches: [
      { group: 'Scaffolds', members: ['APC', 'APC2', 'AXIN1', 'AXIN2'] },
      { group: 'Priming Kinases & E3', members: ['CSNK1A1 (CK1α)', 'GSK3B', 'BTRC (βTrCP)'] },
    ],
    druggability:
      'Truncating APC mutations (present in ~80% of colorectal cancers) shatter the scaffold; direct nuclear β-catenin:TCF Helicon disruptors (zolucatetide) bypass APC loss downstream.',
    driverLinks: [
      { id: 'apc', label: 'APC' },
      { id: 'ctnnb1', label: 'CTNNB1' },
    ],
  },
  hippo_brake: {
    title: 'Hippo Core Kinase Cascade (NF2 → MST1/2 → LATS1/2)',
    superfamily: 'ERM Cytoskeletal Scaffold (NF2/Merlin) & STE20 / NDR Kinase Cascade',
    compartment: 'Cell Cortex & Cytoplasm',
    summary:
      'Cell-density and polarity cues activate NF2 (Merlin) → MST1/2 → LATS1/2, which phosphorylate YAP1 and TAZ (WWTR1) to sequester them in the cytoplasm (14-3-3) or tag them for proteasomal degradation.',
    branches: [
      { group: 'Cortex / Upstream', members: ['NF2 (Merlin)', 'KIBRA', 'SAV1', 'MOB1A/B'] },
      { group: 'Core Hippo Kinases', members: ['STK4 (MST1)', 'STK3 (MST2)', 'LATS1', 'LATS2'] },
    ],
    druggability:
      'Loss of NF2 (mesothelioma, schwannoma, meningioma) turns Hippo OFF, freeing YAP/TAZ to bind nuclear TEAD1–4—a major escape pathway during KRAS or EGFR blockade.',
    driverLinks: [{ id: 'nf2_yap_tead', label: 'NF2/YAP/TEAD' }],
  },
  wnt_hippo_nuclear: {
    title: 'β-Catenin:TCF & YAP/TAZ:TEAD Nuclear Hubs',
    superfamily: 'Transcriptional Co-Activators & DNA-Binding TFs (~1,600 TF Superfamily)',
    compartment: 'Nucleus',
    summary:
      'Both pathways converge on nuclear proliferation and stemness programs (MYC, CCND1, CTGF, CYR61) and enforce immune exclusion by suppressing CCL4/CXCL9 recruitment of cDC1 dendritic cells.',
    branches: [
      { group: 'WNT Effectors', members: ['CTNNB1 (β-catenin)', 'TCF7', 'TCF7L2 (TCF4)', 'LEF1'] },
      { group: 'Hippo Effectors (4 TEADs)', members: ['YAP1', 'WWTR1 (TAZ)', 'TEAD1', 'TEAD2', 'TEAD3', 'TEAD4'] },
    ],
    druggability:
      'TEAD1–4 carry a druggable central palmitoylation pocket (VT3989, IK-930); β-catenin:TCF is targeted by stapled Helicon peptides (zolucatetide / FOG-001).',
    driverLinks: [
      { id: 'ctnnb1', label: 'CTNNB1' },
      { id: 'nf2_yap_tead', label: 'NF2/YAP/TEAD' },
      { id: 'apc', label: 'APC' },
    ],
  },
  smad_family: {
    title: 'SMAD Transcriptional Mediator Family',
    superfamily: '8 Human SMAD Proteins (R-SMADs, Co-SMAD4, Inhibitory I-SMADs)',
    compartment: 'Cytoplasm → Nucleus',
    summary:
      'TGF-β receptors phosphorylate SMAD2/3, which complex with the unique common mediator SMAD4 to transcribe p15/p21 growth-arrest genes. Losing SMAD4 (pancreatic and colorectal cancers) strips away cytostasis while leaving pro-invasive, immune-excluding TGF-β signaling intact.',
    branches: [
      { group: 'Receptor-Regulated (5)', members: ['SMAD2', 'SMAD3 (TGF-β)', 'SMAD1', 'SMAD5', 'SMAD8/9 (BMP)'] },
      { group: 'Common Mediator (1)', members: ['SMAD4'] },
      { group: 'Inhibitory SMADs (2)', members: ['SMAD6', 'SMAD7'] },
    ],
    druggability:
      'SMAD4 loss itself cannot be directly drugged; therapeutic strategies target stromal TGF-β traps, co-deleted 18q metabolic vulnerabilities, or downstream EMT/fibrosis.',
    driverLinks: [{ id: 'smad4', label: 'SMAD4' }],
  },
  ddr_kinases: {
    title: 'ATM / ATR & CHK1 / CHK2 DNA-Damage Checkpoint Kinases',
    superfamily: 'PIKK Atypical Kinases (ATM, ATR, DNA-PK) & CAMK Checkpoint Kinases (CHK1, CHK2, WEE1)',
    compartment: 'Nucleus (Replication Forks & DSB Sites)',
    summary:
      'ATM responds to double-strand breaks (activating CHK2 → p53), while ATR senses single-stranded DNA at stalled replication forks (activating CHK1 → WEE1 → CDK1 arrest at G2/M).',
    branches: [
      { group: 'Damage Sensors (PIKK)', members: ['ATM', 'ATR', 'PRKDC (DNA-PKcs)'] },
      { group: 'Checkpoint Effectors', members: ['CHEK1 (CHK1)', 'CHEK2 (CHK2)', 'WEE1', 'PKMYT1'] },
    ],
    druggability:
      'Highly druggable ATP pockets: ATR (camonsertib, ceralasertib), WEE1 (adavosertib, azenosertib), and PKMYT1 (lunresertib) exploit G1/S collapse in TP53- or RB1-deficient tumors.',
    driverLinks: [
      { id: 'tp53', label: 'TP53' },
      { id: 'brca1_2', label: 'BRCA1/2' },
    ],
  },
  cdkn2a_cdk_rb: {
    title: 'CDKN2A (p16/p14ARF) → CDK4/6 → RB1 Pocket Protein Axis',
    superfamily: 'INK4 CDK Inhibitors (4), Cyclin-Dependent Kinases (~20), RB Pocket Proteins (3)',
    compartment: 'Nucleus (G1/S Restriction Gate)',
    summary:
      'A single 9p21 locus (CDKN2A) encodes two unrelated tumor suppressors via alternate reading frames: p16INK4a inhibits CDK4/6 to keep RB1 hypophosphorylated (locking E2F), while p14ARF sequesters MDM2 to activate p53.',
    branches: [
      { group: 'INK4 Family (4)', members: ['p16 (CDKN2A)', 'p15 (CDKN2B)', 'p18 (CDKN2C)', 'p19 (CDKN2D)'] },
      { group: 'CDKs & Pocket Proteins', members: ['CDK4', 'CDK6', 'CDK2', 'RB1 (p105)', 'RBL1 (p107)', 'RBL2 (p130)'] },
      { group: 'E2F Family (8)', members: ['E2F1', 'E2F2', 'E2F3 (activators)', 'E2F4–8 (repressors)'] },
    ],
    druggability:
      'CDK4/6 inhibitors (ribociclib, abemaciclib, palbociclib) work ONLY when RB1 is intact; RB1 loss forces reliance on G2/M kinases (WEE1, AURKA/B, CHK1) and 9p21 MTAP co-deletion exposes PRMT5.',
    driverLinks: [
      { id: 'cdkn2a_mtap', label: 'CDKN2A+MTAP' },
      { id: 'rb1', label: 'RB1' },
    ],
  },
  tp53_family: {
    title: 'TP53 Tumor Suppressor Family & MDM2 Loop',
    superfamily: 'p53 Transcription Factor Family (3 Paralogs) Regulated by MDM2/MDM4 E3 Axis',
    compartment: 'Nucleus (Tetrameric DNA-Binding Guardian)',
    summary:
      'Mutated in ~50% of all human cancers. Under DNA damage or oncogenic stress (p14ARF), p53 tetramers escape MDM2 ubiquitination and transcribe p21 (CDKN1A) for G1 arrest, GADD45 for repair, or PUMA/BAX for apoptosis.',
    branches: [
      { group: 'p53 TF Family (3)', members: ['TP53 (p53)', 'TP63 (p63)', 'TP73 (p73)'] },
      { group: 'E3 Ligase Brakes (2)', members: ['MDM2', 'MDM4 (MDMX)'] },
      { group: 'Core Effectors', members: ['CDKN1A (p21)', 'BBC3 (PUMA)', 'BAX', 'TIGAR'] },
    ],
    druggability:
      'Variant-specific pocket stabilizers (rezatapopt for Y220C), G2/M synthetic lethality (WEE1/ATR), and HLA-presented p53 neoantigen bispecifics/TCR-T (e.g., R175H on HLA-A*02:01).',
    driverLinks: [{ id: 'tp53', label: 'TP53' }],
  },
  brca_parp: {
    title: 'BRCA1/2 Homologous Recombination vs. PARP1/2 Base Excision Repair',
    superfamily: 'Fanconi/HR DNA-Repair Scaffolds & 17-Member PARP (ARTD) Enzyme Superfamily',
    compartment: 'Nucleus (Chromatin Repair Forks)',
    summary:
      'BRCA1, PALB2, and BRCA2 load RAD51 onto resected double-strand breaks for error-free homologous recombination (HR). PARP1/2 repair single-strand breaks; trapping PARP1 on DNA collapses replication forks into lethal DSBs in BRCA-deficient cells.',
    branches: [
      { group: 'HR Core Complex', members: ['BRCA1', 'BARD1', 'PALB2', 'BRCA2', 'RAD51'] },
      { group: 'PARP Family (17 total)', members: ['PARP1 (primary SSB)', 'PARP2', 'PARP3', 'TNKS1/2'] },
      { group: 'Backup MMEJ', members: ['POLQ (Polθ)', 'RAD52'] },
    ],
    druggability:
      'Benchmark synthetic lethality: PARP1/2 inhibitors (olaparib, niraparib, talazoparib) and next-gen PARP1-selective agents (saruparib / AZD5305) reduce PARP2-driven marrow toxicity.',
    driverLinks: [{ id: 'brca1_2', label: 'BRCA1/2' }],
  },
  stk11_ampk: {
    title: 'STK11 (LKB1) → AMPK Energy-Sensor Cascade',
    superfamily: 'Human Kinome (~518) → CAMK Group (LKB1 Master Kinase + 14 AMPK-Related Kinases)',
    compartment: 'Cytoplasm (Complexed with STRADα & MO25α)',
    summary:
      'Low cellular ATP (high AMP/ATP) activates LKB1 → AMPK, which phosphorylates TSC2 and RAPTOR to shut down energy-hungry mTORC1 growth and stimulate ULK1-driven autophagy.',
    branches: [
      { group: 'LKB1 Core Complex', members: ['STK11 (LKB1)', 'STRADA/B', 'CAB39 (MO25α)'] },
      { group: '14 AMPK-Related Kinases', members: ['PRKAA1/2 (AMPKα1/2)', 'SIK1/2/3', 'MARK1–4', 'NUAK1/2'] },
    ],
    druggability:
      'STK11 loss (common with KRAS in lung adenocarcinoma) drives cold immune deserts (STING silencing) and creates acute dependency on SIK/autophagy survival and metabolic stress.',
    driverLinks: [
      { id: 'stk11', label: 'STK11' },
      { id: 'kras', label: 'KRAS' },
    ],
  },
  keap1_nrf2: {
    title: 'KEAP1–CUL3 ↔ NRF2 (NFE2L2) Redox Switch',
    superfamily: 'BTB-Kelch CUL3 E3 Adapter Family (~50) & CNC-bZIP Transcription Factors (4)',
    compartment: 'Cytoplasm (Degradation) → Nucleus (ARE Transcription)',
    summary:
      'Under normal redox balance, homodimeric KEAP1 tethers NRF2 to CUL3–RBX1 for continuous proteasomal degradation. Oxidative stress modifies reactive KEAP1 cysteines, releasing NRF2 to transcribe glutathione, thioredoxin, and drug-efflux genes.',
    branches: [
      { group: 'CUL3-E3 Redox Sensor', members: ['KEAP1', 'CUL3', 'RBX1'] },
      { group: 'CNC-bZIP TF Family (4)', members: ['NFE2L2 (NRF2)', 'NFE2L1 (NRF1)', 'NFE2L3', 'BACH1/2'] },
    ],
    druggability:
      'KEAP1 loss or NFE2L2 DLG/ETGE mutations confer broad chemo- and immunotherapy resistance; therapeutic hooks target NRF2-driven glutaminolysis, cysteine/xCT transport, or direct NRF2 molecular glues.',
    driverLinks: [{ id: 'keap1_nfe2l2', label: 'KEAP1/NFE2L2' }],
  },
  metabolic_neoenzyme: {
    title: 'IDH1/2 Neo-Enzyme & MTAP / PRMT5 Methionine Salvage',
    superfamily: 'Isocitrate Dehydrogenase Family (3) & Protein Arginine Methyltransferases (9 PRMTs)',
    compartment: 'Cytoplasm, Mitochondria & Nucleus',
    summary:
      'Two landmark cancer-metabolism engineering hooks: (1) Mutant IDH1/2 gain a neo-enzymatic reaction producing oncometabolite D-2-HG that blocks TET2/JmjC chromatin demethylases; (2) Homozygous 9p21 MTAP deletion accumulates MTA, partially poisoning PRMT5 and sensitizing tumor cells to MTA-cooperative PRMT5 inhibitors.',
    branches: [
      { group: 'IDH Family (3)', members: ['IDH1 (cytosol)', 'IDH2 (mitochondria)', 'IDH3A/B/G (TCA)'] },
      { group: 'MTAP–PRMT5 Axis', members: ['MTAP', 'PRMT5', 'WDR77 (MEP50)', 'MAT2A'] },
    ],
    druggability:
      'Vorasidenib (brain-penetrant IDH1/2 inhibitor, FDA-approved in glioma) and MTA-cooperative PRMT5 inhibitors (BMS-986504, AMG 193) achieve clean tumor-selective windows.',
    driverLinks: [
      { id: 'idh1_2', label: 'IDH1/2' },
      { id: 'cdkn2a_mtap', label: 'CDKN2A+MTAP' },
    ],
  },
  myc_family: {
    title: 'MYC / MYCN / MYCL : MAX Master Transcriptional Amplifier',
    superfamily: 'bHLH-LZ Transcription Factor Network (3 MYC Paralogs + MAX/MXD/MNT Network)',
    compartment: 'Nucleus (Global RNA Pol II Pause-Release)',
    summary:
      'MYC heterodimerizes with MAX to bind E-box motifs genome-wide, amplifying ribosome biogenesis, nucleotide synthesis, glycolysis, and cell-cycle transcription while upregulating CD47 and PD-L1 immune cloaks.',
    branches: [
      { group: 'MYC Oncogene Paralogs (3)', members: ['MYC (c-MYC)', 'MYCN (neuroblastoma/SCLC)', 'MYCL (SCLC)'] },
      { group: 'Obligate Partner & Brakes', members: ['MAX', 'MXD1–4', 'MNT', 'FBXW7 (E3 ligase)'] },
    ],
    druggability:
      'Intrinsically disordered outside the MYC:MAX zipper; approached via dominant-negative miniproteins (OMO-103), covalent MYC/MAX glues, and upstream MAPK/WNT/mTOR stability blockade (ERK Ser62 / GSK3β Thr58 phosphodegron).',
    driverLinks: [{ id: 'myc', label: 'MYC' }],
  },
};

// ============================================================================
// 3. Signaling Highways & Perturbation Scenarios (For signaling_atlas.js)
// ============================================================================

export const SIGNALING_HIGHWAYS = [
  {
    id: 'receptors',
    code: 'H1',
    name: 'Surface & Nuclear Receptors',
    short: 'H1 · Receptors',
    color: '#1D4ED8',
    soft: '#EFF6FF',
    summary: '~58 RTKs (ERBB, FGFR, MET, ALK, KIT, NTRK) + GRB2/SOS1/IRS1 adapters + 48 Nuclear Receptors (ESR1/AR).',
  },
  {
    id: 'mapk',
    code: 'H2',
    name: 'MAPK Cascade',
    short: 'H2 · MAPK',
    color: '#B91C1C',
    soft: '#FEF2F2',
    summary: 'RAS (K/N/H) → RAF (A/B/C) → MEK1/2 → ERK1/2 → FOS/JUN & Cyclin D1.',
  },
  {
    id: 'pi3k',
    code: 'H3',
    name: 'PI3K–AKT–mTOR',
    short: 'H3 · PI3K–mTOR',
    color: '#B45309',
    soft: '#FFFBEB',
    summary: 'PI3K (p110α/β/γ/δ) ↔ PTEN → AKT1–3 → mTORC1/2 → S6K1 (with S6K1 ⊣ IRS1 feedback).',
  },
  {
    id: 'dev',
    code: 'H4',
    name: 'WNT / Hippo / TGF-β',
    short: 'H4 · WNT/Hippo/TGFβ',
    color: '#4338CA',
    soft: '#EEF2FF',
    summary: 'APC/Axin/GSK3β ↔ β-catenin, NF2 → LATS ↔ YAP/TAZ:TEAD1–4, and SMAD2/3:SMAD4.',
  },
  {
    id: 'checkpoints',
    code: 'H5',
    name: 'Checkpoints & DNA Repair',
    short: 'H5 · Checkpoints',
    color: '#0F766E',
    soft: '#F0FDFA',
    summary: 'ATM/ATR → CHK1/2 → TP53 → p21, CDKN2A → CDK4/6 → RB1 → E2F, and BRCA1/2 ↔ PARP1/2.',
  },
  {
    id: 'metabolism',
    code: 'H6',
    name: 'Metabolism, Redox & MYC',
    short: 'H6 · Metab & MYC',
    color: '#6D28D9',
    soft: '#F5F3FF',
    summary: 'STK11/LKB1 → AMPK, KEAP1 ↔ NRF2, IDH1/2, MTAP ↔ PRMT5, and MYC/MYCN/MYCL:MAX.',
  },
];

// ============================================================================
// 4. Immune System Cast & 7-Step Chen-Mellman Cancer-Immunity Cycle (Ch. 2)
// ============================================================================

export const IMMUNE_CELL_ATLAS = {
  cycleSteps: [
    {
      step: 1,
      short: '1. Antigen Release',
      title: 'Tumor Cell Death Releases Neoantigens & DAMPs',
      zone: 'Tumor Bed',
      activeLineages: ['cdc1', 'nk', 'macrophage'],
      signal: 'Mutation-derived neoantigens, ATP, HMGB1, and cytosolic dsDNA (cGAS–STING → Type I IFN).',
      detail:
        'Spontaneous apoptosis, NK-cell lysis, radiation, or immunogenic chemotherapy releases tumor-specific peptide antigens and danger signals (DAMPs) into the tumor bed. Without Type I interferon alarms, antigens are ignored as harmless self-debris.',
      relatedTricks: [5, 8],
    },
    {
      step: 2,
      short: '2. cDC1 Capture',
      title: 'cDC1 Dendritic Cells Capture & Cross-Present Antigen',
      zone: 'Tumor → Lymphatics',
      activeLineages: ['cdc1', 'macrophage', 'caf'],
      signal: 'BATF3+ cDC1 uptake → MHC-I cross-presentation + MHC-II loading + CCR7 lymph-node migration.',
      detail:
        'Conventional type 1 dendritic cells (cDC1) are the indispensable scouts of antitumor immunity. They phagocytose tumor fragments, process proteins onto both MHC-I and MHC-II, upregulate CCR7, and migrate through lymphatic vessels to the draining lymph node.',
      relatedTricks: [6, 7],
    },
    {
      step: 3,
      short: '3. LN Priming',
      title: 'Lymph Node Priming of CD8+ CTLs, CD4+ Th1 & B Cells',
      zone: 'Draining Lymph Node',
      activeLineages: ['cdc1', 'cd8', 'cd4', 'treg', 'bcell'],
      signal: 'Signal 1 (TCR–pMHC) + Signal 2 (CD28–CD80/86) + Signal 3 (IL-12 / IL-2); countered by CTLA-4 & Tregs.',
      detail:
        'Inside the draining lymph node, cDC1 cells present tumor peptides to naive CD8+ T cells while CD4+ Th1 helper cells license cDC1 via CD40L and supply IL-2. B cells form germinal centers and tertiary lymphoid structures. FOXP3+ Tregs and CTLA-4 set the activation threshold.',
      relatedTricks: [2, 4],
    },
    {
      step: 4,
      short: '4. Blood Trafficking',
      title: 'Activated Effector T Cells Enter Systemic Circulation',
      zone: 'Bloodstream',
      activeLineages: ['cd8', 'cd4', 'nk', 'endothelium'],
      signal: 'S1PR1 lymph-node egress → blood circulation → CXCR3 chemokine homing toward CXCL9/10.',
      detail:
        'Clonally expanded CD8+ cytotoxic T lymphocytes (CTLs) exit the lymph node into the bloodstream, patrolling distant organs—which is why a successful immune response can eradicate microscopic metastases across the entire body.',
      relatedTricks: [6],
    },
    {
      step: 5,
      short: '5. Tumor Infiltration',
      title: 'Extravasation Across Tumor Endothelium & Stroma',
      zone: 'Vessel Wall → Stroma',
      activeLineages: ['cd8', 'endothelium', 'caf', 'mdsc', 'macrophage'],
      signal: 'Selectin rolling → LFA-1 / ICAM-1 & VLA-4 / VCAM-1 adhesion → transmigration past CAF collagen.',
      detail:
        'CTLs must arrest on tumor blood vessels expressing ICAM-1/VCAM-1 and squeeze through dense extracellular matrix. VEGF-driven leaky endothelium downregulates ICAM-1 while TGF-β-activated CAFs weave collagen walls that trap T cells at the tumor margin.',
      relatedTricks: [6, 7, 8],
    },
    {
      step: 6,
      short: '6. MHC-I Recognition',
      title: 'TCR Scans Peptide–MHC-I on the Tumor Cell Surface',
      zone: 'Tumor Synapse',
      activeLineages: ['cd8', 'nk', 'treg', 'mdsc'],
      signal: 'CD8+ TCR engages HLA-I/β2M–peptide; NK cells verify missing-self MHC-I; PD-1/PD-L1 tests brake.',
      detail:
        'Once inside the tumor nest, CD8+ CTLs interrogate every tumor cell via TCR recognition of intracellular peptides displayed on MHC-I (HLA-A/B/C + β2M). If a tumor deletes MHC-I to blind T cells, NK cells are wired to detect that missing-self signal.',
      relatedTricks: [1, 3, 4, 9],
    },
    {
      step: 7,
      short: '7. Tumor Killing',
      title: 'Perforin/Granzyme Lysis Amplifies the Next Cycle',
      zone: 'Tumor Bed (Self-Amplifying Loop)',
      activeLineages: ['cd8', 'nk', 'macrophage', 'bcell'],
      signal: 'Perforin pores + Granzyme B apoptosis + IFN-γ upregulation of MHC-I & CXCL9/10 → fresh antigen wave.',
      detail:
        'Activated CTLs and NK cells release perforin and granzyme B to trigger rapid tumor apoptosis, while IFN-γ boosts MHC-I and CXCL9/10 across neighboring tumor cells—releasing a broader wave of neoantigens (epitope spreading) that feeds Step 1.',
      relatedTricks: [1, 5, 8, 9],
    },
  ],
  lineages: [
    {
      id: 'cdc1',
      name: 'cDC1 Dendritic Cell',
      short: 'cDC1',
      branch: 'Myeloid · Antigen Scout',
      polarity: 'pro_immune',
      color: '#1D4ED8',
      markers: 'CLEC9A · XCR1 · BATF3 · MHC-I/II · CD80/86',
      role: 'Cross-presents phagocytosed tumor antigens onto MHC-I in draining lymph nodes and secretes IL-12 and CXCL9/10 to recruit CTLs.',
      vulnerability: 'Excluded by WNT/β-catenin signaling (suppressing CCL4) and paralyzed by tumor-derived PGE2 and VEGF.',
      tricks: [6, 7],
    },
    {
      id: 'cd8',
      name: 'CD8+ Cytotoxic T Cell (CTL)',
      short: 'CD8+ CTL',
      branch: 'Lymphoid · Primary Assassin',
      polarity: 'pro_immune',
      color: '#0F766E',
      markers: 'CD3 · CD8 · TCR · CXCR3 · PD-1 · TIM-3 · LAG-3',
      role: 'Recognizes intracellular mutant peptides on tumor MHC-I and kills target cells directly via perforin, granzyme B, and IFN-γ.',
      vulnerability: 'Exhausted by PD-L1/TIM-3/LAG-3 checkpoints, blinded by B2M/MHC-I loss, starved by lactic acid/adenosine, and excluded by CAF stroma.',
      tricks: [1, 3, 4, 6, 8],
    },
    {
      id: 'cd4',
      name: 'CD4+ Helper T Cell (Th1)',
      short: 'CD4+ Th1',
      branch: 'Lymphoid · Command & Licensing',
      polarity: 'pro_immune',
      color: '#0284C7',
      markers: 'CD3 · CD4 · CD40L · IFN-γ · IL-2',
      role: 'Recognizes MHC-II antigens, licenses cDC1 via CD40L to sustain strong CD8+ memory, and secretes IL-2 and IFN-γ to polarize M1 macrophages.',
      vulnerability: 'Diverted toward immunosuppressive Treg or Th2 states by local TGF-β and IL-10.',
      tricks: [2, 6],
    },
    {
      id: 'treg',
      name: 'FOXP3+ Regulatory T Cell (Treg)',
      short: 'FOXP3+ Treg',
      branch: 'Lymphoid · Self-Tolerance Brake',
      polarity: 'suppressive',
      color: '#B91C1C',
      markers: 'CD4 · CD25 (IL-2Rα) · FOXP3 · CTLA-4 · CCR8',
      role: 'Prevents autoimmunity in healthy organs by soaking up IL-2, stripping CD80/86 from dendritic cells via CTLA-4, and secreting TGF-β, IL-10, and adenosine (CD39/CD73).',
      vulnerability: 'Tumors selectively recruit CCR8+ Tregs as a living shield; depleted by Fc-engineered anti-CCR8 and anti-CTLA-4 antibodies.',
      tricks: [2, 8],
    },
    {
      id: 'nk',
      name: 'Natural Killer (NK) Cell',
      short: 'NK Cell',
      branch: 'Innate Lymphoid · Missing-Self Backup',
      polarity: 'pro_immune',
      color: '#0D9488',
      markers: 'CD56 · CD16 (FcγRIIIa) · NKG2D · NKG2A · KIR',
      role: 'Kills MHC-I-deficient tumor cells (missing-self) without prior priming, executes antibody-dependent cellular cytotoxicity (ADCC) via CD16, and secretes CCL5/XCL1 to recruit cDC1.',
      vulnerability: 'Suppressed by tumor HLA-E engaging NKG2A, shed NKG2D ligands, TGF-β, and hypoxic adenosine.',
      tricks: [3, 4, 8],
    },
    {
      id: 'macrophage',
      name: 'M1 / M2 Macrophage (TAM)',
      short: 'M1/M2 Macrophage',
      branch: 'Myeloid · Plastic Tissue Guard',
      polarity: 'dual',
      color: '#B45309',
      markers: 'CD68 · CSF1R · SIRPα (CD47 sensor) · SPP1 / ARG1',
      role: 'M1 macrophages phagocytose opsonized tumor cells and present antigen; however, tumors reprogram them into SPP1+/M2 TAMs that secrete VEGF, IL-10, and collagen-remodeling factors.',
      vulnerability: 'CD47 ("don\'t eat me") blocks SIRPα phagocytosis; KRAS/STK11 and hypoxia drive M2 TAM dominance.',
      tricks: [7, 9],
    },
    {
      id: 'mdsc',
      name: 'Myeloid-Derived Suppressor Cell (MDSC)',
      short: 'MDSC',
      branch: 'Myeloid · Metabolic Saboteur',
      polarity: 'suppressive',
      color: '#DC2626',
      markers: 'CD11b · CD33 · ARG1 · iNOS · S100A8/A9',
      role: 'Immature granulocytic/monocytic myeloid cells mobilized by tumor G-CSF/GM-CSF/IL-8 that deplete L-arginine and cysteine and flood the niche with reactive oxygen species (ROS) to nitrosylate T-cell receptors.',
      vulnerability: 'Targeted via CXCR2/CSF1R inhibition, myeloid reprogramming, or upstream oncogene shutdown (e.g., KRAS blockade).',
      tricks: [7, 8],
    },
    {
      id: 'bcell',
      name: 'B Cell & Plasma Cell (TLS)',
      short: 'B / Plasma Cell',
      branch: 'Lymphoid · Humoral & TLS Architect',
      polarity: 'pro_immune',
      color: '#4338CA',
      markers: 'CD19 · CD20 · BCR · IgG/IgA · CXCR5',
      role: 'Organizes intratumoral Tertiary Lymphoid Structures (TLS) that correlate strongly with checkpoint immunotherapy survival, presents antigen to T cells, and produces tumor-opsonizing IgG for NK/macrophage ADCC.',
      vulnerability: 'Regulatory B cells (Bregs) can secrete IL-10/TGF-β when chronically skewed by immunosuppressive stroma.',
      tricks: [6, 9],
    },
    {
      id: 'caf',
      name: 'Cancer-Associated Fibroblast (CAF)',
      short: 'CAF Stroma',
      branch: 'Stromal · Physical Fortress Builder',
      polarity: 'suppressive',
      color: '#92400E',
      markers: 'FAP · α-SMA · LRRC15 · COL1A1 · CXCL12',
      role: 'Activated by tumor TGF-β to deposit crosslinked collagen and fibronectin walls, elevate interstitial fluid pressure (crushing drug penetration), and secrete CXCL12 that traps CD8+ T cells outside tumor nests.',
      vulnerability: 'Targeted via TGF-β traps, FAP-directed radioligands/cytokines, and stromal remodeling.',
      tricks: [6],
    },
    {
      id: 'endothelium',
      name: 'Tumor Vascular Endothelium',
      short: 'Endothelium',
      branch: 'Stromal · Trafficking Gateway',
      polarity: 'dual',
      color: '#64748B',
      markers: 'CD31 · VEGFR2 · ICAM-1 · VCAM-1 · FasL',
      role: 'Normal venules express ICAM-1 and VCAM-1 to guide effector T cells into tissue. Excess tumor VEGF creates tortuous, leaky, anergic vessels that starve oxygen (hypoxia) and block T-cell extravasation.',
      vulnerability: 'Normalized by anti-VEGF / PD-1×VEGF bispecifics (bevacizumab, ivonescimab), restoring both T-cell entry and drug perfusion.',
      tricks: [6, 8],
    },
  ],
};

// ============================================================================
// 5. Three Cellular Protein-Disposal Machines (Ch. 6)
// ============================================================================

export const CELLULAR_DISPOSAL_SYSTEMS = [
  {
    id: 'proteasome',
    num: '01',
    name: 'Ubiquitin–Proteasome System (26S UPS)',
    short: '26S Proteasome',
    color: '#1D4ED8',
    soft: '#EFF6FF',
    compartment: 'Cytoplasm & Nucleus',
    substrateScope: 'Soluble intracellular proteins, transcription factors, kinases, misfolded polypeptides.',
    nativeMachinery:
      'An ATP-driven E1 → E2 → E3 cascade (~600 human E3 ligases, including MDM2, KEAP1, SCF-βTrCP, CRBN, and VHL) attaches Lys48-linked polyubiquitin (K48-Ub) chains. The 19S regulatory cap recognizes K48-Ub, unfolds the target, and threads it into the 20S catalytic barrel to shred it into 8–12 amino acid peptides (which also supply MHC-I antigen presentation!).',
    hijackMechanism:
      'PROTACs (heterobifunctional dumbbells) and Molecular Glues (monovalent stabilizers) induce a ternary complex between an E3 ligase (most commonly CRBN or VHL) and a cancer driver that is not its natural substrate—forcing catalytic K48-ubiquitination and complete proteasomal destruction.',
    clinicalExamples: [
      'Lenalidomide / Pomalidomide (CRBN molecular glues degrading IKZF1/3)',
      'Vepdegestrant / ARV-471 (CRBN PROTAC degrading ESR1)',
      'ASP3082 (VHL PROTAC degrading KRAS G12D)',
      'Bortezomib / Carfilzomib (direct 20S proteasome inhibitors in multiple myeloma)',
    ],
    physicsLimit:
      'Cannot reach secreted or extracellular-only domains, and requires an accessible lysine on the target protein plus active E3 expression in the tumor cell (CRBN loss drives glue resistance).',
  },
  {
    id: 'lysosome',
    num: '02',
    name: 'Endosome–Lysosome Pathway',
    short: 'Endosome–Lysosome',
    color: '#0F766E',
    soft: '#F0FDFA',
    compartment: 'Plasma Membrane → Endosomes → Acidic Lysosome (pH 4.5–5.0)',
    substrateScope: 'Transmembrane receptors (~5,500 surfaceome), secreted proteins, antibody-bound antigens, ADCs.',
    nativeMachinery:
      'Plasma-membrane proteins are internalized via clathrin- or caveolin-mediated endocytosis into early endosomes (pH ~6.2), sorted by ESCRT complexes (often via K63-ubiquitination) or recycling shuttles (CI-M6PR, ASGPR, RNF43/ZNRF3) into late endosomes, and fused with lysosomes (pH 4.5–5.0) packed with >50 acid hydrolases including Cathepsin B, L, and D.',
    hijackMechanism:
      'Two major drug-engineering platforms hijack this route: (1) LYTACs, AbTACs, and PROTABs bridge membrane/secreted targets (EGFR, HER2, PD-L1) to CI-M6PR, ASGPR, or membrane E3s (RNF43/ZNRF3) to drag them into the lysosome; (2) Antibody-Drug Conjugates (ADCs) ride endocytosis so lysosomal Cathepsin B cleaves the linker (GGFG or Val-Cit) and releases membrane-permeable cytotoxic payload inside the tumor.',
    clinicalExamples: [
      'Trastuzumab deruxtecan / T-DXd (HER2 ADC cleaved by lysosomal cathepsins)',
      'Enfortumab vedotin (Nectin-4 ADC with Val-Cit cathepsin-cleavable linker)',
      'CI-M6PR & ASGPR LYTACs / RNF43 PROTABs (extracellular & membrane protein degraders)',
      'Amivantamab (EGFR×MET bispecific accelerating receptor internalization & lysosomal turnover)',
    ],
    physicsLimit:
      'Requires robust receptor internalization and trafficking to lysosomes rather than FcRn/early-endosome recycling back to the cell surface; bystander ADC payloads must balance potency against systemic interstitial lung/marrow toxicity.',
  },
  {
    id: 'autophagy',
    num: '03',
    name: 'Macroautophagy & Autophagosome',
    short: 'Autophagosome',
    color: '#B45309',
    soft: '#FFFBEB',
    compartment: 'Cytoplasm (Double-Membrane Vesicle → Autolysosome)',
    substrateScope: 'Large protein aggregates, damaged mitochondria (mitophagy), lipid droplets, and macropinocytosed extracellular protein.',
    nativeMachinery:
      'When nutrient/ATP levels fall (AMPK ON, mTORC1 OFF), ULK1 and the VPS34/Beclin-1 complex nucleate a double-membrane phagophore decorated with LC3-II. Receptors like p62/SQSTM1 load bulk cargo inside; the sealed autophagosome fuses with a lysosome to form an autolysosome that recycles amino acids, nucleotides, and fatty acids.',
    hijackMechanism:
      'In oncology, autophagy acts as both a survival dependency and an emerging degrader route: KRAS- and STK11-mutant pancreatic/lung tumors upregulate basal autophagy and macropinocytosis to survive nutrient starvation and MAPK inhibition (exposing vulnerability to ULK1, VPS34, or lysosomal inhibitors), while emerging AUTAC and ATTEC molecules tether targets directly to LC3-II for bulk disposal.',
    clinicalExamples: [
      'KRAS/MAPK inhibitor + autophagy blockade (ULK1/2 DCC-3116, hydroxychloroquine trials)',
      'STK11/LKB1-mutant lung tumors relying on lysosomal/autophagic nutrient scavenging',
      'AUTAC / ATTEC / AUTOTAC preclinical bulk-aggregate degraders recruiting LC3 or p62',
    ],
    physicsLimit:
      'Autophagy plays a dual role—suppressing early tumor initiation by clearing damaged mitochondria, yet fueling established tumor survival under hypoxia and therapy stress; systemic lysosome inhibition has a narrow CNS/retinal therapeutic window.',
  },
];
