# Oncology Engineering Atlas

An interactive, pure-static visual monograph unifying **molecular oncology**, **verified 3D RCSB PDB structural biology**, **all 9 Darwinian immune-escape mechanisms**, **hit discovery & antibody/Fc engineering**, **drug engineering (oral ADME, helicon stapling, synthetic biology, AI protein design)**, **next-generation modalities (armored/logic CAR-T, masked & Signal-2 TCEs, ImmTACs, LYTACs, SORT LNPs, oncolytic viruses, dual-payload ADCs, epigenetics, alpha-therapy)**, **preclinical translation & biomanufacturing (CMC)**, **clinical pharmacology & Darwinian resistance**, **the 4 clinical physics walls**, and **25 major human cancer driver hubs across parallel cellular circuits**.

Zero build step required — pure HTML5, Vanilla CSS, ES Modules, HTML5 Canvas/SVG simulators, and WebGL 3Dmol.js viewing locally bundled RCSB PDB structures (`structures/*.pdb`).

## Contents

### Part I · Foundations (9 Interactive Chapters)
1. **Cell Cycle, Checkpoints & Cancer Genetics (`#foundations/cell-cycle`)** — Interactive Whole-Cell Network (~10,000–12,000 expressed proteins from ~20,000 genes wired into parallel signaling circuits) & Tumor Lineages plate, live animated cell-cycle wheel (`G0 → G1 → G1/S → S → G2 → G2/M → M`) with live biochemical meters (`p53`, `MDM2`, `p21`, `RB1-P/E2F`, `ATR/WEE1`, `DNA DSB`), perturbation controls (including `TP53`-mutant + `WEE1/ATR` mitotic catastrophe), and an interactive Two-Bridge Synthetic Lethality diagram (`BRCA1/2 + PARP` and `MTAP + PRMT5`).
2. **All 9 Darwinian Immune-Escape Tricks (`#foundations/immune-escape`)** — Live animated Tumor Microenvironment (TME) battlefield simulation where you can toggle any combination of the 9 escape tricks and deploy 5 counter-modalities (`Anti-PD-1`, `CAR-T / TCE`, `EGFR×TGF-β Trap`, `PD-1×VEGF`, `CCR8 Treg Depleter`).
3. **Relative Physical Scale & Core Drug Modalities (`#foundations/scale-modalities`)** — Logarithmic scale explorer (`0.5 nm → 15,000 nm`), side-by-side diameter comparison, live `4.5 nm` lipid-bilayer crossing physics, and an interactive mechanism studio covering all 10+ modalities (including a 4-way Engineered IL-2 comparison: `Native IL-2` vs. `NKTR-214` vs. `WTX-124` vs. `STK-012`).
4. **Hit Discovery & Antibody Engineering (`#foundations/discovery-antibodies`)** — Three interactive discovery & biologic-engineering studios: **Small-Molecule Hit Discovery Engines** (`DELs` `10^9–10^{11}`, `FBDD` linking/growing, `isoTOP-ABPP` covalent chemoproteomics, `HTS` vs. Enamine REAL ultra-large docking + `PAINS` filtering), **Antibody Discovery & Developability Workbench** (transgenic mice/`Beacon`, phage/yeast FACS `PSR` gating, `15 kDa` camelid `VHH`, Jain 5-axis developability gauntlet), and **Bispecific Assembly & `Fc` / `FcRn` Engineering Studio** (`KiH`, `CrossMab`, `Common LC`, `DuoBody`, afucosylation/`S239D:I332E`, `LALA-PG`/`IgG4 S228P`, `YTE`/`LS`, and Chugai `pH 7.4 → 6.0` sweeping antibodies).
5. **How Drugs Are Actually Engineered (`#foundations/drug-engineering`)** — Three interactive bioengineering laboratories: the **Oral Pill Journey & ADME Simulator** (Ro5, bRo5 chameleons, first-pass CYP3A4, SC hyaluronidase `ENHANZE`, IM oil depots), the **Helicon Stapling & 5-Axis SAR Lab** (Ruthenium RCM, RaPID/phage display, `CAPA` cytosolic escape vs. hemolysis), and the **Synthetic Biology & AI Protein Design Lab** (random PEGylation vs. `dNaM–dTPT3` expanded-code nnAA click chemistry, site-specific `THIOMAB` ADCs, and `RFdiffusion` → `ProteinMPNN` → `Boltz-2`).
6. **Next-Generation Engineering (`#foundations/nextgen-modalities`)** — Three interactive frontier simulators: the **Armored & Logic-Gated CAR-T Workbench** (`CD28`/`4-1BB`, `IL-18`/`dnTGFβRII`/`c-Jun` TRUCKs, `SynNotch` AND-gates, `Tmod` HLA-LOH NOT-gates, allogeneic & *in vivo* CAR-T), the **TCE & ImmTAC Architecture Lab** (`BiTE`, protease-masked `TRACTr`, `CD28` Signal 2, soluble pMHC `ImmTAC`), and the **6-Modality Frontier Studio** (`LYTAC`, `SORT` LNPs/mRNA vaccines, oncolytic viruses, dual-payload ADCs & ISACs, epigenetic reprogrammers, and `Ac-225` vs. `Lu-177` radio-theranostics).
7. **Preclinical Translation & Biomanufacturing (CMC) (`#foundations/translation-cmc`)** — Two interactive bench-to-factory studios: **"Why Mouse Models Lie" Translational Gauntlet** (6 stages from 2D DepMap & 3D PDOs through NSG PDX, syngeneic, humanized/TMA, and GLP NHP / `MABEL` after `TGN1412`, contrasting mouse predictions with human Phase 1/2 reality) and the **5-Factory CMC & Supply-Chain Studio** (Small-Mol API/ASD + IRA 9-vs-13 yr clock, `CHO` bioreactors, autologous/rapid/*in vivo* CAR-T vein-to-vein loops, `mRNA-LNP` `m1Ψ` T-junction microfluidics, and real-time `Ac-225` vs. `Lu-177` radioactive decay logistics).
8. **Clinical Pharmacology, Therapeutic Windows & Darwinian Resistance (`#foundations/pharmacology-resistance`)** — Live **28-Day PK/PD & Pulsed-Dosing ODE Simulator** (unbound exposure, Friberg neutrophil dynamics, GI crypt recovery), **18-Month Darwinian Clonal Resistance Simulator** (single-agent vs. sequential vs. orthogonal combinations vs. `ctDNA`-guided switching), and an interactive **Clinical Trial Architecture & Kaplan-Meier Hazard Ratio Guide** (`3+3`/`BOIN`, FDA Project Optimus `OBD`, `ORR`/`PFS`/`OS`).
9. **The 4 Physics Walls & Clinical Reality (`#foundations/physics-walls`)** — Interactive PK exposure corridor explorer (`Cmax`, `Cmin`, intermittent dosing, and `<60 kDa` renal filtration vs. albumin tethering), filterable 1992–2026 clinical trial battlefield, and five iterative clinical-to-engineering lessons.

### Part II · 25 Major Human Cancer Drivers (`#driver/<id>`)
Spotlighting 25 of the most frequently altered, clinically instructive hubs (out of ~300–500 recurrently mutated human cancer drivers across parallel signaling circuits). Every driver chapter includes:
- Interactive **Wild-Type vs. Mutant vs. Therapeutic Rescue** animated molecular lifecycle with step-by-step timeline
- Canonical somatic hotspot mutation breakdown
- **Interactive 3Dmol.js WebGL Protein Structure Viewer** backed by verified local RCSB PDB files (`Cartoon + Pocket`, `Smooth Surface`, `Atomic Detail`, mutation & ligand highlights, and multi-structure switching)
- **Interactive Human Body Organ Prevalence Map** synchronized with ranked prevalence bars
- **3-Degrees-of-Separation Causal Pathway & Therapeutic Hook Network Explorer**
- Linked immune-escape mechanisms, filterable biotech & clinical trial battlefield, and verified primary references (`PMID`, `NCT`, `DOI`)

## Reading Experience (v7 Mobile-First Scrollytelling & "Dig Deeper Into Anything" Monograph)
- **Split-Screen Scrollytelling on Desktop:** Narrative beats scroll on the left while the paired interactive simulator, 3Dmol.js WebGL crystal structure, or modality outcome matrix remains pinned in a sticky right-hand stage—gracefully transitioning into inline single-column figures on mobile.
- **Mobile-First UX (`375px`–`960px`):** Off-canvas navigation drawer (hidden by default with `✕` close & auto-close on tap), compact `48px` single-row top bar with a live `2px` reading progress bar, horizontally swipeable single-row simulator controls, one-tap **`📌 Pin while reading`** sticky mini-stage dock so mobile readers can keep any live animation or 3D structure pinned while scrolling narrative prose below, and a thumb-zone mobile bottom bar (`← Prev`, `Visuals`, `Glossary`, `Next →`).
- **Site-Wide "Dig Deeper" Hardcore Knowledge Engine (`~700+` Cards):** Crisp dotted inline tap targets (`.dig-term`, deduplicated cleanly **per paragraph / per list item / per table row / per card** across prose, takeaways, callouts, tables, driver hotspots, clinical battlefields, and figure captions—with zero artificial paragraph cutoffs and full slash-separated & safe plural matching) open a responsive **Bottom Sheet** on mobile or **Slide-In Right Drawer** on desktop with plain-English cores, quantitative biochemistry/structural mechanics, clinical drug-engineering reality, recursive nested drilling (`← Back`), monograph jump links, verified `PMID`/`NCT`/`PDB` references, and a ranked searchable `"On This Page"` / `"Full Atlas"` glossary. **On desktop, double-click ANY word or phrase** in the monograph to jump directly into its card or open a pre-filled deep-drill search across all loaded entries.
- **3-Level Reading Depth (`ELI5` | `High School` | `PhD`):** Switch reading depth anytime from the sticky top bar without resetting the live animation or losing your place (default: `High School`, with collapsible PhD reference drawers and full primary monograph mode).
- **Collapsible Table of Contents:** Minimize the left sidebar on desktop (`[` shortcut or top-bar toggle) to expand the scrollytelling stage across the full viewport width.

## Local Preview

Because the atlas uses native ES Modules and `fetch()` for local `.pdb` files, serve the directory with any static HTTP server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/` in a browser.

## Keyboard Shortcuts
- `[` — Collapse / expand table of contents sidebar
- `/` — Focus sidebar search (filter by gene, cancer type, drug, or chapter)
- `←` / `→` — Previous / Next chapter
- `Esc` — Close Dig Deeper sheet, mobile visuals sheet, or mobile drawer / clear search focus
