// Veritope Oncology Engineering Atlas — Hardcore "Dig Deeper" Knowledge Base
// Drugs, Hotspot & Resistance Mutations, Landmark Clinical Trials & Modality Platforms
// Owned by: dig-deeper-drugs | Export contract: export const DIG_DEEPER_DRUGS = [ ... ];
// Every molecular spec, mechanism, clinical outcome, toxicity, NCT, PMID, and PDB is verified
// against the Atlas Carbon-verified driver/chapter datasets and live EuropePMC / ClinicalTrials.gov v2.

export const DIG_DEEPER_DRUGS = [
  // =========================================================================
  // PART I — KEY HOTSPOT & RESISTANCE MUTATIONS & CRYPTIC POCKETS (25 ENTRIES)
  // =========================================================================
  {
    id: "mut-y220c",
    term: "TP53 Y220C",
    aliases: ["Y220C", "TP53 Y220C", "p53 Y220C"],
    caseSensitive: true,
    category: "Surface-Crevice Structural Mutation",
    specs: "TP53 missense · ~1% of all solid tumors (~1.8% of TP53 missense) · Carves ~150 Å³ hydrophobic crevice · ΔΔG ≈ 4 kcal/mol",
    plainSummary: "A rare mutation in p53 that deletes a bulky internal ring and leaves a neat ~150 Å³ pocket on the side of the protein—causing p53 to melt at body temperature while unintentionally creating a keyhole for a folding-corrector pill.",
    hardcoreMechanism: "Replacing buried Tyr220 on the periphery of p53's immunoglobulin-like β-sandwich DNA-binding domain (residues 94–292) with a tiny cysteine opens a solvent-exposed, water-filled ~150 Å³ hydrophobic crevice opposite the DNA-contact face. This cavity destabilizes the core fold by ~4 kcal/mol, dropping its melting temperature (Tm) from ~45 °C to ~36 °C so mutant p53 rapidly unfolds and aggregates at physiological 37 °C, poisoning remaining wild-type monomers inside mixed tetramers.",
    clinicalEngineering: "Unlike DNA-contact mutants (R248, R273) or truncating deletions, the Y220C crevice is directly druggable by small-molecule structural correctors such as rezatapopt (PC14586), which restores ~3–4 kcal/mol of folding stability and achieved 20% overall ORR and 30% ORR in KRAS-wild-type solid tumors in Phase 1 PYNNACLE (NCT04585750, NEJM 2026). Fundamental scope limit: applies strictly to the ~1% Y220C allele and requires wild-type KRAS.",
    relatedRoutes: [
      { hash: "#driver/tp53", label: "Driver #01: TP53 (3D Y220C Structure)" }
    ],
    refs: ["PMID:41740031", "PMID:39945593", "PMID:18650397", "NCT04585750", "PDB:8DC8"]
  },
  {
    id: "mut-r175h",
    term: "TP53 R175H",
    aliases: ["R175H", "TP53 R175H", "p53 R175H"],
    caseSensitive: true,
    category: "Structural Destabilizer Hotspot & Public Neoantigen",
    specs: "TP53 #1 hotspot (~5–6% of all TP53 mutations) · Zn2+ L2/L3 loop collapse · HLA-A*02:01 peptide HMTEVVRHC",
    plainSummary: "The single most common p53 cancer mutation: it breaks the zinc-stabilized loop holding p53 together so the protein unfolds and clumps, yet proteasome chopping turns it into a cancer-exclusive ID flag on HLA-A*02:01.",
    hardcoreMechanism: "Substituting Arg175 with His distorts the Zn2+-coordinating L2/L3 loop architecture of p53's DNA-binding domain, causing global unfolding at 37 °C, amyloid-like aggregation, dominant-negative poisoning of wild-type p53 in mixed tetramers, and co-sequestration of paralogs p63 and p73. Because unfolded R175H fails to transcribe its own E3 ligase MDM2, it piles up to intense nuclear levels and is continuously processed by the proteasome into the recurrent public neoantigen peptide HMTEVVRHC displayed on HLA-A*02:01.",
    clinicalEngineering: "Because global core unfolding creates no clean small-molecule refolding pocket, modern engineering pivots to pMHC immunology: the TCR-mimic bispecific H2-scDb recognizes ~1–3 copies/cell of HMTEVVRHC/HLA-A*02:01 in preclinical models (Science 2021), and NCI Phase 1 autologous p53 R175H TCR-T achieved a 55% partial response lasting 6 months in chemorefractory breast cancer—limited by HLA-A*02:01 restriction, ultra-low epitope density, and HLA LOH escape.",
    relatedRoutes: [
      { hash: "#driver/tp53", label: "Driver #01: TP53" },
      { hash: "#foundations/nextgen-modalities", label: "Ch. 6: ImmTACs & pMHC Bispecifics" }
    ],
    refs: ["PMID:33649166", "PMID:35749374", "PMID:36216888", "PDB:1TUP"]
  },
  {
    id: "mut-g12c",
    term: "KRAS G12C",
    aliases: ["G12C", "KRAS G12C"],
    caseSensitive: true,
    category: "Covalent-Targetable Oncogenic Switch Mutation",
    specs: "KRAS codon 12 · ~13% of lung adenocarcinomas (~40% of KRAS-mut NSCLC), ~3% CRC, ~1% PDAC · Retains rapid intrinsic GTPase cycling",
    plainSummary: "A tobacco-linked KRAS mutation that replaces glycine-12 with a sulfur-containing cysteine—jamming the switch mostly ON while still briefly visiting the OFF state long enough for covalent pills to lock onto the sulfur hook.",
    hardcoreMechanism: "Cys12 sterically blocks NF1/p120RASGAP arginine-finger-catalyzed GTP hydrolysis, elevating active KRAS·GTP signaling to RAF, PI3Kα, and RALGDS. Crucially, unlike G12V or Q61 mutants, KRAS G12C retains near-wild-type intrinsic GTPase cycling, so molecules transiently cycle back into the inactive GDP-bound state where the cryptic Switch-II pocket opens and exposes the nucleophilic Cys12 thiol.",
    clinicalEngineering: "Exploited by FDA-approved GDP-bound OFF-state covalent acrylamide inhibitors sotorasib (CodeBreaK 100 ORR 37% NSCLC; + panitumumab in CRC) and adagrasib (KRYSTAL-1 ORR 43% NSCLC; + cetuximab in CRC). Limitations include rapid RTK/EGFR feedback reactivating wild-type HRAS/NRAS, Switch-II resistance mutations (Y96D, R68S), and exclusion of non-cysteine alleles—all now addressed by active-state pan-RAS(ON) glues such as daraxonrasib.",
    relatedRoutes: [
      { hash: "#driver/kras", label: "Driver #02: KRAS / NRAS (3D G12C + Sotorasib)" }
    ],
    refs: ["PMID:24256730", "PMID:34096690", "PMID:35658005", "PDB:6OIM"]
  },
  {
    id: "mut-g12d",
    term: "KRAS G12D",
    aliases: ["G12D", "KRAS G12D"],
    caseSensitive: true,
    category: "Non-Cysteine Oncogenic Switch Mutation",
    specs: "KRAS #1 PDAC/CRC allele · ~40% of PDAC, ~30% of KRAS-mut CRC, ~12% NSCLC · Negatively charged Asp12 · No covalent thiol hook",
    plainSummary: "The most common KRAS mutation in pancreatic and colorectal cancer: an aspartate side chain jams the off-switch permanently without offering a reactive sulfur atom for covalent G12C pills to grab.",
    hardcoreMechanism: "Aspartate at codon 12 sterically collides with the catalytic arginine finger of GAPs (NF1, RASA1) while slowing intrinsic GTP hydrolysis, locking KRAS constitutively in the active GTP-bound conformation that drives RAF→MEK→ERK, PI3Kα, macropinocytosis, and myeloid-suppressive chemokine secretion (GM-CSF, CXCL1/2/5). Lacking a nucleophilic cysteine, G12D is completely impervious to covalent G12C(OFF) inhibitors.",
    clinicalEngineering: "Cracked clinically in August 2026 by the FDA-approved oral cyclophilin-A tri-complex pan-RAS(ON) molecular glue daraxonrasib (RASONQUE, doubling median OS in metastatic PDAC in Phase 3 RASolute 302). Parallel G12D-selective approaches include the VHL-recruiting PROTAC degrader ASP3082 (active Phase 1/2) and HLA-C*08:02 TCR-T therapy (72% regression in visceral PDAC, NEJM 2022; NT-112), whereas non-covalent salt-bridge inhibitor MRTX1133 halted in Phase 1 due to poor oral PK.",
    relatedRoutes: [
      { hash: "#driver/kras", label: "Driver #02: KRAS / NRAS" }
    ],
    refs: ["PMID:38589574", "PMID:36216931", "PMID:35648703", "NCT06625320"]
  },
  {
    id: "mut-g12v",
    term: "KRAS G12V",
    aliases: ["G12V", "KRAS G12V"],
    caseSensitive: true,
    category: "Ultra-Slow Hydrolysis Oncogenic Switch Mutation",
    specs: "KRAS codon 12 · ~30% of PDAC, ~20% of KRAS-mut CRC & NSCLC · >85% trapped in GTP-bound ON state",
    plainSummary: "A greasy valine substitution at codon 12 that both blocks GAP shutoff proteins and severely slows KRAS's own internal clock, trapping over 85% of molecules locked in the active GTP-bound state.",
    hardcoreMechanism: "Branched hydrophobic Val12 sterically blocks GAP arginine-finger entry and reduces intrinsic GTPase hydrolysis even more severely than G12C, leaving >85% of cellular KRAS G12V persistently loaded with GTP and rigidly aligned in its Switch-I/II effector-docking state. Without a reactive cysteine or rapid cycling to GDP, classical OFF-state inhibitors cannot engage G12V.",
    clinicalEngineering: "Directly targeted by GTP-bound ON-state cyclophilin-A tri-complex molecular glues (daraxonrasib / RASONQUE, visualized structurally with KRAS G12V + CypA + RMC-7977 in PDB 8TBM) as well as HLA-A*11:01-restricted armored TCR-T therapy (AFNT-211, NCT06105021) and lymph-node-targeted amphiphile peptide vaccines (ELI-002).",
    relatedRoutes: [
      { hash: "#driver/kras", label: "Driver #02: KRAS / NRAS (3D Tri-Complex 8TBM)" }
    ],
    refs: ["PMID:38589574", "PMID:38593348", "NCT06105021", "PDB:8TBM"]
  },
  {
    id: "mut-y96d",
    term: "KRAS Y96D",
    aliases: ["Y96D", "KRAS Y96D"],
    caseSensitive: true,
    category: "Acquired Switch-II Pocket Resistance Mutation",
    specs: "KRAS Switch-II pocket rim · Emergent on sotorasib / adagrasib · Confers cross-resistance to GDP-bound G12C(OFF) inhibitors",
    plainSummary: "A single point mutation inside the KRAS Switch-II pocket that swaps a hydrophobic tyrosine for charged aspartate, kicking both sotorasib and adagrasib out of the binding cleft.",
    hardcoreMechanism: "Tyr96 forms an essential hydrophobic and water-mediated hydrogen-bond wall inside the cryptic Switch-II pocket (framed by residues 12, 60, 68, 72, 95, 96, 99). Replacing neutral aromatic Tyr96 with polar, negatively charged Asp96 disrupts pocket packing and hydration geometry, abolishing high-affinity binding of first-generation covalent GDP-bound G12C(OFF) inhibitors while leaving oncogenic KRAS·GTP effector signaling intact.",
    clinicalEngineering: "Detected in ctDNA and biopsies of NSCLC and CRC patients progressing on adagrasib or sotorasib (alongside R68S and H95D/Q/R). Because cyclophilin-A tri-complex RAS(ON) molecular glues (daraxonrasib) clamp the exterior Switch-I/II effector lobe of GTP-bound RAS rather than relying on the deep GDP-state Switch-II pocket, ON-state tri-complex inhibitors bypass Y96D cross-resistance.",
    relatedRoutes: [
      { hash: "#driver/kras", label: "Driver #02: KRAS / NRAS" },
      { hash: "#foundations/pharmacology-resistance", label: "Ch. 8: Darwinian Resistance" }
    ],
    refs: ["PMID:34161704", "PMID:33824136", "PDB:6OIM"]
  },
  {
    id: "mut-e545k",
    term: "PIK3CA E545K",
    aliases: ["E545K", "PIK3CA E545K"],
    caseSensitive: true,
    category: "Helical-Domain Charge-Reversal Oncogene Mutation",
    specs: "PIK3CA Exon 9 (p110α helical domain) · ~30–35% of PIK3CA mutations (with E542K) · Enriched in HR+ breast, HNSCC & cervical cancers",
    plainSummary: "A charge-flipping mutation in the helical domain of PI3Kα that repels its built-in p85α safety brake like two north magnets pushing apart, leaving PIP3 production permanently switched ON.",
    hardcoreMechanism: "Wild-type p110α is held autoinhibited by electrostatic contacts between acidic Glu542/Glu545 on the helical domain and basic residues on the regulatory p85α nSH2 domain. Mutating negatively charged Glu545 to positively charged Lys545 creates electrostatic repulsion that uncouples p85α inhibition independently of RTK phosphotyrosine engagement, driving constitutive PIP2 → PIP3 catalysis and AKT/mTOR survival signaling.",
    clinicalEngineering: "Sensitive to orthosteric PI3Kα inhibitors (alpelisib, inavolisib) and pan-mutant allosteric inhibitor RLY-2608 (zovegalisib), which exploits a mutant-selective cryptic pocket to spare wild-type hepatic PI3Kα and avoid severe insulin-surge hyperglycemia. By contrast, H1047X-focused allosteric inhibitors such as tersolisib (STX-478) have narrower activity on helical E545K mutants. Double-cis mutations (e.g., E545K + E726K) paradoxically heighten clinical sensitivity to PI3Kα blockade.",
    relatedRoutes: [
      { hash: "#driver/pik3ca", label: "Driver #05: PIK3CA" }
    ],
    refs: ["PMID:37916956", "PMID:31091374", "PMID:39476340", "PDB:4JPS"]
  },
  {
    id: "mut-h1047r",
    term: "PIK3CA H1047R",
    aliases: ["H1047R", "PIK3CA H1047R", "H1047X"],
    caseSensitive: true,
    category: "Kinase-Domain Membrane-Affinity Hotspot Mutation",
    specs: "PIK3CA Exon 20 (p110α kinase domain) · #1 PIK3CA hotspot (~35–40% of all PIK3CA mutations) · RAS-independent lipid catalysis",
    plainSummary: "The most frequent PI3Kα mutation: it reshapes the enzyme's kinase tail so p110α hugs the cell membrane tightly and cranks out PIP3 continuously without waiting for RAS.",
    hardcoreMechanism: "Substituting His1047 near the C-terminal tail of p110α's kinase domain with positively charged Arg1047 reorients the activation loop and C-terminal membrane-binding motif, mimicking RAS-induced membrane engagement. This dramatically increases affinity for negatively charged plasma-membrane PIP2 substrate and boosts catalytic turnover independently of RAS binding.",
    clinicalEngineering: "Because H1047R/L structurally deforms a cryptic allosteric pocket adjacent to the activation loop while leaving the ATP cleft identical to wild-type p110α, it unlocked mutant-selective allosteric pills—both pan-mutant RLY-2608 (Phase 3 ReDiscover-2) and H1047X-selective, CNS-penetrant tersolisib (STX-478, >14× selectivity over WT, Phase 3 NCT07174336)—slashing Grade 3+ hyperglycemia from ~37% (alpelisib) to low single digits.",
    relatedRoutes: [
      { hash: "#driver/pik3ca", label: "Driver #05: PIK3CA" }
    ],
    refs: ["PMID:37623743", "PMID:37916956", "NCT07174336", "PDB:4JPS"]
  },
  {
    id: "mut-l858r",
    term: "EGFR L858R",
    aliases: ["L858R", "EGFR L858R"],
    caseSensitive: true,
    category: "Classical TKI-Sensitizing Kinase Hotspot",
    specs: "EGFR Exon 21 activation loop · ~40% of EGFR-mutant NSCLC · Destabilizes inactive fold & lowers ATP affinity",
    plainSummary: "One of the two canonical lung-cancer EGFR mutations: swapping a greasy leucine for charged arginine breaks the receptor's off-latch so it fires continuously—yet also weakens its grip on ATP, giving EGFR pills a wide advantage.",
    hardcoreMechanism: "Leu858 sits inside a hydrophobic core that stabilizes EGFR's inactive αC-helix-out autoinhibited state. Substituting bulky, positively charged Arg858 destabilizes that inactive conformation, locks the activation loop open, and promotes ligand-independent asymmetric kinase dimerization while lowering affinity for cellular ATP relative to wild-type EGFR.",
    clinicalEngineering: "Exquisitely sensitive to 3rd-generation covalent mutant-selective EGFR TKI osimertinib (FLAURA, FLAURA2, ADAURA) and upfront EGFR×MET bispecific combination amivantamab + lazertinib (MARIPOSA, beating osimertinib on PFS and OS). Clinically shows slightly shorter monotherapy TKI PFS than Exon 19 deletions, making upfront combinations (FLAURA2 / MARIPOSA) especially relevant.",
    relatedRoutes: [
      { hash: "#driver/egfr", label: "Driver #06: EGFR" }
    ],
    refs: ["PMID:29151359", "PMID:38924756", "PMID:19692680", "PDB:6JX0"]
  },
  {
    id: "mut-t790m",
    term: "EGFR T790M",
    aliases: ["T790M", "EGFR T790M"],
    caseSensitive: true,
    category: "Kinase Gatekeeper Resistance Mutation",
    specs: "EGFR Exon 20 gatekeeper · ~50–60% of 1st/2nd-gen EGFR TKI resistance · Restores wild-type-like ATP affinity",
    plainSummary: "The classic 'gatekeeper' escape mutation that defeated first-generation lung cancer pills (gefitinib and erlotinib) in over half of patients by tightening EGFR's grip on ATP—before third-generation osimertinib conquered it.",
    hardcoreMechanism: "Replacing Thr790 at the rear of the ATP-binding cleft with bulky hydrophobic Met790 causes two synergistic resistance effects: steric hindrance against 1st-generation reversible quinazoline TKIs AND restoration of high, wild-type-like affinity for millimolar intracellular ATP, which outcompetes reversible inhibitors at the catalytic site.",
    clinicalEngineering: "Decisively solved by 3rd-generation covalent pyrimidine EGFR TKI osimertinib (AZD9291), which accommodates bulky Met790 cleanly while covalently bonding Cys797 with >100× selectivity over wild-type EGFR (PDB 6JX0). Moving osimertinib into 1L therapy (FLAURA) largely eliminated T790M as a primary relapse mechanism, shifting resistance to C797S, MET amplification, and SCLC transformation.",
    relatedRoutes: [
      { hash: "#driver/egfr", label: "Driver #06: EGFR (3D T790M + Osimertinib)" },
      { hash: "#foundations/pharmacology-resistance", label: "Ch. 8: Darwinian Resistance" }
    ],
    refs: ["PMID:29151359", "PMID:25939061", "PDB:6JX0"]
  },
  {
    id: "mut-c797s",
    term: "EGFR C797S",
    aliases: ["C797S", "EGFR C797S"],
    caseSensitive: true,
    category: "Covalent-Anchor Escape Mutation",
    specs: "EGFR Exon 20 solvent front · ~10–25% of acquired osimertinib resistance · Eliminates Cys797 thiol anchor",
    plainSummary: "The single-atom mutation that defeats osimertinib: swapping sulfur (cysteine) to oxygen (serine) at position 797 strips away the covalent weld point that third-generation EGFR pills depend on.",
    hardcoreMechanism: "Osimertinib and other 3rd-generation EGFR TKIs rely on an acrylamide warhead forming an irreversible covalent bond with the nucleophilic thiol (-SH) of Cys797 at the edge of the ATP cleft. Mutating Cys797 to Ser797 replaces the reactive sulfur with a far less nucleophilic hydroxyl (-OH), collapsing covalent adduct formation and slashing osimertinib potency by >100-fold while leaving kinase catalysis intact.",
    clinicalEngineering: "Identified clinically by Thress et al. (Nat Med 2015) as a defining on-target escape from osimertinib. Drives development of 4th-generation non-covalent reversible/macrocyclic and allosteric EGFR inhibitors, as well as extracellular receptor-degrading or ADC strategies unaffected by intracellular kinase-domain mutations (amivantamab, HER3-DXd).",
    relatedRoutes: [
      { hash: "#driver/egfr", label: "Driver #06: EGFR" },
      { hash: "#foundations/pharmacology-resistance", label: "Ch. 8: Darwinian Resistance" }
    ],
    refs: ["PMID:25939061", "PMID:37689979", "PDB:6JX0"]
  },
  {
    id: "mut-v600e",
    term: "BRAF V600E",
    aliases: ["V600E", "BRAF V600E"],
    caseSensitive: true,
    category: "Class I Constitutive Monomer Oncogene Hotspot",
    specs: "BRAF Exon 15 activation loop · ~50% melanoma, ~45% papillary thyroid, ~10% CRC, ~100% hairy cell leukemia · ~500× WT kinase activity",
    plainSummary: "A single negative-charge substitution that mimics BRAF's normal ON-phosphorylation, letting mutated BRAF fire 500 times faster all by itself as a solo monomer without needing RAS or dimerization.",
    hardcoreMechanism: "Inserting negatively charged Glu600 into BRAF's activation segment forms salt-bridge contacts that lock the kinase in an active conformation (~500× wild-type basal catalytic activity) functioning as a RAS-independent monomer. Unlike Class II BRAF dimers/fusions or Class III kinase-dead amplifiers, monomeric BRAF V600E bypasses the negative allostery that blocks Type-I½ inhibitors from occupying both halves of a RAF dimer.",
    clinicalEngineering: "Conquered in melanoma and across solid tumors (tissue-agnostic FDA approval for dabrafenib + trametinib) via vertical BRAF + MEK blockade—which simultaneously delays resistance and cuts paradoxical cutaneous SCCs from ~18–20% to ~1–3%. In colorectal cancer, however, BRAF V600E blockade unleashes rapid colonic EGFR → RAS → CRAF dimer feedback, requiring mandatory anti-EGFR co-blockade (encorafenib + cetuximab ± mFOLFOX6 in BEACON / BREAKWATER, lifting 1L ORR to ~61%).",
    relatedRoutes: [
      { hash: "#driver/braf", label: "Driver #08: BRAF (3D V600E + Vemurafenib)" }
    ],
    refs: ["PMID:21639808", "PMID:22281684", "PMID:40444708", "PDB:3OG7"]
  },
  {
    id: "mut-s249c",
    term: "FGFR3 S249C",
    aliases: ["S249C", "FGFR3 S249C"],
    caseSensitive: true,
    category: "Constitutive Disulfide-Dimerizing Receptor Hotspot",
    specs: "FGFR3 IgII–IgIII extracellular linker · ~60% of all FGFR3 mutations in urothelial bladder cancer",
    plainSummary: "The dominant bladder-cancer FGFR3 mutation: adding an unpaired sulfur-bearing cysteine on the receptor's exterior physically staples two FGFR3 receptors together permanently without needing any growth factor.",
    hardcoreMechanism: "Replacing Ser249 in the extracellular IgII–IgIII linker domain with an unpaired cysteine creates a covalent intermolecular disulfide bond (S–S) between two adjacent FGFR3 monomers. This permanently locks the transmembrane receptor into an active homodimer that continuously trans-phosphorylates its cytoplasmic tyrosine kinase domains independent of FGF ligand.",
    clinicalEngineering: "Directly actionable with pan-FGFR1–4 inhibitor erdafitinib (Phase 3 THOR mOS 12.1 vs 7.8 mo in mUC, limited by ~78% FGFR1-driven hyperphosphatemia) and next-generation >14–20× FGFR3-selective oral pills dabogratinib (TYRA-300, achieving ~79% ORR / 64% CR with 0% Grade 3 hyperphosphatemia in NMIBC) and vepugratinib (LOXO-435).",
    relatedRoutes: [
      { hash: "#driver/fgfr3", label: "Driver #12: FGFR3" }
    ],
    refs: ["PMID:37870920", "PMID:41084837", "PMID:38424198", "PDB:8UDT"]
  },
  {
    id: "mut-v555m",
    term: "FGFR3 V555M",
    aliases: ["V555M", "FGFR3 V555M"],
    caseSensitive: true,
    category: "FGFR3 Gatekeeper Resistance Mutation",
    specs: "FGFR3 kinase ATP-pocket gatekeeper · Dominant acquired on-target resistance mutation on erdafitinib",
    plainSummary: "A bulky methionine substitution at the back of FGFR3's ATP pocket that blocks first-generation pan-FGFR pills like erdafitinib while keeping the cancer receptor's engine running.",
    hardcoreMechanism: "Swapping Val555 at the rear gatekeeper position of the FGFR3 ATP-binding cleft to bulky hydrophobic Met555 (or Leu555) introduces a direct steric clash against first-generation pan-FGFR1–4 kinase inhibitors while preserving productive ATP binding and catalytic trans-phosphorylation.",
    clinicalEngineering: "Next-generation FGFR3-selective inhibitors dabogratinib (TYRA-300) and vepugratinib (LOXO-435) were explicitly engineered with compact hinge geometries that both achieve >14–20× selectivity over FGFR1/2/4 (sparing FGF23 renal phosphate homeostasis) AND retain nanomolar potency against V555M gatekeeper resistance mutants.",
    relatedRoutes: [
      { hash: "#driver/fgfr3", label: "Driver #12: FGFR3" }
    ],
    refs: ["PMID:41084837", "PMID:38424198", "NCT05544552", "PDB:8UDT"]
  },
  {
    id: "mut-g1202r",
    term: "ALK G1202R",
    aliases: ["G1202R", "ALK G1202R"],
    caseSensitive: true,
    category: "Solvent-Front Steric Resistance Mutation",
    specs: "ALK kinase solvent-front rim · ~50% of on-target resistance after 2nd-gen alectinib · Defeats linear 1st/2nd-gen ALK TKIs",
    plainSummary: "The most common escape mutation after alectinib in ALK-positive lung cancer: replacing a tiny glycine at the pocket doorway with a huge, positively charged arginine that slams the door on older linear pills.",
    hardcoreMechanism: "Gly1202 sits right on the solvent-exposed front lip of ALK's ATP-binding cleft (analogous to ROS1 G2032R, RET G810R, and TRKA G595R). Mutating Gly1202 to bulky, charged Arg1202 physically collides with extended linear tails of 1st-generation crizotinib and 2nd-generation alectinib/ceritinib/brigatinib while preserving unimpeded ATP catalysis.",
    clinicalEngineering: "Conquered by compact 3rd-generation macrocyclic ALK inhibitor lorlatinib (delivering 60% 5-year PFS in Phase 3 CROWN with zero emergent ALK mutations in 1L ctDNA). When sequential therapy selects for compound double mutations (e.g., G1202R + L1196M) that defeat even lorlatinib, 4th-generation TRK-sparing macrocycle neladalkib (NVL-655) restores potent activity while minimizing TRKB CNS toxicity.",
    relatedRoutes: [
      { hash: "#driver/alk_ros1_ret", label: "Driver #14: ALK / ROS1 / RET" },
      { hash: "#foundations/pharmacology-resistance", label: "Ch. 8: Darwinian Resistance" }
    ],
    refs: ["PMID:27432227", "PMID:38819031", "PMID:39269178", "PDB:5A9U"]
  },
  {
    id: "mut-y537s",
    term: "ESR1 Y537S",
    aliases: ["Y537S", "ESR1 Y537S"],
    caseSensitive: true,
    category: "Helix-12 Constitutive Agonist Lock Mutation",
    specs: "ESR1 ligand-binding domain hinge · ~25–35% of ESR1-mutant metastatic breast cancer (<1% primary) · H-bond weld with Asp351",
    plainSummary: "An acquired breast-cancer mutation selected by aromatase inhibitors that forms a new internal hydrogen bond welding Estrogen Receptor's Helix 12 lid shut in the ON position—so the receptor fires continuously with zero estrogen.",
    hardcoreMechanism: "Substituting Tyr537 at the Helix 11–12 hinge of ERα with Ser537 forms a direct intramolecular hydrogen bond with Asp351. This thermodynamically locks Helix 12 in the closed active agonist conformation in the empty (apo) state, constitutively recruiting SRC-3/p300 coactivators without estradiol while imposing a steep energetic penalty on antagonist side chains—cutting intramuscular fulvestrant potency 10–30×.",
    clinicalEngineering: "Renders aromatase inhibitors inert and cripples fulvestrant (whose poor oral bioavailability limits exposure). Conquered clinically by orally bioavailable SERDs (elacestrant in EMERALD; brain-penetrant imlunestrant mono and + abemaciclib in EMBER-3) and by the first FDA-approved PROTAC degrader, vepdegestrant (Veppanu / ARV-471, approved May 1, 2026), which recruits CRBN to catalytically destroy Y537S ERα.",
    relatedRoutes: [
      { hash: "#driver/esr1", label: "Driver #19: ESR1 (3D LBD + SERD)" }
    ],
    refs: ["PMID:35584336", "PMID:39660834", "PMID:40454645", "PDB:7TE7"]
  },
  {
    id: "mut-d538g",
    term: "ESR1 D538G",
    aliases: ["D538G", "ESR1 D538G"],
    caseSensitive: true,
    category: "Helix-12 Constitutive Agonist Lock Mutation",
    specs: "ESR1 ligand-binding domain hinge · #1 single ESR1 variant (~30–35% of ESR1-mutant mBC) · Selected under aromatase inhibitors",
    plainSummary: "The single most frequent acquired Estrogen Receptor mutation after aromatase-inhibitor starvation: swapping aspartate for flexible glycine relaxes hinge strain so Helix 12 snaps closed into its active state without estrogen.",
    hardcoreMechanism: "Replacing charged Asp538 in the H11–H12 loop with flexible Gly538 relieves electrostatic strain and stabilizes hydrophobic packing of Helix 12 in the active AF2 coactivator-binding conformation independently of estradiol. Frequently arises polyclonally alongside Y537S in liquid-biopsy ctDNA months prior to radiographic relapse on aromatase inhibitors.",
    clinicalEngineering: "Actionable with oral SERDs (elacestrant, imlunestrant, and ctDNA-interceptive camizestrant in SERENA-6) as well as oral CRBN PROTAC degrader vepdegestrant (FDA approved May 1, 2026 in VERITAC-2). Combining oral SERD imlunestrant with CDK4/6 inhibitor abemaciclib doubled median PFS in ESR1-mutant disease (11.1 vs 5.5 mo in EMBER-3, FDA approved Sep 2026).",
    relatedRoutes: [
      { hash: "#driver/esr1", label: "Driver #19: ESR1" }
    ],
    refs: ["PMID:35584336", "PMID:39660834", "PMID:40454637", "PDB:7TE7"]
  },
  {
    id: "mut-ar-v7",
    term: "AR-V7 Splice Variant",
    aliases: ["AR-V7"],
    caseSensitive: true,
    category: "LBD-Deleted Constitutive Resistance Isoform",
    specs: "Androgen Receptor cryptic exon 3 splice variant · ~20–30% of enzalutamide/abiraterone-resistant mCRPC · Zero LBD pocket",
    plainSummary: "A shortened, alternatively spliced Androgen Receptor that deletes the entire hormone-binding pocket altogether—leaving the DNA-binding engine permanently ON and completely blind to every hormone pill and LBD-binding degrader.",
    hardcoreMechanism: "Alternative splicing incorporates a premature stop codon from cryptic exon 3 (CE3), truncating exons 4–8 that encode the entire ~550 Å³ C-terminal ligand-binding domain (LBD). Retaining the intrinsically disordered N-terminal transactivation domain (NTD / AF1) and DNA-binding domain, AR-V7 translocates to the nucleus and drives AR-target transcription constitutively without androgens.",
    clinicalEngineering: "Detectable in circulating tumor cells (CTCs), AR-V7 predicts primary failure of abiraterone, enzalutamide, apalutamide, darolutamide, and LBD-binding AR PROTACs (ARV-110, ARV-766). Because the remaining NTD is intrinsically disordered, clinical practice bypasses AR-V7 orthogonally via cell-surface PSMA targeting—FDA-approved beta radioligand Pluvicto (177Lu-PSMA-617), alpha mAb CONV01-α (225Ac-J591), and masked PSMA T-cell engagers (JANX007 / JANX014).",
    relatedRoutes: [
      { hash: "#driver/ar", label: "Driver #20: AR (Androgen Receptor)" }
    ],
    refs: ["PMID:34161051", "NCT03511664", "NCT04506567", "PDB:2AM9"]
  },
  {
    id: "mut-t315i",
    term: "ABL1 T315I",
    aliases: ["T315I", "ABL1 T315I", "BCR-ABL T315I"],
    caseSensitive: true,
    category: "BCR-ABL1 Gatekeeper Resistance Mutation",
    specs: "ABL1 kinase gatekeeper · ~15–20% of TKI-resistant CML · Resistant to ALL 1st- and 2nd-generation ATP-site TKIs",
    plainSummary: "The notorious 'gatekeeper' mutation in chronic myeloid leukemia that breaks a critical hydrogen bond and physically blocks imatinib, dasatinib, and nilotinib from entering the ATP pocket.",
    hardcoreMechanism: "Replacing polar Thr315 at the back of ABL1's ATP-binding cleft with bulky hydrophobic Ile315 eliminates a crucial drug-anchoring hydrogen bond and creates a severe steric wall blocking the hydrophobic back pocket required by imatinib, dasatinib, nilotinib, and bosutinib—while leaving ATP catalysis fully intact.",
    clinicalEngineering: "Conquered through two landmark chemistry architectures: (1) 3rd-generation ponatinib threaded a slender carbon–carbon triple bond (ethynyl linker) past Ile315 (70% MCyR in T315I CML-CP in PACE), at the cost of VEGFR/FGFR-linked arterial thrombosis; (2) 4th-generation allosteric STAMP inhibitor asciminib abandoned the ATP site completely for ABL1's distant C-lobe myristoyl pocket, cleanly clamping T315I with dramatically cleaner cardiovascular safety.",
    relatedRoutes: [
      { hash: "#driver/bcr_abl", label: "Driver #21: BCR-ABL" }
    ],
    refs: ["PMID:24180494", "PMID:34407542", "PMID:38820078", "PDB:2HYY"]
  },
  {
    id: "mut-d816v",
    term: "KIT D816V",
    aliases: ["D816V", "KIT D816V"],
    caseSensitive: true,
    category: "DFG-In Activation-Loop Conformational Lock",
    specs: "KIT Exon 17 activation loop · >90% of systemic mastocytosis & ~50% of imatinib-resistant GIST · Impervious to Type-II TKIs",
    plainSummary: "A single valine swap in KIT's activation loop that permanently jams the kinase into its active DFG-in shape, shutting out Type-II drugs like imatinib and sunitinib that only fit the inactive shape.",
    hardcoreMechanism: "Replacing conserved Asp816 in KIT's activation loop with bulky hydrophobic Val816 thermodynamically locks the catalytic DFG motif permanently into the active DFG-in conformation. Type-II inhibitors (imatinib, sunitinib) strictly require the DFG-out inactive fold to access their back pocket and therefore lose virtually all potency against D816V.",
    clinicalEngineering: "Conquered by Type-I DFG-in active-state inhibitors: avapritinib (FDA approved in advanced and indolent systemic mastocytosis via PIONEER at low 25 mg dosing, though 300 mg GIST doses caused ~40% CNS cognitive toxicity and ~1–3% intracranial hemorrhage) and brain-sparing Type-I bezuclastinib + sunitinib (FDA approved November 2026 in 2L GIST via Phase 3 PEAK, mPFS 16.5 vs 9.2 mo, HR 0.50, with minimal CNS toxicity).",
    relatedRoutes: [
      { hash: "#driver/kit_pdgfra", label: "Driver #23: KIT / PDGFRA" }
    ],
    refs: ["PMID:38320129", "PMID:42690334", "NCT03731260", "NCT05208047", "PDB:1T46"]
  },
  {
    id: "mut-d842v",
    term: "PDGFRA D842V",
    aliases: ["D842V", "PDGFRA D842V"],
    caseSensitive: true,
    category: "Primary Imatinib-Refractory DFG-In Mutation",
    specs: "PDGFRA Exon 18 activation loop · ~5–6% of GIST · Historically 0% imatinib response → 88% ORR on avapritinib",
    plainSummary: "Homologous to KIT D816V, this PDGFRA mutation welds the receptor permanently in its active DFG-in state—making tumors 100% blind to imatinib until Type-I inhibitor avapritinib delivered an 88% response rate.",
    hardcoreMechanism: "Substituting Asp842 in PDGFRA's exon 18 activation loop with Val842 constitutively stabilizes the active DFG-in conformation, rendering the kinase completely refractory to Type-II DFG-out inhibitors (imatinib, sunitinib, regorafenib) and driving historically fatal, treatment-resistant gastrointestinal stromal tumors.",
    clinicalEngineering: "Transformed overnight by avapritinib (Ayvakit / BLU-285), a Type-I DFG-in inhibitor that achieved 88% ORR and 98% DCR in PDGFRA D842V GIST in NAVIGATOR (NCT02508532, Lancet Oncol 2020; FDA approved Jan 2020), establishing active-state conformational targeting as a pillar of kinase drug design.",
    relatedRoutes: [
      { hash: "#driver/kit_pdgfra", label: "Driver #23: KIT / PDGFRA" }
    ],
    refs: ["PMID:32615108", "NCT02508532"]
  },
  {
    id: "mut-r132h",
    term: "IDH1 R132H",
    aliases: ["R132H", "IDH1 R132H"],
    caseSensitive: true,
    category: "Neomorphic Oncometabolite Gain-of-Function Hotspot",
    specs: "Cytosolic IDH1 active site · ~85–90% of IDH-mutant diffuse gliomas · Synthesizes 10–100× excess D-2-hydroxyglutarate (2-HG)",
    plainSummary: "A single active-site swap that turns a normal metabolic enzyme into a toxic factory pumping out 2-hydroxyglutarate—freezing brain and blood cells in an immature epigenetic state while also creating a shared neoantigen.",
    hardcoreMechanism: "Replacing substrate-coordinating Arg132 with His132 reorients IDH1's catalytic site so that instead of oxidizing isocitrate to α-ketoglutarate (α-KG), the mutant enzyme consumes NADPH to reduce α-KG (supplied in trans by the retained wild-type allele) into massive 10–100× physiological levels of the oncometabolite D-2-hydroxyglutarate (2-HG). Excess 2-HG competitively poisons α-KG-dependent TET2 DNA demethylases and JmjC histone demethylases, locking chromatin hypermethylated and blocking differentiation.",
    clinicalEngineering: "Exploits a unique structural gift: mutant IDH1 lingers in an open, Mg2+-free conformation exposing a deep allosteric dimer-interface pocket drugged cleanly without touching wild-type IDH1—by ivosidenib (AML/cholangiocarcinoma) and brain-penetrant vorasidenib (FDA approved Aug 2024 for Grade 2 glioma after INDIGO more than doubled mPFS to 27.7 vs 11.1 mo). Its uniform clonal sequence also powers the NOA-16 IDH1(R132H)-vac 20-mer peptide vaccine (93.3% T-cell response, Nature 2021).",
    relatedRoutes: [
      { hash: "#driver/idh1_2", label: "Driver #24: IDH1 / IDH2 (3D R132H + Ivosidenib)" }
    ],
    refs: ["PMID:37272516", "PMID:33762734", "NCT04164901", "PDB:8T7O"]
  },
  {
    id: "mut-g595r",
    term: "TRKA G595R",
    aliases: ["G595R", "TRKA G595R", "NTRK1 G595R"],
    caseSensitive: true,
    category: "NTRK Solvent-Front Resistance Mutation",
    specs: "TRKA (NTRK1) ATP solvent front (homologous to TRKB G639R / TRKC G623R) · ~50–60% of on-target larotrectinib/entrectinib resistance",
    plainSummary: "The signature escape mutation after first-generation NTRK fusion pills: a bulky arginine sprouts at the edge of the ATP pocket and bumps larotrectinib and entrectinib out—until compact macrocyclic repotrectinib slips right past it.",
    hardcoreMechanism: "Gly595 lines the solvent-exposed front lip of TRKA's ATP-binding cleft. Replacing tiny Gly595 with bulky, positively charged Arg595 creates an acute steric clash against extended 1st-generation pan-TRK inhibitors (larotrectinib, entrectinib) while leaving ATP binding and oncogenic TRK-fusion signaling unimpaired.",
    clinicalEngineering: "Conquered by compact 355 Da 3D macrocyclic Type-I TKI repotrectinib (Augtyro), which packs deep inside the inner ATP cleft without protruding toward residue 595—delivering 50% ORR in TKI-pretreated NTRK-fusion tumors in TRIDENT-1 (FDA accelerated approval June 13, 2024).",
    relatedRoutes: [
      { hash: "#driver/ntrk", label: "Driver #25: NTRK" }
    ],
    refs: ["PMID:41639379", "PMID:28578312", "NCT03093116", "PDB:5KVT"]
  },
  {
    id: "mut-switch-ii-pocket",
    term: "Switch-II Pocket (KRAS)",
    aliases: ["Switch-II pocket", "Switch-II", "S-IIP"],
    caseSensitive: false,
    category: "Cryptic Allosteric Drug-Binding Pocket",
    specs: "KRAS residues 12, 60, 68, 72, 95, 96, 99 · Discovered by Ostrem & Shokat (2013) · Opens transiently in GDP-bound OFF state",
    plainSummary: "A hidden, shape-shifting crevice beneath KRAS's Switch-II loop that stays shut in crystal snapshots of smooth RAS—until chemists discovered it opens in the GDP-bound OFF state and can be wedged open permanently.",
    hardcoreMechanism: "Because KRAS binds GTP/GDP at ~10–50 pM against ~500 µM cellular GTP, direct nucleotide competition is thermodynamically impossible. Ostrem, Peters & Shokat (Nature 2013) discovered a cryptic allosteric cavity beneath the flexible Switch-II loop (residues 60–76, framed by residues 12, 60, 68, 72, 95, 96, 99) accessible when KRAS is bound to GDP. Wedging an electrophile into this pocket locks KRAS in the inactive state and prevents SOS1-mediated nucleotide exchange.",
    clinicalEngineering: "Enabled FDA-approved covalent KRAS G12C(OFF) inhibitors sotorasib (PDB 6OIM) and adagrasib as well as non-covalent G12D binders (MRTX1133) and VHL degraders (ASP3082). Vulnerable to pocket-remodeling escape mutations (Y96D, R68S, H95D) and active-state GTP signaling, prompting evolution to exterior Switch-I/II cyclophilin-A tri-complex pan-RAS(ON) glues (daraxonrasib).",
    relatedRoutes: [
      { hash: "#driver/kras", label: "Driver #02: KRAS / NRAS (3D Switch-II 6OIM)" }
    ],
    refs: ["PMID:24256730", "PMID:34161704", "PDB:6OIM", "PDB:4OBE"]
  },
  {
    id: "mut-stamp-pocket",
    term: "STAMP Myristoyl Pocket (ABL1)",
    aliases: ["STAMP pocket", "myristoyl pocket", "allosteric myristoyl pocket"],
    caseSensitive: false,
    category: "Allosteric Auto-Inhibitory Kinase Pocket",
    specs: "ABL1 C-lobe hydrophobic myristoyl cavity · Nearly unique to ABL1/ABL2 across ~518 human kinases · Non-overlapping with ATP site & T315I",
    plainSummary: "A hidden hydrophobic cavity on the bottom lobe of ABL1 where normal ABL1 plugs its own fatty-acid tail to turn itself off—deleted in BCR-ABL leukemia, and hijacked by the precision pill asciminib to snap the kinase shut again.",
    hardcoreMechanism: "In healthy wild-type ABL1, an N-terminal myristoyl lipid tail folds back into a deep hydrophobic pocket in the kinase C-lobe, bending helix αI so the SH3 and SH2 domains clamp the kinase shut. The t(9;22) BCR-ABL1 fusion amputates that myristoyl cap, leaving the pocket empty and the kinase constitutively ON. Specifically Targeting the ABL Myristoyl Pocket (STAMP) mimics the lost lipid tail, restoring native SH3/SH2 auto-inhibitory clamping from afar.",
    clinicalEngineering: "Because this allosteric cavity is virtually unique to ABL1/ABL2 across the ~518-kinase human kinome and sits completely distant from the ATP cleft, asciminib (Scemblix) achieves surgical selectivity, conquers ATP-site T315I without ponatinib's vascular thrombosis, and outperforms standard TKIs in 1L CML (ASC4FIRST: 48-wk MMR 67.7% vs 49.0%). Rare STAMP resistance mutations (A337V, P465S, V468F) remain fully sensitive to ATP-site TKIs.",
    relatedRoutes: [
      { hash: "#driver/bcr_abl", label: "Driver #21: BCR-ABL" }
    ],
    refs: ["PMID:34407542", "PMID:38820078", "NCT04971226", "PDB:2HYY"]
  },

  // =========================================================================
  // PART II — FLAGSHIP DRUGS, BIOLOGICS, CELL THERAPIES & FAILURES (83 ENTRIES)
  // =========================================================================
  {
    id: "drug-rezatapopt",
    term: "Rezatapopt (PC14586)",
    aliases: ["rezatapopt", "PC14586"],
    caseSensitive: false,
    category: "Allele-Specific Structural Folding Corrector",
    specs: "Oral small molecule · TP53 Y220C (~150 Å³ hydrophobic crevice) · PMV Pharmaceuticals · Phase 1/2 PYNNACLE",
    plainSummary: "An oral pill engineered to fit into the tiny ~150 Å³ dent carved by the TP53 Y220C mutation, stabilizing the mutant protein's 3D fold so it snaps back into a functional DNA-binding tetramer.",
    hardcoreMechanism: "Binds selectively with nanomolar affinity inside the solvent-exposed ~150 Å³ hydrophobic cavity created when Tyr220 is replaced by Cys220 in p53's β-sandwich DNA-binding domain. By restoring ~3–4 kcal/mol of thermodynamic folding stability (reversing the ~8 °C melting-temperature drop from ~45 °C to ~36 °C), rezatapopt converts unfolded Y220C p53 back into its wild-type tetramer conformation to re-activate p21 (CDKN1A) and PUMA transcription.",
    clinicalEngineering: "First clean human proof-of-concept that a mutated tumor-suppressor protein can be refolded in patients: Phase 1 PYNNACLE (NCT04585750, NEJM 2026, n=77) achieved 20% overall ORR and 30% ORR in KRAS-wild-type solid tumors at ≥1150 mg QD (RP2D 2000 mg QD with food), with responses across ovarian, breast, and other solid tumors. Side effects: nausea (58%), vomiting (44%), elevated blood creatinine (39%), fatigue (39%), anemia (36%, Grade ≥3 16%), and transient AST/ALT elevations (improved with food; 3% TRAE discontinuation). Strictly limited to ~1% Y220C allele and KRAS-WT tumors.",
    relatedRoutes: [
      { hash: "#driver/tp53", label: "Driver #01: TP53 (3D Y220C Structure)" }
    ],
    refs: ["PMID:41740031", "PMID:39945593", "PMID:40932470", "NCT04585750", "PDB:8DC8"]
  },
  {
    id: "drug-eprenetapopt",
    term: "Eprenetapopt (APR-246)",
    aliases: ["eprenetapopt", "APR-246"],
    caseSensitive: false,
    category: "Cysteine-Reactive Prodrug (Cautionary Failure)",
    specs: "IV prodrug → methylene quinuclidinone (MQ) · Aprea Therapeutics · Failed Phase 3 MDS (NCT03745716)",
    plainSummary: "A thiol-reactive prodrug billed as a broad mutant-p53 reactivator that looked promising in small single-arm leukemia studies—but missed its randomized Phase 3 primary endpoint because its chemistry hits cellular glutathione promiscuously.",
    hardcoreMechanism: "Spontaneously converts at physiological pH into methylene quinuclidinone (MQ), a reactive Michael acceptor that covalently modifies cysteines in p53's DNA-binding domain (Cys124, Cys277) while simultaneously reacting broadly with cellular thiols, depleting glutathione, and inhibiting thioredoxin reductase (TrxR1) to induce oxidative stress and ferroptosis.",
    clinicalEngineering: "Early single-arm Phase 1b/2 CR rates (~40–50%) with azacitidine in TP53-mutant MDS/AML failed to replicate in randomized Phase 3 MDS (NCT03745716): CR rate 33.3% vs 22.4% for azacitidine alone (p=0.13, missed primary endpoint). Dose-limiting toxicity is reversible CNS neurotoxicity (dizziness, ataxia, tremor, confusion), alongside febrile neutropenia, nausea/vomiting, and cytopenias—teaching that promiscuous thiol reactivity cannot substitute for precision structural binding.",
    relatedRoutes: [
      { hash: "#driver/tp53", label: "Driver #01: TP53" }
    ],
    refs: ["PMID:33449813", "PMID:40657305", "NCT03745716"]
  },
  {
    id: "drug-h2-scdb",
    term: "H2-scDb (TP53 R175H TCR-Mimic)",
    aliases: ["H2-scDb"],
    caseSensitive: true,
    category: "pMHC-Targeting TCR-Mimic Bispecific",
    specs: "Single-chain diabody (~55 kDa) · TP53 R175H (HMTEVVRHC / HLA-A*02:01) × CD3 · Johns Hopkins / Preclinical",
    plainSummary: "An engineered miniature antibody that acts like a T-cell receptor, spotting just 1 to 3 copies of the mutant p53 R175H peptide displayed on a cancer cell's HLA billboard and summoning killer T-cells.",
    hardcoreMechanism: "Exploits intracellular proteasomal processing of abundant unfolded mutant p53 R175H, which yields the cancer-exclusive peptide HMTEVVRHC loaded onto HLA-A*02:01. H2-scDb links a phage-selected ultra-high-affinity TCR-mimic scFv specific for the mutant His175 residue directly to an anti-CD3 scFv, triggering T-cell cytolysis even at extraordinarily sparse epitope density (~1–3 pMHC copies per cell).",
    clinicalEngineering: "Achieved dramatic tumor regressions in mouse xenografts (Hsiue et al., Science 2021) and inspired Co-STAR and CAR-T pMHC platforms (2024–2026), proving a broken intracellular tumor suppressor can serve as a cancer-exclusive ID flag. Major translational hurdles include strict HLA-A*02:01 allele restriction, stringent screening against cross-reactive healthy self-peptides, CRS risk, and tumor escape via MHC-I/HLA LOH.",
    relatedRoutes: [
      { hash: "#driver/tp53", label: "Driver #01: TP53" },
      { hash: "#foundations/nextgen-modalities", label: "Ch. 6: ImmTACs & pMHC Bispecifics" }
    ],
    refs: ["PMID:33649166", "PMID:38985855", "PMID:41542775"]
  },
  {
    id: "drug-idasanutlin",
    term: "Idasanutlin (RG7388)",
    aliases: ["idasanutlin"],
    caseSensitive: false,
    category: "MDM2–p53 PPI Antagonist (Cautionary Failure)",
    specs: "Oral small molecule · WT TP53 only · Roche · Failed Phase 3 MIRROS in AML (NCT02545283)",
    plainSummary: "An oral pill that blocks MDM2 from destroying healthy wild-type p53—mechanistically useless in TP53-mutant cancers and defeated in Phase 3 leukemia by severe bone-marrow suppression.",
    hardcoreMechanism: "Occupies the deep hydrophobic p53-binding cleft on the E3 ubiquitin ligase MDM2, liberating wild-type p53 from continuous proteasomal degradation so p53 accumulates and triggers p21 arrest or PUMA/BAX apoptosis. Completely inactive when TP53 itself is mutated or deleted.",
    clinicalEngineering: "Failed randomized Phase 3 MIRROS in relapsed/refractory AML (NCT02545283; no overall survival benefit over cytarabine alone). Exposed the classic on-target physiological ceiling of systemic MDM2 blockade: activating wild-type p53 in healthy bone-marrow megakaryocytes and intestinal crypts causes delayed Grade 3/4 thrombocytopenia, neutropenia, anemia, and severe GI toxicity while selecting for emergent TP53-mutant escape clones.",
    relatedRoutes: [
      { hash: "#driver/tp53", label: "Driver #01: TP53" }
    ],
    refs: ["PMID:35413116", "NCT02545283"]
  },
  {
    id: "drug-brigimadlin",
    term: "Brigimadlin (BI 907828)",
    aliases: ["brigimadlin", "BI 907828"],
    caseSensitive: false,
    category: "MDM2–p53 PPI Antagonist (Cautionary Failure)",
    specs: "Oral high-potency MDM2 antagonist · MDM2-amplified WT TP53 · Boehringer Ingelheim · Missed Phase 2/3 Brightline-1",
    plainSummary: "A highly potent oral MDM2 blocker tested in MDM2-amplified liposarcoma that generated real tumor shrinkages yet missed its primary Phase 2/3 progression-free survival endpoint against doxorubicin.",
    hardcoreMechanism: "Ultra-potent oral small molecule binding the hydrophobic p53-recognition groove of MDM2 with long target residence time, designed for intermittent dosing (e.g., every 3 weeks) to stabilize wild-type p53 selectively in MDM2-amplified, TP53-wild-type tumors such as dedifferentiated liposarcoma (DDLPS).",
    clinicalEngineering: "In Phase 2/3 Brightline-1 (NCT05218499) in 1L advanced DDLPS, brigimadlin achieved 8.4-month mPFS and 22.3% ORR but missed its primary PFS endpoint against a stronger-than-expected doxorubicin comparator arm. Like idasanutlin (MIRROS) and milademetan (MANTRA), dose intensity remained bounded by on-target megakaryocyte p53 activation causing delayed Grade 3/4 thrombocytopenia, neutropenia, nausea, and fatigue.",
    relatedRoutes: [
      { hash: "#driver/tp53", label: "Driver #01: TP53" }
    ],
    refs: ["PMID:42599166", "PMID:41793151", "NCT05218499"]
  },
  {
    id: "drug-sotorasib",
    term: "Sotorasib (Lumakras / AMG 510)",
    aliases: ["sotorasib", "AMG 510", "Lumakras"],
    caseSensitive: false,
    category: "1st-Gen Covalent KRAS G12C(OFF) Inhibitor",
    specs: "Oral small molecule · GDP-bound KRAS G12C Switch-II pocket · Amgen · FDA Approved (2021 NSCLC; + panitumumab CRC)",
    plainSummary: "The historic first FDA-approved KRAS drug: an oral pill that slips into the hidden Switch-II crevice of inactive KRAS G12C and welds onto mutant Cys12 to lock the switch OFF.",
    hardcoreMechanism: "Binds the cryptic Switch-II pocket of inactive GDP-bound KRAS G12C (PDB 6OIM) and uses an acrylamide electrophile to form an irreversible covalent thioether bond with the mutant Cys12 sulfur atom, trapping KRAS G12C permanently in its GDP-bound OFF state and halting SOS1 nucleotide exchange and RAF activation.",
    clinicalEngineering: "Earned FDA accelerated approval (2021) in KRAS G12C NSCLC via CodeBreaK 100 (ORR 37%, mPFS 6.8 mo); Phase 3 CodeBreaK 200 vs docetaxel improved PFS (5.6 vs 4.5 mo, HR 0.66) without OS advantage; FDA approved sotorasib + panitumumab in KRAS G12C CRC (CodeBreaK 300). Side effects: diarrhea, musculoskeletal pain, nausea, fatigue, and Grade 3/4 hepatotoxicity (ALT/AST spikes worsened after recent anti-PD-1). Restricted strictly to G12C and limited by RTK/WT-RAS rebound and Y96D resistance.",
    relatedRoutes: [
      { hash: "#driver/kras", label: "Driver #02: KRAS / NRAS (3D 6OIM)" }
    ],
    refs: ["PMID:24256730", "PMID:34096690", "PMID:36764316", "NCT03600883", "NCT04303780", "PDB:6OIM"]
  },
  {
    id: "drug-adagrasib",
    term: "Adagrasib (Krazati / MRTX849)",
    aliases: ["adagrasib", "MRTX849", "Krazati"],
    caseSensitive: false,
    category: "1st-Gen Covalent KRAS G12C(OFF) Inhibitor",
    specs: "Oral small molecule · t1/2 ~23 h · CNS-penetrant · GDP-bound KRAS G12C · Mirati / BMS · FDA Approved",
    plainSummary: "A brain-penetrant covalent KRAS G12C pill with a long ~23-hour half-life, FDA approved in G12C lung cancer and alongside cetuximab in G12C colorectal cancer.",
    hardcoreMechanism: "Irreversibly alkylates mutant Cys12 inside the Switch-II pocket of GDP-bound KRAS G12C, maintaining sustained target coverage across its ~23-hour half-life and penetrating the blood-brain barrier to suppress intracranial G12C metastases.",
    clinicalEngineering: "FDA approved in KRAS G12C NSCLC (KRYSTAL-1 ORR 43%, CNS ORR ~33–42%; confirmed PFS superiority over docetaxel in Phase 3 KRYSTAL-12, NCT04685135) and with cetuximab in KRAS G12C CRC (ORR ~34%). Cleaner hepatotoxicity profile in PD-1 combinations than sotorasib, but still bounded by G12C exclusivity and polyclonal acquired resistance (Y96D, R68S, RTK/MET/BRAF bypass). Side effects: nausea, diarrhea, vomiting, fatigue, QTc prolongation, and reversible creatinine/ALT elevations.",
    relatedRoutes: [
      { hash: "#driver/kras", label: "Driver #02: KRAS / NRAS" }
    ],
    refs: ["PMID:35658005", "PMID:34161704", "PMID:33824136", "NCT03785249", "NCT04685135"]
  },
  {
    id: "drug-daraxonrasib",
    term: "Daraxonrasib (RASONQUE / RMC-6236)",
    aliases: ["daraxonrasib", "RASONQUE", "RMC-6236"],
    caseSensitive: false,
    category: "Pan-RAS(ON) Tri-Complex Molecular Glue",
    specs: "Oral bRo5 macrocyclic molecular glue · Cyclophilin A + Active GTP-bound RAS(ON) · Revolution Medicines · FDA Approved Aug 26, 2026",
    plainSummary: "A breakthrough oral molecular glue approved in August 2026 for pancreatic cancer: instead of hunting for a pocket on KRAS, it recruits abundant intracellular Cyclophilin A to form a steric clamp over active GTP-bound RAS across G12D, G12V, G12R, and G12C.",
    hardcoreMechanism: "Binds abundant cytosolic chaperone Cyclophilin A (CypA) first, sculpting a composite protein–drug neo-interface that clamps directly onto the Switch-I/II effector lobe of active GTP-bound RAS(ON) across KRAS, NRAS, and HRAS (covering G12D, G12V, G12R, G12C, Q61X, and WT RAS). This tri-complex sterically blocks RAF effector docking without needing a cysteine hook or a pre-existing pocket on RAS.",
    clinicalEngineering: "FDA approved August 26, 2026 for previously treated metastatic pancreatic ductal adenocarcinoma after Phase 3 RASolute 302 (NCT06625320) doubled median overall survival vs chemotherapy; advancing in 1L PDAC Phase 3 (NCT07491445), NSCLC, CRC, and orthogonal escape combos (+ zolucatetide, + TNG462, + TEADi). Solves both non-cysteine alleles and adaptive WT HRAS/NRAS rebound simultaneously. Main side effects are on-target WT RAS epithelial toxicities: acneiform/maculopapular rash (manageable with prophylaxis), stomatitis, diarrhea, nausea, vomiting, and fatigue.",
    relatedRoutes: [
      { hash: "#driver/kras", label: "Driver #02: KRAS / NRAS (3D Tri-Complex 8TBM)" },
      { hash: "#foundations/physics-walls", label: "Ch. 9: 4 Physics Walls & 2026 Breakthroughs" }
    ],
    refs: ["PMID:38589574", "PMID:38593348", "NCT06625320", "NCT05379985", "NCT07491445", "PDB:8TBM"]
  },
  {
    id: "drug-mrtx1133",
    term: "MRTX1133",
    aliases: ["MRTX1133"],
    caseSensitive: true,
    category: "Non-Covalent KRAS G12D Inhibitor (Cautionary Failure)",
    specs: "Non-covalent Switch-II salt-bridge binder · KRAS G12D · Mirati / BMS · Terminated in Phase 1 (NCT05737706)",
    plainSummary: "A picomolar non-covalent pill that proved chemists can grab mutant KRAS G12D via a salt bridge in mouse pancreatic tumors—yet halted in Phase 1 human trials because its polarity crippled oral absorption.",
    hardcoreMechanism: "Binds the KRAS Switch-II pocket non-covalently with picomolar affinity by forming a direct electrostatic salt bridge with the negatively charged mutant Asp12 carboxylate, engaging both GDP- and GTP-bound states without requiring a covalent cysteine bond.",
    clinicalEngineering: "Delivered dramatic preclinical regressions in G12D PDAC models (Nat Med 2022), but its Phase 1 human trial (NCT05737706) was terminated early due to poor oral bioavailability and unfavorable human pharmacokinetic exposure caused by high molecular weight and polar surface area—illustrating how ADME/absorption physics can derail a biochemically stellar binder.",
    relatedRoutes: [
      { hash: "#driver/kras", label: "Driver #02: KRAS / NRAS" },
      { hash: "#foundations/drug-engineering", label: "Ch. 5: Oral Pill & ADME Physics" }
    ],
    refs: ["PMID:36216931", "NCT05737706"]
  },
  {
    id: "drug-zolucatetide",
    term: "Zolucatetide (FOG-001)",
    aliases: ["zolucatetide", "FOG-001"],
    caseSensitive: false,
    category: "Cell-Penetrating Stapled Helicon Peptide",
    specs: "IV hydrocarbon-stapled α-helical peptide (~2.8 nm, ~2–3 kDa) · Direct β-catenin:TCF4 PPI blocker · Parabilis Medicines · Phase 3 Dec 2026",
    plainSummary: "A hydrocarbon-stapled helical peptide engineered over a decade to cross cell membranes, enter the nucleus, and directly block the flat β-catenin:TCF transcription interface—achieving 72–74% responses in desmoid tumors.",
    hardcoreMechanism: "All-hydrocarbon ring-closing metathesis (RCM) stapling locks a ~2.8 nm α-helix into its bioactive shape, optimized via thousands of display/SAR variants (CAPA/NanoBiT cytosolic escape vs hemolysis/renal lysis) to enter cells, escape endosomes, and grip the broad ~4,800 Å² Armadillo-repeat groove of nuclear β-catenin. Physically displaces TCF4/LEF1 transcription factors while sparing E-cadherin membrane adhesion.",
    clinicalEngineering: "Bypassed broken APC and mutated CTNNB1 directly at the nuclear bottleneck: in Phase 1/2 (NCT05919264), delivered 72–74% ORR in CTNNB1-mutant desmoid tumors (far exceeding indirect γ-secretase inhibitor nirogacestat's 41% ORR without its ~75% ovarian toxicity), launched registrational Phase 3 on Dec 17, 2026, and entered CRC combinations with daraxonrasib. Side effects: manageable IV GI symptoms (nausea, diarrhea), fatigue, and monitored bone/electrolyte homeostasis—cleaner gut-crypt window than Tankyrase blockers.",
    relatedRoutes: [
      { hash: "#driver/ctnnb1", label: "Driver #04: CTNNB1 (β-Catenin)" },
      { hash: "#driver/apc", label: "Driver #03: APC" },
      { hash: "#foundations/drug-engineering", label: "Ch. 5: Helicon Stapling & SAR" }
    ],
    refs: ["PMID:42456177", "PMID:11136974", "NCT05919264", "PDB:1JDH"]
  },
  {
    id: "drug-alpelisib",
    term: "Alpelisib (Piqray / BYL719)",
    aliases: ["alpelisib", "BYL719", "Piqray"],
    caseSensitive: false,
    category: "1st-Gen Isoform-Selective Orthosteric PI3Kα Inhibitor",
    specs: "Oral ATP-competitive p110α inhibitor (~50× α-selective) · Novartis · FDA Approved (2019, SOLAR-1)",
    plainSummary: "The first FDA-approved PI3Kα-selective pill for PIK3CA-mutant breast cancer—proving isoform selectivity works, but hitting wild-type liver PI3Kα equally and causing severe insulin-surge hyperglycemia.",
    hardcoreMechanism: "Reversibly occupies the deep ATP-binding cleft of p110α (PDB 4JPS) with ~50× selectivity over β/γ/δ isoforms, avoiding pan-PI3K neuropsychiatric and δ-colitis toxicity—yet cannot distinguish mutant (H1047R/E545K) from wild-type p110α because their orthosteric ATP pockets are structurally identical.",
    clinicalEngineering: "FDA approved (2019) + fulvestrant in PIK3CA-mutant HR+/HER2− breast cancer after Phase 3 SOLAR-1 (NCT02437318, NEJM 2019: mPFS 11.0 vs 5.7 mo, HR 0.65; OS trend 39.3 vs 31.4 mo NS). Inhibiting hepatic/muscle WT p110α blocks GLUT4 glucose uptake and triggers a 5–20× pancreatic insulin surge (Hopkins et al., Nature 2018), driving 64% any-grade and 37% Grade 3/4 hyperglycemia, severe rash, diarrhea, stomatitis, and ~25% toxicity discontinuation.",
    relatedRoutes: [
      { hash: "#driver/pik3ca", label: "Driver #05: PIK3CA (3D 4JPS)" }
    ],
    refs: ["PMID:31091374", "PMID:30051890", "NCT02437318", "PDB:4JPS"]
  },
  {
    id: "drug-inavolisib",
    term: "Inavolisib (Itovebi / GDC-0077)",
    aliases: ["inavolisib", "GDC-0077", "Itovebi"],
    caseSensitive: false,
    category: "PI3Kα Inhibitor & Selective Mutant-p110α Degrader",
    specs: "Oral >300× α-selective orthosteric PI3Kα inhibitor/degrader · Genentech / Roche · FDA Approved Oct 2024 (INAVO120)",
    plainSummary: "An ultra-selective PI3Kα pill that also selectively tags mutated p110α for proteasomal destruction—clean enough to pair upfront with palbociclib and fulvestrant and deliver the first overall survival win in PI3Kα breast cancer.",
    hardcoreMechanism: "Binds the p110α ATP pocket with >300× selectivity over β/γ/δ and exploits conformational instability of mutated p110α to induce selective ubiquitin-proteasome degradation of the mutant catalytic subunit, creating a wider cellular therapeutic window over wild-type p110α than alpelisib.",
    clinicalEngineering: "FDA approved October 2024 for 1L endocrine-resistant PIK3CA-mutant HR+/HER2− advanced breast cancer based on Phase 3 INAVO120 (NCT04191499, NEJM 2024 & 2025): triplet inavolisib + palbociclib + fulvestrant doubled mPFS (15.0 vs 7.3 mo, HR 0.43) and extended overall survival (34.0 vs 27.0 mo, HR 0.67). Side effects: neutropenia (with palbociclib), hyperglycemia (59% any grade, ~6% Grade 3/4), stomatitis (51%), diarrhea (48%), and mild rash.",
    relatedRoutes: [
      { hash: "#driver/pik3ca", label: "Driver #05: PIK3CA" }
    ],
    refs: ["PMID:39476340", "PMID:40454641", "NCT04191499"]
  },
  {
    id: "drug-rly-2608",
    term: "RLY-2608 (Zovegalisib)",
    aliases: ["RLY-2608", "zovegalisib"],
    caseSensitive: false,
    category: "Pan-Mutant-Selective Allosteric PI3Kα Inhibitor",
    specs: "Oral allosteric small molecule · Spares WT hepatic p110α · Covers helical E545K & kinase H1047R · Relay Therapeutics · Phase 3 ReDiscover-2",
    plainSummary: "A first-in-class oral allosteric pill discovered with long-timescale molecular dynamics that locks onto mutant PI3Kα (both helical and kinase hotspots) while sparing healthy liver insulin signaling.",
    hardcoreMechanism: "Instead of competing in the conserved ATP cleft, RLY-2608 binds a cryptic allosteric pocket adjacent to the p110α kinase domain that opens selectively across both helical-domain (E542K/E545K) and kinase-domain (H1047R) mutant conformations while sparing wild-type hepatic and muscle p110α—decoupling antitumor PI3K blockade from systemic hyperinsulinemia.",
    clinicalEngineering: "Phase 1/2 ReDiscover (NCT05216432; Varkaris et al., Cancer Discov 2024) demonstrated strong PFS (~9–11+ mo post-CDK4/6i) + fulvestrant while slashing Grade 3+ hyperglycemia down to ~2–3% (vs ~37% for alpelisib) with minimal severe rash; advancing in pivotal Phase 3 ReDiscover-2 vs capivasertib + fulvestrant (NCT06982521). Side effects: mostly Grade 1/2 reversible hyperglycemia, nausea, fatigue, and low-grade creatinine elevation.",
    relatedRoutes: [
      { hash: "#driver/pik3ca", label: "Driver #05: PIK3CA" },
      { hash: "#foundations/pharmacology-resistance", label: "Ch. 8: Therapeutic Windows" }
    ],
    refs: ["PMID:37916956", "NCT05216432", "NCT06982521"]
  },
  {
    id: "drug-tersolisib",
    term: "Tersolisib (STX-478 / LY4064809)",
    aliases: ["tersolisib", "STX-478", "LY4064809"],
    caseSensitive: false,
    category: "H1047X Mutant-Selective Allosteric PI3Kα Inhibitor",
    specs: "Oral CNS-penetrant allosteric small molecule · >14× H1047X vs WT selectivity · Scorpion / Eli Lilly · Phase 3 (NCT07174336)",
    plainSummary: "A brain-penetrant allosteric PI3Kα pill engineered specifically for H1047R/L kinase-domain mutations, sparing wild-type glucose metabolism so severe hyperglycemia and rash virtually vanish.",
    hardcoreMechanism: "Occupies a mutant-deformed allosteric pocket induced by exon 20 kinase-domain H1047R/L substitutions with >14× selectivity over wild-type p110α, shutting down tumor PIP3/AKT signaling across the blood-brain barrier while leaving hepatic and skeletal-muscle GLUT4 insulin physiology undisturbed.",
    clinicalEngineering: "Delivered high clinical ORR and virtually absent Grade 3/4 hyperglycemia or rash across breast, gynecologic, and HNSCC Phase 1/2 cohorts—driving Eli Lilly's acquisition of Scorpion Therapeutics in early 2025—and entered pivotal Phase 3 (NCT07174336). Trade-off vs pan-mutant RLY-2608: narrower activity in exon 9 helical (E542K/E545K) mutants. Side effects: fatigue, mild nausea, and mostly Grade 1 hyperglycemia.",
    relatedRoutes: [
      { hash: "#driver/pik3ca", label: "Driver #05: PIK3CA" }
    ],
    refs: ["PMID:37623743", "NCT07174336"]
  },
  {
    id: "drug-osimertinib",
    term: "Osimertinib (Tagrisso / AZD9291)",
    aliases: ["osimertinib", "Tagrisso", "AZD9291"],
    caseSensitive: false,
    category: "3rd-Gen Mutant-Selective Covalent EGFR TKI",
    specs: "Oral Ro5 small molecule · >100× mutant (Ex19del/L858R/T790M) vs WT EGFR · High CNS Kp,uu · AstraZeneca · FDA Approved",
    plainSummary: "The gold-standard third-generation EGFR lung cancer pill: it cleanly crosses into the brain, defeats T790M gatekeeper resistance, and spares wild-type skin/gut EGFR over 100-fold better than older pills.",
    hardcoreMechanism: "Pyrimidine-core oral kinase inhibitor engineered to fit bulky Met790 inside the T790M-mutant ATP pocket while forming an irreversible covalent bond with Cys797 (PDB 6JX0). Achieves >100× biochemical/cellular selectivity for sensitizing (exon 19 del, L858R) and T790M EGFR over wild-type EGFR, combined with low P-gp efflux for high unbound brain-to-plasma CNS exposure (Kp,uu).",
    clinicalEngineering: "Backbone across stages: FLAURA (NEJM 2018: mPFS 18.9 vs 10.2 mo, mOS 38.6 vs 31.8 mo vs 1st-gen TKIs), FLAURA2 (+ chemo, mPFS 25.5 mo), and adjuvant ADAURA (NEJM 2020, major DFS/OS gains). Resistance arises via C797S (losing the Cys797 anchor), MET amplification, or neuroendocrine SCLC transformation. Side effects: mild-to-moderate acneiform rash, dry skin, paronychia, diarrhea, stomatitis, and rare (~3–4%) ILD or QTc/cardiomyopathy.",
    relatedRoutes: [
      { hash: "#driver/egfr", label: "Driver #06: EGFR (3D 6JX0)" },
      { hash: "#foundations/drug-engineering", label: "Ch. 5: Oral Pill & BBB Physics" }
    ],
    refs: ["PMID:29151359", "PMID:37937763", "PMID:32955177", "PMID:27435396", "NCT02296125", "PDB:6JX0"]
  },
  {
    id: "drug-amivantamab",
    term: "Amivantamab (Rybrevant)",
    aliases: ["amivantamab", "Rybrevant"],
    caseSensitive: false,
    category: "Fc-Enhanced EGFR × MET Bispecific Antibody",
    specs: "Fully human IgG1 bispecific mAb (~150 kDa) · Extracellular EGFR + MET · Johnson & Johnson · FDA Approved (MARIPOSA / PAPILLON)",
    plainSummary: "A two-armed antibody that grabs both EGFR and its #1 escape partner MET on the outside of lung cancer cells—pulling both receptors inside for destruction and recruiting immune cells to beat osimertinib alone on survival.",
    hardcoreMechanism: "Simultaneously binds extracellular domains of EGFR and MET on tumor cells, blocking ligand docking, inducing receptor co-internalization and lysosomal degradation, and leveraging low-fucose Fc engineering to recruit NK cells and macrophages for FcγRIIIa-mediated ADCC and trogocytosis—preemptively extinguishing MET amplification bypass.",
    clinicalEngineering: "FDA approved across 1L EGFR exon 20 insertions + chemo (PAPILLON, NEJM 2023: mPFS 11.4 vs 6.7 mo), 1L classical EGFR-mutant NSCLC + lazertinib (MARIPOSA, NEJM 2024 & 2025: beat osimertinib monotherapy on PFS [23.7 vs 16.6 mo] and overall survival), and post-osimertinib + chemo (MARIPOSA-2). Subcutaneous formulation sharply cuts infusion reactions. Trade-off: heavier dermatologic rash/paronychia, MET-driven hypoalbuminemia/edema, and venous thromboembolism (VTE with lazertinib requiring prophylactic anticoagulation).",
    relatedRoutes: [
      { hash: "#driver/egfr", label: "Driver #06: EGFR" }
    ],
    refs: ["PMID:38924756", "PMID:40923797", "PMID:37870976", "PMID:38857463", "NCT04487080", "NCT04538664"]
  },
  {
    id: "drug-cetuximab",
    term: "Cetuximab (Erbitux)",
    aliases: ["cetuximab", "Erbitux"],
    caseSensitive: false,
    category: "Anti-EGFR Extracellular Monoclonal Antibody",
    specs: "Chimeric IgG1 mAb (~150 kDa) · EGFR extracellular Domain III · Eli Lilly / Merck KGaA · FDA Approved (CRC & HNSCC)",
    plainSummary: "A foundational chimeric antibody that caps the outside of wild-type EGFR—useless alone when KRAS is mutated, yet indispensable in colorectal cancer to slam shut the EGFR rebound loop during BRAF or KRAS G12C therapy.",
    hardcoreMechanism: "Binds extracellular Domain III of EGFR, sterically blocking EGF/TGF-α ligand engagement, locking the receptor in its tethered inactive state to prevent dimerization, promoting receptor internalization, and recruiting Fc-mediated ADCC.",
    clinicalEngineering: "FDA-approved workhorse in left-sided KRAS/NRAS/BRAF-WT metastatic CRC (CRYSTAL, NEJM 2009) and HNSCC, and essential partner to block colonic EGFR feedback in BRAF V600E CRC (BEACON; BREAKWATER 1L + encorafenib + mFOLFOX6 hitting ~61% ORR) and KRAS G12C CRC (+ adagrasib). Side effects: classic on-target WT keratinocyte acneiform rash (>80%), renal hypomagnesemia, paronychia, diarrhea, and chimeric-antibody infusion hypersensitivity.",
    relatedRoutes: [
      { hash: "#driver/egfr", label: "Driver #06: EGFR" },
      { hash: "#driver/braf", label: "Driver #08: BRAF" }
    ],
    refs: ["PMID:19339720", "PMID:31566309", "PMID:40444708"]
  },
  {
    id: "drug-ficerafusp",
    term: "Ficerafusp alfa (BCA101)",
    aliases: ["ficerafusp alfa", "ficerafusp", "BCA101"],
    caseSensitive: false,
    category: "Tumor-Anchored EGFR × TGF-β Trap Bifunctional",
    specs: "Bifunctional IgG1 fusion (~180 kDa) · Anti-EGFR anchored TGF-βRII extracellular trap · Bicara Therapeutics · Phase 2/3 FORTIFI-HN01",
    plainSummary: "A smart two-in-one fusion antibody that uses tumor-dense EGFR as a physical anchor to park a TGF-β cytokine sponge right inside head-and-neck tumors, dissolving fibrotic T-cell barriers locally without systemic trap bleeding.",
    hardcoreMechanism: "Fuses a cetuximab-backbone anti-EGFR IgG1 antibody to the extracellular ligand-trapping domain of TGF-βRII. Unlike leaky systemic PD-L1×TGF-β traps (bintrafusp alfa) that get soaked up by circulating immune cells, high-copy tumor EGFR anchors TGF-β neutralization directly onto the tumor/CAF interface to shut down SMAD-independent fibrotic exclusion and restore CD8+ T-cell entry.",
    clinicalEngineering: "Two-year Phase 1/1b expansion data with pembrolizumab (JCO 2026) delivered deep, durable responses and survival in 1L HPV-negative recurrent/metastatic HNSCC, launching pivotal Phase 2/3 FORTIFI-HN01 (NCT06788990). Side effects: expected EGFR acneiform rash, dry skin, fatigue, hypomagnesemia, and low-grade epistaxis/bleeding—substantially cleaner than first-generation systemic TGF-β traps.",
    relatedRoutes: [
      { hash: "#driver/egfr", label: "Driver #06: EGFR" },
      { hash: "#driver/smad4", label: "Driver #15: SMAD4 / TGF-β" }
    ],
    refs: ["PMID:42102329", "PMID:40643947", "PMID:37074042", "NCT06788990"]
  },
  {
    id: "drug-janx008",
    term: "JANX008 (EGFR-TRACTr)",
    aliases: ["JANX008"],
    caseSensitive: true,
    category: "Protease-Masked EGFR × CD3 TCE (Cautionary Failure)",
    specs: "Protease-activated TRACTr TCE · EGFR × CD3 · Janux Therapeutics · Halted April 2026 (NCT05783622)",
    plainSummary: "A protease-masked EGFR T-cell engager halted in April 2026—proving the picomolar leakage cliff: even a ~99% peptide mask still leaks enough active CD3 killer signal on abundant healthy skin and gut EGFR to breach human safety.",
    hardcoreMechanism: "TRACTr prodrug capping anti-EGFR and anti-CD3 domains behind protease-cleavable peptide masks plus an albumin-binding half-life extender (>100-fold attenuated in blood; released by tumor MMP/matriptase proteases with fast renal clearance of active fragments). Because healthy human skin and GI epithelium express dense wild-type EGFR alongside non-zero basal proteases, ~1% background cleavage still crossed the picomolar CD3 activation threshold.",
    clinicalEngineering: "Phase 1 (NCT05783622) showed sporadic early tumor signals but was halted/deprioritized in April 2026 due to a narrow therapeutic window driven by on-target WT EGFR skin toxicity, GI/mucosal inflammation, and CRS—accelerating the field's pivot to double-masked architectures (JANX014) and cleaner intracellular pMHC targets.",
    relatedRoutes: [
      { hash: "#driver/egfr", label: "Driver #06: EGFR" },
      { hash: "#foundations/nextgen-modalities", label: "Ch. 6: Masked TCEs & Picomolar Cliff" }
    ],
    refs: ["NCT05783622"]
  },
  {
    id: "drug-janx007",
    term: "JANX007 (PSMA-TRACTr)",
    aliases: ["JANX007"],
    caseSensitive: true,
    category: "Protease-Masked PSMA × CD3 T-Cell Engager",
    specs: "Protease-activated TRACTr TCE · PSMA × CD3 · Janux Therapeutics · Phase 1 ENGAGER-PSMA-01 (NCT05519449)",
    plainSummary: "A protease-masked prostate-cancer T-cell engager proving that masking works cleanly when paired with a restricted target like PSMA—taming blood cytokine storm while achieving ~30% responses and advancing into CD28 Signal-2 combinations.",
    hardcoreMechanism: "Steric peptide masking plus an albumin-binding half-life extender holds CD3 engagement >100-fold silent in systemic blood above the 60 kDa renal cutoff; inside the protease-rich mCRPC tumor microenvironment, cleavage releases active PSMA × CD3 TCE to lyse PSMA+ cells (independent of AR-V7 or MHC-I) while any escaped active drug clears rapidly through the kidneys.",
    clinicalEngineering: "In Phase 1 ENGAGER-PSMA-01 (NCT05519449), dramatically reduced severe CRS while preserving antitumor activity (~30% ORR in mCRPC)—contrasting sharply with JANX008 on abundant EGFR. Now advancing into Signal 1 + Signal 2 combination with the conditionally active PSMA × CD28 bispecific JANX013 (NCT07813637) and double-masked follow-on JANX014.",
    relatedRoutes: [
      { hash: "#foundations/nextgen-modalities", label: "Ch. 6: Masked TCEs & Signal 2" },
      { hash: "#driver/ar", label: "Driver #20: AR (PSMA Bypass)" }
    ],
    refs: ["NCT05519449", "NCT07813637"]
  },
  {
    id: "drug-omo-103",
    term: "OMO-103 (Omomyc)",
    aliases: ["OMO-103", "Omomyc"],
    caseSensitive: false,
    category: "Cell-Penetrating Dominant-Negative Mini-Protein",
    specs: "91-aa IV recombinant bHLH-LZ mini-protein · Direct MYC:MAX disruptor · Peptomyc S.L. · Phase 1b/2",
    plainSummary: "A 91-amino-acid mini-protein carrying four engineered mutations in MYC's leucine zipper that enters tumor nuclei, traps MYC and MAX away from DNA, and shattered twenty years of fear that blocking MYC would destroy healthy gut and marrow.",
    hardcoreMechanism: "Directly mimics MYC's C-terminal basic helix-loop-helix leucine zipper (bHLH-LZ) with four point mutations that enable cell penetration, nuclear entry, and competitive homodimerization/heterodimerization with MYC and MAX—sequestering active MYC:MAX heterodimers off chromatin E-box promoters globally without requiring a small-molecule pocket.",
    clinicalEngineering: "First-in-human Phase 1 (NCT04808362, Garralda et al., Nat Med 2024, n=22) confirmed on-target MYC transcriptional shutdown in patient biopsies, durable disease stabilization (8/19 evaluable SD; 1 pancreatic patient with minor shrinkage), and remarkably mild toxicity (predominantly Grade 1 infusion reactions and mild fatigue, minimal marrow/GI toxicity)—now advancing in Phase 1b PDAC (+ gemcitabine/nab-paclitaxel, NCT06059001) and Phase 2 osteosarcoma (NCT06650514).",
    relatedRoutes: [
      { hash: "#driver/myc", label: "Driver #07: MYC (3D MYC:MAX)" }
    ],
    refs: ["PMID:38321218", "PMID:39972241", "NCT04808362", "NCT06059001", "NCT06650514", "PDB:1NKP"]
  },
  {
    id: "drug-vemurafenib",
    term: "Vemurafenib (Zelboraf / PLX4032)",
    aliases: ["vemurafenib", "Zelboraf", "PLX4032"],
    caseSensitive: false,
    category: "1st-Gen Type-I½ BRAF V600E Monomer Inhibitor",
    specs: "Oral FBDD-grown small molecule · αC-out, DFG-in BRAF V600E monomer · Plexxikon / Roche · FDA Approved (2011, BRIM-3)",
    plainSummary: "The pioneering fragment-grown melanoma pill that produced dramatic tumor shrinkages in BRAF V600E patients within two weeks—while exposing paradoxical RAF dimer activation that sprouted benign skin tumors.",
    hardcoreMechanism: "Grown via Fragment-Based Drug Discovery from a ~200 µM 7-azaindole fragment into a potent αC-helix-out, DFG-in (Type-I½) ATP-competitive inhibitor of monomeric BRAF V600E (PDB 3OG7). Because pushing the αC-helix outward creates negative allostery against occupying the second protomer of a RAF dimer, vemurafenib paradoxically transactivates wild-type CRAF in RAS-active keratinocytes and Class II BRAF-dimer tumors.",
    clinicalEngineering: "FDA approved (2011) after Phase 3 BRIM-3 (NCT01006980, NEJM 2011: 48% ORR vs 5% dacarbazine), later paired with MEK inhibitor cobimetinib (coBRIM, NEJM 2014). Monotherapy exposed rapid ~6-month resistance (p61 splice variants, NRAS/MEK mutations) and hallmark toxicities: paradoxical cutaneous squamous cell carcinoma/keratoacanthoma (~18–20% monotherapy), severe UVA photosensitivity, arthralgia, rash, and QTc prolongation.",
    relatedRoutes: [
      { hash: "#driver/braf", label: "Driver #08: BRAF (3D 3OG7)" },
      { hash: "#foundations/discovery-antibodies", label: "Ch. 4: Fragment-Based Drug Discovery" }
    ],
    refs: ["PMID:21639808", "PMID:20823850", "PMID:20179705", "NCT01006980", "PDB:3OG7"]
  },
  {
    id: "drug-encorafenib",
    term: "Encorafenib (Braftovi)",
    aliases: ["encorafenib", "Braftovi"],
    caseSensitive: false,
    category: "Long-Residence Type-I½ BRAF V600E Inhibitor",
    specs: "Oral small molecule · >30 h target residence half-life · Pfizer (Array BioPharma) · FDA Approved (Melanoma & BRAF V600E CRC)",
    plainSummary: "A high-potency BRAF V600E pill with an unusually sticky >30-hour residence time on the kinase—anchoring both melanoma BRAF+MEK therapy and the breakthrough BREAKWATER colorectal cancer regimen with cetuximab.",
    hardcoreMechanism: "Type-I½ (αC-out, DFG-in) ATP-competitive BRAF V600E inhibitor distinguished by an ultra-long dissociation half-life (>30 hours), sustaining deep target inhibition. Paired vertically with MEK inhibitor binimetinib in melanoma (blocking paradoxical skin ERK activation) or paired horizontally with anti-EGFR cetuximab in CRC to shut off colonic EGFR → RAS → CRAF dimer feedback.",
    clinicalEngineering: "In melanoma (COLUMBUS, Lancet Oncol 2018), encorafenib + binimetinib achieved 14.9-mo mPFS and 33.6-mo mOS with much lower pyrexia (~18%) than dabrafenib + trametinib (~50%). In BRAF V600E mCRC, BEACON (NEJM 2019: mOS 9.3 vs 5.9 mo) earned FDA approval, and 1L Phase 3 BREAKWATER (+ cetuximab + mFOLFOX6, NEJM 2025) boosted ORR to ~61% vs 40% chemo with significant PFS and OS gains. Side effects: anti-EGFR rash/diarrhea (CRC), fatigue, nausea, CK elevation, and reversible serous retinopathy (with binimetinib).",
    relatedRoutes: [
      { hash: "#driver/braf", label: "Driver #08: BRAF" }
    ],
    refs: ["PMID:30219628", "PMID:31566309", "PMID:40444708", "NCT01909453", "NCT02928224", "NCT04607421"]
  },
  {
    id: "drug-tovorafenib",
    term: "Tovorafenib (Ojemda / DAY101)",
    aliases: ["tovorafenib", "DAY101", "Ojemda"],
    caseSensitive: false,
    category: "CNS-Penetrant Type-II Pan-RAF Dimer Inhibitor",
    specs: "Oral once-weekly small molecule · αC-in, DFG-out RAF dimer blocker · Day One Biopharmaceuticals · FDA Approved Apr 2024",
    plainSummary: "A brain-penetrant, once-weekly oral pill that locks down BOTH halves of active RAF dimers without triggering paradoxical growth—winning FDA approval for pediatric brain tumors driven by BRAF fusions.",
    hardcoreMechanism: "Type-II (αC-helix-in, DFG-out) ATP-competitive pan-RAF inhibitor that binds both protomers of BRAF homodimers and BRAF:CRAF heterodimers with equal affinity and zero negative allostery—conquering Class II KIAA1549–BRAF fusions and dimers where 1st-gen monomer inhibitors (vemurafenib/dabrafenib) actually accelerated tumor growth.",
    clinicalEngineering: "FDA approved April 2024 for relapsed/refractory pediatric low-grade glioma (pLGG) harboring BRAF fusions/rearrangements or V600 mutations based on Phase 2 FIREFLY-1 (NCT04775485, Nat Med 2024: ~51–67% ORR with durable shrinkage). Convenient once-weekly oral dosing keeps wild-type RAF toxicities manageable in children. Hallmark side effects: hair color changes/depigmentation (~76%, classic on-target WT RAF melanocyte effect), rash, fatigue, CPK elevation, anemia, and monitored growth-velocity slowing.",
    relatedRoutes: [
      { hash: "#driver/braf", label: "Driver #08: BRAF" }
    ],
    refs: ["PMID:37978284", "NCT04775485"]
  },
  {
    id: "drug-palbociclib",
    term: "Palbociclib (Ibrance)",
    aliases: ["palbociclib", "Ibrance"],
    caseSensitive: false,
    category: "Oral CDK4/6 Cell-Cycle Kinase Inhibitor",
    specs: "Oral ATP-competitive CDK4/6 inhibitor · Strictly requires intact RB1 · Pfizer · FDA Approved (HR+/HER2− Breast Cancer)",
    plainSummary: "A blockbuster oral pill that stops Cyclin D–CDK4/6 from unlocking the RB1 brake in hormone-receptor-positive breast cancer—yet serves as the textbook proof of pathway epistasis because it is 100% inert if RB1 is missing.",
    hardcoreMechanism: "Competitively inhibits the ATP cleft of Cyclin D–CDK4 and Cyclin D–CDK6 kinases, maintaining wild-type pRB (RB1) in its active hypophosphorylated state so pRB stays clamped onto E2F1–3 transcription factors and halts G1→S cell-cycle progression. Once RB1 is deleted or mutated, E2F1–3 fires independently of CDK4/6.",
    clinicalEngineering: "Standard of care with endocrine therapy in RB1-intact HR+/HER2− breast cancer (PALOMA-3; plus 1L PIK3CA-mutant triplet INAVO120 with inavolisib + fulvestrant), yet completely inactive in RB1-null SCLC and defeated by emergent polyclonal RB1 loss-of-function mutations (~5–10% of progressing breast cancers). Hallmark side effects: Grade 3–4 neutropenia (~65%, reversible on-target hematopoietic G1 arrest requiring 3-weeks-on / 1-week-off scheduling) and fatigue.",
    relatedRoutes: [
      { hash: "#driver/rb1", label: "Driver #09: RB1" },
      { hash: "#driver/esr1", label: "Driver #19: ESR1" }
    ],
    refs: ["PMID:26947331", "PMID:29236940", "NCT01942135"]
  },
  {
    id: "drug-tarlatamab",
    term: "Tarlatamab (Imdelltra / AMG 757)",
    aliases: ["tarlatamab", "Imdelltra", "AMG 757"],
    caseSensitive: false,
    category: "Half-Life-Extended DLL3 × CD3 BiTE (TCE)",
    specs: "IV bispecific T-cell engager · DLL3 × CD3 · Amgen · FDA Approved May 2024 (DeLLphi-301 / DeLLphi-304 OS Win)",
    plainSummary: "A breakthrough off-the-shelf T-cell engager for Small Cell Lung Cancer that grabs aberrant surface DLL3 on neuroendocrine tumor cells and handcuffs them to CD3 on killer T-cells—completely bypassing silenced MHC-I.",
    hardcoreMechanism: "Half-life-extended bispecific T-cell engager (BiTE) bridging CD3ε on polyclonal T-cells directly to ectopic cell-surface DLL3—an inhibitory Notch ligand driven to the outer membrane by RB1/TP53-null ASCL1 neuroendocrine programming (~85% of SCLC) while remaining intracellular in healthy adult tissues. Forces MHC-I-independent immunological synapse formation and perforin/granzyme cytolysis.",
    clinicalEngineering: "Earned FDA accelerated approval May 2024 for previously treated extensive-stage SCLC via Phase 2 DeLLphi-301 (NCT05060016, NEJM 2023: 40% ORR, 9.7-mo mDoR at 10 mg Q2W) and confirmed overall survival superiority over chemotherapy in Phase 3 DeLLphi-304 (NCT05740566, NEJM 2025). Side effects: cytokine release syndrome (CRS ~51%, mostly Grade 1–2 managed via step-up dosing), ICANS neurotoxicity, dysgeusia, and fatigue. Resistance can emerge via lineage switching away from ASCL1/DLL3 into POU2F3+ or YAP1+ states.",
    relatedRoutes: [
      { hash: "#driver/rb1", label: "Driver #09: RB1 (SCLC Surfaceome Bypass)" },
      { hash: "#foundations/nextgen-modalities", label: "Ch. 6: T-Cell Engagers" }
    ],
    refs: ["PMID:37861218", "PMID:40454646", "NCT05060016", "NCT05740566"]
  },
  {
    id: "drug-capivasertib",
    term: "Capivasertib (Truqap / AZD5363)",
    aliases: ["capivasertib", "Truqap", "AZD5363"],
    caseSensitive: false,
    category: "Intermittent Pan-AKT1/2/3 Kinase Inhibitor",
    specs: "Oral ATP-competitive pan-AKT inhibitor · 4-days-on / 3-days-off schedule · AstraZeneca · FDA Approved Nov 2023",
    plainSummary: "An oral pan-AKT pill that bypasses missing PTEN downstream—cracking the severe hyperglycemia ceiling that killed continuous AKT inhibitors by using a clever 4-days-on, 3-days-off weekly schedule.",
    hardcoreMechanism: "ATP-competitive small-molecule inhibitor of AKT1, AKT2, and AKT3 blocking PIP3-driven survival, TSC2/mTORC1 activation, and FOXO suppression downstream of PTEN loss, PIK3CA mutation, or AKT1 E17K. Because AKT isoforms are identical in healthy insulin-responsive liver and muscle, intermittent 4-on/3-off dosing allows weekly metabolic recovery while sustaining tumor apoptosis.",
    clinicalEngineering: "FDA approved November 2023 with fulvestrant in PIK3CA/AKT1/PTEN-altered HR+/HER2− advanced breast cancer after CAPItello-291 (NCT04305496, NEJM 2023) doubled mPFS (7.3 vs 3.1 mo, HR 0.50); also proved significant rPFS benefit (HR 0.81, P=0.034) with abiraterone in PTEN-deficient de novo mHSPC in Phase 3 CAPItello-281 (NCT04493853). Side effects: diarrhea (~72% any grade, ~9% Gr3+), maculopapular rash (~38%, ~12% Gr3+), hyperglycemia (~16%, only ~2% Gr3+—far cleaner than continuous PI3Kα/AKT drugs), nausea, and stomatitis.",
    relatedRoutes: [
      { hash: "#driver/pten", label: "Driver #10: PTEN" }
    ],
    refs: ["PMID:37256976", "PMID:42918424", "NCT04305496", "NCT04493853"]
  },
  {
    id: "drug-olaparib",
    term: "Olaparib (Lynparza)",
    aliases: ["olaparib", "Lynparza"],
    caseSensitive: false,
    category: "1st-Gen Dual PARP1/2 DNA Trapper",
    specs: "Oral NAD+-competitive PARP1/2 inhibitor · Synthetic lethality in BRCA1/2 & HRD · AstraZeneca / Merck · FDA Approved (2014+)",
    plainSummary: "The pioneering synthetic-lethality pill: it blocks and traps PARP1 onto DNA single-strand breaks so replication forks shatter selectively inside BRCA1/2-mutant cancer cells—delivering 7-year remissions in ovarian cancer.",
    hardcoreMechanism: "Competitively occupies the catalytic NAD+-binding pocket of PARP1 and PARP2 (PDB 7KK4), both inhibiting PARylation-mediated base-excision repair and allosterically locking PARP1 onto DNA breaks. Colliding replication forks convert trapped PARP–DNA complexes into lethal double-strand breaks that homologous-recombination-deficient (BRCA1/2-mutant) tumors cannot repair.",
    clinicalEngineering: "Gold-standard validation of synthetic lethality (Farmer et al., Nature 2005): 7-year SOLO1 ovarian cancer OS 67.0% vs 46.5% (HR 0.55); FDA approved across BRCA-mutant ovarian, breast (OlympiAD/OlympiA), prostate (PROfound mOS 19.1 vs 14.7 mo), and pancreatic (POLO) cancers. Dual PARP2 inhibition drives bone-marrow erythropoiesis toxicity: anemia (~40%, Gr3+ ~20%), nausea, fatigue, neutropenia, thrombocytopenia, and rare (~1–2%) therapy-related MDS/AML. Defeated by BRCA reversion mutations and 53BP1 loss.",
    relatedRoutes: [
      { hash: "#driver/brca1_2", label: "Driver #11: BRCA1 / BRCA2 (3D 7KK4)" }
    ],
    refs: ["PMID:15829967", "PMID:36082969", "PMID:32343890", "PMID:31157963", "NCT01844986", "PDB:7KK4"]
  },
  {
    id: "drug-talazoparib",
    term: "Talazoparib (Talzenna)",
    aliases: ["talazoparib", "Talzenna"],
    caseSensitive: false,
    category: "Ultra-Potent 1st-Gen Dual PARP1/2 Trapper",
    specs: "Oral dual PARP1/2 trapper (sub-milligram daily dosing) · Highest clinical trapping potency · Pfizer · FDA Approved",
    plainSummary: "The most potent PARP1/2 DNA-trapping pill in the clinic—effective at sub-milligram daily doses in BRCA-mutant breast and HRR-mutant prostate cancer, with heavy PARP2-driven anemia as its primary trade-off.",
    hardcoreMechanism: "Binds the catalytic NAD+ pocket of both PARP1 and PARP2 with rigid stereochemistry that maximizes allosteric DNA trapping onto single-strand breaks, creating ultra-potent replication-fork collapse in homologous-recombination-deficient tumors at sub-milligram oral doses.",
    clinicalEngineering: "FDA approved in germline BRCA-mutant HER2− breast cancer (EMBRACA, NEJM 2018) and in combination with enzalutamide for HRR-mutant metastatic castration-resistant prostate cancer (TALAPRO-2). Because it potently traps both PARP1 and PARP2 in healthy marrow progenitors, it carries steep Grade 3–4 hematologic toxicity (anemia ~40% Gr3+, thrombocytopenia, neutropenia) and rare MDS/AML risk.",
    relatedRoutes: [
      { hash: "#driver/brca1_2", label: "Driver #11: BRCA1 / BRCA2" }
    ],
    refs: ["PMID:30110579"]
  },
  {
    id: "drug-saruparib",
    term: "Saruparib (AZD5305)",
    aliases: ["saruparib", "AZD5305"],
    caseSensitive: false,
    category: "Next-Gen PARP1-Selective DNA Trapper",
    specs: "Oral >500× PARP1-over-PARP2 selective trapper · Spares marrow erythropoiesis · AstraZeneca · Phase 1/2 PETRA → Phase 3 EvoPAR",
    plainSummary: "A next-generation oral pill engineered to trap ONLY PARP1 while sparing PARP2 more than 500-fold—eliminating the bone-marrow red-blood-cell toxicity that crippled combinations with first-generation PARP pills.",
    hardcoreMechanism: "Exploits subtle active-site loop differences between PARP1 and PARP2 to achieve >500-fold selective PARP1 inhibition and DNA trapping. Because PARP1 trapping alone drives synthetic lethality in BRCA1/2-deficient tumors whereas PARP2 is essential for healthy bone-marrow erythropoiesis, sparing PARP2 cleanly widens the therapeutic index.",
    clinicalEngineering: "Phase 1/2 PETRA (NCT04644068) delivered robust clinical responses across BRCA1/2, PALB2, and RAD51C/D breast, ovarian, prostate, and pancreatic cancers with markedly reduced Grade ≥3 anemia and thrombocytopenia relative to dual PARP1/2 inhibitors, unlocking Phase 3 EvoPAR trials and TOP1i ADC combinations. Side effects: manageable nausea, mild fatigue, and low-grade cytopenias.",
    relatedRoutes: [
      { hash: "#driver/brca1_2", label: "Driver #11: BRCA1 / BRCA2" }
    ],
    refs: ["PMID:35929986", "PMID:39187844", "NCT04644068"]
  },
  {
    id: "drug-erdafitinib",
    term: "Erdafitinib (Balversa)",
    aliases: ["erdafitinib", "Balversa"],
    caseSensitive: false,
    category: "1st-Gen Pan-FGFR1–4 Kinase Inhibitor",
    specs: "Oral reversible ATP-competitive pan-FGFR1/2/3/4 TKI · Janssen / J&J · FDA Approved (mUC, THOR)",
    plainSummary: "The first FDA-approved oral FGFR pill for metastatic bladder cancer—extending survival over chemotherapy, yet hitting sister receptors FGFR1/2/4 to cause severe high blood phosphate, eye retinopathy, and nail shedding.",
    hardcoreMechanism: "Reversibly inhibits the conserved ATP-binding cleft shared (~88–92% identity) across FGFR1, FGFR2, FGFR3, and FGFR4. While shutting down oncogenic FGFR3 S249C/Y373C and FGFR3–TACC3 fusions in urothelial tumors, off-isoform renal FGFR1/α-Klotho blockade interrupts FGF23 phosphate excretion (causing hyperphosphatemia) and FGFR4 blockade disrupts bile-acid homeostasis.",
    clinicalEngineering: "FDA approved in FGFR3-altered metastatic urothelial carcinoma post-PD-(L)1 after Phase 3 THOR (NCT03390504, NEJM 2023) beat chemotherapy (mOS 12.1 vs 7.8 mo, HR 0.64; ORR 45.6% vs 11.5%). Heavy pan-FGFR toxicities—hyperphosphatemia (~78%, requiring serum-phosphate-guided dose titration), diarrhea (~55%), stomatitis (~46%), hand-foot syndrome, nail onycholysis, and central serous retinopathy (~17%)—plus V555M gatekeeper resistance prevented adoption in early NMIBC.",
    relatedRoutes: [
      { hash: "#driver/fgfr3", label: "Driver #12: FGFR3" }
    ],
    refs: ["PMID:31340094", "PMID:37870920", "NCT03390504", "PDB:8UDT"]
  },
  {
    id: "drug-dabogratinib",
    term: "Dabogratinib (TYRA-300)",
    aliases: ["dabogratinib", "TYRA-300"],
    caseSensitive: false,
    category: "Next-Gen FGFR3-Selective Oral Kinase Inhibitor",
    specs: "Oral >14–20× FGFR3-over-FGFR1 selective TKI · Active on V555M gatekeeper · Tyra Biosciences · SURF301 / SURF302",
    plainSummary: "A precision-sculpted FGFR3-selective pill that spares sister receptors FGFR1/2/4—wiping out high-phosphate and eye toxicities while posting 79% ORR and 64% complete responses in early bladder cancer.",
    hardcoreMechanism: "Exploits subtle glycine-rich P-loop and hinge-region flexibility unique to FGFR3 to achieve >14–20× selectivity over FGFR1, FGFR2, and FGFR4 while maintaining a compact hinge geometry that retains nanomolar potency against activating S249C/Y373C, FGFR3–TACC3, and erdafitinib-resistant V555M gatekeeper mutants.",
    clinicalEngineering: "SURF301 (NCT05544552) and NMIBC readouts achieved ~79% ORR / 64% CR with 0% Grade 3 FGFR1 hyperphosphatemia at 60 mg (evaluating 70 mg to close ~20% PK trough under-exposure), expanding into SURF302 (NMIBC, NCT06995677), UTUC, and pediatric achondroplasia—providing a clean oral alternative to repeated bladder catheters. Side effects: dramatically reduced phosphate/nail/ocular tox; mild liver enzyme elevations and low-grade GI events.",
    relatedRoutes: [
      { hash: "#driver/fgfr3", label: "Driver #12: FGFR3" },
      { hash: "#foundations/pharmacology-resistance", label: "Ch. 8: Isoform-Selective Windows" }
    ],
    refs: ["PMID:41084837", "PMID:40178985", "NCT05544552", "NCT06995677", "NCT07265947"]
  },
  {
    id: "drug-vepugratinib",
    term: "Vepugratinib (LOXO-435 / LY3866288)",
    aliases: ["vepugratinib", "LOXO-435", "LY3866288"],
    caseSensitive: false,
    category: "Next-Gen FGFR3-Selective Oral Kinase Inhibitor",
    specs: "Oral FGFR3-selective TKI · Spares FGFR1/2/4 · Covers S249C/Y373C, FGFR3–TACC3 & V555M · Eli Lilly (Loxo) · FORAGER-1",
    plainSummary: "Lilly's selective oral FGFR3 kinase inhibitor engineered to silence bladder-cancer FGFR3 drivers and V555M resistance without triggering pan-FGFR phosphate or eye damage.",
    hardcoreMechanism: "High-selectivity oral ATP-competitive inhibitor tailored to the FGFR3 kinase cleft, avoiding renal FGFR1/α-Klotho phosphate perturbation and hepatic FGFR4 toxicity while potently inhibiting extracellular disulfide mutants (S249C, Y373C), FGFR3–TACC3 fusions, and the V555M gatekeeper mutation.",
    clinicalEngineering: "Active Phase 1/2 FORAGER-1 trial (NCT05614739) in FGFR3-altered urothelial carcinoma and solid tumors (monotherapy and pembrolizumab/enfortumab vedotin combinations), confirming clean FGFR3-selective clinical activity with minimal hyperphosphatemia or retinopathy and low-grade diarrhea/fatigue.",
    relatedRoutes: [
      { hash: "#driver/fgfr3", label: "Driver #12: FGFR3" }
    ],
    refs: ["PMID:38424198", "NCT05614739"]
  },
  {
    id: "drug-trastuzumab",
    term: "Trastuzumab (Herceptin)",
    aliases: ["trastuzumab", "Herceptin"],
    caseSensitive: false,
    category: "Anti-HER2 Extracellular Monoclonal Antibody",
    specs: "Humanized IgG1 mAb (~150 kDa, ~15 nm) · HER2 Domain IV · Genentech / Roche · FDA Approved (1998+)",
    plainSummary: "The landmark antibody that founded modern biomarker-driven solid-tumor oncology: it clamps onto HER2 Domain IV outside the cell, stops receptor signaling, and calls in NK cells to destroy HER2-amplified breast and gastric cancers.",
    hardcoreMechanism: "Binds the juxtamembrane Domain IV of HER2/ERBB2 (PDB 1N8Z), inhibiting ligand-independent HER2 homodimerization and ectodomain shedding while engaging FcγRIIIa on NK cells for potent antibody-dependent cellular cytotoxicity (ADCC). Paired with Domain-II-binding pertuzumab (Perjeta) to block HER2:HER3 heterodimerization simultaneously.",
    clinicalEngineering: "Pioneered companion-diagnostic targeted therapy (Slamon et al., NEJM 2001); dual trastuzumab + pertuzumab + docetaxel (CLEOPATRA) pushed metastatic HER2+ breast cancer mOS to 57.1 months and cures >85–90% of early-stage disease. At ~150 kDa (~15 nm), poorly penetrates brain metastases (addressed by tucatinib) and requires high HER2 density (HER2-low solved by Enhertu). Hallmark toxicity: reversible LVEF decline/heart failure (~2–4%, synergistic with anthracyclines via cardiomyocyte HER2/HER4 blockade) and infusion reactions.",
    relatedRoutes: [
      { hash: "#driver/erbb2", label: "Driver #13: ERBB2 / HER2 (3D 1N8Z)" }
    ],
    refs: ["PMID:11248153", "PMID:22149875", "PDB:1N8Z"]
  },
  {
    id: "drug-enhertu",
    term: "Trastuzumab Deruxtecan (Enhertu / T-DXd)",
    aliases: ["trastuzumab deruxtecan", "Enhertu", "T-DXd", "DS-8201a"],
    caseSensitive: false,
    category: "Cleavable Bystander TOP1i ADC (Gen-2 Superstar)",
    specs: "Anti-HER2 IgG1 ADC (~155 kDa) · Uniform DAR ~8 · Hydrophilic GGFG cleavable linker + permeable DXd (TOP1i) · Daiichi Sankyo / AZ · FDA Approved",
    plainSummary: "A masterclass in ADC linker-payload engineering: carrying 8 topoisomerase-I warheads per antibody on a hydrophilic cleavable linker, its released payload diffuses into neighboring HER2-low tumor cells—rewriting breast, lung, gastric, and tumor-agnostic care.",
    hardcoreMechanism: "Conjugates trastuzumab via a stable, hydrophilic tumor-cathepsin-cleavable tetrapeptide (GGFG) linker to a membrane-permeable exatecan derivative (DXd, a potent TOP1 inhibitor) at uniform DAR ~8 without triggering rapid Kupffer-cell liver clearance. Once cleaved inside lysosomes, neutral DXd diffuses across neighboring membranes to generate a potent bystander killing zone—succeeding where non-cleavable charged T-DM1 (Kadcyla) failed on HER2-low heterogeneity.",
    clinicalEngineering: "Crushed T-DM1 in DESTINY-Breast03 (HR 0.28 PFS), conquered HER2-low (DESTINY-Breast04 mOS 23.4 vs 16.8 mo) and HER2-ultralow (DESTINY-Breast06) breast cancer, HER2-mutant NSCLC (DESTINY-Lung02, ~49% ORR), gastric cancer, and tumor-agnostic HER2 IHC 3+ solid tumors. Key walls: interstitial lung disease/pneumonitis (~10–15% any grade, ~1–2% fatal Grade 5—likely via alveolar macrophage FcγR uptake), nausea, neutropenia, alopecia, and pan-TOP1i cross-resistance (SLFN11 loss / ABCG2 efflux).",
    relatedRoutes: [
      { hash: "#driver/erbb2", label: "Driver #13: ERBB2 / HER2" },
      { hash: "#foundations/drug-engineering", label: "Ch. 5: Site-Specific ADCs & Linkers" }
    ],
    refs: ["PMID:35320644", "PMID:35665782", "PMID:39282896", "PMID:27166974", "NCT03734029"]
  },
  {
    id: "drug-kh815",
    term: "KH815 (TROP2 Dual-Payload ADC)",
    aliases: ["KH815"],
    caseSensitive: true,
    category: "Next-Gen Dual-Payload Antibody-Drug Conjugate",
    specs: "TROP2-targeted dual-payload ADC · TOP1i + RNA Polymerase II inhibitor · Kanghong · First-in-Human Phase 1 (NCT06885645)",
    plainSummary: "A first-in-human dual-payload ADC bolting two completely different cytotoxic warheads (a TOP1 inhibitor plus an RNA Pol II inhibitor) onto a single TROP2 antibody to wipe out TOP1i-resistant subclones upfront.",
    hardcoreMechanism: "Uses orthogonal site-specific bioconjugation to load two mechanistically independent payloads—a topoisomerase-I inhibitor paired with a transcriptional RNA Polymerase II inhibitor—onto one homogeneous anti-TROP2 IgG backbone. Designed to overcome the Darwinian cross-resistance wall where tumors progressing after single-payload TOP1i ADCs (T-DXd, Dato-DXd, sacituzumab) upregulate ABCG2 efflux or lose SLFN11.",
    clinicalEngineering: "Entered first-in-human Phase 1 solid-tumor clinical testing (NCT06885645) following preclinical dual-payload proof-of-concept (Yamazaki et al., Nat Commun 2021). Key engineering challenge under active clinical evaluation is balancing dual-warhead myelosuppression, hepatotoxicity, and lung ILD ceilings while preserving controlled DAR hydrophilicity.",
    relatedRoutes: [
      { hash: "#driver/erbb2", label: "Driver #13: ERBB2 / ADC Evolution" },
      { hash: "#foundations/nextgen-modalities", label: "Ch. 6: Dual-Payload ADCs" }
    ],
    refs: ["NCT06885645", "PMID:34112795"]
  },
  {
    id: "drug-lorlatinib",
    term: "Lorlatinib (Lorbrena)",
    aliases: ["lorlatinib", "Lorbrena"],
    caseSensitive: false,
    category: "3rd-Gen Macrocyclic ALK / ROS1 TKI",
    specs: "Oral compact CNS-penetrant macrocycle · Clears ALK G1202R · Pfizer · FDA Approved (CROWN 5-yr PFS 60%, HR 0.19)",
    plainSummary: "A compact ring-shaped (macrocyclic) ALK lung cancer pill that crosses into the brain effortlessly and shattered survival-durability records—keeping 60% of metastatic patients progression-free past five years.",
    hardcoreMechanism: "Cyclizing the inhibitor into a rigid, compact 3D macrocycle simultaneously cuts P-glycoprotein blood-brain barrier efflux (achieving high CSF exposure) and avoids steric clash with the bulky solvent-front Arg1202 side chain (ALK G1202R, PDB 5A9U). Because ALK shares strong active-site homology with neuronal TRKB, CNS penetration produces distinctive TRKB-linked cognitive and metabolic effects.",
    clinicalEngineering: "Phase 3 CROWN 5-year update (NCT03052608, JCO 2024): median PFS STILL NOT REACHED (>60 mo!) vs 9.1 mo for crizotinib (HR 0.19), with 60% 5-year PFS, 92% free of intracranial progression, and zero newly emergent ALK resistance mutations in 1L end-of-treatment ctDNA. Side effects: hypercholesterolemia/hypertriglyceridemia (>70%, requiring statins/fibrates), edema, weight gain, peripheral neuropathy, and CNS cognitive/mood/speech effects (~35–42%, manageable via dose reduction). Post-lorlatinib compound double mutants (G1202R+L1196M) motivate 4th-gen neladalkib.",
    relatedRoutes: [
      { hash: "#driver/alk_ros1_ret", label: "Driver #14: ALK / ROS1 / RET (3D 5A9U)" },
      { hash: "#foundations/pharmacology-resistance", label: "Ch. 8: Sealing Single-Step Escape" }
    ],
    refs: ["PMID:33207094", "PMID:38819031", "NCT03052608", "PDB:5A9U"]
  },
  {
    id: "drug-zidesamtinib",
    term: "Zidesamtinib (Jideytro / NVL-520)",
    aliases: ["zidesamtinib", "Jideytro", "NVL-520"],
    caseSensitive: false,
    category: "4th-Gen TRK-Sparing ROS1 Macrocyclic TKI",
    specs: "Oral brain-penetrant macrocycle · >50–100× ROS1 over TRKB · Crushes ROS1 G2032R · Nuvalent (GSK) · FDA Approved July 2026",
    plainSummary: "A precision-engineered 4th-generation ROS1 lung cancer macrocycle approved in July 2026: it crosses the blood-brain barrier and crushes solvent-front G2032R resistance while cleanly sparing neuronal TRKB to prevent dizziness and ataxia.",
    hardcoreMechanism: "Rigid, compact macrocyclic ATP-pocket inhibitor explicitly sculpted to avoid steric collision with solvent-front ROS1 G2032R while exploiting subtle active-site differences to spare neurotrophin receptor TRKB (NTRK2) by >50–100× despite strong brain penetration.",
    clinicalEngineering: "Earned first approval in July 2026 (Jideytro) supported by Phase 1/2 ARROS-1 (NCT05118789) for previously treated ROS1-positive NSCLC, delivering durable responses across G2032R-mutant and brain-metastatic patients. Decoupled CNS G2032R potency from the severe TRK-driven dizziness, ataxia, and weight gain that burdened entrectinib and repotrectinib. Side effects: low-grade fatigue, transaminitis, and constipation.",
    relatedRoutes: [
      { hash: "#driver/alk_ros1_ret", label: "Driver #14: ALK / ROS1 / RET" }
    ],
    refs: ["PMID:42909821", "NCT05118789"]
  },
  {
    id: "drug-neladalkib",
    term: "Neladalkib (NVL-655)",
    aliases: ["neladalkib", "NVL-655"],
    caseSensitive: false,
    category: "4th-Gen TRK-Sparing ALK Macrocyclic TKI",
    specs: "Oral brain-penetrant TRK-sparing macrocycle · Covers ALK G1202R & compound double mutants · Nuvalent (GSK) · ALKOVE-1 → Phase 3",
    plainSummary: "A 4th-generation ALK macrocycle designed to fix lorlatinib's two remaining limits—conquering double-mutant ALK escape (like G1202R + L1196M) while sparing TRKB to avoid neurocognitive and cholesterol side effects.",
    hardcoreMechanism: "Brain-penetrant, TRK-sparing macrocyclic ALK kinase inhibitor engineered to fit inside double-mutated ATP pockets combining solvent-front G1202R with gatekeeper L1196M or other compound substitutions that defeat 3rd-generation lorlatinib, while sparing neuronal TRKB >50–100×.",
    clinicalEngineering: "Demonstrated strong post-lorlatinib and compound-mutant responses in Phase 1/2 ALKOVE-1 (NCT05384626) and advanced into head-to-head Phase 3 first-line ALK+ NSCLC evaluation (NCT06765109). Side effects: transaminitis (ALT/AST elevations), fatigue, and constipation, with dramatically lower neurocognitive and hypercholesterolemia burden than lorlatinib.",
    relatedRoutes: [
      { hash: "#driver/alk_ros1_ret", label: "Driver #14: ALK / ROS1 / RET" }
    ],
    refs: ["PMID:39269178", "NCT05384626", "NCT06765109"]
  },
  {
    id: "drug-amg-193",
    term: "Anvumetostat (AMG 193)",
    aliases: ["AMG 193", "anvumetostat"],
    caseSensitive: false,
    category: "MTA-Cooperative PRMT5 Synthetic-Lethal Inhibitor",
    specs: "Oral CNS-penetrant MTA-cooperative PRMT5 inhibitor · 9p21.3 MTAP-deleted solid tumors · Amgen · MTAPESTRY 101",
    plainSummary: "A clever synthetic-lethal pill that ONLY shuts down PRMT5 when partnered with the metabolite MTA that piles up exclusively inside MTAP-deleted cancer cells—delivering solid-tumor responses while sparing healthy bone marrow.",
    hardcoreMechanism: "Binds exclusively to the cancer-specific PRMT5•MTA complex formed in ~10–15% of solid tumors harboring 9p21.3 CDKN2A/MTAP homozygous co-deletion. Forms a direct steric/H-bond contact with MTA's uncharged thiomethyl tail while sterically clashing with the positively charged sulfonium methyl of SAM—producing >20–100× selectivity over healthy MTAP-intact bone marrow where first-generation non-cooperative PRMT5 inhibitors (GSK3326595) caused severe cytopenias.",
    clinicalEngineering: "Phase 1 MTAPESTRY 101 (NCT05094336; Ann Oncol 2024; Cancer Discov 2025) proved confirmed durable partial and complete responses across MTAP-deleted NSCLC, PDAC, biliary, and solid tumors with virtually zero dose-limiting marrow suppression; advancing in vertical MAT2A combos (+ IDE397, NCT05975073) and KRAS combinations. Side effects: manageable GI nausea/vomiting, fatigue, and low-grade dysgeusia.",
    relatedRoutes: [
      { hash: "#driver/cdkn2a_mtap", label: "Driver #16: CDKN2A + MTAP (3D 7S1S)" }
    ],
    refs: ["PMID:39293516", "PMID:39282709", "PMID:40146197", "NCT05094336", "NCT05975073", "PDB:7S1S"]
  },
  {
    id: "drug-bms-986504",
    term: "BMS-986504 (MRTX1719)",
    aliases: ["BMS-986504", "MRTX1719"],
    caseSensitive: true,
    category: "MTA-Cooperative PRMT5 Synthetic-Lethal Inhibitor",
    specs: "Oral fragment-derived MTA-cooperative PRMT5 inhibitor · >70× MTAP-deleted selectivity · BMS (Mirati) · Phase 1/2/3",
    plainSummary: "A fragment-discovered oral MTA-cooperative PRMT5 inhibitor with >70× selectivity for MTAP-deleted tumors—confirming clean bone-marrow sparing across mesothelioma, lung, melanoma, and pancreatic cancers.",
    hardcoreMechanism: "Discovered via fragment screening against the PRMT5•MTA holoenzyme (PDB 7S1S); locks onto the MTA-bound conformation selectively inside MTAP-deleted tumors (>70× cellular window over MTAP-WT bone marrow) while sterically clashing with SAM in healthy tissues.",
    clinicalEngineering: "Published Phase 1/2 responses across MTAP-deleted mesothelioma, NSCLC, melanoma, MPNST, and PDAC (Cancer Discov 2023; NCT05245500) with clean hematopoietic safety, expanding into Phase 2/3 and chemo/IO combinations. Side effects: mild-to-moderate fatigue, nausea, and low-grade rash without non-cooperative Grade 3–4 cytopenias.",
    relatedRoutes: [
      { hash: "#driver/cdkn2a_mtap", label: "Driver #16: CDKN2A + MTAP (3D 7S1S)" }
    ],
    refs: ["PMID:37552839", "PMID:35041419", "NCT05245500", "PDB:7S1S"]
  },
  {
    id: "drug-tng462",
    term: "Vopimetostat (TNG462)",
    aliases: ["TNG462", "vopimetostat"],
    caseSensitive: false,
    category: "Ultra-Selective MTA-Cooperative PRMT5 Inhibitor",
    specs: "Oral MTA-cooperative PRMT5 inhibitor · Optimized systemic selectivity · Tango Therapeutics · Phase 1/2 + RAS(ON) Combos",
    plainSummary: "An ultra-selective oral MTA-cooperative PRMT5 inhibitor built for deep, marrow-sparing synthetic lethality in MTAP-deleted pancreatic and lung cancers—including rational combinations with RAS(ON) inhibitors.",
    hardcoreMechanism: "Selectively traps the PRMT5•MTA complex in 9p21.3 MTAP-deleted cancer cells, disrupting symmetric arginine dimethylation of RNA-splicing machinery while sparing SAM-bound PRMT5 in normal hematopoietic progenitors.",
    clinicalEngineering: "Active in Phase 1/2 monotherapy (NCT05732831) and MTAP-deleted PDAC/NSCLC combinations (including pan-RAS(ON) daraxonrasib pairings) with a favorable marrow-sparing profile (low-grade GI events and fatigue).",
    relatedRoutes: [
      { hash: "#driver/cdkn2a_mtap", label: "Driver #16: CDKN2A + MTAP" }
    ],
    refs: ["NCT05732831", "NCT06922591"]
  },
  {
    id: "drug-tng456",
    term: "TNG456 (Brain-Penetrant PRMT5•MTA Inhibitor)",
    aliases: ["TNG456"],
    caseSensitive: true,
    category: "Brain-Penetrant MTA-Cooperative PRMT5 Inhibitor",
    specs: "Oral BBB-penetrant MTA-cooperative PRMT5 inhibitor · Targets ~48% MTAP-deleted GBM · Tango Therapeutics · Phase 1/2 (NCT06810544)",
    plainSummary: "An MTA-cooperative PRMT5 pill specifically engineered with low efflux and tight polarity to cross the blood-brain barrier—opening glioblastoma, where nearly half of tumors delete MTAP.",
    hardcoreMechanism: "Maintains high MTA-cooperative selectivity over SAM-bound PRMT5 while optimizing topological polar surface area and minimizing P-gp/BCRP efflux so unbound brain drug concentrations reach therapeutic synthetic-lethal coverage inside MTAP-deleted CNS tumors.",
    clinicalEngineering: "Entered Phase 1/2 clinical testing (NCT06810544; medicinal chemistry published in J Med Chem 2026) targeting ~45–50% MTAP-deleted glioblastoma and CNS solid tumors while preserving marrow-sparing tolerability.",
    relatedRoutes: [
      { hash: "#driver/cdkn2a_mtap", label: "Driver #16: CDKN2A + MTAP" }
    ],
    refs: ["PMID:42150143", "NCT06810544"]
  },
  {
    id: "drug-stk-012",
    term: "STK-012 (αβ-Biased IL-2)",
    aliases: ["STK-012"],
    caseSensitive: true,
    category: "Engineered αβ-Biased IL-2 Partial Agonist",
    specs: "Engineered IL-2 mutein · Retains CD25 (α) + β, weakens γc · Synthekine · Phase 1/2 SYNERGY-101 (50–61% ORR in cold NSCLC)",
    plainSummary: "An engineered IL-2 cytokine that flipped a decade of failed 'non-α' dogma on its head: it KEEPS CD25 binding to selectively boost antigen-activated tumor-killing T-cells while weakening γc to spare blood NK cells and vascular leak.",
    hardcoreMechanism: "Partial agonist retaining high-affinity IL-2Rα (CD25) and IL-2Rβ engagement while attenuating common-γ-chain (γc) signaling. Because recently antigen-activated tumor-infiltrating CD8+ T-cells express trimeric αβγ receptors whereas peripheral NK cells express dimeric βγ receptors, STK-012 selectively expands intratumoral killer T-cells without feeding the peripheral NK sink or triggering ICU capillary leak syndrome.",
    clinicalEngineering: "Breakout 2026 Phase 1/2 SYNERGY-101 readouts (NCT05098132) combined with pembrolizumab + chemotherapy in 1L nonsquamous NSCLC delivered 50–61% ORR specifically in notoriously immune-cold PD-L1-negative and STK11/KEAP1-mutant subsets, launching Phase 2 development with Merck. Side effects: manageable rash, pyrexia/chills, fatigue, and reversible lymphopenia/transaminitis without Proleukin-level capillary leak.",
    relatedRoutes: [
      { hash: "#driver/stk11", label: "Driver #17: STK11 (Cold-TME Rescue)" },
      { hash: "#driver/keap1_nfe2l2", label: "Driver #18: KEAP1 / NRF2" },
      { hash: "#foundations/drug-engineering", label: "Ch. 5: Next-Gen IL-2 Engineering" }
    ],
    refs: ["NCT05098132", "PMID:36131080", "PMID:39812092"]
  },
  {
    id: "drug-wtx-124",
    term: "WTX-124 (Protease-Caged Wild-Type IL-2)",
    aliases: ["WTX-124"],
    caseSensitive: true,
    category: "Conditionally Activated Protease-Caged IL-2",
    specs: "Protease-caged native αβγ IL-2 INDUKINE · Half-life extended · Werewolf Therapeutics · Phase 1 (NCT05479812)",
    plainSummary: "Instead of mutating IL-2's receptor preference, WTX-124 locks full-strength wild-type IL-2 inside a protease-cleavable molecular cage so it travels quietly through blood with 0% capillary leak and unlocks right inside the tumor.",
    hardcoreMechanism: "Links intact wild-type human IL-2 (retaining full native αβγ potency for activated CD25+ intratumoral CD8+ T-cells) to an inactivation domain and an albumin-binding half-life extender via tumor-protease-cleavable linkers. Remains inert in systemic blood, then releases native IL-2 locally inside protease-rich tumor stroma.",
    clinicalEngineering: "Demonstrated 0% capillary leak syndrome (CLS) outpatient safety with clinical responses in melanoma and NSCLC in Phase 1 (NCT05479812; Nirschl et al., Cancer Immunol Res 2026), proving conditional masking preserves native αβγ antitumor potency that non-α muteins lost.",
    relatedRoutes: [
      { hash: "#foundations/drug-engineering", label: "Ch. 5: Conditional IL-2 Engineering" },
      { hash: "#foundations/physics-walls", label: "Ch. 9: Cytokine Engineering Lessons" }
    ],
    refs: ["PMID:41685778", "NCT05479812"]
  },
  {
    id: "drug-nktr-214",
    term: "Bempegaldesleukin (NKTR-214)",
    aliases: ["NKTR-214", "bempegaldesleukin"],
    caseSensitive: false,
    category: "Hydrolysable PEG-IL-2 Prodrug (Cautionary Failure)",
    specs: "Randomly PEGylated IL-2 (~6 releasable PEG chains) · Nektar / BMS · Failed Phase 3 PIVOT IO-001 (NCT03635983)",
    plainSummary: "A famous immuno-oncology cautionary failure: random releasable PEG chains shed continuously in blood at pH 7.4, failing decisively in Phase 3 melanoma (27.7% vs 36.0% ORR for nivolumab alone).",
    hardcoreMechanism: "Conjugated an average of six hydrolysable PEG polymers randomly across surface lysines of IL-2 to sterically mask CD25 (IL-2Rα) while slowly releasing βγ-biased species. In vivo, random positional isomers hydrolyzed continuously in circulating blood at pH 7.4—dripping picomolar native-like IL-2 that still stimulated high-affinity CD25+ Tregs and endothelial vascular receptors.",
    clinicalEngineering: "Despite early enthusiasm from a tiny single-arm Phase 1 cohort (n=11), NKTR-214 + nivolumab failed decisively in randomized Phase 3 PIVOT IO-001 in untreated melanoma (PMID:37651676, NCT03635983: 27.7% vs 36.0% ORR for nivolumab alone) and across renal/bladder trials, motivating site-specific synthetic-biology conjugation and receptor-geometry re-engineering.",
    relatedRoutes: [
      { hash: "#foundations/drug-engineering", label: "Ch. 5: 6-Letter DNA & IL-2 Lessons" }
    ],
    refs: ["PMID:26832745", "PMID:37651676", "NCT03635983"]
  },
  {
    id: "drug-sar444245",
    term: "SAR444245 (THOR-707 / Pegenzileukin)",
    aliases: ["SAR444245", "THOR-707", "pegenzileukin"],
    caseSensitive: false,
    category: "Six-Letter-DNA Non-α PEG-IL-2 (Cautionary Failure)",
    specs: "Single-isomer 30 kDa PEG at P65 via dNaM–dTPT3 DNA & AzK click · Synthorx / Sanofi · Discontinued Jan 2025",
    plainSummary: "A triumph of six-letter synthetic DNA chemistry that still hit a biological wall: permanently blocking CD25 cured PEG shedding and vascular leak, yet starved CD25+ tumor killer T-cells while feeding a peripheral blood NK-cell sink.",
    hardcoreMechanism: "Manufactured in a semi-synthetic E. coli strain carrying the unnatural DNA base pair dNaM–dTPT3 (AXC/GYT codons) to insert one click-ready non-natural amino acid (AzK) at Pro65 squarely inside the IL-2Rα (CD25) interface, then permanently welded to a single non-releasable 30 kDa DBCO-PEG chain. Eliminated isomer heterogeneity, vascular leak, and eosinophilia in primates—but ablating CD25 left circulating IL-2Rβγ+ NK cells as a massive peripheral sink while depriving activated CD25+ intratumoral CD8+ T-cells.",
    clinicalEngineering: "Discontinued by Sanofi in January 2025 (HAMMER NCT04009681; Pegathor NCT04914897, NCT05061420) due to insufficient clinical efficacy across solid tumors. Taught the industry that perfecting chemistry cannot rescue an incomplete immunology hypothesis, sparking the pivot to cis-targeted (AB248), αβ-biased (STK-012), and protease-caged (WTX-124) IL-2s.",
    relatedRoutes: [
      { hash: "#foundations/drug-engineering", label: "Ch. 5: Six-Letter DNA & IL-2" }
    ],
    refs: ["PMID:34373459", "PMID:39320047", "PMID:40795223", "NCT04009681"]
  },
  {
    id: "drug-ab248",
    term: "AB248 (CD8β-Cis-Targeted IL-2)",
    aliases: ["AB248"],
    caseSensitive: true,
    category: "CD8β-Cis-Targeted Attenuated IL-2 Fusion",
    specs: "Anti-CD8β antibody fused to attenuated IL-2 mutein · >500× CD8 selectivity over NK/Tregs · Asher Biotherapeutics · Phase 1",
    plainSummary: "A precision 'cis-targeted' cytokine that bolts a dimmed-down IL-2 directly onto an anti-CD8β antibody—ignoring blood NK cells and Tregs to selectively amplify CD8+ killer T-cells ~20-fold.",
    hardcoreMechanism: "Fuses an attenuated IL-2 mutein (too weak to signal efficiently in trans on untargeted cells) to an anti-CD8β targeting arm. Binding CD8β on the surface of killer T-cells concentrates the attenuated IL-2 in cis right next to IL-2Rβγ on that exact same CD8+ T-cell—achieving >500× selectivity for CD8+ T-cells over NK cells and CD25+ Tregs.",
    clinicalEngineering: "Demonstrated ~20× selective CD8+ T-cell expansion in human Phase 1 studies (NCT05653882; Moynihan et al., Cancer Discov 2024) without systemic capillary leak syndrome and expanded into solid-tumor and SCLC combination cohorts (NCT07037758).",
    relatedRoutes: [
      { hash: "#foundations/drug-engineering", label: "Ch. 5: Cis-Targeted IL-2" },
      { hash: "#foundations/physics-walls", label: "Ch. 9: Cytokine Engineering" }
    ],
    refs: ["PMID:38563906", "NCT05653882", "NCT07037758"]
  },
  {
    id: "drug-sapanisertib",
    term: "Sapanisertib (TAK-228 / MLN0128)",
    aliases: ["sapanisertib", "TAK-228", "MLN0128"],
    caseSensitive: false,
    category: "Dual mTORC1/2 Kinase Inhibitor (Halted)",
    specs: "Oral ATP-competitive mTORC1/2 inhibitor · NFE2L2/KEAP1 squamous NSCLC · Takeda / Calithera / NCI · Halted 2023",
    plainSummary: "An oral dual mTORC1/2 pill that proved real 25% single-agent responses in historically undrugged NFE2L2-mutant squamous lung cancer—before high hyperglycemia and sponsor insolvency halted development.",
    hardcoreMechanism: "Inhibits the catalytic kinase cleft of both mTORC1 and mTORC2 simultaneously (unlike allosteric rapalogs that only hit mTORC1), shutting down NRF2-driven RRAGD/S6K anabolic flux AND blocking compensatory AKT Ser473 feedback activation.",
    clinicalEngineering: "In NCI Phase 2 (NCT02417701; Paik et al., J Thorac Oncol 2023), achieved 25% confirmed ORR (3/12) and 8.9-month mPFS in NFE2L2-mutant squamous NSCLC (LUSC) and 17% ORR in KEAP1-mutant LUSC (vs 0% in KRAS/KEAP1 LUAD), earning FDA Fast Track in 2022 before Calithera wound down operations in 2023. Side effects: narrow metabolic window with 32% Grade 3 hyperglycemia, fatigue, rash, mucositis, anorexia, and GI toxicity (44% dose holds).",
    relatedRoutes: [
      { hash: "#driver/keap1_nfe2l2", label: "Driver #18: KEAP1 / NFE2L2 (NRF2)" }
    ],
    refs: ["PMID:36240971", "NCT02417701"]
  },
  {
    id: "drug-fulvestrant",
    term: "Fulvestrant (Faslodex)",
    aliases: ["fulvestrant", "Faslodex"],
    caseSensitive: false,
    category: "1st-Gen Intramuscular SERD",
    specs: "IM castor-oil depot (~607 Da, ultra-lipophilic, t1/2 ~40–50 d) · Pure ERα antagonist/degrader · AstraZeneca · FDA Approved (2002)",
    plainSummary: "The first Selective Estrogen Receptor Degrader that proved destroying ERα works without uterine cancer risk—yet terrible oral solubility trapped it in painful monthly oil injections that underperform against ESR1 Y537S.",
    hardcoreMechanism: "Pure steroidal ERα LBD antagonist whose long hydrophobic aliphatic tail pries Helix 12 into an unstable surface-exposed orientation, triggering SUMOylation, ubiquitylation, and proteasomal degradation of ERα without tamoxifen's partial uterine AF1 agonism. Ultra-low aqueous solubility and first-pass sulfation (<10% oral bioavailability) require slow-release gluteal IM castor-oil depot dosing (t1/2 ~40–50 days).",
    clinicalEngineering: "CONFIRM Phase 3 proved 500 mg IM beat 250 mg (OS 26.4 vs 22.3 mo) and FALCON beat anastrozole in endocrine-naive mBC; remains a major backbone with PI3K/AKT/CDK4/6 inhibitors. However, exposure ceilings cap efficacy post-CDK4/6i (mPFS collapses to ~1.9–3.8 mo, especially in Y537S), motivating oral SERDs and PROTACs. Side effects: injection-site pain/nodules, hot flashes, fatigue, arthralgias, and mild transaminitis.",
    relatedRoutes: [
      { hash: "#driver/esr1", label: "Driver #19: ESR1" },
      { hash: "#foundations/drug-engineering", label: "Ch. 5: IM Oil Depot Route Physics" }
    ],
    refs: ["PMID:15170367", "PMID:20855825", "PMID:24317176", "PMID:27908454"]
  },
  {
    id: "drug-elacestrant",
    term: "Elacestrant (Orserdu)",
    aliases: ["elacestrant", "Orserdu"],
    caseSensitive: false,
    category: "1st FDA-Approved Oral SERD",
    specs: "Oral non-steroidal SERD · Degrades WT & Y537S/D538G ERα · Menarini / Stemline · FDA Approved Jan 2023 (EMERALD)",
    plainSummary: "The first FDA-approved oral SERD pill—finally breaking fulvestrant's 20-year painful intramuscular injection barrier and cutting progression risk nearly in half in ESR1-mutant breast cancer.",
    hardcoreMechanism: "Orally bioavailable non-steroidal ERα antagonist/degrader engineered with an optimized basic side chain that destabilizes the welded Helix 12 conformation of Y537S and D538G mutant ERα (PDB 7TE7), driving proteasomal degradation without partial uterine agonism.",
    clinicalEngineering: "FDA approved January 2023 for ESR1-mutant ER+/HER2− metastatic breast cancer post-CDK4/6i based on Phase 3 EMERALD (NCT03778931, JCO 2022: HR 0.55 vs SOC endocrine therapy; 12-mo PFS 26.8% vs 8.2%; mPFS 3.8 vs 1.9 mo, extending to ~8.6 mo in patients with ≥12 mo prior CDK4/6i). Label restricted to ESR1-mutant tumors due to limited incremental gain in ESR1-WT disease. Side effects: nausea (~35%, mostly Grade 1–2), dyslipidemia (elevated cholesterol/triglycerides), musculoskeletal pain, and fatigue.",
    relatedRoutes: [
      { hash: "#driver/esr1", label: "Driver #19: ESR1 (3D 7TE7)" }
    ],
    refs: ["PMID:35584336", "NCT03778931", "PDB:7TE7"]
  },
  {
    id: "drug-imlunestrant",
    term: "Imlunestrant (Inluriyo)",
    aliases: ["imlunestrant", "Inluriyo"],
    caseSensitive: false,
    category: "Brain-Penetrant Next-Gen Oral SERD",
    specs: "Oral CNS-penetrant SERD · Mono & + Abemaciclib · Eli Lilly · FDA Approved Sep 2025 (Mono) & Sep 2026 (+ Abemaciclib)",
    plainSummary: "A brain-penetrant oral SERD clean enough to combine at full dose with CDK4/6 inhibitor abemaciclib—doubling progression-free survival in ESR1-mutant breast cancer without photopsia or bradycardia.",
    hardcoreMechanism: "Engineered for continuous deep ERα antagonism and degradation across wild-type and Helix-12 mutant (Y537S/D538G) ERα with brain penetration and minimal off-target GI/cardiac/ocular liabilities, enabling uninterrupted dual ER + CDK4/6 vertical blockade.",
    clinicalEngineering: "In Phase 3 EMBER-3 (NCT04975308, NEJM 2025), earned FDA approval Sep 25, 2025 as monotherapy in ESR1-mutant ER+/HER2− mBC (mPFS 5.5 vs 3.8 mo, HR 0.62) and FDA approval Sep 18, 2026 in combination with abemaciclib (mPFS 11.1 vs 5.5 mo in ESR1-mutant disease; 9.4 mo across all comers). Side effects: fatigue, diarrhea (higher with abemaciclib), nausea, mild anemia/neutropenia; notably lacks photopsia and sinus bradycardia seen with rival SERDs.",
    relatedRoutes: [
      { hash: "#driver/esr1", label: "Driver #19: ESR1" }
    ],
    refs: ["PMID:39660834", "NCT04975308"]
  },
  {
    id: "drug-vepdegestrant",
    term: "Vepdegestrant (Veppanu / ARV-471)",
    aliases: ["vepdegestrant", "Veppanu", "ARV-471"],
    caseSensitive: false,
    category: "1st FDA-Approved Oral PROTAC Protein Degrader",
    specs: "Oral bRo5 heterobifunctional PROTAC (ERα × CRBN) · Arvinas / Pfizer · FDA Approved May 1, 2026 (VERITAC-2)",
    plainSummary: "The historic first-ever FDA-approved PROTAC protein degrader in medicine (approved May 1, 2026): an oral dumbbell pill that handcuffs mutant Estrogen Receptor directly to the Cereblon E3 ubiquitin ligase for catalytic proteasomal destruction.",
    hardcoreMechanism: "Heterobifunctional small molecule linking an ERα LBD warhead to a Cereblon (CRBN) E3 ubiquitin ligase recruiter. Instead of relying solely on Helix-12 conformational destabilization, one PROTAC molecule catalytically polyubiquitylates and destroys dozens of wild-type and Y537S/D538G mutant ERα receptors via the 26S proteasome (>80–90% ER knockdown in tumors).",
    clinicalEngineering: "FDA approved May 1, 2026 for ESR1-mutated ER+/HER2− advanced breast cancer post-endocrine therapy based on Phase 3 VERITAC-2 (NCT05654623, NEJM 2025), significantly prolonging PFS vs fulvestrant in ESR1-mutant disease (overall-population PFS missed significance in ESR1-WT tumors driven by ER-independent bypasses). Side effects: fatigue, AST/ALT elevations, nausea, mild anemia, and low-grade QTc prolongation with very low discontinuation rates.",
    relatedRoutes: [
      { hash: "#driver/esr1", label: "Driver #19: ESR1" },
      { hash: "#foundations/drug-engineering", label: "Ch. 5: Oral bRo5 PROTAC Chameleonicity" }
    ],
    refs: ["PMID:40454645", "PMID:43219213", "NCT05654623"]
  },
  {
    id: "drug-enzalutamide",
    term: "Enzalutamide (Xtandi)",
    aliases: ["enzalutamide", "Xtandi"],
    caseSensitive: false,
    category: "2nd-Gen Oral AR LBD Antagonist",
    specs: "Oral CNS-penetrant thiohydantoin AR antagonist · Medivation / Pfizer / Astellas · FDA Approved (AFFIRM / PREVAIL)",
    plainSummary: "A cornerstone second-generation prostate-cancer pill that shuts down Androgen Receptor signaling across all disease stages—yet crosses the blood-brain barrier and hits CNS GABA-A receptors, carrying a seizure and fatigue ceiling.",
    hardcoreMechanism: "Competitively binds the ~550 Å³ hydrophobic AR ligand-binding domain (LBD) with high affinity, blocking DHT binding, nuclear translocation, ARE DNA binding, and coactivator recruitment. Its lipophilic thiohydantoin scaffold crosses the blood-brain barrier and antagonizes off-target CNS GABA-A chloride channels.",
    clinicalEngineering: "Phase 3 AFFIRM (NCT00974311, NEJM 2012) extended mOS in post-chemo mCRPC (18.4 vs 13.6 mo, HR 0.63); FDA approved across mCRPC, nmCRPC, mCSPC, and biochemical recurrence. Defeated by AR-V7 LBD-deleted splice variants and F877L agonist-switch mutations. Side effects: fatigue (~34%), hot flashes, hypertension, falls/fractures, cognitive fog, and CNS seizures (~0.5–1% via GABA-A blockade).",
    relatedRoutes: [
      { hash: "#driver/ar", label: "Driver #20: AR (Androgen Receptor)" }
    ],
    refs: ["PMID:22894553", "NCT00974311", "PDB:2AM9"]
  },
  {
    id: "drug-darolutamide",
    term: "Darolutamide (Nubeqa)",
    aliases: ["darolutamide", "Nubeqa"],
    caseSensitive: false,
    category: "BBB-Excluded Next-Gen Oral AR Antagonist",
    specs: "Oral polar pyrazole AR antagonist · ~10× lower BBB penetration than enzalutamide · Orion / Bayer · FDA Approved (ARAMIS / ARASENS)",
    plainSummary: "A medicinal-chemistry masterclass in pharmacokinetic CNS exclusion: its polar pyrazole core stays out of the brain, delivering full prostate-cancer survival gains with zero increase in seizures, falls, or cognitive fog versus placebo.",
    hardcoreMechanism: "Structurally distinct, more polar pyrazole AR LBD antagonist with ~10-fold lower brain-to-plasma partitioning than thiohydantoin antagonists (enzalutamide/apalutamide), avoiding CNS GABA-A antagonism and CYP3A4 drug–drug interactions while retaining activity against several enzalutamide-resistant mutants including F877L.",
    clinicalEngineering: "Phase 3 ARAMIS (NCT02200614, NEJM 2019/2020) extended metastasis-free survival (40.4 vs 18.4 mo) and cut death risk by 31% (HR 0.69) in nmCRPC; ARASENS (NEJM 2022) proved OS benefit + docetaxel in mCSPC. Side effects: remarkably clean—mild fatigue (~12% vs 9% placebo), limb pain, rash, and no increased seizures, falls, fractures, or cognitive decline vs placebo.",
    relatedRoutes: [
      { hash: "#driver/ar", label: "Driver #20: AR (Androgen Receptor)" }
    ],
    refs: ["PMID:30763142", "PMID:32905676", "PMID:26137992", "NCT02200614"]
  },
  {
    id: "drug-abiraterone",
    term: "Abiraterone Acetate (Zytiga)",
    aliases: ["abiraterone", "abiraterone acetate", "Zytiga"],
    caseSensitive: false,
    category: "Oral CYP17A1 Androgen-Biosynthesis Inhibitor",
    specs: "Oral irreversible CYP17A1 blocker · Co-dosed with prednisone · Cougar / Janssen · FDA Approved (COU-AA-301)",
    plainSummary: "An oral enzyme blocker that shuts down adrenal and intratumoral testosterone synthesis in prostate cancer—proving 'castration-resistant' tumors still feed on local androgens, while serving as the pilot testbed for evolutionary adaptive therapy.",
    hardcoreMechanism: "Irreversibly inhibits CYP17A1 (17α-hydroxylase/C17,20-lyase), abolishing testicular, adrenal, and intratumoral androgen biosynthesis. Requires co-administered prednisone to suppress ACTH-driven mineralocorticoid excess—which ironically selects for glucocorticoid-activated AR L702H resistance mutants (~5–8% post-abiraterone).",
    clinicalEngineering: "Phase 3 COU-AA-301 (NCT00638690, NEJM 2011) prolonged post-chemo mCRPC mOS (14.8 vs 10.9 mo, HR 0.65), expanding to chemo-naive mCRPC, mCSPC, and PTEN-loss mHSPC (+ capivasertib in CAPItello-281). Also powered the landmark Zhang et al. (Nat Commun 2017, NCT02415621) mCRPC adaptive-therapy pilot (mTTP ≥27 mo with 47% cumulative dose). Side effects: hypertension, hypokalemia, edema, hepatotoxicity (AST/ALT), and cardiac arrhythmias.",
    relatedRoutes: [
      { hash: "#driver/ar", label: "Driver #20: AR (Androgen Receptor)" },
      { hash: "#foundations/pharmacology-resistance", label: "Ch. 8: Adaptive Therapy" }
    ],
    refs: ["PMID:21612468", "PMID:29180633", "NCT00638690", "NCT02415621"]
  },
  {
    id: "drug-pluvicto",
    term: "177Lu-PSMA-617 (Pluvicto)",
    aliases: ["Pluvicto", "177Lu-PSMA-617"],
    caseSensitive: false,
    category: "Targeted Beta-Emitter PSMA Radioligand",
    specs: "Small-molecule PSMA ligand (~1 kDa) + Lutetium-177 (t1/2 6.7 d, ~1–2 mm β crossfire) · Novartis · FDA Approved Mar 2022 (VISION)",
    plainSummary: "A radioactive prostate-cancer homing missile approved in 2022: a tiny PSMA-binding ligand delivers Lutetium-177 beta radiation directly to metastatic lesions regardless of AR-V7 status, trading small-ligand salivary dry mouth for multi-month survival gains.",
    hardcoreMechanism: "Chelates beta-minus-emitting Lutetium-177 (t1/2 6.7 days; low-LET ~0.2 keV/µm electrons traveling ~1–2 mm across 50–100 cell diameters) to the small-molecule PSMA binder PSMA-617, paired with Ga-68 PSMA-PET imaging to verify target presence before dosing. Multicellular beta crossfire compensates for antigen heterogeneity and completely bypasses intracellular AR-V7/LBD mutations.",
    clinicalEngineering: "FDA approved March 2022 (expanded pre-taxane in 2025) after Phase 3 VISION (NCT03511664, NEJM 2021) prolonged mOS (15.3 vs 11.3 mo, HR 0.62) and rPFS (8.7 vs 3.4 mo, HR 0.40) in heavily pretreated PSMA-PET+ mCRPC. Limits: low-LET beta electrons mostly cause repairable single-strand breaks, and small-ligand penetration into salivary glands/kidneys causes xerostomia (~39%), fatigue, nausea, myelosuppression, and mild renal risk—motivating full-mAb Ac-225 alpha-therapy (CONV01-α).",
    relatedRoutes: [
      { hash: "#driver/ar", label: "Driver #20: AR (PSMA Radioligands)" },
      { hash: "#foundations/nextgen-modalities", label: "Ch. 6: Radio-Theranostics (β vs α)" }
    ],
    refs: ["PMID:34161051", "NCT03511664"]
  },
  {
    id: "drug-imatinib",
    term: "Imatinib (Gleevec / STI571)",
    aliases: ["imatinib", "Gleevec", "STI571"],
    caseSensitive: false,
    category: "1st-Gen Type-II ATP-Site Kinase Inhibitor",
    specs: "Oral Type-II DFG-out TKI · BCR-ABL1, KIT (exon 11/9) & PDGFR · Novartis · FDA Approved May 2001 (IRIS / GIST)",
    plainSummary: "The single most famous pill in precision oncology: by locking onto the inactive DFG-out shape of BCR-ABL1 and KIT, imatinib turned fatal chronic myeloid leukemia into an 83.3% 10-year survival story and transformed metastatic GIST.",
    hardcoreMechanism: "Oral Type-II ATP-competitive inhibitor selectively recognizing the rare inactive DFG-out conformation of ABL1 (PDB 2HYY) and c-KIT (PDB 1T46) as well as non-D842V PDGFRA—achieving remarkable selectivity over closely related SRC kinases. Fails when mutations destabilize DFG-out (ABL1 P-loop), lock DFG-in (KIT D816V, PDGFRA D842V), or block the back pocket (ABL1 T315I, KIT V654A/T670I).",
    clinicalEngineering: "Fast-tracked by FDA in May 2001 (<3 months review); Phase 3 IRIS (NCT00006343, NEJM 2003 & 2017) delivered 83.3% 10-year OS in CML. In metastatic GIST (Demetri et al., NEJM 2002), transformed outcomes overnight (~54% ORR, ~20-mo mPFS, >5-yr mOS vs <1 yr historically). Side effects: periorbital/peripheral edema, muscle cramps, nausea/diarrhea, fatigue, and mild cytopenias—exceptionally safe across >20 years of chronic use.",
    relatedRoutes: [
      { hash: "#driver/bcr_abl", label: "Driver #21: BCR-ABL (3D 2HYY)" },
      { hash: "#driver/kit_pdgfra", label: "Driver #23: KIT / PDGFRA (3D 1T46)" }
    ],
    refs: ["PMID:12637609", "PMID:28273028", "PMID:12181401", "NCT00006343", "PDB:2HYY", "PDB:1T46"]
  },
  {
    id: "drug-ponatinib",
    term: "Ponatinib (Iclusig)",
    aliases: ["ponatinib", "Iclusig"],
    caseSensitive: false,
    category: "3rd-Gen Ethynyl-Linker Pan-BCR-ABL1 TKI",
    specs: "Oral Type-II TKI with linear C≡C ethynyl linker · Conquers ABL1 T315I · Ariad / Takeda · FDA Approved (PACE / OPTIC)",
    plainSummary: "The first pill to conquer the ABL1 T315I gatekeeper mutation by threading a razor-thin triple-bond linker past Ile315—at the steep price of off-target vascular VEGFR/FGFR blockade causing arterial blood clots.",
    hardcoreMechanism: "Engineered with a slender linear carbon–carbon triple bond (ethynyl linker) connecting its hinge binder to its DFG-out back-pocket tail, slipping cleanly past the bulky Ile315 gatekeeper side chain without steric clash. However, that sleek geometry also potently inhibits vascular endothelial kinases VEGFR2, FGFR, and TIE2.",
    clinicalEngineering: "Phase 2 PACE (NCT01207440, NEJM 2013 & Blood 2018) achieved 56% MCyR overall and 70% MCyR in T315I-mutant CML-CP (also approved in Ph+ ALL). Severe cumulative arterial occlusive events (~25–31% in PACE: MI, stroke, peripheral ischemia) forced a temporary 2013 FDA suspension, black-box warning, and response-guided dose de-escalation (45 mg → 15 mg in OPTIC). Other toxicities: hypertension, VTE, heart failure, pancreatitis, hepatotoxicity.",
    relatedRoutes: [
      { hash: "#driver/bcr_abl", label: "Driver #21: BCR-ABL" }
    ],
    refs: ["PMID:24180494", "PMID:29567798", "NCT01207440"]
  },
  {
    id: "drug-asciminib",
    term: "Asciminib (Scemblix / ABL001)",
    aliases: ["asciminib", "Scemblix", "ABL001"],
    caseSensitive: false,
    category: "4th-Gen Allosteric STAMP BCR-ABL1 Inhibitor",
    specs: "Oral myristoyl-pocket allosteric clamp · Zero ATP-site overlap · Covers T315I · Novartis · FDA Approved (3L+ 2021; 1L Oct 2024)",
    plainSummary: "An architectural masterpiece in kinase medicine: by abandoning the crowded ATP pocket for ABL1's unique C-lobe myristoyl cavity, asciminib beats standard TKIs in frontline CML and conquers T315I without vascular thrombosis.",
    hardcoreMechanism: "First-in-class STAMP (Specifically Targeting the ABL Myristoyl Pocket) inhibitor occupying ABL1's C-lobe lipid pocket far from the ATP site, mimicking the lost N-terminal myristoyl tail to restore native SH3/SH2 auto-inhibitory clamping across both wild-type and T315I-mutant BCR-ABL1 while sparing the rest of the ~518-kinase human kinome.",
    clinicalEngineering: "FDA approved Oct 2021 for 3L+ CML-CP and T315I (ASCEMBL Phase 3, NCT03106779: 24-wk MMR 25.5% vs 13.2% bosutinib) and Oct 29, 2024 for newly diagnosed 1L CML-CP via Phase 3 ASC4FIRST (NCT04971226, NEJM 2024: 48-wk MMR 67.7% vs 49.0% vs investigator-selected TKIs, with 4.5% vs 11.1% AE discontinuation). Side effects: thrombocytopenia, neutropenia, asymptomatic lipase/amylase elevation, mild hypertension, and fatigue.",
    relatedRoutes: [
      { hash: "#driver/bcr_abl", label: "Driver #21: BCR-ABL" }
    ],
    refs: ["PMID:34407542", "PMID:38820078", "NCT03106779", "NCT04971226"]
  },
  {
    id: "drug-vt3989",
    term: "VT3989 (Pan-TEAD Auto-Palmitoylation Inhibitor)",
    aliases: ["VT3989"],
    caseSensitive: true,
    category: "Oral Pan-TEAD Auto-Palmitoylation Inhibitor",
    specs: "Oral small molecule · TEAD1–4 central ~500 Å³ lipid pocket · Intermittent 2-wk-on/2-wk-off · Vivace · Nat Med 2025 → Phase 3",
    plainSummary: "A first-in-class Hippo-pathway pill that slips into TEAD's central lipid pocket to block YAP/TAZ transcription—achieving 32% ORR and 10-month PFS in salvage mesothelioma once intermittent dosing solved reversible kidney albuminuria.",
    hardcoreMechanism: "Occupies the conserved ~500 Å³ central hydrophobic lipid cavity of TEAD1–4 (PDB 6GE3), blocking self-catalyzed palmitoylation of a buried cysteine residue and allosterically destabilizing YAP1/TAZ–TEAD transcriptional complexes without needing a pocket on disordered YAP1.",
    clinicalEngineering: "In Phase 1/2 (NCT04665206, Yap et al., Nat Med Oct 2025, N=172; 135 mesothelioma), achieved 26% ORR across optimized mesothelioma doses, rising to 32% ORR, 86% DCR, and 10-month mPFS (n=22) with UACR-guided intermittent 2-weeks-on/2-weeks-off dosing (50–100 mg QD, ~9-day half-life)—slashing albuminuria from 22.2% (continuous) to 4.9% with zero irreversible kidney injury! Earned FDA Orphan Drug & Fast Track; advancing to Phase 3 mesothelioma and osimertinib/RAS(ON) persister combos. Side effects: mostly Grade 1–2 reversible UACR elevation (~31%), proteinuria (~28%), edema (~23%), fatigue, nausea (8.7% Grade ≥3 TRAEs).",
    relatedRoutes: [
      { hash: "#driver/nf2_yap_tead", label: "Driver #22: NF2 / YAP / TEAD (3D 6GE3)" },
      { hash: "#foundations/pharmacology-resistance", label: "Ch. 8: Intermittent PK Scheduling" }
    ],
    refs: ["PMID:41111090", "PMID:26900866", "NCT04665206", "PDB:6GE3"]
  },
  {
    id: "drug-iag933",
    term: "IAG933 (Direct YAP/TAZ:TEAD PPI Disruptor)",
    aliases: ["IAG933"],
    caseSensitive: true,
    category: "Oral Direct YAP/TAZ:TEAD Interface-3 PPI Disruptor",
    specs: "Oral small molecule · TEAD1–4 outer Interface-3 Ω-loop pocket · Novartis · Phase 1 (NCT04857372) & MAPK Combos",
    plainSummary: "Novartis's structurally orthogonal Hippo-pathway pill that directly pries YAP and TAZ off TEAD's outer Interface-3 surface without touching the internal palmitate pocket—proving direct TF-PPI disruption works cleanly in humans.",
    hardcoreMechanism: "Directly binds the hot-spot Interface-3 Ω-loop pocket on the exterior surface of all four TEAD isoforms (TEAD1–4), physically displacing YAP1 and TAZ coactivators independent of central-pocket auto-palmitoylation.",
    clinicalEngineering: "Preclinical mechanism published in Nature Cancer (Chapeau et al., 2024); ESMO 2025 first-in-human Phase 1 readout (NCT04857372, N=136, 83.8% mesothelioma) established 300 mg QD continuous MTD with only 5.7% Grade ≥3 TRAEs and 16.6% ORR in pleural mesothelioma (n=30), advancing into KRAS/EGFR/MAPK drug-tolerant persister combinations.",
    relatedRoutes: [
      { hash: "#driver/nf2_yap_tead", label: "Driver #22: NF2 / YAP / TEAD" }
    ],
    refs: ["PMID:38565920", "NCT04857372", "PDB:6GE3"]
  },
  {
    id: "drug-ripretinib",
    term: "Ripretinib (Qinlock / DCC-2618)",
    aliases: ["ripretinib", "Qinlock", "DCC-2618"],
    caseSensitive: false,
    category: "Switch-Control KIT / PDGFRA Kinase Inhibitor",
    specs: "Oral dual-binding switch-pocket TKI · Broad KIT exons 9/11/13/14/17/18 coverage · Deciphera / Ono · FDA Approved (4L GIST, INVICTUS)",
    plainSummary: "An ingenious 'switch-control' oral pill that wedges into the conformational switch pocket of KIT and PDGFRA to force even resistant activation loops back into an inactive state—delivering clean 4th-line GIST survival gains.",
    hardcoreMechanism: "Dual-binding switch-control inhibitor engaging both the hydrophobic switch pocket and the activation switch loop to stabilize an inactive KIT/PDGFRA conformation across primary exon 9/11 and broad secondary exon 13, 14, 17, and 18 resistance mutations.",
    clinicalEngineering: "FDA approved for 4L GIST after Phase 3 INVICTUS (NCT03353753, Lancet Oncol 2020: mPFS 6.3 vs 1.0 mo, HR 0.15; mOS 15.1 vs 6.6 mo). In 2L INTRIGUE (JCO 2022), matched sunitinib overall (mPFS 8.0 vs 8.3 mo) with dramatically cleaner tolerability and strong exploratory advantage in exon 11 + exon 17/18 ctDNA subgroups. Side effects: alopecia (~52%), fatigue, nausea, abdominal pain, constipation, myalgia, and mild hand-foot syndrome.",
    relatedRoutes: [
      { hash: "#driver/kit_pdgfra", label: "Driver #23: KIT / PDGFRA" }
    ],
    refs: ["PMID:32511981", "PMID:35947817", "NCT03353753"]
  },
  {
    id: "drug-avapritinib",
    term: "Avapritinib (Ayvakit / BLU-285)",
    aliases: ["avapritinib", "Ayvakit", "BLU-285"],
    caseSensitive: false,
    category: "Type-I DFG-In KIT/PDGFRA Activation-Loop TKI",
    specs: "Oral CNS-penetrant Type-I TKI · PDGFRA D842V & KIT D816V · Blueprint / Sanofi · FDA Approved (NAVIGATOR / PIONEER)",
    plainSummary: "The active-state Type-I pill that conquered historically 0%-response PDGFRA D842V GIST (88% ORR) and KIT D816V mastocytosis—while teaching a sharp lesson about CNS cognitive toxicity and intracranial bleeding at high 300 mg doses.",
    hardcoreMechanism: "Selectively binds the active DFG-in conformation locked permanently by PDGFRA exon 18 D842V and KIT exon 17 D816V mutations, overcoming complete primary resistance to Type-II DFG-out inhibitors (imatinib, sunitinib, regorafenib).",
    clinicalEngineering: "FDA approved January 2020 for PDGFRA exon 18-mutant GIST (NAVIGATOR, NCT02508532, Lancet Oncol 2020: 88% ORR, 98% DCR in D842V!) and for advanced and indolent systemic mastocytosis (PIONEER, NCT03731260, NEJM Evid 2023 at low 25 mg daily dose). At 300 mg GIST doses, high brain penetration caused cognitive impairment (~40%) and intracranial hemorrhage (~1–3%, requiring platelet ≥50k monitoring), limiting broader 2L/3L GIST dominance (VOYAGER missed vs regorafenib) and inspiring brain-sparing bezuclastinib.",
    relatedRoutes: [
      { hash: "#driver/kit_pdgfra", label: "Driver #23: KIT / PDGFRA" }
    ],
    refs: ["PMID:32615108", "PMID:38320129", "NCT02508532", "NCT03731260"]
  },
  {
    id: "drug-bezuclastinib",
    term: "Bezuclastinib (CGT9486)",
    aliases: ["bezuclastinib", "CGT9486"],
    caseSensitive: false,
    category: "Brain-Sparing Type-I KIT Exon 17/18 TKI",
    specs: "Oral minimally brain-penetrant Type-I KIT TKI · + Sunitinib in 2L GIST · Cogent Biosciences · FDA Approved Nov 2026 (PEAK)",
    plainSummary: "A brain-sparing Type-I KIT exon 17/18 pill approved in November 2026 alongside sunitinib—simultaneously wiping out polyclonal exon 13/14 and exon 17/18 GIST resistance to cut progression risk in half without avapritinib's brain toxicity.",
    hardcoreMechanism: "Potent, selective Type-I DFG-in KIT inhibitor covering exon 17/18 activation-loop mutations (D816V, N822K) engineered with minimal blood-brain barrier penetration to avoid CNS cognitive impairment and intracranial hemorrhage. Paired with sunitinib (which covers exon 13 V654A and exon 14 T670I), the doublet blankets every major polyclonal imatinib-resistance clade simultaneously.",
    clinicalEngineering: "FDA approved November 2026 as 2L therapy for imatinib-resistant/intolerant GIST based on Phase 3 PEAK (NCT05208047): bezuclastinib + sunitinib cut progression/death risk in half (mPFS 16.5 vs 9.2 mo, HR 0.50; ORR 46% vs 26%; estimated mean treatment duration 21.4 mo). Side effects: sunitinib-like baseline plus reversible hair color changes and mild transaminitis, with minimal CNS cognitive toxicity or intracranial hemorrhage.",
    relatedRoutes: [
      { hash: "#driver/kit_pdgfra", label: "Driver #23: KIT / PDGFRA" }
    ],
    refs: ["PMID:42690334", "NCT05208047"]
  },
  {
    id: "drug-ivosidenib",
    term: "Ivosidenib (Tibsovo / AG-120)",
    aliases: ["ivosidenib", "Tibsovo", "AG-120"],
    caseSensitive: false,
    category: "Oral Mutant-IDH1 Allosteric Inhibitor",
    specs: "Oral allosteric homodimer-interface mIDH1 inhibitor · Low BBB penetration · Agios / Servier · FDA Approved (AML, MDS & ClarIDHy)",
    plainSummary: "An oral mutant-selective IDH1 pill that shuts off toxic 2-hydroxyglutarate synthesis to unlock stalled blood-cell differentiation in AML and slow cholangiocarcinoma—leaving brain gliomas to brain-penetrant vorasidenib.",
    hardcoreMechanism: "Binds the deep allosteric pocket along the homodimer interface unique to open, Mg2+-free mutant IDH1 (PDB 8T7O), locking mIDH1 into an inactive conformation that stops D-2-hydroxyglutarate (2-HG) overproduction while sparing wild-type IDH1 cleanly.",
    clinicalEngineering: "FDA approved in R/R IDH1-mutant AML (NCT02074839, NEJM 2018: 41.6% ORR, 21.6% CR), unfit 1L AML (+ azacitidine, AGILE), MDS, and previously treated IDH1-mutant cholangiocarcinoma (Phase 3 ClarIDHy, NCT02989857, Lancet Oncol 2020: mPFS 2.7 vs 1.4 mo, HR 0.37; crossover-adjusted mOS 10.3 vs 5.1 mo). Side effects: black-box IDH Differentiation Syndrome (~11–19% in AML: fever, dyspnea, pulmonary infiltrates, hypotension—treat promptly with dexamethasone), QTc prolongation (~10%), leukocytosis, fatigue, and diarrhea.",
    relatedRoutes: [
      { hash: "#driver/idh1_2", label: "Driver #24: IDH1 / IDH2 (3D 8T7O)" }
    ],
    refs: ["PMID:29860938", "PMID:32416072", "PMID:34554208", "NCT02074839", "NCT02989857", "PDB:8T7O"]
  },
  {
    id: "drug-vorasidenib",
    term: "Vorasidenib (Voranigo / AG-881)",
    aliases: ["vorasidenib", "Voranigo", "AG-881"],
    caseSensitive: false,
    category: "Brain-Penetrant Dual Mutant-IDH1/2 Inhibitor",
    specs: "Oral CNS-penetrant allosteric mIDH1/2 inhibitor (~1.3:1 brain:plasma) · Servier (ex-Agios) · FDA Approved Aug 6, 2024 (INDIGO)",
    plainSummary: "The first major breakthrough in low-grade brain glioma in over 20 years: explicitly engineered to cross the blood-brain barrier and suppress tumor 2-HG by >90%, more than doubling progression-free survival and delaying toxic brain radiation.",
    hardcoreMechanism: "Binds the allosteric homodimer-interface pocket of both mutant IDH1 and mutant IDH2 with optimized blood-brain barrier permeability (~1.3:1 brain-to-plasma exposure in preclinical models; >90% intratumoral 2-HG reduction confirmed in surgical human glioma trials), lifting 2-HG epigenetic arrest without touching wild-type IDH1/2.",
    clinicalEngineering: "FDA approved August 6, 2024 for adult and pediatric (≥12 yr) Grade 2 IDH1/2-mutant astrocytoma or oligodendroglioma post-surgery based on Phase 3 INDIGO (NCT04164901, NEJM 2023): more than doubled mPFS (27.7 vs 11.1 mo, HR 0.39, P<0.001) and sharply delayed brain radiation/chemo (time-to-next-intervention HR 0.26). Key insight: early Grade 2 intervention catches tumors while still 2-HG-dependent. Side effects: reversible ALT (Grade ≥3 in 9.6%) and AST (Grade ≥3 in 4.2%) elevations requiring LFT monitoring, fatigue, headache, mild nausea/diarrhea; no differentiation syndrome in glioma.",
    relatedRoutes: [
      { hash: "#driver/idh1_2", label: "Driver #24: IDH1 / IDH2" }
    ],
    refs: ["PMID:37272516", "NCT04164901"]
  },
  {
    id: "drug-larotrectinib",
    term: "Larotrectinib (Vitrakvi / LOXO-101)",
    aliases: ["larotrectinib", "Vitrakvi", "LOXO-101"],
    caseSensitive: false,
    category: "1st-Gen Tissue-Agnostic Selective Pan-TRK TKI",
    specs: "Oral ATP-competitive pan-TRK (TRKA/B/C) inhibitor · Moderate CNS penetration · Loxo / Bayer · FDA Approved Nov 2018",
    plainSummary: "The first tissue-agnostic small-molecule cancer drug ever approved by the FDA: it shrinks NTRK-fusion tumors across infants and adults regardless of organ of origin with a remarkable 75–79% response rate.",
    hardcoreMechanism: "Highly selective oral ATP-competitive inhibitor of TRKA, TRKB, and TRKC kinase domains (>80% identity) with minimal off-target kinome inhibition and moderate blood-brain barrier exposure—reducing vestibular/cognitive CNS side effects compared with higher-CNS-penetration pan-TRK inhibitors.",
    clinicalEngineering: "FDA approved November 2018 for adult and pediatric NTRK fusion-positive solid tumors based on NAVIGATE/SCOUT/LOXO-TRK-14001 (NCT02576431: 75% ORR in NEJM 2018; 79% ORR across n=153 in Lancet Oncol 2020 with multi-year median DoR). Eventual on-target escape occurs via solvent-front TRKA G595R / TRKC G623R mutations (conquered by repotrectinib). On-target wild-type neuronal TRK toxicities: dizziness (~25%), weight gain (~15–20% via hypothalamic BDNF–TRKB blockade), mild paresthesias, ALT/AST elevation, and rebound withdrawal pain (~30%) upon dose holds.",
    relatedRoutes: [
      { hash: "#driver/ntrk", label: "Driver #25: NTRK (TRKA/B/C)" }
    ],
    refs: ["PMID:29466156", "PMID:32105622", "PMID:32422171", "NCT02576431", "PDB:5KVT"]
  },
  {
    id: "drug-repotrectinib",
    term: "Repotrectinib (Augtyro / TPX-0005)",
    aliases: ["repotrectinib", "Augtyro", "TPX-0005"],
    caseSensitive: false,
    category: "2nd-Gen Compact Macrocyclic TRK / ROS1 / ALK TKI",
    specs: "Oral 355 Da compact 3D macrocycle · Crushes TRKA G595R / TRKC G623R & ROS1 G2032R · Turning Point / BMS · FDA Approved Jun 2024",
    plainSummary: "An ultra-compact 355-dalton ring-shaped pill small enough to tuck deep inside the ATP pocket without touching the solvent-front rim—defeating G595R and G623R resistance mutations in both TKI-naive and pretreated NTRK tumors.",
    hardcoreMechanism: "Rigid 355 Da 3D macrocyclic Type-I kinase inhibitor packed tightly into the inner ATP cleft of TRKA/B/C, ROS1, and ALK without extending out toward solvent-front residues (TRKA Gly595, TRKB Gly639, TRKC Gly623, ROS1 Gly2032), retaining single-digit nanomolar potency against solvent-front mutants alongside strong blood-brain barrier penetration.",
    clinicalEngineering: "FDA granted accelerated approval June 13, 2024 for adult and pediatric (≥12 yr) NTRK fusion-positive solid tumors (both TKI-naive and TKI-pretreated) based on TRIDENT-1 (NCT03093116: 58% ORR TKI-naive, 50% ORR TKI-pretreated including solvent-front mutants; also approved in ROS1+ NSCLC). High CNS TRK engagement causes pronounced on-target neurologic toxicity: dizziness (~60%+, managed via 160 mg QD × 14d → BID ramp-up), dysgeusia (~50%), peripheral neuropathy (~47%), ataxia (~20%), constipation, weight gain, and withdrawal pain.",
    relatedRoutes: [
      { hash: "#driver/ntrk", label: "Driver #25: NTRK (TRKA/B/C)" },
      { hash: "#driver/alk_ros1_ret", label: "Driver #14: ALK / ROS1 / RET" }
    ],
    refs: ["PMID:41639379", "NCT03093116"]
  },
  {
    id: "drug-pembrolizumab",
    term: "Pembrolizumab (Keytruda)",
    aliases: ["Keytruda", "pembrolizumab"],
    caseSensitive: false,
    category: "Fc-Silent Anti-PD-1 Checkpoint Monoclonal Antibody",
    specs: "Humanized IgG4 S228P mAb (~150 kDa, ~15 nm, t1/2 ~21 d) · PD-1 checkpoint blocker · Merck · FDA Approved (40+ Indications)",
    plainSummary: "The foundational anti-PD-1 checkpoint antibody: it physically blocks tumor PD-L1 from hitting the stand-down receptor on killer T-cells—transforming T-cell-infiltrated tumors while showing sharp primary resistance in immune-cold STK11/KEAP1-mutant lung cancer.",
    hardcoreMechanism: "Fc-silent humanized IgG4 monoclonal antibody stabilized with the hinge S228P mutation (preventing Fab-arm exchange while abolishing FcγR/C1q depletion of bound T-cells; Scapin et al., NSMB 2015). Binds PD-1 on antigen-experienced CD8+ T-cells to sever inhibitory PD-1:PD-L1 signaling and restore cytolytic effector function—strictly requiring pre-existing tumor-infiltrating T-cells and intact MHC-I presentation.",
    clinicalEngineering: "Global oncology backbone across melanoma, NSCLC, MSI-H tissue-agnostic tumors, HNSCC, bladder, and combination regimens (+ mRNA-4157 in KEYNOTE-942, + ficerafusp in FORTIFI-HN01, + STK-012 in SYNERGY-101). Classic primary resistance occurs in STING-silenced KRAS/STK11-mutant NSCLC (ORR drops from ~28–35% to ~7.4%, mPFS ~1.8 mo; Skoulidis et al., Cancer Discov 2018). Side effects: immune-related adverse events (pneumonitis, thyroiditis/endocrinopathies, colitis, hepatitis, dermatitis).",
    relatedRoutes: [
      { hash: "#foundations/immune-escape", label: "Ch. 2: PD-1/PD-L1 Immune Escape" },
      { hash: "#driver/stk11", label: "Driver #17: STK11 (Primary PD-1 Resistance)" },
      { hash: "#foundations/discovery-antibodies", label: "Ch. 4: IgG4 S228P Fc Engineering" }
    ],
    refs: ["PMID:26595420", "PMID:29773717", "PMID:38246194", "NCT03897881"]
  },
  {
    id: "drug-nivolumab",
    term: "Nivolumab (Opdivo)",
    aliases: ["Opdivo", "nivolumab"],
    caseSensitive: false,
    category: "Fc-Silent Anti-PD-1 Checkpoint Monoclonal Antibody",
    specs: "Fully human IgG4 S228P mAb (~150 kDa, ~15 nm) · PD-1 checkpoint blocker · Bristol Myers Squibb · FDA Approved (CheckMate 067)",
    plainSummary: "A cornerstone fully human anti-PD-1 antibody that—paired with anti-CTLA-4 ipilimumab in CheckMate 067—delivered a 10-year survival tail keeping 37% of metastatic melanoma patients alive a decade later.",
    hardcoreMechanism: "Fully human IgG4 S228P monoclonal antibody blocking the PD-1 inhibitory receptor on T-cells without triggering Fc-mediated T-cell depletion, restoring effector cytokine release and cytolysis when tumor cells display MHC-I peptides. Synergizes with anti-CTLA-4 (ipilimumab) to pair lymph-node T-cell priming with intratumoral brake release.",
    clinicalEngineering: "Landmark 10-year final CheckMate 067 readout (Wolchok et al., NEJM 2025; NCT01844505): nivolumab + ipilimumab achieved 71.9-month mOS vs 19.9 mo for ipilimumab alone (HR 0.53), 37% 10-year OS, and median melanoma-specific survival >120 months! Also served as the rigorous control arm exposing the failure of randomly PEGylated IL-2 NKTR-214 in PIVOT IO-001 (36.0% mono ORR vs 27.7% combo). Side effects: immune-mediated colitis, hepatitis, pneumonitis, endocrinopathies, and dermatitis (elevated when combined with ipilimumab).",
    relatedRoutes: [
      { hash: "#foundations/pharmacology-resistance", label: "Ch. 8: Reading IO Survival Tails" },
      { hash: "#foundations/immune-escape", label: "Ch. 2: Checkpoint Blockade" }
    ],
    refs: ["PMID:39282897", "PMID:37651676", "NCT01844505", "NCT03635983"]
  },
  {
    id: "drug-tebentafusp",
    term: "Tebentafusp (Kimmtrak / IMCgp100)",
    aliases: ["tebentafusp", "IMCgp100", "Kimmtrak"],
    caseSensitive: false,
    category: "1st FDA-Approved ImmTAC (pMHC × CD3 Bispecific)",
    specs: "Soluble affinity-enhanced TCR × anti-CD3 fusion · gp100 / HLA-A*02:01 · Immunocore · FDA Approved Jan 2022 (IMCgp100-202)",
    plainSummary: "The first FDA-approved T-cell-receptor therapeutic in medicine: an off-the-shelf soluble TCR fused to anti-CD3 that reads intracellular gp100 on HLA-A*02:01 and doubled survival odds in metastatic uveal melanoma.",
    hardcoreMechanism: "Immune-mobilizing monoclonal T-cell receptor against cancer (ImmTAC) fusing a soluble, picomolar affinity-enhanced TCR (up to 10^6-fold tighter than natural TCRs) targeting the intracellular melanocyte peptide gp100 presented on HLA-A*02:01 directly to an anti-CD3 effector arm—redirecting polyclonal T-cells to lyse tumors independently of cell-surface antigens.",
    clinicalEngineering: "FDA approved January 2022 for HLA-A*02:01-positive unresectable or metastatic uveal melanoma after Phase 3 IMCgp100-202 (Nathan et al., NEJM 2021; NCT03070392) proved transformative overall survival superiority (1-year OS 73% vs 59%, HR 0.51; P < 0.001) despite low radiographic ORR. Key constraints: restricted strictly to HLA-A*02:01 (~40–50% of European-ancestry patients) and vulnerable to B2M/MHC-I loss. Side effects: cytokine release syndrome (managed via step-up dosing) and on-target gp100 melanocyte rash/pruritus/vitiligo.",
    relatedRoutes: [
      { hash: "#foundations/nextgen-modalities", label: "Ch. 6: Soluble pMHC ImmTACs" }
    ],
    refs: ["PMID:34551229", "NCT03070392"]
  },
  {
    id: "drug-brenetafusp",
    term: "Brenetafusp (IMC-F106C)",
    aliases: ["brenetafusp", "IMC-F106C"],
    caseSensitive: false,
    category: "PRAME-Targeting ImmTAC (pMHC × CD3 Bispecific)",
    specs: "Soluble affinity-enhanced TCR × anti-CD3 · Intracellular PRAME / HLA-A*02:01 · Immunocore · Phase 3 PRISM-MEL-301",
    plainSummary: "Extending the ImmTAC blueprint beyond eye melanoma into broad solid tumors: an off-the-shelf soluble TCR targeting the ultra-clean intracellular cancer-testis protein PRAME on HLA-A*02:01.",
    hardcoreMechanism: "Fuses a picomolar affinity-matured soluble TCR recognizing an intracellular PRAME peptide displayed on HLA-A*02:01 to an anti-CD3 T-cell-recruiting arm, tapping a high-prevalence cancer-testis antigen virtually absent from healthy vital adult organs.",
    clinicalEngineering: "Phase 1/2 dose-escalation results (Williams et al., Nat Cancer 2026; NCT04262466) demonstrated monotherapy antitumor activity and manageable CRS across HLA-A*02:01+ solid tumors, launching the registrational Phase 3 PRISM-MEL-301 trial in untreated advanced melanoma (NCT06112314). Shares ImmTAC constraints of HLA-A*02:01 restriction and dependence on intact tumor MHC-I.",
    relatedRoutes: [
      { hash: "#foundations/nextgen-modalities", label: "Ch. 6: Soluble pMHC ImmTACs" }
    ],
    refs: ["PMID:43167395", "NCT04262466", "NCT06112314"]
  },
  {
    id: "drug-mrna-4157",
    term: "mRNA-4157 (V940 / Intismeran Autogene)",
    aliases: ["mRNA-4157", "V940", "intismeran autogene"],
    caseSensitive: false,
    category: "Personalized Neoantigen mRNA-LNP Cancer Vaccine",
    specs: "Ionizable LNP-encapsulated mRNA encoding up to 34 patient-specific neoantigens · Moderna / Merck · Phase 3 V940-001",
    plainSummary: "A custom-manufactured mRNA vaccine built from each patient's own tumor DNA to teach killer T-cells up to 34 unique cancer mutations at once—cutting melanoma recurrence risk by 44% alongside pembrolizumab.",
    hardcoreMechanism: "Whole-exome and RNA sequencing of a patient's resected tumor selects up to 34 clonal, HLA-presented somatic neoantigens encoded on a single synthetic mRNA strand packaged inside ionizable lipid nanoparticles (LNPs). Intramuscular uptake by antigen-presenting cells translates and presents the custom neoantigens to prime polyclonal CD8+ and CD4+ memory T-cells.",
    clinicalEngineering: "In randomized Phase 2b KEYNOTE-942 in resected high-risk stage IIIB–IV melanoma (Weber et al., Lancet 2024; NCT03897881), mRNA-4157 + pembrolizumab boosted 18-month recurrence-free survival to 79% vs 62% for pembrolizumab alone (HR 0.561; 95% CI 0.309–1.017) with mostly Grade 1–2 vaccine reactions (fatigue, injection-site pain, chills), launching global Phase 3 V940-001 (INTerpath-001, NCT05933577). Bottleneck: bespoke ~6-week patient-specific manufacturing turnaround.",
    relatedRoutes: [
      { hash: "#foundations/nextgen-modalities", label: "Ch. 6: mRNA Vaccines & LNPs" }
    ],
    refs: ["PMID:38246194", "NCT03897881", "NCT05933577"]
  },
  {
    id: "drug-t-vec",
    term: "Talimogene Laherparepvec (T-VEC)",
    aliases: ["T-VEC", "talimogene laherparepvec"],
    caseSensitive: false,
    category: "1st FDA-Approved Oncolytic Virus (HSV-1)",
    specs: "Attenuated intralesional HSV-1 armed with GM-CSF (~150–200 nm virion) · Amgen · FDA Approved Oct 2015 (OPTiM)",
    plainSummary: "The first FDA-approved cancer-killing virus: an engineered herpes simplex virus injected directly into melanoma lesions that replicates selectively in interferon-defective tumor cells, lyses them, and secretes GM-CSF to summon dendritic cells.",
    hardcoreMechanism: "Attenuated HSV-1 with ICP34.5 and ICP47 deletions that restrict viral replication to tumor cells with defective antiviral interferon/PKR pathways while enhancing antigen presentation, armed with human GM-CSF to recruit dendritic cells for systemic abscopal T-cell priming.",
    clinicalEngineering: "FDA approved October 2015 for unresectable melanoma after Phase 3 OPTiM (Andtbacka et al., J Clin Oncol 2015; NCT00769704) delivered a 16.3% durable response rate vs 2.1% for GM-CSF (ORR 26.4% vs 5.7%). Intralesional needle delivery sidesteps systemic IV neutralizing antibodies and hepatic Kupffer-cell clearance, but limits reach in deep visceral metastases. Side effects: mild flu-like fatigue, chills, pyrexia, nausea, and injection-site pain.",
    relatedRoutes: [
      { hash: "#foundations/nextgen-modalities", label: "Ch. 6: Oncolytic Virotherapy" }
    ],
    refs: ["PMID:26014293", "NCT00769704"]
  },
  {
    id: "drug-cretostimogene",
    term: "Cretostimogene Grenadenorepvec (CG0070)",
    aliases: ["cretostimogene", "cretostimogene grenadenorepvec", "CG0070"],
    caseSensitive: false,
    category: "RB1-Selective Oncolytic Adenovirus (Intravesical)",
    specs: "E2F-1-promoter-regulated adenovirus armed with GM-CSF · Intravesical bladder delivery · CG Oncology · Phase 3 BOND-003 (75% CR)",
    plainSummary: "A smart bladder-cancer virus wired to an E2F-1 switch so it replicates ONLY inside RB1-broken cancer cells—delivering a 75% complete response rate with zero Grade 3–4 treatment-related side effects when instilled directly into the bladder.",
    hardcoreMechanism: "Engineered serotype-5 adenovirus placing viral E1A replication strictly under the human E2F-1 promoter while encoding human GM-CSF. Healthy bladder epithelium with intact hypophosphorylated RB1 keeps E2F-1 silenced and blocks replication; RB1-pathway-defective urothelial tumor cells unleash E2F-1, triggering selective oncolytic lysis and local GM-CSF immune priming.",
    clinicalEngineering: "In Phase 3 BOND-003 Cohort C for high-risk BCG-unresponsive non-muscle-invasive bladder cancer with carcinoma in situ (Tyson et al., Lancet Oncol 2026; NCT04452591), achieved a landmark 75% complete response rate (83/110 patients) with 0% Grade 3–4 treatment-related adverse events. Intravesical catheter instillation directly bathes the mucosal tumor while bypassing systemic IV antibody neutralization and liver Kupffer clearance.",
    relatedRoutes: [
      { hash: "#foundations/nextgen-modalities", label: "Ch. 6: Oncolytic Virotherapy" },
      { hash: "#driver/rb1", label: "Driver #09: RB1 Pathway Vulnerability" }
    ],
    refs: ["PMID:42508433", "NCT04452591"]
  },
  {
    id: "drug-revumenib",
    term: "Revumenib (Revuforj)",
    aliases: ["revumenib", "Revuforj"],
    caseSensitive: false,
    category: "1st-in-Class Oral Menin–KMT2A Epigenetic Inhibitor",
    specs: "Oral small-molecule PPI blocker (Menin:KMT2A) · Syndax Pharmaceuticals · FDA Approved Nov 15, 2024 (AUGMENT-101)",
    plainSummary: "The first FDA-approved oral Menin inhibitor: instead of poisoning leukemia cells with chemo, it breaks the chromatin anchor driving HOXA/MEIS1 transcription and forces frozen acute-leukemia blasts to mature into normal blood cells.",
    hardcoreMechanism: "Potently disrupts the protein–protein interaction between scaffold protein Menin and the KMT2A (MLL1) chromatin-remodeling complex, extinguishing aberrant HOXA9 and MEIS1 leukemogenic transcription and triggering terminal myeloid differentiation in KMT2A-rearranged and NPM1-mutant acute leukemias.",
    clinicalEngineering: "FDA approved November 15, 2024 for relapsed/refractory KMT2A-rearranged acute leukemia based on AUGMENT-101 (Issa et al., Nature 2023 & JCO 2025; NCT04065399): 22.8% CR + CRh rate and 63.2% ORR (68.2% MRD-negative among responders). Hallmark on-mechanism toxicities: Differentiation Syndrome (Grade ≥3 in 16.0%) and QTc prolongation (13.8%); acquired on-target MEN1 pocket resistance mutations can emerge under monotherapy.",
    relatedRoutes: [
      { hash: "#foundations/nextgen-modalities", label: "Ch. 6: Epigenetic & Chromatin Reprogrammers" }
    ],
    refs: ["PMID:36922593", "PMID:39121437", "NCT04065399"]
  },
  {
    id: "drug-selinexor",
    term: "Selinexor (Xpovio)",
    aliases: ["selinexor", "Xpovio"],
    caseSensitive: false,
    category: "Pulsed Oral XPO1 Nuclear-Export Inhibitor",
    specs: "Oral covalent reversible XPO1 (Exportin-1) inhibitor · Pulsed BIW / QW schedule · Karyopharm · FDA Approved (STORM / BOSTON)",
    plainSummary: "An oral pill that plugs the nuclear export pump XPO1 to trap tumor-suppressor proteins inside cancer nuclei—teaching clinical pharmacology how twice-weekly and once-weekly pulsed schedules rescue bone-marrow and gut tolerability.",
    hardcoreMechanism: "Slowly reversible covalent inhibitor of nuclear export receptor XPO1 (CRM1), blocking nuclear export of tumor suppressors (p53, RB1, FOXO, IκB) and eIF4E-bound oncogene mRNAs. Because continuous daily XPO1 inhibition severely depresses bone-marrow progenitors (Friberg transit kinetics, MTT ~4–5 d) and intestinal crypts (τ ≈ 84 h), pulsed dosing separates tumor apoptosis from healthy organ recovery clocks.",
    clinicalEngineering: "Validated pulsed scheduling in Phase 2b STORM (twice-weekly + dexamethasone in triple-class-refractory myeloma; Chari et al., NEJM 2019; NCT02336815) and Phase 3 BOSTON (once-weekly + bortezomib + dexamethasone; Grosicki et al., Lancet 2020), sharply improving tolerability and curbing severe thrombocytopenia, neutropenia, hyponatremia, nausea, and fatigue compared with frequent dosing.",
    relatedRoutes: [
      { hash: "#foundations/pharmacology-resistance", label: "Ch. 8: Pulsed PK & Organ Recovery Clocks" }
    ],
    refs: ["PMID:31433920", "PMID:33189178", "NCT02336815"]
  },
  {
    id: "drug-duvelisib",
    term: "Duvelisib (Copiktra)",
    aliases: ["duvelisib", "Copiktra"],
    caseSensitive: false,
    category: "Dual PI3Kδ / PI3Kγ Oral Kinase Inhibitor",
    specs: "Oral dual p110δ/p110γ inhibitor · Lymphoid TME crosstalk blocker · Secura Bio · FDA Approved (DUO Phase 3, CLL/SLL)",
    plainSummary: "An oral dual PI3Kδ/γ pill for chronic lymphocytic leukemia that teaches why 2D plastic cell lines lie: it kills CLL not just directly in a dish, but by breaking B-cell receptor signaling and stromal/macrophage survival niches inside lymph nodes.",
    hardcoreMechanism: "Simultaneously inhibits leukocyte-enriched PI3Kδ (blocking malignant B-cell receptor survival signaling) and PI3Kγ (disrupting tumor-supporting T-cell and myeloid/macrophage recruitment in lymphoid microenvironments)—a dual-compartment mechanism largely invisible in simplified 2D monoculture cell-line assays.",
    clinicalEngineering: "Proved significant PFS superiority over ofatumumab in relapsed/refractory CLL/SLL in Phase 3 DUO (Flinn et al., Blood 2018; NCT02004522). Classic class lesson for PI3Kδ/γ inhibitors: on-target depletion of regulatory T-cells and immune dysregulation create a boxed-warning toxicity profile (serious infections, immune-mediated diarrhea/colitis, cutaneous reactions, pneumonitis, hepatotoxicity) requiring careful risk management.",
    relatedRoutes: [
      { hash: "#foundations/translation-cmc", label: "Ch. 7: Why 2D Cell Lines Miss TME Biology" }
    ],
    refs: ["PMID:30287523", "NCT02004522"]
  },
  {
    id: "drug-venetoclax",
    term: "Venetoclax (Venclexta / ABT-199)",
    aliases: ["venetoclax", "Venclexta", "ABT-199"],
    caseSensitive: false,
    category: "FBDD-Linked BCL-2-Selective BH3 Mimetic",
    specs: "Oral bRo5 PPI blocker (~868 Da) · >10,000× FBDD fragment-linking leap · Spares BCL-XL platelets · AbbVie / Roche · FDA Approved",
    plainSummary: "The crowning triumph of Fragment-Based Drug Discovery: chemists snapped two tiny weak binders together across BCL-2's shallow groove for a >10,000-fold potency jump—and sculpted it to spare BCL-XL so blood platelets survive.",
    hardcoreMechanism: "Born from SAR-by-NMR fragment linking across the adjacent shallow P2 and P4 hydrophobic sub-pockets of anti-apoptotic BCL-2 (paying the rigid-body entropic penalty only once for a >10,000× affinity leap into sub-nanomolar binding). Re-engineered from dual BCL-2/BCL-XL inhibitor navitoclax into a strictly BCL-2-selective BH3 mimetic (Souers et al., Nat Med 2013) that frees pro-apoptotic BAX/BAK to permeabilize tumor mitochondria while sparing BCL-XL-dependent platelets.",
    clinicalEngineering: "Transformed CLL and older/unfit AML (+ azacitidine) into high-CR, chemotherapy-free regimens. Key clinical realities: extreme potency demands weekly ramp-up dosing to prevent acute Tumor Lysis Syndrome (TLS), and TP53-mutant complex-karyotype AML/MDS (lacking PUMA/BAX priming) confers notorious resistance to venetoclax combinations.",
    relatedRoutes: [
      { hash: "#foundations/discovery-antibodies", label: "Ch. 4: FBDD Fragment Linking (>10,000×)" },
      { hash: "#driver/tp53", label: "Driver #01: TP53 (Venetoclax Resistance)" }
    ],
    refs: ["PMID:23291630", "PMID:8929414"]
  },
  {
    id: "drug-tgn1412",
    term: "TGN1412 (Anti-CD28 Superagonist)",
    aliases: ["TGN1412"],
    caseSensitive: true,
    category: "Watershed FIH Safety Catastrophe (MABEL Origin)",
    specs: "Humanized anti-CD28 superagonist IgG4 mAb · March 2006 Northwick Park Phase 1 · 1/500th monkey NOAEL caused ICU storm",
    plainSummary: "The catastrophic 2006 London Phase 1 trial where six healthy volunteers suffered near-fatal multi-organ cytokine storm at 1/500th of the safe monkey dose—permanently rewriting global first-in-human safety rules around MABEL.",
    hardcoreMechanism: "Untargeted soluble anti-CD28 superagonist antibody that bypassed TCR Signal 1 to hyper-activate human CD4+ effector memory T-cells directly. Forensic immunology (Eastwood et al., Br J Pharmacol 2010) proved cynomolgus monkey CD4+ effector memory T-cells DO NOT express CD28—explaining why monkeys tolerated 50 mg/kg cleanly while 0.1 mg/kg triggered explosive TNF-α, IFN-γ, IL-2, and IL-6 storm within 90 minutes in humans (and why aqueous in vitro whole-blood assays missed solid-phase clustering).",
    clinicalEngineering: "Forced EMA and FDA to mandate MABEL (Minimum Anticipated Biological Effect Level, integrating the most sensitive human ex vivo assays) for all high-risk immune agonists and CD3 bispecifics, and established the non-negotiable engineering rule that modern CD28 Signal-2 bispecifics (Skokos et al., Sci Transl Med 2020; JANX013) must remain 100% inert in blood until crosslinked onto a tumor surface.",
    relatedRoutes: [
      { hash: "#foundations/translation-cmc", label: "Ch. 7: TGN1412 & MABEL Safety" },
      { hash: "#foundations/nextgen-modalities", label: "Ch. 6: Safe Conditional CD28 Signal 2" }
    ],
    refs: ["PMID:16908486", "PMID:20880392", "PMID:25960173", "PMID:19896825", "PMID:31915305"]
  },
  {
    id: "drug-hucart19-il18",
    term: "huCART19-IL18 (IL-18 Armored CAR-T)",
    aliases: ["huCART19-IL18"],
    caseSensitive: true,
    category: "4th-Gen Cytokine-Armored CAR-T (TRUCK)",
    specs: "3-day manufactured autologous CD19 CAR-T secreting IL-18 · Univ. of Pennsylvania · NEJM 2025 (NCT04684563)",
    plainSummary: "A 4th-generation armored CAR-T engineered to secrete pro-inflammatory IL-18 and manufactured in just 3 days—rescuing 81% of lymphoma patients who had already relapsed after prior commercial CD19 CAR-T therapy.",
    hardcoreMechanism: "Pairs a humanized anti-CD19 CAR with constitutive autonomous IL-18 secretion (TRUCK architecture). Local IL-18 supercharges CAR-T persistence, counteracts TME immunosuppression, and recruits endogenous host T-cells and NK cells to attack antigen-heterogeneous lymphoma niches.",
    clinicalEngineering: "In a landmark Phase 1 study of 21 patients with relapsed/refractory lymphoma who had already failed prior commercial CD19 CAR-T (Svoboda et al., NEJM 2025; NCT04684563), low-dose huCART19-IL18 delivered an 81% ORR and 52% complete response rate at 3 months with CRS (62%, mostly Grade 1–2) and neurotoxicity (14%, all Grade 1–2) comparable to standard 2nd-gen CAR-T.",
    relatedRoutes: [
      { hash: "#foundations/nextgen-modalities", label: "Ch. 6: 4th-Gen Armored CAR-T" }
    ],
    refs: ["PMID:40334157", "NCT04684563"]
  },
  {
    id: "drug-ivonescimab",
    term: "Ivonescimab (PD-1 × VEGF Bispecific)",
    aliases: ["ivonescimab"],
    caseSensitive: false,
    category: "Single-Molecule PD-1 × VEGF Bispecific Antibody",
    specs: "Tetravalent IgG-scFv bispecific mAb (~150–180 kDa) · PD-1 + VEGF-A · Akeso / Summit · Global Phase 3 HARMONi-3 Win (Nov 2026)",
    plainSummary: "A single-molecule bispecific antibody fusing PD-1 checkpoint blockade with VEGF vascular normalization—illustrating both why global multi-regional trials matter for FDA approval and how PD-1×VEGF bispecifics beat pembrolizumab + chemo in HARMONi-3.",
    hardcoreMechanism: "Simultaneously neutralizes VEGF-A (normalizing leaky tumor vasculature, lowering interstitial pressure, and relieving VEGF-driven myeloid/Treg suppression) while blocking PD-1 on infiltrating CD8+ T-cells—cooperatively concentrating both activities inside VEGF-rich tumor stroma via avidity coupling.",
    clinicalEngineering: "After receiving an FDA Complete Response Letter (CRL) in November 2026 on a China-heavy EGFR-mutant lung filing, ivonescimab beat pembrolizumab + chemotherapy in the global multi-regional Phase 3 HARMONi-3 trial (NCT05899608; Nov 30, 2026), reshaping frontline NSCLC backbones alongside competing PD-(L)1×VEGF bispecifics (pumitamig, SSGJ-707). Trade-offs: VEGF-class hypertension, proteinuria, and bleeding vigilance plus immune-related adverse events.",
    relatedRoutes: [
      { hash: "#foundations/physics-walls", label: "Ch. 9: 2026 Immuno-Oncology Battlefield" },
      { hash: "#foundations/immune-escape", label: "Ch. 2: Vascular Normalization" }
    ],
    refs: ["NCT05899608"]
  },
  // =========================================================================
  // PART III — LANDMARK CLINICAL TRIALS (15 ENTRIES)
  // =========================================================================
  {
    id: "trial-pynnacle",
    term: "PYNNACLE (TP53 Y220C Rezatapopt)",
    aliases: ["PYNNACLE"],
    caseSensitive: true,
    category: "Landmark Phase 1/2 Registrational Trial",
    specs: "NCT04585750 · Rezatapopt (PC14586) in TP53 Y220C solid tumors · NEJM 2026 (Phase 1 n=77)",
    plainSummary: "The first-in-human study proving that an oral small molecule can structurally refold a mutated human tumor-suppressor protein (TP53 Y220C) inside patients and shrink solid tumors.",
    hardcoreMechanism: "Evaluated oral rezatapopt binding the ~150 Å³ Y220C hydrophobic crevice to restore p53 tetramer DNA binding and p21/PUMA transcription across heavily pretreated TP53 Y220C-mutated solid tumors, establishing KRAS-wild-type status as a decisive predictive co-biomarker.",
    clinicalEngineering: "Phase 1 readout (Dumbrava et al., NEJM 2026, n=77): 20% overall ORR and 30% ORR in KRAS-WT patients at ≥1150 mg QD (RP2D 2000 mg QD with food), with confirmed responses across ovarian, breast, and other solid tumors and only 3% TRAE discontinuation once dosed with food. Pivotal Phase 2 registrational cohorts are actively enrolling.",
    relatedRoutes: [
      { hash: "#driver/tp53", label: "Driver #01: TP53" }
    ],
    refs: ["PMID:41740031", "NCT04585750"]
  },
  {
    id: "trial-rasolute-302",
    term: "RASolute 302 (Daraxonrasib PDAC Phase 3)",
    aliases: ["RASolute 302"],
    caseSensitive: false,
    category: "Landmark Randomized Phase 3 Trial",
    specs: "NCT06625320 · Oral Daraxonrasib (RMC-6236 / RASONQUE) vs. Chemo in 2L+ mPDAC · FDA Approval Aug 26, 2026",
    plainSummary: "The landmark Phase 3 trial that broke pancreatic cancer's forty-year KRAS barrier: oral pan-RAS(ON) molecular glue daraxonrasib doubled median overall survival versus chemotherapy, winning FDA approval on August 26, 2026.",
    hardcoreMechanism: "Tested Revolution Medicines' oral Cyclophilin-A tri-complex pan-RAS(ON) molecular glue directly against standard chemotherapy in previously treated metastatic pancreatic ductal adenocarcinoma—a disease >90% driven by non-cysteine KRAS alleles (G12D, G12V, G12R) impervious to first-generation G12C(OFF) inhibitors.",
    clinicalEngineering: "Doubled median overall survival versus chemotherapy in 2L+ metastatic PDAC (HR ~0.50 archetype), securing FDA approval of daraxonrasib (RASONQUE) on August 26, 2026 and launching 1L metastatic PDAC Phase 3 evaluation (NCT07491445) plus rational escape combinations (zolucatetide, TNG462, TEAD inhibitors).",
    relatedRoutes: [
      { hash: "#driver/kras", label: "Driver #02: KRAS / NRAS" },
      { hash: "#foundations/pharmacology-resistance", label: "Ch. 8: Hazard Ratios & Phase 3 Survival" }
    ],
    refs: ["NCT06625320", "NCT07491445", "PMID:38589574"]
  },
  {
    id: "trial-mariposa",
    term: "MARIPOSA (Amivantamab + Lazertinib EGFR NSCLC)",
    aliases: ["MARIPOSA"],
    caseSensitive: true,
    category: "Landmark Randomized Phase 3 Trial",
    specs: "NCT04487080 · 1L Amivantamab + Lazertinib vs. Osimertinib in EGFR-Mutant NSCLC · NEJM 2024 & OS NEJM 2025",
    plainSummary: "The pivotal 1L lung cancer trial proving that pairing a 3rd-generation EGFR pill (lazertinib) with an EGFR×MET bispecific antibody (amivantamab) beats osimertinib monotherapy on both PFS and overall survival.",
    hardcoreMechanism: "Designed to preemptively block EGFR-mutant NSCLC's #1 extracellular bypass escape (MET amplification) plus secondary EGFR resistance mutations upfront via dual intracellular covalent TKI + extracellular bispecific receptor degradation and FcγRIIIa ADCC/trogocytosis.",
    clinicalEngineering: "Delivered significant PFS superiority over osimertinib alone (23.7 vs 16.6 months; Cho et al., NEJM 2024) followed by statistically significant overall survival superiority (NEJM 2025), earning FDA approval. Illustrates the classic combination trade-off: superior survival came with heavier paronychia, rash, MET-driven edema, and venous thromboembolism (requiring prophylactic anticoagulation and subcutaneous amivantamab).",
    relatedRoutes: [
      { hash: "#driver/egfr", label: "Driver #06: EGFR" }
    ],
    refs: ["PMID:38924756", "PMID:40923797", "NCT04487080"]
  },
  {
    id: "trial-inavo120",
    term: "INAVO120 (Inavolisib Triplet PIK3CA Breast Cancer)",
    aliases: ["INAVO120"],
    caseSensitive: true,
    category: "Landmark Randomized Phase 3 Trial",
    specs: "NCT04191499 · 1L Inavolisib + Palbociclib + Fulvestrant in PIK3CA-Mutant HR+/HER2− mBC · NEJM 2024 & OS NEJM 2025",
    plainSummary: "The pivotal Phase 3 trial that delivered the first definitive overall survival victory for a PI3Kα inhibitor—doubling median progression-free survival with an upfront triplet of inavolisib, palbociclib, and fulvestrant.",
    hardcoreMechanism: "Leveraged inavolisib's >300× PI3Kα selectivity and selective mutant-p110α proteasomal degradation to safely combine vertical PI3Kα, CDK4/6, and ERα blockade upfront in high-risk endocrine-resistant PIK3CA-mutant breast cancer (a triplet that earlier alpelisib could not tolerate cleanly).",
    clinicalEngineering: "Doubled median PFS (15.0 vs 7.3 months, HR 0.43; Turner et al., NEJM 2024) and proved statistically significant overall survival benefit (34.0 vs 27.0 months, HR 0.67; NEJM 2025), securing FDA approval in October 2024 while requiring proactive management of neutropenia, hyperglycemia (59% any grade, ~6% Gr3/4), stomatitis (51%), and diarrhea (48%).",
    relatedRoutes: [
      { hash: "#driver/pik3ca", label: "Driver #05: PIK3CA" }
    ],
    refs: ["PMID:39476340", "PMID:40454641", "NCT04191499"]
  },
  {
    id: "trial-breakwater",
    term: "BREAKWATER (1L Encorafenib + Cetuximab + mFOLFOX6 CRC)",
    aliases: ["BREAKWATER"],
    caseSensitive: true,
    category: "Landmark Randomized Phase 3 Trial",
    specs: "NCT04607421 · 1L Encorafenib + Cetuximab + mFOLFOX6 vs. SOC in BRAF V600E mCRC · NEJM 2025",
    plainSummary: "The practice-changing frontline colorectal cancer trial that moved BRAF + anti-EGFR feedback blockade into first-line care with chemotherapy—smashing response rates to ~61% and extending both PFS and survival.",
    hardcoreMechanism: "Builds directly on systems-biology feedback mapping (Prahallad et al., Nature 2012) showing that BRAF V600E colorectal tumors escape BRAF inhibitors via rapid colonic EGFR → RAS → CRAF dimer reactivation. Combining encorafenib + cetuximab + mFOLFOX6 upfront extinguishes both truncal BRAF V600E and EGFR rebound simultaneously.",
    clinicalEngineering: "Published in NEJM 2025 (NCT04607421): lifted 1L objective response rate to ~61% vs 40% for standard chemotherapy and significantly extended both PFS and overall survival in historically poor-prognosis BRAF V600E metastatic CRC, earning FDA approval.",
    relatedRoutes: [
      { hash: "#driver/braf", label: "Driver #08: BRAF" },
      { hash: "#driver/egfr", label: "Driver #06: EGFR" }
    ],
    refs: ["PMID:40444708", "PMID:22281684", "NCT04607421"]
  },
  {
    id: "trial-destiny-breast04",
    term: "DESTINY-Breast04 (T-DXd in HER2-Low Breast Cancer)",
    aliases: ["DESTINY-Breast04"],
    caseSensitive: false,
    category: "Landmark Randomized Phase 3 Trial",
    specs: "NCT03734029 · Trastuzumab Deruxtecan (Enhertu) vs. Physician's-Choice Chemo in HER2-Low mBC · NEJM 2022",
    plainSummary: "The historic Phase 3 trial that shattered the binary 'HER2-positive vs. HER2-negative' textbook definition—proving Enhertu's cleavable bystander payload extends survival by over 6 months in HER2-low breast cancer.",
    hardcoreMechanism: "Exploited T-DXd's high uniform DAR (~8:1), stable hydrophilic GGFG cleavable linker, and membrane-permeable DXd topoisomerase-I warhead to kill both IHC 1+/2+ (ISH−) HER2-low tumor cells and their antigen-negative neighbors via bystander diffusion—where non-cleavable T-DM1 and naked trastuzumab had failed.",
    clinicalEngineering: "Prolonged median overall survival from 16.8 to 23.4 months (Modi et al., NEJM 2022; NCT03734029), creating the entirely new FDA-approved clinical category of HER2-low breast cancer (later extended to HER2-ultralow in DESTINY-Breast06) while establishing strict clinical monitoring for DXd-class interstitial lung disease (~10–15% any grade, ~1–2% fatal).",
    relatedRoutes: [
      { hash: "#driver/erbb2", label: "Driver #13: ERBB2 / HER2" },
      { hash: "#foundations/drug-engineering", label: "Ch. 5: Bystander ADC Chemistry" }
    ],
    refs: ["PMID:35665782", "NCT03734029"]
  },
  {
    id: "trial-crown",
    term: "CROWN (Lorlatinib 5-Year ALK+ NSCLC)",
    aliases: ["CROWN"],
    caseSensitive: true,
    category: "Landmark Randomized Phase 3 Trial",
    specs: "NCT03052608 · 1L Lorlatinib vs. Crizotinib in ALK+ Advanced NSCLC · 5-Year Update JCO 2024 (HR 0.19)",
    plainSummary: "The longest progression-free survival durability benchmark ever recorded for a single targeted pill in metastatic solid-tumor oncology: 60% of ALK-positive lung cancer patients remained progression-free past five years on lorlatinib.",
    hardcoreMechanism: "Demonstrated what happens when a single compact macrocyclic kinase inhibitor simultaneously blocks the wild-type fusion driver, seals off virtually all single-step resistance mutations (including solvent-front ALK G1202R), and penetrates the blood-brain barrier cleanly.",
    clinicalEngineering: "In the 5-year CROWN update (Solomon et al., JCO 2024; NCT03052608), median PFS on lorlatinib was STILL NOT REACHED (>60 mo) vs 9.1 mo for crizotinib (HR 0.19), 60% vs 8% were progression-free at 5 years, 92% were free of intracranial progression, and ZERO newly emergent ALK kinase mutations appeared in end-of-treatment ctDNA—proving that upfront pan-mutant coverage can outrun single-step Darwinian escape.",
    relatedRoutes: [
      { hash: "#driver/alk_ros1_ret", label: "Driver #14: ALK / ROS1 / RET" },
      { hash: "#foundations/pharmacology-resistance", label: "Ch. 8: Outrunning Single-Step Resistance" }
    ],
    refs: ["PMID:38819031", "PMID:33207094", "NCT03052608"]
  },
  {
    id: "trial-indigo",
    term: "INDIGO (Vorasidenib Grade 2 IDH-Mutant Glioma)",
    aliases: ["INDIGO"],
    caseSensitive: true,
    category: "Landmark Randomized Phase 3 Trial",
    specs: "NCT04164901 · Oral Brain-Penetrant Vorasidenib vs. Placebo in Grade 2 IDH1/2-Mutant Glioma · NEJM 2023 · FDA Aug 2024",
    plainSummary: "The landmark brain-tumor trial that delivered the first new Grade 2 glioma drug in over twenty years—more than doubling progression-free survival to 27.7 months and sparing patients early neurotoxic brain radiation.",
    hardcoreMechanism: "Tested early post-surgical intervention with brain-penetrant dual mutant-IDH1/2 allosteric inhibitor vorasidenib (suppressing intratumoral 2-HG >90%) specifically in Grade 2 diffuse astrocytoma and oligodendroglioma—catching tumors before high-grade secondary mutations render them 2-HG-independent.",
    clinicalEngineering: "Double-blind Phase 3 INDIGO (Mellinghoff et al., NEJM 2023; NCT04164901) more than doubled median PFS (27.7 vs 11.1 months, HR 0.39, P<0.001) and slashed risk of needing radiation or chemotherapy (time-to-next-intervention HR 0.26), securing FDA approval August 6, 2024 with manageable reversible liver transaminase monitoring.",
    relatedRoutes: [
      { hash: "#driver/idh1_2", label: "Driver #24: IDH1 / IDH2" }
    ],
    refs: ["PMID:37272516", "NCT04164901"]
  },
  {
    id: "trial-emerald",
    term: "EMERALD (Elacestrant Oral SERD ESR1-Mutant mBC)",
    aliases: ["EMERALD"],
    caseSensitive: true,
    category: "Landmark Randomized Phase 3 Trial",
    specs: "NCT03778931 · Oral Elacestrant vs. SOC Endocrine Therapy Post-CDK4/6i in ER+/HER2− mBC · JCO 2022 · FDA Jan 2023",
    plainSummary: "The pivotal Phase 3 trial that broke fulvestrant's 20-year intramuscular injection monopoly and won FDA approval for the first oral SERD in ESR1-mutant metastatic breast cancer.",
    hardcoreMechanism: "Evaluated daily oral non-steroidal SERD elacestrant against standard-of-care endocrine therapy (fulvestrant or aromatase inhibitor) in patients progressing after CDK4/6 inhibition, specifically testing superiority in liquid-biopsy-confirmed ESR1-mutant (Y537S/D538G) tumors.",
    clinicalEngineering: "Significantly prolonged PFS in ESR1-mutant mBC (Bidard et al., JCO 2022; NCT03778931: HR 0.55; 12-mo PFS 26.8% vs 8.2%; mPFS 3.8 vs 1.9 mo, reaching ~8.6 mo in patients with ≥12 mo prior CDK4/6i), earning FDA approval January 2023 and establishing ctDNA ESR1 mutation testing as routine clinical practice.",
    relatedRoutes: [
      { hash: "#driver/esr1", label: "Driver #19: ESR1" }
    ],
    refs: ["PMID:35584336", "NCT03778931"]
  },
  {
    id: "trial-pivot-io-001",
    term: "PIVOT IO-001 (NKTR-214 + Nivolumab Melanoma Phase 3)",
    aliases: ["PIVOT IO-001", "PIVOT IO 001"],
    caseSensitive: false,
    category: "Cautionary Phase 3 Clinical Failure",
    specs: "NCT03635983 · Bempegaldesleukin (NKTR-214) + Nivolumab vs. Nivolumab Alone in 1L Melanoma · JCO 2023",
    plainSummary: "One of immuno-oncology's most instructive Phase 3 reversals: adding randomly PEGylated IL-2 (NKTR-214) to nivolumab actually delivered LOWER response rates than nivolumab alone (27.7% vs 36.0%), proving small single-arm Phase 1 hype can collapse in randomized Phase 3.",
    hardcoreMechanism: "Tested whether random releasable PEGylation of IL-2 could selectively drive intratumoral βγ CD8+ T-cell activation alongside PD-1 blockade. Because labile PEG esters shed continuously in pH 7.4 blood, picomolar native-like IL-2 still engaged CD25+ Tregs and endothelial cells while failing to selectively expand tumor-reactive CD8+ T-cells.",
    clinicalEngineering: "Published by Diab et al. (JCO 2023; NCT03635983): failed every primary endpoint (ORR 27.7% vs 36.0% for nivolumab monotherapy; no PFS or OS benefit), terminating the multibillion-dollar NKTR-214 partnership and catalyzing the entire field's shift to receptor-geometry-engineered IL-2s (STK-012, WTX-124, AB248).",
    relatedRoutes: [
      { hash: "#foundations/drug-engineering", label: "Ch. 5: IL-2 Engineering Lessons" }
    ],
    refs: ["PMID:37651676", "NCT03635983"]
  },
  {
    id: "trial-keynote-942",
    term: "KEYNOTE-942 (mRNA-4157 + Pembrolizumab Melanoma)",
    aliases: ["KEYNOTE-942"],
    caseSensitive: false,
    category: "Landmark Randomized Phase 2b Trial",
    specs: "NCT03897881 · Personalized Neoantigen mRNA-4157 (V940) + Pembrolizumab vs. Pembro Alone in Resected Melanoma · Lancet 2024",
    plainSummary: "The first randomized clinical trial proving that an individualized neoantigen mRNA-LNP vaccine paired with pembrolizumab meaningfully cuts cancer recurrence after melanoma surgery.",
    hardcoreMechanism: "Combined adjuvant anti-PD-1 checkpoint release (pembrolizumab) with patient-specific LNP-mRNA vaccination encoding up to 34 sequenced tumor neoantigens—deploying immune priming in the low-burden post-surgical adjuvant setting where tumor immunosuppression is minimal.",
    clinicalEngineering: "Weber et al. (Lancet 2024; NCT03897881) demonstrated 18-month recurrence-free survival of 79% vs 62% for pembrolizumab monotherapy (HR 0.561; 95% CI 0.309–1.017) with mostly Grade 1–2 vaccine side effects, launching the global pivotal Phase 3 V940-001 (INTerpath-001, NCT05933577) trial.",
    relatedRoutes: [
      { hash: "#foundations/nextgen-modalities", label: "Ch. 6: Personalized mRNA-LNP Vaccines" }
    ],
    refs: ["PMID:38246194", "NCT03897881", "NCT05933577"]
  },
  {
    id: "trial-bond-003",
    term: "BOND-003 (Cretostimogene BCG-Unresponsive NMIBC)",
    aliases: ["BOND-003"],
    caseSensitive: true,
    category: "Landmark Phase 3 Oncolytic-Virus Trial",
    specs: "NCT04452591 · Intravesical Cretostimogene Grenadenorepvec in BCG-Unresponsive NMIBC CIS · Lancet Oncol 2026 (75% CR)",
    plainSummary: "The landmark Phase 3 bladder-cancer study proving that local intravesical delivery of an RB1-selective oncolytic adenovirus achieves a 75% complete response rate with ZERO Grade 3–4 treatment-related adverse events.",
    hardcoreMechanism: "Instilled E2F-1-promoter-driven, GM-CSF-armed adenovirus cretostimogene directly into the bladder lumen of patients with high-risk BCG-unresponsive carcinoma in situ, lysing RB1-pathway-defective urothelial tumors cleanly without systemic IV viral neutralization.",
    clinicalEngineering: "In BOND-003 Cohort C (Tyson et al., Lancet Oncol 2026; NCT04452591), 83 of 110 patients (75%) achieved complete response with 0% Grade 3–4 treatment-related adverse events—validating local compartmental delivery as the winning clinical niche for oncolytic virotherapy.",
    relatedRoutes: [
      { hash: "#foundations/nextgen-modalities", label: "Ch. 6: Oncolytic Virotherapy" }
    ],
    refs: ["PMID:42508433", "NCT04452591"]
  },
  {
    id: "trial-augment-101",
    term: "AUGMENT-101 (Revumenib KMT2A-Rearranged Leukemia)",
    aliases: ["AUGMENT-101"],
    caseSensitive: true,
    category: "Landmark Pivotal Epigenetic-Differentiation Trial",
    specs: "NCT04065399 · Oral Menin Inhibitor Revumenib in R/R KMT2A-Rearranged Acute Leukemia · Nature 2023 & JCO 2025 · FDA Nov 2024",
    plainSummary: "The pivotal leukemia trial that earned FDA approval for the first-in-class oral Menin inhibitor revumenib—delivering a 63.2% response rate by forcing arrested leukemic blasts to differentiate.",
    hardcoreMechanism: "Validated small-molecule disruption of the chromatin-binding Menin–KMT2A protein–protein interaction in relapsed/refractory KMT2A-rearranged acute leukemia, silencing HOXA/MEIS1 transcriptional arrest and restoring normal myeloid maturation.",
    clinicalEngineering: "Published in Nature 2023 and JCO 2025 (Issa et al.; NCT04065399): achieved 22.8% CR + CRh rate and 63.2% overall response rate (68.2% MRD-negative among responders), supporting FDA approval on November 15, 2024 while defining management protocols for differentiation syndrome (Grade ≥3 in 16.0%) and QTc prolongation (13.8%).",
    relatedRoutes: [
      { hash: "#foundations/nextgen-modalities", label: "Ch. 6: Epigenetic Reprogrammers" }
    ],
    refs: ["PMID:36922593", "PMID:39121437", "NCT04065399"]
  },
  {
    id: "trial-checkmate-067",
    term: "CheckMate 067 (10-Year Nivolumab + Ipilimumab Melanoma)",
    aliases: ["CheckMate 067"],
    caseSensitive: false,
    category: "Landmark 10-Year Immuno-Oncology Phase 3 Trial",
    specs: "NCT01844505 · Nivolumab + Ipilimumab vs. Nivolumab vs. Ipilimumab in 1L Advanced Melanoma · 10-Year Final NEJM 2025",
    plainSummary: "The gold-standard proof of immuno-oncology's durable 'tail of the curve': at 10 years of follow-up, nivolumab plus ipilimumab delivered a 71.9-month median overall survival and kept 37% of metastatic melanoma patients alive a decade later.",
    hardcoreMechanism: "Demonstrated non-proportional-hazard survival kinetics typical of dual checkpoint blockade (CTLA-4 priming + PD-1 intratumoral brake release): early curves separate during T-cell activation before flattening into a multi-year functional-cure plateau once durable memory CD8+ T-cells eradicate residual clones.",
    clinicalEngineering: "In the final 10-year analysis (Wolchok et al., NEJM 2025; NCT01844505), median OS reached 71.9 months with nivolumab + ipilimumab vs 19.9 months with ipilimumab (HR 0.53), with 37% 10-year OS and median melanoma-specific survival exceeding 120 months—permanently redefining metastatic melanoma survival expectations.",
    relatedRoutes: [
      { hash: "#foundations/pharmacology-resistance", label: "Ch. 8: Reading IO Survival Curves" }
    ],
    refs: ["PMID:39282897", "NCT01844505"]
  },
  {
    id: "trial-dynamic",
    term: "DYNAMIC (ctDNA-Guided Stage II Colon Cancer)",
    aliases: ["DYNAMIC"],
    caseSensitive: true,
    category: "Landmark Prospective ctDNA-MRD Randomized Trial",
    specs: "Tie et al., NEJM 2022 · ctDNA-Guided vs. Standard Adjuvant Chemotherapy in Stage II Colon Cancer",
    plainSummary: "The landmark prospective trial proving that blood-based circulating tumor DNA (ctDNA) minimal residual disease testing can safely cut adjuvant chemotherapy use nearly in half without sacrificing cure rates.",
    hardcoreMechanism: "Used tumor-informed post-surgical ctDNA assays to detect microscopic residual cancer cells invisible on CT scans—directing adjuvant chemotherapy strictly to ctDNA-positive patients while sparing ctDNA-negative patients unnecessary cytotoxic toxicity.",
    clinicalEngineering: "In randomized Phase 2 DYNAMIC (Tie et al., NEJM 2022), ctDNA-guided management reduced adjuvant chemotherapy use from 28% to 15% while maintaining noninferior 2-year recurrence-free survival (93.5% vs 92.4%), validating real-time liquid-biopsy MRD guidance across modern oncology trials.",
    relatedRoutes: [
      { hash: "#foundations/pharmacology-resistance", label: "Ch. 8: ctDNA MRD & Adaptive Trials" }
    ],
    refs: ["PMID:35657320"]
  },

  // =========================================================================
  // PART IV — MODALITY PLATFORMS (9 ENTRIES)
  // =========================================================================
  {
    id: "mod-protac",
    term: "PROTAC (Proteolysis-Targeting Chimera)",
    aliases: ["PROTAC", "PROTACs"],
    caseSensitive: true,
    category: "Targeted Protein Degradation Platform",
    specs: "~1.2–1.8 nm (~700–1,000 Da, bRo5) · Heterobifunctional Target Warhead–Linker–E3 Recruiter (CRBN/VHL) · Intracellular / Nucleus",
    plainSummary: "A dumbbell-shaped small molecule that handcuffs a cancer protein directly to an E3 ubiquitin ligase trash-tagger—catalytically destroying the entire target protein (including its scaffolding functions) via the 26S proteasome.",
    hardcoreMechanism: "Heterobifunctional bRo5 chimera comprising a target-binding ligand, an optimized flexible/rigid linker, and an E3 ubiquitin ligase recruiter (chiefly Cereblon/CRBN or VHL). Forming a productive ternary complex stamps K48-linked polyubiquitin chains onto the target for 26S proteasomal degradation, freeing the PROTAC to act catalytically on dozens of target copies. Oral PROTACs survive gut absorption via intramolecular hydrogen-bond (IMHB) molecular chameleonicity.",
    clinicalEngineering: "Reached historic clinical validation on May 1, 2026 when Arvinas/Pfizer's oral CRBN ERα degrader vepdegestrant (Veppanu / ARV-471, VERITAC-2) became the first FDA-approved PROTAC in medicine. Active clinical pipelines span AR degraders (ARV-766), KRAS G12D VHL degraders (ASP3082), and synthetic-lethal SMARCA2 degraders (PRT3789). Engineering ceilings: hook effect at high concentration, bRo5 oral bioavailability/solubility limits, and E3 ligase loss/mutation escape.",
    relatedRoutes: [
      { hash: "#foundations/scale-modalities", label: "Ch. 3: Physical Scale & 10 Modalities" },
      { hash: "#foundations/drug-engineering", label: "Ch. 5: bRo5 Chameleonicity" },
      { hash: "#driver/esr1", label: "Driver #19: First FDA-Approved PROTAC" }
    ],
    refs: ["PMID:38943610", "PMID:40454645", "PMID:40849515", "PMID:31178587"]
  },
  {
    id: "mod-molecular-glue",
    term: "Molecular Glue",
    aliases: ["Molecular Glue", "molecular glues"],
    caseSensitive: false,
    category: "Monovalent Ternary-Complex Stabilizer Platform",
    specs: "~1.2–1.8 nm (~500–950 Da) · Monovalent presenter/E3-recruiting interface stabilizer · Intracellular / Nucleus",
    plainSummary: "A monovalent small molecule that acts like molecular superglue—borrowing an abundant intracellular helper protein (such as Cyclophilin A or CRBN) to form a brand-new composite clamp around smooth 'undruggable' cancer proteins.",
    hardcoreMechanism: "Unlike dumbbell-shaped PROTACs, molecular glues are compact monovalent scaffolds that bind a presenter protein (such as cytosolic Cyclophilin A / CypA) or E3 ubiquitin ligase (CRBN, KEAP1–CUL3) and reshape its exterior surface to cooperatively recognize and clamp a neo-substrate lacking a deep small-molecule pocket—either sterically blocking effector docking (tri-complex inhibitors) or driving proteasomal degradation (glue degraders).",
    clinicalEngineering: "Shattered the 40-year 'undruggable RAS' barrier on August 26, 2026 with FDA approval of Revolution Medicines' oral CypA tri-complex pan-RAS(ON) glue daraxonrasib (RASONQUE, RASolute 302, PDB 8TBM), building on foundational CRBN IMiD degraders (lenalidomide/pomalidomide) and expanding into covalent allosteric KEAP1–NRF2 glues (VVD-130037). Key advantages: lower molecular weight and cleaner oral PK than heterobifunctional PROTACs; key challenge: prospective rational discovery of neo-interfaces.",
    relatedRoutes: [
      { hash: "#foundations/scale-modalities", label: "Ch. 3: Physical Scale & 10 Modalities" },
      { hash: "#driver/kras", label: "Driver #02: KRAS Tri-Complex Glue (8TBM)" }
    ],
    refs: ["PMID:38589574", "PMID:41417010", "NCT06625320", "PDB:8TBM"]
  },
  {
    id: "mod-stapled-helicon",
    term: "Stapled Helicon Peptide",
    aliases: ["Stapled Helicon", "Helicon", "Helicons", "stapled peptide", "stapled peptides"],
    caseSensitive: false,
    category: "Cell-Penetrating Intracellular PPI Peptide Platform",
    specs: "~2.5–3.2 nm (~2–3 kDa) · All-hydrocarbon i,i+4 / i,i+7 RCM-stapled α-helix · Cracks flat 1,500–4,800 Å² intracellular PPIs",
    plainSummary: "A miniature ~3 nm α-helical peptide braced shut with an all-hydrocarbon chemical staple so it survives proteases, crosses cell membranes, escapes endosomes, and palms flat intracellular protein-protein interfaces too broad for classical pills.",
    hardcoreMechanism: "Incorporates two α,α-disubstituted olefinic non-natural amino acids on the same helical face (at i, i+4 or i, i+7) stitched via Ruthenium-catalyzed Ring-Closing Metathesis (RCM; Walensky et al., Science 2004). Discovered via 10^9–10^13 phage/mRNA (RaPID) display libraries and tuned across thousands of variants using CAPA and split-NanoBiT assays to navigate the razor-thin 5-axis Pareto trade-off between endosomal cytosolic escape and nonspecific hemolysis/renal tubular lysis.",
    clinicalEngineering: "Reached clinical proof-of-concept with Parabilis Medicines' direct β-catenin:TCF4 Helicon zolucatetide (FOG-001, NCT05919264), achieving 72–74% ORR in desmoid tumors and entering Phase 3 in December 2026—while earlier dual MDM2/MDMX stapled peptide ALRN-6924 halted due to on-target marrow WT-p53 toxicity. Typically requires IV/SC parenteral dosing rather than oral pills.",
    relatedRoutes: [
      { hash: "#foundations/drug-engineering", label: "Ch. 5: Helicon Stapling & 5-Axis SAR" },
      { hash: "#driver/ctnnb1", label: "Driver #04: CTNNB1 (Zolucatetide)" }
    ],
    refs: ["PMID:15353804", "PMID:27547919", "PMID:30118219", "PMID:42456177", "NCT05919264"]
  },
  {
    id: "mod-adc",
    term: "Antibody-Drug Conjugate (ADC)",
    aliases: ["ADC", "ADCs", "Antibody-Drug Conjugate"],
    caseSensitive: true,
    category: "Targeted Cytotoxic Bioconjugate Platform",
    specs: "~15 nm (~155 kDa) · Tumor-homing mAb + Cleavable/Non-Cleavable Linker + Picomolar Payload (DAR 2–8)",
    plainSummary: "A molecular guided missile that bolts ultra-potent chemotherapy payloads onto a tumor-homing antibody—delivering cytotoxic warheads directly inside cancer cells and, with cleavable linkers, across neighboring antigen-low subclones.",
    hardcoreMechanism: "Pairs a ~150 kDa tumor-targeting monoclonal antibody with picomolar cytotoxic payloads (TOP1 inhibitors like DXd, microtubule poisons like DM1/MMAE, or RNA Pol II inhibitors). Site-specific conjugation (THIOMAB cysteines, glyco-click) prevents hydrophobic DAR-8 liver clearance and DAR-0 receptor competition; hydrophilic protease-cleavable linkers (GGFG) release neutral membrane-permeable warheads for bystander killing across heterogeneous tumors, whereas non-cleavable linkers (SMCC in T-DM1) yield charged catabolites restricted strictly to target-positive cells.",
    clinicalEngineering: "Validated massively by Enhertu (T-DXd) conquering HER2+ and HER2-low/ultralow breast cancer and HER2-mutant NSCLC. Three engineering walls govern modern ADC programs: premature plasma linker shedding, interstitial lung disease (ILD/pneumonitis via alveolar macrophage uptake), and pan-TOP1i cross-resistance—driving first-in-human dual-payload ADCs such as KH815 (NCT06885645).",
    relatedRoutes: [
      { hash: "#foundations/drug-engineering", label: "Ch. 5: Site-Specific ADCs & Linkers" },
      { hash: "#foundations/scale-modalities", label: "Ch. 3: Physical Scale & 10 Modalities" },
      { hash: "#driver/erbb2", label: "Driver #13: ERBB2 (T-DM1 vs T-DXd)" }
    ],
    refs: ["PMID:15501986", "PMID:18641636", "PMID:27166974", "PMID:35665782", "NCT06885645"]
  },
  {
    id: "mod-car-t",
    term: "CAR-T Cell Therapy",
    aliases: ["CAR-T"],
    caseSensitive: true,
    category: "Engineered Living Surface-Targeting Cell Therapy",
    specs: "~10,000 nm living T-cell · Extracellular scFv + CD3ζ (Signal 1) + CD28/4-1BB (Signal 2) · MHC-Independent",
    plainSummary: "Living patient or donor T-cells genetically wired with an antibody-based Chimeric Antigen Receptor so they hunt cancer surface markers without needing MHC-I—curing blood cancers while requiring armor and Boolean logic gates to crack solid tumors.",
    hardcoreMechanism: "Fuses an extracellular antigen-binding scFv to intracellular CD3ζ (Signal 1) plus a metabolic costimulatory domain: CD28 drives rapid aerobic glycolysis and explosive lysis, whereas 4-1BB drives mitochondrial OXPHOS and durable central-memory persistence (Kawalekar et al., Immunity 2016). Next-generation architectures add TME armor (IL-18 in huCART19-IL18, dnTGFβRII, c-Jun, PD-1:CD28 switch), Boolean logic gates (SynNotch AND-gates; Tmod HLA-LOH NOT-gates in A2B530/A2B694), allogeneic TRAC/B2M-KO + HLA-E cloaking, and CD8-tLNP in vivo mRNA CAR-T (Hunter et al., Science 2025).",
    clinicalEngineering: "Transformative cures in B-cell leukemias, lymphomas, and multiple myeloma (and 81% post-CAR-T rescue with 3-day huCART19-IL18, NEJM 2025). Solid-tumor walls remain unforgiving: shared surface antigens on healthy lung/gut/pleura cause severe on-target off-tumor injury (e.g., mesothelin CAR-T OPB-101 halted), alongside CRS/ICANS, exhaustion, and 3–4 week autologous manufacturing turnaround.",
    relatedRoutes: [
      { hash: "#foundations/nextgen-modalities", label: "Ch. 6: Five Generations of CAR-T" },
      { hash: "#foundations/scale-modalities", label: "Ch. 3: Physical Scale & 10 Modalities" }
    ],
    refs: ["PMID:26885860", "PMID:40334157", "PMID:26830879", "PMID:35235342", "PMID:40536974"]
  },
  {
    id: "mod-tcr-t",
    term: "TCR-T Cell Therapy",
    aliases: ["TCR-T"],
    caseSensitive: true,
    category: "Intracellular pMHC-Targeting Engineered Cell Therapy",
    specs: "~10,000 nm living T-cell · Engineered αβ TCR recognizing intracellular peptides on HLA/MHC-I · Unlocks ~80% intracellular proteome",
    plainSummary: "Living T-cells engineered with a high-affinity T-cell receptor that gives them 'X-ray vision' into the ~80% of cancer proteins hidden inside the cell—unlocking ultra-clean mutant drivers (KRAS G12D, p53 R175H) and cancer-testis antigens (PRAME, MAGE-A4).",
    hardcoreMechanism: "Rather than binding shared cell-surface proteins like CAR-T, TCR-T cells recognize short 8–11-amino-acid peptides chopped by the tumor proteasome from intracellular proteins and displayed on cell-surface HLA Class I complexes. Because mutated driver epitopes (KRAS G12D on HLA-C*08:02; KRAS G12V on HLA-A*11:01; TP53 R175H on HLA-A*02:01) and cancer-testis antigens (PRAME, MAGE-A4) are completely absent from vital healthy organs, on-target off-tumor toxicity approaches zero.",
    clinicalEngineering: "Landmark human proof includes durable 72% regression of visceral metastatic pancreatic cancer from a single KRAS G12D TCR-T infusion (Leidner et al., NEJM 2022), FDA-approved MAGE-A4 TCR-T (afamitresgene autoleucel / Tecelra), and active commercial trials NT-112 (KRAS G12D), AFNT-211 (armored KRAS G12V), and OPB-201 (PRAME). Primary barriers: strict HLA allele matching (~8% US for HLA-C*08:02; ~40–50% European ancestry for HLA-A*02:01), bespoke manufacturing, and tumor escape via B2M/HLA-I loss.",
    relatedRoutes: [
      { hash: "#driver/kras", label: "Driver #02: KRAS G12D/G12V TCR-T" },
      { hash: "#foundations/scale-modalities", label: "Ch. 3: CAR-T vs. TCR-T" }
    ],
    refs: ["PMID:35648703", "PMID:27959684", "PMID:35749374", "NCT06218914", "NCT06105021"]
  },
  {
    id: "mod-tce",
    term: "T-Cell Engager (TCE)",
    aliases: ["TCE", "TCEs", "T-Cell Engager", "T-cell engager", "T-cell engagers"],
    caseSensitive: true,
    category: "Off-the-Shelf CD3-Redirecting Bispecific Platform",
    specs: "~6–14 nm (~50–150 kDa) · Tumor Antigen (or pMHC) × CD3ε Bispecific · Off-the-shelf vial · MHC-Independent (TAA-TCE)",
    plainSummary: "An off-the-shelf bispecific protein acting like a molecular handcuff—clamping CD3 on any nearby killer T-cell directly to a cancer cell marker without custom cell manufacturing or intact MHC-I.",
    hardcoreMechanism: "Physically crosslinks CD3ε on polyclonal T-cells to a tumor-associated antigen (TAA) or intracellular pMHC complex (ImmTAC), forcing immunological synapse formation and picomolar perforin/granzyme lysis. Modern solid-tumor TCEs add protease-cleavable steric masks plus albumin half-life extenders (TRACTr) to suppress blood CRS and pair CD3 Signal 1 with conditionally crosslinked TAA × CD28 Signal 2 to prevent T-cell anergy.",
    clinicalEngineering: "FDA-approved milestones include blinatumomab (CD19, TOWER), teclistamab (BCMA, MajesTEC-1), tarlatamab (DLL3 in SCLC, DeLLphi-301/304 OS win), and pMHC ImmTAC tebentafusp (gp100, IMCgp100-202 OS win). Solid-tumor engineering wall proven in April 2026: single-arm masking works on restricted targets like PSMA (JANX007 ~30% ORR) but fails on abundant healthy epithelial EGFR (JANX008 halted Apr 2026 due to ~1% background leakage crossing the picomolar CD3 cliff), driving double-masked (JANX014) and pMHC ImmTAC (brenetafusp) designs.",
    relatedRoutes: [
      { hash: "#foundations/nextgen-modalities", label: "Ch. 6: Masked TCEs, Signal 2 & ImmTACs" },
      { hash: "#driver/rb1", label: "Driver #09: Tarlatamab in SCLC" }
    ],
    refs: ["PMID:37861218", "PMID:35661166", "PMID:34551229", "PMID:31915305", "NCT05519449"]
  },
  {
    id: "mod-oncolytic-virus",
    term: "Oncolytic Virus",
    aliases: ["Oncolytic Virus", "oncolytic viruses"],
    caseSensitive: false,
    category: "Tumor-Selective Lytic Virotherapy Platform",
    specs: "~90–200 nm engineered virion (HSV-1, Adenovirus) · Selective replication in RB1/IFN-defective tumors · Local intralesional / intravesical delivery",
    plainSummary: "Engineered viruses that exploit cancer's own broken tumor suppressors (RB1 loss or defective interferon alarms) to turn tumor cells into viral burst factories while releasing GM-CSF to wake up the host immune system.",
    hardcoreMechanism: "Healthy human cells detect viral nucleic acids via interferon/PKR sensors or block viral E1A replication via intact hypophosphorylated RB1. Engineered oncolytic viruses replicate selectively inside RB1- or IFN-defective cancer cells, causing immunogenic cell lysis that releases tumor neoantigens alongside encoded immune payloads such as GM-CSF.",
    clinicalEngineering: "Clinical wins concentrate in local compartmental delivery that bypasses systemic blood neutralization: FDA-approved intralesional HSV-1 T-VEC in melanoma (OPTiM, Oct 2015) and intravesical RB1-selective adenovirus cretostimogene achieving 75% CR with 0% Grade 3–4 TRAEs in BCG-unresponsive bladder CIS (Phase 3 BOND-003, Lancet Oncol 2026). Systemic IV dosing remains blocked by pre-existing neutralizing antibodies, complement opsonization, and avid liver Kupffer-cell clearance.",
    relatedRoutes: [
      { hash: "#foundations/nextgen-modalities", label: "Ch. 6: Oncolytic Virotherapy" },
      { hash: "#driver/tp53", label: "Driver #01: Historical Ad5 Delivery Wall" }
    ],
    refs: ["PMID:26014293", "PMID:42508433", "NCT00769704", "NCT04452591"]
  },
  {
    id: "mod-radiopharma",
    term: "Targeted Radiopharmaceutical (Radiopharma)",
    aliases: ["Radiopharma", "radiopharmaceutical", "radiopharmaceuticals", "radio-theranostics"],
    caseSensitive: false,
    category: "Nuclear Radio-Theranostic Platform (β vs. α)",
    specs: "~1 nm small ligand vs. ~15 nm mAb · Lu-177 β (~1–2 mm crossfire, LET ~0.2 keV/µm) vs. Ac-225 α (~60 µm, LET ~100 keV/µm)",
    plainSummary: "Nuclear physics bolted onto a tumor-homing carrier—paired with a PET diagnostic scan to verify every lesion lights up before delivering targeted beta crossfire or ultra-lethal short-range alpha cannonballs that shatter DNA regardless of TP53 or immune status.",
    hardcoreMechanism: "Couples a target-binding ligand or monoclonal antibody via a chelator to a therapeutic radioisotope (verified upfront with a matched diagnostic PET isotope such as Ga-68). Lutetium-177 (t1/2 6.7 d) emits ~1–2 mm low-LET beta electrons providing multicellular crossfire; Actinium-225 (t1/2 9.9 d) fires four sequential high-LET (~100 keV/µm) alpha particles across just ~50–80 µm (2–4 cell widths), causing irreparable clustered DNA double-strand breaks independent of hypoxia, cell-cycle dormancy, or TP53 loss.",
    clinicalEngineering: "Validated at blockbuster scale by 177Lu-PSMA-617 (Pluvicto, VISION HR 0.62 OS, FDA Mar 2022) and post-Lu-177 alpha activity (225Ac-PSMA WARMTH Act, 15.5-mo mOS, Lancet Oncol 2024). Exposes a textbook physics-of-scale biodistribution trade-off: ~1 kDa small ligands penetrate salivary glands (39–68% xerostomia) and filter through kidneys, whereas ~150 kDa full mAbs (225Ac-J591 / CONV01-α, JCO 2024) eliminate salivary/kidney damage while shifting toxicity to manageable, fractionated bone-marrow exposure.",
    relatedRoutes: [
      { hash: "#foundations/nextgen-modalities", label: "Ch. 6: Radio-Theranostics (Ac-225 vs Lu-177)" },
      { hash: "#foundations/scale-modalities", label: "Ch. 3: Physical Scale & 10 Modalities" },
      { hash: "#driver/ar", label: "Driver #20: Pluvicto & CONV01-α" }
    ],
    refs: ["PMID:34161051", "PMID:38218192", "PMID:37922438", "NCT03511664", "NCT04506567"]
  }
];
