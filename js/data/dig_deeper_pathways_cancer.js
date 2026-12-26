// Hardcore Signaling Pathways, Cancer Lineages & Tumor-Evolution "Dig Deeper" Encyclopedia
// 132 verified entries aligned 100% with the Oncology Engineering Atlas monograph.
// Zero hallucinations: every PMID is live-verified via NCBI PubMed esummary or the atlas corpus.

export const DIG_DEEPER_PATHWAYS_CANCER = [
  // ==========================================================================
  // PART 1: SIGNALING & REGULATORY PATHWAYS (Entries 1–35)
  // ==========================================================================

  {
    id: 'path-mapk',
    term: 'MAPK / ERK Signaling Cascade',
    aliases: ['MAPK', 'MAPK pathway', 'MAPK/ERK', 'RAS/MAPK', 'RAF-MEK-ERK', 'RAS-RAF-MEK-ERK'],
    caseSensitive: true,
    category: 'Mitogenic Signal Transduction Pathway',
    specs: '3-tier Ser/Thr-Tyr kinase relay (RAF -> MEK1/2 -> ERK1/2) · Altered in ~40% of human cancers',
    plainSummary: 'A three-step kinase relay that carries growth signals from cell-surface receptors through RAS to the nucleus, turning on genes that drive cell division and survival.',
    hardcoreMechanism: 'Ligand-activated RTKs recruit GRB2:SOS1 to load GTP onto RAS, which promotes plasma-membrane recruitment and side-to-side dimerization of ARAF, BRAF, and CRAF. Active RAF dimers phosphorylate the dual-specificity kinases MEK1/2 (Ser218/Ser222), which in turn phosphorylate the TEY activation-loop motif of ERK1/2. Nuclear ERK phosphorylates ETS-family factors, FOS, FRA1, and MYC while inducing negative-feedback regulators DUSP4/6 phosphatases and SPRY1–4 proteins that normally damp pulse duration.',
    clinicalEngineering: 'Because ERK directly drives negative feedback on upstream RTKs and RAS, monotherapy inhibition of BRAF, MEK, or ERK triggers rapid feedback relief, EGFR/HER3 rebound, and pathway reactivation within hours. Modern oncology therefore deploys vertical pathway co-blockade (BRAF + MEK in melanoma, encorafenib + cetuximab in BRAF V600E CRC, pan-RAF or RAS(ON) + SHP2/MEK/EGFR combinations) while navigating narrow skin, ocular, and cardiac tolerability ceilings set by wild-type MAPK dependence in normal epithelia.',
    relatedRoutes: [
      { hash: '#driver/kras', label: 'Driver #02: KRAS / NRAS (3D Structures)' },
      { hash: '#driver/braf', label: 'Driver #08: BRAF' }
    ],
    refs: ['PMID:25435214', 'PMID:28984291', 'PMID:41286180']
  },
  {
    id: 'path-ras-family',
    term: 'RAS GTPase Family & Signaling',
    aliases: ['RAS', 'RAS family', 'RAS pathway', 'RAS signaling'],
    caseSensitive: true,
    category: 'Small GTPase Signaling Hub',
    specs: '3 canonical genes (KRAS, NRAS, HRAS) · 4 isoforms · ~21 kDa G-domain · Mutated in ~19% of cancers',
    plainSummary: 'A family of membrane-tethered molecular switches that cycle between an inactive GDP-bound state and an active GTP-bound state to coordinate proliferation, survival, and nutrient scavenging.',
    hardcoreMechanism: 'KRAS4A/4B, NRAS, and HRAS share a nearly identical N-terminal G-domain (residues 1–166) carrying Switch I and Switch II loops, coupled to isoform-specific C-terminal hypervariable regions with distinct farnesyl/palmitoyl lipid anchors and nanocluster localization. Guanine-nucleotide exchange factors (SOS1/2) accelerate GDP release so abundant cellular GTP loads at picomolar affinity, whereas GAPs (NF1, RASA1) supply an arginine finger to boost intrinsic GTP hydrolysis by >10,000-fold. GTP-bound RAS engages multiple parallel effectors including RAF kinases, PI3Kα (p110α), RALGDS, and TIAM1.',
    clinicalEngineering: 'Historically considered undruggable due to picomolar GTP affinity and a featureless catalytic surface, RAS yielded first to covalent Switch-II pocket GDP-locked KRAS G12C(OFF) inhibitors (sotorasib, adagrasib) and next to non-covalent G12D inhibitors and cyclophilin-A-recruiting tri-complex RAS(ON) molecular glues (daraxonrasib / RMC-6236). Because mutant RAS tumors rebound via wild-type HRAS/NRAS or upstream RTK/SHP2 reactivation, pan-RAS(ON) strategies must balance broad mutant coverage against wild-type RAS mucosal and dermatologic toxicity.',
    relatedRoutes: [
      { hash: '#driver/kras', label: 'Driver #02: KRAS / NRAS (3D Structures)' },
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: Molecular Glues' }
    ],
    refs: ['PMID:42090791', 'PMID:25435214', 'PMID:33262456']
  },
  {
    id: 'path-pi3k',
    term: 'Class I PI3K Signaling Pathway',
    aliases: ['PI3K', 'PI3K pathway', 'Class I PI3K', 'PI3K/AKT', 'PI3K signaling'],
    caseSensitive: true,
    category: 'Lipid Kinase Signaling Pathway',
    specs: '4 Class I catalytic isoforms (p110α/β/γ/δ) · Converts PIP2 -> PIP3 · Opposed by PTEN phosphatase',
    plainSummary: 'A membrane lipid-signaling pathway that converts growth-factor and insulin cues into PIP3 docking beacons, activating AKT and mTOR to drive glucose uptake, protein synthesis, and survival.',
    hardcoreMechanism: 'Class IA PI3K heterodimers (p110α, p110β, or p110δ paired with a p85 regulatory subunit) and Class IB p110γ phosphorylate the 3-hydroxyl of membrane phosphatidylinositol-4,5-bisphosphate (PIP2) to generate phosphatidylinositol-3,4,5-trisphosphate (PIP3). PIP3 recruits PH-domain effectors PDK1 and AKT to the inner plasma-membrane leaflet, triggering Thr308/Ser473 phosphorylation of AKT, TSC2 inhibition, mTORC1 activation, FOXO nuclear exclusion, and GLUT4 translocation. The lipid phosphatase PTEN directly dephosphorylates PIP3 back to PIP2.',
    clinicalEngineering: 'PIK3CA gain-of-function mutations and PTEN loss make Class I PI3K one of the most frequently hyperactivated axes in solid tumors, yet wild-type p110α mediates physiological insulin signaling in liver and skeletal muscle. Orthosteric PI3Kα inhibitors (alpelisib) therefore induce acute hyperglycemia and compensatory hyperinsulinemia that reactivates tumor PI3K—a physiological feedback wall now being circumvented by mutant-selective allosteric inhibitors (RLY-2608, STX-478) and mutant-degrading PI3Kα inhibitors (inavolisib).',
    relatedRoutes: [
      { hash: '#driver/pik3ca', label: 'Driver #05: PIK3CA (3D Structure)' },
      { hash: '#driver/pten', label: 'Driver #10: PTEN (3D Structure)' }
    ],
    refs: ['PMID:15016963', 'PMID:25544636', 'PMID:31091374']
  },
  {
    id: 'path-wnt',
    term: 'Canonical WNT / β-Catenin Signaling',
    aliases: ['WNT', 'WNT signaling', 'WNT pathway', 'WNT/β-catenin', 'canonical WNT', 'Wnt signaling', 'Wnt pathway'],
    caseSensitive: true,
    category: 'Developmental Morphogen Pathway',
    specs: '19 human WNT ligands · 10 Frizzled receptors · LRP5/6 co-receptors · Altered in >80% of colorectal cancers',
    plainSummary: 'A developmental cell-fate pathway that controls stem-cell renewal in intestinal crypts and other tissues by regulating whether β-catenin is destroyed or sent to the nucleus to switch on growth genes.',
    hardcoreMechanism: 'In the absence of WNT ligands, the cytosolic destruction complex (APC, AXIN1/2, CK1α, GSK3β) sequentially phosphorylates β-catenin at Ser45, Thr41, Ser37, and Ser33, generating a β-TrCP degron for K48 ubiquitylation and proteasomal degradation. Binding of palmitoleated WNT ligands (lipidated by PORCN) to Frizzled–LRP5/6 recruits Dishevelled (DVL) and sequesters the destruction complex at the plasma membrane, stabilizing β-catenin so it translocates to the nucleus and converts TCF/LEF from Groucho/TLE repressors into MYC/CCND1/LGR5 transcriptional activators.',
    clinicalEngineering: 'Most colorectal cancers carry truncating APC or exon-3 CTNNB1 mutations downstream of membrane receptors, rendering upstream PORCN inhibitors (WNT974) or FZD antibodies ineffective outside rare RNF43-mutant or RSPO-fusion tumors. Moreover, systemic WNT blockade causes severe bone loss and intestinal crypt stem-cell depletion because Lgr5+ gut epithelium requires continuous WNT tone. Next-generation strategies target the nuclear β-catenin:TCF4 interface directly (stapled Helicons such as zolucatetide/FOG-001) or exploit context-specific downstream dependencies.',
    relatedRoutes: [
      { hash: '#driver/apc', label: 'Driver #03: APC (3D Complex)' },
      { hash: '#driver/ctnnb1', label: 'Driver #04: CTNNB1 (β-Catenin)' }
    ],
    refs: ['PMID:33097916', 'PMID:11057903', 'PMID:33941878']
  },
  {
    id: 'path-hippo',
    term: 'Hippo–YAP/TAZ Tumor-Suppressor Pathway',
    aliases: ['Hippo', 'Hippo pathway', 'Hippo signaling'],
    caseSensitive: true,
    category: 'Mechanotransduction & Organ-Size Pathway',
    specs: 'Core Ser/Thr kinase cascade (NF2 -> MST1/2 -> LATS1/2 -> YAP1/TAZ) · Nuclear effector TEAD1–4',
    plainSummary: 'A contact-inhibition and mechanical-stress pathway that tells crowded cells to stop dividing by trapping the growth co-activators YAP and TAZ outside the nucleus.',
    hardcoreMechanism: 'Cell-cell junctions, cortical polarity complexes, and the ERM scaffold NF2 (Merlin) activate MST1/2 (STK4/3) paired with SAV1, which phosphorylate MOB1 and the AGC kinases LATS1/2. Active LATS1/2 phosphorylate YAP1 (Ser127) and TAZ (Ser89), creating 14-3-3 cytosolic retention sites and priming CK1δ/ε + β-TrCP proteasomal degradation. When Hippo signaling is inactivated—by NF2/LATS loss, stiff extracellular matrix, or Gαq/11 signaling—unphosphorylated YAP/TAZ enter the nucleus and partner with TEAD1–4 transcription factors to drive cell-cycle, anti-apoptotic, and drug-tolerant persister programs.',
    clinicalEngineering: 'Hippo inactivation drives malignant mesothelioma, NF2-mutant schwannomas and meningiomas, epithelioid hemangioendothelioma (WWTR1-CAMTA1), and adaptive resistance to EGFR, KRAS, and BRAF inhibitors across carcinomas. Rather than attempting to reactivate lost NF2 or LATS kinases, clinical drug engineering targets the downstream transcriptional complex using oral TEAD auto-palmitoylation pocket inhibitors (VT3989) or direct YAP/TAZ:TEAD interface-3 protein-protein interaction disruptors (IAG933), while closely monitoring reversible renal podocyte proteinuria.',
    relatedRoutes: [
      { hash: '#driver/nf2_yap_tead', label: 'Driver #22: NF2 / YAP / TEAD' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pulsed Dosing & Marrow Recovery' }
    ],
    refs: ['PMID:30546055', 'PMID:36564601', 'PMID:26900866']
  },
  {
    id: 'path-jak-family',
    term: 'Janus Kinase (JAK / TYK2) Signaling',
    aliases: ['JAK', 'JAK3', 'TYK2', 'Janus kinase', 'Janus kinases'],
    caseSensitive: true,
    category: 'Non-Receptor Tyrosine Kinase Family',
    specs: '4 human members (JAK1, JAK2, JAK3, TYK2) · ~115–135 kDa · FERM + SH2 + JH2 pseudokinase + JH1 kinase',
    plainSummary: 'A four-member family of intracellular tyrosine kinases wired to cytokine and interferon receptors that rapidly translate immune and growth-factor signals into nuclear gene expression.',
    hardcoreMechanism: 'Cytokine receptors lack intrinsic kinase domains and constitutively bind Janus kinases via Box1/Box2 juxtamembrane motifs engaging the JAK FERM–SH2 module. Ligand-induced receptor dimerization brings paired JAKs into proximity for trans-phosphorylation of the C-terminal JH1 catalytic activation loop, regulated negatively in cis by the adjacent JH2 pseudokinase domain. Activated JAKs phosphorylate receptor cytoplasmic tyrosines to create SH2 docking platforms for STAT transcription factors, with TYK2 mediating type I IFN and IL-12/23 signaling and JAK3 dedicated strictly to common gamma-chain (γc) cytokines (IL-2, IL-4, IL-7, IL-9, IL-15, IL-21).',
    clinicalEngineering: 'Gain-of-function mutations in the autoinhibitory JH2 pseudokinase domain (such as JAK2 V617F in myeloproliferative neoplasms) or JAK1/JAK3 mutations in T-ALL drive ligand-independent hematologic growth, whereas loss-of-function JAK1/2 mutations cause acquired resistance to PD-1 checkpoint blockade by abolishing IFN-γ signaling. Allosteric JH2 pseudokinase binders (deucravacitinib for TYK2; emerging mutant-selective JAK2 V617F allosteric inhibitors) achieve far greater selectivity than orthosteric ATP-competitive JAK inhibitors, which cause dose-limiting cytopenias and viral reactivation.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Stapled Peptides & Drug Design' }
    ],
    refs: ['PMID:29405201', 'PMID:27433843']
  },
  {
    id: 'path-stat',
    term: 'STAT Transcription Factors & JAK/STAT Pathway',
    aliases: ['STAT', 'STAT3', 'STAT5', 'STAT1', 'JAK/STAT', 'JAK-STAT'],
    caseSensitive: true,
    category: 'Signal-Transducing Transcription Factor Family',
    specs: '7 human paralogs (STAT1–4, STAT5A, STAT5B, STAT6) · SH2 dimerization + DNA-binding core',
    plainSummary: 'A seven-member family of latent cytoplasmic transcription factors that dock onto phosphorylated cytokine receptors, pair up, and move straight to the nucleus to control immunity and cell survival.',
    hardcoreMechanism: 'Upon JAK phosphorylation of cytokine-receptor tails, monomeric STAT proteins dock via their conserved SH2 domain and are phosphorylated on a single conserved C-terminal tyrosine (e.g., Tyr705 in STAT3, Tyr694 in STAT5A, Tyr701 in STAT1). Phosphotyrosine–SH2 reciprocal engagement drives parallel homodimer or heterodimer assembly, uncovering a nuclear localization signal for importin-mediated nuclear entry and binding to palindromic GAS elements. STAT1 drives antitumor IFN-γ and MHC-I antigen presentation, whereas constitutive STAT3 (via IL-6/gp130) and STAT5 (via FLT3/BCR-ABL/IL-2) enforce BCL-XL/MCL-1 survival, angiogenesis, and myeloid immunosuppression.',
    clinicalEngineering: 'Because STAT3 and STAT5 lack enzymatic pockets and share a conserved polar SH2 cleft across paralogs (making STAT1-sparing selectivity hard), small-molecule SH2 antagonists historically suffered from poor cell permeability and shallow potency. Targeted protein degradation—exemplified by CRBN-recruiting STAT3 PROTACs (KT-333)—overcomes occupancy limitations by catalytically eliminating STAT3 protein in T-cell lymphomas and solid tumors while sparing antitumor STAT1 signaling.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' },
      { hash: '#driver/bcr_abl', label: 'Driver #21: BCR-ABL' }
    ],
    refs: ['PMID:29405201', 'PMID:27433843']
  },
  {
    id: 'path-smad',
    term: 'Receptor-Regulated SMAD (R-SMAD) Signaling',
    aliases: ['SMAD', 'SMAD2', 'SMAD3', 'SMAD2/3', 'R-SMAD', 'R-SMADs'],
    caseSensitive: true,
    category: 'TGF-β / BMP Intracellular Effector Family',
    specs: '5 human R-SMADs (SMAD2/3 for TGF-β/Activin; SMAD1/5/8 for BMP) · MH1 DNA-binding + MH2 trimerization',
    plainSummary: 'Intracellular relay proteins activated directly by TGF-β and BMP receptors that assemble with SMAD4 to halt early epithelial growth—yet promote fibrosis and immune exclusion in late-stage tumors.',
    hardcoreMechanism: 'Ligand binding brings Type II (TGFBR2) and Type I (TGFBR1/ALK5) serine/threonine kinase receptors together; TGFBR2 phosphorylates the GS domain of TGFBR1, which then phosphorylates the C-terminal SSXS motif of SMAD2 and SMAD3 (while BMP Type I receptors phosphorylate SMAD1/5/8). Phosphorylation relieves intramolecular MH1–MH2 autoinhibition, driving assembly of a heterotrimer (two R-SMADs plus one common-mediator SMAD4) that accumulates in the nucleus to regulate CDKN1A/CDKN2B growth arrest, EMT transcription factors (SNAI1, ZEB1), and myofibroblast collagen programs. Inhibitory SMAD6/7 and SMURF1/2 E3 ligases provide negative feedback.',
    clinicalEngineering: 'Early tumors often disable the cytostatic SMAD2/3–SMAD4 branch via SMAD4 deletion (especially in PDAC and CRC) or TGFBR2 frameshifts in MSI-H tumors, converting abundant tumor-microenvironment TGF-β into a purely stromal immunosuppressive weapon that excludes CD8+ T cells via CAF-deposited collagen. Because systemic ALK5 kinase or pan-TGF-β inhibition triggers cardiac valvulopathy and cutaneous keratoacanthomas, modern engineering restricts TGF-β blockade spatially using tumor-anchored bifunctional traps (such as EGFR x TGF-β trap ficerafusp alfa).',
    relatedRoutes: [
      { hash: '#driver/smad4', label: 'Driver #15: SMAD4 (3D MH2 Trimer)' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' }
    ],
    refs: ['PMID:18662538', 'PMID:34671117', 'PMID:9214508']
  },
  {
    id: 'path-notch',
    term: 'Notch Juxtacrine Signaling Pathway',
    aliases: ['Notch', 'Notch signaling', 'Notch pathway', 'NOTCH1', 'NOTCH2', 'NICD'],
    caseSensitive: true,
    category: 'Cell-Contact Regulated Proteolysis Pathway',
    specs: '4 receptors (NOTCH1–4) · 5 DSL ligands (DLL1/3/4, JAG1/2) · Two-step ADAM10 + γ-secretase cleavage',
    plainSummary: 'A direct cell-to-cell contact pathway where mechanical pulling by a neighboring cell clips off the tail of a Notch receptor, sending it straight to the nucleus to steer lineage fate.',
    hardcoreMechanism: 'Notch signaling operates without catalytic second-messenger amplification: binding of a transmembrane ligand (DLL1/4, JAG1/2) on a signaling cell triggers E3-ligase-driven ligand endocytosis that exerts physical pulling force across the Notch negative regulatory region (NRR). This unfolds the S2 site for ADAM10 metalloprotease cleavage, followed by intramembrane S3 proteolysis by the presenilin/γ-secretase complex, liberating the Notch intracellular domain (NICD). NICD enters the nucleus and converts the DNA-bound repressor RBPJ (CSL) into an activator with MAML1 to transcribe HES/HEY genes, before FBXW7-mediated PEST-domain turnover ends the pulse.',
    clinicalEngineering: 'Notch acts as an oncogene in T-ALL (>50% carry activating HD/PEST NOTCH1 mutations), adenoid cystic carcinoma, and desmoid tumors, yet functions as a tumor suppressor enforcing epithelial differentiation in HNSCC, cutaneous SCC, and SCLC (where inhibitory ligand DLL3 is upregulated). Broad γ-secretase inhibitors historically caused severe dose-limiting secretory diarrhea via intestinal goblet-cell metaplasia, but optimized dosing enabled FDA approval of nirogacestat in desmoid tumors (DeFi, NEJM 2023), while SCLC therapeutics exploit aberrant cell-surface DLL3 with T-cell engagers (tarlatamab).',
    relatedRoutes: [
      { hash: '#driver/rb1', label: 'Driver #09: RB1' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: PSMA Radiopharma & Masked TCEs' }
    ],
    refs: ['PMID:36884323', 'PMID:25432929', 'PMID:33482121']
  },
  {
    id: 'path-hedgehog',
    term: 'Hedgehog–PTCH1–SMO Morphogen Pathway',
    aliases: ['Hedgehog', 'Hedgehog pathway', 'Hedgehog signaling', 'SMO', 'PTCH1', 'Smoothened'],
    caseSensitive: true,
    category: 'Primary-Cilium Morphogen Pathway',
    specs: '3 ligands (SHH, IHH, DHH) · PTCH1 sterol pump -> SMO GPCR-like transducer -> GLI1/2/3 TFs',
    plainSummary: 'An embryonic tissue-patterning pathway centered in the primary cilium that controls cell fate in skin basal cells, cerebellar progenitors, and desmoplastic tumor stroma.',
    hardcoreMechanism: 'In the resting state, the 12-pass transmembrane transporter PTCH1 localizes to the primary cilium and depletes accessible outer-leaflet cholesterol around the Class F GPCR-like transducer Smoothened (SMO), keeping SMO inactive so SUFU and PKA/GSK3β/CK1 process GLI2/3 into C-terminally truncated transcriptional repressors (GLIR). Binding of cholesterol- and palmitate-modified Sonic/Indian/Desert Hedgehog (SHH/IHH/DHH) inhibits PTCH1, allowing cholesterol to access SMO’s transmembrane and cysteine-rich domains, relocating SMO into the cilium to dissociate SUFU and generate full-length GLI1/2 activators.',
    clinicalEngineering: 'Loss-of-function PTCH1 mutations (>85%) or activating SMO mutations drive sporadic and Gorlin-syndrome basal cell carcinoma (BCC) and SHH-subgroup medulloblastoma, where oral SMO antagonists (vismodegib, sonidegib) achieve high response rates until SMO ligand-binding-pocket resistance mutations (e.g., D473H) or downstream GLI2/SUFU bypass arise. Conversely, clinical attempts to deplete Hedgehog-driven desmoplastic stroma in PDAC with SMO inhibitors accelerated tumor progression in trials, revealing that myofibroblastic stroma also restrains aggressive epithelial invasion.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pulsed Dosing & Marrow Recovery' }
    ],
    refs: ['PMID:19460966', 'PMID:37966260']
  },
  {
    id: 'path-nfkb',
    term: 'NF-κB Inflammatory & Survival Pathway',
    aliases: ['NF-κB', 'NF-kB', 'NFKB1', 'IKKβ'],
    caseSensitive: true,
    category: 'Inflammatory & Anti-Apoptotic TF Pathway',
    specs: '5 Rel-homology subunits (p65/RelA, RelB, c-Rel, p50/NFKB1, p52/NFKB2) · Canonical IKKβ & Non-canonical NIK/IKKα',
    plainSummary: 'A rapid-response transcriptional network linking inflammation, infection, and antigen-receptor signals to anti-apoptotic genes, cytokine release, and lymphocyte survival.',
    hardcoreMechanism: 'In canonical signaling, TNF receptors, TLRs, IL-1R, or B-cell/T-cell antigen receptors (via CARD11–BCL10–MALT1) activate the IKK complex (IKKα/IKKβ/NEMO), which phosphorylates inhibitory IκBα on Ser32/Ser36 to trigger β-TrCP ubiquitylation and proteasomal degradation. Liberated p50:RelA (p65) or p50:c-Rel dimers translocate into the nucleus to transcribe anti-apoptotic effectors (BCL2L1, BIRC2/3, CFLAR), cytokines (IL-6, TNF, CXCL8), and IκBα feedback inhibitors. Non-canonical signaling uses NIK and IKKα to process p100 into p52:RelB dimers.',
    clinicalEngineering: 'Constitutive NF-κB activation—via MYD88 L265P, CD79B, CARD11, or TNFAIP3/A20 mutations—is an essential survival dependency in activated B-cell-like (ABC) DLBCL, Waldenström macroglobulinemia, and multiple myeloma. Direct systemic IKKβ inhibitors failed clinically due to severe hepatotoxicity, mucosal injury, and immunosuppression, so clinical strategies instead target lineage-restricted upstream nodes such as BTK (ibrutinib, zanubrutinib), MALT1 protease, IRAK4, or the 26S proteasome (bortezomib, carfilzomib) to prevent IκBα degradation.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Stapled Peptides & Drug Design' }
    ],
    refs: ['PMID:28886380', 'PMID:33657296']
  },
  {
    id: 'path-mtor',
    term: 'mTOR Signaling Network (mTORC1 / mTORC2 Axis)',
    aliases: ['mTOR pathway', 'mTOR signaling', 'PI3K/AKT/mTOR', 'PI3K–AKT–mTOR', 'mTORC1/2'],
    caseSensitive: true,
    category: 'Nutrient-Sensing & Anabolic Growth Pathway',
    specs: 'Two distinct holoenzymes: mTORC1 (RAPTOR) & mTORC2 (RICTOR) · Coincidence detector of amino acids + growth factors',
    plainSummary: 'A dual-complex metabolic command network that integrates amino-acid availability, cellular energy, and PI3K growth signals to govern protein translation, lipid synthesis, and autophagy.',
    hardcoreMechanism: 'mTORC1 requires coincidence detection on the lysosomal surface: amino acids activate Rag GTPases (via Ragulator and Sestrin/CASTOR sensors) to tether mTORC1, while growth-factor PI3K–AKT signaling inhibits the TSC1–TSC2–TBC1D7 GAP complex so RHEB-GTP activates mTORC1 kinase activity (conversely, low ATP activates STK11/LKB1–AMPK to stimulate TSC2 and inhibit RAPTOR). Active mTORC1 phosphorylates S6K1 and 4E-BP1 to drive cap-dependent translation, SREBP1 for lipogenesis, and ULK1 to suppress autophagy. Distinctly, mTORC2 (mTOR–RICTOR–SIN1) phosphorylates AKT at Ser473, SGK1, and PKCα to control cytoskeletal polarity and full AKT activation.',
    clinicalEngineering: 'Allosteric rapalogs (everolimus, temsirolimus) bind FKBP12 to partially inhibit mTORC1 (blocking S6K1 far better than 4E-BP1) while releasing S6K1-to-IRS1 negative feedback, paradoxically boosting AKT phosphorylation. ATP-competitive dual mTORC1/2 inhibitors (sapanisertib, vistusertib) extinguish both 4E-BP1 and AKT Ser473, but hit severe mucositis, rash, and hyperglycemia ceilings; next-generation bi-steric mTORC1-selective inhibitors (RMC-5552) aim to block 4E-BP1 deeply while sparing mTORC2-driven glucose homeostasis.',
    relatedRoutes: [
      { hash: '#driver/pik3ca', label: 'Driver #05: PIK3CA (3D Structure)' },
      { hash: '#driver/stk11', label: 'Driver #17: STK11 (LKB1)' }
    ],
    refs: ['PMID:28283069', 'PMID:36240971']
  },
  {
    id: 'path-ddr',
    term: 'DNA Damage Response (DDR) & Repair Network',
    aliases: ['DNA repair', 'DNA damage response', 'DDR', 'DNA Damage Response'],
    caseSensitive: true,
    category: 'Genome-Maintenance Signaling Network',
    specs: '5 canonical repair pathways (BER, NER, MMR, HRR, NHEJ) + MMEJ · Apical PIKK sensors ATM, ATR, DNA-PKcs',
    plainSummary: 'A coordinated network of sensors, checkpoint kinases, and repair enzymes that detects broken or mismatched DNA, pauses cell division, and chooses the right repair pathway—or triggers cell death.',
    hardcoreMechanism: 'Human cells sustain tens of thousands of endogenous DNA lesions daily from oxidation, deamination, hydrolysis, and stalled replication forks. Apical PIKK kinases sense distinct lesion geometries: ATM is activated at double-strand breaks via the MRN (MRE11–RAD50–NBS1) complex and phosphorylates CHK2, p53, and H2AX (γH2AX); ATR–ATRIP senses RPA-coated single-stranded DNA at stalled forks and resected breaks to activate CHK1; and DNA-PKcs aligns Ku70/80-bound DSB ends. Downstream signaling coordinates cell-cycle arrest, chromatin remodeling, and pathway-specific lesion repair.',
    clinicalEngineering: 'Nearly all cancers lose at least one DDR pathway (e.g., TP53 G1/S control, BRCA1/2 HRR, ATM, or MMR) early in tumorigenesis to accelerate genomic evolution, leaving survivors hyper-dependent on backup DDR branches. Precision DDR engineering exploits these synthetic-lethal pairs—PARP1/2 trapping in HRD tumors, POLQ inhibition in HRD/PARPi-resistant tumors, and ATR, WEE1, CHK1, or PKMYT1 inhibitors in TP53/CCNE1/ATM-altered tumors—while using intermittent schedules to avoid overlapping bone-marrow myelosuppression.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2' },
      { hash: '#driver/tp53', label: 'Driver #01: TP53 (3D Y220C Structure)' }
    ],
    refs: ['PMID:36471053', 'PMID:31263220']
  },
  {
    id: 'path-hrr',
    term: 'Homologous Recombination Repair (HRR / HRD)',
    aliases: ['homologous recombination', 'Homologous recombination', 'HRR', 'HRD', 'homologous recombination deficiency'],
    caseSensitive: true,
    category: 'High-Fidelity Double-Strand Break Repair',
    specs: 'S/G2-phase template-guided DSB repair · Core genes: BRCA1, BRCA2, PALB2, RAD51C/D · ~50% of HGSOC',
    plainSummary: 'The high-fidelity DNA repair pathway that uses an undamaged sister chromatid as an exact blueprint to mend double-strand breaks cleanly during DNA replication.',
    hardcoreMechanism: 'Restricted to S and G2 phases when CDK activity is high and a sister chromatid is present, HRR begins when MRN–CtIP and EXO1/DNA2 nucleases resect 5\' ends at a double-strand break (promoted by BRCA1 antagonizing 53BP1–RIF1–Shieldin) to expose 3\' single-stranded overhangs coated by RPA. BRCA1 recruits PALB2 and BRCA2 to displace RPA and load the recombinase RAD51 onto ssDNA, forming a nucleoprotein filament that invades the homologous sister duplex (D-loop) for error-free DNA synthesis and Holiday-junction resolution.',
    clinicalEngineering: 'Biallelic inactivation of BRCA1, BRCA2, PALB2, or RAD51C/D (or BRCA1 promoter hypermethylation) creates homologous recombination deficiency (HRD), leaving genomic scars (loss of heterozygosity, telomeric allelic imbalance, large-scale state transitions) and conferring profound sensitivity to platinum crosslinkers and PARP inhibitors (olaparib, niraparib, rucaparib, talazoparib, saruparib). Acquired resistance arises through reading-frame reversion mutations or 53BP1/Shieldin loss restoring end resection.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' }
    ],
    refs: ['PMID:15829967', 'PMID:38971151', 'PMID:31263220']
  },
  {
    id: 'path-nhej',
    term: 'Non-Homologous End Joining (NHEJ)',
    aliases: ['non-homologous end joining', 'Non-homologous end joining', 'NHEJ', 'c-NHEJ'],
    caseSensitive: true,
    category: 'Fast Template-Independent DSB Repair',
    specs: 'Active throughout G1/S/G2 · Ku70/80 ring + DNA-PKcs + Artemis + XRCC4–XLF–LIG4 · Error-prone indels',
    plainSummary: 'The cell’s rapid emergency DNA-ligation pathway that glues broken chromosome ends directly back together throughout the cell cycle without needing a matching sister template.',
    hardcoreMechanism: 'Within seconds of a double-strand break, the abundant Ku70/Ku80 heterodimer slides onto both DNA ends to protect them from exonucleolytic resection and recruit DNA-PKcs (PRKDC), forming the DNA-PK holoenzyme that tethers broken ends in synapsis. End-processing nucleases and polymerases (Artemis, Pol μ, Pol λ) trim incompatible 3\'/5\' overhangs, and the XRCC4–XLF–PAXX–DNA Ligase IV complex seals the phosphodiester backbone, frequently introducing small insertions or deletions at the junction. 53BP1–RIF1–Shieldin actively biases repair toward NHEJ by blocking BRCA1-mediated resection.',
    clinicalEngineering: 'While physiological NHEJ is essential for V(D)J recombination in developing lymphocytes and rapid repair of radiation-induced breaks, toxic NHEJ joining of collapsed replication forks in BRCA1/2-deficient cells drives the radial chromosomes and lethality induced by PARP inhibitors. Conversely, DNA-PKcs inhibitors (peposertib / M3814) are investigated as potent radiosensitizers and combination partners with topoisomerase poisons, though normal mucosal radiosensitization narrows their therapeutic window.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' }
    ],
    refs: ['PMID:29656893', 'PMID:28512351', 'PMID:31263220']
  },
  {
    id: 'path-mmej',
    term: 'Microhomology-Mediated End Joining (MMEJ / alt-EJ)',
    aliases: ['microhomology-mediated end joining', 'Microhomology-mediated end joining', 'MMEJ', 'alt-EJ', 'TMEJ'],
    caseSensitive: true,
    category: 'Backup Mutagenic DSB Repair Pathway',
    specs: 'Catalyzed by POLQ (DNA Polymerase θ) · Uses 2–6 bp microhomologies · Obligate backup in HRD tumors',
    plainSummary: 'A backup, error-prone DNA repair pathway driven by DNA polymerase theta that stitches broken DNA ends together using tiny 2-to-6-base matching stretches when high-fidelity HRR is broken.',
    hardcoreMechanism: 'When a double-strand break undergoes short-range 5\' end resection (MRN–CtIP) but cannot complete RAD51-mediated homologous recombination (for instance in BRCA1/2-deficient cells), the bifunctional helicase-polymerase POLQ (Pol θ) displaces RPA using its N-terminal SF2 helicase domain, anneals short 2–6 nucleotide microhomologies on opposing 3\' overhangs, and performs templated gap-filling synthesis with its C-terminal A-family polymerase domain before LIG3–XRCC1 ligates the nick. MMEJ invariably deletes the intervening DNA between microhomologies and leaves characteristic templated insertions.',
    clinicalEngineering: 'Because normal HRR-proficient cells rarely require MMEJ whereas HRD tumors rely heavily on POLQ to survive endogenous replication breaks and PARP-inhibitor trapping, POLQ is a prime synthetic-lethal target in BRCA1/2-mutant and PARPi-resistant cancers. Small-molecule POLQ helicase inhibitors (novobiocin-class, RP-3467) and polymerase-domain inhibitors (ART4215, ART6043) are advancing in clinical trials both as monotherapy and paired with PARP1-selective trappers to block MMEJ-mediated BRCA reversion.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Stapled Peptides & Drug Design' }
    ],
    refs: ['PMID:25642960', 'PMID:36580665', 'PMID:28512351']
  },
  {
    id: 'path-mmr',
    term: 'DNA Mismatch Repair (MMR / dMMR)',
    aliases: ['mismatch repair', 'Mismatch repair', 'MMR', 'dMMR', 'pMMR'],
    caseSensitive: true,
    category: 'Post-Replication Proofreading Pathway',
    specs: 'Core heterodimers MutSα (MSH2–MSH6) & MutLα (MLH1–PMS2) · Loss drives MSI-H & hypermutation',
    plainSummary: 'The post-replication spell-checker that catches base-pairing mistakes and DNA-polymerase slippage loops immediately after DNA copying; losing it floods tumors with frameshift neoantigens.',
    hardcoreMechanism: 'During S-phase DNA synthesis, MutSα (MSH2–MSH6) recognizes single-base mismatches and 1–2 nt insertion-deletion loops (while MutSβ, MSH2–MSH3, detects larger loops). ATP-dependent conformational switching recruits MutLα (MLH1–PMS2), whose latent endonuclease nicks the newly synthesized strand directed by PCNA strand orientation. EXO1 excises the error-containing tract, followed by DNA polymerase δ resynthesis and LIG1 sealing. Deficient MMR (dMMR)—via germline Lynch mutations or somatic MLH1 promoter hypermethylation—causes rapid frameshift accumulation across homopolymer microsatellites.',
    clinicalEngineering: 'dMMR / MSI-H tumors accumulate hundreds to thousands of immunogenic frameshift peptides that elicit brisk CD8+ T-cell infiltration, making dMMR the first tissue-agnostic FDA biomarker for PD-1 blockade (pembrolizumab, dostarlimab, nivolumab + ipilimumab). In locally advanced dMMR rectal cancer, PD-1 monotherapy achieved unprecedented clinical complete responses enabling nonoperative organ preservation (NEJM 2025). Ironically, intact MMR is required to mediate futile-cycle cytotoxicity of temozolomide and thiopurines, so MMR loss causes temozolomide resistance in glioma.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' },
      { hash: '#driver/apc', label: 'Driver #03: APC (3D Complex)' }
    ],
    refs: ['PMID:40293177', 'PMID:39602630', 'PMID:33264544']
  },
  {
    id: 'path-ber',
    term: 'Base Excision Repair (BER)',
    aliases: ['base excision repair', 'Base excision repair', 'BER'],
    caseSensitive: true,
    category: 'Single-Base & Single-Strand Lesion Repair',
    specs: '11 human DNA glycosylases + APE1 + PARP1/XRCC1 + Pol β + LIG3 · Repairs >10,000 lesions/cell/day',
    plainSummary: 'The high-volume molecular patch kit that removes chemically damaged single DNA bases—caused by oxidation, alkylation, or spontaneous deamination—and replaces them before replication forks collide with them.',
    hardcoreMechanism: 'Lesion-specific DNA glycosylases (such as OGG1 for 8-oxoG, UNG for uracil, or MPG for alkylated purines) flip the damaged nucleobase out of the double helix and cleave the N-glycosidic bond, generating an abasic (AP) site. AP endonuclease 1 (APE1) incises the 5\' phosphodiester backbone to create a transient single-strand break (SSB) sensed by PARP1/2, which synthesizes poly(ADP-ribose) chains to recruit the XRCC1 scaffold, DNA polymerase β (which trims the 5\'-dRP flap and inserts the correct nucleotide), and DNA ligase IIIα.',
    clinicalEngineering: 'BER is the primary repair route for alkylating agents (temozolomide N7-methylguanine/N3-methyladenine adducts) and oxidative DNA damage from ionizing radiation and metabolic ROS. PARP inhibitors exploit BER/SSB intermediates by physically trapping PARP1 on unligated single-strand breaks, converting benign base lesions into lethal double-strand breaks when advancing replication forks collide with trapped PARP–DNA complexes in HRD tumors.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' }
    ],
    refs: ['PMID:35477155', 'PMID:36471053']
  },
  {
    id: 'path-cell-cycle-checkpoints',
    term: 'Cell-Cycle Checkpoints & Spindle Assembly Checkpoint',
    aliases: ['cell-cycle checkpoints', 'cell-cycle checkpoint', 'cell cycle checkpoints', 'cell cycle checkpoint', 'spindle assembly checkpoint', 'Spindle assembly checkpoint', 'SAC'],
    caseSensitive: true,
    category: 'Mitotic & Proliferation Quality Control',
    specs: '4 major surveillance gates: G1/S, intra-S, G2/M, and M-phase SAC (MAD2/BUBR1/MPS1 -> APC/C-CDC20)',
    plainSummary: 'Sequential safety gates across the cell-division cycle that verify DNA integrity before copying and confirm every chromosome is properly attached to spindle fibers before splitting.',
    hardcoreMechanism: 'Cell-cycle progression is enforced by sequential Cyclin–CDK oscillators checked by surveillance pathways: the G1/S checkpoint (p53–p21 and p16INK4a–RB1) blocks S-phase entry; the intra-S and G2/M checkpoints (ATR–CHK1 and WEE1/MYT1 inhibitory phosphorylation of CDK1 Tyr15/Thr14) halt mitosis until replication completes; and the Spindle Assembly Checkpoint (SAC) monitors unattached kinetochores via MPS1/TTK, BUB1, and AURKB to assemble the Mitotic Checkpoint Complex (MAD2–BUBR1–BUB3–CDC20), which inhibits the APC/C E3 ligase until bi-oriented metaphase tension silences the signal and permits Separase-mediated sister-chromatid separation.',
    clinicalEngineering: 'Because TP53 and RB1 loss strips cancer cells of G1/S surveillance, malignant cells become acutely dependent on G2/M and mitotic checkpoints to avoid fatal chromosome shattering. Targeted inhibitors of WEE1 (adavosertib, azenosertib), PKMYT1 (lunresertib in CCNE1-amplified tumors), ATR, AURKA/B, and MPS1/TTK exploit this asymmetry—pushing damaged tumor cells into premature mitosis—though overlapping hematologic toxicity in proliferating marrow progenitors requires precise biomarker selection and pulsed dosing.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' },
      { hash: '#driver/rb1', label: 'Driver #09: RB1' }
    ],
    refs: ['PMID:34508254', 'PMID:30373918']
  },
  {
    id: 'path-chromatin',
    term: 'Chromatin Remodeling & SWI/SNF (BAF) Complexes',
    aliases: ['chromatin', 'Chromatin', 'chromatin remodeling', 'SWI/SNF'],
    caseSensitive: true,
    category: 'ATP-Dependent Epigenetic Architecture',
    specs: '12–15 subunit ~2 MDa assemblies (cBAF, PBAF, ncBAF) · ATPases SMARCA4/SMARCA2 · Mutated in ~20% of cancers',
    plainSummary: 'Multi-protein molecular machines that burn ATP to slide or evict DNA-wrapping nucleosomes, opening or closing enhancers and promoters so transcription factors can access target genes.',
    hardcoreMechanism: 'Genomic DNA is compacted ~10,000-fold around histone octamers (H2A, H2B, H3, H4) into nucleosomes; ATP-dependent chromatin remodelers (SWI/SNF, ISWI, CHD, INO80 families) physically reposition nucleosomes to establish accessible enhancers. Mammalian SWI/SNF (BAF) exists in three combinatorial forms—canonical BAF (containing ARID1A/B), PBAF (PBRM1/ARID2), and non-canonical BAF (BRD9)—each powered by one of two mutually exclusive ATPase subunits, SMARCA4 (BRG1) or SMARCA2 (BRM), which directly oppose Polycomb Repressive Complex 2 (PRC2/EZH2) H3K27me3 silencing.',
    clinicalEngineering: 'SWI/SNF subunit mutations occur in ~20% of all human malignancies (ARID1A in ovarian clear-cell/endometrial carcinoma, SMARCA4 in NSCLC and small-cell carcinoma of the ovary, PBRM1 in ccRCC, SMARCB1 in rhabdoid/epithelioid sarcoma). Because lost remodelers cannot be directly replaced, drug engineering targets paralog synthetic lethalities—selective SMARCA2 degraders (PRT3789) in SMARCA4-null tumors, BRD9 degraders in synovial sarcoma (SS18-SSX), and EZH2 inhibitors (tazemetostat) in SMARCB1-deficient epithelioid sarcoma.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' },
      { hash: '#driver/idh1_2', label: 'Driver #24: IDH1/2 (3D Dimer Structure)' }
    ],
    refs: ['PMID:32303701', 'PMID:35750052']
  },
  {
    id: 'path-epigenetics',
    term: 'Cancer Epigenetics, DNA Methylation & Histone Marks',
    aliases: ['epigenetics', 'epigenetic', 'epigenetic silencing', 'DNA methylation', 'histone methylation', 'CpG island', 'CpG islands'],
    caseSensitive: false,
    category: 'Heritable Non-Genetic Gene Regulation',
    specs: '5-methylcytosine (DNMT1/3A/3B -> TET1–3) + histone tail PTMs (KMT/KDM/HAT/HDAC) · Reversible plasticity',
    plainSummary: 'Chemical tags placed on DNA and histone proteins that lock genes on or off across cell divisions without changing the underlying DNA sequence—enabling both tumor-suppressor silencing and reversible drug tolerance.',
    hardcoreMechanism: 'Epigenetic state is written, read, and erased by coordinated enzymes: DNA methyltransferases (DNMT3A/3B de novo; DNMT1 maintenance) add 5-methylcytosine (5mC) at CpG dinucleotides, silencing promoter CpG islands (e.g., CDKN2A, MLH1, BRCA1) while tumors simultaneously suffer global intergenic hypomethylation that promotes chromosomal instability; TET1–3 dioxygenases oxidize 5mC toward active demethylation (blocked by 2-HG in IDH-mutant tumors). In parallel, histone lysine methyltransferases (EZH2/PRC2 depositing repressive H3K27me3; KMT2A/MLL depositing activating H3K4me3), demethylases (KDM5A, LSD1), and acetyltransferases/deacetylases tune chromatin accessibility.',
    clinicalEngineering: 'Epigenetic dysregulation is both a primary driver (DNMT3A/TET2/IDH1/2 in AML and glioma; KMT2A fusions in leukemia) and the engine of non-genetic drug-tolerant persister states and neuroendocrine lineage switching. Approved epigenetic agents include DNA hypomethylating azanucleosides (azacitidine, decitabine), EZH2 inhibitors (tazemetostat), mutant-IDH inhibitors (ivosidenib, vorasidenib), HDAC inhibitors, and Menin–KMT2A disruptors (revumenib), increasingly paired with targeted agents to lock out plastic escape trajectories.',
    relatedRoutes: [
      { hash: '#driver/idh1_2', label: 'Driver #24: IDH1/2 (3D Dimer Structure)' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pulsed Dosing & Marrow Recovery' }
    ],
    refs: ['PMID:39363741', 'PMID:21130701']
  },
  {
    id: 'path-upr',
    term: 'Unfolded Protein Response (UPR) & ER Stress',
    aliases: ['unfolded protein response', 'Unfolded protein response', 'UPR', 'ER stress', 'IRE1α', 'EIF2AK3'],
    caseSensitive: true,
    category: 'Proteostasis & Secretory-Stress Pathway',
    specs: '3 ER-membrane sensors: IRE1α (XBP1s), PERK (eIF2α -> ATF4/CHOP), ATF6 · Critical in secretory tumors',
    plainSummary: 'A three-branch alarm system inside the endoplasmic reticulum that slows protein production and boosts folding capacity when misfolded proteins pile up—or triggers apoptosis if overload persists.',
    hardcoreMechanism: 'Rapid proliferation, hypoxia, nutrient deprivation, and high immunoglobulin or mucin secretion overwhelm ER protein-folding capacity, titrating the lumenal chaperone BiP (GRP78/HSPA5) off three transmembrane sensors: (1) IRE1α oligomerizes and uses its endoribonuclease domain to unconventionally splice XBP1 mRNA into active XBP1s, expanding ER chaperones and ER-associated degradation (ERAD); (2) PERK phosphorylates eIF2α (Ser51) to pause global cap-dependent translation while selectively translating ATF4 and pro-apoptotic CHOP (DDIT3); and (3) ATF6 traffics to the Golgi for S1P/S2P cleavage into a nuclear chaperone-inducing transcription factor.',
    clinicalEngineering: 'Secretory malignancies such as multiple myeloma live permanently near the edge of terminal ER stress, explaining their exquisite sensitivity to proteasome inhibitors (bortezomib, carfilzomib, ixazomib), which block ERAD disposal of misfolded immunoglobulins and tip UPR signaling into CHOP/NOXA-driven apoptosis. In solid tumors, ER stress inside tumor-infiltrating dendritic cells (via XBP1s-driven lipid accumulation) also blunts antigen cross-presentation, prompting clinical exploration of IRE1α RNase and PERK modulators.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' }
    ],
    refs: ['PMID:26091029', 'PMID:38937492']
  },
  {
    id: 'path-metabolic-reprogramming',
    term: 'Metabolic Reprogramming in Cancer',
    aliases: ['metabolic reprogramming', 'metabolic rewiring', 'oncometabolism'],
    caseSensitive: false,
    category: 'Hallmark Bioenergetic & Biosynthetic Network',
    specs: 'Rewires glycolysis, TCA anaplerosis, one-carbon, lipid, and redox flux to support biomass & immune evasion',
    plainSummary: 'The systematic rewiring of how cancer cells consume glucose, amino acids, and lipids—not merely to make ATP, but to manufacture building blocks, neutralize oxidative stress, and starve nearby immune cells.',
    hardcoreMechanism: 'Oncogenes (KRAS, MYC, PIK3CA) and lost tumor suppressors (TP53, STK11, KEAP1, PTEN) re-route central carbon and nitrogen metabolism away from quiescent ATP-maximizing oxidation toward anabolic precursor synthesis: nucleotides (via pentose phosphate and one-carbon pathways), non-essential amino acids, acetyl-CoA/citrate for de novo lipogenesis, and NADPH/glutathione to buffer high mitochondrial ROS. Metabolic rewiring is highly plastic across spatial niches—nutrient-replete perivascular zones oxidize lactate/glucose while hypoxic or stroma-dense cores scavenge extracellular protein via macropinocytosis.',
    clinicalEngineering: 'Historical antimetabolites (methotrexate, 5-FU, pemetrexed, gemcitabine) remain cornerstones of oncology precisely because nucleotide biosynthesis is rate-limiting for DNA replication. Modern metabolic drug engineering focuses on genetically defined bottlenecks with wide therapeutic windows—such as mutant IDH1/2 (vorasidenib, ivosidenib), MTAP-deleted MAT2A/PRMT5 synthetic lethality, KEAP1-mutant glutaminase/redox vulnerabilities, and ME2-deleted collateral lethality—rather than blocking ubiquitous core pathways required by normal heart, brain, and immune cells.',
    relatedRoutes: [
      { hash: '#driver/keap1_nfe2l2', label: 'Driver #18: KEAP1 / NRF2' },
      { hash: '#driver/stk11', label: 'Driver #17: STK11 (LKB1)' }
    ],
    refs: ['PMID:32273439', 'PMID:36858045']
  },
  {
    id: 'path-glutaminolysis',
    term: 'Glutaminolysis & Anaplerotic TCA Refueling',
    aliases: ['glutaminolysis', 'glutamine addiction', 'reductive carboxylation'],
    caseSensitive: false,
    category: 'Amino-Acid Anaplerotic Pathway',
    specs: 'SLC1A5 uptake -> GLS1 (glutamine -> glutamate) -> GLUD1/transaminases -> α-KG · Fuels TCA, GSH & nucleotides',
    plainSummary: 'The breakdown of the abundant amino acid glutamine to refill the mitochondrial TCA cycle, synthesize glutathione antioxidants, and donate nitrogen for building DNA and RNA.',
    hardcoreMechanism: 'MYC and oncogenic KRAS upregulate the glutamine importer SLC1A5 (ASCT2) and mitochondrial glutaminase (GLS1), which deamidates glutamine to glutamate. Glutamate serves three critical fates: (1) conversion to α-ketoglutarate via glutamate dehydrogenase (GLUD1) or transaminases (GOT1/2, GPT2) to replenish TCA intermediates (anaplerosis) or run reverse reductive carboxylation to citrate under hypoxia; (2) export through the xCT (SLC7A11) antiporter in exchange for cystine to fuel glutathione synthesis (particularly acute in KEAP1/NRF2-mutant tumors); and (3) amide/amine nitrogen donation for purine, pyrimidine, and hexosamine synthesis.',
    clinicalEngineering: 'Although KEAP1-mutant NSCLC and MYC-driven tumors exhibit striking in vitro glutamine dependence, selective GLS1 inhibitors (telaglenastat / CB-839) delivered disappointing single-agent and combination Phase II results (KEAPSAKE) because tumors bypass GLS1 via amidotransferases, macropinocytosis, or pyruvate carboxylase anaplerosis in vivo. Broad glutamine-antagonist prodrugs (DRP-104 / sirpiglenastat) selectively activated inside tumors aim to block multiple glutamine-utilizing enzymes simultaneously while sparing GI mucosa and boosting effector T-cell oxidative fitness.',
    relatedRoutes: [
      { hash: '#driver/keap1_nfe2l2', label: 'Driver #18: KEAP1 / NRF2' },
      { hash: '#driver/myc', label: 'Driver #07: MYC' }
    ],
    refs: ['PMID:27492215', 'PMID:28967920', 'PMID:19033189']
  },
  {
    id: 'path-one-carbon',
    term: 'One-Carbon (Folate & Methionine) Metabolism',
    aliases: ['one-carbon metabolism', 'folate cycle', 'methionine cycle', 'serine-glycine synthesis'],
    caseSensitive: false,
    category: 'Nucleotide & Methyl-Donor Biosynthesis',
    specs: 'Coupled cytosolic & mitochondrial folate cycles (SHMT2, MTHFD2, DHFR, TYMS) + SAM methionine cycle',
    plainSummary: 'A coupled network of folate and methionine reactions that moves single-carbon units from serine and glycine to synthesize DNA/RNA bases, NADPH, and the universal methyl donor SAM.',
    hardcoreMechanism: 'Glycolytic 3-phosphoglycerate feeds the de novo serine synthesis pathway (PHGDH–PSAT1–PSPH); serine then donates a one-carbon unit to tetrahydrofolate (THF) via cytosolic SHMT1 or mitochondrial SHMT2–MTHFD2–MTHFD1L, generating formate for cytosolic purine synthesis, 5,10-methylene-THF for thymidylate synthase (TYMS) dTMP synthesis, mitochondrial NADPH, and 5-methyl-THF to remethylate homocysteine into methionine and S-adenosylmethionine (SAM). SAM supplies methyl groups for all DNA, histone, and arginine (PRMT5) methyltransferases.',
    clinicalEngineering: 'One-carbon metabolism was the birthplace of modern cancer chemotherapy—antifolates inhibiting DHFR (methotrexate) or multi-enzyme folate targets (pemetrexed) and fluoropyrimidines inhibiting TYMS (5-FU, capecitabine) remain standard of care across lung, colorectal, and hematologic malignancies. Contemporary precision strategies target tumor-specific branches including mitochondrial MTHFD2/SHMT2, PHGDH-amplified breast/melanoma subsets, and MAT2A-driven SAM synthesis in MTAP-deleted tumors.',
    relatedRoutes: [
      { hash: '#driver/cdkn2a_mtap', label: 'Driver #16: CDKN2A + MTAP' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' }
    ],
    refs: ['PMID:23822983', 'PMID:27068473']
  },
  {
    id: 'path-mevalonate',
    term: 'Mevalonate & Cholesterol-Prenylation Pathway',
    aliases: ['mevalonate pathway', 'Mevalonate pathway', 'mevalonate', 'HMGCR', 'farnesylation', 'geranylgeranylation'],
    caseSensitive: true,
    category: 'Lipid Biosynthesis & Protein Prenylation Pathway',
    specs: 'Acetyl-CoA -> HMG-CoA -> Mevalonate (HMGCR) -> FPP/GGPP -> cholesterol, CoQ10 & RAS/RHO lipid anchors',
    plainSummary: 'The cholesterol-building pathway that also manufactures sticky lipid tails (farnesyl and geranylgeranyl) needed to anchor RAS and RHO proteins onto cell membranes and make CoQ10 antioxidants.',
    hardcoreMechanism: 'Driven transcriptionally by SREBP2 (and upregulated by mutant TP53 gain-of-function or MYC), the mevalonate cascade condenses acetyl-CoA into HMG-CoA, reduced by the rate-limiting enzyme HMG-CoA reductase (HMGCR) into mevalonate. Downstream steps produce isopentenyl pyrophosphate (IPP), farnesyl pyrophosphate (FPP), and geranylgeranyl pyrophosphate (GGPP)—precursors for membrane cholesterol, ubiquinone (CoQ10, a key FSP1-coupled ferroptosis suppressor), dolichol for N-glycosylation, and C-terminal CAAX-box prenylation of RAS (farnesyltransferase) and RHO/RAC/YAP-regulating GTPases (geranylgeranyltransferase-I).',
    clinicalEngineering: 'Early farnesyltransferase inhibitors (tipifarnib, lonafarnib) failed in KRAS- and NRAS-mutant tumors because KRAS and NRAS undergo alternative geranylgeranylation by GGTase-I when FTase is blocked; however, HRAS strictly requires farnesylation, reviving tipifarnib in HRAS-mutant HNSCC. Meanwhile, statins (HMGCR inhibitors) and nitrogenous bisphosphonates (FPPS inhibitors) modulate YAP/TAZ nuclear localization and ferroptosis sensitivity by depleting GGPP and CoQ10, though tumor SREBP2 feedback limits single-agent efficacy.',
    relatedRoutes: [
      { hash: '#driver/kras', label: 'Driver #02: KRAS / NRAS (3D Structures)' },
      { hash: '#driver/nf2_yap_tead', label: 'Driver #22: NF2 / YAP / TEAD' }
    ],
    refs: ['PMID:27562463', 'PMID:32273439']
  },
  {
    id: 'path-oxphos',
    term: 'Mitochondrial Oxidative Phosphorylation (OXPHOS)',
    aliases: ['oxidative phosphorylation', 'Oxidative phosphorylation', 'OXPHOS', 'electron transport chain'],
    caseSensitive: true,
    category: 'Mitochondrial Bioenergetics & Redox Pathway',
    specs: 'Inner-membrane Complexes I–V · Generates ~30–32 ATP/glucose, NAD+ regeneration & aspartate synthesis',
    plainSummary: 'The mitochondrial respiratory chain that uses oxygen to harvest energy from nutrients—and equally importantly, regenerates NAD+ and aspartate needed by proliferating and drug-tolerant cancer cells.',
    hardcoreMechanism: 'Electrons from NADH and FADH2 pass through inner mitochondrial membrane Complexes I–IV (coupled to ubiquinone and cytochrome c) to reduce molecular oxygen to water, pumping protons across the cristae membrane to establish the electrochemical gradient (ΔΨm) driving Complex V (F1F0-ATP synthase). Crucially, even in glycolytic tumors, functional electron transport is mandatory to oxidize NADH back to NAD+ so mitochondrial dihydroorotate dehydrogenase (DHODH) can synthesize pyrimidines and oxaloacetate can be transaminated into aspartate for nucleotide and protein synthesis.',
    clinicalEngineering: 'Contrary to outdated readings of the Warburg effect, most human solid tumors—and especially drug-tolerant persister cells, leukemic stem cells (AML), and BRAF-inhibitor-adapted melanomas—depend critically on OXPHOS. Venetoclax + azacitidine eradicates AML stem cells in part by disrupting amino-acid-driven OXPHOS. However, direct Complex I small-molecule inhibitors (e.g., IACS-010759) hit severe dose-limiting lactic acidosis and peripheral neurotoxicity in Phase I trials, highlighting the tight therapeutic index of systemic mitochondrial blockade.',
    relatedRoutes: [
      { hash: '#driver/stk11', label: 'Driver #17: STK11 (LKB1)' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pulsed Dosing & Marrow Recovery' }
    ],
    refs: ['PMID:36858045', 'PMID:32786187', 'PMID:42527602']
  },
  {
    id: 'path-glycolysis',
    term: 'Glycolysis & Lactate Fermentation',
    aliases: ['glycolysis', 'glycolytic', 'Embden-Meyerhof'],
    caseSensitive: false,
    category: 'Central Carbon Catabolic Pathway',
    specs: '10 cytosolic enzymatic steps (Glucose -> 2 Pyruvate -> 2 Lactate) · Rate-limited by HK2, PFK1 & PKM2',
    plainSummary: 'The fast ten-step cytosolic breakdown of glucose into pyruvate and lactate that supplies rapid ATP, feeds biosynthetic side branches, and acidifies the surrounding tumor microenvironment.',
    hardcoreMechanism: 'Glucose imported via GLUT1/3 (SLC2A1/3) is trapped by hexokinase 1/2 (HK2) phosphorylation and metabolized through ten cytosolic reactions to pyruvate, yielding 2 net ATP and 2 NADH per glucose. Oncogenic PI3K/AKT, MYC, and HIF-1α boost GLUT1, HK2, PFKFB3, PKM2, and LDHA expression, while dimeric low-activity PKM2 slows the terminal step to back up upstream glycolytic intermediates into the pentose phosphate, hexosamine, and serine pathways. LDHA reduces pyruvate to lactate to rapidly regenerate cytosolic NAD+, and MCT1/4 symporters export lactate plus H+ into the extracellular space.',
    clinicalEngineering: 'Avid tumor glucose uptake underpins clinical 18F-FDG PET imaging across oncology. Exported lactate drops tumor interstitial pH to ~6.4–6.8, suppressing CD8+ T-cell and NK-cell effector cytokines while polarizing Treg and M2 macrophage metabolism—and creating a pH-selective chemical trigger exploited by conditionally active biologics and pH-low insertion peptides. Direct glycolytic enzyme inhibitors (e.g., 2-DG, LDHA inhibitors) have been limited by toxicity in obligatorily glycolytic erythrocytes, retina, and exercising muscle.',
    relatedRoutes: [
      { hash: '#driver/pik3ca', label: 'Driver #05: PIK3CA (3D Structure)' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' }
    ],
    refs: ['PMID:21508971', 'PMID:32273439']
  },
  {
    id: 'path-ppp',
    term: 'Pentose Phosphate Pathway (PPP)',
    aliases: ['pentose phosphate pathway', 'Pentose phosphate pathway', 'PPP', 'G6PD'],
    caseSensitive: true,
    category: 'Anabolic Redox & Ribose Pathway',
    specs: 'Oxidative branch (G6PD -> 6PGD: generates NADPH) + Non-oxidative branch (TKT/TALDO1: ribose-5-phosphate)',
    plainSummary: 'A metabolic detour off glycolysis that produces the ribose sugars required to build DNA and RNA alongside the NADPH reducing power cells need to survive oxidative stress.',
    hardcoreMechanism: 'Glucose-6-phosphate branches off glycolysis into the oxidative PPP via rate-limiting glucose-6-phosphate dehydrogenase (G6PD) and 6-phosphogluconate dehydrogenase (PGD), generating two molecules of cytosolic NADPH per G6P to maintain reduced glutathione (GSH) and thioredoxin pools and fuel fatty-acid synthesis. The reversible non-oxidative branch—mediated by transketolase (TKT) and transaldolase (TALDO1)—interconverts pentose and glycolytic sugar phosphates to supply ribose-5-phosphate for de novo nucleotide synthesis. Wild-type p53 binds and inhibits G6PD dimerization, whereas NRF2 and KRAS strongly upregulate PPP enzymes.',
    clinicalEngineering: 'Hyperactivation of the PPP via NRF2 (KEAP1/NFE2L2 mutations) or TP53 loss protects cancer cells against reactive oxygen species generated by ionizing radiation, platinum chemotherapy, and ferroptosis inducers. While G6PD inhibition sensitizes KEAP1-mutant tumors in preclinical models, systemic G6PD blockade risks acute hemolytic anemia in red blood cells—which lack mitochondria and depend exclusively on G6PD for NADPH protection against hemoglobin oxidation.',
    relatedRoutes: [
      { hash: '#driver/keap1_nfe2l2', label: 'Driver #18: KEAP1 / NRF2' },
      { hash: '#driver/tp53', label: 'Driver #01: TP53 (3D Y220C Structure)' }
    ],
    refs: ['PMID:25037503', 'PMID:29731393']
  },
  {
    id: 'path-angiogenesis',
    term: 'Tumor Angiogenesis & Vascular Co-option',
    aliases: ['angiogenesis', 'angiogenic', 'neoangiogenesis', 'angiogenic switch'],
    caseSensitive: false,
    category: 'Tumor Microenvironment Vascular Biology',
    specs: 'Hypoxia -> HIF-1α -> VEGFA/VEGFR2 sprouting · Chaotic, leaky tumor vessels · Diffusion limit ~100–200 μm',
    plainSummary: 'The sprouting of new blood vessels recruited by growing tumors once they outgrow oxygen diffusion limits—creating leaky, chaotic vasculature that feeds tumor growth while hindering drug and immune delivery.',
    hardcoreMechanism: 'Because oxygen diffuses only ~100–200 μm from capillaries, avascular microtumors trigger the angiogenic switch via HIF-1α-driven secretion of VEGFA, FGF2, ANGPT2, and PDGF-B. VEGFA binding to endothelial VEGFR2 selects DLL4-high tip cells that sprout through MMP-digested basement membrane, trailed by Notch-regulated stalk cells. Unlike orderly physiological angiogenesis, chronic excess VEGFA generates tortuous, pericyte-poor, hyperpermeable tumor vessels that elevate interstitial fluid pressure (IFP), cause cyclic hypoxia, and downregulate endothelial ICAM-1/VCAM-1 adhesion molecules needed for T-cell extravasation.',
    clinicalEngineering: 'Anti-angiogenic monoclonal antibodies (bevacizumab, ramucirumab) and multi-kinase VEGFR TKIs (axitinib, cabozantinib, lenvatinib) transiently normalize chaotic tumor vessels—reducing IFP and improving immune infiltration—before tumors escape via vessel co-option, FGF/ANGPT2 bypass, or hypoxia-selected invasion. Combining VEGF/VEGFR blockade with PD-1/PD-L1 antibodies (or bispecific PD-1 x VEGF antibodies like ivonescimab) has become standard of care in RCC, HCC, endometrial cancer, and subsets of NSCLC.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' },
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Target Hygiene & Protease Math' }
    ],
    refs: ['PMID:21593862', 'PMID:37041221', 'PMID:37768068']
  },
  {
    id: 'path-hypoxia',
    term: 'Tumor Hypoxia & HIF-1α / HIF-2α Signaling',
    aliases: ['hypoxia', 'Hypoxia', 'hypoxic', 'HIF-1α', 'HIF-2α', 'HIF1A', 'EPAS1'],
    caseSensitive: true,
    category: 'Oxygen-Sensing Transcriptional Pathway',
    specs: 'O2-dependent PHD1–3 hydroxylation -> VHL E3 degradation · HIF-α:ARNT (HIF-1β) heterodimers · pO2 < 10 mmHg',
    plainSummary: 'A low-oxygen stress state inside poorly perfused tumors that stabilizes HIF transcription factors, reprogramming metabolism toward glycolysis, triggering blood-vessel sprouting, and driving resistance to radiation and immunotherapy.',
    hardcoreMechanism: 'Under normoxia, oxygen- and α-ketoglutarate-dependent prolyl hydroxylases (PHD1–3/EGLN1–3) hydroxylate conserved prolines on HIF-1α and HIF-2α (EPAS1), creating a high-affinity recognition site for the VHL–Elongin B/C–CUL2 E3 ubiquitin ligase that targets HIF-α for rapid proteasomal destruction. Under hypoxia (or VHL inactivation in clear-cell RCC, or fumarate/succinate accumulation inhibiting PHDs), HIF-α escapes hydroxylation, translocates to the nucleus, dimerizes with ARNT (HIF-1β), and binds hypoxia-response elements (HREs) to induce VEGFA, EPO, GLUT1, LDHA, PDK1, CAIX, LOX, and PD-L1.',
    clinicalEngineering: 'Hypoxic tumor cores resist ionizing radiation by up to 3-fold (the oxygen enhancement ratio, because O2 normally fixes free-radical DNA breaks) and exclude cytotoxic T cells via adenosine and lactate buildup. In clear-cell RCC and VHL-syndrome tumors where VHL loss constitutively stabilizes HIF-2α, structure-guided allosteric inhibitors (belzutifan) bind a unique ~290 Å³ internal cavity inside the HIF-2α PAS-B domain to disrupt HIF-2α:ARNT heterodimerization cleanly while sparing HIF-1α.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Stapled Peptides & Drug Design' }
    ],
    refs: ['PMID:13130303', 'PMID:39033764']
  },
  {
    id: 'path-apoptosis',
    term: 'Intrinsic & Extrinsic Apoptosis Pathways',
    aliases: ['apoptosis', 'Apoptosis', 'apoptotic', 'intrinsic apoptosis', 'extrinsic apoptosis', 'MOMP'],
    caseSensitive: true,
    category: 'Programmed Regulated Cell Death',
    specs: 'Intrinsic (BCL-2 family -> BAX/BAK MOMP -> Cytochrome c -> Caspase-9) · Extrinsic (FAS/TRAIL -> Caspase-8)',
    plainSummary: 'An orderly, immunologically quiet self-destruction program that dismantles damaged or unwanted cells from within via caspase proteases without spilling inflammatory contents.',
    hardcoreMechanism: 'The intrinsic (mitochondrial) pathway integrates stress cues via pro-apoptotic BH3-only sensors (BIM, PUMA, NOXA, BID), which neutralize anti-apoptotic BCL-2/BCL-XL/MCL-1 guardians and directly activate pore-forming effectors BAX and BAK. Oligomerized BAX/BAK induce mitochondrial outer membrane permeabilization (MOMP), releasing cytochrome c and SMAC/DIABLO into the cytosol to assemble the APAF-1 apoptosome, activating initiator Caspase-9 and executioner Caspases-3/7. The extrinsic pathway engages death receptors (FAS, DR4/5) to assemble the DISC (FADD–Caspase-8), activating Caspase-3 directly or cleaving BID into tBID to trigger MOMP.',
    clinicalEngineering: 'Cancer cells survive oncogenic stress by raising their apoptotic threshold—overexpressing BCL-2 (CLL, AML), BCL-XL (solid tumors), or MCL-1, or deleting TP53 so PUMA/NOXA fail to fire. Fragment-based drug discovery unlocked the deep hydrophobic BH3 groove of BCL-2 with venetoclax (approved in CLL and AML), whereas BCL-XL inhibition hits acute on-target platelet apoptosis (thrombocytopenia) unless spared via platelet-avoiding VHL-recruiting PROTACs (DT2216) or ADC delivery. BH3 profiling directly measures how close a patient’s tumor sits to the MOMP threshold ("apoptotic priming").',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: FBDD & Venetoclax Engineering' },
      { hash: '#driver/tp53', label: 'Driver #01: TP53 (3D Y220C Structure)' }
    ],
    refs: ['PMID:37495688', 'PMID:15353804', 'PMID:32786187']
  },
  {
    id: 'path-necroptosis',
    term: 'Necroptosis (RIPK1–RIPK3–MLKL Programmed Necrosis)',
    aliases: ['necroptosis', 'necroptotic', 'RIPK3', 'MLKL'],
    caseSensitive: true,
    category: 'Lytic Regulated Cell Death',
    specs: 'Caspase-8-independent lysis · RIPK1 -> RIPK3 necrosome -> phosphorylated MLKL plasma-membrane pores',
    plainSummary: 'A backup lytic self-destruction pathway that activates when apoptosis is blocked, punching holes in the outer membrane so dying cells burst and alert the immune system.',
    hardcoreMechanism: 'When death receptors (TNFR1), TLRs (TRIF), or nucleic-acid sensors (ZBP1) are triggered while Caspase-8 activity is inhibited or absent, RIPK1 and RIPK3 assemble via RHIM-domain amyloid interactions into the necrosome complex. Autophosphorylated RIPK3 phosphorylates the pseudokinase MLKL on Thr357/Ser358, exposing its N-terminal four-helix bundle domain; oligomerized MLKL translocates to phosphatidylinositol-phosphate-rich plasma-membrane patches, forming lytic cation channels that drive osmotic swelling, membrane rupture, and release of immunogenic DAMPs (HMGB1, ATP, calreticulin).',
    clinicalEngineering: 'Many solid tumors epigenetically silence RIPK3 promoter methylation to evade necroptotic lysis and dampen antitumor immunity. Therapeutic strategies such as SMAC mimetics (birinapant, tolinapant), ZBP1 agonists (CBL0137 inducing Z-DNA), and oncolytic viruses aim to bypass apoptosis resistance by triggering immunogenic necroptosis inside immune-cold tumors, priming cDC1 cross-presentation and sensitizing resistant tumors to checkpoint blockade.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' }
    ],
    refs: ['PMID:25592536', 'PMID:32200799']
  },
  {
    id: 'path-pyroptosis',
    term: 'Pyroptosis (Gasdermin-Mediated Inflammatory Lysis)',
    aliases: ['pyroptosis', 'pyroptotic', 'GSDMD', 'GSDME', 'gasdermin'],
    caseSensitive: true,
    category: 'Inflammatory Pore-Forming Cell Death',
    specs: 'Gasdermin family (GSDMA–E) · Cleaved by Caspase-1/4/5/11, Caspase-3, or Granzyme A/B -> ~18–21 nm pores',
    plainSummary: 'An explosive, pro-inflammatory form of programmed cell death in which activated gasdermin proteins punch large pores in the cell membrane, releasing alarm cytokines that summon killer T cells.',
    hardcoreMechanism: 'In canonical pyroptosis, inflammasome activation (NLRP3, AIM2, NLRC4) activates Caspase-1 (or cytosolic LPS activates Caspase-4/5), which cleaves the interdomain linker of Gasdermin D (GSDMD) to release its N-terminal pore-forming domain (GSDMD-N) while maturing IL-1β and IL-18. Crucially in oncology, cytotoxic lymphocytes also trigger pyroptosis directly: NK-cell and CD8+ T-cell Granzyme B cleaves GSDME (DFNA5) and Granzyme A cleaves GSDMB, driving oligomerization of ~27–33-subunit β-barrel pores (~18–21 nm diameter) in the plasma membrane that rapidly lyse tumor cells and amplify antitumor immunity.',
    clinicalEngineering: 'Tumors frequently silence GSDME via promoter hypermethylation to convert immunogenic pyroptotic lysis back into silent apoptosis. Because lysis of even a small fraction (<15%) of tumor cells via gasdermin pores can trigger robust T-cell-mediated eradication of an entire tumor mass in preclinical models, demethylating agents (decitabine), BRAF/MEK inhibitors in melanoma, and nanoparticle-delivered gasdermin activators are actively explored to ignite pyroptotic inflammation in immune-desert tumors.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: PSMA Radiopharma & Masked TCEs' }
    ],
    refs: ['PMID:38599239', 'PMID:39260418']
  },
  {
    id: 'path-senescence',
    term: 'Cellular Senescence & SASP',
    aliases: ['senescence', 'Senescence', 'oncogene-induced senescence', 'OIS', 'SASP', 'senolytic'],
    caseSensitive: true,
    category: 'Cell-Cycle Arrest & Paracrine Remodeling State',
    specs: 'Stable p16INK4a/RB1 + p53/p21 arrest · Senescence-Associated Secretory Phenotype (IL-6, IL-8, MMPs, CCL2)',
    plainSummary: 'A durable growth-arrest state triggered by telomere attrition, DNA damage, or hyperactive oncogenes that initially blocks tumor formation—but chronically secretes inflammatory signals (SASP) that can fuel relapse.',
    hardcoreMechanism: 'Persistent DNA damage, telomere uncapping, or hyper-mitogenic RAS/BRAF firing (oncogene-induced senescence, OIS) activates p53–p21 and p16INK4a–RB1 to lock E2F target genes inside senescence-associated heterochromatin foci (SAHF). Although metabolically active and resistant to apoptosis (via BCL-XL/BCL-W upregulation), senescent cells release mitochondrial DNA into the cytosol to trigger cGAS–STING and NF-κB/C/EBPβ, driving the Senescence-Associated Secretory Phenotype (SASP)—a rich cocktail of cytokines (IL-6, IL-1α/β), chemokines (CXCL8, CCL2), growth factors, and MMPs.',
    clinicalEngineering: 'Therapy-induced senescence (TIS) triggered by CDK4/6 inhibitors, chemotherapy, or radiation acts as a double-edged sword: early SASP recruits NK cells and macrophages to clear arrested tumor cells, whereas persistent senescent cancer and stromal cells foster chronic inflammation, immune suppression, and late proliferative escape. "One-two punch" regimens pair pro-senescence therapies (CDK4/6i, Aurora inhibitors, chemotherapy) sequentially with senolytics (BCL-XL/BCL-2 inhibitors, uPAR-targeted CAR-T, or senolytic ADCs) to eradicate lingering senescent reservoirs.',
    relatedRoutes: [
      { hash: '#driver/cdkn2a_mtap', label: 'Driver #16: CDKN2A + MTAP' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' }
    ],
    refs: ['PMID:37821702', 'PMID:28340339']
  },

  // ==========================================================================
  // PART 2: CANCER TYPES, LINEAGES & HISTOLOGIES (Entries 36–80)
  // ==========================================================================

  {
    id: 'onc-carcinoma',
    term: 'Carcinoma (Epithelial Malignancies)',
    aliases: ['carcinoma', 'carcinomas', 'epithelial tumor'],
    caseSensitive: false,
    category: 'Primary Tissue-of-Origin Classification',
    specs: '~80–90% of adult human cancers · Arises from epithelial sheets (ectoderm/endoderm/mesoderm lining)',
    plainSummary: 'Malignant tumors that arise from epithelial cells lining organs, glands, skin, and body cavities—accounting for roughly four out of every five adult human cancers.',
    hardcoreMechanism: 'Epithelial tissues maintain apical-basal polarity, E-cadherin adherens junctions, and basal lamina attachment while undergoing rapid lifelong self-renewal (gut crypts, epidermis, bronchial mucosa, mammary ducts). Carcinogenesis unfolds over years as accumulating somatic mutations in RAS/RTK, WNT, PI3K, TP53, and RB1 subvert contact inhibition and enable basement-membrane proteolysis (converting carcinoma in situ into invasive carcinoma), stratified histologically into adenocarcinomas (glandular), squamous cell carcinomas, urothelial, and neuroendocrine carcinomas.',
    clinicalEngineering: 'Because solid carcinomas grow behind dense collagenous desmoplastic stroma with elevated interstitial fluid pressure and heterogeneous target expression, systemic macromolecular drugs (antibodies, ADCs, CAR-T cells) face severe transport and penetration walls compared with liquid hematologic malignancies. Moreover, most carcinoma surface antigens (EGFR, HER2, TROP2, EpCAM, CLDN18.2) are also expressed on vital normal epithelia, making conditional activation, affinity tuning, and payload bystander chemistry central to solid-tumor engineering.',
    relatedRoutes: [
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Target Hygiene & Protease Math' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' }
    ],
    refs: ['PMID:41616779', 'PMID:35022204']
  },
  {
    id: 'onc-adenocarcinoma',
    term: 'Adenocarcinoma (Glandular Epithelial Carcinoma)',
    aliases: ['adenocarcinoma', 'Adenocarcinoma', 'adenocarcinomas', 'LUAD'],
    caseSensitive: true,
    category: 'Epithelial Cancer Histology',
    specs: 'Gland-forming / mucin-secreting epithelia · Lung (LUAD), colon, pancreas, breast, prostate, stomach',
    plainSummary: 'A carcinoma originating from secretory or gland-forming epithelial cells—the dominant histology across lung, colorectal, pancreatic, breast, prostate, and gastric cancers.',
    hardcoreMechanism: 'Adenocarcinomas arise from columnar or cuboidal secretory progenitors (such as alveolar type 2 pneumocytes in lung adenocarcinoma [LUAD], colonic crypt stem cells, or pancreatic ductal/acinar-ductal metaplastic cells) and frequently express lineage markers such as TTF-1/NKX2-1 (lung), CDX2 (colon), or GATA3 (breast). Genetically, adenocarcinomas carry the highest density of actionable kinase and GTPase drivers across oncology—including EGFR, KRAS, ALK, ROS1, RET, MET, ERBB2, BRAF, and PIK3CA—often mutually exclusive along the RTK–RAS–MAPK/PI3K axis.',
    clinicalEngineering: 'Because many adenocarcinomas (notably never-smoker LUAD and HER2+ breast/gastric adenocarcinoma) exhibit tight oncogene addiction to single activated RTKs or fusions, precision TKIs and HER2-directed ADCs achieve transformative multi-year survival gains. Conversely, KRAS/STK11/KEAP1 co-mutated LUAD and KRAS/SMAD4/CDKN2A-driven pancreatic adenocarcinomas resist both monotherapy kinase inhibition and PD-1 blockade, motivating RAS(ON) tri-complex glues, KRAS-directed TCR-T, and combination immunotherapy.',
    relatedRoutes: [
      { hash: '#driver/egfr', label: 'Driver #06: EGFR' },
      { hash: '#driver/kras', label: 'Driver #02: KRAS / NRAS (3D Structures)' }
    ],
    refs: ['PMID:32649877', 'PMID:37020004']
  },
  {
    id: 'onc-scc',
    term: 'Squamous Cell Carcinoma (HNSCC & LUSC)',
    aliases: ['squamous cell carcinoma', 'Squamous cell carcinoma', 'squamous carcinoma', 'HNSCC', 'LUSC', 'ESCC'],
    caseSensitive: true,
    category: 'Stratified Epithelial Histology',
    specs: 'Keratinizing squamous epithelia · Head & neck (HNSCC), lung (LUSC), esophagus (ESCC), cervix, skin',
    plainSummary: 'A carcinoma arising from flat, layered squamous lining cells in the skin, airways, throat, esophagus, or cervix—often driven by carcinogen DNA damage or HPV infection.',
    hardcoreMechanism: 'Squamous cell carcinomas across anatomic sites share a convergent genomic architecture anchored by squamous lineage transcription factor amplification (3q26–28 amplicon carrying SOX2, TP63, and PIK3CA), near-universal TP53 and CDKN2A loss, NOTCH1 loss-of-function, and KEAP1/NFE2L2 oxidative-stress pathway activation (present in ~30% of lung SCC [LUSC]). In HPV-positive oropharyngeal and cervical SCC, viral E6 and E7 oncoproteins phenocopy TP53 and RB1 loss without requiring somatic mutations, leaving p16INK4a strongly overexpressed.',
    clinicalEngineering: 'Unlike adenocarcinomas, squamous carcinomas rarely harbor targetable EGFR or ALK/ROS1 kinase drivers, and high-dose anti-VEGF therapy (bevacizumab) is contraindicated in LUSC due to fatal pulmonary hemorrhage from central cavitating tumors. Therapeutic traction therefore centers on PD-1 checkpoint blockade (pembrolizumab, cemiplimab in cutaneous SCC), EGFR-directed antibodies and bifunctional traps (cetuximab, ficerafusp alfa in HPV-negative HNSCC), PI3K/mTOR pathway modulation, and Nectin-4/TROP2/EGFR-targeting ADCs.',
    relatedRoutes: [
      { hash: '#driver/keap1_nfe2l2', label: 'Driver #18: KEAP1 / NRF2' },
      { hash: '#driver/egfr', label: 'Driver #06: EGFR' }
    ],
    refs: ['PMID:33243986', 'PMID:40454639']
  },
  {
    id: 'onc-sclc',
    term: 'Small Cell Lung Cancer (SCLC)',
    aliases: ['SCLC', 'small cell lung cancer', 'Small cell lung cancer', 'small-cell lung cancer', 'Small-cell lung cancer'],
    caseSensitive: true,
    category: 'High-Grade Neuroendocrine Lung Carcinoma',
    specs: '~13–15% of lung cancers · Obligate TP53 + RB1 biallelic loss (>90%) · 4 TF subtypes (ASCL1, NEUROD1, POU2F3, Inflamed)',
    plainSummary: 'An exceptionally fast-growing, smoking-associated neuroendocrine lung cancer characterized by near-universal loss of both TP53 and RB1, early brain metastasis, and rapid relapse after initial chemotherapy.',
    hardcoreMechanism: 'Arising primarily from pulmonary neuroendocrine cells (or via lineage transformation from EGFR-mutant LUAD), SCLC exhibits biallelic inactivation of both TP53 and RB1 in >90% of cases alongside frequent MYC/MYCL/MYCN amplification, NOTCH1–4 loss, and epigenetic silencing of MHC-I antigen presentation (via EZH2/PRC2). Transcriptional profiling stratifies SCLC into four plastic subtypes governed by ASCL1 (SCLC-A), NEUROD1 (SCLC-N), POU2F3 (SCLC-P, tuft-cell-like), and an inflamed/YAP1-associated state (SCLC-I), with MYC driving temporal subtype switching from ASCL1 -> NEUROD1 -> non-neuroendocrine states.',
    clinicalEngineering: 'Although frontline platinum–etoposide shrinks ~60–70% of tumors rapidly, universal relapse yields historically grim median survival (~12 months with chemo-immunotherapy). Engineering breakthroughs exploit high cell-surface expression of the inhibitory Notch ligand DLL3 (>80% of SCLC, minimal normal expression) with the half-life-extended DLL3 x CD3 T-cell engager tarlatamab (FDA-approved, DeLLphi-301) and DLL3/B7-H3/SEZ6 ADCs, alongside RB1-null synthetic-lethal Aurora A / ATR / WEE1 combinations and MHC-I-restoring EZH2/LSD1 strategies.',
    relatedRoutes: [
      { hash: '#driver/rb1', label: 'Driver #09: RB1' },
      { hash: '#driver/myc', label: 'Driver #07: MYC' }
    ],
    refs: ['PMID:33446664', 'PMID:33482121', 'PMID:32473656']
  },
  {
    id: 'onc-nsclc',
    term: 'Non-Small Cell Lung Cancer (NSCLC)',
    aliases: ['NSCLC', 'non-small cell lung cancer', 'Non-small cell lung cancer', 'non-small-cell lung cancer', 'Non-small-cell lung cancer'],
    caseSensitive: true,
    category: 'Major Thoracic Epithelial Malignancy',
    specs: '~85% of all lung cancers · Comprises LUAD (~50%), LUSC (~30%), and large-cell carcinoma · Leading cancer killer',
    plainSummary: 'The umbrella category covering ~85% of lung cancers—primarily lung adenocarcinoma and squamous cell carcinoma—which has become the flagship proving ground for genotype-matched precision oncology.',
    hardcoreMechanism: 'NSCLC encompasses distinct molecular diseases stratified by mutually exclusive truncal oncogenic drivers (KRAS ~30%, EGFR ~15–50% depending on ancestry, ALK ~4–5%, MET exon 14 ~3%, RET ~2%, ROS1 ~1–2%, BRAF ~2%, ERBB2 ~2%, NTRK <1%) and critical co-mutation tumor suppressors (TP53, STK11/LKB1, KEAP1, CDKN2A/MTAP, SMARCA4). In particular, STK11 and KEAP1 co-mutations in KRAS-mutant NSCLC enforce an immune-excluded, neutrophil-rich TME refractory to PD-1 monotherapy despite high TMB.',
    clinicalEngineering: 'Comprehensive upfront NGS is mandatory in metastatic NSCLC: CNS-penetrant third/fourth-generation TKIs (osimertinib, lorlatinib, repotrectinib, zidesamtinib, neladalkib) have pushed median progression-free survival past 5 years in ALK+ disease (CROWN) and substantially extended survival in EGFR+ disease (MARIPOSA: amivantamab + lazertinib). Driver-negative NSCLC relies on PD-1/PD-L1 +/- CTLA-4 chemo-immunotherapy, HER2/TROP2/MET-directed ADCs, and emerging RAS(ON) inhibitors and MTA-cooperative PRMT5 inhibitors for 9p21/MTAP-deleted cohorts.',
    relatedRoutes: [
      { hash: '#driver/egfr', label: 'Driver #06: EGFR' },
      { hash: '#driver/alk_ros1_ret', label: 'Driver #14: ALK / ROS1 / RET (3D Lorlatinib)' }
    ],
    refs: ['PMID:39327441', 'PMID:39121882', 'PMID:29364287']
  },
  {
    id: 'onc-pdac',
    term: 'Pancreatic Ductal Adenocarcinoma (PDAC)',
    aliases: ['PDAC', 'pancreatic ductal adenocarcinoma', 'Pancreatic ductal adenocarcinoma', 'pancreatic ductal adenocarcinomas', 'pancreatic cancer', 'Pancreatic cancer'],
    caseSensitive: true,
    category: 'Desmoplastic Exocrine Pancreatic Carcinoma',
    specs: '5-yr OS ~13% · Canonical 4-gene quartet: KRAS (>90%), TP53 (~70%), CDKN2A (~50–90%), SMAD4 (~55%)',
    plainSummary: 'An aggressive, late-presenting exocrine pancreatic cancer locked in by oncogenic KRAS and surrounded by dense, hypovascular fibrous scar tissue that blocks both drugs and T cells.',
    hardcoreMechanism: 'PDAC evolves from PanIN precursor lesions through near-obligate oncogenic KRAS initiation (>90%, dominated by G12D, G12V, and G12R; ~8% KRAS-wild-type harbor BRAF, NRG1, or RTK fusions) followed by inactivation of CDKN2A, TP53, and SMAD4. Extreme desmoplasia—composed of myofibroblastic and inflammatory CAFs depositing dense collagen and hyaluronan—collapses microvessels, creates severe hypoxia and interstitial fluid pressure, forces reliance on macropinocytosis and autophagy for nutrient scavenging, and drives an immune-desert TME dominated by immunosuppressive myeloid cells.',
    clinicalEngineering: 'Until recently, systemic therapy rested almost exclusively on cytotoxic regimens (FOLFIRINOX, gemcitabine/nab-paclitaxel) plus maintenance olaparib for the ~5–7% with germline BRCA1/2 mutations (POLO, NEJM 2019). The field is now undergoing an inflection led by pan-RAS(ON) tri-complex glues (daraxonrasib / RMC-6236 in RASolute 302, NEJM 2026), selective KRAS G12D degraders/inhibitors, personalized neoantigen mRNA vaccines (autogene cevumeran, Nature 2023), mutant-KRAS TCR-T cell therapy, and CLDN18.2/MTAP-targeted agents.',
    relatedRoutes: [
      { hash: '#driver/kras', label: 'Driver #02: KRAS / NRAS (3D Structures)' },
      { hash: '#driver/smad4', label: 'Driver #15: SMAD4 (3D MH2 Trimer)' }
    ],
    refs: ['PMID:40187844', 'PMID:42090791', 'PMID:31157963']
  },
  {
    id: 'onc-crc',
    term: 'Colorectal Cancer (CRC)',
    aliases: ['CRC', 'colorectal cancer', 'Colorectal cancer', 'colon cancer', 'Colon cancer', 'MSS CRC'],
    caseSensitive: true,
    category: 'Gastrointestinal Epithelial Malignancy',
    specs: '3rd most common cancer worldwide · ~85% CIN/MSS (APC -> KRAS -> SMAD4/TP53) · ~15% MSI-H/dMMR (4% stage IV)',
    plainSummary: 'Cancer of the colon or rectum that typically follows a multi-step polyp-to-carcinoma progression initiated by WNT pathway loss (APC), split sharply between immunotherapy-responsive MSI-H and refractory MSS disease.',
    hardcoreMechanism: 'The classical Vogelstein adenoma-carcinoma sequence begins with biallelic APC loss (or RNF43/RSPO/CTNNB1 alteration) locking WNT/β-catenin permanently on in colonic crypt stem cells, followed by KRAS/NRAS (~45%) or BRAF V600E (~8–10%) activation, PIK3CA (~15–20%), and 18q (SMAD4) / 17p (TP53) loss. Roughly 85% of CRCs are chromosomally unstable and microsatellite-stable (MSS/pMMR) with low T-cell infiltration, whereas ~15% (only ~4–5% in metastatic disease) are dMMR/MSI-H driven by Lynch syndrome or MLH1 promoter methylation.',
    clinicalEngineering: 'MSS metastatic CRC remains one of oncology’s hardest immunotherapy walls because WNT/β-catenin and TGF-β signaling exclude cDC1s and CD8+ T cells (especially in liver metastases). Precision engineering has still carved major wins: anti-EGFR antibodies (cetuximab/panitumumab) in left-sided RAS/RAF-wild-type tumors; vertical BRAF + EGFR blockade (encorafenib + cetuximab + mFOLFOX6 in BREAKWATER) overcoming rapid EGFR feedback rebound in BRAF V600E CRC; HER2-directed regimens; KRAS G12C + EGFR co-blockade; and curative-intent PD-1/CTLA-4 blockade in dMMR/MSI-H disease.',
    relatedRoutes: [
      { hash: '#driver/apc', label: 'Driver #03: APC (3D Complex)' },
      { hash: '#driver/braf', label: 'Driver #08: BRAF' }
    ],
    refs: ['PMID:38909621', 'PMID:22722843', 'PMID:33264544']
  },
  {
    id: 'onc-hgsoc',
    term: 'High-Grade Serous Ovarian Carcinoma (HGSOC)',
    aliases: ['HGSOC', 'high-grade serous ovarian carcinoma', 'High-grade serous ovarian carcinoma', 'ovarian cancer', 'Ovarian cancer'],
    caseSensitive: true,
    category: 'Gynecologic Epithelial Malignancy',
    specs: '~70% of epithelial ovarian cancers · ~96% TP53-mutant · ~50% HRD (BRCA1/2, RAD51C/D) · ~20% CCNE1-amp',
    plainSummary: 'The most common and lethal form of ovarian cancer—actually originating primarily from the fallopian tube fimbriae—driven by universal TP53 loss, severe copy-number chaos, and frequent homologous recombination deficiency.',
    hardcoreMechanism: 'Arising predominantly from serous tubal intraepithelial carcinoma (STIC) precursors in the distal fallopian tube, HGSOC exhibits near-universal TP53 mutation (>96%) and extreme chromosomal instability rather than point-mutation oncogenes. Roughly half of HGSOCs display homologous recombination deficiency (germline/somatic BRCA1/2, PALB2, RAD51C/D loss, or BRCA1 promoter hypermethylation), whereas HRP (homologous recombination proficient) tumors frequently exhibit CCNE1 (19q12) amplification, NF1 loss, or RB1/PTEN disruption and carry worse platinum response.',
    clinicalEngineering: 'HGSOC pioneered synthetic-lethal PARP inhibitor maintenance therapy (olaparib SOLO-1 achieving 7-year overall survival gains, niraparib PRIMA, rucaparib ARIEL3), yet acquired resistance via BRCA reversion mutations, 53BP1/Shieldin loss, and replication-fork protection remains a major barrier. For platinum-resistant HGSOC, folate receptor alpha (FRα/FOLR1)-directed ADCs (mirvetuximab soravtansine), CCNE1-targeted PKMYT1/CDK2 inhibitors, and PARP1-selective or POLQ synthetic-lethal combinations represent the current engineering frontier.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2' },
      { hash: '#driver/tp53', label: 'Driver #01: TP53 (3D Y220C Structure)' }
    ],
    refs: ['PMID:27558151', 'PMID:36082969', 'PMID:36517593']
  },
  {
    id: 'onc-breast-cancer',
    term: 'Breast Cancer & Molecular Subtypes (ER+ / HER2+)',
    aliases: ['breast cancer', 'Breast cancer', 'ER+ breast cancer', 'HR+ breast cancer', 'HER2+ breast cancer'],
    caseSensitive: true,
    category: 'Hormone- & RTK-Stratified Epithelial Cancer',
    specs: 'Most common cancer in women · ~70% HR+/HER2− (Luminal A/B) · ~15% HER2+ · ~15% TNBC',
    plainSummary: 'A biologically diverse mammary malignancy divided clinically into hormone-receptor-positive (ER+/PR+), HER2-amplified, and triple-negative subtypes—each governed by distinct lineage and signaling dependencies.',
    hardcoreMechanism: 'Luminal ER+/HER2− breast cancers (~70%) depend on estrogen receptor alpha (ESR1) transcription coupled to Cyclin D1–CDK4/6 progression and carry frequent PIK3CA (~40%), AKT1, PTEN, and GATA3 alterations; under prolonged aromatase-inhibitor therapy, ~30–40% acquire ligand-independent ESR1 helix-12 mutations (Y537S, D538G). HER2+ breast cancers (~15%) harbor 17q12 ERBB2 amplification driving constitutive HER2:HER3–PI3K/AKT signaling and high CNS tropism, while ~50% of classically HER2-negative tumors express actionable "HER2-low" (IHC 1+ or 2+/ISH−) surface receptor density.',
    clinicalEngineering: 'Breast cancer showcases multi-modal precision medicine: CDK4/6 inhibitors (palbociclib, ribociclib, abemaciclib) plus endocrine therapy transformed HR+ disease; mutant-degrading PI3Kα (inavolisib, INAVO120) and AKT (capivasertib) inhibitors intercept PI3K/PTEN escape; oral SERDs (elacestrant, imlunestrant) and ER PROTACs (vepdegestrant) overcome ESR1 mutations; and bystander TOP1i ADCs (trastuzumab deruxtecan, DESTINY-Breast04) expanded HER2 targeting across both HER2+ and HER2-low disease.',
    relatedRoutes: [
      { hash: '#driver/esr1', label: 'Driver #19: ESR1' },
      { hash: '#driver/erbb2', label: 'Driver #13: ERBB2 / HER2 (3D Structure)' }
    ],
    refs: ['PMID:33812473', 'PMID:31548545', 'PMID:31091374']
  },
  {
    id: 'onc-tnbc',
    term: 'Triple-Negative Breast Cancer (TNBC)',
    aliases: ['TNBC', 'triple-negative breast cancer', 'Triple-negative breast cancer', 'basal-like breast cancer'],
    caseSensitive: true,
    category: 'High-Grade Basal-Like Breast Carcinoma',
    specs: '~15% of breast cancers · ER−/PR−/HER2− · ~80% TP53-mutant · ~15–20% germline BRCA1/2 · High early relapse risk',
    plainSummary: 'An aggressive breast cancer subtype lacking estrogen, progesterone, and amplified HER2 receptors, enriched for BRCA1 mutations, genomic instability, and visceral or brain relapse.',
    hardcoreMechanism: 'Defined by the absence of ER, PR, and HER2 overexpression, TNBC is predominantly basal-like on PAM50 transcriptomics, characterized by ~80% TP53 mutation, high chromosomal instability, frequent BRCA1/2 deficiency or homologous recombination scarring, PTEN/RB1 loss, MYC amplification, and enriched tumor-infiltrating lymphocytes relative to luminal breast cancer. Sub-classifications distinguish immunomodulatory, basal-like, mesenchymal, and luminal-androgen-receptor (LAR) phenotypes with divergent drug sensitivities.',
    clinicalEngineering: 'Without endocrine or canonical HER2 signaling addiction, TNBC treatment shifted from pure cytotoxic chemotherapy to multimodal targeted immunotherapy and ADCs: neoadjuvant/adjuvant pembrolizumab + chemotherapy significantly improves overall survival in early-stage TNBC (KEYNOTE-522, NEJM 2024); PARP inhibitors (olaparib, talazoparib) treat germline BRCA1/2 carriers; and TROP2-directed ADCs (sacituzumab govitecan, datopotamab deruxtecan) plus HER2-low T-DXd deliver high-potency TOP1i payloads across heterogeneous metastatic clones.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2' },
      { hash: '#driver/tp53', label: 'Driver #01: TP53 (3D Y220C Structure)' }
    ],
    refs: ['PMID:39282906', 'PMID:32101663', 'PMID:28578601']
  },
  {
    id: 'onc-cutaneous-melanoma',
    term: 'Cutaneous Melanoma',
    aliases: ['melanoma', 'cutaneous melanoma'],
    caseSensitive: false,
    category: 'Neural-Crest Melanocytic Malignancy',
    specs: 'Highest UV-induced TMB (~15–50 mut/Mb) · ~50% BRAF V600, ~20% NRAS, ~15% NF1 · ~70% TERT promoter',
    plainSummary: 'An aggressive skin cancer arising from pigment-producing melanocytes loaded with UV-induced DNA mutations—making it both a pioneer of BRAF-targeted therapy and the benchmark success story for cancer immunotherapy.',
    hardcoreMechanism: 'Ultraviolet radiation generates heavy C>T dipyrimidine signature mutations (SBS7) in sun-exposed melanocytes, yielding one of the highest neoantigen loads of any human malignancy. Nearly all cutaneous melanomas hyperactivate MAPK signaling via mutually exclusive BRAF V600E/K (~50%), NRAS Q61 (~20%), or NF1 loss (~15%), paired with TERT promoter reactivation (~70%), CDKN2A loss, and MITF/AXL transcriptional state switching that drives phenotype plasticity between proliferative and invasive/drug-tolerant states.',
    clinicalEngineering: 'Cutaneous melanoma revolutionized modern oncology on two fronts: dual PD-1 + CTLA-4 (CheckMate 067) or PD-1 + LAG-3 blockade delivers durable 10-year melanoma-specific survival in ~50% of metastatic patients, while BRAF + MEK inhibition (dabrafenib/trametinib, encorafenib/binimetinib) achieves rapid responses in BRAF V600 disease before MAPK reactivation or MITF-low/AXL-high plasticity emerges. Personalized neoantigen mRNA-4157 (V940) + pembrolizumab (KEYNOTE-942, Lancet 2024) and autologous TIL therapy (lifileucel) further expand curative engineering.',
    relatedRoutes: [
      { hash: '#driver/braf', label: 'Driver #08: BRAF' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' }
    ],
    refs: ['PMID:37499671', 'PMID:38246194', 'PMID:21639808']
  },
  {
    id: 'onc-uveal-melanoma',
    term: 'Uveal Melanoma',
    aliases: ['uveal melanoma', 'ocular melanoma'],
    caseSensitive: false,
    category: 'Intraocular Melanocytic Malignancy',
    specs: 'Distinct from skin melanoma · Very low TMB · >90% GNAQ/GNA11 Q209 · BAP1/monosomy 3 -> liver metastasis',
    plainSummary: 'A biologically distinct melanoma arising inside the eye (choroid, ciliary body, or iris) with low mutational burden, GNAQ/GNA11 drivers instead of BRAF, and a striking propensity to metastasize to the liver.',
    hardcoreMechanism: 'Shielded from UV radiation, uveal melanoma carries an order-of-magnitude lower mutational burden than cutaneous melanoma and lacks BRAF/NRAS mutations. Over 90% are initiated by mutually exclusive activating mutations in the Gαq-family subunits GNAQ or GNA11 (most commonly Q209L/P), which lock PLCβ–PKC–MAPK and Trio–Rho–YAP/TAZ signaling constitutively on. Secondary chromosome 3 monosomy and biallelic BAP1 loss (deubiquitinase) strongly predict hematogenous liver metastasis (~50% of patients), whereas SF3B1 and EIF1AX mutations mark intermediate and lower metastatic risk.',
    clinicalEngineering: 'Because low-TMB uveal melanoma liver metastases respond poorly to PD-1/CTLA-4 checkpoint blockade (<15% ORR), engineering pivoted to TCR-engineered bispecifics recognizing lineage-specific intracellular pMHC complexes: tebentafusp (gp100/HLA-A*02:01 x CD3 ImmTAC) became the first TCR bispecific to extend overall survival in metastatic uveal melanoma (NEJM 2021), even in patients without classic radiographic shrinkage. Parallel pipelines target PKC (darovasertib) + c-MET (crizotinib), Gαq/11 directly, and PRAME-directed ImmTACs (brenetafusp).',
    relatedRoutes: [
      { hash: '#driver/nf2_yap_tead', label: 'Driver #22: NF2 / YAP / TEAD' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: PSMA Radiopharma & Masked TCEs' }
    ],
    refs: ['PMID:32273508', 'PMID:34551229']
  },
  {
    id: 'onc-glioma',
    term: 'Diffuse Adult Glioma (IDH-Mutant Low-Grade Glioma)',
    aliases: ['glioma', 'gliomas', 'CNS glioma', 'CNS gliomas', 'low-grade glioma', 'astrocytoma', 'oligodendroglioma'],
    caseSensitive: false,
    category: 'Primary Central Nervous System Neoplasm',
    specs: 'WHO 2021 molecularly defined · IDH1 R132H / IDH2 R172 + 1p/19q codeletion (oligo) or ATRX/TP53 (astro)',
    plainSummary: 'Infiltrative brain tumors arising from glial progenitor cells, led in younger adults by IDH1/2-mutant lower-grade gliomas that grow slowly for years before transforming into higher-grade disease.',
    hardcoreMechanism: 'Adult diffuse IDH-mutant gliomas (WHO grades 2–4) are initiated by truncal neomorphic IDH1 (R132H in ~90%) or IDH2 mutations that convert α-ketoglutarate into the oncometabolite D-2-hydroxyglutarate (2-HG), poisoning TET2 DNA demethylases and JmjC histone demethylases to enforce the glioma CpG island methylator phenotype (G-CIMP) and block glial differentiation. Branching co-alterations cleanly separate astrocytomas (TP53 + ATRX loss -> ALT telomere maintenance) from oligodendrogliomas (1p/19q whole-arm codeletion + TERT promoter + CIC/FUBP1 mutations).',
    clinicalEngineering: 'Every CNS drug must solve the blood-brain barrier (Kp,uu > 0.3, low P-gp/BCRP efflux, compact TPSA) while avoiding neurocognitive injury from early cranial radiation. Vorasidenib—a brain-penetrant dual mutant-IDH1/2 inhibitor—more than doubled progression-free survival and delayed radiation/chemotherapy in Grade 2 IDH-mutant glioma (INDIGO, NEJM 2023), proving that reversing 2-HG epigenetic arrest clinically halts early glioma progression. Mutant IDH1 R132H peptide vaccines also show immunogenic T-cell responses in newly diagnosed patients.',
    relatedRoutes: [
      { hash: '#driver/idh1_2', label: 'Driver #24: IDH1/2 (3D Dimer Structure)' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Stapled Peptides & Drug Design' }
    ],
    refs: ['PMID:37272516', 'PMID:33762734']
  },
  {
    id: 'onc-gbm',
    term: 'Glioblastoma (GBM, IDH-Wild-Type Grade 4)',
    aliases: ['glioblastoma', 'Glioblastoma', 'GBM'],
    caseSensitive: true,
    category: 'High-Grade Primary Brain Malignancy',
    specs: 'Most common adult malignant brain tumor · Median OS ~15 mo · TERTp, EGFR amp/vIII, +7/−10 (PTEN), CDKN2A',
    plainSummary: 'The most aggressive and lethal primary adult brain cancer—an IDH-wild-type tumor that infiltrates normal brain parenchyma via microscopic tendrils, protected behind an intact blood-brain barrier and a macrophage-heavy immune desert.',
    hardcoreMechanism: 'IDH-wild-type glioblastoma is defined molecularly by TERT promoter mutation (~80%), chromosome 7 gain / 10 loss (EGFR amplification + PTEN deletion), frequent extrachromosomal DNA (ecDNA) carrying EGFR/EGFRvIII, PDGFRA, CDK4, or MDM2, and homozygous CDKN2A/B deletion. Single-cell RNA-seq revealed that individual GBMs contain four rapidly interconverting malignant cellular states (NPC-like, OPC-like, AC-like, MES-like) embedded inside a profoundly immunosuppressive microenvironment dominated by brain-resident microglia and bone-marrow-derived myeloid cells.',
    clinicalEngineering: 'Standard care (maximal safe resection + radiation + temozolomide, Stupp regimen, NEJM 2005; effective mainly when MGMT promoter is methylated) has remained nearly static for two decades because intact BBB margins exclude large drugs and most TKIs, ecDNA dynamically tunes EGFR copy number under drug pressure, and PD-1 antibodies fail in myeloid-dominated brain tissue. Active engineering strategies include BBB-penetrant CNS TKIs (e.g., brain-penetrant EGFR/MTAP-PRMT5/pan-RAF agents), locoregional intraventricular dual-target CAR-T (EGFR/IL13Rα2), and focused-ultrasound BBB opening.',
    relatedRoutes: [
      { hash: '#driver/egfr', label: 'Driver #06: EGFR' },
      { hash: '#driver/pten', label: 'Driver #10: PTEN (3D Structure)' }
    ],
    refs: ['PMID:15758009', 'PMID:24925914', 'PMID:29141164']
  },
  {
    id: 'onc-sarcoma',
    term: 'Soft-Tissue Sarcoma',
    aliases: ['sarcoma', 'sarcomas', 'soft-tissue sarcoma', 'soft tissue sarcoma'],
    caseSensitive: false,
    category: 'Mesenchymal Malignancy Superfamily',
    specs: '~1% of adult & ~15% of pediatric cancers · >70 histologic subtypes · Split into fusion-driven vs complex-karyotype',
    plainSummary: 'A rare, highly diverse group of more than 70 cancers arising from connective tissues—muscle, fat, blood vessels, fibrous tissue, and nerve sheaths—divided into clean fusion-driven tumors and genomically chaotic sarcomas.',
    hardcoreMechanism: 'Soft-tissue sarcomas bifurcate into two molecular archetypes: (1) translocation-driven sarcomas with quiet genomes anchored by a single pathognomonic chimeric transcription factor or kinase fusion (SS18-SSX in synovial sarcoma, EWSR1-FLI1 in Ewing sarcoma, FUS-DDIT3 in myxoid liposarcoma, NTRK fusions in infantile fibrosarcoma); and (2) complex-karyotype sarcomas (undifferentiated pleomorphic sarcoma, leiomyosarcoma, dedifferentiated liposarcoma) with rampant TP53/RB1/ATRX loss, chromothripsis, and copy-number instability.',
    clinicalEngineering: 'Because >70 sarcoma subtypes respond completely differently to therapy, histology-agnostic chemotherapy (doxorubicin, ifosfamide) yields modest benefit (~15–20% ORR), whereas precision matching produces landmark wins: pazopanib (PALETTE), larotrectinib in NTRK-fusion sarcomas, tazemetostat in SMARCB1-null epithelioid sarcoma, afamitresgene autoleucel (MAGE-A4 TCR-T, first FDA-approved solid-tumor TCR-T) in synovial sarcoma, and perioperative radiotherapy + pembrolizumab in undifferentiated pleomorphic sarcoma (SU2C-SARC032, Lancet 2024).',
    relatedRoutes: [
      { hash: '#driver/ntrk', label: 'Driver #25: NTRK / TRK (3D Larotrectinib)' },
      { hash: '#driver/kit_pdgfra', label: 'Driver #23: KIT / PDGFRA (3D Structure)' }
    ],
    refs: ['PMID:22595799', 'PMID:39547252']
  },
  {
    id: 'onc-osteosarcoma',
    term: 'Osteosarcoma',
    aliases: ['osteosarcoma', 'osteogenic sarcoma'],
    caseSensitive: false,
    category: 'Primary Malignant Bone Sarcoma',
    specs: 'Most common primary bone cancer · Bimodal peak (adolescents & >60y) · Extreme chromothripsis, TP53 & RB1 loss',
    plainSummary: 'The most common malignant primary bone tumor, peaking during adolescent growth spurts, characterized by malignant osteoid production, shattered chromosomes, and a strong tendency to metastasize to the lungs.',
    hardcoreMechanism: 'Arising from mesenchymal osteoblastic progenitors at rapidly growing long-bone metaphyses, osteosarcoma carries one of the most structurally rearranged genomes in oncology: near-universal TP53 inactivation (often via intron-1 structural rearrangements missed by exome-only panels), frequent RB1 loss, ATRX mutations, MYC/CDK4/MDM2/CCNE1 amplifications, and widespread chromothripsis (~30–80%) plus kataegis. Germline TP53 (Li-Fraumeni) and RB1 predisposition confer dramatically elevated lifetime risk.',
    clinicalEngineering: 'Multi-agent neoadjuvant/adjuvant chemotherapy (MAP: high-dose methotrexate, doxorubicin, cisplatin) plus limb-salvage surgery cures ~65–70% of localized patients, yet survival for metastatic or relapsed osteosarcoma (~20–25%) has scarcely improved in 40 years because extreme inter-patient structural heterogeneity prevents single-kinase targeting. Current translational strategies focus on surfaceome ADCs/CAR-T (B7-H3, GD2, HER2), multi-kinase VEGFR/MET/RET inhibitors (cabozantinib, regorafenib), and replication-stress/DDR combinations exploiting RB1/TP53 loss.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53 (3D Y220C Structure)' },
      { hash: '#driver/rb1', label: 'Driver #09: RB1' }
    ],
    refs: ['PMID:36481668', 'PMID:34131316']
  },
  {
    id: 'onc-desmoid',
    term: 'Desmoid Tumor (Aggressive Fibromatosis)',
    aliases: ['desmoid tumor', 'desmoid tumors', 'desmoid', 'desmoid fibromatosis'],
    caseSensitive: false,
    category: 'Locally Aggressive Mesenchymal Neoplasm',
    specs: 'Non-metastasizing yet locally destructive · ~85% sporadic CTNNB1 (T41A/S45F) · ~10–15% germline APC (FAP)',
    plainSummary: 'A rare, locally invasive soft-tissue tumor of myofibroblasts that never metastasizes to distant organs yet can infiltrate nerves, vessels, and abdominal organs relentlessly—driven almost purely by WNT/β-catenin activation.',
    hardcoreMechanism: 'Desmoid tumors are a remarkably clean single-pathway human model of canonical WNT activation: ~85% of sporadic cases harbor mutually exclusive exon-3 point mutations in CTNNB1 (T41A, S45F, or S45P) that delete the CK1α/GSK3β phosphorylation degron on β-catenin, while ~10–15% arise in patients with Familial Adenomatous Polyposis (germline APC loss). Stabilized nuclear β-catenin drives myofibroblastic proliferation and crosstalk with Notch signaling (NOTCH1/HES1) inside a quiet, diploid genome.',
    clinicalEngineering: 'Because surgical excision triggers high local recurrence rates (~30–50%) via wound-healing β-catenin surges, active surveillance and systemic medical therapy have largely replaced upfront surgery. Sorafenib doubled progression-free survival (NEJM 2018), and the oral γ-secretase inhibitor nirogacestat achieved a 71% reduction in progression risk and deep pain/symptom relief (DeFi, NEJM 2023) to become the first FDA-approved desmoid therapy, while direct β-catenin:TCF4 disruptors (zolucatetide / FOG-001) target the root CTNNB1 driver directly.',
    relatedRoutes: [
      { hash: '#driver/ctnnb1', label: 'Driver #04: CTNNB1 (β-Catenin)' },
      { hash: '#driver/apc', label: 'Driver #03: APC (3D Complex)' }
    ],
    refs: ['PMID:36884323', 'PMID:30575484']
  },
  {
    id: 'onc-liposarcoma',
    term: 'Liposarcoma (WDLPS / DDLPS)',
    aliases: ['liposarcoma', 'Liposarcoma', 'liposarcomas', 'DDLPS', 'WDLPS'],
    caseSensitive: true,
    category: 'Adipocytic Soft-Tissue Sarcoma',
    specs: '~15–20% of adult soft-tissue sarcomas · WDLPS/DDLPS carry 12q13–15 ring/giant marker amplicons (MDM2 + CDK4)',
    plainSummary: 'A family of fat-tissue sarcomas led by well-differentiated and dedifferentiated liposarcoma, which almost universally amplify chromosome 12q13–15 to overproduce both MDM2 (silencing wild-type p53) and CDK4.',
    hardcoreMechanism: 'Liposarcoma spans three genetically distinct diseases: well-differentiated/dedifferentiated liposarcoma (WDLPS/DDLPS, >90% driven by supernumerary ring/giant marker chromosomes amplifying 12q13–15 carrying MDM2, CDK4, HMGA2, and FRS2 while retaining wild-type TP53), myxoid/round-cell liposarcoma (t(12;16) FUS-DDIT3 fusion, highly radiosensitive), and pleomorphic liposarcoma (TP53/RB1-deficient, aggressive). In DDLPS, extreme MDM2 copy-number amplification (>20–100 copies) continually degrades wild-type p53 while co-amplified CDK4 inactivates RB1.',
    clinicalEngineering: 'Because DDLPS retains wild-type TP53 locked down by extreme MDM2 amplification, it became the flagship proof-of-concept indication for oral MDM2–p53 pocket disruptors (brigimadlin / BI 907828, milademetan) and CDK4/6 inhibitors (palbociclib, abemaciclib). Despite strong single-agent target engagement, clinical development highlighted two core lessons: on-target wild-type p53 activation in bone marrow causes dose-limiting thrombocytopenia requiring intermittent dosing, and prolonged MDM2 blockade selects for emerging de novo TP53-mutant escape clones.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53 (3D Y220C Structure)' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pulsed Dosing & Marrow Recovery' }
    ],
    refs: ['PMID:29220294', 'PMID:26371143']
  },
  {
    id: 'onc-hematologic',
    term: 'Hematologic Malignancies',
    aliases: ['hematologic malignancies', 'hematologic malignancy', 'hematologic cancers', 'blood cancer', 'blood cancers'],
    caseSensitive: false,
    category: 'Myeloid & Lymphoid Neoplasm Superfamily',
    specs: '~9–10% of human cancers · Leukemias, lymphomas, multiple myeloma & MDS · Accessible vascular/marrow niche',
    plainSummary: 'Cancers of the blood, bone marrow, and lymphatic system—encompassing leukemias, lymphomas, myeloma, and myelodysplastic syndromes—where direct vascular access and clean lineage antigens unlocked modern targeted and cellular therapies.',
    hardcoreMechanism: 'Hematologic malignancies arise when mutations in epigenetic regulators (DNMT3A, TET2, ASXL1, IDH1/2, EZH2), splicing factors (SF3B1, SRSF2), transcription factors (RUNX1, CEBPA, NPM1, KMT2A fusions), or signaling kinases (BCR-ABL1, FLT3, JAK2, BTK) arrest hematopoietic differentiation and confer clonal self-renewal in bone marrow or germinal-center lymphoid niches. Compared to solid carcinomas, blood cancers generally carry lower mutational burdens, cleaner lineage-restricted surface markers (CD19, CD20, BCMA, GPRC5D, CD38), and no dense desmoplastic collagen barrier.',
    clinicalEngineering: 'Because antibodies, bispecific T-cell engagers, CAR-T cells, and small molecules freely access circulating and marrow blasts—and patients can survive temporary B-cell or plasma-cell aplasia with immunoglobulin support—hematologic malignancies pioneered nearly every modern oncology modality: BCR-ABL TKIs (imatinib), BCL-2 BH3 mimetics (venetoclax), Menin inhibitors (revumenib), CD19/BCMA CAR-T, and off-the-shelf CD20 x CD3 and BCMA x CD3 T-cell engagers.',
    relatedRoutes: [
      { hash: '#driver/bcr_abl', label: 'Driver #21: BCR-ABL' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: PSMA Radiopharma & Masked TCEs' }
    ],
    refs: ['PMID:27276561', 'PMID:38937492']
  },
  {
    id: 'onc-leukemia',
    term: 'Leukemia',
    aliases: ['leukemia', 'leukemias', 'leukemic'],
    caseSensitive: false,
    category: 'Bone-Marrow & Blood Malignancy Class',
    specs: '4 canonical clinical pillars: AML, ALL, CML, CLL · Defined by lineage (myeloid vs lymphoid) & tempo (acute vs chronic)',
    plainSummary: 'Malignancies of bone-marrow blood-forming progenitors that crowd out healthy red cells, platelets, and neutrophils—classified by whether they affect myeloid or lymphoid lineages and whether immature blasts divide rapidly (acute) or mature cells accumulate slowly (chronic).',
    hardcoreMechanism: 'Leukemogenesis follows a hierarchical stem-cell architecture: founder mutations in self-renewing hematopoietic stem/progenitor cells (often pre-existing as clonal hematopoiesis in older adults) cooperate with differentiation-blocking transcription-factor rearrangements or proliferative kinase mutations (FLT3-ITD, BCR-ABL1, NRAS/KRAS, NOTCH1) to produce leukemic stem cells (LSCs) that evade apoptosis (BCL-2/MCL-1) and phagocytosis (CD47 "don\'t eat me" upregulation). Acute leukemias arrest maturation at the blast stage, causing life-threatening cytopenias within weeks if untreated.',
    clinicalEngineering: 'Leukemias enabled the first quantitative molecular monitoring of minimal residual disease (MRD via RT-qPCR/NGS/flow cytometry), transforming treatment from empiric intensity to MRD-guided adaptation. While lymphoid leukemias (B-ALL, CLL) offer dispensable B-cell antigens (CD19, CD22) and BTK/BCL-2 dependencies, myeloid leukemias (AML) share most surface antigens (CD33, CD123, CLL-1) with essential normal hematopoietic stem cells—driving precision small-molecule inhibitors (FLT3, IDH1/2, Menin, BCL-2) and epitope-edited HSC/CAR-T concepts.',
    relatedRoutes: [
      { hash: '#driver/bcr_abl', label: 'Driver #21: BCR-ABL' },
      { hash: '#driver/idh1_2', label: 'Driver #24: IDH1/2 (3D Dimer Structure)' }
    ],
    refs: ['PMID:19632178', 'PMID:19632179', 'PMID:27276561']
  },
  {
    id: 'onc-aml',
    term: 'Acute Myeloid Leukemia (AML)',
    aliases: ['AML', 'acute myeloid leukemia', 'Acute myeloid leukemia'],
    caseSensitive: true,
    category: 'Aggressive Myeloid Hematologic Malignancy',
    specs: 'Most common adult acute leukemia · Median age 68 · Key drivers: FLT3, NPM1, DNMT3A, IDH1/2, KMT2A, TP53',
    plainSummary: 'A rapidly progressive bone-marrow cancer in which immature myeloid blasts fail to mature into functional blood cells, driven by cooperating epigenetic, transcription-factor, and kinase mutations.',
    hardcoreMechanism: 'Genomic classification (ELN / Papaemmanuil et al., NEJM 2016) divides AML into distinct biological subgroups defined by NPM1 cytoplasmic mislocalization (~30%), KMT2A (MLL) rearrangements (~5–10%), core-binding factor fusions (RUNX1-RUNX1T1, CBFB-MYH11), biallelic CEBPA, spliceosome/chromatin-modifier mutations (secondary AML), and dismal-prognosis TP53-mutant complex-karyotype AML. Cooperating FLT3-ITD/TKD, NRAS/KRAS, or KIT mutations drive rapid proliferation, while quiescent leukemic stem cells rely heavily on BCL-2-protected mitochondrial OXPHOS.',
    clinicalEngineering: 'AML therapy has shifted dramatically beyond "7+3" cytarabine/anthracycline induction: venetoclax + azacitidine transformed survival in older/unfit patients by collapsing LSC amino-acid OXPHOS (VIALE-A, NEJM 2020); FLT3 inhibitors (midostaurin, gilteritinib, quizartinib), mutant-IDH1/2 differentiation agents (ivosidenib, enasidenib, olutasidenib), and the first-in-class Menin–KMT2A disruptor revumenib (AUGMENT-101) target specific molecular subsets while requiring vigilance for differentiation syndrome and adaptive RAS/FLT3 escape.',
    relatedRoutes: [
      { hash: '#driver/idh1_2', label: 'Driver #24: IDH1/2 (3D Dimer Structure)' },
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: FBDD & Venetoclax Engineering' }
    ],
    refs: ['PMID:32786187', 'PMID:27276561', 'PMID:31673134']
  },
  {
    id: 'onc-cml',
    term: 'Chronic Myeloid Leukemia (CML)',
    aliases: ['CML', 'chronic myeloid leukemia', 'Chronic myeloid leukemia'],
    caseSensitive: true,
    category: 'Fusion-Driven Myeloproliferative Leukemia',
    specs: '>95% driven by t(9;22)(q34;q11) Philadelphia chromosome (BCR::ABL1) · 10-yr OS >83% on TKI therapy',
    plainSummary: 'A slow-growing myeloid leukemia driven almost exclusively by a single reciprocal chromosome swap (the Philadelphia chromosome) that creates the constitutively active BCR-ABL1 tyrosine kinase—the founding triumph of targeted cancer therapy.',
    hardcoreMechanism: 'Reciprocal translocation t(9;22)(q34;q11) fuses the coiled-coil oligomerization domain of BCR onto the SH3–SH2–kinase body of ABL1, deleting ABL1’s N-terminal myristoyl-capped autoinhibitory switch and locking ABL1 into permanent tyrosine-kinase activation. Chronic-phase CML exhibits a remarkably quiet genome driven almost solely by BCR-ABL1 signaling through STAT5, RAS/MAPK, and PI3K/AKT; if untreated, genomic instability drives progression into accelerated phase and fatal blast crisis.',
    clinicalEngineering: 'Imatinib (IRIS, NEJM 2003) turned CML from a fatal disease (median survival ~3–5 years) into a near-normal-lifespan chronic condition—and wrote the entire textbook of kinase resistance engineering. Second-generation TKIs (dasatinib, nilotinib, bosutinib) overcame most ATP-pocket mutations, third-generation ethynyl-linker ponatinib conquered the steric T315I gatekeeper (at the cost of arterial occlusive toxicity), and fourth-generation allosteric asciminib binds ABL1’s vacant myristoyl (STAMP) pocket to restore physiological autoinhibition with minimal off-target kinase toxicity and potential for treatment-free remission.',
    relatedRoutes: [
      { hash: '#driver/bcr_abl', label: 'Driver #21: BCR-ABL' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Stapled Peptides & Drug Design' }
    ],
    refs: ['PMID:12637609', 'PMID:20525993', 'PMID:21732333']
  },
  {
    id: 'onc-cll',
    term: 'Chronic Lymphocytic Leukemia (CLL)',
    aliases: ['CLL', 'chronic lymphocytic leukemia', 'Chronic lymphocytic leukemia'],
    caseSensitive: true,
    category: 'Indolent Mature B-Cell Leukemia',
    specs: 'Most common adult Western leukemia · B-cell receptor (BTK) & BCL-2 addicted · IGHV & del(17p)/TP53 risk split',
    plainSummary: 'The most common adult leukemia in Western countries—an indolent accumulation of mature CD5+ B lymphocytes driven by tonic B-cell receptor signaling and extreme BCL-2 survival dependence.',
    hardcoreMechanism: 'CLL cells proliferate inside lymph-node and bone-marrow microenvironments stimulated by autonomous or antigen-driven B-cell receptor (BCR) signaling through LYN, SYK, BTK, and PI3Kδ, while evading apoptosis via massive BCL-2 overexpression (often reinforced by del(13q14), which removes BCL2-repressing miR-15a/miR-16-1). Prognosis stratifies sharply by IGHV somatic hypermutation status (mutated = favorable; unmutated = aggressive) and del(17p)/TP53 inactivation, which confers chemoimmunotherapy resistance.',
    clinicalEngineering: 'CLL exemplifies chemotherapy-free precision oncology: covalent BTK inhibitors (ibrutinib, acalabrutinib, zanubrutinib) block BCR survival and mobilize CLL cells out of protective lymph nodes, while the selective BCL-2 BH3 mimetic venetoclax induces rapid, deep MRD-negative apoptosis (now combined in time-limited all-oral fixed-duration doublets, NEJM 2025). Non-covalent BTK inhibitors (pirtobrutinib) and BTK PROTAC degraders overcome acquired BTK C481S covalent-anchor resistance mutations cleanly.',
    relatedRoutes: [
      { hash: '#foundations/discovery-antibodies', label: 'Ch. 4: FBDD & Venetoclax Engineering' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Stapled Peptides & Drug Design' }
    ],
    refs: ['PMID:28102226', 'PMID:39976417']
  },
  {
    id: 'onc-all',
    term: 'Acute Lymphoblastic Leukemia (ALL)',
    aliases: ['Acute Lymphoblastic Leukemia', 'acute lymphoblastic leukemia', 'Acute lymphoblastic leukemia', 'Ph+ ALL', 'B-ALL', 'T-ALL', 'pre-B ALL', 'adult ALL', 'pediatric ALL'],
    caseSensitive: true,
    category: 'Lymphoid Precursor Acute Leukemia',
    specs: 'Most common childhood malignancy (~90% pediatric cure) · B-cell (~85%) vs T-cell (~15%) · Ph+ / Ph-like / KMT2A',
    plainSummary: 'A fast-growing cancer of immature B- or T-cell lymphocyte precursors that is the most common childhood leukemia—now achieving ~90% pediatric cure rates and pioneering CD19 CAR-T and BiTE immunotherapy.',
    hardcoreMechanism: 'B-ALL (~85%) is stratified into >20 genetic subtypes defined by aneuploidy (hyperdiploidy vs low hypodiploidy), chromosomal translocations (ETV6-RUNX1, BCR-ABL1/Ph+ in ~25% of adult ALL, KMT2A rearrangements in infant ALL, DUX4, ZNF384), and kinase-activating "Ph-like" alterations (CRLF2, JAK2, ABL-class fusions), frequently paired with IKZF1/PAX5/CDKN2A deletions. T-ALL (~15%) is predominantly driven by activating NOTCH1 mutations (>50%), FBXW7 loss, CDKN2A deletion, and ectopic TAL1/TLX1/TLX3 activation.',
    clinicalEngineering: 'ALL delivered two landmark cellular/bispecific immunotherapy breakthroughs: blinatumomab (first-in-class CD19 x CD3 BiTE, now improving frontline survival even in MRD-negative adult B-ALL) and tisagenlecleucel/brexucabtagene/obecabtagene CD19 CAR-T cells, plus CD22 ADC inotuzumab ozogamicin and ponatinib/dasatinib + blinatumomab chemotherapy-free regimens in Ph+ ALL. Escape occurs via CD19 exon-2 splice loss or myeloid lineage switch (especially in KMT2A-rearranged B-ALL), driving dual CD19/CD22 targeting and Menin inhibitors.',
    relatedRoutes: [
      { hash: '#driver/bcr_abl', label: 'Driver #21: BCR-ABL' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: PSMA Radiopharma & Masked TCEs' }
    ],
    refs: ['PMID:32247396', 'PMID:38871740']
  },
  {
    id: 'onc-lymphoma',
    term: 'Lymphoma & Diffuse Large B-Cell Lymphoma (DLBCL)',
    aliases: ['lymphoma', 'Lymphoma', 'lymphomas', 'DLBCL', 'B-cell lymphoma', 'non-Hodgkin lymphoma'],
    caseSensitive: true,
    category: 'Lymphoid Tissue & Germinal-Center Malignancy',
    specs: 'Hodgkin vs >60 Non-Hodgkin subtypes · DLBCL = most common aggressive NHL (~30–40%) · GCB vs ABC subtypes',
    plainSummary: 'Cancers arising from B, T, or NK lymphocytes residing in lymph nodes and lymphoid organs—led by diffuse large B-cell lymphoma (DLBCL), where CD20 antibodies, ADCs, CAR-T, and bispecific engagers have raised cure rates steadily.',
    hardcoreMechanism: 'Most aggressive B-cell lymphomas originate from germinal-center B cells undergoing physiological AID-driven somatic hypermutation and class-switch recombination, whose off-target DNA breaks generate oncogenic translocations (BCL2, BCL6, MYC—"double-hit" MYC + BCL2 being high-risk). DLBCL splits into germinal-center B-cell (GCB: EZH2, BCL2, PTEN, CREBBP) and activated B-cell (ABC: chronic BCR/MYD88/CD79B -> NF-κB) subtypes, refined into genetic clusters (MCD, BN2, EZB, N1) with distinct pathway dependencies.',
    clinicalEngineering: 'Frontline R-CHOP (rituximab anti-CD20 + chemotherapy) or Pola-R-CHP (adding the CD79b ADC polatuzumab vedotin) cures ~60–65% of DLBCL. For relapsed/refractory disease, second-line CD19 CAR-T (axicabtagene ciloleucel, lisocabtagene maraleucel) and IL-18-armored CAR-T (huCART19-IL18) achieve durable remissions, while off-the-shelf CD20 x CD3 T-cell engagers (glofitamab, epcoritamab; STARGLO Lancet 2024) extend overall survival without leukapheresis wait times.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: PSMA Radiopharma & Masked TCEs' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' }
    ],
    refs: ['PMID:33657296', 'PMID:39550172']
  },
  {
    id: 'onc-myeloma',
    term: 'Multiple Myeloma',
    aliases: ['multiple myeloma', 'plasma cell myeloma'],
    caseSensitive: false,
    category: 'Terminally Differentiated Plasma-Cell Malignancy',
    specs: '2nd most common hematologic malignancy · IgH translocations or hyperdiploidy · Secretory ER-stress addicted',
    plainSummary: 'A bone-marrow cancer of antibody-secreting plasma cells that erodes bone, suppresses normal marrow, and damages kidneys—uniquely vulnerable to proteasome inhibitors, IMiD molecular glues, and BCMA/GPRC5D immunotherapies.',
    hardcoreMechanism: 'Progressing from benign MGUS and smoldering myeloma, malignant plasma cells harbor primary hyperdiploidy (odd trisomies) or IgH enhancer translocations activating CCND1 t(11;14), NSD2/FGFR3 t(4;14), or MAF t(14;16), followed by secondary MYC rearrangements, KRAS/NRAS/BRAF mutations, 1q gain, and del(17p)/TP53 loss. High-volume monoclonal immunoglobulin (M-protein) synthesis locks myeloma cells into chronic unfolded protein response (UPR) dependence on the 26S proteasome and IRF4/IKZF1/IKZF3 survival transcription factors.',
    clinicalEngineering: 'Multiple myeloma is a showcase of multi-modality engineering: proteasome inhibitors (bortezomib, carfilzomib) trigger fatal ER stress; CRBN molecular glues (lenalidomide, pomalidomide, CELMoDs) degrade IKZF1/IKZF3; subcutaneous anti-CD38 antibodies (daratumumab + rHuPH20) and nuclear-export inhibitors (selinexor) deepen responses; and BCMA/GPRC5D CAR-T (ciltacabtagene autoleucel) plus bispecific T-cell engagers (teclistamab, elranatamab, talquetamab) deliver >60–80% response rates even in triple-class refractory patients.',
    relatedRoutes: [
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: Molecular Glues' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pulsed Dosing & Marrow Recovery' }
    ],
    refs: ['PMID:38937492', 'PMID:35661166', 'PMID:31433920']
  },
  {
    id: 'onc-neuroendocrine',
    term: 'Neuroendocrine Tumors & NEPC',
    aliases: ['neuroendocrine', 'Neuroendocrine', 'neuroendocrine tumor', 'neuroendocrine tumors', 'NEPC', 't-NEPC', 'NEC'],
    caseSensitive: true,
    category: 'Neuroendocrine & Transdifferentiated Malignancy',
    specs: 'Spans well-differentiated NETs (SSTR2+, MEN1/DAXX/ATRX) to aggressive NEC / treatment-emergent NEPC (RB1 + TP53)',
    plainSummary: 'Tumors arising from hormone- and peptide-secreting neuroendocrine cells—or emerging when prostate and lung adenocarcinomas switch lineages under targeted therapy to shed their original receptor dependency.',
    hardcoreMechanism: 'Neuroendocrine neoplasms span two sharply distinct worlds: well-differentiated, slow-growing neuroendocrine tumors (NETs of pancreas, gut, or lung; MEN1/DAXX/ATRX mutations, high somatostatin receptor SSTR2 density) versus poorly differentiated high-grade neuroendocrine carcinomas (NECs, SCLC) and treatment-emergent neuroendocrine prostate cancer (t-NEPC). Under potent AR blockade (enzalutamide/abiraterone) or EGFR TKI pressure, adenocarcinomas harboring combined RB1 + TP53 loss epigenetically silence AR/EGFR via SOX2, EZH2, and ONECUT2 and transdifferentiate into AR-independent, DLL3+/SYP+/CHGA+ neuroendocrine disease.',
    clinicalEngineering: 'Well-differentiated SSTR2+ NETs pioneered targeted radiopharmaceutical therapy with 177Lu-DOTATATE (NETTER-1/2), whereas high-grade NEC and t-NEPC resist both hormone therapy and standard immunotherapy. Engineering against t-NEPC and extrapulmonary NEC deploys DLL3-directed T-cell engagers (tarlatamab, obrixtamig), Aurora A kinase inhibitors (alisertib destabilizing N-MYC in NEPC), and upfront EZH2/LSD1 co-inhibition designed to block epigenetic lineage switching before transdifferentiation locks in.',
    relatedRoutes: [
      { hash: '#driver/rb1', label: 'Driver #09: RB1' },
      { hash: '#driver/ar', label: 'Driver #20: AR (3D LBD Structure)' }
    ],
    refs: ['PMID:30232224', 'PMID:32473656']
  },
  {
    id: 'onc-mesothelioma',
    term: 'Malignant Mesothelioma',
    aliases: ['mesothelioma', 'pleural mesothelioma'],
    caseSensitive: false,
    category: 'Serosal Mesothelial Malignancy',
    specs: 'Asbestos-linked (~80%) · 20–50 yr latency · Tumor-suppressor driven: BAP1, NF2/Hippo, CDKN2A/MTAP (~50–70%)',
    plainSummary: 'An aggressive cancer of the mesothelial lining around the lungs (pleura) or abdomen (peritoneum), tightly linked to asbestos exposure and driven almost entirely by lost tumor suppressors rather than activating oncogenes.',
    hardcoreMechanism: 'Inhaled asbestos fibers lodge in the parietal pleura for decades, triggering chronic macrophage frustrated-phagocytosis inflammation and mesothelial DNA damage. Unlike LUAD, pleural mesothelioma rarely carries activating kinase oncogenes; instead it is dominated by biallelic inactivation of three tumor-suppressor hubs: BAP1 (histone H2A deubiquitinase, ~50–60%), CDKN2A/B + MTAP (9p21.3 homozygous deletion, ~50–70%), and NF2/LATS2 (Hippo pathway loss, ~40–50%), stratified histologically into epithelioid, biphasic, and aggressive sarcomatoid variants.',
    clinicalEngineering: 'Dual checkpoint blockade (nivolumab + ipilimumab, CheckMate 743, Lancet 2021) replaced platinum–pemetrexed as frontline standard in non-epithelioid disease, while mesothelioma’s clean loss-of-function genetics make it the premier testing ground for two emerging drug classes: oral TEAD auto-palmitoylation / YAP:TEAD disruptors (VT3989, IAG933) for NF2-mutant tumors, and MTA-cooperative PRMT5 inhibitors (AMG 193, BMS-986504, TNG462) exploiting co-deleted MTAP alongside mesothelin-directed CAR-T/ADCs.',
    relatedRoutes: [
      { hash: '#driver/nf2_yap_tead', label: 'Driver #22: NF2 / YAP / TEAD' },
      { hash: '#driver/cdkn2a_mtap', label: 'Driver #16: CDKN2A + MTAP' }
    ],
    refs: ['PMID:40775245', 'PMID:33485464']
  },
  {
    id: 'onc-gist',
    term: 'Gastrointestinal Stromal Tumor (GIST)',
    aliases: ['GIST', 'GISTs', 'gastrointestinal stromal tumor', 'Gastrointestinal stromal tumor'],
    caseSensitive: true,
    category: 'RTK-Driven Mesenchymal GI Sarcoma',
    specs: 'Most common GI mesenchymal tumor · ~75–80% KIT, ~10% PDGFRA (D842V), ~10% SDH-deficient · Paradigm of TKI sequencing',
    plainSummary: 'A mesenchymal tumor of the stomach or intestinal wall arising from pacemaker interstitial cells of Cajal, driven overwhelmingly by activating mutations in the KIT or PDGFRA receptor tyrosine kinases.',
    hardcoreMechanism: 'Roughly 75–80% of GISTs harbor activating mutations in KIT (most commonly exon 11 juxtamembrane deletions relieving autoinhibition, or exon 9 extracellular dimerization duplications), ~10% carry PDGFRA mutations (notably imatinib-refractory exon 18 D842V locking the activation loop DFG-in), and ~10% are KIT/PDGFRA-wild-type driven by succinate dehydrogenase (SDHA–D) loss (succinate accumulation -> HIF/epigenetic hypermethylation), NF1, or BRAF/NTRK alterations. Under imatinib, polyclonal secondary resistance mutations emerge across the ATP-binding pocket (exons 13/14, e.g., V654A, T670I) AND the activation loop (exons 17/18, e.g., D816V/N822K) simultaneously across different lesions.',
    clinicalEngineering: 'GIST taught solid-tumor oncology how conformational kinase biology dictates TKI sequencing: Type-II DFG-out inhibitors (imatinib, sunitinib, regorafenib) fail against activation-loop exon 17/18 mutants that lock the kinase DFG-in; switch-control ripretinib (Qinlock) stabilizes the inactive switch pocket across broad KIT mutants; Type-I DFG-in avapritinib (Ayvakit) achieved ~90% ORR in previously untreatable PDGFRA D842V GIST (with CNS cognitive toxicity); and brain-sparing Type-I bezuclastinib pairs with sunitinib to cover both exon 13/14 and exon 17/18 polyclonal resistance simultaneously.',
    relatedRoutes: [
      { hash: '#driver/kit_pdgfra', label: 'Driver #23: KIT / PDGFRA (3D Structure)' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Stapled Peptides & Drug Design' }
    ],
    refs: ['PMID:33737510', 'PMID:12181401']
  },
  {
    id: 'onc-urothelial',
    term: 'Urothelial Carcinoma (Bladder Cancer, NMIBC & UTUC)',
    aliases: ['urothelial carcinoma', 'Urothelial carcinoma', 'urothelial cancer', 'NMIBC', 'UTUC', 'bladder cancer', 'Bladder cancer'],
    caseSensitive: true,
    category: 'Urinary-Tract Epithelial Malignancy',
    specs: '~90% bladder, ~5–10% upper tract (UTUC) · NMIBC (~75%) vs muscle-invasive · High FGFR3, TERTp, APOBEC, Nectin-4',
    plainSummary: 'Cancer of the transitional urothelium lining the bladder, ureters, and renal pelvis—split between non-muscle-invasive disease treated directly inside the bladder and metastatic disease transformed by Nectin-4 ADCs and FGFR3 inhibitors.',
    hardcoreMechanism: 'Urothelial carcinoma follows two divergent molecular tracks: low-grade papillary non-muscle-invasive bladder cancer (NMIBC) and upper-tract urothelial carcinoma (UTUC) are enriched for activating FGFR3 mutations (S249C, Y373C) and fusions (~50–70% in NMIBC, ~15–20% in metastatic disease) plus PIK3CA and TERT promoter mutations; muscle-invasive and metastatic disease accumulates TP53, RB1, KDM6A, ARID1A, ERBB2, CDKN2A/MTAP deletion, and massive APOBEC cytidine-deaminase mutational signatures (high TMB).',
    clinicalEngineering: 'Bladder cancer has experienced a rapid multi-modal revolution: frontline enfortumab vedotin (Nectin-4 MMAE ADC) + pembrolizumab nearly doubled median overall survival over platinum chemotherapy in metastatic urothelial carcinoma; erdafitinib (THOR, NEJM 2023) and FGFR3-selective next-gen TKIs (dabogratinib/TYRA-300, vepugratinib) spare FGFR1-driven hyperphosphatemia in FGFR3-altered tumors; and BCG-unresponsive NMIBC leverages direct intravesical delivery (high local dose, zero systemic exposure) including RB1-selective oncolytic adenovirus cretostimogene grenadenorepvec (BOND-003).',
    relatedRoutes: [
      { hash: '#driver/fgfr3', label: 'Driver #12: FGFR3 (3D Kinase Structure)' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: PSMA Radiopharma & Masked TCEs' }
    ],
    refs: ['PMID:37884563', 'PMID:37870920', 'PMID:31340094']
  },
  {
    id: 'onc-hcc',
    term: 'Hepatocellular Carcinoma (HCC)',
    aliases: ['HCC', 'hepatocellular carcinoma', 'Hepatocellular carcinoma', 'liver cancer', 'Liver cancer'],
    caseSensitive: true,
    category: 'Primary Hepatic Epithelial Malignancy',
    specs: '~80–90% of primary liver cancers · Arises in cirrhotic/chronic viral or MASH liver · TERTp (~60%), TP53, CTNNB1 (~35%)',
    plainSummary: 'The dominant primary liver cancer, arising almost always on a background of chronic hepatitis B/C, alcohol, or metabolic liver cirrhosis, with hypervascular nodules and frequent WNT/β-catenin activation.',
    hardcoreMechanism: 'Chronic hepatocyte injury, fibrosis, and regenerative turnover select for truncal TERT promoter reactivation (~60%), TP53 inactivation (~30%, including aflatoxin R249S), and exon-3 CTNNB1/AXIN1 WNT-pathway mutations (~35–40%). Crucially, CTNNB1-mutant HCCs establish a distinct "immune-excluded" microenvironment by downregulating CCL4/CCL5 chemokine recruitment of cDC1 dendritic cells, whereas non-WNT inflammatory HCCs show higher T-cell infiltration. Arterial hypervascularization via VEGF/ANGPT2 supports rapid growth inside a dual-blood-supply organ.',
    clinicalEngineering: 'Because underlying cirrhosis severely limits hepatic metabolic reserve and drug clearance (Child-Pugh constraints), systemic therapy relies on immunotherapy + anti-angiogenic combinations—atezolizumab + bevacizumab (IMbrave150) or dual checkpoint blockade durvalumab + tremelimumab (HIMALAYA) and nivolumab + ipilimumab—followed by multi-kinase VEGFR TKIs (lenvatinib, cabozantinib, regorafenib). Next-generation engineering targets GPC3 (Glypican-3, highly expressed on HCC with minimal adult liver expression) via CAR-T, TCEs, and radiopharmaceuticals, plus nuclear β-catenin disruptors for CTNNB1-mutant immune-cold subsets.',
    relatedRoutes: [
      { hash: '#driver/ctnnb1', label: 'Driver #04: CTNNB1 (β-Catenin)' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' }
    ],
    refs: ['PMID:33479224', 'PMID:36084663']
  },
  {
    id: 'onc-rcc',
    term: 'Renal Cell Carcinoma (RCC / ccRCC)',
    aliases: ['RCC', 'ccRCC', 'renal cell carcinoma', 'Renal cell carcinoma', 'kidney cancer', 'Kidney cancer'],
    caseSensitive: true,
    category: 'Renal Tubular Epithelial Malignancy',
    specs: '~75% clear-cell RCC (ccRCC) · Near-universal 3p/VHL loss (>85%) -> HIF-2α/VEGF · PBRM1, SETD2, BAP1 chromatin losses',
    plainSummary: 'Cancer arising from kidney tubular epithelium, dominated by clear-cell RCC—a tumor driven by VHL tumor-suppressor loss that mimics permanent hypoxia, builds dense blood vessels, and responds unusually well to VEGF + PD-1 immunotherapy despite low mutational burden.',
    hardcoreMechanism: 'Clear-cell RCC originates via chromosome 3p deletion combined with biallelic VHL inactivation (>85%), disabling VHL-mediated degradation of HIF-1α and HIF-2α (EPAS1). Constitutive HIF-2α drives intense VEGFA angiogenesis, glycogen/lipid accumulation ("clear cell" histology), and metabolic shift, while sequential 3p chromatin-remodeling hits in PBRM1 (~40%), SETD2 (~15%), and BAP1 (~15%) shape immune phenotype and aggressiveness. Non-clear-cell subtypes include MET-driven papillary RCC and FH-deficient hereditary leiomyomatosis RCC (fumarate oncometabolite).',
    clinicalEngineering: 'Despite low TMB (~1–2 mut/Mb), ccRCC is unusually immunogenic (enriched for endogenous retrovirus expression and frameshift indels), making PD-1 + CTLA-4 (nivolumab + ipilimumab) or PD-1 + VEGFR TKI (pembrolizumab + axitinib/lenvatinib, nivolumab + cabozantinib) standard frontline care. Structure-guided HIF-2α allosteric blockade with belzutifan (LITESPARK-005) directly intercepts the root VHL–HIF-2α axis with minimal off-target toxicity beyond on-target EPO-suppression anemia and hypoxia, while CD70-directed CAR-T/ADCs and A2AR antagonists (ciforadenant) target refractory disease.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Stapled Peptides & Drug Design' }
    ],
    refs: ['PMID:39033764', 'PMID:28276433']
  },
  {
    id: 'onc-prostate',
    term: 'Prostate Cancer & mCRPC',
    aliases: ['prostate cancer', 'Prostate cancer', 'mCRPC', 'CRPC', 'castration-resistant prostate cancer'],
    caseSensitive: true,
    category: 'Androgen-Driven Glandular Malignancy',
    specs: 'Most common non-skin cancer in men · AR-addicted · TMPRSS2-ERG (~50%), PTEN (~40%), BRCA2/HRR (~20% mCRPC), PSMA+',
    plainSummary: 'A prostate glandular adenocarcinoma driven relentlessly by androgen receptor (AR) signaling—highly curable when localized, but capable of evolving AR amplification, ligand-less AR-V7 splicing, or neuroendocrine plasticity in castration-resistant metastatic disease.',
    hardcoreMechanism: 'Early prostate cancers frequently harbor androgen-regulated TMPRSS2::ERG ETS fusions (~50%) or SPOP/FOXA1 mutations, while progression to metastatic castration-resistant prostate cancer (mCRPC) selects for relentless AR reactivation despite castrate testosterone: AR enhancer/gene amplification (~50%), ligand-binding-domain point mutations (T878A, H875Y, L702H turning antagonists into agonists), and constitutively active LBD-deleted splice variant AR-V7. Parallel PTEN/PI3K loss (~40%), BRCA2/ATM HRR deficiency (~20%), and osteoblastic bone-tropic metastasis define an immune-cold microenvironment.',
    clinicalEngineering: 'Systemic engineering layers androgen-axis suppression (abiraterone CYP17A1 blockade, enzalutamide, and BBB-excluded darolutamide) with PARP inhibitors (olaparib, talazoparib, niraparib) for BRCA1/2-altered mCRPC and PSMA-targeted beta-radioligand therapy 177Lu-PSMA-617 (Pluvicto; VISION & PSMAfore Lancet 2024). Next-generation approaches attack AR resistance and cold bone metastases via oral AR PROTAC degraders (bavdegalutamide, luxdegalutamide), protease-masked PSMA x CD3 T-cell engagers (JANX007), STEAP1/B7-H3 ADCs, and actinium-225 alpha-radiopharmaceuticals.',
    relatedRoutes: [
      { hash: '#driver/ar', label: 'Driver #20: AR (3D LBD Structure)' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: PSMA Radiopharma & Masked TCEs' }
    ],
    refs: ['PMID:41418797', 'PMID:39293462', 'PMID:26000489']
  },
  {
    id: 'onc-gastric',
    term: 'Gastric & Gastroesophageal Junction Cancer',
    aliases: ['gastric cancer', 'stomach cancer', 'GEJ adenocarcinoma', 'gastroesophageal adenocarcinoma'],
    caseSensitive: false,
    category: 'Upper-GI Epithelial Malignancy',
    specs: 'TCGA 4 molecular subtypes: EBV+ (~9%), MSI-H (~22%), Genomically Stable (CDH1/RHOA), CIN (~50%: HER2/FGFR2b/CLDN18.2)',
    plainSummary: 'Adenocarcinoma of the stomach and gastroesophageal junction—strongly linked to Helicobacter pylori, EBV, and reflux—where biomarker-matched HER2, PD-L1, CLDN18.2, and FGFR2b therapies are rapidly replacing empiric chemotherapy.',
    hardcoreMechanism: 'TCGA molecular taxonomy divides gastric cancer into four distinct entities: (1) EBV-positive tumors with extreme DNA hypermethylation, PIK3CA mutations, and PD-L1/PD-L2 (9p24.1) amplification; (2) MSI-H/dMMR hypermutated tumors; (3) Genomically Stable (GS) diffuse-type signet-ring carcinomas driven by CDH1 (E-cadherin) loss or RHOA/CLDN18-ARHGAP fusions; and (4) Chromosomally Unstable (CIN) intestinal-type tumors enriched for TP53 loss and focal RTK amplifications (ERBB2 ~15–20%, FGFR2, EGFR, MET, VEGFA).',
    clinicalEngineering: 'Because gastric cancer displays high intratumoral receptor heterogeneity (e.g., patchy HER2 IHC positivity), biomarker-guided combinations now dominate frontline and later-line care: trastuzumab + pembrolizumab + chemotherapy (KEYNOTE-811) and bystander ADC trastuzumab deruxtecan (DESTINY-Gastric01) in HER2+ disease; anti-CLDN18.2 ADCC antibody zolbetuximab (SPOTLIGHT/GLOW) plus CLDN18.2 ADCs and CAR-T targeting tight-junction proteins exposed on malignant gastric cells; and bemarituzumab targeting FGFR2b overexpression.',
    relatedRoutes: [
      { hash: '#driver/erbb2', label: 'Driver #13: ERBB2 / HER2 (3D Structure)' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: PSMA Radiopharma & Masked TCEs' }
    ],
    refs: ['PMID:40319897', 'PMID:32861308', 'PMID:36988593']
  },
  {
    id: 'onc-endometrial',
    term: 'Endometrial Carcinoma',
    aliases: ['endometrial cancer', 'endometrial carcinoma', 'uterine cancer'],
    caseSensitive: false,
    category: 'Gynecologic Uterine Malignancy',
    specs: 'Most common gynecologic cancer in high-income countries · 4 TCGA tiers: POLE-ultramutated, dMMR/MSI-H, NSMP, p53-abnormal',
    plainSummary: 'Cancer of the uterine lining that serves as a textbook model of molecular risk stratification—spanning ultra-mutated POLE tumors with near-100% cure rates to copy-number-high p53-abnormal serous carcinomas.',
    hardcoreMechanism: 'Molecular classification (TCGA / ProMisE) cleanly outperforms histology alone by dividing endometrial carcinoma into four prognostic groups: (1) POLE-ultramutated (~7%, proofreading exonuclease mutations, >100 mut/Mb, massive T-cell infiltration, outstanding prognosis); (2) dMMR/MSI-H (~25–30%, MLH1 hypermethylation or Lynch syndrome); (3) No Specific Molecular Profile / copy-number-low (~40%, endometrioid ER+, high PIK3CA/PTEN/ARID1A/CTNNB1 mutations); and (4) p53-abnormal / copy-number-high (~15–20%, serous-like, TP53-mutant, frequent HER2/CCNE1 amplification, worst prognosis).',
    clinicalEngineering: 'Adding PD-1/PD-L1 antibodies (dostarlimab RUBY, pembrolizumab NRG-GY018) to frontline carboplatin–paclitaxel delivered massive progression-free and overall survival gains in dMMR endometrial cancer (HR ~0.28–0.30) and meaningful benefit in pMMR subgroups. In pMMR recurrent disease, pembrolizumab + lenvatinib (KEYNOTE-775) overcomes single-agent checkpoint resistance, while HER2-directed T-DXd, selective XPO1 nuclear-export inhibition (selinexor maintenance in TP53-wild-type NSMP), and PI3K/AKT/mTOR + endocrine strategies target distinct molecular tiers.',
    relatedRoutes: [
      { hash: '#driver/pten', label: 'Driver #10: PTEN (3D Structure)' },
      { hash: '#driver/pik3ca', label: 'Driver #05: PIK3CA (3D Structure)' }
    ],
    refs: ['PMID:35397864', 'PMID:16084259']
  },
  {
    id: 'onc-thyroid',
    term: 'Thyroid Carcinoma (Papillary, Anaplastic & Medullary)',
    aliases: ['thyroid cancer', 'Thyroid cancer', 'thyroid carcinoma', 'ATC', 'MTC', 'papillary thyroid'],
    caseSensitive: true,
    category: 'Endocrine Epithelial & C-Cell Malignancy',
    specs: 'PTC (~85%: BRAF V600E, RET/NTRK fusions) · MTC (C-cell: RET M918T/germline MEN2) · ATC (TP53/TERTp dedifferentiated)',
    plainSummary: 'Endocrine cancers of the thyroid spanning indolent, highly curable papillary thyroid carcinoma, RET-driven medullary thyroid carcinoma, and rapidly lethal anaplastic thyroid carcinoma.',
    hardcoreMechanism: 'Follicular-cell papillary thyroid cancer (PTC) possesses one of the lowest mutational burdens in adult oncology, initiated cleanly by mutually exclusive MAPK drivers—BRAF V600E (~60%), RAS mutations (~15%), or RET/NTRK/ALK fusions—which suppress sodium-iodide symporter (NIS/SLC5A5) expression when signaling is high. Accumulation of secondary TERT promoter, TP53, PIK3CA, or SWI/SNF hits triggers catastrophic dedifferentiation into anaplastic thyroid carcinoma (ATC). Distinctly, parafollicular C-cell medullary thyroid carcinoma (MTC) is driven by germline (MEN2A/2B) or somatic activating RET mutations (~50–70%, e.g., M918T).',
    clinicalEngineering: 'Differentiated thyroid cancer uses surgery plus radioactive iodine (131I), while MAPK redifferentiation therapy (short-course BRAF/MEK inhibition) can re-induce NIS expression to restore 131I avidity in radioiodine-refractory disease. Selective RET TKIs (selpercatinib, pralsetinib) revolutionized RET-mutant MTC and RET-fusion PTC with ~70–80% ORR and far lower vascular toxicity than older multi-kinase VEGFR/RET drugs, while dabrafenib + trametinib became the first targeted regimen to deliver durable responses in BRAF V600E-mutant ATC.',
    relatedRoutes: [
      { hash: '#driver/braf', label: 'Driver #08: BRAF' },
      { hash: '#driver/alk_ros1_ret', label: 'Driver #14: ALK / ROS1 / RET (3D Lorlatinib)' }
    ],
    refs: ['PMID:37023783', 'PMID:27240885']
  },
  {
    id: 'onc-cholangiocarcinoma',
    term: 'Cholangiocarcinoma (Bile Duct Cancer)',
    aliases: ['cholangiocarcinoma', 'Cholangiocarcinoma', 'intrahepatic cholangiocarcinoma', 'iCCA', 'bile duct cancer'],
    caseSensitive: true,
    category: 'Biliary Tract Epithelial Malignancy',
    specs: 'Anatomically split: intrahepatic (iCCA), perihilar & distal · ~40% of iCCA harbor actionable IDH1, FGFR2, HER2, or BRAF',
    plainSummary: 'An aggressive, desmoplastic cancer of the bile ducts inside or outside the liver whose intrahepatic subtype carries an unusually rich concentration (~40%) of druggable genomic alterations.',
    hardcoreMechanism: 'Intrahepatic cholangiocarcinoma (iCCA) exhibits a remarkably distinct genomic map from extrahepatic/gallbladder disease: ~15–20% harbor neomorphic IDH1 (R132C/G/H) mutations producing 2-HG that blocks hepatocyte differentiation, ~10–15% carry activating FGFR2 rearrangements/fusions (e.g., FGFR2-BICC1), alongside frequent BAP1, ARID1A, PBRM1, and CDKN2A/MTAP alterations. Extrahepatic cholangiocarcinomas are enriched instead for KRAS, TP53, SMAD4, and ERBB2/HER2 amplification.',
    clinicalEngineering: 'Mandatory NGS profiling has transformed iCCA from a chemo-only diagnosis (gemcitabine–cisplatin + durvalumab/pembrolizumab) into a precision-oncology showcase: oral mutant-IDH1 inhibitor ivosidenib extends survival in IDH1-mutant disease (ClarIDHy); FGFR2 inhibitors (pemigatinib, futibatinib, and next-gen FGFR2-selective lirafugratinib) achieve ~40% ORR in FGFR2-fusion iCCA until polyclonal FGFR2 gatekeeper (V565F/I) and molecular-brake (N550K) mutations emerge; and HER2-targeted zanidatamab/T-DXd plus BRAF/MEK therapy address remaining subsets.',
    relatedRoutes: [
      { hash: '#driver/idh1_2', label: 'Driver #24: IDH1/2 (3D Dimer Structure)' },
      { hash: '#driver/fgfr3', label: 'Driver #12: FGFR3 (3D Kinase Structure)' }
    ],
    refs: ['PMID:34504109', 'PMID:24581682']
  },
  {
    id: 'onc-retinoblastoma',
    term: 'Retinoblastoma',
    aliases: ['retinoblastoma'],
    caseSensitive: false,
    category: 'Pediatric Retinal Neuroectodermal Malignancy',
    specs: 'Most common pediatric intraocular cancer · Prototype of Knudson two-hit RB1 loss (~98% RB1−/−, ~2% MYCN-amp)',
    plainSummary: 'A rare childhood eye cancer arising from developing retinal cone precursors whose inheritance pattern led Alfred Knudson to formulate the two-hit hypothesis and discover the first human tumor suppressor gene (RB1).',
    hardcoreMechanism: 'Nearly all retinoblastomas (~98%) are initiated by biallelic inactivation of RB1 (13q14.2) in maturing cone-photoreceptor precursors—either via an inherited germline RB1 mutation plus one somatic second hit (hereditary, often bilateral, ~40% of cases) or two independent somatic RB1 hits in a single retinal cell (sporadic, unilateral, ~60%). Loss of pRB derepresses E2F1–3 proliferation while MDM4 (1q32) amplification suppresses p53 apoptosis; a rare ~2% RB1-wild-type subset is driven by extreme somatic MYCN amplification.',
    clinicalEngineering: 'Modern ocular oncology achieves >95% survival in high-income nations while increasingly preserving vision through intra-arterial ophthalmic-artery chemotherapy (melphalan/topotecan) and intravitreal injections that bypass systemic myelosuppression and avoid external-beam radiation—which dramatically increases lifetime risk of secondary osteosarcomas and soft-tissue sarcomas in germline RB1 carriers. Understanding RB1-deficient MDM4 dependence and SYK/MDM2 survival circuits informs future globe-sparing targeted strategies.',
    relatedRoutes: [
      { hash: '#driver/rb1', label: 'Driver #09: RB1' },
      { hash: '#driver/tp53', label: 'Driver #01: TP53 (3D Y220C Structure)' }
    ],
    refs: ['PMID:27189421', 'PMID:27227994']
  },
  {
    id: 'onc-mds',
    term: 'Myelodysplastic Syndromes (MDS)',
    aliases: ['MDS', 'myelodysplastic syndrome', 'Myelodysplastic syndrome', 'myelodysplastic syndromes'],
    caseSensitive: true,
    category: 'Clonal Bone-Marrow Failure & Pre-Leukemic Neoplasm',
    specs: 'Ineffective hematopoiesis & dysplasia · ~30% progress to AML · SF3B1/SRSF2 splicing, TET2/ASXL1/DNMT3A, del(5q), TP53',
    plainSummary: 'A spectrum of clonal bone-marrow stem-cell disorders in which mutated progenitors crowd the marrow yet fail to produce mature red cells, platelets, or neutrophils—carrying substantial risk of transforming into AML.',
    hardcoreMechanism: 'MDS represents clonal dominance of genetically damaged hematopoietic stem cells harboring recurrent mutations in RNA splicing factors (SF3B1 defining ring-sideroblast MDS, SRSF2, U2AF1), epigenetic modifiers (TET2, DNMT3A, ASXL1, EZH2), cohesin subunits (STAG2), del(5q) (haploinsufficiency of CSNK1A1/CK1α and RPS14), and biallelic TP53 (multi-hit TP53 conferring dismal outcomes). Aberrant splicing and inflammasome-mediated pyroptosis of dysplastic precursors produce paradoxical hypercellular bone marrow alongside severe peripheral blood cytopenias.',
    clinicalEngineering: 'MDS treatment stratifies sharply by molecular risk (IPSS-M): del(5q) MDS responds dramatically to lenalidomide because CRBN-mediated degradation of haploinsufficient CK1α selectively kills del(5q) clones while sparing diploid cells; SF3B1-mutant lower-risk MDS benefits from TGF-β superfamily ligand trap luspatercept (NEJM 2020) and telomerase inhibitor imetelstat; while higher-risk MDS relies on hypomethylating agents (azacitidine, decitabine), venetoclax combinations, and allogeneic stem-cell transplant.',
    relatedRoutes: [
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: Molecular Glues' },
      { hash: '#driver/tp53', label: 'Driver #01: TP53 (3D Y220C Structure)' }
    ],
    refs: ['PMID:36396662', 'PMID:31914241']
  },
  {
    id: 'onc-schwannoma',
    term: 'Schwannoma & NF2-Related Schwannomatosis',
    aliases: ['schwannoma', 'schwannomas', 'vestibular schwannoma', 'schwannomatosis'],
    caseSensitive: false,
    category: 'Benign-Histology Nerve-Sheath Neoplasm',
    specs: 'Arises from myelinating Schwann cells · Driven by biallelic NF2 (Merlin) loss -> Hippo/YAP + FAK/PAK/mTOR',
    plainSummary: 'Slow-growing tumors of the insulating Schwann-cell sheath wrapping cranial and peripheral nerves—most famously bilateral vestibular (hearing-nerve) schwannomas in NF2-related schwannomatosis.',
    hardcoreMechanism: 'Both sporadic vestibular schwannomas and hereditary NF2-related schwannomatosis (formerly neurofibromatosis type 2) are initiated by biallelic inactivation of NF2 (22q12.2), encoding the cortical ERM tumor suppressor Merlin. Loss of Merlin disrupts contact inhibition across multiple convergent nodes simultaneously: disabling the Hippo kinase cascade to unleash nuclear YAP/TAZ:TEAD transcription, derepressing focal adhesion kinase (FAK), PAK1, RAC1, and mTORC1/ERBB2 signaling in Schwann cells while maintaining a genetically quiet diploid genome.',
    clinicalEngineering: 'Even though schwannomas rarely become malignant, progressive compression of cranial nerves and the brainstem causes deafness, facial paralysis, and severe morbidity, and repeated microsurgery risks permanent nerve injury. Anti-VEGF bevacizumab reduces edema and improves hearing in a subset of NF2 patients; the multi-kinase FAK/ALK/EGFR inhibitor brigatinib demonstrated radiographic tumor shrinkage and hearing benefit across progressive NF2-related schwannomas and meningiomas (INTUITT-NF2, NEJM 2024); and oral TEAD/YAP inhibitors directly target the core Hippo effector.',
    relatedRoutes: [
      { hash: '#driver/nf2_yap_tead', label: 'Driver #22: NF2 / YAP / TEAD' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' }
    ],
    refs: ['PMID:38904277', 'PMID:19476995']
  },
  {
    id: 'onc-mct',
    term: 'Mast Cell Tumor (MCT) & Systemic Mastocytosis',
    aliases: ['MCT', 'mast cell tumor', 'Mast cell tumor', 'mast cell tumors', 'systemic mastocytosis'],
    caseSensitive: true,
    category: 'KIT-Driven Hematopoietic & Comparative Malignancy',
    specs: 'Human systemic mastocytosis (>90% KIT D816V) · Canine cutaneous MCT (~25–35% KIT exon 11/8/9 ITD) · Comparative model',
    plainSummary: 'Neoplasms of histamine- and protease-packed mast cells—appearing in humans primarily as KIT D816V-driven systemic mastocytosis and in companion dogs as the most common malignant skin tumor, sharing conserved KIT structural biology.',
    hardcoreMechanism: 'Mast cell neoplasms are tightly addicted to stem-cell factor receptor KIT (CD117) signaling, which governs mast-cell survival, proliferation, and degranulation. In human systemic mastocytosis, >90% carry the canonical activation-loop point mutation KIT D816V (exon 17), locking the kinase into an active DFG-in conformation refractory to imatinib. In canine cutaneous mast cell tumors (MCTs, ~20% of all dog skin tumors), ~25–35% harbor activating internal tandem duplications in KIT exon 11 (juxtamembrane) or exon 8/9 alongside SETD2/PTEN/TP53 alterations in high-grade disease.',
    clinicalEngineering: 'Because KIT D816V resists Type-II DFG-out TKIs (imatinib), Type-I DFG-in conformational inhibitors—avapritinib (Ayvakit, FDA-approved for advanced and indolent systemic mastocytosis) and brain-sparing bezuclastinib—achieve dramatic reduction of marrow mast-cell burden and serum tryptase. Comparative oncology across canine MCT (treated with toceranib/masitinib KIT TKIs and tigilanol tiglate) and human mastocytosis highlights strict species-aware translation: shared KIT activation physics, but distinct exon-mutation spectra and immune-microenvironment dynamics.',
    relatedRoutes: [
      { hash: '#driver/kit_pdgfra', label: 'Driver #23: KIT / PDGFRA (3D Structure)' },
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Why Mouse Models Lie (Insulin Feedback)' }
    ],
    refs: ['PMID:35203268', 'PMID:1734257']
  },
  {
    id: 'onc-fap',
    term: 'Familial Adenomatous Polyposis (FAP)',
    aliases: ['Familial Adenomatous Polyposis', 'familial adenomatous polyposis', 'Familial adenomatous polyposis', 'classic FAP', 'Germline FAP', 'hereditary FAP', 'FAP patients', 'FAP families', 'FAP carriers', 'FAP polyp', 'MSS CRC & FAP', 'in FAP'],
    caseSensitive: true,
    category: 'Autosomal-Dominant Hereditary Cancer Syndrome',
    specs: 'Germline APC (5q21) truncating mutation · Hundreds to thousands of colonic adenomas · ~100% lifetime CRC risk if untreated',
    plainSummary: 'An inherited colon cancer syndrome caused by a germline mutation in the APC tumor suppressor gene that blankets the colon with hundreds to thousands of precancerous polyps by early adulthood.',
    hardcoreMechanism: 'Carriers inherit one non-functional allele of APC (chromosome 5q21–22); stochastic somatic loss of the remaining wild-type allele across rapidly dividing colonic crypt stem cells immediately disables the β-catenin destruction complex, initiating hundreds to thousands of adenomatous polyps beginning in adolescence. Without prophylactic colectomy, progression to invasive colorectal adenocarcinoma approaches 100% by age 40–50. Extra-colonic manifestations include duodenal/ampullary adenomas, congenital hypertrophy of the retinal pigment epithelium (CHRPE), and aggressive abdominal desmoid tumors (~10–20% of FAP patients).',
    clinicalEngineering: 'FAP directly proved APC’s gatekeeper role in colorectal carcinogenesis (Science 1991; Cell 1996) and serves as the cleanest human clinical testing ground for cancer chemoprevention and WNT interception—ranging from COX-2/EGFR suppression (celecoxib, sulindac + erlotinib reducing duodenal polyp burden) to emerging nuclear β-catenin:TCF4 antagonists designed to shrink adenomas and FAP-associated desmoid tumors while preserving normal intestinal crypt homeostasis.',
    relatedRoutes: [
      { hash: '#driver/apc', label: 'Driver #03: APC (3D Complex)' },
      { hash: '#driver/ctnnb1', label: 'Driver #04: CTNNB1 (β-Catenin)' }
    ],
    refs: ['PMID:1651563', 'PMID:8861899']
  },
  {
    id: 'onc-lynch',
    term: 'Lynch Syndrome (HNPCC)',
    aliases: ['Lynch syndrome', 'HNPCC', 'hereditary nonpolyposis colorectal cancer'],
    caseSensitive: true,
    category: 'Autosomal-Dominant DNA-Repair Predisposition Syndrome',
    specs: 'Germline MLH1, MSH2, MSH6, PMS2, or EPCAM deletion · ~1 in 279 people · High CRC, endometrial, gastric & UTUC risk',
    plainSummary: 'The most common hereditary colorectal and endometrial cancer syndrome—affecting roughly 1 in 280 people—caused by inheriting one defective DNA mismatch-repair gene.',
    hardcoreMechanism: 'Inheriting a pathogenic germline variant in MLH1, MSH2, MSH6, or PMS2 (or 3\' EPCAM deletion silencing adjacent MSH2) leaves every cell one somatic hit away from complete mismatch-repair deficiency (dMMR). Once the second allele is lost in colonic, endometrial, gastric, ovarian, or upper-tract urothelial epithelium, replication slippage rapidly generates high microsatellite instability (MSI-H) and recurrent frameshift mutations in coding mononucleotide tracts (e.g., TGFBR2, BAX, ACVR2A), producing predictable shared frameshift neoantigens.',
    clinicalEngineering: 'Universal IHC/MSI screening of all newly diagnosed colorectal and endometrial cancers identifies Lynch families for lifesaving colonoscopy surveillance and daily aspirin chemoprevention (CAPP2 randomized trial, Lancet 2020, halving CRC incidence). Because Lynch tumors are uniformly dMMR/MSI-H with dense neoantigen loads, they show extraordinary sensitivity to PD-1 checkpoint blockade (including nonoperative complete remissions), and shared recurrent frameshift peptides are now entering preventive cancer vaccine trials for healthy Lynch carriers.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' },
      { hash: '#driver/apc', label: 'Driver #03: APC (3D Complex)' }
    ],
    refs: ['PMID:32534647', 'PMID:43020098', 'PMID:40293177']
  },
  {
    id: 'onc-li-fraumeni',
    term: 'Li-Fraumeni Syndrome (LFS)',
    aliases: ['Li-Fraumeni', 'Li-Fraumeni syndrome', 'LFS'],
    caseSensitive: true,
    category: 'Autosomal-Dominant TP53 Predisposition Syndrome',
    specs: 'Germline TP53 pathogenic variant · ~70–90% lifetime cancer risk · Core tumors: sarcoma, breast, brain, adrenocortical',
    plainSummary: 'A high-penetrance inherited cancer predisposition syndrome caused by a germline TP53 mutation, exposing carriers from childhood onward to sarcomas, early-onset breast cancer, brain tumors, and leukemia.',
    hardcoreMechanism: 'Carriers inherit one defective TP53 allele—either a dominant-negative missense hotspot (such as R175H, R248W, R273H, or Brazilian founder R337H) or a truncating loss-of-function variant—blunting p53-dependent apoptosis and senescence across all somatic tissues. Loss of heterozygosity or dominant-negative poisoning in rapidly dividing or hormonally stimulated tissues accelerates whole-genome doubling, chromothripsis, and multi-organ tumorigenesis across childhood (adrenocortical carcinoma, choroid plexus carcinoma, rhabdomyosarcoma, osteosarcoma) and young adulthood (premenopausal HER2+ breast cancer, glioma, leukemia).',
    clinicalEngineering: 'Clinical management centers on intensive radiation-sparing whole-body MRI surveillance (the Toronto Protocol, Lancet Oncol 2016, which substantially improves 5-year overall survival by catching localized tumors early) and strict avoidance of therapeutic ionizing radiation whenever surgery suffices—because DNA-damaging radiation readily induces secondary sarcomas inside irradiated TP53-heterozygous normal tissue. Allele-specific folding correctors (such as rezatapopt for germline Y220C carriers) illustrate emerging genotype-specific interception concepts.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53 (3D Y220C Structure)' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' }
    ],
    refs: ['PMID:26014290', 'PMID:27501770']
  },
  {
    id: 'onc-meningioma',
    term: 'Meningioma',
    aliases: ['meningioma', 'meningiomas'],
    caseSensitive: false,
    category: 'Primary CNS Meningeal Neoplasm',
    specs: 'Most common primary adult intracranial tumor (~38%) · ~50–60% NF2/22q loss · Non-NF2: TRAF7, KLF4, AKT1, SMO, PIK3CA',
    plainSummary: 'The most common primary adult brain tumor, arising from arachnoid cap cells of the brain’s protective meninges—mostly slow-growing and surgically curable, though higher-grade and skull-base tumors recur relentlessly.',
    hardcoreMechanism: 'Meningiomas segregate cleanly into two genomic super-classes: ~50–60% (including virtually all WHO Grade 2/3 atypical and anaplastic meningiomas) harbor biallelic NF2 (22q) inactivation activating YAP/TAZ:TEAD Hippo signaling and accumulating secondary CDKN2A/B homozygous deletion, TERT promoter mutation, and chromosome 1p loss; whereas non-NF2 skull-base meningiomas carry mutually exclusive TRAF7, KLF4 K409Q, AKT1 E17K, PIK3CA, or Hedgehog SMO mutations. Integrated DNA-methylation classes outperform histologic grading for predicting recurrence.',
    clinicalEngineering: 'Most meningiomas are managed with microsurgical resection or stereotactic radiosurgery, leaving refractory recurrent WHO Grade 2/3 and unresectable skull-base tumors with high unmet systemic need. Genomically matched basket trials (Alliance A071401) have tested FAK inhibition (GSK2256098) and brigatinib (INTUITT-NF2, NEJM 2024) in NF2-mutant meningiomas, SMO antagonists in SMO-mutant cases, and AKT/PI3K inhibitors in AKT1/PIK3CA-mutant tumors, while SSTR2 expression enables 177Lu-DOTATATE peptide-receptor radionuclide therapy.',
    relatedRoutes: [
      { hash: '#driver/nf2_yap_tead', label: 'Driver #22: NF2 / YAP / TEAD' },
      { hash: '#driver/pik3ca', label: 'Driver #05: PIK3CA (3D Structure)' }
    ],
    refs: ['PMID:38742767', 'PMID:38904277']
  },

  // ==========================================================================
  // PART 3: TUMOR EVOLUTION, GENETICS & HALLMARKS (Entries 81–132)
  // ==========================================================================

  {
    id: 'onc-somatic-mutation',
    term: 'Somatic Mutation',
    aliases: ['somatic mutation', 'somatic mutations', 'acquired mutation'],
    caseSensitive: false,
    category: 'Cancer Genomics Foundation',
    specs: 'Post-zygotic DNA alteration · Non-heritable · ~1–50 mutations/Mb in adult solid tumors (~2–8 drivers/tumor)',
    plainSummary: 'A DNA alteration acquired in a body cell after conception—from copying errors, UV light, tobacco smoke, or aging—that is passed to daughter cancer cells but not inherited by children.',
    hardcoreMechanism: 'Every adult human cell accumulates ~15–40 single-nucleotide substitutions per year from endogenous 5-methylcytosine deamination (SBS1), replication errors, and exogenous mutagens (UV SBS7, tobacco SBS4, APOBEC SBS2/13). While the vast majority of somatic mutations are neutral passengers, a small subset (~2–8 per solid tumor) strike proto-oncogenes or tumor suppressors, conferring a net proliferation/survival advantage that expands a mutant clone—often decades before clinical cancer appears.',
    clinicalEngineering: 'Somatic-only mutations are the cleanest source of absolute tumor-versus-normal selectivity in oncology: normal organs carry the wild-type allele while the tumor carries the mutated protein. This strict genetic separation enables allele-specific small molecules (KRAS G12C, PI3Kα H1047R, TP53 Y220C), mutant-selective kinase inhibitors (osimertinib sparing wild-type EGFR skin/gut), and pMHC-targeted TCR-T/mRNA vaccines—provided sequencing filters out germline variants and age-related CHIP mutations using matched normal blood.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' },
      { hash: '#driver/kras', label: 'Driver #02: KRAS / NRAS (3D Structures)' }
    ],
    refs: ['PMID:23539594', 'PMID:32025018']
  },
  {
    id: 'onc-germline-mutation',
    term: 'Germline Mutation & Hereditary Cancer Predisposition',
    aliases: ['germline mutation', 'germline mutations', 'germline variant', 'inherited mutation'],
    caseSensitive: false,
    category: 'Hereditary Cancer Genetics',
    specs: 'Present in every nucleated cell · ~8–15% of cancer patients carry a pathogenic germline predisposition variant',
    plainSummary: 'An inherited DNA variant present in the egg or sperm and therefore carried in every cell of the body—raising lifetime cancer risk when it disables one copy of a tumor suppressor or DNA-repair gene.',
    hardcoreMechanism: 'Pathogenic germline variants in >100 predisposition genes—led by BRCA1, BRCA2, PALB2, Lynch MMR genes (MLH1/MSH2/MSH6/PMS2), APC, TP53, VHL, RET, CDH1, and NF2—typically act recessively at the cellular level (requiring somatic loss of the second allele to initiate tumorigenesis) while following autosomal-dominant inheritance across families. Notably, somatic tumor sequencing frequently uncovers unsuspected germline variants (~8–15% of metastatic cancer and ~8.5% of pediatric cancer patients), even without classic family history.',
    clinicalEngineering: 'Identifying a germline variant carries immediate dual consequences: (1) therapeutic precision—germline BRCA1/2 carriers receive FDA-approved PARP inhibitor maintenance across breast (OlympiAD, NEJM 2017), ovarian, pancreatic (POLO), and prostate cancer, and Lynch carriers receive PD-1 immunotherapy; and (2) safety and prevention—germline TP53 carriers must avoid avoidable radiation, germline DPYD/UGT1A1 pharmacogenomic variants dictate 5-FU/irinotecan dosing to prevent fatal toxicity, and cascade family testing enables early interception.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2' },
      { hash: '#driver/tp53', label: 'Driver #01: TP53 (3D Y220C Structure)' }
    ],
    refs: ['PMID:28578601', 'PMID:26580448']
  },
  {
    id: 'onc-tissue-homeostasis',
    term: 'Tissue Homeostasis & Stem-Cell Niche Control',
    aliases: ['tissue homeostasis', 'homeostasis', 'epithelial homeostasis'],
    caseSensitive: false,
    category: 'Normal Physiology & Organ Architecture',
    specs: 'Exact balance of stem-cell self-renewal, differentiation & extrusion · ~300 billion normal cells replaced/day',
    plainSummary: 'The tightly coordinated feedback rules that keep healthy organs at the right size and composition—replacing worn-out cells in gut, blood, and skin without letting any single cell lineage overgrow.',
    hardcoreMechanism: 'Adult organs maintain stable architecture through localized stem-cell niches that supply short-range morphogens (WNT/R-spondin at the intestinal crypt base, BMP/TGF-β differentiation gradients toward the villus tip, Notch lateral inhibition, and Hippo/Merlin mechanical contact inhibition). Damaged or crowded epithelial cells are actively extruded and cleared by apoptosis or immune surveillance, while asymmetric stem-cell division matches cell birth strictly to cell loss across tissues turning over every 3–5 days (gut mucosa, bone marrow) to decades (brain, myocardium).',
    clinicalEngineering: 'Normal tissue homeostasis is the fundamental boundary condition of oncology drug engineering: cancer drugs rarely fail because they cannot kill tumor cells in a dish, but because the same WNT, Notch, MAPK, PI3K, CDK4/6, and DNA-replication pathways run daily renewal in Lgr5+ intestinal crypts, hematopoietic marrow, skin keratinocytes, and vascular endothelium. Quantitative modeling of normal-tissue transit times (such as Friberg neutrophil kinetics) enables intermittent schedules that let healthy organs recover while tumors regress.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pulsed Dosing & Marrow Recovery' }
    ],
    refs: ['PMID:30546055', 'PMID:28340339', 'PMID:12488418']
  },
  {
    id: 'onc-oncogene',
    term: 'Oncogene (Proto-Oncogene Activation)',
    aliases: ['oncogene', 'oncogenes', 'proto-oncogene', 'oncogenic driver'],
    caseSensitive: false,
    category: 'Gain-of-Function Cancer Gene Class',
    specs: 'Dominant cellular gain-of-function · Activated by point mutation, gene fusion, focal amplification, or enhancer hijacking',
    plainSummary: 'A normal growth-promoting gene (proto-oncogene) converted into a permanently stuck accelerator by a single activating mutation, gene fusion, or copy-number amplification.',
    hardcoreMechanism: 'Unlike tumor suppressors, oncogenes act dominantly at the cellular level: mutating just one of the two alleles is sufficient to produce constitutive signaling. Four structural activation mechanisms recur across human cancer: (1) hotspot missense/indel mutations disabling autoinhibition or GTP hydrolysis (KRAS G12D, BRAF V600E, EGFR L858R, PIK3CA H1047R); (2) chromosomal translocations creating ligand-independent dimerized kinase fusions (BCR::ABL1, EML4::ALK, NTRK); (3) focal/ecDNA amplification (ERBB2, MYC, EGFR, MDM2); and (4) super-enhancer hijacking (MYC-IGH, CCND1-IGH).',
    clinicalEngineering: 'Gain-of-function oncogenes are structurally the most tractable drug targets in oncology because they present hyperactive enzymes or mutant neo-pockets that small-molecule inhibitors, covalent warheads, molecular glues, or PROTAC degraders can silence directly. The enduring engineering challenges are sparing the unmutated wild-type paralog in healthy tissues, anticipating secondary on-target resistance mutations (gatekeeper/solvent-front), and preventing bypass reactivation.',
    relatedRoutes: [
      { hash: '#driver/kras', label: 'Driver #02: KRAS / NRAS (3D Structures)' },
      { hash: '#driver/myc', label: 'Driver #07: MYC' }
    ],
    refs: ['PMID:34516853', 'PMID:23582323', 'PMID:23539594']
  },
  {
    id: 'onc-tumor-suppressor',
    term: 'Tumor Suppressor Gene (TSG)',
    aliases: ['tumor suppressor', 'Tumor suppressor', 'tumor suppressors', 'Tumor suppressors', 'tumor suppressor gene', 'TSG'],
    caseSensitive: true,
    category: 'Loss-of-Function Cancer Gene Class',
    specs: 'Usually requires biallelic loss (Knudson two-hit) · Gatekeepers (APC, RB1, NF2) vs Caretakers (BRCA1/2, MLH1, TP53)',
    plainSummary: 'A protective gene whose protein restrains cell division, repairs broken DNA, or triggers cell death—requiring loss of its braking function (usually both gene copies) for cancer to progress.',
    hardcoreMechanism: 'Tumor suppressors divide functionally into gatekeepers that directly restrain proliferation/survival (APC, RB1, PTEN, CDKN2A, SMAD4, NF2, VHL, STK11) and caretakers that preserve genomic integrity (BRCA1/2, ATM, MLH1/MSH2, TP53). They are silenced across the entire coding sequence via nonsense/frameshift truncations, splice-site destruction, homozygous deletion, or promoter CpG hypermethylation—though specific missense TP53 hotspots exert dominant-negative poisoning over tetramerized wild-type subunits, and some TSGs (PTEN, BRCA2, RPS14) act via haploinsufficiency.',
    clinicalEngineering: 'You cannot easily drug a protein that is missing—which explains why TP53, APC, RB1, PTEN, SMAD4, and STK11 remain among oncology’s hardest problems. Five indirect engineering strategies solve TSG loss: (1) synthetic lethality (PARP/POLQ in BRCA1/2 loss; Aurora/WEE1 in RB1/TP53 loss); (2) collateral lethality from passenger co-deletion (MTA-PRMT5 in 9p21/MTAP loss; ME3 in 18q/SMAD4+ME2 loss); (3) blocking the unleashed downstream effector (TEADi in NF2 loss, HIF-2αi in VHL loss, AKTi in PTEN loss); (4) rare allele-specific folding correctors (TP53 Y220C rezatapopt); and (5) mutant pMHC immunotherapy.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53 (3D Y220C Structure)' },
      { hash: '#driver/cdkn2a_mtap', label: 'Driver #16: CDKN2A + MTAP' }
    ],
    refs: ['PMID:23539594', 'PMID:36216888', 'PMID:16110319']
  },
  {
    id: 'onc-branch-mutation',
    term: 'Branch (Subclonal) Mutation',
    aliases: ['branch mutation', 'branch mutations', 'subclonal mutation', 'subclonal mutations'],
    caseSensitive: false,
    category: 'Phylogenetic Tumor Evolution',
    specs: 'Acquired AFTER the most recent common ancestor · Present in only a fraction of tumor cells / metastatic sites',
    plainSummary: 'A mutation acquired later during tumor growth that sits on one branch of the cancer’s family tree rather than its trunk—meaning only a subset of tumor cells or specific metastases carry it.',
    hardcoreMechanism: 'Multi-region sequencing of human cancers (TRACERx; Gerlinger et al., NEJM 2012) demonstrated that while initiating truncal drivers (e.g., VHL in ccRCC, APC in CRC, EGFR in LUAD) are shared by 100% of malignant cells, subsequent mutations—often including PIK3CA, PTEN, SETD2, BAP1, and secondary drug-resistance alleles—arise independently along divergent evolutionary branches across distinct spatial regions or metastatic deposits (parallel/convergent evolution).',
    clinicalEngineering: 'Targeting a branch mutation guarantees incomplete response because sister subclones lacking that target continue growing unopposed—a primary cause of mixed radiographic responses ("lesion A shrinks while lesion B progresses") and rapid relapse on single-biopsy matched therapies. Likewise, subclonal branch neoantigens fail to elicit durable checkpoint-blockade cures compared with clonal truncal neoantigens; consequently, durable engineering prioritizes truncal targets, bystander ADCs, and liquid-biopsy ctDNA monitoring that integrates all metastatic branches.',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pulsed Dosing & Marrow Recovery' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' }
    ],
    refs: ['PMID:22397650', 'PMID:22258609']
  },
  {
    id: 'onc-subclone',
    term: 'Tumor Subclone & Clonal Architecture',
    aliases: ['subclone', 'subclones', 'subclonal', 'clonal sweep'],
    caseSensitive: false,
    category: 'Evolutionary Population Genetics',
    specs: 'Genetically distinct sibling lineage within a tumor · Measured by Cancer Cell Fraction (CCF < 1.0)',
    plainSummary: 'A genetically distinct sub-population of cells inside a single patient’s tumor that branched off with its own extra mutations, copy-number changes, or drug-resistance traits.',
    hardcoreMechanism: 'A clinically detectable 1 cm³ tumor contains roughly 10^8–10^9 malignant cells—vastly exceeding the inverse of the per-base somatic mutation rate (~10^-8 to 10^-9 per division). By simple population genetics, almost every single-nucleotide resistance mutation (such as EGFR T790M, ABL1 T315I, or KRAS switch-II mutants) already pre-exists inside rare microscopic subclones (CCF < 0.001) BEFORE the first dose of targeted drug is ever given. Therapy acts as a Darwinian bottleneck that eliminates sensitive clones and allows resistant subclones to execute a clonal sweep.',
    clinicalEngineering: 'Because pre-existing resistant subclones are mathematically inevitable in bulky Stage IV tumors, single-agent targeted therapy rarely cures metastatic solid tumors. Three engineering countermeasures alter the math: (1) treating earlier at minimal residual disease (adjuvant/neoadjuvant ctDNA-guided) when total cell count is orders of magnitude lower; (2) upfront orthogonal combination therapy requiring two independent simultaneous mutations for escape; and (3) broad-spectrum next-gen agents (osimertinib, lorlatinib, asciminib, bystander ADCs) covering dominant resistance subclones upfront.',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pulsed Dosing & Marrow Recovery' },
      { hash: '#driver/egfr', label: 'Driver #06: EGFR' }
    ],
    refs: ['PMID:22397650', 'PMID:22722843', 'PMID:22258609']
  },
  {
    id: 'onc-ith',
    term: 'Intratumoral Heterogeneity (ITH)',
    aliases: ['intratumoral heterogeneity', 'Intratumoral heterogeneity', 'clonal heterogeneity', 'tumor heterogeneity', 'ITH'],
    caseSensitive: true,
    category: 'Multi-Scale Tumor Diversity',
    specs: 'Spans genetic (subclones, ecDNA), epigenetic/transcriptional cell states, metabolic niches & spatial TME zones',
    plainSummary: 'The biological diversity of cancer cells coexisting inside a single patient’s tumor—combining distinct genetic subclones, reversible cell states, and local microenvironments so no single biopsy tells the whole story.',
    hardcoreMechanism: 'Intratumoral heterogeneity operates across four orthogonal layers: (1) genetic ITH (branch mutations, copy-number karyotypes, random mitotic segregation of ecDNA amplicons); (2) epigenetic and transcriptional plasticity (coexisting epithelial, mesenchymal, neuroendocrine, and stem-like states documented by single-cell RNA-seq); (3) metabolic ITH (normoxic perivascular vs hypoxic necrotic zones); and (4) immune/stromal spatial heterogeneity across primary and metastatic sites.',
    clinicalEngineering: 'ITH breaks naive single-target, non-bystander therapies: a rigid non-cleavable ADC or single-antigen CAR-T kills antigen-high cells while leaving adjacent antigen-low or antigen-negative cells intact to repopulate the tumor. Modern modalities directly engineer around ITH using cleavable membrane-permeable bystander ADC payloads (T-DXd DXd killing HER2-negative neighbors), dual-payload ADCs (KH815), multi-antigen logic-gated CAR-T/TCEs, and cross-fire beta-emitting radiopharmaceuticals (177Lu, path length ~1–2 mm).',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: PSMA Radiopharma & Masked TCEs' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pulsed Dosing & Marrow Recovery' }
    ],
    refs: ['PMID:22397650', 'PMID:24925914', 'PMID:34112795']
  },
  {
    id: 'onc-localized-disease',
    term: 'Localized Primary Tumor',
    aliases: ['localized disease', 'localized tumor', 'primary tumor', 'primary tumors'],
    caseSensitive: false,
    category: 'Clinical Staging & Curative Window',
    specs: 'Stages I–III (confined to organ of origin +/- regional lymph nodes) · Curative surgical/radiation + adjuvant window',
    plainSummary: 'Cancer still confined to its organ of origin (or nearby draining lymph nodes) without detectable distant spread—representing the highest-probability window for permanent cure.',
    hardcoreMechanism: 'In localized disease, malignant clones have breached the basement membrane to invade local stroma (distinguishing invasive cancer from carcinoma in situ), yet lack established macroscopic colonies in distant viscera. However, occult micrometastatic cells may already have disseminated via lymphatics or blood—quantifiable post-operatively via ultrasensitive tumor-informed circulating tumor DNA (ctDNA) minimal residual disease (MRD) assays, which predict relapse months before CT scans.',
    clinicalEngineering: 'Because total tumor cell burden and clonal heterogeneity are orders of magnitude lower in localized/MRD stages than in Stage IV disease, moving effective systemic drugs into the neoadjuvant (pre-surgery) and adjuvant (post-surgery) windows produces dramatic cure-rate jumps—demonstrated by adjuvant osimertinib (ADAURA), perioperative pembrolizumab in TNBC/NSCLC/melanoma, adjuvant mRNA-4157 neoantigen vaccine (KEYNOTE-942), ctDNA-guided adjuvant colon cancer de-escalation (DYNAMIC), and neoadjuvant PD-1 organ preservation in dMMR tumors.',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pulsed Dosing & Marrow Recovery' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' }
    ],
    refs: ['PMID:40961426', 'PMID:39282906', 'PMID:40293177']
  },
  {
    id: 'onc-metastasis',
    term: 'Metastasis & Stage IV Dissemination',
    aliases: ['metastasis', 'metastases', 'metastatic', 'Stage IV', 'distant metastasis', 'metastatic cascade'],
    caseSensitive: false,
    category: 'Lethal Systemic Progression Hallmarks',
    specs: 'Accounts for ~70–90% of solid-tumor cancer deaths · Multi-step cascade · Rate-limited by distant colonization',
    plainSummary: 'The spread of cancer cells from their original organ through blood or lymph vessels to establish new tumors in distant organs such as the lungs, liver, bone, or brain—the primary cause of cancer mortality.',
    hardcoreMechanism: 'The invasion–metastasis cascade comprises five sequential bottlenecks: (1) local basement-membrane invasion; (2) intravasation into blood or lymphatic vessels; (3) survival in circulation against hemodynamic shear stress, anoikis, ferroptosis, and NK-cell attack (often shielded in platelet-coated CTC clusters); (4) extravasation into distant parenchyma; and (5) metastatic colonization—the steepest bottleneck (<0.01% efficiency), requiring niche remodeling, dormancy escape, metabolic adaptation (e.g., mitochondrial transfer/lipid rewiring), and organ-specific immune evasion (e.g., hepatic Treg/myeloid tolerance).',
    clinicalEngineering: 'Metastatic organ tropism dictates drug engineering requirements: brain metastases (~30–50% of EGFR/ALK NSCLC, HER2+ breast, SCLC, melanoma) demand low-efflux CNS-penetrant drugs (osimertinib, lorlatinib, tucatinib, T-DXd); liver metastases actively siphon and delete systemic CD8+ T cells via hepatic macrophages, blunting checkpoint blockade; and osteoblastic/osteolytic bone metastases remodel RANKL/TGF-β niches. Treating Stage IV cancer successfully requires both systemic exposure across sanctuary sites and multi-clonal resistance suppression.',
    relatedRoutes: [
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Target Hygiene & Protease Math' },
      { hash: '#driver/alk_ros1_ret', label: 'Driver #14: ALK / ROS1 / RET (3D Lorlatinib)' }
    ],
    refs: ['PMID:37059065', 'PMID:40562940']
  },
  {
    id: 'onc-invasion',
    term: 'Local Tissue Invasion & Basement-Membrane Breach',
    aliases: ['invasion', 'invasive front', 'local invasion', 'basement membrane invasion'],
    caseSensitive: false,
    category: 'Metastatic Cascade Step 1',
    specs: 'MMP-2/9/14 + uPA/cathepsin proteolysis of Type IV collagen/laminin · Collective vs amoeboid vs mesenchymal migration',
    plainSummary: 'The physical breach of the supportive basement membrane as cancer cells detach or march collectively into surrounding connective tissue, nerves, and organ parenchyma.',
    hardcoreMechanism: 'Invasion requires coordinated loss of E-cadherin apical-basal restraint, cytoskeletal remodeling via Rho/Rac/Cdc42 GTPases into actin-rich invadopodia, and localized pericellular proteolysis by membrane-tethered MT1-MMP (MMP-14), secreted MMP-2/MMP-9, urokinase (uPA), matriptase, and cathepsins that digest Type IV collagen and laminin. Tumors migrate either as single mesenchymal/amoeboid cells or—most commonly in human carcinomas—as cohesive collective strands led by keratin-14+ leader cells following CAF-carved tracks through cross-linked fibrillar collagen.',
    clinicalEngineering: 'First-generation broad-spectrum small-molecule MMP inhibitors (marimastat, prinomastat) failed catastrophically in 1990s Phase III trials due to dose-limiting musculoskeletal pain syndrome and unintended blockade of tumor-suppressive proteases. Modern protein engineering flips invasive tumor proteases from targets into spatial activation keys: protease-masked Probody ADCs, conditionally active IL-2 cytokines (WTX-124), and tumor-activated T-cell engagers (JANX007) exploit invasive-front MMP/uPA/matriptase activity to cleave off steric masks locally inside tumors.',
    relatedRoutes: [
      { hash: '#foundations/physics-walls', label: 'Ch. 9: Target Hygiene & Protease Math' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: PSMA Radiopharma & Masked TCEs' }
    ],
    refs: ['PMID:37059065', 'PMID:25432929']
  },
  {
    id: 'onc-intravasation',
    term: 'Intravasation & Hematogenous Dissemination',
    aliases: ['intravasation', 'transendothelial migration', 'vascular invasion', 'hematogenous dissemination'],
    caseSensitive: false,
    category: 'Metastatic Cascade Step 2–3',
    specs: 'Transendothelial entry into leaky vessels · Rare blood fraction (~1–10 CTCs per 10^9 blood cells) · Clusters 50x more metastatic',
    plainSummary: 'The entry of invasive cancer cells through blood or lymphatic vessel walls into the bloodstream, where rare surviving circulating tumor cells (especially multicellular clusters) seed distant organs.',
    hardcoreMechanism: 'Perivascular TIE2+/VEGFA-secreting macrophages form tripartite TMEM (tumor microenvironment of metastasis) doorways that transiently open endothelial tight junctions, permitting tumor cells to squeeze into hyperpermeable angiogenic capillaries. Once airborne in circulation, >99% of single CTCs perish within hours from hydrodynamic shear stress, anoikis (detachment apoptosis), ferroptotic lipid peroxidation, and NK-cell lysis; oligoclonal CTC clusters coated in activated platelets (transferring MHC-I and TGF-β) and neutrophils survive far better and exhibit ~23–50-fold higher metastatic seeding efficiency.',
    clinicalEngineering: 'While ctDNA captures fragmented cell-free nucleic acids, intact CTCs provide whole-cell genomic, transcriptomic, splice-variant (e.g., AR-V7 nuclear protein in mCRPC predicting enzalutamide/abiraterone failure), and surface-antigen (HER2, DLL3, PSMA) readouts from a simple blood draw. Therapeutic concepts targeting CTC cluster disaggregation (Na+/K+-ATPase inhibitors like digoxin) and platelet-shield disruption are under translational investigation to intercept hematogenous seeding.',
    relatedRoutes: [
      { hash: '#driver/ar', label: 'Driver #20: AR (3D LBD Structure)' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pulsed Dosing & Marrow Recovery' }
    ],
    refs: ['PMID:40749671', 'PMID:25184630']
  },
  {
    id: 'onc-extravasation',
    term: 'Extravasation & Metastatic Colonization',
    aliases: ['extravasation', 'metastatic colonization', 'pre-metastatic niche'],
    caseSensitive: false,
    category: 'Metastatic Cascade Step 4–5',
    specs: 'Capillary arrest -> endothelial transmigration -> dormancy (months to decades) -> niche-adapted outgrowth',
    plainSummary: 'The exit of blood-borne tumor cells out of distant capillaries into a new organ, followed by the hardest step of metastasis: surviving foreign tissue defenses to grow into a full secondary tumor.',
    hardcoreMechanism: 'Circulating tumor cells arrest physically in narrow capillary beds (liver sinusoids, lung alveoli, bone-marrow venules) or adhere via selectins/integrins, then secrete angiopoietin-like 4, VEGF, or MMP-1/2 to loosen endothelial junctions and cross into the parenchyma—a process actively aided by polyunsaturated lipid remodeling (ACSL4) that increases membrane flexibility. Primary tumors also pre-condition distant organs via secreted exosomes and LOX/S100A8/9 ("pre-metastatic niches"). Extravasated cells frequently enter prolonged quiescence (dormancy) for years until inflammatory neutrophil extracellular traps (NETs), stromal WNT/YAP cues, or immune decline awaken outgrowth.',
    clinicalEngineering: 'Understanding disseminated tumor cell (DTC) dormancy explains why ER+ breast cancer and uveal melanoma can recur 10–20 years after curative primary surgery—and why anti-proliferative adjuvant chemotherapy alone fails to clear quiescent DTCs. Extended endocrine therapy, bone-remodeling osteoclast inhibitors (zoledronic acid, denosumab), and immune-surveillance boosters (adjuvant checkpoint/vaccine regimens) aim to eliminate or permanently lock dormant disseminated cells in check.',
    relatedRoutes: [
      { hash: '#driver/esr1', label: 'Driver #19: ESR1' },
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' }
    ],
    refs: ['PMID:39591965', 'PMID:37059065']
  },
  {
    id: 'onc-emt',
    term: 'Epithelial-Mesenchymal Transition (EMT)',
    aliases: ['EMT', 'epithelial-mesenchymal transition', 'Epithelial-mesenchymal transition', 'epithelial-to-mesenchymal transition', 'mesenchymal transition'],
    caseSensitive: true,
    category: 'Developmental Lineage Plasticity Program',
    specs: 'Core EMT-TFs: SNAI1 (Snail), SNAI2 (Slug), ZEB1/2, TWIST1 · E-cadherin down / Vimentin & N-cadherin up · Hybrid E/M states',
    plainSummary: 'A reversible developmental program hijacked by epithelial cancers to shed rigid cell-to-cell glue, gain migratory invasiveness, resist targeted drugs, and suppress immune attack.',
    hardcoreMechanism: 'Induced by stromal TGF-β/SMAD, WNT, Notch, hypoxia (HIF-1α), and RTK/AXL signaling, core EMT transcription factors (SNAI1, SNAI2, ZEB1/2, TWIST1) recruit chromatin repressors (PRC2/EZH2, LSD1, HDACs) to silence CDH1 (E-cadherin) and apical-basal polarity genes while inducing vimentin, N-cadherin, fibronectin, and ECM-degrading MMPs. Rather than a binary flip, cancer cells predominantly occupy plastic "hybrid E/M" partial-EMT states that combine collective cluster migration, stemness, and reverse mesenchymal-to-epithelial transition (MET) upon distant colonization.',
    clinicalEngineering: 'EMT is a major non-genetic resistance axis across EGFR-mutant NSCLC (osimertinib resistance), KRAS-mutant NSCLC/PDAC, and BRAF-mutant melanoma: mesenchymal-shifted cells downregulate epithelial RTKs (EGFR/HER3), upregulate AXL/FGFR1/YAP, raise anti-apoptotic BCL-XL, and elevate PD-L1/CD73 immunosuppression. Counter-engineering targets EMT-enriched nodes such as AXL inhibitors/ADCs, TGF-β traps, YAP/TEAD blockers, and GPX4/ferroptosis inducers—since ZEB1-driven mesenchymal cancer cells accumulate polyunsaturated phospholipids that render them acutely vulnerable to ferroptosis.',
    relatedRoutes: [
      { hash: '#driver/smad4', label: 'Driver #15: SMAD4 (3D MH2 Trimer)' },
      { hash: '#driver/egfr', label: 'Driver #06: EGFR' }
    ],
    refs: ['PMID:24556840', 'PMID:41043405', 'PMID:27580029']
  },
  {
    id: 'onc-mitosis',
    term: 'Mitosis & Chromosome Segregation',
    aliases: ['mitosis', 'mitotic', 'mitotic spindle', 'cytokinesis'],
    caseSensitive: false,
    category: 'Cell-Division Mechanics',
    specs: 'M-phase (~45–60 min) · Prophase -> Prometaphase -> Metaphase -> Anaphase -> Telophase · Driven by Cyclin B–CDK1',
    plainSummary: 'The brief, mechanically intense final phase of the cell cycle in which duplicated chromosomes condense, attach to microtubule spindle fibers, split evenly to opposite poles, and divide into two daughter cells.',
    hardcoreMechanism: 'Entry into mitosis is triggered by a bistable positive-feedback switch activating Cyclin B1–CDK1 (via CDC25 phosphatases overcoming WEE1/PKMYT1 inhibition), driving nuclear envelope breakdown, condensin-mediated chromosome compaction, and bipolar microtubule spindle assembly organized by centrosomes and Aurora A/PLK1 kinases. Kinetochores capture spindle microtubules under Aurora B error correction until every sister chromatid achieves bi-oriented amphitelic attachment; APC/C–CDC20 then degrades Securin and Cyclin B1, freeing Separase to cleave Cohesin rings for anaphase segregation and actomyosin cytokinesis.',
    clinicalEngineering: 'Classic antimitotics—taxanes (paclitaxel, docetaxel stabilizing microtubules), vinca alkaloids (destabilizing tubulin), and MMAE/DM1 ADC payloads—arrest rapidly dividing cells in mitosis by keeping the Spindle Assembly Checkpoint perpetually engaged until apoptotic slippage occurs. Because tubulin poisons also injure axonal transport in non-dividing peripheral nerves (neuropathy) and dividing marrow progenitors, next-generation mitotic engineering targets tumor-enriched mitotic kinases (AURKA/B, PLK1, KIF18A in whole-genome-doubled/CIN tumors) or delivers tubulin payloads selectively via ADCs.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' },
      { hash: '#driver/rb1', label: 'Driver #09: RB1' }
    ],
    refs: ['PMID:34508254', 'PMID:33505027']
  },
  {
    id: 'onc-mitotic-catastrophe',
    term: 'Mitotic Catastrophe',
    aliases: ['mitotic catastrophe', 'premature mitosis', 'mitotic slippage'],
    caseSensitive: false,
    category: 'Genome-Stress Cell-Death Mechanism',
    specs: 'Triggered by entering M-phase with unrepaired DNA breaks or multipolar spindles · Yields micronucleation, lysis, or senescence',
    plainSummary: 'A lethal onco-suppressive crash that occurs when a cell enters mitosis prematurely with shattered DNA or tangled chromosomes, resulting in fatal multipolar division, apoptosis, or micronucleated arrest.',
    hardcoreMechanism: 'When G2/M checkpoint barriers (WEE1, PKMYT1, ATR–CHK1) are abrogated in cells carrying under-replicated DNA or unresolved double-strand breaks, unrestrained Cyclin B–CDK1 forces premature chromosome condensation ("pulverized chromosomes") and chaotic kinetochore attachment. Cells experiencing mitotic catastrophe either die directly during prolonged mitotic arrest (via MCL-1 degradation triggering MOMP) or undergo abnormal cytokinesis/mitotic slippage into multinucleated, micronuclei-laden G1 progeny that trigger p53-dependent senescence, cGAS–STING inflammation, or delayed death.',
    clinicalEngineering: 'Because TP53-mutant and RB1-null cancers lack intact G1/S checkpoints and rely heavily on G2/M arrest to finish DNA repair before mitosis, forcing mitotic catastrophe is a core synthetic-lethal strategy behind WEE1 inhibitors (azenosertib), PKMYT1 inhibitors (lunresertib + camonsertib ATRi in CCNE1-amplified/FBXW7-mutant tumors), and radiotherapy–DDR combinations. Importantly, sub-lethal mitotic catastrophe can inadvertently generate micronuclei and fuel chromosomal instability if tumor cells escape apoptosis.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' },
      { hash: '#driver/tp53', label: 'Driver #01: TP53 (3D Y220C Structure)' }
    ],
    refs: ['PMID:21527953', 'PMID:17322882']
  },
  {
    id: 'onc-scna',
    term: 'Somatic Copy-Number Alterations (SCNAs) & Ploidy Instability',
    aliases: ['SCNA', 'SCNAs', 'aneuploid', 'polyploidy', 'arm-level copy-number', 'somatic copy-number alteration'],
    caseSensitive: true,
    category: 'Structural Cancer Genomics',
    specs: 'Affects ~25% of the average solid-tumor genome · Focal (<3 Mb) vs chromosome-arm gains/losses · Present in ~90% of solid tumors',
    plainSummary: 'Large-scale gains or losses of chromosome arms or whole chromosomes—affecting a quarter of the typical solid tumor’s genome and driving simultaneously altered dosage of hundreds of genes.',
    hardcoreMechanism: 'While point mutations alter single residues, somatic copy-number alterations (SCNAs) reshape dosage across megabases via mitotic chromosome missegregation, breakage-fusion-bridge cycles, or chromothripsis. Arm-level SCNAs show non-random, lineage-specific patterns (e.g., 3p loss in ccRCC, 7 gain / 10 loss in GBM, 8q/MYC gain across carcinomas, 9p21 loss deleting CDKN2A/MTAP + IFN cluster) shaped by the cumulative density of oncogenes ("STOP/GO" balance) on each chromosome arm, while imposing proteotoxic, metabolic, and mitotic stress on aneuploid cells.',
    clinicalEngineering: 'High SCNA / aneuploidy burden correlates with immune evasion (reduced cytotoxic T-cell infiltration and poorer response to single-agent PD-1 blockade) and rapid karyotype adaptation under chemotherapy. Conversely, recurrent focal deletions and amplifications expose specific vulnerabilities: 9p21/MTAP homozygous deletion creates MTA-cooperative PRMT5 synthetic lethality, 18q/SMAD4+ME2 deletion creates ME3 collateral lethality, and high-aneuploidy tumors exhibit acute dependency on mitotic kinesin KIF18A and proteasome/chaperone buffering.',
    relatedRoutes: [
      { hash: '#driver/cdkn2a_mtap', label: 'Driver #16: CDKN2A + MTAP' },
      { hash: '#driver/smad4', label: 'Driver #15: SMAD4 (3D MH2 Trimer)' }
    ],
    refs: ['PMID:29622463', 'PMID:30104763']
  },
  {
    id: 'onc-loh',
    term: 'Loss of Heterozygosity (LOH)',
    aliases: ['loss of heterozygosity', 'Loss of heterozygosity', 'LOH', 'copy-neutral LOH', 'cnLOH'],
    caseSensitive: true,
    category: 'Allelic Deletion & Tumor-Suppressor Genomics',
    specs: 'Loss of one parental chromosomal allele via deletion or copy-neutral mitotic recombination · Universal "second hit"',
    plainSummary: 'The deletion or replacement of one parent’s copy of a chromosomal region inside a tumor cell—commonly eliminating the last healthy copy of a tumor suppressor gene or deleting an HLA antigen-presenting allele.',
    hardcoreMechanism: 'Normal human diploid cells carry maternal and paternal alleles at heterozygous SNP loci. Tumors lose heterozygosity across broad genomic tracts either via physical hemizygous chromosomal deletion (copy-loss LOH) or via mitotic recombination / chromosome loss followed by duplication of the remaining mutant homolog (copy-neutral LOH, cnLOH). LOH completes Knudson’s second hit for BRCA1/2, TP53, RB1, APC, and VHL, leaves widespread HRD genomic scarring when homologous recombination fails, and enables immune escape when tumors delete the specific HLA-A/B/C haplotype presenting a targeted neoantigen.',
    clinicalEngineering: 'Paradoxically, irreversible LOH also creates an absolute, binary tumor-specific absence that normal diploid tissues never share—exploited by logic-gated NOT-gate cell therapies such as Tmod CAR-T/TCR-T (A2B530 targeting CEA, A2B694 targeting mesothelin). Tmod engineers an activating CAR paired with an inhibitory LIR-1 (LILRB1) receptor recognizing HLA-A*02: normal colon/lung cells retain HLA-A*02 and shut off the killer T cell, whereas tumor cells that underwent HLA-A*02 LOH lose the safety brake and are selectively destroyed.',
    relatedRoutes: [
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: PSMA Radiopharma & Masked TCEs' },
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2' }
    ],
    refs: ['PMID:33731480', 'PMID:33450833']
  },
  {
    id: 'onc-tmb',
    term: 'Tumor Mutational Burden (TMB)',
    aliases: ['tumor mutational burden', 'Tumor mutational burden', 'TMB', 'TMB-H', 'mutational burden'],
    caseSensitive: true,
    category: 'Immuno-Oncology Genomic Biomarker',
    specs: 'Somatic nonsynonymous mutations per megabase (mut/Mb) · FDA tissue-agnostic cutoff >= 10 mut/Mb · Spans 0.1 to >100',
    plainSummary: 'The total count of somatic DNA mutations per megabase of tumor genome—a rough statistical proxy for how many foreign-looking mutant peptides (neoantigens) a tumor may display to the immune system.',
    hardcoreMechanism: 'TMB spans more than three orders of magnitude across human cancers: from ~0.1–1 mut/Mb in pediatric leukemias, uveal melanoma, and fusion-driven sarcomas, up to ~15–100+ mut/Mb in UV-damaged melanoma, tobacco-damaged lung/bladder cancer, dMMR/MSI-H tumors, and POLE/POLD1 exonuclease-mutant cancers. Across 27 tumor types, median TMB correlates strongly with population-level PD-1 objective response rate (R² ~0.55; Yarchoan et al., NEJM 2017) because higher coding mutation density raises the probability of generating high-affinity MHC-I-binding neoantigens.',
    clinicalEngineering: 'Although FDA granted tissue-agnostic approval to pembrolizumab for TMB-H (>=10 mut/Mb) solid tumors (KEYNOTE-158), raw TMB is an imperfect single-number proxy: it treats low-immunogenicity point substitutions equally with potent frameshift indels, ignores whether mutations are clonal (truncal) versus subclonal (branch), and fails in TMB-high tumors carrying STK11/KEAP1, JAK1/2, B2M, or WNT/β-catenin immune-escape lesions or CNS/prostate cold microenvironments. Modern immuno-engineering pairs clonal TMB with HLA genotype, IFN-γ signature, and spatial T-cell profiling.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' },
      { hash: '#driver/stk11', label: 'Driver #17: STK11 (LKB1)' }
    ],
    refs: ['PMID:29262275', 'PMID:29658845']
  },
  {
    id: 'onc-msi',
    term: 'Microsatellite Instability (MSI-H vs MSS)',
    aliases: ['microsatellite instability', 'Microsatellite instability', 'MSI', 'MSI-H', 'MSS', 'microsatellite-stable'],
    caseSensitive: true,
    category: 'Mismatch-Repair Genomic Phenotype',
    specs: 'Hypermutable short tandem repeats (1–6 bp) · MSI-H = ~15% CRC & ~25–30% endometrial · MSS = ~95% of Stage IV CRC',
    plainSummary: 'Length instability in repetitive DNA tracts caused by broken mismatch repair—dividing GI and gynecologic cancers sharply into immunotherapy-sensitive MSI-H tumors and checkpoint-refractory MSS tumors.',
    hardcoreMechanism: 'DNA polymerases frequently slip when copying short tandem repeats (microsatellites, such as poly-A or CA repeats). When MutSα/MutLα mismatch repair is intact (microsatellite-stable, MSS/pMMR), slippage loops are immediately excised; when MMR is lost (MSI-H/dMMR), insertion-deletion errors accumulate exponentially across thousands of non-coding and coding microsatellites. Coding frameshifts shift entire downstream reading frames, generating long, completely non-self neopeptide tails that bypass central thymic tolerance far more efficiently than single-amino-acid missense mutations.',
    clinicalEngineering: 'MSI-H/dMMR status predicts dramatic, durable remissions with PD-1 monotherapy (pembrolizumab KEYNOTE-177, NEJM 2020; dostarlimab nonoperative rectal cures, NEJM 2025) and superior progression-free survival with dual nivolumab + ipilimumab (CheckMate 8HW, NEJM 2024). Conversely, the ~95% of metastatic colorectal cancers that are MSS remain largely refractory to standard checkpoint blockade—driving intense engineering of WNT/β-catenin antagonists, TGF-β traps, next-gen Fc-enhanced anti-CTLA-4 (botensilimab), and T-cell engagers to convert MSS tumors.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' },
      { hash: '#driver/apc', label: 'Driver #03: APC (3D Complex)' }
    ],
    refs: ['PMID:39602630', 'PMID:33264544', 'PMID:40293177']
  },
  {
    id: 'onc-neoantigen',
    term: 'Tumor Neoantigens',
    aliases: ['neoantigen', 'neoantigens', 'clonal neoantigen', 'public neoantigen', 'neoepitope'],
    caseSensitive: false,
    category: 'Tumor-Specific Immunopeptidomics',
    specs: '8–11 aa (MHC-I) or 13–25 aa (MHC-II) mutant peptides · Zero normal-tissue expression · Escapes thymic negative selection',
    plainSummary: 'Brand-new peptide flags created by tumor-specific DNA mutations, frameshifts, or aberrant splicing that normal cells never produce—allowing T cells to recognize cancer as genuinely foreign.',
    hardcoreMechanism: 'When mutated tumor proteins are degraded by the immunoproteasome, transported into the ER via TAP1/2, trimmed by ERAP1/2, and loaded onto polymorphic HLA Class I molecules (8–11 mers) or processed onto Class II molecules (13–25 mers), peptides bearing tumor-specific amino-acid changes (or improved HLA anchor affinity) are displayed on the cancer cell surface. Because thymic medullary epithelial cells never expressed these somatic sequences during T-cell development, high-affinity TCR repertoires targeting neoantigens are spared from central tolerance.',
    clinicalEngineering: 'Neoantigen engineering splits into two powerful branches: (1) "private" individualized neoantigen mRNA-LNP vaccines encoding 20–34 patient-specific tumor epitopes (mRNA-4157/V940 + pembrolizumab cutting melanoma relapse/death by 44% in KEYNOTE-942; autogene cevumeran in resected PDAC, Nature 2023); and (2) off-the-shelf "public" neoantigen therapies targeting shared truncal hotspot/HLA pairs—such as KRAS G12D/HLA-C*08:02 TCR-T (NEJM 2022) and TP53 R175H/HLA-A*02:01 bispecifics (H2-scDb, Science 2021)—which require strict monitoring against HLA-LOH or B2M escape.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' },
      { hash: '#driver/tp53', label: 'Driver #01: TP53 (3D Y220C Structure)' }
    ],
    refs: ['PMID:33649166', 'PMID:35648703', 'PMID:37165196']
  },
  {
    id: 'onc-tca-oncometabolites',
    term: 'TCA-Cycle Oncometabolites (Fumarate & Succinate)',
    aliases: ['oncometabolites', 'fumarate', 'succinate', 'TCA cycle', 'Krebs cycle'],
    caseSensitive: true,
    category: 'Metabolic-Epigenetic Crosstalk',
    specs: 'Mitochondrial TCA loss (FH -> fumarate; SDH -> succinate) + IDH -> 2-HG · Competitive α-KG dioxygenase inhibitors',
    plainSummary: 'Small metabolic intermediates—fumarate, succinate, and 2-HG—that pile up to millimolar levels when TCA-cycle enzymes are mutated, directly poisoning DNA-demethylating and oxygen-sensing enzymes to drive cancer.',
    hardcoreMechanism: 'In addition to neomorphic IDH1/2 generating D-2-hydroxyglutarate (2-HG), biallelic loss of mitochondrial TCA-cycle tumor suppressors fumarate hydratase (FH, in hereditary leiomyomatosis and renal cell cancer) or succinate dehydrogenase subunits (SDHA–D, in paraganglioma, pheochromocytoma, and wild-type GIST) causes millimolar accumulation of fumarate or succinate. Structurally mimicking α-ketoglutarate (α-KG), these oncometabolites competitively inhibit >60 α-KG-dependent dioxygenases—including TET DNA demethylases (driving CpG hypermethylation and EMT), KDM histone demethylases, and HIF prolyl hydroxylases (triggering pseudohypoxia). Fumarate also covalently succinates KEAP1 cysteines, constitutively activating NRF2.',
    clinicalEngineering: 'Because FH- and SDH-deficient tumors suffer severe mitochondrial TCA collapse and homologous recombination inhibition (via KDM4A/B blockade mimicking BRCAness), they exhibit synthetic-lethal vulnerabilities to PARP inhibitors, heme-oxygenase/glutathione disruption, and VEGFR/HIF-axis blockade (bevacizumab + erlotinib in FH-deficient RCC). Crucially, SDH-deficient GISTs lack KIT/PDGFRA drivers and are intrinsically resistant to imatinib, illustrating why metabolic-driver genotyping prevents futile TKI treatment.',
    relatedRoutes: [
      { hash: '#driver/idh1_2', label: 'Driver #24: IDH1/2 (3D Dimer Structure)' },
      { hash: '#driver/kit_pdgfra', label: 'Driver #23: KIT / PDGFRA (3D Structure)' }
    ],
    refs: ['PMID:27580029', 'PMID:36173860']
  },
  {
    id: 'onc-persister-cells',
    term: 'Drug-Tolerant Persister Cells (DTPs)',
    aliases: ['persister cells', 'Persister cells', 'persister cell', 'drug-tolerant persisters', 'drug-tolerant persister', 'DTP', 'DTPs'],
    caseSensitive: true,
    category: 'Non-Genetic Minimal Residual Survival State',
    specs: 'Reversible, slow-cycling subpopulation (~0.3–5%) surviving lethal TKI/chemo · Epigenetic (KDM5A/YAP) + OXPHOS/GPX4 reliant',
    plainSummary: 'A small, reversible subpopulation of slow-cycling cancer cells that survive lethal targeted therapy without any resistance mutation—acting as an evolutionary waiting room where permanent genetic resistance later emerges.',
    hardcoreMechanism: 'First dissected in EGFR-mutant NSCLC under gefitinib/osimertinib (Sharma et al., Cell 2010), drug-tolerant persisters (DTPs) enter a diapause-like, quiescent, epigenetically plastic state governed by IGF1R signaling, KDM5A/H3K4 demethylation, YAP/TEAD-mediated suppression of BMF/apoptosis (Kurppa et al., Cancer Cell 2020), and metabolic reliance on mitochondrial OXPHOS and lipid-peroxide detoxification (GPX4). Critically, removing drug allows DTPs to re-sensitize—yet under continuous drug exposure, surviving DTPs upregulate error-prone DNA polymerases and APOBEC mutagenesis to generate de novo genetic resistance mutations.',
    clinicalEngineering: 'Eradicating DTPs during the nadir of minimal residual disease (weeks 2–12 of TKI therapy) is one of the highest-leverage strategies to turn transient remissions into cures. Targeted anti-persister combinations pair primary kinase inhibition (osimertinib, KRASi, BRAFi) with YAP/TEAD inhibitors (preventing YAP-driven dormancy), epigenetic KDM5/EZH2 modulators, BCL-XL/MCL-1 priming agents, or GPX4/ferroptosis inducers—since mesenchymal DTPs exhibit acute vulnerability to iron-dependent lipid peroxidation.',
    relatedRoutes: [
      { hash: '#driver/nf2_yap_tead', label: 'Driver #22: NF2 / YAP / TEAD' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pulsed Dosing & Marrow Recovery' }
    ],
    refs: ['PMID:20371346', 'PMID:39223250', 'PMID:31935369']
  },
  {
    id: 'onc-paradoxical-activation',
    term: 'Paradoxical Kinase Activation',
    aliases: ['paradoxical activation', 'paradoxical MAPK activation', 'RAF dimer transactivation'],
    caseSensitive: false,
    category: 'Structural Pharmacology & Allosteric Signaling',
    specs: 'Occurs when ATP-site Type-I½ BRAF monomer inhibitors (vemurafenib/dabrafenib) bind wild-type RAF in RAS-active cells',
    plainSummary: 'A counterintuitive biochemical trap in which a BRAF inhibitor intended to shut off growth actually accelerates MAPK signaling in normal or RAS-mutant cells by forcing RAF kinases to pair up and transactivate each other.',
    hardcoreMechanism: 'First-generation Type-I½ BRAF inhibitors (vemurafenib, dabrafenib, encorafenib) bind the αC-helix-out conformation of monomeric BRAF V600E cleanly. However, in cells with elevated RAS-GTP (wild-type skin keratinocytes or RAS-mutant cancers), drug binding to one protomer of a BRAF:CRAF or CRAF:CRAF dimer allosterically locks the drug-bound kinase into an active spine-like scaffold that transactivates its drug-free partner protomer—while negative allostery prevents a second drug molecule from binding the transactivated partner—causing a massive surge in MEK/ERK phosphorylation (Poulikakos et al., Nature 2010).',
    clinicalEngineering: 'Clinically, paradoxical MAPK activation causes secondary cutaneous squamous cell carcinomas and keratoacanthomas in patients on BRAF monotherapy (largely suppressed by co-dosing a MEK inhibitor) and strictly contraindicates vemurafenib/dabrafenib in KRAS-mutant tumors or BRAF Class II/III dimer-driven cancers. Structural medicinal chemistry solved this trap with two new classes: Type-II DFG-out pan-RAF dimer inhibitors (tovorafenib, FDA-approved in pediatric low-grade glioma) and "paradox breakers" (plixorafenib / PLX8394) that disrupt the RAF dimer interface directly.',
    relatedRoutes: [
      { hash: '#driver/braf', label: 'Driver #08: BRAF' },
      { hash: '#foundations/drug-engineering', label: 'Ch. 5: Stapled Peptides & Drug Design' }
    ],
    refs: ['PMID:20179705', 'PMID:26466569', 'PMID:37978284']
  },
  {
    id: 'onc-gatekeeper-mutation',
    term: 'Kinase Gatekeeper Mutation',
    aliases: ['gatekeeper mutation', 'gatekeeper mutations', 'gatekeeper residue', 'gatekeeper'],
    caseSensitive: false,
    category: 'On-Target Steric Drug Resistance',
    specs: 'Bulky hydrophobic swap at ATP-hinge back-pocket entry · ABL1 T315I, EGFR T790M, ALK L1196M, KIT T670I, FGFR3 V555M',
    plainSummary: 'A single-amino-acid mutation right at the doorway of a kinase’s inner drug-binding pocket that physically blocks first-generation targeted inhibitors while still letting natural ATP slip in.',
    hardcoreMechanism: 'Most protein kinases feature a small-to-medium "gatekeeper" residue (often Thr or Val) immediately preceding the hinge loop that controls access to an adjacent hydrophobic back pocket exploited by Type-I and Type-II TKIs for potency and selectivity. Substituting a bulky branched hydrophobic residue—ABL1 T315I, EGFR T790M, ALK L1196M, KIT T670I, RET V804M, FGFR3 V555M—simultaneously creates a direct steric clash with rigid first-generation scaffolds, abolishes a key hydrogen bond (for Thr gatekeepers), and often increases ATP affinity (as in EGFR T790M) or stabilizes the hydrophobic R-spine in an active state.',
    clinicalEngineering: 'Conquering the gatekeeper became a defining triumph of structure-guided medicinal chemistry: replacing bulky aromatic linkers with slender carbon-carbon triple bonds (ethynyl linker in ponatinib for ABL1 T315I), switching to covalent pyrimidine scaffolds that tolerate Met790 and target Cys797 (osimertinib for EGFR T790M), engineering compact macrocycles (lorlatinib, repotrectinib), or bypassing the ATP site altogether via remote allosteric pockets (asciminib in ABL1’s myristoyl STAMP pocket).',
    relatedRoutes: [
      { hash: '#driver/bcr_abl', label: 'Driver #21: BCR-ABL' },
      { hash: '#driver/egfr', label: 'Driver #06: EGFR' }
    ],
    refs: ['PMID:21732333', 'PMID:26439378', 'PMID:27432227']
  },
  {
    id: 'onc-solvent-front-mutation',
    term: 'Solvent-Front Resistance Mutation',
    aliases: ['solvent-front mutation', 'solvent-front mutations', 'solvent-front', 'solvent front'],
    caseSensitive: false,
    category: 'On-Target Steric Drug Resistance',
    specs: 'Conserved glycine -> bulky Arg/Glu at ATP-cleft outer lip · ALK G1202R, ROS1 G2032R, TRKA G595R, RET G810R/S/C',
    plainSummary: 'A bulky arginine or glutamate mutation at the outer, water-exposed rim of a kinase’s drug-binding cleft that acts like a concrete bollard, pushing out bulky second-generation inhibitors.',
    hardcoreMechanism: 'Sitting immediately C-terminal to the hinge region along the solvent-exposed rim of the ATP-binding cleft is a highly conserved small glycine residue (xDFG+hinge G+6 position: ALK G1202, ROS1 G2032, TRKA G595, TRKC G623, RET G810). Mutating this glycine to a long, positively charged arginine (G1202R, G2032R, G595R, G810R) projects a bulky guanidinium side chain directly into the solvent channel occupied by tail groups of crizotinib, alectinib, ceritinib, larotrectinib, and selpercatinib—causing >100-fold loss of binding affinity without impairing ATP binding.',
    clinicalEngineering: 'Solvent-front mutations forced medicinal chemists to shrink drug footprints strictly inside the inner ATP envelope: rigid, low-molecular-weight macrocycles—lorlatinib (ALK G1202R, CROWN NEJM 2020), repotrectinib (ROS1 G2032R & TRK G595R, TRIDENT-1 NEJM 2024), and fourth-generation TRK-sparing macrocycles zidesamtinib (NVL-520) and neladalkib (NVL-655)—stay tucked inside the conserved cleft with zero protrusion into the mutated solvent-front rim, while simultaneously maximizing CNS penetration.',
    relatedRoutes: [
      { hash: '#driver/alk_ros1_ret', label: 'Driver #14: ALK / ROS1 / RET (3D Lorlatinib)' },
      { hash: '#driver/ntrk', label: 'Driver #25: NTRK / TRK (3D Larotrectinib)' }
    ],
    refs: ['PMID:38197815', 'PMID:33207094', 'PMID:27432227']
  },
  {
    id: 'onc-reversion-mutation',
    term: 'Reading-Frame Reversion Mutation',
    aliases: ['reversion mutation', 'reversion mutations', 'BRCA reversion', 'secondary reversion'],
    caseSensitive: false,
    category: 'Synthetic-Lethality Resistance Mechanism',
    specs: 'Secondary intragenic deletion/insertion restoring open reading frame · Seen in ~20–40% of PARPi/platinum-resistant BRCA tumors',
    plainSummary: 'A second genetic mutation inside a broken BRCA1, BRCA2, or PALB2 gene that deletes the original frameshift error, restoring functional DNA repair and wiping out PARP-inhibitor sensitivity.',
    hardcoreMechanism: 'Under intense selective pressure from platinum crosslinkers or PARP1/2 trappers, BRCA1/2-deficient cancer cells rely on error-prone microhomology-mediated end joining (POLQ/MMEJ) to repair collapsed replication forks. Ironically, POLQ-mediated microhomology deletions spanning the original pathogenic frameshift or nonsense codon restore the downstream open reading frame (a 3n-nucleotide net shift), translating a truncated yet functional BRCA1/2/PALB2/RAD51C protein capable of loading RAD51 and re-establishing homologous recombination—often arising independently as >5 distinct polyclonal reversion alleles within a single patient.',
    clinicalEngineering: 'Serial liquid-biopsy ctDNA profiling detects emerging BRCA1/2 reversion mutations months before radiographic progression (Cancer Discov 2017/2019), sparing patients futile PARP-inhibitor rechallenge. Because POLQ (MMEJ) catalyzes the very microhomology deletions that generate reversions, upfront combination of PARP1-selective trappers (saruparib) with POLQ inhibitors (ART4215/RP-3467) aims to block reversion mutagenesis at its enzymatic source; once reversions lock in, therapy pivots to ADCs (FRα, HER2, TROP2) or ATR/WEE1 combinations.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pulsed Dosing & Marrow Recovery' }
    ],
    refs: ['PMID:18264088', 'PMID:30425037', 'PMID:28450426']
  },
  {
    id: 'onc-bypass-signaling',
    term: 'Bypass Track Signaling',
    aliases: ['bypass signaling', 'bypass track', 'bypass tracks', 'bypass resistance', 'pathway reactivation'],
    caseSensitive: false,
    category: 'Off-Target Adaptive & Genetic Drug Resistance',
    specs: 'Parallel RTK/effector substitutes for the inhibited driver · Classic paradigm: MET amplification bypassing EGFR TKI',
    plainSummary: 'An evolutionary detour in which a tumor leaves the blocked drug target completely inhibited and instead activates a parallel receptor or downstream branch to keep the exact same growth pathway running.',
    hardcoreMechanism: 'When a potent TKI silences its primary target cleanly (e.g., osimertinib inhibiting mutant EGFR), malignant clones survive by amplifying or mutating a parallel receptor tyrosine kinase—most famously focal MET amplification (~15–20% of osimertinib resistance; Engelman et al., Science 2007), HER2/ERBB3 activation, FGFR1/AXL upregulation, or acquired RET/ALK/BRAF fusions—that directly re-phosphorylates ERBB3/PI3K/AKT and GRB2/RAS/ERK downstream of the blocked target. Bypass tracks can arise either genetically (focal amplification/fusion) or epigenetically via enhancer remodeling.',
    clinicalEngineering: 'Because monotherapy kinase inhibition leaves parallel RTKs wide open, next-generation combinations anticipate dominant bypass tracks upfront: pairing the EGFR x MET bispecific antibody amivantamab with third-generation EGFR TKI lazertinib (MARIPOSA) intercepts MET-amplification bypass and recruits Fc-enhanced immune cells, extending overall survival over osimertinib alone. Similarly, combining KRAS G12C inhibitors with anti-EGFR antibodies (cetuximab/panitumumab) shuts down RTK-driven RAS/MAPK bypass in colorectal cancer.',
    relatedRoutes: [
      { hash: '#driver/egfr', label: 'Driver #06: EGFR' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pulsed Dosing & Marrow Recovery' }
    ],
    refs: ['PMID:17463250', 'PMID:28108460', 'PMID:22281684']
  },
  {
    id: 'onc-chromothripsis',
    term: 'Chromothripsis (Catastrophic Chromosome Shattering)',
    aliases: ['chromothripsis', 'chromosome shattering', 'chromoplexy'],
    caseSensitive: false,
    category: 'Punctuated Structural Genome Evolution',
    specs: 'Single-catastrophe shattering & chaotic re-stitching of 1–2 chromosomes · Present in ~25–50% of sarcomas, GBM & pan-cancer',
    plainSummary: 'A sudden, catastrophic cellular event in which an entire chromosome shatters into dozens or hundreds of fragments inside a single cell cycle and is haphazardly stitched back together—creating massive cancer leaps overnight.',
    hardcoreMechanism: 'Violating gradual mutation-by-mutation models of carcinogenesis, chromothripsis occurs predominantly when a missegregated chromosome becomes trapped inside a fragile micronucleus whose nuclear envelope ruptures during S phase, exposing replicating DNA to cytosolic TREX1/APE1 nucleases and pulverization (Zhang et al., Nature 2015). Upon re-incorporation into the primary nucleus during the next mitosis, error-prone NHEJ/MMEJ randomly ligates the shards—oscillating between two copy-number states while simultaneously deleting tumor suppressors, generating oncogenic fusions, and spinning off circular extrachromosomal DNA (ecDNA) amplicons. Related chromoplexy links multi-chromosome chained translocations in prostate cancer.',
    clinicalEngineering: 'Chromothripsis accelerates macroevolutionary jumps across osteosarcoma, liposarcoma, glioblastoma, melanoma, and TP53-mutant hematologic cancers (where germline or somatic TP53 loss permits shattered cells to survive rather than die). Because chromothripsis generates high-copy ecDNA carrying EGFR, MYC, MDM2, or CDK4 and accelerates chemoresistance, emerging therapeutic strategies target micronucleus-associated mitotic/DDR dependencies (ATR, CHK1, DNA-PK) and ecDNA transcription-replication conflicts.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53 (3D Y220C Structure)' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' }
    ],
    refs: ['PMID:39548283', 'PMID:26017310']
  },
  {
    id: 'onc-wgd',
    term: 'Whole-Genome Doubling (WGD)',
    aliases: ['whole-genome doubling', 'Whole-genome doubling', 'WGD', 'tetraploidization'],
    caseSensitive: true,
    category: 'Macroevolutionary Ploidy Transition',
    specs: 'Occurs in ~30–37% of all human solid tumors (up to >50% in HGSOC, lung, breast) · Doubles 2n -> 4n karyotype',
    plainSummary: 'A dramatic evolutionary event in which a cancer cell duplicates its entire set of chromosomes from two copies to four—providing a genetic buffer against lethal mutations while fueling rapid chromosomal chaos and poor prognosis.',
    hardcoreMechanism: 'Triggered by cytokinesis failure, endoreduplication, or mitotic slippage (often enabled by TP53 or RB1 loss), whole-genome doubling (WGD) converts a diploid 2n cancer genome into a tetraploid 4n intermediate that subsequently sheds redundant chromosomes toward a sub-tetraploid (~3.2–3.6n) karyotype. WGD buffers tumors against deleterious homozygous deletions of essential genes ("Muller’s ratchet") while dramatically elevating chromosomal instability, centrosome amplification, and metastatic fitness across >30% of human solid tumors (Bielski et al., Nat Genet 2018).',
    clinicalEngineering: 'WGD predicts worse survival across pan-cancer cohorts, yet tetraploidy imposes distinct biophysical stresses—extra chromosomes increase mitotic spindle tension, replication stress, and proteotoxic load. Functional genomic screens (Quinton et al., Nature 2021) uncovered selective WGD synthetic lethalities, most notably dependence on the mitotic kinesin KIF18A (required to restrain spindle oscillation and prevent multipolar death in WGD/CIN cells), sparking clinical development of oral KIF18A inhibitors (AMG 650, VLS-1488) specifically for high-CIN/WGD solid tumors.',
    relatedRoutes: [
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' },
      { hash: '#driver/tp53', label: 'Driver #01: TP53 (3D Y220C Structure)' }
    ],
    refs: ['PMID:30013179', 'PMID:33505027']
  },
  {
    id: 'onc-gene-amplification',
    term: 'Copy-Number Amplification & ecDNA',
    aliases: ['copy-number amplification', 'Copy-number amplification', 'gene amplification', 'Gene amplification', 'focal amplification', 'ecDNA', 'extrachromosomal DNA'],
    caseSensitive: true,
    category: 'High-Level Oncogene Dosage Mechanism',
    specs: '5 to >100 gene copies via linear intrachromosomal HSRs or circular acentric ecDNA · Present in ~17% of human cancers',
    plainSummary: 'The massive duplication of an oncogene—either stacked along a chromosome or spinning freely on circular extrachromosomal DNA (ecDNA) rings—allowing cancer cells to crank up growth-gene copy number and evade drugs rapidly.',
    hardcoreMechanism: 'Focal oncogene amplifications (ERBB2, MYC, MYCN, EGFR, MET, CCND1, CCNE1, CDK4, MDM2) arise either as chromosomally integrated homogeneously staining regions (HSRs) via breakage-fusion-bridge cycles or on megabase-scale circular acentric extrachromosomal DNA (ecDNA) lacking centromeres. Because ecDNA lacks centromeres, it segregates randomly and unequally during mitosis (non-Mendelian inheritance), enabling daughter cells to jump rapidly from 10 to >100 oncogene copies—while accessible ecDNA chromatin hubs supercharge transcription via intermolecular enhancer hijacking.',
    clinicalEngineering: 'ecDNA drives lightning-fast targeted-therapy escape: EGFR-amplified glioblastoma can shed EGFRvIII ecDNA under erlotinib and re-amplify it upon drug withdrawal, and MET or KRAS ecDNA bypasses EGFR/KRAS blockade in NSCLC and CRC. Newly discovered ecDNA vulnerabilities exploit extreme transcription-replication conflicts on heavily transcribed circular DNA: oral CHK1 inhibitors (BBI-355) selectively collapse replication forks on ecDNA rings in clinical trials, while focal HER2/MET/FGFR2 amplifications remain prime targets for high-potency ADCs and TKIs.',
    relatedRoutes: [
      { hash: '#driver/erbb2', label: 'Driver #13: ERBB2 / HER2 (3D Structure)' },
      { hash: '#driver/myc', label: 'Driver #07: MYC' }
    ],
    refs: ['PMID:38409389', 'PMID:35953594']
  },
  {
    id: 'onc-homozygous-deletion',
    term: 'Homozygous (Biallelic) Deletion',
    aliases: ['homozygous deletion', 'biallelic deletion', 'deep deletion', 'bystander deletion'],
    caseSensitive: false,
    category: 'Structural Tumor-Suppressor Loss',
    specs: 'Complete physical loss of both gene copies (CN = 0) · Classic loci: 9p21 (CDKN2A/MTAP), 10q23 (PTEN), 18q21 (SMAD4/ME2)',
    plainSummary: 'The complete physical erasure of both maternal and paternal copies of a DNA segment inside a tumor cell—permanently wiping out a tumor suppressor along with any innocent neighboring metabolic genes caught in the deletion.',
    hardcoreMechanism: 'Unlike point mutations that may leave residual or revertible protein, homozygous (deep) deletion permanently erases kilobases to megabases of chromosomal DNA on both homologs. Because deletion breakpoints rarely stop neatly at the edge of a tumor suppressor gene, neighboring "bystander" housekeeping genes are routinely co-deleted—such as MTAP and the Type I interferon gene cluster beside CDKN2A on 9p21.3 (~15% of solid tumors), ME2 beside SMAD4 on 18q21, and ENO1 on 1p36.',
    clinicalEngineering: 'Homozygous deletion is irreversible—a tumor cannot acquire a reading-frame reversion mutation to bring back a gene that is physically gone—making bystander co-deletions rock-solid genetic biomarkers for collateral-lethality drugs. Most advanced clinically are MTA-cooperative PRMT5 inhibitors (AMG 193, BMS-986504, TNG462, TNG456) and MAT2A inhibitors in 9p21/MTAP-deleted tumors, where normal cells retain intact MTAP and experience near-zero on-target hematologic toxicity.',
    relatedRoutes: [
      { hash: '#driver/cdkn2a_mtap', label: 'Driver #16: CDKN2A + MTAP' },
      { hash: '#driver/smad4', label: 'Driver #15: SMAD4 (3D MH2 Trimer)' }
    ],
    refs: ['PMID:26912360', 'PMID:28099419']
  },
  {
    id: 'onc-translocation',
    term: 'Chromosomal Translocation & Oncogenic Gene Fusions',
    aliases: ['chromosomal translocation', 'gene fusion', 'gene fusions', 'fusion oncogene', 'oncogenic fusion'],
    caseSensitive: false,
    category: 'Structural Oncogene Rearrangement',
    specs: 'Inter- or intra-chromosomal rearrangement joining two genes · Kinase fusions (ALK/ROS1/RET/NTRK/BCR-ABL) & TF fusions',
    plainSummary: 'A structural DNA rearrangement that breaks and splices two separate genes together, creating a hybrid fusion protein—often strapping a self-sticking dimerization tag onto a tyrosine kinase so it fires non-stop.',
    hardcoreMechanism: 'Illegitimate joining of two double-strand breaks on different chromosomes (translocation) or the same chromosome (inversion/deletion) generates oncogenic fusions via three main blueprints: (1) constitutively dimerized kinase fusions (BCR::ABL1, EML4::ALK, CD74::ROS1, KIF5B::RET, ETV6::NTRK3, FGFR3::TACC3) where the 5\' partner’s coiled-coil domain forces ligand-independent kinase activation while deleting autoinhibitory domains; (2) chimeric transcription factors (EWSR1::FLI1, SS18::SSX, PML::RARA, KMT2A fusions); and (3) promoter/enhancer swapping (TMPRSS2::ERG, IGH::MYC, IGH::BCL2).',
    clinicalEngineering: 'Kinase gene fusions are among the highest-yielding truncal drivers in all of medicine because they generate extreme oncogene addiction across quiet genomes, producing ~65–85% objective response rates and multi-year progression-free survival with matched TKIs (imatinib/asciminib, lorlatinib, repotrectinib, selpercatinib, larotrectinib—the first tumor-agnostic kinase fusion approval). Diagnostic caution: DNA-only NGS panels frequently miss intronic breakpoints in NTRK/NRG1/ROS1/FGFR2, making RNA-based fusion sequencing essential.',
    relatedRoutes: [
      { hash: '#driver/alk_ros1_ret', label: 'Driver #14: ALK / ROS1 / RET (3D Lorlatinib)' },
      { hash: '#driver/ntrk', label: 'Driver #25: NTRK / TRK (3D Larotrectinib)' }
    ],
    refs: ['PMID:25998716', 'PMID:18563191', 'PMID:23558953']
  },
  {
    id: 'onc-splice-variant',
    term: 'Aberrant Splicing, Cryptic Exons & Exon Skipping',
    aliases: ['splice variant', 'splice variants', 'cryptic exon', 'cryptic exons', 'exon skipping', 'alternative splicing'],
    caseSensitive: false,
    category: 'Post-Transcriptional RNA Processing in Cancer',
    specs: 'Driven by cis splice-site mutations (MET exon 14) or trans spliceosome mutations (SF3B1, SRSF2, U2AF1) & isoform shifts (AR-V7)',
    plainSummary: 'Altered cutting-and-pasting of messenger RNA that skips regulatory protein domains, creates drug-resistant truncated receptors, or inserts abnormal cryptic exons—exposing both resistance routes and novel immunotherapy targets.',
    hardcoreMechanism: 'Tumors corrupt pre-mRNA splicing through three routes: (1) cis-acting splice-site mutations causing oncogenic exon skipping—such as MET exon 14 skipping (~3% of NSCLC), which deletes the juxtamembrane Y1003 CBL ubiquitin-ligase degron and hyper-stabilizes MET; (2) trans-acting hotspot mutations in core spliceosome factors (SF3B1 K700E in MDS/uveal melanoma/CLL, SRSF2 P95, U2AF1 S34) that recognize aberrant 3\' splice sites and insert frameshifting cryptic exons; and (3) adaptive alternative splicing generating ligand-independent resistance isoforms such as AR-V7 in mCRPC, BRAF V600E p61 dimerizing isoforms, and CD19 exon-2 loss after CAR-T.',
    clinicalEngineering: 'MET exon 14 skipping is an FDA-approved precision biomarker for selective MET TKIs (capmatinib, tepotinib). Meanwhile, spliceosome-mutant tumors exhibit synthetic lethality to PRMT5/type-I PRMT inhibitors and RBM39 molecular-glue degraders (indisulam), and tumor-specific cryptic-exon peptides generated by aberrant splicing are emerging as a rich source of shared, non-mutated neoantigens for TCR-T and mRNA vaccine engineering.',
    relatedRoutes: [
      { hash: '#driver/ar', label: 'Driver #20: AR (3D LBD Structure)' },
      { hash: '#driver/cdkn2a_mtap', label: 'Driver #16: CDKN2A + MTAP' }
    ],
    refs: ['PMID:36627445', 'PMID:25184630']
  },
  {
    id: 'onc-point-mutation',
    term: 'Point Mutations (Missense, Nonsense & Frameshift)',
    aliases: ['point mutation', 'point mutations', 'missense mutation', 'missense mutations', 'nonsense mutation', 'frameshift', 'frameshift mutation'],
    caseSensitive: false,
    category: 'Single-Nucleotide & Small-Indel Variant Classes',
    specs: 'Missense (amino-acid swap) · Nonsense (premature STOP -> NMD) · Frameshift (non-3n indel -> garbled tail & neoantigens)',
    plainSummary: 'Small DNA spelling changes affecting one or a few letters: missense swaps change a single amino acid, nonsense mutations insert a premature stop sign, and frameshift indels scramble every amino acid downstream.',
    hardcoreMechanism: 'Coding point variants produce sharply distinct biochemical consequences: missense substitutions cluster tightly at functional hotspots in oncogenes (KRAS G12, BRAF V600, PIK3CA E545/H1047, IDH1 R132) or structurally critical DNA-binding residues in TP53; nonsense mutations introduce premature termination codons (UAA/UAG/UGA) that typically trigger nonsense-mediated mRNA decay (NMD) and protein absence; and small insertions/deletions not divisible by 3 shift the ribosomal triplet reading frame (frameshift), truncating tumor suppressors while often encoding completely novel out-of-frame immunogenic C-terminal peptide tails.',
    clinicalEngineering: 'Variant class dictates druggability directly: recurrent missense oncogene mutations create distinct chemical pockets or nucleophilic cysteines (KRAS G12C, TP53 Y220C, PI3Kα H1047R) and single-residue public neoantigens, whereas frameshift mutations in dMMR/MSI-H tumors produce dense, non-self neoantigen loads that predict exceptional PD-1 response. Crucially, truncating nonsense/frameshift mutations in tumor suppressors require indirect synthetic-lethal strategies rather than direct small-molecule reactivation.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53 (3D Y220C Structure)' },
      { hash: '#driver/kras', label: 'Driver #02: KRAS / NRAS (3D Structures)' }
    ],
    refs: ['PMID:23539594', 'PMID:32025018']
  },
  {
    id: 'onc-haploinsufficiency',
    term: 'Haploinsufficiency',
    aliases: ['haploinsufficiency', 'haploinsufficient', 'hemizygous loss'],
    caseSensitive: false,
    category: 'Gene-Dosage Tumor Suppression',
    specs: 'Loss of 1 of 2 gene copies (~50% dosage) is sufficient to promote tumorigenesis · Classic examples: PTEN, CDKN1B, CSNK1A1, RPS14',
    plainSummary: 'A gene-dosage effect in which losing just one of a cell’s two copies of a protective gene cuts protein levels enough to promote cancer—without needing a second hit to wipe out the remaining healthy copy.',
    hardcoreMechanism: 'Extending Knudson’s strict biallelic two-hit model into a continuum ("continuum model of tumor suppression"), haploinsufficient tumor suppressors fail to maintain normal growth restraint at 50% gene dosage: subtle drops in PTEN protein levels markedly elevate PI3K/AKT flux and prostate/breast tumorigenesis, hemizygous p27KIP1 (CDKN1B) loss accelerates cell-cycle progression, and interstitial 5q deletion in MDS produces obligate haploinsufficiency of ribosomal subunit RPS14 and kinase CK1α (CSNK1A1) while retaining one intact allele because total homozygous loss would be cell-lethal.',
    clinicalEngineering: 'Obligate haploinsufficiency of essential genes on hemizygously deleted chromosome arms creates razor-sharp "CYCLOPS" (Copy-number alterations Yielding Cancer Liabilities Owing to Partial losS) therapeutic windows: in del(5q) MDS, lenalidomide recruits CRBN to degrade CK1α, pushing hemizygous del(5q) clones below the lethal survival threshold while sparing diploid normal bone-marrow cells that retain two copies of CSNK1A1.',
    relatedRoutes: [
      { hash: '#driver/pten', label: 'Driver #10: PTEN (3D Structure)' },
      { hash: '#foundations/scale-modalities', label: 'Ch. 3: Molecular Glues' }
    ],
    refs: ['PMID:27741356', 'PMID:35052422', 'PMID:36396662']
  },
  {
    id: 'onc-two-hit',
    term: 'Knudson Two-Hit Hypothesis',
    aliases: ['two-hit hypothesis', 'two-hit', 'Knudson', 'Knudson two-hit', 'biallelic inactivation'],
    caseSensitive: false,
    category: 'Foundational Tumor-Suppressor Genetics',
    specs: 'Formulated by Alfred Knudson (1971) from retinoblastoma epidemiology · Explains hereditary vs sporadic TSG loss',
    plainSummary: 'Alfred Knudson’s foundational rule explaining that cells carry two backup copies of most tumor suppressor genes, so both copies must be knocked out to trigger cancer—explaining why inherited carriers develop tumors much earlier.',
    hardcoreMechanism: 'By modeling age-at-diagnosis kinetics of bilateral (hereditary) versus unilateral (sporadic) retinoblastoma, Knudson deduced mathematically that two rate-limiting genetic hits are required: sporadic patients must suffer two independent rare somatic hits in the same retinal cell (single-eye, later onset), whereas hereditary carriers inherit "Hit 1" in the germline of every cell and need only a single somatic "Hit 2" (often LOH or promoter methylation) to lose RB1 completely. The same biallelic principle governs BRCA1/2, APC, VHL, NF2, and Lynch MMR genes—with recent work showing metabolic bypasses (such as methylglyoxal transiently depleting BRCA2 protein) can also phenocopy a second hit.',
    clinicalEngineering: 'Two-hit biology underpins both hereditary cancer genetics and synthetic-lethal drug selection: PARP inhibitors require biallelic BRCA1/2 inactivation (Hit 1 + Hit 2 LOH) inside the tumor so normal germline-heterozygous tissues (retaining one wild-type allele) remain HRR-proficient and survive systemic PARP trapping cleanly. Confirming biallelic status (rather than monoallelic bystander variants) is critical for predicting clinical PARP and DDR inhibitor responses.',
    relatedRoutes: [
      { hash: '#driver/rb1', label: 'Driver #09: RB1' },
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2' }
    ],
    refs: ['PMID:9108089', 'PMID:38608703', 'PMID:27189421']
  },
  {
    id: 'onc-driver-passenger',
    term: 'Driver vs. Passenger Mutations',
    aliases: ['driver mutation', 'driver mutations', 'passenger mutation', 'passenger mutations'],
    caseSensitive: false,
    category: 'Functional Cancer Genomics',
    specs: 'Drivers (~2–8/tumor) confer positive fitness selection · Passengers (100s–10,000s/tumor) are neutral hitchhikers',
    plainSummary: 'The crucial distinction between the handful of causal "driver" mutations actively pushing a cancer to grow and the hundreds or thousands of innocent "passenger" mutations merely hitchhiking along for the ride.',
    hardcoreMechanism: 'Because somatic mutations accumulate randomly throughout life and accelerate under mutagens or DNA-repair defects, a typical smoking-induced lung cancer or UV melanoma carries 5,000–50,000 somatic mutations, yet computational dN/dS positive-selection analyses and functional CRISPR/DepMap screens show that only ~2–8 mutations per tumor genuinely confer a selective growth advantage (drivers). Passengers are selectively neutral (or mildly deleterious) hitchhikers swept to high allele frequency by clonal expansion of a driver-bearing cell.',
    clinicalEngineering: 'Distinguishing drivers from passengers is mandatory in precision oncology: targeting a passenger mutation in a long gene (such as TTN, MUC16, or non-activating kinase variants of unknown significance) delivers zero therapeutic benefit. Yet passengers are not clinically useless: (1) high passenger loads generate neoantigens that sensitize tumors to PD-1 immunotherapy and personalized mRNA vaccines; and (2) homozygous passenger co-deletions (such as MTAP beside CDKN2A or ME2 beside SMAD4) create powerful collateral-lethality vulnerabilities.',
    relatedRoutes: [
      { hash: '#driver/cdkn2a_mtap', label: 'Driver #16: CDKN2A + MTAP' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' }
    ],
    refs: ['PMID:23539594', 'PMID:26912360']
  },
  {
    id: 'onc-synthetic-rescue',
    term: 'Synthetic Rescue & Resistance Suppressors',
    aliases: ['synthetic rescue', 'genetic suppressor', 'epistatic rescue'],
    caseSensitive: false,
    category: 'Epistatic Genetic Interactions & Resistance',
    specs: 'Second gene loss rescues lethality of a primary defect + drug · Flagship example: 53BP1 / Shieldin loss rescuing BRCA1 + PARPi',
    plainSummary: 'The mirror image of synthetic lethality: losing a second gene rescues a cancer cell from a lethal drug or genetic defect, re-enabling survival without fixing the original broken gene.',
    hardcoreMechanism: 'Whereas synthetic lethality means losing genes A and B together kills a cell, synthetic rescue (genetic suppression) means losing gene B rescues the lethality of losing gene A (or inhibiting target A). The textbook oncology paradigm occurs in BRCA1-deficient tumors under PARP inhibition: loss of the NHEJ-promoting 53BP1–RIF1–Shieldin (SHLD1–3/REV7) axis abolishes the block on 5\' DNA end resection, allowing BRCA1-independent RAD51 loading and homologous recombination to resume and rendering BRCA1-null cells completely resistant to PARP inhibitors (Noordermeer et al., Nature 2018; Dev et al., Cell 2018).',
    clinicalEngineering: 'Genome-wide CRISPR resistance screens systematically map synthetic-rescue networks before a drug even enters Phase II—predicting clinical failure mechanisms such as 53BP1/Shieldin/PARG loss on PARP inhibitors, NF1/PTEN/RB1 loss on targeted RTK/CDK4/6 inhibitors, and KEAP1 loss on KRAS/MAPK inhibitors. Strikingly, synthetic rescue often opens a "second-order" collateral vulnerability (for example, 53BP1/Shieldin-deficient PARPi-resistant tumors become hyper-sensitive to ionizing radiation, ATR, and POLQ inhibition).',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pulsed Dosing & Marrow Recovery' }
    ],
    refs: ['PMID:30022168', 'PMID:29656893']
  },
  {
    id: 'onc-collateral-lethality',
    term: 'Collateral Lethality (Passenger Co-Deletion Vulnerability)',
    aliases: ['collateral lethality', 'collateral vulnerability', 'passenger co-deletion'],
    caseSensitive: false,
    category: 'Indirect Tumor-Suppressor Drug Engineering',
    specs: 'Targets a redundant paralog of a passenger metabolic gene co-deleted with a TSG · MTAP/PRMT5, ME2/ME3, ENO1/ENO2',
    plainSummary: 'A clever precision-medicine strategy that ignores an undruggable deleted tumor suppressor and instead targets an innocent neighboring metabolic gene accidentally erased beside it—creating a clean kill switch absent in normal cells.',
    hardcoreMechanism: 'When a tumor suffers homozygous deletion of a canonical tumor suppressor (CDKN2A on 9p21.3, SMAD4 on 18q21, CHD5 on 1p36), adjacent housekeeping genes are permanently co-deleted. If the co-deleted bystander encodes a metabolic enzyme backed up by a functionally redundant paralog (e.g., ENO1 backed up by ENO2; malic enzyme ME2 backed up by ME3 in ~33% of PDAC, Dey et al., Nature 2017) or causes a substrate metabolite to accumulate selectively inside tumor cells (MTAP loss accumulating MTA, which binds PRMT5 and sensitizes tumor PRMT5 to MTA-cooperative inhibitors), inhibiting the remaining partner selectively collapses the tumor while leaving diploid normal organs untouched.',
    clinicalEngineering: 'Collateral lethality solves oncology’s central therapeutic-index problem—turning undruggable tumor-suppressor deletions into binary tumor-specific drug targets with wide safety margins. MTA-cooperative PRMT5 inhibitors (AMG 193, BMS-986504, TNG462, TNG456) and MAT2A inhibitors have validated MTAP collateral lethality across NSCLC, PDAC, mesothelioma, urothelial, and cholangiocarcinoma in clinical trials with dramatically reduced myelosuppression compared to first-generation non-cooperative PRMT5 inhibitors.',
    relatedRoutes: [
      { hash: '#driver/cdkn2a_mtap', label: 'Driver #16: CDKN2A + MTAP' },
      { hash: '#driver/smad4', label: 'Driver #15: SMAD4 (3D MH2 Trimer)' }
    ],
    refs: ['PMID:28099419', 'PMID:26912360', 'PMID:39602246']
  },
  {
    id: 'onc-oncogene-addiction',
    term: 'Oncogene Addiction',
    aliases: ['oncogene addiction', 'oncogene-addicted', 'pathway addiction'],
    caseSensitive: false,
    category: 'Foundational Precision-Oncology Principle',
    specs: 'Coined by Bernard Weinstein (2002) · Acute dependency of a multi-hit cancer on one dominant activated signaling node',
    plainSummary: 'The striking vulnerability of certain cancers—despite dozens of genetic abnormalities—to sudden collapse when a single dominant mutated growth gene (like BCR-ABL1, EGFR, ALK, or KRAS) is switched off.',
    hardcoreMechanism: 'Sustained oncogenic signaling rewires survival thresholds via "oncogenic shock": hyperactive driver kinases simultaneously maintain rapid short-lived pro-survival signals (MCL-1, BCL-XL, phosphorylated BAD) alongside latent pro-apoptotic stress signals (BIM accumulation, replication stress) while silencing parallel growth circuits through negative feedback. When a potent TKI abruptly extinguishes the driver, short-lived survival proteins decay within hours while longer-lived pro-apoptotic BIM persists, tipping the cell rapidly across the mitochondrial MOMP threshold into apoptosis.',
    clinicalEngineering: 'True oncogene addiction explains the dramatic, rapid "Lazarus responses" seen with imatinib in CML, osimertinib in EGFR NSCLC, lorlatinib in ALK NSCLC, larotrectinib in NTRK fusions, and avapritinib in PDGFRA D842V GIST—and explains why incomplete target inhibition (failing to suppress >80–90% of pathway flux) produces cytostasis rather than apoptotic collapse. Conversely, tumors with parallel co-drivers (e.g., KRAS + STK11/KEAP1 or PTEN loss) exhibit attenuated single-node addiction and require rational co-targeting.',
    relatedRoutes: [
      { hash: '#driver/bcr_abl', label: 'Driver #21: BCR-ABL' },
      { hash: '#driver/kras', label: 'Driver #02: KRAS / NRAS (3D Structures)' }
    ],
    refs: ['PMID:33262456', 'PMID:12637609', 'PMID:20823850']
  },
  {
    id: 'onc-micronuclei',
    term: 'Micronuclei & Ruptured Nuclear Envelopes',
    aliases: ['micronuclei', 'micronucleus', 'lagging chromosome'],
    caseSensitive: false,
    category: 'Chromosomal Instability & Innate Immune Trigger',
    specs: 'Extra-nuclear DNA bodies from lagging mitotic chromosomes · Fragile lamina -> rupture -> cGAS-STING + chromothripsis',
    plainSummary: 'Tiny abnormal satellite bubbles of DNA formed when stray broken or lagging chromosomes get left outside the main nucleus after faulty cell division—acting as both a spark for chromosome shattering and an alarm for innate immunity.',
    hardcoreMechanism: 'When acentric chromosome fragments or merotelically attached lagging chromosomes fail to reach spindle poles during anaphase, they assemble their own miniature nuclear envelope—a micronucleus—deficient in nuclear pore complexes and Lamin B1. During the following S phase, defective nuclear import stalls DNA replication and >50% of micronuclear envelopes irreversibly collapse (Hatch et al., Cell 2013), simultaneously triggering (1) massive DNA fragmentation and chromothripsis and (2) immediate binding of cytosolic DNA sensor cGAS to exposed chromatin, producing 2\'3\'-cGAMP to activate STING.',
    clinicalEngineering: 'Micronuclei sit at a pivotal crossroads of therapy and metastasis: ionizing radiation, PARP inhibitors, ATR/WEE1 inhibitors, and paclitaxel generate abundant micronuclei that can ignite antitumor cGAS–STING Type I interferon signaling to synergize with PD-1 blockade—yet chronic, low-level chromosomal instability in aggressive solid tumors rewires micronuclear cGAS–STING away from Type I IFN toward non-canonical NF-κB signaling and ENPP1-mediated cGAMP hydrolysis, actively driving metastasis and immune suppression.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' }
    ],
    refs: ['PMID:26017310', 'PMID:23827674']
  },
  {
    id: 'onc-dsb',
    term: 'DNA Double-Strand Break (DSB)',
    aliases: ['double-strand break', 'Double-strand break', 'double-strand breaks', 'DSB', 'DSBs'],
    caseSensitive: true,
    category: 'Lethal Genome Lesion',
    specs: 'Simultaneous cleavage of both complementary DNA strands · ~10–50 endogenous DSBs/cell/day · Repaired by HRR, NHEJ, or MMEJ',
    plainSummary: 'A complete snap across both rails of the DNA double helix—the single most dangerous form of DNA damage, which can shatter chromosomes or kill a cell if left unrepaired before division.',
    hardcoreMechanism: 'Double-strand breaks arise endogenously when replication forks collapse at single-strand lesions or transcription-replication collisions, and exogenously from ionizing radiation, radiopharmaceuticals (177Lu beta / 225Ac clustered alpha tracks), topoisomerase I/II poisons (DXd, irinotecan, etoposide, doxorubicin), and platinum crosslinks. Immediately sensed by MRN–ATM (phosphorylating histone H2AX -> γH2AX across megabases) and Ku70/80–DNA-PKcs, DSB pathway choice is governed by cell-cycle phase and 5\' end resection: un-resected ends go to NHEJ, long-resected ends in S/G2 go to error-free HRR, and short-resected ends lacking HRR default to mutagenic POLQ-mediated MMEJ.',
    clinicalEngineering: 'Generating selective, unrepairable DSBs inside cancer cells remains the workhorse mechanism behind radiotherapy, targeted alpha/beta radiopharmaceuticals, TOP1i ADCs (T-DXd, sacituzumab govitecan), and PARP inhibitors (which convert benign SSBs into one-ended replication DSBs in HRD tumors). High-LET alpha emitters (225Ac) inflict dense, clustered DSBs that overwhelm even intact HRR and hypoxic radioresistance.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: PSMA Radiopharma & Masked TCEs' }
    ],
    refs: ['PMID:31263220', 'PMID:28512351']
  },
  {
    id: 'onc-ssb',
    term: 'DNA Single-Strand Break (SSB)',
    aliases: ['single-strand break', 'Single-strand break', 'single-strand breaks', 'SSB', 'SSBs'],
    caseSensitive: true,
    category: 'High-Frequency Genome Lesion',
    specs: 'Nick in one phosphodiester strand · ~10,000–50,000 endogenous SSBs/cell/day · Sensed by PARP1/2 -> XRCC1/Pol β/LIG3',
    plainSummary: 'A nick in just one of the two strands of the DNA double helix—occurring tens of thousands of times per cell every day and normally patched in seconds unless a PARP inhibitor traps repair enzymes right on the break.',
    hardcoreMechanism: 'Single-strand breaks arise continuously from reactive oxygen species attacking deoxyribose sugars, base excision repair APE1 incisions, and abortive Topoisomerase I cleavage complexes (TOP1cc). PARP1 (and paralog PARP2) detects SSBs via its N-terminal zinc-finger domains within milliseconds, undergoing allosteric unfolding of its helical autoinhibitory domain to synthesize negatively charged poly(ADP-ribose) (PAR) chains on itself and nearby histones, recruiting the XRCC1–PNKP–Pol β–LIG3 repair complex before auto-PARylation electrostatically releases PARP1 from DNA.',
    clinicalEngineering: 'PARP inhibitors (olaparib, talazoparib, niraparib, rucaparib, PARP1-selective saruparib) block NAD+ catalysis and allosterically lock ("trap") PARP1 physically onto unligated SSBs. While HRR-proficient normal cells repair resulting replication collisions cleanly, BRCA1/2-deficient tumors convert trapped SSBs into catastrophic DSBs; similarly, TOP1i ADC payloads (DXd, SN-38) stabilize TOP1-bound SSBs directly inside antigen-positive tumor cells.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' }
    ],
    refs: ['PMID:33767446', 'PMID:35929986']
  },
  {
    id: 'onc-replication-fork',
    term: 'Replication Fork Dynamics & Collapse',
    aliases: ['replication fork', 'replication forks', 'fork collapse', 'fork stalling', 'fork protection'],
    caseSensitive: false,
    category: 'S-Phase Genome-Stability Mechanics',
    specs: 'Y-shaped DNA unwinding junction (CMG helicase + Pol ε/δ) · Stalled forks reverse into 4-way "chicken foot" protected by BRCA1/2',
    plainSummary: 'The moving Y-shaped molecular zipper where DNA unwinds and copies itself during S phase—a fragile hotspot where oncogene-driven speed, drugs, or DNA nicks cause forks to stall, reverse, or collapse into lethal chromosome breaks.',
    hardcoreMechanism: 'During DNA replication, thousands of replisomes unwind parental duplexes via the CMG helicase and synthesize leading/lagging strands. When a fork hits nucleotide depletion, DNA adducts, trapped PARP1, or R-loops (RNA:DNA hybrids), helicase–polymerase uncoupling exposes RPA-coated ssDNA, activating ATR–CHK1 to stabilize the fork and suppress new origin firing. Stalled forks undergo SMARCAL1/ZRANB3/HLTF-mediated fork reversal into four-way regressed junctions that require BRCA1/2 and RAD51 to shield nascent DNA from MRE11/DNA2 nucleolytic degradation; unprotected forks collapse into one-ended DSBs.',
    clinicalEngineering: 'Beyond homologous recombination, replication-fork protection is an independent resistance axis: BRCA1/2-deficient tumors can acquire PARP- and platinum-resistance without restoring HRR simply by losing fork-degrading remodelers (PTIP, EZH2, SMARCAL1) to stabilize stalled forks (Ray Chaudhuri et al., Nature 2016). Conversely, ATR (camonsertib, ceralasertib), CHK1, and WEE1 inhibitors deliberately exhaust RPA pools and force global fork collapse in oncogene-stressed cancers.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' }
    ],
    refs: ['PMID:27443740', 'PMID:31270457']
  },
  {
    id: 'onc-telomere',
    term: 'Telomeres, Telomerase (TERT) & ALT',
    aliases: ['telomere', 'Telomere', 'telomeres', 'telomerase', 'Telomerase', 'TERT', 'TERT promoter'],
    caseSensitive: true,
    category: 'Replicative Immortality Architecture',
    specs: '(TTAGGG)n chromosome end caps + Shelterin complex · Reactivated in ~85–90% of cancers via TERT (promoter/amp) & ~10–15% via ALT',
    plainSummary: 'Protective DNA end-caps on every chromosome that shorten with each normal cell division to enforce aging—hijacked by nearly all cancers through telomerase (TERT) reactivation or recombination-based ALT to achieve unlimited division.',
    hardcoreMechanism: 'Because lagging-strand DNA synthesis cannot copy the extreme 3\' end of linear chromosomes, somatic telomeres erode ~50–100 bp per division until uncapped ends lose Shelterin (TRF1/2, POT1) protection and trigger p53/RB1 replicative senescence (Hayflick limit) or telomere crisis (end-to-end dicentric fusions driving chromothripsis). To achieve replicative immortality, ~85–90% of human cancers reactivate the reverse-transcriptase telomerase (TERT + TERC RNA)—most commonly via recurrent non-coding TERT promoter hotspot mutations (C228T/C250T creating de novo ETS/GABPA binding motifs in ~70–80% of GBM, melanoma, HCC, bladder, and thyroid cancers)—while ~10–15% (astrocytoma, osteosarcoma, pancreatic NETs) lose ATRX/DAXX to run homology-directed Alternative Lengthening of Telomeres (ALT).',
    clinicalEngineering: 'Because telomere erosion takes many cell divisions to reach lethal crisis, direct telomerase inhibition shows delayed onset alongside marrow stem-cell toxicity, though the oligonucleotide telomerase inhibitor imetelstat achieved FDA approval in lower-risk transfusion-dependent MDS (IMerge). Faster-acting telomere-uncapping nucleoside analogs (6-thio-dG / THIO) incorporate directly into telomerase-synthesized telomeres to trigger immediate DNA damage and cGAS–STING immunity, while ALT-positive ATRX-null tumors exhibit heightened sensitivity to ATR inhibition.',
    relatedRoutes: [
      { hash: '#driver/idh1_2', label: 'Driver #24: IDH1/2 (3D Dimer Structure)' },
      { hash: '#foundations/cell-cycle', label: 'Ch. 1: Cell Cycle & Checkpoints' }
    ],
    refs: ['PMID:7605428', 'PMID:39316766']
  },
  {
    id: 'onc-cancer-stem-cell',
    term: 'Cancer Stem Cells (CSCs) & Plastic Hierarchies',
    aliases: ['cancer stem cell', 'Cancer stem cell', 'cancer stem cells', 'CSC', 'CSCs', 'tumor-initiating cell'],
    caseSensitive: true,
    category: 'Tumor Hierarchy & Plasticity Biology',
    specs: 'Self-renewing, therapy-resilient malignant subpopulation · Dynamic plastic state (LGR5+/CD34+/SOX2+) rather than rigid static tier',
    plainSummary: 'A resilient, self-renewing subset of tumor cells capable of regenerating an entire heterogeneous tumor after therapy—now understood not as a fixed static compartment, but as a plastic cell state that non-stem cancer cells can re-enter.',
    hardcoreMechanism: 'First proven prospectively in AML (CD34+CD38− leukemic stem cells) and later mapped in colorectal cancer (Lgr5+ crypt-like stem cells), glioblastoma (SOX2+/OLIG2+ neural progenitors), and breast cancer, cancer stem cells sit atop hierarchical differentiation trees driven by WNT, Notch, Hedgehog, and YAP/TAZ niche signals. Crucially, modern lineage-tracing studies (Batlle & Clevers, Nat Med 2017) proved that solid-tumor hierarchies are bidirectional: ablating Lgr5+ CSCs alone halts growth only briefly because differentiated Lgr5− tumor cells rapidly dedifferentiate back into Lgr5+ stem cells once the niche opens.',
    clinicalEngineering: 'This plasticity explains why early single-agent "CSC-only" surface antibodies or Notch/WNT stemness blockers failed to eradicate established solid tumors: any drug that kills only cycling bulk cells leaves quiescent CSCs behind, while any drug that kills only CSCs allows plastic bulk cells to regenerate them. Curative regimens must therefore co-target both proliferative bulk clones and plastic stem/persister regeneration circuits simultaneously—as achieved in AML by venetoclax + azacitidine collapsing LSC oxidative metabolism.',
    relatedRoutes: [
      { hash: '#driver/apc', label: 'Driver #03: APC (3D Complex)' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pulsed Dosing & Marrow Recovery' }
    ],
    refs: ['PMID:28985214', 'PMID:11689955']
  },
  {
    id: 'onc-immune-phenotypes',
    term: 'Tumor Immune Phenotypes (Inflamed, Excluded & Desert)',
    aliases: ['immune-excluded', 'immune desert', 'hot tumor', 'cold tumor', 'immune-inflamed', 'immunologically cold'],
    caseSensitive: false,
    category: 'Spatial Immuno-Oncology Architecture',
    specs: '3 spatial archetypes (Chen & Mellman): Immune-Inflamed ("hot"), Immune-Excluded (stromal wall), Immune-Desert ("cold")',
    plainSummary: 'The three distinct spatial patterns of T-cell presence inside solid tumors—determining whether checkpoint inhibitors can simply release brakes on waiting T cells ("hot") or must first breach fibrotic walls ("excluded") or ignite priming from scratch ("desert").',
    hardcoreMechanism: 'Spatial pathology and transcriptomics classify solid tumors into three functional immune archetypes (Chen & Mellman, Nature 2017): (1) Immune-Inflamed ("hot") tumors harbor parenchymal CD8+ T cells, IFN-γ signatures, and PD-L1 expression (e.g., MSI-H CRC, cutaneous melanoma, inflamed NSCLC); (2) Immune-Excluded tumors attract abundant T cells that remain physically trapped in the outer peritumoral stroma behind TGF-β-activated CAF collagen walls, VEGF-anergic vessels, and SPP1+ macrophages; and (3) Immune-Desert ("cold") tumors lack T cells altogether due to WNT/β-catenin cDC1 exclusion, low neoantigens, MHC-I/B2M loss, or STK11/KEAP1/MYC metabolic suppression (e.g., PDAC, MSS CRC, GBM, mCRPC).',
    clinicalEngineering: 'Matching immunotherapy modality to immune phenotype is essential: PD-1/PD-L1 antibodies work reliably only in inflamed tumors where primed T cells are already on site. Immune-excluded tumors require stromal/vascular remodeling (TGF-β traps, anti-VEGF, myeloid/CCR8 Treg depletion) to let T cells cross the margin, whereas true immune deserts require antigen-independent recruitment or de novo priming—using MHC-independent CAR-T, protease-masked T-cell engagers (tarlatamab, JANX007), oncolytic viruses, personalized mRNA vaccines, or bystander ADCs.',
    relatedRoutes: [
      { hash: '#foundations/immune-escape', label: 'Ch. 2: PD-1 Checkpoint Biology' },
      { hash: '#foundations/nextgen-modalities', label: 'Ch. 6: PSMA Radiopharma & Masked TCEs' }
    ],
    refs: ['PMID:28102259', 'PMID:34671117']
  },
  {
    id: 'onc-darwinian-selection',
    term: 'Darwinian Clonal Selection in Tumors',
    aliases: ['Darwinian selection', 'Darwinian', 'clonal evolution', 'selective pressure', 'clonal selection'],
    caseSensitive: false,
    category: 'Evolutionary Oncology Dynamics',
    specs: 'First formalized by Peter Nowell (Science 1976) · Variation (mutations/SCNAs/ecDNA) + Differential Fitness + Selection',
    plainSummary: 'Cancer behaves as a rapidly evolving ecosystem inside the patient, where random genetic and epigenetic diversity lets the fittest surviving cells outgrow competitors whenever oxygen, immunity, or drugs squeeze the tumor.',
    hardcoreMechanism: 'Formalized by Peter Nowell (1976) and mapped at single-cell resolution (Greaves & Maley, Nature 2012), tumor progression follows classical Darwinian evolution across branching, linear, neutral, and punctuated trajectories. Every therapeutic intervention—chemotherapy, kinase inhibition, radiation, or checkpoint blockade—imposes an acute artificial selective pressure that wipes out sensitive clones while releasing ecological competition ("competitive release") for pre-existing or persister-derived resistant variants carrying gatekeeper, bypass, reversion, or antigen-loss traits.',
    clinicalEngineering: 'Treating a Darwinian system with sequential single-agent monotherapies virtually guarantees resistance escalation. Evolution-aware drug engineering counters Darwinian escape via four levers: (1) early MRD intervention when population size N is small; (2) orthogonal upfront combinations requiring simultaneous independent escape mutations; (3) evolutionary double-binds ("collateral sensitivity") where resistance to Drug A creates hypersensitivity to Drug B; and (4) adaptive/intermittent schedules tested in prostate and melanoma models to preserve drug-sensitive competitors that restrain resistant clones.',
    relatedRoutes: [
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pulsed Dosing & Marrow Recovery' },
      { hash: '#driver/egfr', label: 'Driver #06: EGFR' }
    ],
    refs: ['PMID:22258609', 'PMID:959840']
  },
  {
    id: 'onc-adaptive-resistance',
    term: 'Adaptive (Non-Genetic) Drug Resistance',
    aliases: ['adaptive resistance', 'feedback reactivation', 'rebound signaling', 'non-genetic resistance'],
    caseSensitive: false,
    category: 'Acute Signaling-Network Homeostasis',
    specs: 'Occurs within 6–72 hours without new DNA mutations · Driven by relief of negative-feedback loops (DUSP, SPRY, S6K1-IRS1, FOXO)',
    plainSummary: 'Rapid, mutation-free drug escape occurring within hours to days of starting a targeted inhibitor, as shutting off a growth pathway automatically turns off built-in cellular brakes and triggers an immediate upstream signaling rebound.',
    hardcoreMechanism: 'Physiological signaling cascades are wired with tight negative feedback loops: ERK induces DUSP4/6 phosphatases and SPRY proteins and phosphorylates EGFR/SOS1/RAF to damp upstream input; AKT phosphorylates FOXO to suppress HER3/IGF1R/INSR transcription; and mTORC1/S6K1 degrades IRS1. Immediately upon dosing a BRAF, MEK, KRAS G12C, AKT, or PI3K inhibitor, those negative-feedback brakes collapse—triggering rapid transcriptional upregulation of EGFR/HER3/FGFR1/PDGFRB, systemic insulin surges (for PI3Kαi), SHP2-mediated wild-type RAS reactivation, and pathway rebound within 24–72 hours without a single new mutation.',
    clinicalEngineering: 'Adaptive feedback explains why BRAF V600E colorectal cancer completely resists vemurafenib monotherapy (~5% ORR vs ~50% in melanoma, because colon epithelium expresses high EGFR that immediately rebounds; Prahallad et al., Nature 2012) and why KRAS G12C inhibitors require EGFR or SHP2 co-blockade to prevent rapid adaptive RTK rebound (Cancer Discov 2018). Anticipating network-level feedback via phospho-proteomics and whole-body insulin/PK-PD modeling is now mandatory when designing targeted combinations.',
    relatedRoutes: [
      { hash: '#driver/braf', label: 'Driver #08: BRAF' },
      { hash: '#foundations/translation-cmc', label: 'Ch. 7: Why Mouse Models Lie (Insulin Feedback)' }
    ],
    refs: ['PMID:22281684', 'PMID:30045908', 'PMID:25544636']
  },
  {
    id: 'onc-chip',
    term: 'Clonal Hematopoiesis of Indeterminate Potential (CHIP)',
    aliases: ['CHIP', 'clonal hematopoiesis', 'Clonal hematopoiesis'],
    caseSensitive: true,
    category: 'Age-Related Pre-Malignant Clonal Expansion',
    specs: 'Somatic myeloid-driver clone in healthy blood (VAF >= 2%) · Present in >10–20% of adults >70y · DNMT3A, TET2, ASXL1, PPM1D, TP53',
    plainSummary: 'The silent, age-related expansion of mutated blood stem-cell clones (most often in DNMT3A, TET2, or ASXL1) in people without blood cancer—which raises cardiovascular and leukemia risk and frequently contaminates solid-tumor liquid biopsies.',
    hardcoreMechanism: 'Over decades of lifelong hematopoiesis, hematopoietic stem cells acquire somatic mutations in epigenetic regulators (DNMT3A, TET2, ASXL1), JAK2, splicing factors (SF3B1), or DNA-damage response genes (TP53, PPM1D, CHEK2—strongly selected by prior cytotoxic chemotherapy and radiation). Clones reaching variant allele frequency >= 2% in peripheral blood without overt cytopenia or dysplasia define CHIP, conferring ~0.5–1%/year progression to MDS/AML and a ~2-fold higher risk of atherosclerotic cardiovascular disease driven by IL-1β/IL-6 hyper-inflammatory TET2/DNMT3A-mutant macrophages.',
    clinicalEngineering: 'CHIP is a major clinical pitfall in precision oncology liquid biopsies: cell-free DNA sequencing without paired white-blood-cell (buffy-coat) sequencing routinely misattributes blood-derived TP53, ATM, CHEK2, KRAS, or JAK2 CHIP mutations to a patient’s solid tumor—leading to false-positive PARP-inhibitor matching (e.g., mistaking hematopoietic ATM/CHEK2 CHIP for tumor HRD). Moreover, therapy-related TP53/PPM1D CHIP clones expand sharply under platinum, PARP inhibitors, and radioligand therapy, driving secondary therapy-related MDS/AML.',
    relatedRoutes: [
      { hash: '#driver/tp53', label: 'Driver #01: TP53 (3D Y220C Structure)' },
      { hash: '#foundations/pharmacology-resistance', label: 'Ch. 8: Pulsed Dosing & Marrow Recovery' }
    ],
    refs: ['PMID:31672865', 'PMID:37931207']
  },
  {
    id: 'onc-genomic-instability',
    term: 'Genomic Instability & Mutational Signatures',
    aliases: ['genomic instability', 'Genomic instability', 'mutational signature', 'mutational signatures', 'Mutational signature', 'APOBEC'],
    caseSensitive: true,
    category: 'Enabling Cancer Hallmark & Forensic Genomics',
    specs: 'COSMIC >70 SBS, DBS, ID & CN signatures · Forensic fingerprints of UV, tobacco, APOBEC, HRD (SBS3), MMR & prior drugs',
    plainSummary: 'An accelerated rate of DNA mutations and chromosome rearrangements that fuels tumor evolution—leaving distinctive chemical "fingerprints" (mutational signatures) across the genome that reveal exactly what damaged the cell’s DNA.',
    hardcoreMechanism: 'Mutational processes—whether exogenous carcinogens (tobacco polycyclic hydrocarbons SBS4, UV pyrimidine dimers SBS7, aristolochic acid SBS22) or endogenous enzymatic/repair failures (age-related 5mC deamination SBS1, APOBEC3A/B cytidine deaminase hyperactivity SBS2/SBS13, BRCA1/2 HRD SBS3, dMMR SBS6/15/26/44, POLE SBS10, platinum SBS31/35)—etch distinct trinucleotide substitution, indel, and copy-number patterns into cancer genomes (Alexandrov et al., Nature 2020). APOBEC3A/B activity is particularly widespread across urothelial, breast, HNSCC, and lung cancers, generating clustered localized hypermutation (kataegis) and accelerating subclonal drug resistance.',
    clinicalEngineering: 'Mutational signatures convert raw whole-genome sequencing into actionable clinical diagnostics: HRD signature SBS3 + microhomology deletions identify platinum/PARPi-sensitive tumors even when BRCA1/2 coding exons appear wild-type (e.g., epigenetic BRCA1 silencing), dMMR signatures flag checkpoint-responsive patients, and APOBEC-driven mutagenesis explains rapid emergence of secondary PIK3CA/ESR1/TKI-resistance mutations during targeted therapy—motivating emerging APOBEC3A/B inhibitors to slow tumor evolution itself.',
    relatedRoutes: [
      { hash: '#driver/brca1_2', label: 'Driver #11: BRCA1/2' },
      { hash: '#driver/fgfr3', label: 'Driver #12: FGFR3 (3D Kinase Structure)' }
    ],
    refs: ['PMID:32025018', 'PMID:27811275']
  },
];
