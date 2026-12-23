// Part I, Chapter 6: Next-Generation Engineering — Armored CAR-T, Masked TCEs, RNA/LNP, Viruses, Degraders & Alpha-Therapy
// Public educational scientific monograph — every PMID, NCT, and clinical outcome verified live via EuropePMC & ClinicalTrials.gov v2.

export const CH_NEXTGEN_MODALITIES = {
  id: 'nextgen-modalities',
  number: 6,
  title: 'Next-Generation Engineering: Armored CAR-T, Masked TCEs, RNA/LNP, Viruses, Degraders & Alpha-Therapy',
  subtitle:
    'First-generation cell therapies, T-cell engagers, ADCs, and radioligands proved that engineered modalities can eradicate refractory cancer—yet hit hard walls in solid tumors: exhaustion, healthy-organ toxicity, endosomal trapping, payload cross-resistance, and biodistribution trade-offs. This chapter dissects the next generation of molecular machines engineered to overcome each barrier.',
  readingTime: '20 min',
  keyTakeaways: [
    'Bare 2nd-generation CAR-T cells stall inside solid tumors due to TGF-β suppression, PD-L1 braking, exhaustion, and shared healthy-organ antigens—driving 4th-generation armored CARs (dnTGFβRII, IL-18, PD-1:CD28 switch, c-Jun), Boolean logic gates (SynNotch AND-gates; Tmod HLA-LOH NOT-gates), and off-the-shelf allogeneic or CD8-tLNP in vivo CAR-T.',
    'Protease-masked T-cell engagers (TRACTr) silence systemic CRS on clean targets like PSMA (JANX007) yet still breach skin and GI toxicity ceilings on abundant epithelial antigens like EGFR (JANX008 halted April 2026), pushing solid-tumor TCEs toward double masking, CD28 Signal-2 co-stimulation, and intracellular pMHC ImmTACs (tebentafusp, brenetafusp).',
    'Extracellular degraders (LYTAC, AbTAC, KineTAC) extend targeted protein degradation beyond the intracellular proteasome by dragging cell-surface and secreted proteins into the lysosome via recycling receptors (CI-M6PR, ASGPR) or transmembrane E3 ligases (RNF43).',
    'Nucleic acid medicines face two physical bottlenecks: ~98%–99% of endocytosed LNP cargo remains trapped in endosomes (only ~1%–2% escapes to the cytosol), and endogenous ApoE adsorption drives default liver uptake—requiring SORT lipid engineering to reach lung or spleen and powering personalized neoantigen mRNA vaccines (mRNA-4157 KEYNOTE-942).',
    'Oncolytic viruses (T-VEC in melanoma; cretostimogene grenadenorepvec achieving 75% CR in BCG-unresponsive bladder CIS in BOND-003) excel via local intralesional or intravesical delivery where tumors lack RB1/IFN defenses, whereas systemic intravenous dosing is neutralized by antibodies and hepatic Kupffer cells.',
    'Dual-payload ADCs (e.g., KH815 combining TOP1i with RNA Pol II inhibition) counter single-warhead cross-resistance, epigenetic drugs force differentiation (revumenib FDA-approved Nov 2024) or restore silenced MHC-I (EZH2 blockade), and targeted alpha therapy (Ac-225) swaps 2 mm beta crossfire for lethal ~60 µm DNA double-strand-break tracks while trading salivary/kidney damage (small ligands) for manageable bone-marrow exposure (full-size mAbs).',
  ],
  sections: [
    {
      id: 'armored-logic-cart',
      heading: 'Armored, Logic-Gated, Allogeneic & In Vivo CAR-T Engineering',
      paragraphs: [
        'Second-generation Chimeric Antigen Receptor T-cells (CAR-T) transformed relapsed B-cell leukemias, lymphomas, and multiple myeloma by pairing an extracellular antigen-binding scFv with CD3ζ (Signal 1) and a single intracellular costimulatory domain (Signal 2). Yet even the choice of that single costimulatory module rewires cellular metabolism: Kawalekar et al. (Immunity 2016) proved that CD28-costimulated CAR-T cells run on rapid aerobic glycolysis—producing explosive early tumor lysis followed by faster exhaustion—whereas 4-1BB-costimulated CAR-T cells expand mitochondrial biogenesis and fatty-acid oxidation, yielding durable central-memory persistence. Inside solid tumors, however, bare 2nd-generation CAR-T cells confront a hostile gauntlet: soluble TGF-β shuts down cytolysis, tumor PD-L1 engages T-cell PD-1 brakes, chronic tonic signaling triggers exhaustion, and trace antigen expression on healthy lung, gut, or serosal linings risks lethal on-target, off-tumor destruction.',
        'Fourth-generation armored CAR-T cells (often termed TRUCKs—T-cells Redirected for Universal Cytokine-mediated Killing) embed autonomous countermeasures directly inside the living cell. In a landmark Phase 1 prostate cancer trial (NCT03089203), Narayan et al. (Nat Med 2022) armored PSMA CAR-T cells with a dominant-negative TGF-β receptor II (dnTGFβRII) that acts as a signaling-dead decoy sink: CAR-T cells trafficked and expanded inside TGF-β-rich tumors (achieving >98% PSA reduction in one patient and ≥30% PSA declines in three others), while also revealing the safety ceiling of unrestrained expansion (Grade 4 CRS with sepsis in one patient) and parallel upregulation of TME inhibitory checkpoints. To reverse exhaustion intrinsically, Lynn et al. (Nature 2019) demonstrated that overexpressing the canonical AP-1 transcription factor c-Jun displaces exhaustion-driving IRF/BATF complexes and restores solid-tumor durability. Meanwhile, PD-1:CD28 chimeric switch receptors fuse the extracellular PD-1 binding domain to an intracellular CD28 signaling tail (Liu et al., Cancer Res 2016), inverting tumor PD-L1 from an inhibitory brake into a costimulatory accelerator.',
        'Armoring CAR-T cells to secrete pro-inflammatory cytokines remodels the entire surrounding microenvironment and recruits endogenous host immunity. In a 2025 New England Journal of Medicine Phase 1 study (NCT04684563), Svoboda et al. treated 21 patients with relapsed or refractory lymphoma who had already failed prior commercial CD19 CAR-T therapy using huCART19-IL18—an IL-18-secreting armored CAR-T manufactured in just 3 days. At low cell doses, huCART19-IL18 delivered an 81% overall response rate and 52% complete response rate at 3 months with CRS (62%, mostly Grade 1–2) and neurotoxicity (14%, all Grade 1–2) consistent with standard CAR-T, proving that cytokine armoring can rescue CAR-T-refractory disease.',
        'Solving the solid-tumor target-hygiene wall requires cellular Boolean computation so CAR-T cells kill malignant tissue while ignoring healthy organs displaying the same surface marker. Roybal et al. (Cell 2016) engineered Synthetic Notch (SynNotch) AND-gate circuits: binding Antigen A triggers proteolytic cleavage of the SynNotch receptor, releasing a transcription factor that turns on expression of a CAR against Antigen B; single-positive normal tissues expressing only Antigen A or Antigen B are spared. Conversely, NOT-gate architectures install a dominant inhibitory brake that vetoes killing on healthy cells. Pioneered with PD-1/CTLA-4 inhibitory CARs (iCARs; Fedorov et al., Sci Transl Med 2013), this principle reached clinical solid-tumor translation via Tmod HLA-LOH logic (Hamburger et al., Mol Immunol 2020; Sandberg et al., Sci Transl Med 2022). Because roughly 15%–25% of solid tumors permanently delete one copy of the HLA locus via loss of heterozygosity (LOH), a Tmod cell pairs an activating CAR (against CEA in A2B530, NCT05736731, or mesothelin in A2B694, NCT06051695) with a LIR-1-based inhibitory blocker recognizing HLA-A*02. Healthy normal organs retain HLA-A*02 and shut the CAR-T cell off instantaneously; tumor clones that lost HLA-A*02 trigger full cytolysis.',
        'Finally, two engineering revolutions aim to eliminate the 3-to-4-week bespoke vein-to-vein autologous manufacturing bottleneck. Allogeneic off-the-shelf CAR-T cells knock out the endogenous T-cell receptor alpha constant (TRAC) locus via CRISPR (Eyquem et al., Nature 2017) to prevent graft-versus-host disease (GvHD) and knock out B2M (MHC-I) to prevent host T-cell rejection—while knocking in an HLA-E single-chain fusion (Gornalusse et al., Nat Biotechnol 2017) to prevent host Natural Killer (NK) cells from destroying MHC-I-null donor cells via missing-self recognition (building on clinical allogeneic proof-of-concept such as UCART19; Benjamin et al., Lancet 2020). Taking scalability one step further, Hunter et al. (Science 2025) demonstrated in vivo CAR-T generation using CD8-targeted lipid nanoparticles (tLNPs) encapsulating CAR mRNA: a direct intravenous infusion reprogrammed circulating CD8+ T-cells inside humanized mice and cynomolgus monkeys—driving tumor control and deep B-cell depletion with zero ex vivo factory and zero lymphodepleting chemotherapy.',
      ],
      interactiveId: 'cart-workbench',
      table: {
        caption: 'Five Generations of CAR-T Architecture: Engineering Levers, Safety Logic & Clinical Bottlenecks',
        headers: ['Architecture', 'Core Genetic Modules', 'Problem Solved', 'Remaining Clinical Wall'],
        rows: [
          [
            '2nd-Gen CAR (CD28 vs 4-1BB)',
            'scFv + CD3ζ + CD28 (glycolytic burst) or 4-1BB (OXPHOS memory)',
            'MHC-independent killing & clonal expansion in B-cell malignancies',
            'Solid-tumor exhaustion, TGF-β / PD-L1 suppression, and on-target healthy-organ damage.',
          ],
          [
            '4th-Gen Armored / TRUCK',
            'IL-18 / IL-12 secretion, dnTGFβRII decoy, PD-1:CD28 switch, c-Jun',
            'Overcomes TME suppression, resists exhaustion, recruits endogenous immunity (huCART19-IL18: 81% ORR post-CAR-T)',
            'Potent armoring amplifies CRS/HLH risk and still requires a clean target or safety switch.',
          ],
          [
            'AND-Gate (SynNotch / Split-CAR)',
            'SynNotch (Antigen A) → transcriptional induction of CAR (Antigen B)',
            'Spares single-positive normal organs expressing only Antigen A or Antigen B',
            'Transcriptional priming lag (hours) and persistence of CAR expression if primed cells exit the tumor.',
          ],
          [
            'NOT-Gate (iCAR / Tmod HLA-LOH)',
            'Activating CAR (CEA/MSLN) + inhibitory LIR-1 blocker (HLA-A*02)',
            'Exploits irreversible tumor HLA LOH to protect normal epithelial organs (A2B530 / A2B694)',
            'Requires patient HLA-A*02 heterozygosity plus clonal tumor HLA-A*02 loss; antigen/blocker stoichiometry must stay balanced.',
          ],
          [
            'Allogeneic & In Vivo CAR-T',
            'Allo: TRAC/B2M KO + HLA-E cloak; In vivo: CD8-tLNP mRNA or targeted lentivirus',
            'Off-the-shelf immediate access; tLNPs eliminate ex vivo manufacturing and lymphodepletion (Hunter, Science 2025)',
            'Allogeneic persistence lags autologous cells; mRNA in vivo CAR expression is transient and requires repeat dosing.',
          ],
        ],
      },
      callout: {
        tone: 'warn',
        title: 'Engineering Reality: Armor Cannot Rescue a Dirty Surface Target',
        text: 'Adding IL-18, c-Jun, or dnTGFβRII turns a CAR-T cell into a far more potent killer—which magnifies normal-organ injury if the target antigen appears on healthy lung, pleura, or gut. In solid tumors, TME armor must be paired with either a strictly restricted target (such as intracellular pMHC via TCR-T) or a verified Boolean logic gate (AND/NOT).',
      },
    },
    {
      id: 'tce-signal2-immtac',
      heading: 'Next-Generation T-Cell Engagers: Protease Masking, Signal-2 Co-Stimulation & ImmTACs',
      paragraphs: [
        'T-cell engagers (TCEs) achieve MHC-independent tumor lysis inside an off-the-shelf vial by physically crosslinking CD3ε on polyclonal T-cells to a tumor-associated antigen (TAA) on cancer cells. Three FDA-approved milestones validated the modality across hematologic and neuroendocrine cancers: blinatumomab (CD19 × CD3) improved survival in relapsed B-ALL (TOWER; Kantarjian et al., N Engl J Med 2017), teclistamab (BCMA × CD3) delivered 63% ORR in triple-class-exposed multiple myeloma (MajesTEC-1; Moreau et al., N Engl J Med 2022), and tarlatamab (DLL3 × CD3) secured FDA accelerated approval in May 2024 for previously treated extensive-stage small-cell lung cancer after achieving a 40% ORR in DeLLphi-301 (Ahn et al., N Engl J Med 2023). Yet classic unmasked TCEs hit two walls in solid tumors: systemic CD3 engagement in blood causes acute Cytokine Release Syndrome (CRS), and delivering Signal 1 (CD3) without Signal 2 (co-stimulation) drives T-cell anergy and exhaustion inside T-cell-scarce tumor stroma.',
        'To silence blood CRS and widen the therapeutic index, protease-activated TCE prodrugs such as Janux’s TRACTr platform attach a steric peptide mask over the CD3 and/or TAA binding domains alongside an albumin-binding half-life extender. While circulating in blood, the masked prodrug remains >100-fold attenuated and enjoys multi-day circulation above the 60 kDa renal filtration cutoff; inside the protease-rich TME (elevated MMP-2/9/14, matriptase, uPA), enzymatic cleavage releases the mask and albumin tail so active TCE lyses tumor cells while any escaped active fragment washes out through the kidneys in minutes. Clinical reality through 2026 revealed both the power and the mathematical limit of single-arm masking: on a relatively restricted target like PSMA (JANX007, NCT05519449), masking dramatically reduced severe CRS while preserving antitumor activity (~30% ORR in mCRPC); on EGFR (JANX008, NCT05783622), however, abundant EGFR copy number across healthy skin and gut meant that even ~1% background mask leakage crossed the picomolar CD3 activation cliff—leading to dose-limiting skin and GI toxicity and discontinuation of JANX008 in April 2026, accelerating the shift to double-masked architectures (JANX014).',
        'Even when a TCE safely enters a solid tumor, chronic CD3 signaling alone (Signal 1) without CD28 co-stimulation (Signal 2) leads to activation-induced cell death and rapid T-cell burnout. The historical shadow over CD28 engineering was the catastrophic 2006 Phase 1 trial of TGN1412 (Suntharalingam et al., N Engl J Med 2006), an untargeted superagonist anti-CD28 antibody that triggered multi-organ cytokine storm in all six healthy volunteers. Modern engineering solved this by constructing conditionally active TAA × CD28 bispecific antibodies (Skokos et al., Sci Transl Med 2020) that have zero agonistic activity in solution and deliver Signal 2 exclusively when crosslinked onto a tumor cell surface alongside a CD3 × TAA engager (such as the clinical combination of PSMA TRACTr JANX007 plus CD28 engager JANX013, NCT07813637) or inside single-molecule CD3 × CD28 × TAA trispecifics.',
        'Perhaps the cleanest solution to the solid-tumor surfaceome bottleneck is abandoning shared cell-surface proteins altogether and targeting the ~80% intracellular proteome presented as short peptides on HLA Class I. Immune-mobilizing monoclonal T-cell receptors against cancer (ImmTACs) fuse a soluble, picomolar affinity-enhanced TCR (up to 10^6-fold tighter than natural TCRs) to an anti-CD3 effector arm. Tebentafusp (gp100 × CD3 on HLA-A*02:01) became the first FDA-approved TCR therapeutic in January 2022 after Phase 3 IMCgp100-202 (Nathan et al., N Engl J Med 2021; NCT03070392) proved a transformative overall survival benefit in metastatic uveal melanoma (1-year OS 73% vs 59%, HR 0.51; P < 0.001). Extending this blueprint across solid tumors, the PRAME-targeting ImmTAC brenetafusp (IMC-F106C; Williams et al., Nat Cancer 2026; NCT04262466) demonstrated monotherapy activity and manageable CRS across HLA-A*02:01+ solid tumors and advanced into Phase 3 melanoma (PRISM-MEL-301, NCT06112314). At the neoantigen frontier, Hsiue et al. (Science 2021) engineered H2-scDb—a TCR-mimic bispecific antibody recognizing the single-amino-acid mutant TP53 R175H peptide on HLA-A*02:01—proving that even ultra-low-density mutant driver peptides (<10 copies per tumor cell) can be converted into off-the-shelf T-cell targets, provided tumors retain HLA-I presentation.',
      ],
      interactiveId: 'tce-lab',
      table: {
        caption: 'Engineering Trade-Offs Across Four T-Cell Engager & pMHC Bispecific Architectures',
        headers: ['Architecture', 'Representative Molecules', 'Key Engineering Advantage', 'Primary Failure Mode / Constraint'],
        rows: [
          [
            'Classic CD3 × TAA TCE',
            'Blinatumomab (CD19), Teclistamab (BCMA), Tarlatamab (DLL3, FDA May 2024)',
            'Off-the-shelf vial; bypasses MHC-I loss completely; proven survival & response wins',
            'Systemic blood CRS; Signal-1-only exhaustion in solid TME; requires clean surface antigen.',
          ],
          [
            'Protease-Masked TRACTr',
            'JANX007 / JANX014 (PSMA, NCT05519449); JANX008 (EGFR, halted Apr 2026)',
            'Steric mask + albumin extender silences blood CRS and flushes leaked active drug via kidneys',
            'Background protease cleavage (~1%) on abundant normal-organ EGFR still breaches picomolar CD3 toxicity cliff.',
          ],
          [
            'Signal 1 + Signal 2 (CD3 + CD28)',
            'TAA × CD28 combos (Skokos, Sci Transl Med 2020; JANX007 + JANX013, NCT07813637)',
            'Restores IL-2 production, Bcl-xL survival, and T-cell proliferation without TGN1412 systemic storm',
            'Requires strict tumor-dependent crosslinking; antigen overlap on healthy tissues still triggers amplified on-target tox.',
          ],
          [
            'ImmTAC / pMHC TCR-Mimic',
            'Tebentafusp (gp100, FDA Jan 2022), Brenetafusp (PRAME, Nat Cancer 2026), H2-scDb (p53 R175H)',
            'Unlocks clean intracellular cancer-testis & mutant driver targets with off-the-shelf dosing',
            'Restricted to specific HLA alleles (e.g., HLA-A*02:01, ~40%–50% of European-ancestry patients); vulnerable to B2M/MHC-I loss.',
          ],
        ],
      },
      callout: {
        tone: 'danger',
        title: 'The Picomolar Leakage Cliff & The TGN1412 Boundary',
        text: 'Two quantitative guardrails govern every TCE program. First, because CD3 crosslinking kills cells at low picomolar concentrations, a 99% protease mask that safely tames a cytokine (IL-2) still leaks enough active TCE to injure high-copy healthy epithelium (JANX008 EGFR). Second, any CD28 Signal-2 agonist must remain 100% inert in blood until bridged to a tumor surface, ensuring the systemic TGN1412 superagonist catastrophe can never recur.',
      },
    },
    {
      id: 'frontier-modalities-part1',
      heading: 'Frontier Modalities I: Extracellular Degraders, mRNA/SORT-LNPs & Oncolytic Virotherapy',
      paragraphs: [
        'Conventional small-molecule PROTACs and molecular glues harness intracellular E3 ubiquitin ligases (CRBN, VHL) and the 26S proteasome, leaving roughly 40% of the human proteome—transmembrane receptors, immune checkpoints, and secreted growth factors—beyond their reach. Extracellular targeted protein degradation solves this compartment barrier by hijacking the cell’s own endolysosomal disposal machinery. Banik et al. (Nature 2020) introduced Lysosome-Targeting Chimeras (LYTACs), conjugating a target-binding antibody to synthetic mannose-6-phosphonate glycopolymers that engage the ubiquitously expressed cation-independent mannose-6-phosphate receptor (CI-M6PR), shuttling cell-surface EGFR, PD-L1, and secreted proteins straight into acidic lysosomes for catalytic destruction. To restrict degradation to a single organ, Ahn et al. (Nat Chem Biol 2021) replaced the polymer with triantennary GalNAc ligands engaging liver-specific ASGPR (GalNAc-LYTACs). Fully genetically encoded bispecific antibody formats soon followed: AbTACs (Cotton et al., J Am Chem Soc 2021) recruit the transmembrane E3 ligase RNF43 to ubiquitinate and internalize PD-L1, while KineTACs (Pance et al., Nat Biotechnol 2023) fuse a cytokine (such as CXCL12) to a target-binding Fab to co-opt rapid cytokine-receptor internalization (CXCR7) for modular surface degradation.',
        'Nucleic acid therapeutics—personalized neoantigen mRNA vaccines, siRNA, and antisense oligonucleotides (ASOs)—convert human cells into programmable drug factories or silence undruggable transcripts like MYC and KRAS directly at the mRNA level. Yet lipid nanoparticle (LNP) delivery collides with two unforgiving physical barriers. First, quantitative fluorescence-electron microscopy by Gilleron et al. (Nat Biotechnol 2013) revealed that after LNPs enter cells by receptor-mediated endocytosis, roughly 98%–99% of cargo is destroyed in lysosomes or recycled out; only ~1%–2% successfully escapes endosomes into the cytoplasm during a narrow early-to-late endosomal pH window triggered by ionizable lipids. Second, standard 4-component LNPs rapidly adsorb serum Apolipoprotein E (ApoE), routing >80% of intravenous doses directly into hepatocytes via LDL receptors (Akinc et al., Mol Ther 2010). To break liver lock-in, Cheng et al. (Nat Nanotechnol 2020) invented Selective Organ Targeting (SORT) nanoparticles: incorporating a fifth permanently charged lipid tunes the nanoparticle’s apparent pKa and serum protein corona—shifting mRNA delivery selectively to the lungs (cationic DOTAP), spleen immune cells (anionic 18PA), or liver (ionizable DODAP).',
        'Clinically, LNP-mRNA cancer vaccines aim to train high-avidity T-cells against dozens of patient-specific tumor neoantigens simultaneously. In the randomized Phase 2b KEYNOTE-942 trial in resected high-risk stage IIIB–IV melanoma (Weber et al., Lancet 2024; NCT03897881), personalized neoantigen mRNA-4157 (V940 / intismeran autogene, encoding up to 34 individualized neoantigens) plus pembrolizumab improved 18-month recurrence-free survival to 79% versus 62% for pembrolizumab alone (HR 0.561; 95% CI 0.309–1.017) with mostly Grade 1–2 vaccine-related adverse events, launching the global Phase 3 V940-001 study (NCT05933577). In resected pancreatic ductal adenocarcinoma—historically immune-cold—Rojas et al. (Nature 2023) showed that individualized uridine mRNA-lipoplex vaccination (autogene cevumeran) combined with atezolizumab and mFOLFIRINOX expanded durable neoantigen-specific CD8+ T-cells in 50% of patients, correlating with prolonged recurrence-free survival.',
        'Oncolytic viruses turn cancer’s own broken tumor suppressors into lethal vulnerabilities. Healthy human cells immediately detect viral nucleic acids via interferon (IFN) sensors and halt translation or activate RB1/p53 apoptosis; cancer cells that deleted RB1 or disabled antiviral IFN pathways become permissive replication factories. Talimogene laherparepvec (T-VEC), an attenuated HSV-1 engineered to express GM-CSF, became the first FDA-approved oncolytic immunotherapy in October 2015 after the Phase 3 OPTiM trial (Andtbacka et al., J Clin Oncol 2015; NCT00769704) showed a 16.3% durable response rate versus 2.1% for GM-CSF (ORR 26.4% vs 5.7%) in unresectable melanoma. A decade later, cretostimogene grenadenorepvec (CG0070)—an E2F-1-promoter-regulated adenovirus that selectively replicates in RB1-pathway-defective urothelial tumors while secreting GM-CSF—achieved a landmark 75% complete response rate (83 of 110 patients) with zero Grade 3–4 treatment-related adverse events in the Phase 3 BOND-003 Cohort C trial for BCG-unresponsive non-muscle-invasive bladder cancer with carcinoma in situ (Tyson et al., Lancet Oncol 2026; NCT04452591). Crucially, both T-VEC (intralesional) and cretostimogene (intravesical) sidestep the systemic intravenous viral wall: when injected into the bloodstream, naked oncolytic viruses are rapidly neutralized by pre-existing antibodies, complement opsonization, and avid clearance by hepatic Kupffer macrophages before reaching metastatic lesions.',
      ],
      interactiveId: 'frontier-studio',
      table: {
        caption: 'Master Engineering Matrix of Six Frontier Oncology Modalities (2020–2026)',
        headers: ['Frontier Modality', 'Core Mechanism', 'Breakthrough Clinical / Preclinical Proof', 'Dominant Engineering Wall'],
        rows: [
          [
            'Extracellular Degraders (LYTAC / AbTAC / KineTAC)',
            'Bridges surface/secreted target to CI-M6PR, ASGPR, RNF43, or CXCR7 for lysosomal destruction',
            'Preclinical degradation of PD-L1, EGFR, ApoE (Banik, Nature 2020; Cotton, JACS 2021; Pance, Nat Biotechnol 2023)',
            'Recycling-receptor expression on healthy organs, hook effect, and conjugate PK/immunogenicity.',
          ],
          [
            'mRNA Vaccines & SORT LNPs',
            'Ionizable LNP endosomal escape + SORT corona tuning for neoantigen T-cell priming',
            'mRNA-4157 + pembro 18-mo RFS 79% vs 62% (KEYNOTE-942, Lancet 2024); SORT lung/spleen (Nat Nanotechnol 2020)',
            'Only ~1%–2% endosomal escape efficiency; ApoE hepatocyte sink; bespoke 6-week neoantigen turnaround.',
          ],
          [
            'Oncolytic Viruses (T-VEC / Cretostimogene)',
            'Selective replication in RB1/IFN-defective tumors → immunogenic lysis + GM-CSF DC priming',
            'T-VEC FDA Oct 2015 (OPTiM); Cretostimogene 75% CR, 0% Gr3–4 TRAEs in NMIBC CIS (BOND-003, Lancet Oncol 2026)',
            'Systemic IV delivery blocked by neutralizing antibodies, complement, and liver Kupffer-cell clearance.',
          ],
          [
            'Dual-Payload ADCs & ISACs',
            'Dual orthogonal chemo warheads on one mAb (ADC) vs TLR7/8 or STING myeloid payload (ISAC)',
            'Dual-payload ADC synergy (Nat Commun 2021); KH815 TROP2 dual-payload Ph1 (NCT06885645)',
            'ADC DAR/hydrophobicity aggregation & ILD; first-generation ISACs (BDC-1001) hit FcγR peripheral cytokine toxicity.',
          ],
          [
            'Epigenetic & Chromatin Reprogrammers',
            'Menin–KMT2A blockade, EZH2/PRC2 inhibition, or SMARCA2 synthetic-lethal degradation',
            'Revumenib FDA Nov 2024 (AUGMENT-101, 63.2% ORR); Tazemetostat FDA 2020; EZH2i restores MHC-I (Cancer Cell 2019)',
            'Differentiation syndrome & QTc (menin); MEN1 resistance mutations; broad chromatin toxicity on marrow.',
          ],
          [
            'Radio-Theranostics (Ac-225 α vs Lu-177 β)',
            'Targeted delivery of ~60 µm high-LET alpha cannonballs vs ~2 mm beta crossfire electrons',
            'Pluvicto FDA Mar 2022 (VISION HR 0.62); 225Ac-PSMA WARMTH Act (Lancet Oncol 2024); 225Ac-J591 mAb (JCO 2024)',
            'Small ligands injure salivary glands (68% xerostomia) & kidneys; full-size mAbs spare them but expose bone marrow.',
          ],
        ],
      },
    },
    {
      id: 'frontier-modalities-part2',
      heading: 'Frontier Modalities II: Dual-Payload ADCs, ISACs, Epigenetic Reprogrammers & Alpha Radio-Theranostics',
      paragraphs: [
        'First-generation topoisomerase-I inhibitor (TOP1i) ADCs such as trastuzumab deruxtecan reshaped solid-tumor oncology, yet created a classic Darwinian vulnerability: because dozens of approved and clinical ADCs share near-identical camptothecin/exatecan warheads, tumors that upregulate efflux pumps (ABCG2) or alter DNA-damage response after one TOP1i ADC become cross-resistant to the next. Learning from that cross-resistance wall, dual-payload ADCs attack intratumoral heterogeneity head-on by conjugating two mechanistically orthogonal warheads onto the same antibody—proven preclinically by Yamazaki et al. (Nat Commun 2021) using site-specific dual-drug conjugation against heterogeneous HER2+ tumors. First-in-human dual-payload ADCs such as KH815 (NCT06885645, targeting TROP2 with a TOP1 inhibitor paired with an RNA polymerase II inhibitor) and orthogonal TOP1i plus DNA-repair (ATRi) pairings aim to eradicate single-warhead-resistant subclones simultaneously while maintaining controlled drug-to-antibody ratios (DAR) to avoid hydrophobic aggregation and lung ILD. By contrast, Immune-Stimulating Antibody Conjugates (ISACs)—which swap cytotoxic chemo for innate TLR7/8 or STING agonists to ignite tumor macrophages (Ackerman et al., Nat Cancer 2021)—hit an early clinical toxicity wall: first-generation programs such as the HER2 TLR7/8 ISAC BDC-1001 (NCT04278144 and NCT05954143, both terminated) struggled with narrow therapeutic windows driven by FcγR-mediated uptake on peripheral myeloid cells, systemic cytokine release, and anti-drug antibodies (Fu, J Immunother Cancer 2025).',
        'Cancer cells also escape both chemotherapy and immunity without altering a single DNA letter—by locking chromatin into stem-like or immune-silent epigenetic states. In November 2024 (Nov 15, 2024), the FDA approved revumenib (Revuforj), the first-in-class oral Menin–KMT2A interaction inhibitor, for relapsed or refractory KMT2A-rearranged acute leukemia based on AUGMENT-101 (Issa et al., Nature 2023; Issa et al., J Clin Oncol 2025; NCT04065399). By displacing Menin from the KMT2A chromatin complex, revumenib extinguishes aberrant HOXA/MEIS1 leukemogenic transcription and forces arrested blasts to differentiate into mature myeloid cells—achieving a 22.8% CR + CRh rate and 63.2% overall response rate (68.2% MRD-negative among responders), with differentiation syndrome (Grade ≥3 in 16.0%) and QTc prolongation (13.8%) as hallmark on-mechanism toxicities. In parallel, EZH2/PRC2 chromatin inhibitors—including FDA-approved tazemetostat in follicular lymphoma and INI1/SMARCB1-deficient epithelioid sarcoma (Morschhauser et al., Lancet Oncol 2020; Gounder et al., Lancet Oncol 2020)—carry a potent immuno-oncology bonus: Burr et al. (Cancer Cell 2019) proved that PRC2 epigenetically silences MHC Class I antigen presentation across neuroendocrine and solid cancers such as SCLC, and pharmacologic EZH2 inhibition unlocks MHC-I expression to restore T-cell visibility. Completing the chromatin toolkit, selective degraders of the SWI/SNF ATPase SMARCA2 (pioneered with ACBI1 by Farnaby et al., Nat Chem Biol 2019; clinically tested with PRT3789 in NCT05639751) exploit synthetic lethality in the ~5%–10% of solid tumors harboring loss-of-function SMARCA4 mutations.',
        'When tumors resist every signaling pill and evade every T-cell, targeted radio-theranostics deliver pure nuclear physics directly to the tumor cell surface—paired with a diagnostic PET isotope (such as Ga-68) to confirm target expression in every lesion before therapy. Lutetium-177 (Lu-177, half-life 6.7 days) emits beta-minus electrons traveling ~1–2 mm (~50–100 cell diameters) with low linear energy transfer (LET ~0.2 keV/µm), creating a multicellular crossfire field that compensates for heterogeneous antigen density and earned FDA approval in March 2022 for 177Lu-PSMA-617 (Pluvicto) after VISION (Sartor et al., N Engl J Med 2021; NCT03511664) prolonged median overall survival from 11.3 to 15.3 months (HR 0.62; P < 0.001) and imaging PFS from 3.4 to 8.7 months (HR 0.40). However, low-LET beta electrons mostly cause repairable single-strand DNA breaks and miss micrometastatic single cells.',
        'Actinium-225 (Ac-225, half-life 9.9 days) transforms nuclear oncology by firing four sequential helium-nucleus alpha particles per decay across a razor-short ~50–80 µm track (just 2–4 cell diameters) at ~500-fold higher LET (~100 keV/µm)—shattering chromosomal DNA with irreparable clustered double-strand breaks regardless of hypoxia, cell-cycle dormancy, or TP53 status. Yet nuclear potency magnifies biodistribution physics into an unforgiving organ trade-off. In the 488-patient multicenter WARMTH Act study of small-ligand 225Ac-PSMA-617 (Sathekge et al., Lancet Oncol 2024), alpha therapy delivered a 15.5-month median overall survival even after taxanes and prior Lu-177 failure, but 68% of evaluable patients developed treatment-induced xerostomia (dry mouth) because small PSMA ligands freely penetrate salivary glands and filter through renal tubules. Switching the carrier from a ~1 kDa ligand to a full-size ~150 kDa anti-PSMA monoclonal antibody (225Ac-J591 / CONV01-α; Tagawa et al., J Clin Oncol 2024; NCT03276572; fractionated NCT04506567) flips the biodistribution: the bulky antibody is too large to enter salivary glands or filter through renal glomeruli—virtually eliminating severe dry mouth and kidney injury while achieving a 46.9% ≥50% PSA decline rate—at the cost of multi-day blood circulation that shifts dose-limiting toxicity to bone marrow, now successfully managed through fractionated split-dosing schedules.',
      ],
      callout: {
        tone: 'rescue',
        title: 'The Unifying Design Principle Across All Next-Generation Modalities',
        text: 'No engineering platform abolishes physical constraints—it trades an intractable wall for a solvable one. Tmod trades target discovery for HLA-LOH logic; ImmTACs trade surface-antigen overlap for HLA allele restriction; SORT LNPs trade hepatic clearance for corona engineering; and Ac-225 mAbs trade irreversible salivary/renal damage for manageable fractionated bone-marrow exposure. Winning therapies are built by matching the right trade-off to the exact clinical biology of the tumor.',
      },
    },
  ],
  references: [
    {
      citation: 'Kawalekar OU, O’Connor RS, Fraietta JA, et al. Distinct Signaling of Coreceptors Regulates Specific Metabolism Pathways and Impacts Memory Development in CAR T Cells. Immunity. 2016;44(2):380-390.',
      id: 'PMID:26885860',
    },
    {
      citation: 'Narayan V, Barber-Rotenberg JS, Jung IY, et al. PSMA-targeting TGFβ-insensitive armored CAR T cells in metastatic castration-resistant prostate cancer: a phase 1 trial. Nat Med. 2022;28(4):724-734.',
      id: 'PMID:35314843',
    },
    {
      citation: 'Lynn RC, Weber EW, Sotillo E, et al. c-Jun overexpression in CAR T cells induces exhaustion resistance. Nature. 2019;576(7786):293-300.',
      id: 'PMID:31802004',
    },
    {
      citation: 'Liu X, Ranganathan R, Jiang S, et al. A Chimeric Switch-Receptor Targeting PD1 Augments the Efficacy of Second-Generation CAR T Cells in Advanced Solid Tumors. Cancer Res. 2016;76(6):1578-1590.',
      id: 'PMID:26979791',
    },
    {
      citation: 'Svoboda J, Landsburg DJ, Gerson J, et al. Enhanced CAR T-Cell Therapy for Lymphoma after Previous Failure (huCART19-IL18). N Engl J Med. 2025;392(18):1824-1835.',
      id: 'PMID:40334157',
    },
    {
      citation: 'Roybal KT, Rupp LJ, Morsut L, et al. Precision Tumor Recognition by T Cells With Combinatorial Antigen-Sensing Circuits (SynNotch). Cell. 2016;164(4):770-779.',
      id: 'PMID:26830879',
    },
    {
      citation: 'Fedorov VD, Themeli M, Sadelain M. PD-1- and CTLA-4-based inhibitory chimeric antigen receptors (iCARs) divert off-target immunotherapy responses. Sci Transl Med. 2013;5(215):215ra172.',
      id: 'PMID:24337479',
    },
    {
      citation: 'Hamburger AE, DiAndreth B, Cui J, et al. Engineered T cells directed at tumors with defined allelic loss (Tmod). Mol Immunol. 2020;128:298-310.',
      id: 'PMID:33012527',
    },
    {
      citation: 'Sandberg ML, Wang X, Martin AD, et al. A carcinoembryonic antigen-specific cell therapy selectively targets tumor cells with HLA loss of heterozygosity in vitro and in vivo. Sci Transl Med. 2022;14(634):eabm0306.',
      id: 'PMID:35235342',
    },
    {
      citation: 'Eyquem J, Mansilla-Soto J, Giavridis T, et al. Targeting a CAR to the TRAC locus with CRISPR/Cas9 enhances tumour rejection. Nature. 2017;543(7643):113-117.',
      id: 'PMID:28225754',
    },
    {
      citation: 'Gornalusse GG, Hirata RK, Funk SE, et al. HLA-E-expressing pluripotent stem cells escape allogeneic responses and lysis by NK cells. Nat Biotechnol. 2017;35(8):765-772.',
      id: 'PMID:28504668',
    },
    {
      citation: 'Benjamin R, Graham C, Yallop D, et al. Genome-edited, donor-derived allogeneic anti-CD19 chimeric antigen receptor T cells in paediatric and adult B-cell acute lymphoblastic leukaemia (UCART19). Lancet. 2020;396(10266):1885-1894.',
      id: 'PMID:33308471',
    },
    {
      citation: 'Hunter TL, Bao Y, Zhang Y, et al. In vivo CAR T cell generation to treat cancer and autoimmune disease. Science. 2025;388(6753):1311-1317.',
      id: 'PMID:40536974',
    },
    {
      citation: 'Kantarjian H, Stein A, Gökbuget N, et al. Blinatumomab versus Chemotherapy for Advanced Acute Lymphoblastic Leukemia (TOWER). N Engl J Med. 2017;376(9):836-847.',
      id: 'PMID:28249141',
    },
    {
      citation: 'Moreau P, Garfall AL, van de Donk NWCJ, et al. Teclistamab in Relapsed or Refractory Multiple Myeloma (MajesTEC-1). N Engl J Med. 2022;387(6):495-505.',
      id: 'PMID:35661166',
    },
    {
      citation: 'Ahn MJ, Cho BC, Felip E, et al. Tarlatamab for Patients with Previously Treated Small-Cell Lung Cancer (DeLLphi-301). N Engl J Med. 2023;389(22):2063-2075.',
      id: 'PMID:37861218',
    },
    {
      citation: 'Skokos D, Waite JC, Haber L, et al. A class of costimulatory CD28-bispecific antibodies that enhance the antitumor activity of CD3-bispecific antibodies. Sci Transl Med. 2020;12(525):eaaw7888.',
      id: 'PMID:31915305',
    },
    {
      citation: 'Suntharalingam G, Perry MR, Ward S, et al. Cytokine storm in a phase 1 trial of the anti-CD28 monoclonal antibody TGN1412. N Engl J Med. 2006;355(10):1018-1028.',
      id: 'PMID:16908486',
    },
    {
      citation: 'Nathan P, Hassel JC, Rutkowski P, et al. Overall Survival Benefit with Tebentafusp in Metastatic Uveal Melanoma (IMCgp100-202). N Engl J Med. 2021;385(13):1196-1206.',
      id: 'PMID:34551229',
    },
    {
      citation: 'Williams A, Friedman CF, Hamid O, et al. Brenetafusp, a PRAME-targeting TCR bispecific, in advanced solid tumors: results from dose-escalation cohorts of a phase 1/2 trial. Nat Cancer. 2026.',
      id: 'PMID:43167395',
    },
    {
      citation: 'Hsiue EH, Wright KM, Douglass J, et al. Targeting a neoantigen derived from a common TP53 mutation (H2-scDb). Science. 2021;371(6533):eabc8697.',
      id: 'PMID:33649166',
    },
    {
      citation: 'Banik SM, Pedram K, Wisnovsky S, et al. Lysosome-targeting chimaeras for degradation of extracellular proteins (LYTAC). Nature. 2020;584(7820):291-297.',
      id: 'PMID:32728216',
    },
    {
      citation: 'Ahn G, Banik SM, Miller CL, et al. LYTACs that engage the asialoglycoprotein receptor for targeted protein degradation. Nat Chem Biol. 2021;17(9):937-946.',
      id: 'PMID:33767387',
    },
    {
      citation: 'Cotton AD, Nguyen DP, Gramespacher JA, et al. Development of Antibody-Based PROTACs for the Degradation of the Cell-Surface Immune Checkpoint Protein PD-L1 (AbTAC). J Am Chem Soc. 2021;143(2):593-598.',
      id: 'PMID:33395526',
    },
    {
      citation: 'Pance K, Gramespacher JA, Byrnes JR, et al. Modular cytokine receptor-targeting chimeras for targeted degradation of cell surface and extracellular proteins (KineTAC). Nat Biotechnol. 2023;41(2):273-281.',
      id: 'PMID:36138170',
    },
    {
      citation: 'Gilleron J, Querbes W, Zeigerer A, et al. Image-based analysis of lipid nanoparticle-mediated siRNA delivery, intracellular trafficking and endosomal escape. Nat Biotechnol. 2013;31(7):638-646.',
      id: 'PMID:23792630',
    },
    {
      citation: 'Akinc A, Querbes W, De S, et al. Targeted delivery of RNAi therapeutics with endogenous and exogenous ligand-based mechanisms (ApoE-LDLR). Mol Ther. 2010;18(7):1357-1364.',
      id: 'PMID:20461061',
    },
    {
      citation: 'Cheng Q, Wei T, Farbiak L, et al. Selective organ targeting (SORT) nanoparticles for tissue-specific mRNA delivery and CRISPR-Cas gene editing. Nat Nanotechnol. 2020;15(4):313-320.',
      id: 'PMID:32251383',
    },
    {
      citation: 'Weber JS, Carlino MS, Khattak A, et al. Individualised neoantigen therapy mRNA-4157 (V940) plus pembrolizumab versus pembrolizumab monotherapy in resected melanoma (KEYNOTE-942): a randomised, phase 2b study. Lancet. 2024;403(10427):632-644.',
      id: 'PMID:38246194',
    },
    {
      citation: 'Rojas LA, Sethna Z, Soares KC, et al. Personalized RNA neoantigen vaccines stimulate T cells in pancreatic cancer (autogene cevumeran). Nature. 2023;618(7963):144-150.',
      id: 'PMID:37165196',
    },
    {
      citation: 'Andtbacka RH, Kaufman HL, Collichio F, et al. Talimogene Laherparepvec Improves Durable Response Rate in Patients With Advanced Melanoma (OPTiM). J Clin Oncol. 2015;33(25):2780-2788.',
      id: 'PMID:26014293',
    },
    {
      citation: 'Tyson MD 2nd, Nam JK, Joshi SS, et al. Intravesical cretostimogene grenadenorepvec oncolytic immunotherapy in high-risk, BCG-unresponsive, non-muscle-invasive bladder cancer with carcinoma in situ (BOND-003 Cohort C): a single-arm, phase 3 trial. Lancet Oncol. 2026;27(8):983-993.',
      id: 'PMID:42508433',
    },
    {
      citation: 'Yamazaki CM, Yamaguchi A, Anami Y, et al. Antibody-drug conjugates with dual payloads for combating breast tumor heterogeneity and drug resistance. Nat Commun. 2021;12(1):3528.',
      id: 'PMID:34112795',
    },
    {
      citation: 'Ackerman SE, Pearson CI, Gregorio JD, et al. Immune-stimulating antibody conjugates elicit robust myeloid activation and durable antitumor immunity. Nat Cancer. 2021;2(1):18-33.',
      id: 'PMID:35121890',
    },
    {
      citation: 'Fu C. Where does ISAC (immune-stimulating antibody conjugates) go from here? J Immunother Cancer. 2025;13(8):e012500.',
      id: 'PMID:40854819',
    },
    {
      citation: 'Issa GC, Aldoss I, DiPersio J, et al. The menin inhibitor revumenib in KMT2A-rearranged or NPM1-mutant leukaemia. Nature. 2023;615(7954):920-924.',
      id: 'PMID:36922593',
    },
    {
      citation: 'Issa GC, Aldoss I, Thirman MJ, et al. Menin Inhibition With Revumenib for KMT2A-Rearranged Relapsed or Refractory Acute Leukemia (AUGMENT-101). J Clin Oncol. 2025;43(1):75-84.',
      id: 'PMID:39121437',
    },
    {
      citation: 'Morschhauser F, Tilly H, Chaidos A, et al. Tazemetostat for patients with relapsed or refractory follicular lymphoma: an open-label, single-arm, multicentre, phase 2 trial. Lancet Oncol. 2020;21(11):1433-1442.',
      id: 'PMID:33035457',
    },
    {
      citation: 'Gounder M, Schöffski P, Jones RL, et al. Tazemetostat in advanced epithelioid sarcoma with loss of INI1/SMARCB1: an international, open-label, phase 2 basket study. Lancet Oncol. 2020;21(11):1423-1432.',
      id: 'PMID:33035459',
    },
    {
      citation: 'Burr ML, Sparbier CE, Chan KL, et al. An Evolutionarily Conserved Function of Polycomb Silences the MHC Class I Antigen Presentation Pathway and Enables Immune Evasion in Cancer. Cancer Cell. 2019;36(4):385-401.e8.',
      id: 'PMID:31564637',
    },
    {
      citation: 'Farnaby W, Koegl M, Roy MJ, et al. BAF complex vulnerabilities in cancer demonstrated via structure-based PROTAC design (SMARCA2/4). Nat Chem Biol. 2019;15(7):672-680.',
      id: 'PMID:31178587',
    },
    {
      citation: 'Sartor O, de Bono J, Chi KN, et al. Lutetium-177-PSMA-617 for Metastatic Castration-Resistant Prostate Cancer (VISION). N Engl J Med. 2021;385(12):1091-1103.',
      id: 'PMID:34161051',
    },
    {
      citation: 'Sathekge MM, Lawal IO, Bal C, et al. Actinium-225-PSMA radioligand therapy of metastatic castration-resistant prostate cancer (WARMTH Act): a multicentre, retrospective study. Lancet Oncol. 2024;25(2):175-183.',
      id: 'PMID:38218192',
    },
    {
      citation: 'Tagawa ST, Thomas C, Sartor AO, et al. Prostate-Specific Membrane Antigen-Targeting Alpha Emitter via Antibody Delivery for Metastatic Castration-Resistant Prostate Cancer: A Phase I Dose-Escalation Study of 225Ac-J591. J Clin Oncol. 2024;42(7):842-851.',
      id: 'PMID:37922438',
    },
    {
      citation: 'ENGAGER-PSMA-01: Phase 1 Study of JANX007 (PSMA-TRACTr) in Metastatic Castration-Resistant Prostate Cancer.',
      id: 'NCT05519449',
    },
    {
      citation: 'Phase 1 Trial of JANX013 (PSMA × CD28) and JANX007 Combination in Metastatic Castration-Resistant Prostate Cancer.',
      id: 'NCT07813637',
    },
    {
      citation: 'Phase 1 Study of JANX008 (EGFR-TRACTr) in Advanced or Metastatic Solid Tumor Malignancies (halted April 2026).',
      id: 'NCT05783622',
    },
    {
      citation: 'EVEREST-1: Safety and Efficacy of A2B530 (CEA Tmod Logic-Gated CAR-T) in Solid Tumors With HLA-A*02 Loss of Heterozygosity.',
      id: 'NCT05736731',
    },
    {
      citation: 'EVEREST-2: Mesothelin-Targeting Tmod Logic-Gated CAR-T (A2B694) in Solid Tumors With HLA-A*02 Loss of Heterozygosity.',
      id: 'NCT06051695',
    },
    {
      citation: 'PRISM-MEL-301: Phase 3 Study of Brenetafusp (IMC-F106C) Regimen Versus Nivolumab Regimens in Untreated Advanced Melanoma.',
      id: 'NCT06112314',
    },
    {
      citation: 'V940-001 (INTerpath-001): Phase 3 Study of Intismeran Autogene (mRNA-4157 / V940) Plus Pembrolizumab in High-Risk Resected Melanoma.',
      id: 'NCT05933577',
    },
    {
      citation: 'First-in-Human Phase 1 Study of KH815 (TROP2 Dual-Payload ADC) in Advanced Solid Tumors.',
      id: 'NCT06885645',
    },
    {
      citation: 'Phase 1/2 Study of BDC-1001 (HER2 TLR7/8 ISAC) Alone and With Nivolumab in Advanced HER2-Expressing Solid Tumors (terminated).',
      id: 'NCT04278144',
    },
    {
      citation: 'Phase 1 Study of PRT3789 (SMARCA2 Degrader) in Advanced or Metastatic Solid Tumors With SMARCA4 Mutation.',
      id: 'NCT05639751',
    },
    {
      citation: 'Phase 1/2 Study of Fractionated and Multiple-Dose 225Ac-J591 for Progressive Metastatic Castration-Resistant Prostate Cancer.',
      id: 'NCT04506567',
    },
  ],
};
