// Verified 3D Structural Biology Registry (Live RCSB PDB Curated)
// Every coordinate file in structures/*.pdb is downloaded from RCSB PDB, trimmed to its
// biological complex, and programmatically verified for chains, ligands, cofactors,
// mutation site residue codes, and binding-pocket residues.

export const STRUCTURES = {
  "tp53_y220c": {
    "key": "tp53_y220c",
    "pdbId": "8DC8",
    "file": "structures/tp53_y220c.pdb",
    "title": "p53 Y220C DNA-Binding Domain + Covalent Stabilizer KG13",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 1.72,
    "driverId": "tp53",
    "chains": [
      {
        "id": "A",
        "label": "p53 Y220C DBD",
        "color": "#1D4ED8"
      }
    ],
    "ligand": {
      "resn": "R50",
      "chain": "A",
      "label": "KG13 (Y220C Covalent Stabilizer)",
      "color": "#0F766E"
    },
    "cofactor": {
      "resn": "ZN",
      "chain": "A",
      "label": "Structural Zn\u00b2\u207a",
      "color": "#B45309"
    },
    "mutationSites": [
      {
        "chain": "A",
        "resi": 220,
        "label": "Cys220 (Y220C Cleft)",
        "color": "#B91C1C"
      }
    ],
    "pocketResidues": [
      145,
      146,
      147,
      150,
      151,
      220,
      221,
      222,
      223,
      228,
      230
    ],
    "visualTakeaway": "The Y220C mutation carves a narrow, druggable hydrophobic crevice on the \u03b2-sandwich opposite the DNA surface; covalent azaindole KG13 anchors directly to Cys220 to thermally restabilize folded p53.",
    "rcsbUrl": "https://www.rcsb.org/structure/8DC8"
  },
  "tp53_dna": {
    "key": "tp53_dna",
    "pdbId": "1TUP",
    "file": "structures/tp53_dna.pdb",
    "title": "Wild-Type p53 DNA-Binding Domain Bound to Consensus DNA",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 2.2,
    "driverId": "tp53",
    "chains": [
      {
        "id": "B",
        "label": "WT p53 DBD",
        "color": "#1D4ED8"
      },
      {
        "id": "E",
        "label": "Consensus DNA (Strand 1)",
        "color": "#D97706"
      },
      {
        "id": "F",
        "label": "Consensus DNA (Strand 2)",
        "color": "#EA580C"
      }
    ],
    "ligand": null,
    "cofactor": {
      "resn": "ZN",
      "chain": "B",
      "label": "Structural Zn\u00b2\u207a",
      "color": "#B45309"
    },
    "mutationSites": [
      {
        "chain": "B",
        "resi": 175,
        "label": "Arg175 (Zn-Loop Structural)",
        "color": "#B91C1C"
      },
      {
        "chain": "B",
        "resi": 220,
        "label": "Tyr220 (Distal \u03b2-Sandwich)",
        "color": "#DC2626"
      },
      {
        "chain": "B",
        "resi": 248,
        "label": "Arg248 (DNA Minor Groove)",
        "color": "#B91C1C"
      },
      {
        "chain": "B",
        "resi": 273,
        "label": "Arg273 (DNA Phosphate Contact)",
        "color": "#B91C1C"
      },
      {
        "chain": "B",
        "resi": 282,
        "label": "Arg282 (H2 Helix Buttress)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      119,
      120,
      239,
      241,
      243,
      248,
      273,
      275,
      276,
      277,
      280,
      283
    ],
    "visualTakeaway": "WT p53 presents a shallow, polar DNA-binding face with no deep small-molecule cavity; the six major cancer hotspots cluster either on direct DNA contacts (R248, R273) or the Zn\u00b2\u207a-stabilized fold (R175, R282).",
    "rcsbUrl": "https://www.rcsb.org/structure/1TUP"
  },
  "kras_g12c_sotorasib": {
    "key": "kras_g12c_sotorasib",
    "pdbId": "6OIM",
    "file": "structures/kras_g12c_sotorasib.pdb",
    "title": "KRAS G12C (GDP-Bound) + Sotorasib (AMG 510)",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 1.65,
    "driverId": "kras",
    "chains": [
      {
        "id": "A",
        "label": "KRAS G12C",
        "color": "#1D4ED8"
      }
    ],
    "ligand": {
      "resn": "MOV",
      "chain": "A",
      "label": "Sotorasib (AMG 510)",
      "color": "#0F766E"
    },
    "cofactor": {
      "resn": "GDP",
      "chain": "A",
      "label": "GDP (Inactive State)",
      "color": "#B45309"
    },
    "mutationSites": [
      {
        "chain": "A",
        "resi": 12,
        "label": "Cys12 (G12C Covalent Hook)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 96,
        "label": "Tyr96 (Switch-II Pocket Wall)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      9,
      10,
      12,
      16,
      34,
      59,
      60,
      61,
      63,
      68,
      72,
      96,
      99,
      103
    ],
    "visualTakeaway": "Sotorasib exploits the nucleophilic mutant Cys12 thiol to pry open the cryptic Switch-II pocket beneath Tyr96, locking KRAS G12C in its inactive GDP-bound conformation.",
    "rcsbUrl": "https://www.rcsb.org/structure/6OIM"
  },
  "kras_gdp": {
    "key": "kras_gdp",
    "pdbId": "4OBE",
    "file": "structures/kras_gdp.pdb",
    "title": "Wild-Type KRAS (GDP-Bound) \u2014 Smooth 'Billiard Ball' Surface",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 1.24,
    "driverId": "kras",
    "chains": [
      {
        "id": "A",
        "label": "WT KRAS",
        "color": "#1D4ED8"
      }
    ],
    "ligand": null,
    "cofactor": {
      "resn": "GDP",
      "chain": "A",
      "label": "GDP (Picomolar Nucleotide)",
      "color": "#B45309"
    },
    "mutationSites": [
      {
        "chain": "A",
        "resi": 12,
        "label": "Gly12 (No Cys Hook)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 13,
        "label": "Gly13 (P-Loop Hotspot)",
        "color": "#DC2626"
      },
      {
        "chain": "A",
        "resi": 61,
        "label": "Gln61 (Catalytic Switch-II)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      13,
      14,
      15,
      16,
      17,
      18,
      28,
      30,
      116,
      117,
      119,
      120,
      145,
      146
    ],
    "visualTakeaway": "Switch to Smooth Surface mode to see why KRAS resisted drugs for 30 years: aside from the picomolar GDP/GTP pocket, WT KRAS lacks an open Switch-II cavity or reactive cysteine hook.",
    "rcsbUrl": "https://www.rcsb.org/structure/4OBE"
  },
  "kras_cypa_glue": {
    "key": "kras_cypa_glue",
    "pdbId": "8TBM",
    "file": "structures/kras_cypa_glue.pdb",
    "title": "Tri-Complex: KRAS G12V (RAS-ON) + Cyclophilin A + RMC-7977 Glue",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 1.57,
    "driverId": "kras",
    "chains": [
      {
        "id": "A",
        "label": "KRAS G12V (Active GMPPNP)",
        "color": "#1D4ED8"
      },
      {
        "id": "D",
        "label": "Cyclophilin A (Presenter)",
        "color": "#64748B"
      }
    ],
    "ligand": {
      "resn": "ZNI",
      "chain": "D",
      "label": "RMC-7977 (RAS(ON) Molecular Glue)",
      "color": "#0F766E"
    },
    "cofactor": {
      "resn": "GNP",
      "chain": "A",
      "label": "GMPPNP (GTP Analog)",
      "color": "#B45309"
    },
    "mutationSites": [
      {
        "chain": "A",
        "resi": 12,
        "label": "Val12 (G12V \u2014 Non-Covalent Target)",
        "color": "#B91C1C"
      }
    ],
    "pocketResidues": [
      32,
      34,
      35,
      36,
      59,
      61,
      64,
      67
    ],
    "visualTakeaway": "Without a mutant cysteine on G12V, RMC-7977 first binds abundant Cyclophilin A to build a composite neo-surface that glues directly onto active GTP-bound KRAS, sterically blocking RAF effector binding.",
    "rcsbUrl": "https://www.rcsb.org/structure/8TBM"
  },
  "apc_betacat": {
    "key": "apc_betacat",
    "pdbId": "1TH1",
    "file": "structures/apc_betacat.pdb",
    "title": "\u03b2-Catenin Armadillo Core Bound to Phosphorylated APC 20-aa Repeat",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 2.5,
    "driverId": "apc",
    "chains": [
      {
        "id": "A",
        "label": "\u03b2-Catenin Armadillo Domain",
        "color": "#1D4ED8"
      },
      {
        "id": "C",
        "label": "Phosphorylated APC 20-aa Repeat",
        "color": "#64748B"
      }
    ],
    "ligand": null,
    "cofactor": null,
    "mutationSites": [
      {
        "chain": "A",
        "resi": 312,
        "label": "Lys312 (Charge Button 1)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 435,
        "label": "Lys435 (Charge Button 2)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      220,
      224,
      254,
      261,
      333,
      335,
      387,
      390,
      426,
      435,
      469,
      473,
      516,
      612
    ],
    "visualTakeaway": "Phosphorylated APC snakes across >30 \u00c5 of the positively charged \u03b2-catenin Armadillo groove (Lys312/Lys435) to capture \u03b2-catenin for destruction; truncating APC mutations abolish this tumor-suppressor scaffold.",
    "rcsbUrl": "https://www.rcsb.org/structure/1TH1"
  },
  "ctnnb1_tcf": {
    "key": "ctnnb1_tcf",
    "pdbId": "1JDH",
    "file": "structures/ctnnb1_tcf.pdb",
    "title": "\u03b2-Catenin Armadillo Repeats Bound to Human TCF-4 Peptide",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 1.9,
    "driverId": "ctnnb1",
    "chains": [
      {
        "id": "A",
        "label": "\u03b2-Catenin (CTNNB1)",
        "color": "#1D4ED8"
      },
      {
        "id": "B",
        "label": "TCF-4 Transactivation Peptide",
        "color": "#64748B"
      }
    ],
    "ligand": null,
    "cofactor": null,
    "mutationSites": [
      {
        "chain": "A",
        "resi": 312,
        "label": "Lys312 (TCF Asp16 Salt Bridge)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 435,
        "label": "Lys435 (TCF Glu17 Anchor)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      260,
      261,
      302,
      306,
      307,
      312,
      335,
      376,
      426,
      430,
      435,
      474,
      508,
      516
    ],
    "visualTakeaway": "TCF-4 binds the exact same elongated, flat Armadillo superhelix groove that APC and E-cadherin use \u2014 explaining why classic small molecules fail and stapled helical peptides (Helicons) are required.",
    "rcsbUrl": "https://www.rcsb.org/structure/1JDH"
  },
  "pik3ca_alpelisib": {
    "key": "pik3ca_alpelisib",
    "pdbId": "4JPS",
    "file": "structures/pik3ca_alpelisib.pdb",
    "title": "PI3K\u03b1 Helical-Kinase Core (p110\u03b1 / p85\u03b1) + Alpelisib (BYL719)",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 2.2,
    "driverId": "pik3ca",
    "chains": [
      {
        "id": "A",
        "label": "PI3K\u03b1 p110\u03b1 (PIK3CA)",
        "color": "#1D4ED8"
      },
      {
        "id": "B",
        "label": "p85\u03b1 Inhibitory nSH2",
        "color": "#64748B"
      }
    ],
    "ligand": {
      "resn": "1LT",
      "chain": "A",
      "label": "Alpelisib (BYL719)",
      "color": "#0F766E"
    },
    "cofactor": null,
    "mutationSites": [
      {
        "chain": "A",
        "resi": 545,
        "label": "Glu545 (Helical E545K \u2014 p85\u03b1 Interface)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 1047,
        "label": "His1047 (Kinase H1047R Hotspot)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 851,
        "label": "Val851 (ATP Hinge Anchor)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      772,
      780,
      800,
      802,
      836,
      848,
      849,
      850,
      851,
      854,
      855,
      859,
      922,
      932
    ],
    "visualTakeaway": "Alpelisib occupies the conserved ATP cleft (Val851), far from the oncogenic hotspots E545 (at the inhibitory p85\u03b1 interface) and H1047 (membrane-binding loop) \u2014 driving WT liver insulin-signaling toxicity.",
    "rcsbUrl": "https://www.rcsb.org/structure/4JPS"
  },
  "egfr_osimertinib": {
    "key": "egfr_osimertinib",
    "pdbId": "6JX0",
    "file": "structures/egfr_osimertinib.pdb",
    "title": "EGFR T790M Mutant Kinase + Covalent 3rd-Gen Osimertinib (AZD9291)",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 2.53,
    "driverId": "egfr",
    "chains": [
      {
        "id": "A",
        "label": "EGFR T790M Kinase Domain",
        "color": "#1D4ED8"
      }
    ],
    "ligand": {
      "resn": "YY3",
      "chain": "A",
      "label": "Osimertinib (AZD9291)",
      "color": "#0F766E"
    },
    "cofactor": null,
    "mutationSites": [
      {
        "chain": "A",
        "resi": 790,
        "label": "Met790 (T790M Gatekeeper)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 797,
        "label": "Cys797 (Covalent Anchor / C797S Escape)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 858,
        "label": "Leu858 (L858R Activation Loop)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      718,
      726,
      743,
      791,
      792,
      793,
      794,
      796,
      797,
      800,
      841,
      844,
      854
    ],
    "visualTakeaway": "Osimertinib packs cleanly against the bulky Met790 gatekeeper while forming an irreversible covalent bond with Cys797; mutating Cys797 to Ser (C797S) removes the covalent hook and causes clinical relapse.",
    "rcsbUrl": "https://www.rcsb.org/structure/6JX0"
  },
  "myc_max": {
    "key": "myc_max",
    "pdbId": "1NKP",
    "file": "structures/myc_max.pdb",
    "title": "MYC:MAX bHLH-LZ Heterodimer Bound to E-Box DNA",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 1.8,
    "driverId": "myc",
    "chains": [
      {
        "id": "A",
        "label": "c-MYC bHLH-LZ",
        "color": "#1D4ED8"
      },
      {
        "id": "B",
        "label": "MAX Partner bHLH-LZ",
        "color": "#64748B"
      },
      {
        "id": "F",
        "label": "E-Box DNA (Strand 1)",
        "color": "#D97706"
      },
      {
        "id": "G",
        "label": "E-Box DNA (Strand 2)",
        "color": "#EA580C"
      }
    ],
    "ligand": null,
    "cofactor": null,
    "mutationSites": [],
    "pocketResidues": [
      898,
      902,
      903,
      906,
      907,
      910,
      914,
      920,
      927,
      949,
      954,
      957,
      970,
      971
    ],
    "visualTakeaway": "MYC only folds when zipped onto MAX as two smooth \u03b1-helices straddling the E-box DNA major groove \u2014 zero deep enzymatic pocket exists anywhere along this coiled-coil interface.",
    "rcsbUrl": "https://www.rcsb.org/structure/1NKP"
  },
  "braf_vemurafenib": {
    "key": "braf_vemurafenib",
    "pdbId": "3OG7",
    "file": "structures/braf_vemurafenib.pdb",
    "title": "BRAF V600E Oncogenic Dimer Bound to Vemurafenib (PLX4032)",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 2.45,
    "driverId": "braf",
    "chains": [
      {
        "id": "A",
        "label": "BRAF V600E (Drug-Bound Protomer)",
        "color": "#1D4ED8"
      },
      {
        "id": "B",
        "label": "BRAF V600E (Partner Protomer)",
        "color": "#64748B"
      }
    ],
    "ligand": {
      "resn": "032",
      "chain": "A",
      "label": "Vemurafenib (PLX4032)",
      "color": "#0F766E"
    },
    "cofactor": null,
    "mutationSites": [
      {
        "chain": "B",
        "resi": 600,
        "label": "Glu600 (V600E Activation Loop)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 594,
        "label": "Asp594 (DFG Motif)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      463,
      471,
      481,
      483,
      505,
      514,
      529,
      530,
      531,
      532,
      583,
      594,
      595,
      596
    ],
    "visualTakeaway": "Vemurafenib locks one BRAF protomer's \u03b1C-helix OUT, which allosterically transactivates the uninhibited partner protomer in WT RAF dimers (paradoxical MAPK activation), whereas monomeric V600E is cleanly blocked.",
    "rcsbUrl": "https://www.rcsb.org/structure/3OG7"
  },
  "rb1_e2f": {
    "key": "rb1_e2f",
    "pdbId": "1N4M",
    "file": "structures/rb1_e2f.pdb",
    "title": "RB1 Tumor Suppressor Pocket Domain Bound to E2F-2 Peptide",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 2.2,
    "driverId": "rb1",
    "chains": [
      {
        "id": "A",
        "label": "RB1 Pocket Domain (A+B Boxes)",
        "color": "#1D4ED8"
      },
      {
        "id": "C",
        "label": "E2F-2 Transactivation Peptide",
        "color": "#64748B"
      }
    ],
    "ligand": null,
    "cofactor": null,
    "mutationSites": [
      {
        "chain": "A",
        "resi": 661,
        "label": "Arg661 (R661W Pocket Loss)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 706,
        "label": "Cys706 (C706F Structural Loss)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      464,
      467,
      475,
      479,
      482,
      530,
      533,
      548,
      551,
      554,
      555,
      652,
      653,
      785
    ],
    "visualTakeaway": "RB1 sequesters E2F in the central cleft between its A and B cyclin-fold boxes; when cancer deletes or truncates RB1, the brake is physically absent so CDK4/6 inhibitors lose their target.",
    "rcsbUrl": "https://www.rcsb.org/structure/1N4M"
  },
  "pten_active": {
    "key": "pten_active",
    "pdbId": "1D5R",
    "file": "structures/pten_active.pdb",
    "title": "PTEN Lipid Phosphatase + C2 Membrane-Binding Domain",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 2.1,
    "driverId": "pten",
    "chains": [
      {
        "id": "A",
        "label": "PTEN (Phosphatase + C2)",
        "color": "#1D4ED8"
      }
    ],
    "ligand": {
      "resn": "TLA",
      "chain": "A",
      "label": "Tartrate (PIP\u2083 Headgroup Mimic)",
      "color": "#0F766E"
    },
    "cofactor": null,
    "mutationSites": [
      {
        "chain": "A",
        "resi": 124,
        "label": "Cys124 (Catalytic Nucleophile \u2014 C124S)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 130,
        "label": "Arg130 (P-Loop Hotspot \u2014 R130G/Q)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 173,
        "label": "Arg173 (Interdomain Stabilizer)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      92,
      93,
      124,
      125,
      126,
      129,
      130,
      171
    ],
    "visualTakeaway": "PTEN's deep, wide P-loop active site (Cys124/Arg130) accommodates bulky PIP\u2083 headgroups; loss-of-function mutations disable the PIP\u2083\u2192PIP\u2082 brake, leaving PI3K\u03b2/AKT constitutively active.",
    "rcsbUrl": "https://www.rcsb.org/structure/1D5R"
  },
  "parp1_olaparib": {
    "key": "parp1_olaparib",
    "pdbId": "7KK4",
    "file": "structures/parp1_olaparib.pdb",
    "title": "PARP1 Catalytic Domain Bound to Olaparib (Synthetic Lethality)",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 1.96,
    "driverId": "brca1_2",
    "chains": [
      {
        "id": "A",
        "label": "PARP1 Catalytic + HD Domain",
        "color": "#1D4ED8"
      }
    ],
    "ligand": {
      "resn": "09L",
      "chain": "A",
      "label": "Olaparib (PARP Inhibitor)",
      "color": "#0F766E"
    },
    "cofactor": null,
    "mutationSites": [
      {
        "chain": "A",
        "resi": 863,
        "label": "Gly863 (Nicotinamide H-Bond)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 907,
        "label": "Tyr907 (\u03c0-Stacking Wall)",
        "color": "#DC2626"
      },
      {
        "chain": "A",
        "resi": 988,
        "label": "Glu988 (Catalytic Triad)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      710,
      766,
      769,
      862,
      863,
      878,
      880,
      889,
      894,
      895,
      896,
      897,
      904,
      907
    ],
    "visualTakeaway": "Instead of fixing broken BRCA1/2 directly, olaparib plugs PARP1's deep NAD\u207a catalytic cleft (Gly863/Tyr907) and traps PARP1 on single-strand DNA breaks, causing lethal replication-fork collapse in HR-deficient tumors.",
    "rcsbUrl": "https://www.rcsb.org/structure/7KK4"
  },
  "brca1_brct": {
    "key": "brca1_brct",
    "pdbId": "1T29",
    "file": "structures/brca1_brct.pdb",
    "title": "BRCA1 Tandem BRCT Domains Bound to Phospho-BACH1 Peptide",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 2.3,
    "driverId": "brca1_2",
    "chains": [
      {
        "id": "A",
        "label": "BRCA1 Tandem BRCT",
        "color": "#1D4ED8"
      },
      {
        "id": "B",
        "label": "Phospho-BACH1 Repair Peptide",
        "color": "#64748B"
      }
    ],
    "ligand": null,
    "cofactor": null,
    "mutationSites": [
      {
        "chain": "A",
        "resi": 1655,
        "label": "Ser1655 (pSer Binding Pocket)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 1699,
        "label": "Arg1699 (R1699W Pathogenic)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 1775,
        "label": "Met1775 (M1775R Hydrophobic Gate)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      1654,
      1655,
      1656,
      1658,
      1690,
      1696,
      1698,
      1699,
      1702,
      1741,
      1774,
      1811,
      1813,
      1836
    ],
    "visualTakeaway": "BRCA1's tandem BRCT repeats form a phosphoserine-recognition clamp (Ser1655/Arg1699/Met1775) that recruits homologous-recombination complexes; pathogenic missense or truncating mutations destroy this scaffolding hub.",
    "rcsbUrl": "https://www.rcsb.org/structure/1T29"
  },
  "fgfr3_kinase": {
    "key": "fgfr3_kinase",
    "pdbId": "8UDT",
    "file": "structures/fgfr3_kinase.pdb",
    "title": "Human FGFR3 Kinase Domain + Clinical Pan-FGFR Inhibitor KIN-3248",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 2.83,
    "driverId": "fgfr3",
    "chains": [
      {
        "id": "A",
        "label": "FGFR3 Kinase Domain",
        "color": "#1D4ED8"
      }
    ],
    "ligand": {
      "resn": "WGF",
      "chain": "A",
      "label": "KIN-3248 (Pan-FGFR Inhibitor)",
      "color": "#0F766E"
    },
    "cofactor": null,
    "mutationSites": [
      {
        "chain": "A",
        "resi": 555,
        "label": "Val555 (V555M Gatekeeper Resistance)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 650,
        "label": "Lys650 (K650E Activating Hotspot)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      478,
      482,
      486,
      506,
      508,
      525,
      529,
      553,
      555,
      556,
      558,
      624,
      634,
      635
    ],
    "visualTakeaway": "FGFR3 possesses a deep, highly druggable ATP cleft, but high sequence conservation with FGFR1 causes on-target hyperphosphatemia and bulky V555M gatekeeper mutations sterically block 1st-gen pan-FGFR TKIs.",
    "rcsbUrl": "https://www.rcsb.org/structure/8UDT"
  },
  "her2_trastuzumab": {
    "key": "her2_trastuzumab",
    "pdbId": "1N8Z",
    "file": "structures/her2_trastuzumab.pdb",
    "title": "HER2 Extracellular Domain IV + Trastuzumab (Herceptin) Fv",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 2.52,
    "driverId": "erbb2",
    "chains": [
      {
        "id": "C",
        "label": "HER2 ECD (Domain IV)",
        "color": "#1D4ED8"
      },
      {
        "id": "A",
        "label": "Trastuzumab VL (Light)",
        "color": "#64748B"
      },
      {
        "id": "B",
        "label": "Trastuzumab VH (Heavy)",
        "color": "#7C3AED"
      }
    ],
    "ligand": null,
    "cofactor": null,
    "mutationSites": [
      {
        "chain": "C",
        "resi": 557,
        "label": "Pro557 (Domain IV Epitope Loop 1)",
        "color": "#B91C1C"
      },
      {
        "chain": "C",
        "resi": 570,
        "label": "Asp570 (Domain IV Epitope Loop 2)",
        "color": "#DC2626"
      },
      {
        "chain": "C",
        "resi": 593,
        "label": "Lys593 (Domain IV Epitope Loop 3)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      558,
      570,
      571,
      572,
      579,
      591,
      593
    ],
    "visualTakeaway": "Trastuzumab grips three protruding juxtamembrane loops on HER2 Domain IV \u2014 acting as an extracellular zip-code that blocks receptor shedding, triggers ADCC, and ferries ADC payloads like T-DXd.",
    "rcsbUrl": "https://www.rcsb.org/structure/1N8Z"
  },
  "alk_lorlatinib": {
    "key": "alk_lorlatinib",
    "pdbId": "5A9U",
    "file": "structures/alk_lorlatinib.pdb",
    "title": "ALK C1156Y Resistant Mutant Kinase + Macrocyclic Lorlatinib",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 1.6,
    "driverId": "alk_ros1_ret",
    "chains": [
      {
        "id": "A",
        "label": "ALK C1156Y Kinase Domain",
        "color": "#1D4ED8"
      }
    ],
    "ligand": {
      "resn": "5P8",
      "chain": "A",
      "label": "Lorlatinib (PF-06463922)",
      "color": "#0F766E"
    },
    "cofactor": null,
    "mutationSites": [
      {
        "chain": "A",
        "resi": 1156,
        "label": "Tyr1156 (C1156Y Allosteric Resistance)",
        "color": "#DC2626"
      },
      {
        "chain": "A",
        "resi": 1196,
        "label": "Leu1196 (L1196M Gatekeeper)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 1202,
        "label": "Gly1202 (G1202R Solvent-Front)",
        "color": "#B91C1C"
      }
    ],
    "pocketResidues": [
      1122,
      1123,
      1130,
      1148,
      1196,
      1197,
      1198,
      1199,
      1202,
      1253,
      1254,
      1256,
      1269,
      1270
    ],
    "visualTakeaway": "Rigid macrocyclization shrinks lorlatinib's steric footprint so it tucks cleanly inside the ATP pocket, bypassing both the L1196M gatekeeper and G1202R solvent-front mutations while crossing the blood-brain barrier.",
    "rcsbUrl": "https://www.rcsb.org/structure/5A9U"
  },
  "smad4_trimer": {
    "key": "smad4_trimer",
    "pdbId": "1U7F",
    "file": "structures/smad4_trimer.pdb",
    "title": "SMAD4:SMAD3 Phosphorylated MH2 Signaling Heterotrimer",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 2.6,
    "driverId": "smad4",
    "chains": [
      {
        "id": "B",
        "label": "SMAD4 MH2 Domain",
        "color": "#1D4ED8"
      },
      {
        "id": "A",
        "label": "Phospho-SMAD3 (Subunit 1)",
        "color": "#64748B"
      },
      {
        "id": "C",
        "label": "Phospho-SMAD3 (Subunit 2)",
        "color": "#7C3AED"
      }
    ],
    "ligand": null,
    "cofactor": null,
    "mutationSites": [
      {
        "chain": "B",
        "resi": 351,
        "label": "Asp351 (D351H Trimer Interface)",
        "color": "#B91C1C"
      },
      {
        "chain": "B",
        "resi": 361,
        "label": "Arg361 (R361H/C Hotspot)",
        "color": "#B91C1C"
      },
      {
        "chain": "B",
        "resi": 496,
        "label": "Arg496 (pSer-Tail Pocket)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      337,
      353,
      354,
      378,
      405,
      428,
      496,
      507,
      508,
      513,
      515,
      519,
      533,
      537
    ],
    "visualTakeaway": "SMAD4 assembles an obligate heterotrimer with two phosphorylated SMAD3 subunits via electrostatic MH2 interfaces (Asp351/Arg361); homozygous deletion or R361H collapses TGF-\u03b2 growth-arrest signaling.",
    "rcsbUrl": "https://www.rcsb.org/structure/1U7F"
  },
  "prmt5_mta_inhibitor": {
    "key": "prmt5_mta_inhibitor",
    "pdbId": "7S1S",
    "file": "structures/prmt5_mta_inhibitor.pdb",
    "title": "PRMT5:MEP50 + MTA + MTA-Cooperative Inhibitor MRTX1719",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 2.62,
    "driverId": "cdkn2a_mtap",
    "chains": [
      {
        "id": "A",
        "label": "PRMT5 Catalytic Subunit",
        "color": "#1D4ED8"
      },
      {
        "id": "B",
        "label": "MEP50 Co-Factor Subunit",
        "color": "#64748B"
      }
    ],
    "ligand": {
      "resn": "85K",
      "chain": "A",
      "label": "MRTX1719 (MTA-Cooperative)",
      "color": "#0F766E"
    },
    "cofactor": {
      "resn": "MTA",
      "chain": "A",
      "label": "MTA (Accumulated in MTAP-del)",
      "color": "#B45309"
    },
    "mutationSites": [
      {
        "chain": "A",
        "resi": 324,
        "label": "Tyr324 (Substrate Channel)",
        "color": "#DC2626"
      },
      {
        "chain": "A",
        "resi": 435,
        "label": "Glu435 (Catalytic Double-E Loop)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 444,
        "label": "Glu444 (Catalytic Double-E Loop)",
        "color": "#B91C1C"
      }
    ],
    "pocketResidues": [
      300,
      304,
      309,
      312,
      327,
      333,
      435,
      436,
      437,
      444,
      503,
      578,
      579,
      580
    ],
    "visualTakeaway": "In CDKN2A/MTAP co-deleted tumors, trapped MTA fills the SAM cofactor site and creates a composite binding floor that selectively recruits MRTX1719 \u2014 sparing MTAP-intact normal bone marrow.",
    "rcsbUrl": "https://www.rcsb.org/structure/7S1S"
  },
  "stk11_complex": {
    "key": "stk11_complex",
    "pdbId": "2WTK",
    "file": "structures/stk11_complex.pdb",
    "title": "LKB1 (STK11) + STRAD\u03b1 + MO25\u03b1 Tumor-Suppressor Heterotrimer",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 2.65,
    "driverId": "stk11",
    "chains": [
      {
        "id": "C",
        "label": "LKB1 / STK11 Kinase",
        "color": "#1D4ED8"
      },
      {
        "id": "B",
        "label": "STRAD\u03b1 Pseudokinase",
        "color": "#64748B"
      },
      {
        "id": "A",
        "label": "MO25\u03b1 Allosteric Scaffold",
        "color": "#7C3AED"
      }
    ],
    "ligand": null,
    "cofactor": {
      "resn": "ANP",
      "chain": "C",
      "label": "AMP-PNP (ATP Analog)",
      "color": "#B45309"
    },
    "mutationSites": [
      {
        "chain": "C",
        "resi": 176,
        "label": "Asp176 (Catalytic HRD Loop)",
        "color": "#B91C1C"
      },
      {
        "chain": "C",
        "resi": 194,
        "label": "Ala194 (DFG D194A Dead Site)",
        "color": "#B91C1C"
      },
      {
        "chain": "C",
        "resi": 307,
        "label": "Ser307 (C-Tail Regulatory)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      56,
      58,
      59,
      60,
      61,
      63,
      76,
      78,
      111,
      129,
      130,
      132,
      138,
      183
    ],
    "visualTakeaway": "LKB1 (STK11) is allosterically activated only when clasped by pseudokinase STRAD\u03b1 and scaffold MO25\u03b1; truncating STK11 loss extinguishes AMPK metabolic restraint and drives immune-cold NSCLC.",
    "rcsbUrl": "https://www.rcsb.org/structure/2WTK"
  },
  "keap1_nrf2": {
    "key": "keap1_nrf2",
    "pdbId": "2FLU",
    "file": "structures/keap1_nrf2.pdb",
    "title": "KEAP1 Kelch \u03b2-Propeller Bound to NRF2 (NFE2L2) ETGE Degron",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 1.5,
    "driverId": "keap1_nfe2l2",
    "chains": [
      {
        "id": "X",
        "label": "KEAP1 6-Blade Kelch \u03b2-Propeller",
        "color": "#1D4ED8"
      },
      {
        "id": "P",
        "label": "NRF2 Neh2 ETGE Degron Peptide",
        "color": "#64748B"
      }
    ],
    "ligand": null,
    "cofactor": null,
    "mutationSites": [
      {
        "chain": "X",
        "resi": 380,
        "label": "Arg380 (KEAP1 Basic Triad)",
        "color": "#B91C1C"
      },
      {
        "chain": "X",
        "resi": 415,
        "label": "Arg415 (KEAP1 Hotspot)",
        "color": "#B91C1C"
      },
      {
        "chain": "X",
        "resi": 483,
        "label": "Arg483 (KEAP1 Basic Triad)",
        "color": "#B91C1C"
      },
      {
        "chain": "P",
        "resi": 79,
        "label": "Glu79 (NRF2 ETGE Degron Hotspot)",
        "color": "#DC2626"
      },
      {
        "chain": "P",
        "resi": 82,
        "label": "Glu82 (NRF2 ETGE Degron Hotspot)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      334,
      363,
      380,
      382,
      387,
      415,
      483,
      508,
      525,
      530,
      555,
      572,
      577,
      602
    ],
    "visualTakeaway": "KEAP1's positively charged Kelch propeller mouth (Arg380/Arg415/Arg483) clamps onto the acidic ETGE hairpin of NRF2 (Glu79/Glu82); mutations on either face liberate NRF2 to hyper-activate antioxidant drug resistance.",
    "rcsbUrl": "https://www.rcsb.org/structure/2FLU"
  },
  "esr1_serd": {
    "key": "esr1_serd",
    "pdbId": "7TE7",
    "file": "structures/esr1_serd.pdb",
    "title": "Estrogen Receptor \u03b1 (ESR1) LBD + FDA-Approved Oral SERD Elacestrant",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 1.85,
    "driverId": "esr1",
    "chains": [
      {
        "id": "A",
        "label": "ER\u03b1 Ligand-Binding Domain",
        "color": "#1D4ED8"
      }
    ],
    "ligand": {
      "resn": "I0V",
      "chain": "A",
      "label": "Elacestrant (RAD1901 Oral SERD)",
      "color": "#0F766E"
    },
    "cofactor": null,
    "mutationSites": [
      {
        "chain": "A",
        "resi": 537,
        "label": "Tyr537 (Y537S Helix-12 Lock)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 538,
        "label": "Asp538 (D538G Helix-12 Hotspot)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 353,
        "label": "Glu353 (Steroid Pocket Anchor)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      347,
      350,
      351,
      353,
      354,
      383,
      394,
      421,
      424,
      425,
      521,
      524,
      525,
      533
    ],
    "visualTakeaway": "Elacestrant buries its core deep in the hydrophobic steroid pocket while extending a basic side-chain toward Helix 12 (Tyr537/Asp538), destabilizing the constitutively active Y537S/D538G conformation and triggering degradation.",
    "rcsbUrl": "https://www.rcsb.org/structure/7TE7"
  },
  "ar_lbd": {
    "key": "ar_lbd",
    "pdbId": "2AM9",
    "file": "structures/ar_lbd.pdb",
    "title": "Human Androgen Receptor (AR) LBD Bound to Testosterone",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 1.64,
    "driverId": "ar",
    "chains": [
      {
        "id": "A",
        "label": "Androgen Receptor LBD",
        "color": "#1D4ED8"
      }
    ],
    "ligand": {
      "resn": "TES",
      "chain": "A",
      "label": "Testosterone (Endogenous Agonist)",
      "color": "#0F766E"
    },
    "cofactor": null,
    "mutationSites": [
      {
        "chain": "A",
        "resi": 877,
        "label": "Thr877 (Canonical T878A Promiscuity)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 874,
        "label": "His874 (Canonical H875Y Hotspot)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 741,
        "label": "Trp741 (Canonical W742C Resistance)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      701,
      704,
      705,
      741,
      742,
      745,
      749,
      752,
      764,
      780,
      873,
      876,
      877,
      895
    ],
    "visualTakeaway": "Androgens nestle inside a completely enclosed 12-helix nuclear-receptor cavity; single LBD point mutations (T878A/H875Y, PDB 877/874) widen the pocket to convert antiandrogens into agonists, while AR-V7 splices off the entire LBD.",
    "rcsbUrl": "https://www.rcsb.org/structure/2AM9"
  },
  "bcr_abl_imatinib": {
    "key": "bcr_abl_imatinib",
    "pdbId": "2HYY",
    "file": "structures/bcr_abl_imatinib.pdb",
    "title": "Human ABL1 Kinase Domain (DFG-Out) + Imatinib (Gleevec)",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 2.4,
    "driverId": "bcr_abl",
    "chains": [
      {
        "id": "A",
        "label": "Human ABL1 Kinase Domain",
        "color": "#1D4ED8"
      }
    ],
    "ligand": {
      "resn": "STI",
      "chain": "A",
      "label": "Imatinib (STI-571)",
      "color": "#0F766E"
    },
    "cofactor": null,
    "mutationSites": [
      {
        "chain": "A",
        "resi": 315,
        "label": "Thr315 (T315I Gatekeeper)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 255,
        "label": "Glu255 (E255K P-Loop)",
        "color": "#DC2626"
      },
      {
        "chain": "A",
        "resi": 381,
        "label": "Asp381 (DFG-Out Motif)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      256,
      269,
      271,
      286,
      290,
      299,
      315,
      317,
      318,
      360,
      361,
      380,
      381,
      382
    ],
    "visualTakeaway": "Imatinib pioneered targeted oncology by wedging deep into the inactive DFG-out channel behind Thr315; the T315I gatekeeper mutation removes a crucial H-bond and erects a steric wall that demands ponatinib or allosteric asciminib.",
    "rcsbUrl": "https://www.rcsb.org/structure/2HYY"
  },
  "tead_yap": {
    "key": "tead_yap",
    "pdbId": "6GE3",
    "file": "structures/tead_yap.pdb",
    "title": "TEAD4 Transcription Factor + YAP1 Interface + Central Lipid Pocket",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 1.85,
    "driverId": "nf2_yap_tead",
    "chains": [
      {
        "id": "A",
        "label": "TEAD4 YAP-Binding Domain",
        "color": "#1D4ED8"
      },
      {
        "id": "L",
        "label": "YAP1 Co-Activator Peptide",
        "color": "#64748B"
      }
    ],
    "ligand": {
      "resn": "MYR",
      "chain": "A",
      "label": "Palmitate-Pocket Lipid (Druggable Core)",
      "color": "#0F766E"
    },
    "cofactor": null,
    "mutationSites": [
      {
        "chain": "A",
        "resi": 367,
        "label": "Cys367 (Auto-Palmitoylation Cysteine)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 429,
        "label": "Tyr429 (YAP \u03a9-Loop Anchor)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      229,
      231,
      247,
      248,
      316,
      332,
      344,
      366,
      367,
      370,
      374,
      377,
      390,
      395
    ],
    "visualTakeaway": "YAP wraps around TEAD's outer surface via a broad, undruggable PPI, yet TEAD conceals a deep hydrophobic central palmitoylation cavity (Cys367) that allosteric TEAD inhibitors now exploit to collapse YAP-driven transcription.",
    "rcsbUrl": "https://www.rcsb.org/structure/6GE3"
  },
  "kit_imatinib": {
    "key": "kit_imatinib",
    "pdbId": "1T46",
    "file": "structures/kit_imatinib.pdb",
    "title": "Human c-KIT Kinase Domain (Autoinhibited DFG-Out) + Imatinib",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 1.6,
    "driverId": "kit_pdgfra",
    "chains": [
      {
        "id": "A",
        "label": "c-KIT Kinase Domain",
        "color": "#1D4ED8"
      }
    ],
    "ligand": {
      "resn": "STI",
      "chain": "A",
      "label": "Imatinib (STI-571)",
      "color": "#0F766E"
    },
    "cofactor": null,
    "mutationSites": [
      {
        "chain": "A",
        "resi": 670,
        "label": "Thr670 (T670I Gatekeeper Resistance)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 816,
        "label": "Asp816 (D816V Activation Loop \u2014 Type-II Escape)",
        "color": "#B91C1C"
      }
    ],
    "pocketResidues": [
      621,
      623,
      640,
      644,
      668,
      670,
      672,
      673,
      789,
      790,
      799,
      809,
      810,
      811
    ],
    "visualTakeaway": "Imatinib traps KIT in its inactive DFG-out state, achieving durable GIST remissions; however, activation-loop D816V mutations lock KIT in the active DFG-in state, locking imatinib out and requiring switch-control ripretinib or avapritinib.",
    "rcsbUrl": "https://www.rcsb.org/structure/1T46"
  },
  "idh1_ivosidenib": {
    "key": "idh1_ivosidenib",
    "pdbId": "8T7O",
    "file": "structures/idh1_ivosidenib.pdb",
    "title": "IDH1 R132H Neo-Enzyme Homodimer + Allosteric Ivosidenib (AG-120)",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 2.05,
    "driverId": "idh1_2",
    "chains": [
      {
        "id": "A",
        "label": "IDH1 R132H (Subunit A)",
        "color": "#1D4ED8"
      },
      {
        "id": "B",
        "label": "IDH1 R132H (Subunit B)",
        "color": "#64748B"
      }
    ],
    "ligand": {
      "resn": "IV3",
      "chain": "A",
      "label": "Ivosidenib (AG-120)",
      "color": "#0F766E"
    },
    "cofactor": {
      "resn": "NAP",
      "chain": "A",
      "label": "NADP\u207a Cofactor",
      "color": "#B45309"
    },
    "mutationSites": [
      {
        "chain": "A",
        "resi": 132,
        "label": "His132 (R132H 2-HG Neo-Enzyme)",
        "color": "#B91C1C"
      },
      {
        "chain": "B",
        "resi": 132,
        "label": "His132 (Partner R132H)",
        "color": "#DC2626"
      },
      {
        "chain": "A",
        "resi": 279,
        "label": "Asp279 (Allosteric Dimer Pocket)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      120,
      255,
      258,
      259,
      267,
      276,
      277,
      280,
      281
    ],
    "visualTakeaway": "Ivosidenib wedges into an allosteric pocket at the IDH1 R132H dimer interface (near Asp279), freezing the mutant neo-enzyme in an open inactive state that halts oncometabolite D-2-hydroxyglutarate production while sparing WT IDH1.",
    "rcsbUrl": "https://www.rcsb.org/structure/8T7O"
  },
  "ntrk1_larotrectinib": {
    "key": "ntrk1_larotrectinib",
    "pdbId": "5KVT",
    "file": "structures/ntrk1_larotrectinib.pdb",
    "title": "TRKA (NTRK1) Kinase Domain + Pan-TRK Inhibitor Entrectinib",
    "method": "X-RAY DIFFRACTION",
    "resolutionA": 2.45,
    "driverId": "ntrk",
    "chains": [
      {
        "id": "A",
        "label": "TRKA (NTRK1) Kinase Domain",
        "color": "#1D4ED8"
      }
    ],
    "ligand": {
      "resn": "YMX",
      "chain": "A",
      "label": "Entrectinib (Pan-TRK TKI)",
      "color": "#0F766E"
    },
    "cofactor": null,
    "mutationSites": [
      {
        "chain": "A",
        "resi": 595,
        "label": "Gly595 (G595R Solvent-Front Clash)",
        "color": "#B91C1C"
      },
      {
        "chain": "A",
        "resi": 589,
        "label": "Phe589 (F589L Gatekeeper)",
        "color": "#DC2626"
      },
      {
        "chain": "A",
        "resi": 667,
        "label": "Gly667 (G667C xDFG Resistance)",
        "color": "#DC2626"
      }
    ],
    "pocketResidues": [
      516,
      518,
      524,
      542,
      590,
      592,
      593,
      595,
      596,
      599,
      654,
      655,
      657,
      667
    ],
    "visualTakeaway": "First-generation TRK inhibitors (larotrectinib, entrectinib) fit tightly against the solvent-front glycine (Gly595); substituting bulky arginine (G595R) sterically ejects 1st-gen TKIs, necessitating compact macrocyclic repotrectinib.",
    "rcsbUrl": "https://www.rcsb.org/structure/5KVT"
  }
};
