# Oncology Engineering Atlas — Shared Static Textbook Contract

This repository deploys directly to GitHub Pages (`https://veritope.github.io/oncology-engineering-atlas/`) as pure static HTML / CSS / ES Modules + locally bundled verified RCSB PDB structures (`structures/*.pdb`). Zero build step required.

## Directory & Disjoint Ownership Map
- `SCHEMA.md`, `README.md`, `css/textbook.css`, `js/app.js`, `js/dig_deeper.js` — **`dig-engine-upgrade`** (v7 Dig Deeper engine loading all 5 modules, per-paragraph deduplication with no choke cap, smart plural/slash matching, figure-caption annotation, and desktop double-click deep-drill; built on v6 `mobile-shell-and-dig` shell in `index.html`)
- `js/data/dig_deeper_biology.js` — **`dig-deeper-bio`** (~175 hardcore biology, immunology, structural biology & pharmacology Dig Deeper entries)
- `js/data/dig_deeper_drugs_trials.js` — **`dig-deeper-drugs`** (~132 hardcore mutations, drugs, clinical trials & modality Dig Deeper entries)
- `js/data/dig_deeper_pathways_cancer.js` — **`dig-pathways-cancer`** (~130 hardcore signaling pathway, cancer lineage & tumor-evolution Dig Deeper entries)
- `js/data/dig_deeper_targets_immune.js` — **`dig-targets-immune`** (~140 hardcore protein family, enzyme, surface target & immune/normal cell-type Dig Deeper entries)
- `js/data/dig_deeper_pharma_tox.js` — **`dig-pharma-tox`** (~140 hardcore PK/PD, medicinal chemistry, discovery assay, CMC, trial & clinical toxicity Dig Deeper entries)
- `js/viewer3d.js`, `js/animations/*.js` — **`mobile-anim-polish`** (mobile touch-scroll 3Dmol guard, compact narrow-viewport canvas/SVG ergonomics, and single-row swipeable control strips)
- `js/data/levels_foundations.js` — **`narratives-foundations`** (`ELI5` & `High School` scrollytelling narratives for all 9 Foundations chapters)
- `js/data/levels_drivers_1_to_12.js` — **`narratives-drivers-a`** (`ELI5` & `High School` scrollytelling narratives for Drivers 1–12)
- `js/data/levels_drivers_13_to_25.js` — **`narratives-drivers-b`** (`ELI5` & `High School` scrollytelling narratives for Drivers 13–25)
- `js/data/foundations.js` (Ch. 1–3 & Ch. 9 PhD data) — **`ui-integrator`** (v2/v3) / **`foundations-and-ui`** (v1)
- `structures/*.pdb` + `js/data/structures.js` — **`pdb-curator`**
- `js/data/drivers_1_to_8.js` — **`drivers-batch-1`** (`tp53`, `kras`, `apc`, `ctnnb1`, `pik3ca`, `egfr`, `myc`, `braf`)
- `js/data/drivers_9_to_17.js` — **`drivers-batch-2`** (`rb1`, `pten`, `brca1_2`, `fgfr3`, `erbb2`, `alk_ros1_ret`, `smad4`, `cdkn2a_mtap`, `stk11`)
- `js/data/drivers_18_to_25.js` — **`drivers-batch-3`** (`keap1_nfe2l2`, `esr1`, `ar`, `bcr_abl`, `nf2_yap_tead`, `kit_pdgfra`, `idh1_2`, `ntrk`)
- `js/data/ch_discovery_antibodies.js` + `js/animations/discovery_antibodies.js` — **`discovery-antibody-eng`** (Ch. 4)
- `js/data/ch_drug_engineering.js` + `js/animations/drug_engineering.js` — **`eng-discovery-author`** (Ch. 5)
- `js/data/ch_nextgen_modalities.js` + `js/animations/nextgen_modalities.js` — **`nextgen-modalities`** (Ch. 6)
- `js/data/ch_translation_cmc.js` + `js/animations/translation_cmc.js` — **`translation-cmc-author`** (Ch. 7)
- `js/data/ch_pharmacology_resistance.js` + `js/animations/pharmacology_resistance.js` — **`pharm-resistance-author`** (Ch. 8)
- `js/data/all_drivers.js`, `js/animations/{cell_cycle,scale_modalities,driver_mechanisms,pathway_network,organ_map}.js` — **`foundations-and-ui`** (v1)
- Read-only scientific & visual verification — **`mobile-qa-verifier`** / **`rigor-auditor`** / **`ux-fact-auditor`** (Carbon)

## Part I · Foundations Curriculum (9 Chapters, 35 Total Atlas Routes)
1. **Ch. 1 (`#foundations/cell-cycle`)** — Cell Cycle, Checkpoints & Cancer Genetics (`foundations.js`, `cell_cycle.js`)
2. **Ch. 2 (`#foundations/immune-escape`)** — All 9 Darwinian Immune-Escape Tricks (`foundations.js`, `immune_tme.js`)
3. **Ch. 3 (`#foundations/scale-modalities`)** — Relative Physical Scale (`0.5 nm → 15,000 nm`) & Core Modalities (`foundations.js`, `scale_modalities.js`)
4. **Ch. 4 (`#foundations/discovery-antibodies`)** — Hit Discovery & Antibody Engineering: DELs, Fragment-Based Discovery, Covalent Chemoproteomics (`isoTOP-ABPP`), Ultra-Large Docking, Transgenic Mice, Phage/Yeast Display, Camelid `VHH`, Developability, Bispecific Chain-Pairing (`KiH`/`CrossMab`/`Common LC`/`DuoBody`), and `Fc` / `FcRn` Sweeping (`ch_discovery_antibodies.js`, `discovery_antibodies.js`)
5. **Ch. 5 (`#foundations/drug-engineering`)** — How Drugs Are Actually Engineered: Pills/ADME, Helicon Stapling & Screening, Synthetic Biology nnAA PEGylation, Site-Specific ADC Conjugation & AI De Novo Protein Design (`ch_drug_engineering.js`, `drug_engineering.js`)
6. **Ch. 6 (`#foundations/nextgen-modalities`)** — Next-Generation Engineering: Armored/Logic/Allo/In-Vivo CAR-T, Masked & Signal-2 TCEs, ImmTACs, LYTACs, SORT LNPs & mRNA Vaccines, Oncolytic Viruses, Dual-Payload ADCs, Epigenetic Reprogrammers & Targeted Alpha-Therapy (`ch_nextgen_modalities.js`, `nextgen_modalities.js`)
7. **Ch. 7 (`#foundations/translation-cmc`)** — Preclinical Translation & Biomanufacturing (CMC): Why Mouse Models Lie (2D DepMap, PDOs, PDX, Syngeneic, Humanized/TMA, NHP & `MABEL`/`TGN1412`) and At-Scale Factories (API/ASD + IRA 9-vs-13 yr, `CHO` Bioreactors, Autologous/Rapid/In-Vivo CAR-T, `mRNA-LNP` `m1Ψ` Microfluidics, `Ac-225`/`Lu-177` Supply Chain) (`ch_translation_cmc.js`, `translation_cmc.js`)
8. **Ch. 8 (`#foundations/pharmacology-resistance`)** — Clinical Pharmacology, Therapeutic Windows, Pulsed Dosing, Darwinian Clonal Resistance & Trial Architecture / FDA Project Optimus (`ch_pharmacology_resistance.js`, `pharmacology_resistance.js`)
9. **Ch. 9 (`#foundations/physics-walls`)** — The 4 Physics Walls That Decide Clinical Trials (`1992–2026`) (`foundations.js`, `scale_modalities.js`)

## Canonical Enums

### 1. Canonical Driver IDs (`1..25`)
1. `tp53` | 2. `kras` | 3. `apc` | 4. `ctnnb1` | 5. `pik3ca` | 6. `egfr` | 7. `myc` | 8. `braf`
9. `rb1` | 10. `pten` | 11. `brca1_2` | 12. `fgfr3` | 13. `erbb2` | 14. `alk_ros1_ret` | 15. `smad4` | 16. `cdkn2a_mtap` | 17. `stk11`
18. `keap1_nfe2l2` | 19. `esr1` | 20. `ar` | 21. `bcr_abl` | 22. `nf2_yap_tead` | 23. `kit_pdgfra` | 24. `idh1_2` | 25. `ntrk`

### 2. Canonical `organId` Values (for Interactive Organ Prevalence Map)
`brain`, `head_neck`, `thyroid`, `lung`, `breast`, `esophagus`, `liver`, `stomach`, `pancreas`, `kidney`, `colon`, `bladder`, `prostate`, `ovary`, `uterus`, `skin`, `blood_marrow`, `bone_soft_tissue`

### 3. Canonical `roleType` Values
`"gas_pedal"` | `"brake"` | `"neo_enzyme"` | `"brake_to_gas"`

### 4. Canonical `trickId` Values (The 9 Darwinian Immune-Escape Tricks)
1. `PD-L1 Brake Display`
2. `Treg Bodyguard Recruitment`
3. `MHC-I / B2M Deletion`
4. `Extra Checkpoint Brakes (CTLA-4, LAG-3, TIGIT, TIM-3)`
5. `Antigen Loss & Lineage Plasticity`
6. `Physical TGF-β Collagen Walls`
7. `Suppressive Myeloid Cells (SPP1+ TAMs / MDSCs)`
8. `Metabolic Poisoning (Glucose Starvation, Lactic Acid & Adenosine)`
9. `"Don't Eat Me" (CD47) & IFN-γ Deafness (JAK1/2 Loss)`

### 5. Canonical `status` Values in `biotechBattlefield[]`
`"FDA Approved"` | `"Active Clinical"` | `"Failed / Halted"` | `"Preclinical / Early"`

### 6. Canonical Structure Keys (Owned by `pdb-curator` in `js/data/structures.js`)
Every driver references one `defaultStructureKey` and optional `additionalStructureKeys[]` from this exact agreed registry:
- `tp53`: `tp53_y220c` (default), `tp53_dna` (additional)
- `kras`: `kras_g12c_sotorasib` (default), `kras_gdp`, `kras_cypa_glue` (additionals)
- `apc`: `apc_betacat` (default)
- `ctnnb1`: `ctnnb1_tcf` (default)
- `pik3ca`: `pik3ca_alpelisib` (default)
- `egfr`: `egfr_osimertinib` (default)
- `myc`: `myc_max` (default)
- `braf`: `braf_vemurafenib` (default)
- `rb1`: `rb1_e2f` (default)
- `pten`: `pten_active` (default)
- `brca1_2`: `parp1_olaparib` (default), `brca1_brct` (additional)
- `fgfr3`: `fgfr3_kinase` (default)
- `erbb2`: `her2_trastuzumab` (default)
- `alk_ros1_ret`: `alk_lorlatinib` (default)
- `smad4`: `smad4_trimer` (default)
- `cdkn2a_mtap`: `prmt5_mta_inhibitor` (default)
- `stk11`: `stk11_complex` (default)
- `keap1_nfe2l2`: `keap1_nrf2` (default)
- `esr1`: `esr1_serd` (default)
- `ar`: `ar_lbd` (default)
- `bcr_abl`: `bcr_abl_imatinib` (default)
- `nf2_yap_tead`: `tead_yap` (default)
- `kit_pdgfra`: `kit_imatinib` (default)
- `idh1_2`: `idh1_ivosidenib` (default)
- `ntrk`: `ntrk1_larotrectinib` (default)

## Module Export Contracts

### Chapters 4–8 Data & Interactive Animation Modules
- `js/data/ch_discovery_antibodies.js` → `export const CH_DISCOVERY_ANTIBODIES = { id, number: 4, title, subtitle, readingTime, keyTakeaways, sections, references }`
- `js/animations/discovery_antibodies.js` → `mountHitDiscoveryLab(container)`, `mountAntibodyDiscoveryLab(container)`, `mountFcBispecificLab(container)` (each returns `{ destroy() }`)
- `js/data/ch_drug_engineering.js` → `export const CH_DRUG_ENGINEERING = { id, number: 5, title, subtitle, readingTime, keyTakeaways, sections, references }`
- `js/animations/drug_engineering.js` → `mountHeliconLab(container)`, `mountOralAdmeLab(container)`, `mountSynBioLab(container)` (each returns `{ destroy() }`)
- `js/data/ch_nextgen_modalities.js` → `export const CH_NEXTGEN_MODALITIES = { id, number: 6, title, subtitle, readingTime, keyTakeaways, sections, references }`
- `js/animations/nextgen_modalities.js` → `mountCarTWorkbench(container)`, `mountTceEngineeringLab(container)`, `mountFrontierModalitiesStudio(container)` (each returns `{ destroy() }`)
- `js/data/ch_translation_cmc.js` → `export const CH_TRANSLATION_CMC = { id, number: 7, title, subtitle, readingTime, keyTakeaways, sections, references }`
- `js/animations/translation_cmc.js` → `mountTranslationalGauntletLab(container)`, `mountCmcManufacturingLab(container)` (each returns `{ destroy() }`)
- `js/data/ch_pharmacology_resistance.js` → `export const CH_PHARMACOLOGY_RESISTANCE = { id, number: 8, title, subtitle, readingTime, keyTakeaways, sections, references }`
- `js/animations/pharmacology_resistance.js` → `mountPkPdWindowSim(container)`, `mountResistanceEvolutionSim(container)`, `mountTrialArchitectureGuide(container)` (each returns `{ destroy() }`)

### `js/data/structures.js`
```js
export const STRUCTURES = {
  "<key>": {
    key: "<key>",
    pdbId: "6OIM",
    file: "structures/<key>.pdb",
    title: "...",
    method: "X-RAY DIFFRACTION",
    resolutionA: 1.65,
    driverId: "kras",
    chains: [{ id: "A", label: "KRAS G12C", color: "#1D4ED8" }],
    ligand: { resn: "MOV", chain: "A", label: "Sotorasib (AMG 510)", color: "#0F766E" }, // or null
    cofactor: { resn: "GDP", chain: "A", label: "GDP", color: "#B45309" }, // or null
    mutationSites: [{ chain: "A", resi: 12, label: "Cys12 (G12C Hook)", color: "#B91C1C" }], // [] if WT
    pocketResidues: [12, 60, 68, 72, 95, 96, 99], // verified integers present in chains[0]
    visualTakeaway: "...",
    rcsbUrl: "https://www.rcsb.org/structure/6OIM"
  }
};
```

### `js/data/foundations.js`
Exports `FOUNDATION_CHAPTERS`, `TUMOR_TYPES`, `IMMUNE_ESCAPE_TRICKS`, `MODALITIES_TABLE`, `PHYSICS_WALLS`, `INDUSTRY_BATTLEFIELD`, and `NEXTGEN_LESSONS`.

### `js/data/drivers_1_to_8.js`, `drivers_9_to_17.js`, `drivers_18_to_25.js`
Export `export const DRIVERS_1_TO_8 = [ ... ];` (and `DRIVERS_9_TO_17`, `DRIVERS_18_TO_25`).
Each driver object MUST include ALL fields:
`id`, `rank`, `symbol`, `proteinName`, `familyAndPathwayContext`, `roleType`, `roleLabel`, `subcellularLocation`, `molecularWeightKda`, `oligomerState`, `physicalSizeNm`, `druggabilityRating`, `oneLineHook`, `overview`, `normalLifecycle` (`{ summary, steps: [{ title, actor, detail }] }`), `mutantLifecycle` (`{ hotspotMutations: [{ variant, class, freqNote, effect }], summary, steps: [{ title, actor, detail }] }`), `structuralChallenge` (`{ shapeAnalogy, pocketDetails, defaultStructureKey, additionalStructureKeys }`), `cancers` (`[{ organId, cancerName, prevalencePct, note }]`), `pathwaysThreeDegrees` (`{ firstDegree: [{ id, label, relation, direction, detail }], secondDegree: [{ id, label, parentIds, direction, detail }], thirdDegree: [{ id, label, parentIds, direction, therapeuticHook, detail }] }`), `immuneEscapeTricks` (`[{ trickId, strength, mechanism }]`), `biotechBattlefield` (`[{ modality, drugName, company, era, status, mechanism, clinicalOutcome, whySucceededOrFailed, sideEffects, refs }]`), `animationArchetype`, `keyReferences` (`[{ citation, id }]`).

### Dig Deeper Data Modules (`js/data/dig_deeper_*.js`, Consumed by `js/dig_deeper.js`)
Defensively merged via `Promise.allSettled`:
- `js/data/dig_deeper_biology.js` → `export const DIG_DEEPER_BIOLOGY = [ ... ];`
- `js/data/dig_deeper_drugs_trials.js` → `export const DIG_DEEPER_DRUGS = [ ... ];`
- `js/data/dig_deeper_pathways_cancer.js` → `export const DIG_DEEPER_PATHWAYS_CANCER = [ ... ];`
- `js/data/dig_deeper_targets_immune.js` → `export const DIG_DEEPER_TARGETS_IMMUNE = [ ... ];`
- `js/data/dig_deeper_pharma_tox.js` → `export const DIG_DEEPER_PHARMA_TOX = [ ... ];`

Each entry carries:
`{ id, term, aliases[], caseSensitive?, category, specs, plainSummary, hardcoreMechanism, clinicalEngineering, relatedRoutes: [{ hash, label }], refs[] }`.
`js/dig_deeper.js` merges all 5 arrays defensively via longest-match-first tokenization, auto-registers safe morphological plurals/singulars (`>= 5` chars) while enforcing `GENERIC_ENGLISH_BLOCKLIST`, splits multi-entry slash tokens (e.g. `MAPK/RAS`, `PI3K/AKT/mTOR`, `WNT/β-catenin`, `JAK/STAT`, `KIT/PDGFRA`) so each term is individually tappable while keeping atomic terms (`BRCA1/2`, `MMP-2/9/14`, `G1/S`) intact, deduplicates cleanly **per paragraph / per list item / per table row / per card** with no artificial `maxTerms` choke cap (`maxTerms = Infinity`), annotates figure captions, and powers single-tap `.dig-term` drilling plus **desktop double-click on any word/phrase** into the Bottom Sheet (`<= 960px`) / Right Drawer (`> 960px`).

## Zero-Hallucination, Terminology & Anti-Oversimplification Policy
1. **ZERO fabricated PDB IDs, residue numbers, ligand codes, PMIDs, NCT numbers, or trial results.** Every PDB structure MUST be downloaded live from `files.rcsb.org` and inspected with Python to confirm chain IDs, ligand `resn`, resolution, and residue numbers exist in the file. Every clinical trial / drug status / side effect MUST be verified against live EuropePMC / PubMed / ClinicalTrials.gov v2 / FDA or `Veritope/veritope/company/wiki/oncology-drug-engineering-playbook.md`.
2. **NO private or employer information.** Public educational scientific textbook only.
3. **Honest scientific framing:** Distinguish clearly between FDA-approved therapies, active clinical trials, and failed/halted programs (with exact reasons why).
4. **Standard clinical & medicinal-chemistry terminology:** Never use made-up internal cohort/era shorthand; frame iterative engineering around real clinical/mechanistic classes (`GDP-bound OFF-state` vs. `GTP-bound ON-state tri-complex`, `pan-FGFR1–4` vs. `FGFR3-selective`, `non-cooperative` vs. `MTA-cooperative PRMT5`, `single-payload TOP1i` vs. `dual-payload ADCs`, etc.) and cause-and-effect discovery progression.
5. **Whole-cell multi-pathway pluralism (zero false singularity across `ELI5`, `High School`, and `PhD`):** Never imply a single protein, receptor, or checkpoint runs a human cell alone. Anchor every chapter and driver inside the ~10,000–12,000 expressed proteins (~20,000 protein-coding genes) and parallel signaling circuits of a real human cell.
