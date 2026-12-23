# Oncology Engineering Atlas

An interactive, pure-static visual monograph unifying **molecular oncology**, **verified 3D RCSB PDB structural biology**, **all 9 Darwinian immune-escape mechanisms**, **drug engineering (oral ADME, helicon stapling, synthetic biology, AI protein design)**, **next-generation modalities (armored/logic CAR-T, masked & Signal-2 TCEs, ImmTACs, LYTACs, SORT LNPs, oncolytic viruses, dual-payload ADCs, epigenetics, alpha-therapy)**, **clinical pharmacology & Darwinian resistance**, **the 4 clinical physics walls**, and **the 25 master human cancer driver genes**.

Zero build step required — pure HTML5, Vanilla CSS, ES Modules, HTML5 Canvas/SVG simulators, and WebGL 3Dmol.js viewing locally bundled RCSB PDB structures (`structures/*.pdb`).

## Contents

### Part I · Foundations (7 Interactive Chapters)
1. **Cell Cycle, Checkpoints & Cancer Genetics (`#foundations/cell-cycle`)** — Live animated cell-cycle wheel (`G0 → G1 → G1/S → S → G2 → G2/M → M`) with live biochemical meters (`p53`, `MDM2`, `p21`, `RB1-P/E2F`, `ATR/WEE1`, `DNA DSB`), perturbation controls (including `TP53`-mutant + `WEE1/ATR` mitotic catastrophe), and an interactive Two-Bridge Synthetic Lethality diagram (`BRCA1/2 + PARP` and `MTAP + PRMT5`).
2. **All 9 Darwinian Immune-Escape Tricks (`#foundations/immune-escape`)** — Live animated Tumor Microenvironment (TME) battlefield simulation where you can toggle any combination of the 9 escape tricks and deploy 5 counter-modalities (`Anti-PD-1`, `CAR-T / TCE`, `EGFR×TGF-β Trap`, `PD-1×VEGF`, `CCR8 Treg Depleter`).
3. **Relative Physical Scale & Core Drug Modalities (`#foundations/scale-modalities`)** — Logarithmic scale explorer (`0.5 nm → 15,000 nm`), side-by-side diameter comparison, live `4.5 nm` lipid-bilayer crossing physics, and an interactive mechanism studio covering all 10+ modalities (including a 4-way Engineered IL-2 comparison: `Native IL-2` vs. `NKTR-214` vs. `WTX-124` vs. `STK-012`).
4. **How Drugs Are Actually Engineered (`#foundations/drug-engineering`)** — Three interactive bioengineering laboratories: the **Oral Pill Journey & ADME Simulator** (Ro5, bRo5 chameleons, first-pass CYP3A4, SC hyaluronidase `ENHANZE`, IM oil depots), the **Helicon Stapling & 5-Axis SAR Lab** (Ruthenium RCM, RaPID/phage display, `CAPA` cytosolic escape vs. hemolysis), and the **Synthetic Biology & AI Protein Design Lab** (random PEGylation vs. `dNaM–dTPT3` expanded-code nnAA click chemistry, site-specific `THIOMAB` ADCs, and `RFdiffusion` → `ProteinMPNN` → `Boltz-2`).
5. **Next-Generation Engineering (`#foundations/nextgen-modalities`)** — Three interactive frontier simulators: the **Armored & Logic-Gated CAR-T Workbench** (`CD28`/`4-1BB`, `IL-18`/`dnTGFβRII`/`c-Jun` TRUCKs, `SynNotch` AND-gates, `Tmod` HLA-LOH NOT-gates, allogeneic & *in vivo* CAR-T), the **TCE & ImmTAC Architecture Lab** (`BiTE`, protease-masked `TRACTr`, `CD28` Signal 2, soluble pMHC `ImmTAC`), and the **6-Modality Frontier Studio** (`LYTAC`, `SORT` LNPs/mRNA vaccines, oncolytic viruses, dual-payload ADCs & ISACs, epigenetic reprogrammers, and `Ac-225` vs. `Lu-177` radio-theranostics).
6. **Clinical Pharmacology, Therapeutic Windows & Darwinian Resistance (`#foundations/pharmacology-resistance`)** — Live **28-Day PK/PD & Pulsed-Dosing ODE Simulator** (unbound exposure, Friberg neutrophil dynamics, GI crypt recovery), **18-Month Darwinian Clonal Resistance Simulator** (single-agent vs. sequential vs. orthogonal combinations vs. `ctDNA`-guided switching), and an interactive **Clinical Trial Architecture & Kaplan-Meier Hazard Ratio Guide** (`3+3`/`BOIN`, FDA Project Optimus `OBD`, `ORR`/`PFS`/`OS`).
7. **The 4 Physics Walls & Clinical Reality (`#foundations/physics-walls`)** — Interactive PK exposure corridor explorer (`Cmax`, `Cmin`, intermittent dosing, and `<60 kDa` renal filtration vs. albumin tethering), filterable 1992–2026 clinical trial battlefield, and five Wave-1 → Wave-2 engineering lessons.

### Part II · The 25 Master Cancer Drivers (`#driver/<id>`)
Every driver chapter includes:
- Interactive **Wild-Type vs. Mutant vs. Therapeutic Rescue** animated molecular lifecycle with step-by-step timeline
- Canonical somatic hotspot mutation breakdown
- **Interactive 3Dmol.js WebGL Protein Structure Viewer** backed by verified local RCSB PDB files (`Cartoon + Pocket`, `Smooth Surface`, `Atomic Detail`, mutation & ligand highlights, and multi-structure switching)
- **Interactive Human Body Organ Prevalence Map** synchronized with ranked prevalence bars
- **3-Degrees-of-Separation Causal Pathway & Therapeutic Hook Network Explorer**
- Linked immune-escape mechanisms, filterable biotech & clinical trial battlefield, and verified primary references (`PMID`, `NCT`, `DOI`)

## Local Preview

Because the atlas uses native ES Modules and `fetch()` for local `.pdb` files, serve the directory with any static HTTP server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/` in a browser.

## Keyboard Shortcuts
- `/` — Focus sidebar search (filter by gene, cancer type, drug, or chapter)
- `←` / `→` — Previous / Next chapter
- `Esc` — Clear search focus / close mobile drawer
