// Veritope Oncology Engineering Atlas — Master Drivers 1–8
// Canonical schema: SCHEMA.md | Live-verified against EuropePMC & ClinicalTrials.gov v2 (Dec 2026)

export const DRIVERS_1_TO_8 = [
  // =========================================================================
  // 1. TP53 (p53) — FLAGSHIP ULTRA-DEEP
  // =========================================================================
  {
    id: "tp53",
    rank: 1,
    symbol: "TP53",
    proteinName: "Cellular tumor antigen p53",
    roleType: "brake",
    roleLabel: "Tumor Suppressor (Missing Stress-Checkpoint Brake)",
    familyAndPathwayContext:
      "p53 transcription-factor family (TP53, TP63, TP73 — 3 of ~1,600 human TFs) · Central DNA-damage & stress-checkpoint hub operating alongside ~300+ tumor-suppressor and repair genes (RB1, ATM, ATR, BRCA1/2, CDKN2A, PTEN)",
    subcellularLocation: "Nucleus (active homotetramer on DNA) / Cytoplasm (constitutive MDM2 degradation)",
    molecularWeightKda: 43.7,
    oligomerState: "Homotetramer (4 × 43.7 kDa ≈ 175 kDa active transcription factor complex)",
    physicalSizeNm: 8.5,
    druggabilityRating: "Hard / Niche Reactivation (~1% Y220C allele; otherwise indirect or pMHC)",
    oneLineHook: "A central genomic stress-checkpoint hub (one of many overlapping tumor suppressors) — mutated in half of all human cancers, where mutant p53 also poisons remaining wild-type tetramers and forces cells onto G2/M checkpoint dependence.",
    overview:
      "TP53 encodes p53, the most frequently mutated gene in human cancer (~50% of all solid tumors and >90% of high-grade serous ovarian and small-cell lung cancers). In unstressed cells, p53 is synthesized continuously and destroyed within ~20 minutes by the E3 ubiquitin ligase MDM2. DNA double-strand breaks, replication fork collapse, hypoxia, or oncogenic stress (RAS/MYC hyperactivation) sever the MDM2 tether, allowing p53 monomers to assemble into a symmetric homotetramer that binds consensus DNA response elements and launches either reversible G1/S cell-cycle arrest (p21/CDKN1A), DNA repair (GADD45A, XPC, DDB2), metabolic antioxidant defense (TIGAR), ferroptosis (SLC7A11 repression), or irreversible mitochondrial apoptosis (PUMA, NOXA, BAX). Unlike classical tumor suppressors that only suffer simple deletions, ~75% of cancer-associated TP53 alterations are missense mutations clustered in the central DNA-binding domain (DBD) — producing stable, abundant mutant proteins that lose wild-type tumor suppression, exert dominant-negative poisoning over any remaining wild-type allele inside mixed tetramers, and frequently trigger amyloid-like aggregation or neomorphic transcriptional rewiring.",
    normalLifecycle: {
      summary:
        "Wild-type p53 operates as an ultra-fast hair-trigger circuit: held at trace steady-state levels by an autoregulatory MDM2 negative-feedback loop until genotoxic or oncogenic stress phosphorylates or uncouples MDM2, unleashing tetrameric transcription.",
      steps: [
        {
          title: "1. Constitutive Synthesis & MDM2/MDMX Tethering",
          actor: "p53 + MDM2 / MDMX (MDM4)",
          detail:
            "In healthy, unstressed cells, p53 is continuously translated, but its N-terminal transactivation domain (TAD1, residues 17–29) is immediately captured by the E3 ubiquitin ligase MDM2 and its catalytically inactive partner MDMX (MDM4). MDM2 polyubiquitylates C-terminal lysines on p53 and shuttles it to the 26S proteasome, keeping its half-life under 20 minutes."
        },
        {
          title: "2. Stress Sensing: DNA Damage vs. Oncogenic Alarm",
          actor: "ATM / ATR / CHK1 / CHK2 & p14ARF",
          detail:
            "Two independent alarm lines converge on MDM2. DNA double-strand breaks activate ATM → CHK2, while stalled replication forks activate ATR → CHK1; these kinases phosphorylate p53 (Ser15, Thr18, Ser20) and MDM2 (Ser395), sterically breaking the p53–MDM2 handshake. In parallel, aberrant MYC or RAS firing induces p14ARF (from CDKN2A), which sequesters MDM2 inside the nucleolus."
        },
        {
          title: "3. Nuclear Accumulation & Homotetramer Assembly",
          actor: "p53 Oligomerization Domain (residues 325–356)",
          detail:
            "Freed from ubiquitylation, p53 protein concentration spikes 10- to 50-fold in the nucleus. Acetylation of the C-terminal regulatory domain by p300/CBP prevents re-ubiquitylation and promotes assembly of four p53 monomers into a cooperative dimer-of-dimers homotetramer — a geometry strictly required for high-affinity DNA binding."
        },
        {
          title: "4. Sequence-Specific DNA Binding & Decision Fork",
          actor: "Zn2+-stabilized DNA-Binding Domain (residues 94–292)",
          detail:
            "The four β-sandwich core domains grip two 10-base-pair half-sites on chromatin (PuPuPuC(A/T)(T/A)GPyPyPy). Mild or transient damage preferentially activates high-affinity cell-cycle arrest and repair promoters (CDKN1A/p21, GADD45A, RRM2B, TIGAR); sustained or irreparable damage crosses the threshold to transcribe lower-affinity pro-apoptotic genes (BBC3/PUMA, PMAIP1/NOXA, BAX)."
        },
        {
          title: "5. G1/S Arrest, Repair, or Mitochondrial Apoptosis",
          actor: "p21 (WAF1) / GADD45A / PUMA / BAX",
          detail:
            "p21 inhibits CDK2 and CDK4/6, keeping RB1 hypophosphorylated and halting S-phase entry while GADD45A and nucleotide-excision repair enzymes fix DNA. If damage persists, PUMA and NOXA neutralize anti-apoptotic BCL-2/MCL-1, liberating BAX/BAK to permeabilize the outer mitochondrial membrane, release cytochrome c, and execute caspase-mediated apoptosis."
        },
        {
          title: "6. Autoregulatory Reset",
          actor: "MDM2 Transcriptional Feedback & WIP1 (PPM1D)",
          detail:
            "p53 directly transcribes the MDM2 gene and the phosphatase WIP1 (PPM1D). Once DNA repair finishes and ATM/ATR signaling subsides, newly synthesized MDM2 and WIP1 dephosphorylate and degrade p53, smoothly releasing the G1/S brake so healthy tissue resumes normal homeostasis."
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: "R175H",
          class: "Structural destabilizer (Zn2+ loop L2)",
          freqNote: "~5–6% of all TP53 mutations (#1 hotspot)",
          effect:
            "Distorts the zinc-coordinating L2/L3 loop architecture, causing the DNA-binding domain to unfold at 37°C, aggregate into amyloid-like fibrils, and poison wild-type p53 in mixed tetramers; generates a recurrent HLA-A*02:01 public neoantigen (HMTEVVRHC)."
        },
        {
          variant: "R248Q / R248W",
          class: "DNA-contact mutant (minor groove)",
          freqNote: "~6–7% of TP53 mutations",
          effect:
            "Directly eliminates the arginine side chain that inserts into the DNA minor groove while leaving the global β-sandwich fold largely intact — rendering small-molecule folding stabilization ineffective."
        },
        {
          variant: "R273H / R273C",
          class: "DNA-contact mutant (phosphate backbone)",
          freqNote: "~6% of TP53 mutations",
          effect:
            "Abolishes electrostatic contact with the DNA sugar-phosphate backbone without creating a druggable structural pocket, silencing canonical p21/PUMA transcription."
        },
        {
          variant: "R249S / G245S / R282W",
          class: "Structural destabilizers (L3 loop / H2 helix)",
          freqNote: "~8–10% combined (R249S classic in aflatoxin B1 HCC)",
          effect:
            "Destabilizes local DNA-contacting loops or the H2 α-helix by 2–4 kcal/mol, dropping the melting temperature (Tm) near or below body temperature."
        },
        {
          variant: "Y220C",
          class: "Surface-crevice structural destabilizer",
          freqNote: "~1% of all solid tumors (~1.8% of TP53 missense)",
          effect:
            "Replaces a bulky buried tyrosine phenyl ring in the β-sandwich periphery with a tiny cysteine, carving a deep, druggable ~150 Å³ hydrophobic crevice distant from the DNA-binding surface that destabilizes p53 by ~4 kcal/mol (Tm drops from ~45°C to ~36°C)."
        },
        {
          variant: "Truncating / Nonsense / Splice (e.g., R213*, frameshifts)",
          class: "Complete loss-of-function (null)",
          freqNote: "~25–30% of TP53 alterations",
          effect:
            "Triggers nonsense-mediated mRNA decay or yields truncated fragments lacking the oligomerization domain, leaving zero protein for small-molecule folding correctors to bind."
        }
      ],
      summary:
        "Mutant p53 breaks the MDM2 feedback loop and accumulates to massive nuclear levels. Because p53 acts as a homotetramer, a single mutant copy poisons wild-type monomers (dominant-negative), abolishes G1/S arrest, drives chromosomal instability, and creates an acute survival dependency on G2/M checkpoints (ATR/CHK1/WEE1).",
      steps: [
        {
          title: "1. Loss of Wild-Type DNA Binding & Failure to Induce MDM2",
          actor: "Missense Mutant p53",
          detail:
            "Whether via direct loss of DNA contact (R248, R273) or thermal unfolding at 37°C (R175H, Y220C, R282W), mutant p53 fails to bind canonical response elements. Because it can no longer transcribe MDM2, its own negative-feedback degrader disappears, causing mutant p53 to pile up to intense IHC-positive nuclear levels."
        },
        {
          title: "2. Dominant-Negative Tetramer Poisoning & Co-Aggregation",
          actor: "Heterotetramers (Mutant : Wild-Type) & p63 / p73",
          detail:
            "Early in tumorigenesis, while one wild-type TP53 copy remains, mutant p53 keeps an intact C-terminal oligomerization domain and co-assembles with wild-type monomers into inactive mixed tetramers (15 of 16 stoichiometric combinations contain ≥1 mutant subunit). Unfolded structural mutants (R175H, R282W) also co-aggregate and sequester tumor-suppressive paralogs p63 and p73."
        },
        {
          title: "3. Collapse of the G1/S Checkpoint & Tolerance of DNA Breaks",
          actor: "Silent CDKN1A (p21) & Silent PUMA / BAX",
          detail:
            "Without p21 induction, cancer cells charge straight from G1 into S phase carrying unrepaired DNA lesions, double-strand breaks, and centrosome amplifications — accelerating whole-genome doubling, aneuploidy, and rapid Darwinian clone diversification."
        },
        {
          title: "4. Forced Reliance on G2/M Life Support (ATR / CHK1 / WEE1)",
          actor: "Replication Stress & G2/M Kinases",
          detail:
            "Because the G1/S brake is gone, TP53-mutant cells become 100% dependent on the S- and G2/M-phase kinases ATR, CHK1, and WEE1 to keep CDK1 phosphorylated and prevent premature entry into mitosis with shattered chromosomes — creating a druggable synthetic vulnerability (mitotic catastrophe)."
        },
        {
          title: "5. Metabolic, Ferroptotic & Innate-Immune Rewiring",
          actor: "SLC7A11, SREBP2, and TBK1/STING Suppression",
          detail:
            "Loss of wild-type p53 relieves repression of the cystine transporter SLC7A11 (blunting ferroptosis), unleashes glycolytic flux (loss of TIGAR), and — for certain missense mutants — co-activates SREBP2 to hyper-drive the mevalonate pathway while binding TBK1 to block cGAS–STING interferon signaling from cytosolic micronuclei."
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy:
        "Trying to bolt a missing brake pedal back onto a moving car using a tiny wrench — except for the rare Y220C mutant, where the mutation accidentally punches a neat keyhole right into the side of the engine block.",
      pocketDetails:
        "Wild-type p53's DNA-binding domain (residues 94–292) is an immunoglobulin-like β-sandwich stabilized by a single structural Zn2+ ion, possessing a flat, polar DNA-binding interface with NO deep druggable small-molecule cleft. Most TP53 mutations either delete the protein outright (~25–30%), strip away surface DNA-contact arginines (R248, R273) without creating a pocket, or globally unfold the core (R175H). The celebrated structural exception is Y220C (~1% of solid tumors): losing the buried Tyr220 aromatic ring opens a well-defined, water-filled hydrophobic crevice (~150 Å³) opposite the DNA-binding face. Small-molecule structural correctors such as rezatapopt (PC14586) wedge into this Y220C pocket, restoring ~3–4 kcal/mol of folding stability so mutant p53 snaps back into its wild-type tetramer conformation and re-engages DNA.",
      defaultStructureKey: "tp53_y220c",
      additionalStructureKeys: ["tp53_dna"]
    },
    cancers: [
      {
        organId: "ovary",
        cancerName: "High-Grade Serous Ovarian Cancer (HGSOC)",
        prevalencePct: 96,
        note: "Near-universal truncal TP53 mutation (>95%); Y220C subgroup is a lead enrichment cohort for rezatapopt."
      },
      {
        organId: "lung",
        cancerName: "Small-Cell Lung Cancer (SCLC) & Squamous NSCLC",
        prevalencePct: 90,
        note: "Truncal co-loss with RB1 in ~90% of SCLC and ~80% of lung squamous cell carcinoma; ~50% of lung adenocarcinoma."
      },
      {
        organId: "esophagus",
        cancerName: "Esophageal Squamous & Adenocarcinoma",
        prevalencePct: 83,
        note: "Early event in Barrett esophagus progression and esophageal squamous tumorigenesis."
      },
      {
        organId: "head_neck",
        cancerName: "HPV-Negative Head & Neck Squamous Cell Carcinoma",
        prevalencePct: 80,
        note: "HPV-negative HNSCC carries ~75–85% TP53 mutations; HPV-positive HNSCC degrades WT p53 via viral E6."
      },
      {
        organId: "colon",
        cancerName: "Colorectal Adenocarcinoma (MSS CRC)",
        prevalencePct: 60,
        note: "Classic adenoma-to-carcinoma transition brake loss following truncal APC mutation."
      },
      {
        organId: "pancreas",
        cancerName: "Pancreatic Ductal Adenocarcinoma (PDAC)",
        prevalencePct: 70,
        note: "Co-mutated with KRAS in ~70% of PDAC; drives chromosomal instability and metastasis."
      },
      {
        organId: "breast",
        cancerName: "Triple-Negative / Basal-Like Breast Cancer",
        prevalencePct: 80,
        note: "~80% mutated in basal-like/TNBC vs. ~20–30% in luminal HR+ breast cancer (overall ~35%)."
      },
      {
        organId: "uterus",
        cancerName: "Uterine Serous Carcinoma",
        prevalencePct: 90,
        note: "Defines the copy-number-high, poor-prognosis molecular subtype of endometrial cancer."
      },
      {
        organId: "bladder",
        cancerName: "Muscle-Invasive Urothelial Carcinoma",
        prevalencePct: 50,
        note: "Enriched in high-grade invasive bladder cancers alongside RB1 and chromatin-modifier loss."
      },
      {
        organId: "blood_marrow",
        cancerName: "Complex-Karyotype AML & High-Risk MDS",
        prevalencePct: 15,
        note: "Present in ~10–15% of de novo AML/MDS and >70% of therapy-related/complex-karyotype myeloid neoplasms; confers dismal chemo/venetoclax outcomes."
      },
      {
        organId: "brain",
        cancerName: "Glioblastoma & IDH-Mutant Astrocytoma",
        prevalencePct: 35,
        note: "~30% of IDH-WT GBM (plus frequent MDM2/MDM4 amplification) and >85% of IDH-mutant astrocytomas."
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: "mdm2_mdmx",
          label: "MDM2 / MDMX E3 Ligase Complex",
          relation: "Degrades WT p53; autoregulated feedback target",
          direction: "inhibits",
          detail:
            "MDM2 ubiquitylates p53 for proteasomal destruction and is itself transcriptionally induced by WT p53. Amplified in TP53-WT liposarcomas and gliomas."
        },
        {
          id: "cdkn1a_p21",
          label: "CDKN1A (p21 WAF1/CIP1)",
          relation: "Direct transcriptional target (G1/S arrest)",
          direction: "activates",
          detail:
            "Potent CDK2/CDK4/6 inhibitor that locks RB1 in its active hypophosphorylated state to halt cell-cycle progression after DNA damage."
        },
        {
          id: "puma_bax",
          label: "PUMA / NOXA / BAX",
          relation: "Direct pro-apoptotic BH3-only & pore targets",
          direction: "activates",
          detail:
            "Overwhelms BCL-2/MCL-1 survival shields to permeabilize mitochondria and execute caspase-dependent apoptosis under severe stress."
        },
        {
          id: "gadd45_dna_repair",
          label: "GADD45A / XPC / RRM2B",
          relation: "Direct DNA-repair & dNTP-supply targets",
          direction: "activates",
          detail:
            "Coordinates nucleotide excision repair, chromatin relaxation, and ribonucleotide reductase dNTP synthesis during genome maintenance."
        },
        {
          id: "slc7a11_tigar",
          label: "TIGAR & SLC7A11",
          relation: "Direct metabolic & redox transcriptional targets",
          direction: "inhibits",
          detail:
            "WT p53 activates TIGAR (limiting glycolysis) and represses SLC7A11 (sensitizing stressed cells to iron-dependent lipid peroxidation / ferroptosis)."
        }
      ],
      secondDegree: [
        {
          id: "g1s_collapse",
          label: "G1/S Restriction Collapse (RB1 Hyperphosphorylation)",
          parentIds: ["cdkn1a_p21"],
          direction: "activates",
          detail:
            "Without p21, CDK2/4/6 fire unchecked despite DNA strand breaks, dumping damaged chromosomes directly into S-phase replication forks."
        },
        {
          id: "apoptosis_evasion",
          label: "Mitochondrial Apoptotic Resistance",
          parentIds: ["puma_bax", "mdm2_mdmx"],
          direction: "inhibits",
          detail:
            "Loss of PUMA/NOXA induction allows clones to survive DNA-damaging platinum, anthracyclines, and radiation, enriching for resistant subclones."
        },
        {
          id: "genomic_instability",
          label: "Chromosomal Instability & Cytosolic Micronuclei",
          parentIds: ["gadd45_dna_repair", "cdkn1a_p21"],
          direction: "activates",
          detail:
            "Defective DNA repair + unchecked replication generates lagging chromosomes, aneuploidy, and ruptured cytosolic micronuclei."
        },
        {
          id: "metabolic_redox_shift",
          label: "Cystine/GSH Buffering, Glycolysis & SREBP2 Activation",
          parentIds: ["slc7a11_tigar"],
          direction: "activates",
          detail:
            "Mutant p53 derepresses SLC7A11 (boosting glutathione), releases glycolytic flux (TIGAR loss), and co-activates SREBP2 to ramp up cholesterol/mevalonate synthesis."
        }
      ],
      thirdDegree: [
        {
          id: "atr_chk1_wee1",
          label: "G2/M Checkpoint Dependency (ATR / CHK1 / WEE1)",
          parentIds: ["g1s_collapse", "genomic_instability"],
          direction: "activates",
          therapeuticHook:
            "Synthetic vulnerability: ATR, CHK1, and WEE1 inhibitors (e.g., adavosertib, azenosertib, camonsertib) force TP53-mutant cells into premature mitosis with unrepaired DNA → mitotic catastrophe (limited clinically by overlapping hematologic/GI tox).",
          detail:
            "With G1/S arrest abolished, survival depends entirely on ATR → CHK1 and WEE1 phosphorylating CDK1 (Tyr15) to pause at G2/M."
        },
        {
          id: "ferroptosis_axis",
          label: "SLC7A11-Driven Ferroptosis Evasion & GPX4 Axis",
          parentIds: ["metabolic_redox_shift"],
          direction: "inhibits",
          therapeuticHook:
            "Cystine-depletion, System xc- (SLC7A11) blockade, or GPX4/FSP1 inhibition can re-sensitize TP53-null/mutant tumors to ferroptotic lipid peroxidation.",
          detail:
            "High SLC7A11 imports cystine for glutathione synthesis, fueling GPX4 to neutralize lethal lipid peroxides."
        },
        {
          id: "mevalonate_yap",
          label: "Mevalonate / Geranylgeranylation → YAP/TAZ & Prenylation",
          parentIds: ["metabolic_redox_shift"],
          direction: "activates",
          therapeuticHook:
            "HMGCR/mevalonate pathway inhibition (statins, geranylgeranyltransferase inhibitors) disrupts mutant-p53-driven SREBP2 prenylation required for RhoA/YAP nuclear activity.",
          detail:
            "Mutant p53 binds SREBP2 on chromatin to upregulate mevalonate enzymes, supplying geranylgeranyl pyrophosphate for Rho GTPases and YAP/TAZ."
        },
        {
          id: "cgas_sting_suppression",
          label: "TBK1/STING Innate Immune Silencing",
          parentIds: ["genomic_instability", "apoptosis_evasion"],
          direction: "inhibits",
          therapeuticHook:
            "Micronuclei normally trigger cGAS–STING type-I IFN alarms, but mutant p53 binds TBK1 to mute STING; reactivating STING or bypassing T-cell priming via pMHC TCR-mimics (H2-scDb) / TCR-T unlocks mutant p53.",
          detail:
            "Missense mutant p53 interferes with the cGAS–STING–TBK1–IRF3 trimeric complex, letting chromosomally unstable tumors evade innate immune clearance."
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 7,
        strength: "Primary",
        mechanism:
          "TP53 loss drives WNT/CCL2/CSF1 chemokine reprogramming and suppresses cGAS–STING–TBK1 signaling, recruiting immunosuppressive SPP1+ tumor-associated macrophages (TAMs) and neutrophils/MDSCs."
      },
      {
        trickId: 1,
        strength: "Secondary",
        mechanism:
          "Wild-type p53 normally induces miR-34a to suppress PD-L1 mRNA; TP53 loss collapses miR-34a, elevating tumor PD-L1 expression alongside high tumor mutational burden (TMB) in lung and other carcinomas."
      },
      {
        trickId: 3,
        strength: "Secondary",
        mechanism:
          "Loss of WT p53 diminishes TAP1 and ERAP1 antigen-processing transcription, blunting MHC-I peptide loading and impairing natural CD8+ T-cell visibility."
      },
      {
        trickId: 5,
        strength: "Primary",
        mechanism:
          "Co-loss of TP53 with RB1 enables radical epigenetic lineage plasticity (e.g., EGFR-mutant lung adenocarcinoma or prostate adenocarcinoma transdifferentiating into neuroendocrine small-cell tumors that shed original targets)."
      }
    ],
    biotechBattlefield: [
      {
        modality: "Small-Molecule Structural Folding Corrector",
        drugName: "Rezatapopt (PC14586)",
        company: "PMV Pharmaceuticals",
        era: "2020–2026 (Allele-Specific Structural Corrector)",
        status: "Active Clinical",
        mechanism:
          "First-in-class oral small molecule engineered specifically to bind the ~150 Å³ hydrophobic cavity carved by the TP53 Y220C mutation, thermally stabilizing mutant p53 back into its wild-type tetramer fold to restore p21/PUMA transcription.",
        clinicalOutcome:
          "Phase 1 PYNNACLE (NEJM 2026, n=77): 20% overall ORR and 30% ORR in KRAS-WT patients at ≥1150 mg QD (RP2D 2000 mg QD with food), with confirmed responses across ovarian, breast, and other solid tumors; pivotal Phase 2 registrational cohorts actively enrolling.",
        whySucceededOrFailed:
          "First clean human proof-of-concept that a mutated tumor-suppressor protein can be structurally refolded in patients; however, structurally restricted to the ~1% Y220C allele and requires wild-type KRAS (all Phase 1 responders were KRAS-WT).",
        sideEffects:
          "Nausea (58%), vomiting (44%), elevated blood creatinine (39%), fatigue (39%), anemia (36%, Grade ≥3 in 16%), and transient AST/ALT transaminase elevations; GI toxicity substantially improved when dosed with food (only 3% TRAE discontinuation).",
        refs: ["PMID:41740031", "PMID:39945593", "PMID:40932470", "NCT04585750"]
      },
      {
        modality: "Small-Molecule Cysteine-Reactive Prodrug (Putative Reactivator)",
        drugName: "Eprenetapopt (APR-246)",
        company: "Aprea Therapeutics",
        era: "2012–2022",
        status: "Failed / Halted",
        mechanism:
          "Converted spontaneously to methylene quinuclidinone (MQ), a Michael acceptor that covalently modifies cysteines in p53's DNA-binding domain (Cys124/Cys277) — while simultaneously depleting cellular glutathione and inhibiting thioredoxin reductase (TrxR1) to induce oxidative stress/ferroptosis.",
        clinicalOutcome:
          "Promising single-arm Phase 1b/2 CR rates (~40–50%) with azacitidine in TP53-mutant MDS/AML failed to replicate in randomized Phase 3 MDS (NCT03745716): CR rate 33.3% vs. 22.4% for azacitidine alone (p=0.13, missed primary endpoint).",
        whySucceededOrFailed:
          "Severe mechanism-of-action ambiguity: MQ reacts promiscuously with cellular thiols/glutathione rather than selectively refolding diverse p53 mutants, leaving insufficient therapeutic specificity to beat standard hypomethylating therapy in Phase 3.",
        sideEffects:
          "Reversible CNS neurotoxicity (dizziness, ataxia, tremor, confusion — classic dose-limiting tox), febrile neutropenia, nausea/vomiting, and cytopenias.",
        refs: ["PMID:33449813", "PMID:40657305", "NCT03745716"]
      },
      {
        modality: "Small-Molecule MDM2–p53 PPI Antagonists (WT TP53 Only)",
        drugName: "Idasanutlin, Navtemadlin (KRT-232), Milademetan & Brigimadlin (BI 907828)",
        company: "Roche, Kartos, Rain Oncology, Boehringer Ingelheim",
        era: "2008–2026",
        status: "Failed / Halted",
        mechanism:
          "Oral small molecules occupying the hydrophobic p53-binding cleft on MDM2, liberating wild-type p53 in TP53-WT tumors (e.g., MDM2-amplified dedifferentiated liposarcoma, AML, myelofibrosis). Completely inactive in TP53-mutant cancers.",
        clinicalOutcome:
          "Idasanutlin failed Phase 3 MIRROS in AML (NCT02545283; no OS benefit); milademetan failed Phase 3 MANTRA in DDLPS (NCT04979442; mPFS 3.6 vs 2.2 mo, NS); brigimadlin missed primary PFS endpoint vs. doxorubicin in Phase 2/3 Brightline-1 (NCT05218499, mPFS 8.4 mo, ORR 22.3% vs surprisingly strong doxorubicin arm). Navtemadlin remains active in Phase 3 myelofibrosis (POIESIS/BOREAS).",
        whySucceededOrFailed:
          "A textbook on-target physiological ceiling: blocking MDM2 activates wild-type p53 inside healthy bone marrow megakaryocytes and GI crypts, causing delayed, severe thrombocytopenia and neutropenia that restrict dose intensity — while simultaneously selecting for emergent TP53-mutant escape clones.",
        sideEffects:
          "Dose-limiting delayed Grade 3/4 thrombocytopenia and neutropenia (on-target megakaryocyte p53 activation), anemia, severe nausea/diarrhea, and fatigue.",
        refs: ["PMID:35413116", "PMID:40788172", "PMID:42599166", "PMID:41793151", "NCT02545283", "NCT04979442", "NCT05218499"]
      },
      {
        modality: "Stapled α-Helical Peptide (Dual MDM2 / MDMX Antagonist)",
        drugName: "ALRN-6924 (Sulanemadlin)",
        company: "Aileron Therapeutics",
        era: "2015–2024",
        status: "Failed / Halted",
        mechanism:
          "Hydrocarbon-stapled cell-penetrating α-helical peptide mimicking p53's N-terminal TAD1 helix to simultaneously block both MDM2 and MDMX (overcoming MDMX-driven resistance to small-molecule MDM2 inhibitors).",
        clinicalOutcome:
          "Modest single-agent activity in Phase 1 solid tumors/lymphomas (DCR 59%, few objective responses in TP53-WT); later pivoted to chemoprotection (pausing healthy TP53-WT marrow before chemo in TP53-mutant cancer), where breast cancer Phase 1b failed to prevent severe neutropenia and triggered program termination.",
        whySucceededOrFailed:
          "Even dual MDM2/MDMX blockade could not escape the narrow therapeutic window of systemic WT p53 activation in bone marrow progenitors, plus IV dosing constraints and emerging TP53 mutations.",
        sideEffects:
          "On-target thrombocytopenia, neutropenia, fatigue, nausea, vomiting, and infusion reactions.",
        refs: ["PMID:34301750", "PMID:42189874", "NCT02909972", "NCT04022876"]
      },
      {
        modality: "Viral Gene Therapy & Oncolytic Adenovirus",
        drugName: "Gendicine (rAd-p53), Advexin (INGN 201) & ONYX-015",
        company: "Shenzhen SiBiono, Introgen, Onyx Pharmaceuticals",
        era: "1996–2015",
        status: "Failed / Halted",
        mechanism:
          "Gendicine and Advexin used replication-deficient adenovirus serotype 5 to deliver wild-type TP53 cDNA intratumorally; ONYX-015 deleted viral E1B-55kD in an attempt to replicate selectively in p53-defective cells and lyse them.",
        clinicalOutcome:
          "Gendicine received Chinese regulatory approval in 2003 for head and neck cancer (intratumoral + radiation), but Advexin failed FDA/EMA filing in 2008 due to insufficient randomized survival proof, and ONYX-015 stalled after Phase 2 due to minimal systemic efficacy (later inspiring Chinese H101 approval).",
        whySucceededOrFailed:
          "Hit the classic viral delivery wall: systemic IV administration was rapidly cleared by liver Kupffer cells and pre-existing neutralizing anti-Ad5 antibodies, while intratumoral needle injection only transduced a fraction of tumor cells and could not reach disseminated metastases.",
        sideEffects:
          "Transient fever (very common), flu-like symptoms, injection-site pain, and transient transaminase elevation.",
        refs: ["PMID:38523676", "PMID:19169960", "PMID:10932224", "PMID:11103798"]
      },
      {
        modality: "Liposome / LNP Gene & mRNA Restoration",
        drugName: "SGT-53 (anti-TfR scFv Liposome-p53) & Preclinical TP53 mRNA-LNPs",
        company: "SynerGene Therapeutics & Academic Groups",
        era: "2013–2026",
        status: "Failed / Halted",
        mechanism:
          "Cationic liposome decorated with an anti-transferrin-receptor single-chain antibody encapsulating wild-type TP53 plasmid DNA (SGT-53) — and next-gen chemically modified TP53 mRNA-LNPs — designed to restore functional WT p53 systemically without viral neutralization.",
        clinicalOutcome:
          "SGT-53 showed acceptable Phase 1 safety and anecdotal stabilizations, but Phase 2 recurrent GBM (NCT02340156) was terminated early for insufficient efficacy/accrual and pediatric Phase 1 (NCT02354547) was suspended. Modern TP53 mRNA-LNPs remain preclinical.",
        whySucceededOrFailed:
          "Extrahepatic solid-tumor nanoparticle delivery remains a physical bottleneck: the vast majority of IV lipid nanoparticles accumulate in liver/spleen, and expressing WT p53 in only 5–20% of tumor cells leaves remaining un-transfected clones free to regrow.",
        sideEffects:
          "Infusion-related fever/chills, hypotension, fatigue, and lymphopenia.",
        refs: ["PMID:30288347", "NCT02340156", "NCT02354547"]
      },
      {
        modality: "pMHC-Targeting TCR-Mimic Bispecific & Mutant-p53 TCR-T",
        drugName: "H2-scDb (TP53 R175H TCR-Mimic) & Autologous p53-Specific TCR-T",
        company: "Johns Hopkins / Academic & NCI Surgery Branch",
        era: "2021–2026",
        status: "Preclinical / Early",
        mechanism:
          "Exploits the fact that abundant unfolded mutant p53 R175H is chopped by the proteasome and displayed on HLA-A*02:01 (peptide HMTEVVRHC). H2-scDb is an ultra-high-affinity TCR-mimic bispecific bridging this rare pMHC (~1–3 copies/cell!) to CD3 on T-cells; NCI engineered autologous TCR-T cells against hotspot p53 neoantigens.",
        clinicalOutcome:
          "H2-scDb achieved dramatic tumor regressions in mouse xenografts (Science 2021; evolved into Co-STAR/CAR-T platforms 2024–2026). In NCI Phase 1 TCR-T (Kim et al., 2022), a patient with chemorefractory breast cancer achieved a partial response (55% tumor shrinkage lasting 6 months) with p53 R175H-reactive TCR-T.",
        whySucceededOrFailed:
          "Brilliant conceptual pivot: instead of trying to fix a broken intracellular brake, use the mutant protein as a cancer-exclusive intracellular ID flag! Key translational hurdles are ultra-low pMHC copy density, strict HLA restriction (e.g., HLA-A*02:01), and escape via MHC-I/HLA LOH.",
        sideEffects:
          "CRS risk and lymphodepletion-related cytopenias (TCR-T); potential cross-reactivity against self-peptides on healthy organs requires stringent TCR-mimic specificity screening.",
        refs: ["PMID:33649166", "PMID:35749374", "PMID:38985855", "PMID:41542775"]
      },
      {
        modality: "Synthetic-Lethal G2/M Checkpoint Inhibitor (WEE1 / ATR)",
        drugName: "Adavosertib (AZD1775) & Next-Gen WEE1/ATR Inhibitors",
        company: "AstraZeneca, Zentalis (Azenosertib), Repare",
        era: "2015–2026",
        status: "Active Clinical",
        mechanism:
          "Blocks WEE1 (or upstream ATR/CHK1) phosphorylation of CDK1, stripping away the G2/M emergency checkpoint that TP53-mutant tumors rely on after losing p21-mediated G1/S arrest — forcing cells with unrepaired DNA into lethal mitotic catastrophe.",
        clinicalOutcome:
          "Adavosertib showed ~29–30% ORR in TP53-mutant uterine serous carcinoma and activity with chemo in ovarian cancer, but AstraZeneca discontinued adavosertib in 2022 due to narrow therapeutic margin; more selective WEE1 (azenosertib) and ATR inhibitors continue in biomarker-enriched trials (e.g., CCNE1-amp / TP53-mut).",
        whySucceededOrFailed:
          "Validates the 3rd-degree G2/M checkpoint vulnerability, but TP53 mutation alone is a noisy biomarker and replicating healthy bone marrow/gut cells also need WEE1/ATR, demanding intermittent schedules and tighter selectivity.",
        sideEffects:
          "Grade 3/4 neutropenia, thrombocytopenia, anemia, diarrhea, nausea, and fatigue.",
        refs: ["PMID:27601554", "PMID:36216888"]
      }
    ],
    animationArchetype: "tp53_tetramer",
    keyReferences: [
      { citation: "Dumbrava EE et al. Phase 1 Study of Rezatapopt, a p53 Reactivator, in TP53 Y220C-Mutated Tumors. N Engl J Med (2026).", id: "PMID:41740031" },
      { citation: "Puzio-Kuter AM et al. Restoration of the Tumor Suppressor Function of Y220C-Mutant p53 by Rezatapopt. Cancer Discov (2025).", id: "PMID:39945593" },
      { citation: "Hassin O & Oren M. Drugging p53 in cancer: one protein, many targets. Nat Rev Drug Discov (2023).", id: "PMID:36216888" },
      { citation: "Hsiue EH et al. Targeting a neoantigen derived from a common TP53 mutation. Science (2021).", id: "PMID:33649166" },
      { citation: "Jiang L et al. Ferroptosis as a p53-mediated activity during tumour suppression. Nature (2015).", id: "PMID:25799988" },
      { citation: "Ghosh M et al. Mutant p53 suppresses innate immune signaling to promote tumorigenesis. Cancer Cell (2021).", id: "PMID:33545063" },
      { citation: "Freed-Pastor WA et al. Mutant p53 disrupts mammary tissue architecture via the mevalonate pathway. Cell (2012).", id: "PMID:22265415" },
      { citation: "Boeckler FM et al. Targeted rescue of a destabilized mutant of p53 by an in silico screened drug. PNAS (2008).", id: "PMID:18650397" }
    ]
  },

  // =========================================================================
  // 2. KRAS / NRAS — FLAGSHIP ULTRA-DEEP
  // =========================================================================
  {
    id: "kras",
    rank: 2,
    symbol: "KRAS / NRAS",
    proteinName: "GTPase KRas / NRas (RAS family binary molecular switch)",
    roleType: "gas_pedal",
    roleLabel: "Oncogene (Stuck MAPK Signaling Relay)",
    familyAndPathwayContext:
      "RAS small-GTPase family (KRAS, NRAS, HRAS — 3 of ~150+ RAS-superfamily GTPases) · RTK–RAS–RAF–MEK–ERK (MAPK) cascade, running in parallel with PI3K/AKT, WNT, Hippo, JAK/STAT & nuclear-receptor pathways",
    subcellularLocation: "Inner leaflet of the plasma membrane (anchored via farnesylated C-terminal hypervariable tail)",
    molecularWeightKda: 21.7,
    oligomerState: "Monomer (forms functional nanoclusters & RAF-bound dimers at plasma membrane)",
    physicalSizeNm: 4.2,
    druggabilityRating: "Cracked! (GDP-Bound G12C(OFF) Inhibitors → FDA-Approved GTP-Bound pan-RAS(ON) Glue)",
    oneLineHook: "Forty years of 'undruggable smooth billiard ball' dogma shattered twice — first by covalent G12C sulfur-hook pills, and in 2026 by cyclophilin-A tri-complex pan-RAS(ON) molecular glues.",
    overview:
      "KRAS (alongside paralogs NRAS, mutated in ~20% of melanomas and ~15% of AML, and HRAS — 3 of ~150+ RAS-superfamily GTPases) is a major binary molecular switch inside the MAPK cascade beneath ~58 cell-surface growth-factor receptors, operating in parallel with PI3K/AKT, WNT, and Hippo pathways. Mutated in ~90% of pancreatic ductal adenocarcinomas (PDAC), ~45% of colorectal cancers, and ~30% of lung adenocarcinomas, KRAS toggles between an inactive GDP-bound state (OFF) and an active GTP-bound state (ON) that recruits RAF kinases, PI3Kα, and RALGDS. For four decades KRAS defeated classical medicinal chemistry because its surface lacks deep pockets and its nucleotide site grips GTP with picomolar affinity (Kd ~10–50 pM) against millimolar intracellular GTP. Researchers first cracked KRAS G12C (2013–2022) with GDP-bound OFF-state covalent inhibitors (sotorasib, adagrasib) that exploit the reactive Cys12 sulfur hook in a cryptic Switch-II pocket; learning that tumors escape via active GTP-bound RAS and that major alleles (G12D/G12V/G12R) lack a cysteine hook, teams then engineered oral GTP-bound ON-state tri-complex pan-RAS molecular glues (2024–2026; Revolution Medicines' daraxonrasib / RMC-6236 / RASONQUE, FDA approved Aug 26, 2026) that recruit abundant intracellular cyclophilin A (CypA) to clamp directly onto active RAS(ON) across G12D, G12V, G12R, G12C, and NRAS mutations.",
    normalLifecycle: {
      summary:
        "Wild-type KRAS acts as a tightly timed membrane relay: receptor tyrosine kinases turn it ON via SOS1/2 guanine-nucleotide exchange factors, and NF1/p120RASGAP promptly turn it OFF by accelerating GTP hydrolysis 100,000-fold.",
      steps: [
        {
          title: "1. Post-Translational Lipidation & Plasma Membrane Anchoring",
          actor: "Farnesyltransferase (FTase) & PDEδ",
          detail:
            "Newly synthesized KRAS is farnesylated at its C-terminal CAAX cysteine, cleaved by RCE1, methylated by ICMT, and ferried by PDEδ to the inner leaflet of the plasma membrane — where electrostatic attraction between its polybasic lysine tail and negatively charged phosphatidylserine anchors it for signaling."
        },
        {
          title: "2. Resting OFF State (GDP-Bound)",
          actor: "KRAS·GDP",
          detail:
            "In quiescent cells, KRAS rests bound to GDP with its flexible Switch-I (residues 30–38) and Switch-II (residues 60–76) loops relaxed in an open conformation unable to recruit downstream effectors."
        },
        {
          title: "3. Receptor Activation & Nucleotide Exchange (GEF-Driven ON)",
          actor: "EGFR/RTKs → SHP2 → GRB2 → SOS1/2",
          detail:
            "Extracellular growth factors dimerize RTKs (EGFR, HER2, FGFR, MET), recruiting GRB2 and the guanine-nucleotide exchange factor SOS1 (stabilized by SHP2). SOS1 wedges open KRAS, ejects GDP, and lets abundant intracellular GTP (~0.5 mM, ~10× higher than GDP) snap into the pocket."
        },
        {
          title: "4. Switch-I/II Spring-Loaded Effector Firing",
          actor: "KRAS·GTP → CRAF/BRAF, PI3Kα (p110α), RALGDS",
          detail:
            "The γ-phosphate of GTP hydrogen-bonds Tyr32 (Switch-I) and Gly60 (Switch-II), snapping both loops into a rigid, high-affinity docking face that recruits RAF dimers (driving MEK → ERK proliferation), activates PI3Kα (AKT survival), and engages RALGDS."
        },
        {
          title: "5. GAP-Catalyzed Arginine-Finger Hydrolysis (Prompt Turn-Off)",
          actor: "NF1 / p120RASGAP (RASA1)",
          detail:
            "KRAS's intrinsic GTPase hydrolysis is sluggish on its own. To shut the signal off cleanly, GTPase-activating proteins (GAPs like NF1) insert a catalytic 'arginine finger' right next to Gly12 and Gln61, accelerating GTP → GDP cleavage by ~100,000-fold and resetting KRAS to OFF."
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: "G12D",
          class: "GAP-blocking steric clash (#1 PDAC/CRC allele)",
          freqNote: "~40% of PDAC, ~30% of KRAS-mut CRC (~12% NSCLC)",
          effect:
            "Aspartate side chain at codon 12 sterically blocks the GAP arginine finger and has very slow intrinsic hydrolysis, locking KRAS constitutively ON without a reactive cysteine hook."
        },
        {
          variant: "G12V",
          class: "Hydrophobic GAP-blocker & ultra-slow intrinsic GTPase",
          freqNote: "~30% of PDAC, ~20% of KRAS-mut CRC/NSCLC",
          effect:
            "Valine at codon 12 abolishes GAP-mediated hydrolysis and reduces intrinsic GTPase activity even further than G12C, leaving >85% of molecules trapped in the active GTP-bound state."
        },
        {
          variant: "G12C",
          class: "Reactive-cysteine smoker-associated allele (rapid cycling)",
          freqNote: "~13% of all lung adenocarcinomas (~40% of KRAS-mut NSCLC), ~3% CRC, ~1% PDAC",
          effect:
            "Blocks GAP binding yet retains near-wild-type intrinsic GTPase cycling — meaning KRAS G12C transiently visits the GDP-bound OFF state, exposing the reactive Cys12 thiol hook targeted by GDP-bound OFF-state KRAS G12C covalent inhibitors."
        },
        {
          variant: "G12R",
          class: "PDAC-enriched non-PI3Kα-binding allele",
          freqNote: "~15–17% of PDAC (rare elsewhere)",
          effect:
            "Arginine disrupts Switch-II geometry so KRAS G12R cannot directly bind PI3Kα (p110α), forcing PDAC cells to rely on PI3Kγ and hyper-activated macropinocytosis."
        },
        {
          variant: "Q61H / Q61R / Q61K (KRAS & NRAS)",
          class: "Catalytic water-positioning loss (dominant in NRAS melanoma)",
          freqNote: "~80% of NRAS-mutant melanomas; ~5% of KRAS PDAC/CRC",
          effect:
            "Gln61 normally positions the nucleophilic water molecule for GTP hydrolysis; mutating it disables both GAP-stimulated and intrinsic hydrolysis completely."
        },
        {
          variant: "Y96D / Y96C / R68S / H95D (Acquired Resistance)",
          class: "Switch-II pocket remodeling mutations",
          freqNote: "Emergent on sotorasib / adagrasib therapy",
          effect:
            "Specifically destroys hydrophobic/hydrogen-bond contacts inside the Switch-II pocket to block GDP-bound OFF-state KRAS G12C covalent inhibitors (Y96D confers cross-resistance to both sotorasib and adagrasib)."
        }
      ],
      summary:
        "Codon 12, 13, and 61 mutations sterically poison the GAP arginine finger or catalytic water, locking RAS·GTP permanently ON. When drugged, tumors deploy fierce adaptive RTK → SHP2 → WT RAS feedback, Switch-II pocket mutations, YAP/TEAD lineage escape, and extreme nutrient scavenging.",
      steps: [
        {
          title: "1. Steric Poisoning of the GAP Arginine Finger",
          actor: "KRAS Codon 12 / 13 / 61 Mutants",
          detail:
            "Any bulky amino acid replacing Gly12 physically collides with NF1's catalytic arginine finger (and Gln61 mutations eliminate the catalytic water organizer), collapsing GAP-mediated turn-off so KRAS stays jammed in the active GTP-bound state."
        },
        {
          title: "2. Constitutive MAPK, PI3K & Transcriptional Firing",
          actor: "RAF→MEK→ERK + PI3K→AKT + MYC Stabilization",
          detail:
            "Relentless KRAS·GTP drives RAF dimerization and sustained ERK phosphorylation, which stabilizes MYC protein, induces Cyclin D1 (CCND1), suppresses pro-apoptotic BIM, and shuts down negative-feedback DUSP/SPRY brakes."
        },
        {
          title: "3. Nutrient Scavenging: Macropinocytosis, Autophagy & Glutamine Rewiring",
          actor: "RAC1/PAK1 Macropinocytosis, ULK1 Autophagy & GOT1/NRF2",
          detail:
            "In desmoplastic, nutrient-starved tumors like PDAC, mutant KRAS triggers plasma membrane ruffling to gulp down extracellular albumin (macropinocytosis), cranks up lysosomal autophagy, and routes glutamine through a non-canonical GOT1/malic-enzyme pathway plus NRF2 antioxidant defense."
        },
        {
          title: "4. Myeloid-Suppressive, Fibrotic TME Construction",
          actor: "GM-CSF, CXCL1/2/5, IL-6 & CAF Activation",
          detail:
            "Mutant KRAS directly transcribes GM-CSF and CXCR2 chemokines that flood the tumor with immunosuppressive MDSCs, neutrophils, and SPP1+ macrophages while silencing MHC-I via autophagy-mediated lysosomal degradation."
        },
        {
          title: "5. Adaptive Escape Against KRAS Inhibition",
          actor: "RTK (EGFR/HER2) → SHP2 → WT HRAS/NRAS, Y96D & YAP/TEAD",
          detail:
            "Blocking KRAS G12C releases ERK negative feedback on RTKs (especially EGFR in CRC), reactivating wild-type HRAS/NRAS through SHP2/SOS1 within 48 hours; long-term resistance acquires Switch-II mutations (Y96D, R68S), secondary KRAS/BRAF/MAP2K1 lesions, KRAS amplification, or YAP1/TEAD-driven adeno-to-squamous plasticity."
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy:
        "A wet, smooth billiard ball gripping a diamond (GTP) with 10-million-fold tighter force than any pill — until scientists noticed a fleeting crevice next to Cys12, and then invented a helper clamp (cyclophilin A) that turns the smooth surface into a handle.",
      pocketDetails:
        "Wild-type RAS (21.7 kDa) has a remarkably smooth globular surface with NO deep allosteric cavities, and binds GTP/GDP at ~10–50 pM affinity against ~500 µM intracellular GTP — making ATP-competitive kinase-style inhibition thermodynamically impossible. Two structural breakthroughs solved it: (1) Ostrem & Shokat (2013) discovered a cryptic Switch-II pocket (framed by residues 12, 60, 68, 72, 95, 96, 99) that opens transiently in the GDP-bound OFF state and can be covalently trapped via the mutant Cys12 thiol (sotorasib, adagrasib); (2) Revolution Medicines engineered macrocyclic 'molecular glues' (daraxonrasib / RMC-6236) that first bind abundant intracellular cyclophilin A (CypA), creating a neo-composite protein–drug surface that sterically clamps the Switch-I/II effector lobe of ACTIVE GTP-bound RAS(ON) — blocking RAF docking without needing a pre-existing pocket on RAS or a cysteine hook!",
      defaultStructureKey: "kras_g12c_sotorasib",
      additionalStructureKeys: ["kras_gdp", "kras_cypa_glue"]
    },
    cancers: [
      {
        organId: "pancreas",
        cancerName: "Pancreatic Ductal Adenocarcinoma (PDAC)",
        prevalencePct: 90,
        note: "Truncal driver in ~90% of PDAC (G12D ~40%, G12V ~30%, G12R ~16%, G12C only ~1–2%); landmark indication for daraxonrasib."
      },
      {
        organId: "colon",
        cancerName: "Colorectal Adenocarcinoma (CRC)",
        prevalencePct: 45,
        note: "~40–45% KRAS + ~4% NRAS; strong EGFR adaptive rebound mandates anti-EGFR pairing (e.g., adagrasib/sotorasib + cetuximab/panitumumab)."
      },
      {
        organId: "lung",
        cancerName: "Non-Small Cell Lung Cancer (Lung Adenocarcinoma)",
        prevalencePct: 30,
        note: "~30% overall; G12C accounts for ~13% of all lung adenocarcinomas (strongly smoker-associated); co-mutations in STK11/KEAP1 worsen prognosis."
      },
      {
        organId: "skin",
        cancerName: "Cutaneous Melanoma (NRAS-Driven)",
        prevalencePct: 20,
        note: "NRAS Q61R/K/L mutations drive ~15–20% of melanomas (mutually exclusive with BRAF V600E)."
      },
      {
        organId: "uterus",
        cancerName: "Endometrial Adenocarcinoma",
        prevalencePct: 20,
        note: "Enriched in endometrioid histology alongside PIK3CA and PTEN alterations."
      },
      {
        organId: "ovary",
        cancerName: "Low-Grade Serous & Mucinous Ovarian Cancer",
        prevalencePct: 35,
        note: "Frequent in low-grade serous (~30%) and mucinous (~50%) ovarian carcinomas (rare in HGSOC)."
      },
      {
        organId: "blood_marrow",
        cancerName: "AML, CMML & Multiple Myeloma (KRAS/NRAS)",
        prevalencePct: 20,
        note: "NRAS/KRAS mutations occur in ~15–25% of AML/CMML and ~40% of multiple myeloma (often subclonal branch drivers)."
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: "raf_kinases",
          label: "CRAF / BRAF / ARAF Dimers",
          relation: "Direct Ras-binding domain (RBD) effectors",
          direction: "activates",
          detail:
            "Active KRAS·GTP recruits RAF to the plasma membrane and induces side-to-side RAF dimerization, initiating the MAPK cascade."
        },
        {
          id: "pi3ka_p110a",
          label: "PI3Kα (p110α) Catalytic Subunit",
          relation: "Direct RAS-binding domain effector",
          direction: "activates",
          detail:
            "KRAS·GTP synergizes with RTKs to activate PI3Kα → PIP3 → AKT survival and mTORC1 growth signaling (bypassed in KRAS G12R)."
        },
        {
          id: "ralgds_rac1",
          label: "RALGDS & TIAM1 / RAC1",
          relation: "Direct vesicular & cytoskeletal effectors",
          direction: "activates",
          detail:
            "Drives membrane ruffling, cytoskeletal remodeling, exocyst trafficking, and oncogenic macropinocytosis."
        },
        {
          id: "sos1_shp2",
          label: "SHP2 (PTPN11) & SOS1 Feedback Node",
          relation: "Upstream RTK-to-RAS nucleotide exchanger",
          direction: "activates",
          detail:
            "Mediates RTK-driven GDP→GTP reloading of both mutant KRAS (for cycling alleles like G12C) and wild-type HRAS/NRAS during adaptive rebound."
        }
      ],
      secondDegree: [
        {
          id: "mek_erk_myc",
          label: "MEK1/2 → ERK1/2 → MYC & Cyclin D1",
          parentIds: ["raf_kinases"],
          direction: "activates",
          detail:
            "Sustained ERK1/2 phosphorylates MYC (Ser62, blocking degradation), induces CCND1/E2F proliferation, and phosphorylates BIM for destruction."
        },
        {
          id: "akt_mtorc1",
          label: "AKT / mTORC1 Survival & Translation",
          parentIds: ["pi3ka_p110a"],
          direction: "activates",
          detail:
            "Suppresses apoptosis, boosts cap-dependent translation, and buffers tumors when MAPK is inhibited alone."
        },
        {
          id: "macropin_autophagy",
          label: "Macropinocytosis & Lysosomal Autophagy",
          parentIds: ["ralgds_rac1", "raf_kinases"],
          direction: "activates",
          detail:
            "Engulfs extracellular proteins into macropinosomes and recycles intracellular organelles via lysosomes to feed amino acid pools."
        },
        {
          id: "rtk_rebound",
          label: "EGFR / HER2 Adaptive Feedback Rebound",
          parentIds: ["sos1_shp2", "raf_kinases"],
          direction: "activates",
          detail:
            "Acute ERK inhibition wipes out DUSP/SPRY/MIG6 brakes, immediately hyper-activating EGFR/HER2 → SHP2 → WT RAS (most severe in CRC)."
        }
      ],
      thirdDegree: [
        {
          id: "autophagy_lysosome_hook",
          label: "Autophagy / ULK1 & Macropinocytosis Survival Surge",
          parentIds: ["macropin_autophagy", "mek_erk_myc"],
          direction: "activates",
          therapeuticHook:
            "Blocking ERK/KRAS triggers a compensatory spike in protective autophagy (Bryant et al. Nat Med 2019); pairing KRAS inhibitors with ULK1/lysosomal/autophagy blockers exposes a lethal metabolic trap.",
          detail:
            "KRAS-mutant PDAC survives MAPK inhibition by accelerating autophagic flux and degrading MHC-I inside lysosomes."
        },
        {
          id: "glutamine_nrf2_redox",
          label: "Non-Canonical Glutamine (GOT1) & NRF2 Antioxidant Rewiring",
          parentIds: ["mek_erk_myc", "akt_mtorc1"],
          direction: "activates",
          therapeuticHook:
            "KRAS upregulates NRF2 and diverts glutamine through GOT1/ME1 to generate NADPH and neutralize ROS; co-mutations in KEAP1/STK11 create resistance to G12C pills and demand rational metabolic/IO combos.",
          detail:
            "Maintains redox homeostasis under high replicative stress and supports de novo nucleotide synthesis."
        },
        {
          id: "yap_tead_escape",
          label: "YAP1 / TEAD & β-Catenin Lineage Escape",
          parentIds: ["mek_erk_myc", "rtk_rebound"],
          direction: "activates",
          therapeuticHook:
            "Next-generation combination frontier (2026): pairing pan-RAS(ON) daraxonrasib with TEAD blockers (Vivace VT3989), β-catenin Helicons (Parabilis zolucatetide), or MTA-cooperative PRMT5 inhibitors (in MTAP-del PDAC) shuts down the dominant escape routes.",
          detail:
            "YAP1/TEAD amplification or WNT/β-catenin activation can fully substitute for KRAS signaling to maintain proliferation after RAS blockade."
        },
        {
          id: "myeloid_cold_tme",
          label: "GM-CSF / CXCR2 Myeloid Fortress & MHC-I Autophagic Clearance",
          parentIds: ["mek_erk_myc", "macropin_autophagy"],
          direction: "activates",
          therapeuticHook:
            "Direct KRAS inhibition rapidly collapses GM-CSF/CXCL1–5 secretion, reverses MDSC infiltration, and restores surface MHC-I — creating a window to pair with anti-PD-1 or cancer vaccines (ELI-002).",
          detail:
            "KRAS signaling orchestrates a profoundly myeloid-suppressive TME (SPP1+ TAMs, neutrophils, CAFs) while clearing MHC-I via NBR1-mediated autophagy."
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 7,
        strength: "Primary",
        mechanism:
          "Constitutive KRAS→ERK signaling drives GM-CSF, IL-6, and CXCL1/2/5 secretion, swarming pancreatic and lung tumors with immunosuppressive MDSCs, neutrophils, and SPP1+ macrophages."
      },
      {
        trickId: 3,
        strength: "Primary",
        mechanism:
          "Mutant KRAS hyper-activates selective autophagy (NBR1) that actively pulls MHC-I molecules off the tumor surface into lysosomes for degradation, blinding CD8+ T-cells."
      },
      {
        trickId: 6,
        strength: "Primary",
        mechanism:
          "In PDAC, KRAS-driven Hedgehog/TGF-β paracrine signaling activates myofibroblastic CAFs to weave a dense, high-pressure collagen barrier that physically excludes T-cells and collapses capillaries."
      },
      {
        trickId: 8,
        strength: "Secondary",
        mechanism:
          "Warburg glycolysis, macropinocytosis, and high CD73 expression flood the PDAC/CRC TME with lactic acid and immunosuppressive adenosine while starving infiltrating T-cells of glucose and amino acids."
      }
    ],
    biotechBattlefield: [
      {
        modality: "GTP-Bound ON-State Pan-RAS Tri-Complex Molecular Glue",
        drugName: "Daraxonrasib (RMC-6236 / RASONQUE)",
        company: "Revolution Medicines",
        era: "2022–2026 (ON-State Tri-Complex)",
        status: "FDA Approved",
        mechanism:
          "Oral macrocyclic molecular glue that binds abundant intracellular cyclophilin A (CypA), creating a neo-composite surface that sterically clamps active GTP-bound RAS(ON) across KRAS/NRAS/HRAS (G12D, G12V, G12R, G12C, Q61X) and blocks RAF effector binding.",
        clinicalOutcome:
          "FDA approved August 26, 2026 for previously treated metastatic pancreatic ductal adenocarcinoma after Phase 3 RASolute 302 (NCT06625320) doubled median overall survival vs. chemotherapy; now advancing into 1L PDAC Phase 3 (NCT07491445), NSCLC, CRC, and rational combination regimens (+ zolucatetide, + TNG462, + TEADi).",
        whySucceededOrFailed:
          "Solved the two fatal flaws of GDP-bound OFF-state KRAS G12C covalent inhibitors simultaneously: hits active RAS(ON) across non-cysteine alleles (G12D/G12V/G12R covering >85% of PDAC) AND suppresses adaptive WT HRAS/NRAS rebound in one oral pill.",
        sideEffects:
          "On-target WT RAS epithelial toxicities: acneiform/maculopapular rash (very common, manageable with prophylaxis), stomatitis/mucositis, diarrhea, nausea, vomiting, and fatigue.",
        refs: ["PMID:38589574", "PMID:38593348", "NCT06625320", "NCT05379985", "NCT07491445"]
      },
      {
        modality: "GDP-Bound OFF-State Covalent KRAS G12C Inhibitor (1st-Gen)",
        drugName: "Sotorasib (AMG 510 / Lumakras)",
        company: "Amgen",
        era: "2018–2026 (1st-Gen OFF-State)",
        status: "FDA Approved",
        mechanism:
          "First-in-class oral acrylamide electrophile wedging into the cryptic Switch-II pocket of GDP-bound KRAS G12C and covalently bonding Cys12, locking KRAS G12C permanently OFF.",
        clinicalOutcome:
          "Accelerated FDA approval (2021) in KRAS G12C NSCLC via CodeBreaK 100 (ORR 37%, mPFS 6.8 mo). Phase 3 CodeBreaK 200 vs. docetaxel met PFS (5.6 vs 4.5 mo, HR 0.66) but showed no OS advantage; FDA later approved sotorasib + panitumumab in KRAS G12C CRC (CodeBreaK 300).",
        whySucceededOrFailed:
          "Historic validation that KRAS is druggable, but restricted strictly to G12C (~13% NSCLC, ~3% CRC, ~1% PDAC) and blunted by adaptive RTK/WT-RAS rebound, Y96D pocket resistance, and hepatic toxicity when combined with anti-PD-1.",
        sideEffects:
          "Diarrhea, musculoskeletal pain, nausea, fatigue, and Grade 3/4 hepatotoxicity (ALT/AST elevations — markedly worsened if dosed soon after checkpoint immunotherapy).",
        refs: ["PMID:24256730", "PMID:34096690", "PMID:36764316", "NCT03600883", "NCT04303780"]
      },
      {
        modality: "GDP-Bound OFF-State Covalent KRAS G12C Inhibitor (1st-Gen)",
        drugName: "Adagrasib (MRTX849 / Krazati)",
        company: "Mirati Therapeutics / Bristol Myers Squibb",
        era: "2019–2026 (1st-Gen OFF-State)",
        status: "FDA Approved",
        mechanism:
          "Oral irreversible covalent KRAS G12C(OFF) Switch-II pocket inhibitor with longer half-life (~23 h) and verified CNS penetration across the blood-brain barrier.",
        clinicalOutcome:
          "FDA approved for KRAS G12C NSCLC (KRYSTAL-1 ORR 43%, CNS ORR ~33–42%; confirmed PFS win over docetaxel in Phase 3 KRYSTAL-12, NCT04685135) and in combination with cetuximab for KRAS G12C CRC (ORR ~34%).",
        whySucceededOrFailed:
          "Demonstrated superior CNS penetration and cleaner PD-1 combo hepatotoxicity than sotorasib, but still bound by G12C allele exclusivity and polyclonal acquired resistance (Y96D, R68S, RTK/MET/BRAF bypass).",
        sideEffects:
          "Nausea, diarrhea, vomiting, fatigue, decreased appetite, QTc prolongation, and reversible creatinine/transaminase increases.",
        refs: ["PMID:35658005", "PMID:34161704", "PMID:33824136", "NCT03785249", "NCT04685135"]
      },
      {
        modality: "Non-Covalent KRAS G12D Small-Molecule Inhibitor",
        drugName: "MRTX1133",
        company: "Mirati Therapeutics / Bristol Myers Squibb",
        era: "2022–2025",
        status: "Failed / Halted",
        mechanism:
          "Picomolar non-covalent Switch-II pocket inhibitor forming a salt bridge directly with mutant Asp12 (G12D), binding both GDP- and GTP-bound states without needing a covalent cysteine hook.",
        clinicalOutcome:
          "Stunning preclinical regressions across G12D PDAC models (Nat Med 2022), but Phase 1 human trial (NCT05737706) was terminated early due to poor oral bioavailability and unfavorable pharmacokinetic exposure.",
        whySucceededOrFailed:
          "Proved structurally that non-covalent salt-bridge recognition of Asp12 works in cells, but its high polarity and molecular weight created a severe PK/absorption wall in humans — ceding the clinic to oral molecular glues and optimized G12D inhibitors/degraders.",
        sideEffects:
          "Terminated in early Phase 1 dose escalation due to PK limitations prior to full RP2D safety profiling.",
        refs: ["PMID:36216931", "NCT05737706"]
      },
      {
        modality: "PROTAC / Heterobifunctional KRAS G12D Degrader",
        drugName: "ASP3082 (and Next-Gen RAS Degraders)",
        company: "Astellas Pharma",
        era: "2022–2026",
        status: "Active Clinical",
        mechanism:
          "Catalytic VHL-recruiting heterobifunctional PROTAC that binds KRAS G12D selectively and polyubiquitylates it for 26S proteasomal destruction — eliminating protein scaffolding rather than just blocking one state.",
        clinicalOutcome:
          "Active Phase 1 (NCT05382559) and Phase 2 NSCLC (NCT07483983) trials demonstrating confirmed partial responses and ctDNA clearance in heavily pretreated KRAS G12D PDAC and NSCLC with manageable IV dosing.",
        whySucceededOrFailed:
          "Catalytic degradation overcomes poor non-covalent occupancy and prevents rapid compensatory mutant-KRAS protein accumulation; IV administration and competition from oral pan-RAS(ON) glues define its positioning.",
        sideEffects:
          "Infusion-related reactions, fatigue, nausea, rash, and reversible AST/ALT elevations.",
        refs: ["PMID:40849515", "NCT05382559", "NCT07483983"]
      },
      {
        modality: "Lymph-Node-Targeted Peptide & mRNA Cancer Vaccines",
        drugName: "ELI-002 (Amphiphile mKRAS Vaccine) vs. mRNA-5671 (V941)",
        company: "Elicio Therapeutics; Moderna / Merck",
        era: "2019–2026",
        status: "Active Clinical",
        mechanism:
          "ELI-002 conjugates mutant KRAS peptides (G12D/G12R/G12V/etc.) and CpG adjuvant to an albumin-binding lipophilic tail that hitchhikes directly into draining lymph nodes to prime CD4+/CD8+ T-cells; mRNA-5671 used an LNP-mRNA encoding 4 KRAS epitopes.",
        clinicalOutcome:
          "mRNA-5671 (NCT03948763) was terminated by Merck/Moderna in early development without advancing. In contrast, ELI-002 (AMPLIFY-201, Nat Med 2024 & 2025) induced robust mKRAS-specific T-cell responses in 84% of minimal-residual-disease (MRD+) resected PDAC/CRC patients, correlating strongly with biomarker clearance and prolonged relapse-free survival; randomized 7-peptide Phase 2 (AMPLIFY-7P) is ongoing.",
        whySucceededOrFailed:
          "Vaccines struggle against bulky, immunosuppressive metastatic PDAC (why early metastatic vaccine trials stalled), but deploying lymph-node-targeted ELI-002 in low-burden post-surgery MRD+ patients gives newly primed T-cells a fighting chance.",
        sideEffects:
          "Very well tolerated: Grade 1/2 fatigue, injection-site reactions, and mild myalgia (no cytokine release syndrome or autoimmunity).",
        refs: ["PMID:38195752", "PMID:40790272", "NCT04853017", "NCT03948763"]
      },
      {
        modality: "Mutant-KRAS pMHC TCR-T Cell Therapy",
        drugName: "Autologous KRAS G12D TCR-T (NT-112 / NCI) & KRAS G12V TCR-T (AFNT-211)",
        company: "AstraZeneca (Neogene NT-112), Affini-T Therapeutics (AFNT-211), NCI",
        era: "2016–2026",
        status: "Active Clinical",
        mechanism:
          "Patient T-cells engineered with high-affinity T-cell receptors recognizing intracellular KRAS G12D presented on HLA-C*08:02 (NT-112) or KRAS G12V presented on HLA-A*11:01 (AFNT-211, armored with CD8α/β and FAS-41BB switch).",
        clinicalOutcome:
          "Landmark NEJM 2016 (CRC) & NEJM 2022 (PDAC, Leidner et al.) cases proved dramatic, durable 72% tumor regression in visceral metastatic pancreatic cancer from a single KRAS G12D TCR-T infusion! Commercial trials NT-112 (NCT06218914) and AFNT-211 (NCT06105021) are active in Phase 1/2.",
        whySucceededOrFailed:
          "Because mutant KRAS peptides are 100% absent from every healthy human organ, on-target off-tumor toxicity is virtually zero; primary barriers are HLA allele matching (HLA-C*08:02 is ~8% of US patients), custom manufacturing, and tumor HLA-loss escape.",
        sideEffects:
          "Lymphodepletion cytopenias, mild-to-moderate CRS, and transient IL-2 support toxicity — virtually zero on-target healthy-organ damage.",
        refs: ["PMID:27959684", "PMID:35648703", "NCT06218914", "NCT06105021"]
      }
    ],
    animationArchetype: "kras_switch",
    keyReferences: [
      { citation: "Holderfield M et al. Concurrent inhibition of oncogenic and wild-type RAS-GTP for cancer therapy. Nature (2024).", id: "PMID:38589574" },
      { citation: "Jiang J et al. Translational and Therapeutic Evaluation of RAS-GTP Inhibition by RMC-6236 in RAS-Driven Cancers. Cancer Discov (2024).", id: "PMID:38593348" },
      { citation: "Ostrem JM et al. K-Ras(G12C) inhibitors allosterically control GTP affinity and effector interactions. Nature (2013).", id: "PMID:24256730" },
      { citation: "Skoulidis F et al. Sotorasib for Lung Cancers with KRAS p.G12C Mutation (CodeBreaK 100). N Engl J Med (2021).", id: "PMID:34096690" },
      { citation: "Jänne PA et al. Adagrasib in Non-Small-Cell Lung Cancer Harboring a KRAS G12C Mutation (KRYSTAL-1). N Engl J Med (2022).", id: "PMID:35658005" },
      { citation: "Awad MM et al. Acquired Resistance to KRAS G12C Inhibition in Cancer. N Engl J Med (2021).", id: "PMID:34161704" },
      { citation: "Leidner R et al. Neoantigen T-Cell Receptor Gene Therapy in Pancreatic Cancer. N Engl J Med (2022).", id: "PMID:35648703" },
      { citation: "Commisso C et al. Macropinocytosis of protein is an amino acid supply route in Ras-transformed cells. Nature (2013).", id: "PMID:23665962" }
    ]
  },

  // =========================================================================
  // 3. APC — ADENOMATOUS POLYPOSIS COLI
  // =========================================================================
  {
    id: "apc",
    rank: 3,
    symbol: "APC",
    proteinName: "Adenomatous polyposis coli protein (WNT destruction-complex scaffold)",
    roleType: "brake",
    roleLabel: "Tumor Suppressor (Missing WNT Destruction-Complex Brake)",
    familyAndPathwayContext:
      "Adenomatous Polyposis Coli scaffold family (APC, APC2) · Core β-catenin destruction-complex scaffold in the canonical WNT pathway, operating alongside parallel MAPK, PI3K/AKT, TGF-β & Hippo epithelial-homeostasis circuits",
    subcellularLocation: "Cytoplasm (β-catenin destruction complex) & microtubule plus-ends",
    molecularWeightKda: 311.6,
    oligomerState: "Homodimer / giant multiprotein scaffold with Axin, GSK3β, CK1α, and β-catenin",
    physicalSizeNm: 22.0,
    druggabilityRating: "Undruggable Directly — Bypassed Downstream via β-Catenin:TCF Helicon",
    oneLineHook: "A giant 312 kDa WNT destruction-complex scaffold lost truncally in ~80% of colorectal cancers — ripping it out floods the nucleus with β-catenin, locks crypt stemness ON, and silences dendritic-cell alarms.",
    overview:
      "APC (Adenomatous Polyposis Coli) is the founding truncal tumor suppressor in ~80% of sporadic colorectal cancers and 100% of Familial Adenomatous Polyposis (FAP) patients, who develop hundreds to thousands of colonic polyps by young adulthood. Rather than an enzyme, APC is a gigantic ~312 kDa scaffolding protein that physically anchors β-catenin inside the cytoplasmic 'destruction complex' alongside Axin, CK1α, and GSK3β so β-catenin can be sequentially phosphorylated and sent to the proteasome. Truncating nonsense/frameshift mutations clustered in APC's Mutation Cluster Region (MCR, codons ~1280–1580) chop off the Axin-binding SAMP repeats and part of the 20-amino-acid β-catenin repeats — disabling the destruction complex while often retaining just enough residual binding ('just-right' WNT signaling) to maximize stem-cell proliferation without triggering toxicity. Because a truncated scaffold cannot be directly glued back together, oncology spent 20 years trying upstream WNT/Porcupine and Tankyrase drugs (which stalled on bone/gut stem-cell toxicity) before finally bypassing APC cleanly downstream at the nuclear β-catenin:TCF complex.",
    normalLifecycle: {
      summary:
        "In the absence of WNT ligands (normal differentiated colon epithelium), APC acts as the high-capacity capture net of the destruction complex, handing β-catenin to CK1α and GSK3β for continuous proteasomal disposal.",
      steps: [
        {
          title: "1. Destruction-Complex Assembly on the APC + Axin Scaffold",
          actor: "APC + Axin1/2 + CK1α + GSK3β",
          detail:
            "APC binds Axin via three SAMP repeats and grabs cytosolic β-catenin through its 15- and 20-amino-acid repeat motifs, concentrating substrate and kinases by orders of magnitude inside phase-separated cytoplasmic puncta."
        },
        {
          title: "2. Sequential Degron Phosphorylation of β-Catenin",
          actor: "CK1α (Ser45) → GSK3β (Thr41, Ser37, Ser33)",
          detail:
            "CK1α primes β-catenin at Ser45, enabling GSK3β to processively phosphorylate Thr41, Ser37, and Ser33 within β-catenin's N-terminal exon 3 degron."
        },
        {
          title: "3. β-TrCP Recognition & Proteasomal Destruction",
          actor: "SCFβ-TrCP E3 Ligase & 26S Proteasome",
          detail:
            "Phosphorylated Ser33/Ser37 creates a high-affinity phosphodegron recognized by β-TrCP, which polyubiquitylates β-catenin and feeds it directly into the 26S proteasome — keeping nuclear β-catenin near zero."
        },
        {
          title: "4. Physiological WNT Pause in Crypt Stem Cells",
          actor: "WNT3a / Frizzled / LRP5-6 / Dishevelled (DVL)",
          detail:
            "Strictly at the base of intestinal crypts, niche WNT ligands bind Frizzled/LRP6 and recruit Axin/Dishevelled to the membrane, transiently pausing the destruction complex so Lgr5+ crypt stem cells divide and renew the gut lining every 4–5 days."
        },
        {
          title: "5. Microtubule & Chromosomal Segregation Maintenance",
          actor: "APC C-Terminal Basic & EB1-Binding Domains",
          detail:
            "Beyond WNT control, APC's C-terminus binds microtubules and EB1 at kinetochores, helping orient the mitotic spindle and preserve chromosomal stability during cell division."
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: "Mutation Cluster Region (MCR) Truncations (codons 1286–1513, e.g., R1450*, Q1367*)",
          class: "Nonsense / frameshift truncations",
          freqNote: ">60% of somatic CRC APC mutations",
          effect:
            "Deletes all Axin-binding SAMP repeats and the C-terminal microtubule/EB1 domain while keeping 1–3 of the seven 20-AA β-catenin repeats — dialing in 'just-right' intermediate-high WNT signaling optimal for adenoma growth."
        },
        {
          variant: "Germline FAP Truncations (e.g., codon 1309 del5, codon 1061 del5)",
          class: "Inherited autosomal-dominant loss-of-function",
          freqNote: "100% of classic FAP (~1% of all CRC)",
          effect:
            "Every colonic epithelial cell starts with one broken copy; somatic loss of the second APC allele triggers hundreds to thousands of adenomatous polyps and near-100% lifetime CRC risk without prophylactic colectomy."
        },
        {
          variant: "Early N-Terminal Truncations (codons 200–800, e.g., R213*, R876*)",
          class: "Complete scaffold loss",
          freqNote: "~25–30% of sporadic CRC APC alterations",
          effect:
            "Abolishes β-catenin and Axin binding entirely; frequently paired with a second-hit MCR allele to tune WNT output."
        },
        {
          variant: "APC Loss in Desmoid Tumors (Gardner Syndrome)",
          class: "Biallelic inactivation",
          freqNote: "~10–15% of desmoid fibromatosis (mutually exclusive with CTNNB1)",
          effect:
            "Drives aggressive, locally invasive fibroblastic tumors via pure constitutive β-catenin:TCF activation."
        }
      ],
      summary:
        "Truncated APC breaks the β-catenin destruction complex permanently and independently of external WNT ligands — locking colonic cells in an immortal Lgr5+ crypt-stem-cell program while excluding dendritic cells and T-cells.",
      steps: [
        {
          title: "1. Destruction-Complex Collapse (Ligand-Independent)",
          actor: "Truncated APC lacking SAMP repeats",
          detail:
            "Without the Axin-binding SAMP repeats and full 20-AA repeat array, APC can no longer assemble a functional CK1α/GSK3β phosphorylation hub. Critically, this defect sits DOWNSTREAM of extracellular WNT ligands — which is why Porcupine inhibitors (LGK974) that block WNT secretion fail in APC-mutant CRC!"
        },
        {
          title: "2. Cytoplasmic β-Catenin Flood & Nuclear Translocation",
          actor: "Unphosphorylated β-Catenin",
          detail:
            "Unphosphorylated β-catenin escapes β-TrCP ubiquitylation, saturates the cytoplasm, and pours continuously into the nucleus."
        },
        {
          title: "3. Constitutive TCF4/LEF1 Activation of MYC, CCND1 & Lgr5 Stemness",
          actor: "β-Catenin : TCF4 : CBP/p300 : BCL9",
          detail:
            "Nuclear β-catenin displaces Groucho/TLE co-repressors from TCF4/LEF1 and turns on MYC, CCND1 (Cyclin D1), LGR5, ASCL2, and AXIN2 — trapping colonic epithelial cells in an undifferentiated, eternally dividing crypt-stem-cell state."
        },
        {
          title: "4. Adenoma Initiation & Chromosomal Instability (CIN)",
          actor: "Loss of APC C-Terminal EB1 / Spindle Anchoring",
          detail:
            "Losing the C-terminal microtubule-binding domain destabilizes kinetochore attachments, promoting chromosomal missegregation and accelerating subsequent KRAS, SMAD4, and TP53 hits."
        },
        {
          title: "5. Immune-Cold Exclusion via ATF3-Mediated CCL4 Silencing",
          actor: "β-Catenin → ATF3 -| CCL4",
          detail:
            "Hyperactive β-catenin induces the transcriptional repressor ATF3, which shuts off CCL4 chemokine production — failing to recruit Batf3+ cDC1 dendritic cells and leaving ~85% of MSS CRC tumors immunologically 'cold' and refractory to Keytruda/Opdivo."
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy:
        "A demolished 312 kDa steel bridge (truncated protein) with no enzyme pocket to drug — and trying to fix it upstream (Porcupine/Tankyrase) either misses the downstream break or starves healthy gut crypts and bones.",
      pocketDetails:
        "APC is not an enzyme and most cancer mutations truncate ~50–80% of the protein, leaving nothing to reactivate directly. Structurally, the intact APC 15-AA and phosphorylated 20-AA repeats wind as extended peptides across the positively charged Armadillo-repeat groove of β-catenin (visualized in the APC:β-catenin complex). Because APC loss operates strictly downstream of WNT ligand secretion, upstream Porcupine inhibitors (blocking WNT palmitoylation) cannot rescue APC-truncation tumors. Tankyrase inhibitors can raise Axin2 levels to partially re-assemble a destruction complex, but hit a harsh on-target intestinal crypt stem-cell toxicity wall because healthy gut renewal requires episodic WNT signaling. The modern structural solution bypasses APC altogether by gripping β-catenin directly in the nucleus (Parabilis zolucatetide).",
      defaultStructureKey: "apc_betacat",
      additionalStructureKeys: []
    },
    cancers: [
      {
        organId: "colon",
        cancerName: "Colorectal Adenocarcinoma (Sporadic MSS CRC & FAP)",
        prevalencePct: 80,
        note: "Truncal gatekeeper mutation in ~80% of sporadic CRC and 100% of hereditary FAP; present in 100% of tumor cells."
      },
      {
        organId: "stomach",
        cancerName: "Gastric Adenocarcinoma",
        prevalencePct: 12,
        note: "Enriched in intestinal-type gastric tumors and gastric adenocarcinoma/proximal polyposis of the stomach (GAPPS)."
      },
      {
        organId: "bone_soft_tissue",
        cancerName: "Desmoid Fibromatosis (FAP / Gardner-Associated)",
        prevalencePct: 15,
        note: "Biallelic APC loss accounts for ~10–15% of desmoid tumors (complementing ~85% CTNNB1 exon-3 mutations)."
      },
      {
        organId: "liver",
        cancerName: "Hepatoblastoma & Hepatocellular Carcinoma",
        prevalencePct: 5,
        note: "Germline FAP carries elevated pediatric hepatoblastoma risk; somatic WNT activation in HCC is predominantly CTNNB1 (~30%) or AXIN1 (~10%)."
      },
      {
        organId: "pancreas",
        cancerName: "Acinar Cell Carcinoma & Pancreatoblastoma",
        prevalencePct: 20,
        note: "Rare in classic PDAC (<2%), but APC/CTNNB1 pathway alterations occur in ~20–25% of pancreatic acinar cell carcinomas."
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: "axin_gsk3b_ck1",
          label: "Axin1/2 · GSK3β · CK1α Destruction Complex",
          relation: "Direct scaffold partners (lost on APC truncation)",
          direction: "activates",
          detail:
            "Intact APC nucleates and stabilizes the Axin/GSK3β/CK1α complex required to phosphorylate β-catenin."
        },
        {
          id: "ctnnb1_accumulation",
          label: "Cytosolic → Nuclear β-Catenin (CTNNB1)",
          relation: "Primary degradation substrate (stabilized when APC lost)",
          direction: "inhibits",
          detail:
            "Intact APC drives β-catenin destruction; APC truncation causes massive β-catenin stabilization and nuclear import."
        },
        {
          id: "eb1_microtubules",
          label: "EB1 & Kinetochore Microtubules",
          relation: "C-terminal spindle-stability partners",
          direction: "activates",
          detail:
            "Anchors mitotic spindle orientation; truncated APC loses EB1 binding, fueling chromosomal instability."
        }
      ],
      secondDegree: [
        {
          id: "tcf4_lef1_prog",
          label: "β-Catenin : TCF4/LEF1 Transcriptional Complex",
          parentIds: ["ctnnb1_accumulation", "axin_gsk3b_ck1"],
          direction: "activates",
          detail:
            "Drives MYC, CCND1, AXIN2, and BCL9/PYGO co-activator chromatin remodeling across hundreds of intestinal crypt loci."
        },
        {
          id: "lgr5_stem_lock",
          label: "Lgr5+ / ASCL2 Crypt Stem-Cell Lock",
          parentIds: ["ctnnb1_accumulation"],
          direction: "activates",
          detail:
            "Prevents terminal differentiation into enterocytes and goblet cells, creating immortal polyp-initiating stem cells."
        },
        {
          id: "cin_aneuploidy",
          label: "Chromosomal Instability (CIN)",
          parentIds: ["eb1_microtubules"],
          direction: "activates",
          detail:
            "Accelerates loss of heterozygosity at 18q (SMAD4) and 17p (TP53), driving benign adenomas into invasive carcinoma."
        }
      ],
      thirdDegree: [
        {
          id: "myc_ccnd1_metab",
          label: "MYC-Driven Glycolysis, Glutaminolysis & Ribosome Biogenesis",
          parentIds: ["tcf4_lef1_prog", "lgr5_stem_lock"],
          direction: "activates",
          therapeuticHook:
            "Direct downstream bypass: blocking β-catenin:TCF with stapled Helicon zolucatetide (FOG-001) collapses MYC and CCND1 transcription directly downstream of APC loss — and pairs mechanistically with pan-RAS(ON) daraxonrasib in KRAS+APC co-mutant CRC.",
          detail:
            "MYC is the essential downstream metabolic engine of APC loss; genetic deletion of MYC rescues APC-deficient intestinal phenotypes in mice."
        },
        {
          id: "ccl4_dc_exclusion",
          label: "ATF3 → CCL4 Silencing & Batf3+ Dendritic-Cell Exclusion",
          parentIds: ["tcf4_lef1_prog"],
          direction: "inhibits",
          therapeuticHook:
            "Explains why >95% of APC-mutant MSS CRC fails checkpoint monotherapy; shutting down nuclear β-catenin:TCF is hypothesized to restore CCL4, pull cDC1 dendritic cells into tumors, and re-sensitize MSS CRC to PD-1/IO.",
          detail:
            "WNT/β-catenin activation suppresses CCL4 expression, starving the tumor of cross-presenting cDC1s needed to prime CD8+ T-cells."
        },
        {
          id: "crypt_window_trap",
          label: "Healthy Intestinal Crypt Stem-Cell Homeostasis Trap",
          parentIds: ["lgr5_stem_lock"],
          direction: "activates",
          therapeuticHook:
            "Therapeutic-window engineering lesson: normal colon crypts need intermittent WNT bursts, whereas APC-mutant tumors run WNT constitutively — explaining why pulsatile/intermittent schedules and nuclear TCF selectivity beat continuous pan-WNT suppression.",
          detail:
            "Continuous systemic WNT ablation erodes normal gut mucosa and bone osteoblasts, defining the safety ceiling for WNT-pathway drugs."
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 7,
        strength: "Primary",
        mechanism:
          "Constitutive β-catenin signaling downstream of APC loss silences CCL4 (blocking Batf3+ cDC1 dendritic-cell priming) while skewing myeloid infiltrates toward immunosuppressive SPP1+ macrophages in MSS CRC."
      },
      {
        trickId: 6,
        strength: "Secondary",
        mechanism:
          "APC-mutant MSS CRC frequently evolves CMS4 stromal TGF-β collagen walls (especially after SMAD4 loss) that physically trap any surviving T-cells at the invasive margin."
      },
      {
        trickId: 8,
        strength: "Secondary",
        mechanism:
          "β-catenin-driven MYC upregulation fuels Warburg lactic acid export and local glucose depletion in colorectal tumors."
      }
    ],
    biotechBattlefield: [
      {
        modality: "Downstream Stapled Helicon (β-Catenin:TCF PPI Blocker)",
        drugName: "Zolucatetide (FOG-001)",
        company: "Parabilis Medicines (formerly FogPharma)",
        era: "2023–2026 (Direct PPI Helicon)",
        status: "Active Clinical",
        mechanism:
          "Cell-penetrating α-helical stapled peptide that bypasses broken APC entirely, entering the nucleus to grip the flat Armadillo-repeat groove of β-catenin and physically block TCF4/LEF1 transcription.",
        clinicalOutcome:
          "Active Phase 1/2 (NCT05919264) showing clinical responses across WNT-driven solid tumors (72–74% ORR in CTNNB1-mutant desmoid beachhead; advancing into APC-mutant CRC combinations with Revolution Medicines' daraxonrasib in 2026).",
        whySucceededOrFailed:
          "First clinically viable strategy to defeat APC truncation at its true bottleneck (nuclear β-catenin:TCF) rather than futilely targeting upstream WNT ligands; APC-mutant CRC still requires rational pairing with KRAS/MAPK inhibitors because CRC typically harbors co-mutated KRAS/TP53.",
        sideEffects:
          "Manageable IV-dosed GI symptoms (nausea, diarrhea), fatigue, and monitored bone/electrolyte homeostasis — markedly cleaner gut-crypt window than Tankyrase inhibitors.",
        refs: ["NCT05919264", "PMID:11136974"]
      },
      {
        modality: "Small-Molecule Tankyrase (TNKS1/2) Inhibitors",
        drugName: "XAV939 (Tool), E7449 (Stenoparib), G007-LK & STP1002",
        company: "Novartis / Eisai / Academic & Biotech Groups",
        era: "2009–2024",
        status: "Failed / Halted",
        mechanism:
          "Inhibits PARP-family Tankyrase 1/2 enzymes that normally PARylate Axin for degradation; stabilizing Axin attempts to reconstitute the β-catenin destruction complex even when APC is truncated.",
        clinicalOutcome:
          "Tool compound XAV939 proved Axin stabilization in Nature 2009, and preclinical G007-LK shrank APC-mutant xenografts, but dedicated Tankyrase clinical programs stalled in Phase 1 due to narrow therapeutic margins (E7449/stenoparib pivoted primarily as a PARP1/2 DNA-repair inhibitor in ovarian cancer).",
        whySucceededOrFailed:
          "Classic on-target normal-organ wall: stabilizing Axin systemically wiped out Lgr5+ stem cells in healthy intestinal crypts, triggering severe dose-limiting diarrhea, weight loss, and gut mucosal degeneration before achieving sustained tumor regression in APC-mutant CRC.",
        sideEffects:
          "Severe on-target gastrointestinal mucosal toxicity, crypt degeneration, diarrhea, weight loss, and bone remodeling effects.",
        refs: ["PMID:19759537"]
      },
      {
        modality: "Small-Molecule Porcupine (PORCN) O-Acyltransferase Inhibitors",
        drugName: "WNT974 (LGK974) & ETC-159",
        company: "Novartis; A*STAR / Duke-NUS",
        era: "2012–2023",
        status: "Failed / Halted",
        mechanism:
          "Blocks Porcupine-mediated palmitoleoylation of all 19 WNT ligands in the ER, halting extracellular WNT secretion.",
        clinicalOutcome:
          "Phase 1 WNT974 (NCT01351103; Rodon et al. Br J Cancer 2021) demonstrated on-target AXIN2 mRNA suppression in skin biopsies but produced 0% objective responses in APC-mutant CRC (only occasional stabilizations in upstream RNF43/RSPO3-fusion tumors) and halted development.",
        whySucceededOrFailed:
          "Double failure: (1) mechanistically impotent in ~80% APC-mutant CRC because APC truncation activates β-catenin downstream of WNT ligands; (2) pan-WNT blockade severely disrupted osteoblast bone formation and taste-bud renewal.",
        sideEffects:
          "Dysgeusia (loss of taste, >50%), osteopenia/bone density loss and fragility fractures (requiring bisphosphonate prophylaxis), hypercalcemia, and GI toxicity.",
        refs: ["PMID:33941878", "NCT01351103"]
      },
      {
        modality: "Chemoprevention (NSAID / COX-2 Inhibition in FAP)",
        drugName: "Celecoxib & Sulindac (FAP Polyp Reduction)",
        company: "Pfizer / Generic",
        era: "1993–2026",
        status: "FDA Approved",
        mechanism:
          "Inhibits COX-2 / prostaglandin E2 (PGE2) signaling, which otherwise cross-talks through EP2 receptors to stabilize β-catenin and drive colonic adenoma proliferation.",
        clinicalOutcome:
          "Reduced colorectal polyp burden by ~28–45% in FAP patients (sulindac / celecoxib), though celecoxib's formal FAP indication was voluntarily withdrawn in 2011 after incomplete post-marketing data and cardiovascular COX-2 risk; sulindac remains used off-label as an adjunct while surgery remains definitive.",
        whySucceededOrFailed:
          "Indirect PGE2 suppression slows early adenomas but cannot reverse established APC-mutant invasive carcinoma.",
        sideEffects:
          "GI ulceration/bleeding, renal impairment, and elevated cardiovascular thrombotic risk with chronic high-dose COX-2 inhibition.",
        refs: ["PMID:8861899", "PMID:1651563"]
      }
    ],
    animationArchetype: "destruction_complex",
    keyReferences: [
      { citation: "Nishisho I et al. Mutations of chromosome 5q21 genes in FAP and colorectal cancer patients. Science (1991).", id: "PMID:1651563" },
      { citation: "Kinzler KW & Vogelstein B. Lessons from hereditary colorectal cancer. Cell (1996).", id: "PMID:8861899" },
      { citation: "Huang SM et al. Tankyrase inhibition stabilizes axin and antagonizes Wnt signalling. Nature (2009).", id: "PMID:19759537" },
      { citation: "Spranger S, Bao R & Gajewski TF. Melanoma-intrinsic β-catenin signalling prevents anti-tumour immunity. Nature (2015).", id: "PMID:25970248" },
      { citation: "Rodon J et al. Phase 1 study of single-agent WNT974, a first-in-class Porcupine inhibitor. Br J Cancer (2021).", id: "PMID:33941878" },
      { citation: "Parabilis Medicines Phase 1/2 Trial of FOG-001 (Zolucatetide) in Solid Tumors.", id: "NCT05919264" }
    ]
  },

  // =========================================================================
  // 4. CTNNB1 (β-Catenin) — FLAGSHIP ULTRA-DEEP
  // =========================================================================
  {
    id: "ctnnb1",
    rank: 4,
    symbol: "CTNNB1",
    proteinName: "Catenin beta-1 (β-catenin)",
    roleType: "gas_pedal",
    roleLabel: "Oncogene (Stuck WNT Transcriptional Co-Activator)",
    familyAndPathwayContext:
      "Armadillo-repeat catenin family (β-catenin/CTNNB1, plakoglobin/JUP, p120-catenin) · Canonical WNT transcriptional co-activator and adherens-junction linker, running in parallel with MAPK, PI3K/AKT, Hippo & Notch signaling",
    subcellularLocation: "Plasma membrane (E-cadherin adherens junctions), Cytoplasm, and Nucleus (TCF/LEF complex)",
    molecularWeightKda: 85.5,
    oligomerState: "Monomeric elongated superhelix binding TCF4/LEF1, E-cadherin, or APC in mutually exclusive 1:1 complexes",
    physicalSizeNm: 10.5,
    druggabilityRating: "Cracked (2026 Stapled Helicon PPI — Zolucatetide Ph3!)",
    oneLineHook: "A flat, 12-Armadillo-repeat 'basketball surface' that defied small molecules for 30 years — finally cracked in 2026 by a cell-penetrating stapled Helicon hitting 72–74% ORR in desmoid tumors.",
    overview:
      "CTNNB1 encodes β-catenin, a moonlighting 85.5 kDa protein with two completely distinct day jobs: gluing epithelial cells together at E-cadherin adherens junctions, and acting as the principal nuclear transcriptional co-activator of the canonical WNT pathway (one of several parallel developmental and growth-signaling circuits). Activating exon 3 mutations (at Ser45, Thr41, Ser37, or Ser33) erase the CK1α/GSK3β phosphorylation sites that normally flag β-catenin for destruction — driving ~85% of desmoid fibromatosis tumors, >90% of adamantinomatous craniopharyngiomas (ACP), ~30% of hepatocellular carcinomas (HCC), and ~25% of endometrioid uterine cancers (while upstream APC loss activates wild-type β-catenin in ~80% of CRC!). Because β-catenin lacks any enzymatic pocket and instead binds TCF/LEF across a massive, smooth, positively charged ~4,800 Å² groove formed by 12 Armadillo repeats, traditional small-molecule pills could not gain traction. In 2026, Parabilis Medicines cracked this archetypal 'undruggable' protein-protein interaction with zolucatetide (FOG-001), an IV cell-penetrating stapled α-helical peptide (Helicon) that palms the flat β-catenin:TCF interface — achieving 72–74% ORR in desmoid tumors and launching a registrational Phase 3 trial in December 2026.",
    normalLifecycle: {
      summary:
        "Healthy cells partition β-catenin tightly: one structural pool is locked at E-cadherin cell-cell junctions, while any excess free cytoplasmic β-catenin is phosphorylated on exon 3 and destroyed unless a local WNT signal briefly pauses degradation.",
      steps: [
        {
          title: "1. Structural Adherens-Junction Pool (E-Cadherin Shield)",
          actor: "β-Catenin + E-Cadherin + α-Catenin",
          detail:
            "Most cellular β-catenin sits stably at the plasma membrane bridging the cytoplasmic tail of E-cadherin to α-catenin and the actin cytoskeleton, maintaining epithelial barrier integrity. Crucially, safe drugs must spare this E-cadherin pool while blocking nuclear TCF binding."
        },
        {
          title: "2. Constitutive Exon 3 Phosphorylation of Free Cytosolic β-Catenin",
          actor: "APC/Axin Scaffold + CK1α (S45) → GSK3β (T41, S37, S33)",
          detail:
            "Any β-catenin not bound to E-cadherin is immediately captured by the APC/Axin destruction complex. CK1α adds the priming phosphate at Ser45, triggering sequential GSK3β phosphorylation at Thr41, Ser37, and Ser33."
        },
        {
          title: "3. β-TrCP Ubiquitylation & Proteasomal Disposal",
          actor: "SCFβ-TrCP E3 Ligase",
          detail:
            "The dually phosphorylated DS(p)GIHS(p) motif (Ser33/Ser37) docks directly into β-TrCP, triggering K48-linked polyubiquitylation and rapid proteasomal clearance."
        },
        {
          title: "4. WNT-Gated Nuclear Entry & TCF/LEF Activation",
          actor: "WNT → Frizzled/LRP6 → Nuclear β-Catenin : TCF/LEF",
          detail:
            "During embryonic development or stem-cell renewal, WNT ligands recruit Axin to LRP6, allowing unphosphorylated β-catenin to enter the nucleus, displace Groucho/TLE repressors from TCF/LEF, and recruit CBP/p300 and BCL9/PYGO to transcribe WNT target genes."
        },
        {
          title: "5. Negative Feedback Reset via AXIN2 & RNF43/ZNRF3",
          actor: "AXIN2 & RNF43/ZNRF3",
          detail:
            "β-catenin transcribes AXIN2 (rebuilding the destruction complex) and the E3 ligases RNF43/ZNRF3 (internalizing Frizzled receptors), automatically extinguishing WNT signaling once the developmental cue ends."
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: "T41A (Exon 3)",
          class: "GSK3β phosphorylation-site loss (#1 desmoid allele)",
          freqNote: "~50–55% of CTNNB1-mutant desmoid tumors; common in HCC",
          effect:
            "Eliminates the Thr41 phosphorylation rung, breaking GSK3β's processive relay to Ser37 and Ser33 so β-TrCP cannot bind and β-catenin escapes degradation."
        },
        {
          variant: "S45F / S45P (Exon 3)",
          class: "CK1α priming-site loss",
          freqNote: "~25–30% of desmoid tumors (S45F linked to higher surgical recurrence); frequent in HCC & CRC",
          effect:
            "Abolishes the mandatory CK1α priming step at Ser45, preventing all downstream GSK3β phosphorylation and driving potent nuclear accumulation."
        },
        {
          variant: "S33C / S33F / S37F / S37C (Exon 3)",
          class: "Direct β-TrCP phosphodegron ablation",
          freqNote: "Enriched in HCC, uterine endometrioid cancer, and ACP",
          effect:
            "Directly destroys the Ser33/Ser37 β-TrCP recognition motif even if CK1α and Thr41 phosphorylation occur."
        },
        {
          variant: "D32Y / G34R / Exon 3 In-Frame Deletions",
          class: "Degron-recognition steric / deletion mutants",
          freqNote: "Common in hepatoblastoma, HCC, and pediatric ACP",
          effect:
            "Disrupts the geometry of the DSGIHS degron or deletes exon 3 wholesale, producing an indestructible nuclear β-catenin protein."
        }
      ],
      summary:
        "A single heterozygous exon 3 missense mutation makes β-catenin completely invisible to the APC/GSK3β/β-TrCP trash chute — permanently flooding the nucleus to drive TCF/LEF oncogenesis and CCL4-silenced immune exclusion.",
      steps: [
        {
          title: "1. Exon 3 Degron Sabotage (Dominant Oncogene)",
          actor: "Mutant CTNNB1 (S45 / T41 / S37 / S33)",
          detail:
            "Unlike APC (which requires losing both copies), mutating just ONE allele of CTNNB1 exon 3 creates a degradation-proof β-catenin protein that completely ignores an intact APC/Axin/GSK3β destruction complex."
        },
        {
          title: "2. Massive Nuclear Accumulation & TCF/LEF Binding",
          actor: "Mutant β-Catenin + TCF1/3/4 & LEF1",
          detail:
            "Stabilized β-catenin floods the nucleus and wraps TCF/LEF DNA-binding factors along its 12-Armadillo-repeat superhelical groove, displacing TLE/Groucho co-repressors."
        },
        {
          title: "3. Co-Activator Assembly & Oncogenic Transcription",
          actor: "CBP / p300, BCL9 / PYGO, TBL1 & Chromatin Remodelers",
          detail:
            "β-catenin's N- and C-terminal tails recruit BCL9/PYGO and CBP/p300 histone acetyltransferases (plus TBL1 to protect promoter complexes from ubiquitylation), relentlessly driving MYC, CCND1, AXIN2, LGR5, and MMP7."
        },
        {
          title: "4. Lineage-Specific Tumorigenesis (Clean Single-Driver Beachheads vs. Messy Carcinomas)",
          actor: "Desmoid Fibroblasts, Pituitary ACP, Hepatocytes",
          detail:
            "In desmoid tumors (~85% CTNNB1) and adamantinomatous craniopharyngiomas (>90%), mutant β-catenin is frequently the primary recurrent somatic driver mutation (ultra-clean clinical beachheads). In HCC (~30%) and endometrial cancer (~25%), it synergizes with TERT, TP53, or PIK3CA."
        },
        {
          title: "5. Immune-Desert Conversion via CCL4 Silencing",
          actor: "ATF3 Repressor → Silent CCL4 → Zero cDC1 Recruitment",
          detail:
            "Nuclear β-catenin turns on ATF3, which directly silences CCL4 (and CCL5 in HCC), preventing Batf3+ CD103+/CD141+ dendritic cells from entering the tumor — creating the classic 'immune-excluded / non-T-cell-inflamed' checkpoint-resistant phenotype."
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy:
        "Trying to palm a smooth basketball with one hand: small-molecule thumbtacks bounce straight off β-catenin's long, flat 12-Armadillo-repeat groove — requiring a cell-penetrating 'molecular hand' (stapled Helicon) that wraps across multiple hot spots at once.",
      pocketDetails:
        "β-catenin's central core (residues ~141–664) consists of 12 stacked α-helical Armadillo repeats twisting into a ~10 nm rigid superhelix with a broad, positively charged groove (~4,800 Å² contact interface with TCF4/LEF1, Graham et al. Cell 2000). There is NO catalytic site and NO deep small-molecule hydrophobic pocket. Worse, E-cadherin shares an overlapping region of this same groove — meaning a crude binder that rips β-catenin off E-cadherin risks dissolving epithelial tight junctions across healthy gut and skin! Parabilis's stapled Helicon (zolucatetide / FOG-001) solves both physics problems: hydrocarbon cross-linking locks a ~2.8 nm α-helix that crosses the cell membrane (after a decade of endosomal-escape engineering), selectively grips the TCF-binding surface on the Armadillo groove, and spares E-cadherin structural adhesion.",
      defaultStructureKey: "ctnnb1_tcf",
      additionalStructureKeys: []
    },
    cancers: [
      {
        organId: "bone_soft_tissue",
        cancerName: "Desmoid Tumors (Aggressive Fibromatosis)",
        prevalencePct: 85,
        note: "~85% harbor single-driver CTNNB1 exon 3 mutations (T41A, S45F, S45P); flagship clinical beachhead for zolucatetide (72–74% ORR)."
      },
      {
        organId: "brain",
        cancerName: "Adamantinomatous Craniopharyngioma (ACP) & WNT Medulloblastoma",
        prevalencePct: 92,
        note: ">90% of pediatric/adult ACP and ~100% of WNT-subgroup medulloblastomas carry exon 3 CTNNB1 mutations."
      },
      {
        organId: "liver",
        cancerName: "Hepatocellular Carcinoma (HCC) & Hepatoblastoma",
        prevalencePct: 30,
        note: "~25–35% of adult HCC (strongly associated with immune-cold anti-PD-1 resistance) and ~70% of pediatric hepatoblastoma."
      },
      {
        organId: "uterus",
        cancerName: "Endometrioid Endometrial Carcinoma",
        prevalencePct: 25,
        note: "Exon 3 CTNNB1 mutations define a distinct subset of low-grade endometrial tumors with elevated recurrence risk."
      },
      {
        organId: "colon",
        cancerName: "Colorectal Adenocarcinoma (APC-Wild-Type Subset)",
        prevalencePct: 8,
        note: "~5–10% of CRC carry direct CTNNB1 exon 3 mutations (mutually exclusive with ~80% APC loss — together ~90% of CRC is β-catenin-driven!)."
      },
      {
        organId: "ovary",
        cancerName: "Endometrioid Ovarian Carcinoma",
        prevalencePct: 35,
        note: "Common in endometrioid ovarian cancer (rare in high-grade serous)."
      },
      {
        organId: "skin",
        cancerName: "Melanoma (WNT-Active Immune-Excluded Subset)",
        prevalencePct: 6,
        note: "CTNNB1 mutations (~5–8%) or pathway activation (~30–40%) directly drive primary anti-PD-1/CTLA-4 resistance (Spranger et al. Nature 2015)."
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: "tcf_lef_tfs",
          label: "TCF4 / TCF1 / LEF1 DNA-Binding Factors",
          relation: "Direct nuclear transcription partners",
          direction: "activates",
          detail:
            "β-catenin has no DNA-binding domain of its own; it rides piggyback on TCF/LEF factors across WNT-responsive enhancers."
        },
        {
          id: "cbp_p300_bcl9",
          label: "CBP / p300, BCL9 / PYGO & TBL1",
          relation: "Direct chromatin co-activators",
          direction: "activates",
          detail:
            "Acetylate histone H3K27 and shield the β-catenin:TCF complex from SIAH1-mediated degradation on chromatin."
        },
        {
          id: "ecadherin_junction",
          label: "E-Cadherin / α-Catenin Adherens Junctions",
          relation: "Membrane structural partner (must be spared)",
          direction: "activates",
          detail:
            "Maintains normal epithelial tissue integrity; selective drugs must disrupt TCF binding without stripping E-cadherin."
        }
      ],
      secondDegree: [
        {
          id: "myc_ccnd1_axin2",
          label: "MYC, CCND1 (Cyclin D1) & Survivin (BIRC5)",
          parentIds: ["tcf_lef_tfs", "cbp_p300_bcl9"],
          direction: "activates",
          detail:
            "Drives G1/S cell-cycle entry, metabolic biomass expansion, and anti-apoptotic survival."
        },
        {
          id: "atf3_ccl4_axis",
          label: "ATF3 Transcriptional Repressor Induction",
          parentIds: ["tcf_lef_tfs"],
          direction: "activates",
          detail:
            "Active β-catenin induces ATF3, which binds the CCL4 promoter and shuts down dendritic-cell chemokine alarms."
        },
        {
          id: "glul_metab_hcc",
          label: "Glutamine Synthetase (GLUL) & mTORC1 Axis",
          parentIds: ["tcf_lef_tfs"],
          direction: "activates",
          detail:
            "In CTNNB1-mutant HCC, β-catenin massively overexpresses GLUL (glutamine synthetase), elevating intracellular glutamine to hyper-activate mTORC1."
        }
      ],
      thirdDegree: [
        {
          id: "cold_immune_desert",
          label: "CCL4/CCL5 Silencing → Batf3+ cDC1 & CD8+ T-Cell Desert",
          parentIds: ["atf3_ccl4_axis"],
          direction: "inhibits",
          therapeuticHook:
            "CTNNB1-mutant HCC and melanoma show notoriously poor response to Keytruda/Opdivo; direct β-catenin:TCF inhibition (zolucatetide) offers a mechanistic route to de-repress CCL4 and turn immune-cold tumors hot.",
          detail:
            "Without CCL4-recruited cDC1 dendritic cells, tumor antigens are never cross-presented to prime tumor-specific CD8+ T-cells."
        },
        {
          id: "kras_wnt_synergy",
          label: "RAS/MAPK + WNT Co-Dependency in CRC & Solid Tumors",
          parentIds: ["myc_ccnd1_axin2"],
          direction: "activates",
          therapeuticHook:
            "Flagship late-2026 combination hypothesis: pairing Parabilis's zolucatetide (β-catenin:TCF) with Revolution Medicines' daraxonrasib (pan-RAS(ON)) simultaneously extinguishes both truncal drivers in APC/CTNNB1 + KRAS colorectal cancer.",
          detail:
            "In CRC, KRAS stabilizes MYC post-translationally while β-catenin transcribes MYC mRNA — dual blockade collapses MYC from both sides."
        },
        {
          id: "hcc_glutamine_mtor",
          label: "GLUL-Driven Glutamine/mTORC1 Addiction (HCC)",
          parentIds: ["glul_metab_hcc"],
          direction: "activates",
          therapeuticHook:
            "In CTNNB1-mutant liver cancer, hyper-activated GLUL creates a selective vulnerability to mTORC1/glutamine-axis blockade and alters sensitivity to multi-kinase inhibitors.",
          detail:
            "Elevated glutamine synthetase sustains mTORC1 signaling and nitrogen anabolism specifically in CTNNB1-mutant HCC."
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 7,
        strength: "Primary",
        mechanism:
          "Canonical Spranger/Gajewski mechanism: β-catenin induces ATF3 to silence CCL4 (and CCL5 in HCC), blocking Batf3+ CD103+ cDC1 dendritic-cell recruitment and preventing T-cell priming altogether."
      },
      {
        trickId: 2,
        strength: "Secondary",
        mechanism:
          "In hepatic and colorectal niches, WNT/β-catenin signaling promotes tolerogenic dendritic-cell programming and Treg enrichment."
      },
      {
        trickId: 6,
        strength: "Secondary",
        mechanism:
          "In desmoid tumors and WNT-high carcinomas, β-catenin drives myofibroblastic extracellular matrix/collagen deposition (MMP7, fibronectin, versican) that stiffens the TME."
      }
    ],
    biotechBattlefield: [
      {
        modality: "Cell-Penetrating Stapled Helicon (Direct β-Catenin:TCF Blocker)",
        drugName: "Zolucatetide (FOG-001)",
        company: "Parabilis Medicines (formerly FogPharma)",
        era: "2023–2026 (Direct PPI Helicon)",
        status: "Active Clinical",
        mechanism:
          "First-in-class IV hydrocarbon-stapled α-helical peptide engineered over a decade for intracellular entry and endosomal escape; directly palms the flat Armadillo-repeat groove of β-catenin to block TCF4/LEF1 binding while sparing E-cadherin.",
        clinicalOutcome:
          "Breakthrough 2026 clinical validation (NCT05919264): achieved ~72–74% objective response rate in CTNNB1-mutant desmoid tumors (dramatically outperforming indirect γ-secretase inhibitor nirogacestat's 41% ORR), launched registrational Phase 3 on Dec 17, 2026, and entered combination trials with daraxonrasib in CRC.",
        whySucceededOrFailed:
          "Cracked one of oncology's hardest flat-surface PPIs by engineering a 2.8 nm peptide scaffold wide enough to grip β-catenin yet small/lipophilic enough to cross membranes — proving root-cause targeting beats indirect Notch modulation. Ongoing challenges: IV/SC delivery burden and optimizing combo toxicity in complex carcinomas.",
        sideEffects:
          "Generally manageable GI effects (nausea, diarrhea), fatigue, and monitored bone-turnover/electrolyte parameters; avoids the severe ovarian failure toxicity seen with γ-secretase inhibitors.",
        refs: ["NCT05919264", "PMID:11136974"]
      },
      {
        modality: "Indirect γ-Secretase Inhibitor (Desmoid Standard-of-Care Comparator)",
        drugName: "Nirogacestat (Ogsiveo)",
        company: "SpringWorks Therapeutics (Merck KGaA)",
        era: "2019–2026",
        status: "FDA Approved",
        mechanism:
          "Oral γ-secretase inhibitor blocking Notch receptor cleavage (an indirect growth/survival co-pathway active in desmoid tumors — does NOT directly inhibit β-catenin).",
        clinicalOutcome:
          "FDA approved (2023) for progressing desmoid tumors after Phase 3 DeFi trial (NCT03785964, NEJM 2023): 41% ORR vs. 8% placebo and 71% reduction in risk of disease progression (HR 0.29).",
        whySucceededOrFailed:
          "First FDA-approved desmoid drug and proved clinical tractability of the indication, but indirect Notch targeting hits only 41% ORR and causes severe on-target ovarian dysfunction in young women — setting up a stark head-to-head contrast with direct β-catenin blockade (zolucatetide).",
        sideEffects:
          "Ovarian dysfunction / premature ovarian insufficiency in ~75% of women of childbearing potential (major class liability), diarrhea (84%), nausea, fatigue, hypophosphatemia, and maculopapular rash.",
        refs: ["PMID:36884323", "NCT03785964"]
      },
      {
        modality: "Small-Molecule CBP : β-Catenin Co-Activator Disruptor",
        drugName: "PRI-724 (ICG-001 Prodrug / OP-724)",
        company: "Prism Pharma / Eisai / Academic",
        era: "2011–2022",
        status: "Failed / Halted",
        mechanism:
          "Small molecule designed to bind the N-terminus of CREB-binding protein (CBP) and block CBP:β-catenin interaction (shifting β-catenin toward p300-mediated differentiation).",
        clinicalOutcome:
          "Phase 1 solid-tumor trial (NCT01302405) was terminated early with minimal objective antitumor responses and challenging continuous-infusion PK; later repurposed in small Japanese trials for liver cirrhosis/fibrosis (NCT03620474).",
        whySucceededOrFailed:
          "Short half-life requiring continuous 7-day IV infusion and weak pathway-shutdown potency in high-flux β-catenin-mutant solid tumors.",
        sideEffects:
          "Hyperbilirubinemia, thrombocytopenia, diarrhea, nausea, and hypophosphatemia.",
        refs: ["NCT01302405", "NCT03620474"]
      },
      {
        modality: "Small-Molecule TBL1 : β-Catenin Disruptor",
        drugName: "Tegavivint (BC2059)",
        company: "Iterion Therapeutics",
        era: "2018–2026",
        status: "Active Clinical",
        mechanism:
          "Binds transducin β-like protein 1 (TBL1), a nuclear co-factor that shields β-catenin from SIAH1-mediated degradation, aiming to destabilize nuclear β-catenin selectively while sparing membrane E-cadherin.",
        clinicalOutcome:
          "Active Phase 1/2 studies in desmoid tumors, recurrent/refractory osteosarcoma (NCT07144254), and advanced HCC (NCT05797805); modest single-agent objective response rates (~15–20% in desmoid) compared with direct β-catenin:TCF Helicons.",
        whySucceededOrFailed:
          "Cleaner safety profile than pan-WNT Porcupine/Tankyrase blockers (spares bone/gut crypts better), but indirect TBL1 disruption yields lower depth of response than direct β-catenin:TCF physical blockade.",
        sideEffects:
          "Headache, fatigue, nausea, constipation, and mild infusion/electrolyte events.",
        refs: ["NCT05797805", "NCT07144254"]
      }
    ],
    animationArchetype: "destruction_complex",
    keyReferences: [
      { citation: "Graham TA et al. Crystal structure of a beta-catenin/Tcf complex. Cell (2000).", id: "PMID:11136974" },
      { citation: "Spranger S, Bao R & Gajewski TF. Melanoma-intrinsic β-catenin signalling prevents anti-tumour immunity. Nature (2015).", id: "PMID:25970248" },
      { citation: "Gounder M et al. Nirogacestat, a γ-Secretase Inhibitor for Desmoid Tumors (DeFi). N Engl J Med (2023).", id: "PMID:36884323" },
      { citation: "Parabilis Medicines Phase 1/2 Study of FOG-001 (Zolucatetide) in Solid Tumors.", id: "NCT05919264" },
      { citation: "Iterion Therapeutics Phase 1/2 Study of Tegavivint (BC2059) in Advanced HCC.", id: "NCT05797805" }
    ]
  },

  // =========================================================================
  // 5. PIK3CA (PI3Kα)
  // =========================================================================
  {
    id: "pik3ca",
    rank: 5,
    symbol: "PIK3CA",
    proteinName: "Phosphatidylinositol 4,5-bisphosphate 3-kinase catalytic subunit alpha (p110α)",
    roleType: "gas_pedal",
    roleLabel: "Oncogene (Stuck PI3K–AKT–mTOR Lipid Kinase)",
    familyAndPathwayContext:
      "Class I PI3K catalytic family (p110α/PIK3CA, p110β, p110γ, p110δ) · PI3K–AKT–mTOR lipid-signaling pathway running in parallel with MAPK, WNT, Hippo & nuclear-receptor circuits inside a ~10,000-protein human cell",
    subcellularLocation: "Cytoplasmic face of the plasma membrane (obligate heterodimer with p85α regulatory subunit)",
    molecularWeightKda: 124.3,
    oligomerState: "Obligate heterodimer (p110α 124.3 kDa + p85α 83.6 kDa ≈ 208 kDa)",
    physicalSizeNm: 11.0,
    druggabilityRating: "Drugged (1st-Gen Orthosteric Alpelisib/Inavolisib → Mutant-Selective Allosteric Inhibitors)",
    oneLineHook: "A key insulin-and-growth lipid kinase (one of four Class I PI3K isoforms) mutated in ~40% of HR+ breast cancers — where first-generation orthosteric inhibitors triggered a massive 5–20× hepatic insulin surge that rescued the tumor, now solved by mutant-selective allosteric inhibitors.",
    overview:
      "PIK3CA encodes p110α, the catalytic subunit of Class IA phosphatidylinositol 3-kinase (PI3Kα), mutated in ~35–40% of hormone-receptor-positive (HR+) breast cancers, ~30–40% of endometrial cancers, and ~20% of head and neck squamous carcinomas. PI3Kα phosphorylates membrane lipid PIP2 into PIP3, launching the AKT → mTORC1 growth, glucose-uptake, and survival cascade. Its two iconic hotspot clusters hijack completely different structural physics: helical-domain mutations (E542K, E545K) break an inhibitory electrostatic clamp from the regulatory p85α subunit, whereas kinase-domain mutations (H1047R) remodel the activation loop to super-charge plasma membrane lipid binding. Because wild-type PI3Kα is ALSO a core transducer of normal insulin signaling in human liver, muscle, and fat, early ATP-competitive orthosteric inhibitors (pan-PI3K buparlisib, α-selective alpelisib) exposed an astonishing physiological boomerang: blocking WT PI3Kα in the liver blocks GLUT4 glucose uptake, causing severe hyperglycemia and a 5–20× pancreatic insulin surge that reactivates insulin receptors right on the tumor! Learning from that metabolic bottleneck, chemists engineered mutant-selective allosteric inhibitors (RLY-2608, Lilly's STX-478/tersolisib) that bind mutant-exposed cryptic pockets while sparing WT hepatic PI3Kα.",
    normalLifecycle: {
      summary:
        "Wild-type PI3Kα stays tightly clamped OFF in the cytoplasm by its p85α regulatory subunit until phosphorylated growth-factor or insulin receptors recruit the heterodimer to the plasma membrane.",
      steps: [
        {
          title: "1. Autoinhibited Cytoplasmic Heterodimer (p110α : p85α)",
          actor: "p110α Catalytic + p85α (PIK3R1) Regulatory Subunit",
          detail:
            "The nSH2 domain of p85α makes inhibitory electrostatic contacts directly against the acidic helical domain (Glu542/Glu545) of p110α, holding kinase activity suppressed in resting cells."
        },
        {
          title: "2. RTK / IRS1 Phosphotyrosine Recruitment & Clamp Release",
          actor: "Insulin Receptor / IGF1R / HER3 / IRS1",
          detail:
            "Growth factors or insulin phosphorylate YXXM motifs on RTKs or IRS1/2. The p85α nSH2/cSH2 domains grab those phosphotyrosines, pulling p85α off p110α's helical domain and docking the enzyme onto the plasma membrane."
        },
        {
          title: "3. Membrane Lipid Catalysis (PIP2 → PIP3)",
          actor: "p110α Kinase Domain + RAS·GTP Synergy",
          detail:
            "Assisted by GTP-bound RAS at its RAS-binding domain, p110α phosphorylates the 3'-OH position of membrane phosphatidylinositol-4,5-bisphosphate (PIP2) to generate PIP3."
        },
        {
          title: "4. PDK1 / AKT / mTORC1 & GLUT4 Metabolic Execution",
          actor: "AKT1/2/3, FOXO, TSC2, mTORC1, GLUT4",
          detail:
            "PIP3 recruits PH-domain kinases PDK1 and AKT to the membrane. Active AKT phosphorylates and blocks FOXO (preventing apoptosis), blocks TSC2 (activating mTORC1 growth), and triggers GLUT4 vesicle translocation in healthy muscle/adipose and glycogen synthesis in liver to clear blood glucose."
        },
        {
          title: "5. PTEN Lipid Brake & S6K1 Negative Feedback",
          actor: "PTEN Phosphatase & mTORC1 → S6K1 -| IRS1",
          detail:
            "PTEN dephosphorylates PIP3 back to PIP2 to terminate signaling, while downstream mTORC1 → S6K1 phosphorylates IRS1 for degradation, preventing runaway insulin/IGF1R activation."
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: "H1047R / H1047L (Exon 20 — Kinase Domain)",
          class: "Membrane-affinity / activation-loop hyper-activator (#1 hotspot)",
          freqNote: "~35–40% of all PIK3CA mutations",
          effect:
            "Mimics RAS-mediated membrane engagement by reorienting the C-terminal tail and activation loop, dramatically increasing lipid substrate binding and catalytic turnover independent of RAS."
        },
        {
          variant: "E545K / E542K (Exon 9 — Helical Domain)",
          class: "p85α nSH2 charge-reversal uncoupler",
          freqNote: "~30–35% of all PIK3CA mutations (enriched in HNSCC & cervical)",
          effect:
            "Flips negatively charged Glu542/Glu545 to positively charged Lys, electrostatically repelling the inhibitory p85α nSH2 domain so p110α fires constitutively without RTK phosphotyrosine engagement."
        },
        {
          variant: "Double-Cis PIK3CA Mutations (e.g., E545K + E726K or H1047R + E453K)",
          class: "Synergistic cis hyper-activators",
          freqNote: "~12–15% of PIK3CA-mutant breast cancers",
          effect:
            "Two mutations on the same allele combine helical uncoupling with enhanced membrane binding, paradoxically conferring HIGHER sensitivity to PI3Kα inhibitors in the clinic."
        },
        {
          variant: "N345K / C420R (C2 Domain)",
          class: "p85α iSH2 interface disruptors",
          freqNote: "~5–8% of PIK3CA mutations",
          effect:
            "Weakens the C2-domain contact with p85α iSH2, partially releasing basal inhibition."
        }
      ],
      summary:
        "Helical (E542K/E545K) and kinase (H1047R) mutations lock p110α catalytically ON at the plasma membrane — driving constitutive PIP3→AKT→mTORC1 survival and endocrine resistance, while drug inhibition triggers both systemic insulin surges and intracellular FOXO→HER3/IGF1R rebound.",
      steps: [
        {
          title: "1. Autonomous PIP3 Generation at the Plasma Membrane",
          actor: "E542K/E545K (Uncoupled) or H1047R (Membrane-Locked) p110α",
          detail:
            "Mutant p110α continuously converts PIP2 into PIP3 even when upstream growth-factor receptors are quiet or estrogen signaling is blocked by endocrine therapy."
        },
        {
          title: "2. Constitutive AKT / mTORC1 Survival & ER Cross-Talk",
          actor: "AKT → mTORC1, FOXO3a Exclusion & KMT2D Phosphorylation",
          detail:
            "AKT drives mTORC1-mediated protein synthesis and blocks apoptosis. In HR+ breast cancer, AKT also phosphorylates the histone methyltransferase KMT2D and estrogen receptor (ERα), fueling ligand-independent endocrine resistance."
        },
        {
          title: "3. The Systemic Hyperglycemia / Insulin Boomerang (On-Target WT Liver Wall)",
          actor: "WT PI3Kα in Liver/Muscle → GLUT4 Block → 5–20× Insulin Surge",
          detail:
            "When a non-mutant-selective PI3Kα pill (like alpelisib) inhibits WT p110α in healthy liver and skeletal muscle, glucose cannot enter tissues and hepatic glycogenolysis spikes. Blood glucose skyrockets, forcing the pancreas to dump 5- to 20-fold excess insulin — which directly binds tumor insulin receptors and REACTIVATES PI3K/AKT right through the drug (Hopkins et al., Nature 2018)!"
        },
        {
          title: "4. Intracellular FOXO → HER3/IGF1R & S6K1 -| IRS1 Rebound",
          actor: "Released FOXO3a & Loss of S6K1 Feedback",
          detail:
            "Inside the tumor cell itself, blocking PI3K/AKT reactivates nuclear FOXO transcription factors (which immediately transcribe HER3, IGF1R, and Insulin Receptor) AND shuts off S6K1 (stopping IRS1 degradation) — creating a massive receptor surge that re-ignites PIP3 unless paired with endocrine/CDK4/6 or RTK blockade."
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy:
        "A clean deep ATP keyhole that is easy to plug — EXCEPT healthy liver and muscle cells wear the exact same keyhole, so plugging wild-type PI3Kα triggers a diabetic insulin storm unless you bind a mutant-only side pocket.",
      pocketDetails:
        "Unlike KRAS or β-catenin, PI3Kα has a classic deep ATP-binding cleft in its kinase domain — making isoform-selective orthosteric inhibitors (alpelisib, inavolisib) chemically straightforward. The true structural engineering challenge is MUTANT SELECTIVITY: the ATP pocket of H1047R or E545K p110α is virtually identical to wild-type p110α! Breakthrough cryogenic/X-ray structural dynamics revealed cryptic allosteric pockets adjacent to the activation loop / C-terminal tail (exploited by Relay's pan-mutant RLY-2608 and Scorpion/Lilly's H1047X-selective STX-478/tersolisib) that selectively deform in mutant p110α while sparing WT hepatic PI3Kα and eliminating the insulin-surge boomerang. In parallel, Roche's inavolisib exploits differential conformational stability to trigger selective proteasomal degradation of mutant p110α.",
      defaultStructureKey: "pik3ca_alpelisib",
      additionalStructureKeys: []
    },
    cancers: [
      {
        organId: "breast",
        cancerName: "HR+/HER2- Breast Cancer (Luminal)",
        prevalencePct: 38,
        note: "~35–40% of HR+/HER2- breast cancer (~25% HER2+, ~15% TNBC); primary approved arena for alpelisib, inavolisib, and Phase 3 RLY-2608/STX-478."
      },
      {
        organId: "uterus",
        cancerName: "Endometrial Carcinoma",
        prevalencePct: 40,
        note: "Frequently co-mutated with PTEN loss in endometrioid endometrial cancer."
      },
      {
        organId: "head_neck",
        cancerName: "Head & Neck Squamous Cell Carcinoma (HPV+ Enriched)",
        prevalencePct: 22,
        note: "Strongly enriched in HPV-positive HNSCC (~30–35%, predominantly helical E542K/E545K APOBEC signature)."
      },
      {
        organId: "colon",
        cancerName: "Colorectal Adenocarcinoma",
        prevalencePct: 18,
        note: "Often co-occurs with KRAS mutations; single-agent PI3Kα blockade fails in KRAS-mutant CRC due to parallel MAPK firing."
      },
      {
        organId: "bladder",
        cancerName: "Urothelial Bladder Carcinoma",
        prevalencePct: 22,
        note: "Helical-domain APOBEC-signature mutations enriched in luminal-papillary tumors alongside FGFR3."
      },
      {
        organId: "ovary",
        cancerName: "Ovarian Clear Cell Carcinoma",
        prevalencePct: 40,
        note: "~35–45% of ovarian clear cell carcinoma (often co-mutated with ARID1A)."
      },
      {
        organId: "lung",
        cancerName: "Squamous Non-Small Cell Lung Cancer",
        prevalencePct: 12,
        note: "Both PIK3CA mutation and 3q26 chromosomal amplification are common in lung squamous carcinoma."
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: "pip3_pdk1_akt",
          label: "PIP3 → PDK1 & AKT1/2/3",
          relation: "Direct lipid-product downstream effectors",
          direction: "activates",
          detail:
            "Membrane PIP3 recruits AKT and PDK1 via PH domains, activating AKT via Thr308 (PDK1) and Ser473 (mTORC2) phosphorylation."
        },
        {
          id: "p85_rtk_irs1",
          label: "p85α (PIK3R1) & IRS1 / HER3 / IGF1R",
          relation: "Direct regulatory & upstream docking partners",
          direction: "activates",
          detail:
            "Helical E542K/E545K mutations break p85α autoinhibition while still leveraging IRS1/RTK adaptors."
        },
        {
          id: "pten_brake",
          label: "PTEN Lipid Phosphatase",
          relation: "Direct enzymatic antagonist (PIP3 → PIP2)",
          direction: "inhibits",
          detail:
            "Loss of PTEN is a major acquired resistance mechanism to PI3Kα-selective inhibitors because it shifts signaling dependency onto PI3Kβ."
        }
      ],
      secondDegree: [
        {
          id: "mtorc1_s6k1",
          label: "TSC2 -| Rheb → mTORC1 → S6K1 / 4E-BP1",
          parentIds: ["pip3_pdk1_akt", "pten_brake"],
          direction: "activates",
          detail:
            "Drives cap-dependent mRNA translation and lipid/nucleotide synthesis while imposing S6K1 negative feedback on IRS1."
        },
        {
          id: "foxo_rtk_feedback",
          label: "FOXO3a Suppression & ERα / KMT2D Cross-Talk",
          parentIds: ["pip3_pdk1_akt"],
          direction: "inhibits",
          detail:
            "AKT locks FOXO out of the nucleus; inhibiting PI3Kα immediately sends FOXO back into the nucleus to transcribe HER3, IGF1R, INSR, and ESR1."
        },
        {
          id: "glut4_hepatic",
          label: "Normal Liver/Muscle GLUT4 & Glycogen Axis",
          parentIds: ["pip3_pdk1_akt"],
          direction: "activates",
          detail:
            "Physiological WT PI3Kα signaling clears systemic blood glucose after meals; blocking it triggers acute hyperglycemia."
        }
      ],
      thirdDegree: [
        {
          id: "insulin_surge_boomerang",
          label: "5–20× Hepatic Insulin Surge Reactivating Tumor INSR",
          parentIds: ["glut4_hepatic", "foxo_rtk_feedback"],
          direction: "activates",
          therapeuticHook:
            "Next-generation mutant-selective allosteric inhibitors (RLY-2608, STX-478/tersolisib) spare WT hepatic PI3Kα, slashing Grade 3+ hyperglycemia from ~36% (alpelisib) to low single digits while ketogenic/SGLT2i strategies mitigate first-generation orthosteric insulin surges.",
          detail:
            "Blocking WT PI3Kα causes systemic hyperglycemia → massive pancreatic insulin release → insulin binds tumor INSR and restores PIP3/AKT signaling."
        },
        {
          id: "er_cdk46_triplet",
          label: "ERα Transcriptional Rebound & CDK4/6 Coupling",
          parentIds: ["foxo_rtk_feedback", "mtorc1_s6k1"],
          direction: "activates",
          therapeuticHook:
            "Inavolisib + palbociclib + fulvestrant (INAVO120) hits ER, CDK4/6, and mutant p110α simultaneously up front, delivering a landmark overall survival win in endocrine-resistant PIK3CA-mutant breast cancer.",
          detail:
            "PI3K inhibition lifts AKT-mediated suppression of KMT2D, paradoxically opening chromatin for ERα transcription unless ER is simultaneously degraded."
        },
        {
          id: "pten_pi3kb_escape",
          label: "Acquired PTEN Loss → PI3Kβ Shift",
          parentIds: ["mtorc1_s6k1", "foxo_rtk_feedback"],
          direction: "activates",
          therapeuticHook:
            "Patients progressing on PI3Kα inhibitors frequently acquire biallelic PTEN loss; shifting to downstream AKT blockade (capivasertib) or PI3Kα+β strategies addresses this escape.",
          detail:
            "Once PTEN is deleted, basal PI3Kβ activity sustains PIP3 pools even when PI3Kα is completely inhibited."
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 8,
        strength: "Primary",
        mechanism:
          "Constitutive PI3Kα→AKT→mTORC1 signaling drives intense GLUT1-mediated glucose consumption and lactic acid export, starving infiltrating CD8+ T-cells of glucose and blunting glycolysis-dependent effector function."
      },
      {
        trickId: 7,
        strength: "Secondary",
        mechanism:
          "PI3K/AKT signaling promotes VEGF, CCL2, and CSF1 secretion, recruiting suppressive macrophages and polarizing myeloid cells toward an M2/SPP1+ state."
      },
      {
        trickId: 1,
        strength: "Context-Dependent",
        mechanism:
          "AKT/mTORC1 boosts translation of PD-L1 mRNA and cooperates with STAT3 to sustain immune-checkpoint dampening."
      }
    ],
    biotechBattlefield: [
      {
        modality: "First-Generation Isoform-Selective Orthosteric PI3Kα Inhibitor",
        drugName: "Alpelisib (BYL719 / Piqray)",
        company: "Novartis",
        era: "2014–2026 (1st-Gen Orthosteric)",
        status: "FDA Approved",
        mechanism:
          "Oral ATP-competitive inhibitor selective for p110α over β/γ/δ (~50×), avoiding pan-PI3K neuropsychiatric and δ-driven autoimmune colitis toxicities — but hitting BOTH mutant and wild-type p110α equally.",
        clinicalOutcome:
          "FDA approved (2019) + fulvestrant in PIK3CA-mutant HR+/HER2- breast cancer after Phase 3 SOLAR-1 (NCT02437318, NEJM 2019): mPFS 11.0 vs. 5.7 months (HR 0.65); OS showed numeric 7.9-month trend (39.3 vs 31.4 mo) that missed statistical significance.",
        whySucceededOrFailed:
          "Proved PI3Kα isoform selectivity could win FDA approval, but on-target WT hepatic PI3Kα blockade caused brutal hyperglycemia (~64% any grade, ~37% Grade 3/4), severe rash, and ~25% toxicity discontinuation — limiting real-world uptake.",
        sideEffects:
          "Severe hyperglycemia (37% Grade 3/4; triggers 5–20× insulin surge), rash (including Stevens-Johnson risk, requires antihistamine prophylaxis), diarrhea, stomatitis, and weight loss.",
        refs: ["PMID:31091374", "PMID:30051890", "NCT02437318"]
      },
      {
        modality: "PI3Kα Inhibitor + Mutant-p110α Selective Degrader",
        drugName: "Inavolisib (GDC-0077 / Itovebi)",
        company: "Genentech / Roche",
        era: "2019–2026",
        status: "FDA Approved",
        mechanism:
          "Ultra-potent (>300× α-selective) ATP-competitive PI3Kα inhibitor that uniquely induces selective ubiquitin-proteasome degradation of mutated p110α while exhibiting a wider cellular window over WT p110α than alpelisib.",
        clinicalOutcome:
          "FDA approved (Oct 2024) in 1L endocrine-resistant PIK3CA-mutant HR+/HER2- breast cancer after Phase 3 INAVO120 (NCT04191499, NEJM 2024 & OS NEJM 2025): triplet inavolisib + palbociclib + fulvestrant doubled mPFS (15.0 vs. 7.3 mo, HR 0.43) and delivered a statistically significant overall survival gain (34.0 vs. 27.0 mo, HR 0.67).",
        whySucceededOrFailed:
          "Mutant-biased degradation enabled safe 1L triplet pairing with CDK4/6i + fulvestrant (which alpelisib couldn't tolerate cleanly), yielding the first definitive OS win for a PI3Kα inhibitor — though hyperglycemia (~59% any grade) and stomatitis still require active management.",
        sideEffects:
          "Neutropenia (with palbociclib), hyperglycemia (59% all-grade; ~6% Grade 3/4), stomatitis/mucositis (51%), diarrhea (48%), and mild rash.",
        refs: ["PMID:39476340", "PMID:40454641", "NCT04191499"]
      },
      {
        modality: "Pan-Mutant-Selective Allosteric PI3Kα Inhibitor (Next-Gen)",
        drugName: "RLY-2608 (Zovegalisib)",
        company: "Relay Therapeutics",
        era: "2022–2026 (Mutant-Selective Allosteric)",
        status: "Active Clinical",
        mechanism:
          "First-in-class oral allosteric inhibitor designed via long-timescale molecular dynamics to bind a cryptic pocket adjacent to the kinase domain selectively in mutant PI3Kα (both helical E542K/E545K and kinase H1047R) while sparing wild-type hepatic PI3Kα.",
        clinicalOutcome:
          "Phase 1/2 ReDiscover (NCT05216432; Cancer Discov 2024) showed strong PFS (~9–11+ mo post-CDK4/6i) and confirmed responses + fulvestrant with dramatically reduced metabolic toxicity; now in pivotal Phase 3 ReDiscover-2 vs. capivasertib + fulvestrant (NCT06982521).",
        whySucceededOrFailed:
          "Directly cracked the WT-liver GLUT4/insulin-surge wall: by sparing WT p110α, Grade 3+ hyperglycemia plunged to ~2–3% (vs. ~37% for alpelisib) with minimal severe rash, enabling sustained target coverage and clean combo dosing.",
        sideEffects:
          "Mostly low-grade reversible hyperglycemia (predominantly Grade 1/2), nausea, fatigue, and low-grade creatinine elevation; dramatically lower Grade 3+ hyperglycemia and rash than alpelisib.",
        refs: ["PMID:37916956", "NCT05216432", "NCT06982521"]
      },
      {
        modality: "H1047X Mutant-Selective Allosteric PI3Kα Inhibitor (Next-Gen)",
        drugName: "Tersolisib (STX-478 / LY4064809)",
        company: "Scorpion Therapeutics / Eli Lilly",
        era: "2023–2026 (Mutant-Selective Allosteric)",
        status: "Active Clinical",
        mechanism:
          "Oral CNS-penetrant allosteric inhibitor binding a mutant-selective pocket created by kinase-domain (H1047R/L) mutations (>14× selectivity over WT p110α), completely sparing WT insulin/GLUT4 physiology.",
        clinicalOutcome:
          "Demonstrated high clinical ORR and virtually absent severe hyperglycemia/rash in Phase 1/2 across breast, gynecologic, and HNSCC tumors (triggering Eli Lilly's up-to-$2.5B acquisition of Scorpion in early 2025); now in pivotal Phase 3 (NCT07174336).",
        whySucceededOrFailed:
          "Exquisite structural mutant selectivity + CNS penetration solved the metabolic toxicity wall for H1047X-mutant tumors; trade-off is narrower activity in helical E542K/E545K mutants compared with pan-mutant RLY-2608.",
        sideEffects:
          "Fatigue, mild nausea, and mostly Grade 1 hyperglycemia (minimal Grade 3/4 hyperglycemia or rash).",
        refs: ["PMID:37623743", "NCT07174336"]
      },
      {
        modality: "Early Pan-Class-I PI3K Inhibitor (α/β/γ/δ)",
        drugName: "Buparlisib (BKM120)",
        company: "Novartis",
        era: "2011–2018",
        status: "Failed / Halted",
        mechanism:
          "Oral brain-penetrant pan-Class-I PI3K inhibitor blocking all four isoforms (p110α, β, γ, δ) simultaneously — plus off-target microtubule destabilization.",
        clinicalOutcome:
          "Phase 3 BELLE-2 (NCT01610284, Lancet Oncol 2017) + fulvestrant met modest PFS (6.9 vs. 5.0 mo), but Novartis abandoned filing because of severe CNS neuropsychiatric toxicity and hepatotoxicity.",
        whySucceededOrFailed:
          "Textbook cautionary tale of poor isoform selectivity: hitting all four PI3K isoforms across the blood-brain barrier triggered severe depression, anxiety, suicidal ideation, liver injury, and hyperglycemia — driving the entire field to isoform- and then mutant-selective designs.",
        sideEffects:
          "Severe neuropsychiatric toxicity (depression, anxiety, mood disorders, suicidal ideation), Grade 3/4 ALT/AST hepatotoxicity (~25%), hyperglycemia, and rash.",
        refs: ["PMID:28576675", "NCT01610284"]
      }
    ],
    animationArchetype: "lipid_brake",
    keyReferences: [
      { citation: "Samuels Y et al. High frequency of mutations of the PIK3CA gene in human cancers. Science (2004).", id: "PMID:15016963" },
      { citation: "Hopkins BD et al. Suppression of insulin feedback enhances the efficacy of PI3K inhibitors. Nature (2018).", id: "PMID:30051890" },
      { citation: "André F et al. Alpelisib for PIK3CA-Mutated, HR+ Advanced Breast Cancer (SOLAR-1). N Engl J Med (2019).", id: "PMID:31091374" },
      { citation: "Turner NC et al. Inavolisib-Based Therapy in PIK3CA-Mutated Advanced Breast Cancer (INAVO120). N Engl J Med (2024).", id: "PMID:39476340" },
      { citation: "Jhaveri KL et al. Overall Survival with Inavolisib in PIK3CA-Mutated Advanced Breast Cancer. N Engl J Med (2025).", id: "PMID:40454641" },
      { citation: "Varkaris A et al. Discovery and Clinical Proof-of-Concept of RLY-2608, a First-in-Class Mutant-Selective Allosteric PI3Kα Inhibitor. Cancer Discov (2024).", id: "PMID:37916956" },
      { citation: "Buckbinder L et al. STX-478, a Mutant-Selective, Allosteric PI3Kα Inhibitor Spares Metabolic Dysfunction. Cancer Discov (2023).", id: "PMID:37623743" }
    ]
  },

  // =========================================================================
  // 6. EGFR — FLAGSHIP ULTRA-DEEP
  // =========================================================================
  {
    id: "egfr",
    rank: 6,
    symbol: "EGFR",
    proteinName: "Epidermal growth factor receptor (ERBB1 / HER1)",
    roleType: "gas_pedal",
    roleLabel: "Oncogene (Stuck ERBB Receptor Tyrosine Kinase)",
    familyAndPathwayContext:
      "ERBB receptor tyrosine kinase family (EGFR/ERBB1, HER2/ERBB2, HER3/ERBB3, HER4/ERBB4 — 4 of ~58 human RTKs) · Upstream cell-surface activator feeding MAPK, PI3K/AKT & STAT circuits alongside ~54 other human RTKs",
    subcellularLocation: "Plasma membrane (Type-I transmembrane receptor tyrosine kinase)",
    molecularWeightKda: 134.3,
    oligomerState: "Ligand-induced homodimer or asymmetric heterodimer (with HER2 / HER3)",
    physicalSizeNm: 16.0,
    druggabilityRating: "Heavily Drugged (3-Gen TKIs, EGFR×MET Bispecific, HER3 ADC & TGF-β Trap — Masked TCE Failed!)",
    oneLineHook: "Precision oncology's 25-year chess match: three generations of kinase pills, EGFR×MET bispecifics, and tumor-anchored TGF-β traps — alongside a stark 2026 lesson that healthy skin and gut EGFR still breaks masked T-cell engagers.",
    overview:
      "EGFR (ERBB1) is a flagship cell-surface receptor tyrosine kinase that sits atop both the RAS→RAF→ERK and PI3K→AKT growth cascades. In non-small cell lung cancer (NSCLC — ~15% of Western and ~40–50% of East Asian lung adenocarcinomas, strongly enriched in never-smokers), activating kinase-domain mutations (exon 19 deletions and L858R) lock the intracellular kinase asymmetrically ON, creating dramatic vulnerability to oral TKIs. In colorectal cancer, head and neck squamous carcinoma (HNSCC), and glioblastoma, wild-type EGFR overexpression or extracellular deletion (EGFRvIII) drives growth instead. Over 25 years, EGFR has been the proving ground for virtually every modern oncology modality: 1st-generation reversible TKIs (gefitinib, erlotinib) → resistance via T790M gatekeeper → 3rd-generation mutant-selective covalent osimertinib (targeting Cys797) → resistance via C797S, MET amplification, HER3 bypass, and SCLC lineage transformation → solved by EGFR×MET bispecifics (amivantamab), HER3 bystander ADCs (patritumab deruxtecan), and EGFR-anchored TGF-β traps (Bicara's ficerafusp alfa). Yet because healthy skin keratinocytes and intestinal crypt epithelium express abundant wild-type EGFR, every modality pays an on-target dermatologic/GI tax — culminating in April 2026 when Janux halted its protease-masked EGFR T-cell engager (JANX008) because even a 99%-effective mask could not spare healthy skin and gut from CD3 T-cell killing.",
    normalLifecycle: {
      summary:
        "Wild-type EGFR rests as a tethered monomer on the outer membrane until EGF/TGF-α ligands unfold its extracellular dimerization arm, snapping two intracellular kinase domains into an asymmetric activator/receiver dimer.",
      steps: [
        {
          title: "1. Tethered Inactive Monomer on the Plasma Membrane",
          actor: "EGFR Extracellular Domains I–IV",
          detail:
            "In the absence of ligand, extracellular domains II and IV fold back onto each other in an intramolecular tether, keeping the dimerization arm buried and the intracellular tyrosine kinase locked in an inactive αC-helix-out conformation."
        },
        {
          title: "2. Ligand Binding & Extracellular Unfolding",
          actor: "EGF, TGF-α, Amphiregulin, Epiregulin",
          detail:
            "Ligand binding bridges domains I and III, snapping open the domain II/IV tether and exposing the β-hairpin dimerization arm so two EGFR molecules (or EGFR + HER2/HER3) lock back-to-back."
        },
        {
          title: "3. Asymmetric Intracellular Kinase Activation",
          actor: "Activator Kinase C-Lobe → Receiver Kinase N-Lobe",
          detail:
            "Unlike symmetric kinases, EGFR activates allosterically: the C-lobe of one 'activator' kinase pushes the αC-helix of the partner 'receiver' kinase inward, unlocking ATP catalysis without requiring activation-loop phosphorylation."
        },
        {
          title: "4. C-Terminal Tail Trans-Autophosphorylation & Dual Signaling",
          actor: "SH2/PTB Adaptors (GRB2/SOS1, SHC, PLCγ, PI3K)",
          detail:
            "The activated receiver kinase phosphorylates multiple tyrosines on its partner's cytoplasmic tail (Tyr992, Tyr1068, Tyr1148, Tyr1173), creating docking ports that simultaneously ignite RAS→RAF→MEK→ERK, PI3K→AKT, and STAT3."
        },
        {
          title: "5. CBL Ubiquitylation & Endosomal Downregulation",
          actor: "E3 Ligase c-CBL (Tyr1045) & Lysosomes",
          detail:
            "Phosphorylation at Tyr1045 recruits the E3 ubiquitin ligase c-CBL, tagging EGFR for clathrin-mediated endocytosis and lysosomal degradation to keep normal skin and gut proliferation bounded."
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: "Exon 19 In-Frame Deletions (e.g., delE746–A750)",
          class: "Classical TKI-sensitizing kinase activator",
          freqNote: "~45% of EGFR-mutant NSCLC",
          effect:
            "Shortens the β3–αC loop, pulling the αC-helix permanently inward into the active conformation while paradoxically lowering ATP affinity — creating a huge therapeutic window for TKIs."
        },
        {
          variant: "L858R (Exon 21)",
          class: "Classical TKI-sensitizing activation-loop mutant",
          freqNote: "~40% of EGFR-mutant NSCLC",
          effect:
            "Replaces hydrophobic Leu858 with charged Arg, destabilizing the inactive fold and driving ligand-independent asymmetric dimerization; slightly shorter TKI PFS than exon 19 del."
        },
        {
          variant: "T790M (Exon 20 — Gatekeeper)",
          class: "1st/2nd-gen TKI acquired resistance (~50–60% of cases)",
          freqNote: "Dominant escape from gefitinib/erlotinib/afatinib",
          effect:
            "Bulky Met790 restores high (wild-type-like) ATP affinity and sterically clashes with 1st-gen TKIs — cleanly conquered by 3rd-gen covalent osimertinib."
        },
        {
          variant: "C797S (Exon 20 — Covalent Anchor Loss)",
          class: "3rd-gen osimertinib on-target acquired resistance",
          freqNote: "~10–25% of osimertinib progression",
          effect:
            "Mutates the nucleophilic Cys797 sulfur anchor to serine, abolishing covalent Michael-acceptor bonding by osimertinib (driving 4th-gen non-covalent / allosteric TKIs)."
        },
        {
          variant: "Exon 20 Insertions (e.g., A767_V769dup)",
          class: "Sterically occluded, 1st–3rd gen TKI-resistant",
          freqNote: "~8–10% of EGFR-mutant NSCLC",
          effect:
            "Pushes the αC-helix inward without opening the ATP back pocket, resisting classic TKIs — now treated with amivantamab + chemotherapy (PAPILLON) and dedicated exon 20 TKIs."
        },
        {
          variant: "EGFRvIII (Exons 2–7 Deletion) & WT Amplification",
          class: "Extracellular truncation / high copy number",
          freqNote: "~40–50% of IDH-WT GBM; WT overexpression in HNSCC & CRC",
          effect:
            "Deletes the ligand-binding ectodomain in GBM for constitutive low-level firing; in CRC and HNSCC, intact WT EGFR overexpression drives proliferation and is targeted extracellularly by cetuximab or ficerafusp."
        }
      ],
      summary:
        "Mutant EGFR locks the intracellular kinase constitutively ON to drive lung cancer — and under TKI pressure executes a textbook evolutionary playbook: gatekeeper mutations (T790M → C797S), bypass receptor amplification (MET, HER3), or radical small-cell neuroendocrine transformation.",
      steps: [
        {
          title: "1. Ligand-Independent Asymmetric Kinase Firing",
          actor: "Exon 19 del / L858R EGFR",
          detail:
            "Activating mutations destabilize the auto-inhibited state and lock the αC-helix inward, firing continuous MAPK, PI3K/AKT, and STAT3 survival signals while impairing c-CBL degradation."
        },
        {
          title: "2. Oncogene Addiction & Dramatic TKI Collapse",
          actor: "BIM Accumulation & Rapid Apoptosis",
          detail:
            "Because EGFR-mutant lung tumors depend totally on this single receptor, osimertinib shuts down ERK/AKT within hours, triggering massive BIM accumulation and ~75–80% clinical response rates (including brain metastases)."
        },
        {
          title: "3. Drug-Tolerant Persister (DTP) State via YAP/TEAD & AXL",
          actor: "Quiescent Persister Clones",
          detail:
            "A tiny subpopulation (~1%) survives initial osimertinib by entering a slow-cycling drug-tolerant persister state sustained by YAP1/TEAD, AXL, and HER3 signaling — serving as the evolutionary incubator for genetic resistance."
        },
        {
          title: "4. Three-Way Resistance Split (On-Target, Bypass, Plasticity)",
          actor: "C797S | MET/HER3 Bypass | SCLC Transformation",
          detail:
            "Resistance splits into: (a) on-target C797S blocking osimertinib's covalent bond; (b) bypass RTKs — especially MET amplification (~15–20%) and HER3 dimerization re-igniting PI3K/ERK; or (c) RB1/TP53-enabled neuroendocrine transformation into EGFR-independent SCLC (~5–15%)!"
        },
        {
          title: "5. The Healthy-Tissue Expression Trap (Skin & Gut Ceiling)",
          actor: "WT EGFR on Keratinocytes & GI Crypts",
          detail:
            "Because normal skin basal cells and intestinal crypt epithelium densely express wild-type EGFR, any modality that fails to distinguish mutant from WT EGFR — especially potent cytotoxic immune engagers (JANX008) — triggers severe acneiform rash, paronychia, diarrhea, or fatal epithelial killing."
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy:
        "A two-sided chess board: an accessible intracellular ATP keyhole where covalent mutant-selective pills achieve surgical precision, paired with an abundant extracellular flag that is plastered all over healthy skin and gut.",
      pocketDetails:
        "Intracellularly, EGFR possesses a classic, well-defined ATP-binding kinase cleft flanked by gatekeeper Thr790 and solvent-front Cys797. 1st-gen TKIs (gefitinib, erlotinib) bound reversibly and hit WT EGFR in skin/gut; 3rd-gen osimertinib engineered a pyrimidine core that cleanly fits the bulky T790M gatekeeper AND covalently bonds Cys797, achieving >100× selectivity over WT EGFR! Once C797S destroys that sulfur hook, 4th-gen inhibitors target allosteric pockets outside the ATP cleft (or reversible macrocycles). Extracellularly, EGFR's 16 nm ectodomain is readily accessible to antibodies (cetuximab, amivantamab, ficerafusp), ADCs, and TCEs — but its high wild-type abundance in human skin, gut, and liver makes cytotoxic target hygiene unforgiving: benign signaling blockade (cetuximab, amivantamab) causes manageable rash/paronychia, whereas ultra-potent CD3 T-cell killing (masked TCE JANX008) broke the human safety window.",
      defaultStructureKey: "egfr_osimertinib",
      additionalStructureKeys: []
    },
    cancers: [
      {
        organId: "lung",
        cancerName: "Non-Small Cell Lung Cancer (Adenocarcinoma)",
        prevalencePct: 25,
        note: "~15% in Western and ~40–50% in East Asian NSCLC (never-smoker enriched); exon 19 del & L858R (~85%), exon 20 ins (~10%)."
      },
      {
        organId: "head_neck",
        cancerName: "Head & Neck Squamous Cell Carcinoma (HNSCC)",
        prevalencePct: 85,
        note: "WT EGFR is overexpressed in >80–90% of HNSCC; prime arena for cetuximab and Bicara's ficerafusp alfa (EGFR × TGF-β trap)."
      },
      {
        organId: "colon",
        cancerName: "Colorectal Adenocarcinoma (Left-Sided RAS/BRAF-WT)",
        prevalencePct: 70,
        note: "WT EGFR signaling drives left-sided RAS/BRAF-WT mCRC (cetuximab/panitumumab) and mediates BRAF V600E feedback rescue (BEACON)."
      },
      {
        organId: "brain",
        cancerName: "Glioblastoma (IDH-Wild-Type)",
        prevalencePct: 48,
        note: "EGFR amplification (~45–50%) and EGFRvIII ectodomain deletion (~25%); classical NSCLC TKIs fail due to distinct ectodomain conformation & BBB/heterogeneity."
      },
      {
        organId: "esophagus",
        cancerName: "Esophageal Squamous Cell Carcinoma",
        prevalencePct: 20,
        note: "Frequent EGFR amplification and overexpression."
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: "grb2_sos1_ras",
          label: "GRB2 / SOS1 → KRAS",
          relation: "Direct phosphotyrosine adaptor relay",
          direction: "activates",
          detail:
            "Phospho-Tyr1068 recruits GRB2/SOS1 to load GTP onto KRAS, firing the RAF→MEK→ERK proliferation cascade."
        },
        {
          id: "her3_pi3k",
          label: "HER3 (ERBB3) Heterodimer → PI3Kα",
          relation: "Direct kinase-dead heterodimer partner (6 PI3K docking sites)",
          direction: "activates",
          detail:
            "EGFR lacks strong direct p85 docking motifs, so it trans-phosphorylates HER3 to powerfully activate PI3K→AKT survival."
        },
        {
          id: "met_bypass",
          label: "MET Receptor Cross-Talk",
          relation: "Parallel RTK bypass (amplified in ~15–20% post-osimertinib)",
          direction: "activates",
          detail:
            "MET amplification directly re-phosphorylates HER3 and GAB1 to restore PI3K/AKT and ERK signaling even when EGFR is fully blocked."
        },
        {
          id: "stat3_plcg",
          label: "STAT3 & PLCγ1",
          relation: "Direct survival & transcriptional effectors",
          direction: "activates",
          detail:
            "Drives anti-apoptotic BCL-XL/MCL-1 transcription and calcium/PKC signaling."
        }
      ],
      secondDegree: [
        {
          id: "erk_bim_axis",
          label: "MEK/ERK → BIM Degradation & Proliferation",
          parentIds: ["grb2_sos1_ras"],
          direction: "activates",
          detail:
            "Continuous ERK destroys pro-apoptotic BIM; TKI withdrawal of ERK triggers rapid BIM-mediated tumor cell death."
        },
        {
          id: "akt_survival_hub",
          label: "PI3K → AKT → mTORC1 Survival Hub",
          parentIds: ["her3_pi3k", "met_bypass"],
          direction: "activates",
          detail:
            "Maintains survival during EGFR blockade whenever MET or HER3 bypass activates."
        },
        {
          id: "tgfb_caf_hnscc",
          label: "TGF-β Fibroblast Wall & EMT (HNSCC / Lung)",
          parentIds: ["stat3_plcg", "met_bypass"],
          direction: "activates",
          detail:
            "In EGFR-high HNSCC and TKI-tolerant NSCLC, TGF-β induces CAF collagen fences and EMT resistance."
        }
      ],
      thirdDegree: [
        {
          id: "met_her3_combo_hook",
          label: "MET Amplification & HER3 Bypass Axis",
          parentIds: ["akt_survival_hub", "tgfb_caf_hnscc"],
          direction: "activates",
          therapeuticHook:
            "Solved clinically by two orthogonal modalities: EGFR×MET bispecific amivantamab (+ lazertinib, MARIPOSA OS win) and HER3-targeted bystander ADC patritumab deruxtecan (HERTHENA-Lung01).",
          detail:
            "Simultaneous EGFR + MET blockade prevents the single most common non-genetic escape route in NSCLC."
        },
        {
          id: "sclc_plasticity_hook",
          label: "Neuroendocrine SCLC Lineage Transformation (RB1/TP53 Co-Mutant)",
          parentIds: ["erk_bim_axis", "akt_survival_hub"],
          direction: "activates",
          therapeuticHook:
            "Baseline TP53+RB1 co-mutation in EGFR NSCLC warns of ~5–15% SCLC transformation (which drops EGFR protein completely); requires platinum-etoposide or DLL3 TCE surveillance rather than another EGFR TKI.",
          detail:
            "Tumors shed EGFR protein entirely and adopt ASCL1/NEUROD1 neuroendocrine identity."
        },
        {
          id: "local_tgfb_trap_hook",
          label: "Tumor-Anchored TGF-β Sink (Dissolving Collagen Walls Safely)",
          parentIds: ["tgfb_caf_hnscc"],
          direction: "activates",
          therapeuticHook:
            "Bicara's ficerafusp alfa uses EGFR as a tumor surface anchor to concentrate a TGF-βRII sponge strictly on EGFR+ HNSCC tumors — dissolving CAF collagen walls and boosting Keytruda without systemic bleeding.",
          detail:
            "Systemic TGF-β blockers caused mucosal bleeding and keratoacanthomas; anchoring the trap onto abundant tumor EGFR concentrates efficacy locally."
        },
        {
          id: "skin_gut_tce_wall",
          label: "Wild-Type Epithelial EGFR Expression Ceiling (Skin / Gut)",
          parentIds: ["erk_bim_axis"],
          direction: "activates",
          therapeuticHook:
            "2026 modality-hygiene rule: WT EGFR is tolerated by signaling blockers (TKIs, mAbs, traps) with manageable rash/diarrhea, but lethal for single-masked CD3 T-cell engagers (JANX008 halted Apr 2026).",
          detail:
            "Normal keratinocytes and GI crypt cells express high WT EGFR and active basal proteases that unmask single-masked TCEs."
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 6,
        strength: "Primary",
        mechanism:
          "EGFR-high HNSCC and TKI-resistant NSCLC activate CAF-driven TGF-β collagen barriers that physically exclude CD8+ T-cells — the exact target of Bicara's EGFR × TGF-β trap ficerafusp alfa."
      },
      {
        trickId: 7,
        strength: "Primary",
        mechanism:
          "EGFR-mutant NSCLC is classically 'immune-cold' (low TMB, low CD8+ infiltration, high CD73/adenosine and Treg/myeloid suppression), explaining why PD-1 monotherapy fails in EGFR-mutant lung cancer."
      },
      {
        trickId: 5,
        strength: "Primary",
        mechanism:
          "Under potent osimertinib pressure, 5–15% of EGFR-mutant NSCLC tumors undergo complete lineage plasticity into EGFR-negative small-cell lung cancer (SCLC)."
      },
      {
        trickId: 8,
        strength: "Secondary",
        mechanism:
          "EGFR signaling upregulates CD73 (NT5E), flooding the TME with immunosuppressive adenosine that paralyzes NK and CD8+ T-cells."
      }
    ],
    biotechBattlefield: [
      {
        modality: "3rd-Gen Mutant-Selective Covalent EGFR TKI",
        drugName: "Osimertinib (AZD9291 / Tagrisso)",
        company: "AstraZeneca",
        era: "2015–2026",
        status: "FDA Approved",
        mechanism:
          "Oral CNS-penetrant irreversible covalent inhibitor binding Cys797 with >100× selectivity for sensitizing (exon 19 del, L858R) and T790M-mutant EGFR over wild-type EGFR.",
        clinicalOutcome:
          "Gold-standard backbone across stages: Phase 3 FLAURA (NCT02296125, NEJM 2018) beat 1st-gen TKIs (mPFS 18.9 vs 10.2 mo; mOS 38.6 vs 31.8 mo); FLAURA2 (+ chemo, NEJM 2023) pushed mPFS to 25.5 mo; ADAURA (NEJM 2020) delivered massive adjuvant DFS/OS wins in resected stage IB–IIIA NSCLC.",
        whySucceededOrFailed:
          "Masterpiece of structural selectivity + brain penetration: solved T790M resistance, cleared CNS metastases, and dramatically reduced WT skin/GI toxicity compared with 1st/2nd-gen TKIs (gefitinib/erlotinib/afatinib). Eventual resistance arises via C797S, MET amplification, or SCLC transformation.",
        sideEffects:
          "Mild-to-moderate acneiform rash, dry skin, paronychia, diarrhea, stomatitis, and rare (~3–4%) interstitial lung disease (ILD) or QTc/cardiomyopathy monitoring.",
        refs: ["PMID:29151359", "PMID:37937763", "PMID:32955177", "PMID:25939061", "NCT02296125", "NCT04035486", "NCT02511106"]
      },
      {
        modality: "1st-Generation Reversible EGFR TKIs",
        drugName: "Gefitinib (Iressa) & Erlotinib (Tarceva)",
        company: "AstraZeneca; Genentech / Roche",
        era: "2003–2018",
        status: "FDA Approved",
        mechanism:
          "Oral reversible ATP-competitive quinazoline TKIs inhibiting both mutant and wild-type EGFR.",
        clinicalOutcome:
          "IPASS (NEJM 2009) proved biomarker selection transforms lung cancer (71% ORR in EGFR-mutant vs 1% in EGFR-WT NSCLC), ushering in molecular testing — later supplanted in 1L by osimertinib.",
        whySucceededOrFailed:
          "Launched precision lung oncology, but ~50–60% of patients relapsed within ~10 months via the T790M gatekeeper mutation and CNS relapse, alongside heavier WT skin/diarrhea tox.",
        sideEffects:
          "Prominent acneiform rash (correlates with WT EGFR blockade), diarrhea, dry skin, paronychia, and rare ILD.",
        refs: ["PMID:19692680"]
      },
      {
        modality: "EGFR × MET Bispecific Antibody (Fc-Enhanced)",
        drugName: "Amivantamab (Rybrevant) + Lazertinib / Chemo",
        company: "Johnson & Johnson (Janssen)",
        era: "2021–2026",
        status: "FDA Approved",
        mechanism:
          "Fully human IgG1 bispecific antibody targeting extracellular EGFR and MET simultaneously — blocking ligand binding, driving receptor internalization/degradation, and engaging NK/macrophage FcγRIIIa trogocytosis/ADCC.",
        clinicalOutcome:
          "Multiple FDA approvals: 1L EGFR exon 20 ins + chemo (PAPILLON, NEJM 2023, mPFS 11.4 vs 6.7 mo); 1L classical EGFR-mutant NSCLC + lazertinib (MARIPOSA, NEJM 2024 & OS NEJM 2025: beat osimertinib alone on both PFS [23.7 vs 16.6 mo] and overall survival!); post-osimertinib + chemo (MARIPOSA-2). Subcutaneous formulation dramatically cuts infusion reactions.",
        whySucceededOrFailed:
          "Anticipating and preemptively blocking the #1 bypass receptor (MET) alongside EGFR extracellularly beat osimertinib monotherapy on OS — at the cost of significantly heavier dermatologic, nail, and venous thromboembolism (VTE) burden requiring prophylactic anticoagulation and skin care.",
        sideEffects:
          "Infusion-related reactions (sharply reduced with SC formulation), severe paronychia/acneiform rash, hypoalbuminemia/edema (on-target MET), and venous thromboembolism (VTE with lazertinib, requiring prophylactic anticoagulation).",
        refs: ["PMID:38924756", "PMID:40923797", "PMID:37870976", "PMID:38857463", "NCT04487080", "NCT04538664"]
      },
      {
        modality: "Anti-EGFR Monoclonal Antibody (Extracellular Blockade)",
        drugName: "Cetuximab (Erbitux) & Panitumumab (Vectibix)",
        company: "Eli Lilly / Merck KGaA; Amgen",
        era: "2004–2026",
        status: "FDA Approved",
        mechanism:
          "Chimeric (cetuximab) or fully human (panitumumab) mAbs binding EGFR domain III to block ligand docking and prevent dimerization of wild-type EGFR.",
        clinicalOutcome:
          "Cornerstone FDA-approved therapies in left-sided KRAS/NRAS/BRAF-WT mCRC (CRYSTAL, NEJM 2009), locally advanced/recurrent HNSCC, and as the mandatory EGFR-feedback blocker in BRAF V600E CRC (BEACON / BREAKWATER) and KRAS G12C CRC.",
        whySucceededOrFailed:
          "Durable workhorse whenever tumors rely on wild-type EGFR dimerization — useless if downstream KRAS/NRAS is mutated alone, yet indispensable in combination with KRAS G12C or BRAF V600E inhibitors to slam shut CRC EGFR rebound.",
        sideEffects:
          "Acneiform rash (>80% of patients — classic on-target keratinocyte WT EGFR blockade), hypomagnesemia (renal EGFR blockade), paronychia, diarrhea, and cetuximab hypersensitivity/infusion reactions.",
        refs: ["PMID:19339720", "PMID:31566309"]
      },
      {
        modality: "Bifunctional EGFR × TGF-β Trap Fusion Antibody",
        drugName: "Ficerafusp alfa (BCA101)",
        company: "Bicara Therapeutics",
        era: "2022–2026 (Tumor-Anchored Bifunctional)",
        status: "Active Clinical",
        mechanism:
          "First-in-class bifunctional antibody fusing an anti-EGFR IgG1 (cetuximab backbone) to the extracellular domain of TGF-βRII, anchoring a TGF-β cytokine sponge directly onto EGFR+ tumor cells to dissolve CAF collagen walls locally.",
        clinicalOutcome:
          "Compelling Phase 1/1b efficacy with pembrolizumab in 1L HPV-negative recurrent/metastatic HNSCC (high ORR and deep durable responses); now enrolling pivotal Phase 2/3 FORTIFI-HN01 (NCT06788990) vs. placebo + pembrolizumab.",
        whySucceededOrFailed:
          "Solves the systemic bleeding/keratoacanthoma failure of untargeted anti-TGF-β antibodies (and PD-L1×TGF-β bintrafusp alfa) by exploiting HNSCC's massive EGFR density to concentrate TGF-β sequestration inside the tumor microenvironment.",
        sideEffects:
          "Expected on-target EGFR acneiform rash, dry skin, fatigue, and mild mucocutaneous bleeding (epistaxis/gingival) — far cleaner bleeding profile than systemic TGF-β blockade.",
        refs: ["NCT06788990", "NCT07529873"]
      },
      {
        modality: "HER3-Targeted Cleavable TOP1i Bystander ADC (EGFR-TKI Escape)",
        drugName: "Patritumab deruxtecan (HER3-DXd)",
        company: "Daiichi Sankyo / Merck",
        era: "2020–2026",
        status: "Active Clinical",
        mechanism:
          "Anti-HER3 mAb linked via a tumor-cleavable tetrapeptide linker to topoisomerase-I inhibitor DXd (DAR ~8); attacks the obligate EGFR heterodimer partner HER3 across diverse TKI-resistance mechanisms (C797S, MET, unknown).",
        clinicalOutcome:
          "Phase 2 HERTHENA-Lung01 (NCT04619004, JCO 2023): 29.8% ORR in heavily pretreated post-osimertinib/post-platinum EGFR NSCLC regardless of resistance mechanism. Initial BLA received a 2024 manufacturing CRL; Phase 3 HERTHENA-Lung02 (NCT05338970) met PFS vs. chemo (5.8 vs 5.4 mo), though BLA was later withdrawn in 2025 pending mature OS/strategy reassessment.",
        whySucceededOrFailed:
          "Demonstrated mutation-agnostic rescue across heterogeneous EGFR resistance via HER3 bystander payload delivery, but modest incremental PFS over chemo plus DXd-class ILD and hematologic toxicity tempered registrational momentum.",
        sideEffects:
          "Thrombocytopenia, neutropenia, nausea, fatigue, alopecia, and interstitial lung disease (ILD/pneumonitis ~5%, requiring strict vigilance).",
        refs: ["PMID:37689979", "NCT04619004", "NCT05338970"]
      },
      {
        modality: "Protease-Masked EGFR × CD3 T-Cell Engager (TRACTr)",
        drugName: "JANX008",
        company: "Janux Therapeutics",
        era: "2023–2026",
        status: "Failed / Halted",
        mechanism:
          "Tumor-activated T-cell engager masking both the anti-EGFR and anti-CD3 arms behind protease-cleavable peptide caps plus an albumin-binding half-life extender, designed to unleash potent CD3 T-cell killing only inside protease-rich tumors.",
        clinicalOutcome:
          "Phase 1 (NCT05783622) showed early sporadic antitumor signals in EGFR+ solid tumors, but Janux halted/deprioritized JANX008 in April 2026 due to narrow therapeutic window driven by on-target skin and gastrointestinal toxicities.",
        whySucceededOrFailed:
          "Landmark 2026 physics wall: human skin and gut epithelium express dense wild-type EGFR AND non-zero basal proteases. Even a ~99% mask leaks enough active CD3 T-cell engager on abundant healthy epithelium to trigger unacceptable skin/gut toxicity — driving the field toward cleaner intracellular pMHC targets or double-masked AND-gates.",
        sideEffects:
          "On-target WT EGFR dermatologic/skin toxicity, GI/mucosal inflammation, and cytokine release syndrome (CRS).",
        refs: ["NCT05783622"]
      }
    ],
    animationArchetype: "rtk_dimer",
    keyReferences: [
      { citation: "Soria JC et al. Osimertinib in Untreated EGFR-Mutated Advanced Non-Small-Cell Lung Cancer (FLAURA). N Engl J Med (2018).", id: "PMID:29151359" },
      { citation: "Planchard D et al. Osimertinib with or without Chemotherapy in EGFR-Mutated Advanced NSCLC (FLAURA2). N Engl J Med (2023).", id: "PMID:37937763" },
      { citation: "Cho BC et al. Amivantamab plus Lazertinib in Previously Untreated EGFR-Mutated Advanced NSCLC (MARIPOSA). N Engl J Med (2024).", id: "PMID:38924756" },
      { citation: "Yang JC et al. Overall Survival with Amivantamab-Lazertinib in EGFR-Mutated Advanced NSCLC. N Engl J Med (2025).", id: "PMID:40923797" },
      { citation: "Zhou C et al. Amivantamab plus Chemotherapy in NSCLC with EGFR Exon 20 Insertions (PAPILLON). N Engl J Med (2023).", id: "PMID:37870976" },
      { citation: "Thress KS et al. Acquired EGFR C797S mutation mediates resistance to AZD9291. Nat Med (2015).", id: "PMID:25939061" },
      { citation: "Yu HA et al. HERTHENA-Lung01, a Phase II Trial of Patritumab Deruxtecan (HER3-DXd). J Clin Oncol (2023).", id: "PMID:37689979" },
      { citation: "Bicara Therapeutics Phase 2/3 FORTIFI-HN01 Study of Ficerafusp Alfa (BCA101) in HNSCC.", id: "NCT06788990" }
    ]
  },

  // =========================================================================
  // 7. MYC
  // =========================================================================
  {
    id: "myc",
    rank: 7,
    symbol: "MYC",
    proteinName: "Myc proto-oncogene protein (c-MYC; paralogs MYCN, MYCL)",
    roleType: "gas_pedal",
    roleLabel: "Oncogene (Broad Transcriptional Amplifier)",
    familyAndPathwayContext:
      "MYC bHLH-LZ transcription-factor family (MYC, MYCN, MYCL — 3 of ~1,600 human TFs) · Downstream transcriptional amplifier integrating MAPK, WNT, PI3K/AKT & Notch signals alongside hundreds of lineage-specific TFs",
    subcellularLocation: "Nucleus (chromatin-bound heterodimer with MAX)",
    molecularWeightKda: 48.8,
    oligomerState: "Obligate bHLH-LZ heterodimer with MAX (MYC 48.8 kDa + MAX 18.3 kDa ≈ 67 kDa)",
    physicalSizeNm: 7.5,
    druggabilityRating: "Mostly Undrugged (Intrinsically Disordered PPI; Early Mini-Protein OMO-103)",
    oneLineHook: "A broad downstream transcriptional amplifier (1 of 3 MYC paralogs among ~1,600 human transcription factors) integrating KRAS, WNT, and EGFR signals — an intrinsically disordered heterodimer driving ribosome biogenesis, glutamine metabolism, and CD47/PD-L1 expression.",
    overview:
      "MYC (along with its paralogs MYCN in neuroblastoma/SCLC and MYCL in SCLC — 3 of ~1,600 human transcription factors) is a major downstream transcriptional convergence node across oncology: dysregulated in >50–70% of human cancers through chromosomal translocation (Burkitt lymphoma t(8;14)), focal gene amplification (SCLC, breast, ovarian, HCC), or relentless upstream activation by KRAS/ERK and APC/β-catenin. Unlike narrow lineage transcription factors that toggle a handful of genes, MYC binds active promoters and enhancers genome-wide as a basic helix-loop-helix leucine zipper (bHLH-LZ) heterodimer with MAX, acting as a broad transcriptional amplifier that cranks up RNA Polymerase II pause-release across ribosome biogenesis, nucleotide synthesis, glycolysis, glutaminolysis, and direct immune-checkpoint transcription (CD47 and PD-L1). Yet MYC remains one of the toughest unsolved targets in medicine: as a monomer it is an intrinsically disordered protein (IDP) with zero stable pockets, and even folded onto MAX it forms a sleek, smooth pair of coiled-coil chopsticks. After indirect epigenetic (BET/BRD4) and transcriptional (CDK7/9) inhibitors ran into bone-marrow/GI toxicity walls, the first direct clinical toe-hold arrived with OMO-103 (Omomyc), a cell-penetrating 91-amino-acid dominant-negative mini-protein that cleared Phase 1 safely in 2024.",
    normalLifecycle: {
      summary:
        "In healthy cells, MYC is a tightly rationed, ultra-short-lived (~20–30 min) mitogen pulse that couples growth-factor signals to ribosome production and S-phase entry — while triggering p14ARF → p53 apoptosis if ever over-expressed.",
      steps: [
        {
          title: "1. Mitogen-Gated Transcription & Rapid mRNA Decay",
          actor: "WNT/β-Catenin, ERK, Notch & Short-Lived MYC mRNA",
          detail:
            "MYC transcription fires briefly in response to growth signals, and both MYC mRNA (half-life ~15–30 min) and protein are rapidly cleared once mitogens withdraw."
        },
        {
          title: "2. Obligate Heterodimerization with MAX on E-Box DNA",
          actor: "MYC : MAX bHLH-LZ Heterodimer",
          detail:
            "Unstructured MYC folds ONLY upon pairing with its obligate partner MAX via their leucine zippers, creating a scissors-like basic region that grips canonical E-box DNA sequences (CACGTG) on open chromatin."
        },
        {
          title: "3. P-TEFb (CDK9) Recruitment & RNA Pol II Pause-Release",
          actor: "TRRAP, p300/GCN5, WDR5 & CDK9/Cyclin T1",
          detail:
            "MYC's N-terminal Myc Boxes recruit histone acetyltransferases (TRRAP/GCN5) and P-TEFb (CDK9), which phosphorylates RNA Polymerase II (Ser2) to release paused polymerases and amplify mRNA output across active growth and ribosome genes."
        },
        {
          title: "4. Dual-Phosphorylation Phosphodegron & FBXW7 Destruction",
          actor: "ERK (Ser62) → GSK3β (Thr58) → PIN1 / PP2A → SCFFBXW7",
          detail:
            "Precise sequential phosphorylation governs MYC's 20-minute lifespan: ERK stabilizes MYC at Ser62, then GSK3β phosphorylates Thr58 (once PI3K/AKT drops), triggering PP2A removal of Ser62 and polyubiquitylation by E3 ligase FBXW7."
        },
        {
          title: "5. Built-In Intrinsic Tumor-Suppressor Fail-Safe",
          actor: "MYC → p14ARF -| MDM2 → p53 → BIM / PUMA Apoptosis",
          detail:
            "If a healthy cell accidentally overexpresses MYC, supraphysiological MYC automatically trips the p14ARF alarm and upregulates BIM, forcing the rogue cell to self-destruct — meaning MYC can only drive cancer once apoptosis/p53 is broken."
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: "8q24 Focal Gene Amplification (MYC) / 2p24 (MYCN) / 1p34 (MYCL)",
          class: "Copy-number / ecDNA hyper-amplification",
          freqNote: "~20–30% of SCLC, HGSOC, basal breast, HCC, and high-risk neuroblastoma",
          effect:
            "Extrachromosomal DNA (ecDNA) or tandem amplification floods the nucleus with 10–100× excess MYC/MYCN protein, saturating low-affinity enhancers ('enhancer invasion') and driving explosive proliferation."
        },
        {
          variant: "t(8;14)(q24;q32) IGH–MYC Translocation",
          class: "Super-enhancer hijacking",
          freqNote: "~100% of Burkitt lymphoma; ~10–15% of DLBCL ('double-hit' w/ BCL2)",
          effect:
            "Places intact MYC directly under the constitutively hyper-active immunoglobulin heavy-chain super-enhancer, creating one of the fastest-dividing human tumors (Ki-67 ~100%)."
        },
        {
          variant: "T58A / P57S (Myc Box I Degron Mutations)",
          class: "FBXW7 degradation-escape missense",
          freqNote: "Enriched in Burkitt lymphoma & subsets of solid tumors",
          effect:
            "Abolishes GSK3β phosphorylation at Thr58, blocking FBXW7 ubiquitylation so MYC half-life extends >5-fold while selectively impairing BIM-mediated apoptosis."
        },
        {
          variant: "Upstream Driver Stabilization (KRAS, APC/CTNNB1, FBXW7 Loss)",
          class: "Non-mutated MYC hyper-activation",
          freqNote: "Present in >50% of all solid tumors without MYC mutation",
          effect:
            "Even with a completely wild-type MYC gene, β-catenin hyper-transcribes MYC mRNA, KRAS/ERK stabilizes Ser62, PI3K/AKT blocks GSK3β, and FBXW7 loss blocks degradation."
        }
      ],
      summary:
        "Amplified or stabilized MYC invades low-affinity enhancers across the entire genome, cranking up ribosome biogenesis, mitochondrial glutaminolysis, and direct CD47 + PD-L1 immune-cloak transcription — while relying on MAX, WDR5, and AURKA to survive.",
      steps: [
        {
          title: "1. Nuclear Flood & Genome-Wide Enhancer Invasion",
          actor: "Supraphysiological MYC : MAX",
          detail:
            "When MYC levels climb 10-fold above physiological norms, MYC:MAX spills beyond high-affinity canonical E-boxes to saturate low-affinity enhancers across all actively transcribed genes (Lin et al. Cell 2012), globally amplifying cellular RNA mass."
        },
        {
          title: "2. Ribosome Factory & Biomass Overdrive",
          actor: "RNA Pol I (rRNA), Pol II (Ribosomal Proteins) & Pol III (tRNA)",
          detail:
            "MYC is one of the rare factors coordinating all three eukaryotic RNA polymerases simultaneously, doubling ribosome biogenesis to fuel breakneck protein synthesis and cell division."
        },
        {
          title: "3. Obligate Glutamine Addiction (Mitochondrial Anaplerosis)",
          actor: "SLC1A5 (ASCT2) & GLS1 (Glutaminase) via miR-23a/b Suppression",
          detail:
            "MYC directly transcribes the glutamine transporter SLC1A5 and represses miR-23a/b to massively upregulate mitochondrial glutaminase (GLS1), wiring the TCA cycle so tightly to glutamine that MYC-high cells undergo rapid apoptosis upon glutamine starvation (Wise et al. PNAS 2008)."
        },
        {
          title: "4. Direct Transcriptional Upregulation of CD47 & PD-L1",
          actor: "MYC Bound Directly at CD47 & CD274 (PD-L1) Promoters",
          detail:
            "MYC directly binds the promoters of both the innate 'don't eat me' shield (CD47) and the adaptive T-cell brake (PD-L1) (Casey et al. Science 2016), instantaneously cloaking hyper-proliferating cells from macrophages and CD8+ T-cells."
        },
        {
          title: "5. Co-Factor Scaffolding Dependency (AURKA & WDR5)",
          actor: "Aurora Kinase A (AURKA) & WDR5 Chromatin Anchor",
          detail:
            "MYCN and MYC physically bind Aurora Kinase A in a non-catalytic complex that shields them from FBXW7 ubiquitylation, and rely on WDR5 for chromatin docking — exposing indirect conformational-disruptor vulnerabilities."
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy:
        "Trying to handcuff two smooth strands of cooked spaghetti (intrinsically disordered MYC) that only fold into a slick pair of chopsticks when snapped onto MAX inside the nucleus.",
      pocketDetails:
        "MYC is the archetype of the 'undruggable' transcription factor: its N-terminal transactivation domain (residues 1–354) is intrinsically disordered with no stable 3D structure, and its C-terminal bHLH-LZ region (residues 355–439) only adopts a defined fold upon forming a long, smooth coiled-coil leucine zipper with MAX (as seen in the MYC:MAX:DNA complex). There is NO catalytic cleft, NO cofactor pocket, and NO deep hydrophobic groove for a classical Lipinski small molecule — explaining why dozens of early MYC:MAX small-molecule disruptors showed weak micromolar potency and poor in vivo PK. Modern workarounds attack MYC from four angles: (1) dominant-negative cell-penetrating mini-proteins (OMO-103 / Omomyc) large enough to mimic the entire bHLH-LZ zipper and sequester MYC away from DNA; (2) indirect super-enhancer/transcription blockade (BET/BRD4, CDK7/9 — limited by marrow/GI tox); (3) allosteric AURKA stabilizers (alisertib) that bend AURKA to eject MYCN/MYC toward FBXW7; and (4) next-gen covalent/molecular-glue MYC degraders (e.g., WBC100, MYCi975).",
      defaultStructureKey: "myc_max",
      additionalStructureKeys: []
    },
    cancers: [
      {
        organId: "blood_marrow",
        cancerName: "Burkitt Lymphoma & Double-Hit DLBCL / Multiple Myeloma",
        prevalencePct: 95,
        note: "~100% IGH-MYC translocation in Burkitt lymphoma; ~10–15% high-grade B-cell lymphomas and ~40% of multiple myeloma."
      },
      {
        organId: "lung",
        cancerName: "Small-Cell Lung Cancer (MYC / MYCN / MYCL) & NSCLC",
        prevalencePct: 30,
        note: "MYC family amplification in ~20–30% of SCLC (drives aggressive NEUROD1/YAP1 lineage switching and chemoresistance)."
      },
      {
        organId: "ovary",
        cancerName: "High-Grade Serous Ovarian Cancer",
        prevalencePct: 35,
        note: "8q24 MYC amplification occurs in ~30–40% of HGSOC alongside universal TP53 loss."
      },
      {
        organId: "breast",
        cancerName: "Triple-Negative / Basal-Like Breast Cancer",
        prevalencePct: 35,
        note: "MYC amplification/overexpression is heavily enriched in basal-like TNBC (~35–45%) and endocrine-resistant luminal tumors."
      },
      {
        organId: "liver",
        cancerName: "Hepatocellular Carcinoma (HCC)",
        prevalencePct: 25,
        note: "8q24 gain/amplification in ~20–30% of HCC plus transcriptional induction via CTNNB1."
      },
      {
        organId: "brain",
        cancerName: "Group 3 Medulloblastoma & Neuroblastoma (MYCN)",
        prevalencePct: 25,
        note: "MYC amplification defines ultra-high-risk Group 3 medulloblastoma; MYCN amplification (~20–25%) defines high-risk pediatric neuroblastoma."
      },
      {
        organId: "prostate",
        cancerName: "Castration-Resistant Prostate Cancer (CRPC)",
        prevalencePct: 30,
        note: "8q24 MYC amplification is among the most frequent late-stage CRPC drivers (and MYCN drives neuroendocrine prostate transformation)."
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: "max_heterodimer",
          label: "MAX Obligate bHLH-LZ Partner",
          relation: "Required DNA-binding partner",
          direction: "activates",
          detail:
            "Forms the E-box DNA-binding heterodimer; Omomyc (OMO-103) competes directly with MYC:MAX to form transcriptionally inert dimers."
        },
        {
          id: "ptefb_cdk9_brd4",
          label: "BRD4 / Super-Enhancers & P-TEFb (CDK9 / CDK7)",
          relation: "Direct transcriptional elongation & enhancer partners",
          direction: "activates",
          detail:
            "BRD4 anchors MYC super-enhancers while CDK7/CDK9 release paused RNA Pol II across MYC-amplified loci."
        },
        {
          id: "aurka_fbxw7",
          label: "AURKA Stabilizer vs. FBXW7 Degrader",
          relation: "Post-translational protein-stability switch",
          direction: "activates",
          detail:
            "AURKA binds MYC/MYCN in a kinase-independent conformation that physically blocks FBXW7 ubiquitylation."
        }
      ],
      secondDegree: [
        {
          id: "ribosome_pol123",
          label: "Ribosome Biogenesis (RNA Pol I / II / III)",
          parentIds: ["max_heterodimer", "ptefb_cdk9_brd4"],
          direction: "activates",
          detail:
            "Drives massive rRNA and ribosomal protein expansion, causing nucleolar stress if disrupted."
        },
        {
          id: "glutamine_gls1",
          label: "SLC1A5 / GLS1 Mitochondrial Glutaminolysis",
          parentIds: ["max_heterodimer"],
          direction: "activates",
          detail:
            "Converts glutamine to glutamate → α-ketoglutarate to sustain TCA cycle anaplerosis and glutathione synthesis."
        },
        {
          id: "cd47_pdl1_direct",
          label: "Direct CD47 & PD-L1 Promoter Transcription",
          parentIds: ["max_heterodimer"],
          direction: "activates",
          detail:
            "Simultaneously turns on innate macrophage ('don't eat me') and adaptive T-cell checkpoints on the tumor surface."
        }
      ],
      thirdDegree: [
        {
          id: "glutaminolysis_hook",
          label: "Glutamine & Nucleotide-Synthesis Addiction",
          parentIds: ["glutamine_gls1"],
          direction: "activates",
          therapeuticHook:
            "MYC-high cells display acute metabolic fragility to glutamine-axis disruption (GLS1/DRP-104 glutamine prodrugs) and de novo pyrimidine/purine synthesis blockers (DHODH/IMPDH), though metabolic plasticity via pyruvate carboxylase/macropinocytosis demands combinations.",
          detail:
            "Depleting glutamine pools collapses TCA intermediates and triggers severe ROS-driven apoptosis in MYC-addicted tumors."
        },
        {
          id: "ribosome_pol1_hook",
          label: "RNA Pol I / Ribosome-Stress p53 & G-Quadruplex Vulnerability",
          parentIds: ["ribosome_pol123"],
          direction: "activates",
          therapeuticHook:
            "RNA Pol I inhibitors (CX-5461 / pidnarulex) and translation-initiation (eIF4A) inhibitors exploit MYC's extreme ribosome dependence while triggering DNA G-quadruplex breaks.",
          detail:
            "Hyper-active rDNA transcription creates acute replication-transcription conflicts and vulnerability to Pol I blockade."
        },
        {
          id: "dual_immune_cloak_hook",
          label: "MYC-Driven CD47 + PD-L1 Dual Immune Cloak",
          parentIds: ["cd47_pdl1_direct"],
          direction: "activates",
          therapeuticHook:
            "Shutting down MYC (e.g., via OMO-103 or MYCi975) simultaneously collapses BOTH CD47 and PD-L1 and restores interferon/chemokine recruitment — providing strong rationale for MYC-inhibitor + anti-PD-1 combinations.",
          detail:
            "Explains why MYC-amplified tumors (like SCLC-N and Burkitt-like tumors) stay profoundly immune-cold despite high proliferation."
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 9,
        strength: "Primary",
        mechanism:
          "MYC binds directly to the CD47 promoter to upregulate the 'don't eat me' signal, shielding tumor cells from macrophage phagocytosis (Casey et al. Science 2016)."
      },
      {
        trickId: 1,
        strength: "Primary",
        mechanism:
          "MYC simultaneously binds the CD274 (PD-L1) promoter, directly elevating surface PD-L1 to brake CD8+ killer T-cells."
      },
      {
        trickId: 8,
        strength: "Primary",
        mechanism:
          "MYC orchestrates aggressive Warburg glycolysis (LDHA, GLUT1) and glutamine depletion, creating an acidic, nutrient-stripped TME that metabolically exhausts T-cells."
      },
      {
        trickId: 7,
        strength: "Secondary",
        mechanism:
          "MYC cooperates with KRAS to induce CCL9 and IL-23, recruiting immunosuppressive macrophages while expelling T-cells, B-cells, and NK cells."
      }
    ],
    biotechBattlefield: [
      {
        modality: "Cell-Penetrating Dominant-Negative Mini-Protein (bHLH-LZ)",
        drugName: "OMO-103 (Omomyc)",
        company: "Peptomyc S.L.",
        era: "2021–2026 (Direct Mini-Protein PPI)",
        status: "Active Clinical",
        mechanism:
          "91-amino-acid recombinant mini-protein carrying four mutations in MYC's leucine zipper; enters nuclei directly, homodimerizes or heterodimerizes with MYC and MAX, and displaces active MYC:MAX off E-box DNA globally.",
        clinicalOutcome:
          "First-in-human Phase 1 (NCT04808362, Garralda et al. Nat Med 2024, n=22): remarkably clean safety profile, verified on-target MYC transcriptional shutdown in patient biopsies, and durable disease stabilization (8/19 evaluable SD; 1 pancreatic patient with minor tumor shrinkage). Now advancing in Phase 1b PDAC (+ gemcitabine/nab-paclitaxel, NCT06059001) and Phase 2 osteosarcoma (NCT06650514).",
        whySucceededOrFailed:
          "Shattered two decades of dogma that blocking MYC directly would destroy healthy proliferating gut and bone marrow — proving reversible, partial MYC dampening via a mini-protein is safely tolerated in humans. Key open question is single-agent potency vs. chemo/IO combination efficacy.",
        sideEffects:
          "Surprisingly mild: predominantly Grade 1 infusion-related reactions (chills, fever, rash), mild fatigue, and minimal hematologic or intestinal toxicity.",
        refs: ["PMID:38321218", "PMID:39972241", "NCT04808362", "NCT06059001", "NCT06650514"]
      },
      {
        modality: "Epigenetic BET / BRD4 Bromodomain Inhibitors",
        drugName: "Birabresib (OTX015), Molibresib (GSK525762) & Pelabresib",
        company: "Oncoethix / Merck; GSK; MorphoSys / Novartis",
        era: "2012–2025",
        status: "Failed / Halted",
        mechanism:
          "Oral small molecules displacing BRD4 from acetylated lysines on MYC super-enhancers to indirectly crash MYC mRNA transcription.",
        clinicalOutcome:
          "Birabresib (NCT01713582 / NCT02259114, Lancet Haematol 2016) and molibresib showed only transient MYC drops and low single-agent ORRs (~5–15%) in AML/NUT carcinoma/solid tumors before solid-tumor development was halted; pelabresib continues primarily in myelofibrosis (non-MYC cytokine/NF-κB driven).",
        whySucceededOrFailed:
          "BRD4 controls hundreds of essential housekeeping genes across healthy bone marrow and gut epithelium; dose-limiting thrombocytopenia and GI toxicity hit long before sustained MYC extinction could be achieved in solid tumors.",
        sideEffects:
          "Severe dose-limiting thrombocytopenia (class hallmark), diarrhea, nausea, dysgeusia, fatigue, and hyperbilirubinemia.",
        refs: ["PMID:27063977", "NCT01713582", "NCT02259114"]
      },
      {
        modality: "Transcriptional Kinase Inhibitors (CDK7 & CDK9)",
        drugName: "SY-5609 (CDK7i) & Enitociclib (VIP152, CDK9i)",
        company: "Syros Pharmaceuticals; Vincerx Pharma",
        era: "2018–2025",
        status: "Failed / Halted",
        mechanism:
          "Inhibits CDK7 or CDK9 (P-TEFb) phosphorylation of RNA Pol II to rapidly deplete ultra-short-lived mRNAs such as MYC and MCL1.",
        clinicalOutcome:
          "SY-5609 (NCT04247126) showed limited single-agent activity in solid tumors and was discontinued by Syros in 2023; enitociclib (NCT02635672) produced anecdotal complete remissions in double-hit MYC+BCL2 lymphoma via intermittent IV dosing but faced narrow windows and development pauses.",
        whySucceededOrFailed:
          "Global inhibition of RNA Pol II elongation hits fast-turnover transcripts in healthy marrow, gut, and liver, restricting continuous dosing needed to eradicate MYC-amplified solid tumors.",
        sideEffects:
          "Neutropenia, thrombocytopenia, nausea/diarrhea, fatigue, and transient liver enzyme elevations.",
        refs: ["NCT04247126", "NCT02635672"]
      },
      {
        modality: "Allosteric AURKA Conformation-Disrupting Inhibitor",
        drugName: "Alisertib (MLN8237)",
        company: "Takeda / Puma Biotechnology",
        era: "2012–2026",
        status: "Active Clinical",
        mechanism:
          "Binds Aurora Kinase A in an allosteric conformation that physically breaks the AURKA–MYCN/MYC complex (Gustafson et al. Cancer Cell 2014), exposing MYCN/MYC to FBXW7-mediated proteasomal degradation.",
        clinicalOutcome:
          "Failed unselected Phase 3 PTCL, but showed intriguing biomarker-enriched PFS/ORR signals in MYC-high / RB1-null SCLC (+ paclitaxel) and HR+ breast cancer; continues in biomarker-selected Phase 2 trials.",
        whySucceededOrFailed:
          "Clever indirect stabilization-disruptor biology, yet catalytic inhibition of AURKA simultaneously disrupts healthy mitotic spindles in bone marrow, causing dose-limiting neutropenia.",
        sideEffects:
          "Grade 3/4 neutropenia, stomatitis/mucositis, alopecia, fatigue, and somnolence.",
        refs: ["PMID:25175806", "PMID:33509943"]
      },
      {
        modality: "Direct Small-Molecule MYC Degraders / Molecular Glues",
        drugName: "WBC100 (Oral MYC Glue Degrader) & MYCi975 (Preclinical)",
        company: "Hangzhou Weben Pharma; Academic (Abdulkadir Lab)",
        era: "2019–2026",
        status: "Preclinical / Early",
        mechanism:
          "MYCi975 binds MYC directly to disrupt MYC:MAX and enhance Thr58 phosphorylation/degradation (boosting anti-PD-1 in mice, Cancer Cell 2019); WBC100 is an oral small-molecule glue recruiting CHIP E3 ligase to degrade c-MYC.",
        clinicalOutcome:
          "MYCi975 remains a benchmark preclinical tool. WBC100 terminated an initial solid-tumor study (NCT05100251) and is recruiting a Phase 1 AML trial (NCT07014449); direct small-molecule MYC degradation remains an early, unvalidated clinical frontier.",
        whySucceededOrFailed:
          "Because MYC is intrinsically disordered, achieving clean selectivity and nanomolar binding without off-target toxicity remains one of medicinal chemistry's hardest open problems.",
        sideEffects:
          "Early clinical safety still being characterized; key theoretical liabilities include off-target E3-substrate degradation and hematologic suppression.",
        refs: ["PMID:31679823", "NCT05100251", "NCT07014449"]
      }
    ],
    animationArchetype: "tf_amplifier",
    keyReferences: [
      { citation: "Lin CY et al. Transcriptional amplification in tumor cells with elevated c-Myc. Cell (2012).", id: "PMID:23021215" },
      { citation: "Garralda E et al. MYC targeting by OMO-103 in solid tumors: a phase 1 trial. Nat Med (2024).", id: "PMID:38321218" },
      { citation: "Whitfield JR & Soucek L. MYC in cancer: from undruggable target to clinical trials. Nat Rev Drug Discov (2025).", id: "PMID:39972241" },
      { citation: "Casey SC et al. MYC regulates the antitumor immune response through CD47 and PD-L1. Science (2016).", id: "PMID:26966191" },
      { citation: "Wise DR et al. Myc regulates a transcriptional program that stimulates mitochondrial glutaminolysis. PNAS (2008).", id: "PMID:19033189" },
      { citation: "Gustafson WC et al. Drugging MYCN through an allosteric transition in Aurora kinase A. Cancer Cell (2014).", id: "PMID:25175806" },
      { citation: "Han H et al. Small-Molecule MYC Inhibitors Suppress Tumor Growth and Enhance Immunotherapy. Cancer Cell (2019).", id: "PMID:31679823" }
    ]
  },

  // =========================================================================
  // 8. BRAF
  // =========================================================================
  {
    id: "braf",
    rank: 8,
    symbol: "BRAF",
    proteinName: "Serine/threonine-protein kinase B-raf",
    roleType: "gas_pedal",
    roleLabel: "Oncogene (MAPK Kinase — Monomer vs. Dimer Switch)",
    familyAndPathwayContext:
      "RAF serine/threonine kinase family (ARAF, BRAF, CRAF/RAF1 — 3 of ~518 human protein kinases) · MAPK (RAS–RAF–MEK–ERK) relay node running in parallel with PI3K/AKT, WNT, Hippo & JAK/STAT pathways",
    subcellularLocation: "Cytoplasm (resting autoinhibited monomer) / Plasma membrane (active RAS-bound RAF dimer)",
    molecularWeightKda: 84.4,
    oligomerState: "Physiologically obligate homodimer/heterodimer (BRAF:CRAF); Class I V600E signals as a rogue monomer!",
    physicalSizeNm: 9.5,
    druggabilityRating: "Drugged (Class I V600E Monomers + Combos; Type-II Dimer & Paradox Breakers Live!)",
    oneLineHook: "The kinase that taught oncology dimer physics the hard way: 1st-gen pills shrank V600E melanomas in days — yet paradoxically sparked secondary skin cancers via RAF dimer transactivation and failed in colon cancer until paired with anti-EGFR.",
    overview:
      "BRAF is one of three RAF serine/threonine kinases (ARAF, BRAF, CRAF) sitting immediately downstream of RAS in the MAPK (RAS→RAF→MEK→ERK) pathway, mutated in ~50% of cutaneous melanomas, ~45% of papillary thyroid cancers, ~10% of colorectal cancers, and ~60–70% of pediatric pilocytic astrocytomas (via KIAA1549–BRAF fusions). Crucially, BRAF mutations split into three mechanistically distinct classes (Yao et al.): Class I (V600E/K) signals as a RAS-independent active MONOMER; Class II (K601E, L597Q, fusions) signals as a RAS-independent constitutive DIMER; and Class III (D594G, G466V) is kinase-dead yet hyper-activates CRAF in a RAS-dependent dimer! First-generation ATP-competitive BRAF inhibitors (vemurafenib, dabrafenib, encorafenib) delivered dramatic remissions in V600E melanoma — while exposing two legendary systems-biology surprises: (1) in RAS-wild-type/RAS-mutant normal keratinocytes, binding ONE monomer inside a BRAF:CRAF dimer allosterically transactivates the unbound partner, paradoxically triggering rapid cutaneous squamous cell carcinomas/keratoacanthomas; and (2) in BRAF V600E colorectal cancer, blocking BRAF alone unleashes massive EGFR feedback rebound, causing ~5% monotherapy ORR until vertical blockade with cetuximab (BEACON / BREAKWATER) cracked CRC. Today, vertical BRAF+MEK combos, tissue-agnostic approvals, Type-II pan-RAF dimer inhibitors (tovorafenib), and paradox breakers (plixorafenib) have conquered both monomers and dimers.",
    normalLifecycle: {
      summary:
        "Wild-type BRAF requires RAS·GTP-driven membrane recruitment and side-to-side dimerization (BRAF:CRAF or BRAF:BRAF) to unlock its kinase domain and phosphorylate MEK1/2.",
      steps: [
        {
          title: "1. Autoinhibited Cytosolic Monomer (14-3-3 Cradle)",
          actor: "WT BRAF + 14-3-3 Dimer + MEK1",
          detail:
            "In quiescent cells, phosphorylated Ser365 and Ser729 anchor a 14-3-3 dimer across BRAF, folding its N-terminal RAS-binding and cysteine-rich domains over the kinase cleft to keep it locked OFF."
        },
        {
          title: "2. RAS·GTP Recruitment & SHOC2/PP1C Dephosphorylation",
          actor: "KRAS/NRAS·GTP & SHOC2–MRAS–PP1C Complex",
          detail:
            "Active RAS·GTP pulls BRAF to the plasma membrane, where the SHOC2–MRAS–PP1C phosphatase removes the inhibitory Ser365 phosphate, releasing the autoinhibited cradle."
        },
        {
          title: "3. Obligate Side-to-Side RAF Dimerization",
          actor: "BRAF : CRAF (or BRAF : BRAF) + 14-3-3 Bridge",
          detail:
            "Two RAF kinase domains lock back-to-back via their αC-helix dimer interface (bridged at Ser729 by 14-3-3). Dimerization allosterically pushes the αC-helix IN and aligns the regulatory hydrophobic spine, activating catalysis."
        },
        {
          title: "4. MEK1/2 → ERK1/2 Phosphorylation Cascade",
          actor: "MEK1/2 → ERK1/2",
          detail:
            "Active RAF dimers phosphorylate MEK1/2 (Ser218/222), which exclusively phosphorylate ERK1/2 — driving proliferation, migration, and survival."
        },
        {
          title: "5. ERK Negative-Feedback Shutdown",
          actor: "ERK → BRAF/CRAF/SOS1/EGFR Feedback Phosphorylation & DUSP/SPRY",
          detail:
            "Active ERK directly phosphorylates BRAF, CRAF, and SOS1 to break RAF dimers and shut off upstream RTK→RAS flux, while transcribing DUSP phosphatases and SPRY/MIG6 brakes."
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: "V600E / V600K (Class I — Monomer)",
          class: "RAS-independent constitutive monomer (~80–90% of BRAF mutations)",
          freqNote: "~50% melanoma, ~45% papillary thyroid, ~10% CRC, ~100% hairy cell leukemia",
          effect:
            "Negatively charged Glu600 mimics activation-loop phosphorylation, locking BRAF constitutively ON (~500× WT activity) as a standalone MONOMER without needing RAS or dimerization — uniquely sensitive to vemurafenib/dabrafenib/encorafenib."
        },
        {
          variant: "K601E / L597Q / G469A & KIAA1549–BRAF Fusions (Class II — Dimer)",
          class: "RAS-independent constitutive dimers",
          freqNote: "~60–70% pediatric pilocytic astrocytoma (fusions); ~1–2% NSCLC/melanoma",
          effect:
            "Signals as obligate RAF homodimers independent of RAS; completely RESISTANT to Class-I monomer inhibitors (negative allostery prevents filling the second protomer) — conquered by Type-II dimer inhibitor tovorafenib and paradox breaker plixorafenib."
        },
        {
          variant: "D594G / G466V / N581S (Class III — Kinase-Dead Amplifier)",
          class: "RAS-dependent heterodimer super-scaffold",
          freqNote: "~1–2% CRC, NSCLC, melanoma (often co-mutated with RAS/NF1/RTK)",
          effect:
            "Impaired or dead kinase activity, yet binds RAS·GTP much more tightly than WT BRAF and allosterically hyper-activates wild-type CRAF in a dimer — requires upstream RTK/RAS/SHP2 or pan-RAF dimer blockade (Yao et al. Nature 2017)."
        },
        {
          variant: "p61 BRAF(V600E) Splice Variants (Exons 4–8 Deletion)",
          class: "Acquired resistance to vemurafenib/dabrafenib",
          freqNote: "~15–20% of BRAF-inhibitor-resistant melanomas",
          effect:
            "Deletes the RAS-binding domain so mutant BRAF V600E forcibly dimerizes even in low-RAS cells, restoring negative allostery and blocking 1st-gen monomer inhibitors."
        }
      ],
      summary:
        "BRAF V600E fires relentlessly as a rogue monomer while silencing upstream RAS via ERK feedback — yet lineage context (high EGFR in colon vs. low EGFR in melanoma) and dimer-switching resistance govern whether single-agent BRAF pills cure or fail.",
      steps: [
        {
          title: "1. Monomeric V600E Firing & Upstream RAS Suppression",
          actor: "BRAF V600E Monomer → High ERK → Silent RAS",
          detail:
            "Because BRAF V600E fires as a monomer, high ERK output powerfully suppresses upstream RTKs and RAS·GTP. In this low-RAS state, RAF exists primarily as monomers — creating a clean window for monomer-selective drugs (vemurafenib, dabrafenib, encorafenib)."
        },
        {
          title: "2. Paradoxical RAF Dimer Transactivation in Healthy Skin",
          actor: "1st-Gen BRAF Inhibitor + WT/HRAS-Mutant Keratinocyte BRAF:CRAF Dimer",
          detail:
            "In sun-damaged normal skin keratinocytes harboring latent HRAS mutations (high RAS·GTP), 1st-gen αC-out inhibitors bind ONE protomer of a BRAF:CRAF dimer, locking it in an activator shape that allosterically hyper-activates the drug-free CRAF partner (Poulikakos et al. Nature 2010) — erupting into keratoacanthomas and cutaneous SCCs within weeks!"
        },
        {
          title: "3. Tissue-Specific Escape: The Colon Cancer EGFR Feedback Trap",
          actor: "BRAF V600E CRC → Vemurafenib → ERK Drops → EGFR Surges → CRAF Dimers",
          detail:
            "Unlike melanocytes (which express almost zero EGFR), colonic epithelial cells pack abundant EGFR on their surface. Blocking BRAF V600E in CRC drops ERK, instantly releasing negative feedback on EGFR → RAS·GTP → CRAF dimers (which ignore vemurafenib!) — collapsing vemurafenib monotherapy ORR from ~50% in melanoma to ~5% in CRC (Prahallad et al. Nature 2012)!"
        },
        {
          title: "4. Acquired Resistance via Dimerization & MAPK Reactivation",
          actor: "NRAS Mutation, p61 BRAF Splice Dimer, BRAF Amplification, MAP2K1",
          detail:
            "Even under dual BRAF+MEK blockade, tumors eventually escape by raising RAS·GTP (NRAS Q61K, NF1 loss, RTK upregulation) or expressing p61 BRAF splice variants that force dimerization and defeat monomer-only inhibitors."
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy:
        "A two-seat tandem bicycle: Class-I inhibitors shift the kinase αC-helix OUT, which locks a solo rider (V600E monomer) cold — but on a two-seat dimer, pushing one rider's seat out mechanically kicks the partner rider into overdrive!",
      pocketDetails:
        "BRAF's catalytic cleft is highly druggable, but its conformation-coupled dimer physics dictates clinical behavior. Type-I½ (αC-helix-out, DFG-in) inhibitors — vemurafenib, dabrafenib, encorafenib — push the αC-helix outward, which tightly inhibits monomeric BRAF V600E but induces negative allostery against binding the second protomer of a RAF dimer while transactivating the unbound partner (causing paradoxical ERK activation in RAS-high cells and secondary skin SCCs). Two distinct structural classes solved RAF dimers: (1) Type-II (αC-helix-in, DFG-out) pan-RAF dimer inhibitors (tovorafenib / DAY101, naporafenib) bind BOTH protomers equally without negative allostery, conquering Class II BRAF fusions and dimers (trade-off: hitting WT RAF causes hair depigmentation/rash/fatigue); (2) 'Paradox breakers' (plixorafenib / PLX8394) incorporate a sulfonamide tail that wedges specifically into the dimerization interface to physically split BRAF dimers apart without activating CRAF!",
      defaultStructureKey: "braf_vemurafenib",
      additionalStructureKeys: []
    },
    cancers: [
      {
        organId: "skin",
        cancerName: "Cutaneous Melanoma",
        prevalencePct: 50,
        note: "~45–50% BRAF V600E/K; landmark success of vertical BRAF + MEK inhibition (COMBI-d/v, coBRIM, COLUMBUS)."
      },
      {
        organId: "thyroid",
        cancerName: "Papillary & Anaplastic Thyroid Carcinoma",
        prevalencePct: 45,
        note: "~45% of papillary thyroid cancer and ~30–40% of anaplastic thyroid cancer (dabrafenib + trametinib FDA approved in ATC)."
      },
      {
        organId: "colon",
        cancerName: "Colorectal Adenocarcinoma (Right-Sided BRAF V600E)",
        prevalencePct: 10,
        note: "~8–12% of mCRC; notorious EGFR feedback trap solved by encorafenib + cetuximab (+ mFOLFOX6 in 1L BREAKWATER)."
      },
      {
        organId: "brain",
        cancerName: "Pediatric Low-Grade Glioma (KIAA1549–BRAF Fusions & V600E)",
        prevalencePct: 55,
        note: "~60–70% of pilocytic astrocytomas carry Class II BRAF fusions (conquered by FDA-approved tovorafenib); ~15% carry V600E."
      },
      {
        organId: "lung",
        cancerName: "Non-Small Cell Lung Cancer (Adenocarcinoma)",
        prevalencePct: 4,
        note: "~2% Class I V600E (FDA approved dabrafenib+trametinib / encorafenib+binimetinib) + ~2% Class II/III non-V600."
      },
      {
        organId: "blood_marrow",
        cancerName: "Hairy Cell Leukemia & Erdheim-Chester Disease",
        prevalencePct: 95,
        note: ">95% of classic hairy cell leukemia and ~55% of Erdheim-Chester histiocytosis harbor BRAF V600E (exquisite sensitivity)."
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: "mek1_mek2",
          label: "MEK1 / MEK2 Dual-Specificity Kinases",
          relation: "Canonical catalytic substrates in the MAPK relay",
          direction: "activates",
          detail:
            "BRAF phosphorylates MEK1/2 directly; pairing BRAF + MEK inhibitors vertically suppresses both tumor ERK and paradoxical skin-keratinocyte ERK."
        },
        {
          id: "craf_dimer_partner",
          label: "CRAF (RAF1) Dimer Partner",
          relation: "Heterodimer transactivation partner",
          direction: "activates",
          detail:
            "Transactivated by Type-I½ BRAF inhibitors whenever RAS·GTP is elevated (normal skin, Class III mutants, or EGFR-rebounding CRC)."
        },
        {
          id: "egfr_crc_feedback",
          label: "EGFR Feedback Axis (Colon / Thyroid)",
          relation: "Rapid negative-feedback bypass upon BRAF blockade",
          direction: "activates",
          detail:
            "Dropping ERK removes CDC25C/MIG6/DUSP brakes on abundant colonic EGFR, re-igniting RAS → CRAF dimers within hours."
        }
      ],
      secondDegree: [
        {
          id: "erk_dusp_spry",
          label: "ERK1/2 → CCND1, MYC, BIM Suppression & DUSP/SPRY",
          parentIds: ["mek1_mek2", "craf_dimer_partner", "egfr_crc_feedback"],
          direction: "activates",
          detail:
            "Drives G1/S cell cycle, suppresses BIM/BMF apoptosis, and suppresses upstream RTKs via DUSP/SPRY feedback loops."
        },
        {
          id: "paradoxical_skin_scc",
          label: "Paradoxical Keratinocyte ERK Hyper-Activation",
          parentIds: ["craf_dimer_partner"],
          direction: "activates",
          detail:
            "Produces rapid cutaneous squamous cell carcinomas and keratoacanthomas (~15–20% on vemurafenib monotherapy — slashed to ~1–3% when MEK inhibitor is added!)."
        },
        {
          id: "mitf_melanoma_plasticity",
          label: "MITF / AXL Phenotype Switching (Melanoma)",
          parentIds: ["mek1_mek2"],
          direction: "activates",
          detail:
            "BRAF inhibition shifts melanoma cells between proliferative MITF-high and drug-tolerant neural-crest/AXL-high dedifferentiated states."
        }
      ],
      thirdDegree: [
        {
          id: "vertical_mapk_combo",
          label: "Vertical BRAF + MEK (+ EGFR in CRC) Pathway Lock",
          parentIds: ["erk_dusp_spry", "paradoxical_skin_scc"],
          direction: "inhibits",
          therapeuticHook:
            "One of the rare cases in oncology where adding a second drug (MEK inhibitor) BOTH boosts efficacy AND REDUCES toxicity (slashing paradoxical skin SCCs by >80%!). In CRC, substituting anti-EGFR (cetuximab) blocks the lineage-specific EGFR rebound.",
          detail:
            "Demonstrates why understanding tissue-specific feedback wiring is essential to combination design."
        },
        {
          id: "dimer_breaker_hook",
          label: "RAF Dimerization & Class II/III Fusion Vulnerability",
          parentIds: ["paradoxical_skin_scc", "erk_dusp_spry"],
          direction: "activates",
          therapeuticHook:
            "Type-II pan-RAF inhibitors (tovorafenib FDA approved 2024 for pediatric LGG fusions) and dimer-disrupting paradox breakers (plixorafenib) unlock Class II dimers, fusions, and p61 splice resistance.",
          detail:
            "Eliminates the negative-allostery ceiling that trapped 1st-gen monomer pills."
        },
        {
          id: "antigen_upreg_io_hook",
          label: "Melanoma Differentiation Antigen & MHC-I Restoration",
          parentIds: ["mitf_melanoma_plasticity", "erk_dusp_spry"],
          direction: "activates",
          therapeuticHook:
            "BRAF/MEK inhibition acutely upregulates melanoma antigens (MART-1, gp100), MHC-I, and CD8+ T-cell infiltration while slashing VEGF/IL-8 — though clinical sequencing favors 1L IO (DREAMseq) before BRAF/MEK for durable survival in melanoma.",
          detail:
            "Constitutive BRAF→ERK drives VEGF, IL-6, IL-10, and MHC-I internalization, suppressing T-cell visibility."
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 7,
        strength: "Primary",
        mechanism:
          "BRAF V600E drives IL-1α/β, IL-6, IL-8, CCL2, and VEGF secretion, recruiting immunosuppressive MDSCs, Tregs, and pro-angiogenic macrophages while polarizing CAFs."
      },
      {
        trickId: 3,
        strength: "Secondary",
        mechanism:
          "Hyperactive BRAF→ERK signaling promotes rapid clathrin-mediated internalization of MHC-I molecules and suppresses melanocyte differentiation antigen expression, reducing CD8+ recognition."
      },
      {
        trickId: 5,
        strength: "Secondary",
        mechanism:
          "Under BRAF/MEK therapy, melanoma clones undergo MITF-high → AXL-high/NGFR+ neural-crest dedifferentiation, shedding lineage antigens and resisting both targeted therapy and T-cells."
      }
    ],
    biotechBattlefield: [
      {
        modality: "1st-Gen Type-I½ BRAF V600E Monomer Inhibitor",
        drugName: "Vemurafenib (Zelboraf)",
        company: "Plexxikon / Roche",
        era: "2011–2026",
        status: "FDA Approved",
        mechanism:
          "First-in-class oral αC-out ATP-competitive inhibitor selective for monomeric BRAF V600E; binds RAF dimers with negative allostery, paradoxically transactivating wild-type CRAF in RAS-active keratinocytes.",
        clinicalOutcome:
          "FDA approved (2011) after Phase 3 BRIM-3 (NCT01006980, NEJM 2011): 48% ORR vs. 5% dacarbazine and dramatic early survival win — later combined with MEK inhibitor cobimetinib (coBRIM, NEJM 2014) and largely succeeded by dabrafenib/encorafenib combos.",
        whySucceededOrFailed:
          "Proved scaffold-based kinase drug discovery could deliver Lazarus-like responses in metastatic melanoma within 2 weeks, while exposing paradoxical RAF dimer activation (keratoacanthomas/cSCC) and rapid ~6-month monotherapy resistance.",
        sideEffects:
          "Paradoxical cutaneous squamous cell carcinoma / keratoacanthoma (~18–20% monotherapy!), severe UVA photosensitivity, arthralgia, rash, fatigue, and QTc prolongation.",
        refs: ["PMID:21639808", "PMID:20179705", "PMID:25265494", "NCT01006980", "NCT01689519"]
      },
      {
        modality: "Vertical BRAF + MEK Combination Blockade (Tissue-Agnostic)",
        drugName: "Dabrafenib + Trametinib & Encorafenib + Binimetinib",
        company: "Novartis; Pfizer (Array BioPharma)",
        era: "2014–2026",
        status: "FDA Approved",
        mechanism:
          "Pairs a potent BRAF V600E monomer inhibitor (encorafenib has an ultra-long >30 h target residence half-life) with an allosteric MEK1/2 inhibitor, blocking ERK both inside the tumor AND inside paradoxical RAF-dimer-activated healthy skin.",
        clinicalOutcome:
          "Phase 3 COMBI-d/v (Lancet 2015) and COLUMBUS (Lancet Oncol 2018; mPFS 14.9 mo, mOS 33.6 mo) established BRAF+MEK as gold-standard targeted therapy in melanoma (~70% ORR, ~34% 5-year OS); dabrafenib + trametinib earned landmark tissue-agnostic FDA approval (2022, ROAR NCT02034110) across ALL BRAF V600E solid tumors (except CRC!) plus NSCLC and anaplastic thyroid cancer.",
        whySucceededOrFailed:
          "Textbook vertical synergy: MEK blockade simultaneously delays MAPK resistance AND slashes paradoxical cutaneous SCC rates from ~18–20% down to ~1–3%!",
        sideEffects:
          "Dabrafenib+trametinib: hallmark recurrent pyrexia/chills (~50%), fatigue, nausea, rare cardiomyopathy/ocular serous retinopathy. Encorafenib+binimetinib: markedly lower pyrexia (~18%), mild nausea, fatigue, CK elevation, and reversible serous retinopathy.",
        refs: ["PMID:26037941", "PMID:30219628", "NCT01584648", "NCT01909453", "NCT02034110"]
      },
      {
        modality: "Lineage-Specific BRAF + Anti-EGFR (+ Chemo) Combination (CRC)",
        drugName: "Encorafenib + Cetuximab (+ mFOLFOX6)",
        company: "Pfizer / Eli Lilly / Merck KGaA",
        era: "2019–2026",
        status: "FDA Approved",
        mechanism:
          "Combines BRAF V600E blockade with anti-EGFR mAb cetuximab specifically to slam shut the colonic EGFR → RAS → CRAF dimer feedback loop that otherwise renders BRAF V600E CRC refractory to monotherapy.",
        clinicalOutcome:
          "Phase 3 BEACON CRC (NCT02928224, NEJM 2019) doubled survival in previously treated BRAF V600E mCRC (mOS 9.3 vs 5.9 mo, ORR 20% vs 2%), earning FDA approval. Phase 3 BREAKWATER (NCT04607421, NEJM 2025) moved encorafenib + cetuximab + mFOLFOX6 into 1L BRAF V600E mCRC, smashing ORR to ~61% vs 40% chemo and significantly extending PFS and OS!",
        whySucceededOrFailed:
          "Direct translational triumph of systems-biology feedback mapping (Prahallad et al. Nature 2012): fixing a 5% monotherapy failure into a 61% 1L regimen purely by co-blocking the tissue-specific feedback receptor.",
        sideEffects:
          "Anti-EGFR acneiform rash, nausea, diarrhea, fatigue, melanocytic nevi, and chemotherapy-associated neutropenia/neuropathy in BREAKWATER.",
        refs: ["PMID:22281684", "PMID:31566309", "PMID:40444708", "NCT02928224", "NCT04607421"]
      },
      {
        modality: "Type-II Pan-RAF Dimer Inhibitor (CNS-Penetrant)",
        drugName: "Tovorafenib (DAY101 / Ojemda)",
        company: "Day One Biopharmaceuticals",
        era: "2021–2026 (Type-II Pan-RAF Dimer)",
        status: "FDA Approved",
        mechanism:
          "Oral CNS-penetrant Type-II (αC-in, DFG-out) pan-RAF kinase inhibitor that binds BOTH protomers of RAF dimers without negative allostery or paradoxical ERK activation — conquering Class II KIAA1549–BRAF fusions as well as V600E.",
        clinicalOutcome:
          "FDA approved (April 2024) for relapsed/refractory pediatric low-grade glioma (pLGG) harboring BRAF fusions/rearrangements or V600 mutations after Phase 2 FIREFLY-1 (NCT04775485, Nat Med 2024): ~51–67% ORR (RANO-HGG / RAPNO) with durable shrinkage and convenient once-weekly oral dosing.",
        whySucceededOrFailed:
          "Cracked Class II BRAF fusions where 1st-gen vemurafenib/dabrafenib actually ACCELERATED tumor growth via paradoxical dimer activation! Weekly dosing keeps WT RAF toxicities manageable in children.",
        sideEffects:
          "Hair color changes/depigmentation (~76%, classic on-target WT RAF melanocyte effect), rash, fatigue, CPK elevation, anemia, and monitored pediatric growth-velocity slowing.",
        refs: ["PMID:37978284", "NCT04775485"]
      },
      {
        modality: "Paradox-Breaker BRAF Dimer Disruptor & Pan-RAF Combos",
        drugName: "Plixorafenib (PLX8394 / FORE8394) & Naporafenib (LXH254)",
        company: "Fore Biotherapeutics (Plexxikon); Erasca (Novartis)",
        era: "2019–2026 (Paradox-Breaker / Pan-RAF)",
        status: "Active Clinical",
        mechanism:
          "Plixorafenib is an oral 'paradox breaker' that specifically disrupts BRAF homodimers and BRAF:CRAF heterodimers (inhibiting Class I V600E, Class II dimers/fusions, and p61 splice variants) without transactivating CRAF; naporafenib is a Type-II pan-RAF inhibitor paired with trametinib in NRAS-mutant melanoma.",
        clinicalOutcome:
          "Plixorafenib demonstrated confirmed durable responses across BRAF-fusion, V600E, and Class II non-V600 tumors (including gliomas) with ZERO paradoxical cutaneous SCCs (Nat Med 2019; Phase 2 NCT05503797 ongoing with cobicistat PK booster). Naporafenib + trametinib showed ~30–47% ORR in NRAS-mutant melanoma (JCO 2023) and entered pivotal Phase 3.",
        whySucceededOrFailed:
          "Mechanistically eliminates paradoxical RAF activation cleanly; plixorafenib's main clinical trade-off is high CYP3A4 metabolism requiring cobicistat boosting and occasional Grade 3 ALT/bilirubin elevations, while pan-RAF naporafenib requires MEK pairing to manage rash.",
        sideEffects:
          "Plixorafenib: reversible AST/ALT and bilirubin elevations, fatigue, nausea (zero paradoxical cSCC!). Naporafenib+trametinib: prominent acneiform/maculopapular rash (requires prophylaxis), CPK elevation, diarrhea.",
        refs: ["PMID:30559419", "PMID:36947734", "NCT05503797", "NCT02012231"]
      }
    ],
    animationArchetype: "raf_dimer",
    keyReferences: [
      { citation: "Chapman PB et al. Improved survival with vemurafenib in melanoma with BRAF V600E mutation (BRIM-3). N Engl J Med (2011).", id: "PMID:21639808" },
      { citation: "Poulikakos PI et al. RAF inhibitors transactivate RAF dimers and ERK signalling in cells with wild-type BRAF. Nature (2010).", id: "PMID:20179705" },
      { citation: "Prahallad A et al. Unresponsiveness of colon cancer to BRAF(V600E) inhibition through feedback activation of EGFR. Nature (2012).", id: "PMID:22281684" },
      { citation: "Yao Z et al. Tumours with class 3 BRAF mutants are sensitive to the inhibition of activated RAS. Nature (2017).", id: "PMID:28783719" },
      { citation: "Kopetz S et al. Encorafenib, Binimetinib, and Cetuximab in BRAF V600E-Mutated Colorectal Cancer (BEACON). N Engl J Med (2019).", id: "PMID:31566309" },
      { citation: "Elez E et al. Encorafenib, Cetuximab, and mFOLFOX6 in BRAF-Mutated Colorectal Cancer (BREAKWATER). N Engl J Med (2025).", id: "PMID:40444708" },
      { citation: "Kilburn LB et al. The type II RAF inhibitor tovorafenib in relapsed/refractory pediatric low-grade glioma (FIREFLY-1). Nat Med (2024).", id: "PMID:37978284" },
      { citation: "Yao Z et al. RAF inhibitor PLX8394 selectively disrupts BRAF dimers and RAS-independent BRAF-mutant-driven tumors. Nat Med (2019).", id: "PMID:30559419" }
    ]
  }
];
