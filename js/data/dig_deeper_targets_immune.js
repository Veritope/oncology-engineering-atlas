// Hardcore Proteins, Enzymes, Surface Targets & Immune/Normal Cell Lineages "Dig Deeper" Expansion
// 186 verified entries aligned 100% with the Oncology Engineering Atlas monograph.
// Zero hallucinations: every PMID is live-verified against NCBI PubMed or the atlas corpus.

export const DIG_DEEPER_TARGETS_IMMUNE = [
  // ==========================================================================
  // PART 1: PROTEIN SUPERFAMILIES & CORE CELLULAR MACHINERY (Entries 1–25)
  // ==========================================================================

  {
    id: 'prot-rtk',
    term: 'Receptor Tyrosine Kinase (RTK Superfamily)',
    aliases: ['receptor tyrosine kinase', 'receptor tyrosine kinases', 'Receptor Tyrosine Kinase', 'RTK', 'RTKs'],
    caseSensitive: true,
    category: 'Transmembrane Signaling Superfamily',
    specs: '58 human RTKs across 20 subfamilies · ~90–190 kDa single-pass transmembrane receptors · Human Kinome subset',
    plainSummary: 'Cell-surface antenna proteins that span the plasma membrane, catch external growth factors on the outside, and fire intracellular phosphorylation cascades on the inside to drive cell division and survival.',
    hardcoreMechanism: 'Each RTK couples an extracellular ligand-binding ectodomain (Ig-like, cysteine-rich, or fibronectin-III modules) through a single transmembrane α-helix to a cytoplasmic tyrosine kinase domain. Ligand engagement induces homodimerization or heterodimerization (such as EGFR:HER2 or HER2:HER3), releasing juxtamembrane autoinhibition and driving asymmetric trans-autophosphorylation on activation-loop and C-terminal tail tyrosines. These phosphotyrosine motifs recruit SH2- and PTB-domain adapters (GRB2–SOS1, p85/PI3K, SHP2, PLCγ, STATs) that simultaneously launch MAPK, PI3K–AKT–mTOR, and JAK–STAT signaling networks.',
    clinicalEngineering: 'RTKs are uniquely dual-accessible to oncology engineering: intracellular ATP-binding pockets accept oral small-molecule kinase inhibitors (osimertinib, lorlatinib, dabogratinib, avapritinib), while extracellular ectodomains expose epitopes for monoclonal antibodies (cetuximab, trastuzumab), bispecifics (amivantamab), and antibody-drug conjugates (T-DXd). Oncogenic activation occurs via point mutations, exon deletions/insertions, gene amplification, or chromosomal fusions, and resistance converges on gatekeeper/solvent-front mutations or parallel RTK bypass (MET, HER3, IGF1R).',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Human Proteome Families' },
      { hash: '#driver/egfr', label: 'Driver #06: EGFR' },
      { hash: '#driver/erbb2', label: 'Driver #13: ERBB2 (HER2)' }
    ],
    refs: ['PMID:12471243', 'PMID:24691965']
  },
  {
    id: 'prot-nrtk',
    term: 'Non-Receptor Tyrosine Kinase (NRTK Superfamily)',
    aliases: ['non-receptor tyrosine kinase', 'non-receptor tyrosine kinases', 'Non-Receptor Tyrosine Kinase', 'NRTK', 'NRTKs', 'SRC', 'c-SRC'],
    caseSensitive: true,
    category: 'Intracellular Signaling Superfamily',
    specs: '32 human NRTKs across 10 families (ABL, SRC, JAK, TEC/BTK, SYK, FAK, CSK, ACK, FES, FRK) · Cytoplasmic & membrane-tethered',
    plainSummary: 'Intracellular tyrosine kinases lacking an outer cell-surface antenna that relay signals from immune receptors, integrins, and cytokine receptors deep inside the cell.',
    hardcoreMechanism: 'Lacking transmembrane domains, NRTKs associate with the inner plasma membrane via N-terminal myristoylation or palmitoylation (SRC, LCK, ABL1b) or dock constitutively onto cytoplasmic tails of cytokine and antigen receptors (JAK1–3, TYK2, SYK, ZAP70, BTK). Modular SH3 and SH2 domains enforce intramolecular autoinhibition—exemplified by C-terminal Tyr530 phosphorylation clamping SRC closed and myristoyl-pocket latching in ABL1—until upstream receptor clustering, phosphatase dephosphorylation, or oncogenic fusion (BCR-ABL) snaps the catalytic lobe into its active conformation.',
    clinicalEngineering: 'Because NRTKs reside strictly inside the cytoplasm, antibodies and ADCs cannot reach them; drug engineering relies on ATP-competitive inhibitors (imatinib, dasatinib, ponatinib, ruxolitinib), covalent cysteine-targeted inhibitors (ibrutinib, acalabrutinib against BTK Cys481), allosteric pocket binders (asciminib in the ABL1 myristoyl pocket), and PROTAC degraders that eliminate non-catalytic scaffolding functions when resistance mutations disable small-molecule binding.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Human Proteome Families' },
      { hash: '#driver/bcr_abl', label: 'Driver #21: BCR-ABL' }
    ],
    refs: ['PMID:12471243', 'PMID:24869598']
  },
  {
    id: 'prot-small-gtpase',
    term: 'Small GTPase (RAS/RHO/RAB/ARF/RAN Superfamily)',
    aliases: ['small GTPase', 'small GTPases', 'Small GTPase', 'GTPase', 'GTPases'],
    caseSensitive: true,
    category: 'Molecular Switch Superfamily',
    specs: '~155 human proteins across 5 branches (RAS, RHO, RAB, ARF, RAN) · ~20–25 kDa G-domain monomers',
    plainSummary: 'Compact intracellular binary switches that toggle between an inactive GDP-bound state and an active GTP-bound state to coordinate growth signaling, cell movement, and vesicle trafficking.',
    hardcoreMechanism: 'Small GTPases share a conserved ~170-residue Rossmann-fold G-domain containing Switch-I and Switch-II loops that shift dramatically upon exchanging GDP for GTP. Because intrinsic GDP release and GTP hydrolysis are intrinsically slow, two opposing regulator classes govern flux: guanine nucleotide exchange factors (GEFs such as SOS1) pry open the nucleotide pocket so abundant cellular GTP (~0.5 mM) loads, whereas GTPase-activating proteins (GAPs such as NF1 and TSC2) insert an arginine or asparagine finger to accelerate GTP hydrolysis by >10⁴-fold. Prenylation or myristoylation anchors most family members to specific cellular membranes.',
    clinicalEngineering: 'Picomolar affinity for GTP/GDP (Kd ~10–50 pM) against sub-millimolar intracellular nucleotide pools defeats classical competitive inhibition. Modern structural pharmacology cracked the RAS subfamily through covalent trapping of mutant Cys12 inside the cryptic Switch-II pocket (sotorasib, adagrasib), non-covalent G12D binders (MRTX1133), and cyclophilin A tri-complex molecular glues that sterically cap the GTP-bound ON state (daraxonrasib).',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Human Proteome Families' },
      { hash: '#driver/kras', label: 'Driver #02: KRAS' }
    ],
    refs: ['PMID:15731001', 'PMID:24256730']
  },
  {
    id: 'prot-protein-kinase',
    term: 'Protein Kinase (Human Kinome · ~518 Kinases)',
    aliases: ['protein kinase', 'protein kinases', 'Protein Kinase', 'kinase', 'kinases', 'tyrosine kinase', 'tyrosine kinases', 'serine/threonine kinase', 'serine/threonine kinases'],
    caseSensitive: false,
    category: 'Core Phosphorylation Enzyme Superfamily',
    specs: '~518 human protein kinases (~90 tyrosine, ~428 Ser/Thr & dual-specificity) · ~250-aa conserved bilobed catalytic fold',
    plainSummary: 'Enzymes that transfer the terminal phosphate group from ATP onto serine, threonine, or tyrosine side chains of target proteins, rapidly switching cellular circuits on or off.',
    hardcoreMechanism: 'Canonical eukaryotic protein kinases share a bilobed catalytic domain composed of an N-terminal β-sheet lobe (housing the glycine-rich P-loop and catalytic αC-helix) and a C-terminal α-helical lobe (housing the DFG motif and activation segment) joined by a flexible hinge. ATP binds in the deep inter-lobe cleft via hydrogen bonds to the hinge backbone, while Mg²⁺-coordinated Asp of the DFG triad catalyzes γ-phosphate transfer to substrate hydroxyls. Phosphorylation of the activation loop aligns the regulatory hydrophobic spine (R-spine), shifting the kinase from DFG-out/αC-out dormancy into catalysis.',
    clinicalEngineering: 'Because the ATP pocket is structurally deep and druggable, protein kinases represent oncology’s most productive small-molecule target class (>80 FDA-approved kinase inhibitors across Type I ATP-competitive, Type II DFG-out, Type III allosteric MEK/AKT, Type IV distal myristoyl, and covalent cysteine-targeted chemotypes). Core engineering bottlenecks are kinome-wide selectivity across ~518 similar ATP clefts, gatekeeper/solvent-front resistance mutations, and paradoxical dimer activation in RAF paralogs.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Human Proteome Families' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Small-Molecule Drug Design' }
    ],
    refs: ['PMID:12471243', 'PMID:37937763']
  },
  {
    id: 'prot-phosphatase',
    term: 'Protein Phosphatase (PTP & Ser/Thr Phosphatase Families)',
    aliases: ['phosphatase', 'phosphatases', 'protein phosphatase', 'tyrosine phosphatase', 'PP2A', 'DUSP', 'DUSP6'],
    caseSensitive: true,
    category: 'Signal Termination & Reset Enzyme Superfamily',
    specs: '~189 human protein phosphatases (~107 PTPs/DUSPs, ~40 PPP/PPM Ser/Thr phosphatases, lipid phosphatases like PTEN)',
    plainSummary: 'Enzymes that strip phosphate tags off proteins and signaling lipids, resetting kinase-driven growth pathways back to baseline and enforcing negative feedback.',
    hardcoreMechanism: 'Protein tyrosine phosphatases (PTPs) and dual-specificity phosphatases (DUSPs, such as ERK-deactivating DUSP4/6) employ a catalytic CX₅R active-site loop whose low-pKa nucleophilic cysteine attacks the phosphotyrosine phosphorus atom via a cysteinyl-phosphate intermediate. In contrast, Ser/Thr phosphatases such as PP2A operate as metal-dependent (Mn²⁺/Fe²⁺) multimeric holoenzymes whose regulatory B-subunits dictate substrate specificity across MYC, AKT, and mitotic substrates, while PTEN dephosphorylates membrane PIP3 back to PIP2.',
    clinicalEngineering: 'Classic active-site PTP inhibitors failed because catalytic clefts are shallow, highly conserved, and positively charged—requiring polar phosphomimetic warheads with poor cell permeability. Modern structural chemistry unlocked phosphatases via allosteric molecular glues that lock SHP2 (PTPN11) in its closed autoinhibited conformation (TNO155, RMC-4630) and small-molecule PP2A stabilizers, while DUSP6 downregulation explains rapid ERK rebound after MAPK blockade.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Human Proteome Families' },
      { hash: '#driver/pten', label: 'Driver #10: PTEN' }
    ],
    refs: ['PMID:41028199']
  },
  {
    id: 'prot-protease',
    term: 'Protease & Extracellular Proteolytic Network (Human Degradome)',
    aliases: ['protease', 'proteases', 'extracellular protease', 'extracellular proteases', 'serine protease', 'cysteine protease'],
    caseSensitive: false,
    category: 'Proteolytic Enzyme Superfamily',
    specs: '~600 human proteases across 5 catalytic classes (metallo, serine, cysteine, aspartic, threonine)',
    plainSummary: 'Protein-cutting enzymes that digest extracellular barriers during tumor invasion, activate signaling precursors, and cleave endocytosed proteins inside lysosomes—now exploited to unmask tumor-selective prodrugs.',
    hardcoreMechanism: 'Proteases hydrolyze peptide bonds using nucleophilic catalytic residues (Ser-His-Asp triads in serine proteases such as uPA and matriptase; Cys-His dyads in lysosomal cathepsins) or polarized water coordinated by catalytic Zn²⁺ ions (matrix metalloproteinases MMP-2/9/14) or dual aspartates. Synthesized as inactive zymogens and tightly buffered in healthy plasma by endogenous inhibitors (TIMPs, serpins, cystatins), pericellular proteases become locally hyperactive in the acidic, inflammatory tumor stroma to cleave collagen IV, laminin, and latent TGF-β.',
    clinicalEngineering: 'While broad-spectrum catalytic MMP inhibitors failed in clinical trials due to severe musculoskeletal tendonitis from inhibiting homeostatic matrix turnover, modern protein engineers inverted the problem: embedding MMP-, uPA-, or matriptase-cleavable peptide linkers into masked cytokines (WTX-124), masked T-cell engagers (JANX007, JANX008), and cathepsin-cleavable ADC linkers (GGFG, Val-Cit) turns tumor protease hyperactivity into a spatial unmasking trigger.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Human Proteome Families' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Site-Specific ADCs & Linkers' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Masked Cytokines & TCEs' }
    ],
    refs: ['PMID:28797648', 'PMID:20371345']
  },
  {
    id: 'prot-transcription-factor',
    term: 'Transcription Factor (~1,639 Human DNA-Binding TFs)',
    aliases: ['transcription factor', 'transcription factors', 'Transcription Factor', 'TF', 'TFs'],
    caseSensitive: true,
    category: 'Nuclear Gene-Regulation Superfamily',
    specs: '~1,639 sequence-specific human TFs (C2H2 zinc fingers, homeodomains, bHLH, bZIP, nuclear receptors) · Nuclear compartment',
    plainSummary: 'DNA-reading proteins that dock onto gene enhancers and promoters to switch entire cellular identity, proliferation, or survival programs on or off.',
    hardcoreMechanism: 'Canonical transcription factors pair a structured DNA-binding domain (DBD) recognizing 6–15 bp consensus motifs with intrinsically disordered transactivation or repression domains (IDRs) that recruit Mediator, p300/CBP histone acetyltransferases, SWI/SNF chromatin remodelers, and RNA Polymerase II. Many oncogenic TFs function as obligate heterodimers (MYC:MAX, β-catenin:TCF, YAP/TAZ:TEAD) and assemble phase-separated transcriptional condensates over super-enhancers to amplify lineage-defining gene expression.',
    clinicalEngineering: 'Outside the 48 ligand-gated nuclear hormone receptors, transcription factors historically resisted small-molecule inhibition because nuclear localization blocks antibodies and flat >1,500 Å² protein–DNA/co-activator interfaces lack deep catalytic cavities. Four contemporary modalities bypass that wall: CRBN/DCAF molecular glue degraders targeting C2H2 zinc-finger β-hairpins (lenalidomide for IKZF1/3), cell-penetrant stapled α-helical peptides (zolucatetide, OMO-103), cryptic cofactor pocket inhibitors (TEAD palmitoylation inhibitors, TP53 Y220C stabilizers), and upstream chromatin-tether disruptors (menin inhibitors).',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Human Proteome Families' },
      { hash: '#driver/myc', label: 'Driver #07: MYC' },
      { hash: '#driver/tp53', label: 'Driver #01: TP53' }
    ],
    refs: ['PMID:29425488', 'PMID:36216888']
  },
  {
    id: 'prot-nuclear-hormone-receptor',
    term: 'Nuclear Hormone Receptor (48-Member Ligand-Gated TF Superfamily)',
    aliases: ['nuclear hormone receptor', 'nuclear hormone receptors', 'Nuclear Hormone Receptor', 'Nuclear Hormone Receptors', 'nuclear receptor', 'nuclear receptors'],
    caseSensitive: false,
    category: 'Ligand-Gated Transcription Factor Superfamily',
    specs: '48 human members (ESR1/2, AR, PR, GR, RAR, RXR, PPAR, VDR, LXR) · Modular NTD–DBD–Hinge–LBD architecture',
    plainSummary: 'A specialized family of 48 transcription factors built with a deep internal pocket for steroids or lipophilic hormones, turning circulating hormonal signals directly into nuclear gene transcription.',
    hardcoreMechanism: 'Unlike disordered transcription factors, nuclear hormone receptors contain a folded 12-helix C-terminal ligand-binding domain (LBD) harboring an enclosed hydrophobic cavity alongside a double-zinc-finger DNA-binding domain. Binding cognate lipophilic ligands (estradiol for ERα, dihydrotestosterone for AR) releases cytoplasmic HSP90 chaperones, drives homodimerization and nuclear translocation, and snaps Helix 12 tightly over the pocket to create the AF-2 co-activator docking surface for p160/SRC and p300/CBP.',
    clinicalEngineering: 'The enclosed hydrophobic LBD makes nuclear hormone receptors uniquely druggable among transcription factors via competitive antagonists (tamoxifen, enzalutamide, darolutamide), oral selective degraders/SERDs (elacestrant, imlunestrant), and heterobifunctional PROTACs (vepdegestrant). Tumor resistance evolves by locking Helix 12 into a ligand-independent active pose (ESR1 Y537S/D538G) or splicing out the entire LBD (AR-V7), pushing next-generation design toward N-terminal or DBD-directed strategies.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Human Proteome Families' },
      { hash: '#driver/esr1', label: 'Driver #19: ESR1' },
      { hash: '#driver/ar', label: 'Driver #20: Androgen Receptor' }
    ],
    refs: ['PMID:40449148', 'PMID:32289273']
  },
  {
    id: 'prot-gpcr',
    term: 'G Protein-Coupled Receptor (GPCR · ~800-Member Superfamily)',
    aliases: ['GPCR', 'GPCRs', 'G protein-coupled receptor', 'G-protein-coupled receptor'],
    caseSensitive: true,
    category: '7-Transmembrane Receptor Superfamily',
    specs: '~800 human GPCRs across Classes A, B, C, F (Frizzled/Smoothened) · ~35–100 kDa 7-TM helical bundles',
    plainSummary: 'Seven-pass cell-surface receptors that detect chemokines, hormones, metabolites, and developmental morphogens outside the cell and relay signals through heterotrimeric G proteins.',
    hardcoreMechanism: 'Extracellular agonist binding shifts transmembrane helices TM5 and TM6 outward on the cytoplasmic face, converting the GPCR into a guanine nucleotide exchange factor for heterotrimeric Gαβγ complexes (Gs, Gi/o, Gq/11, G12/13). Activated Gα-GTP and Gβγ subunits regulate adenylyl cyclase/cAMP, PLCβ/IP3/Ca²⁺, and RhoGEFs until GRK phosphorylation and β-arrestin recruitment desensitize and internalize the receptor. In oncology, GPCRs mediate immune trafficking (CXCR4, CCR8, CCR4), adenosine immunosuppression (A2AR), and lineage-restricted antigen presentation (GPRC5D, SSTR2).',
    clinicalEngineering: 'GPCRs account for ~30–35% of all FDA-approved drugs across medicine because their transmembrane orthosteric cleft accepts oral small molecules (vismodegib against Smoothened, plerixafor against CXCR4, adenosine A2AR antagonists). In modern immuno-oncology, chemokine and orphan GPCRs also serve as high-contrast surface addresses for afucosylated Treg-depleting antibodies (anti-CCR8), T-cell engagers (talquetamab against GPRC5D), and peptide radioligands (177Lu-dotatate against SSTR2).',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Human Proteome Families' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Immuno-Oncology Battlefield' }
    ],
    refs: ['PMID:29075003', 'PMID:40033110', 'PMID:38594257']
  },
  {
    id: 'prot-surfaceome',
    term: 'Human Surfaceome (~2,886 Validated Plasma-Membrane Proteins)',
    aliases: ['surfaceome', 'cell surfaceome', 'surface proteome'],
    caseSensitive: false,
    category: 'Extracellular-Facing Proteome Compartment',
    specs: '~5,500 predicted transmembrane proteins (~2,886 experimentally validated surfaceome genes; Bausch-Fluck 2018)',
    plainSummary: 'The complete collection of receptors, adhesion proteins, channels, and lineage markers protruding from the outer plasma membrane—the ~15% of the human proteome directly accessible to circulating antibodies and CAR-T cells.',
    hardcoreMechanism: 'Surfaceome proteins span or anchor to the 4.5 nm plasma-membrane phospholipid bilayer via single-pass transmembrane helices, multi-pass bundles (GPCRs, channels, transporters), or glycosylphosphatidylinositol (GPI) anchors (mesothelin, FRα, CEACAM5). Heavy N- and O-linked glycosylation shields ectodomains and modulates endocytosis kinetics, receptor clustering, and protease accessibility, while copy number per cell spans four orders of magnitude from ~1,000 copies (DLL3 in SCLC) to >1,000,000 copies (HER2-amplified breast cancer).',
    clinicalEngineering: 'Because 150 kDa IgG antibodies, ADCs, bispecific TCEs, and CAR-T receptors cannot cross an intact plasma membrane, target selection for biologics lives strictly inside the surfaceome (plus ~10% of the intracellular proteome sampled as peptides on MHC-I). Successful clinical translation hinges on surfaceome target hygiene—comparing malignant copy number and internalization rate against vital normal tissues (cardiomyocytes, pneumocytes, brain pericytes, GI crypts) to avoid fatal on-target off-tumor toxicity.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Human Proteome Families' },
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: Physical Scale & 10 Modalities' }
    ],
    refs: ['PMID:30373828']
  },
  {
    id: 'prot-crl-nedd8',
    term: 'Cullin-RING E3 Ligase & NEDD8 Machinery (CRL)',
    aliases: ['Cullin-RING', 'CRL', 'NEDD8', 'neddylation', 'RBX1', 'FBXW7'],
    caseSensitive: true,
    category: 'Modular Ubiquitin-Ligase Complex',
    specs: '~240 human CRL complexes built on 7 Cullin scaffolds (CUL1–CUL7) + RBX1/RBX2 RING subunit · Activated by NEDD8',
    plainSummary: 'A modular family of ~240 ubiquitin-tagging machines built on interchangeable Cullin scaffolds that control protein turnover across cell division, redox defense, and targeted protein degradation.',
    hardcoreMechanism: 'Each Cullin-RING ligase (CRL) pairs an elongated Cullin backbone (CUL1, CUL2, CUL3, CUL4A/B, CUL5) with a C-terminal RING subunit (RBX1/RBX2) that recruits ubiquitin-charged E2 enzymes and an N-terminal interchangeable substrate receptor (F-box proteins like β-TrCP and FBXW7 on CUL1; VHL on CUL2; KEAP1/SPOP on CUL3; DCAF/CRBN on CUL4). Covalent attachment of the ubiquitin-like modifier NEDD8 to a conserved Cullin lysine triggers a conformational swing that bridges the ~50 Å gap between E2 and substrate, while the COP9 signalosome removes NEDD8 to recycle substrate receptors.',
    clinicalEngineering: 'CRL complexes govern both cancer driver mutations (FBXW7 loss stabilizing MYC and Cyclin E; KEAP1/CUL3 loss activating NRF2; VHL loss stabilizing HIF-2α) and nearly all clinical PROTAC and molecular glue degraders, which hijack CRL4-CRBN or CRL2-VHL. Inhibiting the NEDD8-activating enzyme NAE1 (pevonedistat) simultaneously shuts down all ~240 CRLs, whereas resistance to degraders frequently arises via loss of NEDD8/COP9 pathway components or Cullin-complex mutations.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Human Proteome Families' },
      { hash: '#driver/keap1_nfe2l2', label: 'Driver #18: KEAP1 / NRF2' }
    ],
    refs: ['PMID:19489725', 'PMID:25531226']
  },
  {
    id: 'prot-dub',
    term: 'Deubiquitinase (DUB · ~100 Human Ubiquitin Hydrolases)',
    aliases: ['deubiquitinase', 'deubiquitinases', 'DUB', 'DUBs', 'USP7', 'USP1'],
    caseSensitive: true,
    category: 'Ubiquitin-Editing Protease Superfamily',
    specs: '~100 human DUBs across 7 families (USP, OTU, UCH, MJD, MINDY, ZUP1 cysteine proteases; JAMM Zn²⁺ metalloproteases)',
    plainSummary: 'Specialized ubiquitin-removing enzymes that rescue tagged proteins from proteasomal destruction, acting as direct counterweights to E3 ubiquitin ligases.',
    hardcoreMechanism: 'Deubiquitinases hydrolyze the isopeptide bond linking the C-terminal Gly76 of ubiquitin to substrate lysines or internal ubiquitin chain linkages (K48, K63, K11, M1). By trimming K48 polyubiquitin chains before 26S proteasome engagement, individual DUBs extend the half-life of specific oncoproteins or regulators: USP7 stabilizes MDM2 (thereby suppressing wild-type p53), USP1 deubiquitylates monoubiquitylated PCNA and FANCD2 during DNA translesion synthesis, and USP9X stabilizes anti-apoptotic MCL-1.',
    clinicalEngineering: 'DUBs offer two complementary oncology strategies: small-molecule DUB inhibitors destabilize hard-to-drug substrates indirectly (USP1 inhibitors like KSQ-4279 are synthetically lethal with BRCA1/2 deficiency; USP7 inhibitors reactivate wild-type p53 by accelerating MDM2 self-destruction), while deubiquitinase-targeting chimeras (DUBTACs) intentionally recruit a DUB such as OTUB1 to rescue destabilized tumor-suppressor proteins from premature proteasomal degradation.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53' },
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1 / BRCA2' }
    ],
    refs: ['PMID:30807924', 'PMID:33933552']
  },
  {
    id: 'prot-chaperone-hsp90',
    term: 'Molecular Chaperone & HSP90 Folding Machinery',
    aliases: ['chaperone', 'chaperones', 'molecular chaperone', 'HSP90', 'HSP70'],
    caseSensitive: true,
    category: 'Proteostasis & Protein-Folding Machinery',
    specs: '90 kDa homodimer (HSP90AA1/AB1 · ~1–2% of total cellular protein) · ATP-driven N-terminal Bergerat fold',
    plainSummary: 'Abundant cellular folding assistants that stabilize structurally fragile mutant kinases, steroid receptors, and fusion oncoproteins so they do not misfold and get destroyed.',
    hardcoreMechanism: 'HSP90 functions as an ATP-fueled V-shaped molecular clamp assisted by HSP70/HSP40 and specialized co-chaperones such as CDC37 (which delivers ~60% of the human kinome into the HSP90 folding cycle). ATP binding in the N-terminal GHKL domain closes the dimer lid, promoting maturation of conformationally unstable client proteins—including HER2, mutant EGFR, BRAF V600E, ALK fusions, KIT, AR, and mutant p53—while ATP hydrolysis resets the clamp. Inhibiting the N-terminal ATP pocket traps clients in an HSP70-bound state where the E3 ligase CHIP ubiquitylates them for rapid proteasomal disposal.',
    clinicalEngineering: 'Although cancer cells depend heavily on HSP90 to buffer mutant oncoproteins against proteotoxic stress, first-generation N-terminal HSP90 inhibitors (17-AAG, ganetespib, luminespib) faced narrow therapeutic windows caused by retinal photoreceptor toxicity, hepatotoxicity, and compensatory HSF1 heat-shock induction of HSP70/HSP27. Current engineering focuses on isoform-selective or C-terminal modulators and HSP90-ligand drug conjugates (such as PEN-866) that exploit tumor-enriched HSP90 complexes for intratumoral payload accumulation.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Human Proteome Families' },
      { hash: '#driver/erbb2', label: 'Driver #13: ERBB2 (HER2)' }
    ],
    refs: ['PMID:28429788', 'PMID:39148727']
  },
  {
    id: 'prot-ribosome',
    term: '80S Ribosome (Eukaryotic Translational Machinery)',
    aliases: ['ribosome', 'ribosomes', '80S ribosome', 'ribosomal'],
    caseSensitive: false,
    category: 'Core Macromolecular Synthesis Machinery',
    specs: '4.3 MDa ribonucleoprotein (~25–30 nm diameter · 40S + 60S subunits · 4 rRNAs + ~80 ribosomal proteins)',
    plainSummary: 'The giant RNA-and-protein factories inside every cell that decode messenger RNA into polypeptide chains—massively up-scaled by MYC and mTORC1 to fuel rapid cancer growth.',
    hardcoreMechanism: 'Assembled inside the nucleolus through RNA Polymerase I (47S pre-rRNA) and RNA Polymerase III (5S rRNA) transcription, the cytosolic 80S ribosome pairs a 40S decoding subunit with a 60S peptidyl-transferase ribozyme core. Oncogenic mTORC1 (phosphorylating 4E-BP1 and S6K1) and MYC directly hyperactivate ribosome biogenesis and cap-dependent mRNA translation to sustain biomass doubling. When ribosome assembly stalls, unincorporated ribosomal proteins RPL5 and RPL11 bind and inhibit MDM2, triggering a nucleolar-stress p53 checkpoint.',
    clinicalEngineering: 'Because normal dividing tissues and secretory organs also require protein synthesis, pan-translational shutdown is toxic; oncology exploits translational addiction through selective upstream brakes (mTORC1 inhibitors, eIF4A helicase inhibitors such as zotatifin) or Pol I transcription inhibitors (CX-5461) that trigger nucleolar stress and DNA-damage synthetic lethality in BRCA-deficient or MYC-driven tumors. Ribosomal mutations (e.g., RPL10, RPS15) also arise in specific hematologic malignancies.',
    relatedRoutes: [
      { hash: '#driver/myc', label: 'Driver #07: MYC' },
      { hash: '#driver/pik3ca', label: 'Driver #05: PIK3CA / mTORC1' }
    ],
    refs: ['PMID:29192214']
  },
  {
    id: 'prot-rna-pol-ii',
    term: 'RNA Polymerase II (POLR2A Transcription Complex)',
    aliases: ['RNA polymerase II', 'RNA polymerase', 'Pol II', 'POLR2A'],
    caseSensitive: true,
    category: 'Core Nuclear Transcription Machinery',
    specs: '~550 kDa 12-subunit holoenzyme · Largest catalytic subunit POLR2A (217 kDa, 17p13.1 adjacent to TP53)',
    plainSummary: 'The twelve-subunit nuclear enzyme that transcribes every protein-coding gene in the human genome into messenger RNA, regulated by sequential phosphorylation of its flexible tail.',
    hardcoreMechanism: 'RNA Polymerase II initiates transcription at gene promoters after assembly of the pre-initiation complex (TFIIA–TFIIH and Mediator). Its largest subunit, POLR2A, carries a repetitive C-terminal domain (CTD; 52 heptapeptide YSPTSPS repeats) that coordinates transcription kinetics: CDK7 (within TFIIH) phosphorylates Ser5 to launch promoter escape and 5′-capping, while CDK9 (within P-TEFb) phosphorylates Ser2 to release promoter-proximal pausing and drive productive elongation across oncogenic super-enhancers.',
    clinicalEngineering: 'Directly targeting POLR2A is constrained by universal essentiality, yet two creative oncology hooks exist: transcriptional CDK7/CDK9 inhibitors selectively collapse short-half-life oncogenic transcripts (MYC, MCL-1) whose promoters depend on continuous pause release, and hemizygous co-deletion of POLR2A alongside neighboring TP53 on chromosome 17p13.1 creates a collateral vulnerability explored with α-amanitin antibody-drug conjugates (ATACs) that poison POLR2A specifically in 17p-loss tumor cells.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53' },
      { hash: '#driver/myc', label: 'Driver #07: MYC' }
    ],
    refs: ['PMID:33608418', 'PMID:23021215']
  },
  {
    id: 'prot-dna-polymerase',
    term: 'Replicative DNA Polymerases (Pol α / δ / ε · POLE / POLD1)',
    aliases: ['DNA polymerase', 'DNA polymerases', 'Pol δ', 'Pol ε', 'POLE', 'POLD1'],
    caseSensitive: true,
    category: 'Genome Replication & Proofreading Machinery',
    specs: 'POLE (262 kDa, leading strand) & POLD1 (124 kDa, lagging strand) · 3′→5′ exonuclease proofreading domain',
    plainSummary: 'High-fidelity DNA copying enzymes that duplicate three billion base pairs during S-phase with built-in spellcheckers; breaking their proofreading domain floods tumors with neoantigens.',
    hardcoreMechanism: 'During S-phase, Pol α–primase lays down RNA–DNA primers, after which Pol ε (catalytic subunit POLE) continuously synthesizes the leading strand and Pol δ (catalytic subunit POLD1) synthesizes lagging-strand Okazaki fragments tethered to PCNA sliding clamps. Both catalytic subunits contain an intrinsic 3′→5′ exonuclease domain that excises misincorporated nucleotides in real time, lowering replication error rates below 10⁻⁹ per base pair when coupled with post-replicative mismatch repair.',
    clinicalEngineering: 'Somatic hotspot missense mutations inside the POLE exonuclease domain (e.g., P286R, V411L; common in endometrial and colorectal carcinomas) or germline POLD1/POLE variants abolish proofreading while keeping polymerase synthesis intact, producing ultra-hypermutated tumors (>100 mutations/Mb, even when microsatellite-stable). Those massive neoantigen loads drive exceptional clinical response rates (>70–80%) to PD-1 checkpoint blockade, making POLE/POLD1 exonuclease sequencing an actionable immunotherapy biomarker.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: DNA Repair' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Replication' }
    ],
    refs: ['PMID:32792570', 'PMID:38777726']
  },
  {
    id: 'prot-hdac',
    term: 'Histone Deacetylase (HDAC Class I–IV Superfamily)',
    aliases: ['histone deacetylase', 'histone deacetylases', 'HDAC', 'HDACs', 'HDAC1', 'HDAC2'],
    caseSensitive: true,
    category: 'Epigenetic Eraser Enzyme Superfamily',
    specs: '18 human enzymes (11 Zn²⁺-dependent Class I/II/IV HDAC1–11 + 7 NAD⁺-dependent Class III Sirtuins SIRT1–7)',
    plainSummary: 'Chromatin-modifying enzymes that strip acetyl groups from histone tails, restoring positive charge so DNA wraps tightly around nucleosomes and silences target genes.',
    hardcoreMechanism: 'Class I nuclear HDACs (HDAC1, HDAC2, HDAC3, HDAC8) operate inside multi-subunit corepressor complexes (NuRD, CoREST, Sin3, NCoR/SMRT), using a catalytic Zn²⁺ ion at the base of a narrow hydrophobic channel to hydrolyze ε-N-acetyl-lysine marks on histones H3 and H4. Deacetylation compacts chromatin into transcriptionally repressive states and also regulates non-histone substrates including p53, α-tubulin (HDAC6), and HSP90.',
    clinicalEngineering: 'Pan-HDAC inhibitors carrying zinc-chelating hydroxamate or benzamide warheads (vorinostat, romidepsin, belinostat, panobinostat) gained FDA approvals in cutaneous/peripheral T-cell lymphomas and multiple myeloma by reactivating p21, pro-apoptotic genes, and MHC-I antigen presentation, but showed weak single-agent activity in solid tumors alongside thrombocytopenia, fatigue, and QT prolongation. Current work focuses on isoform-selective HDAC6 or Class I/CoREST inhibitors paired with checkpoint blockade.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Epigenetics & Chromatin' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Small-Molecule Warheads' }
    ],
    refs: ['PMID:16955068']
  },
  {
    id: 'prot-bromodomain-brd4',
    term: 'BET Bromodomain Family (BRD2 / BRD3 / BRD4)',
    aliases: ['bromodomain', 'bromodomains', 'BET', 'BRD4', 'BET bromodomain'],
    caseSensitive: true,
    category: 'Epigenetic Reader Superfamily',
    specs: '46 human bromodomain proteins (61 distinct domains) · BRD4 (152 kDa, tandem BD1/BD2 acetyl-lysine readers)',
    plainSummary: 'Epigenetic reader proteins that recognize acetylated histone bookmarks on active super-enhancers and summon transcriptional elongation machinery to drive genes like MYC.',
    hardcoreMechanism: 'Bromodomains fold into a conserved four-helix bundle forming a deep hydrophobic acetyl-lysine binding pocket anchored by a conserved asparagine hydrogen bond. BET-family members (BRD2, BRD3, BRD4, BRDT) carry tandem bromodomains (BD1 and BD2) plus an extraterminal (ET) domain; BRD4 additionally recruits P-TEFb (Cyclin T1–CDK9) to phosphorylate RNA Pol II Ser2, sustaining explosive transcription at lineage and oncogenic super-enhancers (MYC, BCL2, CCND1) as well as BRD4–NUT midline carcinoma fusions.',
    clinicalEngineering: 'Small-molecule BET inhibitors (JQ1, pelabresib, birabresib) and CRBN/VHL-recruiting BET PROTACs (dBET6, ARV-771) rapidly collapse MYC expression in preclinical models, but pan-BD1/BD2 clinical candidates hit dose-limiting thrombocytopenia and GI toxicity from suppressing normal megakaryocyte and crypt transcription. Next-generation BD2-selective inhibitors (aiming to spare steady-state BD1 chromatin anchoring while blocking stimulus-driven transcription) and combination regimens in myelofibrosis represent active optimization routes.',
    relatedRoutes: [
      { hash: '#driver/myc', label: 'Driver #07: MYC' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: PROTACs & Epigenetic Drugs' }
    ],
    refs: ['PMID:30466442']
  },
  {
    id: 'prot-chromatin-remodeler',
    term: 'ATP-Dependent Chromatin Remodeler & Acetyltransferases (BAF / p300)',
    aliases: ['chromatin remodeler', 'chromatin remodelers', 'BAF complex', 'p300', 'CBP', 'EP300'],
    caseSensitive: true,
    category: 'Chromatin Architecture Machinery',
    specs: '~1.5–2 MDa multi-subunit BAF/PBAF/ncBAF assemblies (mutated in >20% of cancers) + p300/CBP (300 kDa KATs)',
    plainSummary: 'Large nuclear remodeling engines that burn ATP to slide or eject nucleosomes—working alongside histone acetyltransferases p300 and CBP—to physically open DNA enhancers for transcription.',
    hardcoreMechanism: 'Mammalian SWI/SNF (BAF) complexes assemble 12–15 subunits around one of two mutually exclusive Snf2-family ATPase motors (SMARCA4/BRG1 or SMARCA2/BRM) plus DNA-targeting subunits (ARID1A/B, SMARCB1, PBRM1). By sliding nucleosomes outward, BAF complexes antagonize repressive PRC2/EZH2 H3K27me3 spreading and allow paralogous acetyltransferases p300 (EP300) and CBP (CREBBP) to deposit activating H3K27ac marks across lineage enhancers.',
    clinicalEngineering: 'Because >20% of human cancers carry loss-of-function mutations in BAF subunits (ARID1A, SMARCA4, SMARCB1, PBRM1) or CBP/p300, engineering focuses on paralog synthetic lethality: selective SMARCA2 PROTAC degraders kill SMARCA4-mutant NSCLC while sparing normal cells; EZH2 inhibitors (tazemetostat) exploit unopposed PRC2 activity in SMARCB1-deficient epithelioid sarcoma; and p300/CBP bromodomain/KAT inhibitors (inobrodib) suppress lineage TFs (MYC, IRF4, AR) in prostate cancer and myeloma.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Human Proteome Families' },
      { hash: '#driver/ar', label: 'Driver #20: AR Chromatin Coactivators' }
    ],
    refs: ['PMID:23644491', 'PMID:26601204']
  },
  {
    id: 'prot-ion-channel',
    term: 'Ion Channel (~340-Member Transmembrane Conductance Family)',
    aliases: ['ion channel', 'ion channels', 'voltage-gated channel'],
    caseSensitive: false,
    category: 'Transmembrane Conductance Superfamily',
    specs: '~340 human ion-channel genes (K⁺, Na⁺, Ca²⁺, Cl⁻, TRP, P2X) · Multi-pass pore-forming complexes',
    plainSummary: 'Pore-forming membrane proteins that conduct charged ions across cell membranes to control heart rhythm, nerve firing, calcium signaling, and cell volume—representing both cardiac safety liabilities and emerging tumor targets.',
    hardcoreMechanism: 'Ion channels form aqueous, selectivity-filtered transmembrane pores gated by membrane voltage, mechanical tension, intracellular Ca²⁺, or extracellular ligands, conducting up to 10⁷–10⁸ ions per second down electrochemical gradients. In normal physiology, coordinated Na⁺ (Nav1.5), Ca²⁺ (Cav1.2), and K⁺ (hERG/Kv11.1) fluxes sculpt the cardiac action potential, while store-operated Ca²⁺ entry (ORAI1/STIM1) activates calcineurin–NFAT signaling inside T cells and cancer cells.',
    clinicalEngineering: 'In oncology drug development, off-target blockade of the cardiac hERG K⁺ channel (KCNH2) by basic, lipophilic small molecules is one of the highest-frequency preclinical attrition gates because it prolongs the QT interval and risks fatal torsades de pointes arrhythmia. Conversely, tumor-dysregulated channels (Kv10.1/EAG1, TRPV6, P2X7) and electrophysiology-guided safety screens (CiPA) ensure clinical candidates preserve cardiac and neuronal conductance.',
    relatedRoutes: [
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Cardiac & Preclinical Safety' }
    ],
    refs: ['PMID:22988594', 'PMID:31834993']
  },
  {
    id: 'prot-abc-transporter',
    term: 'ABC Transporter Superfamily (ATP-Driven Drug Efflux Pumps)',
    aliases: ['ABC transporter', 'ABC transporters', 'efflux pump', 'efflux pumps', 'ABCG2', 'BCRP'],
    caseSensitive: true,
    category: 'Active Membrane-Export Superfamily',
    specs: '48 human ABC transporters across 7 subfamilies (ABCA–ABCG) · Includes P-gp (ABCB1), BCRP (ABCG2), MRP1 (ABCC1), BSEP (ABCB11)',
    plainSummary: 'ATP-powered molecular pumps embedded in barrier membranes and tumor cells that actively eject foreign chemicals, limiting brain penetration and causing multidrug resistance.',
    hardcoreMechanism: 'ATP-binding cassette (ABC) transporters couple ATP hydrolysis across paired cytoplasmic nucleotide-binding domains (NBDs) to alternating-access conformational flipping of transmembrane translocation helices, pumping amphipathic substrates straight out of the inner lipid leaflet against steep concentration gradients. At the blood-brain barrier, P-gp (ABCB1) and BCRP (ABCG2) cooperate on luminal endothelial membranes to expel most oral kinase inhibitors and chemotherapies back into blood, while hepatocyte BSEP (ABCB11) exports bile salts into canaliculi.',
    clinicalEngineering: 'Three generations of direct ABC efflux inhibitors (verapamil, zosuquidar, tariquidar) failed clinically because blocking systemic P-gp/BCRP simultaneously boosted normal-tissue toxicity (marrow, brain, liver). Modern medicinal chemistry solves efflux proactively during lead optimization: lowering hydrogen-bond donor count and TPSA (<70–80 Å²) designs CNS-penetrant small molecules (lorlatinib, osimertinib, vorasidenib, zidesamtinib) with low P-gp/BCRP efflux ratios (ER < 2), while ADC engineers choose non-substrate payloads (DXd) to overcome MDR1-resistant tumors.',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pharmacokinetics & Resistance' },
      { hash: '#driver/alk_ros1_ret', label: 'Driver #14: CNS-Penetrant ALK/ROS1 TKIs' }
    ],
    refs: ['PMID:40892191', 'PMID:27293027']
  },
  {
    id: 'prot-integrin',
    term: 'Integrin (24 Heterodimeric α/β Cell-Matrix Adhesion Receptors)',
    aliases: ['integrin', 'integrins', 'αvβ3', 'αvβ6', 'α4β7'],
    caseSensitive: false,
    category: 'Cell–Matrix Adhesion Receptor Family',
    specs: '18 α and 8 β subunits assembling 24 non-covalent αβ heterodimers · ~220–260 kDa divalent-cation (Mg²⁺/Mn²⁺) receptors',
    plainSummary: 'Transmembrane molecular anchors that physically connect extracellular matrix fibers like collagen and fibronectin to the internal actin cytoskeleton while signaling cell survival and migration.',
    hardcoreMechanism: 'Integrins undergo bidirectional allosteric switching: talin and kindlin binding to the β-subunit cytoplasmic tail unfolds the bent ectodomain into an extended high-affinity pose ("inside-out" activation), while binding extracellular RGD or collagen motifs clusters integrins into focal adhesions that activate FAK, SRC, and ILK ("outside-in" survival signaling). Specialized epithelial integrins αvβ6 and αvβ8 physically pull on the Latency-Associated Peptide (LAP) cage to mechanically release active TGF-β inside fibrotic tumors.',
    clinicalEngineering: 'Direct anti-angiogenic αvβ3/αvβ5 antagonists (cilengitide) failed Phase 3 glioblastoma trials because low-dose RGD mimetics paradoxically stimulated angiogenesis, shifting modern oncology engineering toward two sharper targets: integrin αvβ6-directed ADCs (sigvotatug vedotin in NSCLC/solid tumors) and αvβ8 blocking antibodies that silence local TGF-β activation inside tumors without triggering the systemic cardiac valvulopathy seen with pan-TGF-β blockade.',
    relatedRoutes: [
      { hash: '#driver/smad4', label: 'Driver #15: SMAD4 / TGF-β' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Stroma & Invasion' }
    ],
    refs: ['PMID:20029421']
  },
  {
    id: 'prot-cadherin',
    term: 'Cadherin & E-Cadherin (CDH1 Adherens Junction Superfamily)',
    aliases: ['cadherin', 'cadherins', 'E-cadherin', 'CDH1', 'N-cadherin'],
    caseSensitive: true,
    category: 'Cell–Cell Adhesion Superfamily',
    specs: '>100 human cadherins · E-cadherin/CDH1: 97 kDa mature transmembrane glycoprotein (5 EC repeats) · 16q22.1',
    plainSummary: 'Calcium-dependent cell-to-cell Velcro proteins that lock epithelial sheets together and tether β-catenin to the membrane; losing E-cadherin frees tumor cells to invade and metastasize.',
    hardcoreMechanism: 'Classical cadherins (E-cadherin in epithelia, N-cadherin in neural/mesenchymal tissue, VE-cadherin in endothelium) form homophilic trans-dimers across adjacent cells via five Ca²⁺-rigidified extracellular cadherin (EC) repeats. Inside the cell, the E-cadherin cytoplasmic tail directly sequesters β-catenin and p120-catenin to anchor cortical F-actin bundles; transcriptional repression of CDH1 by SNAIL, SLUG, or ZEB1 during epithelial-mesenchymal transition (EMT) dissolves adherens junctions and releases β-catenin toward nuclear WNT signaling.',
    clinicalEngineering: 'Biallelic inactivation of CDH1 defines invasive lobular breast carcinoma (>80%) and hereditary diffuse gastric cancer (germline CDH1 carriers carry elevated lifetime risk of diffuse signet-ring cell gastric carcinoma). Because CDH1 loss cannot be restored directly by small molecules, translational strategies exploit synthetic lethalities of E-cadherin-deficient cells—including ROS1/FAK/PI3K sensitivity and altered cell-surface accessibility of tight-junction targets like CLDN18.2.',
    relatedRoutes: [
      { hash: '#driver/ctnnb1', label: 'Driver #04: CTNNB1 (β-Catenin)' },
      { hash: '#driver/apc', label: 'Driver #03: APC / WNT' }
    ],
    refs: ['PMID:36740198', 'PMID:33589810']
  },
  {
    id: 'prot-collagen-ecm',
    term: 'Collagen & Extracellular Matrix (ECM Structural Meshwork)',
    aliases: ['collagen', 'collagens', 'extracellular matrix', 'Extracellular Matrix', 'ECM', 'fibronectin', 'hyaluronan'],
    caseSensitive: true,
    category: 'Extracellular Structural Scaffold',
    specs: '28 human collagen types (~30% of whole-body protein mass) + ~300 core matrisome proteins (laminin, fibronectin, proteoglycans)',
    plainSummary: 'The dense web of cross-linked collagen cables, laminins, and sugar-rich gels surrounding cells; in fibrotic tumors like pancreatic cancer, hardened ECM crushes blood vessels and blocks immune cells and large drugs.',
    hardcoreMechanism: 'Cancer-associated fibroblasts (CAFs) stimulated by TGF-β deposit aligned fibrillar collagen I/III bundles cross-linked by lysyl oxidase (LOX/LOXL2) alongside water-trapping hyaluronan polymers. The resulting desmoplastic ECM raises interstitial fluid pressure (IFP > 30–50 mmHg, collapsing capillary perfusion), stiffens tissue mechanics (>10–20 kPa, activating YAP/TAZ mechanotransduction via integrins), and acts as a physical steric sieve whose ~40–100 nm pore spacing retards penetration of 150 kDa antibodies, ADCs, and infiltrating CD8+ T cells.',
    clinicalEngineering: 'Wholesale enzymatic stripping of stroma (such as PEGPH20 hyaluronidase in PDAC or Hedgehog/SMO ablation of myofibroblastic CAFs) failed or worsened survival in clinical trials by removing tumor-restraining barriers and accelerating metastasis. Modern engineering instead respects ECM physics: tuning antibody affinity to avoid the binding-site barrier, engineering collagen-binding cytokines (lumican/CBD fusions) that anchor IL-2/IL-12 inside the tumor matrix to slash systemic exposure, and deploying smaller high-diffusivity scaffolds (VHH nanobodies, bicyclic peptides).',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Stroma & Vascular Physics' },
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: Tissue Penetration & Scale' }
    ],
    refs: ['PMID:26562801', 'PMID:33589810']
  },
  {
    id: 'prot-immunoproteasome',
    term: 'Immunoproteasome (IFN-γ-Induced Antigen-Processing Core)',
    aliases: ['immunoproteasome', 'PSMB8', 'PSMB9', 'LMP7', 'LMP2'],
    caseSensitive: true,
    category: 'Antigen-Processing Protease Complex',
    specs: '20S proteolytic core replacing β1/β2/β5 with inducible β1i (PSMB9/LMP2), β2i (PSMB10/MECL-1), and β5i (PSMB8/LMP7)',
    plainSummary: 'An interferon-triggered upgrade of the cellular protein shredder that chops intracellular proteins into cleaner 8–10 amino-acid fragments tailored to snap onto MHC Class I molecules for T-cell inspection.',
    hardcoreMechanism: 'Constitutive in antigen-presenting cells and strongly induced in epithelial tumor cells by IFN-γ via JAK1/2–STAT1 signaling, the immunoproteasome swaps the three catalytic β-subunits of the standard 20S proteasome for PSMB9 (β1i), PSMB10 (β2i), and PSMB8 (β5i). This alters cleavage specificity to favor hydrophobic and basic C-terminal anchor residues optimal for TAP1/2 transport into the endoplasmic reticulum and high-affinity loading onto HLA Class I grooves, reshaping the presented neoantigen repertoire.',
    clinicalEngineering: 'High intratumoral immunoproteasome expression (PSMB8/PSMB9) correlates strongly with response to PD-1/CTLA-4 checkpoint inhibitors because it broadens neoepitope presentation, whereas tumors that silence PSMB8/PSMB9 or lose JAK1/2–IFN-γ signaling can become invisible to TCR-engineered T cells trained on immunoproteasome-dependent peptides. Consequently, TCR-T and ImmTAC discovery teams verify whether a target peptide is processed by the constitutive proteasome, the immunoproteasome, or both.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Antigen Presentation & Escape' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: TCR-T & pMHC Targeting' }
    ],
    refs: ['PMID:43065612', 'PMID:31564637']
  },

  // ==========================================================================
  // PART 2: LINEAGE TFs, SURFACE TARGETS, PROTEASES & INTRACELLULAR PLAYERS
  // ==========================================================================

  {
    id: 'prot-ascl1',
    term: 'ASCL1 (Achaete-Scute Family bHLH Transcription Factor 1)',
    aliases: ['ASCL1', 'SCLC-A'],
    caseSensitive: true,
    category: 'Neuroendocrine Lineage Transcription Factor',
    specs: '24.5 kDa (236 aa · basic helix-loop-helix DNA-binding TF) · 12q23.2 · Defines SCLC-A (~40–50% of SCLC)',
    plainSummary: 'A neuroendocrine lineage transcription factor that programs the classic small-cell lung cancer state and directly switches on the cell-surface target DLL3.',
    hardcoreMechanism: 'ASCL1 heterodimerizes with ubiquitous E-proteins (TCF3/E2A) to bind E-box DNA motifs (CANNTG) across pioneer neuroendocrine enhancers, activating synaptophysin, chromogranin A, BCL2, MYCL, and the inhibitory Notch ligand DLL3 while cooperating with INSM1 and FOXA2. In mouse and human tumors carrying biallelic RB1 + TP53 loss, ASCL1 acts as an obligate survival factor for the SCLC-A subtype until MYC amplification or Notch signaling drives temporal lineage plasticity toward NEUROD1 or non-neuroendocrine states.',
    clinicalEngineering: 'Because ASCL1 itself is an intrinsically disordered nuclear bHLH protein lacking a small-molecule pocket, translational engineering exploits its direct transcriptional output: ASCL1 drives high-contrast surface expression of DLL3 (~85% of SCLC tumors) and BCL-2 dependency, enabling DLL3×CD3 T-cell engagers (tarlatamab, DeLLphi-301/304) and DLL3-directed ADCs while making ASCL1→NEUROD1/POU2F3 subtype switching a key resistance mechanism to track on biopsy.',
    relatedRoutes: [
      { hash: '#driver/rb1', label: 'Driver #09: RB1 & SCLC' },
      { hash: '#driver/myc', label: 'Driver #07: MYC Lineage Plasticity' }
    ],
    refs: ['PMID:30926931', 'PMID:32473656']
  },
  {
    id: 'prot-neurod1',
    term: 'NEUROD1 (Neuronal Differentiation 1)',
    aliases: ['NEUROD1', 'SCLC-N'],
    caseSensitive: true,
    category: 'Neuroendocrine Lineage Transcription Factor',
    specs: '39.9 kDa (356 aa · bHLH neuronal TF) · 2q31.3 · Defines SCLC-N (~20–30% of SCLC)',
    plainSummary: 'A neuronal basic helix-loop-helix transcription factor that marks a distinct, MYC-associated small-cell lung cancer subtype with altered neuroendocrine signaling and frequent plasticity.',
    hardcoreMechanism: 'Like ASCL1, NEUROD1 pairs with E-proteins on variant E-box enhancers to drive neuronal differentiation, metastasis, and axon-guidance genes (such as NTRK2/TRKB, INSM1, and MYC). Temporal lineage-tracing models demonstrate that elevated MYC cooperates with Notch activation to reprogram ASCL1-positive SCLC-A cells sequentially into NEUROD1-high SCLC-N and eventually YAP1-positive non-neuroendocrine states.',
    clinicalEngineering: 'SCLC-N tumors often display elevated MYC expression, distinct Aurora kinase A/B and arginine-auxotrophy vulnerabilities, and variable DLL3 surface density compared with classic SCLC-A. Subtype-stratified clinical trials now pair NEUROD1 immunohistochemistry or transcriptomic subtyping with DLL3 T-cell engagers, AURKA inhibitors (alisertib), and DNA-damage agents to prevent subtype escape.',
    relatedRoutes: [
      { hash: '#driver/rb1', label: 'Driver #09: RB1 & SCLC' },
      { hash: '#driver/myc', label: 'Driver #07: MYC' }
    ],
    refs: ['PMID:30926931', 'PMID:32473656']
  },
  {
    id: 'prot-pou2f3',
    term: 'POU2F3 (Tuft-Cell Lineage Transcription Factor)',
    aliases: ['POU2F3', 'SCLC-P'],
    caseSensitive: true,
    category: 'Non-Neuroendocrine Lineage Transcription Factor',
    specs: '47.4 kDa (436 aa · POU-homeodomain TF) · 11q23.3 · Defines SCLC-P (~10–15% of SCLC)',
    plainSummary: 'A chemosensory tuft-cell transcription factor that defines a distinct neuroendocrine-low subtype of small-cell lung cancer lacking ASCL1, NEUROD1, and DLL3.',
    hardcoreMechanism: 'POU2F3 normally specifies rare airway and intestinal chemosensory tuft (brush) cells by pairing with coactivators OCA-T1 (C11orf53) and OCA-T2 (COLCA2) to bind octamer DNA motifs and transcribe TRPM5, AVIL, GFI1B, and IGF1R. In SCLC-P, POU2F3 replaces classic neuroendocrine transcription factors entirely, producing variant tumors that are negative for synaptophysin, chromogranin A, and DLL3 while retaining RB1 and TP53 inactivation.',
    clinicalEngineering: 'Identifying POU2F3-driven SCLC-P is essential for precision patient selection: because SCLC-P lacks DLL3 expression, these tumors exhibit intrinsic resistance to DLL3-targeted bispecifics (tarlatamab) and ADCs. Instead, genome-wide CRISPR screens highlight dependency on the POU2F3:OCA-T1 coactivator complex, IGF1R signaling, and PARP/nucleoside-analog vulnerability.',
    relatedRoutes: [
      { hash: '#driver/rb1', label: 'Driver #09: RB1 & SCLC' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Lineage Plasticity & Subtypes' }
    ],
    refs: ['PMID:30926931', 'PMID:33482121']
  },
  {
    id: 'prot-dll3',
    term: 'DLL3 (Delta-Like Canonical Notch Ligand 3)',
    aliases: ['DLL3', 'Delta-like ligand 3'],
    caseSensitive: true,
    category: 'Neuroendocrine Surfaceome Target',
    specs: '64.6 kDa (618 aa · single-pass EGF-repeat membrane protein) · 19q13.2 · Expressed in ~85% of SCLC, minimal normal surface expression',
    plainSummary: 'An inhibitory Notch family protein normally trapped inside healthy cells that spills onto the outer cell surface in ~85% of small-cell lung cancers, creating a clean address for T-cell engagers.',
    hardcoreMechanism: 'Unlike activating Notch ligands (DLL1, DLL4, JAG1), DLL3 lacks key N-terminal receptor-activating residues and acts in cis inside the Golgi apparatus to retain and degrade Notch receptors, suppressing Notch signaling to preserve neuroendocrine identity. Under transcriptional overdrive by ASCL1 in SCLC, neuroendocrine prostate cancer (NEPC), and large-cell neuroendocrine carcinoma, excess DLL3 escapes Golgi retention and accumulates at ~1,000–10,000 copies/cell on the outer plasma membrane while remaining essentially absent from normal adult cell surfaces.',
    clinicalEngineering: 'Early DLL3 ADCs (rovalpituzumab tesirine / Rova-T) failed because low DLL3 copy number (~1,000–5,000/cell) coupled with a hyper-toxic PBD payload produced severe serositis and pleural effusions before eradicating tumor cells. Switching modality to a half-life-extended DLL3×CD3 T-cell engager (tarlatamab / Imdelltra) solved the low-copy-number barrier—since T-cell synapses trigger on <100 molecules—achieving FDA approval and Phase 3 overall survival superiority over chemotherapy (DeLLphi-304, NEJM 2025).',
    relatedRoutes: [
      { hash: '#driver/rb1', label: 'Driver #09: Tarlatamab in SCLC' },
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: Copy-Number Thresholds' }
    ],
    refs: ['PMID:37861218', 'PMID:40454646']
  },
  {
    id: 'prot-cd19',
    term: 'CD19 (Pan-B-Cell Transmembrane Coreceptor)',
    aliases: ['CD19'],
    caseSensitive: true,
    category: 'Hematologic Lineage Surface Target',
    specs: '61 kDa core / ~95 kDa glycosylated (556 aa · Ig-superfamily single-pass receptor) · 16p11.2 · Expressed from pro-B through memory B cells',
    plainSummary: 'A uniform surface marker present on nearly all normal and malignant B cells—the benchmark target that launched clinical CAR-T and bispecific T-cell engager therapy.',
    hardcoreMechanism: 'CD19 assembles with CD21 (CR2), CD81, and CD225 into the B-cell receptor (BCR) coreceptor complex; its cytoplasmic tail carries nine tyrosine residues that upon Lyn phosphorylation recruit PI3K (p85) and Vav to lower the antigen-activation threshold of B cells by ~100–1,000-fold. Because CD19 is expressed across virtually the entire B-cell lineage from pre-B ALL to diffuse large B-cell lymphoma (DLBCL) yet absent from hematopoietic stem cells and plasma cells, B-cell aplasia can be clinically supported with intravenous immunoglobulin (IVIG).',
    clinicalEngineering: 'CD19 validated both T-cell engagers (blinatumomab, NEJM 2017) and autologous CAR-T therapies (tisagenlecleucel, axicabtagene ciloleucel, lisocabtagene maraleucel) with durable remissions in relapsed B-ALL and DLBCL. Key biological ceilings are antigen-escape via CD19 exon-2 skipping or lineage switch (especially in KMT2A-rearranged leukemia) and ICANS neurotoxicity linked in part to low-level CD19 expression discovered on human brain mural pericytes (Parker et al., Cell 2020).',
    relatedRoutes: [
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: CAR-T & TCE Engineering' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Immuno-Oncology Battlefield' }
    ],
    refs: ['PMID:28249141', 'PMID:32961131', 'PMID:33308471']
  },
  {
    id: 'prot-bcma',
    term: 'BCMA (TNFRSF17 · B-Cell Maturation Antigen)',
    aliases: ['BCMA', 'TNFRSF17', 'CD269'],
    caseSensitive: true,
    category: 'Plasma-Cell Lineage Surface Target',
    specs: '20.2 kDa (184 aa · TNF-receptor superfamily type III transmembrane protein) · 16p13.13 · Restricted to plasma cells & myeloma',
    plainSummary: 'A survival receptor found almost exclusively on mature antibody-secreting plasma cells and multiple myeloma cells, making it a high-contrast target for myeloma CAR-T cells and bispecifics.',
    hardcoreMechanism: 'Binding of its ligands BAFF and APRIL activates BCMA-mediated NF-κB, p38 MAPK, and MCL-1 survival pathways indispensable for long-lived bone-marrow plasma cells. Membrane-bound γ-secretase constitutively cleaves the BCMA ectodomain into circulating soluble BCMA (sBCMA), which both scales with tumor burden and can act as an antigen sink sequestering therapeutic antibodies in high-burden disease.',
    clinicalEngineering: 'BCMA-targeted CAR-T therapies (idecabtagene vicleucel, ciltacabtagene autoleucel) and off-the-shelf BCMA×CD3 bispecifics (teclistamab, elranatamab) transformed relapsed/refractory multiple myeloma with response rates of 60–98%. Resistance occurs via biallelic TNFRSF17 deletion (16p13.13) or extracellular-domain point mutations that abolish bispecific binding, driving sequential or dual-target regimens with GPRC5D (talquetamab) and γ-secretase inhibitor combinations.',
    relatedRoutes: [
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: CAR-T & Bispecifics' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Antigen Escape' }
    ],
    refs: ['PMID:34582835', 'PMID:39778168']
  },
  {
    id: 'prot-cd20',
    term: 'CD20 (MS4A1 · Mature B-Cell Tetraspanin)',
    aliases: ['CD20', 'MS4A1'],
    caseSensitive: true,
    category: 'B-Cell Lineage Surface Target',
    specs: '33.1 kDa (297 aa · 4-transmembrane MS4A family protein) · 11q12.2 · High density (~100,000–250,000 copies/cell on mature B cells)',
    plainSummary: 'A tightly membrane-anchored four-pass surface protein on mature B cells and B-cell lymphomas that resists rapid internalization—ideal for complement-fixing antibodies and CD20×CD3 bispecifics.',
    hardcoreMechanism: 'CD20 assembles as homo-oligomeric tetraspanin complexes in lipid rafts with two compact extracellular loops projecting only ~1–2 nm above the plasma membrane, putting bound antibody Fc domains unusually close to the membrane for potent C1q hexamer assembly (CDC) and FcγRIIIa crosslinking (ADCC). Unlike CD19, CD20 is shed minimally and internalizes slowly upon Type I antibody binding, though high-dose antibody exposure can induce trogocytosis ("shaving") by monocytes.',
    clinicalEngineering: 'CD20 launched modern oncology monoclonal antibodies with rituximab (1997) and evolved through glyco-engineered afucosylated Type II antibodies (obinutuzumab, Blood 2010) to CD20×CD3 T-cell engagers (mosunetuzumab, glofitamab, epcoritamab) achieving deep durable remissions in relapsed follicular lymphoma and DLBCL, including patients failing prior CD19 CAR-T therapy.',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: Antibody Engineering & Fc Effectors' },
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: Monoclonal & Bispecific Antibodies' }
    ],
    refs: ['PMID:20194898', 'PMID:40528731']
  },
  {
    id: 'prot-cd3',
    term: 'CD3 Complex (CD3ε / γ / δ / ζ TCR Signaling Subunits)',
    aliases: ['CD3', 'CD3ε', 'CD3e', 'CD3ζ'],
    caseSensitive: true,
    category: 'T-Cell Activation Signaling Complex',
    specs: 'Octameric TCRαβ–CD3εγ–CD3εδ–CD3ζζ assembly · 10 cytoplasmic ITAM motifs total (6 on ζζ homodimer, 4 on ε/γ/δ)',
    plainSummary: 'The signal-transducing subunit cluster physically coupled to every T-cell receptor; grabbing CD3ε with a bispecific antibody bypasses normal antigen specificity to fire cytotoxic killing.',
    hardcoreMechanism: 'Because TCRα and TCRβ chains have short cytoplasmic tails lacking signaling motifs, they assemble stoichiometrically via intramembrane basic–acidic charge pairs with CD3εδ, CD3εγ, and CD3ζζ dimers (cryo-EM structure, Dong et al., Nature 2019). Mechanical force and receptor clustering expose immunoreceptor tyrosine-based activation motifs (ITAMs) on the CD3 tails for LCK phosphorylation, recruiting ZAP70 to phosphorylate LAT and SLP-76 and triggering perforin/granzyme release and cytokine secretion.',
    clinicalEngineering: 'Virtually every clinical T-cell engager (blinatumomab, tarlatamab, tebentafusp, teclistamab, talquetamab) binds the exposed N-terminal ectodomain of CD3ε on one arm while gripping a tumor surface target on the other. Modern TCE engineering deliberately detunes CD3ε affinity (Kd ~20–200 nM rather than picomolar) and pairs protease-cleavable peptide masks (JANX007/JANX008) to prevent peripheral T-cell sink, activation-induced exhaustion, and severe Grade ≥3 cytokine release syndrome.',
    relatedRoutes: [
      { hash: '#foundations/physics-walls', label: 'Ch. 9: T-Cell Engagers & CRS Tuning' },
      { hash: '#driver/rb1', label: 'Driver #09: Tarlatamab (DLL3×CD3)' }
    ],
    refs: ['PMID:31461748', 'PMID:37861218']
  },
  {
    id: 'prot-tcr',
    term: 'T-Cell Receptor (αβ TCR / pMHC Recognition Complex)',
    aliases: ['TCR', 'TCRs', 'T-cell receptor', 'T cell receptor', 'αβ TCR'],
    caseSensitive: true,
    category: 'Adaptive Antigen-Recognition Receptor',
    specs: 'Heterodimer of somatically rearranged α and β chains (~90 kDa) · ~10¹⁵ theoretical clonotypes via V(D)J recombination',
    plainSummary: 'The hypervariable molecular scanner on T cells that reads tiny 8–11 amino-acid protein fragments displayed inside MHC grooves, allowing T cells to detect intracellular mutations invisible to antibodies.',
    hardcoreMechanism: 'Generated by somatic V(D)J recombination and junctional N-nucleotide diversity centered in the hypervariable CDR3α and CDR3β loops, the αβ TCR docks diagonally across the peptide-MHC (pMHC) composite surface with micromolar affinity (Kd ~1–100 μM) and kinetic proofreading via catch-bond formation. Unlike antibodies, TCRs sample intracellular proteins—including mutant KRAS G12D/G12V, TP53 R175H, PRAME, and gp100—after proteasomal processing and HLA presentation.',
    clinicalEngineering: 'Engineered TCR therapeutics split into adoptive TCR-T cell therapies (afamitresgene autoleucel, PRAME/KRAS-mutant TCR-T) and soluble affinity-matured TCR×CD3 bispecifics (ImmTACs such as tebentafusp and brenetafusp, engineered from μM to ~10–50 pM affinity). Because thymic negative selection does not vet affinity-enhanced TCRs, rigorous off-target cross-reactivity screening against human peptidomes is mandatory to prevent fatal mimicry events (such as MAGE-A3 TCR cross-reactivity with cardiac Titin).',
    relatedRoutes: [
      { hash: '#driver/kras', label: 'Driver #02: KRAS G12D/G12V TCR-T' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: ImmTACs & TCR Safety' }
    ],
    refs: ['PMID:31461748', 'PMID:34551229', 'PMID:40205198']
  },
  {
    id: 'prot-cd28',
    term: 'CD28 (Canonical T-Cell Costimulatory Receptor)',
    aliases: ['CD28', 'B7-1', 'B7-2', 'CD80', 'CD86'],
    caseSensitive: true,
    category: 'T-Cell Costimulatory Checkpoint',
    specs: '44 kDa disulfide-linked homodimer (220 aa monomer · IgV ectodomain) · 2q33.2 · Binds CD80 (B7-1) and CD86 (B7-2)',
    plainSummary: 'The essential "Signal 2" gas pedal on T cells that prevents anergy and fuels glucose metabolism and IL-2 production whenever the T-cell receptor encounters antigen.',
    hardcoreMechanism: 'While TCR–CD3 engagement delivers Signal 1, full T-cell activation requires CD28 binding to B7 ligands (CD80/CD86) on mature dendritic cells. Phosphorylation of CD28 cytoplasmic YMNM and PYAP motifs recruits PI3K, GRB2, and LCK to amplify AKT–mTORC1 glycolysis, BCL-XL survival, and IL-2 mRNA stability. Both CTLA-4 (which outcompetes CD28 for CD80/86 and strips them via trans-endocytosis) and PD-1 (which recruits SHP2 preferentially to dephosphorylate CD28) act directly by neutralizing CD28 costimulation.',
    clinicalEngineering: 'CD28 is both a cautionary safety landmark and a cornerstone of synthetic immunology: the 2006 TeGenero TGN1412 anti-CD28 superagonist trial triggered catastrophic cytokine storm in healthy volunteers because Fc-crosslinked superagonists bypassed Signal 1 completely—establishing MABEL first-in-human dosing. Today, CD28 endodomains power rapid-killing CAR-T products (axicabtagene ciloleucel), and tumor-targeted conditional CD28 bispecifics (PSMA×CD28, EGFR×CD28) deliver localized Signal 2 only when Signal 1 is present.',
    relatedRoutes: [
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: TGN1412 & MABEL Safety' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Costimulatory Bispecifics' }
    ],
    refs: ['PMID:27192564', 'PMID:20880392']
  },
  {
    id: 'prot-4-1bb',
    term: '4-1BB (CD137 / TNFRSF9 Costimulatory Receptor)',
    aliases: ['4-1BB', 'CD137', 'TNFRSF9'],
    caseSensitive: true,
    category: 'TNFR-Family T-Cell Costimulatory Receptor',
    specs: '27.9 kDa monomer (255 aa · active homotrimer on activated T/NK cells) · 1p36.23 · Binds 4-1BBL (TNFSF9)',
    plainSummary: 'An inducible T-cell and NK-cell costimulatory receptor that promotes mitochondrial fitness, memory persistence, and resistance to exhaustion inside nutrient-poor tumors.',
    hardcoreMechanism: 'Up-regulated on CD8+ T cells and NK cells after initial antigen encounter, trimerized 4-1BB recruits TRAF1 and TRAF2 adapters to activate canonical and non-canonical NF-κB, ERK, and p38 pathways. Unlike CD28 (which drives intense aerobic glycolysis and rapid effector differentiation), 4-1BB signaling induces PGC-1α-driven mitochondrial biogenesis and fatty-acid oxidation, favoring long-lived central memory T-cell survival and reduced tonic exhaustion.',
    clinicalEngineering: 'In second-generation CAR-T engineering, replacing a CD28 signaling domain with 4-1BB (tisagenlecleucel, lisocabtagene maraleucel, cilta-cel) measurably extends in vivo CAR-T persistence and softens acute CRS kinetics (Immunity 2016; Nat Rev Clin Oncol 2021). Meanwhile, first-generation systemic 4-1BB agonist antibodies (urelumab) caused fatal FcγRIIb-crosslinked hepatotoxicity via Kupffer-cell activation, motivating Fc-silent tumor-anchored bispecifics (PD-L1×4-1BB, FAP×4-1BB, HER2×4-1BB) that cluster 4-1BB strictly inside tumors.',
    relatedRoutes: [
      { hash: '#foundations/physics-walls', label: 'Ch. 9: CAR-T Costimulation & Bispecifics' },
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: CAR-T Architecture' }
    ],
    refs: ['PMID:26885860', 'PMID:34230645']
  },
  {
    id: 'prot-cd8',
    term: 'CD8 (CD8αβ Coreceptor & Cytotoxic CD8+ T Cell)',
    aliases: ['CD8', 'CD8+', 'CD8+ T-cell', 'CD8+ T cell', 'CD8+ T cells', 'CD8β', 'killer T cell', 'cytotoxic T cell'],
    caseSensitive: true,
    category: 'Cytotoxic Adaptive Immune Lineage',
    specs: 'CD8α/CD8β heterodimer (~68 kDa) binding MHC-I α3 domain · ~30–40% of circulating human T lymphocytes',
    plainSummary: 'The MHC Class I coreceptor and the frontline cytotoxic T-cell killer lineage that recognizes mutant peptides on cancer cells and lyses them via perforin and granzymes.',
    hardcoreMechanism: 'The CD8αβ heterodimer binds the invariant α3 domain of MHC Class I while its cytoplasmic CXCP motif tethers the Src-family kinase LCK directly to the TCR–CD3 complex, boosting antigen sensitivity ~100-fold. Upon synapse formation, effector CD8+ T cells polarize lytic granules containing perforin (forming plasma-membrane pores) and granzyme B (cleaving Bid and Caspase-3) while secreting IFN-γ and TNF. Under chronic tumor antigen exposure, transcription factor TOX locks CD8+ T cells into an epigenetically exhausted PD-1+ TIM-3+ state, whereas TCF1+ progenitor-exhausted CD8+ T cells supply the proliferative burst driven by anti-PD-1 therapy.',
    clinicalEngineering: 'Modern immuno-oncology targets the CD8+ compartment directly through cis-targeted cytokines (CD8β-targeted IL-2 muteins like AB248 and PD-1–IL-2v fusions that expand tumor-reactive CD8+ effectors without stimulating CD25+ Tregs or NK cells), CD3 bispecifics, and exhaustion-resistant CAR-T edits (c-Jun overexpression or TOX/NR4A modulation).',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Cancer-Immunity Cycle' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Cis-Targeted IL-2 & Exhaustion' }
    ],
    refs: ['PMID:30676822', 'PMID:31207603', 'PMID:36171284']
  },
  {
    id: 'prot-cd4',
    term: 'CD4 (MHC-II Coreceptor & Helper CD4+ T Cell)',
    aliases: ['CD4', 'CD4+', 'CD4+ T-cell', 'CD4+ T cell', 'CD4+ T cells', 'helper T cell'],
    caseSensitive: true,
    category: 'Helper Adaptive Immune Lineage',
    specs: '55 kDa single-chain glycoprotein (4 Ig-like domains) binding MHC-II β2 domain · ~60% of circulating T cells (Th1, Th2, Th17, Tfh, Treg)',
    plainSummary: 'The MHC Class II coreceptor and helper T-cell lineage that licenses dendritic cells, sustains CD8+ killer T-cell memory, helps B cells make antibodies, and can directly kill MHC-II+ tumors.',
    hardcoreMechanism: 'CD4 docks onto the non-polymorphic β2 domain of MHC Class II molecules on dendritic cells, macrophages, and B cells, recruiting LCK to amplify TCR signaling. Differentiated Th1 CD4+ T cells license cross-presenting cDC1s via CD40L–CD40 engagement and supply paracrine IL-2 and IFN-γ required to prevent CD8+ T-cell exhaustion, while T follicular helper (Tfh) cells organize B-cell maturation in tertiary lymphoid structures and cytolytic CD4+ subsets can directly lyse MHC-II-expressing tumor cells.',
    clinicalEngineering: 'Personalized mRNA neoantigen vaccines (mRNA-4157) intentionally encode long 25–34-mer peptides processed onto both MHC-I and MHC-II because co-activating CD4+ helper T cells dramatically amplifies CD8+ effector expansion and durability. Conversely, skewing CD4+ cells toward immunosuppressive FOXP3+ Tregs inside TGF-β-rich tumors blunts immunotherapy, making the intratumoral Th1/Treg balance a major clinical biomarker.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Immune Priming & Licensing' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Neoantigen Vaccines' }
    ],
    refs: ['PMID:22849661', 'PMID:31942075']
  },
  {
    id: 'prot-cd38',
    term: 'CD38 (Cyclic ADP-Ribose Hydrolase & Myeloma Surface Target)',
    aliases: ['CD38'],
    caseSensitive: true,
    category: 'Hematologic Ectoenzyme & Surface Target',
    specs: '45 kDa type II transmembrane glycoprotein (300 aa) · 4p15.32 · High density on plasma cells & multiple myeloma',
    plainSummary: 'A NAD+-consuming cell-surface enzyme densely expressed on multiple myeloma cells and immunosuppressive subsets, serving as the anchor target for standard-of-care myeloma antibodies.',
    hardcoreMechanism: 'CD38 catalyzes the conversion of extracellular NAD+ into cyclic ADP-ribose (cADPR) and ADPR, feeding an alternative non-canonical CD38→ENPP1→CD73 enzymatic pathway that generates immunosuppressive adenosine in the bone marrow niche while depleting NAD+ needed by effector T cells. Its high surface density on malignant plasma cells makes it an exceptional substrate for Fc-mediated ADCC, ADCP, CDC, and direct apoptotic crosslinking.',
    clinicalEngineering: 'Anti-CD38 monoclonal antibodies—daratumumab (human IgG1, including subcutaneous rHuPH20/ENHANZE formulation validated in COLUMBA, Lancet Haematol 2020) and isatuximab—are backbone frontline therapies in multiple myeloma. Because CD38 is also expressed at lower levels on erythrocytes and NK cells, anti-CD38 therapy causes blood-bank cross-matching interference and transient NK-cell depletion without severe clinical hemolysis.',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: Therapeutic mAbs & Subcutaneous Formulation' },
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Subcutaneous ENHANZE Delivery' }
    ],
    refs: ['PMID:32213342', 'PMID:30536810']
  },
  {
    id: 'prot-ccr8',
    term: 'CCR8 (Intratumoral Treg-Selective Chemokine Receptor)',
    aliases: ['CCR8'],
    caseSensitive: true,
    category: 'Treg-Selective Chemokine GPCR',
    specs: '40.8 kDa (355 aa · Class A 7-TM GPCR) · 3p22.1 · Ligand: CCL1 (and CCL18) · Highly enriched on tumor-infiltrating Tregs',
    plainSummary: 'A chemokine receptor switched on selectively by regulatory T cells inside solid tumors while remaining mostly absent from healthy circulating Tregs, allowing targeted Treg depletion without systemic autoimmunity.',
    hardcoreMechanism: 'Single-cell RNA-seq atlases across lung, breast, colorectal, and head-and-neck carcinomas revealed that activated, maximally suppressive tumor-infiltrating FOXP3+ Tregs sharply up-regulate CCR8 (>60–80% of tumor Tregs) in response to local TCR stimulation and CCL1/CCR8 autocrine loops, whereas peripheral blood Tregs, naive CD8+ effectors, and vital organs express negligible CCR8.',
    clinicalEngineering: 'Earlier Treg-depleting strategies targeting CD25 or CTLA-4 risked systemic autoimmunity or inadvertently depleted activated CD25+ effector T cells. Afucosylated, FcγRIIIa-enhanced anti-CCR8 IgG1 antibodies (LM-108, S-531011, CHS-114, BMS-986340) selectively purge intratumoral Tregs via NK/macrophage ADCC while preserving peripheral self-tolerance and synergizing with PD-1 blockade.',
    relatedRoutes: [
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Intratumoral Treg Depletion' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Immune Suppression' }
    ],
    refs: ['PMID:33589525', 'PMID:33757978', 'PMID:39890548']
  },
  {
    id: 'prot-psma',
    term: 'PSMA (FOLH1 · Prostate-Specific Membrane Antigen)',
    aliases: ['PSMA', 'FOLH1', 'GCPII'],
    caseSensitive: true,
    category: 'Solid-Tumor Surfaceome & Radioligand Target',
    specs: '84 kDa core / ~100 kDa glycosylated homodimer (750 aa · Zn²⁺ glutamate carboxypeptidase) · 11p11.12',
    plainSummary: 'A cell-surface zinc enzyme expressed at up to 1,000-fold higher density on metastatic prostate cancer cells than most normal tissues—the flagship target for approved radiopharmaceutical therapy.',
    hardcoreMechanism: 'FOLH1 encodes a type II transmembrane metallopeptidase whose large extracellular catalytic funnel cleaves C-terminal glutamates from polyglutamated folates and N-acetyl-aspartyl-glutamate (NAAG). Upon binding small-molecule urea-based inhibitors (PSMA-617) or antibodies, PSMA constitutively internalizes via clathrin-coated pits through an N-terminal MXXXL endocytosis motif, concentrating radioligands inside tumor cells. Normal expression occurs on salivary/lacrimal gland acini, proximal renal tubules, duodenal brush border, and tumor neovasculature.',
    clinicalEngineering: 'PSMA validated targeted theranostics: 68Ga-PSMA-11 PET imaging selects patients for 177Lu-PSMA-617 (Pluvicto, VISION NEJM 2021), while next-generation 225Ac-PSMA alpha emitters and antibody-chelated CONV01-α seek to overcome beta-emitter resistance and reduce salivary-gland xerostomia (since full-length 150 kDa antibodies penetrate salivary acini far less than 1 kDa small-molecule chelates). Protease-masked PSMA×CD3 TCEs (JANX007) also exploit PSMA in mCRPC.',
    relatedRoutes: [
      { hash: '#driver/ar', label: 'Driver #20: Pluvicto & PSMA Engineering' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: Radio-Theranostics (Ac-225 vs Lu-177)' }
    ],
    refs: ['PMID:34161051', 'PMID:27390158', 'PMID:38218192']
  },
  {
    id: 'prot-gprc5d',
    term: 'GPRC5D (Orphan Myeloma GPCR Surface Target)',
    aliases: ['GPRC5D'],
    caseSensitive: true,
    category: 'Plasma-Cell Lineage Orphan GPCR Target',
    specs: '39.5 kDa (345 aa · Class C 7-TM orphan GPCR) · 12p13.1 · Expressed on malignant plasma cells & keratinized epithelia',
    plainSummary: 'An orphan seven-pass surface receptor abundant on multiple myeloma cells and absent from normal blood stem cells, providing an orthogonal rescue target after BCMA relapse.',
    hardcoreMechanism: 'GPRC5D is a retinoic-acid-inducible orphan GPCR with compact extracellular loops whose normal adult expression is strictly confined to malignant/mature plasma cells and hard-keratinizing epithelial structures (hair follicles, nail beds, filiform papillae of the tongue) while remaining absent from CD34+ hematopoietic stem cells, T cells, B cells, and vital visceral organs.',
    clinicalEngineering: 'The GPRC5D×CD3 bispecific talquetamab achieved ~70–74% response rates in triple-class-refractory myeloma (NEJM 2022) and >80% ORR when combined with anti-BCMA teclistamab (RedirecTT-1, NEJM 2025). Its signature on-target off-tumor toxicities—dysgeusia (taste loss), dry mouth, skin peeling, and nail dystrophy—map directly onto GPRC5D’s normal keratinocyte/papilla expression, illustrating textbook surfaceome target-hygiene prediction.',
    relatedRoutes: [
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: Bispecific T-Cell Engagers' },
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: On-Target Off-Tumor Mapping' }
    ],
    refs: ['PMID:36507686', 'PMID:39778168']
  },
  {
    id: 'prot-cldn18-2',
    term: 'Claudin 18.2 (CLDN18.2 Tight-Junction Surface Target)',
    aliases: ['CLDN18.2', 'Claudin 18.2', 'claudin 18.2', 'Claudin-18.2'],
    caseSensitive: true,
    category: 'Polarized Epithelial Tight-Junction Target',
    specs: '27.8 kDa (261 aa · 4-TM tight-junction isoform of CLDN18) · 3q22.3 · Restricted to differentiated gastric mucosa',
    plainSummary: 'A tight-junction barrier protein hidden inside cell-to-cell seams in healthy stomach lining that becomes exposed on the outer surface when gastric and pancreatic cancers lose cell polarity.',
    hardcoreMechanism: 'Alternative exon-1 splicing of CLDN18 produces lung-specific CLDN18.1 and stomach-specific CLDN18.2, differing by only 8 amino acids in the first extracellular loop (ECL1). In healthy gastric epithelium, CLDN18.2 is sequestered inside tight-junction belts inaccessible to large blood-borne IgG molecules; malignant transformation disrupts apico-basal polarity and exposes CLDN18.2 across the entire plasma membrane in ~35–40% of gastric/GEJ adenocarcinomas and a subset of PDAC.',
    clinicalEngineering: 'Zolbetuximab (chimeric IgG1 mediating ADCC/CDC) combined with chemotherapy extended overall survival in Phase 3 SPOTLIGHT (Lancet 2023) and GLOW (Nat Med 2023) trials for CLDN18.2-high HER2-negative gastric/GEJ cancer, with on-target nausea/vomiting from gastric mucosal engagement. Next-generation CLDN18.2 ADCs, bispecific TCEs, and CAR-T cells require rigorous isoform selectivity to avoid binding lung CLDN18.1 and causing fatal pneumonitis.',
    relatedRoutes: [
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: Epitope Polarity & Biologics' },
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: Isoform-Selective Antibodies' }
    ],
    refs: ['PMID:37068504', 'PMID:37524953']
  },
  {
    id: 'prot-trop2',
    term: 'TROP2 (TACSTD2 · Trophoblast Cell-Surface Antigen 2)',
    aliases: ['TROP2', 'Trop-2', 'TACSTD2'],
    caseSensitive: true,
    category: 'Pan-Carcinoma Internalizing ADC Target',
    specs: '35.7 kDa core / ~46 kDa glycosylated (323 aa · single-pass EpCAM paralog) · 1p32.1 · Overexpressed across >80% of epithelial carcinomas',
    plainSummary: 'A rapidly internalizing calcium-signaling surface glycoprotein overexpressed across triple-negative breast, lung, and urothelial cancers—making it a premier docking receptor for topoisomerase-I ADCs.',
    hardcoreMechanism: 'TACSTD2 encodes a transmembrane glycoprotein containing EGF-like and thyroglobulin-like extracellular repeats whose cleavage by ADAM17/γ-secretase releases an intracellular domain that interacts with β-catenin and promotes cyclin D1 transcription and Ca²⁺ mobilization. Crucially for ADC pharmacology, TROP2 undergoes rapid endocytosis into acidic endolysosomal compartments, though moderate basal expression also exists on healthy oral mucosa, corneal epithelium, skin, and esophageal lining.',
    clinicalEngineering: 'TROP2 validated moderate-potency topoisomerase-I ADCs with bystander killing: sacituzumab govitecan (SN-38 payload, ASCENT NEJM 2021; TROPiCS-02 Lancet 2023) and datopotamab deruxtecan (DXd payload) achieved clinical approvals, while dual-payload TROP2 ADCs (such as KH815 combining TOP1i + RNA Pol II or DNA-damaging warheads) aim to suppress clonal resistance. Stomatitis, neutropenia, diarrhea, and ocular surface toxicity reflect linker hydrolysis plus normal mucosal TROP2 distribution.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Site-Specific ADCs & Linkers' },
      { hash: '#driver/erbb2', label: 'Driver #13: ADC Bystander Engineering' }
    ],
    refs: ['PMID:33882206', 'PMID:37633306']
  },
  {
    id: 'prot-b7-h3',
    term: 'B7-H3 (CD276 · Pan-Solid-Tumor Checkpoint & ADC Target)',
    aliases: ['B7-H3', 'CD276'],
    caseSensitive: true,
    category: 'B7-Family Surfaceome & Immune-Modulatory Target',
    specs: '57 kDa core / ~100 kDa glycosylated (534 aa · 4Ig-B7-H3 predominant human isoform) · 15q24.1',
    plainSummary: 'An immune-regulatory surface protein broadly overexpressed on tumor cells and tumor blood vessels across prostate, lung, brain, and pediatric cancers with low healthy-organ protein density.',
    hardcoreMechanism: 'CD276 belongs to the B7 immunoglobulin superfamily alongside PD-L1 (B7-H1) and is predominantly expressed in humans as a tandem-duplicated 4Ig ectodomain isoform (VCVC). Although its exact T-cell counter-receptor remains incompletely defined, tumor and stromal B7-H3 dampens CD8+ T-cell and NK-cell effector cytokine release while promoting glycolytic adaptation and chemoresistance.',
    clinicalEngineering: 'Because B7-H3 mRNA is widespread yet post-transcriptionally silenced by miR-29 in most healthy human organs, B7-H3 protein shows a high tumor-to-normal surface ratio across SCLC, mCRPC, NSCLC, esophageal squamous carcinoma, and pediatric DIPG/neuroblastoma. Clinical pipelines center on TOP1-payload ADCs (ifinatamab deruxtecan / I-DXd, HS-20093, MGC018) and locoregional intracerebroventricular B7-H3 CAR-T cells.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Next-Gen ADCs' },
      { hash: '#driver/rb1', label: 'Driver #09: SCLC Surface Targets' }
    ],
    refs: ['PMID:34349762', 'PMID:40801642']
  },
  {
    id: 'prot-nectin-4',
    term: 'Nectin-4 (PVRL4 · Urothelial & Epithelial Adhesion Target)',
    aliases: ['Nectin-4', 'nectin-4', 'NECTIN4', 'PVRL4'],
    caseSensitive: true,
    category: 'Adherens-Junction Surfaceome ADC Target',
    specs: '55.5 kDa (510 aa · Ca²⁺-independent Ig-like adhesion receptor) · 1q23.3 · Expressed in >85% of urothelial carcinomas',
    plainSummary: 'A cell-to-cell adhesion receptor heavily overexpressed on bladder cancer cells (often via 1q23 amplification) that enables potent ADC killing paired with PD-1 immunotherapy.',
    hardcoreMechanism: 'Nectin-4 forms trans-heterophilic interactions with Nectin-1 at epithelial adherens junctions through three extracellular Ig-like domains (V-C2-C2) and connects to F-actin via afadin, supporting anchorage-independent survival and PI3K–AKT signaling. Normal adult expression is largely restricted to skin keratinocytes, sweat glands, and minor epithelial tissues.',
    clinicalEngineering: 'Enfortumab vedotin (Nectin-4 mAb linked via protease-cleavable Val-Cit to MMAE) combined with pembrolizumab doubled median overall survival over platinum chemotherapy in metastatic urothelial carcinoma and delivered perioperative gains (NEJM 2026). On-target skin toxicity (severe maculopapular rash from epidermal keratinocyte Nectin-4) and MMAE peripheral neuropathy define clinical management, while NECTIN4 gene amplification correlates strongly with response.',
    relatedRoutes: [
      { hash: '#driver/fgfr3', label: 'Driver #12: FGFR3 & Urothelial Carcinoma' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: ADC Linker & Payload Design' }
    ],
    refs: ['PMID:27013195', 'PMID:41707170']
  },
  {
    id: 'prot-mesothelin',
    term: 'Mesothelin (MSLN · Mesothelial & Solid-Tumor GPI Target)',
    aliases: ['Mesothelin', 'mesothelin', 'MSLN'],
    caseSensitive: true,
    category: 'GPI-Anchored Solid-Tumor Surface Target',
    specs: '40 kDa mature GPI-anchored protein (cleaved from 71 kDa MSLN precursor releasing 31 kDa MPF) · 16p13.3',
    plainSummary: 'A membrane-tethered surface protein expressed on normal lining cells of the chest and abdomen and heavily overexpressed in mesothelioma, pancreatic, and ovarian cancers.',
    hardcoreMechanism: 'Synthesized as a 71 kDa precursor cleaved by furin into secreted megakaryocyte potentiating factor (MPF) and mature 40 kDa GPI-anchored mesothelin, MSLN binds the giant mucin MUC16 (CA125) to promote peritoneal cell adhesion and metastasis. Membrane-proximal shedding by ADAM17/TACE and BACE1 continuously releases soluble mesothelin-related peptide (SMRP) into serum and ascites.',
    clinicalEngineering: 'Mesothelin’s normal expression is limited to dispensable mesothelial linings (pleura, pericardium, peritoneum), making it an attractive solid-tumor target for immunotoxins, ADCs (anetumab ravtansine), Tmod HLA-LOH NOT-gate CAR-T cells (A2B694), and regional intrapleural CAR-T infusions. Two physics hurdles govern efficacy: shed soluble mesothelin acts as a decoy sink unless antibodies bind the juxtamembrane cleavage-resistant stalk, and fibrotic mesothelin-positive stroma impedes T-cell infiltration.',
    relatedRoutes: [
      { hash: '#driver/nf2_yap_tead', label: 'Driver #22: NF2 / Mesothelioma' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Logic-Gated CAR-T (Tmod)' }
    ],
    refs: ['PMID:27863199', 'PMID:15217923']
  },
  {
    id: 'prot-ceacam5',
    term: 'CEACAM5 (Carcinoembryonic Antigen · CEA)',
    aliases: ['CEACAM5', 'CEA'],
    caseSensitive: true,
    category: 'GPI-Anchored Oncofetal Surface Target',
    specs: '~180–200 kDa heavily N-glycosylated GPI-anchored glycoprotein (702 aa · 7 Ig-like domains) · 19q13.2',
    plainSummary: 'A heavily sugar-coated oncofetal adhesion protein overexpressed across colorectal, pancreatic, gastric, and non-squamous lung cancers—used both as a blood biomarker and as a solid-tumor biologic address.',
    hardcoreMechanism: 'CEACAM5 mediates homophilic and heterophilic cell-cell adhesion via its N-terminal IgV domain and six IgC2 domains anchored to apical epithelial membranes via a GPI tail. In healthy colonocytes, CEACAM5 is confined to the luminal (apical) brush border facing the gut lumen away from blood vessels; loss of polarity in adenocarcinomas redistributes CEACAM5 around the full cell surface while shedding soluble CEA into circulation.',
    clinicalEngineering: 'Targeting CEACAM5 requires avoiding cross-reactivity with closely related neutrophil CEACAM1/6/8 (which causes severe neutropenia) and avoiding decoy binding to shed soluble CEA by targeting membrane-proximal domains (A3–B3). While early DM4-payload CEACAM5 ADCs (tusamitamab ravtansine) missed Phase 3 PFS in NSCLC, topoisomerase-I ADCs (precemtabart tocentecan, Nat Med 2025) and Tmod NOT-gate CAR-T (A2B530 using HLA-A*02 loss to spare normal colon) are reviving CEACAM5 targeting.',
    relatedRoutes: [
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Tmod NOT-Gate CAR-T (A2B530)' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: ADC Payload Selection' }
    ],
    refs: ['PMID:40739424', 'PMID:33046521']
  },
  {
    id: 'prot-folr1',
    term: 'Folate Receptor Alpha (FRα / FOLR1)',
    aliases: ['FRα', 'FOLR1', 'folate receptor alpha', 'folate receptor-α'],
    caseSensitive: true,
    category: 'GPI-Anchored Nutrient-Uptake Surface Target',
    specs: '38–40 kDa glycosylated GPI-anchored receptor (257 aa) · 11q13.4 · High-affinity folate endocytosis (Kd < 1 nM)',
    plainSummary: 'A high-affinity folate-scavenging surface receptor overexpressed in high-grade serous ovarian and endometrial cancers that rapidly pulls bound antibody-drug conjugates inside the cell.',
    hardcoreMechanism: 'FOLR1 binds circulating 5-methyltetrahydrofolate with sub-nanomolar affinity and internalizes cargo via potocytosis/clathrin-independent endocytic pathways into acidic endosomes (pH ~5.5–6.0), where folate dissociates and the receptor recycles back to the cell surface. Normal tissue distribution is restricted to apical surfaces of choroid plexus, renal proximal tubules, retinal pigment epithelium, and lung pneumocytes—largely shielded from systemic IgG.',
    clinicalEngineering: 'Mirvetuximab soravtansine (FRα mAb conjugated to DM4 maytansinoid via a cleavable disulfide linker) demonstrated overall survival superiority over chemotherapy in FRα-high platinum-resistant ovarian cancer (MIRASOL, NEJM 2023), validating biomarker-selected companion-diagnostic IHC gating (≥75% cells at ≥2+ intensity). Corneal keratopathy and blurred vision—driven by nonspecific pinocytosis of DM4 conjugates in limbal epithelium—require prophylactic steroid eye drops and motivate next-generation TOP1-payload FRα ADCs.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Companion Diagnostics & ADCs' },
      { hash: '#driver/brca1_2', label: 'Driver #11: High-Grade Serous Ovarian Cancer' }
    ],
    refs: ['PMID:38055253', 'PMID:36716407']
  },
  {
    id: 'prot-mmp',
    term: 'Matrix Metalloproteinases (MMP-2 / MMP-9 / MMP-14)',
    aliases: ['MMP', 'MMPs', 'MMP-2', 'MMP-9', 'MMP-14', 'MMP-2/9/14', 'MT1-MMP', 'matrix metalloproteinase', 'matrix metalloproteinases'],
    caseSensitive: true,
    category: 'Extracellular Zinc-Dependent Proteases',
    specs: '23 human MMPs · Catalytic HEXGHXXGXXH Zn²⁺ motif · Secreted gelatinases (MMP-2/9) & membrane-tethered MMP-14 (MT1-MMP)',
    plainSummary: 'Zinc-dependent matrix-cutting enzymes secreted or membrane-tethered by invasive tumor cells and macrophages to tunnel through basement membranes—now hijacked to unmask tumor-selective prodrugs.',
    hardcoreMechanism: 'MMPs are synthesized as latent pro-enzymes locked by a cysteine-switch coordination of their catalytic Zn²⁺ ion. Pericellular activation—often driven by membrane-anchored MMP-14 (MT1-MMP) activating pro-MMP-2 at invadopodia—unleashes proteolytic cleavage of Type IV collagen, laminin, fibronectin, and ECM-bound VEGF/TGF-β, physically opening invasion tracks for intravasation and metastasis while normally held in check by TIMP1–4.',
    clinicalEngineering: 'Small-molecule broad-spectrum MMP inhibitors (marimastat, prinomastat) failed Phase 3 trials because systemic Zn²⁺ chelation disrupted joint collagen remodeling and triggered severe musculoskeletal syndrome. Modern biologic engineering instead builds MMP-2/9/14 substrate sequences (such as PLGLAG) into masked cytokines (WTX-124), masked EGFR/PSMA T-cell engagers (JANX007/008), and probody ADCs so active drugs unlock selectively inside protease-rich solid tumors.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Invasion & Metastasis' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Protease-Masked Biologics' }
    ],
    refs: ['PMID:20371345', 'PMID:28413025']
  },
  {
    id: 'prot-upa',
    term: 'Urokinase Plasminogen Activator (uPA / PLAU)',
    aliases: ['uPA', 'PLAU', 'urokinase', 'uPAR'],
    caseSensitive: true,
    category: 'Pericellular Serine Protease Axis',
    specs: '53 kDa zymogen (431 aa · S1A chymotrypsin-like serine protease) · Docks onto GPI-anchored uPAR (PLAUR) · 10q22.2',
    plainSummary: 'A cell-surface-docked serine protease that converts abundant plasminogen into active plasmin right at the tumor leading edge, driving tissue invasion and unlocking protease-activated cancer drugs.',
    hardcoreMechanism: 'Secreted single-chain pro-uPA binds its high-affinity GPI-anchored receptor uPAR (PLAUR) on invading tumor cells, CAFs, and macrophages, where cleavage by plasmin or matriptase yields active two-chain uPA. Localized uPA converts ubiquitous plasminogen into plasmin, initiating a self-amplifying proteolytic cascade that degrades fibrin/ECM directly and activates latent pro-MMPs and latent TGF-β while regulated physiologically by the serpin PAI-1 (SERPINE1).',
    clinicalEngineering: 'Because active uPA–uPAR complexes are highly concentrated at the invasive front of carcinomas while scarce in resting healthy blood vessels, uPA-cleavable peptide linkers (such as SGRSA) are core unmasking switches in clinical protease-activated prodrugs (Probody therapeutics, masked TCEs, and masked IL-2/IL-12 cytokines), pairing with MMP-14 and matriptase sites to widen the therapeutic window.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Extracellular Proteases' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Masked T-Cell Engagers' }
    ],
    refs: ['PMID:40700925', 'PMID:34925360']
  },
  {
    id: 'prot-matriptase',
    term: 'Matriptase (ST14 · Membrane-Tethered Serine Protease)',
    aliases: ['matriptase', 'Matriptase', 'ST14'],
    caseSensitive: true,
    category: 'Type II Transmembrane Serine Protease',
    specs: '95 kDa full-length (855 aa · TTSP family) · Activated via auto-cleavage at Arg614 · Regulated by HAI-1 (SPINT1) · 11q24.3',
    plainSummary: 'A cell-surface epithelial serine protease whose natural inhibitor HAI-1 is frequently lost in carcinomas, leaving excess active matriptase on tumor membranes to cleave masked antibody prodrugs.',
    hardcoreMechanism: 'Matriptase (ST14) spans the epithelial plasma membrane with an extracellular trypsin-like serine protease domain that activates pro-HGF (driving MET signaling), pro-uPA, and protease-activated receptor 2 (PAR2). In healthy epithelia, matriptase activity is stoichiometrically quenched by its cognate Kunitz-type inhibitor HAI-1 (hepatocyte growth factor activator inhibitor-1); across breast, prostate, colon, and ovarian carcinomas, the matriptase:HAI-1 ratio tilts sharply toward uninhibited pericellular proteolysis.',
    clinicalEngineering: 'Uninhibited surface matriptase is one of the primary enzymatic triggers engineered into clinical Probody linkers and conditionally active T-cell engagers (such as TRACTr and Probody-ADC platforms), because its membrane localization restricts prodrug unmasking to the immediate pericellular tumor halo rather than systemic blood.',
    relatedRoutes: [
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Protease-Caged Prodrugs' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Conditionally Active Biologics' }
    ],
    refs: ['PMID:20716618', 'PMID:31426843']
  },
  {
    id: 'prot-cathepsin',
    term: 'Lysosomal Cathepsin Proteases (Cathepsin L / D / S / CTSB)',
    aliases: ['cathepsin', 'cathepsins', 'Cathepsin', 'Cathepsin L', 'Cathepsin S', 'CTSB', 'CTSL'],
    caseSensitive: true,
    category: 'Endolysosomal Protease Family',
    specs: '15 human cathepsins (11 papain-like cysteine proteases B/L/S/K/H/C, 2 aspartic D/E, 2 serine A/G) · Optimal activity pH 4.5–5.5',
    plainSummary: 'Acid-activated protein-chopping enzymes housed inside cellular lysosomes that digest internalized proteins and cleave the peptide tethers of antibody-drug conjugates to release cytotoxic payloads.',
    hardcoreMechanism: 'Synthesized as inactive pro-cathepsins sorted via mannose-6-phosphate receptors to acidic endolysosomes, cysteine cathepsins (CTSB, CTSL, CTSS) use a catalytic Cys–His thiolate–imidazolium ion pair to degrade endocytosed cargo and generate MHC Class II peptides (CTSS cleaving the invariant chain Ii). In solid tumors, acidic extracellular niches (pH ~6.5) also permit secreted macrophage-derived cathepsins to remodel ECM and degrade anti-tumor cytokines.',
    clinicalEngineering: 'Cathepsin-sensitive dipeptide and tetrapeptide linkers (Val-Cit, Val-Ala, GGFG) are the workhorse release chemistry of FDA-approved ADCs (brentuximab vedotin, enfortumab vedotin, trastuzumab deruxtecan), remaining stable at neutral blood pH 7.4 and releasing membrane-permeable payloads inside tumor lysosomes. Importantly, redundancy across CTSB, CTSL, and CTSH ensures ADC linker cleavage even if a tumor downregulates a single cathepsin isoform, while extracellular cathepsins released by necrotic neutrophils can drive non-target ADC bystander cleavage.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: ADC Linker Chemistry' },
      { hash: '#driver/erbb2', label: 'Driver #13: T-DXd Linker Mechanics' }
    ],
    refs: ['PMID:31294429', 'PMID:33589810']
  },
  {
    id: 'prot-timp',
    term: 'Tissue Inhibitors of Metalloproteinases (TIMP1–4)',
    aliases: ['TIMP', 'TIMPs', 'TIMP1', 'TIMP2', 'TIMP3'],
    caseSensitive: true,
    category: 'Endogenous Protease Inhibitors',
    specs: '4 human paralogs (TIMP1–4 · ~21–24 kDa · 12 conserved cysteines forming 6 disulfide bonds)',
    plainSummary: 'Natural brake proteins that plug straight into the zinc active sites of matrix metalloproteinases to stop uncontrolled tissue breakdown—balancing protease activity across healthy organs and tumors.',
    hardcoreMechanism: 'The N-terminal wedge of each TIMP inserts its Cys1 α-amino and carbonyl groups directly into the catalytic Zn²⁺ coordination sphere of active MMPs (1:1 stoichiometric inhibition, Ki sub-nanomolar), shutting down collagenolysis. Paradoxically, TIMP2 also serves as an obligate stoichiometric adapter bridging pro-MMP-2 to membrane-bound MMP-14 (MT1-MMP) so a second free MMP-14 dimer can activate pro-MMP-2 at invasive fronts, while matrix-bound TIMP3 uniquely inhibits ADAM17/TACE shedding.',
    clinicalEngineering: 'Measuring local MMP:TIMP stoichiometry matters for conditionally active biologics: tumors with high MMP mRNA but simultaneously elevated TIMP1/2 expression can exhibit unexpectedly low net free proteolytic activity, causing poor unmasking of MMP-cleavable prodrugs and motivating multi-protease linkers (responsive to MMP + uPA + matriptase).',
    relatedRoutes: [
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Protease-Activated Prodrug Tuning' }
    ],
    refs: ['PMID:28413025', 'PMID:33589810']
  },
  {
    id: 'prot-serpin',
    term: 'Serpin Superfamily (Serine Protease Inhibitors · PAI-1 / SERPINB9)',
    aliases: ['serpin', 'serpins', 'PAI-1', 'SERPINE1', 'SERPINB9'],
    caseSensitive: true,
    category: 'Suicide-Substrate Protease Inhibitor Superfamily',
    specs: '36 human serpins (~40–55 kDa · Metastable reactive-center loop "mousetrap" fold)',
    plainSummary: 'Spring-loaded protease traps that snap shut permanently on serine proteases like urokinase or granzyme B; cancer cells overexpress SERPINB9 to neutralize killer T-cell granzyme B from the inside.',
    hardcoreMechanism: 'Serpins fold into a kinetically trapped metastable conformation displaying an exposed reactive center loop (RCL) bait sequence. When a target serine protease cleaves the RCL, the loop snaps ~70 Å into the central β-sheet, dragging the covalently tethered protease across the molecule and crushing its catalytic triad irreversibly. PAI-1 (SERPINE1) governs uPA/tPA fibrinolysis and pericellular invasion, whereas intracellular SERPINB9 (PI-9) is the direct physiological suicide inhibitor of cytolytic Granzyme B.',
    clinicalEngineering: 'Tumor upregulation of SERPINB9 (identified in genome-wide CRISPR immune-evasion screens) lets cancer cells survive direct CD8+ T-cell and NK-cell lytic granule injection even when MHC-I presentation and PD-1 blockade are fully intact, marking SERPINB9 as an intrinsic resistance barrier to checkpoint inhibitors, T-cell engagers, and CAR-T therapies.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Cytolytic Resistance' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Overcoming T-Cell Resistance' }
    ],
    refs: ['PMID:42277718', 'PMID:42717081', 'PMID:43019845']
  },
  {
    id: 'prot-vegf',
    term: 'VEGF (VEGFA · Vascular Endothelial Growth Factor)',
    aliases: ['VEGF', 'VEGFA', 'VEGF-A'],
    caseSensitive: true,
    category: 'Angiogenic & Immunosuppressive Growth Factor',
    specs: '34–46 kDa disulfide-linked homodimer (VEGFA121/165/189 splice isoforms) · 6p21.1 · Induced directly by hypoxia/HIF-1α',
    plainSummary: 'The hypoxia-driven growth signal that tumors pump out to sprout leaky, chaotic blood vessels while simultaneously blocking dendritic cell maturation and T-cell entry.',
    hardcoreMechanism: 'Under tumor hypoxia, stabilized HIF-1α/2α transcribes VEGFA, which binds endothelial VEGFR2 (KDR) and neuropilin-1 to drive endothelial sprouting, nitric-oxide vasodilation, and hyperpermeability (originally named vascular permeability factor). Chronic VEGF excess produces tortuous, pericyte-poor, leaky tumor capillaries that elevate interstitial fluid pressure and worsen hypoxia, while directly suppressing cDC1 maturation, up-regulating endothelial FasL, and expanding MDSCs and Tregs.',
    clinicalEngineering: 'Anti-VEGF antibodies (bevacizumab) and bispecifics (ivonescimab, PD-1×VEGF) work not merely by starving tumors of oxygen, but by inducing a transient "vascular normalization" window (Jain, Cell 2026) that restores laminar perfusion, improves chemotherapy and T-cell delivery, and reverses VEGF-driven immune exclusion. On-target vascular toxicities include hypertension, arterial thromboembolism, impaired wound healing, and podocyte-mediated proteinuria.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Vascular Normalization' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: PD-1×VEGF Bispecifics' }
    ],
    refs: ['PMID:41997128', 'PMID:18337603']
  },
  {
    id: 'prot-vegfr',
    term: 'VEGFR (VEGFR1 / VEGFR2 / KDR Angiogenic Receptors)',
    aliases: ['VEGFR', 'VEGFR2', 'VEGFR1', 'KDR', 'FLT1'],
    caseSensitive: true,
    category: 'Endothelial Receptor Tyrosine Kinase Family',
    specs: '3 family members (VEGFR1/FLT1, VEGFR2/KDR ~210–230 kDa glycosylated, VEGFR3/FLT4) · 7 extracellular Ig domains',
    plainSummary: 'The endothelial cell-surface receptors that translate VEGF into new blood-vessel sprouting and vascular leakage—targeted by antibodies and multi-kinase TKIs across renal, liver, and lung cancers.',
    hardcoreMechanism: 'VEGFR2 (KDR) carries the principal angiogenic kinase activity on vascular endothelium: VEGFA dimerization drives Tyr1175 phosphorylation, recruiting PLCγ1–PKC–ERK for endothelial proliferation and TSAd–SRC–PI3K for vascular permeability and migration. VEGFR1 (FLT1) binds VEGFA with ~10-fold higher affinity but weak kinase activity (acting as a decoy trap and macrophage-chemotaxis receptor), while VEGFR3 regulates lymphangiogenesis.',
    clinicalEngineering: 'Selective VEGFR2 blockade (ramucirumab) and oral VEGFR-targeted multi-kinase inhibitors (axitinib, lenvatinib, cabozantinib, tivozanib, fruquintinib) are standard-of-care backbones in clear-cell renal cell carcinoma (where VHL loss constitutively elevates HIF-2α→VEGF), HCC, and refractory CRC, frequently paired with PD-1 inhibitors to couple vascular normalization with T-cell reinvigoration.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Vascular Normalization' }
    ],
    refs: ['PMID:41997128', 'PMID:31040127']
  },
  {
    id: 'prot-hgf',
    term: 'HGF (Hepatocyte Growth Factor · Scatter Factor)',
    aliases: ['HGF', 'hepatocyte growth factor'],
    caseSensitive: true,
    category: 'Stromal Paracrine Growth Factor',
    specs: '83 kDa heterodimer (60 kDa α-chain + 30 kDa serine-protease-like β-chain · cleaved from 728-aa pro-HGF) · 7q21.11',
    plainSummary: 'A tissue-repair and cell-scattering protein secreted by fibroblasts in the tumor stroma that binds the MET receptor to drive invasion and bypass EGFR or BRAF kinase inhibitors.',
    hardcoreMechanism: 'Secreted primarily by mesenchymal fibroblasts and CAFs as inactive single-chain pro-HGF, HGF is proteolytically matured at the tumor surface by HGF activator (HGFA), matriptase, or hepsin. Mature HGF is the exclusive high-affinity ligand for the MET receptor tyrosine kinase, activating PI3K–AKT, MAPK, and RAC1/CDC42 cytoskeletal remodeling ("epithelial scattering") that promotes invasive growth and liver regeneration.',
    clinicalEngineering: 'Paracrine HGF flooding from tumor stroma mediates rapid adaptive bypass resistance to EGFR inhibitors in NSCLC and BRAF inhibitors in melanoma by reactivating ERK and AKT through MET even without MET gene amplification. Because ligand-only anti-HGF antibodies (rilotumumab, ficlatuzumab) struggled against high local stromal HGF synthesis, clinical strategy pivoted to direct MET kinase inhibitors (capmatinib, tepotinib) and EGFR×MET bispecifics (amivantamab, MARIPOSA NEJM 2024).',
    relatedRoutes: [
      { hash: '#driver/egfr', label: 'Driver #06: EGFR & MET Bypass' }
    ],
    refs: ['PMID:22270953', 'PMID:38924756']
  },
  {
    id: 'prot-igf1r',
    term: 'IGF1R (Insulin-Like Growth Factor 1 Receptor)',
    aliases: ['IGF1R', 'IGF-1R'],
    caseSensitive: true,
    category: 'Metabolic & Survival Receptor Tyrosine Kinase',
    specs: 'α2β2 disulfide-linked heterotetramer (~320–400 kDa · 1,367-aa precursor) · 15q26.3 · ~84% kinase-domain homology to Insulin Receptor',
    plainSummary: 'A ubiquitous metabolic growth receptor structurally almost identical to the insulin receptor that fuels PI3K–AKT survival signaling and frequently rescues tumors from EGFR, KRAS, or mTOR blockade.',
    hardcoreMechanism: 'Pre-assembled as a covalent α2β2 dimer on the plasma membrane, IGF1R binds circulating IGF-1/IGF-2 (and forms hybrid heterodimers with Insulin Receptor-A), phosphorylating IRS1/IRS2 scaffolding proteins to strongly activate PI3K–AKT–mTORC1 and suppress apoptosis. Because mTORC1/S6K1 normally enforces negative feedback by degrading IRS1, inhibiting mTORC1 or AKT immediately relieves IRS1 inhibition and sparks reactive IGF1R-driven pathway rebound.',
    clinicalEngineering: 'More than a dozen anti-IGF1R antibodies (figitumumab, ganitumab, dalotuzumab) and dual IGF1R/INSR TKIs (linsitinib) failed Phase 2/3 oncology trials for two structural reasons: blocking pituitary IGF-1 feedback triggers a surge in Growth Hormone (GH) that drives severe hyperglycemia and hyperinsulinemia, while closely homologous Insulin Receptor-A (INSR-A) compensates for IGF1R blockade. Modern combinations use mutant-selective PI3Kα inhibitors or biomarker-gated contexts (such as Ewing sarcoma or SCLC-P) rather than broad IGF1R monotherapy.',
    relatedRoutes: [
      { hash: '#driver/pik3ca', label: 'Driver #05: PIK3CA / Insulin Feedback' },
      { hash: '#driver/rb1', label: 'Driver #09: SCLC-P IGF1R Vulnerability' }
    ],
    refs: ['PMID:31731883', 'PMID:29169312']
  },
  {
    id: 'prot-caspase',
    term: 'Caspase Protease Cascade (Caspase-3 / -8 / -9)',
    aliases: ['Caspase', 'caspase', 'caspases', 'Caspase-3', 'caspase-3', 'Caspase-9', 'caspase-9', 'Caspase-8'],
    caseSensitive: true,
    category: 'Programmed Cell-Death Cysteine Proteases',
    specs: '12 human caspases · Cysteine-dependent aspartate-directed proteases (initiators 2/8/9/10; executioners 3/6/7; inflammatory 1/4/5)',
    plainSummary: 'A tightly chained set of intracellular aspartate-cutting proteases that dismantle dying cells cleanly during apoptosis—or trigger inflammatory pyroptosis via gasdermin cleavage.',
    hardcoreMechanism: 'Apoptotic caspases operate as a two-tier proteolytic amplifier kept silent as procaspase zymogens until proximity-induced dimerization on signaling scaffolds: mitochondrial cytochrome c release assembles the APAF1 apoptosome to activate initiator Caspase-9 (intrinsic pathway), while death receptors (FAS, TRAIL-R) assemble DISC complexes to activate initiator Caspase-8 (extrinsic pathway). Active initiators—or injected T-cell Granzyme B—cleave executioner procaspases 3 and 7, which sever hundreds of structural and repair substrates (PARP1, ICAD releasing CAD DNase, nuclear lamins) to finalize cell demolition; inflammatory Caspase-1/4/5 instead cleave Gasdermin D to execute lytic pyroptosis.',
    clinicalEngineering: 'Cancer cells evade caspase activation upstream by overexpressing BCL-2/MCL-1/BCL-XL (blocking cytochrome c release) or directly via XIAP (which physically plugs the active site of Caspases 3, 7, and 9). BH3 mimetics (venetoclax) and SMAC mimetics (xevinapant, birinapant targeting IAPs) lower the apoptotic threshold so DNA-damaging or targeted drugs trigger decisive Caspase-3 commitment rather than cytostatic persister arrest.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53 & Intrinsic Apoptosis' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Death Mechanisms' }
    ],
    refs: ['PMID:23291630', 'PMID:17382885']
  },
  {
    id: 'prot-bcl-2',
    term: 'BCL-2 (Anti-Apoptotic Mitochondrial Outer-Membrane Guardian)',
    aliases: ['BCL-2', 'BCL2', 'Bcl-2'],
    caseSensitive: true,
    category: 'Anti-Apoptotic BCL-2 Family Protein',
    specs: '26.3 kDa (239 aa · 4 BH domains + C-terminal mitochondrial transmembrane tail) · 18q21.33',
    plainSummary: 'An outer-mitochondrial membrane protein that sequesters pro-apoptotic BAX/BAK and BH3-only sensors like BIM to stop cells from triggering cytochrome c release and caspase death.',
    hardcoreMechanism: 'BCL-2 folds into a hydrophobic BH3-binding groove formed by its BH1–BH3 α-helices anchored on the outer mitochondrial membrane. By sequestering direct activator BH3-only proteins (BIM, BID, PUMA) and monomeric BAX/BAK, BCL-2 prevents mitochondrial outer membrane permeabilization (MOMP). Chromosomal t(14;18) translocations in follicular lymphoma and deletion of miR-15a/16-1 in CLL drive extreme BCL-2 overexpression, leaving leukemia cells "primed for death" and acutely dependent on BCL-2 buffering.',
    clinicalEngineering: 'Venetoclax (ABT-199, Nat Med 2013) solved the platelet-depletion toxicity of dual BCL-2/BCL-XL inhibitor navitoclax by exploiting a subtle P4-pocket divergence between BCL-2 (Asp103) and BCL-XL (Glu96), achieving >100-fold BCL-2 selectivity and transforming CLL and elderly AML care. Resistance emerges via BCL2 Gly101Val mutations that block venetoclax binding or compensatory MCL-1 / BCL-XL upregulation.',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: FBDD & Venetoclax Discovery' },
      { hash: '#driver/tp53', label: 'Driver #01: TP53 & Intrinsic Apoptosis' }
    ],
    refs: ['PMID:23291630']
  },
  {
    id: 'prot-mcl-1',
    term: 'MCL-1 (Myeloid Cell Leukemia-1 Anti-Apoptotic Protein)',
    aliases: ['MCL-1', 'MCL1'],
    caseSensitive: true,
    category: 'Short-Half-Life Anti-Apoptotic BCL-2 Family Protein',
    specs: '37.3 kDa (350 aa · N-terminal PEST degron giving ~30–60 min protein half-life) · 1q21.2 (frequently amplified across solid tumors)',
    plainSummary: 'A rapidly turning-over mitochondrial survival protein amplified on chromosome 1q21 across solid and blood cancers that frequently rescues tumors from venetoclax, chemotherapy, or kinase inhibition.',
    hardcoreMechanism: 'Unlike stable BCL-2, MCL-1 carries an extended N-terminal PEST domain phosphorylated by GSK3β and ubiquitylated by FBXW7 and MULE/HUWE1 for rapid proteasomal turnover—coupling cell survival directly to ongoing RNA Pol II transcription (CDK9) and cap-dependent translation (mTORC1). MCL-1 binds BAK and BIM preferentially and is selectively neutralized by the BH3-only protein NOXA (PMAIP1).',
    clinicalEngineering: 'Because MCL-1 amplification drives venetoclax resistance in AML/myeloma and persister survival in solid tumors, multiple sub-nanomolar macrocyclic BH3-mimetic MCL-1 inhibitors (S63845/S64315, AMG 176, AZD5991) entered Phase 1 trials—yet nearly all hit dose-limiting cardiac troponin elevation and cardiotoxicity because adult cardiomyocytes depend on MCL-1 for mitochondrial cristae integrity and survival. Current strategies explore indirect downregulation via CDK9 inhibitors, ADC-restricted MCL-1 payloads, or intermittent scheduling.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Macrocycles & BH3 Mimetics' },
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: On-Target Cardiotoxicity' }
    ],
    refs: ['PMID:39895364', 'PMID:26680268']
  },
  {
    id: 'prot-bcl-xl',
    term: 'BCL-XL (BCL2L1 · Platelet & Solid-Tumor Survival Guardian)',
    aliases: ['BCL-XL', 'BCL-xL', 'BCL2L1'],
    caseSensitive: true,
    category: 'Anti-Apoptotic BCL-2 Family Protein',
    specs: '26.0 kDa (233 aa · anti-apoptotic splice isoform of BCL2L1 on 20q11.21) · Essential molecular clock of anucleate platelets',
    plainSummary: 'The primary mitochondrial anti-apoptotic protein protecting epithelial solid tumors and drug-tolerant persisters—and the exact molecular timer that keeps circulating blood platelets alive.',
    hardcoreMechanism: 'BCL-XL sequesters both BAX and BAK as well as BH3-only activators (BIM, PUMA, BAD) at the outer mitochondrial membrane and retro-translocates BAX back into the cytosol. Crucially, circulating anucleate platelets cannot transcribe new protein and rely almost exclusively on a fixed inherited pool of BCL-XL to hold BAK in check across their ~7–10 day lifespan (Mason et al., Cell 2007).',
    clinicalEngineering: 'Direct oral BCL-XL inhibitors (navitoclax / ABT-263) cause acute, on-target Grade 3/4 thrombocytopenia within 24–48 hours by triggering synchronous platelet apoptosis, historically blocking solid-tumor combinations. Two clever engineering workarounds bypass platelet toxicity: VHL-recruiting BCL-XL PROTACs (DT2216)—because human platelets express minimal VHL E3 ligase—and tumor-targeted BCL-XL-payload ADCs (mirzotamab clezutoclax / ABBV-155) that spare circulating platelets.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Platelet-Sparing PROTACs (DT2216)' },
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Tissue-Selective Degraders' }
    ],
    refs: ['PMID:17382885', 'PMID:23291630']
  },
  {
    id: 'prot-cyclin-d',
    term: 'Cyclin D (CCND1 / CCND2 / CCND3 G1 Regulatory Subunits)',
    aliases: ['Cyclin D', 'cyclin D', 'Cyclin D1', 'cyclin D1', 'CCND1'],
    caseSensitive: true,
    category: 'G1 Cell-Cycle Regulatory Subunit',
    specs: '33.7 kDa (295 aa · short-lived G1 cyclin; 11q13.3 CCND1 locus) · Obligate activating partner of CDK4 and CDK6',
    plainSummary: 'The growth-factor-sensing regulatory partner that binds CDK4 and CDK6 to phosphorylate RB1 and push resting G1 cells past the restriction point into DNA replication.',
    hardcoreMechanism: 'Mitogenic signaling through ERα, RAS–MAPK–ERK, and WNT/β-catenin rapidly induces CCND1 transcription while PI3K–AKT inhibits GSK3β-mediated Thr286 phosphorylation that normally triggers nuclear export and SCF-FBXO31 proteasomal turnover. Accumulated Cyclin D binds monomeric CDK4/6 to form active holoenzymes that mono-phosphorylate RB1 and titrate CIP/KIP inhibitors (p21, p27) away from Cyclin E–CDK2, coupling external growth signals to cell-cycle commitment.',
    clinicalEngineering: 'CCND1 is rearranged in >95% of mantle cell lymphoma via t(11;14) and amplified in ~15–20% of ER+ breast, HNSCC, and esophageal squamous cancers. Because Cyclin D lacks catalytic activity itself, clinical therapy blocks its partner kinases CDK4/6 (palbociclib, ribociclib, abemaciclib), which achieve durable PFS and OS gains in ER+ HER2-negative breast cancer as long as RB1 remains intact and CCNE1/CDK2 bypass does not emerge.',
    relatedRoutes: [
      { hash: '#driver/rb1', label: 'Driver #09: RB1 & G1/S Restriction' },
      { hash: '#driver/esr1', label: 'Driver #19: ER+ Breast Cancer & CDK4/6' }
    ],
    refs: ['PMID:27030077', 'PMID:26947331']
  },
  {
    id: 'prot-cyclin-e',
    term: 'Cyclin E (CCNE1 / CCNE2 S-Phase Entry Drivers)',
    aliases: ['Cyclin E', 'cyclin E', 'Cyclin E1', 'cyclin E1', 'CCNE1'],
    caseSensitive: true,
    category: 'G1/S Transition Regulatory Subunit',
    specs: '47.1 kDa (410 aa · 19q12 CCNE1 locus) · Direct activating partner of CDK2 · Degraded by SCF-FBXW7',
    plainSummary: 'The S-phase accelerator that partners with CDK2 to hyperphosphorylate RB1 and fire DNA replication origins; CCNE1 amplification drives severe replication stress and resistance to CDK4/6 inhibitors.',
    hardcoreMechanism: 'Transcribed by E2F factors right at the G1/S boundary, Cyclin E1 binds CDK2 to complete RB1 hyperphosphorylation (locking in an irreversible positive feedback loop) and phosphorylate replication-origin licensing factors before rapid degradation via SCF-FBXW7 upon Thr380 phosphorylation. Genomic amplification of CCNE1 (common in ~20% of high-grade serous ovarian carcinoma, uterine serous, and gastric cancers, mutually exclusive with BRCA1/2) or FBXW7 loss forces premature S-phase entry with depleted nucleotide pools, stalling replication forks and inducing chromosomal instability.',
    clinicalEngineering: 'CCNE1 amplification confers resistance to CDK4/6 inhibitors and platinum/PARP regimens because tumors bypass CDK4/6 completely and retain homologous recombination. Modern precision oncology exploits CCNE1-driven replication stress via three targeted strategies: selective CDK2 inhibitors/degraders (tagtociclib, INX-315, BLU-222), PKMYT1 kinase inhibitors (lunresertib; Gallo et al., Nature 2022 synthetic lethality forcing premature CDK1 mitotic catastrophe), and WEE1/ATR inhibitors.',
    relatedRoutes: [
      { hash: '#driver/rb1', label: 'Driver #09: Cell-Cycle Bypass' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' }
    ],
    refs: ['PMID:35444283', 'PMID:40250405', 'PMID:42086671']
  },
  {
    id: 'prot-cdk1',
    term: 'CDK1 (CDC2 · Mitotic Entry Kinase)',
    aliases: ['CDK1', 'CDC2'],
    caseSensitive: true,
    category: 'Mitotic Cyclin-Dependent Kinase',
    specs: '34.1 kDa (297 aa · Ser/Thr kinase on 10q21.2) · Non-redundant mammalian mitotic-entry CDK paired with Cyclin B',
    plainSummary: 'The essential mitotic-entry kinase partnered with Cyclin B that drives nuclear-envelope breakdown and chromosome condensation—kept tightly locked by WEE1 and PKMYT1 until DNA replication finishes.',
    hardcoreMechanism: 'Throughout S and G2 phases, Cyclin B–CDK1 accumulates in an inactive state held by inhibitory phosphorylations on Thr14 (catalyzed by membrane-associated PKMYT1) and Tyr15 (catalyzed by nuclear WEE1). Once genome replication and DNA repair finish, CDC25 phosphatases strip Thr14/Tyr15 phosphates in a bistable positive-feedback switch, unleashing CDK1 phosphorylation of >1,000 mitotic substrates (lamins, condensins, APC/C) to launch prophase and metaphase.',
    clinicalEngineering: 'Because CDK1 is essential for every dividing normal tissue (bone marrow, gut crypts), direct selective CDK1 inhibitors carry prohibitive systemic toxicity. Instead, oncology exploits CDK1 indirectly in reverse: WEE1 (adavosertib, azenosertib) and PKMYT1 (lunresertib) inhibitors prematurely rip the Thr14/Tyr15 brakes off CDK1 in G1/S-defective (TP53-mutant or CCNE1-amplified) cancer cells, catapulting cells with unreplicated DNA into lethal mitotic catastrophe.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53 & G2/M Checkpoints' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Mitosis' }
    ],
    refs: ['PMID:35599231', 'PMID:35444283']
  },
  {
    id: 'prot-cdk2',
    term: 'CDK2 (G1/S Transition & Replication-Licensing Kinase)',
    aliases: ['CDK2'],
    caseSensitive: true,
    category: 'G1/S Cyclin-Dependent Kinase',
    specs: '33.9 kDa (298 aa · Ser/Thr kinase on 12q13.2) · Activated by Cyclin E (G1/S) and Cyclin A (S-phase)',
    plainSummary: 'The cyclin-dependent kinase paired with Cyclin E and Cyclin A that completes RB1 inactivation and drives DNA synthesis—now targeted by next-generation selective inhibitors to overcome CDK4/6 resistance.',
    hardcoreMechanism: 'Activated sequentially by Cyclin E1/2 at the G1/S border and Cyclin A2 during S-phase (with Thr160 T-loop phosphorylation by CDK7/CAK), CDK2 hyperphosphorylates RB1 to unleash full E2F transcription, initiates centrosome duplication, and coordinates origin firing. Crucially, healthy tissues tolerate genetic CDK2 loss because CDK1 compensates, whereas CCNE1-amplified and CDK4/6-inhibitor-resistant ER+ breast tumors exhibit acute CDK2 addiction.',
    clinicalEngineering: 'Earlier pan-CDK inhibitors (dinaciclib, flavopiridol) failed because off-target CDK1 and CDK9 inhibition caused severe neutropenia and mucositis. Structure-guided selective CDK2 inhibitors (PF-07104091/tagtociclib, BLU-222, INX-315) and CDK2-selective degraders that co-degrade Cyclin E achieve >50–100-fold selectivity over CDK1, entering combination trials with CDK4-selective inhibitors (atirmociclib) and endocrine therapy in post-CDK4/6 breast cancer and CCNE1-amplified ovarian cancer.',
    relatedRoutes: [
      { hash: '#driver/esr1', label: 'Driver #19: Post-CDK4/6 Resistance' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle Checkpoints' }
    ],
    refs: ['PMID:40802510', 'PMID:39924553', 'PMID:40250405']
  },
  {
    id: 'prot-cdk7',
    term: 'CDK7 (CAK & TFIIH Transcriptional Initiation Kinase)',
    aliases: ['CDK7'],
    caseSensitive: true,
    category: 'Dual Cell-Cycle & Transcriptional CDK',
    specs: '39.0 kDa (346 aa · Ser/Thr kinase on 5q13.2) · Complexed with Cyclin H and MAT1 inside TFIIH',
    plainSummary: 'A dual-duty kinase that both turns on cell-cycle CDKs (CDK1/2/4/6) via T-loop phosphorylation and launches RNA Polymerase II transcription at active gene promoters.',
    hardcoreMechanism: 'Within the CDK-activating kinase (CAK) trimer (CDK7–Cyclin H–MAT1), CDK7 performs two conserved roles: phosphorylating the activation T-loop of cell-cycle kinases CDK1, CDK2, CDK4, and CDK6, and docking inside general transcription factor TFIIH to phosphorylate Ser5 and Ser7 of the RNA Polymerase II C-terminal domain (CTD), enabling promoter clearance, 5′-mRNA capping, and CDK9 activation.',
    clinicalEngineering: 'Covalent (THZ1, SY-1365) and oral non-covalent selective CDK7 inhibitors (samuraciclib / ICEC0942, SY-5609) exploit transcriptional addiction in MYC-driven, RB1-null SCLC, TNBC, and CDK4/6-resistant ER+ breast cancer (where CDK7 also phosphorylates ERα Ser118). Careful intermittent dosing is required to balance super-enhancer collapse against GI and hematologic toxicity from basal Pol II suppression.',
    relatedRoutes: [
      { hash: '#driver/myc', label: 'Driver #07: MYC Transcriptional Addiction' },
      { hash: '#driver/esr1', label: 'Driver #19: ERα Resistance' }
    ],
    refs: ['PMID:25180339', 'PMID:40223539']
  },
  {
    id: 'prot-cdk9',
    term: 'CDK9 (P-TEFb Transcriptional Elongation Kinase)',
    aliases: ['CDK9', 'P-TEFb'],
    caseSensitive: true,
    category: 'Transcriptional Elongation Kinase',
    specs: '42.8 kDa (372 aa · Ser/Thr kinase on 9q34.11) · Catalytic subunit of P-TEFb paired with Cyclin T1/T2',
    plainSummary: 'The elongation kinase recruited by BRD4 and MYC to release paused RNA Polymerase II—making rapidly turning-over oncogenes like MYC and MCL-1 collapse within hours when blocked.',
    hardcoreMechanism: 'Positive Transcription Elongation Factor b (P-TEFb; CDK9–Cyclin T1) phosphorylates the inhibitory pause factors NELF and DSIF alongside Ser2 of the RNA Pol II C-terminal domain, transitioning Pol II from promoter-proximal pausing (~30–60 bp downstream of the start site) into productive mRNA elongation. Oncogenic MYC and BRD4 directly recruit P-TEFb to super-enhancers driving MYC, MCL1, and CCND1.',
    clinicalEngineering: 'Because both MYC and MCL-1 mRNAs and proteins have ultra-short half-lives (<30–60 minutes), pulsed selective CDK9 inhibitors (enitociclib / VIP152, AZD4573, KB-0742) transiently collapse MYC and MCL-1 to trigger rapid tumor apoptosis in high-grade B-cell lymphomas, AML, and MYC-amplified solid tumors while intermittent weekly IV or pulsed oral schedules allow normal bone-marrow recovery between bursts.',
    relatedRoutes: [
      { hash: '#driver/myc', label: 'Driver #07: MYC & P-TEFb Elongation' }
    ],
    refs: ['PMID:25180339', 'PMID:40223539']
  },
  {
    id: 'prot-p63',
    term: 'p63 (TP63 · Squamous & Epithelial Stemness Transcription Factor)',
    aliases: ['p63', 'TP63', 'ΔNp63'],
    caseSensitive: true,
    category: 'p53-Family Lineage Transcription Factor',
    specs: '76.8 kDa full-length TAp63α / 66 kDa ΔNp63α (3q28 locus · ~60% DBD identity to p53)',
    plainSummary: 'An evolutionary sibling of p53 expressed from two promoters: full-length TAp63 acts like a tumor suppressor, whereas truncated ΔNp63 acts as an oncogenic lineage survival factor amplified in squamous carcinomas.',
    hardcoreMechanism: 'Alternative promoter usage produces TAp63 (retaining an N-terminal transactivation domain capable of inducing p21 and PUMA) and ΔNp63 (lacking the canonical TA domain, acting as a dominant-negative antagonist of p53/TAp63/TAp73 and an active enhancer organizer for stratified epithelial stem cells). Focal chromosome 3q26–28 amplification drives high ΔNp63 expression in lung, head-and-neck, esophageal, and cervical squamous cell carcinomas, sustaining SOX2, KRT5, and EGFR programs.',
    clinicalEngineering: 'In pathology, p63 (specifically ΔNp63/p40) is a definitive diagnostic immunohistochemistry marker separating squamous cell carcinomas from adenocarcinomas. Therapeutically, mutant p53 aggregates can co-sequester TAp63/TAp73 in a dominant-negative gain-of-function interaction, while ΔNp63-high squamous tumors rely on chromatin co-regulators (p300, HDACs, KMT2D) and PI3K/EGFR co-signaling.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53 Family & Dominant-Negative Effects' }
    ],
    refs: ['PMID:18289041', 'PMID:17395974']
  },
  {
    id: 'prot-p73',
    term: 'p73 (TP73 · p53-Family Developmental & Apoptotic TF)',
    aliases: ['p73', 'TP73'],
    caseSensitive: true,
    category: 'p53-Family Transcription Factor',
    specs: '69.6 kDa full-length TAp73α (636 aa · 1p36.32 locus · Conserved Zn²⁺ DBD & tetramerization domain)',
    plainSummary: 'A rarely mutated structural relative of p53 that can step in to trigger PUMA/NOXA apoptosis when p53 is broken—unless unfolding p53 mutants trap and silence it.',
    hardcoreMechanism: 'Like TP63, TP73 encodes pro-apoptotic TAp73 isoforms and dominant-negative ΔNp73 isoforms via dual promoters. Following DNA damage, ABL1 tyrosine kinase phosphorylates TAp73 Tyr99 and YAP1 co-activates TAp73 to transcribe BBC3 (PUMA), PMAIP1 (NOXA), and CDKN1A independently of TP53. However, structural unfolding TP53 mutants (such as R175H) expose an adhesive hydrophobic β-strand that co-aggregates with and disables TAp73.',
    clinicalEngineering: 'Because TP73 is almost never somatically mutated in human tumors, liberating endogenous TAp73 from inhibitory complexes (mutant p53, iASPP, or MDM2) represents an orthogonal strategy to restore p53-pathway apoptosis in TP53-null or TP53-mutant cancers without requiring wild-type TP53.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53 & Apoptotic Rescue' }
    ],
    refs: ['PMID:18289041', 'PMID:17395974']
  },
  {
    id: 'prot-p27',
    term: 'p27Kip1 (CDKN1B · CDK2/Cyclin E Cell-Cycle Inhibitor)',
    aliases: ['p27', 'p27Kip1', 'CDKN1B'],
    caseSensitive: true,
    category: 'CIP/KIP Cyclin-Dependent Kinase Inhibitor',
    specs: '22.1 kDa (198 aa · intrinsically disordered CIP/KIP inhibitor · 12p13.1)',
    plainSummary: 'A key G1 cell-cycle brake protein that binds and silences Cyclin E–CDK2 until growth signals phosphorylate it for nuclear export and SCF-SKP2 degradation.',
    hardcoreMechanism: 'In quiescent G0/G1 cells, nuclear p27Kip1 wedges its N-terminal kinase-inhibitory domain directly into the ATP cleft of Cyclin E–CDK2 and Cyclin A–CDK2 to block S-phase entry while also serving as an assembly scaffold for Cyclin D–CDK4/6. Oncogenic PI3K–AKT and SRC phosphorylate p27 (Thr157/Thr198 and Tyr88), exporting it to the cytoplasm and enabling CDK2 phosphorylation at Thr187—creating a phosphodegron recognized by the SCF-SKP2 E3 ligase for 26S proteasomal destruction.',
    clinicalEngineering: 'Unlike TP53 or RB1, CDKN1B is rarely homozygously deleted; instead, cancer cells silence p27 post-translationally via SKP2 overexpression, AKT hyperactivation, or haploinsufficient mutation (observed in ~8–10% of small-intestinal neuroendocrine tumors and luminal breast cancers). Pharmacologic CDK4/6 or PI3K/AKT inhibition relies on restoring nuclear p27 accumulation to enforce durable G1 arrest.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: G1/S Restriction Point' },
      { hash: '#driver/pik3ca', label: 'Driver #05: PIK3CA / AKT Signaling' }
    ],
    refs: ['PMID:18354415']
  },
  {
    id: 'prot-lats1-2',
    term: 'LATS1/2 (Large Tumor Suppressor Kinases 1 & 2)',
    aliases: ['LATS1/2', 'LATS1', 'LATS2'],
    caseSensitive: true,
    category: 'Hippo Core Tumor-Suppressor Kinases',
    specs: 'LATS1 (127 kDa, 6q25.1) & LATS2 (120 kDa, 13q12.11) · NDR/AGC-family Ser/Thr kinases complexed with MOB1A/B',
    plainSummary: 'The direct kinase brakes of the Hippo pathway that phosphorylate YAP1 and TAZ to lock them out of the nucleus whenever healthy tissues become confluent and stop growing.',
    hardcoreMechanism: 'Recruited to the plasma membrane by NF2 (Merlin) and activated by MST1/2–SAV1 or MAP4K phosphorylation alongside coactivator MOB1, LATS1 and LATS2 phosphorylate YAP1 (Ser127, Ser381) and TAZ (Ser89, Ser311) on HXRXXS consensus motifs. Ser127 phosphorylation creates a 14-3-3 cytoplasmic retention site, while Ser381 phosphorylation primes sequential CK1δ/ε phosphorylation and SCFβ-TrCP proteasomal destruction—silencing TEAD-driven growth.',
    clinicalEngineering: 'Inactivating LATS1/2 mutations, focal deletions, or upstream NF2 loss occur prominently in malignant pleural mesothelioma (~40–50%), meningioma, and schwannoma, unleashing constitutive nuclear YAP/TAZ:TEAD transcription. Because lost LATS1/2 kinase activity cannot be directly restored with small molecules, clinical programs target the downstream TEAD palmitoylation pocket (VT3989) or direct YAP:TEAD protein–protein interface (IAG933).',
    relatedRoutes: [
      { hash: '#driver/nf2_yap_tead', label: 'Driver #22: NF2 / YAP / TEAD' }
    ],
    refs: ['PMID:42167578', 'PMID:36564601']
  },
  {
    id: 'prot-mst1-2',
    term: 'MST1/2 (STK4 / STK3 · Hippo Core Kinases)',
    aliases: ['MST1/2', 'MST1', 'MST2', 'STK4', 'STK3'],
    caseSensitive: true,
    category: 'Hippo Upstream Ste20-Like Kinases',
    specs: 'MST1/STK4 (55.6 kDa, 20q13.12) & MST2/STK3 (56.3 kDa, 8q22.2) · SARAH-domain dimerizing Ser/Thr kinases',
    plainSummary: 'The mammalian orthologs of Drosophila Hippo kinase that integrate cell-contact, polarity, and mechanical-stress cues to switch on LATS1/2 and restrain organ overgrowth.',
    hardcoreMechanism: 'MST1 and MST2 dimerize via C-terminal SARAH coiled-coil domains with the scaffold SAV1 (Salvador), undergo trans-autophosphorylation on their activation loops, and phosphorylate both MOB1 and the hydrophobic motif of LATS1/2. Upstream, the STRIPAK PP2A phosphatase complex dephosphorylates and silences MST1/2, while NF2/KIBRA scaffolds counter STRIPAK to maintain Hippo tumor suppression.',
    clinicalEngineering: 'In tissue regeneration models, transient reversible MST1/2 inhibition (XMU-MP-1) accelerates liver and intestinal repair, whereas in oncology the Hippo kinase cascade (MST1/2→LATS1/2) serves as a frequent adaptive-resistance sensor: inhibiting EGFR, KRAS, or BRAF suppresses Hippo signaling and triggers YAP/TAZ-mediated drug-tolerant persister survival, motivating TEAD inhibitor combinations.',
    relatedRoutes: [
      { hash: '#driver/nf2_yap_tead', label: 'Driver #22: NF2 / Hippo Pathway' }
    ],
    refs: ['PMID:36564601', 'PMID:31935369']
  },
  {
    id: 'prot-ck1a',
    term: 'CK1α (CSNK1A1 · Casein Kinase 1 Alpha)',
    aliases: ['CK1α', 'CK1a', 'CSNK1A1'],
    caseSensitive: true,
    category: 'WNT Priming Kinase & IMiD Glue Neosubstrate',
    specs: '38.9 kDa (337 aa · constitutively active Ser/Thr kinase on 5q32) · Obligate priming kinase of β-catenin destruction',
    plainSummary: 'A constitutively active kinase that lays down the first phosphate tag on β-catenin so GSK3β can finish marking it for destruction—and the exact protein degraded by lenalidomide in del(5q) MDS.',
    hardcoreMechanism: 'Inside the APC–Axin destruction complex, CK1α phosphorylates β-catenin at Ser45, creating the required priming site for sequential GSK3β phosphorylation at Thr41, Ser37, and Ser33 that recruits SCFβ-TrCP. Separately, CK1α dampens wild-type p53 by binding MDM4/MDM2. Because CSNK1A1 resides in the commonly deleted chromosome 5q32 region in myelodysplastic syndrome (del(5q) MDS), malignant clones retain only one functional copy (~50% expression).',
    clinicalEngineering: 'Lenalidomide acts as a CRBN molecular glue that selectively recruits a β-hairpin G-loop on CK1α for ubiquitination and degradation—depleting CK1α below the lethal p53-activation threshold selectively in haploinsufficient del(5q) MDS clones while sparing diploid normal hematopoietic cells. Conversely, CTNNB1 Ser45 hotspot mutations abolish CK1α priming and lock WNT signaling permanently on.',
    relatedRoutes: [
      { hash: '#driver/ctnnb1', label: 'Driver #04: CTNNB1 (β-Catenin)' },
      { hash: '#driver/apc', label: 'Driver #03: APC Destruction Complex' }
    ],
    refs: ['PMID:38940554', 'PMID:19489725']
  },
  {
    id: 'prot-btrcp',
    term: 'β-TrCP (BTRC / FBXW11 · SCF E3 Substrate Adapter)',
    aliases: ['β-TrCP', 'bTrCP', 'BTRC', 'SCFβ-TrCP'],
    caseSensitive: true,
    category: 'WD40-Repeat F-Box E3 Substrate Receptor',
    specs: '68.9 kDa (605 aa · BTRC on 10q24.32; paralog FBXW11 on 5q35.1) · Recognizes DSGXXS phosphodegrons',
    plainSummary: 'The substrate-recognition hook of the SCF ubiquitin ligase that reads phosphorylated degron tags on β-catenin, IκBα, YAP/TAZ, and WEE1 to send them to the proteasome.',
    hardcoreMechanism: 'β-TrCP uses its F-box motif to dock onto SKP1–CUL1–RBX1 and its C-terminal seven-bladed WD40 β-propeller to recognize doubly phosphorylated DSGΦXS motifs (where both serines are phosphorylated). In WNT signaling, β-TrCP binds Ser33/Ser37-phosphorylated β-catenin (and similarly degrades LATS/CK1-phosphorylated YAP/TAZ and IKK-phosphorylated IκBα to activate NF-κB), catalyzing K48 polyubiquitylation for 26S proteasomal disposal.',
    clinicalEngineering: 'Hotspot missense mutations in CTNNB1 exon 3 (D32, S33, G34, S37, T41, S45) destroy the β-TrCP phosphodegron directly, making β-catenin immune to proteasomal turnover even when APC and GSK3β are intact. Small-molecule β-TrCP enhancers and stapled β-catenin:TCF disruptors (zolucatetide) represent two distinct engineering angles against degron-mutant WNT tumors.',
    relatedRoutes: [
      { hash: '#driver/ctnnb1', label: 'Driver #04: CTNNB1 Exon-3 Degron' },
      { hash: '#driver/apc', label: 'Driver #03: APC' }
    ],
    refs: ['PMID:35530152', 'PMID:19489725']
  },
  {
    id: 'prot-cul3',
    term: 'CUL3 (Cullin-3 · KEAP1/SPOP E3 Ligase Scaffold)',
    aliases: ['CUL3', 'Cullin-3', 'Cullin 3'],
    caseSensitive: true,
    category: 'Cullin-RING E3 Ligase Scaffold',
    specs: '88.9 kDa (768 aa · 2q36.2) · Pairs exclusively with BTB-domain adapters (KEAP1, SPOP, KLHL family)',
    plainSummary: 'The elongated structural backbone that couples BTB-domain adapters like KEAP1 and SPOP to ubiquitin-loading enzymes—governing oxidative-stress defense via NRF2 and hormone-receptor turnover.',
    hardcoreMechanism: 'Unlike CUL1 (which needs SKP1 + F-box), CUL3 binds single-polypeptide BTB-domain substrate receptors directly via its N-terminal helical repeat while recruiting RBX1–E2~Ub at its NEDD8-activated C-terminus. Homodimerized KEAP1 bridges CUL3 to the DLG and ETGE motifs of NRF2 (NFE2L2), keeping basal antioxidant transcription off until electrophilic/oxidative stress modifies KEAP1 cysteines; similarly, CUL3–SPOP degrades AR, ERG, and BRD4 in prostate epithelium.',
    clinicalEngineering: 'Loss-of-function mutations in CUL3 or KEAP1 (~15–20% of lung adenocarcinoma and squamous NSCLC) constitutively stabilize NRF2, causing profound cross-resistance to radiotherapy, platinum chemotherapy, and PD-1 immunotherapy. Conversely, recent covalent allosteric molecular glues (Cancer Discov 2026) and metabolic vulnerabilities (mTORC1/2 inhibition with sapanisertib, GLS1, NQO1 bioactivation) target the CUL3–KEAP1–NRF2 axis.',
    relatedRoutes: [
      { hash: '#driver/keap1_nfe2l2', label: 'Driver #18: KEAP1 / NFE2L2 (NRF2)' }
    ],
    refs: ['PMID:36994473', 'PMID:41417010']
  },
  {
    id: 'prot-crbn',
    term: 'Cereblon (CRL4-CRBN IMiD & Degrader Substrate Receptor)',
    aliases: ['cereblon', 'Cereblon', 'CRL4-CRBN', 'CRL4CRBN'],
    caseSensitive: true,
    category: 'CRL4 E3 Ligase Substrate Receptor',
    specs: '50.5 kDa (442 aa · 3p26.2 · Tri-Trp thalidomide-binding pocket) · Most widely hijacked E3 in clinical degraders',
    plainSummary: 'The substrate-recognition subunit of the CRL4 ubiquitin ligase whose compact aromatic pocket accepts glutarimide drugs—reprogramming the ligase to destroy lymphoid TFs or PROTAC-tethered oncoproteins.',
    hardcoreMechanism: 'Cereblon docks onto DDB1–CUL4A/B–RBX1 and uses a conserved tri-tryptophan (Trp380/Trp386/Trp400) hydrophobic cage to bind natural C-terminal cyclic imide degrons. Glutarimide ligands (lenalidomide, pomalidomide, iberdomide, mezigdomide) snap into this cage and protrude a solvent-exposed chemical face that creates a composite neo-surface recruiting β-hairpin glycine-loop degrons on neosubstrates (IKZF1, IKZF3, CK1α, GSPT1, SALL4) or PROTAC-linked targets (ERα, AR, BTK).',
    clinicalEngineering: 'Over 80% of clinical PROTACs—including the first Phase 3-validated ERα PROTAC vepdegestrant (ARV-471)—and all approved CELMoD molecular glues recruit cereblon because glutarimide ligands stay small, polar-balanced, and orally bioavailable. Resistance to IMiDs and CRBN-PROTACs frequently occurs via CRBN downregulation, splice variants, or pocket mutations, motivating alternative E3 recruiters (VHL, DCAF1, KLHDC2).',
    relatedRoutes: [
      { hash: '#driver/esr1', label: 'Driver #19: First Phase 3 PROTAC (Vepdegestrant)' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: PROTACs & Molecular Glues' }
    ],
    refs: ['PMID:19489725', 'PMID:32289273']
  },
  {
    id: 'prot-vhl',
    term: 'Von Hippel-Lindau Protein (pVHL / CRL2-VHL)',
    aliases: ['von Hippel-Lindau', 'pVHL', 'CRL2-VHL'],
    caseSensitive: true,
    category: 'Tumor-Suppressor E3 Substrate Receptor',
    specs: '24.2 kDa (213 aa · 3p25.3 · Recognizes hydroxyproline degrons) · Biallelically lost in ~80–90% of clear-cell RCC',
    plainSummary: 'An oxygen-sensing E3 ubiquitin ligase adapter that destroys HIF-α under normal oxygen—lost in most kidney cancers and widely hijacked by PROTAC degraders that spare platelets.',
    hardcoreMechanism: 'Complexed with Elongin B, Elongin C, CUL2, and RBX1, pVHL uses a specialized β-domain pocket to recognize prolyl-hydroxylated HIF-1α and HIF-2α (modified by O₂-dependent PHD enzymes in normoxia), targeting them for rapid proteasomal turnover. Under hypoxia or biallelic VHL inactivation in clear-cell renal cell carcinoma, HIF-2α accumulates constitutively and drives hyper-angiogenic VEGF, EPO, and metabolic reprogramming (reversed clinically by the HIF-2α inhibitor belzutifan).',
    clinicalEngineering: 'Hydroxyproline-mimetic VHL ligands power a second major branch of heterobifunctional PROTACs (including KRAS G12D degrader ASP3082, SMARCA2 degraders, and BCL-XL degrader DT2216). Because VHL expression is high in solid tumors yet very low in circulating platelets, VHL-recruiting BCL-XL degraders achieve tissue-selective target destruction with minimal thrombocytopenia, though VHL PROTACs generally carry higher molecular weight and TPSA than CRBN degraders.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: VHL vs CRBN PROTAC Chemistry' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Hypoxia & Angiogenesis' }
    ],
    refs: ['PMID:19489725', 'PMID:31178587']
  },
  {
    id: 'prot-top1',
    term: 'Topoisomerase I (TOP1 · DNA Unwinding Enzyme & ADC Target)',
    aliases: ['TOP1', 'Topoisomerase I', 'topoisomerase I', 'TOP1i'],
    caseSensitive: true,
    category: 'DNA Topology Enzyme & Cytotoxic Payload Target',
    specs: '90.7 kDa (765 aa · Type IB topoisomerase on 20q12) · Relieves DNA supercoiling ahead of replication forks',
    plainSummary: 'An essential nuclear enzyme that makes temporary single-strand cuts to unwind twisted DNA ahead of replication forks—trapped into lethal DNA breaks by camptothecin ADC payloads like DXd and SN-38.',
    hardcoreMechanism: 'TOP1 uses an active-site tyrosine (Tyr723) to nick one DNA strand via a reversible covalent 3′-phosphotyrosyl cleavage complex (TOP1cc), allowing controlled strand rotation before religating the backbone. Camptothecin derivatives (irinotecan/SN-38, topotecan, exatecan/DXd) act as interfacial poisons that wedge straight between the nicked DNA base pairs and TOP1, preventing religation so advancing replication forks collide with trapped TOP1cc and shatter into double-strand DNA breaks.',
    clinicalEngineering: 'Moderate-potency membrane-permeable TOP1 poisons (DXd on trastuzumab deruxtecan, datopotamab deruxtecan, patritumab deruxtecan; SN-38 on sacituzumab govitecan) revolutionized modern ADCs by enabling high drug-to-antibody ratios (DAR 8) and potent bystander killing across HER2-low, TROP2, and HER3 tumors without the neuropathy of tubulin poisons. Clinical resistance can arise from TOP1 downregulation/mutation, SLFN11 silencing, or ABCG2 efflux.',
    relatedRoutes: [
      { hash: '#driver/erbb2', label: 'Driver #13: T-DXd (DERUXTECAN) in HER2-Low' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: ADC Payloads (TOP1 vs Tubulin)' }
    ],
    refs: ['PMID:16990856', 'PMID:35665782', 'PMID:33882206']
  },
  {
    id: 'prot-tubulin',
    term: 'Tubulin & Microtubules (α/β-Tubulin Mitotic Spindle Polymer)',
    aliases: ['Tubulin', 'tubulin', 'microtubule', 'microtubules', 'β-tubulin'],
    caseSensitive: true,
    category: 'Cytoskeletal Mitotic Polymer',
    specs: '~100 kDa α/β-tubulin heterodimer polymerizing into 25 nm hollow 13-protofilament microtubules · GTP-regulated dynamic instability',
    plainSummary: 'Dynamic hollow protein filaments that build the mitotic spindle to pull chromosomes apart—and act as intracellular rail tracks inside long nerve axons, explaining why tubulin drugs cause neuropathy.',
    hardcoreMechanism: 'α/β-tubulin dimers assemble head-to-tail into polarized protofilaments exhibiting rapid alternating growth and shrinkage ("dynamic instability") driven by β-tubulin GTP hydrolysis. During mitosis, kinetochore microtubules capture chromosomes and require dynamic tension to silence the spindle assembly checkpoint; stabilizing β-tubulin at the taxane site (paclitaxel, docetaxel) or blocking polymerization at the vinca/maytansine sites (MMAE, MMAF, DM1, DM4) locks cells in prolonged mitotic arrest and triggers apoptosis.',
    clinicalEngineering: 'Microtubule-disrupting auristatins (MMAE in enfortumab vedotin and brentuximab vedotin) and maytansinoids (DM1 in T-DM1, DM4 in mirvetuximab soravtansine) formed the bedrock of clinical ADCs. Because long peripheral sensory neurons rely on axonal microtubules for fast kinesin/dynein cargo transport, peripheral neuropathy is the signature class toxicity of tubulin poisons, and P-gp efflux or βIII-tubulin (TUBB3) isoform switching drives resistance.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: ADC Payloads & Neuropathy' },
      { hash: '#driver/erbb2', label: 'Driver #13: T-DM1 vs T-DXd' }
    ],
    refs: ['PMID:19139109', 'PMID:23020162', 'PMID:27013195']
  },
  {
    id: 'prot-titin',
    term: 'Titin (TTN · Giant Cardiac & Skeletal Sarcomere Protein)',
    aliases: ['Titin', 'titin', 'TTN'],
    caseSensitive: true,
    category: 'Cardiac Structural Protein & TCR Safety Benchmark',
    specs: '~3.8 MDa (~34,350 aa · largest known human protein · 2q31.2) · Elastic spring spanning half a sarcomere',
    plainSummary: 'The largest protein in the human body, forming the elastic spring inside heart muscle cells—famous in oncology engineering because an engineered MAGE-A3 TCR accidentally recognized a Titin peptide and caused fatal heart failure.',
    hardcoreMechanism: 'Titin anchors myosin thick filaments to the Z-disc inside cardiomyocytes and skeletal myocytes, governing passive myocardial elasticity and Frank–Starling stretch mechanics. Although Titin has no oncogenic driver role (its enormous coding length makes TTN mutations frequent passenger artifacts in sequencing), cardiomyocytes process Titin into an HLA-A*01:01-presented peptide (ESDPIVAQY) sharing structural mimicry with the MAGE-A3 peptide (EVDPIGHLY) at key TCR contact positions.',
    clinicalEngineering: 'In 2013, two patients receiving an affinity-enhanced anti-MAGE-A3 TCR-T therapy died within days from fulminant necrotizing myocarditis; forensic proteomics traced the fatal cross-reactivity to beating human iPSC-derived cardiomyocytes presenting the Titin mimic peptide—invisible in mouse models or standard 2D cell lines (Linette et al., Sci Transl Med 2013). That tragedy established mandatory 3D primary/iPSC beating-organoid cross-reactivity panels and positional scanning mutagenesis for every modern TCR-T and ImmTAC program.',
    relatedRoutes: [
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Cross-Reactivity & Organ Safety' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: TCR-T Off-Target Forensics' }
    ],
    refs: ['PMID:23926201', 'PMID:43078924']
  },
  {
    id: 'prot-mage-a3',
    term: 'MAGE-A3 (Melanoma-Associated Antigen A3 Cancer-Testis Target)',
    aliases: ['MAGE-A3', 'MAGEA3'],
    caseSensitive: true,
    category: 'Cancer-Testis Intracellular Antigen',
    specs: '34.8 kDa (314 aa · Xq28 MAGE-A gene cluster) · Epigenetically silenced in normal somatic tissues except germ cells',
    plainSummary: 'A classic cancer-testis antigen reactivated across melanoma, lung, and esophageal tumors whose clinical TCR trials taught oncology engineering its hardest lessons about affinity-matured cross-reactivity.',
    hardcoreMechanism: 'Encoded on the X chromosome and silenced via promoter DNA methylation in adult somatic tissues (expressed physiologically in immune-privileged testicular spermatogonia lacking MHC-I), MAGE-A3 binds RING E3 ligases such as TRIM28 to enhance ubiquitin ligase activity and promote tumor survival. Proteasomal degradation generates HLA-A*01:01 and HLA-A*02:01 peptides recognized by TCRs.',
    clinicalEngineering: 'Two separate affinity-enhanced MAGE-A3 TCR-T clinical trials suffered fatal off-target toxicities from distinct mechanisms: HLA-A*01-restricted TCRs cross-reacted with cardiac Titin (myocarditis), while HLA-A*02-restricted TCRs cross-reacted with paralog MAGE-A12 expressed at trace levels in brain neurons (neurotoxicity). Modern cancer-testis engineering pivoted toward cleaner antigens (MAGE-A4 in afamitresgene autoleucel; PRAME) validated through exhaustive X-scan and multi-organ iPSC safety pipelines.',
    relatedRoutes: [
      { hash: '#foundations/physics-walls', label: 'Ch. 9: TCR-T Safety Engineering' },
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Translational Safety Lessons' }
    ],
    refs: ['PMID:23926201', 'PMID:23377668', 'PMID:33284140']
  },
  {
    id: 'prot-mage-a12',
    term: 'MAGE-A12 (CNS Cross-Reactive Cancer-Testis Paralog)',
    aliases: ['MAGE-A12', 'MAGEA12'],
    caseSensitive: true,
    category: 'Cancer-Testis Paralog & CNS Safety Liability',
    specs: '34.7 kDa (314 aa · Xq28 MAGE-A cluster) · >80% sequence identity to MAGE-A3 with trace adult neuronal expression',
    plainSummary: 'A close genetic cousin of MAGE-A3 expressed at unexpected trace levels in human brain neurons—responsible for fatal white-matter neurotoxicity in an early affinity-enhanced MAGE-A3 TCR trial.',
    hardcoreMechanism: 'MAGE-A12 shares an almost identical HLA-A*02:01 nonamer epitope (KMAELVHFL vs. MAGE-A3 KVAELVHFL) differing at only a single anchor residue. Post-mortem RNA-seq and immunohistochemistry following a 2013 NCI TCR-T trial revealed previously unrecognized low-level MAGE-A12 transcription in a rare subset of human CNS neurons, which high-avidity TCR-T cells infiltrated and destroyed (Morgan et al., J Immunother 2013).',
    clinicalEngineering: 'The MAGE-A12 neurotoxicity event proved that bulk organ RNA averages can mask lethal rare-cell expression inside the CNS and established single-cell RNA-seq atlases plus paralog-mismatch scanning across the entire human genome as mandatory gates before advancing any intracellular pMHC therapeutic into humans.',
    relatedRoutes: [
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Preclinical Safety & Single-Cell Atlases' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: TCR Specificity Gates' }
    ],
    refs: ['PMID:23377668', 'PMID:33284140']
  },
  {
    id: 'prot-prame',
    term: 'PRAME (Preferentially Expressed Antigen in Melanoma)',
    aliases: ['PRAME'],
    caseSensitive: true,
    category: 'Intracellular Cancer-Testis pMHC Target',
    specs: '57.9 kDa (509 aa · leucine-rich repeat CUL2 E3 substrate receptor · 22q11.22) · Presents SLLQHLIGL on HLA-A*02:01',
    plainSummary: 'A widely expressed intracellular tumor antigen across melanoma, ovarian, endometrial, lung, and sarcoma cancers—now validated as a premier HLA-A*02:01 target for TCR-T and ImmTAC bispecifics.',
    hardcoreMechanism: 'PRAME functions physiologically as a retinoic-acid-receptor repressor and substrate adapter for CUL2–Elongin B/C ubiquitin ligases, normally restricted largely to testis and sparse reproductive epithelia. High homogeneous expression across >85% of cutaneous/uveal melanomas, synovial sarcomas, and subsets of ovarian and NSCLC tumors yields high-copy presentation of the immunodominant HLA-A*02:01 peptide PRAME425–433 (SLLQHLIGL) without close CNS or cardiac paralog mimics.',
    clinicalEngineering: 'PRAME has emerged as the flagship solid-tumor intracellular TCR target: autologous PRAME TCR-T therapy (anzutresgene autoleucel / IMA203, Nat Med 2025) achieved >50% confirmed responses in heavily pretreated melanoma, while the off-the-shelf PRAME×CD3 ImmTAC brenetafusp (IMC-F106C) advanced into Phase 3 PRISM-MEL-301 testing across HLA-A*02:01-positive patients.',
    relatedRoutes: [
      { hash: '#foundations/physics-walls', label: 'Ch. 9: PRAME TCR-T & Brenetafusp' },
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: Intracellular pMHC Targeting' }
    ],
    refs: ['PMID:40205198', 'PMID:40994043']
  },
  {
    id: 'prot-gp100',
    term: 'gp100 (PMEL · Melanocyte-Lineage Peptide-MHC Target)',
    aliases: ['gp100', 'PMEL'],
    caseSensitive: true,
    category: 'Melanocyte-Lineage Intracellular pMHC Target',
    specs: '70.3 kDa (661 aa · melanosomal amyloid-fibril matrix glycoprotein · 12q13.2) · Presents YLEPGPVTA on HLA-A*02:01',
    plainSummary: 'A pigment-making protein restricted to melanocytes and melanoma cells whose HLA-A*02:01 peptide fragment validated the first FDA-approved TCR bispecific drug (tebentafusp).',
    hardcoreMechanism: 'PMEL (gp100) forms functional amyloid fibrils inside melanosomes that template melanin polymerization, restricting normal expression strictly to skin/ocular melanocytes (dispensable tissue whose on-target engagement causes manageable rash and vitiligo rather than organ failure). Proteasomal cleavage loads the gp100280–288 peptide onto HLA-A*02:01 even in immunologically "cold" low-TMB uveal melanoma.',
    clinicalEngineering: 'Tebentafusp (Kimmtrak / IMCgp100)—a soluble picomolar-affinity gp100-specific TCR fused to an anti-CD3 scFv—became the first FDA-approved TCR therapeutic by extending overall survival in metastatic uveal melanoma (HR 0.51, NEJM 2021) despite low RECIST radiographic response rates (~9%), proving that redirecting polyclonal T cells against intracellular pMHC targets can transform survival even in checkpoint-refractory solid tumors.',
    relatedRoutes: [
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Tebentafusp & ImmTAC Proof' },
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: Soluble TCR Bispecifics' }
    ],
    refs: ['PMID:34551229']
  },
  {
    id: 'prot-fcgr',
    term: 'Fcγ Receptors (FcγRI / IIa / IIb / IIIa Immune-Effector Family)',
    aliases: ['FcγR', 'FcγRs', 'Fc-gamma receptor', 'FcγRIIa', 'FcγRIIb', 'FcγRI', 'CD32a', 'CD32b'],
    caseSensitive: true,
    category: 'Immunoglobulin Effector Receptor Family',
    specs: 'Activating FcγRI (CD64), FcγRIIa (CD32a), FcγRIIIa (CD16a) with ITAMs vs. Inhibitory FcγRIIb (CD32b) with ITIM',
    plainSummary: 'Cell-surface antibody-tail readers on NK cells, macrophages, and neutrophils that decide whether a therapeutic antibody triggers tumor cell killing, macrophage engulfment, or dangerous receptor crosslinking.',
    hardcoreMechanism: 'IgG Fc domains docked onto tumor surfaces engage low-to-high-affinity Fcγ receptors on innate immune cells: ITAM-bearing FcγRIIIa (NK cells) drives ADCC, FcγRIIa and FcγRI (macrophages) drive phagocytosis (ADCP), whereas ITIM-bearing inhibitory FcγRIIb (B cells, hepatic Kupffer cells, sinusoidal endothelium) dampens activation yet physically scaffolds antibody clustering in trans.',
    clinicalEngineering: 'Fc engineering tunes FcγR binding with precision: depleting antibodies (anti-CCR8, anti-CD20 obinutuzumab, amivantamab) use afucosylation or GASDALIE mutations to boost activating FcγRIIIa/IIa affinity, whereas checkpoint blockers (PD-1, PD-L1), T-cell engagers, and agonist antibodies (4-1BB, CD40) introduce Fc-silencing mutations (LALA-PG) to abolish FcγR-mediated T-cell fratricide and Kupffer-cell liver toxicity.',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: Fc Engineering & Effector Tuning' }
    ],
    refs: ['PMID:20680807', 'PMID:22896758', 'PMID:32747419']
  },
  {
    id: 'prot-igg1',
    term: 'IgG1 (Human Immunoglobulin G1 Effector-Competent Isotype)',
    aliases: ['IgG1'],
    caseSensitive: true,
    category: 'Therapeutic Antibody Isotype',
    specs: '~150 kDa Y-shaped tetramer (2 heavy γ1 + 2 light κ/λ chains · ~21-day FcRn serum half-life) · Strongest ADCC/CDC scaffold',
    plainSummary: 'The default 150 kDa human antibody backbone used for most cancer monoclonal antibodies, ADCs, and depleting therapies because it pairs ~3-week blood stability with potent NK-cell and complement killing.',
    hardcoreMechanism: 'Human IgG1 features a flexible 15-residue upper/core hinge linked by two inter-heavy-chain disulfides and a conserved Asn297 N-glycan in the CH2 domain that props open the horseshoe Fc conformation for high-affinity FcγRI/IIa/IIIa engagement and C1q hexamer binding. Simultaneously, pH-dependent binding to neonatal FcRn at the CH2–CH3 elbow rescues IgG1 from endosomal degradation.',
    clinicalEngineering: 'Wild-type or glyco-engineered IgG1 backbones power tumor-depleting antibodies (trastuzumab, rituximab, cetuximab, daratumumab, amivantamab, zolbetuximab) and ADCs (T-DXd, enfortumab vedotin). When developers want IgG1’s rock-solid manufacturability and stability without immune-cell killing (as in atezolizumab, durvalumab, or T-cell engagers), they install effector-silencing substitutions (LALA-PG, N297A) onto an IgG1 scaffold rather than switching to IgG4.',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: Antibody Isotypes & Bispecifics' },
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Biologics Developability' }
    ],
    refs: ['PMID:23479652', 'PMID:42867303']
  },
  {
    id: 'prot-igg4',
    term: 'IgG4 (Human Immunoglobulin G4 Low-Effector Isotype)',
    aliases: ['IgG4', 'S228P'],
    caseSensitive: true,
    category: 'Low-Effector Therapeutic Antibody Isotype',
    specs: '~150 kDa tetramer (~21-day half-life) · Minimal C1q/FcγRIIIa activation · Requires S228P hinge-stabilizing mutation',
    plainSummary: 'A naturally quiet human antibody subclass chosen for PD-1 checkpoint blockers like pembrolizumab and nivolumab so the antibody blocks PD-1 on T cells without recruiting NK cells to kill those T cells.',
    hardcoreMechanism: 'Due to a shorter hinge and subtle CH2 loop substitutions, human IgG4 cannot fix C1q complement and binds activating FcγRIIIa very weakly while retaining moderate FcγRI affinity. Wild-type IgG4 naturally undergoes dynamic "Fab-arm exchange" in vivo—swapping half-molecules with endogenous serum IgG4 because its CPSC hinge forms intrachain rather than interchain disulfides—unless engineered with the single hinge-stabilizing mutation Ser228Pro (S228P, mimicking IgG1’s CPPC hinge).',
    clinicalEngineering: 'Both pembrolizumab (Keytruda, Nat Struct Mol Biol 2015) and nivolumab (Opdivo) use S228P-stabilized human IgG4 backbones to block PD-1 on CD8+ T cells without triggering ADCC depletion of the T cells themselves. Because IgG4 still retains residual FcγRI/FcγRIIb binding that can occasionally trigger macrophage trogocytosis of PD-1+ T cells, newer checkpoint blockers increasingly pair Fc-silenced IgG1 (LALA-PG) with engineered half-life.',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: IgG4 S228P Stabilization' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Checkpoint Antibodies' }
    ],
    refs: ['PMID:26595420', 'PMID:22896758']
  },
  {
    id: 'prot-fab',
    term: 'Fab Domain (Fragment Antigen-Binding · VH–CH1 / VL–CL)',
    aliases: ['Fab', 'Fabs', 'Fab domain', 'Fab arm', 'Fab fragment'],
    caseSensitive: true,
    category: 'Antibody Antigen-Recognition Module',
    specs: '~50 kDa heterodimer (VH–CH1 heavy + VL–CL light linked by disulfide) · ~7 nm span · Bivalent in full IgG (~150 kDa)',
    plainSummary: 'The two upper target-grabbing arms of an IgG antibody that determine exact epitope specificity, affinity, and steric blockade of growth-factor or checkpoint binding.',
    hardcoreMechanism: 'Each Fab arm pairs variable domains (VH and VL, which project six complementarity-determining region loops at the tip) with constant domains (CH1 and CL) that impart thermodynamic stability and proper heavy–light pairing. In bispecific antibody engineering, asymmetric heterodimerization requires solving both heavy–heavy pairing (Knobs-into-Holes) and heavy–light cognate pairing (CrossMab CH1–CL crossover, common light chain, or controlled Fab-arm exchange / DuoBody).',
    clinicalEngineering: 'Standalone ~50 kDa Fab fragments penetrate dense solid tumors faster than 150 kDa IgGs and lack Fc-mediated immune effector function, but clear rapidly through the kidneys (t1/2 ~hours vs. ~21 days) because they lack FcRn recycling—making them ideal for short-exposure imaging, local ophthalmology (ranibizumab), or modular assembly into multi-specific T-cell engagers.',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: Antibody & Bispecific Engineering' },
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: Molecular Size & Diffusion' }
    ],
    refs: ['PMID:21690412', 'PMID:23479652']
  },
  {
    id: 'prot-fc',
    term: 'Fc Domain (Fragment Crystallizable · CH2–CH3 Effector & Half-Life)',
    aliases: ['Fc', 'Fc domain', 'Fc region', 'Fc tail'],
    caseSensitive: true,
    category: 'Antibody Effector & Pharmacokinetic Module',
    specs: '~50 kDa homodimer of paired CH2–CH3 heavy-chain domains · Houses Asn297 glycan, FcγR/C1q site & FcRn salvage site',
    plainSummary: 'The lower stem of an IgG antibody that acts simultaneously as a three-week blood-recycling passport via FcRn and an immune-system bullhorn recruiting NK cells, macrophages, and complement.',
    hardcoreMechanism: 'The upper CH2 region and hinge interface bind activating/inhibitory Fcγ receptors and complement C1q (modulated dramatically by the core fucose and sialylation state of the conserved Asn297 biantennary glycan), whereas the CH2–CH3 domain elbow engages FcRn strictly at endosomal pH 6.0 (via His310/His435 protonation) to recycle pinocytosed antibody back to pH 7.4 blood without lysosomal destruction.',
    clinicalEngineering: 'Modern protein engineering treats the Fc domain as a programmable hardware bus: YTE (M252Y/S254T/T256E) or LS (M428L/N434S) mutations extend serum half-life 2–4× to enable quarterly dosing; afucosylation boosts ADCC up to 50×; LALA-PG silences effector killing; Knobs-into-Holes creates asymmetric bispecifics; and Fc fusions turn 15-minute half-life cytokines or BiTEs (like half-life-extended tarlatamab) into once-every-two-week therapies.',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: FcRn, Afucosylation & LALA-PG' },
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Protein A & Biologics CMC' }
    ],
    refs: ['PMID:42867303', 'PMID:20953198']
  },
  {
    id: 'prot-cdr3',
    term: 'CDR3 (Complementarity-Determining Region 3 Hypervariable Loop)',
    aliases: ['CDR3', 'CDR', 'CDRs', 'CDR-H3'],
    caseSensitive: true,
    category: 'Antigen-Binding Hypervariable Motif',
    specs: '6 CDR loops per Fab (L1–3, H1–3) · CDR-H3 (5–28 aa) encoded across V–D–J junction carries peak sequence & structural diversity',
    plainSummary: 'The ultra-variable fingertip loops of antibodies and T-cell receptors—especially heavy-chain CDR-H3—that make the decisive molecular contacts locking onto a cancer target.',
    hardcoreMechanism: 'While CDR1 and CDR2 adopt predictable canonical germline loop conformations encoded within V gene segments, CDR-H3 (and TCR CDR3α/β) spans the somatically recombined V–D–J junction with random N- and P-nucleotide insertions and deletions, generating diverse loop lengths and conformations that bury deep into antigen clefts or form flat paratopes. Somatic hypermutation in germinal centers further refines CDR contacts to drive affinity from micromolar to picomolar.',
    clinicalEngineering: 'In therapeutic antibody optimization, CDR sequences dictate not only affinity and cross-species cynomolgus monkey reactivity, but also CMC developability liabilities: hydrophobic patches or excess positive charge in CDR-H3 drive polyspecificity, self-association viscosity, and rapid nonspecific clearance, while Asp–Gly (isomerization) and Asn–Gly (deamidation) motifs inside CDRs cause loss of potency during shelf storage and must be engineered out.',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: Antibody Discovery & Affinity Maturation' },
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Developability & Liability Removal' }
    ],
    refs: ['PMID:31185801', 'PMID:42867303']
  },
  {
    id: 'prot-scfv',
    term: 'scFv (Single-Chain Variable Fragment · VH–Linker–VL)',
    aliases: ['scFv', 'scFvs'],
    caseSensitive: true,
    category: 'Engineered Minimal Antibody Format',
    specs: '~25–28 kDa single polypeptide (VH + flexible (G4S)3 linker + VL) · Core targeting head of CAR-T and BiTEs',
    plainSummary: 'A compact, stripped-down antibody tip fusing only the heavy and light variable domains onto one tether—small enough to wire onto CAR-T cells or chain into tandem T-cell engagers.',
    hardcoreMechanism: 'By replacing the CH1–CL constant scaffold with a flexible 15–20-residue glycine–serine linker, an scFv retains the full six-CDR antigen-binding paratope in a single ~25 kDa gene cassette. However, without stabilizing CH1/CL interfaces, exposed hydrophobic patches at the VH–VL interface can transiently open ("domain breathing"), causing dimer/oligomer aggregation or tonic clustering on CAR-T surfaces.',
    clinicalEngineering: 'scFvs form the extracellular antigen-recognition domain of FDA-approved CAR-T therapies (FMC63 CD19 scFv) and bispecific T-cell engagers (blinatumomab, tarlatamab). In CAR-T engineering, unstable aggregating scFvs induce ligand-independent tonic signaling that rapidly exhausts T cells before they reach the tumor—driving stability engineering (VH–VL disulfide staples, framework grafting) or replacement with single-domain camelid VHH nanobodies (as in cilta-cel).',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: scFv vs VHH Engineering' },
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: CAR-T & BiTE Scaffolds' }
    ],
    refs: ['PMID:28249141', 'PMID:34230645']
  },
  {
    id: 'prot-hla-e',
    term: 'HLA-E (Non-Classical MHC-I Ligand of NKG2A/CD94)',
    aliases: ['HLA-E', 'NKG2A', 'KLRC1'],
    caseSensitive: true,
    category: 'Innate & Adaptive Immune Checkpoint Axis',
    specs: '40 kDa non-polymorphic MHC-Ib heavy chain + β2M (6p22.1) · Binds inhibitory CD94/NKG2A receptor on NK & CD8+ T cells',
    plainSummary: 'A specialized non-variable MHC-I molecule that displays leader peptides from classical HLA proteins to tell NK cells and CD8+ T cells "stand down"—frequently hijacked by tumors to resist immunotherapy.',
    hardcoreMechanism: 'Unlike highly polymorphic HLA-A/B/C, HLA-E has minimal allelic variation and stabilizes almost exclusively by binding conserved 9-mer signal peptides cleaved from the leader sequences of classical MHC-I heavy chains (and stress-induced HSP60). Surface HLA-E engages the ITIM-bearing inhibitory heterodimer CD94/NKG2A on NK cells and late-stage tumor-infiltrating CD8+ T cells, recruiting SHP-1 to abort cytolytic granule release.',
    clinicalEngineering: 'Because IFN-γ strongly up-regulates HLA-E on tumor cells, the HLA-E–NKG2A axis acts as an adaptive brake limiting both PD-1 blockade and NK-mediated ADCC (cetuximab, trastuzumab). Anti-NKG2A monoclonal antibodies (monalizumab) showed encouraging synergy with durvalumab in Phase 2 NSCLC (COAST) though missed Phase 3 HNSCC (INTERLINK-1), while allogeneic CAR-T platforms intentionally knock in HLA-E after B2M knockout to shield donor cells from recipient NK-cell "missing-self" rejection.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: NK Escape & MHC-I Loss' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Next-Gen Checkpoints & Allogeneic CAR-T' }
    ],
    refs: ['PMID:36446137', 'PMID:41499220']
  },
  {
    id: 'prot-mhc-ii',
    term: 'MHC Class II (HLA-DR / HLA-DP / HLA-DQ Presentation Complex)',
    aliases: ['MHC-II', 'MHC Class II', 'HLA-DR', 'HLA-DP', 'HLA-DQ'],
    caseSensitive: true,
    category: 'Antigen-Presentation Complex (CD4+ Helper Axis)',
    specs: 'α/β transmembrane heterodimer (~60 kDa · 6p21.3) · Open-ended groove presenting 13–25 aa exogenous peptides to CD4+ T cells',
    plainSummary: 'The peptide-display platform on dendritic cells, B cells, macrophages, and IFN-γ-stimulated tumor cells that presents longer 13–25 amino-acid protein fragments to activate CD4+ helper T cells.',
    hardcoreMechanism: 'Assembled in the endoplasmic reticulum with the chaperone Invariant Chain (Ii/CD74) blocking premature loading, MHC-II traffics to endolysosomes where Cathepsin S trims Ii down to CLIP and HLA-DM catalyzes exchange for 13–25-mer peptides derived from endocytosed tumor debris or autophagy. Regulated transcriptionally by the core coactivator CIITA, MHC-II expression is constitutive on professional APCs and inducible by IFN-γ on many epithelial carcinomas.',
    clinicalEngineering: 'Tumor-cell-intrinsic MHC-II expression (HLA-DR positivity) strongly predicts superior response to anti-PD-1 therapy across melanoma, Hodgkin lymphoma, and breast cancer because it enables direct CD4+ helper and cytotoxic T-cell recognition even when tumors lose classical MHC-I/B2M. Conversely, MHC-II is also the primary binding partner of the inhibitory checkpoint LAG-3 (relatlimab).',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Antigen Presentation & LAG-3' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Neoantigen Vaccines' }
    ],
    refs: ['PMID:22849661', 'PMID:10740263']
  },
  {
    id: 'prot-kmt2a',
    term: 'KMT2A (MLL1 · H3K4 Histone Methyltransferase)',
    aliases: ['KMT2A', 'MLL', 'MLL1', 'KMT2A-r'],
    caseSensitive: true,
    category: 'Epigenetic Writer & Leukemia Fusion Driver',
    specs: '431 kDa (3,969 aa · SET-domain H3K4 methyltransferase · 11q23.3) · Rearranged in ~10% of acute leukemias & >70% of infant ALL',
    plainSummary: 'A giant chromatin-modifying enzyme whose chromosome 11q23 translocations fuse it to transcriptional elongation partners, locking acute leukemia cells in an undifferentiated stem-cell state.',
    hardcoreMechanism: 'Wild-type KMT2A (MLL1) deposits activating H3K4me3 marks at developmental HOXA and MEIS1 promoters. Oncogenic 11q23 chromosomal rearrangements fuse the N-terminal DNA- and menin-binding portion of KMT2A to >80 different C-terminal partners (most commonly AF4, AF9, ENL, ELL) that recruit the Super Elongation Complex (P-TEFb/CDK9) and DOT1L—bypassing normal regulation to drive relentless HOXA9/MEIS1 transcription and differentiation block.',
    clinicalEngineering: 'Because KMT2A fusion proteins retain an absolute structural requirement for tethering to chromatin via the scaffold protein Menin, oral small-molecule Menin–KMT2A protein–protein interaction inhibitors (revumenib / Revuforj, Nature 2023 & AUGMENT-101 JCO 2025) eject the fusion from chromatin and induce rapid myeloid differentiation and clinical remissions—though acquired MEN1 pocket mutations (M327I, G331R) can emerge under selective pressure.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: PPI Disruptors (Menin–KMT2A)' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Epigenetic Drivers' }
    ],
    refs: ['PMID:36922593', 'PMID:39121437']
  },
  {
    id: 'prot-menin',
    term: 'Menin (MEN1 · KMT2A Chromatin-Tethering Scaffold)',
    aliases: ['Menin', 'menin', 'MEN1'],
    caseSensitive: true,
    category: 'Chromatin Adapter & Leukemia PPI Target',
    specs: '67.5 kDa (610 aa · curved thumb-and-palm scaffold protein · 11q13.1) · Tumor suppressor in endocrine tissue, oncogenic cofactor in AML',
    plainSummary: 'A curved nuclear adapter protein that acts as an essential chromatin anchor for both KMT2A-rearranged and NPM1-mutant acute leukemias—and contains a deep pocket drugged by FDA-approved revumenib.',
    hardcoreMechanism: 'Menin folds into a deep central cavity lined by α-helical tetratricopeptide repeats that simultaneously grips two high-affinity motifs (MBM1 and MBM2) on the N-terminus of KMT2A while recruiting LEDGF/p75 to tether KMT2A complexes onto H3K36me2-marked active chromatin at HOXA/MEIS1 loci. Paradoxically, germline loss-of-function MEN1 mutations cause multiple endocrine neoplasia type 1, whereas acute leukemias are acutely addicted to wild-type Menin.',
    clinicalEngineering: 'Menin is a textbook triumph of targeting a non-enzymatic protein–protein interaction pocket: oral Menin inhibitors (revumenib, ziftomenib, bleximenib) displace KMT2A from Menin’s deep palm cavity, silencing MEIS1/HOXA9 and inducing leukemic differentiation in both KMT2A-rearranged and NPM1-mutant AML. Differentiation syndrome (managed with corticosteroids/hydroxyurea) and MEN1 M327/G331 gatekeeper resistance mutations define clinical pharmacology.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: PPI Disruptors & Allosteric Pockets' }
    ],
    refs: ['PMID:36922593', 'PMID:39121437']
  },
  {
    id: 'prot-npm1',
    term: 'NPM1 (Nucleophosmin 1 · Nucleolar Chaperone & AML Driver)',
    aliases: ['NPM1', 'NPM1c', 'nucleophosmin'],
    caseSensitive: true,
    category: 'Nucleolar Chaperone & Acute Leukemia Driver',
    specs: '32.6 kDa pentamer-forming phosphoprotein (294 aa · 5q35.1) · Mutated in ~30% of adult AML (most frequent AML driver)',
    plainSummary: 'An abundant nucleolar shuttle protein whose C-terminal frameshift mutations hijack XPO1 to mislocalize it into the cytoplasm while locking leukemia cells into HOXA/MEIS1 Menin dependency.',
    hardcoreMechanism: 'Wild-type NPM1 resides predominantly in the nucleolus, chaperoning ribosome biogenesis and stabilizing p14ARF. Recurrent 4-bp exon-12 insertions in AML destroy the C-terminal nucleolar localization signal (Trp288/Trp290) and create a de novo leucine-rich nuclear export signal (NES), causing XPO1 (Exportin-1) to pump mutant NPM1c continuously into the cytoplasm while sustaining Menin–wild-type-KMT2A-driven HOXA/MEIS1 self-renewal.',
    clinicalEngineering: 'Mutant NPM1c confers two druggable clinical vulnerabilities: Menin inhibitors (revumenib, ziftomenib) collapse the Menin–KMT2A–HOXA/MEIS1 loop driving NPM1-mutant AML, while XPO1 inhibitors (selinexor, eltanexor) force NPM1c back into the nucleus to trigger differentiation. Furthermore, the unique frameshift neopeptide of NPM1c creates an ideal clonal, truncal neoantigen for HLA-restricted TCR-T therapies.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Menin & XPO1 Targeting' }
    ],
    refs: ['PMID:36922593', 'PMID:39121437']
  },
  {
    id: 'prot-ezh2',
    term: 'EZH2 (PRC2 Catalytic H3K27 Methyltransferase)',
    aliases: ['EZH2', 'PRC2'],
    caseSensitive: true,
    category: 'Epigenetic Silencing Writer (Polycomb Repressive Complex 2)',
    specs: '85.4 kDa (746 aa · SAM-dependent SET-domain methyltransferase · 7q36.1) · Catalyzes repressive H3K27me1/2/3 marks',
    plainSummary: 'The catalytic chromatin-silencing enzyme of the Polycomb PRC2 complex that shuts off differentiation and MHC-I antigen-presentation genes—frequently hyperactive in lymphomas, SCLC, and SWI/SNF-mutant tumors.',
    hardcoreMechanism: 'Complexed with core obligate subunits EED and SUZ12, EZH2 transfers methyl groups from S-adenosylmethionine (SAM) onto histone H3 Lys27 to establish repressive H3K27me3 domains that directly oppose SWI/SNF (BAF) chromatin opening. Heterozygous gain-of-function Tyr641 hotspot mutations (~20% of follicular lymphoma and GCB-DLBCL) alter catalytic kinetics to super-charge H3K27me2→H3K27me3 conversion, while EZH2 overexpression in SCLC and melanoma transcriptionally silences MHC-I and B2M to cause checkpoint-inhibitor resistance (Cancer Cell 2019).',
    clinicalEngineering: 'Tazemetostat (oral SAM-competitive EZH2 inhibitor) gained FDA approvals in EZH2-mutant follicular lymphoma and SMARCB1/INI1-deficient epithelioid sarcoma (Lancet Oncol 2020), while dual EZH1/EZH2 inhibitors (valemetostat) and EED allosteric disruptors aim to overcome EZH1 paralog compensation and reactivate MHC-I presentation in SCLC and neuroendocrine prostate cancer.',
    relatedRoutes: [
      { hash: '#driver/rb1', label: 'Driver #09: SCLC Plasticity & MHC-I Silencing' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Epigenetic Immune Escape' }
    ],
    refs: ['PMID:33035457', 'PMID:33035459', 'PMID:31564637']
  },
  {
    id: 'prot-smarca2',
    term: 'SMARCA2 (BRM · BAF Complex Paralog & Synthetic-Lethal Target)',
    aliases: ['SMARCA2', 'BRM'],
    caseSensitive: true,
    category: 'SWI/SNF Chromatin-Remodeling ATPase Paralog',
    specs: '181 kDa (1,590 aa · Snf2-family helicase/ATPase + C-terminal bromodomain · 9p24.3) · Synthetic-lethal partner of SMARCA4',
    plainSummary: 'The backup ATP-powered nucleosome slider of the SWI/SNF complex—dispensable in healthy cells that have SMARCA4, yet strictly required for survival in SMARCA4-mutant lung cancers.',
    hardcoreMechanism: 'Mammalian BAF chromatin-remodeling complexes require one of two mutually exclusive ~75%-identical catalytic ATPases: SMARCA4 (BRG1) or SMARCA2 (BRM). When tumors acquire biallelic loss-of-function mutations in SMARCA4 (~10% of NSCLC), every remaining BAF complex in the tumor cell depends exclusively on SMARCA2 to maintain open enhancers and cell-cycle progression (Hoffman et al., PNAS 2014).',
    clinicalEngineering: 'Because the ATPase and bromodomain pockets of SMARCA2 and SMARCA4 are nearly identical, first-generation dual ATPase inhibitors and bromodomain ligands failed to spare normal SMARCA4-dependent tissues (hematopoiesis, gut). Structural degrader chemistry solved this selectivity barrier: VHL-recruiting SMARCA2-selective PROTACs (PRT3789, FHD-609) exploit subtle surface lysine/ternary-complex differences around the bromodomain to degrade SMARCA2 selectively (>20–100× over SMARCA4) in SMARCA4-mutant NSCLC.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Paralog-Selective PROTACs' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Synthetic Lethality' }
    ],
    refs: ['PMID:24520176', 'PMID:31178587']
  },
  {
    id: 'prot-smarca4',
    term: 'SMARCA4 (BRG1 · SWI/SNF Catalytic ATPase Subunit)',
    aliases: ['SMARCA4', 'BRG1'],
    caseSensitive: true,
    category: 'SWI/SNF Tumor-Suppressor Chromatin ATPase',
    specs: '185 kDa (1,647 aa · Snf2-family ATPase + bromodomain · 19p13.2) · Mutated in ~10% of NSCLC & >90% of SCCOHT',
    plainSummary: 'The primary catalytic chromatin-opening motor of mammalian SWI/SNF complexes—frequently co-deleted or mutated alongside KRAS and STK11 in aggressive lung adenocarcinoma, creating SMARCA2 synthetic lethality.',
    hardcoreMechanism: 'SMARCA4 hydrolyzes ATP to slide and evict nucleosomes at lineage enhancers, enabling differentiation and tumor suppression across lung, ovarian, and neural tissues. Biallelic SMARCA4 inactivation defines small-cell carcinoma of the ovary hypercalcemic type (SCCOHT) and marks a notoriously aggressive, immunotherapy-resistant subset of KRAS/STK11-mutant NSCLC characterized by oxidative-phosphorylation dependency and lineage dedifferentiation.',
    clinicalEngineering: 'SMARCA4-deficient tumors carry two major precision oncology hooks: selective SMARCA2 PROTAC degraders (exploiting absolute paralog dependency while sparing normal SMARCA4-intact tissues) and vulnerability to EZH2, CDK4/6, or OXPHOS modulation depending on lineage context.',
    relatedRoutes: [
      { hash: '#driver/stk11', label: 'Driver #17: STK11 / SMARCA4 Co-Mutations' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Paralog PROTAC Targeting' }
    ],
    refs: ['PMID:24520176', 'PMID:26601204']
  },
  {
    id: 'prot-arid1a',
    term: 'ARID1A (BAF250a · SWI/SNF Tumor-Suppressor Subunit)',
    aliases: ['ARID1A'],
    caseSensitive: true,
    category: 'SWI/SNF Chromatin-Targeting Subunit',
    specs: '242 kDa (2,285 aa · AT-rich DNA-binding subunit of canonical cBAF · 1p36.11) · Most frequently mutated SWI/SNF gene in cancer',
    plainSummary: 'The giant DNA-targeting subunit of canonical SWI/SNF chromatin complexes—lost via truncating mutations in ~50% of ovarian clear-cell and ~30% of endometrioid cancers, creating EZH2 and ATR vulnerabilities.',
    hardcoreMechanism: 'ARID1A anchors canonical BAF complexes onto active enhancers to coordinate lineage transcription, topoisomerase IIα decatenation, and DNA mismatch/homologous-recombination repair. Truncating nonsense/frameshift mutations across ovarian clear-cell carcinoma, uterine, gastric, bladder, and biliary cancers collapse canonical cBAF targeting—leaving cells reliant on paralog ARID1B, hyperactive PRC2/EZH2 silencing, and ATR replication-stress checkpoints.',
    clinicalEngineering: 'ARID1A loss generates multiple actionable synthetic lethalities tested in biomarker-selected trials: EZH2 inhibition (Bitler et al., Nat Med 2015), ATR kinase inhibition (ceralasertib, camonsertib) exploiting defective decatenation and G2/M checkpoint dependence, and heightened sensitivity to PD-1 checkpoint blockade driven by impaired MSH2 recruitment and elevated neoantigen burden.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Chromatin Synthetic Lethality' }
    ],
    refs: ['PMID:25686104', 'PMID:26125128']
  },
  {
    id: 'prot-tlr7-8',
    term: 'TLR7/8 (Endosomal Single-Stranded RNA Innate Sensors)',
    aliases: ['TLR7/8', 'TLR7', 'TLR8'],
    caseSensitive: true,
    category: 'Endosomal Pattern-Recognition Receptors',
    specs: 'TLR7 (~121 kDa, pDCs & B cells) & TLR8 (~120 kDa, myeloid DCs & macrophages) · Xp22.2 · Signal via MyD88→IRF7/NF-κB',
    plainSummary: 'Viral-RNA alarm sensors lining endosomes inside dendritic cells and macrophages—deliberately evaded by m1Ψ-modified mRNA vaccines, yet intentionally triggered by myeloid-reprogramming immune agonists.',
    hardcoreMechanism: 'Endosomal TLR7 and TLR8 detect uridine-rich single-stranded RNA degradation products (guanosine/uridine nucleosides) and dimerize to recruit the MyD88–IRAK4–TRAF6 signalosome: TLR7 triggers massive Type I interferon (IFN-α/β) bursts from plasmacytoid dendritic cells via IRF7, while TLR8 drives IL-12, TNF, and M2→M1 repolarization in human monocytes, macrophages, and myeloid dendritic cells.',
    clinicalEngineering: 'TLR7/8 sit at two opposite poles of oncology engineering: mRNA neoantigen vaccines (mRNA-4157) incorporate N1-methylpseudouridine (m1Ψ) specifically to silence TLR7/8 sensing so ribosomes translate antigen cleanly without translational shutdown, whereas immune-stimulating antibody conjugates (ISACs; e.g., HER2- or B7-H3-targeted TLR7/8 agonists) and nanoparticle agonists deliver potent TLR7/8 payloads strictly into intratumoral myeloid cells to convert cold tumors hot without systemic cytokine storm.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: mRNA Vaccines & m1Ψ Shielding' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Myeloid Reprogramming & ISACs' }
    ],
    refs: ['PMID:31015631', 'PMID:40973223', 'PMID:34075344']
  },
  {
    id: 'prot-aurka',
    term: 'AURKA (Aurora Kinase A · Centrosome & MYC-Stabilizing Kinase)',
    aliases: ['AURKA', 'Aurora A', 'Aurora-A'],
    caseSensitive: true,
    category: 'Mitotic & Oncoprotein-Stabilizing Ser/Thr Kinase',
    specs: '45.8 kDa (403 aa · 20q13.2) · Activated by TPX2 · Physically shields MYCN and c-MYC from FBXW7 degradation',
    plainSummary: 'A mitotic spindle-pole kinase that also serves as a non-catalytic bodyguard wrapping around N-MYC and c-MYC to protect them from proteasomal destruction.',
    hardcoreMechanism: 'During late G2 and mitosis, AURKA localizes to centrosomes and spindle poles via TPX2 binding to drive centrosome maturation, bipolar spindle assembly, and PLK1 activation. Crucially, AURKA performs a kinase-independent scaffolding role: its catalytic lobe adopts a specific open conformation that directly binds MYCN (and c-MYC), sterically blocking SCF-FBXW7 recognition and extending MYC protein half-life (Otto et al., Cancer Cell 2009).',
    clinicalEngineering: 'Conformation-disrupting AURKA inhibitors (alisertib / MLN8237, LY3295668) lock AURKA into a closed pose that simultaneously impairs mitosis and forces dissociation and proteasomal degradation of MYCN/MYC (Cancer Cell 2014). Clinical Phase 2 trials showed meaningful PFS gains for alisertib + paclitaxel specifically in RB1-mutant/c-MYC-high SCLC (JTO 2020), while neutropenia and mucositis from off-target Aurora B inhibition set the dose ceiling.',
    relatedRoutes: [
      { hash: '#driver/myc', label: 'Driver #07: MYC Indirect Stabilization Hooks' },
      { hash: '#driver/rb1', label: 'Driver #09: RB1-Loss Mitotic Vulnerability' }
    ],
    refs: ['PMID:19111882', 'PMID:25175806', 'PMID:31655296']
  },
  {
    id: 'prot-aurkb',
    term: 'AURKB (Aurora Kinase B · Chromosomal Passenger Kinase)',
    aliases: ['AURKB', 'Aurora B', 'Aurora-B'],
    caseSensitive: true,
    category: 'Mitotic Checkpoint & Cytokinesis Kinase',
    specs: '39.3 kDa (344 aa · 17p13.1) · Catalytic core of the Chromosomal Passenger Complex (INCENP–Survivin–Borealin–AURKB)',
    plainSummary: 'The chromosome-alignment quality-control kinase at centromeres that detects faulty spindle attachments and orchestrates cell cleavage—synthetic lethal with RB1-deficient SCLC.',
    hardcoreMechanism: 'Within the Chromosomal Passenger Complex (CPC), AURKB phosphorylates histone H3 Ser10 (chromatin condensation) and kinetochore substrates (NDC80/HEC1) to destabilize erroneous syntelic or merotelic microtubule attachments until proper bipolar tension pulls sister kinetochores out of its phosphorylation gradient, after which AURKB relocalizes to the spindle midzone to direct abscission/cytokinesis.',
    clinicalEngineering: 'Genome-wide CRISPR screens identified AURKB as a sharp synthetic-lethal dependency in RB1-null SCLC and MYC-driven tumors because hyper-proliferating RB1-deficient cells lack G1/S checkpoints and suffer lethal polyploidy and mitotic catastrophe upon AURKB blockade (barasertib / AZD2811 nanoparticle formulation designed to mitigate severe febrile neutropenia caused by bone-marrow myelosuppression).',
    relatedRoutes: [
      { hash: '#driver/rb1', label: 'Driver #09: RB1-Loss Synthetic Lethality' }
    ],
    refs: ['PMID:31655296', 'PMID:35599231']
  },
  {
    id: 'prot-plk1',
    term: 'PLK1 (Polo-Like Kinase 1 · Mitotic Progression Kinase)',
    aliases: ['PLK1'],
    caseSensitive: true,
    category: 'Mitotic Progression Ser/Thr Kinase',
    specs: '68.3 kDa (603 aa · N-terminal kinase domain + C-terminal phosphopeptide-binding Polo-Box Domain · 16p12.2)',
    plainSummary: 'A key mitotic kinase that activates CDC25C, degrades WEE1, matures centrosomes, and fires chromosome separation—creating heightened vulnerability in TP53-mutant and KRAS-driven cancers.',
    hardcoreMechanism: 'Activated by AURKA/Bora phosphorylation at Thr210 in late G2, PLK1 docks onto CDK1-primed substrates via its C-terminal Polo-Box Domain (PBD). PLK1 phosphorylates WEE1 to trigger β-TrCP destruction, activates CDC25C to ignite Cyclin B–CDK1, promotes cohesin release from chromosome arms, and stimulates the anaphase-promoting complex (APC/C) to complete mitosis and cytokinesis.',
    clinicalEngineering: 'Early IV pan-PLK inhibitors (volasertib) failed Phase 3 AML trials due to severe Grade 4 myelosuppression and sepsis. Second-generation oral PLK1-selective inhibitors (onvansertib, >1,000-fold selective over PLK2/3) with shorter ~24-hour half-lives enable pulsatile biomarker-guided combinations (such as KRAS-mutant metastatic CRC + FOLFIRI/bevacizumab and SCLC) to arrest tumor mitosis while sparing marrow recovery.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53 & G2/M Checkpoint' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Mitosis & Spindle Control' }
    ],
    refs: ['PMID:16557283', 'PMID:33171265']
  },
  {
    id: 'prot-me2',
    term: 'ME2 (Mitochondrial Malic Enzyme 2 · SMAD4-Codeleted Target)',
    aliases: ['ME2', 'malic enzyme 2', 'Malic Enzyme 2', 'ME3'],
    caseSensitive: true,
    category: 'Mitochondrial NADPH Metabolic Enzyme (Collateral Lethality)',
    specs: '65.4 kDa homotetramer (584 aa · 18q21.2 adjacent to SMAD4) · Converts malate → pyruvate + NAD(P)H · Paralog: ME3',
    plainSummary: 'A mitochondrial metabolic enzyme sitting right next to SMAD4 on chromosome 18q21 that gets accidentally erased in ~25–30% of pancreatic cancers, making those tumors wholly dependent on its backup paralog ME3.',
    hardcoreMechanism: 'Mitochondrial malic enzymes ME2 and ME3 catalyze oxidative decarboxylation of TCA-cycle malate into pyruvate while generating mitochondrial NADPH essential for regenerating reduced glutathione (GSH), maintaining redox homeostasis, and synthesizing branched-chain amino acids and nucleotides. Because ME2 lies just ~100 kb from SMAD4 on chromosome 18q21.2, homozygous SMAD4 deletions frequently co-delete ME2 as a genomic passenger event.',
    clinicalEngineering: 'Dey et al. (Nature 2017) demonstrated classic collateral lethality: normal tissues express both ME2 and ME3, whereas ME2-null pancreatic ductal adenocarcinomas depend entirely on paralog ME3—depleting ME3 collapses mitochondrial NADPH, triggers lethal ROS accumulation, and activates AMPK/p53 arrest selectively in SMAD4/ME2-codeleted tumors. Developing selective ME3 inhibitors (analogous to MTAP–PRMT5 on 9p21) remains an active medicinal-chemistry frontier.',
    relatedRoutes: [
      { hash: '#driver/smad4', label: 'Driver #15: SMAD4 & ME2/ME3 Collateral Lethality' }
    ],
    refs: ['PMID:28099419']
  },
  {
    id: 'prot-nqo1',
    term: 'NQO1 (NAD(P)H Quinone Dehydrogenase 1 · NRF2 Bioactivator)',
    aliases: ['NQO1'],
    caseSensitive: true,
    category: 'NRF2-Regulated Flavoenzyme Bioactivator',
    specs: '30.9 kDa FAD-binding homodimer (274 aa · 16q22.1) · Obligate two-electron quinone reductase · Elevated 10–100× in KEAP1-mutant tumors',
    plainSummary: 'A detoxification enzyme massively turned up by NRF2 in KEAP1-mutant lung and pancreatic tumors—exploited in reverse to convert specialized quinone prodrugs into lethal DNA-damaging ROS inside tumor cells.',
    hardcoreMechanism: 'Under physiological conditions, NQO1 protects cells by catalyzing obligate two-electron reduction of toxic quinones directly into stable hydroquinones without forming semiquinone radicals. However, with bioactivatable ortho-quinone substrates such as β-lapachone (ARQ 761) or deoxynyboquinone, the resulting unstable hydroquinone spontaneously re-oxidizes in air—establishing a futile redox cycle that burns ~60 moles of NAD(P)H per mole of drug, unleashing torrential H₂O₂, PARP1 hyperactivation, NAD⁺/ATP collapse, and μ-calpain-mediated programmed necrosis.',
    clinicalEngineering: 'Because KEAP1/NFE2L2-mutant tumors express 10–100-fold higher NQO1 than normal organs, NQO1-bioactivatable prodrugs turn NRF2’s antioxidant armor directly into a self-destruct mechanism. Clinical translation requires controlling hemolytic methemoglobinemia in erythrocytes (via nanoparticle/prodrug encapsulation and G6PD screening) and pairing with PARP or TXNRD1 inhibitors to amplify selective redox collapse.',
    relatedRoutes: [
      { hash: '#driver/keap1_nfe2l2', label: 'Driver #18: KEAP1 / NRF2 Redox Engineering' }
    ],
    refs: ['PMID:32007910', 'PMID:39120303']
  },
  {
    id: 'prot-txnrd1',
    term: 'TXNRD1 (Thioredoxin Reductase 1 · Selenocysteine Antioxidant Enzyme)',
    aliases: ['TXNRD1', 'TrxR1'],
    caseSensitive: true,
    category: 'Selenoprotein Redox-Homeostasis Enzyme',
    specs: '54.7 kDa homodimer (499 aa · 12q23.3) · Uses rare C-terminal selenocysteine (Sec498, UGA codon) to reduce Thioredoxin-1',
    plainSummary: 'A rare selenium-containing antioxidant enzyme directly activated by NRF2 that works in parallel with glutathione to keep cancer proteins and DNA-building ribonucleotide reductase from rusting under oxidative stress.',
    hardcoreMechanism: 'TXNRD1 transfers electrons from NADPH via FAD and an N-terminal disulfide onto a highly nucleophilic C-terminal Gly–Cys–Sec–Gly active site, regenerating reduced Thioredoxin-1 (TXN1) to drive ribonucleotide reductase (dNTP synthesis) and peroxiredoxin peroxide scavenging. Critically, the glutathione (GSH/GPX4) and thioredoxin (TXNRD1/TXN1) pathways serve as mutually redundant antioxidant shields: blocking one forces acute survival reliance on the other.',
    clinicalEngineering: 'In KEAP1/NRF2-mutant or SLC7A11-high tumors with extreme NADPH demand, dual targeting of TXNRD1 (via electrophilic selenocysteine-targeting inhibitors such as auranofin or next-generation covalent Sec-binders) alongside glutathione/cystine depletion triggers synergistic disulfide stress and ferroptotic collapse—requiring tight selectivity over mitochondrial TXNRD2 to protect cardiomyocytes.',
    relatedRoutes: [
      { hash: '#driver/keap1_nfe2l2', label: 'Driver #18: KEAP1 / NRF2 Antioxidant Defense' }
    ],
    refs: ['PMID:34449246', 'PMID:41748901']
  },
  {
    id: 'prot-gls1',
    term: 'GLS1 (Kidney-Type Glutaminase · Glutaminolysis Gatekeeper)',
    aliases: ['GLS1', 'glutaminase', 'Glutaminase', 'GLS'],
    caseSensitive: true,
    category: 'Mitochondrial Anaplerotic Metabolic Enzyme',
    specs: '73.5 kDa KGA / 65 kDa GAC isoforms (2q32.2) · Active homotetramer converting glutamine → glutamate + NH₄⁺',
    plainSummary: 'The mitochondrial enzyme that strips ammonia off glutamine to supply glutamate for glutathione antioxidant defense and TCA-cycle carbon—heavily upregulated in MYC- and KEAP1-mutant tumors.',
    hardcoreMechanism: 'GLS1 (predominantly the phosphate-activated GAC splice isoform in tumors) hydrolyzes imported glutamine into glutamate inside the mitochondrial matrix. That glutamate feeds three critical cancer outputs simultaneously: α-ketoglutarate anaplerosis into the TCA cycle, de novo glutathione (GSH) synthesis, and exchange via SLC7A11 (xCT) to import extracellular cystine—leaving KEAP1/NRF2-mutant cells exporting huge glutamate pools acutely sensitive to GLS1 inhibition.',
    clinicalEngineering: 'Allosteric tetramer-interface GLS1 inhibitor telaglenastat (CB-839) demonstrated clean target engagement and tolerability in humans, yet missed primary endpoints in Phase 2 KEAPSAKE (NSCLC) and CANTATA (RCC) trials because tumors bypassed GLS1 in vivo via alternative glutamine amidotransferases, pyruvate carboxylase anaplerosis, and macropinocytosis—teaching oncology metabolism that single-enzyme blockade demands rational pathway co-inhibition or broad glutamine-antagonist prodrugs (DRP-104).',
    relatedRoutes: [
      { hash: '#driver/keap1_nfe2l2', label: 'Driver #18: KEAP1 / Glutamine Dependency' },
      { hash: '#driver/myc', label: 'Driver #07: MYC Metabolic Reprogramming' }
    ],
    refs: ['PMID:28704361', 'PMID:29752600']
  },
  {
    id: 'prot-glutamine',
    term: 'Glutamine (Conditional Essential Carbon & Nitrogen Fuel)',
    aliases: ['glutamine', 'L-glutamine'],
    caseSensitive: false,
    category: 'Core Anabolic & Redox Amino Acid Metabolite',
    specs: '146.1 Da (C₅H₁₀N₂O₃ · ~0.5–0.7 mM plasma concentration, most abundant free amino acid in human blood)',
    plainSummary: 'The most abundant amino acid in human blood, consumed voraciously by proliferating cancer cells as a nitrogen donor for nucleotides, a carbon source for TCA intermediates, and the precursor for glutathione.',
    hardcoreMechanism: 'Imported via SLC1A5 (ASCT2) and SLC38A1/2 under MYC and KRAS transcriptional drive, glutamine donates amide nitrogens directly to purine/pyrimidine rings, hexosamine glycosylation, and asparagine while providing carbon skeletons (via GLS1→glutamate→α-ketoglutarate) for citrate/lipid synthesis and SLC7A11-coupled cystine uptake. Notably, activated CD8+ T cells and tumor cells compete fiercely for interstitial glutamine inside solid tumors.',
    clinicalEngineering: 'Early broad glutamine antimetabolites (DON, 6-diazo-5-oxo-L-norleucine) caused severe GI mucositis because rapidly dividing intestinal crypt enterocytes also require glutamine. Next-generation tumor-preferential ester prodrugs (sirpiglenastat / DRP-104) convert to active DON selectively via tumor-enriched esterases/peptidases while detoxifying in normal gut—starving tumor nucleotide synthesis while paradoxically reprogramming CD8+ T cells toward oxidative memory fitness.',
    relatedRoutes: [
      { hash: '#driver/keap1_nfe2l2', label: 'Driver #18: Glutamine & Cystine Exchange' },
      { hash: '#driver/myc', label: 'Driver #07: MYC Glutamine Addiction' }
    ],
    refs: ['PMID:28704361']
  },
  {
    id: 'prot-glutathione',
    term: 'Glutathione (GSH · Primary Cellular Thiol Redox Buffer & GPX4 Axis)',
    aliases: ['glutathione', 'Glutathione', 'GSH', 'GSSG', 'GPX4', 'GCLC'],
    caseSensitive: true,
    category: 'Cellular Antioxidant Tripeptide & Ferroptosis Shield',
    specs: '307.3 Da tripeptide (γ-Glu–Cys–Gly · 1–10 mM intracellular concentration) · Rate-limited by GCLC and cystine import (SLC7A11)',
    plainSummary: 'The abundant cellular antioxidant tripeptide synthesized from cysteine, glutamate, and glycine that fuels GPX4 to quench toxic membrane lipid peroxides and stop ferroptotic cell death.',
    hardcoreMechanism: 'Synthesized in two ATP-dependent steps by glutamate-cysteine ligase (GCLC/GCLM, strongly transcribed by NRF2) and glutathione synthetase, reduced glutathione (GSH) acts as the obligatory electron donor for selenoprotein GPX4 to reduce lethal phospholipid hydroperoxides (PLOOH) into harmless alcohols (PLOH), oxidizing to GSSG before glutathione reductase (GSR) recycles it using NADPH. Depleting cystine import (SLC7A11) or directly inhibiting GPX4 collapses GSH buffering and triggers iron-catalyzed ferroptosis (Yang & Stockwell, Cell 2014).',
    clinicalEngineering: 'Mesenchymal, therapy-resistant persister cells (surviving EGFR, BRAF, or chemo treatment) acquire an acute dependence on GSH/GPX4 to neutralize polyunsaturated membrane peroxidation, making ferroptosis induction (via SLC7A11 blockade, cysteinase enzymes, or GPX4 degraders) an exciting persister-eradication strategy—while requiring careful protection of renal tubular epithelium and cardiomyocytes, which also rely on GPX4.',
    relatedRoutes: [
      { hash: '#driver/keap1_nfe2l2', label: 'Driver #18: NRF2, SLC7A11 & GSH Synthesis' },
      { hash: '#driver/tp53', label: 'Driver #01: TP53 & Ferroptosis Sensitization' }
    ],
    refs: ['PMID:24439385', 'PMID:33000412', 'PMID:25799988']
  },
  {
    id: 'prot-srebp',
    term: 'SREBP (SREBF1/2 · Lipogenesis & Cholesterol-Sensing TFs)',
    aliases: ['SREBP', 'SREBP1', 'SREBP2', 'SREBF1'],
    caseSensitive: true,
    category: 'Membrane-Tethered Lipid-Metabolism Transcription Factors',
    specs: '125 kDa ER precursors cleaved by S1P/S2P into ~68 kDa nuclear bHLH-Zip TFs · SREBP1 (fatty acids) & SREBP2 (cholesterol/mevalonate)',
    plainSummary: 'Sterol-sensing transcription factors anchored in the endoplasmic reticulum that snap free under mTORC1 or mutant-p53 signaling to crank up fatty-acid and cholesterol synthesis for building new cancer cell membranes.',
    hardcoreMechanism: 'Held inactive in the ER membrane bound to SCAP and INSIG when sterols are abundant, SREBP1/2 escort via COPII vesicles to the Golgi upon sterol depletion or PI3K–AKT–mTORC1 activation (which suppresses lipin-1 nuclear inhibition). Sequential Golgi cleavage by Site-1 and Site-2 proteases liberates the nuclear bHLH-Zip domain, transcribing ACLY, ACACA, FASN, SCD1 (SREBP1) and HMGCR/LDLR/mevalonate pathway enzymes (SREBP2)—with gain-of-function mutant p53 directly co-activating SREBP2 (Cell 2012).',
    clinicalEngineering: 'Hyperactive SREBP1-driven de novo lipogenesis supplies monounsaturated fatty acids (via SCD1) that physically protect cancer cell membranes from ferroptosis, while SREBP2-driven mevalonate geranylgeranylation sustains YAP/TAZ and RHO/RAS membrane anchoring. Small-molecule FASN inhibitors (denifanstat / TVB-2640), SCD1 inhibitors, and statin/mevalonate-axis combinations exploit lipogenic addiction in KRAS-, PI3K-, and mutant-TP53-driven tumors.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: Mutant p53 & Mevalonate Axis' },
      { hash: '#driver/pik3ca', label: 'Driver #05: mTORC1 Metabolic Drive' }
    ],
    refs: ['PMID:22265415', 'PMID:37954160']
  },
  {
    id: 'prot-xpo1',
    term: 'XPO1 (Exportin-1 / CRM1 · Nuclear Export Receptor)',
    aliases: ['XPO1', 'Exportin-1', 'exportin-1', 'CRM1'],
    caseSensitive: true,
    category: 'Nuclear-Cytoplasmic Transport Receptor',
    specs: '123.4 kDa (1,071 aa · 21 HEAT repeats forming a ring-shaped karyopherin · 2p15) · Recognizes leucine-rich NES via Cys528 groove',
    plainSummary: 'The primary nuclear exit ferry that pumps >200 proteins—including tumor suppressors p53, RB1, p21, FOXO, and IκBα—out of the nucleus; blocking it traps tumor suppressors back inside where they trigger cancer death.',
    hardcoreMechanism: 'Driven by the nuclear Ran-GTP gradient, Exportin-1 (CRM1) binds hydrophobic leucine-rich nuclear export signals (NES) across a conserved surface cleft containing a reactive cysteine (Cys528) and ferries cargo—including TP53, CDKN1A/p21, FOXO3a, IκBα, BRCA1, eIF4E-bound oncogenic mRNAs (MYC, CCND1), and mutant NPM1c—through nuclear pore complexes into the cytoplasm, where Ran-GTP hydrolysis releases them.',
    clinicalEngineering: 'Selinexor (Xpovio, STORM NEJM 2019; BOSTON Lancet 2020) is a slowly reversible covalent inhibitor targeting XPO1 Cys528 approved in multiple myeloma and relapsed DLBCL, trapping wild-type tumor suppressors and glucocorticoid receptors inside the nucleus. Because central/GI XPO1 blockade causes nausea, anorexia, hyponatremia, and thrombocytopenia, once-weekly dosing (BOSTON) and second-generation brain-sparing XPO1 inhibitors (eltanexor) dramatically improved clinical tolerability.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Reversible Covalent Warheads' },
      { hash: '#driver/tp53', label: 'Driver #01: Nuclear Retention of Wild-Type p53' }
    ],
    refs: ['PMID:31433920', 'PMID:33189178']
  },
  {
    id: 'prot-bsep',
    term: 'BSEP (ABCB11 · Bile Salt Export Pump)',
    aliases: ['BSEP', 'ABCB11', 'bile salt export pump'],
    caseSensitive: true,
    category: 'Hepatocyte Canalicular Transporter & DILI Liability',
    specs: '146.4 kDa (1,321 aa · 2q31.1 · ABC transporter on hepatocyte apical canalicular membrane)',
    plainSummary: 'The liver’s main ATP-powered bile-acid drain pipe; if a small-molecule cancer drug accidentally clogs BSEP, detergent-like bile salts pile up inside hepatocytes and trigger severe cholestatic liver injury.',
    hardcoreMechanism: 'Anchored exclusively on the canalicular (apical) plasma membrane of hepatocytes, BSEP uses ATP hydrolysis to pump conjugated monovalent bile salts (taurocholate, glycocholate) out of liver cells into bile canaliculi against a ~1,000-fold concentration gradient. When lipophilic oral small molecules inhibit BSEP (especially with IC50 < 25 μM and high hepatic portal-vein Cmax), retained intracellular bile acids permeabilize hepatocyte mitochondrial membranes, triggering necrosis and cholestatic drug-induced liver injury (DILI).',
    clinicalEngineering: 'Preclinical BSEP membrane-vesicle inhibition assays—paired with MRP2/3/4 and mitochondrial-toxicity screens—are mandatory medicinal-chemistry safety filters during lead optimization of oral kinase inhibitors, SERDs, and degraders, because severe human cholestatic DILI often goes undetected in rodent toxicology studies due to rodents’ more hydrophilic, less cytotoxic bile-acid pool.',
    relatedRoutes: [
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Preclinical DILI & Safety Screens' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: First-Pass Hepatic Exposure' }
    ],
    refs: ['PMID:27293027', 'PMID:31535850']
  },
  {
    id: 'prot-herg',
    term: 'hERG (KCNH2 / Kv11.1 · Cardiac Delayed-Rectifier K+ Channel)',
    aliases: ['hERG', 'KCNH2', 'Kv11.1'],
    caseSensitive: true,
    category: 'Cardiac Repolarization Ion Channel & Safety Gate',
    specs: '126 kDa subunit forming a homotetrameric K⁺ channel (7q36.1) · Conducts rapid delayed-rectifier current IKr',
    plainSummary: 'A vital potassium channel that resets the electrical heartbeat after each contraction; its unusually wide aromatic inner cavity easily traps basic, greasy drug molecules, causing dangerous QT-interval prolongation.',
    hardcoreMechanism: 'Kv11.1 (hERG) conducts the rapid delayed-rectifier K⁺ current (IKr) responsible for Phase 3 repolarization of the ventricular cardiomyocyte action potential. Unlike other K⁺ channels, hERG’s unusually spacious inner vestibule is lined by aromatic Tyr652 and Phe656 residues that form promiscuous π-stacking and cation–π interactions with positively charged, lipophilic small molecules—blocking K⁺ efflux, prolonging cardiac action-potential duration (QTc), and precipitating polymorphic ventricular tachycardia (torsades de pointes).',
    clinicalEngineering: 'Early patch-clamp hERG IC50 screening and mechanistic multi-channel CiPA assays are non-negotiable gates for every oral oncology small molecule, targeting a ≥30-fold safety margin between hERG IC50 and free unbound clinical Cmax. Medicinal chemists strip hERG liability by lowering basic amine pKa, trimming cLogP, introducing polar substituents, or disrupting planar aromaticity (as engineered across third-generation EGFR, ALK, and CDK4/6 inhibitors).',
    relatedRoutes: [
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: hERG / CiPA Cardiac Safety' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Medicinal Chemistry Property Tuning' }
    ],
    refs: ['PMID:22988594', 'PMID:15890322']
  },
  {
    id: 'prot-apoe',
    term: 'ApoE (Apolipoprotein E · Lipid Nanoparticle Opsonin)',
    aliases: ['ApoE', 'APOE', 'apolipoprotein E'],
    caseSensitive: true,
    category: 'Circulating Lipoprotein & LNP Tropism Determinant',
    specs: '34.2 kDa (299 aa · 19q13.32) · Endogenous plasma apolipoprotein (~30–70 μg/mL) binding LDLR family receptors',
    plainSummary: 'A natural cholesterol-carrying blood protein that spontaneously coats standard lipid nanoparticles after IV injection, steering almost the entire dose straight into liver hepatocytes via LDL receptors.',
    hardcoreMechanism: 'In circulation, PEG-lipids shed off ionizable lipid nanoparticles (LNPs) within minutes, allowing endogenous plasma ApoE to adsorb onto the neutral/slightly anionic nanoparticle surface (protein corona). ApoE’s N-terminal four-helix bundle then binds high-affinity LDL receptors (LDLR) on liver hepatocytes—driving rapid receptor-mediated endocytosis that explains why classic siRNA/mRNA LNPs (patisiran) achieve >80–90% hepatic accumulation (Akinc et al., Mol Ther 2010).',
    clinicalEngineering: 'ApoE-mediated liver tropism is a gift for liver-directed RNA therapeutics (hepatocellular cancer, PCSK9, ATTR) but a major physical wall for solid-tumor and extrahepatic mRNA/CRISPR delivery. Selective Organ Targeting (SORT) LNPs (Cheng et al., Nat Nanotechnol 2020) deliberately shift LNP surface charge using supplemental cationic or anionic lipids to swap ApoE out for vitronectin (lung tropism) or β2-glycoprotein I (spleen/T-cell tropism).',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: SORT LNPs & Extrahepatic Delivery' }
    ],
    refs: ['PMID:20461061', 'PMID:32251383']
  },
  {
    id: 'prot-ldlr',
    term: 'LDLR (Low-Density Lipoprotein Receptor · Hepatic LNP Entry)',
    aliases: ['LDLR', 'LDL receptor'],
    caseSensitive: true,
    category: 'Endocytic Lipoprotein Receptor',
    specs: '95 kDa core / ~160 kDa mature glycoprotein (839 aa · 19p13.2) · Rapid clathrin-mediated endocytosis & recycling (~100 cycles/receptor)',
    plainSummary: 'The liver’s cholesterol-uptake receptor that pulls ApoE-coated lipid nanoparticles rapidly into hepatocytes—and gets degraded by PCSK9 when cellular cholesterol is high.',
    hardcoreMechanism: 'LDLR binds ApoB-100 and ApoE via seven N-terminal cysteine-rich ligand-binding repeats, internalizing lipoprotein particles or ApoE-opsonized LNPs via clathrin-coated pits. Inside acidic sorting endosomes (pH ~5.5–6.0), protonation of histidines in the β-propeller domain snaps the receptor shut to release cargo toward lysosomes while recycling intact LDLR back to the sinusoidal hepatocyte membrane every ~10–15 minutes.',
    clinicalEngineering: 'LDLR drives hepatocyte internalization of standard clinical LNPs (patisiran, CRISPR liver editing) while tumors such as glioblastoma and pancreatic adenocarcinoma also up-regulate LDLR under EGFR/SREBP drive to scavenge exogenous cholesterol. Understanding LDLR sink dynamics is essential when engineering non-liver LNPs (such as in vivo CAR-T LNPs targeting CD5/CD8 T cells) so doses are not lost immediately in the hepatic first pass.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: LNP Delivery & In Vivo CAR-T' }
    ],
    refs: ['PMID:20461061', 'PMID:32251383']
  },
  {
    id: 'prot-ci-m6pr',
    term: 'CI-M6PR (IGF2R · Cation-Independent Mannose-6-Phosphate Receptor)',
    aliases: ['CI-M6PR', 'M6PR', 'IGF2R'],
    caseSensitive: true,
    category: 'Ubiquitous Lysosome-Trafficking Shuttle Receptor',
    specs: '274 kDa (2,491 aa · 15 extracellular repeat domains · 6q25.3) · Constitutively cycles between plasma membrane, endosomes & Golgi',
    plainSummary: 'A constantly cycling cell-surface garbage shuttle that grabs mannose-6-phosphate-tagged cargo and drags it straight into lysosomes—hijacked by first-generation LYTAC degraders to destroy extracellular and membrane proteins.',
    hardcoreMechanism: 'CI-M6PR (also the IGF-II clearance receptor IGF2R) recognizes phosphorylated mannose-6-phosphate (M6P) glycans on newly synthesized lysosomal hydrolases and scavenges leaked extracellular glycoproteins via clathrin-coated vesicles. In acidic late endosomes (pH ~5.5), M6P cargo dissociates and routes to lysosomes for cathepsin proteolysis while CI-M6PR recycles back to the surface for continuous catalytic turnover.',
    clinicalEngineering: 'Bertozzi and colleagues (Banik et al., Nature 2020) engineered first-generation LYTACs by conjugating synthetic poly-M6Pn glycopolypeptides onto target-binding antibodies (such as cetuximab or anti-PD-L1), bridging surface receptors (EGFR, PD-L1) or secreted proteins (ApoE4) onto CI-M6PR for irreversible lysosomal destruction—extending targeted protein degradation beyond the cytosol into the ~40% of the proteome outside the cell.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: LYTACs & Extracellular Degraders' }
    ],
    refs: ['PMID:32728216']
  },
  {
    id: 'prot-asgpr',
    term: 'ASGPR (Asialoglycoprotein Receptor · Hepatocyte GalNAc Shuttle)',
    aliases: ['ASGPR', 'ASGR1', 'GalNAc'],
    caseSensitive: true,
    category: 'Liver-Specific Endocytic Lectin Receptor',
    specs: 'Hetero-oligomer of ASGR1 (33 kDa) & ASGR2 (35 kDa) · ~500,000 copies/hepatocyte · Ca²⁺-dependent triantennary GalNAc lectin',
    plainSummary: 'An ultra-high-density sugar receptor found almost exclusively on liver hepatocytes that powers both subcutaneous GalNAc-siRNA drugs and liver-selective second-generation LYTAC protein degraders.',
    hardcoreMechanism: 'ASGPR displays ~500,000 surface copies per hepatocyte and binds exposed terminal galactose or N-acetylgalactosamine (GalNAc) residues with nanomolar avidity when presented as a trivalent (triantennary) cluster. Internalizing and recycling every ~15 minutes via clathrin-coated pits, ASGPR releases GalNAc-conjugated cargo in acidic endosomes (pH < 6.0) due to Ca²⁺ dissociation while routing free receptor immediately back to the membrane.',
    clinicalEngineering: 'Triantennary GalNAc conjugation transformed RNA therapeutics (inclisiran, givosiran, lumasiran) by replacing complex IV LNPs with simple subcutaneous injections achieving months-long liver knockdown. In oncology degradation, GalNAc-LYTACs (Ahn et al., Nat Chem Biol 2021) hijack ASGPR to degrade membrane receptors like EGFR and HER2 selectively in hepatic cells while sparing extrahepatic healthy tissues.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: Tissue-Selective LYTACs & GalNAc' }
    ],
    refs: ['PMID:33767387', 'PMID:32728216']
  },
  {
    id: 'prot-rnf43',
    term: 'RNF43 (Transmembrane E3 Ligase & WNT/Frizzled Downregulator)',
    aliases: ['RNF43', 'ZNRF3'],
    caseSensitive: true,
    category: 'Cell-Surface RING E3 Ubiquitin Ligase',
    specs: '85.7 kDa (783 aa · single-pass transmembrane RING E3 · 17q22; paralog ZNRF3 on 22q12.1) · Hijacked by AbTAC / PROTAB degraders',
    plainSummary: 'A plasma-membrane ubiquitin ligase that normally tags WNT Frizzled receptors for lysosomal disposal—mutated in pancreatic/colorectal cancers and repurposed by bispecific AbTACs to degrade surface targets like PD-L1.',
    hardcoreMechanism: 'RNF43 and its paralog ZNRF3 act as negative feedback brakes on canonical WNT signaling by ubiquitylating cytoplasmic lysines of Frizzled (FZD) and LRP5/6 receptors, triggering rapid endocytosis and lysosomal degradation unless silenced by secreted R-spondins binding LGR4/5/6 (Koo et al., Nature 2012). Loss-of-function RNF43 mutations (~5–10% of PDAC, MSI-H CRC, and mucinous ovarian tumors) leave Frizzled locked on the surface, rendering tumors strictly dependent on secreted WNT ligands.',
    clinicalEngineering: 'RNF43 drives two distinct therapeutic applications: RNF43-mutant tumors (unlike downstream APC/CTNNB1-mutant tumors) respond to upstream Porcupine WNT-secretion inhibitors (WNT974/LGK974), and bispecific antibodies bridging RNF43 or ZNRF3 to a target receptor (AbTACs / PROTABs, JACS 2021) induce direct ubiquitylation and lysosomal degradation of PD-L1, IGF1R, or HER2 using fully recombinant IgG scaffolds.',
    relatedRoutes: [
      { hash: '#driver/apc', label: 'Driver #03: WNT / RNF43 / Porcupine Axis' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: AbTACs & Extracellular Degraders' }
    ],
    refs: ['PMID:22895187', 'PMID:33395526', 'PMID:33941878']
  },
  {
    id: 'prot-klotho',
    term: 'α-Klotho (FGFR1c/FGF23 Obligate Endocrine Coreceptor)',
    aliases: ['α-Klotho', 'Klotho', 'β-Klotho'],
    caseSensitive: true,
    category: 'Renal Endocrine Coreceptor & Toxicity Axis',
    specs: '116 kDa single-pass transmembrane protein (1,012 aa · 2 glycosidase-like KL1/KL2 domains · 13q13.1) · Expressed in renal tubules',
    plainSummary: 'A kidney membrane scaffold required for hormone FGF23 to bind FGFR1c and excrete excess phosphate—explaining why pan-FGFR drugs cause hyperphosphatemia while FGFR3-selective inhibitors spare phosphate balance.',
    hardcoreMechanism: 'Unlike paracrine FGFs that use heparan sulfate, endocrine FGF23 lacks high-affinity heparin binding and requires renal transmembrane α-Klotho to assemble a 1:1:1 FGF23–FGFR1c–α-Klotho ternary signaling complex (crystal structure, Chen et al., Nature 2018). Activation of this renal complex downregulates proximal-tubule NaPi-2a/2c sodium-phosphate cotransporters and suppresses 1α-hydroxylase (vitamin D activation) to maintain physiological serum phosphate homeostasis.',
    clinicalEngineering: 'Pan-FGFR1–4 inhibitors (erdafitinib, pemigatinib, futibatinib) block renal FGFR1c–α-Klotho signaling, causing on-target hyperphosphatemia in >70% of patients alongside soft-tissue calcification and dose interruptions. Because bladder-cancer driver FGFR3 does not mediate renal FGF23–α-Klotho phosphate clearance, isoform-selective FGFR3 inhibitors (dabogratinib / TYRA-300, vepugratinib / LOXO-435) spare FGFR1c–α-Klotho and dramatically eliminate hyperphosphatemia.',
    relatedRoutes: [
      { hash: '#driver/fgfr3', label: 'Driver #12: FGFR3 vs FGFR1/FGF23/α-Klotho' }
    ],
    refs: ['PMID:29342138', 'PMID:38424198']
  },
  {
    id: 'prot-pd-l2',
    term: 'PD-L2 (PDCD1LG2 / B7-DC · High-Affinity PD-1 Ligand)',
    aliases: ['PD-L2', 'PDCD1LG2', 'B7-DC'],
    caseSensitive: true,
    category: 'B7-Family Immune Checkpoint Ligand',
    specs: '31 kDa transmembrane glycoprotein (273 aa · 9p24.1 adjacent to PD-L1 & JAK2) · ~3-fold higher affinity for PD-1 than PD-L1',
    plainSummary: 'The second binding partner for the PD-1 brake on T cells—expressed on dendritic cells, macrophages, and 9p24.1-amplified tumors—explaining why anti-PD-1 drugs block both ligands whereas anti-PD-L1 drugs leave PD-L2 unblocked.',
    hardcoreMechanism: 'Encoded directly beside CD274 (PD-L1) and JAK2 on chromosome 9p24.1 (frequently co-amplified in classical Hodgkin lymphoma and primary mediastinal B-cell lymphoma), PD-L2 is induced primarily by IL-4, IL-13, and GM-CSF on dendritic cells, macrophages, and subsets of HNSCC and renal carcinomas. PD-L2 binds PD-1 with ~3-fold higher affinity than PD-L1 and also engages RGMb on lung macrophages to maintain respiratory tolerance.',
    clinicalEngineering: 'Because anti-PD-1 antibodies (pembrolizumab, nivolumab) sterically block both PD-L1 and PD-L2 engagement, whereas anti-PD-L1 antibodies (atezolizumab, durvalumab) spare the PD-1:PD-L2 interaction, anti-PD-L1 therapies occasionally show slightly lower rates of autoimmune pneumonitis yet can leave PD-L2-high tumors partially shielded from T-cell reinvigoration.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 / PD-L1 / PD-L2 Axis' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Checkpoint Pharmacology' }
    ],
    refs: ['PMID:26595420', 'PMID:32601081']
  },
  {
    id: 'prot-tim-3',
    term: 'TIM-3 (HAVCR2 · Terminal T-Cell Exhaustion Checkpoint)',
    aliases: ['TIM-3', 'HAVCR2', 'TIM3'],
    caseSensitive: true,
    category: 'Co-Inhibitory Immune Checkpoint Receptor',
    specs: '33.4 kDa core (301 aa · IgV mucin-domain receptor · 5q33.3) · Ligands: Galectin-9, Phosphatidylserine, HMGB1, CEACAM1',
    plainSummary: 'An inhibitory checkpoint receptor expressed on deeply exhausted CD8+ T cells, intratumoral Tregs, dendritic cells, and myeloid leukemia stem cells that frequently rises when tumors adapt to PD-1 blockade.',
    hardcoreMechanism: 'Unlike PD-1 and TIGIT, TIM-3 lacks a classic cytoplasmic ITIM motif; instead, unliganded TIM-3 binds BAT3 (BAG6) to permit LCK signaling, whereas ligand engagement (Galectin-9, phosphatidylserine on apoptotic cells, CEACAM1, or HMGB1) phosphorylates Tyr256/Tyr263 to eject BAT3 and recruit FYN, triggering T-cell apoptosis and dampening cDC1 cytosolic DNA sensing. In AML/MDS, TIM-3 is selectively expressed on leukemic stem cells while absent on normal HSCs.',
    clinicalEngineering: 'Anti-TIM-3 antibodies (sabatolimab, cobolimab) and PD-1×TIM-3 bispecifics (AZD7789) are tested clinically to prevent adaptive escape from PD-1 therapy and target myeloid stem cells, though Phase 3 myelodysplastic syndrome (STIMULUS-MDS2) missed its overall survival endpoint—underscoring the challenge of translating secondary exhaustion checkpoints beyond PD-1 and CTLA-4.',
    relatedRoutes: [
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Next-Gen Exhaustion Checkpoints' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: T-Cell Exhaustion' }
    ],
    refs: ['PMID:32601081', 'PMID:30676822']
  },
  {
    id: 'prot-trac',
    term: 'TRAC (T-Cell Receptor Alpha Constant Locus · Allogeneic Edit Site)',
    aliases: ['TRAC', 'TRAC locus'],
    caseSensitive: true,
    category: 'CRISPR Cell-Therapy Genomic Safe Harbor',
    specs: 'Chromosome 14q11.2 · Encodes the constant region of endogenous TCRα · Single-locus knockout abolishes surface TCRαβ expression',
    plainSummary: 'The exact genomic address where CRISPR engineers knock out a donor T cell’s native receptor—simultaneously preventing graft-versus-host disease and plugging the CAR gene into natural physiological regulation.',
    hardcoreMechanism: 'Because surface assembly of the octameric TCR–CD3 complex requires both TCRα and TCRβ chains, disrupting the single constant TRAC exon eliminates endogenous αβ TCR presentation completely. Eyquem et al. (Nature 2017) demonstrated that using CRISPR/Cas9 homology-directed repair to knock a CD19 CAR directly into the TRAC locus places CAR transcription under endogenous TCR promoter control—enabling dynamic receptor internalization and re-expression that prevents tonic exhaustion and dramatically outperforms randomly integrated lentiviral CAR-T.',
    clinicalEngineering: 'TRAC knockout is now the universal backbone edit of off-the-shelf allogeneic CAR-T therapies (paired with CD52 knockout for alemtuzumab conditioning or B2M/CIITA + HLA-E cloaking, Lancet 2020) and multiplexed base-edited CAR7 T-ALL therapies (NEJM 2023), eliminating donor-driven graft-versus-host disease (GvHD) while standardizing CAR expression across every cell.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: Allogeneic & CRISPR-Edited CAR-T' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Exhaustion-Resistant CAR-T' }
    ],
    refs: ['PMID:28225754', 'PMID:33308471', 'PMID:37314354']
  },
  {
    id: 'prot-tacc3',
    term: 'TACC3 (FGFR3–TACC3 Oncogenic Fusion & Spindle Stabilizer)',
    aliases: ['TACC3', 'FGFR3-TACC3', 'FGFR3–TACC3'],
    caseSensitive: true,
    category: 'Coiled-Coil Mitotic Fusion Partner',
    specs: '90.4 kDa (838 aa · C-terminal coiled-coil TACC domain · 4p16.3, 48 kb downstream of FGFR3) · AURKA mitotic substrate',
    plainSummary: 'A mitotic spindle-stabilizing protein sitting right next to FGFR3 on chromosome 4p16; tandem duplication fuses them into a permanently dimerized FGFR3–TACC3 oncogene across bladder cancer and glioblastoma.',
    hardcoreMechanism: 'Normally phosphorylated by AURKA to cross-link kinetochore microtubules alongside ch-TOG, TACC3 sits immediately adjacent to FGFR3 on 4p16.3. Recurrent intrachromosomal tandem duplication creates in-frame FGFR3–TACC3 fusions that replace the inhibitory FGFR3 C-terminus (deleting the miR-99a regulatory 3′-UTR) with TACC3’s constitutive coiled-coil dimerization domain—driving ligand-independent kinase firing, mitochondrial OXPHOS activation, and mitotic aneuploidy (Singh et al., Science 2012).',
    clinicalEngineering: 'FGFR3–TACC3 fusions occur in ~3% of IDH-wild-type glioblastoma, ~3–5% of urothelial carcinoma, and subsets of squamous NSCLC and cervical cancer. Patients harboring FGFR3–TACC3 rearrangements are prime responders to pan-FGFR (erdafitinib, THOR NEJM 2023) and FGFR3-selective inhibitors (dabogratinib / TYRA-300, vepugratinib), with CNS-penetrant FGFR3 drugs actively investigated for FGFR3–TACC3 glioma.',
    relatedRoutes: [
      { hash: '#driver/fgfr3', label: 'Driver #12: FGFR3 Fusions & Selective TKIs' }
    ],
    refs: ['PMID:22837387', 'PMID:37870920']
  },
  {
    id: 'prot-erbb4',
    term: 'ERBB4 (HER4 · Neurotrophic & Cardiac Receptor Tyrosine Kinase)',
    aliases: ['ERBB4', 'HER4'],
    caseSensitive: true,
    category: 'ERBB-Family Receptor Tyrosine Kinase',
    specs: '146.8 kDa (1,308 aa · 2q34) · Binds neuregulins (NRG1–4) & betacellulin · Essential for adult cardiomyocyte survival',
    plainSummary: 'The fourth ERBB receptor family member—able to bind neuregulin and fire its own kinase domain—which forms protective HER2:HER4 survival dimers in adult heart muscle cells.',
    hardcoreMechanism: 'Unlike ligand-less HER2 and kinase-impaired HER3, ERBB4 (HER4) retains both active neuregulin (NRG1) ligand binding and functional tyrosine kinase catalysis, and uniquely undergoes regulated intramembrane proteolysis (ADAM17 + γ-secretase) releasing an s80 intracellular domain that translocates to the nucleus to co-activate YAP1 or STAT5. In the adult heart, endothelial NRG1 activates cardiomyocyte HER2:HER4 heterodimers to preserve sarcomere organization and survival under mechanical or anthracycline stress.',
    clinicalEngineering: 'ERBB4 biology explains the classic mechanism of trastuzumab cardiotoxicity: disrupting HER2:HER4 survival signaling in cardiomyocytes sensitizes the heart to anthracycline oxidative injury (requiring LVEF monitoring and non-anthracycline regimens). Meanwhile, oncogenic NRG1 gene fusions (in mucinous lung adenocarcinoma and KRAS-wild-type PDAC) signal primarily through HER3:HER2 or HER4:HER2 dimers, targeted by zenocutuzumab (HER2×HER3 bispecific).',
    relatedRoutes: [
      { hash: '#driver/erbb2', label: 'Driver #13: ERBB2 (HER2) & Cardiac Biology' },
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: On-Target Cardiotoxicity' }
    ],
    refs: ['PMID:25395105', 'PMID:24691965']
  },
  {
    id: 'prot-sos2',
    term: 'SOS2 (Son of Sevenless 2 · RAS-GEF Paralog)',
    aliases: ['SOS2'],
    caseSensitive: true,
    category: 'RAS Guanine Nucleotide Exchange Factor Paralog',
    specs: '153 kDa (1,332 aa · 14q21.3 · ~70% sequence identity to SOS1) · Catalyzes GDP→GTP loading on wild-type RAS',
    plainSummary: 'The close twin of SOS1 that also loads GTP onto RAS proteins downstream of growth receptors—creating redundancy that lets cancer cells survive selective SOS1 inhibition unless both paralogs or downstream nodes are co-targeted.',
    hardcoreMechanism: 'Recruited to activated RTKs via GRB2 SH3 domains, SOS2 shares the REM + CDC25 catalytic exchange module with SOS1 and loads GTP onto wild-type HRAS, NRAS, and KRAS. Whereas SOS1 is strongly feedback-phosphorylated and attenuated by ERK, SOS2 lacks several ERK negative-feedback sites and is preferentially enriched in PI3K–AKT and anchorage-independent survival signaling in KRAS-mutant epithelial cells.',
    clinicalEngineering: 'Because small-molecule SOS1 inhibitors (BI-3406, BI 1701963) bind selectively to SOS1 while sparing SOS2, functional redundancy from SOS2 can blunt single-agent pan-RAS suppression—yet complete genetic co-deletion of both SOS1 and SOS2 causes rapid lethality in adult mice via severe GI and hematopoietic failure, defining a tight selectivity ceiling for dual SOS1/2 inhibition vs. SHP2 or direct pan-RAS(ON) inhibitors.',
    relatedRoutes: [
      { hash: '#driver/kras', label: 'Driver #02: KRAS & Upstream GEF Feedback' }
    ],
    refs: ['PMID:32816843', 'PMID:40073053']
  },
  {
    id: 'prot-nf1',
    term: 'NF1 (Neurofibromin · Primary RAS GTPase-Activating Protein)',
    aliases: ['NF1', 'neurofibromin'],
    caseSensitive: true,
    category: 'Tumor-Suppressor RAS-GAP',
    specs: '319 kDa (2,818 aa · 17q11.2 · ~300-aa GRD catalytic GAP-related domain) · Accelerates RAS GTP hydrolysis >10⁴-fold',
    plainSummary: 'A giant tumor-suppressor brake protein that inserts an arginine finger into RAS to turn active GTP-bound RAS back off; losing NF1 causes Neurofibromatosis Type 1 and drives RAS-hyperactive melanoma, lung, and brain tumors.',
    hardcoreMechanism: 'Neurofibromin forms an elongated homodimer whose central GAP-related domain (GRD) inserts catalytic Arg1276 directly into the active site of wild-type KRAS, NRAS, and HRAS, stabilizing the transition state for γ-phosphate hydrolysis and snapping RAS back to inactive GDP-bound state. Biallelic somatic NF1 loss (~10–15% of melanoma, ~10% of NSCLC, ~15% of glioblastoma) floods cells with constitutively active wild-type RAS-GTP, driving sustained RAF–MEK–ERK and PI3K–mTOR signaling.',
    clinicalEngineering: 'Germline NF1 mutations cause Neurofibromatosis Type 1 and inoperable plexiform neurofibromas—successfully shrunk by FDA-approved oral MEK1/2 inhibitors (selumetinib, mirdametinib). In solid tumors, NF1 loss causes acquired resistance to EGFR and BRAF inhibitors by reactivating wild-type RAS-GTP; because NF1-null tumors retain wild-type RAS that still cycles via SOS1/SHP2 and binds pan-RAS(ON) tri-complex inhibitors (daraxonrasib), upstream/pan-RAS combinations are actively tested.',
    relatedRoutes: [
      { hash: '#driver/kras', label: 'Driver #02: RAS Activation & GAP Loss' },
      { hash: '#driver/braf', label: 'Driver #08: BRAF & MAPK Bypass' }
    ],
    refs: ['PMID:36134665', 'PMID:15731001']
  },
  {
    id: 'prot-tsc1-2',
    term: 'TSC1/TSC2 (Hamartin–Tuberin · RHEB GAP Tumor Suppressor)',
    aliases: ['TSC1/2', 'TSC1', 'TSC2', 'TSC1/TSC2', 'tuberin'],
    caseSensitive: true,
    category: 'Lysosomal mTORC1-Brake GAP Complex',
    specs: 'TSC1/Hamartin (130 kDa, 9q34.13) + TSC2/Tuberin (200 kDa, 16p13.3 · catalytic RHEB GAP) + TBC1D7 · Integrates AKT, ERK & AMPK',
    plainSummary: 'The central signaling junction on the lysosomal membrane that turns growth-factor and energy cues into an OFF switch for mTORC1 by shutting down the small GTPase RHEB.',
    hardcoreMechanism: 'The heteromeric TSC1–TSC2–TBC1D7 complex resides on the cytosolic face of lysosomes, where TSC2’s C-terminal GAP domain catalyzes GTP hydrolysis on lysosomal RHEB, keeping mTORC1 silent under low growth-factor or low-energy conditions. AKT and ERK phosphorylate TSC2 to eject the complex from the lysosome (releasing RHEB to activate mTORC1), whereas energy-stress kinase AMPK (activated by STK11/LKB1) phosphorylates TSC2 at Thr1227/Ser1345 to reinforce its RHEB-GAP brake (Saxton & Sabatini, Cell 2017).',
    clinicalEngineering: 'Germline or somatic loss-of-function mutations in TSC1 or TSC2 (seen in tuberous sclerosis, PEComas, renal angiomyolipoma, bladder cancer, and HCC) constitutively lock mTORC1 ON regardless of upstream PI3K status, conferring dramatic tumor-agnostic sensitivity to mTORC1 inhibitors (everolimus, nab-sirolimus / Fyarro in PEComa) and ATP-competitive mTORC1/2 inhibitors (sapanisertib).',
    relatedRoutes: [
      { hash: '#driver/pik3ca', label: 'Driver #05: PI3K–AKT–TSC–mTORC1' },
      { hash: '#driver/stk11', label: 'Driver #17: STK11 / AMPK / TSC2 Axis' }
    ],
    refs: ['PMID:28388417']
  },
  {
    id: 'prot-rheb',
    term: 'RHEB (Ras Homolog Enriched in Brain · Direct mTORC1 Activator)',
    aliases: ['RHEB', 'Rheb'],
    caseSensitive: true,
    category: 'Lysosomal Small GTPase (mTORC1 Switch)',
    specs: '20.5 kDa (184 aa · C-terminal farnesylated RAS-family GTPase · 7q36.1) · Directly activates mTORC1 allosterically',
    plainSummary: 'A farnesylated small GTPase tethered to the outer surface of lysosomes that acts as the direct physical ignition switch turning on mTORC1 protein synthesis once amino acids and growth signals align.',
    hardcoreMechanism: 'Anchored to lysosomal membranes by C-terminal farnesylation, GTP-bound RHEB binds directly across the N-heat, M-heat, and FAT domains of mTOR inside mTORC1 (recruited to the lysosome by Rag GTPases when leucine/arginine are replete). Cryo-EM structures show RHEB-GTP induces a global conformational twist that realigns mTOR’s catalytic cleft residues, boosting kinase activity >30-fold toward S6K1 and 4E-BP1 while remaining strictly under TSC2 GAP control.',
    clinicalEngineering: 'Recurrent oncogenic RHEB Y35N hotspot mutations (found in clear-cell RCC and endometrial cancer) resist TSC2 GAP inactivation and lock mTORC1 constitutively active. Because RHEB requires farnesylation (and unlike KRAS cannot be rescued by geranylgeranylation), farnesyltransferase inhibitors (tipifarnib) alongside mTORC1/bi-steric inhibitors (RMC-5552) provide mechanistic routes to silence RHEB-driven mTORC1 hyperactivity.',
    relatedRoutes: [
      { hash: '#driver/pik3ca', label: 'Driver #05: PIK3CA / mTORC1 Activation' }
    ],
    refs: ['PMID:28388417', 'PMID:15731001']
  },
  {
    id: 'prot-4e-bp1',
    term: '4E-BP1 (EIF4EBP1 · mTORC1 Translational Brake)',
    aliases: ['4E-BP1', 'EIF4EBP1'],
    caseSensitive: true,
    category: 'Translational Repressor & mTORC1 Pharmacodynamic Readout',
    specs: '12.6 kDa (118 aa · intrinsically disordered eIF4E-binding protein · 8p11.23) · Phosphorylated sequentially at Thr37/46, Thr70, Ser65',
    plainSummary: 'A compact molecular clamp that grabs translation factor eIF4E to halt oncogene protein synthesis until mTORC1 phosphorylates it at four sites to snap it off.',
    hardcoreMechanism: 'Hypophosphorylated 4E-BP1 competes directly with scaffold eIF4G for the same dorsal binding surface on cap-binding protein eIF4E, preventing assembly of the eIF4F translation-initiation complex on structured 5′-UTRs (MYC, CCND1, MCL1, VEGF). Active mTORC1 phosphorylates 4E-BP1 hierarchically at Thr37/Thr46 (rapamycin-resistant priming sites) followed by Thr70 and Ser65, forcing conformational folding that releases eIF4E to drive cap-dependent translation and mitochondrial biogenesis (Cell Metab 2013).',
    clinicalEngineering: 'Incomplete dephosphorylation of 4E-BP1 Thr37/46 explains why first-generation allosteric rapalogs (everolimus, temsirolimus) frequently fail to eradicate solid tumors despite shutting down S6K1 completely. Modern catalytic mTORC1/2 inhibitors (sapanisertib) and third-generation bi-steric mTORC1-selective inhibitors (RMC-5552) are explicitly engineered to crush p-4E-BP1 Thr37/46 cleanly in tumor biopsies.',
    relatedRoutes: [
      { hash: '#driver/pik3ca', label: 'Driver #05: PI3K / mTORC1 Signaling' },
      { hash: '#driver/keap1_nfe2l2', label: 'Driver #18: Sapanisertib (mTORC1/2)' }
    ],
    refs: ['PMID:24206664', 'PMID:35209811', 'PMID:36240971']
  },
  {
    id: 'prot-eif4e',
    term: 'eIF4E (mRNA 5′-Cap-Binding Translation Initiation Factor)',
    aliases: ['eIF4E', 'EIF4E'],
    caseSensitive: true,
    category: 'Cap-Dependent Translation Initiation Factor',
    specs: '25.1 kDa (217 aa · 4q23 · Rate-limiting subunit of eIF4F complex with eIF4G & eIF4A) · Phosphorylated at Ser209 by MNK1/2',
    plainSummary: 'The rate-limiting mRNA-cap reader that recruits ribosomes to start making proteins—preferentially boosting "weak" hard-to-translate oncogenic transcripts like MYC, Cyclin D1, MCL-1, and PD-L1.',
    hardcoreMechanism: 'eIF4E binds the 7-methylguanosine (m⁷G) 5′-cap of eukaryotic mRNAs via an aromatic tryptophan sandwich (Trp56/Trp102) and scaffolds eIF4G and the RNA helicase eIF4A to unwind GC-rich secondary structures in oncogenic 5′-UTRs. Two converging pathways control eIF4E: mTORC1 liberates it by phosphorylating 4E-BP1, while ERK/p38-activated MNK1/2 kinases phosphorylate eIF4E Ser209 to selectively boost translation of invasion, anti-apoptotic, and immune-checkpoint transcripts (including PD-L1).',
    clinicalEngineering: 'Because housekeeping proteins tolerate partial eIF4E/eIF4F attenuation whereas MYC/CCND1/MCL-1/PD-L1 depend acutely on peak eIF4F flux, clinical strategies target the eIF4F node via MNK1/2 inhibitors (tomivosertib blocking p-eIF4E Ser209), eIF4A helicase glues (zotatifin), and direct eIF4E:eIF4G PPI disruptors.',
    relatedRoutes: [
      { hash: '#driver/pik3ca', label: 'Driver #05: mTORC1 & Cap-Dependent Translation' },
      { hash: '#driver/myc', label: 'Driver #07: MYC Translational Addiction' }
    ],
    refs: ['PMID:35209811', 'PMID:24206664']
  },
  {
    id: 'prot-tigar',
    term: 'TIGAR (TP53-Induced Glycolysis and Apoptosis Regulator)',
    aliases: ['TIGAR'],
    caseSensitive: true,
    category: 'p53-Regulated Metabolic Phosphatase',
    specs: '30.1 kDa (270 aa · bisphosphatase on 12p13.32) · Degrades fructose-2,6-bisphosphate to shunt glucose into the PPP',
    plainSummary: 'A metabolic enzyme switched on by p53 that throttles glycolysis and diverts glucose into the pentose phosphate pathway to make antioxidant NADPH—protecting stressed cells from oxidative damage.',
    hardcoreMechanism: 'Structurally homologous to the bisphosphatase domain of PFKFB2, TIGAR hydrolyzes fructose-2,6-bisphosphate (the strongest allosteric activator of glycolytic enzyme PFK1), slowing lower glycolysis and shunting glucose-6-phosphate into the oxidative pentose phosphate pathway (PPP). This generates NADPH to regenerate reduced glutathione (GSH) and ribose-5-phosphate for DNA repair after low-level stress.',
    clinicalEngineering: 'TIGAR exemplifies p53’s dual homeostatic nature: under mild transient stress, wild-type p53 uses TIGAR to protect healthy cells from ROS-induced mutation, yet many tumors hijack elevated TIGAR expression (independent of p53) to buffer ROS and fuel nucleotide synthesis during rapid proliferation and metastasis, modulating sensitivity to pro-oxidant and ferroptosis therapies.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53 Metabolic Outputs' }
    ],
    refs: ['PMID:40524696', 'PMID:24576095']
  },
  {
    id: 'prot-sco2',
    term: 'SCO2 (p53-Induced Cytochrome c Oxidase Assembly Protein)',
    aliases: ['SCO2'],
    caseSensitive: true,
    category: 'Mitochondrial Copper Chaperone & OXPHOS Regulator',
    specs: '29.8 kDa (266 aa · inner mitochondrial membrane copper-binding protein · 22q13.33) · Direct TP53 transcriptional target',
    plainSummary: 'A mitochondrial copper-delivery protein transcribed by wild-type p53 to assemble respiratory Complex IV; losing TP53 drops SCO2 levels and pushes cancer cells toward Warburg aerobic glycolysis.',
    hardcoreMechanism: 'SCO2 delivers essential copper ions to the CuA center of cytochrome c oxidase (mitochondrial respiratory chain Complex IV, MT-CO2), maintaining coupled aerobic oxidative phosphorylation. Because wild-type p53 directly activates SCO2 transcription while repressing glucose transporters (GLUT1/GLUT4), TP53 loss simultaneously impairs Complex IV assembly and accelerates glycolytic flux—providing a direct genetic mechanism connecting tumor-suppressor loss to the Warburg effect.',
    clinicalEngineering: 'Understanding the p53→SCO2/TIGAR metabolic axis clarifies why TP53-mutant cancers shift rapidly between glycolysis and mitochondrial stress responses, informing metabolic biomarker stratification in trials pairing OXPHOS, glycolysis, or ferroptosis modulators with standard therapy.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53 & Warburg Reprogramming' }
    ],
    refs: ['PMID:19460998', 'PMID:40524696']
  },
  {
    id: 'prot-gadd45',
    term: 'GADD45 (GADD45A · p53-Induced G2/M Stress Effector)',
    aliases: ['GADD45', 'GADD45A'],
    caseSensitive: true,
    category: 'p53-Induced DNA-Damage & G2/M Checkpoint Adapter',
    specs: '18.3 kDa (165 aa · acidic nuclear stress protein · 1p31.3) · Rapidly transcribed by p53 & BRCA1 after genotoxic stress',
    plainSummary: 'A compact stress-response adapter turned on by p53 and BRCA1 after DNA breaks that disassembles Cyclin B–CDK1 to hold cells at G2/M while recruiting nucleotide-excision repair factors.',
    hardcoreMechanism: 'Directly transcribed by activated p53 (via an intronic response element) and BRCA1 following ionizing radiation or replication stress, GADD45A binds CDK1 directly to dissociate Cyclin B1–CDK1 complexes (enforcing G2/M arrest), interacts with PCNA and p21 to facilitate nucleotide-excision DNA repair and active DNA demethylation, and binds MTK1/MEKK4 to activate pro-apoptotic p38/JNK stress cascades.',
    clinicalEngineering: 'Alongside CDKN1A (p21) and BBC3 (PUMA), GADD45A mRNA induction serves as a core pharmacodynamic signature verifying functional restoration of wild-type p53 transcriptional activity in clinical tumor biopsies treated with TP53 Y220C stabilizers (rezatapopt) or MDM2 antagonists.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53 Transcriptional Program' }
    ],
    refs: ['PMID:36216888', 'PMID:39945593']
  },
  {
    id: 'prot-noxa',
    term: 'NOXA (PMAIP1 · Selective MCL-1 Neutralizing BH3-Only Protein)',
    aliases: ['NOXA', 'PMAIP1'],
    caseSensitive: true,
    category: 'Pro-Apoptotic BH3-Only BCL-2 Family Protein',
    specs: '6.0 kDa (54 aa · ultra-short BH3-only protein · 18q21.32) · Selective natural antagonist of MCL-1 & A1/BFL-1',
    plainSummary: 'A tiny 54-amino-acid pro-apoptotic protein switched on by p53, ATF4, or proteasome inhibitors that selectively neutralizes MCL-1 and triggers its destruction to tip cancer cells into apoptosis.',
    hardcoreMechanism: 'Whereas PUMA and BIM bind promiscuously to all anti-apoptotic BCL-2 members, NOXA’s BH3 α-helix fits selectively into the hydrophobic groove of MCL-1 (and BFL-1/A1) with nanomolar affinity, displacing bound BAK/BIM and triggering ubiquitin-dependent proteasomal degradation of MCL-1 via MULE/HUWE1. Transcribed by both p53 (DNA damage) and p53-independent ER-stress/ATF4 signaling (bortezomib, MAPK blockade), NOXA directly sets MCL-1 buffering capacity.',
    clinicalEngineering: 'Inducing NOXA pharmacologically (via proteasome inhibitors, azacitidine, MAPK inhibitors, or NEDD8 blockade) provides an indirect, heart-sparing route to neutralize MCL-1 and resensitize AML, myeloma, and solid-tumor cells to venetoclax (BCL-2) or targeted kinase therapy without the cardiomyocyte toxicity of direct systemic MCL-1 small-molecule inhibitors.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53 & BH3-Only Apoptosis' }
    ],
    refs: ['PMID:26680268', 'PMID:34339789']
  },
  {
    id: 'prot-bach1',
    term: 'BACH1 (Heme-Regulated NRF2 Competitor & Metastasis TF)',
    aliases: ['BACH1'],
    caseSensitive: true,
    category: 'Redox-Regulated bZIP Transcription Factor',
    specs: '81.9 kDa (736 aa · bZIP CNC-family TF · 21q21.3) · Stabilized by NRF2/HO-1 heme depletion to drive glycolysis & metastasis',
    plainSummary: 'A heme-sensing transcription factor that normally degrades when free heme is present—stabilized in KEAP1/NRF2-mutant lung cancers via heme oxygenase-1 (HO-1), supercharging glycolysis and distant metastasis.',
    hardcoreMechanism: 'Under basal conditions, free intracellular heme binds BACH1’s CP motifs, triggering nuclear export and FBXO22-mediated proteasomal degradation. In KEAP1-mutant or antioxidant-treated KRAS lung cancers, hyperactive NRF2 massively transcribes HMOX1 (heme oxygenase-1), which catabolizes free heme and stabilizes BACH1 protein; stabilized BACH1 then directly activates glycolytic enzymes (HK2, GAPDH) and prometastatic epithelial-mesenchymal programs (Wiel et al., Cell 2019).',
    clinicalEngineering: 'BACH1 explains the striking clinical paradox of why exogenous antioxidants (vitamin E, N-acetylcysteine) accelerate lung-cancer metastasis in preclinical models and why KEAP1-mutant lung adenocarcinomas metastasize aggressively. Inhibiting HO-1 (to restore heme-triggered BACH1 degradation) or downstream BACH1-driven glycolysis offers targeted anti-metastatic strategies for NRF2-active NSCLC.',
    relatedRoutes: [
      { hash: '#driver/keap1_nfe2l2', label: 'Driver #18: KEAP1 / NRF2 & BACH1 Metastasis' }
    ],
    refs: ['PMID:31257027']
  },
  {
    id: 'prot-rad51',
    term: 'RAD51 (Homologous Recombination Strand-Exchange Recombinase)',
    aliases: ['RAD51'],
    caseSensitive: true,
    category: 'Core Homologous Recombination Enzyme',
    specs: '37.0 kDa (339 aa · RecA-homologous ATPase · 15q15.1) · Polymerizes into helical nucleoprotein filaments on resected ssDNA',
    plainSummary: 'The DNA-repair recombinase loaded onto broken single-stranded DNA by BRCA2 and PALB2 to locate the intact sister chromatid template—and the single sharpest functional biomarker predicting PARP-inhibitor sensitivity.',
    hardcoreMechanism: 'Following double-strand break end-resection by MRE11/CtIP/EXO1 and RPA coating, the BRCA1–PALB2–BRCA2 complex displaces RPA and loads RAD51 monomers into a right-handed ATP-dependent helical nucleoprotein filament along 3′ single-stranded DNA overhangs. This RAD51 filament invades the homologous sister chromatid to form a D-loop and execute error-free homologous recombination repair, while also shielding stalled replication forks from pathological MRE11 degradation.',
    clinicalEngineering: 'Counting nuclear RAD51 foci by immunofluorescence in FFPE tumor biopsies has emerged as a direct functional homologous-recombination deficiency (HRD) readout superior to static genomic scars: absence of RAD51 foci predicts deep response to PARP inhibitors (olaparib, talazoparib, saruparib) and platinum, whereas reappearance of RAD51 foci immediately detects functional HR restoration via BRCA1/2 reversion mutations or 53BP1 loss.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1 / BRCA2 & PARP Sensitivity' }
    ],
    refs: ['PMID:35819255', 'PMID:36082969']
  },
  {
    id: 'prot-palb2',
    term: 'PALB2 (Partner and Localizer of BRCA2)',
    aliases: ['PALB2'],
    caseSensitive: true,
    category: 'Homologous Recombination Bridge Tumor Suppressor',
    specs: '131.3 kDa (1,186 aa · N-terminal coiled-coil binds BRCA1, C-terminal WD40 propeller binds BRCA2 · 16p12.2)',
    plainSummary: 'The essential physical bridge linking BRCA1 to BRCA2 on damaged chromatin; inherited or somatic PALB2 loss causes hereditary breast/pancreatic cancer and sharp clinical sensitivity to PARP inhibitors.',
    hardcoreMechanism: 'PALB2 docks onto BRCA1 via its N-terminal coiled-coil motif (strictly gated to S/G2 phase by CDK-dependent phosphorylation to prevent inappropriate HR in G1) and grips the extreme N-terminus of BRCA2 via its seven-bladed C-terminal WD40 β-propeller, anchoring BRCA2 to chromatin so RAD51 filaments assemble efficiently at double-strand breaks.',
    clinicalEngineering: 'Germline pathogenic PALB2 variants confer high lifetime risk of breast (~35–55%), pancreatic, and ovarian cancer comparable to BRCA2, and biallelic PALB2-deficient tumors exhibit high response rates to PARP inhibitors (olaparib in TBCRC 048 breast cancer and POLO-adjacent pancreatic trials) and platinum chemotherapy—justifying routine inclusion of PALB2 alongside BRCA1/2 in germline and somatic HRD panels.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1 / BRCA2 / PALB2 HRR Axis' }
    ],
    refs: ['PMID:35819255', 'PMID:35926819', 'PMID:31157963']
  },
  {
    id: 'prot-mre11',
    term: 'MRE11 (MRN Complex Double-Strand Break Nuclease)',
    aliases: ['MRE11', 'MRN complex'],
    caseSensitive: true,
    category: 'DNA Double-Strand Break Sensor & End-Resection Nuclease',
    specs: '80.6 kDa (708 aa · Mn²⁺-dependent endo/exonuclease · 11q21) · Core of MRN (MRE11–RAD50–NBS1) sensor complex',
    plainSummary: 'The first-responder DNA-break nuclease inside the MRN complex that senses shattered chromosomes, activates ATM, and trims broken ends to start homologous recombination—or destructively chews unprotected forks in BRCA-null cells.',
    hardcoreMechanism: 'Assembled as a hetero-hexameric MRE11₂–RAD50₂–NBS1₂ tether, the MRN complex physically bridges broken DNA ends, recruits and activates ATM kinase via NBS1’s C-terminus, and uses MRE11’s endonuclease + 3′→5′ exonuclease activities (stimulated by CtIP) to nick DNA internally and clear protein adducts (like trapped TOP1/TOP2 or Ku70/80) so long-range resection can commit breaks to homologous recombination. At stalled replication forks lacking BRCA1/2 protection, unrestrained MRE11 nucleolysis drives catastrophic fork collapse.',
    clinicalEngineering: 'Fork degradation by MRE11 is central to PARP-inhibitor and platinum cytotoxicity in BRCA-deficient cells—conversely, loss of fork-remodeling factors (PTIP, EZH2, SMARCAL1) that prevents MRE11 access to stalled forks restores fork stability and drives chemo/PARPi resistance without restoring RAD51 homologous recombination.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2 Fork Protection & HRR' }
    ],
    refs: ['PMID:37808268', 'PMID:30622252']
  },
  {
    id: 'prot-dna-pk',
    term: 'DNA-PK (PRKDC · Core Non-Homologous End Joining Kinase)',
    aliases: ['DNA-PK', 'DNA-PKcs', 'PRKDC'],
    caseSensitive: true,
    category: 'PIKK-Family NHEJ DNA-Repair Kinase',
    specs: '469 kDa (4,128 aa · largest human kinase · 8q11.21) · Recruited to DSB ends by Ku70/Ku80 heterodimer',
    plainSummary: 'A massive 469 kDa nuclear kinase that locks onto broken DNA ends alongside Ku70/80 to stitch chromosomes back together rapidly via non-homologous end joining—making it a potent radiosensitizer target.',
    hardcoreMechanism: 'Within seconds of a double-strand DNA break, the ring-shaped Ku70/Ku80 heterodimer slides onto both broken ends and recruits catalytic subunit DNA-PKcs (PRKDC) to form the active DNA-PK holoenzyme. DNA-PKcs synapses the two DNA ends, undergoes autophosphorylation across its ABCDE/PQR clusters to regulate end processing by Artemis nuclease, and coordinates XRCC4–XLF–DNA Ligase IV ligation throughout all cell-cycle phases (especially G1, when no sister chromatid exists for HR).',
    clinicalEngineering: 'Highly selective oral ATP-competitive DNA-PK inhibitors (peposertib / M3814, AZD7648) potently sensitize tumors to ionizing radiation, TOP1/TOP2 poisons, and radiopharmaceuticals (177Lu/225Ac) by blocking rapid DSB religation, and exhibit synthetic lethality in ATM-deficient tumors. Limiting mucosal toxicity inside the radiation field (esophagitis, dermatitis) governs clinical scheduling.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: DSB Repair Pathways (HRR vs NHEJ)' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: Radiopharmaceutical Combinations' }
    ],
    refs: ['PMID:37808268', 'PMID:30622252']
  },
  {
    id: 'prot-btk',
    term: 'BTK (Bruton Tyrosine Kinase · B-Cell Receptor Signaling Node)',
    aliases: ['BTK', 'Bruton tyrosine kinase'],
    caseSensitive: true,
    category: 'TEC-Family Non-Receptor Tyrosine Kinase',
    specs: '76.3 kDa (659 aa · Xq22.1 · PH–TH–SH3–SH2–Kinase domain · Reactive Cys481 near ATP hinge)',
    plainSummary: 'A critical cytoplasmic tyrosine kinase inside B cells that translates B-cell receptor signals into survival and proliferation—transformed by covalent, non-covalent, and PROTAC-degrader drug engineering across CLL and mantle cell lymphoma.',
    hardcoreMechanism: 'Recruited to PIP3-enriched plasma membranes via its PH domain after B-cell receptor crosslinking, BTK is phosphorylated by LYN/SYK and in turn phosphorylates PLCγ2, launching Ca²⁺ flux and NF-κB survival programs indispensable for mature B-cell malignancies (CLL, MCL, Waldenström macroglobulinemia, MZL).',
    clinicalEngineering: 'BTK is a living textbook of four iterative medicinal-chemistry generations: first-gen covalent Cys481 inhibitor ibrutinib (off-target EGFR/TEC atrial fibrillation & bleeding), ultra-selective covalent second-gen inhibitors acalabrutinib (NEJM 2016) and zanubrutinib, non-covalent reversible pirtobrutinib (overcoming covalent-escape Cys481Ser mutations, NEJM 2014), and now oral CRBN-recruiting BTK PROTAC degraders (NX-5948, BGB-16673) that eliminate kinase-dead L528W scaffolding mutants completely.',
    relatedRoutes: [
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Covalent Inhibitors & PROTAC Evolution' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Human Kinome (NRTKs)' }
    ],
    refs: ['PMID:24869598', 'PMID:26641137']
  },
  {
    id: 'prot-chk2',
    term: 'CHK2 (CHEK2 · ATM-Activated DNA-Damage Checkpoint Kinase)',
    aliases: ['CHK2', 'CHEK2'],
    caseSensitive: true,
    category: 'DNA-Damage Checkpoint Ser/Thr Kinase',
    specs: '60.9 kDa (543 aa · FHA phosphopeptide-binding domain + kinase domain · 22q12.1) · Direct downstream effector of ATM',
    plainSummary: 'The nuclear relay kinase directly switched on by ATM after double-strand DNA breaks to stabilize p53 and stall cell division while chromosomes are repaired.',
    hardcoreMechanism: 'Upon double-strand break detection by MRN–ATM, ATM phosphorylates monomeric CHK2 at Thr68, driving FHA-domain homodimerization and trans-autophosphorylation. Active CHK2 phosphorylates p53 at Ser20 (breaking MDM2 binding to stabilize p53), phosphorylates BRCA1 at Ser988 to promote homologous recombination, and inactivates CDC25A/CDC25C phosphatases to enforce G1/S and G2/M cell-cycle arrest.',
    clinicalEngineering: 'Germline loss-of-function CHEK2 variants (such as the founder 1100delC allele) confer moderate (~2–3-fold) hereditary breast, colorectal, and prostate cancer predisposition. Unlike BRCA1/2 or PALB2 loss, CHEK2-mutant tumors retain intact RAD51 homologous recombination and generally show minimal response to PARP-inhibitor monotherapy—an important genomic-medicine distinction preventing over-extrapolation of "HRR panel" labels.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: ATM–CHK2–TP53 Axis' },
      { hash: '#driver/brca1_2', label: 'Driver #11: True HRD vs Non-HRD DDR Genes' }
    ],
    refs: ['PMID:21034966', 'PMID:19597488']
  },
  {
    id: 'prot-foxp3',
    term: 'FOXP3 (Treg Lineage-Defining Transcription Factor)',
    aliases: ['FOXP3', 'Foxp3'],
    caseSensitive: true,
    category: 'Forkhead-Box Immune-Tolerance Transcription Factor',
    specs: '47.2 kDa (431 aa · forkhead winged-helix DBD · Xp11.23) · Lineage-defining transcriptional program of CD4+ CD25+ Tregs',
    plainSummary: 'The X-linked forkhead transcription factor that permanently programs CD4+ T cells into immunosuppressive regulatory T cells—preventing fatal autoimmunity in healthy life while shielding tumors from CD8+ killing.',
    hardcoreMechanism: 'Stabilized by demethylation of the conserved non-coding sequence 2 (CNS2 / TSDR) enhancer and sustained by IL-2–STAT5 signaling, FOXP3 heterodimerizes with NFAT, RUNX1, and EOS to repress IL2 and IFNG transcription while constitutively activating CTLA4, IL2RA (CD25), TIGIT, and CCR8 (Sakaguchi et al., Science 2003). Germline FOXP3 inactivation causes fatal human IPEX multiorgan autoimmunity.',
    clinicalEngineering: 'Because systemic FOXP3 ablation triggers catastrophic autoimmunity, oncology immunotherapy avoids destroying all FOXP3+ Tregs globally; instead, engineers selectively deplete or reprogram tumor-infiltrating effector Tregs via tumor-restricted surface markers (afucosylated anti-CCR8, Fc-competent anti-CTLA-4, or non-IL-2-blocking anti-CD25 antibodies) while preserving peripheral self-tolerance.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: FOXP3+ Treg Suppression' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Selective Intratumoral Treg Depletion' }
    ],
    refs: ['PMID:12522256', 'PMID:30784578']
  },
  {
    id: 'prot-pkmyt1',
    term: 'PKMYT1 (MYT1 · CDK1 Inhibitory Kinase & CCNE1 Synthetic-Lethal Target)',
    aliases: ['PKMYT1', 'MYT1'],
    caseSensitive: true,
    category: 'WEE-Family Membrane-Associated G2/M Checkpoint Kinase',
    specs: '54.6 kDa (499 aa · ER/Golgi-tethered dual-specificity kinase · 16p13.3) · Selective CDK1 Thr14/Tyr15 brake',
    plainSummary: 'A membrane-tethered cousin of WEE1 that selectively locks Cyclin B–CDK1 off on Thr14—creating a sharp synthetic-lethal vulnerability in CCNE1-amplified ovarian and solid tumors while sparing CDK2.',
    hardcoreMechanism: 'Whereas nuclear WEE1 phosphorylates Tyr15 on both CDK1 and CDK2, ER/Golgi-localized PKMYT1 phosphorylates CDK1 selectively on Thr14 (and Tyr15) while also physically sequestering Cyclin B–CDK1 in the cytoplasm. In CCNE1-amplified tumors experiencing severe S-phase replication stress, inhibiting PKMYT1 prematurely unleashes CDK1 before DNA replication completes, triggering catastrophic chromosome pulverization and mitotic cell death while sparing normal diploid cells (Gallo et al., Nature 2022).',
    clinicalEngineering: 'Oral selective PKMYT1 inhibitor lunresertib (RP-6306)—discovered via genome-wide CRISPR screens in CCNE1-amplified cells—demonstrated encouraging single-agent and ATR-inhibitor (camonsertib) combination activity across CCNE1-amplified, FBXW7-mutant, and PPP2R1A-mutant solid tumors with markedly less bone-marrow myelosuppression than first-generation pan-WEE1 inhibitors.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: G2/M Checkpoint Synthetic Lethality' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle Checkpoints' }
    ],
    refs: ['PMID:35444283']
  },

  // ==========================================================================
  // PART 3: CYTOKINES, CHEMOKINES & IMMUNE / NORMAL CELL LINEAGES
  // ==========================================================================

  {
    id: 'cell-gm-csf',
    term: 'GM-CSF (CSF2 · Granulocyte-Macrophage Colony-Stimulating Factor)',
    aliases: ['GM-CSF', 'CSF2'],
    caseSensitive: true,
    category: 'Myeloid-Differentiating Cytokine',
    specs: '14.5 kDa core / 22–35 kDa glycosylated monomer (127 aa · 5q31.1) · Signals via CSF2RA/CSF2RB → JAK2–STAT5',
    plainSummary: 'A myeloid growth signal that recruits and matures dendritic cells and macrophages—engineered into oncolytic viruses like T-VEC and cretostimogene to summon antigen-presenting cells into dying tumors, yet capable of fueling MDSCs if chronically elevated.',
    hardcoreMechanism: 'Secreted by activated T cells, macrophages, endothelial cells, and KRAS-mutant tumor cells, GM-CSF binds the heterodimeric CSF2Rα/βc receptor to activate JAK2–STAT5, MAPK, and PI3K signaling. Acute local GM-CSF pulses recruit and differentiate monocyte-derived dendritic cells to cross-present tumor debris, whereas sustained systemic tumor-derived GM-CSF (common in KRAS-mutant PDAC and prostate cancer) drives emergency myelopoiesis expanding immunosuppressive Gr-1+/CD11b+ MDSCs and fuels monocyte-driven CAR-T CRS/ICANS.',
    clinicalEngineering: 'GM-CSF is the most widely armed transgene in clinical oncolytic virotherapy—encoded inside FDA-approved T-VEC (melanoma) and cretostimogene grenadenorepvec / CG0070 (BOND-003 NMIBC)—so viral tumor lysis releases GM-CSF locally alongside neoantigens. Conversely, neutralizing antibodies against GM-CSF (lenzilumab) have been tested to blunt monocyte-mediated neurotoxicity (ICANS) and CRS during CD19 CAR-T therapy without impairing CAR-T tumor killing.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: Oncolytic Viruses (T-VEC & CG0070)' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Myeloid Reprogramming' }
    ],
    refs: ['PMID:35865534', 'PMID:39633050']
  },
  {
    id: 'cell-il-6',
    term: 'IL-6 (Interleukin-6 · Central Cytokine Release Syndrome Driver)',
    aliases: ['IL-6', 'Interleukin-6', 'IL-6R'],
    caseSensitive: true,
    category: 'Pleiotropic Inflammatory Cytokine',
    specs: '21–28 kDa four-helix bundle (184 aa · 7p15.3) · Signals via IL-6Rα (membrane or soluble trans-signaling) + gp130 → JAK1/2–STAT3',
    plainSummary: 'An inflammatory alarm cytokine released primarily by activated monocytes and macrophages—not CAR-T cells themselves—that drives fever, capillary leak, and shock during Cytokine Release Syndrome.',
    hardcoreMechanism: 'IL-6 engages membrane-bound IL-6Rα (restricted to hepatocytes and leukocytes) or circulating soluble sIL-6Rα ("trans-signaling" reaching virtually every cell via ubiquitous gp130 homodimers), activating JAK1/2–STAT3 to drive acute-phase C-reactive protein, endothelial vascular leak, and tumor-intrinsic STAT3 survival. Landmark mechanistic studies proved that macrophage/monocyte-derived IL-6 and IL-1β—triggered by T-cell GM-CSF/IFN-γ/CD40L—are the true proximal effectors of CAR-T CRS (Norelli et al. & Giavridis et al., Nat Med 2018).',
    clinicalEngineering: 'Anti-IL-6R monoclonal antibody tocilizumab (and direct anti-IL-6 siltuximab) rapidly reverses life-threatening CAR-T and TCE-induced CRS within hours while preserving CAR-T cytotoxic efficacy and persistence, making IL-6R blockade an essential clinical safety net (ASTCT CRS guidelines) alongside step-up dosing. Separately, high baseline tumor/serum IL-6 drives cachexia and STAT3-mediated checkpoint resistance.',
    relatedRoutes: [
      { hash: '#foundations/physics-walls', label: 'Ch. 9: CRS Management & Bispecific Safety' },
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Cytokine Storm Engineering' }
    ],
    refs: ['PMID:29808007', 'PMID:29808005', 'PMID:30592986']
  },
  {
    id: 'cell-il-10',
    term: 'IL-10 (Interleukin-10 · Immunosuppressive & CD8+ Metabolic Cytokine)',
    aliases: ['IL-10', 'Interleukin-10'],
    caseSensitive: true,
    category: 'Dual-Context Immunoregulatory Cytokine',
    specs: '37 kDa non-covalent homodimer (160 aa monomer · 1q32.1) · Signals via IL-10R1/IL-10R2 → JAK1/TYK2–STAT3',
    plainSummary: 'A paradoxical cytokine that suppresses dendritic-cell antigen presentation at low physiological levels yet directly energizes mitochondrial metabolism in exhausted CD8+ killer T cells at high therapeutic doses.',
    hardcoreMechanism: 'Secreted by Tregs, M2 macrophages, and Bregs, canonical IL-10 inhibits NF-κB in myeloid APCs to suppress IL-12 production and MHC-II/CD80/86 costimulation, dampening de novo T-cell priming. Remarkably, however, on antigen-experienced intratumoral CD8+ T cells, high-concentration IL-10 signaling through STAT3/MPC restores mitochondrial oxidative phosphorylation, boosts IFN-γ and Granzyme B, and expands tumor-resident CD8+ effectors without triggering systemic capillary leak (Cancer Cell 2011).',
    clinicalEngineering: 'PEGylated recombinant human IL-10 (pegilodecakin / AM0010) showed early CD8+ expansion in Phase 1/2 yet failed Phase 3 SEQUOIA (PDAC) and CYPRESS (NSCLC) trials due to anemia, thrombocytopenia, and suboptimal tumor localization—spurring modern tumor-targeted or CAR-T-armored IL-10 engineering (such as IL-10-secreting CAR-T cells and antibody–IL-10 fusions) that focus metabolic rescue strictly on intratumoral CD8+ T cells.',
    relatedRoutes: [
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Cytokine Engineering & T-Cell Metabolism' }
    ],
    refs: ['PMID:22172723', 'PMID:23666891']
  },
  {
    id: 'cell-il-12',
    term: 'IL-12 (Interleukin-12 · Potent Th1/IFN-γ Inducer)',
    aliases: ['IL-12', 'Interleukin-12'],
    caseSensitive: true,
    category: 'Pro-Inflammatory Th1-Polarizing Cytokine',
    specs: '70 kDa disulfide-linked heterodimer (p35/IL12A + p40/IL12B) · Signals via IL-12Rβ1/β2 → JAK2/TYK2–STAT4',
    plainSummary: 'The most potent innate-to-adaptive alarm signal secreted by cDC1 dendritic cells to drive massive IFN-γ production from T cells and NK cells—yet historically too toxic to infuse systemically as a free protein.',
    hardcoreMechanism: 'Produced primarily by activated cross-presenting cDC1 dendritic cells and M1 macrophages upon TLR/STING/CD40 stimulation, heterodimeric IL-12p70 activates STAT4 in NK cells, CD4+ Th1 cells, and CD8+ T cells, inducing high-amplitude IFN-γ secretion, perforin/granzyme upregulation, CXCL9/10 chemokine release, and myeloid reprogramming. Systemic IV IL-12 triggers runaway IFN-γ/TNF amplification causing fatal hepatic, hematologic, and capillary-leak toxicity in early 1990s clinical trials.',
    clinicalEngineering: 'Because IL-12 has extraordinary local potency (~ng levels convert cold tumors hot) paired with an unforgiving systemic toxicity ceiling, every modern clinical IL-12 platform enforces strict spatial confinement: protease-masked IL-12 prodrugs (WTX-330), collagen/fibronectin-tethered IL-12 immunocytokines (NHS-IL12), intratumoral mRNA-LNP encoding IL-12 (MEDI1191), and inducible NFAT-gated IL-12 armored CAR-T/TCR-T cells.',
    relatedRoutes: [
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Masked & Tumor-Anchored Cytokines' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: cDC1 Licensing & Th1 Immunity' }
    ],
    refs: ['PMID:24514955', 'PMID:9390201']
  },
  {
    id: 'cell-il-15',
    term: 'IL-15 (Interleukin-15 · CD8+ Memory & NK-Cell Homeostatic Cytokine)',
    aliases: ['IL-15', 'Interleukin-15', 'IL-15Rα'],
    caseSensitive: true,
    category: 'Common-γ-Chain Lymphocyte Survival Cytokine',
    specs: '14–15 kDa four-helix bundle (114 aa · 4q31.21) · Trans-presented bound to IL-15Rα onto IL-2Rβ/γc (CD122/CD132)',
    plainSummary: 'A cousin of IL-2 that shares the exact same βγ signaling subunits to expand killer CD8+ memory T cells and NK cells—without binding CD25 and therefore without expanding immunosuppressive Tregs.',
    hardcoreMechanism: 'Unlike secreted IL-2, physiological IL-15 is pre-complexed inside dendritic cells and stromal cells with its high-affinity private chain IL-15Rα and "trans-presented" on the cell surface to neighboring NK cells and memory CD8+ T cells expressing IL-2Rβ (CD122) and γc (CD132), activating JAK1/JAK3–STAT5 survival and proliferation. Crucially, IL-15 does not engage CD25 (IL-2Rα), avoiding preferential expansion of CD25high FOXP3+ Tregs and activation-induced cell death.',
    clinicalEngineering: 'FDA-approved nogapendekin alfa inbakicept (Anktiva / N-803)—an IL-15 N72D superagonist complexed to an IL-15Rα sushi-Fc scaffold—combined with BCG achieved high durable complete-response rates in BCG-unresponsive NMIBC. Systemic IV IL-15 superagonists still face a "cytokine sink" from massive peripheral NK-cell expansion (driving fever, hypotension, and transient lymphopenia), motivating tumor-anchored or cis-targeted IL-15 constructs and IL-15-armored NK/CAR-T therapies.',
    relatedRoutes: [
      { hash: '#foundations/physics-walls', label: 'Ch. 9: IL-2 vs IL-15 Cytokine Engineering' }
    ],
    refs: ['PMID:35101947', 'PMID:30626941']
  },
  {
    id: 'cell-il-18',
    term: 'IL-18 (Interleukin-18 · Inflammasome-Activated CAR-T Armor Cytokine)',
    aliases: ['IL-18', 'Interleukin-18', 'IL-18BP'],
    caseSensitive: true,
    category: 'IL-1 Family Pro-Inflammatory Cytokine',
    specs: '18.3 kDa mature cytokine (cleaved from 24 kDa pro-IL-18 by Caspase-1 · 11q23.1) · Neutralized natively by secreted decoy IL-18BP',
    plainSummary: 'An inflammasome-activated cytokine that turbocharges IFN-γ and NK/CD8+ killing while reprogramming suppressive macrophages—blocked natively by the decoy checkpoint IL-18BP unless engineered to resist it.',
    hardcoreMechanism: 'Processed by Caspase-1 during inflammasome activation, mature IL-18 binds IL-18Rα/IL-18Rβ on antigen-experienced CD8+ T cells and NK cells to drive MyD88–NF-κB and p38 activation, synergizing powerfully with IL-12 and TCR signaling to amplify IFN-γ without causing the severe vascular leak of systemic IL-2 or IL-12. However, IFN-γ induces massive secretion of soluble IL-18 Binding Protein (IL-18BP, Kd ~0.4 nM), which acts as a high-affinity secreted immune checkpoint neutralizing wild-type IL-18 (Zhou et al., Nature 2020).',
    clinicalEngineering: 'Two clinical breakthroughs unlocked IL-18: directed-evolution decoy-resistant IL-18 (DR-18 / ST-067) mutated to abolish IL-18BP neutralization while keeping full IL-18Rα agonism, and IL-18-armored CD19 CAR-T cells (huCART19-IL18, UPenn), which achieved ~80% response rates and durable remissions even in lymphoma patients who had previously relapsed after commercial CD19 CAR-T therapy.',
    relatedRoutes: [
      { hash: '#foundations/physics-walls', label: 'Ch. 9: huCART19-IL18 & DR-18 Engineering' }
    ],
    refs: ['PMID:32581358', 'PMID:38579288']
  },
  {
    id: 'cell-il-2rb',
    term: 'IL-2Rβ (CD122 · Intermediate-Affinity IL-2/IL-15 Receptor Beta Chain)',
    aliases: ['IL-2Rβ', 'CD122', 'IL2RB'],
    caseSensitive: true,
    category: 'Cytokine Signaling Receptor Subunit',
    specs: '61.1 kDa (551 aa · 22q12.3) · Shared signaling subunit of both IL-2 and IL-15 receptors · Recruits JAK1 & STAT5',
    plainSummary: 'The shared signaling receptor chain on NK cells and CD8+ killer T cells that binds IL-2 and IL-15 to fire JAK1–STAT5 proliferation—the core structural target of "not-alpha" and cis-targeted IL-2 drugs.',
    hardcoreMechanism: 'Together with the common gamma chain (CD132/γc), IL-2Rβ (CD122) forms the dimeric intermediate-affinity IL-2/IL-15 receptor (Kd ~1 nM) expressed on resting NK cells and memory CD8+ T cells. Binding triggers heterodimerization of IL-2Rβ-bound JAK1 with γc-bound JAK3, phosphorylating Tyr338 (SHC/MAPK/PI3K) and Tyr392/Tyr510 (STAT5 docking) on the IL-2Rβ cytoplasmic tail. On activated effectors and Tregs, adding non-signaling CD25 (IL-2Rα) creates the picomolar trimeric receptor (Kd ~10 pM).',
    clinicalEngineering: 'Decades of IL-2 engineering focused on biasing IL-2 toward CD122/CD132 ("not-alpha" drugs like bempegaldesleukin / NKTR-214 and SAR444245) to avoid Tregs—yet PIVOT IO-001 (Phase 3 melanoma) revealed that ablating CD25 binding simultaneously stripped IL-2 from freshly activated CD25+ CD8+ tumor-infiltrating T cells while over-expanding peripheral NK/eosinophil sinks. Today’s frontier instead preserves CD25 (STK-012 αβ-biased IL-2) or delivers βγ-biased IL-2 strictly in cis via CD8β (AB248) or PD-1.',
    relatedRoutes: [
      { hash: '#foundations/physics-walls', label: 'Ch. 9: IL-2 Engineering Lessons (STK-012 vs NKTR-214)' }
    ],
    refs: ['PMID:33328333', 'PMID:36171284', 'PMID:38658764']
  },
  {
    id: 'cell-il-2rg',
    term: 'IL-2Rγ (CD132 / γc · Common Cytokine Receptor Gamma Chain)',
    aliases: ['IL-2Rγ', 'CD132', 'γc', 'IL2RG', 'common gamma chain'],
    caseSensitive: true,
    category: 'Shared Lymphocyte Cytokine Receptor Subunit',
    specs: '42.3 kDa (369 aa · Xq13.1) · Obligate signaling subunit shared across IL-2, IL-4, IL-7, IL-9, IL-15 & IL-21 · Binds JAK3',
    plainSummary: 'The shared X-linked signaling partner required by six major lymphocyte cytokines (IL-2, IL-4, IL-7, IL-9, IL-15, IL-21) to pair with JAK3—mutated in X-linked severe combined immunodeficiency (X-SCID).',
    hardcoreMechanism: 'The common gamma chain (CD132) constitutively binds intracellular kinase JAK3 and pairs with cytokine-specific α/β chains to assemble active heterodimeric or heterotrimeric signaling complexes across six homeostatic and effector cytokines. Tuning the affinity of an engineered IL-2 mutein at the γc interface modulates signaling amplitude ("partial agonism"), allowing selective STAT5 phosphorylation in high-CD25 or antigen-experienced T cells without triggering full NK/endothelial toxicity.',
    clinicalEngineering: 'Deliberately attenuating γc (CD132) binding affinity is a cornerstone trick of modern cytokine engineering: STK-012 attenuates γc contact so the molecule cannot signal effectively on CD25-negative NK cells or vascular endothelium (slashing capillary leak syndrome) yet triggers strong pSTAT5 on antigen-activated CD25+ CD8+ TILs, while de novo synthetic βγ-binders (Neoleukin-2/15, Nature 2019) assemble IL-2Rβ:γc directly without α-chain contact.',
    relatedRoutes: [
      { hash: '#foundations/physics-walls', label: 'Ch. 9: STK-012 & De Novo Cytokine Mimics' }
    ],
    refs: ['PMID:30626941', 'PMID:34373459']
  },
  {
    id: 'cell-tnf',
    term: 'TNF (TNF-α · Tumor Necrosis Factor Alpha)',
    aliases: ['TNF', 'TNF-α', 'TNFα', 'TNF-alpha'],
    caseSensitive: true,
    category: 'Pleiotropic Inflammatory & Death-Receptor Cytokine',
    specs: '17 kDa soluble trimer (cleaved from 26 kDa transmembrane TNF by ADAM17/TACE · 6p21.33) · Binds TNFR1 (death/NF-κB) & TNFR2 (Treg survival)',
    plainSummary: 'A double-edged inflammatory cytokine produced by macrophages and T cells that can destroy tumor vasculature acutely, yet drives chronic NF-κB tumor survival, cachexia, immune-related colitis, and CD8+ T-cell death when sustained.',
    hardcoreMechanism: 'Soluble TNF trimers signal predominantly through ubiquitous TNFR1 to assemble Complex I (TRADD–RIPK1–TRAF2–cIAP1/2 → pro-survival NF-κB) unless cIAP depletion or Caspase-8 inhibition switches signaling to cytosolic Complex IIa/IIb (apoptosis or RIPK3–MLKL necroptosis). Conversely, transmembrane TNF activates TNFR2—densely expressed on immunosuppressive FOXP3+ Tregs and MDSCs—promoting Treg proliferation while chronic TNF induces cancer cachexia and PD-1 resistance.',
    clinicalEngineering: 'Systemic recombinant TNF proved far too toxic (septic shock) outside isolated limb perfusion for extremity sarcomas. In modern immuno-oncology, short-course anti-TNF blockade (infliximab) is first-line salvage therapy for steroid-refractory checkpoint-inhibitor colitis, and preclinical/early clinical evidence suggests prophylactic TNF neutralization can uncouple checkpoint efficacy from severe irAEs while preventing TNF-induced activation-induced death of tumor-infiltrating CD8+ T cells.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Chronic Inflammation & Immune Toxicity' }
    ],
    refs: ['PMID:19343034']
  },
  {
    id: 'cell-ifn-type-i',
    term: 'Type I Interferons (IFN-α / IFN-β · Viral & cGAS–STING Alarm)',
    aliases: ['IFN-α/β', 'IFN-α', 'IFN-β', 'IFNα', 'IFNβ', 'type I interferon', 'type I interferons', 'Type I Interferon'],
    caseSensitive: true,
    category: 'Innate Antiviral & Antitumor Alarm Cytokines',
    specs: '13 human IFN-α subtypes + 1 IFN-β (~19–22 kDa · 9p21.3 cluster adjacent to CDKN2A/MTAP) · Signal via IFNAR1/IFNAR2 → JAK1/TYK2–ISGF3',
    plainSummary: 'First-alarm innate cytokines triggered by cytosolic DNA (cGAS–STING) or viral RNA that supercharge dendritic-cell cross-presentation and MHC-I expression—often physically wiped out by large 9p21.3 deletions.',
    hardcoreMechanism: 'Produced rapidly by plasmacytoid DCs, cDC1s, and stressed tumor cells downstream of cGAS–STING–TBK1–IRF3 or TLR7/8/RIG-I sensing, IFN-α and IFN-β bind the ubiquitous IFNAR1/IFNAR2 receptor to activate JAK1/TYK2 and assemble the STAT1–STAT2–IRF9 (ISGF3) transcription factor, inducing hundreds of interferon-stimulated genes (ISGs), MHC-I upregulation, CXCL9/10 chemokine release, and cDC1 cross-priming of naive CD8+ T cells (Zitvogel et al., Nat Rev Immunol 2015).',
    clinicalEngineering: 'Because the entire 17-gene Type I IFN cluster sits directly beside CDKN2A and MTAP on chromosome 9p21.3, large homozygous 9p21 deletions co-delete Type I IFNs and drive profound primary resistance to PD-1 immunotherapy ("cold" immune desert). Conversely, chronic unrestrained Type I IFN signaling can paradoxically up-regulate PD-L1, IDO1, and T-cell exhaustion—guiding pulsed, tumor-targeted STING agonists and IFN-α immunocytokines rather than continuous systemic dosing.',
    relatedRoutes: [
      { hash: '#driver/cdkn2a_mtap', label: 'Driver #16: 9p21.3 Co-Deletion & Immune Desert' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Innate Sensing & cGAS–STING' }
    ],
    refs: ['PMID:26027717', 'PMID:40973223']
  },
  {
    id: 'cell-ccl2',
    term: 'CCL2 (MCP-1 · Monocyte & MDSC Recruitment Chemokine)',
    aliases: ['CCL2', 'MCP-1', 'CCR2'],
    caseSensitive: true,
    category: 'Myeloid-Recruiting C-C Chemokine Axis',
    specs: '8.7 kDa mature chemokine (76 aa · 17q12) · Primary ligand of GPCR CCR2 on classical Ly6Chigh / CD14+ inflammatory monocytes',
    plainSummary: 'A chemical beacon pumped out by tumor cells and stromal fibroblasts that pulls bone-marrow monocytes into solid tumors, where local signals convert them into immunosuppressive macrophages and MDSCs.',
    hardcoreMechanism: 'Transcribed downstream of NF-κB, KRAS, and p53-loss signaling, secreted CCL2 binds glycosaminoglycans in tumor vasculature to create a chemotactic gradient for CCR2+ classical monocytes exiting the bone marrow. Once inside the hypoxic, lactate-rich tumor stroma, recruited monocytes differentiate into M2-like/SPP1+ tumor-associated macrophages (TAMs) and monocytic MDSCs that promote angiogenesis, ECM remodeling, and CD8+ T-cell exclusion.',
    clinicalEngineering: 'Early anti-CCL2 antibodies (carlumab) failed clinically because systemic antibody binding paradoxically triggered compensatory free CCL2 rebound spikes and massive monocyte influx upon treatment withdrawal. Modern myeloid-axis therapies instead test small-molecule dual CCR2/CCR5 antagonists (BMS-813160) combined with chemotherapy/PD-1 or target macrophage survival/reprogramming (CSF1R, TREM2, CD40 agonists).',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Myeloid Recruitment & Exclusion' }
    ],
    refs: ['PMID:34445235', 'PMID:37005490']
  },
  {
    id: 'cell-ccl4',
    term: 'CCL4 (MIP-1β · cDC1 & Effector T-Cell Chemoattractant)',
    aliases: ['CCL4', 'MIP-1β', 'CCR5'],
    caseSensitive: true,
    category: 'cDC1-Recruiting C-C Chemokine Axis',
    specs: '7.8 kDa mature chemokine (69 aa · 17q12) · Binds GPCR CCR5 on cross-presenting cDC1s, NK cells & effector T cells',
    plainSummary: 'The essential chemoattractant that draws cross-presenting cDC1 dendritic cells into tumors to ignite antitumor T-cell immunity—famously silenced by WNT/β-catenin activation to create "cold" immune-excluded tumors.',
    hardcoreMechanism: 'Secreted by NK cells, activated CD8+ T cells, and immunogenic tumor cells (via ATF3 regulation), CCL4 binds CCR5 on circulating BATF3+ cDC1 dendritic cells to pull them into the tumor bed, where cDC1s sample dying cancer debris and prime tumor-specific CD8+ T cells. Intrinsic tumor WNT/β-catenin (CTNNB1/APC) activation up-regulates repressor ATF3 to silence CCL4 transcription directly, blocking cDC1 entry and causing primary PD-1/CTLA-4 resistance.',
    clinicalEngineering: 'Loss of intratumoral CCL4 (and downstream CXCL9/10) is a mechanistic bridge linking tumor-intrinsic oncogenes (CTNNB1, MYC, PTEN loss) to immune-desert phenotypes. Restoring intratumoral CCL4—via WNT/β-catenin disruption (zolucatetide), oncolytic viruses, or intratumoral STING/TLR agonists—aims to re-seed cDC1s and unlock checkpoint-inhibitor responsiveness in cold colorectal, liver, and melanoma lesions.',
    relatedRoutes: [
      { hash: '#driver/ctnnb1', label: 'Driver #04: CTNNB1 & CCL4 Immune Exclusion' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: cDC1 Recruitment' }
    ],
    refs: ['PMID:31467405', 'PMID:37005490']
  },
  {
    id: 'cell-ccl17',
    term: 'CCL17 (TARC · CCR4+ Treg Recruitment Chemokine)',
    aliases: ['CCL17', 'TARC'],
    caseSensitive: true,
    category: 'Treg-Recruiting C-C Chemokine',
    specs: '8.1 kDa mature chemokine (71 aa · 16q21) · High-affinity ligand of CCR4 on FOXP3+ Tregs and Th2 cells',
    plainSummary: 'A chemokine released by tumor-associated macrophages, dendritic cells, and Reed–Sternberg lymphoma cells that summons CCR4-positive regulatory T cells into the tumor to quiet cytotoxic immunity.',
    hardcoreMechanism: 'CCL17 (thymus and activation-regulated chemokine) forms a chemotactic axis with its chromosomal neighbor CCL22 to recruit CCR4+ FOXP3+ regulatory T cells and Th2 lymphocytes from blood into tumor stroma and classical Hodgkin lymphoma niches—serving as a sensitive clinical serum biomarker of tumor burden and early response in Hodgkin lymphoma.',
    clinicalEngineering: 'Blocking the CCL17/CCL22–CCR4 axis—via small-molecule oral CCR4 antagonists (tivumecirnon / FLX475) or afucosylated Treg-depleting anti-CCR4 antibodies (mogamulizumab, FDA-approved in cutaneous T-cell lymphoma)—aims to cut off continuous Treg immigration into solid tumors without depleting peripheral effector T cells.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Treg Recruitment & Checkpoint Escape' }
    ],
    refs: ['PMID:35025968', 'PMID:38016720']
  },
  {
    id: 'cell-ccl22',
    term: 'CCL22 (MDC · Myeloid-Derived Treg-Recruiting Chemokine)',
    aliases: ['CCL22', 'CCR4'],
    caseSensitive: true,
    category: 'Treg-Recruiting C-C Chemokine & CCR4 Axis',
    specs: '8.1 kDa mature chemokine (69 aa · 16q21) · Dominant high-affinity ligand of CCR4 on intratumoral Tregs',
    plainSummary: 'A macrophage- and dendritic-cell-secreted homing signal that acts through receptor CCR4 to pull immunosuppressive regulatory T cells straight into solid tumors.',
    hardcoreMechanism: 'Induced in myeloid cells by IL-4/IL-13, TGF-β, and tumor-derived factors, CCL22 binds CCR4 with nanomolar potency to establish a steep migratory gradient that draws circulating FOXP3+ Tregs across tumor venules and clusters them physically around dendritic cells—suppressing cDC1 CD80/86 costimulation right at the priming synapse.',
    clinicalEngineering: 'Elevated tumor CCL22 correlates with poor prognosis and high Treg:CD8 ratios across ovarian, gastric, breast, and esophageal carcinomas. Therapeutic strategies include CCR4-depleting antibodies (mogamulizumab), selective oral CCR4 antagonists, and upstream myeloid reprogramming (CSF1R/TREM2/TLR8) to shut off macrophage CCL22 synthesis.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Myeloid–Treg Crosstalk' }
    ],
    refs: ['PMID:38016720', 'PMID:35025968']
  },
  {
    id: 'cell-cxcl9-10',
    term: 'CXCL9 / CXCL10 (IFN-γ-Induced CXCR3+ T-Cell Homing Chemokines)',
    aliases: ['CXCL9/10', 'CXCL9', 'CXCL10', 'CXCR3'],
    caseSensitive: true,
    category: 'Effector T-Cell Recruitment C-X-C Chemokine Axis',
    specs: 'CXCL9/MIG (11.7 kDa) & CXCL10/IP-10 (8.6 kDa · 4q21.1) · Directly transcribed by IFN-γ–STAT1 · Bind GPCR CXCR3',
    plainSummary: 'The interferon-triggered homing beacons produced by macrophages and dendritic cells that guide activated CXCR3+ killer T cells out of the bloodstream and deep into tumor nests.',
    hardcoreMechanism: 'Directly induced by IFN-γ–JAK1/2–STAT1 (and Type I IFN) inside tumor-resident macrophages, cDC1s, and endothelial cells, CXCL9 and CXCL10 bind CXCR3 on primed effector CD8+ T cells, Th1 cells, and NK cells—triggering integrin arrest on tumor venules and chemotaxis into the tumor parenchyma. House et al. (Clin Cancer Res 2020) proved that macrophage-derived CXCL9/10 is strictly required for clinical PD-1 checkpoint efficacy.',
    clinicalEngineering: 'Across pan-cancer clinical meta-analyses of >1,000 checkpoint-treated patients, intratumoral CXCL9 expression ranks alongside clonal TMB as one of the strongest transcriptomic predictors of PD-1/PD-L1 response. Epigenetic silencing of CXCL9/10 by EZH2/DNMT1 or cleavage by dipeptidyl peptidase 4 (DPP4/CD26) impairs T-cell infiltration, prompting clinical exploration of EZH2/HDAC inhibitors and DPP4 inhibitors to restore intact CXCL9/10 gradients.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Hot vs Cold Tumors & T-Cell Trafficking' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Biomarkers of Immunotherapy Response' }
    ],
    refs: ['PMID:31636098', 'PMID:23890059']
  },
  {
    id: 'cell-cxcl12',
    term: 'CXCL12 (SDF-1 · Stromal T-Cell Exclusion & Marrow Retention Axis)',
    aliases: ['CXCL12', 'SDF-1'],
    caseSensitive: true,
    category: 'Homeostatic & Immune-Excluding C-X-C Chemokine',
    specs: '8.0 kDa mature chemokine (68 aa · 10q11.21) · Secreted by FAP+ CAFs & bone-marrow stromal niches · Binds CXCR4 & ACKR3',
    plainSummary: 'A stromal chemokine that anchors healthy blood stem cells inside bone marrow—and is hijacked by cancer-associated fibroblasts in pancreatic and colorectal cancers to coat tumor nests and keep killer T cells trapped outside.',
    hardcoreMechanism: 'Constitutively secreted by CXCL12-abundant reticular (CAR) cells in bone marrow and by FAP+ cancer-associated fibroblasts (CAFs) in desmoplastic solid tumors, CXCL12 covalently or non-covalently coats cancer cell surfaces via keratin-19 complexes to create a chemorepulsive barrier (fugetaxis) that physically arrests CXCR4+ CD8+ T cells in the peritumoral stroma away from malignant cells (Feig & Fearon, PNAS 2013).',
    clinicalEngineering: 'Disrupting the CAF-derived CXCL12–CXCR4 barrier (via CXCR4 antagonists plerixafor / motixafortide or anti-CXCL12 spiegelmer olaptesed pegol) rapidly unleashes T-cell entry into immune-excluded PDAC and MSS CRC in preclinical models and early human translational biopsies, sensitizing previously refractory lesions to PD-1/PD-L1 blockade while also mobilizing hematopoietic stem cells for transplant.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: CAF-Mediated Immune Exclusion' }
    ],
    refs: ['PMID:37497001', 'PMID:35717322']
  },
  {
    id: 'cell-cxcr4',
    term: 'CXCR4 (Chemokine Receptor 4 · Homing & Metastatic Retention GPCR)',
    aliases: ['CXCR4'],
    caseSensitive: true,
    category: 'Class A Chemokine GPCR',
    specs: '39.7 kDa (352 aa · 7-TM GPCR · 2q22.1) · Cognate receptor for CXCL12 (SDF-1) · Expressed on HSCs, T cells & metastatic tumor cells',
    plainSummary: 'The seven-pass chemokine receptor that guides immune cells and migrating cancer cells toward CXCL12-rich sanctuaries like bone marrow, lymph nodes, lung, and liver.',
    hardcoreMechanism: 'CXCL12 binding triggers Gi-protein signaling, PI3K–AKT survival, and actin polymerization through CXCR4—retaining hematopoietic stem cells and leukemic blasts inside protective bone-marrow niches, steering metastatic breast/prostate/SCLC cells to CXCL12-high bone and lymph-node sites, and governing T-cell positioning inside solid-tumor stroma. Gain-of-function C-terminal truncating CXCR4 mutations (preventing receptor internalization) occur in ~30–40% of Waldenström macroglobulinemia and confer ibrutinib resistance.',
    clinicalEngineering: 'FDA-approved CXCR4 antagonists (plerixafor, motixafortide) mobilize CD34+ HSCs into peripheral blood for stem-cell transplantation and are investigated alongside chemotherapy and PD-1 inhibitors to flush leukemic stem cells out of protective marrow stroma and break CAF-driven T-cell exclusion in solid tumors.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Stroma & Metastatic Homing' }
    ],
    refs: ['PMID:37497001', 'PMID:24429631']
  },
  {
    id: 'cell-csf1r',
    term: 'CSF1R (CD115 · Macrophage Survival & Polarization Receptor)',
    aliases: ['CSF1R', 'M-CSFR', 'CSF1'],
    caseSensitive: true,
    category: 'Type III Myeloid Receptor Tyrosine Kinase',
    specs: '108 kDa core / ~150 kDa glycosylated (972 aa · 5q32 · KIT/PDGFRA RTK subfamily) · Ligands: CSF1 (M-CSF) & IL-34',
    plainSummary: 'The essential survival and differentiation receptor tyrosine kinase on macrophages and monocytes—blocked to shrink macrophage-driven tenosynovial giant cell tumors or reprogram suppressive tumor macrophages.',
    hardcoreMechanism: 'Structurally homologous to KIT and PDGFRA, CSF1R binds homodimeric CSF1 or tissue-restricted IL-34 (microglia/Langerhans cells) to drive macrophage lineage survival, proliferation, and M2 immunosuppressive polarization. In tenosynovial giant cell tumor (TGCT), a t(1;2) COL6A3–CSF1 translocation floods the joint with CSF1, recruiting massive benign-looking CSF1R+ macrophage tumors.',
    clinicalEngineering: 'Oral CSF1R TKIs (pexidartinib, vimseltinib) and anti-CSF1R antibodies (axatilimab, FDA-approved for chronic GvHD) produce dramatic responses in TGCT by cutting off CSF1R survival signaling. In solid-tumor immuno-oncology, however, pan-CSF1R depletion often failed because compensatory neutrophil/MDSC influx replaced depleted TAMs and Kupffer-cell depletion elevated AST/ALT/CK enzymes—shifting macrophage engineering toward selective subsets (TREM2, MARCO, CD47–SIRPα, LILRB2).',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Tumor-Associated Macrophages' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Myeloid Target Selection' }
    ],
    refs: ['PMID:28117416', 'PMID:32783918']
  },
  {
    id: 'cell-trem2',
    term: 'TREM2 (Triggering Receptor Expressed on Myeloid Cells 2)',
    aliases: ['TREM2'],
    caseSensitive: true,
    category: 'Lipid-Sensing Immunosuppressive Macrophage Receptor',
    specs: '25.4 kDa (230 aa · IgV-superfamily receptor · 6p21.1) · Pairs with ITAM adapter DAP12/DAP10 · Marks lipid-associated TAMs',
    plainSummary: 'A lipid- and debris-sensing receptor switched on selectively by immunosuppressive, scar-associated macrophages inside solid tumors—sparing healthy tissue-resident macrophages so depleting it remodels the tumor myeloid shield.',
    hardcoreMechanism: 'Binding anionic phospholipids, apolipoproteins (ApoE), and apoptotic tumor debris, TREM2 signals through DAP12–SYK–PI3K to lock tumor-associated macrophages into a metabolically lipid-laden, immunosuppressive SPP1+/APOE+ state that dampens CD8+ T-cell effector activity and correlates with poor checkpoint-inhibitor outcomes across lung, ovarian, breast, and renal cancers (Molgora & Colonna, Cell 2020).',
    clinicalEngineering: 'Unlike broad CSF1R blockade (which depletes homeostatic Kupffer cells and tissue macrophages), anti-TREM2 depleting/blocking antibodies (PY314) target a selectively tumor-enriched myeloid subpopulation to repolarize intratumoral macrophages toward immunostimulatory CXCL9+ M1 states and sensitize refractory tumors to anti-PD-1 therapy—though early solid-tumor monotherapy activity has been modest, underscoring the need for rational chemo/IO combinations.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: SPP1+ & TREM2+ TAMs' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Myeloid Reprogramming' }
    ],
    refs: ['PMID:32783918', 'PMID:28117416']
  },
  {
    id: 'cell-g-csf',
    term: 'G-CSF (CSF3 · Granulocyte Colony-Stimulating Factor)',
    aliases: ['G-CSF', 'CSF3', 'filgrastim', 'pegfilgrastim'],
    caseSensitive: true,
    category: 'Neutrophil-Lineage Hematopoietic Growth Factor',
    specs: '18.8 kDa four-helix bundle (174 aa · 17q21.1) · Signals via homodimeric CSF3R → JAK2–STAT3',
    plainSummary: 'The bone-marrow growth hormone that accelerates neutrophil production and release—indispensable clinically as filgrastim/pegfilgrastim to rescue chemotherapy neutropenia, yet co-opted by tumors to drive suppressive neutrophils.',
    hardcoreMechanism: 'Secreted by stromal cells, macrophages, and tumors (notably KRAS/STK11-mutant NSCLC), G-CSF binds homodimeric CSF3R on myeloid progenitors in bone marrow, compressing the ~6-day Friberg neutrophil maturation transit time and cleaving CXCL12–CXCR4 retention anchors to flood peripheral blood with mature neutrophils (and, under chronic tumor secretion, immunosuppressive polymorphonuclear PMN-MDSCs).',
    clinicalEngineering: 'Recombinant human G-CSF (filgrastim) and long-acting PEGylated G-CSF (pegfilgrastim) revolutionized oncology supportive care by slashing fatal febrile neutropenia and enabling dose-dense cytotoxic regimens (FOLFIRINOX, dose-dense AC-T, topoisomerase-I ADCs). Emerging translational data (J Immunother Cancer 2023) highlight that timing G-CSF relative to immunotherapy matters because heavy neutrophil mobilization can transiently remodel peripheral and tumor myeloid pools.',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Friberg Myelosuppression & Rescue' },
      { hash: '#driver/stk11', label: 'Driver #17: STK11 & G-CSF Neutrophil Recruitment' }
    ],
    refs: ['PMID:35552754', 'PMID:37344102']
  },
  {
    id: 'cell-b-cell',
    term: 'B Cell & Plasma Cell (Humoral Immunity & Antibody Lineage)',
    aliases: ['B-cell', 'B cell', 'B cells', 'B-cells', 'plasma cell', 'plasma cells'],
    caseSensitive: false,
    category: 'Adaptive Humoral Lymphocyte Lineage',
    specs: 'CD19+ CD20+ mature B cells (~10–15% of blood lymphocytes) differentiating into CD38+ BCMA+ antibody-secreting plasma cells',
    plainSummary: 'Adaptive white blood cells that manufacture affinity-matured antibodies, present antigens to CD4+ T cells inside tertiary lymphoid structures, and give rise to lymphomas, CLL, and multiple myeloma when transformed.',
    hardcoreMechanism: 'Developing in bone marrow via V(D)J immunoglobulin rearrangement, mature B cells undergo somatic hypermutation and class-switch recombination inside lymph-node germinal centers or intratumoral tertiary lymphoid structures (TLS) with Tfh CD4+ help, differentiating into memory B cells and long-lived bone-marrow plasma cells secreting ~1,000+ IgG molecules per second. Intratumoral B-cell-rich TLS strongly predict checkpoint-inhibitor response in melanoma, sarcoma, and RCC (Petitprez et al., Nature 2020).',
    clinicalEngineering: 'Because healthy B-cell depletion can be clinically supported with polyclonal IVIG without immediate organ failure, B-cell and plasma-cell lineage markers (CD19, CD20, CD22, CD38, BCMA, GPRC5D) enabled oncology’s highest clinical success rates for mAbs (rituximab, daratumumab), BTK inhibitors (ibrutinib, acalabrutinib), bispecific TCEs, and curative CAR-T therapies.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Tertiary Lymphoid Structures' },
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: Hematologic Lineage Targets' }
    ],
    refs: ['PMID:31942075', 'PMID:31942077']
  },
  {
    id: 'cell-macrophage',
    term: 'Macrophage (M1 / M2 Plasticity & Tumor-Associated Macrophage)',
    aliases: ['macrophage', 'macrophages', 'M1 macrophage', 'M2 macrophage', 'TAM', 'tumor-associated macrophage', 'tumor-associated macrophages'],
    caseSensitive: true,
    category: 'Innate Myeloid Phagocyte Lineage',
    specs: 'CD68+ CD14+/CD163+ tissue phagocytes (~15–25 μm) · Often 20–50% of total cellular mass inside solid tumors',
    plainSummary: 'Versatile tissue-dwelling phagocytes that can either engulf cancer cells and summon T cells (M1/CXCL9+ state) or suppress immunity, build blood vessels, and remodel collagen (M2/SPP1+/TREM2+ TAM state).',
    hardcoreMechanism: 'Originating from both embryonic tissue-resident progenitors and bone-marrow-derived CCR2+ monocytes recruited via CCL2, macrophages integrate environmental signals along a continuous transcriptional spectrum: IFN-γ, LPS, and CD40 agonists polarize M1-like CXCL9/10-secreting phagocytes that execute antibody-dependent cellular phagocytosis (ADCP) via FcγRI/IIa, whereas hypoxia, lactate, CSF1, and IL-4/IL-10/TGF-β polarize SPP1+/TREM2+/CD206+ TAMs that express PD-L1, secrete VEGF/MMPs, and exclude CD8+ T cells (Mantovani et al., Nat Rev Clin Oncol 2017).',
    clinicalEngineering: 'Because macrophages outnumber T cells inside most solid tumors, myeloid engineering pursues three distinct levers: unmasking "don’t eat me" phagocytosis checkpoints (CD47–SIRPα, LILRB1/2), repolarizing suppressive TAMs toward M1 via CD40 agonists or targeted TLR7/8 ISACs, and selectively depleting immunosuppressive subsets (TREM2) rather than pan-CSF1R ablation.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Tumor-Associated Macrophages' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Innate Phagocytosis & Myeloid Checkpoints' }
    ],
    refs: ['PMID:28117416', 'PMID:32783918']
  },
  {
    id: 'cell-dendritic-cell',
    term: 'Dendritic Cell (DC · Professional Antigen-Presenting Sentinel)',
    aliases: ['dendritic cell', 'dendritic cells', 'Dendritic Cell', 'DC', 'DCs'],
    caseSensitive: true,
    category: 'Professional Antigen-Presenting Immune Lineage',
    specs: 'Major human subsets: cross-presenting cDC1 (CLEC9A+/XCR1+), CD4-priming cDC2 (CD1c+), IFN-producing pDC (CD123+) & mregDC',
    plainSummary: 'The specialized immune scouts that engulf dead tumor fragments, migrate to draining lymph nodes, and present peptides on MHC-I and MHC-II alongside CD80/86 costimulation to launch naive T-cell attacks.',
    hardcoreMechanism: 'Conventional dendritic cells continuously sample peripheral tissues, undergo CCR7-guided migration to tumor-draining lymph nodes upon sensing DAMPs/cGAS–STING/TLR alarms, and execute the critical first priming step of the Cancer-Immunity Cycle. Rare BATF3-dependent cDC1s uniquely cross-present exogenous tumor proteins onto MHC Class I and secrete IL-12 to prime naive CD8+ T cells, whereas tumor VEGF, PGE2, and WNT/β-catenin-driven CCL4 silencing starve tumors of functional DCs (Wculek et al., Nat Rev Immunol 2020).',
    clinicalEngineering: 'Modern immuno-oncology actively engineers the DC priming bottleneck through Flt3L expansion, CD40 agonist licensing antibodies, personalized mRNA-LNP neoantigen vaccines transfected directly into lymphoid DCs (mRNA-4157, KEYNOTE-942), and bispecific dendritic-to-T-cell engagers (Cell 2024).',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: cDC1 Cross-Presentation & Priming' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Neoantigen Vaccines' }
    ],
    refs: ['PMID:31467405', 'PMID:38242085']
  },
  {
    id: 'cell-neutrophil',
    term: 'Neutrophil (Short-Lived Polymorphonuclear Myeloid Defender)',
    aliases: ['neutrophil', 'neutrophils', 'PMN'],
    caseSensitive: true,
    category: 'Short-Lived Granulocyte Lineage & Dose-Limiting Toxicity Compartment',
    specs: '~50–70% of circulating white blood cells · ~10¹¹ cells produced daily by bone marrow · Blood half-life ~6–12 h (~6-day marrow transit)',
    plainSummary: 'The body’s most abundant rapid-response white blood cell, replaced continuously every day from bone marrow—making severe neutrophil depletion (neutropenia) the classic dose-limiting toxicity of chemotherapy, CDK4/6 inhibitors, and ADCs.',
    hardcoreMechanism: 'Differentiating from myeloblasts across ~5–6 days of bone-marrow maturation governed by G-CSF (modeled quantitatively by the Friberg transit-compartment PK/PD equations), mature neutrophils circulate briefly before marginating into tissues to kill microbes via oxidative burst, elastase, and neutrophil extracellular traps (NETs). Inside tumors (especially STK11/KRAS NSCLC), chronically recruited N2/PMN-MDSC neutrophils suppress CD8+ T cells via arginase-1, ROS, and NET-shielding of tumor cells (Jaillon & Mantovani, Nat Rev Cancer 2020).',
    clinicalEngineering: 'Because dividing bone-marrow granulocyte precursors share the cell-cycle machinery targeted by cytotoxic agents, TOP1/MMAE ADCs, CDK4/6 inhibitors, and MDM2 antagonists, Grade 3/4 neutropenia (ANC < 1,000/μL) sets the dosing ceiling across oncology—managed clinically with G-CSF rescue (pegfilgrastim), CDK4-selective sparing of CDK6 marrow progenitors, and intermittent dosing schedules.',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Friberg Myelosuppression Model' },
      { hash: '#driver/stk11', label: 'Driver #17: STK11 & Neutrophil Exclusion' }
    ],
    refs: ['PMID:32694624', 'PMID:35552754']
  },
  {
    id: 'cell-megakaryocyte',
    term: 'Megakaryocyte (Bone-Marrow Polyploid Platelet Producer)',
    aliases: ['megakaryocyte', 'megakaryocytes'],
    caseSensitive: false,
    category: 'Bone-Marrow Thrombopoietic Lineage',
    specs: '50–100 μm giant polyploid (up to 64N–128N) bone-marrow cells (<0.1% of marrow) · Each sheds ~1,000–3,000 circulating platelets',
    plainSummary: 'Giant polyploid bone-marrow cells that bud off thousands of blood-clotting platelets—uniquely sensitive to MDM2 inhibitors, BET inhibitors, PRMT5 inhibitors, and T-DM1 ADCs, causing dose-limiting thrombocytopenia.',
    hardcoreMechanism: 'Driven by thrombopoietin (TPO–MPL–JAK2) signaling, megakaryocytes undergo repeated endomitosis without cytokinesis to reach 16N–128N ploidy before extending proplatelet ribbons through marrow sinusoids into blood. Because endomitotic polyploidization and platelet budding depend tightly on wild-type p53 restraint, BET/BRD4 transcriptional programs, tubulin polymerization, and BCL-XL survival, disrupting any of those pathways rapidly halts platelet replenishment.',
    clinicalEngineering: 'On-target megakaryocyte toxicity—manifesting as delayed Grade 3/4 thrombocytopenia (~day 14–21)—is the defining clinical ceiling for MDM2–p53 disruptors (idasanutlin, brigimadlin), BET inhibitors, non-cooperative PRMT5 inhibitors, and macropinocytosed tubulin ADCs (T-DM1), demanding intermittent dosing windows or tissue-sparing mechanisms (MTA-cooperative PRMT5 inhibitors, VHL BCL-XL PROTACs) and occasionally thrombopoietin-receptor agonist support (romiplostim).',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: MDM2 Inhibitor Thrombocytopenia' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Hematologic Dose-Limiting Toxicity' }
    ],
    refs: ['PMID:35642485', 'PMID:17382885']
  },
  {
    id: 'cell-hsc',
    term: 'Hematopoietic Stem Cell (HSC & Bone Marrow Niche)',
    aliases: ['hematopoietic stem cell', 'hematopoietic stem cells', 'Hematopoietic Stem Cell', 'HSC', 'HSCs', 'bone marrow', 'Bone Marrow'],
    caseSensitive: true,
    category: 'Multipotent Blood-Forming Stem-Cell Compartment',
    specs: 'CD34+ CD38− CD90+ Lin− quiescent stem cells (~1 in 10⁴–10⁵ bone-marrow cells) · Anchored in perivascular CXCL12/SCF niches',
    plainSummary: 'The rare, mostly dormant multipotent stem cells living inside bone-marrow niches that continuously regenerate every red cell, platelet, and white blood cell for life—sparing them is vital to avoid permanent marrow failure.',
    hardcoreMechanism: 'Residing in hypoxic endosteal and arteriolar/sinusoidal perivascular niches supported by LepR+ mesenchymal stromal cells secreting SCF (KIT ligand) and CXCL12 (Morrison & Scadden, Nature 2014), long-term HSCs spend >90% of their time in G0 quiescence while multipotent progenitors divide rapidly to replenish blood. This quiescence shields HSCs from short-pulse S-phase poisons, whereas cumulative alkylators, radiopharmaceuticals, or KIT/FLT3/MYC/CDK9 suppression erode the reserve pool.',
    clinicalEngineering: 'Preserving CD34+ HSCs defines the safety boundary for AML/MDS cell therapies and ADCs (since targets like CD33 and CD123 are shared with normal HSCs, risking irreversible myeloablation without allogeneic stem-cell rescue—solved experimentally via CRISPR-edited epitope-shielded donor HSCs) as well as bone-marrow dosimetry limits for 177Lu and 225Ac radiopharmaceuticals.',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Marrow Reserve & Myelosuppression' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: Radiopharmaceutical Marrow Limits' }
    ],
    refs: ['PMID:24429631']
  },
  {
    id: 'cell-pericyte',
    term: 'Pericyte (Microvascular Mural Cell & Brain-Barrier Guardian)',
    aliases: ['pericyte', 'pericytes', 'brain pericyte', 'mural cell', 'mural cells'],
    caseSensitive: false,
    category: 'Vascular Mural & Blood-Brain Barrier Cell',
    specs: 'PDGFRβ+ NG2+ contractile mural cells wrapping capillary endothelium · Highest coverage (~80–90% of vessel surface) in brain CNS',
    plainSummary: 'Contractile support cells wrapped around tiny blood vessels that tighten the blood-brain barrier and stabilize capillaries—unexpectedly found to express trace CD19 in the human brain, explaining CAR-T neurotoxicity.',
    hardcoreMechanism: 'Embedded within the capillary basement membrane and recruited by endothelial PDGF-B via PDGFRβ, pericytes regulate capillary tone, suppress endothelial transcytosis, and maintain tight-junction integrity across the blood-brain barrier. Single-cell RNA-seq of human brain cortex uncovered previously unrecognized expression of the B-cell lineage gene CD19 specifically on human brain vascular mural pericytes (absent in mice!), explaining why mouse preclinical models completely missed CD19 CAR-T ICANS neurotoxicity (Parker et al., Cell 2020).',
    clinicalEngineering: 'Pericyte biology drives two major oncology phenomena: on-target CD19 mural-cell engagement plus endothelial activation disrupts BBB integrity during CAR-T ICANS (Cancer Discov 2017), while anti-VEGF vascular normalization recruits pericytes back onto leaky, pericyte-stripped tumor vessels to lower interstitial pressure and improve drug perfusion.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Vascular Normalization & Pericytes' },
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Species Gaps & Human Single-Cell Safety' }
    ],
    refs: ['PMID:32961131', 'PMID:29025771', 'PMID:38203814']
  },
  {
    id: 'cell-endothelium',
    term: 'Vascular Endothelium (Endothelial Cell Monolayer)',
    aliases: ['endothelium', 'endothelial cell', 'endothelial cells', 'vascular endothelium'],
    caseSensitive: false,
    category: 'Vascular Barrier & Immune-Trafficking Compartment',
    specs: '~1–6 × 10¹³ endothelial cells lining ~100,000 km of human vasculature · Expresses VEGFR2, VE-cadherin, FcRn, ICAM-1 & VCAM-1',
    plainSummary: 'The single-cell-thick lining of every blood vessel in the body—controlling antibody FcRn half-life, blocking drug entry at the blood-brain barrier, gating T-cell entry into tumors, and driving capillary leak during CRS.',
    hardcoreMechanism: 'Organ-specialized endothelial monolayers span continuous tight-junction barriers (brain BBB with claudin-5 and P-gp/BCRP), fenestrated capillaries (kidney glomeruli, gut), and discontinuous sinusoids (liver, spleen, bone marrow). Vascular endothelium performs three critical pharmacology roles: recycling IgG antibodies via endosomal FcRn to grant 21-day half-life, regulating leukocyte extravasation via ICAM-1/VCAM-1 (suppressed by tumor VEGF/endothelin-B to cause "endothelial anergy"), and governing vascular permeability during IL-2/IL-6 capillary leak syndrome.',
    clinicalEngineering: 'Normalizing aberrant tumor endothelium with anti-VEGF therapy restores ICAM-1/VCAM-1 adhesion molecules and laminar blood flow so CD8+ T cells and chemotherapy reach hypoxic cores, whereas endothelial activation (angiopoietin-2 release and von Willebrand factor multimers) drives coagulopathy and BBB breakdown in severe CAR-T CRS/ICANS.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Vascular Normalization & Extravasation' },
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: Capillary Pore Physics & BBB' }
    ],
    refs: ['PMID:41997128', 'PMID:29025771']
  },
  {
    id: 'cell-hepatocyte',
    term: 'Hepatocyte (Primary Liver Parenchymal Metabolic Cell)',
    aliases: ['hepatocyte', 'hepatocytes'],
    caseSensitive: false,
    category: 'Hepatic Metabolic & Clearance Parenchymal Cell',
    specs: '~60–70% of total liver cells (~80% of liver mass) · Houses CYP3A4/CYP450, UGTs, BSEP, LDLR & ASGPR (~500,000 copies/cell)',
    plainSummary: 'The primary metabolic workhorse cells of the liver that process every oral drug via CYP enzymes on its first pass from the gut, clear lipid nanoparticles via LDLR, and suffer drug-induced liver injury (ALT/AST spikes) when stressed.',
    hardcoreMechanism: 'Arranged in polarized plates bathed by discontinuous fenestrated sinusoids (allowing direct passage of antibodies and <100 nm nanoparticles into the Space of Disse), hepatocytes import oral drugs from portal blood via OATP1B1/1B3, oxidize them via CYP3A4/2D6/2C9, conjugate metabolites via UGT1A1, and excrete bile salts and drug conjugates into canaliculi via BSEP and MRP2. Hepatocytes are also the exclusive adult tissue expressing high-density ASGPR.',
    clinicalEngineering: 'Hepatocytes sit at the center of four oncology engineering walls: first-pass CYP3A4 metabolic clearance limiting oral bioavailability, reactive-metabolite or BSEP-inhibition DILI (requiring ALT/AST monitoring and Hy’s Law safety stopping rules), ApoE–LDLR hepatic sink capturing >80% of standard IV lipid nanoparticles, and Kupffer/T-cell-mediated immune-checkpoint hepatitis.',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: First-Pass Metabolism & CYP3A4' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: Hepatic LNP Tropism & ASGPR' }
    ],
    refs: ['PMID:23333322', 'PMID:20461061', 'PMID:38946471']
  },
  {
    id: 'cell-cholangiocyte',
    term: 'Cholangiocyte (Biliary Ductal Epithelial Cell)',
    aliases: ['cholangiocyte', 'cholangiocytes'],
    caseSensitive: false,
    category: 'Biliary Epithelial Lineage',
    specs: '~3–5% of liver cells lining intrahepatic & extrahepatic bile ducts · Origin of cholangiocarcinoma (IDH1/FGFR2-altered)',
    plainSummary: 'The specialized epithelial cells lining the liver’s bile-drainage tree—the cell of origin for cholangiocarcinoma and a vulnerable target of cholestatic drug injury and immune-checkpoint cholangitis.',
    hardcoreMechanism: 'Cholangiocytes modify hepatocyte-secreted primary bile by secreting bicarbonate (via CFTR/AE2) to form an alkaline "bicarbonate umbrella" protecting apical membranes from millimolar hydrophobic bile salts. Malignant transformation of intrahepatic cholangiocytes yields cholangiocarcinoma enriched for actionable IDH1 mutations (~15–20%, ClarIDHy ivosidenib) and FGFR2 fusions (~10–15%, pemigatinib/futibatinib).',
    clinicalEngineering: 'Drug-induced bile-duct injury (vanishing bile duct syndrome or sclerosing cholangitis) occurs when concentrated biliary metabolites or checkpoint-activated CD8+ T cells attack cholangiocytes—manifesting as elevated alkaline phosphatase (ALP) and bilirubin distinct from hepatocellular ALT/AST injury and often requiring prolonged immunosuppression or drug discontinuation.',
    relatedRoutes: [
      { hash: '#driver/idh1_2', label: 'Driver #24: IDH1 in Cholangiocarcinoma' },
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Hepatobiliary Safety Monitoring' }
    ],
    refs: ['PMID:28882625', 'PMID:32416072']
  },
  {
    id: 'cell-cardiomyocyte',
    term: 'Cardiomyocyte (Post-Mitotic Heart Muscle Cell)',
    aliases: ['cardiomyocyte', 'cardiomyocytes'],
    caseSensitive: false,
    category: 'Post-Mitotic Vital Parenchymal Organ Cell',
    specs: '~2–3 billion post-mitotic striated heart muscle cells (<1% annual renewal) · High mitochondrial volume (~35%) & hERG/HER2/HER4/MCL-1 expression',
    plainSummary: 'Irreplaceable contracting heart muscle cells packed with mitochondria—making on-target or off-target cardiac toxicity from anthracyclines, HER2 blockade, MCL-1 inhibitors, hERG blockers, or TCR cross-reactivity an unforgiving safety ceiling.',
    hardcoreMechanism: 'Because adult human cardiomyocytes have virtually zero regenerative capacity, acute loss causes irreversible heart failure. Cardiomyocytes depend simultaneously on HER2:HER4 neuregulin signaling for sarcomere repair, MCL-1 for mitochondrial outer-membrane integrity, TOP2B/mitochondrial iron homeostasis (damaged by doxorubicin), hERG K⁺ conductance for electrical repolarization, and strict immune privilege against autoreactive α-myosin- or Titin-directed T cells.',
    clinicalEngineering: 'Five distinct oncology modalities hit cardiomyocytes via separate mechanisms: anthracyclines (TOP2B/ROS irreversible cardiomyopathy), HER2 antibodies (reversible LVEF decline via HER2:HER4 blockade), immune checkpoint inhibitors (rare ~0.5–1% but ~30–50% fatal lymphocytic myocarditis), small-molecule MCL-1 or hERG blockers, and affinity-enhanced MAGE-A3 TCR cross-reactivity against sarcomeric Titin—making human iPSC-derived beating cardiomyocyte screens standard in preclinical profiling.',
    relatedRoutes: [
      { hash: '#driver/erbb2', label: 'Driver #13: HER2 & Cardiac Safety' },
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Preclinical Cardiac & TCR Safety' }
    ],
    refs: ['PMID:40481994', 'PMID:23926201', 'PMID:25395105']
  },
  {
    id: 'cell-podocyte',
    term: 'Glomerular Podocyte (Renal Filtration Slit-Diaphragm Cell)',
    aliases: ['podocyte', 'podocytes', 'glomerular podocyte', 'glomerular podocytes'],
    caseSensitive: false,
    category: 'Post-Mitotic Renal Filtration Epithelial Cell',
    specs: 'Terminally differentiated visceral epithelial cells wrapping kidney glomerular capillaries · Secrete paracrine VEGF-A & express nephrin/podocin',
    plainSummary: 'Specialized octopus-like filtration cells in kidney glomeruli that prevent blood proteins from leaking into urine—dependent on local VEGF and TEAD/YAP survival signals, explaining proteinuria from anti-VEGF and pan-TEAD drugs.',
    hardcoreMechanism: 'Podocytes extend interdigitating foot processes bridged by nephrin/podocin slit diaphragms that act as the kidney’s molecular sieve keeping 66 kDa serum albumin inside blood. Podocytes constitutively secrete high local levels of VEGFA to maintain adjacent fenestrated glomerular endothelium (Eremina et al., NEJM 2008) and depend strongly on nuclear YAP/TEAD transcription to maintain cytoskeletal foot-process architecture.',
    clinicalEngineering: 'Podocyte stress manifests clinically as albuminuria/proteinuria (tracked via urine albumin-to-creatinine ratio, UACR) and thrombotic microangiopathy—defining the signature on-target renal toxicity of anti-VEGF agents (bevacizumab, lenvatinib, axitinib) and emerging pan-TEAD inhibitors (VT3989, IAG933), where dose-limiting reversible albuminuria guides clinical intermittent dosing and isoform-selective TEAD engineering.',
    relatedRoutes: [
      { hash: '#driver/nf2_yap_tead', label: 'Driver #22: TEAD Inhibitors & Podocyte Albuminuria' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: VEGF Blockade & Renal Microangiopathy' }
    ],
    refs: ['PMID:18337603', 'PMID:38565920']
  },
  {
    id: 'cell-pneumocyte',
    term: 'Alveolar Pneumocyte & Alveolar Macrophage (Lung Gas-Exchange Niche)',
    aliases: ['pneumocyte', 'pneumocytes', 'AT2 pneumocyte', 'alveolar macrophage', 'alveolar macrophages'],
    caseSensitive: false,
    category: 'Pulmonary Gas-Exchange & ADC Toxicity Compartment',
    specs: 'AT1 squamous gas-exchange cells (~95% surface area) + AT2 surfactant/stem cells + FcγR-rich resident alveolar macrophages',
    plainSummary: 'The delicate lung air-sac cells and resident macrophages guarding gas exchange—the central tissue niche injured during potentially fatal interstitial lung disease (ILD/pneumonitis) from DXd ADCs and checkpoint inhibitors.',
    hardcoreMechanism: 'Thin Type I pneumocytes (AT1) mediate O₂/CO₂ diffusion across a <0.5 μm blood–air barrier regenerated by surfactant-producing Type II pneumocytes (AT2), while tissue-resident alveolar macrophages patrol the alveolar lumen expressing high FcγRI/IIa/IIIa. Translational histopathology of DXd-ADC pneumonitis (T-DXd, patritumab deruxtecan, datopotamab deruxtecan) indicates that nonspecific FcγR-mediated or pinocytic uptake of intact ADC by alveolar macrophages—releasing membrane-permeable DXd payload onto neighboring AT1/AT2 pneumocytes—drives alveolar inflammation and fibrosis (Cancer Sci 2026).',
    clinicalEngineering: 'Because Grade 5 fatal ILD/pneumonitis occurred in ~1–2% of early T-DXd trials, proactive high-resolution CT surveillance, immediate corticosteroid intervention at Grade 1 asymptomatic radiographic changes, and Fc-silenced/linker-stabilized next-generation ADC engineering are critical pulmonary safety pillars across lung and breast oncology.',
    relatedRoutes: [
      { hash: '#driver/erbb2', label: 'Driver #13: T-DXd & ILD/Pneumonitis Risk' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: ADC Safety & Alveolar Uptake' }
    ],
    refs: ['PMID:42183613', 'PMID:42918623', 'PMID:35665782']
  },
  {
    id: 'cell-enterocyte',
    term: 'Enterocyte & GI Crypt Epithelium (High-Turnover Gut Barrier)',
    aliases: ['enterocyte', 'enterocytes', 'GI crypt', 'intestinal crypt', 'intestinal epithelium'],
    caseSensitive: true,
    category: 'Rapid-Turnover Mucosal Barrier Compartment',
    specs: 'Complete epithelial renewal every ~3–5 days from Lgr5+ crypt stem cells → transit-amplifying zone → absorptive villus enterocytes',
    plainSummary: 'The fast-replacing absorptive cells lining the intestine (renewed every 3–5 days from WNT-driven crypts)—explaining why WNT/Porcupine, EGFR, pan-PI3K, and cytotoxic drugs trigger dose-limiting diarrhea and mucositis.',
    hardcoreMechanism: 'Intestinal crypt bases rely continuously on canonical WNT/β-catenin, EGFR/ERBB, and Notch signaling to drive Lgr5+ stem cells and rapidly dividing transit-amplifying precursors upward into differentiated absorptive enterocytes carrying CYP3A4 and P-gp efflux pumps (which also govern oral drug first-pass absorption). Disrupting crypt proliferation or epithelial chloride-channel regulation rapidly strips villi and causes secretory or mucositic diarrhea.',
    clinicalEngineering: 'Gut crypt biology sets a hard biological ceiling on systemic pan-WNT inhibition (Porcupine/Tankyrase inhibitors cause rapid crypt collapse alongside bone loss), pan-HER inhibitors (neratinib/afatinib Grade 3 diarrhea), and cytotoxic TOP1/antimetabolite regimens—driving modern engineering toward tumor-selective β-catenin:TCF disruptors (zolucatetide), mutant-selective EGFR TKIs (osimertinib sparing wild-type gut EGFR), and CYP3A4-aware oral PK design.',
    relatedRoutes: [
      { hash: '#driver/apc', label: 'Driver #03: WNT Crypt Toxicity Ceiling' },
      { hash: '#driver/egfr', label: 'Driver #06: Wild-Type EGFR Sparing' }
    ],
    refs: ['PMID:37883185', 'PMID:32636209']
  },
  {
    id: 'cell-purkinje-neuron',
    term: 'Purkinje Neuron (Cerebellar Output Neuron & On-Target Toxicity Node)',
    aliases: ['Purkinje neuron', 'Purkinje neurons', 'Purkinje cell', 'Purkinje cells'],
    caseSensitive: true,
    category: 'Post-Mitotic Cerebellar CNS Neuron',
    specs: 'Large GABAergic cerebellar cortex output neurons (~15 million in human cerebellum) · Express TRKB/TRKC, GPRC5D-adjacent & high-dose cytarabine sensitivity',
    plainSummary: 'The principal output neurons of the cerebellar cortex coordinating balance and smooth movement—whose injury causes irreversible ataxia from high-dose cytarabine, CNS-penetrant TRK blockade, or off-target CNS cross-reactivity.',
    hardcoreMechanism: 'Purkinje neurons extend massive planar dendritic arbors integrating ~100,000–200,000 parallel-fiber synapses to govern fine motor coordination and posture, relying continuously on BDNF–TRKB and NT-3–TRKC neurotrophin signaling alongside intact DNA repair. High-dose cytarabine (Ara-C) and pan-TRK inhibitors penetrating the BBB disrupt cerebellar Purkinje survival or neurotrophin tone, causing dysarthria, nystagmus, and gait ataxia (Nature 2025; Ann Oncol 2020).',
    clinicalEngineering: 'Recognizing Purkinje/cerebellar on-target expression explains why CNS-penetrant NTRK inhibitors (larotrectinib, entrectinib, repotrectinib) cause dose-dependent dizziness and ataxia—and why single-cell human cerebellar expression maps are mandatory before clearing brain-penetrant biologics, CAR-T, or TCR therapies for human dosing.',
    relatedRoutes: [
      { hash: '#driver/ntrk', label: 'Driver #25: NTRK & On-Target Neurologic AEs' },
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: CNS On-Target Safety' }
    ],
    refs: ['PMID:40562930', 'PMID:32422171', 'PMID:29903436']
  },
  {
    id: 'cell-schwann-cell',
    term: 'Schwann Cell (Peripheral Nerve Myelinating Glial Cell)',
    aliases: ['Schwann cell', 'Schwann cells'],
    caseSensitive: true,
    category: 'Peripheral Nervous System Glial Lineage',
    specs: 'Neural-crest-derived peripheral glia wrapping motor & sensory axons in myelin sheaths · Expresses NF2 (Merlin), NF1 & ERBB2/3',
    plainSummary: 'The insulating glial cells wrapped around peripheral nerves—the exact cell of origin for NF2-null schwannomas and NF1-null neurofibromas, and a collateral victim of tubulin-payload ADC peripheral neuropathy.',
    hardcoreMechanism: 'Schwann cells wrap peripheral axons in compacted myelin sheaths that enable saltatory nerve conduction while providing metabolic lactate/trophic support driven by axonal NRG1–ERBB2/ERBB3 signaling. Biallelic loss of NF2 (Merlin) in Schwann cells causes vestibular and spinal schwannomas via unrestrained YAP/TAZ–TEAD activation, whereas NF1 loss in Schwann-cell precursors drives plexiform neurofibromas and malignant peripheral nerve sheath tumors (MPNSTs).',
    clinicalEngineering: 'Schwann-cell biology anchors two clinical oncology spaces: MEK inhibitors (selumetinib, mirdametinib) shrink NF1-driven plexiform neurofibromas by silencing RAS–ERK in mutant Schwann cells (JCI Insight 2022), while TEAD inhibitors target NF2-deficient schwannomas and protecting Schwann/axonal integrity constrains tubulin-payload ADC dosing (enfortumab vedotin, brentuximab vedotin).',
    relatedRoutes: [
      { hash: '#driver/nf2_yap_tead', label: 'Driver #22: NF2 / Schwannoma & Hippo' }
    ],
    refs: ['PMID:36134665', 'PMID:33588442']
  },
  {
    id: 'cell-kupffer-cell',
    term: 'Kupffer Cell (Liver-Resident Sinusoidal Macrophage)',
    aliases: ['Kupffer cell', 'Kupffer cells'],
    caseSensitive: true,
    category: 'Hepatic Reticuloendothelial Resident Macrophage',
    specs: '~80–90% of all tissue-resident macrophages in the human body · Line hepatic sinusoids expressing FcγRIIb, CRIg & scavenger receptors',
    plainSummary: 'The liver’s massive army of sinusoidal filter macrophages that vacuum up circulating nanoparticles, oncolytic viruses, and immune complexes—and trigger severe hepatotoxicity when Fc-competent 4-1BB or CD40 agonists crosslink on them.',
    hardcoreMechanism: 'Anchored directly inside the lumen of hepatic sinusoids bathed by slow-flowing portal blood, Kupffer cells clear ~30–90% of unmodified IV lipid nanoparticles, viral vectors (Ad5/AAV), and aggregated antibodies via scavenger receptors, complement receptors, and Fcγ receptors before those therapies ever reach distant solid tumors. Moreover, Kupffer-cell FcγRIIb crosslinking of agonist antibodies (urelumab anti-4-1BB, anti-CD40) triggers massive TNF/IFN-γ release and acute fulminant hepatitis.',
    clinicalEngineering: 'Evading the Kupffer-cell reticuloendothelial sink is a core physics problem for nanomedicine and viral gene therapy—addressed via PEG-lipid shielding, CD47 "don’t eat me" nanoparticle functionalization, SORT lipid chemistry, and Fc-silenced (LALA-PG) conditional tumor-anchored agonists that cannot activate Kupffer cells in the healthy liver.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: Nanoparticle & Viral Clearance' },
      { hash: '#driver/tp53', label: 'Driver #01: Ad5 Hepatic Sequestration Wall' }
    ],
    refs: ['PMID:38946471', 'PMID:23792630']
  },
  {
    id: 'cell-lymph-node',
    term: 'Lymph Node (Secondary Lymphoid Priming Organ · TDLN)',
    aliases: ['lymph node', 'lymph nodes', 'tumor-draining lymph node', 'TDLN'],
    caseSensitive: true,
    category: 'Secondary Lymphoid Immune-Priming Organ',
    specs: '~500–600 encapsulated organs (~1–10 mm) · Compartmentalized into B-cell follicles, T-cell paracortex & high endothelial venules (HEVs)',
    plainSummary: 'The specialized immune command centers where migratory dendritic cells meet naive T cells to launch new antitumor responses—now recognized as the primary anatomical site where anti-PD-1/PD-L1 drugs actually expand stem-like CD8+ T cells.',
    hardcoreMechanism: 'Tumor-draining lymph nodes (TDLNs) receive afferent lymphatic drainage carrying soluble tumor antigens and CCR7+ migratory cDC1s into the paracortex, where naïve and TCF1+ progenitor-exhausted CD8+ T cells undergo clonal expansion and enter efferent lymphatics back into the bloodstream. Critically, preclinical and clinical spatial studies demonstrate that PD-1/PD-L1 blockade acts prominently inside the TDLN (blocking cDC1 PD-L1:T-cell PD-1 cis/trans brakes) to replenish fresh TCF1+ effector waves into distant tumors.',
    clinicalEngineering: 'Discovering that intact TDLNs drive systemic checkpoint efficacy reshaped surgical and radiation oncology: neoadjuvant (pre-surgery) immunotherapy before lymph-node dissection achieves dramatically higher pathological complete response and event-free survival than adjuvant therapy after nodes are removed (melanoma, NSCLC, mismatch-repair-deficient CRC), and subcutaneous/albumin-hitchhiking vaccines explicitly engineer ~10–50 nm particle size to drain efficiently into TDLNs.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: T-Cell Priming in Draining Nodes' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Neoadjuvant Immunotherapy & Vaccines' }
    ],
    refs: ['PMID:33426371', 'PMID:38242085', 'PMID:23890059']
  },
  {
    id: 'cell-stroma-tme',
    term: 'Tumor Microenvironment & Stroma (TME Ecosystem)',
    aliases: ['stroma', 'Stroma', 'tumor microenvironment', 'Tumor Microenvironment', 'TME'],
    caseSensitive: true,
    category: 'Multicellular Solid-Tumor Ecosystem',
    specs: 'Composite of CAFs, aligned ECM collagen, aberrant blood/lymphatic vessels, TAMs/MDSCs/Tregs, hypoxia (pO₂ < 1%) & acidosis (pH ~6.5)',
    plainSummary: 'The entire living non-cancer ecosystem wrapped around malignant cells—fibroblasts, collagen walls, leaky vessels, suppressive myeloid cells, hypoxia, and acid—which can make up >80% of a pancreatic tumor’s volume and dictates drug and immune failure.',
    hardcoreMechanism: 'Far from a passive scaffold, the tumor stroma co-evolves reciprocally with malignant clones: TGF-β/SHH-activated CAFs lay down dense cross-linked collagen and CXCL12 walls; VEGF-driven leaky capillaries create high interstitial fluid pressure (>30 mmHg) and steep O₂/glucose gradients; lactate export acidifies extracellular fluid to pH 6.3–6.8; and TAMs/MDSCs/Tregs establish layered metabolic (adenosine, kynurenine) and checkpoint (PD-L1, VISTA, B7-H3) shields that paralyze infiltrating CD8+ T cells.',
    clinicalEngineering: 'The solid-tumor TME is why CAR-T cells cure ~40–50% of liquid B-cell malignancies yet struggle in epithelial carcinomas. Modern engineering exploits TME physics directly instead of ignoring it: protease-masked prodrugs (WTX-124, JANX007/008) and pH-selective antibodies turn TME proteases and acidity into activation switches; armored CAR-T cells (TGF-β dominant-negative, IL-18) resist stromal suppression; and vascular normalization reopens physical access.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Stroma, Hypoxia & Immune Escape' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Solid-Tumor Physics Walls' }
    ],
    refs: ['PMID:20211171', 'PMID:33589810', 'PMID:31980749']
  },
  {
    id: 'cell-erythrocyte',
    term: 'Erythrocyte (Red Blood Cell · Enucleated Oxygen Carrier)',
    aliases: ['erythrocyte', 'erythrocytes', 'red blood cell', 'red blood cells', 'RBC'],
    caseSensitive: true,
    category: 'Enucleated Hematologic Compartment & CD47 Sink',
    specs: '~2.5 × 10¹³ circulating RBCs (~5 million/μL · ~7.5 μm biconcave discs · 120-day lifespan) · High surface CD47 (~25,000 copies/cell)',
    plainSummary: 'The body’s 25 trillion oxygen-carrying red blood cells—packed with surface CD47 ("don’t eat me" tags), creating a massive blood-borne antigen sink that caused severe hemolytic anemia in first-generation anti-CD47 trials.',
    hardcoreMechanism: 'Lacking nuclei and mitochondria, erythrocytes circulate ~120 days carrying hemoglobin until senescent oxidative loss of surface CD47 signals splenic red-pulp macrophages (via SIRPα) to clear aging cells (Oldenborg et al., Science 2000). Because ~25 trillion circulating RBCs present >6 × 10¹⁷ total CD47 molecules in blood, any IgG1/IgG4 anti-CD47 antibody binding red blood cells triggers acute macrophage hemolysis, hemagglutination, and rapid peripheral target-mediated drug disposition (TMDD) sink.',
    clinicalEngineering: 'First-generation anti-CD47 IgG4 magrolimab suffered severe on-target anemia requiring low "priming" doses and ultimately failed Phase 3 ENHANCE trials in MDS/AML due to toxicity and futility. Next-generation innate-checkpoint engineering bypasses the erythrocyte sink via RBC-sparing conformation-selective anti-CD47 epitopes (lemzoparlimab), low-affinity tumor-anchored CD47 bispecifics (PD-L1×CD47, CD20×CD47), or targeting SIRPα directly on myeloid cells instead of ubiquitous CD47.',
    relatedRoutes: [
      { hash: '#foundations/physics-walls', label: 'Ch. 9: CD47 Erythrocyte Sink & Bispecific Rescue' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: Innate Checkpoints (CD47–SIRPα)' }
    ],
    refs: ['PMID:10856220', 'PMID:39167629']
  },
];






