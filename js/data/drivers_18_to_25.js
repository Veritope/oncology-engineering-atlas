// Oncology Engineering Atlas — Drivers 18 to 25 (Deep Verified Textbook Data)
// Disjoint owner: drivers-batch-3
// Covers: keap1_nfe2l2 (18), esr1 (19), ar (20), bcr_abl (21),
//         nf2_yap_tead (22), kit_pdgfra (23), idh1_2 (24), ntrk (25)

export const DRIVERS_18_TO_25 = [
  // =========================================================================
  // 18. KEAP1 / NFE2L2 (NRF2)
  // =========================================================================
  {
    id: "keap1_nfe2l2",
    rank: 18,
    symbol: "KEAP1/NFE2L2",
    proteinName: "KEAP1 E3 Ligase Adaptor & NRF2 (NFE2L2) Redox Transcription Factor",
    roleType: "brake",
    roleLabel: "Missing Brake → Constitutive Redox Shield (KEAP1 Loss / NFE2L2 Gain)",
    familyAndPathwayContext:
      "KEAP1 (1 of ~600 human E3 ubiquitin-ligase substrate adaptors; CUL3-RING complex) & NRF2/NFE2L2 (CNC-bZIP TF family with NRF1/NRF3, among ~1,600 human TFs) · Oxidative-stress defense hub running alongside FOXO, NF-κB & DNA-repair circuits",
    subcellularLocation: "Cytoplasm (KEAP1–CUL3–RBX1) → Nucleus (NRF2–sMAF on DNA AREs)",
    molecularWeightKda: "69.7 (KEAP1) / 67.8 (NRF2)",
    oligomerState: "KEAP1 homodimer bound to CUL3–RBX1; NRF2 forms DNA-binding heterodimer with sMAF (MAFG/F/K)",
    physicalSizeNm: "9.5 (KEAP1–CUL3 complex) / 6.2 (NRF2–sMAF–DNA)",
    druggabilityRating: "Very Hard (Indirect / Emerging Allosteric Glues)",
    oneLineHook: "Ripping off the KEAP1 ubiquitin brake permanently locks on the NRF2 antioxidant bunker—shielding tumors from chemo, radiation, and immunotherapy while creating sneaky 3rd-degree glutamine and mTOR dependencies.",
    overview:
      "Every healthy cell faces constant oxidative stress from oxygen metabolism and environmental toxins. KEAP1 (Kelch-like ECH-associated protein 1, one of ~600 human E3 ubiquitin-ligase substrate adaptors) serves as a primary molecular redox sensor and CUL3 adaptor: under quiet conditions, a KEAP1 homodimer grabs the principal antioxidant transcription factor NRF2 (encoded by NFE2L2) by two docking peptides—a high-affinity ETGE hinge and a low-affinity DLG latch—and feeds it to the CUL3–RBX1 ubiquitin ligase for immediate proteasomal destruction (half-life ~15–20 minutes). When reactive oxygen species (ROS) or electrophiles oxidize reactive cysteines on KEAP1 (especially Cys151, Cys273, and Cys288), the latch pops open, NRF2 escapes into the nucleus, and switches on hundreds of cytoprotective genes (glutathione synthesis via GCLC/GCLM, cystine uptake via SLC7A11/xCT, thioredoxin reductase TXNRD1, quinone detoxifier NQO1, and NADPH-generating pentose phosphate enzymes). Cancers hijack this emergency survival bunker permanently—either by mutating/deleting the KEAP1 brake (~15–20% of lung adenocarcinomas, often co-mutated with STK11 and KRAS) or by mutating NFE2L2's ETGE/DLG degron motifs (~15–25% of lung squamous cell carcinomas and esophageal/head-and-neck squamous cancers). The clinical result is brutal pan-resistance to platinum chemotherapy, radiotherapy, and PD-1/PD-L1 checkpoint inhibitors—yet hyper-active NRF2 also imposes steep metabolic tolls (massive glutamate export via SLC7A11, NR0B1/mTOR reliance, and NQO1 enzyme overload) that drug engineers are now exploiting.",
    normalLifecycle: {
      summary: "In healthy cells, KEAP1 acts as a rapid-response redox sensor that keeps NRF2 constitutively destroyed at baseline and releases it only during transient oxidative threats.",
      steps: [
        {
          title: "1. Two-Site Hinge-and-Latch Capture",
          actor: "KEAP1 Homodimer + NRF2 (Neh2 Domain)",
          detail: "Two Kelch β-propeller domains of a KEAP1 homodimer grip a single NRF2 molecule at its high-affinity ETGE motif (the 'hinge', Kd ~5 nM) and its weaker DLG motif (the 'latch', Kd ~1 μM), precisely positioning seven intervening lysine residues for ubiquitylation."
        },
        {
          title: "2. Continuous Proteasomal Turnover",
          actor: "KEAP1–CUL3–RBX1 E3 Ligase → 26S Proteasome",
          detail: "The KEAP1 BTB domain recruits CUL3–RBX1, which stamps K48-linked polyubiquitin chains onto NRF2. Basal NRF2 is destroyed within ~20 minutes, keeping antioxidant genes off during calm homeostasis."
        },
        {
          title: "3. Electrophile / ROS Cysteine Sensing",
          actor: "KEAP1 Cys151 / Cys273 / Cys288",
          detail: "When oxidative stress or electrophiles strike, reactive thiol sensors on KEAP1's BTB and IVR domains are covalently modified. This distorts KEAP1 geometry, unlatching the low-affinity DLG motif so ubiquitylation stalls while NRF2 remains bound—saturating KEAP1."
        },
        {
          title: "4. Transient Nuclear Antioxidant Pulse",
          actor: "Newly Synthesized NRF2 + sMAF → ARE Enhancers",
          detail: "Freshly translated NRF2 bypasses saturated KEAP1, enters the nucleus, heterodimerizes with small MAF proteins (MAFG/MAFF/MAFK) on Antioxidant Response Elements (AREs), and induces temporary glutathione, NADPH, and detoxification defense until ROS subsides."
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: "NFE2L2 ETGE motif (E79Q/K, T80K/P, G81V, E82D)",
          class: "Degron Escape (Gain-of-Function)",
          freqNote: "~50–55% of NFE2L2 mutations; enriched in lung squamous (LUSC), HNSCC, esophageal SCC",
          effect: "Destroys the high-affinity electrostatic hairpin required to dock into the KEAP1 Kelch β-propeller, rendering NRF2 permanently invisible to KEAP1–CUL3 ubiquitylation."
        },
        {
          variant: "NFE2L2 DLG motif (D29H/N, L30F/P, G31A/R, R34G/Q)",
          class: "Latch Escape (Gain-of-Function)",
          freqNote: "~40–45% of NFE2L2 mutations; mutually exclusive with ETGE and KEAP1 mutations",
          effect: "Breaks the weak-affinity DLG latch; NRF2 still clings to KEAP1 at ETGE (even sequestering KEAP1 away from wild-type substrates) but cannot be aligned for K48 ubiquitylation."
        },
        {
          variant: "KEAP1 Kelch β-propeller & BTB/IVR LoF (R320Q, G333C, R470C, truncations + 19p13.2 LOH)",
          class: "Tumor Suppressor Loss-of-Function",
          freqNote: "~15–20% of lung adenocarcinoma (LUAD); frequently co-mutated with KRAS and STK11",
          effect: "Abolishes NRF2 binding or CUL3 recruitment, permanently flooding the nucleus with wild-type NRF2. Certain 'super-binder' KEAP1 missense mutants (e.g., R320Q, R470C) counterintuitively bind NRF2 tighter yet fail to hand it to CUL3."
        }
      ],
      summary: "Loss of KEAP1 or degron mutations in NFE2L2 lock NRF2 permanently in the nucleus, rewiring central carbon metabolism, building an impenetrable glutathione/thioredoxin shield, and excluding T-cell killing.",
      steps: [
        {
          title: "1. Permanent Degron Escape",
          actor: "Mutant KEAP1 or Mutant NRF2 (DLG/ETGE)",
          detail: "Either KEAP1 is lost/broken or NRF2's exon 2 docking motifs are mutated. K48 polyubiquitylation halts permanently and NRF2 protein accumulates 10–50× above normal levels."
        },
        {
          title: "2. Antioxidant Bunker Construction",
          actor: "Constitutive NRF2–sMAF Transcriptome",
          detail: "Hyper-active NRF2 blasts transcription of SLC7A11 (xCT cystine importer), GCLC/GCLM (glutathione synthesis), TXNRD1, NQO1, and multidrug efflux pumps (ABCC1/2), neutralizing platinum drugs, ROS-generating radiotherapy, and ferroptosis."
        },
        {
          title: "3. Pentose Phosphate & Glutamate-Export Rewiring",
          actor: "G6PD / PGD + SLC7A11 Antiporter",
          detail: "To feed massive glutathione production, SLC7A11 imports 1 cystine for every 1 intracellular glutamate exported. Simultaneously, NRF2 shunts glucose into the pentose phosphate pathway for NADPH—draining TCA-cycle glutamate and creating an acquired reliance on glutaminase (GLS1) and mTORC1/2."
        },
        {
          title: "4. Immune-Cold Exclusion (Especially With STK11 Loss)",
          actor: "NRF2-Driven TME Remodeling + Low STING / Myeloid Skewing",
          detail: "In LUAD, KEAP1 loss frequently co-occurs with STK11 and KRAS mutations, correlating with poor CD8+ T-cell infiltration, suppressed interferon signaling, and dismal clinical responses to PD-1/PD-L1 checkpoint monotherapy despite high tumor mutational burden (TMB)."
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy: "Trying to drug a loose, intrinsically disordered ribbon (NRF2) floating in the nucleus after its six-bladed propeller trap (KEAP1) has already been smashed.",
      pocketDetails: "Direct NRF2 inhibition has historically failed because NRF2 is an intrinsically disordered basic-leucine zipper (bZIP) transcription factor lacking a deep, rigid small-molecule binding pocket. Conversely, when KEAP1 itself is deleted or truncated, there is no E3 ligase left to reactivate. The two emerging structural cracks are: (1) covalent allosteric molecular glues (such as Vividion's VVD-130037) that modify a nucleophilic cysteine on intact KEAP1 to super-charge CUL3-dependent NRF2 degradation in NFE2L2/non-null settings, and (2) drugging downstream enzymatic vulnerabilities unique to NRF2-hyperactive cells—such as the cysteine-reactive pocket on the transcriptional regulator NR0B1, dual mTORC1/2 kinase pockets, or NQO1's flavin active site for prodrug bioactivation.",
      defaultStructureKey: "keap1_nrf2",
      additionalStructureKeys: []
    },
    cancers: [
      {
        organId: "lung",
        cancerName: "Non-Small Cell Lung Cancer (LUAD & LUSC)",
        prevalencePct: 22,
        note: "KEAP1 LoF dominates lung adenocarcinoma (~15–20%, strongly co-mutated with KRAS/STK11); NFE2L2 ETGE/DLG mutations dominate squamous NSCLC (~15–25%). Strongest biomarker of chemo/RT/IO resistance."
      },
      {
        organId: "esophagus",
        cancerName: "Esophageal Squamous Cell Carcinoma (ESCC)",
        prevalencePct: 18,
        note: "High rate of NFE2L2 exon 2 mutations driving primary resistance to definitive chemoradiation."
      },
      {
        organId: "head_neck",
        cancerName: "Head & Neck Squamous Cell Carcinoma (HNSCC)",
        prevalencePct: 14,
        note: "Predominantly HPV-negative, tobacco-associated HNSCC harboring NFE2L2 hotspots or KEAP1/CUL3 loss; confers radiation resistance."
      },
      {
        organId: "liver",
        cancerName: "Hepatocellular Carcinoma (HCC)",
        prevalencePct: 9,
        note: "KEAP1/NFE2L2 alterations occur alongside CTNNB1 and TERT promoter mutations, protecting hepatocytes from oxidative and sorafenib/lenvatinib stress."
      },
      {
        organId: "bladder",
        cancerName: "Urothelial Bladder Carcinoma",
        prevalencePct: 8,
        note: "NFE2L2 gain-of-function mutations associate with cisplatin resistance and elevated antioxidant buffering."
      },
      {
        organId: "uterus",
        cancerName: "Endometrial & Cervical Squamous Carcinomas",
        prevalencePct: 6,
        note: "Enriched in squamous cervical tumors and subsets of endometrial carcinomas."
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: "keap1_cul3",
          label: "KEAP1–CUL3–RBX1 Ligase",
          relation: "E3 ubiquitin ligase complex inactivated by KEAP1 loss or bypassed by NFE2L2 ETGE/DLG mutations",
          direction: "down",
          detail: "Loss of functional two-site hinge-and-latch capture completely stops K48 polyubiquitylation of NRF2."
        },
        {
          id: "nrf2_smaf",
          label: "NRF2–sMAF Heterodimer",
          relation: "Constitutively active transcription factor complex on nuclear ARE enhancers",
          direction: "up",
          detail: "Nuclear NRF2 pairs with MAFG/MAFF/MAFK to drive >200 antioxidant, metabolic, and drug-efflux genes."
        },
        {
          id: "slc7a11_xct",
          label: "SLC7A11 (xCT Antiporter)",
          relation: "Direct NRF2 transcriptional target importing cystine while exporting glutamate (1:1)",
          direction: "up",
          detail: "Supplies rate-limiting cysteine for glutathione synthesis, conferring ferroptosis resistance at the cost of severe intracellular glutamate drainage."
        },
        {
          id: "nqo1_txnr",
          label: "NQO1 / GCLC / TXNRD1",
          relation: "Direct NRF2 antioxidant & phase-II detoxification enzymes",
          direction: "up",
          detail: "Massive intracellular glutathione and NAD(P)H-dependent quinone reduction neutralize platinum adducts and radiation-induced free radicals."
        }
      ],
      secondDegree: [
        {
          id: "gsh_ferroptosis",
          label: "Glutathione & Ferroptosis Shield",
          parentIds: ["slc7a11_xct", "nqo1_txnr"],
          direction: "up",
          detail: "Elevated GSH fuels GPX4 to quench lipid peroxides, shielding cells from chemotherapy, radiation, and T-cell-induced ferroptosis."
        },
        {
          id: "glutamate_drain",
          label: "Intracellular Glutamate Depletion",
          parentIds: ["slc7a11_xct"],
          direction: "down",
          detail: "Continuous 1:1 glutamate export via xCT forces tumor cells to rely on exogenous glutamine conversion (GLS1) to replenish TCA-cycle α-ketoglutarate."
        },
        {
          id: "rragd_mtor",
          label: "RRAGD → mTORC1/2 Hyperactivation",
          parentIds: ["nrf2_smaf"],
          direction: "up",
          detail: "NRF2 transcriptionally upregulates RagD (RRAGD) and anabolic flux, driving sustained S6K/mTORC1/2 signaling in squamous NSCLC."
        },
        {
          id: "nr0b1_complex",
          label: "NR0B1 (DAX1) Protein Complex",
          parentIds: ["nrf2_smaf"],
          direction: "up",
          detail: "Chemical proteomics revealed that NRF2-driven NSCLC specifically upregulates and depends on the atypical nuclear receptor NR0B1 to maintain its transcriptional program."
        }
      ],
      thirdDegree: [
        {
          id: "gls1_hook",
          label: "Glutaminase (GLS1) Metabolic Liability",
          parentIds: ["glutamate_drain"],
          direction: "up",
          therapeuticHook: "Glutaminase inhibition (CB-839 / telaglenastat) worked cleanly in mouse models—but failed in Phase 2 KEAPSAKE due to in vivo metabolic plasticity and compensatory glutamine/anaplerotic pathways.",
          detail: "Classic cautionary tale of cancer metabolism: blocking a single anaplerotic enzyme (GLS1) in vivo allows tumors to bypass via amidotransferases, pyruvate carboxylase, and macropinocytosis."
        },
        {
          id: "mtor_hook",
          label: "Dual mTORC1/2 & NR0B1 Dependency",
          parentIds: ["rragd_mtor", "nr0b1_complex"],
          direction: "up",
          therapeuticHook: "Dual mTORC1/2 inhibition (sapanisertib achieved 25% ORR / 8.9 mo mPFS in NFE2L2-mutant LUSC) and covalent cysteine-reactive ligands targeting NR0B1 Cys274.",
          detail: "Unlike rapalogs (which only inhibit mTORC1), dual mTORC1/2 kinase inhibitors block both S6K and AKT Ser473 feedback, exposing anabolic vulnerability in NFE2L2-mutant squamous tumors."
        },
        {
          id: "nqo1_prodrug_hook",
          label: "NQO1 Futile-Cycle Prodrug Trap",
          parentIds: ["nqo1_txnr"],
          direction: "up",
          therapeuticHook: "NQO1-bioactivated quinone prodrugs (e.g., β-lapachone analogue ARQ 761) turn the tumor's own NQO1 armor into an explosive superoxide/NAD+-depletion suicide loop—pending better RBC-sparing delivery.",
          detail: "Because NRF2-mutant tumors express 10–50× normal NQO1, quinone substrates undergo futile two-electron reduction cycling that generates lethal ROS, hyper-activates PARP1, and crashes ATP."
        },
        {
          id: "cold_tme_hook",
          label: "STK11/KEAP1 Immune-Cold Bypass",
          parentIds: ["gsh_ferroptosis", "nrf2_smaf"],
          direction: "down",
          therapeuticHook: "Engineered α/β-biased IL-2 cytokines (Synthekine STK-012) and chemo-IO/CTLA-4 combinations bypass PD-1 monotherapy resistance by directly expanding CD25+ tumor-reactive CD8+ T cells.",
          detail: "KEAP1/STK11 co-mutant NSCLC exhibits severe primary resistance to PD-1 alone; orthogonal T-cell-priming backbones (e.g., STK-012 + pembrolizumab + chemo) are cracking this cold niche."
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 7,
        strength: "Primary",
        mechanism: "KEAP1-mutant NSCLC (especially co-mutated with STK11) skews the tumor microenvironment toward immune-excluded, neutrophil- and suppressive myeloid-rich (MDSC/TAM) infiltrates with depleted dendritic cells and scarce CD8+ effector T cells."
      },
      {
        trickId: 8,
        strength: "Primary",
        mechanism: "Constitutive NRF2-driven SLC7A11 activity devours local cystine/glutamine and dumps extracellular glutamate, metabolically starving tumor-infiltrating T cells while rendering tumor cells impervious to T-cell-induced ROS and ferroptosis."
      },
      {
        trickId: 1,
        strength: "Moderate",
        mechanism: "Even when KEAP1/NFE2L2-mutant tumors display high PD-L1 or high smoking-induced TMB, intrinsic NRF2 redox buffering and myeloid exclusion cause high primary resistance to anti-PD-1/PD-L1 monotherapy."
      }
    ],
    biotechBattlefield: [
      {
        modality: "Small-Molecule Metabolic Inhibitor (GLS1)",
        drugName: "Telaglenastat (CB-839)",
        company: "Calithera Biosciences",
        era: "2018–2021 (Phase 2 KEAPSAKE)",
        status: "Failed / Halted",
        mechanism: "Allosteric oral inhibitor of mitochondrial glutaminase (GLS1), designed to starve KEAP1/NRF2-mutant tumors drained of glutamate by SLC7A11 cystine/glutamate antiport.",
        clinicalOutcome: "Randomized Phase 2 KEAPSAKE trial (NCT04265534) adding telaglenastat to pembrolizumab + chemotherapy in 1L KEAP1/NRF2-mutant nonsquamous NSCLC was terminated at interim futility analysis in November 2021 for lack of PFS benefit.",
        whySucceededOrFailed: "Textbook metabolic plasticity failure: while KEAP1-loss cells look exquisitely glutamine-addicted in rigid 2D culture and mouse xenografts (Romero et al., Nat Med 2017), intact human tumors in vivo bypassed isolated GLS1 blockade via alternative glutamine amidotransferases, pyruvate carboxylase anaplerosis, and nutrient scavenging from the stroma.",
        sideEffects: "Generally well tolerated in clinic (fatigue, nausea, mild transaminase elevations, photophobia)—efficacy failure, not toxicity, killed the program.",
        refs: ["NCT04265534", "PMID:28967920", "PMID:33000412"]
      },
      {
        modality: "Small-Molecule Dual mTORC1/2 Kinase Inhibitor",
        drugName: "Sapanisertib (TAK-228 / MLN0128)",
        company: "Takeda / Calithera / NCI",
        era: "2015–2023 (Phase 2)",
        status: "Failed / Halted",
        mechanism: "ATP-competitive dual mTORC1/mTORC2 inhibitor targeting NRF2-driven RRAGD/S6K anabolic signaling and AKT feedback activation.",
        clinicalOutcome: "In NCI Phase 2 (NCT02417701), confirmed ORR was 25% (3/12) with 8.9-month median PFS in NFE2L2-mutant squamous NSCLC (LUSC) and 17% (1/6) in KEAP1-mutant LUSC, versus 0% (0/6) in KRAS/KEAP1 lung adenocarcinoma. Earned FDA Fast Track (2022) before sponsor Calithera wound down operations in 2023.",
        whySucceededOrFailed: "Proved genuine single-agent clinical activity in NFE2L2-mutant squamous NSCLC—a historically undrugged histology—but narrow therapeutic window (high Grade 3 hyperglycemia) and sponsor insolvency following the KEAPSAKE failure halted further registrational development.",
        sideEffects: "Hyperglycemia (32% Grade 3), fatigue, maculopapular rash, anorexia/weight loss, mucositis, GI toxicity (44% required dose holds).",
        refs: ["NCT02417701", "PMID:36240971"]
      },
      {
        modality: "Covalent Allosteric Molecular Glue (KEAP1 Activator)",
        drugName: "VVD-130037",
        company: "Vividion Therapeutics / Bayer",
        era: "2023–2026 (Phase 1)",
        status: "Active Clinical",
        mechanism: "Oral covalent allosteric molecular glue discovered via chemoproteomics that binds a reactive pocket on KEAP1, enhancing KEAP1–CUL3-mediated ubiquitylation and degradation of NRF2.",
        clinicalOutcome: "Active first-in-human Phase 1 trial (NCT05954312) in advanced solid tumors with NRF2 pathway activation; preclinical mechanism published in Cancer Discovery (2026).",
        whySucceededOrFailed: "Cleverly flips a 'missing-brake' problem on its head for tumors retaining intact KEAP1 (e.g., certain NFE2L2-amplified or signaling-driven NRF2 states), though tumors with biallelic KEAP1 deletion still require KEAP1-independent strategies.",
        sideEffects: "Phase 1 dose-escalation safety evaluation ongoing; key theoretical monitoring includes oxidative stress sensitization in normal liver, GI, and hematopoietic tissues.",
        refs: ["NCT05954312", "PMID:41417010"]
      },
      {
        modality: "Engineered α/β-Biased IL-2 Cytokine",
        drugName: "STK-012",
        company: "Synthekine",
        era: "2022–2026 (Phase 1/2 SYNERGY-101)",
        status: "Active Clinical",
        mechanism: "Engineered IL-2 partial agonist retaining IL-2Rα (CD25) and IL-2Rβ binding while attenuating γc signaling—selectively expanding antigen-activated CD25+ tumor-infiltrating CD8+ T cells while sparing NK-cell vascular leak.",
        clinicalOutcome: "In 2026 Phase 1/2 SYNERGY-101 readouts (NCT05098132) combined with pembrolizumab + chemotherapy in 1L nonsquamous NSCLC, delivered 50–61% ORR specifically in notoriously 'cold' PD-L1-negative and STK11/KEAP1-mutant subsets.",
        whySucceededOrFailed: "Rather than trying to drug NRF2 intracellularly, STK-012 breaks the primary clinical lethality of KEAP1/STK11 loss—checkpoint resistance—by flipping industry dogma on IL-2Rα selectivity.",
        sideEffects: "Significantly cleaner than native IL-2 (Proleukin) and non-α PEG-IL-2s; manageable rash, pyrexia, fatigue, and mild cytokine-related events without ICU capillary leak syndrome.",
        refs: ["NCT05098132", "PMID:29773717"]
      },
      {
        modality: "NQO1-Bioactivated Redox-Cycling Prodrug",
        drugName: "ARQ 761 (β-Lapachone Analogue)",
        company: "ArQule / UT Southwestern",
        era: "2012–2019 (Phase 1)",
        status: "Failed / Halted",
        mechanism: "Synthetic ortho-naphthoquinone selectively reduced by tumor-overexpressed NQO1 into an unstable hydroquinone that spontaneously re-oxidizes, generating massive superoxide, DNA damage, PARP1 hyperactivation, and NAD+/ATP collapse.",
        clinicalOutcome: "Phase 1 (NCT01502800) showed modest disease stabilization and rare responses in NQO1-high solid tumors but never advanced to registration.",
        whySucceededOrFailed: "Poor therapeutic window from off-tumor systemic redox cycling inside red blood cells (causing dose-limiting methemoglobinemia and hemolytic anemia) plus short plasma half-life; next-generation masked/linker-controlled β-lapachone prodrugs remain preclinical.",
        sideEffects: "Dose-limiting hemolytic anemia, methemoglobinemia, fatigue, nausea, and infusion-related hypoxia.",
        refs: ["NCT01502800", "PMID:30318513"]
      }
    ],
    animationArchetype: "redox_switch",
    keyReferences: [
      { citation: "Romero R et al. Keap1 loss promotes Kras-driven lung cancer and results in dependence on glutaminolysis. Nature Medicine 2017.", id: "PMID:28967920" },
      { citation: "Bar-Peled L et al. Chemical Proteomics Identifies Druggable Vulnerabilities in a Genetically Defined Cancer (NR0B1). Cell 2017.", id: "PMID:28965760" },
      { citation: "Skoulidis F et al. STK11/LKB1 Mutations and PD-1 Inhibitor Resistance in KRAS-Mutant Lung Adenocarcinoma. Cancer Discovery 2018.", id: "PMID:29773717" },
      { citation: "Rojo de la Vega M, Chapman E, Zhang DD. NRF2 and the Hallmarks of Cancer. Cancer Cell 2018.", id: "PMID:29731393" },
      { citation: "Paik PK et al. Targeting NFE2L2/KEAP1 Mutations in Advanced NSCLC With the TORC1/2 Inhibitor TAK-228 (Sapanisertib). J Thorac Oncol 2023.", id: "PMID:36240971" },
      { citation: "Roy N et al. A Covalent Allosteric Molecular Glue Suppresses NRF2-Dependent Cancer Growth (VVD-130037). Cancer Discovery 2026.", id: "PMID:41417010" }
    ]
  },

  // =========================================================================
  // 19. ESR1 (ESTROGEN RECEPTOR ALPHA)
  // =========================================================================
  {
    id: "esr1",
    rank: 19,
    symbol: "ESR1",
    proteinName: "Estrogen Receptor Alpha (ERα)",
    roleType: "gas_pedal",
    roleLabel: "Oncogene (Stuck Nuclear Hormone Receptor)",
    familyAndPathwayContext:
      "Estrogen receptor family (ERα/ESR1, ERβ/ESR2 — 2 of 48 human nuclear receptors among ~1,600 TFs) · Ligand-activated steroid transcription factor coordinating breast/uterine programs alongside parallel PI3K/AKT, CDK4/6 & HER2/RTK pathways",
    subcellularLocation: "Nucleus (ligand-gated DNA transcription factor; minor membrane pool)",
    molecularWeightKda: 66.2,
    oligomerState: "Homodimer (ERα:ERα) bound to palindromic Estrogen Response Elements (EREs) + SRC/p300 coactivators",
    physicalSizeNm: "7.5 (LBD dimer) / 11.0 (full-length dimer on DNA)",
    druggabilityRating: "High (Deep Steroid Pocket — 50-Year Evolution Through Oral SERDs & First FDA-Approved PROTAC)",
    oneLineHook: "In ~70% of breast cancers, ERα drives growth; under aromatase-inhibitor starvation, Y537S and D538G mutations physically weld Helix 12 shut in the 'ON' position—sparking a 20-year race culminating in oral SERDs and the first FDA-approved PROTAC degrader.",
    overview:
      "Estrogen receptor alpha (ERα, encoded by ESR1) is the founding triumph of targeted cancer medicine—driving roughly 70% of all human breast cancers. Normally, ERα sits quiet inside the cell until circulating estradiol (E2) slips into its buried hydrophobic ligand-binding domain (LBD), snapping a hinged terminal lid called Helix 12 (H12) cleanly over the pocket. That closed lid sculpts a hydrophobic landing pad (AF2) that recruits transcriptional coactivators (NCOA1/2/3, p300/CBP) to turn on MYC, CCND1 (Cyclin D1), and cell-division genes. For decades, oncologists starved ERα using tamoxifen (SERM) and aromatase inhibitors (AIs like letrozole/anastrozole) that deplete blood estrogen. Under that fierce Darwinian starvation, however, 20–40% of metastatic ER+ breast cancers evolve point mutations right at the hinge of Helix 12—chiefly Y537S and D538G. These mutations form new intramolecular hydrogen bonds that permanently weld Helix 12 into the active agonist conformation with ZERO estrogen required, rendering aromatase inhibitors useless and crippling intramuscular fulvestrant. Defeating Y537S/D538G triggered one of modern medicinal chemistry's greatest 20-year arcs: from intramuscular castor-oil fulvestrant → oral SERDs (elacestrant, imlunestrant, camizestrant) → CERANs/SERCAs → and in May 2026, vepdegestrant (ARV-471), the first-ever FDA-approved PROTAC protein degrader in medicine.",
    normalLifecycle: {
      summary: "Wild-type ERα functions as a strict hormone-gated switch: without estradiol, chaperones hold it silent; with estradiol, Helix 12 snaps closed to recruit coactivators.",
      steps: [
        {
          title: "1. Chaperone-Tethered Idle State",
          actor: "Unliganded ERα + HSP90 / HSP70",
          detail: "In the absence of estrogen, ERα is held in an inactive conformation bound by heat-shock protein chaperones, with Helix 12 flexible and unable to recruit coactivators."
        },
        {
          title: "2. Estradiol Docking & Helix 12 Lid Closure",
          actor: "17β-Estradiol (E2) → ERα LBD Pocket",
          detail: "Lipophilic estradiol diffuses into the nucleus and binds deep inside the LBD with sub-nanomolar affinity, pulling Helix 12 neatly across the pocket mouth to assemble the AF2 coactivator cleft."
        },
        {
          title: "3. Homodimerization & ERE Chromatin Binding",
          actor: "ERα:ERα Dimer + FOXA1 Pioneer Factor",
          detail: "Two ligand-activated ERα subunits dimerize and bind Estrogen Response Elements (EREs) on chromatin opened by pioneer factors FOXA1 and GATA3."
        },
        {
          title: "4. Coactivator Recruitment & Cyclin D1 Transcription",
          actor: "SRC-1/2/3 (NCOA1–3) + p300/CBP → CCND1 / MYC",
          detail: "The closed AF2 surface binds LXXLL motifs on p160 coactivators, acetylating histones and driving CCND1 (CDK4/6 activation), MYC, PGR, and luminal epithelial proliferation."
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: "Y537S (and Y537N / Y537C)",
          class: "Constitutive Agonist Lock (Helix 12 Hinge)",
          freqNote: "~25–35% of ESR1-mutant metastatic breast cancers (<1% in untreated primary tumors)",
          effect: "Substitutes Tyr537 with Ser537, which forms a direct stabilizing hydrogen bond with Asp351—thermodynamically welding Helix 12 into the active agonist state without estrogen and conferring the strongest resistance to fulvestrant and tamoxifen."
        },
        {
          variant: "D538G",
          class: "Constitutive Agonist Lock (Helix 12 Hinge)",
          freqNote: "~30–35% of ESR1-mutant metastatic breast cancers (most frequent single variant)",
          effect: "Relieves electrostatic strain in the H11–H12 loop, allowing Helix 12 to pack tightly into the active agonist conformation independently of estradiol."
        },
        {
          variant: "E380Q / L536H / S463P",
          class: "Hypersensitizing / Constitutive LBD Mutants",
          freqNote: "~15–20% combined of ESR1-mutant mBC; often polyclonal in the same patient via ctDNA",
          effect: "Stabilize agonist packing or destabilize corepressor recruitment, allowing ERα to fire under ultra-low post-menopausal or AI-suppressed estrogen levels."
        }
      ],
      summary: "Under aromatase-inhibitor estrogen deprivation, rare ESR1 LBD-mutant clones expand—often polyclonally across metastases—driving ligand-independent CDK4/6 activation and metastatic transcriptional programs.",
      steps: [
        {
          title: "1. Darwinian Selection Under Aromatase Inhibitors",
          actor: "Estrogen Deprivation (Letrozole / Anastrozole)",
          detail: "Wild-type ER+ tumor cells stall when circulating estrogen drops to near zero, creating massive selective pressure for preexisting or de novo ESR1 LBD-mutant subclones (detectable in liquid biopsy ctDNA months before radiographic progression)."
        },
        {
          title: "2. Apo-State Helix 12 Locking",
          actor: "ESR1 Y537S / D538G Mutant Protein",
          detail: "Mutant ERα adopts the active agonist fold spontaneously in the empty (apo) state, recruiting SRC-3/p300 coactivators continuously even with zero estradiol."
        },
        {
          title: "3. Reduced Antagonist Affinity & Agonist Hijacking",
          actor: "Mutant ERα vs. Tamoxifen / Fulvestrant",
          detail: "Because the mutant LBD strongly favors the closed agonist state, bulky antagonist side chains pay a steep energetic penalty to pry Helix 12 open—slashing fulvestrant potency 10–30× against Y537S."
        },
        {
          title: "4. Metastatic Transcriptional Reprogramming",
          actor: "Constitutive ERα + FOXA1 / PI3K / CDK4/6 Crosstalk",
          detail: "Beyond canonical ER targets, Y537S/D538G ERα activates pro-metastatic, motility, and immune-evasive transcriptional programs while maintaining Cyclin D1–CDK4/6–RB1 proliferation."
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy: "A spring-loaded vault door (Helix 12) whose hinge has been welded shut from the inside (Y537S–D351 hydrogen bond)—requiring a crowbar tail (SERD) or a molecular demolition tag (PROTAC) to pry open and destroy.",
      pocketDetails: "ERα's buried ~450 Å³ steroid pocket is eminently druggable by small molecules, making ESR1 a masterclass in conformational pharmacology rather than pocket discovery. The structural problem is conformational dynamics: (1) SERMs like tamoxifen displace Helix 12 in breast tissue (blocking AF2) but leave the N-terminal AF1 domain active in endometrium, causing uterine cancer risk; (2) fulvestrant's long aliphatic tail forces Helix 12 into an unstable surface-exposed position that triggers ubiquitin-proteasome degradation, but its terrible solubility/oral bioavailability (<10%) forced intramuscular oil injections that cannot reach exposures high enough to force open Y537S; (3) next-gen oral SERDs (elacestrant, imlunestrant, camizestrant) and CERANs (palazestrant) use optimized basic/acrylic side chains to destabilize Y537S Helix 12 orally; and (4) oral PROTACs (vepdegestrant) skip relying solely on Helix-12 destabilization by physically tethering ERα directly to the Cereblon (CRBN) E3 ubiquitin ligase for catalytic destruction.",
      defaultStructureKey: "esr1_serd",
      additionalStructureKeys: []
    },
    cancers: [
      {
        organId: "breast",
        cancerName: "HR+/HER2− Breast Cancer (Primary & AI-Resistant mBC)",
        prevalencePct: 70,
        note: "~70% of all breast cancers are ERα-driven; acquired ESR1 LBD mutations (Y537S/D538G) occur in <2% of primary tumors but surge to 20–40% after aromatase-inhibitor therapy in metastatic disease."
      },
      {
        organId: "uterus",
        cancerName: "Endometrial Carcinoma (Endometrioid)",
        prevalencePct: 18,
        note: "ERα expression drives Type I endometrioid tumors; hotspot ESR1 LBD mutations also occur de novo in ~2–6% of endometrial cancers without prior endocrine therapy."
      },
      {
        organId: "ovary",
        cancerName: "Low-Grade Serous & Endometrioid Ovarian Cancer",
        prevalencePct: 12,
        note: "High ER positivity in low-grade serous ovarian carcinoma supports endocrine maintenance therapy (letrozole/fulvestrant)."
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: "esr1_ccnd1",
          label: "CCND1 (Cyclin D1) Transcription",
          relation: "Direct ERα transcriptional target driving G1/S entry",
          direction: "up",
          detail: "Constitutive ERα directly binds CCND1 enhancers, flooding the cell with Cyclin D1 protein."
        },
        {
          id: "esr1_foxa1",
          label: "FOXA1 / GATA3 Pioneer Complex",
          relation: "Chromatin-opening partners enabling ERα DNA binding",
          direction: "up",
          detail: "FOXA1 mutations or amplification reshape the ERα cistrome and amplify endocrine resistance."
        },
        {
          id: "esr1_src3",
          label: "NCOA3 (SRC-3) / p300 Coactivators",
          relation: "Direct AF2-binding transcriptional coactivators",
          direction: "up",
          detail: "Y537S/D538G ERα binds SRC-3 continuously in the absence of estradiol."
        },
        {
          id: "esr1_igf1r",
          label: "IGF1R / IRS1 Survival Signaling",
          relation: "Direct ERα transcriptional targets coupling hormone signaling to PI3K",
          direction: "up",
          detail: "ERα induces IGF1R and IRS1, creating bidirectional cross-talk with the PI3K/AKT/mTOR axis."
        }
      ],
      secondDegree: [
        {
          id: "cdk46_rb1",
          label: "CDK4/6 → RB1 Hyperphosphorylation",
          parentIds: ["esr1_ccnd1"],
          direction: "up",
          detail: "Cyclin D1 activates CDK4/6, which phosphorylates and inactivates RB1 to unleash E2F-driven S-phase progression."
        },
        {
          id: "pi3k_akt_mtor",
          label: "PI3Kα / AKT / mTORC1 Bypass",
          parentIds: ["esr1_igf1r"],
          direction: "up",
          detail: "~40% of ER+ breast cancers co-harbor PIK3CA mutations; AKT/mTOR can phosphorylate ERα AF1 (Ser118/Ser167) to drive ligand-independent activation."
        },
        {
          id: "er_turnover",
          label: "Proteasomal ERα Degradation Axis",
          parentIds: ["esr1_src3", "esr1_foxa1"],
          direction: "down",
          detail: "Stabilized mutant ERα resists normal ubiquitin-mediated turnover unless forced into an exposed hydrophobic state (SERD) or bridged directly to CRBN (PROTAC)."
        }
      ],
      thirdDegree: [
        {
          id: "cdk46_combo_hook",
          label: "Oral SERD + CDK4/6i Dual Blockade",
          parentIds: ["cdk46_rb1", "er_turnover"],
          direction: "up",
          therapeuticHook: "Simultaneous ERα degradation (imlunestrant or camizestrant) + CDK4/6 blockade (abemaciclib) cuts off both upstream Cyclin D1 production and downstream RB1 phosphorylation—FDA approved Sep 2026 (EMBER-3: mPFS 11.1 vs 5.5 mo).",
          detail: "Blocking ER alone allows residual CDK4/6 escape; pairing an oral SERD with abemaciclib or palbociclib (SERENA-6 ctDNA-guided switching) doubles progression-free survival."
        },
        {
          id: "protac_hook",
          label: "Catalytic CRBN-Mediated ERα Destruction",
          parentIds: ["er_turnover"],
          direction: "up",
          therapeuticHook: "Oral PROTAC vepdegestrant (Veppanu / ARV-471, FDA approved May 1, 2026) catalytically ubiquitinates and destroys both WT and Y537S/D538G ERα via Cereblon—independent of Helix 12 unfolding physics.",
          detail: "Unlike stoichiometric occupancy inhibitors, one PROTAC molecule iteratively destroys dozens of mutant ERα receptors."
        },
        {
          id: "pi3k_triplet_hook",
          label: "ER + PI3Kα/AKT/mTOR Precision Combos",
          parentIds: ["pi3k_akt_mtor"],
          direction: "up",
          therapeuticHook: "Co-targeting PI3Kα (inavolisib / alpelisib) or AKT (capivasertib) prevents compensatory PI3K-driven ERα phosphorylation and endocrine escape.",
          detail: "Endocrine blockade triggers rebound PI3K/AKT survival signaling, making biomarker-matched PI3K/AKT/mTOR pairings essential in PIK3CA/AKT1/PTEN-altered ER+ tumors."
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 7,
        strength: "Strong",
        mechanism: "Luminal ER+ breast cancers are prototypically 'immune-cold' with low TMB, sparse CD8+ T-cell infiltration, and estrogen-polarized immunosuppressive macrophages (TAMs) and MDSCs."
      },
      {
        trickId: 2,
        strength: "Moderate",
        mechanism: "Estrogen signaling directly expands FOXP3+ regulatory T cells (Tregs) and promotes tolerogenic dendritic-cell phenotypes, blunting single-agent anti-PD-1 checkpoint activity in HR+ disease."
      },
      {
        trickId: 5,
        strength: "Moderate",
        mechanism: "Under potent ER degradation and CDK4/6 pressure, resistant clones can downregulate ESR1 entirely, activate HER2-low/MAPK/FGFR pathways, or undergo luminal-to-basal lineage drift."
      }
    ],
    biotechBattlefield: [
      {
        modality: "Oral SERM (Selective Estrogen Receptor Modulator)",
        drugName: "Tamoxifen (Nolvadex)",
        company: "AstraZeneca / Generic",
        era: "1977–Present (Foundational)",
        status: "FDA Approved",
        mechanism: "Competitive LBD antagonist in breast tissue that blocks AF2 coactivator binding while preserving partial AF1 agonism in bone and endometrium.",
        clinicalOutcome: "Landmark EBCTCG meta-analysis (n>21,000) proved 5 years of adjuvant tamoxifen cuts 15-year breast cancer mortality by ~30% in ER+ disease—saving millions of lives.",
        whySucceededOrFailed: "First true targeted therapy in solid-tumor oncology; however, partial uterine agonism causes endometrial cancer risk, and Y537S/D538G mutations reduce antagonist affinity.",
        sideEffects: "Hot flashes, venous thromboembolism (DVT/PE), endometrial hyperplasia and endometrial cancer (~2–3× risk), cataracts.",
        refs: ["PMID:21802721"]
      },
      {
        modality: "Oral Aromatase Inhibitors (CYP19A1 Blockers)",
        drugName: "Anastrozole / Letrozole / Exemestane",
        company: "AstraZeneca / Novartis / Pfizer (Generic)",
        era: "1995–Present (1L Backbone)",
        status: "FDA Approved",
        mechanism: "Inhibit aromatase (CYP19A1) conversion of androgens to estrogens in peripheral tissues and tumors, starving ERα of its ligand.",
        clinicalOutcome: "Outperformed tamoxifen in postmenopausal adjuvant and 1L metastatic ER+ breast cancer (especially paired with CDK4/6 inhibitors palbociclib, ribociclib, abemaciclib).",
        whySucceededOrFailed: "Superb efficacy against wild-type ERα, *but* systemic estrogen starvation creates the exact Darwinian selection pressure that breeds ligand-independent ESR1 Y537S/D538G resistance in 20–40% of metastatic patients.",
        sideEffects: "Arthralgias/joint stiffness, accelerated osteoporosis and bone fractures, hot flashes, vaginal dryness.",
        refs: ["PMID:24185512", "PMID:26122181"]
      },
      {
        modality: "1st-Gen Intramuscular SERD",
        drugName: "Fulvestrant (Faslodex)",
        company: "AstraZeneca",
        era: "2002–Present (CONFIRM 500 mg 2010)",
        status: "FDA Approved",
        mechanism: "Pure steroidal ER antagonist whose long hydrophobic tail distorts Helix 12, promoting SUMOylation/ubiquitylation and proteasomal ER degradation without uterine agonism.",
        clinicalOutcome: "CONFIRM Phase 3 proved 500 mg IM outperformed 250 mg (OS 26.4 vs 22.3 mo); FALCON beat anastrozole in endocrine-naive mBC. However, median PFS collapses to ~1.9–3.8 months after CDK4/6i progression, especially in ESR1 Y537S.",
        whySucceededOrFailed: "Validated ER degradation clinically, *but* abysmal oral bioavailability forced painful monthly dual-buttock 5 mL castor-oil intramuscular injections that cap plasma exposure and fail to fully degrade Y537S ERα.",
        sideEffects: "Injection-site pain/nodules, hot flashes, fatigue, mild transaminase elevations, arthralgias.",
        refs: ["PMID:20855825", "PMID:24317176", "PMID:27908454"]
      },
      {
        modality: "Oral SERD (1st FDA-Approved Oral SERD)",
        drugName: "Elacestrant (Orserdu)",
        company: "Menarini / Stemline Therapeutics",
        era: "2023 (EMERALD Phase 3)",
        status: "FDA Approved",
        mechanism: "Non-steroidal oral SERD that binds and degrades both wild-type and Y537S/D538G mutant ERα with full oral bioavailability.",
        clinicalOutcome: "FDA approved January 2023 based on Phase 3 EMERALD (NCT03778931): in ESR1-mutant ER+/HER2− mBC post-CDK4/6i, significantly prolonged PFS vs SOC endocrine therapy (HR 0.55; 12-mo PFS 26.8% vs 8.2%; mPFS 3.8 vs 1.9 mo, extending to ~8.6 mo in patients with ≥12 mo prior CDK4/6i).",
        whySucceededOrFailed: "Cracked the 20-year fulvestrant bioavailability wall with a convenient once-daily pill; narrow benefit in ESR1-wild-type tumors kept its label restricted to ESR1-mutated patients.",
        sideEffects: "Nausea (~35%, mostly Grade 1–2), dyslipidemia (hypercholesterolemia/hypertriglyceridemia), musculoskeletal pain, fatigue.",
        refs: ["NCT03778931", "PMID:35584336"]
      },
      {
        modality: "Brain-Penetrant Oral SERD (Mono & +Abemaciclib)",
        drugName: "Imlunestrant (Inluriyo)",
        company: "Eli Lilly",
        era: "2025–2026 (EMBER-3 Phase 3)",
        status: "FDA Approved",
        mechanism: "Next-generation brain-penetrant oral SERD engineered for continuous deep ERα antagonism and degradation across WT and ESR1 LBD mutants with minimal off-target GI/cardiac liabilities.",
        clinicalOutcome: "FDA approved Sep 25, 2025 as monotherapy for ESR1-mutant ER+/HER2− mBC (EMBER-3, NCT04975308: mPFS 5.5 vs 3.8 mo, HR 0.62), and FDA approved Sep 18, 2026 in combination with abemaciclib (mPFS 11.1 vs 5.5 mo in ESR1-mutant disease; 9.4 mo across all comers in NEJM 2025).",
        whySucceededOrFailed: "Clean tolerability enabled full-dose oral combination with abemaciclib—breaking out of the monotherapy-only ceiling that limited earlier oral SERDs.",
        sideEffects: "Fatigue, diarrhea (elevated with abemaciclib), nausea, mild anemia/neutropenia; notably lacks photopsia and bradycardia seen with some rival SERDs.",
        refs: ["NCT04975308", "PMID:39660834"]
      },
      {
        modality: "Oral PROTAC Heterobifunctional ER Degrader",
        drugName: "Vepdegestrant (Veppanu / ARV-471)",
        company: "Arvinas / Pfizer",
        era: "2025–2026 (VERITAC-2 Phase 3)",
        status: "FDA Approved",
        mechanism: "Oral bifunctional PROTAC linking an ERα-binding warhead to a Cereblon (CRBN) E3 ubiquitin ligase recruiter—catalytically polyubiquitylating and destroying WT and Y537S/D538G ERα via the 26S proteasome.",
        clinicalOutcome: "FDA approved May 1, 2026 as the **first-ever FDA-approved PROTAC protein degrader** for ESR1-mutated ER+/HER2− advanced breast cancer post-endocrine therapy based on Phase 3 VERITAC-2 (NCT05654623, NEJM 2025), significantly prolonging PFS vs fulvestrant in the ESR1-mutant population.",
        whySucceededOrFailed: "Historic milestone validating targeted protein degradation in Phase 3 and FDA registration; catalytic CRBN recruitment achieved deep ER knockdown (>80–90%) cleanly in ESR1-mutant tumors, though overall-population PFS missed significance in ESR1-WT disease where ER-independent pathways dominate.",
        sideEffects: "Fatigue, AST/ALT elevations, nausea, mild anemia, and low-grade QTc prolongation; very low discontinuation rate.",
        refs: ["NCT05654623", "PMID:40454645", "PMID:43219213"]
      },
      {
        modality: "Oral SERD (ctDNA-Guided Early Switch)",
        drugName: "Camizestrant (AZD9833)",
        company: "AstraZeneca",
        era: "2024–2026 (SERENA-2 & SERENA-6)",
        status: "Active Clinical",
        mechanism: "Potent next-generation oral SERD designed to degrade WT and mutant ERα early upon molecular emergence before clinical progression.",
        clinicalOutcome: "Doubled mPFS vs fulvestrant in Phase 2 SERENA-2 (NCT04214288: 7.2–7.7 vs 3.7 mo). In landmark Phase 3 SERENA-6 (NCT04964934, NEJM 2025), switching from AI to camizestrant upon emergent ESR1 ctDNA while continuing CDK4/6i significantly extended PFS ahead of radiographic progression.",
        whySucceededOrFailed: "Pioneered proactive liquid-biopsy-guided interceptive therapy in solid tumors, preventing resistant ESR1 clones from taking over clinically.",
        sideEffects: "Distinctive class-specific reversible photopsia (brief visual light flashes, ~12–25%, Grade 1–2) and asymptomatic sinus bradycardia (~5–20%), plus mild fatigue/nausea.",
        refs: ["NCT04214288", "NCT04964934", "PMID:39481395", "PMID:40454637"]
      },
      {
        modality: "Oral CERAN (Complete ER Antagonist) & SERCA",
        drugName: "Palazestrant (OP-1250) / H3B-6545 (SERCA)",
        company: "Olema Oncology / Eisai",
        era: "2023–2026 (OPERA-01 Phase 3)",
        status: "Active Clinical",
        mechanism: "Palazestrant (CERAN + SERD) recruits N-CoR corepressors to shut down BOTH AF1 and AF2 transcriptional domains completely (zero agonist leak); H3B-6545 (SERCA, Phase 1/2 completed) covalently modifies Cys530 to lock mutant ERα into an antagonist conformation.",
        clinicalOutcome: "Palazestrant is in pivotal Phase 3 OPERA-01 (NCT06016738) vs SOC endocrine therapy after strong Phase 1/2 monotherapy and ribociclib combination activity across ESR1-mutant and WT mBC.",
        whySucceededOrFailed: "Complete AF1+AF2 shutdown aims to eliminate residual transcriptional leak that persists with partial antagonists, while avoiding uterine agonism and photopsia.",
        sideEffects: "Nausea, fatigue, mild-to-moderate neutropenia (manageable; monitored closely in CDK4/6i combinations), headache.",
        refs: ["NCT06016738", "NCT03250676", "PMID:41461598"]
      }
    ],
    animationArchetype: "hormone_receptor",
    keyReferences: [
      { citation: "Toy W et al. ESR1 ligand-binding domain mutations in hormone-resistant breast cancer. Nature Genetics 2013.", id: "PMID:24185512" },
      { citation: "Bidard FC et al. Elacestrant vs Standard Endocrine Therapy in ER+/HER2− Advanced Breast Cancer (EMERALD). J Clin Oncol 2022.", id: "PMID:35584336" },
      { citation: "Jhaveri KL et al. Imlunestrant with or without Abemaciclib in Advanced Breast Cancer (EMBER-3). N Engl J Med 2025.", id: "PMID:39660834" },
      { citation: "Campone M et al. Vepdegestrant, a PROTAC Estrogen Receptor Degrader, in Advanced Breast Cancer (VERITAC-2). N Engl J Med 2025.", id: "PMID:40454645" },
      { citation: "Bidard FC et al. First-Line Camizestrant for Emerging ESR1-Mutated Advanced Breast Cancer (SERENA-6). N Engl J Med 2025.", id: "PMID:40454637" },
      { citation: "Hanker AB, Sudhan DR, Arteaga CL. Overcoming Endocrine Resistance in Breast Cancer. Cancer Cell 2020.", id: "PMID:32289273" }
    ]
  },

  // =========================================================================
  // 20. AR (ANDROGEN RECEPTOR)
  // =========================================================================
  {
    id: "ar",
    rank: 20,
    symbol: "AR",
    proteinName: "Androgen Receptor (NR3C4)",
    roleType: "gas_pedal",
    roleLabel: "Oncogene (Stuck Nuclear Steroid Receptor)",
    familyAndPathwayContext:
      "Androgen receptor (AR — 1 of 48 human nuclear hormone receptors alongside ER, PR, GR & MR, among ~1,600 TFs) · Lineage-survival steroid transcription factor running alongside parallel PI3K/PTEN, MAPK & DNA-repair circuits in prostate epithelium",
    subcellularLocation: "Cytoplasm (HSP90-chaperoned) → Nucleus (DHT-activated homodimer on DNA AREs)",
    molecularWeightKda: 99.2,
    oligomerState: "Homodimer (head-to-head N/C-terminal interaction) bound to Androgen Response Elements",
    physicalSizeNm: "8.2 (LBD dimer) / 13.0 (full-length AR dimer)",
    druggabilityRating: "High (LBD Drugged; BBB-Excluded Antagonists, PROTACs & PSMA Radiopharma Bypass Resistance)",
    oneLineHook: "Over 95% of prostate cancers remain addicted to AR even after castration—evolving gene amplification, promiscuous steroid-pocket mutations, and the ligandless AR-V7 splice variant that forces drug engineers beyond the pocket to PROTACs and PSMA radioligands.",
    overview:
      "The androgen receptor (AR, one of 48 human nuclear hormone receptors) is the principal lineage-survival transcription factor of the prostate gland and drives >95% of human prostate cancers. Unlike typical oncogenes that mutate at initiation, prostate cancer begins addicted to wild-type AR activated by dihydrotestosterone (DHT). Chemical castration (ADT) starves tumors of testicular testosterone, producing dramatic initial regressions—yet almost all metastatic tumors inevitably return as 'castration-resistant prostate cancer' (mCRPC). Crucially, mCRPC is almost never AR-independent at first: instead, tumors obsessively reactivate AR under near-zero androgen levels via four classic Darwinian escapes: (1) massive AR gene and upstream enhancer amplification (~50–60% of mCRPC), making cells hypersensitive to trace adrenal/intratumoral androgens; (2) ligand-binding domain (LBD) point mutations (T878A, H875Y, L702H, F877L) that turn progesterone, cortisol, prednisone, or even antagonist drugs into AR agonists; (3) the C-terminally truncated AR-V7 splice variant, which completely deletes the drug-binding LBD while keeping the DNA-binding and N-terminal activation domains permanently ON; and (4) glucocorticoid receptor (GR) substitution or neuroendocrine (NEPC) lineage transformation. Modern prostate oncology showcases four masterclasses in drug engineering: CYP17A1 synthesis blockade (abiraterone), blood-brain barrier exclusion chemistry (darolutamide avoiding enzalutamide's GABA-A seizure/fatigue wall), pan-mutant oral PROTAC degraders (luxdegalutamide / ARV-766), and orthogonal surface radioligands targeting AR-regulated PSMA (Pluvicto Lu-177 and next-gen Ac-225 alpha-emitting antibodies).",
    normalLifecycle: {
      summary: "In healthy prostate epithelium, cytoplasmic AR waits silently in an HSP90 chaperone complex until 5α-dihydrotestosterone (DHT) triggers nuclear translocation, dimerization, and differentiation/secretory gene expression.",
      steps: [
        {
          title: "1. Cytoplasmic Chaperone Sequestration",
          actor: "Apo-AR + HSP90 / HSP70 / FKBP52",
          detail: "Without androgen, full-length AR sits in the cytoplasm bound to heat-shock chaperones that keep its C-terminal LBD poised for high-affinity hormone capture while masking its nuclear localization signal."
        },
        {
          title: "2. High-Affinity DHT Binding & N/C-Terminal Folding",
          actor: "Testosterone → 5α-Reductase → DHT → AR LBD",
          detail: "Intracellular 5α-reductase converts testosterone into 5–10× more potent DHT. DHT docks into the hydrophobic LBD pocket, closing Helix 12 and triggering an intramolecular N-terminal-to-C-terminal (N/C) fold."
        },
        {
          title: "3. Nuclear Translocation & Homodimerization",
          actor: "Importin-α/β → Nuclear AR:AR Dimer",
          detail: "HSP90 dissociates, exposing the hinge nuclear localization signal; AR enters the nucleus and binds inverted-repeat Androgen Response Elements (AREs) alongside pioneer factors FOXA1 and HOXB13."
        },
        {
          title: "4. Physiological Prostate Transcription",
          actor: "AR + p160/p300 → KLK3 (PSA), TMPRSS2, FOLH1 (PSMA)",
          detail: "Healthy AR balances luminal survival and secretory function (PSA); in prostate cancer, chromosomal rearrangements like TMPRSS2–ERG hijack AR promoters to drive oncogenic ETS transcription factors."
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: "AR Gene & Upstream Enhancer Amplification",
          class: "Copy-Number Hyper-Sensitization",
          freqNote: "~50–60% of mCRPC (rare <2% in untreated primary prostate cancer)",
          effect: "Amplifies AR protein 10–50×, enabling residual picomolar adrenal/intratumoral androgens—or weak partial agonists—to sustain maximal AR transcriptional output."
        },
        {
          variant: "LBD Promiscuity Mutants (T878A, H875Y, L702H, W742C, F877L)",
          class: "Ligand-Specificity Expansion / Antagonist-to-Agonist Switch",
          freqNote: "~15–20% of mCRPC treated with abiraterone or AR antagonists",
          effect: "L702H (~5–8% post-abiraterone) lets co-administered prednisone/cortisol activate AR; T878A/H875Y enable progesterone/estrogen activation; F877L converts enzalutamide and apalutamide into agonists."
        },
        {
          variant: "AR-V7 Splice Variant (Cryptic Exon 3 Inclusion)",
          class: "Truncated LBD-Deleted Constitutive Isoform",
          freqNote: "~20–30% of enzalutamide/abiraterone-resistant mCRPC (detectable in circulating tumor cells)",
          effect: "Deletes the entire C-terminal ligand-binding domain (exons 4–8) while retaining the N-terminal transactivation domain (NTD) and DNA-binding domain—firing constitutively with zero sensitivity to abiraterone, enzalutamide, apalutamide, darolutamide, or LBD-binding PROTACs."
        }
      ],
      summary: "Under androgen deprivation and AR-pathway inhibitors, prostate cancer evolves amplification, steroid-pocket promiscuity, ligandless AR-V7 splicing, or glucocorticoid/neuroendocrine bypass.",
      steps: [
        {
          title: "1. Intratumoral Androgen Synthesis & Amplification",
          actor: "CYP17A1 / AKR1C3 + AR Enhancer Amplification",
          detail: "Tumors synthesize DHT de novo from adrenal DHEA/cholesterol while amplifying the AR locus and its 650-kb upstream enhancer to capture trace ligand."
        },
        {
          title: "2. Promiscuous LBD & Steroid Hijacking",
          actor: "AR L702H / T878A / H875Y",
          detail: "Single-residue LBD substitutions widen the steroid pocket so non-canonical hormones (glucocorticoids given with abiraterone, progesterone) or antiandrogen pills flip AR ON."
        },
        {
          title: "3. Complete LBD Ejection via AR-V7",
          actor: "AR-V7 Splice Variant (NTD + DBD Only)",
          detail: "Alternative splicing truncates the protein right after the DNA-binding domain. Without an LBD pocket, every LBD-targeted antagonist and LBD-binding PROTAC has nowhere to land."
        },
        {
          title: "4. AR-Null Lineage Plasticity (NEPC)",
          actor: "Co-Loss of RB1 + TP53 → SOX2 / EZH2 Reprogramming",
          detail: "In ~15–20% of late-stage mCRPC under relentless AR blockade, tumors silence AR completely and transdifferentiate into lethal small-cell neuroendocrine prostate cancer (NEPC)."
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy: "A deep steroid lock (the LBD) that prostate cancer eventually saws off completely (AR-V7), leaving only a floppy, disordered N-terminal whip (NTD) driving the nucleus.",
      pocketDetails: "The AR ligand-binding domain (LBD) has a deep, well-defined ~550 Å³ hydrophobic pocket that made small-molecule competitive antagonists straightforward—yet exposed three distinct structural engineering challenges: (1) **Blood-brain barrier off-target CNS toxicity:** Lipophilic thiohydantoin scaffolds (enzalutamide, apalutamide) cross the BBB and antagonize CNS GABA-A chloride channels, causing seizures, falls, and severe fatigue—solved chemically by Orion/Bayer's structurally distinct, more polar pyrazole scaffold darolutamide (~10× lower brain penetration). (2) **LBD mutant escape (L702H/T878A/H875Y):** First-generation AR PROTAC bavdegalutamide (ARV-110) degraded T878/H875 but failed on glucocorticoid-driven L702H; second-generation luxdegalutamide (ARV-766) redesigned the warhead to degrade WT + L702H/T878A/H875Y. (3) **The AR-V7 wall:** Because AR-V7 deletes the LBD entirely and the remaining ~530-aa N-terminal domain (NTD, AF1) is intrinsically disordered, drugging AR-V7 directly remains extremely hard—driving orthogonal surface modalities targeting PSMA (radioligands and masked T-cell engagers).",
      defaultStructureKey: "ar_lbd",
      additionalStructureKeys: []
    },
    cancers: [
      {
        organId: "prostate",
        cancerName: "Prostate Adenocarcinoma (mCSPC & mCRPC)",
        prevalencePct: 95,
        note: ">95% of prostate cancers are AR-driven at diagnosis; AR gene/enhancer amplification (~55%), LBD point mutations (~15–20%), and AR-V7 splicing (~20–30%) dominate castration resistance."
      },
      {
        organId: "breast",
        cancerName: "Luminal Androgen Receptor (LAR) Triple-Negative & ER+ Breast Cancer",
        prevalencePct: 15,
        note: "AR is expressed in ~70% of breast cancers and specifically drives the ~10–15% LAR subtype of triple-negative breast cancer."
      },
      {
        organId: "head_neck",
        cancerName: "Salivary Duct Carcinoma",
        prevalencePct: 75,
        note: "Rare aggressive salivary gland malignancy with ~70–90% AR overexpression that responds clinically to androgen deprivation therapy."
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: "ar_psa_tmprss2",
          label: "KLK3 (PSA) & TMPRSS2–ERG",
          relation: "Direct AR transcriptional targets & ETS fusion driver",
          direction: "up",
          detail: "AR directly transcribes PSA (clinical blood biomarker) and, in ~50% of prostate cancers, drives the oncogenic TMPRSS2–ERG fusion."
        },
        {
          id: "ar_psma",
          label: "FOLH1 (PSMA) Surface Antigen",
          relation: "Prostate-restricted transmembrane carboxypeptidase regulated inversely/dynamically by AR",
          direction: "up",
          detail: "Highly enriched on >85% of mCRPC cell surfaces (and further upregulated acutely upon AR inhibition), making it the crown-jewel surface target in prostate cancer."
        },
        {
          id: "ar_dna_repair",
          label: "DNA Repair & Cell-Cycle Axis (DDR)",
          relation: "AR transcriptionally stimulates homologous recombination & NHEJ repair genes",
          direction: "up",
          detail: "AR blockade downregulates DNA repair pathways, explaining strong clinical synergy between AR inhibitors and radiation or PARP inhibitors."
        },
        {
          id: "ar_lipogenesis",
          label: "SREBP1 / FASN Lipogenesis",
          relation: "Direct AR metabolic program fueling membrane synthesis & bioenergetics",
          direction: "up",
          detail: "Unlike Warburg-heavy cancers, prostate cancer runs heavily on AR-driven de novo fatty acid synthesis and oxidative phosphorylation."
        }
      ],
      secondDegree: [
        {
          id: "cyp17_steroid",
          label: "CYP17A1 Adrenal/Intratumoral Androgen Loop",
          parentIds: ["ar_lipogenesis"],
          direction: "up",
          detail: "Cholesterol/lipid pools feed CYP17A1-catalyzed androgen biosynthesis inside the tumor and adrenal cortex."
        },
        {
          id: "gr_bypass",
          label: "Glucocorticoid Receptor (NR3C1) & AR-V7 Escape",
          parentIds: ["ar_psa_tmprss2", "ar_dna_repair"],
          direction: "up",
          detail: "Potent AR suppression derepresses GR (which binds overlapping response elements) and favors AR-V7 splicing."
        },
        {
          id: "psma_internalization",
          label: "PSMA Endocytosis & Surface Density",
          parentIds: ["ar_psma"],
          direction: "up",
          detail: "PSMA continuously internalizes bound ligands/antibodies, trapping radioactive isotopes or cytotoxic warheads inside prostate cancer cells."
        }
      ],
      thirdDegree: [
        {
          id: "radioligand_hook",
          label: "PSMA Beta vs. Alpha Radiopharma (AR-V7 Bypass)",
          parentIds: ["psma_internalization"],
          direction: "up",
          therapeuticHook: "PSMA-targeted radioligands (FDA-approved 177Lu-PSMA-617 Pluvicto; Phase 2 225Ac-J591 / CONV01-α mAb) physically shatter DNA in AR-amplified and AR-V7+ mCRPC without needing to bind AR at all.",
          detail: "Small-molecule Pluvicto filters into salivary glands and kidneys (dry mouth/renal dose), whereas full-size IgG Ac-225 antibodies (Convergent CONV01-α) spare salivary glands/kidneys and use split dosing to manage bone marrow."
        },
        {
          id: "protac_ar_hook",
          label: "Pan-Mutant Oral AR PROTAC Degradation",
          parentIds: ["gr_bypass", "cyp17_steroid"],
          direction: "up",
          therapeuticHook: "2nd-gen CRBN-recruiting PROTAC luxdegalutamide (ARV-766) catalytically destroys WT AR plus L702H/T878A/H875Y resistance mutants and is now in Novartis Phase 2 combinations with Pluvicto and abiraterone.",
          detail: "Degrading the AR protein itself eliminates antagonist-to-agonist conversion and overcomes receptor overexpression—though AR-V7 still requires N-terminal or surface-targeted strategies."
        },
        {
          id: "masked_tce_hook",
          label: "Protease-Masked PSMA × CD3 (+ CD28) T-Cell Engagers",
          parentIds: ["psma_internalization"],
          direction: "up",
          therapeuticHook: "Tumor-protease-masked PSMA T-cell engagers (e.g., Janux JANX007 / double-masked JANX014 + CD28 co-stimulator JANX013) redirect killer T cells to PSMA+ tumors while minimizing systemic CRS.",
          detail: "Bypasses both AR mutations and MHC-I loss by physically bridging CD3/CD28 T cells onto PSMA."
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 7,
        strength: "Primary",
        mechanism: "mCRPC is classically an 'immune-desert' tumor dominated by immunosuppressive MDSCs, M2 macrophages, and bone-marrow niche TGF-β signaling—explaining why single-agent anti-PD-1 (Keytruda) failed in unselected mCRPC."
      },
      {
        trickId: 6,
        strength: "Strong",
        mechanism: "Osteoblastic bone metastases release dense TGF-β during bone remodeling, polarizing T cells away from Th1 cytotoxicity and physically excluding immune effectors."
      },
      {
        trickId: 5,
        strength: "Strong",
        mechanism: "Under intense AR blockade, tumors undergo lineage plasticity into AR-null, PSMA-low small-cell neuroendocrine prostate cancer (NEPC), escaping both AR inhibitors and PSMA-targeted radioligands."
      }
    ],
    biotechBattlefield: [
      {
        modality: "Oral CYP17A1 Steroidogenesis Inhibitor",
        drugName: "Abiraterone acetate (Zytiga)",
        company: "Cougar / Janssen (Generic)",
        era: "2011–Present (COU-AA-301)",
        status: "FDA Approved",
        mechanism: "Irreversible inhibitor of CYP17A1 (17α-hydroxylase/C17,20-lyase), blocking testicular, adrenal, and intratumoral androgen synthesis.",
        clinicalOutcome: "COU-AA-301 Phase 3 (NCT00638690, NEJM 2011) extended median OS in post-chemo mCRPC (14.8 vs 10.9 mo, HR 0.65); later expanded to chemo-naive mCRPC and mCSPC.",
        whySucceededOrFailed: "Proved that 'castration-resistant' prostate cancer still feeds on extragonadal/intratumoral androgens. Must be co-dosed with prednisone to block ACTH-driven mineralocorticoid excess—ironically selecting for prednisone-activated AR L702H mutants.",
        sideEffects: "Hypertension, hypokalemia, fluid retention/edema (mineralocorticoid excess), hepatotoxicity (AST/ALT elevation), cardiac arrhythmias.",
        refs: ["NCT00638690", "PMID:21612468"]
      },
      {
        modality: "2nd-Gen Oral AR LBD Antagonist (CNS-Penetrant)",
        drugName: "Enzalutamide (Xtandi)",
        company: "Medivation / Pfizer / Astellas",
        era: "2012–Present (AFFIRM / PREVAIL)",
        status: "FDA Approved",
        mechanism: "High-affinity competitive AR LBD antagonist that blocks DHT binding, nuclear translocation, DNA binding, and coactivator recruitment.",
        clinicalOutcome: "AFFIRM Phase 3 (NCT00974311, NEJM 2012) improved OS in post-chemo mCRPC (18.4 vs 13.6 mo, HR 0.63); FDA approved across mCRPC, nmCRPC, mCSPC, and biochemical recurrence.",
        whySucceededOrFailed: "Blockbuster efficacy across the entire prostate cancer continuum, *but* crosses the blood-brain barrier and inhibits CNS GABA-A receptors—creating a clear CNS toxicity ceiling (seizures, fatigue, cognitive fog, falls) and vulnerability to AR-V7/F877L.",
        sideEffects: "Fatigue (~34%), hot flashes, hypertension, falls/fractures, cognitive impairment, and **CNS seizures (~0.5–1%)** via off-target GABA-A blockade.",
        refs: ["NCT00974311", "PMID:22894553"]
      },
      {
        modality: "2nd-Gen Oral AR LBD Antagonist",
        drugName: "Apalutamide (Erleada)",
        company: "Aragon / Janssen",
        era: "2018–Present (SPARTAN / TITAN)",
        status: "FDA Approved",
        mechanism: "Structurally related next-generation AR LBD antagonist preventing nuclear translocation and ARE DNA binding.",
        clinicalOutcome: "SPARTAN Phase 3 (NCT01946204, NEJM 2018) added >2 years of metastasis-free survival in nmCRPC (40.5 vs 16.2 mo, HR 0.28) and improved OS in nmCRPC and mCSPC.",
        whySucceededOrFailed: "Slightly lower brain penetration than enzalutamide, yet retains a thiohydantoin core that still carries rash, hypothyroidism, falls, and seizure warning.",
        sideEffects: "Skin rash (~24%), fatigue, hypertension, hypothyroidism (~8%), falls/fractures, low seizure risk (~0.2%).",
        refs: ["NCT01946204", "PMID:29420164"]
      },
      {
        modality: "BBB-Excluded Structurally Distinct Oral AR Antagonist",
        drugName: "Darolutamide (Nubeqa)",
        company: "Orion / Bayer",
        era: "2019–Present (ARAMIS / ARASENS)",
        status: "FDA Approved",
        mechanism: "Polar pyrazole-core AR LBD antagonist with minimal blood-brain barrier penetration (~10× lower brain-to-plasma ratio than enzalutamide) and activity against several enzalutamide-resistant mutants (including F877L).",
        clinicalOutcome: "ARAMIS Phase 3 (NCT02200614, NEJM 2019/2020) extended MFS (40.4 vs 18.4 mo) and cut death risk by 31% (HR 0.69) in nmCRPC; ARASENS (NEJM 2022) proved OS benefit + docetaxel in mCSPC.",
        whySucceededOrFailed: "Masterclass in medicinal-chemistry pharmacokinetics: excluding the molecule from the CNS eliminated GABA-A-driven seizures, falls, and cognitive decline (side-effect profile virtually indistinguishable from placebo) while avoiding CYP3A4 drug interactions.",
        sideEffects: "Remarkably clean—mild fatigue (~12% vs 9% placebo), limb pain, rash; **no increased incidence of seizures, falls, fractures, or cognitive impairment vs placebo**.",
        refs: ["NCT02200614", "PMID:30763142", "PMID:32905676", "PMID:26137992"]
      },
      {
        modality: "Small-Molecule PSMA Radioligand (Beta Emitter)",
        drugName: "177Lu-PSMA-617 (Pluvicto)",
        company: "Endocyte / Novartis",
        era: "2022–Present (VISION Phase 3)",
        status: "FDA Approved",
        mechanism: "Small-molecule PSMA-binding ligand chelated to Lutetium-177, delivering localized β-radiation (~1–2 mm path length) directly to PSMA+ prostate cancer cells regardless of AR-V7 or LBD mutations.",
        clinicalOutcome: "VISION Phase 3 (NCT03511664, NEJM 2021) significantly prolonged OS (15.3 vs 11.3 mo, HR 0.62) and rPFS (8.7 vs 3.4 mo) in heavily pretreated PSMA-PET+ mCRPC; expanded pre-taxane in 2025.",
        whySucceededOrFailed: "Proved radiopharma works at blockbuster scale and completely bypasses AR-V7 resistance; however, small-molecule renal/salivary clearance causes xerostomia (dry mouth) and lower-LET β-rays allow some DNA repair escape.",
        sideEffects: "Xerostomia/dry mouth (~39% via salivary PSMA uptake), fatigue, nausea, myelosuppression (anemia, thrombocytopenia, lymphopenia), mild renal toxicity risk.",
        refs: ["NCT03511664", "PMID:34161051"]
      },
      {
        modality: "Full-Length PSMA mAb Alpha-Emitter Radiopharma",
        drugName: "225Ac-J591 / CONV01-α",
        company: "Weill Cornell / Convergent Therapeutics",
        era: "2020–2026 (Phase 1/2)",
        status: "Active Clinical",
        mechanism: "Full-size anti-PSMA IgG monoclonal antibody armed with Actinium-225, emitting ultra-high-LET α-particles (2–3 cell diameters) that cause irreparable clustered double-strand DNA breaks even in Pluvicto-refractory tumors.",
        clinicalOutcome: "Strong Phase 1/2 PSA50 and clinical responses (NCT04506567 and Convergent Phase 2 readouts in 2026), including activity in patients progressing after 177Lu-PSMA-617.",
        whySucceededOrFailed: "Pure physics-of-scale engineering: at ~150 kDa (~15 nm), a full mAb cannot filter into renal tubules or salivary acini—eliminating dry mouth and kidney damage—while fractionated/split dosing manages the shifted bone-marrow hematologic ceiling.",
        sideEffects: "Virtually zero xerostomia or nephrotoxicity; dose-limiting toxicity shifts to manageable hematologic myelosuppression (thrombocytopenia/neutropenia) controlled via split dosing.",
        refs: ["NCT04506567"]
      },
      {
        modality: "Oral PROTAC Androgen Receptor Degraders",
        drugName: "Luxdegalutamide (ARV-766) & Bavdegalutamide (ARV-110)",
        company: "Arvinas / Novartis",
        era: "2020–2026 (Phase 1/2)",
        status: "Active Clinical",
        mechanism: "Oral CRBN-recruiting heterobifunctional PROTACs that catalytically ubiquitinate and destroy AR. 2nd-gen ARV-766 expands mutant coverage beyond ARV-110 (T878/H875) to destroy glucocorticoid-driven L702H as well as WT AR.",
        clinicalOutcome: "1st-gen bavdegalutamide (NCT03888612, JCO 2026) achieved ~46% PSA50 in T878/H875-mutant mCRPC but missed L702H and was retired in favor of ARV-766 (NCT05067140), licensed to Novartis in 2024 and advancing in 2026 Phase 2 combinations with Pluvicto and abiraterone.",
        whySucceededOrFailed: "Demonstrated clear clinical proof-of-concept for AR degradation in LBD-mutant mCRPC while teaching a sharp lesson: LBD-binding PROTACs still cannot degrade ligandless AR-V7, making combinations (or NTD degraders) essential.",
        sideEffects: "Fatigue, nausea, diarrhea, mild transaminase elevations; generally manageable oral tolerability.",
        refs: ["NCT05067140", "NCT03888612", "PMID:42854175"]
      }
    ],
    animationArchetype: "hormone_receptor",
    keyReferences: [
      { citation: "Scher HI et al. Increased survival with enzalutamide in prostate cancer after chemotherapy (AFFIRM). N Engl J Med 2012.", id: "PMID:22894553" },
      { citation: "Antonarakis ES et al. AR-V7 and resistance to enzalutamide and abiraterone in prostate cancer. N Engl J Med 2014.", id: "PMID:25184630" },
      { citation: "Robinson D et al. Integrative clinical genomics of advanced prostate cancer. Cell 2015.", id: "PMID:26000489" },
      { citation: "Fizazi K et al. Darolutamide in Nonmetastatic, Castration-Resistant Prostate Cancer (ARAMIS). N Engl J Med 2019.", id: "PMID:30763142" },
      { citation: "Sartor O et al. Lutetium-177-PSMA-617 for Metastatic Castration-Resistant Prostate Cancer (VISION). N Engl J Med 2021.", id: "PMID:34161051" },
      { citation: "Gao X et al. Phase I/II Study of Bavdegalutamide, a PROTAC AR Degrader, in mCRPC. J Clin Oncol 2026.", id: "PMID:42854175" }
    ]
  },

  // =========================================================================
  // 21. BCR-ABL1 (PHILADELPHIA CHROMOSOME FUSION)
  // =========================================================================
  {
    id: "bcr_abl",
    rank: 21,
    symbol: "BCR-ABL",
    proteinName: "BCR-ABL1 Chimeric Non-Receptor Tyrosine Kinase (p210 / p190)",
    roleType: "gas_pedal",
    roleLabel: "Oncogene (Chromosomal Translocation Fusion Kinase)",
    familyAndPathwayContext:
      "ABL non-receptor tyrosine kinase family (ABL1, ABL2/ARG — 2 of ~32 human non-receptor TKs and ~518 total kinases) · Translocation-activated fusion kinase driving STAT5, RAS/MAPK & PI3K/AKT in hematopoietic progenitors",
    subcellularLocation: "Cytoplasm (retains BCR coiled-coil oligomerization; loses ABL1 nuclear shuttling control)",
    molecularWeightKda: "210.0 (p210 CML fusion; WT ABL1 122.9 / BCR 142.8)",
    oligomerState: "Constitutive homotetramer driven by BCR N-terminal coiled-coil domain",
    physicalSizeNm: "12.5 (fusion kinase core & oligomer)",
    druggabilityRating: "Gold Standard (Origin Story of Precision Oncology — 4 Generations From Imatinib to Allosteric Asciminib)",
    oneLineHook: "The Philadelphia chromosome t(9;22) rips off ABL1's natural myristoyl safety latch to create CML—launching the 25-year blueprint of modern targeted oncology from Gleevec (2001) through T315I gatekeeper escape to the allosteric STAMP inhibitor asciminib.",
    overview:
      "BCR-ABL1 is the genesis chapter of targeted cancer therapy. In 1960, Nowell and Hungerford spotted a tiny abnormal chromosome in chronic myeloid leukemia (CML)—the Philadelphia chromosome—later proven by Janet Rowley to be a reciprocal translocation t(9;22)(q34;q11) fusing BCR onto the ABL1 tyrosine kinase (~95% of CML and ~20–30% of adult ALL). Normally, ABL1 stays tightly clamped OFF by an N-terminal lipid tail (myristoyl group) that plugs into a deep hydrophobic pocket on the bottom of its kinase C-lobe, snapping its SH3 and SH2 domains shut like a padlock. The t(9;22) translocation chops off that myristoyl safety cap and welds on BCR's coiled-coil oligomerization domain—forcing BCR-ABL1 tetramers to trans-autophosphorylate permanently and flood myeloid stem cells with STAT5, RAS/MAPK, and PI3K/AKT survival signals. When Brian Druker and Novartis proved in 2001 that a single rational oral pill—imatinib (Gleevec)—could turn a fatal leukemia into a near-normal lifespan (~83% 10-year survival), oncology changed forever. Yet BCR-ABL1 also wrote the entire textbook on kinase resistance and medicinal chemistry: 2nd-gen ATP-site inhibitors (dasatinib, nilotinib) fixed most mutations except the bulky T315I 'gatekeeper'; 3rd-gen ponatinib threaded a rigid triple-bond past T315I at the steep price of arterial occlusive heart attacks/strokes; and finally 4th-gen asciminib (Scemblix) solved the puzzle cleanly by mimicking ABL1's missing natural myristoyl tail—locking the kinase shut from a completely separate allosteric pocket.",
    normalLifecycle: {
      summary: "Wild-type c-ABL1 is an auto-inhibited cytoplasmic/nuclear kinase kept tightly locked by its N-terminal myristoyl cap and SH3/SH2 clamp until DNA damage or cytoskeletal cues transiently release it.",
      steps: [
        {
          title: "1. Myristoyl-Pocket Auto-Inhibition",
          actor: "ABL1 N-Terminal Myristoyl Tail → C-Lobe Myristoyl Pocket",
          detail: "In wild-type ABL1b, a covalently attached 14-carbon myristate lipid tail inserts deep into a hydrophobic pocket in the kinase C-lobe, bending helix αI into a tight conformation."
        },
        {
          title: "2. SH3–SH2 Backside Clamping",
          actor: "ABL1 SH3 + SH2 Domains + Kinase Domain",
          detail: "The bent αI helix allows the SH3 and SH2 regulatory domains to dock firmly against the back of the kinase domain, holding the catalytic cleft rigid and inactive."
        },
        {
          title: "3. Regulated Transient Activation",
          actor: "Phosphorylation (Tyr412 / Tyr245) & Adapter Unclamping",
          detail: "Only when physiological signals (integrin adhesion, growth factors, or ATM-mediated DNA damage) displace SH3/SH2 does ABL1 briefly open and phosphorylate substrates."
        },
        {
          title: "4. Controlled Homeostasis & DNA-Damage Apoptosis",
          actor: "Nuclear c-ABL1 + p73 / Cytoskeletal Substrates",
          detail: "Wild-type ABL1 shuttles between cytoplasm and nucleus to regulate actin remodeling and DNA-damage checkpoint arrest before snapping back shut."
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: "t(9;22)(q34;q11) BCR-ABL1 p210 / p190 Fusion (Truncal)",
          class: "Loss of Myristoyl Auto-Inhibition + Forced Oligomerization",
          freqNote: "~95% of CML (p210); ~20–30% of adult ALL (mostly p190)",
          effect: "Deletes ABL1's N-terminal myristoyl cap and replaces it with BCR's coiled-coil tetramerization domain plus Tyr177 (GRB2 docking site), locking kinase activity permanently ON."
        },
        {
          variant: "ABL1 T315I (Gatekeeper Mutation)",
          class: "ATP-Pocket Steric Clash & H-Bond Loss",
          freqNote: "~15–20% of TKI-resistant CML; resistant to ALL 1st- and 2nd-gen ATP inhibitors",
          effect: "Replaces threonine-315 at the back of the ATP pocket with bulky, hydrophobic isoleucine—breaking a critical hydrogen bond required by imatinib/dasatinib/nilotinib and sterically blocking drug entry while keeping ATP binding intact."
        },
        {
          variant: "P-Loop & Catalytic Mutants (Y253H, E255K/V, F317L, F359V)",
          class: "Conformational Destabilization / ATP-Site Resistance",
          freqNote: "~40–50% of acquired imatinib resistance; largely overcome by 2nd-gen TKIs",
          effect: "Destabilize the inactive DFG-out conformation required by Type-II imatinib (P-loop mutants) or directly contact 2nd-gen inhibitors (F317L vs dasatinib; Y253H/E255K/F359V vs nilotinib)."
        },
        {
          variant: "Myristoyl-Pocket Mutants (A337V, P465S, V468F)",
          class: "Allosteric STAMP Resistance",
          freqNote: "Rare acquired escape under asciminib monotherapy (completely distinct from ATP-site mutations)",
          effect: "Sterically block asciminib in the C-lobe myristoyl pocket while leaving the ATP pocket sensitive—making dual ATP-site + STAMP combinations structurally non-overlapping."
        }
      ],
      summary: "BCR-ABL1 constitutively fires cytoplasmic survival and proliferation cascades in hematopoietic stem cells, expanding myeloid blasts while Darwinian drug pressure selects ATP-pocket or gatekeeper mutations.",
      steps: [
        {
          title: "1. Forced Coiled-Coil Oligomerization",
          actor: "BCR-ABL1 Homotetramer",
          detail: "Without the myristoyl cap and forced together by BCR's coiled-coil domain, ABL1 kinase domains trans-autophosphorylate Tyr412 in the activation loop and Tyr177 in BCR continuously."
        },
        {
          title: "2. Triple Oncogenic Output (STAT5 / RAS / PI3K)",
          actor: "STAT5 + GRB2–SOS–RAS + CRKL–PI3K–AKT",
          detail: "Phosphorylated BCR-ABL1 directly activates STAT5 (anti-apoptotic BCL-XL/MCL1), recruits GRB2 at Tyr177 to ignite RAS/MAPK, and activates PI3K/AKT/mTOR—abolishing growth-factor dependence."
        },
        {
          title: "3. Chronic Phase Expansion → Blast Crisis Drift",
          actor: "Genomic Instability + ROS",
          detail: "Untreated chronic-phase CML accumulates massive mature myeloid cells over 3–5 years before acquiring secondary hits (TP53, RUNX1, ASXL1, IKZF1) that precipitate fatal acute blast crisis."
        },
        {
          title: "4. Gatekeeper Escape & Allosteric Re-Locking",
          actor: "T315I Selection → Ponatinib vs. Asciminib",
          detail: "ATP-site TKIs select T315I clones that cannot bind 1st/2nd-gen drugs—until allosteric asciminib plugs the untouched myristoyl pocket and re-clamps SH3/SH2 shut."
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy: "First we jammed a wedge into the fuel intake (ATP pocket—imatinib); when the tumor bolted a steel grate across the intake (T315I), chemists found the engine's original factory keyway on the underside (myristoyl pocket—asciminib) to lock the whole motor off cleanly.",
      pocketDetails: "BCR-ABL1 taught oncology every foundational lesson of kinase structural biology: (1) **Conformational selectivity (Type II vs Type I):** Imatinib succeeded by recognizing ABL1's rare inactive DFG-out conformation (Type II), achieving remarkable selectivity over closely related SRC kinases—whereas dasatinib binds the active DFG-in state (Type I), giving 300× higher potency but hitting SRC/PDGFR/c-KIT off-target (pleural effusions!). (2) **The Gatekeeper Dilemma:** Mutating Thr315→Ile315 blocks the hydrophobic back-pocket access channel for imatinib, dasatinib, nilotinib, and bosutinib. Ponatinib solved T315I using a skinny linear carbon–carbon triple bond (ethynyl linker) that threads past Ile315—but that sleek geometry also fit into VEGFR2, FGFR, and TIE2, causing life-threatening arterial thrombosis. (3) **Allosteric Mastery (STAMP):** Because the C-lobe myristoyl pocket is nearly unique to ABL1/ABL2 across the entire ~518-kinase human kinome, asciminib achieves surgical kinome selectivity AND zero steric overlap with T315I—even enabling synergistic dual-pocket clamping with ATP-site TKIs!",
      defaultStructureKey: "bcr_abl_imatinib",
      additionalStructureKeys: []
    },
    cancers: [
      {
        organId: "blood_marrow",
        cancerName: "Chronic Myeloid Leukemia (CML)",
        prevalencePct: 95,
        note: "Hallmark founding driver present in ~95% of CML cases (p210 isoform); transformed from fatal 3–5 yr survival to near-normal life expectancy and treatment-free remission (TFR) in deep responders."
      },
      {
        organId: "blood_marrow",
        cancerName: "Philadelphia-Positive Acute Lymphoblastic Leukemia (Ph+ ALL)",
        prevalencePct: 25,
        note: "Present in ~20–30% of adult ALL and ~3–5% of pediatric ALL (predominantly p190 isoform); TKI + blinatumomab regimens are replacing intensive chemo."
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: "abl_stat5",
          label: "STAT5 Direct Phosphorylation",
          relation: "Direct BCR-ABL1 kinase substrate driving myeloid survival",
          direction: "up",
          detail: "BCR-ABL1 directly phosphorylates STAT5 on Tyr694 independently of JAK2, turning on anti-apoptotic BCL-XL and MCL1."
        },
        {
          id: "bcr_grb2",
          label: "BCR Tyr177 → GRB2–GAB2–SOS",
          relation: "Autophosphorylated BCR docking site recruiting RAS & PI3K adapters",
          direction: "up",
          detail: "Tyr177 on the BCR portion is essential for leukemogenesis, bridging directly to both RAS/ERK and PI3K/AKT."
        },
        {
          id: "abl_crkl",
          label: "CRKL / Paxillin Cytoskeletal Axis",
          relation: "Direct ABL1 substrate altering marrow adhesion & trafficking",
          direction: "up",
          detail: "Phospho-CRKL serves as the classic pharmacodynamic biomarker of BCR-ABL1 kinase inhibition and disrupts integrin adhesion to bone marrow stroma."
        }
      ],
      secondDegree: [
        {
          id: "bclxl_survival",
          label: "BCL-XL / MCL1 Apoptosis Blockade",
          parentIds: ["abl_stat5"],
          direction: "up",
          detail: "Keeps leukemic progenitors and CML leukemic stem cells (LSCs) alive despite DNA damage."
        },
        {
          id: "ras_pi3k_prolif",
          label: "RAS–RAF–ERK & PI3K–AKT–mTOR",
          parentIds: ["bcr_grb2", "abl_crkl"],
          direction: "up",
          detail: "Drives cytokine-independent myeloid proliferation and elevated metabolic ROS."
        },
        {
          id: "lsc_quiescence",
          label: "Quiescent CML Leukemic Stem Cells (LSCs)",
          parentIds: ["abl_stat5", "abl_crkl"],
          direction: "up",
          detail: "A tiny pool of quiescent CD34+CD38− LSCs can survive TKI monotherapy via kinase-independent bone marrow niche signals (Wnt/β-catenin, Hedgehog, BCL2)."
        }
      ],
      thirdDegree: [
        {
          id: "dual_pocket_hook",
          label: "Dual-Pocket Allosteric + ATP Clamping",
          parentIds: ["ras_pi3k_prolif", "bclxl_survival"],
          direction: "up",
          therapeuticHook: "Combining STAMP myristoyl-pocket inhibitor asciminib with low-dose ATP-site TKIs (imatinib/dasatinib/nilotinib) suppresses compound resistance mutations because escape requires simultaneous mutations in two distant pockets.",
          detail: "Preclinical and early clinical studies (PMID:40204896) show dual-site clamping prevents single-point-mutation escape in refractory Ph+ leukemias."
        },
        {
          id: "tfr_cure_hook",
          label: "Deep Molecular Response (MR4.5) & Treatment-Free Remission",
          parentIds: ["lsc_quiescence"],
          direction: "up",
          therapeuticHook: "Frontline potent/clean inhibitors (asciminib ASC4FIRST, 2nd-gen TKIs) achieve deep molecular responses (BCR-ABL1 ≤0.0032%) enabling ~40–50% of eligible patients to safely stop lifelong pills altogether (functional cure).",
          detail: "Achieving rapid deep remission before clonal evolution is the primary clinical gateway to drug-free survival."
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 1,
        strength: "Moderate",
        mechanism: "CML blasts and leukemic stem cells upregulate PD-L1 via STAT5/MYC signaling, though deep TKI reduction of leukemic burden often restores endogenous anti-leukemia T-cell and NK-cell surveillance needed for treatment-free remission."
      },
      {
        trickId: 7,
        strength: "Moderate",
        mechanism: "Untreated chronic-phase CML expands immunosuppressive myeloid-derived suppressor cells (MDSCs) derived directly from the Philadelphia-positive myeloid clone itself."
      }
    ],
    biotechBattlefield: [
      {
        modality: "1st-Gen Type-II ATP-Site TKI",
        drugName: "Imatinib (Gleevec / STI571)",
        company: "Novartis (Generic)",
        era: "2001–Present (IRIS Phase 3)",
        status: "FDA Approved",
        mechanism: "Oral Type-II ATP-competitive inhibitor binding ABL1 in its inactive DFG-out conformation (also inhibits KIT and PDGFR).",
        clinicalOutcome: "FDA approved May 2001 (fast-tracked in <3 months). Landmark IRIS Phase 3 (NCT00006343, NEJM 2003 & 2017) delivered 83.3% 10-year overall survival—transforming CML from a death sentence into a manageable chronic condition.",
        whySucceededOrFailed: "The single most influential proof-of-concept in precision oncology: targeting a truncal founding kinase driver produces durable multi-decade remissions. Main limitations: slower molecular responses than newer TKIs and resistance via >50 kinase-domain mutations.",
        sideEffects: "Periorbital and peripheral edema, muscle cramps, nausea/diarrhea, fatigue, mild cytopenias; remarkably safe over >20 years of chronic exposure.",
        refs: ["NCT00006343", "PMID:12637609", "PMID:28273028"]
      },
      {
        modality: "2nd-Gen ATP-Site TKIs",
        drugName: "Dasatinib (Sprycel) & Nilotinib (Tasigna)",
        company: "Bristol Myers Squibb / Novartis",
        era: "2006–Present (DASISION & ENESTnd)",
        status: "FDA Approved",
        mechanism: "High-potency oral ATP-competitive inhibitors (dasatinib: Type-I dual SRC/ABL1; nilotinib: refined Type-II DFG-out ABL1) overcoming almost all imatinib-resistant mutations except T315I.",
        clinicalOutcome: "DASISION (NCT00481247, NEJM 2010) and ENESTnd (NCT00471497, NEJM 2010) proved significantly higher/faster major and deep molecular response rates vs imatinib (e.g., 5-yr MMR 76% vs 64% for dasatinib), unlocking higher treatment-free remission rates.",
        whySucceededOrFailed: "Greatly deepened molecular remissions and rescued imatinib-resistant clones, *but* off-target kinome promiscuity introduced chronic organ toxicities and neither drug could touch the T315I gatekeeper.",
        sideEffects: "**Dasatinib:** pleural effusion (~28%, SRC/PDGFR off-target), pulmonary arterial hypertension (rare, serious), thrombocytopenia. **Nilotinib:** peripheral/coronary arterial occlusive events (~10–16% long-term), QTc prolongation, hyperglycemia, pancreatitis, fasting dosing requirement.",
        refs: ["NCT00481247", "NCT00471497", "PMID:20525995", "PMID:20525993", "PMID:33414482"]
      },
      {
        modality: "3rd-Gen Ethynyl-Linker Pan-BCR-ABL1 TKI",
        drugName: "Ponatinib (Iclusig)",
        company: "Ariad / Takeda",
        era: "2012–Present (PACE & OPTIC)",
        status: "FDA Approved",
        mechanism: "Oral Type-II TKI engineered with a slender carbon–carbon triple-bond (ethynyl) linker that threads cleanly past the bulky Ile315 gatekeeper side chain.",
        clinicalOutcome: "PACE Phase 2 (NCT01207440, NEJM 2013 & Blood 2018) achieved 56% MCyR overall and **70% MCyR in T315I-mutant CML-CP**—the first pill to conquer T315I! Also approved in Ph+ ALL.",
        whySucceededOrFailed: "Triumph of structure-based chemistry against T315I, *but* potent off-target inhibition of vascular VEGFR/FGFR/TIE2 caused severe arterial occlusive toxicity (~25–31% cumulative in PACE), triggering a temporary 2013 FDA market suspension and forcing response-guided dose de-escalation (45 mg → 15 mg in OPTIC).",
        sideEffects: "**Black-box warning:** arterial occlusive events (myocardial infarction, stroke, peripheral ischemia), venous thromboembolism, heart failure, severe hypertension, pancreatitis, hepatotoxicity.",
        refs: ["NCT01207440", "PMID:24180494", "PMID:29567798"]
      },
      {
        modality: "4th-Gen Allosteric STAMP (Myristoyl-Pocket) Inhibitor",
        drugName: "Asciminib (Scemblix / ABL001)",
        company: "Novartis",
        era: "2021–2026 (ASCEMBL & ASC4FIRST)",
        status: "FDA Approved",
        mechanism: "First-in-class allosteric inhibitor binding the ABL1 C-lobe myristoyl pocket (completely distant from the ATP catalytic site), restoring native SH3/SH2 auto-inhibitory clamping across WT and T315I BCR-ABL1.",
        clinicalOutcome: "FDA approved Oct 2021 for 3L+ CML-CP and T315I (ASCEMBL Phase 3, NCT03106779: doubled 24-wk MMR vs bosutinib, 25.5% vs 13.2%). Granted FDA accelerated approval Oct 29, 2024 for **newly diagnosed 1L CML-CP** based on Phase 3 ASC4FIRST (NCT04971226, NEJM 2024: 48-wk MMR **67.7% vs 49.0%** vs investigator-selected TKIs!).",
        whySucceededOrFailed: "Architectural masterpiece: abandoning the crowded ATP pocket for ABL1's unique allosteric myristoyl pocket delivered simultaneous T315I coverage, superior frontline efficacy, AND dramatically lower off-target cardiovascular/pleural toxicity than 2nd/3rd-gen TKIs.",
        sideEffects: "Thrombocytopenia, neutropenia, asymptomatic pancreatic lipase/amylase elevations, mild hypertension, fatigue; significantly fewer Grade ≥3 AEs and discontinuations (4.5% vs 11.1% in ASC4FIRST) than standard ATP-site TKIs.",
        refs: ["NCT03106779", "NCT04971226", "PMID:34407542", "PMID:38820078"]
      }
    ],
    animationArchetype: "allosteric_kinase",
    keyReferences: [
      { citation: "O'Brien SG et al. Imatinib compared with interferon and low-dose cytarabine for newly diagnosed chronic-phase CML (IRIS). N Engl J Med 2003.", id: "PMID:12637609" },
      { citation: "Hochhaus A et al. Long-Term Outcomes of Imatinib Treatment for Chronic Myeloid Leukemia (10-Year IRIS). N Engl J Med 2017.", id: "PMID:28273028" },
      { citation: "Cortes JE et al. A phase 2 trial of ponatinib in Philadelphia chromosome-positive leukemias (PACE). N Engl J Med 2013.", id: "PMID:24180494" },
      { citation: "Réa D et al. A phase 3, open-label, randomized study of asciminib, a STAMP inhibitor, vs bosutinib in CML (ASCEMBL). Blood 2021.", id: "PMID:34407542" },
      { citation: "Hochhaus A et al. Asciminib in Newly Diagnosed Chronic Myeloid Leukemia (ASC4FIRST). N Engl J Med 2024.", id: "PMID:38820078" },
      { citation: "Apperley JF et al. 2025 European LeukemiaNet recommendations for the management of chronic myeloid leukemia. Leukemia 2025.", id: "PMID:40646132" }
    ]
  },

  // =========================================================================
  // 22. NF2 / YAP1 / TEAD (HIPPO PATHWAY)
  // =========================================================================
  {
    id: "nf2_yap_tead",
    rank: 22,
    symbol: "NF2/YAP/TEAD",
    proteinName: "Merlin (NF2) Tumor Suppressor & YAP1/TAZ–TEAD1–4 Transcriptional Switch",
    roleType: "brake_to_gas",
    roleLabel: "Missing Hippo Brake → Transcriptional Activation (NF2 Loss → YAP1/TEAD)",
    familyAndPathwayContext:
      "Hippo mechanosensing & organ-size pathway (NF2/Merlin scaffold → MST1/2 → LATS1/2 kinases restraining 2 paralogous co-activators YAP1/TAZ & 4 TEAD1–4 TFs) · Parallel growth-restraint network alongside WNT, MAPK, PI3K/AKT & RB1/TP53",
    subcellularLocation: "Cell Cortex (NF2/Merlin) → Cytoplasm (LATS1/2–14-3-3) → Nucleus (YAP1/TAZ–TEAD1–4)",
    molecularWeightKda: "69.7 (NF2) / 54.5 (YAP1) / 47.9 (TEAD1)",
    oligomerState: "Monomeric TEAD1–4 bound 1:1 to intrinsically disordered YAP1 or TAZ on enhancer DNA",
    physicalSizeNm: "6.4 (TEAD–YAP core complex)",
    druggabilityRating: "Cracked (2025–2026) via TEAD Auto-Palmitoylation Lipid Pocket & Direct PPI Disruptors",
    oneLineHook: "Losing the NF2 (Merlin) contact-inhibition brake unleashes disordered YAP1/TAZ to drive mesothelioma and EGFR/KRAS drug-tolerant persisters—cracked by drugging TEAD's hidden central palmitate pocket with UACR-guided intermittent dosing.",
    overview:
      "How does an organ know when to stop growing once its cells touch each other? The Hippo tumor-suppressor pathway is biology's organ-size ruler and mechanosensor. At cell-cell junctions, the scaffold protein Merlin (encoded by NF2) activates a two-tier kinase cascade (MST1/2 → LATS1/2) that phosphorylates the transcriptional co-activators YAP1 and TAZ (WWTR1), chaining them in the cytoplasm to 14-3-3 proteins for destruction. When NF2 is mutated or deleted—the defining hallmark of malignant pleural mesothelioma (~40–50% NF2-mutant and ~70% Merlin-deficient), neurofibromatosis type 2 schwannomas, meningiomas, and subsets of renal/sarcoma cancers—or when solid tumors experience stiff extracellular matrix or targeted-therapy stress (EGFR osimertinib or KRAS/RAS(ON) inhibitors), the Hippo brake collapses. Unphosphorylated YAP1/TAZ flood into the nucleus and latch onto TEAD1–4 transcription factors, switching on anti-apoptotic, pro-proliferative, and drug-tolerant persister (DTP) genes (CTGF/CCN2, CYR61/CCN1, AXL, BIRC5/survivin, PD-L1). Because YAP1/TAZ are floppy disordered ribbons, the Hippo pathway looked undruggable for a decade—until structural biologists discovered that TEAD1–4 harbor a deep, druggable **central hydrophobic auto-palmitoylation pocket**! In 2025–2026, Vivace's VT3989 (palmitate-pocket blocker) and Novartis's IAG933 (direct YAP:TEAD PPI disruptor) delivered the first clinical proof-of-concept in refractory mesothelioma—while teaching a pivotal translational lesson: continuous TEAD blockade triggers reversible on-target kidney podocyte albuminuria, cleanly solved by intermittent dosing and urine albumin-to-creatinine ratio (UACR) monitoring.",
    normalLifecycle: {
      summary: "In intact, confluent healthy tissues, Merlin (NF2) senses cell-cell contact and activates the LATS1/2 kinase brake to trap YAP1/TAZ in the cytoplasm, permitting nuclear TEAD activation only during transient wound repair.",
      steps: [
        {
          title: "1. Contact Inhibition Sensing at the Cortex",
          actor: "NF2 (Merlin) + Angiomotin / Adherens Junctions",
          detail: "When healthy epithelial or mesothelial cells pack tightly together, Merlin assembles signaling scaffolds at the plasma membrane to recruit MST1/2–SAV1 and LATS1/2–MOB1."
        },
        {
          title: "2. Hippo Kinase Cascade Phosphorylation",
          actor: "MST1/2 → LATS1/2 → YAP1 (Ser127) / TAZ (Ser89)",
          detail: "Active LATS1/2 phosphorylates YAP1 on five HXRXXS motifs—chiefly Ser127 (creating a 14-3-3 docking site) and Ser381 (priming CK1δ/ε and SCFβ-TrCP ubiquitylation)."
        },
        {
          title: "3. Cytoplasmic Sequestration & Destruction",
          actor: "p-YAP1 + 14-3-3 → Proteasome",
          detail: "Phosphorylated YAP1/TAZ remain trapped outside the nucleus or destroyed, leaving DNA-bound TEAD1–4 paired with the repressor VGLL4 so growth genes stay silent."
        },
        {
          title: "4. Reversible Organ Repair & Podocyte Maintenance",
          actor: "Physiological YAP/TEAD Pulses (Kidney Podocytes, Liver)",
          detail: "Low-level baseline YAP/TEAD tone is strictly required in healthy adult kidney glomerular podocytes to preserve slit-diaphragm cytoskeletal integrity—explaining why continuous potent TEAD inhibition causes reversible proteinuria."
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: "NF2 Biallelic Truncating Mutations / 22q12 Deletion",
          class: "Hippo Upstream Brake Loss",
          freqNote: "~40–50% of malignant pleural mesothelioma (plus epigenetic/IHC Merlin loss in ~70%), ~100% NF2 schwannomas, ~50% meningiomas",
          effect: "Eliminates Merlin cortical scaffolding, collapsing LATS1/2 phosphorylation and unleashing permanent nuclear YAP1/TAZ–TEAD transcription."
        },
        {
          variant: "LATS1 / LATS2 Loss-of-Function Mutations",
          class: "Core Hippo Kinase Brake Loss",
          freqNote: "~10–15% of mesothelioma (often mutually exclusive with NF2), subsets of renal & squamous tumors",
          effect: "Directly removes the kinase that phosphorylates YAP1 Ser127, driving constitutive nuclear YAP accumulation."
        },
        {
          variant: "YAP1–TFE3 / WWTR1(TAZ)–CAMTA1 Fusions",
          class: "Constitutive Oncogenic Coactivator Fusions",
          freqNote: ">90% of epithelioid hemangioendothelioma (EHE)",
          effect: "Fuses YAP1/TAZ directly to nuclear transcription-factor partners that evade LATS1/2 cytoplasmic trapping, enforcing relentless TEAD-driven vascular sarcoma growth."
        },
        {
          variant: "Non-Genetic Adaptive YAP/TEAD Activation (Persister Switch)",
          class: "Targeted-Therapy Adaptive Escape",
          freqNote: "Ubiquitous escape program in EGFR-mutant NSCLC (osimertinib) and KRAS-mutant PDAC/NSCLC/CRC (KRAS/RAS(ON) inhibitors)",
          effect: "Even with wild-type NF2, MAPK/EGFR blockade triggers cytoskeletal remodeling and epigenetic YAP1 activation, launching a senescent-like drug-tolerant persister (DTP) state that blocks apoptosis via SLUG/BMF suppression."
        }
      ],
      summary: "Genetic Hippo loss (NF2/LATS1-2) or adaptive MAPK-inhibitor stress floods the nucleus with YAP1/TAZ, displacing VGLL4 from palmitoylated TEAD1–4 to lock on survival, EMT, and drug-persister programs.",
      steps: [
        {
          title: "1. Collapse of LATS1/2 Phosphorylation",
          actor: "NF2/Merlin Loss or Adaptive Mechanotransduction",
          detail: "Without active LATS1/2, unphosphorylated YAP1 and TAZ escape 14-3-3 binding and accumulate densely inside the nucleus."
        },
        {
          title: "2. Palmitoylated TEAD1–4 Super-Enhancer Assembly",
          actor: "Nuclear YAP1/TAZ + Auto-Palmitoylated TEAD1–4 + AP-1",
          detail: "TEAD1–4 carry an essential S-palmitoyl fatty acid covalently attached inside their central hydrophobic cavity (Cys359 in TEAD1). This lipid stabilizes TEAD's fold so YAP1/TAZ wrap tightly around three surface interfaces and cooperate with AP-1 (FOS/JUN) on enhancers."
        },
        {
          title: "3. Anti-Apoptotic & Mesenchymal Reprogramming",
          actor: "CTGF, CYR61, AXL, BIRC5, SLUG, PD-L1",
          detail: "YAP–TEAD turns on AXL receptor tyrosine kinase, survivin (BIRC5), and SLUG—suppressing the pro-apoptotic BH3-only protein BMF so cancer cells shrug off chemotherapy, EGFR TKIs, and KRAS inhibitors."
        },
        {
          title: "4. Immune Suppression & Fibrotic Stiffening",
          actor: "YAP-Driven PD-L1, CXCL5/CCL2 & ECM Stiffness Feed-Forward Loop",
          detail: "CTGF/CYR61 stiffen the surrounding collagen matrix, which mechanically activates even more nuclear YAP in a self-reinforcing positive feedback loop."
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy: "YAP1 wraps around TEAD like a wet shoelace tied across a flat surfboard (~1,300 Å² PPI)—seemingly undruggable until crystallographers spotted a deep hydrophobic grease tunnel buried inside the surfboard itself (the TEAD auto-palmitoylation pocket).",
      pocketDetails: "YAP1/TAZ are intrinsically disordered, and their interaction with TEAD spans three shallow surface interfaces (Interfaces 1, 2, and 3) historically deemed impossible for small molecules. Structural biology cracked the Hippo pathway via two brilliant, complementary pockets on TEAD1–4: (1) **The Central Lipid / Auto-Palmitoylation Pocket:** Chan et al. (Nat Chem Biol 2016) proved that TEADs self-catalyze palmitoylation of a conserved buried cysteine inside an unusually deep, hydrophobic ~500 Å³ internal cavity. Small molecules (Vivace's VT3989) slip into this lipid pocket, block palmitoylation, allosterically destabilize TEAD–YAP binding, and shut down transcription cleanly. (2) **Direct Interface-3 Ω-Loop PPI Pocket:** Novartis's IAG933 directly wedges into the tightest hot-spot pocket of Interface 3 on TEAD's outer surface, physically prying YAP and TAZ off TEAD without needing palmitate displacement. Crucially, clinical trials revealed that **schedule & selectivity physics** are the true gatekeeper: narrow TEAD1-only blockade (IK-930) lacked monotherapy potency, whereas continuous pan-TEAD dosing damaged kidney podocytes (reversible albuminuria)—making **intermittent UACR-monitored pan-TEAD dosing** the winning translational playbook.",
      defaultStructureKey: "tead_yap",
      additionalStructureKeys: []
    },
    cancers: [
      {
        organId: "lung",
        cancerName: "Malignant Pleural Mesothelioma & EGFR/KRAS-Persister NSCLC",
        prevalencePct: 45,
        note: "NF2/LATS1-2 genetic loss in ~45–50% of mesothelioma (~70% Merlin IHC-negative); plus non-genetic YAP/TEAD adaptive activation driving osimertinib & KRAS-inhibitor persisters in NSCLC."
      },
      {
        organId: "brain",
        cancerName: "Meningioma & NF2 Vestibular Schwannoma",
        prevalencePct: 50,
        note: "~50% of sporadic meningiomas and virtually 100% of NF2-syndrome schwannomas are driven by biallelic NF2 loss."
      },
      {
        organId: "bone_soft_tissue",
        cancerName: "Epithelioid Hemangioendothelioma (EHE) & Sarcomas",
        prevalencePct: 90,
        note: ">90% of EHE harbor WWTR1(TAZ)–CAMTA1 or YAP1–TFE3 fusions; YAP/TEAD also activated in subsets of soft-tissue sarcomas."
      },
      {
        organId: "kidney",
        cancerName: "Papillary & Unclassified Renal Cell Carcinoma",
        prevalencePct: 12,
        note: "NF2 loss occurs in ~10–15% of Type 2 papillary and aggressive unclassified RCC."
      },
      {
        organId: "head_neck",
        cancerName: "Head & Neck / Cervical Squamous Carcinomas",
        prevalencePct: 15,
        note: "Frequent 11q22 (YAP1) focal amplification and FAT1 loss-of-function hyper-activating Hippo/TEAD signaling."
      },
      {
        organId: "pancreas",
        cancerName: "KRAS-Inhibitor-Escaping Pancreatic Ductal Adenocarcinoma",
        prevalencePct: 20,
        note: "YAP1 amplification/activation is a premier bypass mechanism allowing PDAC cells to survive KRAS/RAS(ON) blockade."
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: "tead_ccn",
          label: "CTGF (CCN2) & CYR61 (CCN1)",
          relation: "Canonical direct YAP/TEAD transcriptional targets (primary PD biomarkers)",
          direction: "up",
          detail: "Matricellular proteins driving angiogenesis, ECM stiffening, and fibroblast activation; robustly suppressed in patient tumor biopsies by VT3989."
        },
        {
          id: "tead_axl",
          label: "AXL Receptor Tyrosine Kinase",
          relation: "Direct YAP/TEAD target driving EMT and TKI resistance",
          direction: "up",
          detail: "AXL activates PI3K/AKT and SRC survival signaling in mesothelioma and EGFR-TKI persisters."
        },
        {
          id: "tead_slug_birc5",
          label: "SLUG (SNAI2) & Survivin (BIRC5)",
          relation: "Direct YAP/TEAD anti-apoptotic & EMT regulators",
          direction: "up",
          detail: "YAP–TEAD–SLUG directly represses the pro-apoptotic gene BMF, preventing osimertinib- and KRASi-treated cells from dying."
        },
        {
          id: "tead_pdl1",
          label: "CD274 (PD-L1) & CXCL5",
          relation: "Direct YAP/TEAD immune-checkpoint & myeloid-recruiting targets",
          direction: "up",
          detail: "Directly induces PD-L1 on tumor surfaces and recruits CXCR2+ MDSCs."
        }
      ],
      secondDegree: [
        {
          id: "dtp_dormancy",
          label: "Drug-Tolerant Persister (DTP) Survival",
          parentIds: ["tead_slug_birc5", "tead_axl"],
          direction: "up",
          detail: "Cancer cells enter a reversible YAP-driven dormant state under EGFR/KRAS inhibition until secondary resistance mutations evolve (Kurppa et al., Cancer Cell 2020)."
        },
        {
          id: "ecm_stiffness",
          label: "Fibrotic ECM Mechanotransduction Loop",
          parentIds: ["tead_ccn"],
          direction: "up",
          detail: "Stiff collagen matrix activates RhoA/F-actin stress fibers, further inhibiting LATS1/2 and trapping YAP in the nucleus."
        },
        {
          id: "podocyte_homeo",
          label: "Healthy Renal Podocyte Cytoskeleton (On-Target Liability)",
          parentIds: ["tead_ccn", "tead_axl"],
          direction: "down",
          detail: "Continuous systemic TEAD suppression disrupts YAP-dependent podocyte foot-process maintenance in normal kidneys, causing reversible albuminuria (elevated UACR)."
        }
      ],
      thirdDegree: [
        {
          id: "uacr_schedule_hook",
          label: "Intermittent UACR-Guided Pan-TEAD Dosing",
          parentIds: ["podocyte_homeo", "ecm_stiffness"],
          direction: "up",
          therapeuticHook: "Vivace VT3989's 2-weeks-on / 2-weeks-off schedule (leveraging its ~9-day half-life) with prospective UACR monitoring slashes albuminuria from 22.2% → 4.9% while preserving 32% ORR / 10-month mPFS in refractory mesothelioma.",
          detail: "Proof that pharmacokinetic schedule engineering can cleanly separate tumor transcriptional arrest from reversible normal-podocyte proteinuria."
        },
        {
          id: "ras_egfr_combo_hook",
          label: "RAS(ON) / EGFR TKI + TEAD Persister Eradication",
          parentIds: ["dtp_dormancy"],
          direction: "up",
          therapeuticHook: "Pairing TEAD inhibitors (VT3989 or IAG933) with osimertinib (EGFR) or pan-RAS(ON) daraxonrasib prevents YAP-driven BMF repression—converting cytostatic persisters into deep apoptotic remissions.",
          detail: "Major next-generation combination arena emerging in 2026 now that RAS(ON) inhibitors are FDA-approved."
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 7,
        strength: "Primary",
        mechanism: "Nuclear YAP/TEAD induces CXCL5, CCL2, and CSF1 to recruit massive swarms of suppressive MDSCs and M2 macrophages into mesothelioma and Hippo-driven tumors."
      },
      {
        trickId: 6,
        strength: "Strong",
        mechanism: "YAP-driven CTGF/CYR61 and CAF activation weave stiff, fibrotic collagen barriers (especially in pleural mesothelioma) that physically exclude CD8+ T cells."
      },
      {
        trickId: 1,
        strength: "Moderate",
        mechanism: "YAP–TEAD directly binds the CD274 enhancer to upregulate surface PD-L1, suppressing T-cell cytotoxicity alongside myeloid exhaustion."
      },
      {
        trickId: 5,
        strength: "Strong",
        mechanism: "In small cell lung cancer (SCLC) and EGFR-mutant NSCLC, YAP1 induction marks non-neuroendocrine / mesenchymal lineage plasticity (e.g., SCLC-Y subtype losing DLL3 expression)."
      }
    ],
    biotechBattlefield: [
      {
        modality: "Oral Pan-TEAD Auto-Palmitoylation Inhibitor",
        drugName: "VT3989",
        company: "Vivace Therapeutics",
        era: "2021–2026 (Phase 1/2 → Phase 3)",
        status: "Active Clinical",
        mechanism: "First-in-class potent oral small molecule binding the central hydrophobic lipid pocket of TEAD1–4, blocking auto-palmitoylation and disrupting YAP/TAZ–TEAD transcription.",
        clinicalOutcome: "Published in Nature Medicine (Oct 2025, PMID:41111090; NCT04665206, N=172, 135 mesothelioma): delivered **26% ORR** across 47 mesothelioma pts at clinically optimized doses, rising to **32% ORR, 86% DCR, and 10-month mPFS** (n=22) with UACR-guided intermittent dosing (vs 5–8% salvage chemo!). Awarded FDA Orphan Drug & Fast Track; raised $140M Series E (Dec 2026) for Phase 3 mesothelioma + EGFR/RAS combos.",
        whySucceededOrFailed: "Cracked the Hippo pathway by pairing balanced pan-TEAD coverage with smart PK schedule engineering: shifting from continuous daily dosing (22.2% albuminuria) to **intermittent 2-weeks-on / 2-weeks-off** (50–100 mg QD, ~9-day half-life) with prospective UACR monitoring dropped albuminuria to 4.9% with zero irreversible kidney injury!",
        sideEffects: "Mostly Grade 1–2 reversible increased urine albumin:creatinine ratio (UACR ~31%), proteinuria (~28%), peripheral edema (~23%), fatigue (~20%), and nausea; rare Grade ≥3 TRAEs (8.7%), no renal impairment.",
        refs: ["NCT04665206", "PMID:41111090", "PMID:26900866"]
      },
      {
        modality: "Oral Direct YAP/TAZ:TEAD PPI Disruptor",
        drugName: "IAG933",
        company: "Novartis",
        era: "2021–2026 (Phase 1)",
        status: "Active Clinical",
        mechanism: "First-in-class oral small molecule that directly binds the Interface-3 Ω-loop pocket on the outer surface of all four TEAD isoforms—physically blocking YAP and TAZ docking without targeting the palmitate pocket.",
        clinicalOutcome: "Preclinical mechanism published in Nature Cancer (2024, PMID:38565920); ESMO 2025 first-in-human Phase 1 readout (NCT04857372, N=136, 83.8% mesothelioma) established 300 mg QD continuous MTD with 5.7% Grade ≥3 TRAEs and **16.6% ORR** in pleural mesothelioma (n=30), advancing into KRAS/EGFR/MAPK combos.",
        whySucceededOrFailed: "Proved that direct small-molecule disruption of a flat transcription-factor PPI is clinically feasible and well tolerated, opening a structurally orthogonal competitor to palmitate-pocket inhibitors.",
        sideEffects: "Low Grade ≥3 TRAEs (5.7% on continuous 300 mg QD); monitored for mild proteinuria/albuminuria, fatigue, and GI effects.",
        refs: ["NCT04857372", "PMID:38565920"]
      },
      {
        modality: "Oral TEAD1-Selective Auto-Palmitoylation Inhibitor",
        drugName: "IK-930",
        company: "Ikena Oncology",
        era: "2022–2024 (Phase 1)",
        status: "Failed / Halted",
        mechanism: "Isoform-selective oral TEAD1 auto-palmitoylation inhibitor engineered to spare TEAD2–4 in an attempt to eliminate kidney podocyte proteinuria.",
        clinicalOutcome: "Phase 1 trial (NCT05228015) was terminated by Ikena Oncology in 2024 after showing limited single-agent clinical antitumor activity in NF2-deficient mesothelioma and EHE.",
        whySucceededOrFailed: "Taught the field a decisive isoform-redundancy lesson: tumors readily compensate through TEAD2/3/4 when only TEAD1 is blocked, so balanced pan-TEAD inhibition with schedule-controlled UACR management (VT3989) outperformed narrow TEAD1 selectivity.",
        sideEffects: "Lower proteinuria than continuous pan-TEAD blockade, but insufficient clinical efficacy to justify continuation.",
        refs: ["NCT05228015"]
      },
      {
        modality: "TEAD Inhibitor + EGFR/KRAS Targeted Combinations",
        drugName: "VT3989 / IAG933 + Osimertinib or RAS(ON) Inhibitors",
        company: "Vivace / Novartis / Multi-Sponsor",
        era: "2024–2026 (Phase 1b/2)",
        status: "Active Clinical",
        mechanism: "Dual vertical/escape blockade: primary RTK/RAS inhibitor shuts down MAPK proliferation while TEAD inhibitor abolishes YAP/SLUG-mediated drug-tolerant persister (DTP) survival.",
        clinicalOutcome: "Active clinical expansion arms (NCT04665206 / NCT04857372) following landmark preclinical proof that YAP/TEAD blockade eradicates osimertinib and KRAS-inhibitor persisters (Kurppa et al., Cancer Cell 2020; Chapeau et al., Nat Cancer 2024).",
        whySucceededOrFailed: "Directly attacks the biggest first-generation targeted-therapy wall in EGFR and KRAS oncology—non-genetic drug-tolerant dormancy—requiring careful monitoring of overlapping GI/fatigue/renal toxicity.",
        sideEffects: "Combined profiles of partner TKIs (rash, diarrhea) plus monitored UACR/proteinuria and fatigue.",
        refs: ["PMID:31935369", "PMID:38565920", "NCT04665206"]
      }
    ],
    animationArchetype: "tf_amplifier",
    keyReferences: [
      { citation: "Chan P et al. Autopalmitoylation of TEAD proteins regulates transcriptional output of the Hippo pathway. Nat Chem Biol 2016.", id: "PMID:26900866" },
      { citation: "Kurppa KJ et al. Treatment-Induced Tumor Dormancy through YAP-Mediated Transcriptional Reprogramming of the Apoptotic Pathway. Cancer Cell 2020.", id: "PMID:31935369" },
      { citation: "Piccolo S et al. YAP/TAZ as master regulators in cancer: modulation, function and therapeutic approaches. Nat Cancer 2023.", id: "PMID:36564601" },
      { citation: "Chapeau EA et al. Direct and selective pharmacological disruption of the YAP-TEAD interface by IAG933. Nat Cancer 2024.", id: "PMID:38565920" },
      { citation: "Yap TA et al. YAP/TEAD inhibitor VT3989 in solid tumors: a phase 1/2 trial. Nature Medicine 2025.", id: "PMID:41111090" }
    ]
  },

  // =========================================================================
  // 23. KIT / PDGFRA
  // =========================================================================
  {
    id: "kit_pdgfra",
    rank: 23,
    symbol: "KIT/PDGFRA",
    proteinName: "Mast/Stem Cell Growth Factor Receptor (KIT / CD117) & PDGFRα",
    roleType: "gas_pedal",
    roleLabel: "Oncogene (Stuck Type III Receptor Tyrosine Kinases)",
    familyAndPathwayContext:
      "Type III receptor tyrosine kinase family (KIT, PDGFRA, PDGFRB, CSF1R, FLT3 — 5 of ~58 human RTKs) · Lineage-specific surface kinases feeding MAPK, PI3K/AKT & STAT circuits alongside ~53 other human RTKs",
    subcellularLocation: "Plasma Membrane (Transmembrane RTK; mutant forms also signal actively from Golgi/ER)",
    molecularWeightKda: "109.9 (KIT) / 122.7 (PDGFRA)",
    oligomerState: "Ligand-induced (or mutationally forced) transmembrane homodimer",
    physicalSizeNm: "15.0 (full extracellular + transmembrane + split kinase domain)",
    druggabilityRating: "High (5-Line Conformation-Matched TKI Ladder + Nov 2026 PEAK Breakthrough)",
    oneLineHook: "Mutually exclusive KIT and PDGFRA mutations drive ~85% of human GIST (and homologous canine mast cell tumors)—creating the definitive textbook of conformation-specific kinase engineering across exon 11, exon 13/14, and historically undruggable D816V/D842V activation-loop switches.",
    overview:
      "KIT (CD117) and PDGFRA are twin Type III receptor tyrosine kinases encoded side-by-side on chromosome 4q12 that normally control interstitial cells of Cajal (the gut's pacemaker cells), mast cells, melanocytes, and hematopoietic stem cells. Mutually exclusive gain-of-function mutations in KIT (~75–80%) or PDGFRA (~5–10%) drive ~85% of human gastrointestinal stromal tumors (GIST)—and, in a striking example of comparative cross-species oncology, homologous KIT exon 11 internal tandem duplications drive ~25–30% of canine mast cell tumors (treated with the veterinary TKI toceranib/Palladia). Before 2001, metastatic GIST was 100% chemotherapy-resistant with <1 year median survival. Imatinib revolutionized GIST overnight by binding the inactive DFG-out conformation of exon 11-mutant KIT—yet secondary polyclonal resistance inevitably erupts in two structurally incompatible camps inside the very same patient: **exon 13/14 ATP-pocket mutants** (V654A, T670I) versus **exon 17/18 activation-loop mutants** (D816V, N822K, Y823D, plus primary PDGFRA D842V) that snap the kinase permanently into the active DFG-in state! That conformational split drove a 25-year engineering ladder: sunitinib (hits exon 13/14, misses exon 17) → regorafenib (partial exon 17) → ripretinib (switch-control inhibitor locking the activation loop shut) → avapritinib (Type-I DFG-in inhibitor conquering PDGFRA D842V and KIT D816V systemic mastocytosis, tempered by BBB cognitive/bleeding risk) → and in November 2026, FDA approval of brain-sparing bezuclastinib + sunitinib (PEAK Phase 3), finally sealing BOTH resistance camps simultaneously in second-line GIST.",
    normalLifecycle: {
      summary: "Wild-type KIT and PDGFRA are held tightly closed by an autoinhibitory juxtamembrane (JM) domain wedged into the kinase cleft until Stem Cell Factor (SCF) or PDGF ligand triggers dimerization.",
      steps: [
        {
          title: "1. Juxtamembrane Wedge Auto-Inhibition",
          actor: "KIT Exon 11 JM Domain (Trp557–Lys558) + DFG-Out Activation Loop",
          detail: "In resting cells, the intracellular juxtamembrane hairpin inserts directly between the kinase N- and C-lobes, physically blocking the activation loop from swinging into its active catalytic position."
        },
        {
          title: "2. Extracellular Ligand Dimerization",
          actor: "Stem Cell Factor (SCF) → KIT Ig-like Domains D1–D5",
          detail: "Dimeric SCF binds extracellular domains D1–D3, bringing membrane-proximal domains D4–D5 into homotypic contact and aligning the two cytoplasmic kinase domains."
        },
        {
          title: "3. Juxtamembrane Release & Activation-Loop Flip",
          actor: "Trans-Autophosphorylation (Tyr568/570 → Tyr823)",
          detail: "Phosphorylation of the JM wedge pops it out of the cleft, freeing the activation loop (DFG-in) to achieve full catalytic velocity."
        },
        {
          title: "4. Regulated PI3K / MAPK / STAT3 Signaling",
          actor: "KIT/PDGFRA → PI3K–AKT, RAS–ERK, JAK–STAT, ETV1",
          detail: "Transiently maintains gut pacemaker cells (ICCs), mast-cell maturation, melanogenesis, and gametogenesis before c-CBL ubiquitylation terminates signaling."
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: "KIT Exon 11 Juxtamembrane (W557_K558del, V559D/A, L576P)",
          class: "Loss of Auto-Inhibitory Wedge (Primary Driver)",
          freqNote: "~65–70% of human GIST (homologous exon 11 ITDs drive ~25–30% of canine MCT)",
          effect: "Deletes or disrupts the JM autoinhibitory hairpin so KIT fires without SCF—yet leaves the DFG-out conformation accessible, explaining exquisite primary sensitivity to imatinib."
        },
        {
          variant: "KIT Exon 9 Extracellular Dimerization (A502_Y503dup)",
          class: "Constitutive D5 Dimerization (Primary Driver)",
          freqNote: "~8–10% of human GIST (predominantly small-bowel GIST)",
          effect: "Mimics ligand-induced extracellular D5 contact, driving ligand-independent dimerization and requiring double-dose imatinib (800 mg/day) for optimal PFS."
        },
        {
          variant: "KIT Exon 13/14 ATP Pocket (V654A, T670I Gatekeeper)",
          class: "Secondary Imatinib Resistance (ATP Binding Site)",
          freqNote: "~40–50% of secondary imatinib-resistant GIST clones",
          effect: "Sterically disrupts imatinib docking in the ATP pocket while retaining sensitivity to sunitinib."
        },
        {
          variant: "KIT Exon 17/18 Activation Loop (D816V/H, N822K, Y823D) & PDGFRA Exon 18 D842V",
          class: "Constitutive DFG-In Conformational Lock",
          freqNote: "PDGFRA D842V ~5–6% of GIST (100% imatinib-refractory); KIT D816V >90% of systemic mastocytosis & ~50% of imatinib-resistant GIST",
          effect: "Replaces the conserved activation-loop aspartate with bulky hydrophobic valine, locking the kinase permanently in the active DFG-in state—completely impervious to Type-II DFG-out inhibitors (imatinib, sunitinib)."
        }
      ],
      summary: "Primary exon 11/9 mutations ignite ETV1-driven GIST growth; under imatinib pressure, individual metastases diverge into mutually incompatible ATP-pocket (exon 13/14) and activation-loop (exon 17/18) subclones.",
      steps: [
        {
          title: "1. Ligand-Independent Signaling (Including Intracellular Golgi Pool)",
          actor: "Mutant KIT / PDGFRA + ETV1 Lineage TF",
          detail: "Mutant KIT signals relentlessly from both the plasma membrane and ER/Golgi compartments, activating ERK to stabilize ETV1—the lineage-specific transcription factor defining GIST identity."
        },
        {
          title: "2. Dramatic Initial Collapse on Type-II Imatinib",
          actor: "Imatinib → DFG-Out KIT Exon 11",
          detail: "Imatinib traps exon 11-mutant KIT in the inactive DFG-out state, halting ETV1/PI3K/MAPK survival and producing ~54% ORR and ~80%+ clinical benefit."
        },
        {
          title: "3. Polyclonal Secondary Escape Across Metastases",
          actor: "Exon 13/14 (V654A/T670I) vs. Exon 17/18 (D816/N822)",
          detail: "Different liver/peritoneal lesions in the SAME patient simultaneously evolve exon 13/14 ATP-site mutations AND exon 17/18 DFG-in activation-loop mutations—so no single 2nd-line TKI (like sunitinib alone) can suppress all lesions at once."
        },
        {
          title: "4. Dual-Conformation & Brain-Sparing Conquest",
          actor: "Type-I DFG-In (Avapritinib / Bezuclastinib) + Sunitinib or Switch-Control Ripretinib",
          detail: "Covering both exon 13/14 (sunitinib) and exon 17/18 (brain-sparing bezuclastinib) simultaneously in Phase 3 PEAK finally shut down polyclonal secondary escape."
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy: "A spring-loaded switchblade (the kinase activation loop) that different resistant metastases jam either at the handle (exon 13/14 ATP pocket) or locked fully open at the blade (exon 17/18 D816V / PDGFRA D842V)—plus a brain-penetration toxicity trap.",
      pocketDetails: "KIT and PDGFRA illustrate why 'one kinase pocket' actually represents two utterly different 3D drugs: **Type-II inhibitors** (imatinib, sunitinib, regorafenib) require the kinase's DFG motif to flip OUT into an inactive conformation, which works brilliantly on exon 11 but fails catastrophically on PDGFRA D842V and KIT D816V because Val842/Val816 thermodynamically locks the kinase DFG-IN! Engineers solved this three distinct ways: (1) **Type-I DFG-in active-state inhibitors** (avapritinib) bind the active conformation directly, achieving ~88% ORR in historically hopeless PDGFRA D842V GIST—*but* high CNS blood-brain barrier penetration caused on-target/off-target **cognitive impairment (~40% at 300 mg) and intracranial hemorrhage (~1–3%)**; (2) **Switch-control inhibitors** (ripretinib) wedge into the 'switch pocket' where the activation loop normally docks to physically force even mutant loops back into an inactive state; and (3) **Brain-sparing selective Type-I chemistry** (bezuclastinib) deliberately excludes the drug from the CNS (eliminating avapritinib's cognitive/ICH liability) while pairing cleanly with sunitinib to cover both exon 13/14 and exon 17/18 simultaneously!",
      defaultStructureKey: "kit_imatinib",
      additionalStructureKeys: []
    },
    cancers: [
      {
        organId: "stomach",
        cancerName: "Gastrointestinal Stromal Tumor (GIST — Gastric & Small Bowel)",
        prevalencePct: 85,
        note: "~75–80% KIT-mutant and ~5–10% PDGFRA-mutant (~85% combined); stomach (~60%) and small intestine (~30%) are the primary anatomic sites."
      },
      {
        organId: "blood_marrow",
        cancerName: "Systemic Mastocytosis & Core-Binding-Factor AML",
        prevalencePct: 90,
        note: "KIT D816V is the pathognomonic driver in >90% of adult systemic mastocytosis; KIT exon 8/17 mutations also occur in ~25–30% of t(8;21)/inv(16) CBF-AML."
      },
      {
        organId: "skin",
        cancerName: "Acral, Mucosal & Chronically Sun-Damaged Melanoma",
        prevalencePct: 15,
        note: "KIT point mutations/amplifications (e.g., L576P, K642E) occur in ~15–20% of acral and mucosal melanomas (distinct from cutaneous BRAF melanoma)."
      },
      {
        organId: "brain",
        cancerName: "Glioblastoma & Pediatric Diffuse Midline Glioma (PDGFRA)",
        prevalencePct: 13,
        note: "PDGFRA amplification/activating mutations occur in ~10–15% of adult GBM and ~20–30% of pediatric H3K27M high-grade gliomas."
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: "kit_pi3k",
          label: "PI3K (p85/p110) → AKT Survival",
          relation: "Direct docking at KIT pTyr721 / PDGFRA pTyr731",
          direction: "up",
          detail: "Essential anti-apoptotic signal in KIT-mutant GIST and mastocytosis; acutely extinguished by effective KIT TKI blockade."
        },
        {
          id: "kit_mapk_etv1",
          label: "RAS–RAF–MEK–ERK → ETV1",
          relation: "Direct SHC/GRB2 recruitment stabilizing the ICC lineage TF ETV1",
          direction: "up",
          detail: "ERK phosphorylates and protects ETV1 from COP1 ubiquitin degradation—forming a positive feedback loop where ETV1 directly transcribes more KIT!"
        },
        {
          id: "kit_stat3",
          label: "JAK2 / STAT3 / STAT5 Axis",
          relation: "Direct cytoplasmic phosphorylation driving mast-cell & GIST survival",
          direction: "up",
          detail: "Particularly critical in KIT D816V systemic mastocytosis where STAT5 fuels neoplastic mast-cell accumulation."
        }
      ],
      secondDegree: [
        {
          id: "etv1_kit_loop",
          label: "ETV1–KIT Transcriptional Feedback Loop",
          parentIds: ["kit_mapk_etv1"],
          direction: "up",
          detail: "Because ETV1 requires continuous ERK signaling to stay alive, inhibiting KIT or MEK collapses both KIT phosphorylation and total KIT/ETV1 expression."
        },
        {
          id: "polyclonal_escape",
          label: "Bifurcated Exon 13/14 vs. Exon 17/18 Clones",
          parentIds: ["kit_pi3k", "kit_mapk_etv1"],
          direction: "up",
          detail: "Long-term imatinib therapy selects spatially separated metastases carrying incompatible ATP-pocket vs activation-loop mutations."
        },
        {
          id: "cns_bbb_wall",
          label: "BBB Penetration & CNS Cognitive/ICH Wall",
          parentIds: ["kit_stat3", "kit_pi3k"],
          direction: "down",
          detail: "Brain-penetrant Type-I KIT/PDGFRA inhibitors (avapritinib) trigger severe cognitive impairment and intracranial hemorrhage via CNS PDGFR/vascular effects."
        }
      ],
      thirdDegree: [
        {
          id: "peak_combo_hook",
          label: "Complementary Dual-Camp TKI Pairing (PEAK)",
          parentIds: ["polyclonal_escape", "cns_bbb_wall"],
          direction: "up",
          therapeuticHook: "Pairing brain-sparing bezuclastinib (exon 17/18 D816/N822) with sunitinib (exon 13/14 V654A/T670I) covers the entire secondary resistance spectrum cleanly without CNS cognitive tox—FDA approved Nov 2026 (mPFS 16.5 vs 9.2 mo).",
          detail: "Solves the 20-year polyclonal GIST stalemate by combining two conformation-complementary oral drugs."
        },
        {
          id: "comparative_mct_hook",
          label: "Cross-Species Comparative KIT Biology (Canine MCT)",
          parentIds: ["etv1_kit_loop"],
          direction: "up",
          therapeuticHook: "Spontaneous canine mast cell tumors (KIT exon 11 ITDs) validated KIT TKI translation via FDA-CVM approved toceranib (Palladia)—while reminding researchers to maintain strict species separation between canine veterinary and human oncology trials.",
          detail: "Demonstrates deep evolutionary conservation of KIT juxtamembrane auto-inhibition across mammals."
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 7,
        strength: "Strong",
        mechanism: "KIT signaling upregulates IDO1 (indoleamine 2,3-dioxygenase) via ETV4, depleting tryptophan to expand immunosuppressive Tregs and M2 tumor-associated macrophages; imatinib partly reverses this immune suppression by cutting IDO1."
      },
      {
        trickId: 2,
        strength: "Moderate",
        mechanism: "IDO1-driven kynurenine accumulation promotes intratumoral FOXP3+ Treg infiltration in untreated GIST."
      }
    ],
    biotechBattlefield: [
      {
        modality: "1L Type-II KIT/PDGFRA TKI",
        drugName: "Imatinib (Gleevec)",
        company: "Novartis (Generic)",
        era: "2002–Present (1L & Adjuvant SOC)",
        status: "FDA Approved",
        mechanism: "Binds inactive DFG-out KIT (exon 11/9) and non-D842V PDGFRA, shutting off PI3K/MAPK/ETV1.",
        clinicalOutcome: "Demetri et al. (NEJM 2002) transformed metastatic GIST overnight (~54% ORR, ~20 mo mPFS, >5 yr median OS vs <1 yr historically); 3-year adjuvant imatinib cures high-risk resected GIST.",
        whySucceededOrFailed: "Gold-standard 1L solid-tumor TKI; fails completely on primary PDGFRA D842V and loses control within ~2 years via polyclonal secondary exon 13/14 and exon 17/18 mutations.",
        sideEffects: "Periorbital edema, fatigue, nausea, diarrhea, muscle cramps, mild cytopenias, rare GI tumor hemorrhage upon rapid necrosis.",
        refs: ["PMID:12181401", "PMID:19303137"]
      },
      {
        modality: "2L Multi-Targeted TKI (Exon 13/14 Specialist)",
        drugName: "Sunitinib (Sutent)",
        company: "Pfizer",
        era: "2006–Present (2L SOC Backbone)",
        status: "FDA Approved",
        mechanism: "Oral multi-kinase inhibitor (KIT, PDGFR, VEGFR1–3, FLT3) that potently inhibits imatinib-resistant KIT exon 13 (V654A) and exon 14 (T670I) ATP-pocket mutants.",
        clinicalOutcome: "Phase 3 (Demetri et al., Lancet 2006) quadrupled time-to-progression vs placebo (27.3 vs 6.4 weeks, HR 0.33).",
        whySucceededOrFailed: "Conquers exon 13/14 resistance but completely misses exon 17/18 activation-loop clones—limiting monotherapy mPFS to ~6–9 months until paired with bezuclastinib in PEAK.",
        sideEffects: "Hypertension, hand-foot skin reaction, fatigue, diarrhea, mucositis, hypothyroidism, cytopenias, left-ventricular dysfunction.",
        refs: ["PMID:17046465"]
      },
      {
        modality: "3L Multi-Targeted TKI",
        drugName: "Regorafenib (Stivarga)",
        company: "Bayer",
        era: "2013–Present (GRID Phase 3)",
        status: "FDA Approved",
        mechanism: "Oral multi-TKI (KIT, PDGFR, VEGFR, RAF) with activity against a subset of exon 17 activation-loop mutations (e.g., N822K, Y823D) and exon 11.",
        clinicalOutcome: "GRID Phase 3 (NCT01271712, Lancet 2013) improved mPFS vs placebo (4.8 vs 0.9 mo, HR 0.27) in 3L+ GIST.",
        whySucceededOrFailed: "Fills part of the exon 17 gap post-sunitinib, but misses exon 13 V654A and carries steep multi-kinase mucocutaneous and vascular toxicity.",
        sideEffects: "Hand-foot skin reaction (~56%, Grade 3 ~20%), hypertension (~49%), diarrhea, fatigue, hepatotoxicity (black-box warning).",
        refs: ["NCT01271712", "PMID:23177515"]
      },
      {
        modality: "4L Switch-Control KIT/PDGFRA TKI",
        drugName: "Ripretinib (Qinlock / DCC-2618)",
        company: "Deciphera / Ono Pharmaceutical",
        era: "2020–Present (INVICTUS & INTRIGUE)",
        status: "FDA Approved",
        mechanism: "Dual-binding 'switch-control' TKI engaging both the switch pocket and activation switch to lock KIT/PDGFRA into an inactive conformation across broad exon 9, 11, 13, 14, 17, and 18 mutations.",
        clinicalOutcome: "INVICTUS Phase 3 (NCT03353753, Lancet Oncol 2020) delivered mPFS 6.3 vs 1.0 mo (HR 0.15) and OS 15.1 vs 6.6 mo in 4L GIST! In 2L INTRIGUE (JCO 2022), matched overall sunitinib mPFS (8.0 vs 8.3 mo) with dramatically better tolerability and strong exploratory advantage in exon 11 + 17/18 ctDNA subsets.",
        whySucceededOrFailed: "Ingenious conformational switch-pocket mechanism yields broad mutation coverage with remarkably clean tolerability, though monotherapy still cannot beat sunitinib in exon 13/14-dominant patients.",
        sideEffects: "Alopecia (~52%), fatigue, nausea, abdominal pain, constipation, myalgia, mild hand-foot syndrome (far cleaner than sunitinib/regorafenib).",
        refs: ["NCT03353753", "PMID:32511981", "PMID:35947817"]
      },
      {
        modality: "Type-I DFG-In Activation-Loop TKI",
        drugName: "Avapritinib (Ayvakit / BLU-285)",
        company: "Blueprint Medicines / Sanofi",
        era: "2020–Present (NAVIGATOR & PIONEER)",
        status: "FDA Approved",
        mechanism: "Potent selective Type-I inhibitor specifically engineered to bind the active DFG-in conformation of PDGFRA exon 18 (D842V) and KIT exon 17 (D816V).",
        clinicalOutcome: "FDA approved Jan 2020 for PDGFRA exon 18-mutant GIST (NAVIGATOR, NCT02508532, Lancet Oncol 2020: **88% ORR, 98% DCR** in historically 0%-response D842V GIST!) and approved for advanced & indolent systemic mastocytosis (PIONEER, NCT03731260, NEJM Evid 2023 at low 25 mg dose).",
        whySucceededOrFailed: "Conquered two 'undruggable' activation-loop mutations; however, high brain penetration at GIST doses (300 mg) caused dose-limiting CNS cognitive impairment and intracranial hemorrhage—preventing broad 2L/3L GIST dominance (VOYAGER Phase 3 missed vs regorafenib).",
        sideEffects: "**Key safety monitoring:** cognitive effects (memory impairment, confusion, mood changes ~40% at 300 mg GIST dose; rare at 25 mg ISM dose), **intracranial hemorrhage (~1–3%, monitor platelets ≥50k)**, periorbital edema, nausea, fatigue, anemia.",
        refs: ["NCT02508532", "NCT03731260", "PMID:32615108", "PMID:38320129"]
      },
      {
        modality: "Brain-Sparing Type-I Exon 17/18 TKI + Sunitinib Combo",
        drugName: "Bezuclastinib (CGT9486) + Sunitinib",
        company: "Cogent Biosciences",
        era: "2025–2026 (PEAK Phase 3)",
        status: "FDA Approved",
        mechanism: "Selective, minimally brain-penetrant Type-I KIT inhibitor potently targeting exon 17/18 activation-loop mutants (D816V/N822K) paired with sunitinib (covering exon 13/14 V654A/T670I).",
        clinicalOutcome: "**FDA approved November 2026** as new 2L therapy for imatinib-resistant/intolerant GIST based on Phase 3 PEAK (NCT05208047): cut progression/death risk in half (**mPFS 16.5 vs 9.2 months, HR 0.50; ORR 46% vs 26%**; estimated mean treatment duration 21.4 mo)!",
        whySucceededOrFailed: "Textbook next-generation translational engineering: combining minimal CNS penetration (eliminating avapritinib's cognitive/ICH wall) with mechanistically complementary exon-13/14 + exon-17/18 coverage finally crushed polyclonal 2L GIST resistance.",
        sideEffects: "Manageable sunitinib-like profile plus reversible hair color changes and mild transaminase elevations; **minimal CNS cognitive toxicity or intracranial hemorrhage** thanks to low BBB penetration.",
        refs: ["NCT05208047", "PMID:42690334"]
      },
      {
        modality: "Veterinary Multi-TKI (Comparative Canine Oncology)",
        drugName: "Toceranib phosphate (Palladia / SU11654)",
        company: "Zoetis",
        era: "2009–Present (Canine MCT)",
        status: "FDA Approved",
        mechanism: "Oral veterinary KIT/VEGFR2/PDGFR inhibitor (structurally related to sunitinib) FDA-CVM approved specifically for **canine** Patnaik Grade II/III mast cell tumors—highest response in dogs harboring homologous KIT exon 11 internal tandem duplications.",
        clinicalOutcome: "Pivotal randomized double-blind canine trial (London et al., Clin Cancer Res 2009) achieved 37.2% ORR vs 7.9% placebo (rising to ~60% ORR in KIT-mutant canine MCTs)—first FDA-CVM approved veterinary cancer TKI.",
        whySucceededOrFailed: "Landmark proof of comparative cross-species oncology showing homologous KIT juxtamembrane biology in dogs and humans (note: strictly veterinary FDA-CVM approval, not a human drug).",
        sideEffects: "Canine GI toxicity (diarrhea, decreased appetite, vomiting), mild neutropenia, protein-losing nephropathy/hypertension (monitored via UPC ratio in dogs).",
        refs: ["PMID:19470739"]
      }
    ],
    animationArchetype: "rtk_dimer",
    keyReferences: [
      { citation: "Demetri GD et al. Efficacy and safety of imatinib mesylate in advanced gastrointestinal stromal tumors. N Engl J Med 2002.", id: "PMID:12181401" },
      { citation: "Demetri GD et al. Efficacy and safety of sunitinib in advanced GIST after failure of imatinib. Lancet 2006.", id: "PMID:17046465" },
      { citation: "Blay JY et al. Ripretinib in patients with advanced GIST (INVICTUS). Lancet Oncol 2020.", id: "PMID:32511981" },
      { citation: "Heinrich MC et al. Avapritinib in advanced PDGFRA D842V-mutant GIST (NAVIGATOR). Lancet Oncol 2020.", id: "PMID:32615108" },
      { citation: "Gotlib J et al. Avapritinib versus Placebo in Indolent Systemic Mastocytosis (PIONEER). NEJM Evidence 2023.", id: "PMID:38320129" },
      { citation: "London CA et al. Multi-center, placebo-controlled randomized study of oral toceranib phosphate in canine mast cell tumors. Clin Cancer Res 2009.", id: "PMID:19470739" }
    ]
  },

  // =========================================================================
  // 24. IDH1 / IDH2 (NEO-ENZYME METABOLIC DRIVERS)
  // =========================================================================
  {
    id: "idh1_2",
    rank: 24,
    symbol: "IDH1/2",
    proteinName: "Isocitrate Dehydrogenase 1 (Cytosolic) & 2 (Mitochondrial)",
    roleType: "neo_enzyme",
    roleLabel: "Neo-Enzyme (Oncometabolite 2-HG Factory)",
    familyAndPathwayContext:
      "Isocitrate dehydrogenase family (cytosolic IDH1 & mitochondrial IDH2 — 2 of 3 human IDH isoforms alongside NAD+-dependent IDH3) · TCA/NADPH metabolic enzymes supplying α-KG to ~60–70 dioxygenases (TET1–3, JmjC demethylases, PHDs)",
    subcellularLocation: "Cytoplasm & Peroxisomes (IDH1) / Mitochondrial Matrix (IDH2)",
    molecularWeightKda: "46.7 (IDH1) / 50.9 (IDH2)",
    oligomerState: "Homodimer (mutants function as WT:Mutant heterodimer feeding α-KG directly into mutant active site)",
    physicalSizeNm: "7.8 (homodimer)",
    druggabilityRating: "High (Mutant-Selective Allosteric Dimer-Interface Inhibitors + Brain-Penetrant Vorasidenib)",
    oneLineHook: "A single active-site arginine swap turns IDH1/2 into a neomorphic chemical factory pumping millimolar D-2-hydroxyglutarate (2-HG)—poisoning epigenetic demethylases and T cells until brain-penetrant allosteric inhibitors shut the factory down.",
    overview:
      "IDH1 and IDH2 represent oncology's most astonishing biochemical twist: the **Neo-Enzyme**. Normally, cytosolic IDH1 and mitochondrial IDH2 run a routine metabolic reaction—oxidatively decarboxylating isocitrate into α-ketoglutarate (α-KG) while generating antioxidant NADPH. In ~70–80% of WHO grade 2–3 diffuse gliomas (astrocytomas and oligodendrogliomas), ~20% of acute myeloid leukemias (AML), ~15–20% of intrahepatic cholangiocarcinomas, and ~50% of chondrosarcomas, a heterozygous hotspot mutation strikes a single catalytic arginine: **IDH1 R132H** (or R132C) or **IDH2 R140Q / R172K**. Rather than simply breaking the enzyme, that mutation rewires its active site to perform a brand-new **neomorphic chemical reaction** (Dang et al., Nature 2009): it consumes NADPH to reduce α-KG into massive, millimolar (1–30 mM!) pools of the **oncometabolite D-2-hydroxyglutarate ((R)-2-HG)**. Because 2-HG is a molecular mimic of α-KG, it competitively poisons dozens of α-KG-dependent dioxygenases—chiefly **TET2** DNA demethylases (creating genome-wide CpG hypermethylation, G-CIMP) and **JMJD** histone demethylases—trapping immature cells in an undifferentiated progenitor state while leaking out to paralyze infiltrating CD8+ T cells! Even better for drug engineers, mutant IDH1/2 exposes a unique allosteric pocket right at the homodimer interface—enabling exquisitely mutant-selective pills (ivosidenib, enasidenib, and the brain-penetrant dual inhibitor **vorasidenib**, FDA-approved August 2024 after more than doubling PFS in INDIGO) PLUS clonal `IDH1 R132H` neoantigen peptide vaccines.",
    normalLifecycle: {
      summary: "Wild-type IDH1 (cytoplasm) and IDH2 (mitochondria) convert isocitrate + NADP+ into α-ketoglutarate + NADPH, supplying both redox protection and essential α-KG cofactor for epigenetic demethylases.",
      steps: [
        {
          title: "1. Symmetric Homodimer Catalysis",
          actor: "WT IDH1/2 Homodimer + Mg2+ / NADP+",
          detail: "Two identical subunits form two symmetric active sites at the dimer interface; Arg132 (IDH1) or Arg140/Arg172 (IDH2) forms key hydrogen bonds anchoring isocitrate."
        },
        {
          title: "2. Oxidative Decarboxylation to α-KG",
          actor: "Isocitrate + NADP+ → α-Ketoglutarate + CO2 + NADPH",
          detail: "Generates cytosolic/mitochondrial NADPH to recharge glutathione while replenishing α-KG."
        },
        {
          title: "3. Fueling Epigenetic Demethylases",
          actor: "α-KG → TET1/2/3 & JMJD Histone Demethylases",
          detail: "α-KG serves as the mandatory cosubstrate for TET DNA hydroxylases (converting 5-mC → 5-hmC) and Jumonji (JMJD) histone demethylases that erase repressive chromatin marks during differentiation."
        },
        {
          title: "4. Orderly Lineage Differentiation",
          actor: "Open Chromatin → Mature Glia / Myeloid Cells",
          detail: "Balanced DNA and histone demethylation allows neural and hematopoietic stem cells to mature cleanly into post-mitotic differentiated cells."
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: "IDH1 R132H (and R132C / R132G / R132S)",
          class: "Neomorphic Active-Site Gain-of-Function",
          freqNote: "R132H accounts for ~85–90% of IDH-mutant diffuse gliomas; R132C enriched in cholangiocarcinoma, chondrosarcoma & AML",
          effect: "Reorients the active site to reduce α-KG + NADPH into D-2-hydroxyglutarate (2-HG) at 10–100× physiological levels while preserving the wild-type allele in trans to supply local α-KG."
        },
        {
          variant: "IDH2 R140Q",
          class: "Neomorphic Mitochondrial Gain-of-Function",
          freqNote: "~10–12% of adult AML (most frequent IDH2 mutation in AML)",
          effect: "Produces moderate-to-high mitochondrial D-2-HG that diffuses into the nucleus to inhibit TET2 and block myeloid blast maturation."
        },
        {
          variant: "IDH2 R172K",
          class: "High-Output Neomorphic Mitochondrial Gain-of-Function",
          freqNote: "~2–3% of AML; ~3–5% of diffuse gliomas (homologous to IDH1 R132)",
          effect: "Generates even higher intracellular 2-HG concentrations than R140Q, driving pronounced hypermethylation and differentiation arrest."
        }
      ],
      summary: "Heterozygous IDH1/2 mutants pump millimolar D-2-HG that freezes cellular differentiation via TET2/JMJD poisoning, rewires chromatin insulation (CTCF/PDGFRA), and chemically paralyzes anti-tumor T cells.",
      steps: [
        {
          title: "1. Heterodimer Substrate Channeling",
          actor: "WT:Mutant IDH1/2 Heterodimer",
          detail: "The wild-type subunit converts isocitrate → α-KG, and the mutated partner subunit immediately consumes NADPH to reduce α-KG into D-2-hydroxyglutarate (2-HG)—explaining why IDH1/2 mutations are almost always strictly heterozygous!"
        },
        {
          title: "2. Millimolar 2-HG Flood & Dioxygenase Poisoning",
          actor: "1–30 mM (R)-2-HG -| TET2, JMJD, ALKBH, EGLN",
          detail: "Structurally nearly identical to α-KG (a hydroxyl replacing a carbonyl), 2-HG competitively jams the catalytic iron center of TET2 and Jumonji histone demethylases."
        },
        {
          title: "3. Epigenetic Hypermethylation (G-CIMP) & Differentiation Block",
          actor: "Hypermethylated DNA/Histones + Disrupted CTCF Insulators",
          detail: "Methyl marks pile up across promoters and CTCF chromatin boundaries—silencing differentiation genes (trapping AML blasts and glial progenitors immature) and even allowing aberrant enhancer loops to switch on PDGFRA in gliomas!"
        },
        {
          title: "4. Paracrine T-Cell Metabolic Poisoning",
          actor: "Secreted 2-HG → SLC13A3 Uptake in CD8+ T Cells",
          detail: "Tumor-secreted 2-HG enters neighboring T cells, impairing ATP synthase, suppressing calcium-dependent NFAT transcriptional activation, and turning IDH-mutant gliomas into profoundly T-cell-cold tumors (Bunse et al., Nat Med 2018)."
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy: "Trying to block an enzyme whose active site handles a tiny 5-carbon sugar (α-KG) identical in healthy cells—solved by wedging a molecular doorstop into a mutant-exposed allosteric tunnel right between the two halves of the dimer.",
      pocketDetails: "Blocking the catalytic active site of mutant IDH1/2 directly would risk cross-inhibiting wild-type IDH1/2 across normal mitochondria and cytoplasm. Structural biologists uncovered a remarkable conformational gift: mutant IDH1/2 spends far more time in an open, Mg2+-free conformation that opens a deep **allosteric pocket right along the homodimer interface**! Small molecules like ivosidenib (mIDH1), enasidenib (mIDH2), and vorasidenib (dual mIDH1/2) bind that allosteric dimer-interface pocket, locking the mutant enzyme into an open, catalytically dead conformation that cannot bind Mg2+ or produce 2-HG—while sparing wild-type IDH1/2 cleanly! The decisive next-generation medicinal-chemistry hurdle was **blood-brain barrier penetration**: 1st-gen ivosidenib barely enters intact brain parenchyma (fine for blood AML and liver cholangiocarcinoma, weak for low-grade glioma). Servier/Agios explicitly engineered **vorasidenib (AG-881)** with optimal brain-to-plasma exposure (~1.3:1 in preclinical models, >90% intratumoral 2-HG suppression in surgical glioma trials) to unlock the brain!",
      defaultStructureKey: "idh1_ivosidenib",
      additionalStructureKeys: []
    },
    cancers: [
      {
        organId: "brain",
        cancerName: "WHO Grade 2–3 Diffuse Glioma (Astrocytoma & Oligodendroglioma)",
        prevalencePct: 78,
        note: "Defining truncal founding mutation in ~70–80% of lower-grade gliomas (and secondary glioblastomas), predominantly IDH1 R132H (~90%)."
      },
      {
        organId: "bone_soft_tissue",
        cancerName: "Central Chondrosarcoma",
        prevalencePct: 52,
        note: "IDH1 (R132C/G) and IDH2 (R172S) mutations drive ~50–55% of conventional and dedifferentiated chondrosarcomas."
      },
      {
        organId: "blood_marrow",
        cancerName: "Acute Myeloid Leukemia (AML) & Myelodysplastic Syndromes (MDS)",
        prevalencePct: 20,
        note: "~8–10% IDH1 and ~12–15% IDH2 (R140Q > R172K) in adult AML; also ~5–10% of MDS and angioimmunoblastic T-cell lymphoma (IDH2 R172)."
      },
      {
        organId: "liver",
        cancerName: "Intrahepatic Cholangiocarcinoma (Bile Duct Cancer)",
        prevalencePct: 18,
        note: "IDH1 mutations (chiefly R132C) occur in ~15–20% of intrahepatic cholangiocarcinomas; treated with FDA-approved ivosidenib (ClarIDHy)."
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: "idh_2hg",
          label: "D-2-Hydroxyglutarate ((R)-2-HG) Oncometabolite",
          relation: "Direct neomorphic enzymatic product (1–30 mM intratumoral levels)",
          direction: "up",
          detail: "Competitive antagonist of α-ketoglutarate across the entire superfamily of >60 Fe(II)/α-KG-dependent dioxygenases."
        },
        {
          id: "idh_nadph_drain",
          label: "NADPH Consumption & Redox Stress",
          relation: "Neomorphic reduction consumes NADPH instead of producing it",
          direction: "down",
          detail: "Creates subtle basal oxidative/glutathione stress and heightened sensitivity to radiation and alkylating agents in IDH-mutant gliomas."
        },
        {
          id: "idh_neoantigen",
          label: "Clonal IDH1(R132H) MHC-II Neoantigen",
          relation: "Mutant peptide presented exclusively on tumor/APC MHC-II (HLA-DR)",
          direction: "up",
          detail: "Because IDH1 R132H is truncal, identical across patients, and absent from every normal tissue, it is an ideal public shared neoantigen."
        }
      ],
      secondDegree: [
        {
          id: "tet2_jmjd_block",
          label: "TET2 / JMJD Epigenetic Demethylase Poisoning",
          parentIds: ["idh_2hg"],
          direction: "down",
          detail: "Locks DNA (G-CIMP) and histones (H3K9me3/H3K27me3) in a hypermethylated state, freezing myeloid blasts and neural progenitors in an undifferentiated stem-like state."
        },
        {
          id: "alkbh_hr_defect",
          label: "ALKBH / KDM4B DNA-Repair Suppression ('BRCAness')",
          parentIds: ["idh_2hg", "idh_nadph_drain"],
          direction: "down",
          detail: "2-HG inhibits KDM4B/ALKBH repair enzymes, impairing homologous recombination and conferring conditional sensitivity to PARP inhibitors or temozolomide (though IDH inhibitors can paradoxically reverse this if combined naively!)."
        },
        {
          id: "tcell_nfat_supp",
          label: "CD8+ T-Cell NFAT & Metabolic Paralysis",
          parentIds: ["idh_2hg"],
          direction: "down",
          detail: "Secreted 2-HG enters infiltrating T cells via SLC13A3, suppressing calcium/NFAT activation and polyamine biosynthesis."
        }
      ],
      thirdDegree: [
        {
          id: "diff_rescue_hook",
          label: "Allosteric 2-HG Shutdown & Differentiation Therapy",
          parentIds: ["tet2_jmjd_block"],
          direction: "up",
          therapeuticHook: "Allosteric mutant IDH inhibitors (ivosidenib, enasidenib, brain-penetrant vorasidenib) slash 2-HG >90%, restoring TET2/JMJD demethylation so stalled AML blasts mature into normal neutrophils—and Grade 2 gliomas arrest for years (INDIGO: mPFS 27.7 vs 11.1 mo)!",
          detail: "In AML, rapid maturation of huge blast pools triggers **IDH Differentiation Syndrome**—an on-mechanism inflammatory storm requiring prompt dexamethasone, never to be mistaken for disease progression."
        },
        {
          id: "idh_vaccine_hook",
          label: "Shared Public Neoantigen Vaccination + 2-HG Reversal",
          parentIds: ["idh_neoantigen", "tcell_nfat_supp"],
          direction: "up",
          therapeuticHook: "The NOA-16 20-mer IDH1(R132H) peptide vaccine induced tumor-specific CD4+ Th1 immunity in 93.3% of glioma patients (Nature 2021)—and pairing vaccination with brain-penetrant vorasidenib removes 2-HG's paracrine brake on T cells!",
          detail: "Unites metabolic TME detoxification with clonal public-neoantigen immunotherapy."
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 8,
        strength: "Primary",
        mechanism: "Prototypical metabolic chemical warfare: tumor-secreted D-2-hydroxyglutarate (2-HG) is imported by infiltrating T cells via SLC13A3, inhibiting ATP synthase and calcium-dependent NFAT signaling while downregulating CXCL10—creating one of the coldest T-cell microenvironments in human oncology."
      },
      {
        trickId: 7,
        strength: "Moderate",
        mechanism: "2-HG also polarizes glioma-associated microglia and infiltrating macrophages toward an immunosuppressive, tryptophan-catabolizing (AHR-activated) myeloid state."
      }
    ],
    biotechBattlefield: [
      {
        modality: "Oral Brain-Penetrant Dual Mutant IDH1/IDH2 Inhibitor",
        drugName: "Vorasidenib (Voranigo / AG-881)",
        company: "Servier (ex-Agios)",
        era: "2023–2024 (INDIGO Phase 3)",
        status: "FDA Approved",
        mechanism: "First-in-class brain-penetrant allosteric dual inhibitor binding the homodimer interface of both mutant IDH1 and mutant IDH2, suppressing intratumoral 2-HG by >90%.",
        clinicalOutcome: "**FDA approved August 6, 2024** for adult and pediatric (≥12 yr) Grade 2 IDH1/2-mutant astrocytoma or oligodendroglioma post-surgery! In Phase 3 INDIGO (NCT04164901, NEJM 2023), **more than doubled mPFS (27.7 vs 11.1 months, HR 0.39, P<0.001)** and dramatically delayed toxic brain radiation/chemotherapy (time-to-next-intervention HR 0.26).",
        whySucceededOrFailed: "First major breakthrough in low-grade glioma in >20 years: optimizing CNS blood-brain barrier permeability AND testing early in Grade 2 tumors (before secondary high-grade mutations accumulate and make tumors 2-HG-independent!) was the winning design.",
        sideEffects: "**Reversible hepatotoxicity (ALT elevations Grade ≥3 in 9.6%, AST Grade ≥3 in 4.2% — monitor LFTs)**, fatigue, headache, mild nausea, diarrhea; no differentiation syndrome in solid glioma.",
        refs: ["NCT04164901", "PMID:37272516"]
      },
      {
        modality: "Oral Mutant IDH1 Allosteric Inhibitor",
        drugName: "Ivosidenib (Tibsovo / AG-120)",
        company: "Agios / Servier",
        era: "2018–Present (AML, MDS & ClarIDHy)",
        status: "FDA Approved",
        mechanism: "Oral mutant-selective IDH1 allosteric dimer-interface inhibitor shutting off cytosolic 2-HG synthesis.",
        clinicalOutcome: "FDA approved across R/R IDH1-mutant AML (NCT02074839, NEJM 2018: 41.6% ORR, 21.6% CR), newly diagnosed unfit AML (+azacitidine, AGILE), MDS, and previously treated IDH1-mutant cholangiocarcinoma (ClarIDHy Phase 3, NCT02989857, Lancet Oncol 2020: mPFS 2.7 vs 1.4 mo, HR 0.37; crossover-adjusted OS 10.3 vs 5.1 mo).",
        whySucceededOrFailed: "Validated oncometabolite blockade across both hematologic and solid tumors; limited brain penetration left glioma to vorasidenib, and in AML differentiation therapy requires careful monitoring for inflammatory storms.",
        sideEffects: "**IDH Differentiation Syndrome (~11–19% in AML — black-box warning: fever, dyspnea, pulmonary infiltrates, hypotension; treat promptly with dexamethasone!)**, **QTc prolongation (~10%)**, leukocytosis, fatigue, diarrhea.",
        refs: ["NCT02074839", "NCT02989857", "PMID:29860938", "PMID:32416072", "PMID:34554208"]
      },
      {
        modality: "Oral Mutant IDH2 Allosteric Inhibitor",
        drugName: "Enasidenib (Idhifa / AG-221)",
        company: "Agios / Bristol Myers Squibb",
        era: "2017–Present (R/R IDH2-Mutant AML)",
        status: "FDA Approved",
        mechanism: "Oral mutant-selective allosteric inhibitor of mitochondrial IDH2 (R140Q and R172K), restoring myeloid differentiation by extinguishing 2-HG.",
        clinicalOutcome: "FDA approved August 2017 for R/R IDH2-mutant AML based on Phase 1/2 (NCT01915498, Blood 2017: 40.3% ORR, 19.3% CR). Note: subsequent Phase 3 IDHENTIFY (NCT02577406) in older R/R AML missed its primary OS endpoint vs conventional care (6.5 vs 6.2 mo) despite higher ORR/EFS and transfusion independence.",
        whySucceededOrFailed: "First-ever approved cancer metabolism drug targeting a neo-enzyme; proved differentiation therapy works in AML, while IDHENTIFY highlighted that late-stage AML often harbors co-mutated RAS/FLT3 escape clones requiring combination backbones.",
        sideEffects: "**IDH Differentiation Syndrome (~10–14% — black-box warning)**, indirect hyperbilirubinemia (~35–40%, benign off-target UGT1A1 inhibition), nausea, decreased appetite, leukocytosis.",
        refs: ["NCT01915498", "NCT02577406", "PMID:28588020"]
      },
      {
        modality: "Mutant Neoantigen Peptide Vaccine",
        drugName: "IDH1(R132H)-vac (20-mer Peptide Vaccine)",
        company: "DKFZ / University Hospital Heidelberg",
        era: "2015–2026 (NOA-16 Phase 1 → AMPLIFY-NEOVAC)",
        status: "Active Clinical",
        mechanism: "Synthetic 20-amino-acid peptide spanning the clonal IDH1 R132H mutation emulsified in Montanide + topical imiquimod, eliciting MHC-II-restricted CD4+ Th1 helper T cells that infiltrate brain tumors.",
        clinicalOutcome: "Landmark NOA-16 Phase 1 trial (NCT02454634, Nature 2021) in newly diagnosed Grade 3–4 IDH1-R132H astrocytomas achieved **vaccine-induced T-cell responses in 93.3% (30/32)** of patients, 84% 3-year OS, and verified intratumoral IDH1-specific T-cell infiltration with immune pseudoprogression.",
        whySucceededOrFailed: "Exploits the rare 'holy grail' of cancer immunology—a clonal, truncal, uniform point mutation shared across thousands of patients and zero healthy cells—now being tested alongside checkpoint and IDH inhibitors.",
        sideEffects: "Remarkably benign: injection-site reactions (erythema/induration) and reversible immune-mediated pseudoprogression (swelling on MRI reflecting T-cell infiltration).",
        refs: ["NCT02454634", "PMID:33762734"]
      }
    ],
    animationArchetype: "neo_enzyme",
    keyReferences: [
      { citation: "Dang L et al. Cancer-associated IDH1 mutations produce 2-hydroxyglutarate. Nature 2009.", id: "PMID:19935646" },
      { citation: "Stein EM et al. Enasidenib in mutant IDH2 relapsed or refractory acute myeloid leukemia. Blood 2017.", id: "PMID:28588020" },
      { citation: "DiNardo CD et al. Durable Remissions with Ivosidenib in IDH1-Mutated Relapsed or Refractory AML. N Engl J Med 2018.", id: "PMID:29860938" },
      { citation: "Bunse L et al. Suppression of antitumor T cell immunity by the oncometabolite (R)-2-hydroxyglutarate. Nature Medicine 2018.", id: "PMID:29988124" },
      { citation: "Platten M et al. A vaccine targeting mutant IDH1 in newly diagnosed glioma (NOA-16). Nature 2021.", id: "PMID:33762734" },
      { citation: "Mellinghoff IK et al. Vorasidenib in IDH1- or IDH2-Mutant Low-Grade Glioma (INDIGO). N Engl J Med 2023.", id: "PMID:37272516" }
    ]
  },

  // =========================================================================
  // 25. NTRK1 / NTRK2 / NTRK3 (TRKA / TRKB / TRKC FUSIONS)
  // =========================================================================
  {
    id: "ntrk",
    rank: 25,
    symbol: "NTRK",
    proteinName: "Tropomyosin Receptor Kinases A, B & C (TRKA / TRKB / TRKC Fusions)",
    roleType: "gas_pedal",
    roleLabel: "Oncogene (Tissue-Agnostic Fusion Receptor Tyrosine Kinases)",
    familyAndPathwayContext:
      "Neurotrophin receptor tyrosine kinase family (TRKA/NTRK1, TRKB/NTRK2, TRKC/NTRK3 — 3 of ~58 human RTKs) · Neural-survival surface kinases that drive MAPK, PI3K/AKT & PLCγ across diverse tissues when fused",
    subcellularLocation: "Cytoplasm / Membrane (Chimeric Fusion Kinases)",
    molecularWeightKda: "87.5 (TRKA) / 92.0 (TRKB) / 94.4 (TRKC)",
    oligomerState: "Constitutive homodimer/oligomer forced by N-terminal fusion partner (ETV6, TPM3, LMNA)",
    physicalSizeNm: "11.5 (chimeric fusion kinase dimer)",
    druggabilityRating: "Gold Standard (Tissue-Agnostic ~75%+ ORR + Compact Macrocycles Conquering Solvent-Front Escape)",
    oneLineHook: "Ultra-rare NTRK1/2/3 fusions prove that driver biology trumps organ of origin—delivering ~75%+ response rates across >17 adult and pediatric cancers while revealing unmistakable on-target nervous-system toxicities (dizziness, weight gain, withdrawal pain).",
    overview:
      "NTRK1, NTRK2, and NTRK3 encode the neurotrophin receptor tyrosine kinases TRKA, TRKB, and TRKC, which normally wire pain sensation, balance, proprioception, and appetite across the human nervous system. Chromosomal translocations that splice an oligomerization-prone N-terminal partner (most famously ETV6–NTRK3, TPM3–NTRK1, or LMNA–NTRK1) onto the C-terminal TRK kinase domain create ligand-independent, constitutively active fusion oncoproteins. Though ultra-rare across common adult carcinomas (<0.3% of lung, colon, or breast cancer), NTRK fusions are >90% pathognomonic in striking orphan tumors—infantile fibrosarcoma, secretory breast carcinoma, and salivary mammary analogue secretory carcinoma (MASC). In 2018, larotrectinib (Vitrakvi) shattered traditional organ-based oncology by earning landmark **tissue-agnostic FDA approval** after delivering ~75–79% objective response rates across toddlers and adults spanning >17 tumor types, followed closely by CNS-penetrant entrectinib (2019). Yet NTRK also provides two masterclasses in translational pharmacology: first, when tumors inevitably evolve bulky **solvent-front mutations** (TRKA G595R, TRKC G623R) that kick out 1st-gen inhibitors, compact 3D **macrocyclic** 2nd-gen inhibitors (**repotrectinib**, FDA-approved June 2024) slip cleanly inside the ATP pocket without touching the mutated rim; second, inhibiting healthy adult neuronal TRK produces four unforgettable **on-target nervous-system toxicities**—vestibular dizziness/ataxia (TRKB/C), hypothalamic hyperphagia/weight gain (BDNF–TRKB), paresthesias, and rebound **withdrawal pain** when pills are paused (NGF–TRKA)!",
    normalLifecycle: {
      summary: "In healthy adults, TRKA/B/C expression is restricted almost exclusively to central and peripheral neurons, where neurotrophin ligands (NGF, BDNF, NT-3) maintain nociception, balance, proprioception, and hypothalamic satiety.",
      steps: [
        {
          title: "1. Neurotrophin-Specific Ligand Binding",
          actor: "NGF → TRKA | BDNF/NT-4 → TRKB | NT-3 → TRKC",
          detail: "Each receptor responds to its specific dimeric neurotrophin growth factor at neuronal terminals and CNS synapses."
        },
        {
          title: "2. Transmembrane Dimerization & Autophosphorylation",
          actor: "TRK Kinase Activation Loop (Tyr670/674/675 in TRKA)",
          detail: "Ligand bridging induces kinase trans-autophosphorylation and recruits SHC, FRS2, and PLCγ1."
        },
        {
          title: "3. Physiological Neuronal Circuit Maintenance",
          actor: "Nociception (TRKA) | Satiety/Mood (TRKB) | Proprioception/Balance (TRKC)",
          detail: "NGF–TRKA tunes peripheral pain-fiber thresholds; hypothalamic BDNF–TRKB suppresses appetite (loss causes extreme hyperphagia); NT-3–TRKC maintains vestibular and proprioceptive balance."
        },
        {
          title: "4. Non-Neuronal Tissue Silence",
          actor: "Minimal Epithelial Expression",
          detail: "Normal adult lung, colon, liver, and breast epithelia express virtually zero TRK—explaining why fusion activation in those organs creates pure, isolated oncogene addiction."
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: "ETV6–NTRK3, TPM3–NTRK1, LMNA–NTRK1 Fusions (Truncal)",
          class: "Constitutive Chimeric Oligomerization (Primary Driver)",
          freqNote: ">90% of infantile fibrosarcoma, secretory breast & salivary MASC; ~0.2–0.3% of common solid tumors (enriched in MSI-H/RAS-WT CRC & pediatric glioma)",
          effect: "Replaces the extracellular ligand-binding domain with a coiled-coil/SAM dimerization partner, forcing permanent ligand-independent kinase firing in epithelial or mesenchymal cells."
        },
        {
          variant: "Solvent-Front Mutants (TRKA G595R, TRKB G639R, TRKC G623R)",
          class: "1st-Gen TKI Steric Resistance (Most Common On-Target Escape)",
          freqNote: "~50–60% of on-target resistance to larotrectinib and entrectinib",
          effect: "Replaces a tiny glycine at the ATP-pocket solvent rim with a bulky, positively charged arginine that physically collides with 1st-gen TKIs—conquered by compact macrocyclic repotrectinib."
        },
        {
          variant: "xDFG Motif Mutants (TRKA G667C, TRKC G696A) & Gatekeeper (TRKA F589L)",
          class: "Activation-Loop / Back-Pocket Steric Resistance",
          freqNote: "~20–30% of acquired resistance; xDFG G667C can even resist some 2nd-gen macrocycles",
          effect: "Alters the residue immediately preceding the DFG motif (xDFG), inducing steric hindrance against Type-I inhibitors and favoring Type-II or novel-scaffold strategies."
        }
      ],
      summary: "Chimeric NTRK fusions hijack ectopic epithelial/sarcoma cells into pure single-driver addiction—yielding dramatic tissue-agnostic shrinkage on TRK TKIs until solvent-front mutations or MAPK bypass emerge.",
      steps: [
        {
          title: "1. Ectopic Fusion Expression & Forced Dimerization",
          actor: "Chimeric Partner (ETV6/TPM3/LMNA) + TRK Kinase Domain",
          detail: "The 5' partner's strong promoter drives high fusion protein expression while its oligomerization motif forces constant kinase cross-phosphorylation."
        },
        {
          title: "2. Pure Oncogene Addiction Across Tissue Lineages",
          actor: "RAS–ERK + PI3K–AKT + PLCγ–PKC",
          detail: "Regardless of whether the cell sits in an infant's limb (fibrosarcoma), salivary gland, thyroid, colon, or lung, the fusion dominates survival signaling so completely that turning it off collapses the tumor."
        },
        {
          title: "3. Solvent-Front Steric Escape",
          actor: "TRKA G595R / TRKC G623R",
          detail: "Under selective pressure from larotrectinib or entrectinib, clones mutating the solvent-front glycine to bulky arginine bounce 1st-gen drugs out of the pocket."
        },
        {
          title: "4. Macrocyclic Rescue vs. Off-Target MAPK Bypass",
          actor: "Repotrectinib (Compact Macrocycle) vs. BRAF/KRAS/MET Bypass",
          detail: "Compact macrocycles fit cleanly inside G595R/G623R pockets; remaining escapes switch to off-target BRAF V600E, KRAS mutations, or MET amplification."
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy: "First-generation TRK inhibitors had a handle sticking slightly outside the ATP doorway, so the tumor bolted an arginine bumper (G595R/G623R) onto the doorframe—until chemists folded the drug into a tiny, compact 3D ring (a macrocycle) that fits completely inside the room.",
      pocketDetails: "TRKA, TRKB, and TRKC share >80% kinase-domain identity, making pan-TRK ATP-pocket inhibition highly tractable with nanomolar potency—and yielding two crisp drug-engineering lessons: (1) **Macrocyclic geometry defeats solvent-front resistance:** Turning Point's repotrectinib (MW 355 Da!) cyclizes the inhibitor into an ultra-compact, rigid 3D macrocycle that packs tightly inside the inner ATP cleft without protruding toward residue Gly595/Gly623, retaining single-digit nanomolar potency against TRKA G595R and TRKC G623R. (2) **Unavoidable on-target CNS physiology:** Because wild-type neuronal TRKA/B/C share the *exact same* kinase pocket as oncogenic TRK fusions, **every** brain-penetrant TRK inhibitor produces mechanism-based neurological side effects—dizziness/ataxia (TRKB/C vestibular), dramatic weight gain (hypothalamic BDNF–TRKB satiety blockade), and severe rebound **withdrawal pain** upon drug interruption (sudden resurgence of NGF–TRKA nociception!). Lower CNS penetration reduces dizziness/weight gain (which is why larotrectinib has lower ataxia than entrectinib/repotrectinib) but trades off intracranial brain-metastasis efficacy.",
      defaultStructureKey: "ntrk1_larotrectinib",
      additionalStructureKeys: []
    },
    cancers: [
      {
        organId: "bone_soft_tissue",
        cancerName: "Infantile Fibrosarcoma & Pediatric Soft-Tissue Sarcomas",
        prevalencePct: 92,
        note: ">90% of infantile fibrosarcomas carry ETV6–NTRK3; larotrectinib frequently shrinks tumors so dramatically that infants avoid limb amputation!"
      },
      {
        organId: "head_neck",
        cancerName: "Salivary Gland MASC (Mammary Analogue Secretory Carcinoma)",
        prevalencePct: 90,
        note: ">90% harbor ETV6–NTRK3 fusions; high durable response rates to TRK TKIs."
      },
      {
        organId: "breast",
        cancerName: "Secretory Breast Carcinoma (Orphan Subtype)",
        prevalencePct: 92,
        note: ">90% of rare secretory breast carcinomas are driven by ETV6–NTRK3 (whereas common invasive ductal breast cancer is <0.2%)."
      },
      {
        organId: "thyroid",
        cancerName: "Papillary Thyroid Carcinoma (Pediatric & Adult)",
        prevalencePct: 6,
        note: "~2–5% of adult and up to ~10–15% of pediatric/radiation-associated papillary thyroid cancers harbor NTRK1/3 fusions."
      },
      {
        organId: "brain",
        cancerName: "Pediatric Infant High-Grade Glioma",
        prevalencePct: 10,
        note: "Enriched in infant (<3 yr) hemispheric high-grade gliomas (~10–40% RTK fusions including NTRK1/2/3); CNS-penetrant TKIs produce dramatic intracranial regressions."
      },
      {
        organId: "colon",
        cancerName: "MSI-High / BRAF-WT Colorectal Cancer",
        prevalencePct: 1,
        note: "<0.5% of all CRC overall, but enriched to ~4–8% in MLH1-hypermethylated MSI-H / RAS-WT / BRAF-WT colorectal cancers—always screen via RNA-based NGS!"
      },
      {
        organId: "lung",
        cancerName: "Non-Small Cell Lung Cancer (NSCLC)",
        prevalencePct: 0.3,
        note: "Ultra-rare (~0.2–0.3% of NSCLC) yet delivers >70% ORR and multi-year responses when detected by RNA fusion sequencing."
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: "trk_shc_mapk",
          label: "SHC1 / FRS2 → GRB2–SOS–RAS",
          relation: "Direct docking at TRKA pTyr490 driving MAPK proliferation",
          direction: "up",
          detail: "Primary proliferative engine; off-target resistance to TRK TKIs frequently re-ignites this exact branch via BRAF V600E or KRAS mutations."
        },
        {
          id: "trk_pi3k",
          label: "GAB1 → PI3K–AKT–mTOR",
          relation: "Direct survival & anti-apoptotic signaling downstream of TRK",
          direction: "up",
          detail: "Blocks apoptosis and fuels anabolic growth across epithelial and mesenchymal lineages."
        },
        {
          id: "trk_plcg",
          label: "PLCγ1 → IP3/DAG–Ca2+–PKC",
          relation: "Direct docking at TRKA pTyr785 driving motility & differentiation",
          direction: "up",
          detail: "Distinctive TRK signaling branch also mediating normal neuronal plasticity and pain-fiber excitability."
        }
      ],
      secondDegree: [
        {
          id: "solvent_front_evo",
          label: "Solvent-Front Steric Mutation Selection (G595R / G623R)",
          parentIds: ["trk_shc_mapk", "trk_pi3k"],
          direction: "up",
          detail: "Single-nucleotide mutations at the ATP-pocket rim bounce 1st-gen inhibitors out while preserving full chimeric kinase activity."
        },
        {
          id: "cns_trk_phys",
          label: "Physiological Adult Neuronal TRKA/B/C Blockade",
          parentIds: ["trk_plcg", "trk_pi3k"],
          direction: "down",
          detail: "Blocking normal TRKA (pain), TRKB (hypothalamic satiety), and TRKC (proprioceptive/vestibular neurons) causes class-defining dizziness, ataxia, weight gain, and withdrawal pain (Liu et al., Ann Oncol 2020)."
        }
      ],
      thirdDegree: [
        {
          id: "macrocycle_hook",
          label: "Compact 3D Macrocyclic Solvent-Front Conquest",
          parentIds: ["solvent_front_evo"],
          direction: "up",
          therapeuticHook: "Ultra-compact macrocyclic repotrectinib (Augtyro, FDA accelerated approval June 13, 2024) fits completely inside the ATP pocket without colliding with G595R/G623R—achieving 50% ORR in TKI-pretreated NTRK+ tumors.",
          detail: "Sets the structural blueprint for conquering solvent-front mutations across TRK, ROS1, and ALK fusion kinases."
        },
        {
          id: "withdrawal_mgmt_hook",
          label: "On-Target Neurologic Toxicity & Tapering Engineering",
          parentIds: ["cns_trk_phys"],
          direction: "up",
          therapeuticHook: "Recognizing TRK withdrawal pain (~30–35% upon stopping/pausing therapy) prevents misdiagnosing painful disease progression—managed via slow dose tapering rather than abrupt stops, while CNS-tunable exposure balances brain efficacy vs. dizziness.",
          detail: "Classic bedside translation of neurobiology: acute rebound of NGF–TRKA nociceptive signaling peaks 24–72 hours after pausing a TRK TKI and vanishes within hours of restarting."
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 1,
        strength: "Moderate",
        mechanism: "Except for the MSI-H colorectal subset, most NTRK fusion-positive tumors (infantile fibrosarcoma, salivary MASC, non-smoker NSCLC, pediatric glioma) carry very low tumor mutational burden (TMB) and respond poorly to anti-PD-1 monotherapy—making RNA-based fusion detection essential so patients receive TRK TKIs instead of ineffective IO."
      },
      {
        trickId: 5,
        strength: "Moderate",
        mechanism: "Under sequential 1st- and 2nd-gen TRK inhibition, resistant clones can bypass TRK dependence altogether by activating orthogonal BRAF V600E, KRAS, or MET drivers."
      }
    ],
    biotechBattlefield: [
      {
        modality: "1st-Gen Selective Pan-TRK Oral TKI (Tissue-Agnostic)",
        drugName: "Larotrectinib (Vitrakvi / LOXO-101)",
        company: "Loxo Oncology / Bayer",
        era: "2018–Present (NAVIGATE / SCOUT)",
        status: "FDA Approved",
        mechanism: "Highly selective ATP-competitive pan-TRK (TRKA/B/C) inhibitor with minimal off-target kinase inhibition and moderate CNS penetration.",
        clinicalOutcome: "**FDA approved November 2018** as the first small-molecule **tissue-agnostic** targeted therapy for adult and pediatric NTRK fusion-positive solid tumors (NCT02576431 + pooled SCOUT/LOXO-TRK-14001: **75% ORR** in NEJM 2018, rising to **79% ORR** across n=153 in Lancet Oncol 2020 with multi-year median duration of response!).",
        whySucceededOrFailed: "Historic proof that a clean truncal fusion driver overrides organ histology across infants and adults alike; high selectivity kept off-target toxicities minimal, though solvent-front G595R/G623R mutations eventually emerge.",
        sideEffects: "Mostly Grade 1–2 on-target TRK effects: fatigue, elevated ALT/AST, **dizziness (~25%), weight gain (~15–20%), mild paresthesias, and rebound withdrawal pain (~30%) upon dose holds/discontinuation**.",
        refs: ["NCT02576431", "PMID:29466156", "PMID:32105622", "PMID:32422171"]
      },
      {
        modality: "1st-Gen CNS-Penetrant TRK/ROS1/ALK Oral TKI",
        drugName: "Entrectinib (Rozlytrek / RXDX-101)",
        company: "Ignyta / Roche",
        era: "2019–Present (STARTRK-2)",
        status: "FDA Approved",
        mechanism: "Multi-target ATP-competitive inhibitor of TRKA/B/C, ROS1, and ALK specifically engineered for high blood-brain barrier penetration.",
        clinicalOutcome: "**FDA approved August 2019** tissue-agnostically for NTRK fusion-positive solid tumors (plus ROS1+ NSCLC) based on STARTRK-2 pooled analysis (NCT02568267, Lancet Oncol 2020: **57% ORR**, median DoR 10.4 mo, strong intracranial ORR ~50%+ in brain metastases).",
        whySucceededOrFailed: "Excellent intracranial CNS activity for patients with brain metastases or primary CNS tumors; however, higher CNS exposure and broader kinase profile brought higher rates of dizziness, weight gain, dysgeusia, cognitive effects, and rare CHF/fractures than larotrectinib.",
        sideEffects: "**On-target TRK CNS effects:** dizziness (~38%), dysgeusia (~43%), weight gain (~25–30%), paresthesias, ataxia/cognitive changes, withdrawal pain; plus congestive heart failure (~3%), QTc prolongation, and skeletal fractures.",
        refs: ["NCT02568267", "PMID:31838007", "PMID:32422171"]
      },
      {
        modality: "2nd-Gen Compact Macrocyclic TRK/ROS1/ALK TKI",
        drugName: "Repotrectinib (Augtyro / TPX-0005)",
        company: "Turning Point Therapeutics / Bristol Myers Squibb",
        era: "2024–Present (TRIDENT-1)",
        status: "FDA Approved",
        mechanism: "Ultra-compact (355 Da) 3D macrocyclic Type-I TKI engineered to sit deep inside the ATP cleft without extending into the solvent-front region—conquering TRKA G595R, TRKB G639R, and TRKC G623R resistance.",
        clinicalOutcome: "**FDA granted accelerated approval June 13, 2024** for adult and pediatric (≥12 yr) NTRK fusion-positive solid tumors (both TKI-naive and TKI-pretreated!) based on TRIDENT-1 (NCT03093116: **58% ORR** in TKI-naive NTRK+ and **50% ORR** in TKI-pretreated NTRK+ tumors including solvent-front mutants!).",
        whySucceededOrFailed: "Structural-chemistry home run: rigid macrocyclization overcame solvent-front steric resistance cleanly across both NTRK and ROS1 while retaining potent intracranial CNS penetration.",
        sideEffects: "**Pronounced on-target CNS TRK toxicity:** dizziness (~60%+, mostly Grade 1–2; managed with ramp-up dosing 160 mg QD × 14d → BID), dysgeusia (~50%), peripheral neuropathy (~47%), ataxia (~20%), constipation, weight gain, withdrawal pain.",
        refs: ["NCT03093116", "PMID:41639379"]
      },
      {
        modality: "2nd-Gen Macrocyclic Pan-TRK Inhibitor",
        drugName: "Selitrectinib (BAY 2731954 / LOXO-195)",
        company: "Loxo Oncology / Bayer",
        era: "2017–2023 (Phase 1/2)",
        status: "Failed / Halted",
        mechanism: "Compact macrocyclic selective pan-TRK inhibitor designed specifically to overcome TRKA G595R and TRKC G623R solvent-front mutations after larotrectinib.",
        clinicalOutcome: "Demonstrated rapid clinical proof-of-concept in solvent-front-mutant patients (Cancer Discov 2017; ~45% ORR in on-target resistance in Phase 1/2 NCT03215511), *but* Bayer discontinued further commercial development and closed expanded access.",
        whySucceededOrFailed: "Proved the macrocyclic solvent-front concept first in humans, yet narrow commercial scale (ultra-rare 2L NTRK subset), dose-limiting on-target dizziness/ataxia, xDFG G667C escape, and competition from FDA-approved repotrectinib led Bayer to halt development.",
        sideEffects: "Dose-limiting on-target dizziness, ataxia, gait disturbance, nausea/vomiting, withdrawal pain.",
        refs: ["NCT03215511", "PMID:28578312"]
      }
    ],
    animationArchetype: "rtk_dimer",
    keyReferences: [
      { citation: "Drilon A et al. A Next-Generation TRK Kinase Inhibitor (LOXO-195 / Selitrectinib) Overcomes Acquired Resistance. Cancer Discovery 2017.", id: "PMID:28578312" },
      { citation: "Drilon A et al. Efficacy of Larotrectinib in TRK Fusion-Positive Cancers in Adults and Children. N Engl J Med 2018.", id: "PMID:29466156" },
      { citation: "Cocco E, Scaltriti M, Drilon A. NTRK fusion-positive cancers and TRK inhibitor therapy. Nat Rev Clin Oncol 2018.", id: "PMID:30333516" },
      { citation: "Doebele RC et al. Entrectinib in patients with advanced or metastatic NTRK fusion-positive solid tumours (STARTRK-2). Lancet Oncol 2020.", id: "PMID:31838007" },
      { citation: "Hong DS et al. Larotrectinib in patients with TRK fusion-positive solid tumours: pooled analysis. Lancet Oncol 2020.", id: "PMID:32105622" },
      { citation: "Liu D et al. Characterization of on-target adverse events caused by TRK inhibitor therapy (dizziness, weight gain, withdrawal pain). Ann Oncol 2020.", id: "PMID:32422171" },
      { citation: "Besse B et al. Repotrectinib in NTRK fusion-positive advanced solid tumors: a phase 1/2 trial (TRIDENT-1). Nature Medicine 2026.", id: "PMID:41639379" }
    ]
  }
];
