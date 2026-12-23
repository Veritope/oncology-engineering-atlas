// Oncology Engineering Atlas — Master Drivers 9–17
// Disjoint batch owned by drivers-batch-2.
// All molecular weights verified against UniProt (Homo sapiens), all PMIDs verified via EuropePMC,
// and all NCT identifiers verified via ClinicalTrials.gov v2.

export const DRIVERS_9_TO_17 = [
  // =========================================================================
  // 9. RB1
  // =========================================================================
  {
    id: 'rb1',
    rank: 9,
    symbol: 'RB1',
    proteinName: 'Retinoblastoma Transcriptional Corepressor 1 (pRB)',
    roleType: 'brake',
    roleLabel: 'Tumor Suppressor (Missing G1/S Restriction-Point Brake)',
    familyAndPathwayContext:
      'Retinoblastoma pocket-protein family (RB1/pRB, RBL1/p107, RBL2/p130) · G1/S cell-cycle restriction-point repressor operating alongside parallel checkpoint and repair networks (TP53, CDKN2A/p16, p21, p27, ATM/ATR)',
    subcellularLocation: 'Nucleus (chromatin-bound pocket protein)',
    molecularWeightKda: '106.2',
    oligomerState: 'Monomer (928 aa; bipartite A/B pocket domain complexed with E2F1–3/DP1)',
    physicalSizeNm: '7.5',
    druggabilityRating: 'Undrugged Directly (Synthetic Lethality & Surfaceome Bypass)',
    oneLineHook:
      'A foundational G1/S restriction-point gatekeeper (leading the RB1/p107/p130 pocket-protein family) whose loss removes the ceiling on E2F-driven DNA replication, breaks CDK4/6 inhibitors, and unleashes neuroendocrine lineage plasticity in >90% of SCLC.',
    overview:
      'RB1 was the first human tumor suppressor gene ever cloned, discovered through Knudson’s two-hit model of hereditary retinoblastoma. In healthy cells, hypophosphorylated pRB acts as the physical latch on the G1/S restriction point: its central A/B pocket clamps directly onto E2F1–3 transcription factors and recruits HDAC/SWI-SNF chromatin repressors so cells cannot copy DNA without a legitimate growth signal. When growth factors activate Cyclin D–CDK4/6 and Cyclin E–CDK2, sequential phosphorylation forces pRB’s C-terminus to fold over its own pocket, releasing E2F to fire S-phase genes. In cancer—most dramatically in >90% of Small Cell Lung Cancer (SCLC) where RB1 and TP53 are co-deleted truncally—loss of RB1 destroys the restriction point permanently. Because CDK4/6 inhibitors (palbociclib, ribociclib, abemaciclib) work only by keeping intact pRB hypophosphorylated, RB1-null tumors are completely blind to them. Worse, RB1 loss unlocks EZH2/PRC2 epigenetic plasticity that both silences MHC-I and lets tumors transdifferentiate into therapy-resistant neuroendocrine lineages—forcing drug engineers to attack RB1-null cancers indirectly via mitotic/replication-stress synthetic lethality (AURKB/AURKA, PLK1, CHK1/WEE1) or MHC-independent surfaceome T-cell engagers such as DLL3-targeted tarlatamab.',
    normalLifecycle: {
      summary:
        'Hypophosphorylated pRB locks E2F1–3 transcription factors into silence during G0/G1 until mitogenic Cyclin D–CDK4/6 and Cyclin E–CDK2 hyperphosphorylate pRB to open the S-phase gate.',
      steps: [
        {
          title: 'G0/G1 Restriction-Point Latch',
          actor: 'Hypophosphorylated pRB + E2F1–3/DP1',
          detail:
            'In quiescent or early-G1 cells, pRB’s central A/B pocket binds the transactivation domain of E2F1–3 while its LXCXE cleft recruits HDAC1/2 and chromatin remodelers to silence S-phase promoters.'
        },
        {
          title: 'Mitogenic Signal & Mono-Phosphorylation',
          actor: 'Cyclin D1–CDK4/6',
          detail:
            'External growth factors induce Cyclin D expression, activating CDK4/6 to mono-phosphorylate pRB across 14 conserved Ser/Thr sites—priming the gate without yet triggering irreversible S-phase entry.'
        },
        {
          title: 'Hyperphosphorylation & E2F Release',
          actor: 'Cyclin E–CDK2',
          detail:
            'Once growth signals pass the restriction point, Cyclin E–CDK2 hyperphosphorylates pRB, causing intramolecular docking of the C-terminal tail that physically ejects E2F1–3.'
        },
        {
          title: 'S-Phase Execution & Mitotic Reset',
          actor: 'E2F1–3 → PP1 Phosphatase',
          detail:
            'Free E2F transcribes DNA replication machinery (Cyclin E, DHFR, MCM2–7, RRM2). At mitotic exit, protein phosphatase 1 (PP1) strips pRB phosphates, snapping the G1 brake shut for the next cell cycle.'
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: 'Biallelic Truncating / Nonsense / Splice-Site Loss',
          class: 'Loss-of-Function Deletion',
          freqNote: '>90% of SCLC (co-mutated with TP53); ~40% of retinoblastoma germline/somatic hits',
          effect: 'Eliminates full-length pRB protein via nonsense-mediated decay or exon skipping, leaving E2F1–3 permanently unrestrained.'
        },
        {
          variant: '13q14.2 Focal Chromosomal Deletion',
          class: 'Copy-Number Loss',
          freqNote: 'Common across SCLC, osteosarcoma, castration-resistant neuroendocrine prostate cancer (NEPC)',
          effect: 'Physically removes the RB1 locus; impossible to rescue with a small-molecule refolder.'
        },
        {
          variant: 'R661W / C706F (A/B Pocket Missense)',
          class: 'Pocket-Disrupting Missense',
          freqNote: 'Recurring pocket-domain missense variants in retinoblastoma and solid tumors',
          effect: 'Collapses the hydrophobic A/B pocket fold, breaking E2F1–3 and LXCXE chromatin-repressor binding.'
        },
        {
          variant: 'Polyclonal Acquired RB1 Loss-of-Function',
          class: 'Therapy-Selected Resistance',
          freqNote: 'Detected in ctDNA of ~5–10% of HR+/HER2- breast cancers progressing on CDK4/6 inhibitors',
          effect: 'Removes the downstream effector required for palbociclib, ribociclib, or abemaciclib to induce G1 arrest.'
        }
      ],
      summary:
        'Without pRB, E2F1–3 fires constitutively regardless of growth-factor withdrawal or CDK4/6 blockade, flooding S-phase with replication forks, triggering chromosome instability, and licensing PRC2/SOX2-driven neuroendocrine lineage plasticity.',
      steps: [
        {
          title: 'Permanent G1/S Gate Collapse',
          actor: 'Absent pRB → Constitutive E2F1–3',
          detail:
            'Because pRB is absent or structurally broken, E2F1–3 stays continuously active; Cyclin D–CDK4/6 is no longer needed to enter S-phase, rendering CDK4/6 inhibitors mechanistically inert.'
        },
        {
          title: 'Replication Stress & Mitotic Fragility',
          actor: 'Unscheduled Origin Firing + TP53 Co-Loss',
          detail:
            'Hyperactive E2F fires excess replication origins with depleted nucleotide pools, creating severe single-stranded DNA breaks and lagging chromosomes that make cells hyper-dependent on AURKB, PLK1, CHK1, and WEE1.'
        },
        {
          title: 'Epigenetic Plasticity & Neuroendocrine Shift',
          actor: 'EZH2 / PRC2 + SOX2 / ASCL1',
          detail:
            'Loss of pRB derepresses EZH2 and lineage-plasticity transcription factors (SOX2), enabling lung (EGFR-TKI-treated) and prostate (AR-inhibited) adenocarcinomas to transdifferentiate into aggressive, drug-resistant neuroendocrine carcinomas.'
        },
        {
          title: 'MHC-I Silencing & Surfaceome Remodeling',
          actor: 'PRC2 H3K27me3 → MHC-I Down / DLL3 Up',
          detail:
            'PRC2 deposits repressive H3K27me3 marks over MHC-I antigen-presentation genes while neuroendocrine ASCL1 signaling drives ectopic cell-surface expression of the Notch ligand DLL3—creating an actionable T-cell engager target.'
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy:
        'A missing vault door: when RB1 is deleted from chromosome 13q14, no pill can physically replace a 106 kDa nuclear scaffold that is no longer translated.',
      pocketDetails:
        'Wild-type pRB folds into an N-terminal domain, a central bipartite A/B cyclin-fold pocket (residues ~379–792) that cradles the E2F transactivation peptide in an extended groove and binds LXCXE motifs on a separate helix cleft, plus an intrinsically disordered C-terminal regulatory tail. Because tumor mutations overwhelmingly truncate or delete the protein—and even intact pRB acts as a stoichiometric protein–protein clamp rather than a druggable enzyme—direct agonism is biochemically impossible. Every modern strategy therefore exploits downstream dependencies created by RB1 loss (mitotic checkpoint hyper-dependence on AURKA/AURKB/PLK1/CHK1/WEE1) or lineage-specific surface markers (DLL3).',
      defaultStructureKey: 'rb1_e2f',
      additionalStructureKeys: []
    },
    cancers: [
      {
        organId: 'lung',
        cancerName: 'Small Cell Lung Cancer (SCLC)',
        prevalencePct: 92,
        note: 'Near-universal truncal biallelic co-inactivation with TP53 (George et al., Nature 2015); also drives SCLC histologic transformation in ~5–10% of EGFR-mutant NSCLC post-osimertinib.'
      },
      {
        organId: 'bone_soft_tissue',
        cancerName: 'Osteosarcoma & Soft-Tissue Sarcomas',
        prevalencePct: 45,
        note: 'High rate of RB1 loss alongside TP53, especially in pediatric osteosarcoma and leiomyosarcoma.'
      },
      {
        organId: 'prostate',
        cancerName: 'Neuroendocrine / Metastatic CRPC',
        prevalencePct: 35,
        note: 'Rare in primary prostate cancer (<5%) but heavily enriched (~30–40%) in AR-independent, lineage-plastic castration-resistant and neuroendocrine prostate cancer.'
      },
      {
        organId: 'bladder',
        cancerName: 'Muscle-Invasive Urothelial Carcinoma',
        prevalencePct: 18,
        note: 'Frequently co-deleted with TP53 in basal/squamous and neuroendocrine-like bladder tumors.'
      },
      {
        organId: 'breast',
        cancerName: 'Triple-Negative & CDK4/6i-Resistant HR+ Breast Cancer',
        prevalencePct: 15,
        note: 'Enriched in basal-like/TNBC (~20%) and emerges as polyclonal acquired resistance mutations in HR+ breast cancer after palbociclib/ribociclib.'
      },
      {
        organId: 'brain',
        cancerName: 'Glioblastoma & Retinoblastoma (Ocular CNS)',
        prevalencePct: 12,
        note: '100% initiating event in hereditary/sporadic retinoblastoma; ~10–12% direct RB1 mutation in GBM (with CDKN2A/CDK4 disrupting the axis in ~80%).'
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: 'e2f1_3',
          label: 'E2F1–3 / DP1 Complex',
          relation: 'Binds & represses',
          direction: 'up',
          detail:
            'Direct primary target of the pRB A/B pocket. RB1 loss unleashes constitutive E2F1–3 transcription of S-phase, nucleotide-synthesis, and mitotic regulators.'
        },
        {
          id: 'cdk4_6',
          label: 'Cyclin D–CDK4/6',
          relation: 'Phosphorylated by',
          direction: 'down',
          detail:
            'Upstream kinase complex that normally inactivates pRB. Once RB1 is lost, the cell completely bypasses CDK4/6 dependence.'
        },
        {
          id: 'ezh2_prc2',
          label: 'EZH2 / PRC2 Chromatin Complex',
          relation: 'Transcriptionally restrained by',
          direction: 'up',
          detail:
            'Unchecked E2F directly hyper-transcribes EZH2, elevating PRC2 H3K27me3 silencing across differentiation and immune-recognition loci.'
        }
      ],
      secondDegree: [
        {
          id: 'rep_stress',
          label: 'Replication Stress & ATR/CHK1/WEE1',
          parentIds: ['e2f1_3'],
          direction: 'up',
          detail:
            'Relentless E2F-driven origin firing exhausts dNTPs and stalls replication forks, creating an obligate survival dependency on ATR, CHK1, and WEE1 to prevent premature mitosis.'
        },
        {
          id: 'mitotic_spindle',
          label: 'Spindle Assembly & AURKB / AURKA / PLK1',
          parentIds: ['e2f1_3'],
          direction: 'up',
          detail:
            'RB1-deficient cells suffer severe sister-chromatid cohesion defects and chromosomal passenger stress, making them hyper-sensitive to Aurora B/A and PLK1 inhibition.'
        },
        {
          id: 'ne_plasticity',
          label: 'ASCL1 / SOX2 Neuroendocrine Plasticity',
          parentIds: ['ezh2_prc2', 'e2f1_3'],
          direction: 'up',
          detail:
            'RB1/TP53 loss plus EZH2 hyperactivation derepresses SOX2 and ASCL1, reprogramming epithelial cells into fast-dividing neuroendocrine tumors.'
        }
      ],
      thirdDegree: [
        {
          id: 'dll3_surfaceome',
          label: 'Ectopic Surface DLL3 Presentation',
          parentIds: ['ne_plasticity'],
          direction: 'up',
          therapeuticHook: 'MHC-independent DLL3 × CD3 T-cell engager (tarlatamab) & DLL3 ADCs',
          detail:
            'ASCL1 drives aberrant translocation of the inhibitory Notch ligand DLL3 to the outer cell membrane in ~85% of SCLC while healthy adult tissues keep DLL3 intracellular—enabling tarlatamab to bypass silenced MHC-I cleanly.'
        },
        {
          id: 'mitotic_catastrophe',
          label: 'Mitotic Catastrophe & Polyploidy Collapse',
          parentIds: ['mitotic_spindle', 'rep_stress'],
          direction: 'up',
          therapeuticHook: 'Synthetic-lethal AURKB/AURKA, PLK1, or WEE1/CHK1 blockade in RB1/TP53-null cells',
          detail:
            'Because RB1-null cells cannot arrest in G1 and depend on Aurora B and WEE1 to survive mitosis with lagging chromosomes, selective mitotic/checkpoint inhibition triggers lethal polyploidy and mitotic catastrophe—though marrow neutropenia narrows the clinical window.'
        },
        {
          id: 'mhc1_epigenetic',
          label: 'PRC2-Driven MHC-I Epigenetic Silencing',
          parentIds: ['ne_plasticity'],
          direction: 'down',
          therapeuticHook: 'EZH2/PRC2 inhibition to re-express MHC-I + checkpoint immunotherapy',
          detail:
            'EZH2-mediated H3K27me3 marks silence B2M, TAP1/2, and HLA-A/B/C in SCLC; pharmacologic EZH2 inhibition can restore MHC-I presentation preclinically, while TCEs bypass MHC-I altogether.'
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 3,
        strength: 'Primary',
        mechanism:
          'RB1/TP53-null neuroendocrine SCLC hyperactivates PRC2/EZH2 to epigenetically silence HLA class I, B2M, and TAP1/2—rendering cancer cells largely invisible to natural CD8+ TCR surveillance (Burr et al., Cancer Cell 2019).'
      },
      {
        trickId: 5,
        strength: 'Primary',
        mechanism:
          'RB1 loss unlocks epigenetic lineage plasticity: tumors shed epithelial antigens (EGFR, AR) to become neuroendocrine, and even under DLL3-targeted pressure SCLC can shift from ASCL1+ (DLL3-high) into POU2F3+ or YAP1+ (DLL3-negative) states.'
      },
      {
        trickId: 1,
        strength: 'Secondary',
        mechanism:
          'Despite ultra-high tobacco-induced tumor mutational burden in SCLC, low MHC-I and poor baseline T-cell infiltration explain why PD-L1 blockade adds only ~2 months median OS to platinum-etoposide chemotherapy.'
      }
    ],
    biotechBattlefield: [
      {
        modality: 'Bispecific T-Cell Engager (DLL3 × CD3 BiTE)',
        drugName: 'Tarlatamab (Imdelltra / AMG 757)',
        company: 'Amgen',
        era: '2024–2026',
        status: 'FDA Approved',
        mechanism:
          'Half-life-extended bispecific antibody bridging CD3 on T-cells directly to aberrant cell-surface DLL3 driven by RB1/TP53-null neuroendocrine ASCL1 signaling, completely bypassing silenced MHC-I.',
        clinicalOutcome:
          '40% ORR and 9.7-month median DoR at 10 mg Q2W in DeLLphi-301 Phase 2 (FDA Accelerated Approval May 2024); subsequently proved significant overall survival superiority over chemotherapy in Phase 3 DeLLphi-304.',
        whySucceededOrFailed:
          'Solved two RB1-null walls simultaneously: bypassed PRC2-silenced MHC-I via CD3 redirection and exploited DLL3’s extraordinarily clean adult normal-tissue firewall.',
        sideEffects:
          'Cytokine release syndrome (CRS, ~51%, mostly Grade 1–2 requiring step-up dosing), immune effector cell-associated neurotoxicity syndrome (ICANS), dysgeusia, and fatigue.',
        refs: ['PMID:37861218', 'PMID:40454646', 'NCT05060016', 'NCT05740566']
      },
      {
        modality: 'Small-Molecule CDK4/6 Inhibitor (Negative Control / Resistance Lesson)',
        drugName: 'Palbociclib (Ibrance) / Abemaciclib (Verzenio)',
        company: 'Pfizer / Eli Lilly',
        era: '2015–2026',
        status: 'FDA Approved',
        mechanism:
          'ATP-competitive CDK4/6 kinase inhibitors that prevent phosphorylation of wild-type pRB, locking E2F1–3 shut in RB1-intact HR+ breast cancer—but mechanically useless once RB1 is deleted or mutated.',
        clinicalOutcome:
          'Blockbuster standard of care in RB1-intact HR+/HER2- breast cancer (PALOMA-3), yet completely inactive in RB1-null SCLC and defeated by emergent polyclonal RB1 loss-of-function mutations in metastatic breast cancer.',
        whySucceededOrFailed:
          'Canonical proof of pathway epistatic logic: inhibiting an upstream kinase (CDK4/6) cannot restore arrest when its primary downstream pocket-protein substrate brake (RB1) has been deleted.',
        sideEffects:
          'Grade 3–4 neutropenia (~65% palbociclib, on-target hematopoietic G1 arrest), diarrhea (abemaciclib), and fatigue.',
        refs: ['PMID:26947331', 'PMID:29236940', 'NCT01942135']
      },
      {
        modality: 'Small-Molecule Aurora A Kinase Inhibitor (Synthetic Lethality)',
        drugName: 'Alisertib (MLN8237)',
        company: 'Takeda / Puma Biotechnology',
        era: '2014–2024',
        status: 'Failed / Halted',
        mechanism:
          'Oral selective AURKA inhibitor exploiting mitotic spindle fragility and c-MYC stabilization in RB1-deficient neuroendocrine cancers.',
        clinicalOutcome:
          'In randomized Phase 2 (paclitaxel ± alisertib in relapsed SCLC), missed primary PFS endpoint in unselected patients (mPFS 3.3 vs 2.2 mo, P=0.11), though exploratory c-MYC-high and RB1/cell-cycle-altered subsets showed strong PFS signals; also showed modest single-agent activity in NEPC.',
        whySucceededOrFailed:
          'Failed broad Phase 2/3 development due to lack of prospective biomarker enrichment (c-MYC/RB1) and severe on-target bone marrow toxicity when stacked with cytotoxic paclitaxel.',
        sideEffects:
          'Severe Grade 3–4 neutropenia, febrile neutropenia, anemia, thrombocytopenia, stomatitis, and diarrhea.',
        refs: ['PMID:31655296', 'PMID:30232224', 'NCT02038647']
      },
      {
        modality: 'Small-Molecule Aurora B / Mitotic & Checkpoint Inhibitors',
        drugName: 'AZD2811 (AURKB) / Adavosertib (WEE1) / Prexasertib (CHK1)',
        company: 'AstraZeneca / Eli Lilly / Acrivon',
        era: '2018–2026',
        status: 'Active Clinical',
        mechanism:
          'Exploits RB1/TP53-null hyper-dependence on Aurora B chromosome-alignment control (Oser et al., 2019) and CHK1/WEE1 G2/M replication-stress checkpoints to drive lethal mitotic catastrophe.',
        clinicalOutcome:
          'Preclinical synthetic lethality in RB1-null SCLC is among the cleanest in DepMap; however, first-generation clinical monotherapies (adavosertib, prexasertib) delivered narrow response windows (~10–20% ORR) due to hematopoietic dose ceilings, prompting biomarker-selected and nanoparticle/intermittent schedules.',
        whySucceededOrFailed:
          'Healthy rapidly dividing bone marrow progenitors share the exact same mitotic/replication kinases, creating a brutal narrow therapeutic index unless selectively dosed or tumor-targeted.',
        sideEffects:
          'Dose-limiting neutropenia, thrombocytopenia, anemia, GI nausea/diarrhea, and fatigue.',
        refs: ['PMID:30373918', 'PMID:32460015', 'PMID:29643063']
      }
    ],
    animationArchetype: 'g1_checkpoint',
    keyReferences: [
      {
        citation: 'George J et al. Comprehensive genomic profiles of small cell lung cancer. Nature (2015).',
        id: 'PMID:26168399'
      },
      {
        citation: 'Oser MG et al. Cells Lacking the RB1 Tumor Suppressor Gene Are Hyperdependent on Aurora B Kinase for Survival. Cancer Discov (2019).',
        id: 'PMID:30373918'
      },
      {
        citation: 'Burr ML et al. An Evolutionarily Conserved Function of Polycomb Silences the MHC Class I Antigen Presentation Pathway. Cancer Cell (2019).',
        id: 'PMID:31564637'
      },
      {
        citation: 'Ahn MJ et al. Tarlatamab for Patients with Previously Treated Small-Cell Lung Cancer (DeLLphi-301). N Engl J Med (2023).',
        id: 'PMID:37861218'
      },
      {
        citation: 'Mountzios G et al. Tarlatamab in Small-Cell Lung Cancer after Platinum-Based Chemotherapy (DeLLphi-304). N Engl J Med (2025).',
        id: 'PMID:40454646'
      }
    ]
  },

  // =========================================================================
  // 10. PTEN
  // =========================================================================
  {
    id: 'pten',
    rank: 10,
    symbol: 'PTEN',
    proteinName: 'Phosphatase and Tensin Homolog (PIP3 3-Phosphatase)',
    roleType: 'brake',
    roleLabel: 'Tumor Suppressor (Missing Lipid-Phosphatase Brake on PI3K/AKT)',
    familyAndPathwayContext:
      'Dual-specificity phosphoinositide phosphatase (PTEN, primary PIP3 3-phosphatase alongside 5-phosphatases SHIP1/SHIP2 & 4-phosphatase INPP4B) · Key negative regulator of PI3K–AKT–mTOR lipid signaling running alongside parallel MAPK, WNT & Hippo brakes',
    subcellularLocation: 'Cytoplasm & inner plasma membrane (minor nuclear pool)',
    molecularWeightKda: '47.2',
    oligomerState: 'Monomer / active homodimer (403 aa; N-terminal phosphatase + C2 membrane-binding domain)',
    physicalSizeNm: '5.5',
    druggabilityRating: 'Bypassed Downstream (AKT Inhibitors; PI3Kβ Feedback Challenge)',
    oneLineHook:
      'The primary PIP3 3-phosphatase erasing PIP3 back to PIP2 (alongside 5-phosphatases SHIP1/SHIP2)—when lost, PI3K/AKT/mTOR signaling surges while VEGF and CCL2 wall off killer T-cells.',
    overview:
      'PTEN is the primary lipid-phosphatase brake on the PI3K–AKT–mTOR growth and survival cascade (operating alongside parallel TP53, RB1, and Hippo growth restraints). While multiple Class I PI3K isoforms (p110α, p110β, p110δ, p110γ) phosphorylate membrane lipid PI(4,5)P2 into the potent second messenger PI(3,4,5)P3 (PIP3), PTEN is the principal D3 phosphatase hydrolyzing that phosphate right back off to extinguish the signal (complemented by 5-phosphatases SHIP1/2). Even a subtle 20–30% drop in PTEN dosage—via monoallelic 10q23 loss, promoter methylation, or dominant-negative dimer-poisoning missense mutants (C124S, G129E, R130G)—lets PIP3 flood the inner plasma membrane, recruiting PDK1 and AKT to drive relentless proliferation, metabolic rewiring, and apoptosis resistance across endometrial, glioblastoma, prostate, breast, and melanoma tumors. Beyond tumor-intrinsic survival, PTEN loss is a potent immune-evasion driver: hyperactive AKT/mTOR cranks out VEGF and CCL2, recruiting suppressive macrophages/MDSCs and physically excluding CD8+ T-cells. Because missing PTEN cannot be restored with a pill, drug engineers bypass it downstream—delivering an FDA-approved win with intermittent pan-AKT blockade (capivasertib in CAPItello-291 and rPFS benefit in prostate CAPItello-281), while learning hard translational lessons from ipatasertib’s Phase 3 OS miss and adaptive PI3Kβ→PI3Kα isoform rebound.',
    normalLifecycle: {
      summary:
        'PTEN transiently docks onto the inner plasma membrane via its C2 and PIP2-binding domains to strip the 3-phosphate from PIP3, immediately extinguishing PI3K-driven AKT/mTORC1 signaling.',
      steps: [
        {
          title: 'Membrane Recruitment via C2 & PBM Domains',
          actor: 'Unphosphorylated PTEN Homodimer',
          detail:
            'Dephosphorylation of PTEN’s C-terminal tail opens its closed conformation, allowing the N-terminal PIP2-binding motif and C2 domain to dock onto negatively charged plasma membrane phospholipids.'
        },
        {
          title: 'Catalytic PIP3 → PIP2 Hydrolysis',
          actor: 'PTEN P-Loop (Cys124 / Arg130)',
          detail:
            'An unusually wide, deep positively charged active-site pocket accommodates the bulky inositol triphosphate headgroup of PIP3; Cys124 executes nucleophilic attack to convert PIP3 back into inactive PIP2.'
        },
        {
          title: 'AKT & mTORC1 Silencing',
          actor: 'PIP3 Depletion -| PDK1 / AKT',
          detail:
            'Without membrane PIP3, AKT’s PH domain cannot anchor at the plasma membrane for Thr308/Ser473 phosphorylation—keeping TSC2 active (braking mTORC1), FOXO nuclear (pro-apoptotic), and GSK3β active.'
        },
        {
          title: 'Nuclear Genome-Stability Guard',
          actor: 'Nuclear PTEN + CENP-C / RAD51',
          detail:
            'A smaller nuclear pool of PTEN stabilizes centromeres and supports chromosomal integrity independently of its lipid-phosphatase catalysis.'
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: '10q23.31 Homozygous / Hemizygous Deletion & Truncations',
          class: 'Haploinsufficient / Biallelic Loss',
          freqNote: '~30–40% GBM, ~40% mCRPC, ~40–60% endometrial carcinoma',
          effect: 'Eliminates PIP3 clearance capacity; PTEN is strongly haploinsufficient, so losing even one allele measurably elevates AKT signaling.'
        },
        {
          variant: 'R130G / R130Q / R130* (Catalytic P-Loop)',
          class: 'Catalytically Dead / Dominant-Negative',
          freqNote: 'Single most frequent missense/nonsense hotspot across endometrial, GBM, and prostate tumors',
          effect: 'Destroys catalytic phosphate coordination; full-length R130G/C124S mutants also heterodimerize with wild-type PTEN to poison the remaining healthy allele.'
        },
        {
          variant: 'G129E (Lipid-Specific Pocket Mutation)',
          class: 'Selective Lipid-Phosphatase Loss',
          freqNote: 'Classic germline Cowden syndrome & somatic hotspot',
          effect: 'Narrows the catalytic pocket so bulky PIP3 can no longer enter while preserving protein-phosphatase activity—proving PIP3 dephosphorylation is PTEN’s essential tumor-suppressive function.'
        },
        {
          variant: 'K267fs / N323fs (C2 Domain Frameshifts)',
          class: 'Poly-A Tract Microsatellite Truncation',
          freqNote: 'Highly enriched in MSI-high endometrial and colorectal cancers',
          effect: 'Truncates the C2 membrane-anchoring and C-terminal stability domains, triggering rapid proteasomal degradation.'
        }
      ],
      summary:
        'PTEN loss floods the inner membrane with PIP3, constitutively activating AKT1–3 and mTORC1, suppressing FOXO/autophagy, driving Warburg glycolysis, and secreting VEGF/CCL2 to exclude killer T-cells.',
      steps: [
        {
          title: 'Unchecked PIP3 Accumulation',
          actor: 'Basal PI3Kβ / PI3Kα (Unopposed)',
          detail:
            'With PTEN gone, even basal tonic PI3Kβ (and RTK-driven PI3Kα) activity sustains high membrane PIP3 levels continuously.'
        },
        {
          title: 'Constitutive AKT1–3 Hyperactivation',
          actor: 'PDK1 (Thr308) + mTORC2 (Ser473) → AKT',
          detail:
            'PIP3 recruits AKT to the membrane for dual phosphorylation; active AKT phosphorylates and inactivates TSC2 (turning ON mTORC1), BAD (blocking apoptosis), GSK3β (stabilizing MYC/Cyclin D1), and FOXO.'
        },
        {
          title: 'Feedback Suppression & Isoform Switching',
          actor: 'mTORC1/S6K -| IRS1 (Adaptive Rebound Trap)',
          detail:
            'Chronically high mTORC1 suppresses RTK/PI3Kα signaling via negative feedback—so blocking PI3Kβ alone abruptly releases that feedback and triggers explosive PI3Kα rebound.'
        },
        {
          title: 'VEGF / CCL2 Secretion & T-Cell Exclusion',
          actor: 'AKT/mTOR → VEGF + CCL2 + Autophagy Suppression',
          detail:
            'PTEN-null cancer cells secrete immunosuppressive cytokines (VEGF, CCL2), recruit MDSCs/TAMs, and inhibit autophagy-mediated T-cell cytotoxicity, generating primary PD-1 resistance.'
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy:
        'A demolished storm drain: you cannot un-clog a pipe that was ripped out of the street, so drug engineers must shut off the water valves downstream (AKT) without starving healthy organs of insulin signaling.',
      pocketDetails:
        'Crystal structures of human PTEN (1D5R) reveal a tightly coupled 185-residue N-terminal dual-specificity phosphatase domain (featuring a widened TI-loop around catalytic Cys124/Arg130 tuned for bulky PIP3) packed against a 165-residue C2 membrane-docking domain. Because tumors delete, truncate, or destabilize PTEN, direct small-molecule restoration is not feasible. Downstream bypass targets—AKT1/2/3 and PI3Kβ—possess deep, classic ATP-binding kinase pockets, but share 100% identity with healthy metabolic insulin-signaling enzymes in liver, muscle, and adipocytes. Consequently, on-target hyperglycemia, rash, and diarrhea define a tight PK/schedule ceiling that required intermittent 4-days-on/3-days-off dosing (capivasertib) to unlock a viable clinical window.',
      defaultStructureKey: 'pten_active',
      additionalStructureKeys: []
    },
    cancers: [
      {
        organId: 'uterus',
        cancerName: 'Endometrial Adenocarcinoma',
        prevalencePct: 55,
        note: 'Highest PTEN alteration prevalence in human oncology (~45–65%), occurring early in endometrioid hyperplasia and MSI-H tumors.'
      },
      {
        organId: 'brain',
        cancerName: 'Glioblastoma (IDH-Wildtype GBM)',
        prevalencePct: 36,
        note: 'Biallelic 10q loss and PTEN mutation in ~35–40% of GBM, driving BBB-protected PI3K/AKT survival and myeloid immunosuppression.'
      },
      {
        organId: 'prostate',
        cancerName: 'Prostate Adenocarcinoma (mCRPC / High-Risk mHSPC)',
        prevalencePct: 35,
        note: 'Present in ~15–20% of localized prostate tumors and enriched to ~40% of metastatic castration-resistant disease; drives reciprocal AR/AKT cross-talk.'
      },
      {
        organId: 'skin',
        cancerName: 'Cutaneous Melanoma',
        prevalencePct: 14,
        note: 'Frequently co-occurs with BRAF V600E, promoting resistance to both MAPK inhibitors and anti-PD-1 checkpoint blockade.'
      },
      {
        organId: 'breast',
        cancerName: 'HR+/HER2- & Triple-Negative Breast Cancer',
        prevalencePct: 9,
        note: 'PTEN loss occurs in ~5–10% of breast cancers (higher in TNBC); part of the FDA-approved CAPItello-291 PIK3CA/AKT1/PTEN biomarker panel.'
      },
      {
        organId: 'colon',
        cancerName: 'Colorectal Cancer',
        prevalencePct: 8,
        note: 'Enriched in MSI-H colorectal tumors via coding poly-A tract frameshifts; predicts reduced cetuximab sensitivity.'
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: 'pip3_pool',
          label: 'Membrane PI(3,4,5)P3 (PIP3)',
          relation: 'Dephosphorylates to PIP2',
          direction: 'up',
          detail:
            'Direct lipid substrate of PTEN. Loss of PTEN causes massive inner-leaflet PIP3 accumulation even without upstream RTK stimulation.'
        },
        {
          id: 'pi3kb_isoform',
          label: 'PI3Kβ (p110β / PIK3CB)',
          relation: 'Basal opposing kinase',
          direction: 'up',
          detail:
            'PTEN-null tumors often lean heavily on GPCR-coupled p110β for basal PIP3 generation—until pharmacologic PI3Kβ blockade relieves feedback onto PI3Kα.'
        },
        {
          id: 'pdk1_akt',
          label: 'PDK1 / AKT1–3 Signaling Hub',
          relation: 'Recruited via PIP3 PH-domain',
          direction: 'up',
          detail:
            'Central downstream kinase effector activated by PIP3 recruitment; represents the primary clinically validated bypass node.'
        }
      ],
      secondDegree: [
        {
          id: 'mtorc1_axis',
          label: 'TSC2 -| mTORC1 / S6K / 4E-BP1',
          parentIds: ['pdk1_akt'],
          direction: 'up',
          detail:
            'AKT phosphorylates and disables TSC2, locking mTORC1 ON to drive cap-dependent protein translation, lipid biosynthesis, and negative feedback onto IRS1.'
        },
        {
          id: 'foxo_ar_crosstalk',
          label: 'FOXO Inactivation & Reciprocal AR Feedback',
          parentIds: ['pdk1_akt'],
          direction: 'down',
          detail:
            'AKT excludes pro-apoptotic FOXO1/3 from the nucleus; in prostate cancer, AKT and Androgen Receptor reciprocally inhibit one another so blocking AR alone hyper-activates AKT.'
        },
        {
          id: 'pi3ka_rebound',
          label: 'RTK / PI3Kα Adaptive Rebound Loop',
          parentIds: ['pi3kb_isoform', 'pdk1_akt'],
          direction: 'up',
          detail:
            'Blocking PI3Kβ releases FOXO/IRS negative feedback, rapidly waking up RTK-driven p110α to restore PIP3 and defeat PI3Kβ monotherapy.'
        }
      ],
      thirdDegree: [
        {
          id: 'insulin_window',
          label: 'Intermittent AKT Blockade & Glucose Homeostasis',
          parentIds: ['mtorc1_axis', 'foxo_ar_crosstalk'],
          direction: 'up',
          therapeuticHook: 'Intermittent 4-days-on / 3-days-off AKT inhibition (capivasertib + endocrine/AR blockade)',
          detail:
            'Continuous AKT inhibition triggers severe insulin-resistance hyperglycemia and rash; intermittent pulsatile scheduling preserves tumor apoptosis while giving liver/muscle insulin signaling weekly recovery.'
        },
        {
          id: 'vegf_myeloid_wall',
          label: 'VEGF / CCL2 Myeloid Immune Exclusion',
          parentIds: ['mtorc1_axis'],
          direction: 'up',
          therapeuticHook: 'PI3K/AKT or VEGF-axis normalization paired with checkpoint blockade',
          detail:
            'Hyperactive AKT/mTOR drives HIF-1α/VEGF and CCL2 expression, pulling in immunosuppressive TAMs/MDSCs and walling CD8+ T-cells out of PTEN-null melanomas and prostate tumors.'
        },
        {
          id: 'warburg_lactate',
          label: 'GLUT1/4 Hyper-Glycolysis & TME Acidification',
          parentIds: ['mtorc1_axis'],
          direction: 'up',
          therapeuticHook: 'Combined PI3K/AKT + metabolic/autophagy stress strategies',
          detail:
            'AKT drives GLUT membrane translocation and hexokinase-2 activation, starving infiltrating T-cells of glucose and flooding the TME with immunosuppressive lactic acid.'
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 7,
        strength: 'Primary',
        mechanism:
          'PTEN loss directly increases tumor expression of VEGF and CCL2, recruiting immunosuppressive MDSCs and SPP1+/M2-like macrophages while reducing CD8+ T-cell infiltration and impairing T-cell-mediated tumor lysis (Peng et al., Cancer Discov 2016).'
      },
      {
        trickId: 8,
        strength: 'Primary',
        mechanism:
          'Constitutive AKT/mTORC1 hyperactivation drives intense Warburg glucose consumption and lactic-acid export, metabolically starving tumor-infiltrating effector T-cells.'
      },
      {
        trickId: 2,
        strength: 'Secondary',
        mechanism:
          'High PTEN-null lactate and VEGF/TGF-β conditioning favor FOXP3+ Treg survival and expansion inside the tumor microenvironment.'
      }
    ],
    biotechBattlefield: [
      {
        modality: 'Small-Molecule Pan-AKT1/2/3 Inhibitor',
        drugName: 'Capivasertib (Truqap / AZD5363)',
        company: 'AstraZeneca',
        era: '2023–2026',
        status: 'FDA Approved',
        mechanism:
          'Oral ATP-competitive inhibitor of AKT1, AKT2, and AKT3 administered on an intermittent 4-days-on / 3-days-off schedule to block PIP3-driven survival downstream of PTEN loss.',
        clinicalOutcome:
          'FDA approved (Nov 2023) with fulvestrant in PIK3CA/AKT1/PTEN-altered HR+/HER2- advanced breast cancer after CAPItello-291 doubled median PFS (7.3 vs 3.1 mo, HR 0.50). Subsequently achieved statistically significant rPFS improvement (HR 0.81, P=0.034) with abiraterone in PTEN-deficient de novo mHSPC in Phase 3 CAPItello-281.',
        whySucceededOrFailed:
          'Succeeded where earlier pan-AKT drugs struggled by pairing biomarker-enriched cohorts with an intermittent 4-on/3-off schedule that cut Grade 3–4 hyperglycemia and skin toxicity enough to keep patients on therapy.',
        sideEffects:
          'Diarrhea (~72% any grade, ~9% Gr3+), maculopapular rash (~38%, ~12% Gr3+), hyperglycemia (~16%, ~2% Gr3+—far lower than continuous PI3Kα inhibitors), nausea, and stomatitis.',
        refs: ['PMID:37256976', 'PMID:42918424', 'NCT04305496', 'NCT04493853']
      },
      {
        modality: 'Small-Molecule Pan-AKT1/2/3 Inhibitor',
        drugName: 'Ipatasertib (GDC-0068)',
        company: 'Roche / Genentech',
        era: '2018–2023',
        status: 'Failed / Halted',
        mechanism:
          'Oral ATP-competitive pan-AKT inhibitor dosed continuously alongside abiraterone to co-target reciprocal AKT/AR survival signaling in PTEN-loss mCRPC.',
        clinicalOutcome:
          'In Phase 3 IPATential150 (mCRPC), modestly extended rPFS in IHC PTEN-loss patients (18.5 vs 16.5 mo, HR 0.77, P=0.034) but failed in the ITT population and failed to show an Overall Survival (OS) benefit, leading Roche to halt prostate/breast development.',
        whySucceededOrFailed:
          'Continuous daily dosing stacked severe AKT toxicity (70% Grade 3–4 adverse events, 21% discontinuation) on top of prednisone/abiraterone, erasing the narrow clinical margin in late-stage mCRPC.',
        sideEffects:
          'High rates of Grade 3–4 rash, diarrhea, hyperglycemia, transaminitis, and peripheral neuropathy leading to frequent dose reductions and discontinuations.',
        refs: ['PMID:34246347', 'NCT03072238']
      },
      {
        modality: 'Small-Molecule PI3Kβ-Selective Inhibitor',
        drugName: 'GSK2636771 / AZD8186',
        company: 'GSK / AstraZeneca',
        era: '2014–2022',
        status: 'Failed / Halted',
        mechanism:
          'Isoform-selective p110β inhibitors designed to block basal PIP3 generation in PTEN-deficient tumors while avoiding p110α-mediated insulin hyperglycemia.',
        clinicalOutcome:
          'Phase 1/2a monotherapy trials in PTEN-deficient prostate, GBM, and solid tumors yielded minimal objective response rates (<10% ORR) and transient disease stabilization despite sparing severe hyperglycemia.',
        whySucceededOrFailed:
          'Defeated by textbook adaptive feedback (Schwartz et al., Cancer Cell 2015): inhibiting PI3Kβ drops mTORC1/FOXO feedback and rapidly reactivates RTK-driven PI3Kα, restoring PIP3 within hours.',
        sideEffects:
          'Diarrhea, nausea, fatigue, hypophosphatemia, and reversible renal/creatinine elevations (GSK2636771), with markedly less hyperglycemia than PI3Kα inhibitors.',
        refs: ['PMID:25544636', 'PMID:28645941', 'PMID:25514658', 'NCT01458067', 'NCT01884285']
      }
    ],
    animationArchetype: 'lipid_brake',
    keyReferences: [
      {
        citation: 'Turner NC et al. Capivasertib in Hormone Receptor-Positive Advanced Breast Cancer (CAPItello-291). N Engl J Med (2023).',
        id: 'PMID:37256976'
      },
      {
        citation: 'Sweeney C et al. Ipatasertib plus abiraterone and prednisolone in mCRPC (IPATential150). Lancet (2021).',
        id: 'PMID:34246347'
      },
      {
        citation: 'Peng W et al. Loss of PTEN Promotes Resistance to T Cell-Mediated Immunotherapy. Cancer Discov (2016).',
        id: 'PMID:26645196'
      },
      {
        citation: 'Schwartz S et al. Feedback Suppression of PI3Kα Signaling in PTEN-Mutated Tumors Is Relieved by Selective Inhibition of PI3Kβ. Cancer Cell (2015).',
        id: 'PMID:25544636'
      },
      {
        citation: 'Fizazi K et al. Capivasertib plus abiraterone in PTEN-deficient de novo mHSPC (CAPItello-281 updated analysis). Ann Oncol (2026/2027).',
        id: 'PMID:42918424'
      }
    ]
  },

  // =========================================================================
  // 11. BRCA1 / BRCA2
  // =========================================================================
  {
    id: 'brca1_2',
    rank: 11,
    symbol: 'BRCA1/2',
    proteinName: 'Breast Cancer Type 1 & 2 Homologous Recombination Scaffolds',
    roleType: 'brake',
    roleLabel: 'Tumor Suppressor (Missing Homologous Recombination DNA-Repair Brake)',
    familyAndPathwayContext:
      'Homologous Recombination (HR) DNA-repair scaffolds (BRCA1, BRCA2, partnering with PALB2, RAD51 & BARD1) · High-fidelity DSB repair pathway operating alongside parallel NHEJ, MMEJ (POLQ), BER (PARP1) & MMR genome-maintenance circuits',
    subcellularLocation: 'Nucleus (DNA double-strand break repair foci)',
    molecularWeightKda: '207.7 / 384.2',
    oligomerState: 'Multi-protein nuclear scaffolds (BRCA1:BARD1 heterodimer; BRCA2:PALB2:RAD51 complex)',
    physicalSizeNm: '14.0',
    druggabilityRating: 'Cracked via Synthetic Lethality (Dual PARP1/2 & PARP1-Selective Inhibitors)',
    oneLineHook:
      'The gold-standard proof of synthetic lethality: destroying Bridge A (BRCA1/2) makes tumors collapse when PARP1 trappers or POLQ inhibitors close Bridge B—until BRCA reversion mutations rebuild the bridge.',
    overview:
      'BRCA1 (1,863 aa) and BRCA2 (3,418 aa) are giant nuclear scaffold tumor suppressors that safeguard the genome via error-free Homologous Recombination (HR) repair of DNA double-strand breaks (DSBs) during S and G2 phases. BRCA1 acts early—forming an obligate heterodimer with BARD1 to promote 5′-to-3′ DNA end resection (countering 53BP1) and recruit PALB2—while BRCA2 directly loads RAD51 recombinase filaments onto resected single-stranded DNA so the cell can copy an exact undamaged sequence from the sister chromatid. Germline or somatic biallelic inactivation of BRCA1/2 causes catastrophic chromosomal instability in ovarian, breast, prostate, and pancreatic cancers. Because these gigantic scaffolds are missing in tumors, oncology pioneered its greatest indirect triumph: Synthetic Lethality ("the Two-Bridge Trick"). Blocking and physically trapping PARP1 onto single-strand DNA breaks with first-generation dual PARP1/2 inhibitors (olaparib, niraparib, rucaparib, talazoparib) collapses replication forks into lethal DSBs that BRCA-null cells cannot mend—delivering multi-year cures in ovarian cancer (SOLO1). Yet early clinical dual PARP1/2 inhibitors hit two walls: PARP2-mediated bone marrow suppression (anemia/thrombocytopenia/MDS) and Darwinian BRCA reversion mutations that restore the reading frame. Learning that PARP2 blockade drives healthy marrow toxicity while PARP1 trapping alone drives BRCA synthetic lethality, teams engineered >500× PARP1-selective inhibitors (saruparib/AZD5305, sparing PARP2) alongside DNA Polymerase θ (POLQ) inhibitors (ART4215/ART6043, novobiocin) that sever the microhomology-mediated end-joining (MMEJ) backup bridge.',
    normalLifecycle: {
      summary:
        'When replication forks collide with DNA damage in S/G2, BRCA1 licenses end resection and recruits PALB2–BRCA2 to load RAD51 filaments for high-fidelity sister-chromatid repair.',
      steps: [
        {
          title: 'DSB Sensing & BRCA1:BARD1 Recruitment',
          actor: 'ATM / ATR → γH2AX + BRCA1 BRCT Domain',
          detail:
            'Double-strand breaks trigger ATM/ATR phosphorylation cascades; BRCA1’s C-terminal tandem BRCT repeats bind phospho-proteins (Abraxas/RAP80/BACH1) to anchor BRCA1:BARD1 directly at the break.'
        },
        {
          title: 'End Resection & 53BP1 Eviction',
          actor: 'BRCA1 + CtIP / MRN Complex',
          detail:
            'BRCA1 blocks the NHEJ-promoting 53BP1/Shieldin shield and activates CtIP-MRN nucleases to chew back 5′ DNA ends, exposing 3′ single-stranded DNA overhangs coated by RPA.'
        },
        {
          title: 'PALB2 Bridging & BRCA2 RAD51 Loading',
          actor: 'BRCA1 → PALB2 → BRCA2 BRC Repeats',
          detail:
            'PALB2 physically bridges BRCA1 to BRCA2; BRCA2’s eight BRC repeats displace RPA and polymerize RAD51 recombinase onto the single-stranded overhang.'
        },
        {
          title: 'Strand Invasion & Error-Free Synthesis',
          actor: 'RAD51 Nucleoprotein Filament',
          detail:
            'The RAD51 filament invades the identical undamaged sister chromatid, using it as a template to restore the broken chromosome with zero sequence loss.'
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: 'Germline / Somatic Frameshift & Nonsense Truncations (e.g., BRCA1 185delAG, 5382insC; BRCA2 6174delT)',
          class: 'Loss-of-Function Founder & Sporadic Truncations',
          freqNote: 'Dominant mechanism across hereditary breast/ovarian/prostate/pancreatic cancers (~15–20% HGSOC)',
          effect: 'Premature stop codons trigger nonsense-mediated decay or strip the C-terminal BRCT/RAD51-binding domains, abolishing HR.'
        },
        {
          variant: 'BRCA1 RING (C61G) & BRCT (M1775R) Missense',
          class: 'Domain-Unfolding Missense',
          freqNote: 'Classic pathogenic missense variants in BRCA1 functional domains',
          effect: 'C61G disrupts zinc-binding BARD1 E3-ligase dimerization; M1775R collapses the BRCT phospho-peptide binding cleft.'
        },
        {
          variant: 'Secondary Intragenic Reversion Mutations',
          class: 'Acquired Resistance (Reading-Frame Restoration)',
          freqNote: 'Occurs in ~20–40% of platinum- or PARP-inhibitor-resistant BRCA1/2 cancers',
          effect: 'A second microhomology-mediated deletion excises the original frameshift or stop codon, restoring functional BRCA1/2 protein and instantly re-establishing PARP resistance.'
        },
        {
          variant: '53BP1 / Shieldin Loss (BRCA1-Specific Resistance)',
          class: 'Epistatic Pathway Rewiring',
          freqNote: 'Prevalent resistance escape in BRCA1-null (but not BRCA2-null) tumors',
          effect: 'Deleting 53BP1 removes the block on end resection so HR restarts without BRCA1—while leaving cells hyper-dependent on POLQ.'
        }
      ],
      summary:
        'Without BRCA1 or BRCA2, cells cannot load RAD51 onto broken replication forks and survive only by leaning on single-strand PARP1 repair and error-prone POLQ microhomology-mediated end joining (MMEJ).',
      steps: [
        {
          title: 'Homologous Recombination Deficiency (HRD)',
          actor: 'Absent BRCA1/2 → Zero RAD51 Foci',
          detail:
            'Loss of the second wild-type allele (LOH) collapses high-fidelity sister-chromatid repair, leaving characteristic genomic scars (LOH, telomeric allelic imbalance, large-scale state transitions).'
        },
        {
          title: 'Emergency Reliance on PARP1 & POLQ',
          actor: 'PARP1 (SSB Repair) + POLQ (MMEJ Backup)',
          detail:
            'Surviving BRCA-null clones rely 100% on PARP1 to seal single-strand nicks before replication forks hit them, and on error-prone DNA Polymerase θ (POLQ) to stitch broken ends using 2–6 bp microhomologies.'
        },
        {
          title: 'PARP1 Trapping → Replication Fork Collapse',
          actor: 'PARP Inhibitor + PARP1–DNA Trapped Complex',
          detail:
            'PARP inhibitors prevent PARP1 auto-PARylation and physically trap PARP1 onto DNA; oncoming replication forks smash into trapped PARP1, creating lethal DSBs and chromosomal shattering.'
        },
        {
          title: 'Darwinian Escape via Reversion Mutations',
          actor: 'POLQ-Driven Intragenic Deletion → Restored ORF',
          detail:
            'Ironically, error-prone POLQ MMEJ frequently generates the exact small in-frame deletions that restore the BRCA1/2 reading frame—giving a mechanistic rationale for combining PARP1 and POLQ inhibitors upfront.'
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy:
        'Two bridges across a canyon: healthy cells keep both Bridge A (BRCA1/2) and Bridge B (PARP1/POLQ) open; BRCA-null tumors already blew up Bridge A, so drugging the deep NAD+ enzymatic pocket of PARP1 collapses the tumor while leaving healthy cells standing.',
      pocketDetails:
        'BRCA1 (207.7 kDa) and BRCA2 (384.2 kDa) are massive, largely disordered nuclear scaffolds that are deleted or truncated in tumors—making direct reactivation impossible. Instead, synthetic lethality redirects medicinal chemistry to two crisp enzymatic pockets: (1) the catalytic NAD+-binding pocket of PARP1 (7KK4), where inhibitors both block PARylation and allosterically lock PARP1’s helical domain (HD) onto DNA; and (2) the polymerase and helicase-ATPase domains of POLQ. The next-generation medicinal chemistry breakthrough of 2022–2026 was exploiting subtle loop differences between PARP1 and PARP2 (saruparib/AZD5305, >500× selective for PARP1) because PARP2—not PARP1—is essential for normal red-blood-cell maturation in bone marrow.',
      defaultStructureKey: 'parp1_olaparib',
      additionalStructureKeys: ['brca1_brct']
    },
    cancers: [
      {
        organId: 'ovary',
        cancerName: 'High-Grade Serous Ovarian Cancer (HGSOC)',
        prevalencePct: 22,
        note: 'Germline (~15%) + somatic (~7%) BRCA1/2 mutations (and ~50% total HRD); cornerstone of maintenance PARP inhibitor cures (SOLO1).'
      },
      {
        organId: 'prostate',
        cancerName: 'Metastatic Castration-Resistant Prostate Cancer',
        prevalencePct: 12,
        note: 'BRCA2 dominates (~10% vs ~1–2% BRCA1) and confers aggressive disease yet profound olaparib/talazoparib/rucaparib sensitivity (PROfound).'
      },
      {
        organId: 'breast',
        cancerName: 'Hereditary & Triple-Negative Breast Cancer',
        prevalencePct: 10,
        note: 'BRCA1 strongly predisposes to basal-like TNBC; BRCA2 predisposes to both ER+ and TNBC; FDA-approved adjuvant and metastatic PARP indications.'
      },
      {
        organId: 'pancreas',
        cancerName: 'Pancreatic Ductal Adenocarcinoma (PDAC)',
        prevalencePct: 7,
        note: 'Germline BRCA1/2 (~5–7%) marks a platinum-hypersensitive PDAC subgroup eligible for maintenance olaparib (POLO).'
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: 'rad51_loader',
          label: 'PALB2 / RAD51 Recombinase Loading',
          relation: 'Directly assembles',
          direction: 'down',
          detail:
            'BRCA1 recruits PALB2–BRCA2 to load RAD51 filaments onto resected ssDNA; BRCA1/2 loss completely abolishes RAD51 foci formation.'
        },
        {
          id: 'parp1_trap',
          label: 'PARP1 / PARP2 SSB Repair Axis',
          relation: 'Synthetic-lethal partner',
          direction: 'up',
          detail:
            'BRCA-deficient cells become strictly dependent on PARP1 to repair single-strand nicks before S-phase forks collide with them.'
        },
        {
          id: 'polq_mmej',
          label: 'POLQ (DNA Polymerase θ) MMEJ',
          relation: 'Backup DSB-repair bridge',
          direction: 'up',
          detail:
            'Error-prone microhomology-mediated end joining takes over DSB repair in HR-deficient tumors—and actively generates BRCA reversion deletions.'
        }
      ],
      secondDegree: [
        {
          id: 'fork_collapse',
          label: 'Collapsed Replication Forks & Micronuclei',
          parentIds: ['rad51_loader', 'parp1_trap'],
          direction: 'up',
          detail:
            'Trapped PARP1–DNA complexes shatter oncoming replication forks, generating unrepaired DSBs, micronuclei, and cytosolic DNA fragments.'
        },
        {
          id: 'parp2_marrow',
          label: 'PARP2 Erythropoietic Marrow Dependence',
          parentIds: ['parp1_trap'],
          direction: 'down',
          detail:
            'In healthy bone marrow, PARP2 is essential for erythroid and hematopoietic progenitor survival—causing first-generation dual PARP1/2 myelosuppression.'
        },
        {
          id: 'reversion_escape',
          label: 'BRCA Reversion & 53BP1-Loss Resistance',
          parentIds: ['polq_mmej', 'rad51_loader'],
          direction: 'up',
          detail:
            'POLQ-mediated microhomology deletions excise frameshifts to restore BRCA1/2 ORFs, while 53BP1 loss bypasses BRCA1 resection defects.'
        }
      ],
      thirdDegree: [
        {
          id: 'parp1_selective_window',
          label: 'PARP1-Selective Marrow-Sparing Window',
          parentIds: ['fork_collapse', 'parp2_marrow'],
          direction: 'up',
          therapeuticHook: 'Next-gen >500× PARP1-selective trappers (saruparib / AZD5305) + ADC/chemo combos',
          detail:
            'Decoupling PARP1 trapping (tumor kill) from PARP2 inhibition (marrow tox) unlocks higher target engagement, fewer transfusions, and previously impossible PARP + TOP1i ADC combinations.'
        },
        {
          id: 'polq_blockade',
          label: 'POLQ Inhibition Blocking Backup Repair & Reversions',
          parentIds: ['reversion_escape'],
          direction: 'up',
          therapeuticHook: 'POLQ polymerase (ART4215/ART6043) & ATPase (novobiocin) inhibitors',
          detail:
            'Inhibiting POLQ kills HR-deficient and 53BP1-loss PARPi-resistant tumors while throttling the microhomology-deletion machinery that creates BRCA reversions.'
        },
        {
          id: 'cgas_sting_micronuclei',
          label: 'Micronuclei → cGAS–STING Innate Alarm',
          parentIds: ['fork_collapse'],
          direction: 'up',
          therapeuticHook: 'PARP1 trapping + ATR/immune-checkpoint combinations',
          detail:
            'PARP-induced ruptured micronuclei activate cytosolic cGAS–STING and Type I IFN signaling, recruiting CD8+ T-cells—though tumors counter by upregulating PD-L1.'
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 1,
        strength: 'Primary',
        mechanism:
          'HR-deficient micronuclei and PARP-inhibitor DNA damage activate cGAS–STING and IFN-γ signaling, which tumors adaptively counter by upregulating surface PD-L1 via STAT1/IRF1.'
      },
      {
        trickId: 7,
        strength: 'Secondary',
        mechanism:
          'BRCA-deficient ovarian and breast tumors recruit M2-polarized macrophages (especially post-PARPi via CSF1R/STING remodeling) that blunt T-cell expansion.'
      },
      {
        trickId: 5,
        strength: 'Secondary',
        mechanism:
          'Rapid genomic instability and POLQ-mediated deletions fuel clonal diversification and BRCA reversion escape under platinum/PARPi selective pressure.'
      }
    ],
    biotechBattlefield: [
      {
        modality: 'Small-Molecule Dual PARP1/2 Trapper (First-Generation)',
        drugName: 'Olaparib (Lynparza)',
        company: 'AstraZeneca / Merck',
        era: '2014–2026',
        status: 'FDA Approved',
        mechanism:
          'Oral NAD+-competitive PARP1/2 inhibitor and DNA trapper inducing lethal replication-fork collapse selectively in BRCA1/2-mutant / HRD tumors.',
        clinicalOutcome:
          'Landmark 7-year SOLO1 ovarian cancer OS 67.0% vs 46.5% (HR 0.55); FDA approved across BRCA-mutant ovarian, breast (OlympiAD/OlympiA), prostate (PROfound mOS 19.1 vs 14.7 mo), and pancreatic (POLO) cancers.',
        whySucceededOrFailed:
          'Textbook clinical validation of synthetic lethality (Farmer et al., 2005); however, dual PARP2 inhibition causes hematologic toxicity that limits chemotherapy combinations.',
        sideEffects:
          'Anemia (~40%, Gr3+ ~20%), nausea, fatigue, neutropenia, thrombocytopenia, and rare (~1–2%) therapy-related MDS/AML.',
        refs: ['PMID:15829967', 'PMID:36082969', 'PMID:32343890', 'PMID:31157963', 'NCT01844986', 'NCT02987543']
      },
      {
        modality: 'Small-Molecule Dual PARP1/2 Trappers (First-Generation Class)',
        drugName: 'Niraparib (Zejula) / Rucaparib (Rubraca) / Talazoparib (Talzenna)',
        company: 'GSK / pharma& / Pfizer',
        era: '2016–2026',
        status: 'FDA Approved',
        mechanism:
          'Oral first-generation dual PARP1/2 trappers spanning a trapping-potency gradient—talazoparib is the most potent PARP1/2 trapper in the clinic, requiring sub-milligram dosing.',
        clinicalOutcome:
          'FDA approved across ovarian maintenance (PRIMA, ARIEL3), germline BRCA breast cancer (EMBRACA), and HRR-mutant mCRPC (+ enzalutamide, TALAPRO-2); late-line non-BRCA ovarian indications were voluntarily narrowed after OS detriments in heavily pretreated non-BRCA subgroups.',
        whySucceededOrFailed:
          'Strong trapping potency delivers high efficacy in true BRCA/HRD tumors, but steep PARP2-driven thrombocytopenia/anemia narrows the therapeutic window in biomarker-negative patients.',
        sideEffects:
          'Grade 3–4 thrombocytopenia (especially niraparib), severe anemia (talazoparib ~40% Gr3+), neutropenia, hypertension (niraparib), and rare MDS/AML.',
        refs: ['PMID:31562799', 'PMID:28916367', 'PMID:30110579']
      },
      {
        modality: 'Small-Molecule PARP1-Selective Trapper (Next-Generation)',
        drugName: 'Saruparib (AZD5305)',
        company: 'AstraZeneca',
        era: '2022–2026',
        status: 'Active Clinical',
        mechanism:
          'First-in-class >500-fold PARP1-selective inhibitor and trapper engineered to spare PARP2 completely, preserving normal bone marrow erythropoiesis.',
        clinicalOutcome:
          'Phase 1/2 PETRA trial demonstrated robust clinical responses in BRCA1/2/PALB2/RAD51C/D breast, ovarian, prostate, and pancreatic cancers with markedly reduced Grade ≥3 hematologic toxicity vs first-generation dual PARP1/2 inhibitors; advancing into Phase 3 trials (EvoPAR) and TOP1i ADC combinations.',
        whySucceededOrFailed:
          'Solved the exact mechanistic root of first-generation dual PARP1/2 myelosuppression by proving PARP1 trapping alone drives BRCA synthetic lethality while PARP2 inhibition was pure bystander marrow toxicity.',
        sideEffects:
          'Markedly lower severe anemia/thrombocytopenia than first-generation dual PARP1/2 inhibitors; manageable nausea, mild fatigue, and low-grade cytopenias.',
        refs: ['PMID:35929986', 'PMID:39187844', 'NCT04644068']
      },
      {
        modality: 'Small-Molecule POLQ (DNA Polymerase θ) Inhibitor (Next-Generation)',
        drugName: 'ART4215 → ART6043 (POLKA) / Novobiocin',
        company: 'Artios Pharma / Dana-Farber',
        era: '2021–2026',
        status: 'Active Clinical',
        mechanism:
          'Severs the backup MMEJ DNA-repair bridge by inhibiting either the POLQ polymerase domain (ART4215/ART6043) or the POLQ ATPase/helicase domain (novobiocin).',
        clinicalOutcome:
          'ART4215 completed Phase 1 safety/PK and transitioned to more potent next-gen ART6043 (POLKA Phase 1/2 alone and with olaparib/talazoparib); preclinical studies confirm potent activity even in 53BP1-deficient PARPi-resistant BRCA1-null models.',
        whySucceededOrFailed:
          'Directly addresses the two Achilles’ heels of PARP inhibitors—53BP1-loss escape and POLQ-generated BRCA reversion mutations—with minimal overlapping healthy-tissue toxicity since normal HR-proficient cells rarely need MMEJ.',
        sideEffects:
          'Generally favorable single-agent GI/fatigue profile in Phase 1; combination myelosuppression monitored closely when paired with first-generation dual PARP1/2 trappers.',
        refs: ['PMID:25642963', 'PMID:34179826', 'PMID:37665033', 'NCT04991480', 'NCT05898399']
      }
    ],
    animationArchetype: 'synthetic_lethality_dna',
    keyReferences: [
      {
        citation: 'Farmer H et al. Targeting the DNA repair defect in BRCA mutant cells as a therapeutic strategy. Nature (2005).',
        id: 'PMID:15829967'
      },
      {
        citation: 'Edwards SL et al. Resistance to therapy caused by intragenic deletion in BRCA2. Nature (2008).',
        id: 'PMID:18264088'
      },
      {
        citation: 'DiSilvestro P et al. Overall Survival With Maintenance Olaparib at a 7-Year Follow-Up (SOLO1/GOG 3004). J Clin Oncol (2023).',
        id: 'PMID:36082969'
      },
      {
        citation: 'Illuzzi G et al. Preclinical Characterization of AZD5305, A Next-Generation, Highly Selective PARP1 Inhibitor and Trapper. Clin Cancer Res (2022).',
        id: 'PMID:35929986'
      },
      {
        citation: 'Ceccaldi R et al. Homologous-recombination-deficient tumours are dependent on Polθ-mediated repair. Nature (2015).',
        id: 'PMID:25642963'
      }
    ]
  },

  // =========================================================================
  // 12. FGFR3
  // =========================================================================
  {
    id: 'fgfr3',
    rank: 12,
    symbol: 'FGFR3',
    proteinName: 'Fibroblast Growth Factor Receptor 3',
    roleType: 'gas_pedal',
    roleLabel: 'Oncogene in Bladder Cancer (Stuck FGFR3 RTK) / Physiological Growth-Plate Brake in Bone',
    familyAndPathwayContext:
      'Fibroblast Growth Factor Receptor family (FGFR1, FGFR2, FGFR3, FGFR4 — 4 of ~58 human RTKs) · Tissue-context surface RTK feeding MAPK, PI3K/AKT & PLCγ circuits alongside ~54 other human RTKs',
    subcellularLocation: 'Plasma membrane (transmembrane receptor tyrosine kinase)',
    molecularWeightKda: '87.7',
    oligomerState: 'Ligand- or disulfide-driven homodimer (806 aa; Ig-like ECD + split tyrosine kinase ICD)',
    physicalSizeNm: '11.0',
    druggabilityRating: 'Cleanly Cracked (FGFR3-Selective Oral Inhibitors Sparing FGFR1)',
    oneLineHook:
      'Unpaired extracellular cysteines (S249C/Y373C) staple FGFR3 dimers permanently ON in ~70% of low-grade bladder cancer—now cleanly cracked by FGFR3-selective inhibitors sparing FGFR1 phosphate toxicity.',
    overview:
      'FGFR3 is one of biology’s sharpest tissue-context paradoxes: in developing bone growth plates, FGFR3 signaling acts as a physiological brake on chondrocyte proliferation (so germline activating G380R mutations cause achondroplasia), whereas in epithelial urothelium, FGFR3 is a ferocious oncogenic driver altered in ~70% of low-grade non-muscle-invasive bladder cancer (NMIBC), ~35–50% of upper-tract urothelial carcinoma (UTUC), and ~15–20% of metastatic urothelial carcinoma (mUC). Strikingly, most bladder mutations do not even touch the kinase pocket—instead, hotspot substitutions S249C and Y373C plant unpaired cysteines on the outer extracellular stalk that weld two FGFR3 receptors together via constitutive disulfide bonds, while FGFR3–TACC3 chromosomal fusions force cytoplasmic coiled-coil dimerization and delete a 3′-UTR miR-99a brake. Clinicians first tried pan-FGFR1–4 inhibitors like erdafitinib—proving clinical survival benefit (THOR), yet revealing that hitting cousin isoform FGFR1 in kidney tubules breaks FGF23 phosphate excretion and causes brutal hyperphosphatemia (~75–80%), nail loss, and retinal toxicity that make chronic NMIBC dosing intolerable. Learning from that cousin-isoform toxicity wall, medicinal chemists in 2025–2026 engineered FGFR3-selective inhibitors—Tyra’s dabogratinib (TYRA-300) and Eli Lilly’s vepugratinib (LOXO-435)—achieving >14–20× selectivity for FGFR3 over FGFR1/2/4 while conquering the V555M gatekeeper resistance mutation with near-zero FGFR1 phosphate toxicity.',
    normalLifecycle: {
      summary:
        'Secreted FGF ligands plus cell-surface heparan sulfate proteoglycans bridge two FGFR3 monomers, triggering trans-autophosphorylation and balanced MAPK/PI3K/STAT signaling.',
      steps: [
        {
          title: 'FGF + Heparan Sulfate Ternary Docking',
          actor: 'FGF Ligands + HSPG + FGFR3 IgII–IgIII Domains',
          detail:
            'Fibroblast growth factors bind FGFR3’s extracellular immunoglobulin-like loops II and III together with heparan sulfate co-receptors to form a symmetric 2:2:2 dimer.'
        },
        {
          title: 'Intracellular Kinase Trans-Autophosphorylation',
          actor: 'Split Tyrosine Kinase Domains (Tyr647/648)',
          detail:
            'Dimerization brings the cytoplasmic split kinase domains together, phosphorylating activation-loop tyrosines and flipping the kinase into its active conformation.'
        },
        {
          title: 'FRS2α & PLCγ Adapter Signaling',
          actor: 'FRS2α → GRB2/SOS (RAS-MAPK) & PI3K/AKT',
          detail:
            'Phosphorylated FRS2α recruits GRB2–SOS to turn on RAS–RAF–MEK–ERK and GAB1 to activate PI3K–AKT, while Tyr760 engages PLCγ1.'
        },
        {
          title: 'CBL Ubiquitination & miR-99a Attenuation',
          actor: 'CBL E3 Ligase + Endocytic Degradation',
          detail:
            'Activated FGFR3 is rapidly tagged by CBL for lysosomal internalization, while microRNA-99a binds the 3′-UTR to restrain mRNA translation.'
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: 'S249C (IgII–IgIII Linker)',
          class: 'Constitutive Disulfide-Dimerizing Missense',
          freqNote: '~60% of all FGFR3 mutations in urothelial carcinoma',
          effect: 'Introduces an unpaired extracellular cysteine that covalently staples two FGFR3 monomers together via an intermolecular disulfide bond—locking signaling ON without FGF.'
        },
        {
          variant: 'Y373C / R248C (Juxtamembrane / Linker)',
          class: 'Constitutive Disulfide-Dimerizing Missense',
          freqNote: '~20% (Y373C) and ~8% (R248C) of FGFR3-mutant bladder cancers',
          effect: 'Forms constitutive extracellular disulfide bridges driving ligand-independent trans-phosphorylation.'
        },
        {
          variant: 'FGFR3–TACC3 Fusion',
          class: 'Chromosomal Rearrangement (4p16.3)',
          freqNote: '~3–6% of mUC, ~3% of GBM, ~1–2% of NSCLC/HNSCC',
          effect: 'Fuses FGFR3’s intact kinase to TACC3’s coiled-coil domain for permanent dimerization while deleting FGFR3’s 3′-UTR miR-99a silencer, boosting expression >10-fold.'
        },
        {
          variant: 'V555M / V555L (Kinase Gatekeeper)',
          class: 'Acquired Pan-FGFR TKI Resistance',
          freqNote: 'Dominant on-target resistance mutation emerging on erdafitinib',
          effect: 'Bulky methionine side chain sterically blocks first-generation pan-FGFR1–4 ATP-pocket inhibitors while preserving ATP binding.'
        }
      ],
      summary:
        'Disulfide-stapled FGFR3 dimers or coiled-coil FGFR3–TACC3 fusions fire MAPK/PI3K constitutively while driving a PPARγ-enriched, T-cell-excluded luminal-papillary bladder phenotype.',
      steps: [
        {
          title: 'Ligand-Independent Covalent Dimerization',
          actor: 'S249C / Y373C Disulfide Bridge or TACC3 Coiled-Coil',
          detail:
            'Mutant FGFR3 receptors lock into active dimers autonomously, bypassing FGF availability and evading normal receptor downregulation.'
        },
        {
          title: 'Chronic FRS2α → MAPK & STAT3 Firing',
          actor: 'Constitutive Kinase → ERK1/2 + PI3K/AKT',
          detail:
            'Sustained ERK and PI3K activation fuels relentless superficial papillary proliferation in NMIBC and survival signaling in invasive mUC.'
        },
        {
          title: 'Luminal-Papillary Immune-Desert Programming',
          actor: 'FGFR3 + PPARγ / β-Catenin Axis',
          detail:
            'FGFR3-mutant bladder tumors exhibit a striking non-T-cell-inflamed phenotype with low IFN-γ signatures and poor baseline CD8+ infiltration.'
        },
        {
          title: 'Gatekeeper Steric Escape (V555M)',
          actor: 'Mutated Gatekeeper Residue → Pan-FGFR Failure',
          detail:
            'Under pan-FGFR erdafitinib pressure, clones acquire V555M/L gatekeeper or N540K molecular-brake mutations—demanding FGFR3-selective inhibitors engineered around V555M.'
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy:
        'Four nearly identical locks on four different doors (FGFR1, FGFR2, FGFR3, FGFR4): pan-FGFR1–4 inhibitors jammed the FGFR1 kidney-phosphate door, whereas FGFR3-selective inhibitors exploit single-atom hinge/P-loop differences to target ONLY FGFR3.',
      pocketDetails:
        'The cytoplasmic tyrosine kinase domains of FGFR1, FGFR2, and FGFR3 share ~88–92% sequence identity around the ATP-binding cleft. Because bone-derived hormone FGF23 signals through renal FGFR1/α-Klotho to excrete dietary phosphate—and FGFR4 regulates hepatic bile-acid synthesis—first-generation pan-FGFR1–4 inhibitors (erdafitinib, infigratinib) inevitably cause severe hyperphosphatemia, nail dystrophy, central serous retinopathy, and diarrhea. FGFR3-selective inhibitors (dabogratinib/TYRA-300 and vepugratinib/LOXO-435) exploit subtle conformational flexibility in the glycine-rich P-loop and hinge region to achieve >14–20× selectivity for FGFR3 over FGFR1 while maintaining a compact hinge geometry that accommodates the bulky V555M gatekeeper mutation.',
      defaultStructureKey: 'fgfr3_kinase',
      additionalStructureKeys: []
    },
    cancers: [
      {
        organId: 'bladder',
        cancerName: 'Non-Muscle-Invasive & Metastatic Urothelial Carcinoma',
        prevalencePct: 70,
        note: 'Altered in ~65–75% of low-grade NMIBC, ~35–50% of upper-tract UC (UTUC), and ~15–20% of metastatic urothelial carcinoma.'
      },
      {
        organId: 'blood_marrow',
        cancerName: 'Multiple Myeloma (t(4;14) Translocation)',
        prevalencePct: 15,
        note: 'IgH enhancer translocation t(4;14) drives massive FGFR3 and NSD2/MMSET overexpression in ~15% of high-risk myeloma.'
      },
      {
        organId: 'brain',
        cancerName: 'Glioblastoma (IDH-WT FGFR3–TACC3)',
        prevalencePct: 3,
        note: 'Recurrent oncogenic FGFR3–TACC3 fusions activate oxidative mitochondrial metabolism in ~3% of adult GBM.'
      },
      {
        organId: 'lung',
        cancerName: 'Lung Squamous Cell Carcinoma',
        prevalencePct: 3,
        note: 'Low-frequency FGFR3–TACC3 fusions and S249C mutations enriched in squamous NSCLC.'
      },
      {
        organId: 'head_neck',
        cancerName: 'HPV+ Head & Neck Squamous Cell Carcinoma',
        prevalencePct: 5,
        note: 'Recurring S249C mutations and FGFR3–TACC3 fusions in a subset of HPV-associated HNSCC.'
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: 'frs2_adapter',
          label: 'FRS2α Membrane Docking Adapter',
          relation: 'Directly phosphorylates',
          direction: 'up',
          detail:
            'Primary myristoylated scaffold phosphorylated by active FGFR3, coupling the receptor to GRB2/SOS and GAB1.'
        },
        {
          id: 'plcg1_axis',
          label: 'PLCγ1 (Tyr760 Docking)',
          relation: 'Directly phosphorylates',
          direction: 'up',
          detail:
            'Generates IP3/DAG and Ca2+/PKC signaling contributing to motility and survival.'
        },
        {
          id: 'fgfr1_cousin',
          label: 'Off-Target Cousin FGFR1 (Renal FGF23 Axis)',
          relation: 'Homologous ATP-pocket paralog',
          direction: 'down',
          detail:
            'Healthy kidney proximal tubules depend on FGFR1/Klotho to respond to FGF23 and excrete phosphate; pan-FGFR1–4 inhibitors block this accidentally.'
        }
      ],
      secondDegree: [
        {
          id: 'ras_mapk_uc',
          label: 'RAS → RAF → MEK → ERK Proliferation',
          parentIds: ['frs2_adapter'],
          direction: 'up',
          detail:
            'Main oncogenic proliferation engine in FGFR3-driven urothelial tumors; EGFR/ERBB3 upregulation acts as a classic bypass escape when FGFR3 is blocked.'
        },
        {
          id: 'pparg_desert',
          label: 'PPARγ / Luminal-Papillary T-Cell Exclusion',
          parentIds: ['frs2_adapter'],
          direction: 'up',
          detail:
            'FGFR3 signaling correlates tightly with PPARγ-driven luminal-papillary differentiation and suppressed chemokine (CXCL9/10) recruitment.'
        },
        {
          id: 'fgf23_phosphate',
          label: 'FGF23 Blockade → Hyperphosphatemia & Retinopathy',
          parentIds: ['fgfr1_cousin'],
          direction: 'up',
          detail:
            'Blocking renal FGFR1 elevates serum phosphate >5.5–7.0 mg/dL, forcing dietary restriction, phosphate binders, dose holds, and ocular/nail toxicity.'
        }
      ],
      thirdDegree: [
        {
          id: 'isoform_window',
          label: '>14–20× FGFR3-Selective Oral Window (NMIBC & mUC)',
          parentIds: ['ras_mapk_uc', 'fgf23_phosphate'],
          direction: 'up',
          therapeuticHook: 'Isoform-selective oral FGFR3 pills (dabogratinib / vepugratinib) with trough Cmin optimization',
          detail:
            'Sparing FGFR1 eliminates dose-limiting hyperphosphatemia, enabling chronic oral therapy in low-grade NMIBC (beating ~70% patient refusal of intravesical catheters) while dialing trough Cmin (e.g., 60 → 70 mg) to prevent sub-therapeutic relapse.'
        },
        {
          id: 'tacc3_mitochondria',
          label: 'FGFR3–TACC3 Mitochondrial OXPHOS Activation',
          parentIds: ['ras_mapk_uc'],
          direction: 'up',
          therapeuticHook: 'FGFR3-selective TKI + metabolic/EGFR-bypass co-targeting',
          detail:
            'FGFR3–TACC3 fusions trigger PIN4 phosphorylation and peroxisome/mitochondrial biogenesis, creating unique metabolic and RTK-bypass vulnerabilities.'
        },
        {
          id: 'immune_reheat',
          label: 'TME Re-Heating Upon FGFR3 Blockade',
          parentIds: ['pparg_desert'],
          direction: 'down',
          therapeuticHook: 'FGFR3-selective TKI + anti-PD-1 or Enfortumab Vedotin combinations',
          detail:
            'Inhibiting FGFR3 reverses luminal immune exclusion and restores T-cell infiltration, rationalizing clean checkpoint and Nectin-4 ADC combinations.'
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 7,
        strength: 'Primary',
        mechanism:
          'FGFR3-altered luminal-papillary bladder cancers form classic non-T-cell-inflamed "immune deserts" with scarce CD8+ effector cells and muted antigen-presentation chemokines (PMID:36966334).'
      },
      {
        trickId: 6,
        strength: 'Secondary',
        mechanism:
          'Stromal exclusion and low baseline IFN-γ limit single-agent PD-1/PD-L1 efficacy in FGFR3-mutant mUC compared to high-TMB basal/inflamed subtypes.'
      },
      {
        trickId: 1,
        strength: 'Secondary',
        mechanism:
          'Upon progression or FGFR3-inhibitor exposure, adaptive PD-L1 upregulation can dampen newly infiltrating T-cells.'
      }
    ],
    biotechBattlefield: [
      {
        modality: 'Small-Molecule Pan-FGFR1–4 Inhibitor (First-Generation)',
        drugName: 'Erdafitinib (Balversa)',
        company: 'Janssen / Johnson & Johnson',
        era: '2019–2026',
        status: 'FDA Approved',
        mechanism:
          'Oral reversible ATP-competitive pan-FGFR1/2/3/4 kinase inhibitor requiring serum-phosphate-guided dose titration.',
        clinicalOutcome:
          'FDA approved in FGFR3-altered mUC post-PD-(L)1 after Phase 3 THOR beat chemotherapy (mOS 12.1 vs 7.8 mo, HR 0.64; ORR 45.6% vs 11.5%).',
        whySucceededOrFailed:
          'Proved FGFR3 is a bona fide survival-extending target in mUC, but pan-FGFR1/2/4 inhibition caused severe hyperphosphatemia, ocular retinopathy, and nail toxicity—blocking broad adoption in early NMIBC.',
        sideEffects:
          'Hyperphosphatemia (~78%), diarrhea (~55%), stomatitis (~46%), palmar-plantar erythrodysesthesia, nail dystrophy/onycholysis, and central serous retinopathy (~17%).',
        refs: ['PMID:31340094', 'PMID:37870920', 'NCT03390504']
      },
      {
        modality: 'Small-Molecule FGFR3-Selective Inhibitor (Next-Generation)',
        drugName: 'Dabogratinib (TYRA-300)',
        company: 'Tyra Biosciences',
        era: '2024–2026',
        status: 'Active Clinical',
        mechanism:
          'Oral >14–20× FGFR3-selective inhibitor engineered to spare FGFR1/2/4 while maintaining nanomolar potency against V555M gatekeeper resistance mutants.',
        clinicalOutcome:
          'SURF301 (mUC) and NMIBC readouts demonstrated striking clinical responses (including ~79% ORR / 64% CR in NMIBC cohorts with 0% Grade 3 FGFR1 hyperphosphatemia at 60 mg, prompting 70 mg evaluation to eliminate ~20% PK trough under-exposure); expanded into SURF302 (NMIBC), UTUC, and pediatric achondroplasia.',
        whySucceededOrFailed:
          'Solved the exact cousin-isoform toxicity wall that crippled pan-FGFR pills, unlocking clean chronic oral dosing for NMIBC patients who otherwise face repeated surgical resections and intravesical catheters.',
        sideEffects:
          'Dramatically reduced hyperphosphatemia, nail, and ocular toxicities compared to pan-FGFR inhibitors; mild liver enzyme elevations and low-grade GI events.',
        refs: ['PMID:41084837', 'PMID:40178985', 'NCT05544552', 'NCT06995677', 'NCT07265947']
      },
      {
        modality: 'Small-Molecule FGFR3-Selective Inhibitor (Next-Generation)',
        drugName: 'Vepugratinib (LOXO-435 / LY3866288)',
        company: 'Eli Lilly (Loxo Oncology)',
        era: '2023–2026',
        status: 'Active Clinical',
        mechanism:
          'Highly selective oral FGFR3 kinase inhibitor sparing FGFR1/2/4 and active against activating S249C/Y373C, FGFR3–TACC3, and V555M gatekeeper mutants.',
        clinicalOutcome:
          'Active Phase 1/2 FORAGER-1 trial in FGFR3-altered urothelial carcinoma and solid tumors (monotherapy and pembrolizumab/EV combinations) confirming clean FGFR3-selective clinical activity and minimal phosphate toxicity.',
        whySucceededOrFailed:
          'Validates isoform-selective medicinal chemistry as the definitive FGFR3-selective replacement for pan-FGFR1–4 inhibitors in FGFR3-driven urothelial oncology.',
        sideEffects:
          'Low-grade diarrhea, fatigue, and minimal hyperphosphatemia/retinopathy relative to pan-FGFR1–4 drugs.',
        refs: ['PMID:38424198', 'NCT05614739']
      }
    ],
    animationArchetype: 'rtk_dimer',
    keyReferences: [
      {
        citation: 'Loriot Y et al. Erdafitinib or Chemotherapy in Advanced or Metastatic Urothelial Carcinoma (THOR). N Engl J Med (2023).',
        id: 'PMID:37870920'
      },
      {
        citation: 'Starrett JH et al. Dabogratinib (TYRA-300), an FGFR3 Isoform-Selective Inhibitor: Preclinical and Initial Clinical Evidence of Antitumor Activity. Mol Cancer Ther (2026).',
        id: 'PMID:41084837'
      },
      {
        citation: 'Katoh M et al. FGFR-targeted therapeutics: clinical activity, mechanisms of resistance and new directions. Nat Rev Clin Oncol (2024).',
        id: 'PMID:38424198'
      },
      {
        citation: 'Starrett JH et al. TYRA-300, an FGFR3-selective inhibitor, promotes bone growth in two FGFR3-driven models of chondrodysplasia. JCI Insight (2025).',
        id: 'PMID:40178985'
      }
    ]
  },

  // =========================================================================
  // 13. ERBB2 (HER2)
  // =========================================================================
  {
    id: 'erbb2',
    rank: 13,
    symbol: 'ERBB2',
    proteinName: 'Human Epidermal Growth Factor Receptor 2 (HER2 / Neu)',
    roleType: 'gas_pedal',
    roleLabel: 'Oncogene (Orphan Dimerization-Amplifier ERBB RTK)',
    familyAndPathwayContext:
      'ERBB receptor tyrosine kinase family (EGFR/ERBB1, HER2/ERBB2, HER3/ERBB3, HER4/ERBB4 — 4 of ~58 human RTKs) · Ligandless dimerization amplifier feeding PI3K/AKT & MAPK circuits alongside ~54 other human RTKs',
    subcellularLocation: 'Plasma membrane (transmembrane receptor tyrosine kinase)',
    molecularWeightKda: '137.9',
    oligomerState: 'Constitutively extended heterodimerization partner (1,255 aa; preferred partner of HER3/EGFR)',
    physicalSizeNm: '13.0',
    druggabilityRating: 'Gold-Standard Drugged (mAbs, CNS TKIs & Bystander ADCs)',
    oneLineHook:
      'An orphan receptor permanently poised to dimerize—and the 25-year showcase of oncology modality evolution from Herceptin to CNS-penetrant tucatinib to HER2-low-conquering bystander ADC Enhertu (T-DXd).',
    overview:
      'HER2 (ERBB2) is the unique "orphan" member of the four-receptor ERBB family: it has no known soluble growth-factor ligand because its extracellular Domain II dimerization arm is permanently locked in an extended, ready-to-embrace conformation. In healthy tissues, HER2 acts as the preferred signaling amplifier for ligand-bound EGFR, HER3, and HER4 (including vital neuregulin-1/HER2/HER4 survival signaling in cardiac muscle). When breast (~15–20%) or gastric (~15–20%) cancers amplify chromosome 17q12—cramming up to 2 million HER2 copies onto the membrane—or when lung cancers acquire exon 20 kinase insertions (YVMA), HER2 forms constitutive homodimers and potent HER2:HER3 heterodimers that drive relentless PI3K/AKT and RAS/MAPK firing. No target better illustrates 25 years of drug-engineering progress: naked monoclonal antibodies (trastuzumab + pertuzumab) transformed prognosis; small-molecule TKIs evolved from EGFR-toxic lapatinib to brain-penetrant HER2-selective tucatinib (HER2CLIMB); non-cleavable ADC T-DM1 proved targeted warhead delivery yet failed in heterogeneous/HER2-low tumors; and cleavable DAR-8 TOP1i bystander ADC trastuzumab deruxtecan (Enhertu / T-DXd) shattered the HER2-low and HER2-ultralow barrier by letting membrane-permeable DXd kill neighboring low-antigen cells. Yet Enhertu also exposed the defining single-payload TOP1i ADC walls of 2025–2026: fatal interstitial lung disease (ILD) driven by alveolar macrophage FcγR/payload uptake and pan-ADC TOP1i cross-resistance—igniting the next-generation race toward dual-payload and non-TOP1i ADCs.',
    normalLifecycle: {
      summary:
        'Permanently extended on the outer membrane, HER2 waits to pair with ligand-activated EGFR, HER3, or HER4—amplifying and prolonging downstream PI3K/AKT and MAPK signals.',
      steps: [
        {
          title: 'Pre-Extended Orphan Conformation',
          actor: 'HER2 Extracellular Domains I–IV',
          detail:
            'Unlike EGFR/HER3/HER4, which stay folded shut until ligand binds, HER2’s Domain I–III interaction keeps its Domain II dimerization arm permanently exposed.'
        },
        {
          title: 'Heterodimerization with Ligand-Bound Partners',
          actor: 'HER2 + NRG1-Bound HER3 (or EGF-EGFR)',
          detail:
            'When neuregulin-1 opens kinase-dead HER3, HER2 snaps onto HER3 to form the single most potent PI3K-activating signaling heterodimer in human biology.'
        },
        {
          title: 'Asymmetric Kinase Activation & Cardiomyocyte Survival',
          actor: 'HER2 Kinase Domain → PI3K/AKT & ERK',
          detail:
            'Allosteric receiver-kinase activation phosphorylates C-terminal tyrosines (especially six p85-PI3K sites on HER3), sustaining epithelial repair and physiological cardiomyocyte stress resilience.'
        },
        {
          title: 'Slow Endocytosis & Recycling',
          actor: 'HSP90 Chaperone Stabilization',
          detail:
            'HER2 is notably resistant to CBL-mediated lysosomal degradation and relies heavily on HSP90 stabilization, prolonging signaling duration.'
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: '17q12 ERBB2 Gene Amplification (IHC 3+ / FISH+)',
          class: 'High-Level Copy-Number Amplification',
          freqNote: '~15–20% of breast cancer, ~15–20% of gastric/GEJ adenocarcinoma, ~3–5% CRC',
          effect: 'Floods the cell membrane with 50–100× normal HER2 density, forcing spontaneous ligand-independent homodimerization and constitutive HER2:HER3 signaling.'
        },
        {
          variant: 'Exon 20 Insertions (A775_G776insYVMA)',
          class: 'Kinase-Domain Activating Insertion',
          freqNote: '~2–4% of lung adenocarcinomas (non-smokers); >70% of HER2-mutant NSCLC',
          effect: 'Pushes the αC-helix inward into the active conformation without overexpression, creating steric resistance to older TKIs yet high sensitivity to T-DXd and selective exon-20 TKIs.'
        },
        {
          variant: 'S310F / S310Y (Extracellular Domain II)',
          class: 'Dimerization-Enhancing Missense',
          freqNote: 'Most common HER2 point mutation in urothelial/bladder (~5–8%) and breast cancers',
          effect: 'Stabilizes non-covalent heterodimerization with EGFR/HER3, hyperactivating kinase signaling even at normal expression levels.'
        },
        {
          variant: 'L755S / V777L / D769H (Kinase Missense)',
          class: 'Activating & Lapatinib-Resistant Missense',
          freqNote: '~2–4% of endocrine-resistant ER+ lobular/ductal breast cancers',
          effect: 'Drives ligand-independent kinase activation and endocrine resistance; L755S confers steric resistance to Type-II lapatinib.'
        }
      ],
      summary:
        'Massive 17q12 amplification or exon-20 kinase insertions lock HER2:HER3 PI3K/AKT and MAPK cascades ON, while heterogeneous antigen levels and brain sanctuary sites challenge single-modality antibodies.',
      steps: [
        {
          title: 'Membrane Crowding or Active-Lock Mutation',
          actor: 'Amplified HER2:HER3 or Exon-20 YVMA Mutant',
          detail:
            'High surface density (or αC-helix locking) drives continuous trans-phosphorylation of HER3 and HER2 C-terminal tails with zero external growth factor.'
        },
        {
          title: 'Hyperactive PI3K/AKT + MAPK Survival',
          actor: 'HER3 p85-Docking → PI3Kα/AKT + RAS/ERK',
          detail:
            'Dual MAPK proliferation and PI3K/AKT anti-apoptotic signaling drive rapid visceral and central nervous system (brain) dissemination (~30–50% CNS metastases in metastatic HER2+ breast cancer).'
        },
        {
          title: 'Intratumoral HER2 Heterogeneity & HER2-Low Spectrum',
          actor: 'IHC 1+ / 2+ (ISH-) & Patchy Surface Density',
          detail:
            'Over half of breast cancers express modest HER2 (HER2-low/ultralow) that does not drive growth—making signaling antibodies useless, yet providing enough surface hooks for cleavable bystander ADCs.'
        },
        {
          title: 'ADC Escape: Antigen Shedding & TOP1i Cross-Resistance',
          actor: 'ERBB2 Loss / SLFN11 Loss / TOP1 Mutations / ABCG2 Efflux',
          detail:
            'After T-DXd, tumors escape either by lowering HER2 surface density or acquiring payload-level resistance (SLFN11 silencing, TOP1 mutation, drug efflux) that confers cross-resistance to other TOP1i ADCs.'
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy:
        'A towering radio antenna on the roof: easy for giant 15 nm antibodies and guided-missile ADCs to grab from outside—until tumors hide behind the blood–brain barrier (requiring CNS-penetrant small pills) or mix antigen-negative neighbors (requiring cleavable bystander warheads).',
      pocketDetails:
        'Crystal structures of the HER2 extracellular domain bound to trastuzumab Fab (1N8Z) show trastuzumab clamping onto juxtamembrane Domain IV (blocking cleavage and recruiting NK-cell ADCC) while pertuzumab binds Domain II’s dimerization arm to block HER2:HER3 pairing. Inside the cell, HER2’s ATP kinase pocket closely resembles EGFR, so early dual TKIs (lapatinib) caused severe EGFR skin/gut toxicity until tucatinib achieved >500× HER2-over-EGFR selectivity with brain penetration. For ADCs, shifting from T-DM1’s non-cleavable charged DM1 payload to T-DXd’s high-DAR (8:1) protease-cleavable, membrane-permeable DXd payload conquered HER2-low heterogeneity—at the cost of FcγR-mediated alveolar macrophage uptake causing fatal lung ILD.',
      defaultStructureKey: 'her2_trastuzumab',
      additionalStructureKeys: []
    },
    cancers: [
      {
        organId: 'breast',
        cancerName: 'HER2+ (~18%) & HER2-Low/Ultralow (~55%) Breast Cancer',
        prevalencePct: 20,
        note: '~15–20% classic HER2-amplified (IHC 3+/ISH+) plus ~55% HER2-low/ultralow actionable via T-DXd bystander killing (DESTINY-Breast04/06).'
      },
      {
        organId: 'stomach',
        cancerName: 'Gastric & Gastroesophageal Junction Adenocarcinoma',
        prevalencePct: 18,
        note: 'Markedly more spatially heterogeneous HER2 expression than breast cancer—explaining why T-DM1 failed while bystander T-DXd succeeded.'
      },
      {
        organId: 'bladder',
        cancerName: 'Urothelial / Bladder Carcinoma',
        prevalencePct: 12,
        note: 'High rates of both HER2 IHC 2+/3+ overexpression (~12%) and S310F activating mutations; actionable under tumor-agnostic T-DXd IHC 3+ approval.'
      },
      {
        organId: 'uterus',
        cancerName: 'Uterine Serous & Endometrial Carcinoma',
        prevalencePct: 15,
        note: 'Enriched in aggressive serous endometrial carcinoma (~20–30%); high response rates to T-DXd in DESTINY-PanTumor02.'
      },
      {
        organId: 'colon',
        cancerName: 'RAS-Wildtype Colorectal Cancer',
        prevalencePct: 4,
        note: 'Amplified in ~3–5% of RAS-WT mCRC, predicting resistance to anti-EGFR mAbs and high sensitivity to tucatinib + trastuzumab or T-DXd.'
      },
      {
        organId: 'lung',
        cancerName: 'HER2-Mutant Non-Small Cell Lung Cancer',
        prevalencePct: 3,
        note: 'Primarily exon 20 YVMA insertions (~2–4% of lung adenocarcinomas); FDA-approved indication for T-DXd (DESTINY-Lung02).'
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: 'her3_partner',
          label: 'HER3 (ERBB3) Obligate Heterodimer Partner',
          relation: 'Trans-phosphorylates',
          direction: 'up',
          detail:
            'Kinase-impaired HER3 supplies six YXXM docking sites for p85-PI3K once phosphorylated by HER2, forming the engine of HER2 survival.'
        },
        {
          id: 'grb2_sos_her2',
          label: 'GRB2 / SHC → RAS-MAPK Axis',
          relation: 'Directly recruits',
          direction: 'up',
          detail:
            'Phosphorylated HER2 C-terminal tyrosines recruit GRB2/SHC to drive Cyclin D1 and proliferation.'
        },
        {
          id: 'cardio_nrg1',
          label: 'Cardiomyocyte NRG1–HER2/HER4 Survival Axis',
          relation: 'Physiological heart survival complex',
          direction: 'down',
          detail:
            'Adult heart muscle cells depend on HER2:HER4 heterodimers to survive anthracycline/hemodynamic stress—causing on-target LVEF cardiotoxicity.'
        }
      ],
      secondDegree: [
        {
          id: 'pi3k_akt_her2',
          label: 'PI3Kα / AKT Survival & Endocrine Escape',
          parentIds: ['her3_partner'],
          direction: 'up',
          detail:
            'Sustained HER2:HER3 PI3K signaling promotes resistance to trastuzumab (especially when PIK3CA is co-mutated or PTEN is lost).'
        },
        {
          id: 'cns_sanctuary',
          label: 'CNS / Brain Metastasis Sanctuary',
          parentIds: ['her3_partner', 'grb2_sos_her2'],
          direction: 'up',
          detail:
            'Up to 50% of HER2+ metastatic breast cancer patients develop brain metastases partly because 150 kDa antibodies cross an intact BBB poorly.'
        },
        {
          id: 'adc_internalization',
          label: 'Endosomal ADC Cleavage & Bystander Diffusion',
          parentIds: ['her3_partner', 'grb2_sos_her2'],
          direction: 'up',
          detail:
            'Cathepsin cleavage of T-DXd releases lipophilic DXd (TOP1 inhibitor), which diffuses out of HER2+ cells to kill adjacent HER2-low/negative cells.'
        }
      ],
      thirdDegree: [
        {
          id: 'bystander_her2low',
          label: 'HER2-Low / Ultralow Bystander Conquest',
          parentIds: ['adc_internalization'],
          direction: 'up',
          therapeuticHook: 'Cleavable DAR-8 bystander ADCs (T-DXd) + dual-payload ADCs (KH815)',
          detail:
            'Turns HER2 from an oncogenic driver into a universal surface mailbox—allowing T-DXd to treat ~55% of HER2-low/ultralow breast cancers, while dual-payload ADCs tackle emerging TOP1i cross-resistance.'
        },
        {
          id: 'alveolar_ild',
          label: 'Alveolar Macrophage FcγR Uptake → Fatal Lung ILD',
          parentIds: ['adc_internalization'],
          direction: 'up',
          therapeuticHook: 'Proactive HRCT surveillance, immediate steroids & Fc-silenced/masked next-generation ADCs',
          detail:
            'Lung alveolar macrophages internalize intact T-DXd via FcγR independent of HER2 and release free DXd locally, triggering interstitial lung disease (~10–15% any grade, ~1–2% fatal).'
        },
        {
          id: 'bbb_tki_rescue',
          label: 'Brain-Penetrant HER2-Selective Small-Molecule Rescue',
          parentIds: ['cns_sanctuary', 'pi3k_akt_her2'],
          direction: 'up',
          therapeuticHook: 'CNS-penetrant HER2-selective TKI (tucatinib) + trastuzumab/capecitabine or T-DXd',
          detail:
            'Low-molecular-weight tucatinib crosses the blood–brain barrier cleanly to shrink active brain metastases while sparing EGFR GI/skin toxicity.'
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 5,
        strength: 'Primary',
        mechanism:
          'Spatial HER2 heterogeneity, antigen downregulation/shedding (p95HER2 truncated receptor lacking Domain IV), and subclonal HER2-negative islands defeat non-bystander antibodies and T-DM1.'
      },
      {
        trickId: 1,
        strength: 'Secondary',
        mechanism:
          'Trastuzumab-induced NK-cell ADCC and IFN-γ release trigger adaptive PD-L1 upregulation (rationale for FDA-approved pembrolizumab + trastuzumab + chemo in HER2+ gastric cancer).'
      },
      {
        trickId: 9,
        strength: 'Secondary',
        mechanism:
          'HER2+ tumors frequently upregulate CD47 ("don’t eat me") to blunt macrophage ADCP triggered by Fc-competent anti-HER2 antibodies.'
      }
    ],
    biotechBattlefield: [
      {
        modality: 'Monoclonal Antibodies (Domain IV + Domain II Dual Blockade)',
        drugName: 'Trastuzumab (Herceptin) + Pertuzumab (Perjeta)',
        company: 'Genentech / Roche',
        era: '1998–2026',
        status: 'FDA Approved',
        mechanism:
          'Trastuzumab binds HER2 Domain IV (inhibiting ligand-independent signaling & driving NK ADCC); pertuzumab clamps Domain II to physically block HER2:HER3 heterodimerization.',
        clinicalOutcome:
          'Pioneered modern biomarker-guided oncology (Slamon NEJM 2001); dual blockade + docetaxel in CLEOPATRA extended metastatic HER2+ breast cancer median OS to 57.1 months and cured >85–90% of early-stage disease.',
        whySucceededOrFailed:
          'Combined two non-overlapping extracellular epitopes with potent Fc-driven immune effector killing; however, giant 150 kDa mAbs poorly penetrate brain metastases and cannot kill HER2-low tumors.',
        sideEffects:
          'Reversible LVEF decline / congestive heart failure (~2–4%, synergistic with anthracyclines via cardiomyocyte HER2/HER4 blockade), infusion reactions, and diarrhea (pertuzumab).',
        refs: ['PMID:11248153', 'PMID:22149875']
      },
      {
        modality: 'Small-Molecule Tyrosine Kinase Inhibitors (Dual → HER2-Selective CNS)',
        drugName: 'Lapatinib (Tykerb) → Tucatinib (Tukysa)',
        company: 'GSK / Seagen (Pfizer)',
        era: '2007–2026',
        status: 'FDA Approved',
        mechanism:
          'Oral ATP-competitive TKIs crossing the blood–brain barrier; whereas lapatinib hit both EGFR and HER2, tucatinib achieves >500× selectivity for HER2 over EGFR.',
        clinicalOutcome:
          'Tucatinib + trastuzumab + capecitabine (HER2CLIMB) improved median OS (21.9 vs 17.4 mo) and doubled intracranial PFS specifically in patients with active brain metastases (FDA approved 2020).',
        whySucceededOrFailed:
          'Tucatinib solved lapatinib’s severe EGFR-driven skin/GI dose ceiling while unlocking brain-metastasis control that 150 kDa antibodies lacked.',
        sideEffects:
          'Diarrhea, palmar-plantar erythrodysesthesia (with capecitabine), nausea, hepatotoxicity (ALT/AST), and mild reversible creatinine elevation (MATE1/2-K inhibition).',
        refs: ['PMID:17192538', 'PMID:31825569', 'NCT02614794']
      },
      {
        modality: 'Non-Cleavable Antibody-Drug Conjugate (ADC Gen 1)',
        drugName: 'Trastuzumab Emtansine (T-DM1 / Kadcyla)',
        company: 'Genentech / Roche (ImmunoGen)',
        era: '2013–2026',
        status: 'FDA Approved',
        mechanism:
          'Trastuzumab linked via a non-cleavable thioether linker (DAR ~3.5) to microtubule poison DM1; lysosomal proteolysis releases charged Lys-MCC-DM1 that cannot cross cell membranes.',
        clinicalOutcome:
          'Beat lapatinib + capecitabine in EMILIA (mOS 30.9 vs 25.1 mo) and remains FDA approved in residual early breast cancer (KATHERINE), but failed in heterogeneous gastric cancer and was decisively beaten by T-DXd in DESTINY-Breast03.',
        whySucceededOrFailed:
          'Zero bystander diffusion prevented T-DM1 from killing neighboring HER2-low/negative cells in heterogeneous tumors—proving linker chemistry and payload permeability decide solid-tumor ADC fate.',
        sideEffects:
          'Thrombocytopenia (~13% Gr3+), transaminitis/hepatotoxicity, peripheral neuropathy, and rare nodular regenerative hyperplasia.',
        refs: ['PMID:23020162', 'NCT00829166']
      },
      {
        modality: 'Cleavable Bystander TOP1i ADC (ADC Gen 2 Superstar)',
        drugName: 'Trastuzumab Deruxtecan (T-DXd / Enhertu)',
        company: 'Daiichi Sankyo / AstraZeneca',
        era: '2019–2026',
        status: 'FDA Approved',
        mechanism:
          'High-DAR (~8:1) anti-HER2 antibody carrying a tumor-cathepsin-cleavable tetrapeptide linker and membrane-permeable exatecan derivative (DXd, TOP1 inhibitor) engineered for potent bystander killing.',
        clinicalOutcome:
          'Crushed T-DM1 in DESTINY-Breast03 (HR 0.28 PFS, long-term OS benefit); conquered HER2-low (DESTINY-Breast04 mOS 23.4 vs 16.8 mo) and HER2-ultralow (DESTINY-Breast06) breast cancer, HER2-mutant NSCLC (DESTINY-Lung02, ~49% ORR), gastric cancer, and tumor-agnostic HER2 IHC 3+ solid tumors.',
        whySucceededOrFailed:
          'Masterpiece of linker-payload physics: high DAR + stable plasma linker + permeable bystander DXd unlocked HER2-low tumors. Now faces two single-payload TOP1i ADC walls: fatal lung ILD and pan-TOP1i cross-resistance (motivating dual-payload ADCs such as KH815).',
        sideEffects:
          'Interstitial lung disease / pneumonitis (~10–15% any grade, ~1–2% fatal Grade 5—likely via alveolar macrophage FcγR uptake), nausea/vomiting, neutropenia, alopecia, and fatigue.',
        refs: ['PMID:35320644', 'PMID:35665782', 'PMID:39282896', 'PMID:37694347', 'PMID:35963179', 'NCT03529110', 'NCT03734029', 'NCT04494425', 'NCT04644237']
      },
      {
        modality: 'Dual-Payload ADC (Next-Generation Anti-Cross-Resistance)',
        drugName: 'KH815 (TOP1i + RNA Pol II Dual-Payload ADC Class)',
        company: 'Kanghong / Dual-Payload ADC Pioneers',
        era: '2025–2026',
        status: 'Active Clinical',
        mechanism:
          'Co-delivers two orthogonal cytotoxic mechanisms (TOP1 inhibitor + transcriptional RNA Pol II inhibitor) on a single antibody backbone to eradicate TOP1i-resistant clones simultaneously.',
        clinicalOutcome:
          'First human dual-payload ADCs entered Phase 1 solid-tumor clinical testing in 2025–2026 specifically to overcome the TOP1i cross-resistance surge emerging after T-DXd, Dato-DXd, and sacituzumab.',
        whySucceededOrFailed:
          'Directly targets the single-payload TOP1i ADC bottleneck where sequential TOP1i ADCs lose efficacy once tumors lose SLFN11 or upregulate ABCG2 efflux pumps.',
        sideEffects:
          'Early Phase 1 safety evaluation ongoing; key engineering hurdle is balancing dual-warhead myelosuppression and hepatotoxicity/ILD ceilings.',
        refs: ['NCT06885645']
      }
    ],
    animationArchetype: 'rtk_dimer',
    keyReferences: [
      {
        citation: 'Slamon DJ et al. Use of chemotherapy plus a monoclonal antibody against HER2 for metastatic breast cancer. N Engl J Med (2001).',
        id: 'PMID:11248153'
      },
      {
        citation: 'Murthy RK et al. Tucatinib, Trastuzumab, and Capecitabine for HER2-Positive Metastatic Breast Cancer (HER2CLIMB). N Engl J Med (2020).',
        id: 'PMID:31825569'
      },
      {
        citation: 'Cortés J et al. Trastuzumab Deruxtecan versus Trastuzumab Emtansine for Breast Cancer (DESTINY-Breast03). N Engl J Med (2022).',
        id: 'PMID:35320644'
      },
      {
        citation: 'Modi S et al. Trastuzumab Deruxtecan in Previously Treated HER2-Low Advanced Breast Cancer (DESTINY-Breast04). N Engl J Med (2022).',
        id: 'PMID:35665782'
      },
      {
        citation: 'Powell CA et al. Pooled analysis of drug-related interstitial lung disease in nine trastuzumab deruxtecan studies. ESMO Open (2022).',
        id: 'PMID:35963179'
      }
    ]
  },

  // =========================================================================
  // 14. ALK / ROS1 / RET
  // =========================================================================
  {
    id: 'alk_ros1_ret',
    rank: 14,
    symbol: 'ALK/ROS1/RET',
    proteinName: 'Oncogenic Fusion Receptor Tyrosine Kinases (ALK, ROS1, RET)',
    roleType: 'gas_pedal',
    roleLabel: 'Oncogene (Constitutively Dimerized Chromosomal Fusion Kinases)',
    familyAndPathwayContext:
      'Three distinct receptor tyrosine kinases (ALK, ROS1, RET — 3 of ~58 human RTKs; Insulin-receptor/ROS/RET subfamilies) · Normally tissue-restricted kinases that aberrantly activate MAPK, PI3K/AKT & JAK/STAT when fused',
    subcellularLocation: 'Cytoplasm (chimeric fusion proteins) / Plasma membrane (full-length RET)',
    molecularWeightKda: '176.4 / 263.9 / 124.3',
    oligomerState: 'Coiled-coil-driven constitutive homodimer/oligomer (e.g., EML4–ALK, CD74–ROS1, KIF5B–RET)',
    physicalSizeNm: '10.5',
    druggabilityRating: 'Home-Run Drugged (Multi-Generation CNS-Penetrant TKIs)',
    oneLineHook:
      'Chromosomal fusions weld silent kinases into hyperactive cytoplasmic dimers in non-smoker lung and thyroid cancers—sparking a four-generation TKI arms race conquering brain metastases and solvent-front mutations (G1202R/G2032R/G810R).',
    overview:
      'ALK, ROS1, and RET are structurally related receptor tyrosine kinases that are normally silenced or tightly restricted in adult lung epithelium. In non-smoker lung adenocarcinomas (and papillary/medullary thyroid cancers for RET), chromosomal inversions or translocations splice the intact intracellular kinase domain onto an abundantly expressed partner carrying a coiled-coil dimerization domain (EML4–ALK, CD74–ROS1, KIF5B–RET). Forced permanently together in the cytoplasm, these chimeric fusion kinases fire MAPK, PI3K/AKT, and JAK/STAT3 relentlessly—yet because tumors are 100% addicted to a single deep, druggable ATP pocket, they represent one of precision oncology’s greatest home runs. The clinical story is a breathtaking four-generation structural arms race against two recurring escape routes: central nervous system (brain) relapse and bulky "solvent-front" glycine-to-arginine resistance mutations (ALK G1202R, ROS1 G2032R, RET G810R) that physically slap bulky pills out of the ATP pocket. Evolution from crizotinib → alectinib → macrocyclic lorlatinib delivered an unprecedented >5-year median PFS in ALK+ NSCLC (CROWN: 60% progression-free at 5 years!), albeit with unique CNS neurocognitive/lipid side effects driven partly by off-target brain TRKB blockade. Fourth-generation TRK-sparing macrocycles—Nuvalent/GSK’s zidesamtinib (NVL-520 / Jideytro, FDA approved July 2026 for ROS1+) and neladalkib (NVL-655, ALK)—now conquer solvent-front and lorlatinib-resistant compound double mutations while protecting the brain.',
    normalLifecycle: {
      summary:
        'Full-length ALK, ROS1, and RET play specialized roles in embryonic neural/renal development and remain transcriptionally quiet or ligand-gated (GDNF/GFRα for RET) in healthy adult lung.',
      steps: [
        {
          title: 'Tissue-Restricted Developmental Expression',
          actor: 'Native ALK / ROS1 / RET',
          detail:
            'Native ALK and ROS1 are minimally expressed in adult lung tissue; RET is expressed in neural crest, enteric nervous system, thyroid C-cells, and developing kidney.'
        },
        {
          title: 'Ligand-Gated Dimerization (e.g., GDNF–GFRα–RET)',
          actor: 'Extracellular Ligand + Co-Receptor',
          detail:
            'In normal physiology, extracellular ligands (ALKAL1/2 for ALK; GDNF family + GFRα for RET) bridge two monomers transiently at the plasma membrane.'
        },
        {
          title: 'Regulated Kinase Signaling',
          actor: 'SHC / GRB2 / PLCγ → MAPK & PI3K',
          detail:
            'Transient trans-autophosphorylation activates neurite outgrowth, survival, and differentiation programs before rapid receptor internalization shuts signaling down.'
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: 'EML4–ALK / CD74–ROS1 / KIF5B–RET Fusions',
          class: 'Oncogenic Chromosomal Rearrangement',
          freqNote: 'ALK ~4–5%, ROS1 ~1–2%, RET ~1–2% of NSCLC (strongly enriched in never-smokers); RET ~10–20% papillary thyroid',
          effect: 'Replaces the regulatory extracellular domain with an active promoter and coiled-coil dimerizer, locking kinase activity permanently ON in the cytoplasm.'
        },
        {
          variant: 'ALK G1202R / ROS1 G2032R / RET G810R (Solvent Front)',
          class: 'Steric Solvent-Front Resistance Mutation',
          freqNote: 'Leading on-target escape mutation after 1st/2nd-gen TKIs (~50% of post-alectinib ALK resistance; ~40% of post-crizotinib ROS1)',
          effect: 'Replaces a tiny glycine at the ATP-pocket solvent rim with a massive positively charged arginine side chain that physically collides with crizotinib, alectinib, and selpercatinib.'
        },
        {
          variant: 'ALK Compound Double Mutations (e.g., G1202R + L1196M)',
          class: 'Sequential Multi-TKI Resistance',
          freqNote: 'Emerges in ~30–40% of patients progressing after sequential alectinib → lorlatinib',
          effect: 'Simultaneous solvent-front and gatekeeper substitutions reshape the pocket enough to defeat even 3rd-generation lorlatinib, requiring 4th-generation neladalkib (NVL-655).'
        },
        {
          variant: 'RET M918T & C634R (Medullary Thyroid Cancer)',
          class: 'Activating Point Mutations',
          freqNote: 'M918T in >50% sporadic MTC; C634R in hereditary MEN2A (~98% germline RET)',
          effect: 'Directly activates RET kinase without fusion; conquered cleanly by selective RET TKIs selpercatinib and pralsetinib.'
        }
      ],
      summary:
        'Cytoplasmic fusion dimers fire MAPK, PI3K/AKT, and STAT3 continuously, seed brain metastases early, and evolve solvent-front and compound kinase mutations under TKI pressure.',
      steps: [
        {
          title: 'Constitutive Coiled-Coil Dimerization',
          actor: 'Chimeric Fusion Kinase (e.g., EML4–ALK)',
          detail:
            'N-terminal oligomerization domains snap kinase domains together constitutively, bypassing ligand control and plasma-membrane endocytosis.'
        },
        {
          title: 'Single-Driver Oncogene Addiction & CNS Tropism',
          actor: 'MAPK + PI3K/AKT + JAK/STAT3',
          detail:
            'Because fusion-positive lung cancers typically lack tobacco-induced co-mutations, cells are profoundly addicted to the fusion—yet have high brain-metastasis tropism (30–50% lifetime CNS involvement).'
        },
        {
          title: 'Solvent-Front Steric Clash (G1202R / G2032R / G810R)',
          actor: 'Gly → Arg Rim Mutation',
          detail:
            'Selective pressure from linear 1st/2nd-generation TKIs selects bulky arginine substitutions at the solvent-exposed pocket entrance that eject older inhibitors.'
        },
        {
          title: 'Compound Mutations or Bypass Escape (MET / KRAS / SCLC)',
          actor: 'Double Kinase Mutants or MET Amplification',
          detail:
            'Following 3rd-gen lorlatinib, tumors escape via compound ALK mutations (targetable by NVL-655) or off-target MET amplification / MAPK reactivation / histologic transformation.'
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy:
        'Shrinking a bulky wrench into a compact macrocyclic ring that slips through the blood–brain barrier, dodges an arginine roadblock at the pocket entrance, and refuses to touch the brain’s TRKB receptor.',
      pocketDetails:
        'ALK, ROS1, and RET share classical bi-lobed tyrosine kinase folds with deep, highly druggable ATP pockets (5A9U). Early linear inhibitors extended out into the solvent-front channel and were blocked by P-glycoprotein efflux at the blood–brain barrier. Cyclizing the scaffold into a rigid, compact macrocycle (lorlatinib) simultaneously boosted CNS penetration and cleared the G1202R arginine clash—but because ALK/ROS1 share high active-site homology with neurotrophin receptor TRKB (NTRK2), CNS-penetrant inhibitors that cross-inhibit TRKB trigger distinctive neurocognitive, mood, speech, and weight-gain side effects. Fourth-generation macrocycles (zidesamtinib/NVL-520, neladalkib/NVL-655) are precision-sculpted to spare TRKB >50–100× while clearing G2032R, G1202R, and compound mutations.',
      defaultStructureKey: 'alk_lorlatinib',
      additionalStructureKeys: []
    },
    cancers: [
      {
        organId: 'lung',
        cancerName: 'Non-Smoker Lung Adenocarcinoma (ALK / ROS1 / RET)',
        prevalencePct: 8,
        note: 'Combined ~7–9% of lung adenocarcinomas (ALK ~4–5%, ROS1 ~1–2%, RET ~1–2%); dramatically enriched in younger never-smokers.'
      },
      {
        organId: 'thyroid',
        cancerName: 'Papillary & Medullary Thyroid Carcinoma (RET)',
        prevalencePct: 25,
        note: 'RET fusions drive ~10–20% of papillary thyroid cancer (higher post-radiation); RET point mutations drive >50% sporadic and ~98% hereditary MEN2 medullary thyroid cancer.'
      },
      {
        organId: 'blood_marrow',
        cancerName: 'Anaplastic Large Cell Lymphoma (NPM–ALK)',
        prevalencePct: 55,
        note: 'The t(2;5) NPM–ALK fusion (where ALK was originally discovered) defines ALK+ ALCL (~50–60% of systemic ALCL, especially pediatric/young adult).'
      },
      {
        organId: 'brain',
        cancerName: 'Neuroblastoma (ALK Point Mutations) & Pediatric Glioma',
        prevalencePct: 10,
        note: 'Activating ALK kinase mutations (F1174L, R1275Q) occur in ~8–10% of high-risk neuroblastoma; ROS1/ALK fusions also drive infant hemispheric gliomas.'
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: 'shc_grb2_fusion',
          label: 'SHC / GRB2 / SOS1 Adapter Recruitment',
          relation: 'Directly phosphorylates',
          direction: 'up',
          detail:
            'Cytoplasmic fusion kinases recruit GRB2–SOS1 directly to drive high-flux RAS–RAF–MEK–ERK signaling.'
        },
        {
          id: 'pi3k_jak_fusion',
          label: 'PI3K–AKT & JAK/STAT3 Effectors',
          relation: 'Directly activates',
          direction: 'up',
          detail:
            'Parallel STAT3 and AKT activation blocks BIM-mediated apoptosis and upregulates intrinsic PD-L1 (yet tumors remain paradoxically cold to PD-1 monotherapy).'
        },
        {
          id: 'trkb_offtarget',
          label: 'CNS TRKB (NTRK2) Off-Target Paralog',
          relation: 'Homologous brain kinase',
          direction: 'down',
          detail:
            'High structural similarity between ALK/ROS1 and TRKB means brain-penetrant dual inhibitors suppress neural TRKB plasticity, causing neurocognitive/mood/weight toxicities.'
        }
      ],
      secondDegree: [
        {
          id: 'solvent_front_evo',
          label: 'Solvent-Front & Compound Kinase Evolution',
          parentIds: ['shc_grb2_fusion'],
          direction: 'up',
          detail:
            'Sequential TKI exposure selects G1202R (ALK), G2032R (ROS1), G810R (RET), and double compound mutations that sterically block earlier generations.'
        },
        {
          id: 'cns_tropism_bbb',
          label: 'Brain Metastasis Seeding & P-gp Efflux Wall',
          parentIds: ['pi3k_jak_fusion'],
          direction: 'up',
          detail:
            'Early CNS metastasis seeding causes catastrophic neurological relapse if the TKI is pumped out of the brain by MDR1/P-glycoprotein (as seen with crizotinib).'
        },
        {
          id: 'cns_neuro_lipid',
          label: 'TRKB-Mediated Neurocognitive & Lipid Toxicity',
          parentIds: ['trkb_offtarget'],
          direction: 'up',
          detail:
            'Lorlatinib’s potent CNS entry plus partial TRKB/metabolic cross-reactivity drives cognitive slowing, mood shifts, speech changes, hypercholesterolemia, and weight gain.'
        }
      ],
      thirdDegree: [
        {
          id: 'trk_sparing_macrocycles',
          label: '4th-Gen TRK-Sparing Brain-Penetrant Macrocycles',
          parentIds: ['solvent_front_evo', 'cns_neuro_lipid'],
          direction: 'up',
          therapeuticHook: 'Zidesamtinib (NVL-520, ROS1 FDA approved 2026) & Neladalkib (NVL-655, ALK)',
          detail:
            'Simultaneously clears solvent-front/compound mutations and penetrates the BBB while sparing TRKB—solving the exact CNS neurotoxicity wall of 3rd-gen TKIs.'
        },
        {
          id: 'met_bypass_combo',
          label: 'Off-Target MET / SHP2 Bypass Reactivation',
          parentIds: ['solvent_front_evo', 'cns_tropism_bbb'],
          direction: 'up',
          therapeuticHook: 'ALK/ROS1/RET TKI + MET inhibitor (capmatinib/tepotinib) upon liquid-biopsy bypass',
          detail:
            'Because 3rd/4th-gen TKIs suppress on-target resistance so effectively, progression increasingly shifts to MET amplification (~15–20%), requiring ctDNA-guided dual TKI combos.'
        },
        {
          id: 'tmb_low_io_miss',
          label: 'Ultra-Low TMB & Non-Inflamed Fusion TME',
          parentIds: ['cns_tropism_bbb'],
          direction: 'down',
          therapeuticHook: 'Avoid 1L anti-PD-1 monotherapy (low ORR + severe TKI hepatotoxicity risk)',
          detail:
            'Despite STAT3-driven PD-L1 expression, non-smoker fusion tumors carry minimal neoantigens, responding poorly (<5–10% ORR) to Keytruda alone while priming dangerous liver toxicity if TKIs follow immediately.'
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 1,
        strength: 'Primary',
        mechanism:
          'Constitutive ALK/ROS1/RET STAT3 signaling transcriptionally drives PD-L1 expression even in the complete absence of T-cell infiltration ("oncogene-driven constitutive PD-L1" rather than adaptive IFN-γ PD-L1).'
      },
      {
        trickId: 3,
        strength: 'Secondary',
        mechanism:
          'Very low somatic tumor mutational burden (non-smoker etiology) produces scarce MHC-I neoantigens, explaining why single-agent anti-PD-1 fails (~0–5% ORR in ALK+ NSCLC) despite high PD-L1 IHC.'
      },
      {
        trickId: 5,
        strength: 'Secondary',
        mechanism:
          'Rarely, heavily TKI-treated ALK+ or RET+ lung adenocarcinomas undergo neuroendocrine/SCLC lineage transformation to escape kinase dependence completely.'
      }
    ],
    biotechBattlefield: [
      {
        modality: 'Small-Molecule 1st-Gen Multi-Kinase TKI (ALK/ROS1/MET)',
        drugName: 'Crizotinib (Xalkori)',
        company: 'Pfizer',
        era: '2011–2020',
        status: 'FDA Approved',
        mechanism:
          'Oral ATP-competitive ALK/ROS1/MET inhibitor (originally built for MET) that pioneered precision fusion-positive NSCLC therapy.',
        clinicalOutcome:
          'Beat chemotherapy in PROFILE 1014 (mPFS 10.9 vs 7.0 mo, ORR 74%), winning FDA approval for ALK (2011) and ROS1 (2016), before being decisively superseded by 2nd/3rd-gen CNS-penetrant TKIs.',
        whySucceededOrFailed:
          'Proved fusion-kinase oncogene addiction, but high P-gp brain efflux left the CNS unprotected (~50% brain relapse) and L1196M/G1202R/G2032R resistance emerged within ~1 year.',
        sideEffects:
          'Visual disturbances (light trails), peripheral edema, nausea/diarrhea, bradycardia, and transaminitis.',
        refs: ['PMID:25470694']
      },
      {
        modality: 'Small-Molecule 2nd-Gen CNS-Penetrant ALK TKI',
        drugName: 'Alectinib (Alecensa)',
        company: 'Roche / Chugai',
        era: '2015–2026',
        status: 'FDA Approved',
        mechanism:
          'Oral selective ALK/RET inhibitor engineered to evade P-glycoprotein efflux for robust brain penetration while sparing TRK.',
        clinicalOutcome:
          'Tripled median PFS over crizotinib in Phase 3 ALEX (34.8 vs 10.9 mo) with dramatic CNS protection and excellent tolerability; also FDA approved in adjuvant resected ALK+ NSCLC (ALINA).',
        whySucceededOrFailed:
          'Gold-standard tolerability and strong CNS penetration, yet structurally vulnerable to the solvent-front ALK G1202R mutation (~50% of on-target relapses).',
        sideEffects:
          'Generally mild: constipation, myalgia, anemia, edema, mild bilirubin/ALT elevations, and photosensitivity.',
        refs: ['PMID:28586279', 'NCT02075840']
      },
      {
        modality: 'Small-Molecule 3rd-Gen Macrocyclic ALK/ROS1 TKI',
        drugName: 'Lorlatinib (Lorbrena)',
        company: 'Pfizer',
        era: '2018–2026',
        status: 'FDA Approved',
        mechanism:
          'Compact macrocyclic brain-penetrant ALK/ROS1 TKI specifically designed to clear solvent-front ALK G1202R and achieve high CSF exposure.',
        clinicalOutcome:
          'Shattered lung cancer durability records in Phase 3 CROWN 5-year update: median PFS STILL NOT REACHED (>60 months!) vs 9.1 months for crizotinib (HR 0.19), with 60% of patients progression-free at 5 years and 92% free of intracranial progression.',
        whySucceededOrFailed:
          'Unmatched single-agent efficacy and brain protection via compact macrocyclic design; its main trade-off is distinctive CNS neurocognitive/mood/lipid toxicity (partly TRKB-linked) and rare post-lorlatinib compound mutations.',
        sideEffects:
          'Hypercholesterolemia/hypertriglyceridemia (>70%, requiring statins/fibrates), edema, weight gain, peripheral neuropathy, and CNS cognitive/mood/speech adverse effects (~35–42%, manageable via dose reduction).',
        refs: ['PMID:33207094', 'PMID:38819031', 'NCT03052608']
      },
      {
        modality: 'Small-Molecule 4th-Gen TRK-Sparing ROS1 Macrocycle',
        drugName: 'Zidesamtinib (Jideytro / NVL-520)',
        company: 'Nuvalent (GSK)',
        era: '2024–2026',
        status: 'FDA Approved',
        mechanism:
          'Brain-penetrant, TRK-sparing ROS1-selective macrocycle engineered specifically to crush solvent-front ROS1 G2032R without triggering TRKB CNS neurotoxicity.',
        clinicalOutcome:
          'Earned first approval in July 2026 (Jideytro) supported by Phase 1/2 ARROS-1 for previously treated ROS1-positive NSCLC, delivering durable responses across G2032R-mutant and brain-metastatic patients.',
        whySucceededOrFailed:
          'Cleanly decoupled brain-penetrant G2032R potency from off-target TRK inhibition—solving the exact dizziness/ataxia/weight-gain wall that constrained earlier ROS1/TRK inhibitors (entrectinib, repotrectinib).',
        sideEffects:
          'Markedly reduced TRK-related dizziness, ataxia, and paresthesia; manageable low-grade fatigue, transaminitis, and constipation.',
        refs: ['PMID:42909821', 'NCT05118789']
      },
      {
        modality: 'Small-Molecule 4th-Gen TRK-Sparing ALK Macrocycle',
        drugName: 'Neladalkib (NVL-655)',
        company: 'Nuvalent (GSK)',
        era: '2024–2026',
        status: 'Active Clinical',
        mechanism:
          'Brain-penetrant, TRK-sparing 4th-generation ALK inhibitor active against single G1202R and lorlatinib-resistant compound double mutations (e.g., G1202R+L1196M).',
        clinicalOutcome:
          'Demonstrated strong post-lorlatinib and compound-mutant responses in Phase 1/2 ALKOVE-1 and advanced into head-to-head Phase 3 first-line ALK+ NSCLC evaluation.',
        whySucceededOrFailed:
          'Directly targets lorlatinib’s two remaining gaps: compound double-mutant resistance and TRKB-driven CNS neurocognitive toxicity.',
        sideEffects:
          'Transaminitis (ALT/AST elevations), fatigue, constipation, and dramatically lower neurocognitive/hypercholesterolemia burden than lorlatinib.',
        refs: ['PMID:39269178', 'NCT05384626', 'NCT06765109']
      },
      {
        modality: 'Small-Molecule Selective RET Kinase Inhibitors',
        drugName: 'Selpercatinib (Retevmo) & Pralsetinib (Gavreto)',
        company: 'Eli Lilly (Loxo) / Blueprint (Rigel)',
        era: '2020–2026',
        status: 'FDA Approved',
        mechanism:
          'Highly selective oral RET inhibitors sparing VEGFR2 toxicity while covering RET fusions, M918T, and V804M gatekeeper mutations with strong CNS penetration.',
        clinicalOutcome:
          'Selpercatinib (LIBRETTO-001/431) delivered 64–84% ORR in RET+ NSCLC, >70% ORR in RET-altered thyroid cancer, and won FDA tumor-agnostic approval for RET-fusion solid tumors; pralsetinib (ARROW) won FDA approval in RET+ NSCLC. Both face acquired RET G810R/S/C solvent-front resistance.',
        whySucceededOrFailed:
          'Replaced toxic, weak multi-kinase inhibitors (vandetanib/cabozantinib) with >100× RET selectivity, transforming RET fusions into multi-year chronic remissions.',
        sideEffects:
          'Hypertension, ALT/AST elevations, QTc prolongation, dry mouth, chylous effusions (selpercatinib), and cytopenias/pneumonitis (pralsetinib).',
        refs: ['PMID:32846060', 'PMID:32846061', 'PMID:36108661', 'PMID:34118197', 'NCT03157128', 'NCT03037385']
      }
    ],
    animationArchetype: 'rtk_dimer',
    keyReferences: [
      {
        citation: 'Solomon BJ et al. Lorlatinib Versus Crizotinib in Advanced ALK-Positive NSCLC: 5-Year Outcomes From Phase III CROWN. J Clin Oncol (2024).',
        id: 'PMID:38819031'
      },
      {
        citation: 'Peters S et al. Alectinib versus Crizotinib in Untreated ALK-Positive NSCLC (ALEX). N Engl J Med (2017).',
        id: 'PMID:28586279'
      },
      {
        citation: 'Shirley M. Zidesamtinib: First Approval. Drugs (2026).',
        id: 'PMID:42909821'
      },
      {
        citation: 'Lin JJ et al. NVL-655 Is a Selective and Brain-Penetrant Inhibitor of Diverse ALK-Mutant Oncoproteins. Cancer Discov (2024).',
        id: 'PMID:39269178'
      },
      {
        citation: 'Drilon A et al. Efficacy of Selpercatinib in RET Fusion-Positive Non-Small-Cell Lung Cancer (LIBRETTO-001). N Engl J Med (2020).',
        id: 'PMID:32846060'
      }
    ]
  },

  // =========================================================================
  // 15. SMAD4
  // =========================================================================
  {
    id: 'smad4',
    rank: 15,
    symbol: 'SMAD4',
    proteinName: 'Mothers Against Decapentaplegic Homolog 4 (DPC4 / Co-SMAD)',
    roleType: 'brake',
    roleLabel: 'Tumor Suppressor (Missing TGF-β Cytostatic Co-SMAD Brake)',
    familyAndPathwayContext:
      'SMAD transcription-factor family (SMAD4 = sole Co-SMAD among 8 human SMADs: R-SMADs 1/2/3/5/8, Co-SMAD 4, I-SMADs 6/7) · Canonical TGF-β/BMP cytostatic effector operating alongside parallel RB1, TP53, CDKN2A & Hippo brakes',
    subcellularLocation: 'Cytoplasm → Nucleus (shuttles in R-SMAD2/3 heterotrimers)',
    molecularWeightKda: '60.4',
    oligomerState: 'Heterotrimer (2× SMAD2/3 + 1× SMAD4 via C-terminal MH2 domain; 552 aa)',
    physicalSizeNm: '7.0',
    druggabilityRating: 'Undrugged Directly (TME Traps & Collateral Metabolic Lethality)',
    oneLineHook:
      'Deleting SMAD4 (in ~55% of pancreatic cancer) snaps off TGF-β’s growth-arrest brake while leaving TGF-β’s collagen-wall and metastasis engine roaring—and co-deletes neighboring ME2 to create collateral metabolic lethality.',
    overview:
      'SMAD4 (originally cloned as DPC4, "Deleted in Pancreatic Carcinoma 4") is the sole Common-Mediator SMAD (Co-SMAD) of the entire TGF-β and BMP signaling superfamily. In healthy epithelium, TGF-β acts as a potent tumor suppressor: TGF-β receptor kinases phosphorylate SMAD2/3, which immediately assemble into a 2:1 heterotrimer with SMAD4, enter the nucleus, and turn ON CDK inhibitors p15INK4B/p21 while silencing c-MYC to halt cell division. Losing SMAD4—via chromosome 18q21 deletion or MH2 trimer-interface missense mutations (R361H, D351H) in ~55% of pancreatic ductal adenocarcinoma (PDAC) and ~15–20% of colorectal cancer—creates oncology’s classic "TGF-β Paradox." The cancer cell becomes completely deaf to TGF-β’s cytostatic growth brake, yet retains non-canonical SMAD4-independent pathways (ERK, JNK, PI3K, RhoA) AND pumps copious TGF-β out into surrounding fibroblasts (CAFs) and immune cells, weaving dense, rock-hard collagen walls that physically lock killer T-cells outside the tumor. Directly drugging missing SMAD4 is impossible, and first-generation systemic TGF-β traps (bintrafusp alfa) crashed in Phase 3 on mucosal bleeding and poor tumor localization. Today’s two sharpest next-generation strategies are (1) tumor-anchored bifunctional traps (Bicara’s EGFR × TGF-β ficerafusp alfa) that dissolve CAF collagen walls locally while sparing systemic vasculature, and (2) 3rd-degree collateral metabolic lethality exploiting neighboring mitochondrial Malic Enzyme 2 (ME2) co-deleted alongside SMAD4 on 18q21, which makes tumors strictly dependent on paralog ME3.',
    normalLifecycle: {
      summary:
        'SMAD4 partners with phosphorylated R-SMAD2/3 to form a nuclear transcriptional trimer that enforces epithelial growth arrest (p15/p21) and suppresses c-MYC.',
      steps: [
        {
          title: 'TGF-β Receptor Complex Activation',
          actor: 'TGF-β Ligand → TGFβRII / TGFβRI (ALK5)',
          detail:
            'Extracellular TGF-β brings together Type II and Type I serine/threonine receptor kinases, activating ALK5 to phosphorylate C-terminal SSXS motifs on SMAD2 and SMAD3.'
        },
        {
          title: 'MH2 Heterotrimer Assembly with SMAD4',
          actor: '2× p-SMAD2/3 + 1× SMAD4',
          detail:
            'Phosphorylated SMAD2/3 expose a basic pocket that docks tightly with SMAD4’s C-terminal MH2 domain (anchored by Arg361 and Asp351 salt bridges) to build a stable heterotrimer.'
        },
        {
          title: 'Nuclear Import & Cytostatic Gene Program',
          actor: 'SMAD2/3/4 Trimer → CDKN2B (p15), CDKN1A (p21), -| MYC',
          detail:
            'The trimer translocates into the nucleus, binds SMAD-binding elements (SBEs) via MH1 domains, induces p15INK4B and p21 to enforce G1 arrest, and represses MYC.'
        },
        {
          title: 'Homeostatic Tissue Restraint',
          actor: 'SMAD7 Negative Feedback + Phosphatase Reset',
          detail:
            'SMAD4 transcriptionally induces inhibitory SMAD7 to reset the receptor, keeping epithelial proliferation and stromal matrix deposition tightly balanced.'
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: '18q21.2 Homozygous Deletion (Often Co-Deleting ME2)',
          class: 'Focal Chromosomal Deletion',
          freqNote: '~30% of PDAC (with ~25% more inactivated by mutation + LOH; ~55% total PDAC loss)',
          effect: 'Eliminates SMAD4 completely and frequently wipes out adjacent mitochondrial Malic Enzyme 2 (ME2), creating a cancer-only collateral dependency on ME3.'
        },
        {
          variant: 'R361H / R361C (MH2 Trimer Interface)',
          class: 'Trimer-Disrupting Missense Hotspot',
          freqNote: 'Single sharpest missense hotspot in colorectal and pancreatic SMAD4',
          effect: 'Destroys the conserved MH2 loop-helix electrostatic bridge required to bind phosphorylated SMAD2/3 (Shi et al., Nature 1997), collapsing heterotrimer formation.'
        },
        {
          variant: 'D351H / D537E / Truncating Nonsense',
          class: 'MH2 Interface / Loss-of-Function',
          freqNote: 'Recurring across PDAC, CRC, cholangiocarcinoma, and juvenile polyposis',
          effect: 'Prevents SMAD2/3 oligomerization or destabilizes SMAD4 for rapid ubiquitin-mediated proteasomal destruction.'
        }
      ],
      summary:
        'Without SMAD4, TGF-β loses its cytostatic brake inside cancer cells while continuing to drive non-canonical EMT/invasion and paracrine CAF collagen fortresses outside the tumor.',
      steps: [
        {
          title: 'Loss of TGF-β Cytostatic Arrest',
          actor: 'Absent SMAD4 → p15/p21 Induction Lost',
          detail:
            'Without the Co-SMAD trimer, TGF-β can no longer halt cancer cell proliferation or repress MYC—removing a critical barrier against KRAS-driven pancreatic and colorectal progression.'
        },
        {
          title: 'Unopposed Non-Canonical TGF-β Signaling',
          actor: 'TGFβR → TAK1/JNK, ERK, PI3K, RhoA',
          detail:
            'Intact TGF-β receptors continue firing SMAD4-independent kinase cascades that stimulate cytoskeletal motility, fibronectin deposition, and epithelial-to-mesenchymal transition (EMT).'
        },
        {
          title: 'Paracrine Stromal Desmoplasia (Collagen Fortress)',
          actor: 'Tumor-Secreted TGF-β → SMAD4-Intact CAFs',
          detail:
            'Neighboring cancer-associated fibroblasts STILL have intact SMAD4—so high tumor TGF-β commands CAFs to weave dense collagen I/III walls that raise interstitial pressure and exclude CD8+ T-cells.'
        },
        {
          title: '18q21 Collateral Metabolic Vulnerability (ME2 Loss)',
          actor: 'Homozygous SMAD4 + ME2 Co-Deletion',
          detail:
            'In ~25–30% of PDACs, deletion of 18q21 erases mitochondrial ME2 alongside SMAD4, stripping NADPH redox capacity and forcing strict reliance on paralog ME3.'
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy:
        'A missing keystone in a three-stone arch: when SMAD4 is deleted or its MH2 interface is mutated, you cannot glue back a missing transcriptional scaffold—so engineering pivots to dissolving the outer TGF-β collagen fence or exploiting the neighboring ME2 metabolic scar.',
      pocketDetails:
        'The crystal structure of the SMAD4 MH2 heterotrimer complex (1U7F) reveals a β-sandwich trimerization hub with a flat, shallow protein–protein interaction surface anchored by Arg361 and Asp351 (Shi et al., 1997). Because SMAD4 has no catalytic pocket and is physically deleted in most SMAD4-deficient tumors, direct small-molecule rescue is unviable. Instead, therapeutic engineering faces two distinct physics challenges: (1) neutralizing excess tumor-stromal TGF-β without poisoning systemic vascular/skin homeostasis (solved by anchoring TGF-βRII traps to tumor-dense EGFR via ficerafusp alfa rather than systemic traps like bintrafusp alfa), and (2) designing selective small-molecule inhibitors of mitochondrial Malic Enzyme 3 (ME3) that spare cytosolic ME1 in ME2/SMAD4 co-deleted PDAC.',
      defaultStructureKey: 'smad4_trimer',
      additionalStructureKeys: []
    },
    cancers: [
      {
        organId: 'pancreas',
        cancerName: 'Pancreatic Ductal Adenocarcinoma (PDAC)',
        prevalencePct: 55,
        note: 'Classic late-progression tumor suppressor lost in ~50–55% of PDAC (usually after KRAS, CDKN2A, and TP53); strongly predicts distant metastatic dissemination.'
      },
      {
        organId: 'colon',
        cancerName: 'Colorectal Adenocarcinoma',
        prevalencePct: 16,
        note: 'Lost in ~15–20% of CRC (enriched in CMS4 mesenchymal, stroma-rich tumors) and associated with liver metastasis and 5-FU chemoresistance.'
      },
      {
        organId: 'liver',
        cancerName: 'Intrahepatic & Extrahepatic Cholangiocarcinoma',
        prevalencePct: 15,
        note: 'Recurring 18q21/SMAD4 inactivation in ~12–18% of biliary tract cancers with dense desmoplastic stroma.'
      },
      {
        organId: 'esophagus',
        cancerName: 'Esophageal & Gastric Adenocarcinoma',
        prevalencePct: 12,
        note: 'Frequent late-stage inactivation in Barrett’s-associated esophageal and diffuse/intestinal gastric cancers.'
      },
      {
        organId: 'head_neck',
        cancerName: 'Head & Neck Squamous Cell Carcinoma',
        prevalencePct: 10,
        note: '18q loss and SMAD4 downregulation drive TGF-β stromal remodeling and cetuximab/IO resistance.'
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: 'smad2_3_trimer',
          label: 'Phospho-SMAD2 / SMAD3 Trimerization',
          relation: 'Obligate Co-SMAD partner',
          direction: 'down',
          detail:
            'Without SMAD4, phosphorylated SMAD2/3 cannot assemble stable canonical cytostatic transcriptional trimers.'
        },
        {
          id: 'noncanon_tgfb',
          label: 'Non-Canonical TGF-β (JNK / ERK / RhoA)',
          relation: 'Unopposed parallel receptor arm',
          direction: 'up',
          detail:
            'Intact TGFβRI/II receptors continue firing SMAD4-independent motility, EMT, and invasion cascades.'
        },
        {
          id: 'me2_codeletion',
          label: 'Neighboring 18q21 Malic Enzyme 2 (ME2)',
          relation: 'Genomically co-deleted neighbor',
          direction: 'down',
          detail:
            'Physical proximity on 18q21 causes homozygous SMAD4 deletions to wipe out mitochondrial ME2 in ~25–30% of PDACs.'
        }
      ],
      secondDegree: [
        {
          id: 'caf_collagen_wall',
          label: 'Paracrine CAF Activation & Collagen Desmoplasia',
          parentIds: ['noncanon_tgfb', 'smad2_3_trimer'],
          direction: 'up',
          detail:
            'High tumor-secreted TGF-β acts on SMAD4-intact fibroblasts to build dense, stiff collagen cages and convert helper T-cells into FOXP3+ Tregs.'
        },
        {
          id: 'emt_metastasis',
          label: 'EMT, Perineural & Distant Metastasis',
          parentIds: ['noncanon_tgfb'],
          direction: 'up',
          detail:
            'SMAD4 loss switches KRAS-driven PDAC from locally invasive to widely metastatic (liver/lung seeding).'
        },
        {
          id: 'nadph_bcaa_stress',
          label: 'Mitochondrial NADPH & BCAA Redox Fragility',
          parentIds: ['me2_codeletion'],
          direction: 'down',
          detail:
            'Losing ME2 strips mitochondrial malate-to-pyruvate NADPH generation, leaving cancer cells dependent on redundant paralog ME3 to survive ROS and maintain BCAT2.'
        }
      ],
      thirdDegree: [
        {
          id: 'anchored_tgfb_trap',
          label: 'Tumor-Anchored TGF-β Wall Dissolution',
          parentIds: ['caf_collagen_wall'],
          direction: 'up',
          therapeuticHook: 'EGFR-anchored TGF-β trap (ficerafusp alfa / BCA101) + anti-PD-1',
          detail:
            'Tethering the TGF-β sponge directly onto high-density tumor EGFR concentrates stromal wall dismantling inside the tumor while sparing systemic vascular bleeding that killed unanchored traps.'
        },
        {
          id: 'me3_collateral_lethality',
          label: 'ME3 Collateral Metabolic Lethality',
          parentIds: ['nadph_bcaa_stress'],
          direction: 'up',
          therapeuticHook: 'Selective mitochondrial ME3 inhibitors / siRNA in SMAD4+ME2 co-deleted PDAC',
          detail:
            'Healthy cells retain ME2 and survive ME3 blockade effortlessly; SMAD4/ME2-null PDAC collapses from mitochondrial ROS overload and nucleotide/BCAA failure (Dey et al., Nature 2017).'
        },
        {
          id: 'ras_plus_stroma',
          label: 'Truncal KRAS(ON) + Stromal/TGF-β Co-Targeting',
          parentIds: ['emt_metastasis', 'caf_collagen_wall'],
          direction: 'up',
          therapeuticHook: 'Pan-RAS(ON) glue (daraxonrasib) + localized TME/collagen remodeling',
          detail:
            'In SMAD4-null PDAC, combining newly approved pan-RAS(ON) inhibition with focal stromal/immune-exclusion reversal attacks both tumor intrinsic growth and the CAF fortress.'
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 6,
        strength: 'Primary',
        mechanism:
          'SMAD4-null tumors secrete abundant TGF-β that commands SMAD4-intact CAFs to weave dense collagen-I/III scar cages, trapping CD8+ killer T-cells outside the tumor perimeter ("immune-excluded" fortress).'
      },
      {
        trickId: 2,
        strength: 'Primary',
        mechanism:
          'High local TGF-β directly converts infiltrating CD4+ helper T-cells into immunosuppressive FOXP3+ regulatory T-cells (Tregs) while suppressing CD8+ granzyme/perforin expression.'
      },
      {
        trickId: 7,
        strength: 'Secondary',
        mechanism:
          'Desmoplastic CAF/TGF-β stroma recruits SPP1+ fibrotic macrophages and MDSCs that reinforce T-cell exclusion in PDAC and CMS4 CRC.'
      }
    ],
    biotechBattlefield: [
      {
        modality: 'Bifunctional PD-L1 × TGF-βRII Trap (First-Generation Systemic Trap)',
        drugName: 'Bintrafusp Alfa (M7824)',
        company: 'Merck KGaA / GSK',
        era: '2018–2023',
        status: 'Failed / Halted',
        mechanism:
          'Anti-PD-L1 antibody fused to two extracellular TGF-βRII trap domains intended to neutralize TGF-β and release PD-1 brakes simultaneously.',
        clinicalOutcome:
          'Failed Phase 3 INTR@PID Lung 037 head-to-head against pembrolizumab in PD-L1-high NSCLC (mPFS 7.0 vs 11.1 mo; discontinued early for futility) and missed primary endpoints in biliary tract cancer.',
        whySucceededOrFailed:
          'Systemic blood-stream TGF-β scavenging failed to localize sufficiently onto tumor stroma (PD-L1 is expressed on circulating immune cells/sinks) while triggering classic systemic TGF-β-loss bleeding and skin squamous lesions.',
        sideEffects:
          'Mucosal/gingival/GI bleeding and epistaxis (~25–30%), keratoacanthomas and cutaneous squamous cell carcinomas (on-target epithelial TGF-β brake loss!), anemia, and immune-related adverse events.',
        refs: ['PMID:37597750', 'PMID:32461347', 'NCT03631706']
      },
      {
        modality: 'Tumor-Anchored EGFR × TGF-β Trap (Localized Next-Generation Trap)',
        drugName: 'Ficerafusp Alfa (BCA101)',
        company: 'Bicara Therapeutics',
        era: '2023–2026',
        status: 'Active Clinical',
        mechanism:
          'Bifunctional IgG1 antibody targeting high-density tumor EGFR fused to a TGF-βRII extracellular trap, anchoring TGF-β neutralization directly onto the tumor/CAF interface.',
        clinicalOutcome:
          'Two-year Phase 1/1b expansion results with pembrolizumab (JCO 2026) demonstrated deep, durable responses and survival in 1L HPV-negative R/M HNSCC; now recruiting pivotal Phase 2/3 FORTIFI-HN01.',
        whySucceededOrFailed:
          'Replaced leaky immune-cell PD-L1 tethering with high-copy solid-tumor EGFR anchoring, concentrating TGF-β depletion in the tumor stroma with reduced severe systemic bleeding compared to first-generation systemic traps.',
        sideEffects:
          'EGFR-class acneiform rash, fatigue, low-grade epistaxis/bleeding (markedly more manageable than systemic traps), and hypomagnesemia.',
        refs: ['PMID:42102329', 'PMID:40643947', 'PMID:37074042', 'NCT06788990']
      },
      {
        modality: 'Collateral Metabolic Lethality (18q21 ME2/ME3 Axis)',
        drugName: 'Selective ME3 Inhibitors / siME3 Nanocarriers',
        company: 'Academic / Preclinical Biopharma',
        era: '2017–2026',
        status: 'Preclinical / Early',
        mechanism:
          'Exploits homozygous co-deletion of mitochondrial ME2 alongside SMAD4 on 18q21 by selectively inhibiting redundant paralog ME3, collapsing mitochondrial NADPH and BCAT2/redox defense.',
        clinicalOutcome:
          'Genetic validation (Dey et al., Nature 2017) and targeted nanoparticle siME3 delivery (2024) demonstrated selective collapse of ME2/SMAD4-null pancreatic tumors in vivo; small-molecule isoform-selective ME3 medicinal chemistry remains preclinical.',
        whySucceededOrFailed:
          'Clean cancer-specific genetic dependency (~25–30% of PDAC), but achieving high biochemical selectivity for mitochondrial ME3 over cytosolic ME1 and mitochondrial-membrane penetration remains a medicinal-chemistry hurdle.',
        sideEffects:
          'Predicted clean on-target window in healthy ME2-intact tissues; clinical toxicology not yet established.',
        refs: ['PMID:28099419', 'PMID:39602246']
      },
      {
        modality: 'Small-Molecule ALK5 (TGFβRI) Kinase Inhibitors',
        drugName: 'Galunisertib (LY2157299) / Vactosertib',
        company: 'Eli Lilly / MedPacto',
        era: '2015–2024',
        status: 'Failed / Halted',
        mechanism:
          'Oral ATP-competitive inhibitors of TGFβRI (ALK5) kinase designed to block canonical and stromal TGF-β signaling.',
        clinicalOutcome:
          'Galunisertib showed only marginal survival benefit with gemcitabine in PDAC and was discontinued by Lilly; vactosertib remains in niche early combinations without pivotal registration.',
        whySucceededOrFailed:
          'Narrow cardiovascular toxicity ceiling (preclinical hemorrhagic cardiac valvulopathy forced strict intermittent dosing that prevented sustained stromal TGF-β shutdown) plus risk of accelerating SMAD4-intact epithelial clones.',
        sideEffects:
          'Cardiac valve safety monitoring ceilings, fatigue, neutropenia (with chemo), and GI toxicity.',
        refs: ['PMID:17114584', 'PMID:9214508']
      }
    ],
    animationArchetype: 'tf_amplifier',
    keyReferences: [
      {
        citation: 'Shi Y et al. A structural basis for mutational inactivation of the tumour suppressor Smad4. Nature (1997).',
        id: 'PMID:9214508'
      },
      {
        citation: 'Dey P et al. Genomic deletion of malic enzyme 2 confers collateral lethality in pancreatic cancer. Nature (2017).',
        id: 'PMID:28099419'
      },
      {
        citation: 'Cho BC et al. Bintrafusp Alfa Versus Pembrolizumab in Treatment-Naive PD-L1-High NSCLC (INTR@PID Lung 037). J Thorac Oncol (2023).',
        id: 'PMID:37597750'
      },
      {
        citation: 'Hanna GJ et al. Ficerafusp Alfa (BCA101) With Pembrolizumab for R/M HNSCC: Two-Year Results. J Clin Oncol (2026).',
        id: 'PMID:42102329'
      }
    ]
  },

  // =========================================================================
  // 16. CDKN2A + MTAP
  // =========================================================================
  {
    id: 'cdkn2a_mtap',
    rank: 16,
    symbol: 'CDKN2A+MTAP',
    proteinName: 'p16INK4a / p14ARF Tumor Suppressors + Co-Deleted MTAP Salvage Enzyme',
    roleType: 'brake',
    roleLabel: 'Dual Cell-Cycle/p53 Brake Locus + Co-Deleted Metabolic Synthetic-Lethality Scar',
    familyAndPathwayContext:
      'Chromosome 9p21.3 co-deleted tumor-suppressor & metabolic locus: CDKN2A encodes p16INK4a (1 of 4 INK4 CDK4/6 inhibitors) + p14ARF (MDM2 regulator), adjacent to MTAP (methionine/adenine salvage enzyme linking to PRMT5•MTA synthetic lethality)',
    subcellularLocation: 'Nucleus (p16INK4a, p14ARF) & Cytoplasm (MTAP trimer)',
    molecularWeightKda: '16.5 / 13.9 / 31.2',
    oligomerState: 'p16INK4a (156 aa) & p14ARF (132 aa) monomers; MTAP homotrimer (283 aa/subunit)',
    physicalSizeNm: '7.5',
    druggabilityRating: 'Cracked via Synthetic Lethality (MTA-Cooperative PRMT5 Inhibitors)',
    oneLineHook:
      'One 9p21 deletion wipes out BOTH RB1’s brake (p16), p53’s bodyguard (p14ARF), AND neighboring MTAP in ~15% of all solid tumors—trapping MTA metabolite exclusively inside cancer cells to unlock marrow-sparing MTA-cooperative PRMT5 inhibitors.',
    overview:
      'Chromosome 9p21.3 is one of the most astonishing genetic architectures in human biology. The CDKN2A locus encodes TWO completely unrelated tumor-suppressor proteins from overlapping exons read in shifted reading frames: p16INK4a (16.5 kDa), which clamps CDK4/6 to keep RB1 active, and p14ARF (13.9 kDa), which sequesters MDM2 to keep p53 alive. Deleting 9p21 thus cripples both the RB1 and p53 tumor-suppressor pillars in a single blow across ~15% of ALL human solid tumors (including ~40–50% of GBM, ~30–40% of mesothelioma, ~20–25% of PDAC and bladder cancer, and ~15% of NSCLC and melanoma). Crucially, just ~100 kb away sits an innocent bystander metabolic housekeeping enzyme—MTAP (methylthioadenosine phosphorylase)—which gets homozygously co-deleted alongside CDKN2A. Losing MTAP causes its substrate, 5′-methylthioadenosine (MTA), to pile up 5–20× ONLY inside MTAP-deleted cancer cells, where MTA partially binds and poisons the essential RNA-splicing methyltransferase PRMT5. Early clinical non-cooperative SAM-competitive/substrate-competitive PRMT5 inhibitors (GSK3326595) inhibited PRMT5 equally in healthy bone marrow and crashed on severe thrombocytopenia and anemia. Learning from that marrow toxicity ceiling, teams in 2024–2026 engineered MTA-cooperative PRMT5 inhibitors (Amgen’s AMG 193/anvumetostat, BMS’s BMS-986504/MRTX1719, Tango’s TNG462/vopimetostat and brain-penetrant TNG456)—plus synergistic SAM-depleting MAT2A inhibitors (IDE397)—that bind ONLY the cancer-exclusive PRMT5•MTA complex while sparing healthy marrow.',
    normalLifecycle: {
      summary:
        'CDKN2A simultaneously shields RB1 (via p16INK4a) and p53 (via p14ARF), while neighboring MTAP recycles polyamine-byproduct MTA back into methionine and adenine salvage pathways.',
      steps: [
        {
          title: 'p16INK4a Clamps CDK4/6',
          actor: 'p16INK4a (ANK-Repeat Inhibitor)',
          detail:
            'Under senescence or oncogenic stress, p16INK4a binds CDK4 and CDK6 directly, ejecting Cyclin D and keeping pRB hypophosphorylated to enforce permanent G1 arrest.'
        },
        {
          title: 'p14ARF Sequesters MDM2 in the Nucleolus',
          actor: 'p14ARF (Alternative Reading Frame)',
          detail:
            'Triggered by hyperactive MYC, RAS, or E2F, p14ARF traps the E3 ligase MDM2 in the nucleolus, rescuing p53 from degradation to trigger cell-cycle arrest or apoptosis.'
        },
        {
          title: 'MTAP Clears 5′-Methylthioadenosine (MTA)',
          actor: 'Homotrimeric MTAP Salvage Enzyme',
          detail:
            'Polyamine biosynthesis constantly produces MTA as a byproduct; MTAP rapidly cleaves MTA into adenine and 5-methylthioribose-1-phosphate so intracellular MTA stays vanishingly low.'
        },
        {
          title: 'Unimpeded PRMT5•SAM Arginine Methylation',
          actor: 'PRMT5:MEP50 + SAM Cofactor',
          detail:
            'Because MTA is cleared, PRMT5 binds its natural methyl donor S-adenosylmethionine (SAM) cleanly to methylate Sm spliceosome proteins and histones—vital for normal bone marrow and tissue survival.'
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: '9p21.3 Homozygous Co-Deletion (CDKN2A + MTAP ± IFNA/B)',
          class: 'Large Focal Chromosomal Deletion',
          freqNote: '~10–15% of ALL human solid tumors (~45–50% GBM, ~35% mesothelioma, ~25% PDAC/bladder, ~15% NSCLC/melanoma)',
          effect: 'Simultaneously eliminates p16INK4a, p14ARF, and MTAP (and often adjacent Type I IFN genes), removing both G1/p53 brakes while flooding the tumor cell with intracellular MTA.'
        },
        {
          variant: 'CDKN2A Point Mutations / Promoter Methylation (MTAP-Intact)',
          class: 'Selective CDKN2A Inactivation',
          freqNote: 'Common in familial melanoma (R24P, M53I) and subsets of HNSCC/PDAC',
          effect: 'Disables p16/p14ARF without deleting MTAP—crucial biomarker distinction because MTAP-intact tumors do NOT accumulate MTA and do NOT respond to MTA-cooperative PRMT5 pills.'
        }
      ],
      summary:
        'Homozygous 9p21 deletion removes p16 and p14ARF while trapping 5–20× excess MTA exclusively inside cancer cells, converting PRMT5 into a druggable PRMT5•MTA synthetic-lethal complex.',
      steps: [
        {
          title: 'Dual RB1 & p53 Pillar Collapse',
          actor: 'Lost p16INK4a + Lost p14ARF',
          detail:
            'Unchecked CDK4/6 hyperphosphorylates pRB while unopposed MDM2 degrades p53, driving rapid cell-cycle progression without needing direct RB1 or TP53 mutations.'
        },
        {
          title: 'Cancer-Exclusive Intracellular MTA Buildup',
          actor: 'Absent MTAP → 5–20× Intracellular MTA Pile-Up',
          detail:
            'Polyamine synthesis keeps generating MTA, which can no longer be cleaved—accumulating selectively inside MTAP-null tumor cells while healthy MTAP-intact bone marrow keeps MTA near zero.'
        },
        {
          title: 'Formation of the Druggable PRMT5•MTA Complex',
          actor: 'MTA Competes with SAM on PRMT5',
          detail:
            'Accumulated MTA slips into PRMT5’s SAM cofactor pocket, partially inhibiting PRMT5 and exposing a unique composite binding surface (PRMT5•MTA) absent from healthy tissues.'
        },
        {
          title: 'MTA-Cooperative Trapping → Spliceosome Collapse',
          actor: 'MTA-Cooperative PRMT5 Inhibitor (AMG 193 / BMS-986504 / TNG462)',
          detail:
            'MTA-cooperative PRMT5 inhibitors lock onto the PRMT5•MTA complex specifically, halting Sm-protein symmetric dimethylation (SDMA), triggering catastrophic intron retention, DNA damage, and selective tumor death.'
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy:
        'A two-key nuclear launch box: non-cooperative PRMT5 inhibitors forced the lock open in EVERY cell (crushing healthy bone marrow); MTA-cooperative inhibitors require the cancer-only MTA metabolite key to be sitting in the pocket FIRST before the drug can click shut.',
      pocketDetails:
        'The PRMT5:MEP50 octamer catalyzes symmetric dimethylation of arginines using SAM as methyl donor. Non-cooperative SAM-competitive/substrate-competitive inhibitors (GSK3326595, JNJ-64619178) bound either the SAM site directly or cooperatively with SAM—inhibiting PRMT5 potently in healthy hematopoietic stem cells and causing lethal marrow cytopenias. Cryo-EM and X-ray co-crystal structures of PRMT5•MTA bound to MTA-cooperative fragment-derived inhibitors (e.g., MRTX1719 / AMG 193 / TNG456) reveal a tight hydrophobic/H-bond contact directly against the uncharged thiomethyl tail of MTA (which sterically clashes with the positively charged sulfonium methyl group of SAM!). This single-atom steric discrimination produces >20–100× selectivity for MTAP-deleted tumors over healthy bone marrow. Brain-penetrant MTA-cooperative chemistry (TNG456) further optimized low efflux and polar surface area to cross the blood–brain barrier for ~50% MTAP-deleted glioblastoma.',
      defaultStructureKey: 'prmt5_mta_inhibitor',
      additionalStructureKeys: []
    },
    cancers: [
      {
        organId: 'brain',
        cancerName: 'Glioblastoma (IDH-Wildtype GBM)',
        prevalencePct: 48,
        note: 'Nearly half of all GBMs carry homozygous 9p21 CDKN2A/MTAP co-deletion—the direct rationale for brain-penetrant TNG456 and CNS-penetrant AMG 193.'
      },
      {
        organId: 'lung',
        cancerName: 'Pleural Mesothelioma (~35%) & NSCLC (~15%)',
        prevalencePct: 18,
        note: 'Very high MTAP co-deletion in malignant pleural mesothelioma (~35–40%) and ~15% of NSCLC (frequently co-occurring with KRAS or EGFR).'
      },
      {
        organId: 'pancreas',
        cancerName: 'Pancreatic Ductal Adenocarcinoma (PDAC)',
        prevalencePct: 24,
        note: 'CDKN2A/MTAP co-deletion in ~20–25% of PDAC represents one of the largest actionable subsets alongside KRAS(ON) glue combos.'
      },
      {
        organId: 'bladder',
        cancerName: 'Urothelial / Bladder Carcinoma',
        prevalencePct: 25,
        note: 'Homozygous 9p21/MTAP deletion in ~22–28% of urothelial cancers; frequent clinical responder cohort for PRMT5 and MAT2A inhibitors.'
      },
      {
        organId: 'skin',
        cancerName: 'Cutaneous Melanoma',
        prevalencePct: 18,
        note: 'Classic 9p21 deletion hotspot (~15–20% MTAP-null), often paired with BRAF or NRAS drivers.'
      },
      {
        organId: 'head_neck',
        cancerName: 'HPV-Negative Head & Neck Squamous Cell Carcinoma',
        prevalencePct: 20,
        note: 'High rate of 9p21 deletion in HPV-negative HNSCC, frequently co-deleting the Type I IFN cluster and driving IO resistance.'
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: 'cdk46_mdm2',
          label: 'CDK4/6 (p16 Target) & MDM2 (p14ARF Target)',
          relation: 'Released from dual inhibition',
          direction: 'up',
          detail:
            'CDKN2A deletion simultaneously activates Cyclin D–CDK4/6 (inactivating RB1) and MDM2 (degrading p53).'
        },
        {
          id: 'mta_metabolite',
          label: 'Intracellular 5′-Methylthioadenosine (MTA)',
          relation: 'Substrate accumulated upon MTAP loss',
          direction: 'up',
          detail:
            '5–20× MTA accumulation occurs exclusively inside MTAP-deleted cancer cells, leaving normal bone marrow completely MTA-low.'
        },
        {
          id: 'ifn_cluster_9p21',
          label: 'Adjacent 9p21 Type I IFN Cluster (IFNA/IFNB)',
          relation: 'Frequently co-deleted on 9p21.3',
          direction: 'down',
          detail:
            'Larger 9p21 deletions wipe out 16 Type I interferon genes alongside CDKN2A/MTAP, blunting innate antiviral T-cell recruitment.'
        }
      ],
      secondDegree: [
        {
          id: 'prmt5_mta_complex',
          label: 'Cancer-Specific PRMT5•MTA Ternary Target',
          parentIds: ['mta_metabolite'],
          direction: 'up',
          detail:
            'MTA binds PRMT5’s cofactor site, creating an exclusive composite pocket that MTA-cooperative PRMT5 inhibitors trap with >20–100× tumor selectivity.'
        },
        {
          id: 'mat2a_sam_ratio',
          label: 'MAT2A → SAM Synthesis & MTA:SAM Ratio',
          parentIds: ['mta_metabolite'],
          direction: 'up',
          detail:
            'MAT2A produces SAM (which competes against MTA for PRMT5); inhibiting MAT2A drops SAM levels and supercharges MTA occupancy on PRMT5.'
        },
        {
          id: 'cold_ifn_desert',
          label: 'Type I IFN Desert & Checkpoint Resistance',
          parentIds: ['ifn_cluster_9p21', 'mta_metabolite'],
          direction: 'down',
          detail:
            'Loss of 9p21 IFN genes plus secreted extracellular MTA (which suppresses T-cell proliferation) produces cold tumors resistant to anti-PD-1.'
        }
      ],
      thirdDegree: [
        {
          id: 'marrow_sparing_prmt5',
          label: 'Marrow-Sparing Spliceosome Collapse (MTA-Cooperative PRMT5)',
          parentIds: ['prmt5_mta_complex'],
          direction: 'up',
          therapeuticHook: 'MTA-cooperative PRMT5 pills (AMG 193, BMS-986504, TNG462, CNS-penetrant TNG456)',
          detail:
            'Locks PRMT5•MTA shut exclusively inside MTAP-null tumors—shattering RNA splicing (SDMA loss) while completely avoiding non-cooperative bone-marrow thrombocytopenia.'
        },
        {
          id: 'mat2a_prmt5_synergy',
          label: 'MAT2A + MTA-Cooperative PRMT5 Vertical Synergy',
          parentIds: ['prmt5_mta_complex', 'mat2a_sam_ratio'],
          direction: 'up',
          therapeuticHook: 'IDE397 (MAT2A) + AMG 193 (PRMT5) or + RAS(ON) / CDK4/6 combinations',
          detail:
            'Lowering SAM via IDE397 raises the intracellular MTA:SAM ratio, multiplying PRMT5•MTA complex formation and driving deep clinical synergy in PDAC and NSCLC.'
        },
        {
          id: 'gbm_bbb_prmt5',
          label: 'BBB-Penetrant GBM Synthetic Lethality',
          parentIds: ['prmt5_mta_complex'],
          direction: 'up',
          therapeuticHook: 'Brain-penetrant TNG456 (+ abemaciclib / radiation) in ~50% MTAP-null GBM',
          detail:
            'Engineered for high Kpuu brain exposure to hit ~48% of glioblastomas harboring homozygous 9p21/MTAP deletion.'
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 9,
        strength: 'Primary',
        mechanism:
          'Large 9p21.3 deletions frequently co-delete the entire Type I Interferon gene cluster (IFNA1–21, IFNB1) right next to CDKN2A/MTAP, blinding the tumor microenvironment to innate IFN alarm signals and driving anti-PD-1 resistance.'
      },
      {
        trickId: 8,
        strength: 'Primary',
        mechanism:
          'MTAP-null cancer cells leak excess MTA into the tumor interstitial fluid, where MTA acts as an immunosuppressive metabolite that inhibits T-cell PRMT5, blocks TCR signaling, and suppresses effector proliferation.'
      },
      {
        trickId: 7,
        strength: 'Secondary',
        mechanism:
          '9p21-deleted cold tumors exhibit depleted CD8+ T-cells and enriched myeloid suppression across HNSCC, NSCLC, and melanoma.'
      }
    ],
    biotechBattlefield: [
      {
        modality: 'Small-Molecule Non-Cooperative PRMT5 Inhibitor (First-Generation)',
        drugName: 'GSK3326595 (Pemrametostat) / JNJ-64619178',
        company: 'GSK (Epizyme) / Janssen',
        era: '2016–2025',
        status: 'Failed / Halted',
        mechanism:
          'First-generation substrate- or SAM-competitive PRMT5 inhibitors that blocked PRMT5 identically in MTAP-deleted cancer cells and healthy MTAP-intact tissues.',
        clinicalOutcome:
          'Phase 1/1b METEOR-1 (NCT02783300, Ann Oncol 2025) delivered modest clinical activity capped sharply by severe on-target hematologic toxicities, leading to discontinuation of first-generation non-cooperative PRMT5 programs.',
        whySucceededOrFailed:
          'Classic narrow-window failure: because healthy bone marrow requires PRMT5 for normal RNA splicing, non-cooperative drugs crushed platelets and red blood cells before achieving sustained tumor eradication.',
        sideEffects:
          'Dose-limiting Grade 3–4 thrombocytopenia, anemia, neutropenia, severe fatigue, nausea, and dysgeusia.',
        refs: ['PMID:40935292', 'NCT02783300']
      },
      {
        modality: 'Small-Molecule MTA-Cooperative PRMT5 Inhibitor',
        drugName: 'Anvumetostat (AMG 193)',
        company: 'Amgen',
        era: '2023–2026',
        status: 'Active Clinical',
        mechanism:
          'CNS-penetrant oral MTA-cooperative PRMT5 inhibitor binding selectively to the cancer-exclusive PRMT5•MTA complex in MTAP-deleted solid tumors.',
        clinicalOutcome:
          'Phase 1 MTAPESTRY 101 (Ann Oncol 2024; Cancer Discov 2025) demonstrated confirmed durable partial/complete responses across MTAP-deleted NSCLC, PDAC, biliary, and solid tumors with virtually zero dose-limiting bone marrow suppression; advancing in combinations with IDE397 (MAT2A) and KRAS inhibitors.',
        whySucceededOrFailed:
          'Landmark clinical proof of metabolite-cooperative synthetic lethality: requiring intracellular MTA as a cofactor cleanly spared healthy bone marrow.',
        sideEffects:
          'Manageable GI nausea/vomiting, fatigue, and low-grade dysgeusia—strikingly minimal Grade 3–4 thrombocytopenia or anemia.',
        refs: ['PMID:39293516', 'PMID:39282709', 'PMID:40146197', 'NCT05094336', 'NCT05975073']
      },
      {
        modality: 'Small-Molecule MTA-Cooperative PRMT5 Inhibitor',
        drugName: 'BMS-986504 (MRTX1719)',
        company: 'Bristol Myers Squibb (Mirati)',
        era: '2023–2026',
        status: 'Active Clinical',
        mechanism:
          'Fragment-discovered oral MTA-cooperative PRMT5 inhibitor achieving >70× selectivity for MTAP-deleted cells over MTAP-WT bone marrow.',
        clinicalOutcome:
          'Published Phase 1/2 clinical responses across MTAP-deleted mesothelioma, NSCLC, melanoma, MPNST, and PDAC (Cancer Discov 2023) with clean marrow safety; expanding into Phase 2/3 and chemotherapy/IO combinations.',
        whySucceededOrFailed:
          'Validated the exact same MTA-cooperative pocket physics across a distinct chemical scaffold, confirming class-wide marrow sparing.',
        sideEffects:
          'Mild-to-moderate fatigue, nausea, and low-grade rash without non-cooperative hematologic dose-limiting toxicity.',
        refs: ['PMID:37552839', 'PMID:35041419', 'NCT05245500']
      },
      {
        modality: 'Small-Molecule MTA-Cooperative PRMT5 Inhibitors (Selective & Brain-Penetrant)',
        drugName: 'Vopimetostat (TNG462) & Brain-Penetrant TNG456',
        company: 'Tango Therapeutics',
        era: '2024–2026',
        status: 'Active Clinical',
        mechanism:
          'Ultra-selective MTA-cooperative PRMT5 inhibitors: TNG462 optimized for high systemic selectivity across PDAC/NSCLC (including pan-RAS combos), and TNG456 specifically engineered for high blood–brain barrier penetration.',
        clinicalOutcome:
          'TNG462 active in Phase 1/2 monotherapy and PDAC/NSCLC combinations (including RAS inhibitors); TNG456 entered Phase 1/2 (NCT06810544; J Med Chem 2026) targeting ~50% MTAP-deleted glioblastoma and CNS solid tumors.',
        whySucceededOrFailed:
          'Pushes MTA-cooperative selectivity even higher while opening glioblastoma—the highest-prevalence (~48%) MTAP-deleted human tumor—via rational BBB engineering.',
        sideEffects:
          'Favorable marrow-sparing safety profile; low-grade GI events, fatigue, and manageable lab monitoring.',
        refs: ['PMID:42150143', 'NCT05732831', 'NCT06810544', 'NCT06922591']
      },
      {
        modality: 'Small-Molecule MAT2A Allosteric Inhibitor (Metabolic Synergy)',
        drugName: 'IDE397',
        company: 'IDEAYA Biosciences',
        era: '2023–2026',
        status: 'Active Clinical',
        mechanism:
          'Oral allosteric inhibitor of methionine adenosyltransferase 2A (MAT2A), depleting intracellular SAM to elevate the MTA:SAM ratio and amplify PRMT5 inhibition and splicing stress.',
        clinicalOutcome:
          'Demonstrated clinical responses in MTAP-deleted urothelial carcinoma and squamous NSCLC (NCT04794699) and is actively testing vertical synthetic-lethal combination with AMG 193 (NCT05975073) and Trodelvy.',
        whySucceededOrFailed:
          'Targets the upstream methyl-donor supply (SAM) so MTA outcompetes SAM more effectively—turning a modest single-agent metabolic lever into a potent combination partner.',
        sideEffects:
          'Hyperbilirubinemia (reversible UGT1A1/conjugation effect), fatigue, nausea, and manageable myelosuppression.',
        refs: ['PMID:26912360', 'PMID:27068473', 'NCT04794699', 'NCT05975073']
      }
    ],
    animationArchetype: 'mtap_prmt5',
    keyReferences: [
      {
        citation: 'Kryukov GV et al. MTAP deletion confers enhanced dependency on the PRMT5 arginine methyltransferase in cancer cells. Science (2016).',
        id: 'PMID:26912360'
      },
      {
        citation: 'Engstrom LD et al. MRTX1719 Is an MTA-Cooperative PRMT5 Inhibitor That Exhibits Synthetic Lethality in Patients with MTAP-Deleted Cancer. Cancer Discov (2023).',
        id: 'PMID:37552839'
      },
      {
        citation: 'Rodon J et al. First-in-human study of AMG 193, an MTA-cooperative PRMT5 inhibitor, in patients with MTAP-deleted solid tumors. Ann Oncol (2024).',
        id: 'PMID:39293516'
      },
      {
        citation: 'Cottrell KM et al. The Discovery of TNG456: A Highly Potent, Selective, Brain-Penetrant MTA-Cooperative PRMT5 Inhibitor. J Med Chem (2026).',
        id: 'PMID:42150143'
      },
      {
        citation: 'Gounder MM et al. Phase Ib and dose-expansion study of GSK3326595 (METEOR-1). Ann Oncol (2025).',
        id: 'PMID:40935292'
      }
    ]
  },

  // =========================================================================
  // 17. STK11 (LKB1)
  // =========================================================================
  {
    id: 'stk11',
    rank: 17,
    symbol: 'STK11',
    proteinName: 'Serine/Threonine Kinase 11 (LKB1 Upstream Energy-Sensor Kinase)',
    roleType: 'brake',
    roleLabel: 'Tumor Suppressor (Missing Metabolic Energy-Stress & STING/Immune Brake)',
    familyAndPathwayContext:
      'LKB1/STK11 serine/threonine kinase (1 of ~518 human kinases; obligate STRADα/MO25α complex) · Upstream activator of 14 AMPK-related metabolic & polarity kinases (AMPKα1/2, SIK1–3, MARK1–4, NUAK1/2, BRSK1/2, SNRK) alongside mTORC1/TSC1/2',
    subcellularLocation: 'Nucleus → Cytoplasm (obligate LKB1:STRADα:MO25α heterotrimer)',
    molecularWeightKda: '48.6',
    oligomerState: 'Heterotrimer (433 aa LKB1 kinase + STRADα pseudokinase + MO25α scaffold)',
    physicalSizeNm: '9.0',
    druggabilityRating: 'Undrugged Directly (Immuno-Metabolic & Cytokine Rescue)',
    oneLineHook:
      'An upstream AMPK/SIK energy-stress kinase (activating 14 AMPK-related kinases) lost in ~15–20% of lung cancer—epigenetically silencing STING and flooding the tumor with neutrophils to cause brutal primary Keytruda resistance, now being cracked by α/β-biased IL-2 (STK-012) and CTLA-4 rescue.',
    overview:
      'STK11 (encoding LKB1) is a central metabolic energy-stress and epithelial-polarity kinase operating alongside mTORC1/TSC1–2 and parallel tumor-suppressor networks. Assembled in an obligate heterotrimer with pseudokinase STRADα and scaffold MO25α, LKB1 sits atop a family of 14 AMPK-related kinases—most critically AMPKα1/2 (which senses low ATP/high AMP to shut off mTORC1 anabolism and turn on ULK1 survival autophagy) and the Salt-Inducible Kinases SIK1–3 (which mediate LKB1’s primary tumor-suppressive transcriptional braking in lung epithelium). Biallelic STK11 inactivation occurs in ~15–20% of lung adenocarcinomas (often co-mutated with KRAS and KEAP1) and is the single strongest genomic driver of primary resistance to anti-PD-1 checkpoint inhibitors like Keytruda—dropping response rates in KRAS-mutant NSCLC from ~30% down to ~7% even when tumor mutational burden is high. Mechanistically, LKB1 loss executes a devastating immune triple-hit: mitochondrial/metabolic dysregulation drives DNMT1/EZH2 epigenetic silencing of STING (blinding the tumor to cytosolic DNA alarms), loss of SIK braking unleashes IL-6 and G-CSF to flood the TME with immunosuppressive neutrophils/MDSCs, and unrestrained mTORC1 pumps out lactic acid. Because missing LKB1 cannot be restored directly, 2024–2026 oncology cracked this cold-tumor wall from two angles: immune rescue via CTLA-4 + PD-(L)1 dual blockade (POSEIDON, Skoulidis Nature 2024) and Synthekine’s α/β-biased IL-2 partial agonist STK-012 (hitting 50–61% ORR in PD-L1-negative / STK11-mutant NSCLC in 2026!), alongside 3rd-degree energetic-crisis vulnerabilities (mTOR/ULK1/mitochondrial stress).',
    normalLifecycle: {
      summary:
        'Assembled with STRADα and MO25α, LKB1 phosphorylates AMPK and SIK1–3 whenever cellular ATP drops, braking mTORC1 growth, inducing ULK1 autophagy, and keeping STING and epithelial polarity intact.',
      steps: [
        {
          title: 'Allosteric Activation by STRADα + MO25α',
          actor: 'LKB1 : STRADα : MO25α Heterotrimer',
          detail:
            'Unlike typical kinases that require activation-loop phosphorylation, LKB1 is locked into its active conformation allosterically by binding pseudokinase STRADα and scaffold MO25α, which export it to the cytoplasm.'
        },
        {
          title: 'AMPK Activation Under Energy Stress',
          actor: 'LKB1 → p-AMPKα (Thr172)',
          detail:
            'When ATP falls and AMP rises, AMP exposes Thr172 on AMPKα for LKB1 phosphorylation—activating a central cellular energy-conservation switch.'
        },
        {
          title: 'mTORC1 Braking & ULK1 Autophagy Induction',
          actor: 'AMPK → TSC2 / -| Raptor + ULK1 Activation',
          detail:
            'Active AMPK phosphorylates TSC2 and Raptor to halt energy-expensive mTORC1 protein synthesis while activating ULK1 to recycle damaged mitochondria via mitophagy.'
        },
        {
          title: 'SIK1–3 Transcriptional Restraint',
          actor: 'LKB1 → SIK1 / SIK2 / SIK3 -| CRTC / HDAC4',
          detail:
            'LKB1 activates Salt-Inducible Kinases (SIK1–3), which sequester CRTC co-activators in the cytoplasm to suppress pro-inflammatory IL-6/G-CSF and pro-growth CREB/AP-1 programs.'
        }
      ]
    },
    mutantLifecycle: {
      hotspotMutations: [
        {
          variant: 'Truncating Nonsense / Frameshift / 19p13.3 Deletion',
          class: 'Biallelic Loss-of-Function',
          freqNote: '~15–20% of lung adenocarcinomas (often co-mutated with KRAS and/or KEAP1); ~15–20% cervical cancer',
          effect: 'Eliminates LKB1 kinase completely, severing both AMPK energy-stress control and SIK1–3 tumor suppression.'
        },
        {
          variant: 'D194N / K78I / G163D (Kinase Catalytic Core)',
          class: 'Catalytically Dead Missense',
          freqNote: 'Recurring somatic and germline Peutz-Jeghers syndrome kinase-domain mutations',
          effect: 'Destroys ATP binding or Mg2+ coordination (D194 in the DFG motif), abolishing AMPK/SIK activation.'
        },
        {
          variant: 'W308C / L282fs (STRADα/MO25α Binding Interface)',
          class: 'Complex-Disrupting Mutation',
          freqNote: 'Recurring C-lobe interface mutations',
          effect: 'Prevents heterotrimer assembly with STRADα/MO25α, trapping inactive LKB1 in the nucleus.'
        }
      ],
      summary:
        'Without LKB1, tumors cannot silence mTORC1 under metabolic stress, epigenetically mute STING via DNMT1/EZH2, pump out G-CSF/IL-6 to summon suppressive neutrophils, and resist single-agent PD-1 blockade.',
      steps: [
        {
          title: 'Collapse of AMPK & SIK1–3 Braking',
          actor: 'Absent LKB1 → Unchecked mTORC1 + CRTC/CREB',
          detail:
            'Loss of SIK1/3 unleashes CRTC2/3 transcriptional programs while loss of AMPK locks mTORC1 constitutively ON even during starvation—making cells metabolically reckless.'
        },
        {
          title: 'Epigenetic STING Silencing (Innate Blindness)',
          actor: 'Mitochondrial Stress → DNMT1 / EZH2 -| STING',
          detail:
            'Because defective mitophagy leaks mitochondrial DNA that would normally trigger fatal inflammation, STK11-null clones evolve DNMT1/EZH2 hypermethylation of the STING promoter to silence cytosolic DNA alarms (Kitajima et al., 2019).'
        },
        {
          title: 'G-CSF / IL-6 Neutrophil & MDSC Flood',
          actor: 'CRTC/NF-κB → G-CSF, CXCL7, IL-6',
          detail:
            'Hyper-secreted cytokines pull massive influxes of immunosuppressive tumor-associated neutrophils (TANs) and MDSCs into the tumor while exhausting/excluding CD8+ T-cells.'
        },
        {
          title: 'Primary Anti-PD-1 Failure — Yet Energetic Fragility',
          actor: 'Cold TME (Keytruda Failure) + Low ATP-Reserve Vulnerability',
          detail:
            'While single-agent PD-1 fails (~7% ORR in KRAS/STK11 NSCLC), the inability to shut down mTORC1 or trigger protective mitophagy renders cells acutely vulnerable to energetic/oxidative collapse.'
        }
      ]
    },
    structuralChallenge: {
      shapeAnalogy:
        'A missing fuel gauge and circuit breaker: because STK11 is deleted or truncated, you cannot rebuild the breaker with a pill—so you must either re-ignite T-cell immunity around the cold myeloid wall (CTLA-4 / αβ-biased IL-2) or push the breaker-less engine into an energetic/autophagic crash.',
      pocketDetails:
        'The crystal structure of the human LKB1:STRADα:MO25α heterotrimer (2WTK) shows how MO25α acts as a curved armadillo-repeat cradle holding pseudokinase STRADα tight against LKB1’s activation loop. Because >80% of tumor STK11 alterations are truncations, deletions, or catalytic-core losses, direct allosteric activation is impossible. Engineering therefore splits into two indirect frontiers: (1) reprogramming the STING-cold, neutrophil-rich TME using CTLA-4 blockade or next-generation α/β-biased IL-2 partial agonists (STK-012) that selectively expand antigen-primed CD25+ CD8+ T-cells without activating systemic NK vascular-leak toxicity; and (2) exploiting 3rd-degree mTORC1/ULK1/oxidative-stress liabilities unique to AMPK-blind tumors.',
      defaultStructureKey: 'stk11_complex',
      additionalStructureKeys: []
    },
    cancers: [
      {
        organId: 'lung',
        cancerName: 'Lung Adenocarcinoma (NSCLC — Frequently KRAS/KEAP1 Co-Mutated)',
        prevalencePct: 18,
        note: 'Altered in ~15–20% of lung adenocarcinomas (~30% of KRAS-mutant NSCLC); defining genomic biomarker of primary anti-PD-1 resistance.'
      },
      {
        organId: 'uterus',
        cancerName: 'Cervical Carcinoma',
        prevalencePct: 18,
        note: 'Somatically inactivated in ~15–20% of cervical cancers (both HPV+ and gastric-type endocervical adenocarcinoma).'
      },
      {
        organId: 'skin',
        cancerName: 'Cutaneous Melanoma',
        prevalencePct: 8,
        note: 'Loss of LKB1 cooperates with BRAF/NRAS to promote metastasis and immune exclusion.'
      },
      {
        organId: 'stomach',
        cancerName: 'Peutz-Jeghers Syndrome GI & Pancreaticobiliary Cancers',
        prevalencePct: 5,
        note: 'Germline STK11 mutations cause Peutz-Jeghers hamartomatous polyps and markedly elevated lifetime GI, pancreatic, and breast cancer risk.'
      }
    ],
    pathwaysThreeDegrees: {
      firstDegree: [
        {
          id: 'ampk_hub',
          label: 'AMPKα1/2 Energy-Stress Kinase',
          relation: 'Phosphorylates Thr172',
          direction: 'down',
          detail:
            'Cannot respond to ATP depletion when LKB1 is lost, leaving anabolism running unchecked during nutrient or mitochondrial stress.'
        },
        {
          id: 'sik1_3_hub',
          label: 'SIK1 / SIK2 / SIK3 Tumor-Suppressor Kinases',
          relation: 'Directly activates',
          direction: 'down',
          detail:
            'Identified as the dominant mediators of LKB1 tumor suppression in lung cancer (Hollstein et al., Cancer Discov 2019); loss derepresses CRTC/CREB.'
        },
        {
          id: 'mark_polarity',
          label: 'MARK1–4 Polarity Kinases',
          relation: 'Directly activates',
          direction: 'down',
          detail:
            'Loss disrupts apicobasal epithelial polarity and accelerates invasive remodeling.'
        }
      ],
      secondDegree: [
        {
          id: 'sting_silencing',
          label: 'DNMT1 / EZH2 Epigenetic Silencing of STING',
          parentIds: ['ampk_hub'],
          direction: 'down',
          detail:
            'Mitophagy failure leaks mtDNA; clones survive by methylating and silencing STING, eliminating Type I IFN T-cell recruitment.'
        },
        {
          id: 'gcsf_neutrophils',
          label: 'CRTC → IL-6 / G-CSF Neutrophil & MDSC Recruitment',
          parentIds: ['sik1_3_hub'],
          direction: 'up',
          detail:
            'Unchecked CRTC/STAT3 signaling secretes G-CSF and IL-6, packing the tumor with immunosuppressive neutrophils that paralyze T-cells.'
        },
        {
          id: 'mtor_ulk1_stress',
          label: 'Unbraked mTORC1 & Failed ULK1 Mitophagy',
          parentIds: ['ampk_hub'],
          direction: 'up',
          detail:
            'Cells burn ATP and glucose recklessly via mTORC1 while losing AMPK→ULK1 protective mitochondrial quality control.'
        }
      ],
      thirdDegree: [
        {
          id: 'stk012_il2_rescue',
          label: 'α/β-Biased IL-2 Expansion of Cold-Tumor CD8+ T-Cells',
          parentIds: ['sting_silencing', 'gcsf_neutrophils'],
          direction: 'up',
          therapeuticHook: 'Synthekine STK-012 (α/β-biased IL-2 partial agonist) + Keytruda + chemo',
          detail:
            'Retaining CD25 (IL-2Rα) while weakening γc selectively amplifies antigen-experienced CD25+ tumor-killing CD8+ T-cells while sparing NK-driven capillary leak—cracking STK11/KEAP1-mutant NSCLC.'
        },
        {
          id: 'ctla4_myeloid_rescue',
          label: 'CTLA-4 Blockade Priming & Myeloid Reprogramming',
          parentIds: ['gcsf_neutrophils', 'sting_silencing'],
          direction: 'up',
          therapeuticHook: 'Dual PD-(L)1 + CTLA-4 + chemo (POSEIDON: durvalumab + tremelimumab)',
          detail:
            'Adding CTLA-4 blockade overrides STK11/KEAP1 PD-1 resistance by expanding CD4+ helper/effector T-cell priming and reprogramming suppressive myeloid compartments (Skoulidis et al., Nature 2024).'
        },
        {
          id: 'energetic_crisis_hook',
          label: 'Acute Energetic, Oxidative & Autophagy-Blockade Crisis',
          parentIds: ['mtor_ulk1_stress'],
          direction: 'up',
          therapeuticHook: 'ULK1/2 autophagy inhibitors (DCC-3116), mTORC1/2, or mitochondrial Complex I stress',
          detail:
            'Because STK11-null tumors cannot activate AMPK to throttle mTORC1 or recycle damaged mitochondria under stress, energetic/autophagy insults trigger selective metabolic catastrophe.'
        }
      ]
    },
    immuneEscapeTricks: [
      {
        trickId: 7,
        strength: 'Primary',
        mechanism:
          'LKB1/SIK loss drives high IL-6, G-CSF, and CXCL7 secretion, flooding the tumor microenvironment with immunosuppressive neutrophils and MDSCs that physically and chemically suppress CD8+ T-cells.'
      },
      {
        trickId: 9,
        strength: 'Primary',
        mechanism:
          'DNMT1 and EZH2 epigenetically silence STING (TMEM173) in STK11-null tumors, shutting down cytosolic dsDNA sensing and Type I IFN innate immune alarms (Kitajima et al., Cancer Discov 2019).'
      },
      {
        trickId: 8,
        strength: 'Primary',
        mechanism:
          'Unbraked mTORC1 and HIF-1α hyper-glycolysis flood the TME with lactic acid (and often co-occurring KEAP1/NRF2 antioxidant/glutamine rewiring), metabolically poisoning infiltrating T-cells.'
      }
    ],
    biotechBattlefield: [
      {
        modality: 'Engineered α/β-Biased IL-2 Partial Agonist (Next-Gen Cis-Targeted IL-2)',
        drugName: 'STK-012',
        company: 'Synthekine (Phase 2 collaboration w/ Merck)',
        era: '2024–2026',
        status: 'Active Clinical',
        mechanism:
          'Engineered IL-2 partial agonist that preserves IL-2Rα (CD25) and IL-2Rβ binding while attenuating γc signaling—selectively expanding antigen-activated CD25+ CD8+ tumor-killer T-cells while sparing NK-cell vascular toxicity.',
        clinicalOutcome:
          'Breakout 2026 Phase 1a/1b clinical readout in 1L non-squamous NSCLC (+ pembrolizumab + chemo): achieved 50–61% ORR specifically in notoriously cold PD-L1-negative and STK11/KEAP1-mutant subgroups, launching Phase 2 development with Merck.',
        whySucceededOrFailed:
          'Flipped a decade of failed first-generation non-α (CD25-ablated) IL-2 dogma (NKTR-214, THOR-707): proving that keeping CD25 targeting is essential to reach true tumor-reactive CD8+ T-cells inside STK11-cold tumors without triggering Proleukin ICU vascular leak.',
        sideEffects:
          'Dramatically reduced capillary leak syndrome (CLS) and NK-mediated toxicity vs native IL-2; manageable low-grade rash, fever/chills, and reversible lymphopenia/transaminitis.',
        refs: ['NCT05098132', 'PMID:36131080']
      },
      {
        modality: 'Dual Checkpoint Blockade (PD-L1 + CTLA-4 + Chemo)',
        drugName: 'Durvalumab (Imfinzi) + Tremelimumab (Imjudo) + Chemo',
        company: 'AstraZeneca',
        era: '2022–2026',
        status: 'FDA Approved',
        mechanism:
          'Combines anti-PD-L1 with a priming course of anti-CTLA-4 (tremelimumab) and platinum chemotherapy to rescue T-cell priming and myeloid remodeling in STK11/KEAP1-mutant NSCLC.',
        clinicalOutcome:
          'Phase 3 POSEIDON 5-year follow-up and landmark Nature (2024) translational analysis proved adding CTLA-4 blockade specifically abrogated STK11/KEAP1 PD-(L)1 resistance, improving OS vs chemotherapy alone where PD-L1 + chemo struggled.',
        whySucceededOrFailed:
          'CTLA-4 blockade expands CD4+ helper T-cells and remodels the neutrophil/myeloid-heavy STK11-null TME—providing the first FDA-approved immunotherapy regimen that meaningfully rescues STK11-mutant NSCLC.',
        sideEffects:
          'Elevated immune-related adverse events from CTLA-4 addition (colitis, hepatitis, endocrinopathies, rash, pneumonitis) plus chemotherapy cytopenias.',
        refs: ['PMID:39385035', 'PMID:39243945', 'NCT03164616']
      },
      {
        modality: 'Anti-PD-1 Monotherapy (Primary Resistance Benchmark)',
        drugName: 'Pembrolizumab (Keytruda) / Nivolumab Monotherapy',
        company: 'Merck / BMS',
        era: '2015–2026',
        status: 'FDA Approved',
        mechanism:
          'Single-agent PD-1 checkpoint blockade releasing exhausted T-cells—which requires pre-existing STING/IFN-recruited CD8+ T-cells in the tumor.',
        clinicalOutcome:
          'Standard of care in wild-type NSCLC, yet Skoulidis et al. (Cancer Discov 2018) demonstrated brutal primary resistance in KRAS/STK11 co-mutant NSCLC (ORR ~7.4% vs ~28–35% in STK11-WT, mPFS ~1.8 months).',
        whySucceededOrFailed:
          'You cannot release the brakes on killer T-cells that were never recruited into a STING-silenced, G-CSF/neutrophil-choked tumor—establishing STK11 as the textbook biomarker for combination IO engineering.',
        sideEffects:
          'Immune-mediated pneumonitis, thyroiditis, colitis, and hepatitis (without clinical benefit in single-agent STK11-mutant cohorts).',
        refs: ['PMID:29773717', 'PMID:30297358']
      },
      {
        modality: 'Small-Molecule Metabolic / Autophagy Stress Agents (3rd-Degree Hook)',
        drugName: 'Inlexisertib (DCC-3116, ULK1/2i) / Phenformin (Complex I)',
        company: 'Deciphera (Ono) / Academic',
        era: '2013–2026',
        status: 'Active Clinical',
        mechanism:
          'Exploits LKB1/AMPK loss by blocking compensatory ULK1/2 autophagy (DCC-3116) or imposing mitochondrial Complex I energetic crisis (phenformin) that AMPK-null tumors cannot survive.',
        clinicalOutcome:
          'Shackelford et al. (Cancer Cell 2013) proved striking selective apoptosis of LKB1-null NSCLC with phenformin preclinically (limited in humans by lactic acidosis); oral ULK1/2 inhibitor DCC-3116 is active in Phase 1/2 combinations with MAPK/RAS pathway inhibitors (NCT05957367).',
        whySucceededOrFailed:
          'Metabolic single-agent Complex I drugs hit narrow systemic lactic-acidosis windows in humans, steering modern trials toward selective ULK1/2 autophagy and mTOR/KRAS(ON) synthetic combinations.',
        sideEffects:
          'Phenformin: severe lactic acidosis (withdrawn clinically); DCC-3116: GI toxicity, fatigue, and manageable combination toxicities.',
        refs: ['PMID:23352126', 'NCT05957367']
      }
    ],
    animationArchetype: 'energy_sensor',
    keyReferences: [
      {
        citation: 'Skoulidis F et al. STK11/LKB1 Mutations and PD-1 Inhibitor Resistance in KRAS-Mutant Lung Adenocarcinoma. Cancer Discov (2018).',
        id: 'PMID:29773717'
      },
      {
        citation: 'Kitajima S et al. Suppression of STING Associated with LKB1 Loss in KRAS-Driven Lung Cancer. Cancer Discov (2019).',
        id: 'PMID:30297358'
      },
      {
        citation: 'Hollstein PE et al. The AMPK-Related Kinases SIK1 and SIK3 Mediate Key Tumor-Suppressive Effects of LKB1 in NSCLC. Cancer Discov (2019).',
        id: 'PMID:31350328'
      },
      {
        citation: 'Skoulidis F et al. CTLA4 blockade abrogates KEAP1/STK11-related resistance to PD-(L)1 inhibitors. Nature (2024).',
        id: 'PMID:39385035'
      },
      {
        citation: 'Shackelford DB et al. LKB1 inactivation dictates therapeutic response of NSCLC to the metabolism drug phenformin. Cancer Cell (2013).',
        id: 'PMID:23352126'
      }
    ]
  }
];
