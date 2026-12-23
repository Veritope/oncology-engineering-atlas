// Oncology Engineering Atlas — Scrollytelling Reading Levels (ELI5 & High School)
// Drivers 13–25: erbb2, alk_ros1_ret, smad4, cdkn2a_mtap, stk11, keap1_nfe2l2,
//                esr1, ar, bcr_abl, nf2_yap_tead, kit_pdgfra, idh1_2, ntrk
// Disjoint owner: narratives-drivers-b
// Strictly faithful to verified biology, PDB structures, clinical trials, and side effects
// in js/data/drivers_9_to_17.js, js/data/drivers_18_to_25.js, and js/data/structures.js.

export const DRIVER_LEVELS_13_TO_25 = {
  // =========================================================================
  // 13. ERBB2 (HER2)
  // =========================================================================
  erbb2: {
    narrativeBridgeIn:
      'In Driver #12 (FGFR3), we saw how precision chemistry untangled closely related kinase cousins inside bladder tumors. Now we climb onto the outer membrane to meet ERBB2 (HER2)—one of four ERBB surface receptors among dozens on a human cell, which became oncology’s 25-year showcase for antibodies, brain-crossing pills, and guided-missile drug delivery.',
    narrativeBridgeOut:
      'HER2 proved that an amplified surface receptor can be attacked from outside with antibodies and guided missiles—but what happens when a broken chromosome snaps a receptor in half and welds its kinase motor permanently ON deep inside the cell? Meet Driver #14: the ALK, ROS1, and RET fusion kinases.',
    eli5: {
      hook: 'Among dozens of surface growth receptors on a human cell, HER2 is the one ERBB family member stuck permanently open to pair with its siblings—turning amplified tumors into nonstop growth factories while giving scientists a bright surface bullseye for antibodies and guided-missile medicines.',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            'A human cell runs roughly **10,000 different proteins** across parallel growth circuits (`MAPK`, `PI3K/AKT`, `WNT`, and hormone pathways), with **~58 surface receptor tyrosine kinases (RTKs)** listening for outside cues. **HER2** (encoded by the `ERBB2` gene) is **1 of 4 siblings in the `ERBB` receptor family** (`HER1/EGFR`, `HER2`, `HER3`, and `HER4`). While most surface receptors stay folded closed until a specific outside messenger opens them, HER2 has **no direct outside chemical signal of its own**—its grabbing arm stays **permanently unfolded** so it acts as the preferred pairing partner for its `ERBB` siblings, helping tissues repair themselves and keeping adult heart muscle cells resilient under stress.',
            'Problems explode when a cancer cell photocopies the `ERBB2` gene over and over until its membrane is packed with **up to 2 million HER2 receptors**—50 to 100 times more than normal. That surface traffic jam drives roughly **15–20% of breast cancers** and **15–20% of stomach cancers**, plus aggressive uterine and bladder tumors. Meanwhile, in a smaller slice of lung cancers (**2–4%**), HER2 isn’t overcrowded—instead, a tiny internal jam locks its kinase motor permanently ON.'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'In a healthy cell, a few well-spaced HER2 receptors wait patiently on the outer membrane. When a sibling receptor like **HER3** catches a growth signal, HER2 pairs up with it, flips on internal survival switches, and then slowly cycles away once the repair job finishes.',
            'In HER2-amplified cancer, the membrane is so crowded that HER2 receptors bump into each other and into HER3 nonstop with **zero outside signal required**. Inside the cell, two huge growth highways—`PI3K/AKT` (which tells the cell never to die) and `MAPK` (which tells it to divide fast)—stay floored day and night. Even worse, over half of all breast cancers carry just a light dusting of HER2 (**HER2-low**): not enough to drive growth on its own, which made early HER2-blocking antibodies bounce right off.'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Rotate the live 3D structure (`1N8Z`) on the right and look at how the antibody **trastuzumab (Herceptin)** clamps onto three sticking-out loops near the base of HER2’s outer tower. Because HER2 sticks straight out into the bloodstream like a tall receptor tower, giant antibody drugs can grab it easily from the outside—and a partner antibody (**pertuzumab**) clamps higher up on HER2’s hugging arm so it cannot pair with HER3.',
            'The catch is **location and size**. Giant antibodies are too huge to squeeze across the blood–brain barrier, leaving cancer cells hiding in the brain safe unless a tiny pill (**tucatinib**) slips inside to block HER2’s internal engine room. And if a tumor is a patchwork quilt—some cells covered in HER2 receptors and neighbors almost bare—ordinary antibodies leave the bare neighbors behind.'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'Follow the domino chain outward: HER2’s favorite partner **HER3** packs six docking slots for the `PI3K/AKT` survival engine, while normal heart cells quietly lean on a **HER2 + HER4** partnership to stay strong. That normal heart job explains why blocking HER2 can sometimes temporarily weaken heart pumping—doctors always check heart scans to keep patients safe.',
            'The biggest breakthrough came from flipping how scientists thought about HER2: instead of only turning HER2’s signal off, they used HER2 as a **mailbox**. By strapping toxic cargo to an antibody with a special unlockable strap—creating **Enhertu (`T-DXd`)**—the missile gets swallowed by a HER2-bearing cell, releases a grease-friendly warhead that **leaks right through the walls**, and wipes out hiding **HER2-low** neighbors too! The hidden catch? Scavenger guard cells in the lungs can accidentally swallow the stray missiles, causing dangerous lung inflammation (**ILD**) that doctors must catch early.'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'HER2 is a hall-of-fame 25-year engineering saga. First came **Herceptin** plus **Perjeta**, turning one of the deadliest breast cancers into an >85–90% cure rate in early disease and flagging tumor cells for immune attack. When cancer hid in the brain, chemists learned that early dual pills like **lapatinib** triggered harsh skin rash by hitting cousin `EGFR`—so they engineered HER2-selective **tucatinib (Tukysa)** to cross the blood–brain barrier cleanly.',
            'Next came guided-missile ADCs: clinicians first tried non-cleavable **Kadcyla (`T-DM1`)**, which locked its warhead inside one cell and stumbled in patchy stomach tumors; learning from that single-cell bottleneck, teams engineered **Enhertu (`T-DXd`)** with a wall-crossing bystander warhead that revolutionized **HER2-low** and **HER2-ultralow** breast cancer, stomach cancer, and HER2-mutant lung cancer. Today, tumors fight back by dropping their HER2 receptors or evolving pumps that spit out Enhertu’s single warhead—prompting engineers to build **next-generation dual-payload ADCs** (like `KH815`) that pack two completely different warheads onto one antibody so cancer cells cannot dodge both.'
          ]
        }
      ]
    },
    hs: {
      hook: 'HER2 is 1 of 4 ERBB receptor tyrosine kinases—an orphan dimerization partner whose permanently extended arm powers relentless PI3K/MAPK growth and anchored oncology’s 25-year evolution from naked antibodies to CNS pills and bystander ADCs.',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            'A human cell coordinates roughly **~10,000 proteins** across parallel signaling circuits (`MAPK`, `PI3K/AKT`, `WNT`, and hormone-receptor pathways) fed by **~58 surface receptor tyrosine kinases (RTKs)**. Within the four-member **`ERBB` RTK family (`HER1/EGFR`, `HER2`, `HER3`, `HER4`)**, **HER2** (encoded by `ERBB2`) is the unique **orphan receptor**: it binds no direct soluble growth factor because its extracellular Domain II dimerization arm stays permanently extended in a ready-to-pair conformation. In healthy tissue, HER2 acts as the preferred dimerization partner and signaling amplifier for ligand-bound sibling receptors—including a vital neuregulin-1 (`NRG1`)–`HER2:HER4` survival axis that protects adult cardiac muscle cells under stress.',
            'Cancer hijacks this **signaling partner** in two distinct ways. Most famously, amplification of chromosome `17q12` packs up to **2 million HER2 receptors** onto the membrane—50 to 100× normal density—in **~15–20% of breast cancers**, **~15–20% of gastric/GEJ cancers**, **~15% of uterine serous carcinomas**, **~12% of urothelial cancers**, and **~3–5% of RAS-wildtype colorectal cancers**. Separately, **~2–4% of non-smoker lung adenocarcinomas** harbor intracellular kinase **exon 20 insertions (`YVMA`)**, while bladder and endocrine-resistant breast cancers acquire point mutations such as `S310F` and `L755S`.'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'In normal epithelium, sparsely distributed HER2 waits at the plasma membrane until an external ligand opens `EGFR`, `HER3`, or `HER4`. HER2 then forms an asymmetric kinase dimer, trans-phosphorylating C-terminal tyrosines—especially **six p85-PI3K docking sites on kinase-impaired HER3**—to launch balanced `PI3K/AKT` survival and `RAS/MAPK` proliferation signals before chaperoned recycling resets the surface.',
            'When `ERBB2` is amplified (or locked active by exon 20 `A775_G776insYVMA`), membrane crowding forces spontaneous ligand-independent homodimers and super-potent `HER2:HER3` heterodimers that drive unstoppable growth and frequent **brain metastasis** (affecting up to **30–50%** of metastatic HER2+ breast cancer patients). Crucially, another **~55% of breast cancers** are **HER2-low or HER2-ultralow** (`IHC 1+` or `2+/ISH−`): their modest HER2 expression does not drive tumor growth—making classic signaling antibodies ineffective—yet still provides surface anchors for modern bystander antibody–drug conjugates.'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Inspect the crystal structure (`1N8Z`) on the right: **trastuzumab** grips three protruding juxtamembrane loops (`Pro557`, `Asp570`, `Lys593`) on **HER2 Domain IV**, blocking receptor shedding (`p95HER2`) and flagging tumor cells for natural killer (NK) cell attack, while **pertuzumab** clamps Domain II’s extended arm to block `HER2:HER3` dimerization. Because HER2 towers 13 nm above the cell surface, extracellular antibodies easily latch on.',
            'Yet two physical barriers complicate HER2 drugging. Inside the cell, HER2’s ATP kinase pocket closely mirrors `EGFR`, so early dual TKIs (`lapatinib`) triggered dose-limiting EGFR rash and diarrhea until **tucatinib** engineered **>500× selectivity for HER2 over EGFR** alongside clean blood–brain barrier penetration. Outside the cell, giant `150 kDa` antibodies poorly cross the BBB and struggle against spatially patchy HER2 expression—forcing chemists to redesign ADC linkers and payloads.'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'First-degree `HER2:HER3` activation feeds `PI3Kα/AKT` survival (explaining why co-occurring `PIK3CA` mutations or `PTEN` loss blunt trastuzumab) and `GRB2/SHC → MAPK` proliferation, while physiological `NRG1–HER2/HER4` blockade in cardiomyocytes causes reversible **left-ventricular ejection fraction (LVEF) heart dysfunction** (~2–4%, worsened by anthracyclines).',
            'Second- and third-degree engineering reframed HER2 from a signaling target into a **universal surface delivery zip-code**. Unlike first-generation **T-DM1**, whose non-cleavable linker trapped a charged `DM1` warhead inside a single cell, **trastuzumab deruxtecan (`T-DXd` / Enhertu)** packs **8 molecules** of a protease-cleavable, membrane-permeable topoisomerase I (`TOP1`) inhibitor (`DXd`) per antibody. Once cleaved inside lysosomes, lipophilic `DXd` diffuses across membranes to kill adjacent `HER2-low` cells (**bystander effect**)—though off-target `FcγR` uptake by lung alveolar macrophages triggers **interstitial lung disease (ILD)** in **~10–15%** of patients (**~1–2% fatal**), demanding vigilant chest CT monitoring and immediate steroids.'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'Every major modality leap in solid-tumor oncology debuted on HER2. Dual antibodies **trastuzumab + pertuzumab** extended metastatic median overall survival to **57.1 months** (`CLEOPATRA`) and cure >85–90% of early HER2+ breast cancer. When brain metastases emerged, **tucatinib + trastuzumab + capecitabine** (`HER2CLIMB`) improved OS (`21.9 vs 17.4 months`) and doubled intracranial PFS with manageable diarrhea and liver enzyme monitoring.',
            'Clinicians first learned from non-cleavable **T-DM1** that patchy HER2 tumors escape single-cell payloads; engineers answered with bystander-active **Enhertu (`T-DXd`)**—crushing `T-DM1` (`DESTINY-Breast03`, PFS `HR 0.28`), conquering **HER2-low** (`DESTINY-Breast04`, mOS `23.4 vs 16.8 mo`) and **HER2-ultralow** breast cancer (`DESTINY-Breast06`), hitting **~49% ORR** in `HER2`-mutant NSCLC (`DESTINY-Lung02`), and earning tumor-agnostic `IHC 3+` approval. As tumors now adapt via spatial HER2 loss, `p95HER2` shedding, adaptive `PD-L1` / `CD47` upregulation, and **pan-TOP1i payload resistance** (`SLFN11` loss, `TOP1` mutations, `ABCG2` efflux), teams are building **next-generation dual-payload ADCs** (`KH815`, combining `TOP1` and `RNA Pol II` warheads) and Fc-tuned designs to outrun cross-resistance and ILD.'
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 14. ALK / ROS1 / RET
  // =========================================================================
  alk_ros1_ret: {
    narrativeBridgeIn:
      'HER2 showed how an overexpressed surface receptor can be hunted from outside the cell. Now we step inside the cytoplasm to see what happens when a broken chromosome welds one of three normally quiet receptor kinases onto an always-on partner—launching one of precision oncology’s fastest multi-generation pill arms races.',
    narrativeBridgeOut:
      'ALK, ROS1, and RET prove how dramatically targeted pills can shrink tumors addicted to a single fused kinase engine. Next, Driver #15 (SMAD4) flips the script completely: what happens when deleting a key TGF-β signaling partner turns a normal growth-restraint signal into a rock-hard collagen wall around pancreatic cancer?',
    eli5: {
      hook: 'A broken chromosome accidentally glues one of three normally sleeping surface receptors onto an always-on power cord—making the tumor intensely dependent on that fused motor while generations of smarter pills chase it all the way into the brain.',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            'Human cells carry roughly **~58 different surface receptor tyrosine kinases (RTKs)** that feed parallel growth networks like `EGFR`, `MET`, `MAPK`, and `PI3K/AKT`. **`ALK`**, **`ROS1`**, and **`RET`** are **3 distinct RTKs** from that broader superfamily whose normal roles are tightly restricted to developing neural, endocrine, renal, and lung-bud tissues—while healthy adult lung cells keep them quiet and rely on those other parallel RTK circuits instead. They become cancer drivers when a DNA accident snaps a chromosome and stitches one of their kinase motors onto an unrelated housekeeping gene to form a permanently active **fusion protein** (`EML4–ALK`, `CD74–ROS1`, or `KIF5B–RET`).',
            'Together, these three fusions drive **~7–9% of lung adenocarcinomas**—strikingly often in **younger people who have never smoked**—as well as **10–20% of papillary thyroid cancers** and over half of rare **medullary thyroid cancers** (from `RET` point mutations) and **anaplastic large-cell lymphomas** (`NPM–ALK`). Because these tumors rarely have piles of smoking mutations, their survival depends heavily on that single glued-together engine.'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'In healthy development, full-length `ALK`, `ROS1`, and `RET` sit on the outer plasma membrane and only pair up briefly when a specific outside signal taps them, then politely turn back off.',
            'The chromosomal fusion chops off the outer safety sensor and replaces it with a sticky **coiled-coil zipper** from an everyday housekeeping protein. That zipper permanently snaps two engines together inside the cell so they spark nonstop, fueling fast growth and sending tumor cells to **hide inside the brain** in 30–50% of patients. When doctors block the engine with a pill, the tumor fights back by bolting a giant bulky bump—called a **solvent-front mutation** (`G1202R` in ALK, `G2032R` in ROS1, `G810R` in RET)—right across the doorway to knock the pill out.'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Look closely at the 3D crystal structure (`5A9U`) on the right: `ALK` has a deep, cozy fuel pocket that is very easy for small pills to plug. Early straight-shaped pills stuck slightly out of the doorway—so when the tumor bolted on the bulky **Gly1202 → Arg1202** bumper, those pills could no longer fit, and brain security pumps (`P-gp`) kicked first-generation pills right back out of the brain.',
            'Chemists solved both traps by bending the pill into a **tiny, rigid ring (a macrocycle)** called **lorlatinib** that slips right past the brain border and tucks cleanly behind the `G1202R` bumper. There was just one hitch: `ALK` and `ROS1` look almost like twins to a normal brain-maintenance receptor called **TRKB**, so brain-crossing drugs that accidentally bump `TRKB` can fog mood, speech, memory, and cholesterol. Learning from that side effect, chemists carved **next-generation `TRK`-sparing macrocycles** to dodge `TRKB` completely!'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'Once glued ON, these fusion engines fire three parallel survival cables (`MAPK`, `PI3K/AKT`, and `STAT3`) that tell the cell to divide and ignore self-destruct orders. Because the tumor is so addicted to this one wire, cutting it shrinks tumors dramatically—even deep inside the brain.',
            'Yet look at the 3rd-degree dominoes: `STAT3` hangs fake `PD-L1` "do not attack" signs on the tumor even though non-smoker fusion tumors have almost no mutant tags for T-cells to recognize—meaning **immunotherapy alone almost never works** here and can even irritate the liver if given right before targeted pills! And when third- and fourth-generation pills shut down every single mutation inside `ALK`, `ROS1`, or `RET`, some sneaky tumors try opening a parallel detour receptor called **MET**, which liquid biopsies catch so doctors can pair a second pill.'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'The fusion-kinase race is a textbook example of iterative engineering. Clinicians first tried **crizotinib** in 2011 (proving tumor shrinkage, but revealing poor brain entry and quirky light-trail vision effects); learning from those relapses, chemists designed brain-crossing **alectinib**, which tripled control time to nearly 3 years. When tumors escaped via `G1202R` bumps, researchers engineered compact macrocycle **lorlatinib**, shattering every lung-cancer record in the 5-year `CROWN` study—**60% of patients still had zero tumor growth after 5 full years**, and **92% stayed free of brain relapse**—though patients often need cholesterol pills and careful dose tuning for mood, speech, or weight changes.',
            'For `RET` fusions and thyroid tumors, researchers moved past toxic multi-target pills to engineer `RET`-selective **selpercatinib** and **pralsetinib** (64–84% response rates). And after learning that `lorlatinib`’s brain-side effects traced back to hitting cousin `TRKB`, chemists created **next-generation `TRK`-sparing macrocycles**: **zidesamtinib (`NVL-520`)** won FDA approval in July 2026 for `ROS1+` lung cancer (crushing `G2032R` without `TRK` dizziness!), while **neladalkib (`NVL-655`)** is tackling lorlatinib-resistant double `ALK` mutations with a far cleaner brain-safety profile.'
          ]
        }
      ]
    },
    hs: {
      hook: 'Chromosomal translocations weld 3 normally tissue-restricted receptor tyrosine kinases (ALK, ROS1, RET) into constitutively dimerized cytoplasmic engines—igniting an iterative TKI arms race conquering brain metastases, solvent-front mutants, and off-target TRKB neurotoxicity.',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            '**`ALK`**, **`ROS1`**, and **`RET`** are **3 distinct receptor tyrosine kinases (RTKs)** among the **~58 human surface RTKs**. Normally their expression is tightly restricted to developing neural crest, endocrine, renal, and lung-bud tissues, while healthy adult lung epithelium relies on parallel RTK and intracellular growth circuits (`EGFR`, `MET`, `MAPK`, `PI3K/AKT`). Chromosomal inversions or translocations hijack these quiet kinases by splicing their intact intracellular domains onto abundantly expressed partners carrying coiled-coil dimerization motifs (`EML4–ALK`, `CD74–ROS1`, `KIF5B–RET`).',
            'Together they drive **~7–9% of lung adenocarcinomas** (`ALK ~4–5%`, `ROS1 ~1–2%`, `RET ~1–2%`), strongly enriched in younger never-smokers. Beyond lung cancer, `RET` fusions drive **10–20% of papillary thyroid carcinomas**, activating `RET` point mutations (`M918T`, `C634R`) drive **>50% of sporadic** and **~98% of hereditary MEN2 medullary thyroid cancers**, `NPM–ALK` defines **~55% of systemic anaplastic large-cell lymphoma**, and `ALK` point mutations (`F1174L`, `R1275Q`) occur in **~8–10% of high-risk neuroblastoma**.'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'In normal physiology, extracellular ligands (`ALKAL1/2` for ALK; `GDNF` family + `GFRα` co-receptors for RET) briefly bridge two transmembrane monomers to trigger regulated `SHC/GRB2/PLCγ` signaling before rapid receptor internalization turns the signal off.',
            'Oncogenic fusion strips away extracellular control and forces permanent cytoplasmic oligomerization. Because never-smoker fusion tumors carry very few tobacco co-mutations, cells are profoundly **oncogene-addicted**—yet show fierce **CNS tropism** (**30–50% lifetime brain metastases**). Under selective pressure from early linear TKIs, tumors repeatedly evolve **solvent-front Gly→Arg mutations** (`ALK G1202R`, `ROS1 G2032R`, `RET G810R`) that sterically slap inhibitors out of the ATP pocket, and after sequential `alectinib → lorlatinib` can acquire **compound double mutations** (such as `G1202R + L1196M`).'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Examine the 3D crystal structure (`5A9U`) on the right showing **ALK C1156Y bound to macrocyclic lorlatinib**, with the `Leu1196` gatekeeper and `Gly1202` solvent-front rim highlighted. Early linear TKIs (`crizotinib`) protruded into the solvent channel (clashing with `G1202R`) and were actively pumped out of the brain by blood–brain barrier `P-glycoprotein` efflux.',
            'Cyclizing the scaffold into a compact, rigid **macrocycle** (`lorlatinib`) simultaneously defeated `P-gp` efflux and tucked cleanly inside `G1202R`. Yet structural biology revealed a subtle paralog trap: `ALK` and `ROS1` share high active-site homology with the brain neurotrophin receptor **TRKB (`NTRK2`)**. Crossing the BBB while cross-inhibiting `TRKB` triggers distinctive neurocognitive, mood, speech, and weight-gain side effects—prompting chemists to sculpt **fourth-generation `TRK`-sparing macrocycles** with **>50–100× selectivity over `TRKB`**.'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'Cytoplasmic fusion dimers directly ignite `SHC/GRB2/SOS1 → RAS–MAPK`, `PI3K–AKT`, and `JAK/STAT3`. Crucially, constitutive `STAT3` upregulates `PD-L1` on the cell surface **even with zero T-cell infiltration**—and because never-smoker fusion tumors carry ultra-low mutational burden, single-agent anti-PD-1 (`Keytruda`) yields **<5–10% ORR** while priming severe hepatotoxicity if TKIs follow immediately.',
            'At the third degree of separation, suppressing on-target resistance so completely shifts evolutionary escape toward off-target **MET amplification (~15–20%)**, `MAPK` reactivation, or rare neuroendocrine (`SCLC`) transformation—actionable via liquid-biopsy-guided `ALK/ROS1/RET + MET` TKI combinations (`capmatinib`/`tepotinib`). Meanwhile, fourth-generation `TRK`-sparing macrocycles directly sever the link between brain penetration and `TRKB` CNS toxicity.'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'Precision fusion therapy advanced through four clear discovery loops. Clinicians first tested **crizotinib** (`PROFILE 1014`, mPFS `10.9 mo`, visual light trails, ~50% brain relapse), revealing BBB efflux as the major bottleneck; chemists answered with CNS-penetrant **alectinib** (`ALEX`, mPFS `34.8 mo`, clean tolerability, vulnerable to `G1202R`). To overcome `G1202R` and brain relapse simultaneously, teams built macrocyclic **lorlatinib**, rewriting lung-cancer history in the 5-year `CROWN` readout: **median PFS still not reached (>60 months!)**, `HR 0.19`, **60% progression-free at 5 years**, and **92% free of intracranial progression**—traded against **>70% hypercholesterolemia/hypertriglyceridemia** (managed with statins/fibrates), edema, weight gain, and **~35–42% CNS cognitive/mood/speech effects**.',
            'In `RET`-altered tumors, researchers replaced toxic multi-kinase inhibitors (`vandetanib`/`cabozantinib`) with `RET`-selective **selpercatinib** (`LIBRETTO-001/431`, **64–84% ORR**, tumor-agnostic approval; hypertension, LFTs, QTc, chylous effusions) and **pralsetinib**. Learning from `lorlatinib`’s `TRKB` neurotoxicity and compound-mutant escape, teams then engineered **fourth-generation `TRK`-sparing macrocycles**: **zidesamtinib (`Jideytro` / `NVL-520`)** earned first approval in **July 2026** (`ARROS-1`) for `ROS1+` NSCLC—conquering `G2032R` and brain metastases while sparing TRK dizziness/ataxia—and **neladalkib (`NVL-655`, `ALKOVE-1`)** targets lorlatinib-resistant compound double `ALK` mutants with far lower neurocognitive and lipid burden.'
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 15. SMAD4
  // =========================================================================
  smad4: {
    narrativeBridgeIn:
      'Fusion kinases like ALK and RET are hyperactive engines with deep drug pockets. Driver #15 (SMAD4) swings to the opposite extreme of cancer engineering: losing a key TGF-β tumor-suppressor partner in pancreatic and colorectal cancer flips a natural stop signal into a fortress-building weapon.',
    narrativeBridgeOut:
      'SMAD4 introduced a clever trick called collateral lethality—exploiting an innocent neighbor gene (ME2) accidentally deleted beside a broken suppressor. Driver #16 (CDKN2A + MTAP) takes that exact genomic-neighbor trick and turns it into one of 2024–2026’s biggest clinical breakthroughs.',
    eli5: {
      hook: 'Deleting SMAD4 unplugs the TGF-β growth-restraint pathway inside cancer cells while turning that same signal outward to trick neighboring helper cells into building a rock-hard scar-tissue fortress around the tumor.',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            'Healthy organs never rely on a single safety brake to keep cells from overcrowding—they run multiple parallel growth-restraint and differentiation pathways at once, including **`TP53`**, **`RB1`**, **`CDKN2A`**, **`Hippo`**, and the **`TGF-β`/`BMP` cytokine-signaling family**. Inside that `TGF-β`/`BMP` pathway live **8 human `SMAD` messenger proteins**, and **`SMAD4`** is the **shared partner (`Co-SMAD`)** that teams up with other `SMAD`s to carry stop-dividing orders straight to the DNA. When `SMAD4` is deleted or broken, the cell loses this entire `TGF-β` restraint arm.',
            '`SMAD4` was originally nicknamed `DPC4`—"Deleted in Pancreatic Carcinoma 4"—because it disappears in **more than half (~55%) of pancreatic cancers**, usually right as the tumor turns deadly and spreads to the liver or lungs. It also breaks in **~16% of colorectal cancers**, **~15% of bile-duct cancers**, and **10–12% of esophageal, stomach, and head-and-neck tumors**.'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'In a healthy lining cell, `TGF-β` taps a surface receptor complex, which hands a tag to two partner messengers (`SMAD2` and `SMAD3`). Those two partners lock arms with one **SMAD4** to build a **three-piece arch**, march into the nucleus, switch on growth brakes (`p15` and `p21`), and turn off `MYC`-driven division.',
            'When cancer deletes `SMAD4` from chromosome 18, scientists witness the famous **TGF-β Paradox**. Inside the cancer cell, the three-piece stop arch can never assemble—so the tumor completely ignores `TGF-β`’s stop whistle and uses side wires to crawl away and metastasize. Worse, the cancer pumps out buckets of extra `TGF-β` onto nearby healthy support cells (**fibroblasts**) that STILL have intact `SMAD4`, tricking them into weaving dense, rock-hard **collagen walls** that choke off blood flow and lock killer T-cells outside!'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Spin the 3D crystal structure (`1U7F`) on the right to see the **three-stone arch**: blue `SMAD4` locked snugly between two partner `SMAD3` subunits using electric-charge bridges at `Arg361` and `Asp351`. Notice there is **no deep enzyme pocket** anywhere on `SMAD4`—and in most pancreatic tumors, the entire `SMAD4` gene has been physically erased from the chromosome anyway.',
            'Because no pill can rebuild a missing keystone, engineers pivot to two clever workarounds: either **dissolve the outside TGF-β collagen wall** right at the tumor surface without hurting healthy blood vessels, or hunt down a **neighboring metabolic gene (`ME2`)** that got accidentally erased right alongside `SMAD4`!'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'Look at the two wild domino chains triggered by `SMAD4` loss. Outside the tumor, secreted `TGF-β` commands fibroblasts to weave stiff collagen cages and turns helpful immune cells into **peacekeeper `Tregs`** that tell killer T-cells to stand down—creating a classic **immune-excluded fortress**.',
            'Inside the tumor, chromosome `18q21` hides a remarkable **3rd-degree weak spot**. In roughly **25–30% of pancreatic cancers**, the giant deletion that erases `SMAD4` accidentally deletes its next-door neighbor **ME2**—one of two backup power-plant enzymes (`ME2` and `ME3`) that keep mitochondria supplied with antioxidant shield fuel (`NADPH`). Healthy organs still have `ME2` and never miss `ME3`, whereas `SMAD4/ME2`-deleted pancreatic tumors depend completely on **ME3** to stay alive!'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'Scientists first tried soaking up `TGF-β` across the entire bloodstream using **systemic `TGF-β` traps** like **bintrafusp alfa** (a `PD-L1 × TGF-β` trap) and oral **`ALK5` kinase blockers** like **galunisertib**. Those early systemic drugs hit brutal walls—failing Phase 3 lung and bile-duct trials while revealing that neutralizing `TGF-β` everywhere causes **nose and gut bleeding (~25–30%)**, small **skin growths** (because turning off `TGF-β` in healthy skin lets skin cells overgrow), and tight heart-valve safety limits on `ALK5` pills.',
            'Learning from those systemic toxicities, engineers designed **tumor-anchored `TGF-β` traps**: **ficerafusp alfa (`BCA101`)** bolts its `TGF-β` sponge directly onto dense tumor **`EGFR`** receptors instead of drifting through circulating immune cells—concentrating wall-dissolving action inside the tumor with far less bleeding and delivering strong 2-year survival with Keytruda in head-and-neck cancer (`FORTIFI-HN01` Phase 2/3). Meanwhile, selective **`ME3`** blockers and combinations pairing new `pan-RAS(ON)` pills (`daraxonrasib`) with stromal wall breakers are racing to crack `SMAD4`-null pancreatic cancer.'
          ]
        }
      ]
    },
    hs: {
      hook: 'SMAD4 is the shared Co-SMAD mediator (1 of 8 human SMAD proteins) of TGF-β growth arrest; deleting it triggers the TGF-β Paradox—blinding cancer cells to cytostasis while weaponizing stromal CAFs into collagen T-cell walls and co-deleting neighboring ME2.',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            'Epithelial growth control relies on multiple parallel tumor-suppressor and differentiation circuits—including **`TP53`**, **`RB1`**, **`CDKN2A`**, **`Hippo`**, and the **`TGF-β`/`BMP` cytokine-signaling family**. Within the **8-member human `SMAD` protein family**, **`SMAD4`** (originally cloned as `DPC4`, "Deleted in Pancreatic Carcinoma 4") serves as the shared common-mediator **`Co-SMAD`** partner required for canonical `TGF-β` and `BMP` cytostatic signaling whenever tissue becomes crowded or stressed.',
            'Biallelic `SMAD4` inactivation—either via chromosome `18q21.2` homozygous deletion or missense disruption—occurs in **~55% of pancreatic ductal adenocarcinoma (PDAC)** (typically late in progression after `KRAS`, `CDKN2A`, and `TP53`, heralding distant liver/lung metastasis), **~16% of colorectal cancers** (enriched in stroma-rich `CMS4` tumors), **~15% of cholangiocarcinomas**, **~12% of esophageal/gastric adenocarcinomas**, and **~10% of HNSCC**.'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'In healthy cells, extracellular `TGF-β` activates the `TGFβRII/TGFβRI (ALK5)` receptor complex to phosphorylate `SMAD2` and `SMAD3`. Two phosphorylated `R-SMADs` immediately assemble into a **2:1 heterotrimer** with `SMAD4`, translocate into the nucleus, bind `SMAD`-binding elements, induce CDK inhibitors **`p15INK4B` (`CDKN2B`)** and **`p21` (`CDKN1A`)**, and repress **`MYC`** to enforce G1 arrest.',
            'Losing `SMAD4` creates oncology’s famous **TGF-β Paradox**. Cancer cells lose canonical cytostatic arrest while intact `TGF-β` receptors continue firing **non-canonical pathways** (`TAK1/JNK`, `ERK`, `PI3K`, `RhoA`) that drive epithelial-to-mesenchymal transition (`EMT`) and invasion. Simultaneously, tumors secrete abundant `TGF-β` onto surrounding **SMAD4-intact cancer-associated fibroblasts (CAFs)**, commanding them to weave rock-hard **collagen I/III desmoplasia** that spikes interstitial pressure and physically excludes killer `CD8+` T-cells.'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Explore the crystal structure (`1U7F`) on the right: `SMAD4`’s C-terminal **MH2 β-sandwich domain** locks onto two phosphorylated `SMAD3` subunits through conserved electrostatic salt bridges anchored by **`Arg361`** and **`Asp351`** (plus `Arg496` coordinating the phospho-serine tail). Hotspot mutations **`R361H/C`** and **`D351H`** shatter this trimer interface immediately.',
            'Because `SMAD4` is a non-enzymatic scaffold with flat protein–protein interfaces—and is homozygously deleted in ~30% of PDAC—direct small-molecule restoration is biochemically impossible. Drug engineering therefore splits into two indirect physics problems: **tumor-localized TGF-β neutralization** (avoiding systemic vascular and epithelial toxicity) and **isoform-selective mitochondrial ME3 inhibition** (sparing cytosolic `ME1`).'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'Downstream of `SMAD4` loss, paracrine `TGF-β` simultaneously drives three immune-evasion walls: CAF collagen cages (**immune exclusion**), direct conversion of infiltrating `CD4+` T-cells into immunosuppressive **`FOXP3+` Tregs**, and recruitment of `SPP1+` fibrotic macrophages and MDSCs.',
            'Yet homozygous `18q21` deletion leaves behind a striking **3rd-degree collateral metabolic scar**. Because mitochondrial **Malic Enzyme 2 (`ME2`)** sits right next to `SMAD4` on `18q21`, **~25–30% of PDACs** homozygously co-delete `ME2` alongside `SMAD4`. Stripped of `ME2`’s mitochondrial `NADPH` and branched-chain amino-acid (`BCAT2`) support, cancer cells become strictly dependent on redundant paralog **`ME3`**—while healthy `ME2`-intact organs tolerate `ME3` loss cleanly (`Dey et al., Nature 2017`).'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'Clinicians first tried **systemic `TGF-β` traps and `ALK5` kinase inhibitors**, uncovering sharp translational bottlenecks. **Bintrafusp alfa (`M7824`)**, an anti-`PD-L1 × TGF-βRII` trap, failed Phase 3 `INTR@PID Lung 037` head-to-head against pembrolizumab (`mPFS 7.0 vs 11.1 mo`) and missed in biliary cancer—teaching researchers that `PD-L1` on circulating immune sinks fails to anchor the trap in stroma while systemic `TGF-β` depletion triggers **~25–30% mucosal/GI bleeding** and on-target **cutaneous keratoacanthomas/squamous skin cancers**. Oral `ALK5` kinase inhibitors (**galunisertib**, **vactosertib**) likewise hit preclinical **hemorrhagic cardiac valvulopathy** ceilings that forced intermittent dosing and weak PDAC efficacy.',
            'Learning from those systemic failure modes, engineers designed **`EGFR`-anchored `TGF-β` traps** like **ficerafusp alfa (`BCA101`)**, tethering the `TGF-βRII` trap directly onto high-copy tumor **`EGFR`**—achieving deep, durable 2-year responses with pembrolizumab in `HPV`-negative HNSCC (`JCO 2026`, now Phase 2/3 `FORTIFI-HN01`) with manageable `EGFR` rash and much cleaner bleeding safety. In `SMAD4`-null PDAC, preclinical **`siME3` nanocarriers** / selective `ME3` medicinal chemistry and **pan-RAS(ON) (`daraxonrasib`) + stromal-remodeling** combinations represent the next frontier.'
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 16. CDKN2A + MTAP
  // =========================================================================
  cdkn2a_mtap: {
    narrativeBridgeIn:
      'SMAD4 showed us how deleting a tumor suppressor can accidentally wipe out a metabolic neighbor gene next door. Driver #16 (CDKN2A + MTAP) turns that exact genomic coincidence into one of the most ingenious synthetic-lethal drugs ever designed.',
    narrativeBridgeOut:
      'In CDKN2A+MTAP, deleting a DNA chunk left behind a metabolic waste pile that turned into a tumor-only lock. Next, Driver #17 (STK11/LKB1) shows what happens when a lung tumor deletes an upstream energy- and polarity-sensing kinase—and accidentally silences the immune system’s cytosolic DNA alarm.',
    eli5: {
      hook: 'Deleting one stretch of chromosome 9p21 wipes out two distinct cell-cycle tumor suppressors AND a neighboring salvage enzyme (MTAP)—filling only the cancer cells with leftover MTA waste that unlocks marrow-sparing MTA-cooperative PRMT5 pills.',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            'Healthy cells guard their division cycle with **dozens of parallel checkpoint brakes** (`RB1`, `TP53`, `p21`, `p27`, and four `INK4` cyclin-dependent kinase inhibitors). On chromosome **`9p21`**, two neighboring genes pack extraordinary punch: **`CDKN2A`** encodes **two completely different tumor-suppressor proteins** from overlapping DNA simply by reading one letter over—**`p16INK4a`** (1 of 4 `INK4` `CDK4/6` inhibitors keeping `RB1` active) and **`p14ARF`** (an `MDM2` regulator that prevents `p53` from being destroyed). Right next door sits **`MTAP`**, **1 enzyme inside the cell’s broader methionine and adenine salvage metabolic network**.',
            'Because deleting `CDKN2A` cripples both the `RB1` and `p53` checkpoint arms in a single stroke, homozygous `9p21` deletion shows up in **~10–15% of ALL human solid tumors**—including nearly **half (~48%) of glioblastomas**, **35–40% of pleural mesotheliomas**, **~25% of pancreatic and bladder cancers**, and **15–20% of lung, melanoma, and head-and-neck cancers**. And because **`MTAP`** sits right next door on `9p21`, it gets accidentally erased in the exact same chromosomal bite!'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'In every healthy cell, `p16INK4a` clamps `CDK4/6` shut, `p14ARF` locks away `MDM2` so `p53` stays safe, and next-door **MTAP** quietly shreds a daily metabolic waste molecule called **`MTA`** so it never builds up. With `MTA` gone, an essential RNA-editing helper named **PRMT5** uses its normal fuel (`SAM`) smoothly to keep cells—especially your blood-making bone marrow—healthy.',
            'Inside an **`MTAP`-deleted cancer cell**, the `MTA` trash shredder is missing, so **`MTA` piles up 5 to 20 times higher than normal**—ONLY inside the tumor! That leftover `MTA` waste slips halfway into `PRMT5`’s fuel slot, slightly gumming it up and creating a brand-new composite shape (**`PRMT5 + MTA`**) that simply **does not exist in healthy bone marrow**.'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Look at the live 3D crystal structure (`7S1S`) on the right: golden **`MTA`** sits tucked deep inside blue **`PRMT5`**, and teal **`MRTX1719`** clicks flush right up against it! Scientists first tried **broad non-cooperative `PRMT5` pills**, which forced the lock shut in EVERY cell in your body—crushing healthy bone marrow before tumors shrank.',
            'Learning from that marrow bottleneck, chemists engineered **`MTA`-cooperative `PRMT5` pills** (`AMG 193`, `BMS-986504`, `TNG462`, `TNG456`) like a **two-key launch box**: they are carved so closely against `MTA`’s slim tail that they **bump into the bulky fuel (`SAM`) inside healthy cells and bounce off**—only snapping shut when cancer’s `MTA` waste key is already sitting in the pocket! Building on that design, **`TNG456`** was sculpted to slip across the blood–brain barrier to reach `MTAP`-deleted brain tumors.'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'When an **`MTA`-cooperative `PRMT5` pill** locks the **`PRMT5•MTA`** complex shut inside a tumor cell, the multi-protein RNA-editing machine (**spliceosome**) falls apart—leaving garbled genetic messages, shattered DNA, and selective tumor death while bone marrow sails right through unscathed. Scientists can even stack a second lever: **`MAT2A` inhibitors (`IDE397`)** lower normal `SAM` fuel so `MTA` takes over even more `PRMT5` pockets, supercharging the kill!',
            'Meanwhile, `9p21` deletion carries a sneaky immune domino: big `9p21` bites often erase a whole row of **Type I Interferon** alarm genes sitting right beside `CDKN2A/MTAP`, AND excess `MTA` leaks outside the tumor to put arriving killer T-cells to sleep—explaining why `9p21`-deleted cancers often shrug off standard `PD-1` immunotherapy.'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'This story is one of the cleanest proofs of iterative rational drug engineering in modern oncology. Clinicians first tested **broad non-cooperative `PRMT5` pills** (**`GSK3326595`** in `METEOR-1`, **`JNJ-64619178`**), which hit `PRMT5` in healthy tissues too—slamming straight into severe **bone-marrow shutdown** (crashing platelets and red blood cells) and forcing early halts.',
            'Learning that healthy marrow cannot spare `PRMT5`, teams engineered **`MTA`-cooperative `PRMT5` inhibitors** that cracked the field wide open in 2024–2026: Amgen’s **`AMG 193` (anvumetostat)**, BMS’s **`BMS-986504` (`MRTX1719`)**, and Tango’s **`TNG462` (vopimetostat)** delivered durable tumor shrinkage across pancreatic, lung, mesothelioma, melanoma, and biliary tumors with **virtually zero severe bone-marrow toxicity** (mostly mild nausea and fatigue). Brain-penetrant **`TNG456`** is now chasing ~48% `MTAP`-deleted glioblastoma, and **`IDE397` + `AMG 193`** combos are testing vertical metabolic synergy—with one vital biomarker rule: patients must have **actual `MTAP` deletion**, because `CDKN2A` point mutations that keep `MTAP` intact make no `MTA` waste!'
          ]
        }
      ]
    },
    hs: {
      hook: 'One homozygous 9p21 deletion wipes out p16INK4a, p14ARF, and neighboring MTAP in ~15% of solid tumors—trapping intracellular MTA exclusively inside cancer cells to unlock marrow-sparing MTA-cooperative PRMT5•MTA inhibitors.',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            'Mammalian cells guard division with dozens of parallel cell-cycle and checkpoint regulators (`RB1`, `TP53`, `p21`, `p27`, and four `INK4` inhibitors). Chromosome **`9p21.3`** packs two neighboring genes of extraordinary consequence: the **`CDKN2A`** locus encodes **two completely unrelated tumor suppressors** from overlapping exons read in alternate reading frames—**`p16INK4a`** (1 of 4 `INK4`-family `CDK4/6` inhibitors keeping `RB1` active) and **`p14ARF`** (an `MDM2` regulator that sequesters `MDM2` in the nucleolus to keep `p53` stabilized). Immediately adjacent (~100 kb away) sits **`MTAP`**, **1 enzyme in the methionine and adenine salvage metabolic network**.',
            'Homozygous `9p21` deletion cripples both the `RB1` and `p53` arms while co-deleting **`MTAP`** in **~10–15% of all human solid tumors**: **~48% of IDH-wildtype glioblastoma**, **~35–40% of malignant pleural mesothelioma**, **~25% of urothelial/bladder cancer**, **~24% of pancreatic cancer**, **~20% of HPV-negative HNSCC**, **~18% of melanoma**, and **~15% of NSCLC**.'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'In healthy cells, `p16INK4a` and `p14ARF` guard the G1/S restriction point and `p53` stress response, while homotrimeric **`MTAP`** (methylthioadenosine phosphorylase) rapidly cleaves **`5′-methylthioadenosine (MTA)`**—a constant byproduct of polyamine biosynthesis—into adenine and methionine salvage intermediates. With `MTA` cleared, the essential arginine methyltransferase **`PRMT5:MEP50`** freely uses **`S-adenosylmethionine (SAM)`** to methylate spliceosome `Sm` proteins and histones.',
            'When cancer homozygously deletes `9p21`, `MTAP` vanishes and **`MTA` accumulates 5–20× selectively inside tumor cells** while healthy `MTAP`-intact bone marrow stays `MTA`-free. Excess `MTA` competes with `SAM` inside `PRMT5`’s cofactor pocket, partially inhibiting `PRMT5` and creating a cancer-exclusive **`PRMT5•MTA`** composite target. Crucially, tumors with focal `CDKN2A` point mutations or methylation that keep `MTAP` intact do **not** accumulate `MTA` and will **not** respond to MTA-cooperative drugs.'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Inspect the co-crystal structure (`7S1S`) on the right showing **`PRMT5:MEP50`** bound to golden **`MTA`** and the **`MTA`-cooperative inhibitor `MRTX1719` (`BMS-986504`)** across the catalytic double-E loop (`Glu435`/`Glu444`). Early **broad non-cooperative `PRMT5` inhibitors** (`GSK3326595`, `JNJ-64619178`) bound `PRMT5` equally in `SAM`-filled healthy hematopoietic stem cells, revealing severe marrow suppression as the central bottleneck.',
            'Learning from that steric wall, fragment-derived **`MTA`-cooperative chemistry** achieved **>20–100× tumor selectivity** through single-atom physics: the drug makes intimate hydrophobic and H-bond contact directly against the **uncharged thiomethyl tail of `MTA`**, whereas the **positively charged sulfonium methyl group of `SAM`** in healthy cells sterically clashes and repels the inhibitor! Building on that cooperative scaffold, brain-penetrant **`TNG456`** tuned low efflux and polar surface area to cross the blood–brain barrier (`J Med Chem 2026`) for `~48%` `MTAP`-deleted GBM.'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'Trapping `PRMT5•MTA` exclusively inside `MTAP`-null cancer cells abolishes symmetric dimethylarginine (`SDMA`) marks on spliceosome proteins, triggering catastrophic **intron retention**, DNA damage, and selective tumor collapse without marrow cytopenias. Upstream, allosteric **`MAT2A` inhibition (`IDE397`)** depletes intracellular `SAM`, raising the `MTA:SAM` ratio and multiplying `PRMT5•MTA` complex formation for powerful vertical synergy (`IDE397 + AMG 193`, plus `RAS(ON)` and `CDK4/6` combos).',
            'Simultaneously, `9p21` loss explains notorious **checkpoint-immunotherapy resistance**: large `9p21.3` deletions frequently co-delete the neighboring **16-gene Type I Interferon cluster (`IFNA1–21`, `IFNB1`)**, blinding innate antiviral alarms, while tumor-leaked extracellular `MTA` suppresses infiltrating T-cell `PRMT5` and `TCR` proliferation.'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'Clinicians first tried **broad non-cooperative `PRMT5` inhibitors** (**`GSK3326595`** in `METEOR-1`, `Ann Oncol 2025`; **`JNJ-64619178`**), which failed clinical translation because healthy bone marrow requires `PRMT5` for RNA splicing—triggering dose-limiting **Grade 3–4 thrombocytopenia, anemia, and neutropenia** before meaningful tumor eradication.',
            'Learning from that hematologic toxicity, chemists engineered **`MTA`-cooperative `PRMT5` inhibitors** that proved metabolite-gated synthetic lethality in humans across 2023–2026: Amgen’s CNS-penetrant **anvumetostat (`AMG 193`, `MTAPESTRY 101`)**, BMS’s **`BMS-986504` (`MRTX1719`, >70× selectivity)**, and Tango’s **vopimetostat (`TNG462`)** achieved confirmed durable partial and complete responses across `MTAP`-deleted NSCLC, PDAC, mesothelioma, melanoma, and biliary tumors with **strikingly minimal Grade 3–4 marrow suppression** (manageable GI nausea, fatigue, and low-grade dysgeusia). Brain-penetrant **`TNG456`** is now testing BBB-penetrant synthetic lethality in GBM, alongside **`IDE397`** (reversible `UGT1A1` hyperbilirubinemia) in vertical combos.'
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 17. STK11 (LKB1)
  // =========================================================================
  stk11: {
    narrativeBridgeIn:
      'In CDKN2A+MTAP, we saw how deleting a chromosomal neighborhood can silence interferon alarms and chill the tumor microenvironment. Driver #17 (STK11/LKB1) takes us straight to lung cancer’s most infamous cause of immunotherapy failure—and how engineered cytokines and dual checkpoints are finally thawing it.',
    narrativeBridgeOut:
      'STK11 frequently teams up with a notorious partner-in-crime inside lung adenocarcinoma—one that doesn’t just freeze the immune system, but wraps the entire tumor in an indestructible antioxidant bunker. Turn to Driver #18: KEAP1 and NRF2.',
    eli5: {
      hook: 'STK11 (LKB1) is an upstream energy-sensing kinase activating AMPK and 12 related metabolic and polarity brakes—when lung tumors rip it out, they mute their DNA alarm (STING) and summon gangs of blocker cells that stop Keytruda cold.',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            'Out of **~518 protein kinases** inside a human cell, a whole energy-sensing network—linking **`mTORC1`**, **`TSC1/2`**, **`PI3K/AKT`**, and **`AMPK`**—balances cellular fuel and growth. **`STK11`** (which encodes the upstream kinase **`LKB1`**) sits atop one critical branch of that network: it activates **`AMPK`** plus **12 other `AMPK`-related metabolic and polarity kinases** (`SIK1–3`, `MARK1–4`, `NUAK1/2`, `BRSK1/2`, `SNRK`). Whenever cellular fuel (`ATP`) drops, `LKB1` helps slow expensive growth factories and clean out worn-out power plants so healthy cells stay balanced.',
            'Lung cancer loves breaking this energy-sensing branch: `STK11` is wiped out in **~15–20% of lung adenocarcinomas** (and **~30% of `KRAS`-mutant lung cancers**, often paired with `KEAP1`), as well as **~18% of cervical cancers**, **~8% of melanomas**, and a rare inherited polyp disorder called **Peutz-Jeghers syndrome**. Clinically, `STK11` loss became famous as the **#1 reason standard `PD-1` immunotherapy (`Keytruda`) fails right out of the gate** in lung cancer.'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'In a healthy cell, `LKB1` teams up with two constant buddies (`STRADα` and `MO25α`) to switch on **`AMPK` and 12 sister kinases** (14 kinase isoforms counting `AMPKα1/α2`)—most importantly **`AMPK`** (which helps brake the `mTORC1` growth factory and turns on `ULK1` battery-recycling) and **`SIK1–3`** (which quiet down inflammatory alarm signals in the lungs).',
            'When cancer deletes or breaks `STK11`, growth runs recklessly even when starving, leaking broken battery pieces (`mitochondrial DNA`) into the cell. Normally, leaking DNA trips an internal alarm called **`STING`** that screams for killer T-cells! To survive that alarm, `STK11`-null tumors **chemically tape over the `STING` switch** so it goes silent, while unbraked `SIK` signals pump out `G-CSF` and `IL-6` to pack the tumor with **blocker neutrophils** that shove killer T-cells out.'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Spin the 3D crystal structure (`2WTK`) on the right to see how blue **`LKB1`** sits cradled inside purple **`MO25α`** and gray **`STRADα`**, with golden energy fuel (`AMP-PNP`) inside its catalytic pocket (`Asp194`). Normally, those two partner proteins hug `LKB1` into its active shape.',
            'The engineering catch is straightforward: in over **80% of `STK11`-mutant tumors**, the gene is truncated, deleted, or smashed inside its core—there is no intact `LKB1` kinase left for a pill to turn back on! So drug engineers attack the two big consequences instead: **waking up T-cells around the cold neutrophil wall**, or pushing the `LKB1`-null, fuel-reckless cancer cell into an **energy crash**.'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'Follow the 3-step domino effect from missing `LKB1`: lost `AMPK` + lost `SIK1–3` leads to (1) **epigenetically muted `STING`**, (2) **floods of `G-CSF`/`IL-6` suppressive neutrophils**, and (3) **runaway `mTORC1` dumping acidic lactic acid** that exhausts arriving immune cells. That triple whammy explains why releasing the `PD-1` brake alone barely works—you cannot uncuff killer T-cells that were never invited into the room!',
            'Yet two exciting 3rd-degree doors just swung open. First, an engineered precision immune-booster cytokine (**`STK-012`**) acts like an invitation printed ONLY for true tumor-fighting T-cells (`CD25+ CD8+`) without setting off dangerous whole-body blood-vessel leaks. Second, because `STK11`-null tumors cannot hit their `AMPK` fuel brake during starvation, blocking their backup trash-recycling switch (**`ULK1/2` inhibitor `DCC-3116`**) can tip them into an acute energy meltdown.'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'For years, `STK11` was oncology’s most frustrating red flag: single-agent **`Keytruda`** dropped from ~28–35% shrinkage down to **~7.4%** (and under 2 months of control) in `KRAS + STK11` lung cancer. Then the Phase 3 `POSEIDON` trial proved that adding a second immune primer—**anti-`CTLA-4` (`tremelimumab`)** on top of `durvalumab` + chemo—rebooted helper T-cells and rescued survival specifically in `STK11/KEAP1` lung tumors (at the cost of extra autoimmune gut or liver inflammation).',
            'In 2026 came an even sharper breakthrough: after a decade of failed `IL-2` designs that triggered dangerous ICU capillary-leak shock, Synthekine engineered the `α/β`-biased IL-2 signal **`STK-012`** (+ Keytruda + chemo), delivering **50–61% response rates** inside notoriously cold `PD-L1`-negative and `STK11/KEAP1`-mutant lung tumors while sparing blood vessels! Meanwhile, oral `ULK1/2` autophagy blocker **`DCC-3116`** is testing whether starving the tumor’s backup recycling system deepens `KRAS`-inhibitor responses.'
          ]
        }
      ]
    },
    hs: {
      hook: 'STK11 (LKB1) is 1 of ~518 human kinases—an upstream activator of AMPK and 12 AMPK-related metabolic/polarity kinases whose loss silences STING and floods lung tumors with suppressive neutrophils, now being cracked by CTLA-4 priming and α/β-biased IL-2 (STK-012).',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            'Among the **~518 human protein kinases**, **`STK11`** (encoding **`LKB1`**) is an upstream tumor-suppressor serine/threonine kinase operating inside a broader energy-sensing network alongside **`mTORC1`**, **`TSC1/2`**, and **`PI3K/AKT`**. Assembled in an obligate cytoplasmic heterotrimer with pseudokinase **`STRADα`** and scaffold **`MO25α`**, `LKB1` activates **`AMPK`** and **12 other `AMPK`-related metabolic and polarity kinases** (`SIK1–3`, `MARK1–4`, `NUAK1/2`, `BRSK1/2`, `SNRK`; 14 kinase isoforms counting `AMPKα1/α2`) to govern energy homeostasis, epithelial polarity, and innate immune tone.',
            'Biallelic `STK11` loss occurs in **~15–20% of lung adenocarcinomas** (**~30% of `KRAS`-mutant NSCLC**, frequently co-mutated with `KEAP1`), **~18% of cervical carcinomas**, and **~8% of melanomas**, while germline `STK11` mutations cause **Peutz-Jeghers syndrome** (GI hamartomatous polyps and high lifetime GI/pancreatic/breast cancer risk). In NSCLC, `STK11` inactivation is the strongest single-gene biomarker of **primary resistance to anti-PD-1 monotherapy**.'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'When cellular `ATP` falls and `AMP` rises in healthy cells, `LKB1:STRADα:MO25α` phosphorylates **`AMPKα` at `Thr172`**. Active `AMPK` immediately phosphorylates `TSC2` and `Raptor` to brake energy-expensive **`mTORC1`** protein synthesis while activating **`ULK1`** to clear damaged mitochondria via mitophagy. In parallel, LKB1 activates Salt-Inducible Kinases (**`SIK1–3`**)—the dominant lung tumor-suppressor arm—which trap `CRTC` co-activators in the cytoplasm to suppress pro-inflammatory `IL-6` and `G-CSF`.',
            'Losing `STK11` unleashes a devastating immune triple-hit. First, defective mitophagy leaks mitochondrial DNA that would trigger lethal inflammation—so surviving clones evolve **`DNMT1/EZH2` promoter hypermethylation to silence `STING` (`TMEM173`)**, blinding cytosolic DNA alarms (`Kitajima et al., 2019`). Second, lost `SIK1–3` braking unleashes `CRTC/NF-κB` secretion of **`G-CSF`, `CXCL7`, and `IL-6`**, packing the TME with immunosuppressive neutrophils (`TANs`) and MDSCs. Third, unbraked `mTORC1` and `HIF-1α` flood the microenvironment with T-cell-paralyzing lactic acid.'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Examine the crystal structure (`2WTK`) on the right: the curved armadillo-repeat cradle **`MO25α`** clasps pseudokinase **`STRADα`** tightly against **`LKB1`**’s activation loop, locking `LKB1` active allosterically without requiring activation-loop phosphorylation. Somatic and germline hotspots either truncate the gene, disrupt catalytic `DFG`/`HRD` coordination (`D194N`, `K78I`), or break the `STRADα/MO25α` interface (`W308C`), trapping inactive LKB1 in the nucleus.',
            'Because **>80% of tumor `STK11` hits abolish functional kinase protein**, direct small-molecule activation is unviable. Engineering therefore focuses on two indirect axes: **reprogramming the STING-cold, neutrophil-choked TME** (via `CTLA-4` priming or precision-biased `IL-2` cytokines) and **exploiting acute energetic/mitophagy fragility** unique to `AMPK`-blind tumors.'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'Tracking `LKB1 → AMPK / SIK1–3 → STING silencing + G-CSF neutrophils + mTORC1/ULK1 stress` explains why high smoking-induced tumor mutational burden fails to save `STK11`-mutant NSCLC on `PD-1` monotherapy: without `STING`-driven Type I interferon chemokines, `CD8+` effector T-cells never infiltrate the tumor core.',
            'Two 3rd-degree weak spots now anchor clinical rescue. On the immune side, retaining **`CD25` (`IL-2Rα`)** and `IL-2Rβ` binding while attenuating `γc` signaling (`STK-012`) selectively expands antigen-experienced `CD25+ CD8+` tumor killers inside cold tumors while avoiding `NK`-cell vascular leak. On the metabolic side, because `LKB1`-null cells cannot silence `mTORC1` or trigger `AMPK → ULK1` mitophagy under stress, blocking compensatory **`ULK1/2` autophagy (`DCC-3116`)** or mitochondrial stress exposes selective energetic collapse.'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'Landmark cohort studies (`Skoulidis et al., 2018`) showed single-agent **pembrolizumab/nivolumab** drops to **~7.4% ORR** (`mPFS ~1.8 mo`) in `KRAS/STK11` co-mutant NSCLC versus ~28–35% in `STK11`-WT. The first FDA-approved clinical crack came from Phase 3 **`POSEIDON`** (`durvalumab + tremelimumab + chemo`, `Nature 2024` 5-year translational readout): adding priming **anti-`CTLA-4`** expanded `CD4+` helper T-cells and remodeled suppressive myeloid pools to rescue overall survival, albeit with higher immune-related colitis, hepatitis, and endocrinopathies.',
            'Then in 2026, Synthekine’s `α/β`-biased IL-2 partial agonist **`STK-012`** (+ pembrolizumab + chemo in `SYNERGY-101`) stunned the field with **50–61% ORR** specifically in `PD-L1`-negative and `STK11/KEAP1`-mutant NSCLC—overturning a decade of failed non-`α` `IL-2` programs (`NKTR-214`, `THOR-707`) with manageable rash/fever and dramatically less capillary leak than native `Proleukin`. Meanwhile, while mitochondrial Complex I blocker **phenformin** proved preclinical selectivity (`2013`) yet hit human lactic-acidosis ceilings, oral **`ULK1/2` inhibitor `DCC-3116`** is advancing in `MAPK/RAS` combinations.'
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 18. KEAP1 / NFE2L2 (NRF2)
  // =========================================================================
  keap1_nfe2l2: {
    narrativeBridgeIn:
      'STK11 showed how lung cancers silence an upstream energy-sensing kinase and freeze out killer T-cells. Right beside STK11 sits its deadliest co-mutant partner—Driver #18 (KEAP1 / NFE2L2)—which locks an inducible antioxidant-defense program permanently ON against chemo, radiation, and immunotherapy.',
    narrativeBridgeOut:
      'KEAP1/NRF2 demonstrated how hard it is to drug a floppy nuclear transcription factor—and why metabolic single-enzyme pills can get outsmarted inside real human tumors. Now Driver #19 (ESR1) enters the nucleus to meet a totally different kind of transcription factor: one with a deep hormone pocket that launched the first-ever FDA-approved PROTAC degrader.',
    eli5: {
      hook: 'KEAP1 is an E3 ubiquitin-ligase adaptor that normally tags the oxidative-stress transcription factor NRF2 for disposal—when cancer smashes KEAP1 or hides NRF2’s handle, the tumor builds a formidable antioxidant shield against chemo, radiation, and T-cells.',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            'Every day, healthy cells face sparks of chemical rust (**reactive oxygen species, `ROS`**) using multiple parallel defenses—including **`FOXO` stress circuits**, **DNA-repair crews**, and **detoxification pathways**. Inside that broader defense web sit two key partners from massive human protein families: **`NRF2`** (encoded by `NFE2L2`) is **1 of ~1,600 human transcription factors** (part of the CNC-bZIP redox family alongside `NRF1` and `NRF3`), while **`KEAP1`** is **1 of ~600 `E3` ubiquitin-ligase substrate adaptors** (specifically a `CUL3` adaptor). Normally, `KEAP1` keeps `NRF2` on a tight leash, tagging it for recycling every 20 minutes unless real chemical danger arrives.',
            'Cancer hijacks this inducible antioxidant program permanently—either by breaking the **`KEAP1` adaptor** (**~15–20% of lung adenocarcinomas**, often teaming up with `KRAS` and `STK11`) or by altering **`NRF2`’s handle** so `KEAP1` can no longer grab it (**~15–25% of lung squamous cancers**, **~18% of esophageal**, **~14% of head-and-neck**, plus liver and bladder tumors). The result is one of oncology’s toughest walls: resistance to platinum chemo, radiation, and standard immunotherapy all at once.'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'Think of `KEAP1` grabbing `NRF2` like holding a slippery rope with **two hands**—a tight grip on one end (the **`ETGE` hinge**) and a looser grip on the other (the **`DLG` latch**)—so a tagging machine (`CUL3`) can stamp `NRF2` for instant disposal. When rust or smoke hits sensitive chemical sensors on `KEAP1`, the loose hand pops open, fresh `NRF2` sprints into the nucleus, turns on antioxidant shields temporarily, and shuts back off once danger passes.',
            'In mutant tumors, either `KEAP1` is smashed/missing or `NRF2`’s `ETGE`/`DLG` handles are altered so `NRF2` piles up **10 to 50 times higher than normal** forever. Flooded with `NRF2`, the tumor cranks out massive **glutathione** armor, drug-ejection pumps, and cystine-importing doors (`SLC7A11`) that soak up radiation sparks, disarm platinum chemo, and block iron-driven cell death (**ferroptosis**).'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Spin the 3D crystal structure (`2FLU`) on the right: blue **`KEAP1`** looks like a **six-bladed pinwheel propeller**, and gray **`NRF2`’s `ETGE` hairpin** (`Glu79`, `Glu82`) snaps straight into its positively charged mouth (`Arg380`, `Arg415`, `Arg483`). Look closely at `NRF2` itself—it is a loose, floppy ribbon with **no deep pocket** for a normal pill to grab!',
            'That floppy shape made `NRF2` undruggable for decades, and when `KEAP1` itself is deleted, there is no propeller left to fix. Today’s chemists are cracking the vault two clever ways: crafting **molecular glues (`VVD-130037`)** that supercharge intact `KEAP1` to recapture `NRF2`, or attacking **downstream enzymes** that `NRF2`-overloaded cells desperately depend on.'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'Building that giant glutathione shield isn’t free—it creates sneaky **3rd-degree metabolic bills**! Every time the tumor’s `SLC7A11` door pulls in one cystine brick to make glutathione, it has to **spit out one glutamate molecule**, draining the tumor’s internal fuel tank and starving nearby killer T-cells of nutrients at the same time.',
            'That glutamate drain looked like a slam-dunk weak spot in mice, yet real human tumors surprised everyone by finding backup fuel detour routes. Instead, three sharper hooks emerged: `NRF2`-driven **`mTORC1/2`** growth dependence (vulnerable to dual `mTORC1/2` pills), an `NRF2`-specific partner protein called **`NR0B1`**, and turning the tumor’s own 10–50× excess detox enzyme **`NQO1`** into a ticking **self-destruct prodrug trigger**—plus immune-boosting cytokines (`STK-012`) that bypass the bunker from outside.'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'The `KEAP1/NRF2` battlefield holds one of cancer metabolism’s most famous cautionary tales: glutaminase blocker **telaglenastat (`CB-839`)** shrank `KEAP1`-null mouse tumors cleanly, yet was halted for futility in the human Phase 2 **`KEAPSAKE`** trial (2021) because real human tumors bypassed single-enzyme blockade using alternative nutrient pathways. Similarly, `NQO1`-activated prodrug **`ARQ 761`** stalled because stray activation inside healthy red blood cells caused blood oxygen toxicity (**methemoglobinemia** and anemia).',
            'Real clinical cracks are now opening. Dual `mTORC1/2` inhibitor **sapanisertib** proved genuine single-agent activity (**25% ORR**, **8.9-month control**) in `NFE2L2`-mutant squamous lung cancer (though high blood sugar and company shutdown paused development). In 2026, Vividion’s covalent **`KEAP1` molecular glue `VVD-130037`** is in Phase 1 for `KEAP1`-intact `NRF2` tumors, while Synthekine’s **`STK-012` + Keytruda + chemo** hit **50–61% ORR** in immune-cold `KEAP1/STK11` lung cancer—attacking the pathway’s deadliest clinical wall head-on.'
          ]
        }
      ]
    },
    hs: {
      hook: 'Smashing the KEAP1 ubiquitin-ligase adaptor or mutating NRF2’s ETGE/DLG degrons permanently locks on the NRF2 glutathione shield—driving chemo-, radiation-, and IO-resistance while exposing mTORC1/2, KEAP1-glue, and immune-rescue angles.',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            'Human cells counter oxidative stress across parallel detoxification, **`FOXO`**, and **DNA-repair** networks, with `KEAP1–NRF2` governing the inducible electrophile-response arm. **`KEAP1`** (Kelch-like ECH-associated protein 1) is **1 of ~600 human `E3` ubiquitin-ligase substrate adaptors** (specifically a `CUL3–RBX1` adaptor), while **`NRF2`** (encoded by `NFE2L2`) is **1 of ~1,600 human transcription factors** and a member of the **CNC-bZIP redox family** alongside `NRF1` and `NRF3`. Under calm conditions, `KEAP1` keeps `NRF2` constitutively degraded (`t½ ~15–20 min`); losing `KEAP1` or mutating `NFE2L2` turns a missing regulator into a permanent cytoprotective shield.',
            'Pathway mutations divide sharply by histology: **`KEAP1` loss-of-function** dominates **lung adenocarcinoma (`~15–20%`, strongly co-mutated with `KRAS` and `STK11`)**, whereas **`NFE2L2` exon 2 gain-of-function mutations** dominate **lung squamous cell carcinoma (`~15–25%`)**, **esophageal squamous carcinoma (`~18%`)**, and **HPV-negative HNSCC (`~14%`)**, alongside **~9% of HCC** and **~8% of urothelial cancers**—serving as oncology’s premier genomic marker of pan-resistance to platinum chemo, radiotherapy, and `PD-1` monotherapy.'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'In healthy cells, a **`KEAP1` homodimer** executes **two-site hinge-and-latch capture**: its two Kelch β-propellers grip `NRF2`’s high-affinity **`ETGE` hinge** (`Kd ~5 nM`) and weaker **`DLG` latch** (`Kd ~1 μM`), positioning seven lysines for `K48` polyubiquitylation and proteasomal turnover. When reactive oxygen species (`ROS`) or electrophiles covalently oxidize reactive thiols on `KEAP1` (`Cys151`, `Cys273`, `Cys288`), the `DLG` latch unhooks so newly synthesized `NRF2` enters the nucleus, pairs with small `MAF` (`sMAF`) proteins on Antioxidant Response Elements (`AREs`), and delivers a temporary protective pulse.',
            'Cancer locks this bunker permanently ON either via `NFE2L2` **`ETGE`** (`E79Q/K`, `T80K`, `G81V`, `E82D`) or **`DLG`** (`D29H`, `L30F`, `G31A`, `R34G/Q`) degron escape mutations, or via `KEAP1` deletions/missense hits (including paradoxical **"super-binder" mutants** `R320Q`/`R470C` that cling tighter to `NRF2` yet fail to hand it to `CUL3`). Accumulated `NRF2` blasts transcription of **`SLC7A11` (`xCT`)**, **`GCLC/GCLM`** (glutathione → `GPX4` ferroptosis shield), **`TXNRD1`**, **`NQO1`**, pentose-phosphate `NADPH` enzymes (`G6PD/PGD`), and **`ABCC1/2`** efflux pumps.'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Rotate the crystal structure (`2FLU`) on the right showing **`KEAP1`’s 6-blade Kelch β-propeller** (`Arg380`, `Arg415`, `Arg483` basic triad) clasping the acidic **`ETGE` hairpin of `NRF2`** (`Glu79`, `Glu82`). Because `NRF2` is an intrinsically disordered `bZIP` transcription factor lacking a rigid binding cavity—and `KEAP1`-deleted tumors lack any ligase to reactivate—direct inhibition failed for decades.',
            'Two structural breaches now exist: (1) chemoproteomics-discovered **covalent allosteric `KEAP1` molecular glues** (Vividion’s **`VVD-130037`**) that modify a reactive cysteine on intact `KEAP1` to super-charge `CUL3`-mediated `NRF2` degradation; and (2) targeting downstream druggable pockets unique to `NRF2`-high tumors, including dual **`mTORC1/2`** kinase pockets, the `Cys274` covalent pocket on `NRF2`-partner **`NR0B1` (`DAX1`)**, and **`NQO1`**’s flavin active site.'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'Hyperactive `NRF2` rewires metabolism and immunity simultaneously. High **`SLC7A11` (`xCT`)** exports 1 intracellular **glutamate** for every 1 **cystine** imported—depleting local T-cell nutrients while draining tumor TCA-cycle glutamate—and co-occurring `KEAP1/STK11` loss skews the TME toward suppressive neutrophils/MDSCs and primary `PD-1` failure despite high TMB.',
            'Three 3rd-degree hooks emerged: (1) **Glutaminase (`GLS1`)** inhibition looked exquisitely lethal in 2D/mouse models (`Romero et al., 2017`) yet failed in humans due to in vivo metabolic plasticity; (2) `NRF2` directly upregulates **`RRAGD` → `mTORC1/2`** anabolic flux, exposing genuine sensitivity to dual `mTORC1/2` blockade in squamous NSCLC; and (3) 10–50× tumor **`NQO1`** overexpression can bioactivate quinone prodrugs into a futile `ROS`/PARP1/`NAD+`-depletion suicide loop if red-blood-cell toxicity can be masked.'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'The `KEAP1/NRF2` clinic delivered two sharp translational lessons. Oral `GLS1` inhibitor **telaglenastat (`CB-839`)** was clean and tolerable yet stopped for interim futility in Phase 2 **`KEAPSAKE`** (Nov 2021) as intact human tumors bypassed `GLS1` via amidotransferases, pyruvate carboxylase, and stromal scavenging. Likewise, `NQO1` prodrug **`ARQ 761`** (`β-lapachone` analogue) halted in Phase 1 due to off-tumor redox cycling in erythrocytes causing dose-limiting **methemoglobinemia and hemolytic anemia**.',
            'Conversely, dual `mTORC1/2` inhibitor **sapanisertib (`TAK-228`)** proved true single-agent efficacy in NCI Phase 2 (**25% ORR**, **8.9-month mPFS** in `NFE2L2`-mutant LUSC vs `0%` in `KRAS/KEAP1` LUAD) before **32% Grade 3 hyperglycemia** and sponsor insolvency paused registration. Today, Vividion/Bayer’s oral covalent glue **`VVD-130037`** is in Phase 1 (`Cancer Discov 2026`) for `KEAP1`-intact `NRF2` tumors, while Synthekine’s engineered `α/β`-biased IL-2 **`STK-012`** (+ pembrolizumab + chemo, `SYNERGY-101`) achieved **50–61% ORR** in notoriously cold `KEAP1/STK11`-mutant NSCLC.'
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 19. ESR1 (ESTROGEN RECEPTOR ALPHA)
  // =========================================================================
  esr1: {
    narrativeBridgeIn:
      'NRF2 showed how an intrinsically disordered transcription factor without a pocket resists direct drugs. Now Driver #19 (ESR1, Estrogen Receptor Alpha) introduces a transcription factor WITH a deep built-in hormone vault—sparking a 50-year drug-engineering epic that delivered medicine’s very first FDA-approved PROTAC degrader in 2026.',
    narrativeBridgeOut:
      'In breast cancer, ERα mutated its Helix-12 hinge to lock its co-activator groove active without estrogen—and oral SERDs and PROTACs pried it open and shredded it. Next, Driver #20 (AR, Androgen Receptor) shows prostate cancer’s even nastier counter-move: splicing the entire hormone-binding pocket clean off!',
    eli5: {
      hook: 'Estrogen Receptor Alpha (ERα)—one of two estrogen receptors inside the nuclear hormone-receptor family—powers ~70% of breast cancers; when estrogen starvation removes its hormone, mutations like Y537S weld its hinged lid permanently ON until oral SERDs and the first-ever PROTAC degrader dismantle it.',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            'Human cells control DNA using roughly **~1,600 transcription factors**, including a **48-member nuclear hormone-receptor superfamily**. **Estrogen Receptor Alpha (`ERα`)**, built from the **`ESR1`** gene, is **1 of 2 estrogen receptors (`ERα` and `ERβ`)** in that 48-member family. Inside breast and uterine cells, `ERα` coordinates hormone-responsive gene programs alongside parallel **`CDK4/6`**, **`PI3K/AKT`**, and **`HER2`/RTK** signaling circuits: when estrogen floats into `ERα`’s keyhole, the receptor snaps ON and promotes regulated tissue growth.',
            '`ERα` is the single most common targeted driver in breast oncology—powering roughly **70% of all breast cancers** (plus **~18% of endometrial** and **~12% of low-grade ovarian cancers**). In untreated early breast cancer, the `ESR1` gene itself is almost never mutated—the mutations show up later (**20–40% of metastatic cases**) specifically after years of estrogen-starvation medicine!'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'In a healthy cell without estrogen, caretaker proteins (`HSP90`) keep `ERα` quiet and unplugged. When **estradiol** slips into `ERα`’s pocket, a hinged trapdoor called **Helix 12** snaps shut over the pocket, forming a tidy landing pad that invites helper proteins to turn on **`Cyclin D1`** and `MYC` growth genes.',
            'For decades, doctors fought `ER+` breast cancer with **aromatase inhibitors** (`letrozole`, `anastrozole`) that empty the body of estrogen. Under that intense starvation, clever tumor cells evolve a one-letter mutation right on Helix 12’s hinge—most famously **`Y537S`** or **`D538G`**. That tiny swap creates an internal magnetic glue bond that **welds Helix 12 shut in the ON position with ZERO estrogen required**—making estrogen-starvation pills instantly useless!'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Rotate the live 3D structure (`7TE7`) on the right to see oral degrader **elacestrant** tucked deep inside blue `ERα`’s steroid pocket, aiming a chemical crowbar tail straight toward red **`Tyr537`** and **`Asp538`** on the Helix 12 lid. The pocket itself is deep and easy to reach—the real puzzle was **lid physics**!',
            'Older drug **tamoxifen** jammed the lid in breast tissue but accidentally nudged growth in the uterus; **fulvestrant** used a long greasy tail to pry the lid open and tag `ERα` for trash disposal, but it dissolved so poorly that patients needed painful thick monthly **castor-oil buttock shots** that still weren’t strong enough to pry open stubborn **`Y537S`**. New **oral SERD pills** bend `Y537S` open by mouth—and **PROTAC degraders (`vepdegestrant`)** skip the lid battle altogether by handcuffing `ERα` straight to an E3 ubiquitin-ligase tagger (**`Cereblon`**) that sends it to the proteasome shredder!'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'Follow the dominoes downward: nonstop `ERα` floods the cell with **`Cyclin D1`**, which powers up **`CDK4/6`** to disable the `RB1` brake, while also talking back and forth with the **`PI3K/AKT`** survival highway (co-mutated in ~40% of `ER+` breast cancers). Meanwhile, estrogen-driven tumors tend to be **immune-cold** and full of peacekeeper `Tregs`, so standard immunotherapy rarely works alone.',
            'That wiring unlocks three powerhouse 3rd-degree combos: pairing an **oral SERD + a `CDK4/6` blocker** (`imlunestrant + abemaciclib`) cuts off both `Cyclin D1` supply and `CDK4/6` action simultaneously; switching early to **`camizestrant`** the moment a blood test (`ctDNA`) spots `ESR1` mutations before scans even worsen (`SERENA-6`); and using catalytic **PROTAC `vepdegestrant`**, where ONE drug molecule destroys dozens of mutant `ERα` switches over and over!'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'The `ESR1` story spans half a century of drug-making mastery. **Tamoxifen** (1977) cut 15-year breast cancer deaths by ~30% (carrying rare blood-clot and uterine-cancer risks), and **aromatase inhibitors** boosted results further (trading joint aches and bone thinning—and selecting `Y537S/D538G`). Intramuscular **fulvestrant** proved destroying `ERα` worked, yet faltered quickly after `CDK4/6` therapy.',
            'Then came the 2023–2026 oral explosion: **elacestrant (`Orserdu`)** became the first FDA-approved oral SERD in 2023 (mild nausea and elevated lipids); brain-crossing **imlunestrant (`Inluriyo`)** won FDA approval in 2025 alone and in **September 2026** paired with `abemaciclib` (doubling control to **11.1 vs 5.5 months** without the brief visual light flashes or slow heart rate seen with **`camizestrant`**); and on **May 1, 2026**, **vepdegestrant (`Veppanu` / `ARV-471`)** made medical history as the **first-ever FDA-approved PROTAC protein degrader** (`VERITAC-2`), knocking down `Y537S/D538G` cleanly with mostly mild fatigue and liver lab checks!'
          ]
        }
      ]
    },
    hs: {
      hook: 'ERα (1 of 2 estrogen receptors within the 48-member nuclear hormone-receptor superfamily) drives ~70% of breast cancers; aromatase-inhibitor starvation selects Y537S and D538G mutations that weld Helix 12 permanently ON—culminating in oral SERDs and May 2026’s first FDA-approved PROTAC, vepdegestrant.',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            'Among the **~1,600 human transcription factors** sits the **48-member nuclear hormone-receptor superfamily**, which includes **2 estrogen receptors (`ERα` and `ERβ`)**. **Estrogen receptor alpha (`ERα`, encoded by `ESR1`)** coordinates breast and uterine transcriptional programs alongside parallel **`CDK4/6`**, **`PI3K/AKT`**, and **`HER2`/RTK** signaling circuits—serving as the foundational target of solid-tumor precision medicine and driving **~70% of all human breast cancers**, **~18% of endometrioid endometrial carcinomas**, and **~12% of low-grade serous/endometrioid ovarian cancers**.',
            'Unlike oncogenes mutated at tumor initiation, `ESR1` ligand-binding domain (`LBD`) mutations appear in **<2% of untreated primary breast tumors**, yet surge to **20–40% of metastatic `ER+/HER2−` breast cancers** (often polyclonally in blood `ctDNA`) under intense Darwinian estrogen deprivation from aromatase inhibitors (`letrozole`, `anastrozole`, `exemestane`).'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'In unstimulated cells, `ERα` sits idle in an `HSP90/HSP70` chaperone complex. When lipophilic **`17β-estradiol (E2)`** slips into its buried `~450 Å³` hydrophobic LBD pocket, a hinged C-terminal lid called **Helix 12 (`H12`)** snaps neatly closed across the cavity—sculpting the **`AF2`** hydrophobic cleft that recruits `SRC-1/2/3` (`NCOA1–3`) and `p300/CBP` coactivators on `FOXA1`-opened chromatin to transcribe **`CCND1` (`Cyclin D1`)**, **`MYC`**, and `IGF1R`.',
            'Under aromatase-inhibitor starvation, hotspot mutations right at the `H11–H12` hinge—chiefly **`Y537S`** (~25–35%) and **`D538G`** (~30–35%)—permanently hijack the switch. Substituting `Ser537` forms a brand-new intramolecular hydrogen bond with **`Asp351`**, thermodynamically welding Helix 12 into the active agonist fold with **zero estrogen required** while imposing a steep energetic penalty that slashes fulvestrant’s potency **10–30×**.'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Inspect the crystal structure (`7TE7`) on the right showing **`ERα` LBD bound to oral SERD elacestrant**, with **`Glu353`** anchoring the steroid core and **`Tyr537`/`Asp538`** marking the Helix 12 hinge. Because the steroid vault is deep and enclosed, `ESR1` is a textbook of **conformational pharmacology** rather than pocket hunting.',
            'SERMs (`tamoxifen`) block `AF2` in breast tissue yet leave N-terminal `AF1` active in endometrium (2–3× uterine cancer risk). First-generation steroidal SERD **fulvestrant** destabilizes Helix 12 cleanly without uterine agonism, but abysmal oral bioavailability (<10%) forced monthly dual-buttock `5 mL` castor-oil intramuscular injections that cap blood levels below what `Y537S` demands. Next-generation **oral SERDs** (`elacestrant`, `imlunestrant`, `camizestrant`) and **CERANs** (`palazestrant`, recruiting `N-CoR` to shut down both `AF1` and `AF2`) pry `Y537S` open orally, while **oral PROTAC `vepdegestrant`** bypasses Helix-12 unfolding physics by physically bridging `ERα` directly to the **`Cereblon (CRBN)`** E3 ubiquitin ligase.'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'Constitutive `ERα` drives **`CCND1` → `CDK4/6` → `RB1` hyperphosphorylation** alongside bidirectional **`IGF1R/IRS1` → `PI3Kα/AKT/mTOR`** cross-talk (`~40%` of `ER+` breast cancers co-harbor `PIK3CA` mutations, and `AKT/mTOR` can phosphorylate `ERα` `AF1` ligand-independently). Meanwhile, luminal `ER+` tumors remain classically **immune-cold** with estrogen-expanded `FOXP3+` Tregs and low TMB.',
            'This network enables three 3rd-degree strategies: (1) **dual oral `SERD + CDK4/6i`** blockade (`imlunestrant + abemaciclib`, cutting off both Cyclin D1 supply and CDK4/6 activity), (2) **catalytic `CRBN` PROTAC destruction** (`vepdegestrant`, where one molecule iteratively degrades dozens of `WT`/`Y537S`/`D538G` receptors), and (3) **precision `ER + PI3Kα/AKT` combos** (`inavolisib`/`capivasertib`) plus proactive `ctDNA`-guided early switching (`SERENA-6`) before resistant clones grow on scans.'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'From **tamoxifen** (~30% 15-year breast mortality reduction; hot flashes, DVT/PE, endometrial risk) and **aromatase inhibitors** (arthralgias, osteoporosis) to IM **fulvestrant** (`CONFIRM`, `mPFS ~1.9–3.8 mo` post-CDK4/6i), the race centered on conquering `Y537S/D538G` orally. **Elacestrant (`Orserdu`, `EMERALD`, FDA Jan 2023)** broke the bioavailability wall (`HR 0.55` in `ESR1`-mut; nausea, dyslipidemia). Brain-penetrant **imlunestrant (`Inluriyo`, `EMBER-3`)** earned FDA approval in **Sep 2025** as monotherapy (`mPFS 5.5 vs 3.8 mo`) and **Sep 2026** with `abemaciclib` (**mPFS `11.1 vs 5.5 mo`** in `ESR1`-mut; diarrhea/fatigue, cleanly lacking photopsia or bradycardia), while **camizestrant** pioneered `ctDNA`-guided switching (`SERENA-6`, reversible **photopsia** visual flashes and asymptomatic sinus **bradycardia**).',
            'The crowning milestone arrived **May 1, 2026**, when Arvinas/Pfizer’s **vepdegestrant (`Veppanu` / `ARV-471`)** became the **first-ever FDA-approved PROTAC degrader** based on Phase 3 `VERITAC-2` (`NEJM 2025`), delivering >80–90% ER knockdown cleanly in `ESR1`-mutant mBC (mild fatigue, `AST/ALT` elevations, low-grade `QTc`; low discontinuation)—while `ESR1`-wildtype escape (`ESR1` loss, `HER2-low`, `MAPK/FGFR`, luminal-to-basal drift) remains the next frontier.'
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 20. AR (ANDROGEN RECEPTOR)
  // =========================================================================
  ar: {
    narrativeBridgeIn:
      'In ESR1, breast cancer welded its hormone lid shut to survive estrogen starvation. Now Driver #20 (AR, the Androgen Receptor) shows prostate cancer’s even bolder survival playbook—multiplying its receptor copies, hijacking steroid pills, and finally sawing its entire hormone pocket clean off as AR-V7.',
    narrativeBridgeOut:
      'From hormone receptors we jump to the very first genetic lesion ever linked to human cancer—and the founding origin story of precision oncology. Turn to Driver #21: BCR-ABL and the Philadelphia chromosome.',
    eli5: {
      hook: 'The Androgen Receptor (AR)—1 of 48 human nuclear hormone receptors—powers >95% of prostate cancers; when hormone blockade starves it, tumors either copy it 50 times, hijack other steroids, or saw off the whole drug pocket completely as AR-V7.',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            'Out of roughly **~1,600 human transcription factors**, the **Androgen Receptor (`AR`)** is **1 of the 48 nuclear hormone receptors** (alongside the glucocorticoid receptor `GR`, progesterone receptor `PR`, and estrogen receptors `ERα`/`ERβ`). Inside healthy prostate cells, `AR` operates alongside parallel **`PI3K/PTEN`**, **`MAPK`**, and **DNA-repair** pathways: when testosterone (or its super-charged cousin **`DHT`**) docks inside `AR`’s pocket, `AR` enters the nucleus to guide normal prostate maintenance, survival, and `PSA` production.',
            'Over **95% of all prostate cancers** start out intensely dependent on `AR` (and `AR` also drives **~15% of triple-negative breast cancers** in the `LAR` subtype and **~75% of rare salivary duct cancers**). Even when doctors lower testosterone to nearly zero with hormone therapy, returning prostate tumors almost never give up on `AR`—instead, they pull off astonishing molecular stunts to keep `AR` firing anyway.'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'In a healthy prostate cell, unattached `AR` waits quietly outside the nucleus wrapped in caretaker blankets (`HSP90`). Once an enzyme converts testosterone into ultra-strong **`DHT`**, `DHT` snaps into `AR`’s pocket, folds its two ends together, and escorts `AR` straight onto DNA.',
            'Under testosterone starvation, prostate cancer unleashes **three wild escape tricks**: first, half of advanced tumors **photocopy the `AR` gene 10–50×** so it catches microscopic scraps of hormone; second, pocket mutations (`L702H`, `T878A`, `F877L`) widen the lock so **steroid helper pills like prednisone**—or even older `AR`-blocking drugs!—accidentally turn `AR` ON; and third, **20–30%** of resistant tumors splice out the entire drug pocket to build **`AR-V7`**, a stubby always-on motor with **nowhere for hormone pills to land**!'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Spin the 3D crystal structure (`2AM9`) on the right to see green **testosterone** buried completely inside blue `AR`’s 12-helix steroid vault—with red hotspot residues (`Thr877`/`T878A`, `His874`/`H875Y`, `Trp741`/`W742C`) lining the inner walls. That deep pocket made standard `AR` blocker pills easy to build, yet exposed a sneaky **brain-border trap**: older blockers like **enzalutamide** slipped into the brain and accidentally jammed calming `GABA-A` switches, causing fatigue, falls, and rare seizures!',
            'Chemists fixed the brain trap with **darolutamide**, sculpting a more water-friendly shape that **bounces off the blood–brain barrier** for placebo-clean safety! Meanwhile, **`AR-V7`** remains the hardest shape in prostate cancer: once the tumor saws off this entire 3D pocket, all that remains is a floppy noodle tail (`NTD`), forcing doctors to attack a totally different target on the tumor cell’s outer membrane!'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'Inside the cell, `AR` drives `PSA`, fat-building energy metabolism, DNA-repair helpers (explaining why blocking `AR` boosts radiation and `PARP` pills!), and—crucially—a bright surface flag called **`PSMA`** that sits on **>85% of advanced prostate cancers** and actually lights up **even brighter** when `AR` is blocked! Outside the cell, bone metastases soak in `TGF-β` and blocker cells, turning prostate cancer into an **immune desert** where `Keytruda` alone fails.',
            'That `PSMA` flag unlocked the ultimate **3rd-degree bypass around `AR-V7`**: instead of wrestling a pocketless `AR-V7` inside the nucleus, engineers bolt tiny **radioactive homing warheads** onto `PSMA`-seeking molecules (**`Pluvicto`** and next-generation **`225Ac` alpha antibodies**) or **protease-masked T-cell engagers (`JANX007`)** that shatter `AR-V7+` tumor cells directly from the outside!'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'Prostate oncology is a masterclass in four parallel engineering ladders. **Abiraterone** shuts off backup hormone factories (`CYP17A1`, requiring prednisone to prevent high blood pressure/low potassium—which ironically breeds prednisone-activated `L702H`). **Enzalutamide** and **apalutamide** added years of survival yet crossed into the brain (fatigue, falls, ~0.5–1% seizures on enzalutamide), until brain-excluded **darolutamide (`Nubeqa`)** matched their survival punch with virtually zero added seizures or brain fog.',
            'Next came oral **PROTAC degraders** (`luxdegalutamide` / `ARV-766`, shredding wild-type and `L702H/T878A` mutants cleanly) and **radiopharmaceuticals**: **`177Lu-PSMA-617` (`Pluvicto`)** beat standard care in `VISION` regardless of `AR-V7` (causing dry mouth because tiny molecules slip into salivary glands), while giant full-antibody alpha-emitters (**`225Ac-J591` / `CONV01-α`**) are too big to enter salivary glands or kidneys—sparing dry mouth while using split dosing to protect bone marrow! The ultimate late escape? Losing `RB1 + TP53` to morph into `AR`-null, `PSMA`-low neuroendocrine cancer (`NEPC`).'
          ]
        }
      ]
    },
    hs: {
      hook: 'AR (1 of 48 human nuclear hormone receptors) drives >95% of prostate cancers even after castration—evolving enhancer amplification, steroid-hijacking LBD mutants, and LBD-deleted AR-V7 that force engineers toward BBB-excluded blockers, PROTACs, and PSMA radiopharma.',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            'The **Androgen Receptor (`AR` / `NR3C4`)** is **1 of the 48 human nuclear hormone receptors** (alongside glucocorticoid `GR`, progesterone `PR`, and estrogen `ER` receptors, out of **~1,600 total human transcription factors**). In prostate epithelium, `AR` works alongside parallel **`PI3K/PTEN`**, **`MAPK`**, and **DNA-repair** pathways—and acts as the dominant lineage-survival driver in **>95% of prostate adenocarcinomas**, alongside **~15% of triple-negative breast cancers** (luminal androgen receptor, `LAR` subtype) and **~75% of rare salivary duct carcinomas**.',
            'Crucially, prostate cancer rarely begins with an `AR` mutation—it begins addicted to wild-type `AR`. Yet when androgen deprivation therapy (`ADT`) depletes testicular testosterone, returning **metastatic castration-resistant prostate cancer (`mCRPC`)** almost always obsessively reactivates `AR` through **`AR` gene/enhancer amplification (~50–60%)**, **`LBD` point mutations (~15–20%)**, or **`AR-V7` splice variants (~20–30%)**.'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'In healthy prostate epithelium, apo-`AR` rests in the cytoplasm bound to `HSP90/HSP70/FKBP52`. Intracellular `5α-reductase` converts testosterone into 5–10× more potent **`DHT`**, which snaps Helix 12 shut, drives an intramolecular N/C-terminal fold, exposes the nuclear localization signal, and sends `AR:AR` homodimers onto DNA alongside `FOXA1` and `HOXB13` to transcribe `KLK3` (`PSA`), `TMPRSS2`, DNA-repair genes, and `FOLH1` (`PSMA`).',
            'Under `ADT` and `AR`-pathway inhibitors, tumors deploy four Darwinian counter-moves: (1) amplifying `AR` and its `650-kb` upstream enhancer 10–50× to feed on picomolar adrenal/intratumoral androgens (`CYP17A1`/`AKR1C3`); (2) **`LBD` promiscuity mutants**—**`L702H`** (activated by co-dosed prednisone/cortisol!), **`T878A`/`H875Y`** (progesterone/estrogen), and **`F877L`** (converting enzalutamide/apalutamide into agonists); (3) **cryptic exon-3 splicing into `AR-V7`**, deleting exons 4–8 (the entire `LBD`) so the remaining `NTD + DBD` fires constitutively with zero sensitivity to any `LBD` drug; and (4) **`GR` (`NR3C1`) bypass** or `RB1/TP53`-loss transdifferentiation into `AR`-null **neuroendocrine prostate cancer (`NEPC`)**.'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Inspect the crystal structure (`2AM9`) on the right showing **human `AR` LBD bound to testosterone**, with promiscuity hotspots **`Thr877` (`T878A`)**, **`His874` (`H875Y`)**, and **`Trp741` (`W742C`)** lining the buried `~550 Å³` cavity. While the deep pocket made competitive antagonism straightforward, medicinal chemists had to conquer three distinct physical walls.',
            'First, lipophilic thiohydantoins (`enzalutamide`, `apalutamide`) crossed the blood–brain barrier and antagonized CNS **`GABA-A`** chloride channels (seizures, falls, cognitive fog)—solved by Orion/Bayer’s more polar pyrazole **darolutamide** (`~10×` lower brain-to-plasma ratio). Second, first-generation `CRBN` PROTAC `bavdegalutamide` (`ARV-110`) missed `L702H`, prompting redesigned **`luxdegalutamide` (`ARV-766`)** to degrade `WT + L702H/T878A/H875Y`. Third, because **`AR-V7`** deletes the entire `LBD` leaving only an intrinsically disordered `~530-aa` `NTD`, direct `AR-V7` pills remain elusive—pivoting engineers to surface `PSMA`.'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'First-degree `AR` output sustains `PSA`/`TMPRSS2–ERG`, de novo `SREBP1/FASN` lipogenesis, and homologous-recombination DNA repair (explaining clinical synergy between `AR` blockade and radiation or `PARP` inhibitors). Meanwhile, bone-marrow `TGF-β` and suppressive myeloid/MDSC niches make `mCRPC` a classic **immune desert** refractory to single-agent `PD-1`.',
            'The crown-jewel 3rd-degree hook is **`FOLH1` (`PSMA`)**: expressed on **>85% of `mCRPC`** and upregulated acutely upon `AR` blockade, `PSMA` continuously internalizes bound payloads—allowing **radioligands (`177Lu-PSMA-617`, `225Ac-J591`)** and **tumor-protease-masked `PSMA × CD3/CD28` T-cell engagers (`JANX007`/`JANX014`)** to annihilate `AR`-amplified and `AR-V7+` tumors without ever touching the `AR` pocket.'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            '**Abiraterone** (`COU-AA-301`, OS `14.8 vs 10.9 mo`, `HR 0.65`) proved intratumoral androgen synthesis matters (requiring prednisone for mineralocorticoid hypertension/hypokalemia). **Enzalutamide** (`AFFIRM`, OS `18.4 vs 13.6 mo`; fatigue, falls, **~0.5–1% `GABA-A` seizures**) and **apalutamide** (`SPARTAN`, rash, hypothyroidism) transformed every prostate stage—before BBB-excluded **darolutamide (`Nubeqa`, `ARAMIS` `HR 0.69` & `ARASENS`)** delivered full survival efficacy with **zero increased seizures, falls, or cognitive impairment versus placebo**.',
            'Beyond small antagonists, next-generation oral PROTAC **luxdegalutamide (`ARV-766`)** is in Phase 2 combinations with `Pluvicto` and abiraterone, while **`177Lu-PSMA-617` (`Pluvicto`, `VISION` OS `15.3 vs 11.3 mo`)** proved blockbuster `AR-V7`-independent radiopharma (at the cost of **~39% dry mouth/xerostomia** from small-molecule salivary uptake). Pure physics-of-scale engineering now powers **`225Ac-J591` / `CONV01-α`**: at `~150 kDa` (`~15 nm`), a full IgG antibody cannot filter into salivary glands or renal tubules—eliminating dry mouth while using split dosing to manage marrow thrombocytopenia.'
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 21. BCR-ABL1 (PHILADELPHIA CHROMOSOME)
  // =========================================================================
  bcr_abl: {
    narrativeBridgeIn:
      'Having explored nuclear hormone switches, we now visit the founding milestone of all targeted cancer therapy: Driver #21 (BCR-ABL)—the chromosomal swap that launched Gleevec in 2001 and wrote the entire four-generation playbook of kinase structural engineering.',
    narrativeBridgeOut:
      'BCR-ABL proved that when a tumor slams the front ATP door shut with a gatekeeper mutation, finding an allosteric back-door pocket (STAMP) wins the race cleanly. Next, Driver #22 (NF2 / YAP / TEAD) takes that exact hidden-pocket genius to crack a previously undruggable organ-size transcription factor.',
    eli5: {
      hook: 'The Philadelphia chromosome rips off ABL1’s natural lipid safety latch to ignite leukemia—launching a 25-year race from Gleevec through front-door resistance to STAMP allosteric asciminib, which sneaks around and locks the engine’s back door shut!',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            'Inside healthy blood cells, **`ABL1`** is **1 of 2 `ABL`-family non-receptor tyrosine kinases** (`ABL1` and `ABL2`, out of **~32 human non-receptor tyrosine kinases** and **~518 total protein kinases**). Normally, `ABL1` toggles quietly inside the cytoplasm alongside parallel **`JAK/STAT`**, **`RAS/MAPK`**, and **`PI3K/AKT`** blood-cell signaling circuits. In 1960, scientists in Philadelphia spotted a strange shrunken chromosome inside leukemia white blood cells—the very first genetic fingerprint of cancer ever discovered—where broken chromosomes `9` and `22` (`t(9;22)`) had swapped pieces, welding **`BCR`** onto **`ABL1`** to lock its kinase motor permanently ON as **`BCR-ABL`**.',
            'That single fused engine drives **~95% of Chronic Myeloid Leukemia (`CML`)** and **~20–30% of adult Acute Lymphoblastic Leukemia (`Ph+ ALL`)**. Before the year 2001, `CML` was nearly always fatal within 3–5 years; today, targeted pills against `BCR-ABL` let most patients live a **near-normal lifespan**—and nearly half of deep responders can eventually stop taking pills altogether!'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'Normally, healthy `ABL1` is kept safely turned OFF by one of biology’s slickest built-in padlocks: a greasy tail at its front end (called a **myristoyl tail**) tucks right into a hidden groove on the **underside of the engine**, snapping two regulatory shields (`SH3` and `SH2`) shut over the motor until the cell briefly needs it.',
            'The chromosome `9;22` swap **chops off that greasy safety tail** and glues on `BCR`’s sticky four-way connector! Four `BCR-ABL` motors immediately clump together inside blood stem cells, sparking nonstop to flood the bone marrow with white blood cells. When first-generation ATP-competitive pills plug the fuel intake, resistant leukemia cells evolve a notorious **gatekeeper mutation (`T315I`)**—bolting a bulky bump across the front door that blocks every first- and second-generation ATP-site pill.'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Rotate the iconic 3D crystal structure (`2HYY`) on the right to see **imatinib (Gleevec)** wedged deep inside blue `ABL1`’s inactive fuel channel right past red **`Thr315`**. Imatinib worked so safely because it waited for `ABL1` to flip into a rare resting shape (`DFG-out`) that most other body kinases don’t show.',
            'When `Thr315` mutates into bulky **`Ile315` (`T315I`)**, it acts like a steel grate bolted across the front intake. Third-generation **ponatinib** squeezed a razor-thin rigid rod past `Ile315`, but that skinny shape also jammed healthy blood-vessel enzymes—causing heart attacks and strokes. Learning from that vascular toxicity, chemists engineered **`STAMP` allosteric asciminib (`Scemblix`)**: ignore the crowded front door completely, mimic `ABL1`’s **missing natural lipid tail**, and **lock the untouched back-door groove shut**!'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'Inside leukemia cells, `BCR-ABL` flips on **`STAT5`** (turning on anti-death shields `BCL-XL` and `MCL1`), plus `RAS/MAPK` and `PI3K/AKT`, letting myeloid cells multiply without any outside growth signals. A tiny pocket of sleepy leukemia stem cells can still hide quietly inside bone-marrow niches—which is why hitting the leukemia hard and early matters so much.',
            'Here is the coolest 3rd-degree engineering trick in all of kinase biology: because the **front fuel door (`ATP` site)** and the **back-door lipid groove (`STAMP` site)** sit on completely opposite sides of `BCR-ABL`, pairing **asciminib** with a front-door pill clamps BOTH doors shut at once—making it virtually impossible for a leukemia cell to mutate both locks simultaneously!'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            '`BCR-ABL` wrote the entire iterative textbook of targeted oncology. In 2001, first-generation ATP-competitive **imatinib (`Gleevec`)** delivered **83.3% 10-year survival** with mild puffiness and cramps. Second-generation ATP-site **dasatinib** (risking lung fluid buildup) and **nilotinib** (risking artery narrowing and blood-sugar spikes) drove faster, deeper remissions yet still bounced off **`T315I`**.',
            'Third-generation **ponatinib** finally crushed `T315I` (**70% response**) at the steep cost of **blood-vessel clots (~25–31% early on)**, forcing smart dose step-downs once leukemia dropped (`OPTIC`). Learning from those front-door steric and vascular limits, chemists built **`STAMP` allosteric asciminib (`Scemblix`)**, which conquered BOTH `T315I` and newly diagnosed `CML` (`ASC4FIRST`, FDA approved Oct 2024: **67.7% vs 49.0% deep 1-year response**) with **far fewer severe side effects or stoppages** (`4.5% vs 11.1%`)—helping more patients reach **Treatment-Free Remission** (living drug-free!) while restored T-cells and NK-cells keep tiny leftovers in check.'
          ]
        }
      ]
    },
    hs: {
      hook: 'The Philadelphia chromosome t(9;22) strips away ABL1’s N-terminal myristoyl auto-inhibitory latch—launching precision oncology’s 25-year blueprint from Gleevec through the T315I gatekeeper to the allosteric STAMP inhibitor asciminib.',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            '**`ABL1`** is **1 of 2 `ABL`-family non-receptor tyrosine kinases** (`ABL1` and `ABL2`, out of **~32 human non-receptor tyrosine kinases** and **~518 total protein kinases**), normally toggling quietly inside hematopoietic cells alongside parallel **`JAK/STAT`**, **`RAS/MAPK`**, and **`PI3K/AKT`** signaling circuits. **`BCR-ABL1`**—the genesis chapter of targeted cancer medicine—arises when a reciprocal translocation between chromosomes 9 and 22 (**`t(9;22)(q34;q11)`**, the **Philadelphia chromosome**) fuses `BCR` onto `ABL1` to create a constitutively active cytoplasmic kinase.',
            'It is the truncal founding driver in **~95% of Chronic Myeloid Leukemia (`CML`, p210 isoform)** and **~20–30% of adult Acute Lymphoblastic Leukemia (`Ph+ ALL`, predominantly p190 isoform)**. Without therapy, chronic-phase `CML` acquires secondary mutations (`TP53`, `RUNX1`, `ASXL1`, `IKZF1`) and progresses to fatal acute blast crisis within 3–5 years; with modern TKIs, `CML` patients achieve near-normal life expectancy.'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'Wild-type `c-ABL1` stays strictly auto-inhibited through an elegant lipid latch: an N-terminal **14-carbon myristoyl tail** inserts deep into a hydrophobic C-lobe pocket, bending helix `αI` so the `SH3` and `SH2` domains clamp tightly against the back of the kinase domain until transient DNA-damage or cytoskeletal cues release it.',
            'The `t(9;22)` translocation **deletes that N-terminal myristoyl cap** and replaces it with **`BCR`’s coiled-coil tetramerization domain** plus **`Tyr177`** (a direct `GRB2` docking site). Forced into constitutive homotetramers, `BCR-ABL1` trans-autophosphorylates `Tyr412` nonstop, firing **`STAT5`**, **`RAS/MAPK`**, **`PI3K/AKT`**, and **`CRKL`** continuously. Under ATP-site TKI pressure, clones escape via P-loop mutations (`Y253H`, `E255K/V`) or the infamous **`T315I` gatekeeper** (~15–20% of TKI-resistant `CML`), which breaks an essential hydrogen bond and blocks all first- and second-generation ATP-competitive inhibitors.'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Examine the crystal structure (`2HYY`) on the right showing **human `ABL1` in its inactive `DFG-out` conformation bound to imatinib (`STI-571`)**, with **`Thr315`** guarding the back pocket, **`Glu255`** on the P-loop, and **`Asp381`** marking the `DFG` flip. `BCR-ABL1` taught oncology three foundational structural laws: (1) **Type-II `DFG-out` selectivity (`imatinib`)** spared `SRC` kinases, whereas **Type-I `DFG-in` (`dasatinib`)** boosted potency 300× at the cost of `SRC/PDGFR`-driven pleural effusions (~28%).',
            '(2) **The `T315I` gatekeeper wall:** **ponatinib** threaded a rigid, slender carbon–carbon **triple bond (ethynyl linker)** past bulky `Ile315`, but that sleek scaffold also inhibited vascular `VEGFR2/FGFR/TIE2`, triggering severe arterial thrombosis. (3) **Allosteric `STAMP` mastery (`asciminib`):** Because `ABL1`’s C-lobe **myristoyl pocket** is virtually unique across the entire ~518-kinase human kinome, mimicking the missing myristoyl tail restores native `SH3/SH2` clamping with surgical selectivity and **zero steric overlap with `T315I`**!'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'Direct `STAT5` phosphorylation induces anti-apoptotic **`BCL-XL` and `MCL1`**, while `BCR Tyr177 → GRB2–GAB2–SOS` ignites `RAS–ERK` and `PI3K–AKT`, and `CRKL` disrupts bone-marrow adhesion. Untreated `CML` also expands `Ph+` `MDSCs` and upregulates `PD-L1`, while a tiny pool of quiescent `CD34+CD38−` **leukemic stem cells (`LSCs`)** survives TKI therapy via marrow-niche signals (`Wnt/β-catenin`, `BCL2`).',
            'Two 3rd-degree strategies push `CML` toward functional cure: **dual-pocket allosteric + ATP clamping** (pairing `STAMP` **asciminib** with an ATP-site TKI forces escape to require simultaneous mutations in two distant pockets, since myristoyl-pocket escape mutants `A337V/P465S/V468F` remain ATP-sensitive!), and driving ultra-rapid **Deep Molecular Response (`MR4.5`, `BCR-ABL1 ≤0.0032%`)** so **~40–50%** of eligible patients achieve durable **Treatment-Free Remission (`TFR`)** backed by restored endogenous T/NK surveillance.'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'First-generation ATP-competitive **imatinib (`Gleevec`, `IRIS`, FDA 2001)** launched targeted oncology with **83.3% 10-year OS** and mild edema/cramps. Second-generation ATP-site **dasatinib (`DASISION`)** and **nilotinib (`ENESTnd`)** deepened molecular remissions (`5-yr MMR 76% vs 64%`) yet introduced chronic organ toxicities (**dasatinib:** ~28% pleural effusions, rare pulmonary arterial hypertension; **nilotinib:** ~10–16% arterial occlusive events, `QTc`, hyperglycemia, fasting dosing) and failed against `T315I`.',
            'Third-generation **ponatinib (`PACE`)** conquered `T315I` (**70% MCyR**) yet carried a black-box warning for **arterial occlusive MI/stroke (~25–31% cumulative in `PACE`)**, requiring response-guided dose reduction (`45 → 15 mg` in `OPTIC`). Learning from those front-pocket steric and vascular trade-offs, chemists built the **`STAMP` allosteric inhibitor asciminib (`Scemblix`)**, winning 3L+/`T315I` approval (`ASCEMBL`, doubling 24-wk MMR `25.5% vs 13.2%`) and **Oct 2024 1L `CML` approval (`ASC4FIRST`, `NEJM 2024`: 48-wk MMR `67.7% vs 49.0%`)** with milder cytopenias/lipase elevations and fewer than half the discontinuations (`4.5% vs 11.1%`) of standard ATP-site TKIs.'
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 22. NF2 / YAP1 / TEAD (HIPPO PATHWAY)
  // =========================================================================
  nf2_yap_tead: {
    narrativeBridgeIn:
      'BCR-ABL showed the magic of finding a hidden allosteric lipid pocket on a kinase. Driver #22 (NF2 / YAP / TEAD) takes that exact same discovery to crack one of cancer’s most famous "undruggable" transcription switches—the Hippo organ-size pathway.',
    narrativeBridgeOut:
      'Hippo/TEAD revealed how intermittent dosing schedules can solve an on-target kidney safety wall while unlocking combination therapy against drug-tolerant persisters. Next, Driver #23 (KIT / PDGFRA) returns to receptor kinases to show how one patient’s tumors can split into two incompatible structural shapes at the exact same time.',
    eli5: {
      hook: 'Losing the NF2 contact-sensing scaffold unleashes floppy YAP onto TEAD to drive mesothelioma and help lung/pancreatic cancers hibernate during therapy—cracked by plugging a secret grease tunnel hidden inside TEAD!',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            'How does your liver or lung lining know when to stop expanding once cells touch shoulder-to-shoulder? Tissues coordinate growth across multiple parallel control circuits—including **`WNT`**, **`MAPK`**, **`PI3K/AKT`**, and **`RB1`/`TP53`** checkpoints—alongside a dedicated mechanosensing circuit called the **Hippo pathway**. At the cell membrane where neighbors touch, an upstream cytoskeleton scaffold named **`NF2` (Merlin)** feeds the Hippo kinase relay (**`MST1/2 → LATS1/2`**), which holds **2 sibling transcriptional co-activators (`YAP1` and `TAZ` / `WWTR1`)** outside the nucleus so they cannot switch on their **4 `TEAD1–4` DNA-binding partners**.',
            'When cancer smashes that `NF2` scaffold, it unleashes runaway **`YAP/TAZ + TEAD`** gene activation! That genetic break drives **~40–50% of malignant pleural mesothelioma** (a tough chest-lining cancer, with ~70% missing Merlin protein), **~100% of NF2 nerve-sheath schwannomas**, **~50% of meningiomas**, and **>90% of a rare blood-vessel sarcoma (`EHE`)**. Even sneakier: **lung and pancreatic cancers with intact `NF2`** flip on `YAP/TEAD` on purpose to hibernate and survive `EGFR` or `KRAS` pills!'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'In healthy packed tissue, Merlin (`NF2`) wakes up a two-step brake relay (`MST1/2 → LATS1/2`) that stamps tags onto `YAP1` and `TAZ`, chaining them in the cytoplasm so DNA-bound **`TEAD`** stays switched OFF. One vital everyday detail: healthy **kidney filter cells (podocytes)** quietly need a tiny baseline trickle of `YAP/TEAD` to keep their microscopic strainers tight!',
            'When `NF2` or `LATS1/2` breaks—or when targeted `EGFR`/`KRAS` pills put a tumor under heavy stress—`YAP1` and `TAZ` flood into the nucleus and wrap tightly around **`TEAD1–4`**. Together they switch on anti-death shields (`survivin`, `SLUG`, `AXL`), stiff scar-matrix proteins (`CTGF`, `CYR61`), and `PD-L1`—creating stubborn **"drug-tolerant persister" cells** that shrug off targeted therapy until permanent resistance mutations arise.'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Spin the 3D crystal structure (`6GE3`) on the right and look at gray **`YAP1`** wrapping around blue **`TEAD4`** like a **wet shoelace draped across a flat surfboard**. For ten years, drug hunters stared at that huge, flat contact area and called the Hippo pathway completely undruggable.',
            'Then crystallographers spotted a jaw-dropping secret: buried right inside the middle of the `TEAD` surfboard sits a **deep, greasy lipid tunnel** (holding teal fatty acid next to red **`Cys367`**)! `TEAD` needs that internal grease stick to stay sturdy—so small pills (**`VT3989`**) slip straight into that tunnel, kick the grease out, and make `YAP` fall off! Meanwhile, a rival pill (**`IAG933`**) wedges directly into the tightest grip spot on the outer surface (`Tyr429`) to pry `YAP` off from outside!'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'Follow the dominoes: nuclear `YAP–TEAD` stiffens the surrounding collagen mesh (`CTGF`/`CYR61`), and that physical stiffness pushes even MORE `YAP` into the nucleus in a vicious feedback loop—while summoning suppressive myeloid cells (`CXCL5`/`CCL2`) and hanging `PD-L1` stop signs on the tumor surface. In lung/pancreatic cancers, `YAP–TEAD–SLUG` shuts off a cell-death trigger called `BMF` so tumors survive `osimertinib` or `KRAS` pills.',
            'Two huge 3rd-degree breakthroughs unlocked the clinic in 2025–2026. First, because continuous `TEAD` blocking gently loosens those healthy **kidney podocyte filters** (letting protein leak into urine—**albuminuria**), giving long-lasting `VT3989` on a smart **2-weeks-on / 2-weeks-off** schedule guided by simple urine checks (`UACR`) slashed protein leak nearly fivefold while keeping tumors shrinking! Second, pairing `TEAD` pills with `EGFR` or `RAS(ON)` pills kills the dormant persister cells before relapse begins.'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'The Hippo clinical race delivered crystal-clear engineering lessons in 2024–2026. First, Ikena’s narrow `TEAD1`-only pill (**`IK-930`**) tried to dodge kidney protein leak by blocking just one of the four `TEAD` siblings—yet halted in 2024 because tumors easily switched over to backup siblings **`TEAD2`, `TEAD3`, and `TEAD4`**!',
            'Balanced **pan-TEAD** inhibitors won decisively. Vivace’s central-pocket blocker **`VT3989`** (`Nature Medicine`, Oct 2025) delivered **32% tumor shrinkage**, **86% disease control**, and **10-month median control** in tough, heavily pretreated mesothelioma (where salvage chemo gets just 5–8%!)—with intermittent `2-on/2-off` dosing slashing kidney albuminuria from **22.2% down to 4.9%** and zero permanent kidney injury! Novartis’s outer-surface PPI disruptor **`IAG933`** also proved clean single-agent responses (**16.6% ORR**, low severe side effects) and is now racing alongside `VT3989` into Phase 3 mesothelioma and `EGFR`/`KRAS` persister-eradicating combinations.'
          ]
        }
      ]
    },
    hs: {
      hook: 'Losing the NF2 (Merlin) contact-inhibition scaffold—or activating YAP/TEAD adaptively under EGFR/KRAS blockade—drives mesothelioma and drug-tolerant persisters, cracked in 2025–2026 via TEAD’s central palmitate pocket and UACR-guided intermittent dosing.',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            'Organ size and contact inhibition are governed by parallel growth circuits—including **`WNT`**, **`MAPK`**, **`PI3K/AKT`**, and **`RB1`/`TP53`** checkpoints—alongside the **`Hippo` mechanosensing pathway**. At cell–cell adherens junctions, the upstream membrane-cytoskeleton scaffold **Merlin (`NF2`)** feeds the `Hippo` kinase cascade (**`MST1/2 → LATS1/2`**), which restrains the **2 paralogous transcriptional co-activators `YAP1` and `TAZ` (`WWTR1`)** from partnering with their **4 `TEAD1–4` DNA-binding partners**. Losing `NF2` flips a missing upstream scaffold into relentless nuclear **`YAP1/TAZ–TEAD1–4`** transcription.',
            'Genetically, Hippo loss drives **~40–50% of malignant pleural mesothelioma** (~70% Merlin IHC-deficient; plus ~10–15% `LATS1/2` loss), **~100% of NF2 schwannomas**, **~50% of meningiomas**, **>90% of epithelioid hemangioendothelioma (`EHE`, `WWTR1–CAMTA1` or `YAP1–TFE3` fusions)**, **~12% of papillary/unclassified RCC**, and **~15% of HNSCC/cervical SCC** (`11q22 YAP1` amplification/`FAT1` loss). Equally crucial, **non-genetic adaptive `YAP/TEAD` activation** drives **drug-tolerant persister (`DTP`)** escape in `EGFR`-mutant NSCLC and `KRAS`-mutant PDAC/NSCLC/CRC.'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'In confluent normal tissues, cortical **Merlin (`NF2`)** recruits `MST1/2–SAV1` → **`LATS1/2–MOB1`**, which phosphorylates `YAP1` (`Ser127`, docking `14-3-3`; `Ser381`, priming `SCFβ-TrCP` degradation) and `TAZ` (`Ser89`), leaving DNA-bound `TEAD1–4` paired with the repressor **`VGLL4`**. Notably, healthy adult **kidney glomerular podocytes** require tonic low-level `YAP/TEAD` signaling to maintain slit-diaphragm cytoskeletal integrity.',
            'When `NF2/LATS1-2` is lost, `YAP1/TAZ` fusions evade phosphorylation, or `EGFR`/`KRAS` inhibition triggers mechanotransduction remodeling, nuclear `YAP1/TAZ` displace `VGLL4` from **auto-palmitoylated `TEAD1–4`** and partner with `AP-1` on enhancers to drive **`CTGF` (`CCN2`)**, **`CYR61` (`CCN1`)**, **`AXL`**, **survivin (`BIRC5`)**, **`SLUG` (`SNAI2`, repressing pro-apoptotic `BMF`)**, and **`CD274` (`PD-L1`)**.'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Inspect the crystal structure (`6GE3`) on the right showing **`TEAD4` bound to `YAP1`** across an expansive, flat `~1,300 Å²` protein–protein interface (`Interfaces 1–3`)—and look straight inside `TEAD4`’s core to spot the deep **`~500 Å³` hydrophobic central lipid cavity** surrounding conserved auto-palmitoylation cysteine **`Cys367`** (`Cys359` in `TEAD1`).',
            'Structural biology cracked Hippo through two orthogonal pockets: (1) **Allosteric Central Palmitate Pocket (`VT3989`):** Small molecules displace the self-attached S-palmitoyl fatty acid (`Chan et al., 2016`), destabilizing `TEAD`’s fold and collapsing `YAP/TAZ` transcription cleanly; and (2) **Direct Interface-3 `Ω`-Loop PPI Pocket (`IAG933`, near `Tyr429`):** Physically wedges `YAP` and `TAZ` off `TEAD`’s outer surface without touching palmitate. Clinical trials revealed that **isoform balance plus PK schedule**—not just binding affinity—governs the therapeutic window.'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'First- and second-degree `YAP/TEAD` outputs drive a fibrotic feed-forward loop (`CTGF/CYR61` stiffen collagen → `RhoA/F-actin` suppresses `LATS1/2` → more nuclear `YAP`), recruit `CXCR2+` MDSCs/M2 macrophages (`CXCL5`/`CCL2`/`CSF1`), upregulate `PD-L1`, promote `SCLC-Y` plasticity (losing `DLL3`), and lock `EGFR`/`KRAS`-treated tumors into dormant **drug-tolerant persisters (`Kurppa et al., 2020`)**.',
            'Two 3rd-degree translational breakthroughs turned Hippo into a live clinical weapon: (1) **Intermittent `UACR`-guided pan-TEAD dosing** leverages `VT3989`’s ~9-day half-life (`2-weeks-on / 2-weeks-off`) to give kidney podocytes periodic recovery while maintaining deep `CTGF/CYR61` shutdown in tumors; and (2) **combining `TEAD` blockers with `osimertinib` or `pan-RAS(ON)` `daraxonrasib`** prevents `YAP/SLUG`-mediated `BMF` repression, converting cytostatic persisters into deep apoptosis.'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'Three clinical programs wrote the Hippo translational playbook in 2024–2026. Ikena’s `TEAD1`-selective **`IK-930`** tried to spare podocyte proteinuria by avoiding `TEAD2–4`, yet halted in 2024 due to weak monotherapy efficacy—proving tumors readily bypass single-isoform blockade through **`TEAD2/3/4` redundancy**.',
            'Vivace’s oral pan-TEAD palmitate-pocket blocker **`VT3989`** (`Nature Medicine`, Oct 2025; `N=172`) delivered **26% ORR** at optimized doses, rising to **32% ORR, 86% DCR, and 10-month mPFS** in salvage mesothelioma (vs 5–8% salvage chemo), while shifting from continuous dosing to **2-weeks-on / 2-weeks-off with prospective `UACR` monitoring** slashed albuminuria from **22.2% to 4.9%** (`8.7%` Gr≥3 TRAEs, reversible UACR/proteinuria/edema, zero irreversible renal injury)—launching Phase 3 mesothelioma + `EGFR/RAS` combos. Novartis’s direct PPI disruptor **`IAG933`** (`Nature Cancer 2024`; ESMO 2025 `N=136`) independently validated direct TF-PPI blockade (**16.6% ORR** in mesothelioma, `5.7%` Gr≥3 TRAEs at `300 mg QD`), advancing into `KRAS/EGFR/MAPK` combinations.'
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 23. KIT / PDGFRA
  // =========================================================================
  kit_pdgfra: {
    narrativeBridgeIn:
      'Hippo/TEAD showed how one hidden pocket unlocked a stubborn transcription factor. Now Driver #23 (KIT / PDGFRA) returns to receptor tyrosine kinases to tell a 25-year detective story about shape-shifting kinase loops—culminating in November 2026’s dual-camp breakthrough in GIST.',
    narrativeBridgeOut:
      'KIT and PDGFRA proved that one enzyme can split into two totally different 3D shapes inside the same patient. Next, Driver #24 (IDH1 / IDH2) reveals something even stranger: a single mutation that does not just turn an enzyme ON, but invents a brand-new toxic chemical reaction from scratch!',
    eli5: {
      hook: 'KIT and PDGFRA are twin Type III surface receptors driving ~85% of GIST—when Gleevec blocks them, resistant tumors split into two incompatible 3D shapes inside the same patient until brain-sparing dual pills seal both exits at once.',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            'Among the **~58 human surface receptor tyrosine kinases (RTKs)**, **`KIT` (`CD117`)** and **`PDGFRA`** are **2 of 5 Type III RTKs** (alongside `PDGFRB`, `CSF1R`, and `FLT3`), encoded side-by-side on chromosome 4. Normally, `KIT` and `PDGFRA` listen for stem-cell and gut-pacemaker growth factors while parallel **`MAPK`**, **`PI3K/AKT`**, and **`STAT`** circuits relay downstream signals in intestinal pacemaker cells (which keep food moving smoothly) and allergy-fighting mast cells.',
            'Mutually exclusive stuck-ON mutations in `KIT` (**~75–80%**) or `PDGFRA` (**~5–10%**) drive **~85% of human Gastrointestinal Stromal Tumors (`GIST`)**. Separately, a specific `KIT` switch mutation (**`D816V`**) causes **>90% of adult systemic mastocytosis** (an overgrowth of mast cells), and `KIT`/`PDGFRA` hits also appear in **acral/mucosal melanoma (~15%)**, **`CBF-AML`**, and **glioblastoma**. In a neat cross-species echo, remarkably similar `KIT` exon-11 mutations also drive **~25–30% of dog mast cell tumors**—treated with the veterinary pill **toceranib (`Palladia`)**, strictly a dog medicine kept separate from human care.'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'In a healthy cell, `KIT` keeps itself safely turned OFF by tucking a tiny built-in hairpin (**the exon 11 juxtamembrane wedge**) right into its engine room so its spring-loaded **activation loop** stays folded shut (`DFG-out`). Only when the outside signal `SCF` hugs two `KIT` receptors together does that wedge pop free.',
            'In most `GIST`s (**~65–70%**), a deletion in **exon 11** breaks that safety wedge so `KIT` fires nonstop—yet its engine can still fold shut for **imatinib (`Gleevec`)** to lock it down! Over ~2 years, however, separate tumor spots inside the **exact same patient** evolve into **two completely opposite escape camps**: one spot jams the **fuel pocket (`exon 13/14`)**, while a neighboring spot snaps the **switchblade loop permanently open (`exon 17/18`, like `D816V` or primary `PDGFRA D842V`)**!'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Rotate the live 3D structure (`1T46`) on the right to see **imatinib** trapping blue **`c-KIT`** in its folded, resting `DFG-out` shape—with red **`Thr670`** guarding the pocket entrance and red **`Asp816`** sitting on the activation loop. Because `imatinib` and `sunitinib` can ONLY fit when that loop folds shut (`Type-II`), mutating `Asp816 → Val816` (`D816V`) or `PDGFRA D842V` springs the blade permanently open (`DFG-in`) and locks them out completely!',
            'Engineers cracked that spring-loaded blade three clever ways: **avapritinib** fits the open `DFG-in` blade directly (crushing `D842V` and `D816V`, though high brain entry at `GIST` doses caused **memory/confusion issues and rare brain bleeding**); **ripretinib** wedges into a "switch pocket" to force mutant blades back down; and **bezuclastinib** hits open `exon 17/18` blades while **staying OUT of the brain** cleanly!'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'Stuck-ON `KIT` fires `PI3K/AKT`, `STAT3/5`, and a cool `MAPK` feedback loop that keeps a gut-pacemaker lineage transcription factor named **`ETV1`** alive—and `ETV1` turns right around to build **even more `KIT`**! Meanwhile, `KIT` also turns on an immune-dampening enzyme called **`IDO1`** that steals tryptophan fuel away from killer T-cells and invites `Tregs` in.',
            'The biggest 3rd-degree engineering breakthrough solved the **20-year two-camp stalemate** in `GIST`: because **sunitinib** crushes `exon 13/14` pocket mutants yet misses `exon 17/18` blades, while brain-sparing **bezuclastinib** crushes `exon 17/18` blades cleanly without brain fog or brain bleeding, **combining BOTH pills together (`PEAK` Phase 3)** finally wipes out both resistant tumor camps inside the same patient at once!'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'Before 2001, metastatic `GIST` ignored every chemotherapy on Earth (<1 year survival). **Imatinib (`Gleevec`)** flipped survival past **5+ years** (~20 months initial control, mild eyelid swelling/cramps), followed by a 5-line ladder: 2L **sunitinib** (`exon 13/14`; blood pressure, hand-foot soreness), 3L **regorafenib** (partial `exon 17`; harsh hand-foot/liver tox), and 4L switch-control **ripretinib (`Qinlock`)** (broad coverage with much gentler side effects, mainly hair thinning).',
            'For primary `0%`-response **`PDGFRA D842V`** `GIST`, **avapritinib (`Ayvakit`)** delivered an astonishing **88% shrinkage / 98% control** (and transformed **`KIT D816V`** systemic mastocytosis at a tiny 25 mg dose!), though 300 mg `GIST` doses carried ~40% cognitive effects and ~1–3% brain-bleed risk. Learning from that CNS toxicity, chemists engineered **brain-sparing bezuclastinib**, and in **November 2026**, the FDA approved **bezuclastinib + sunitinib** (`PEAK` Phase 3: **16.5 vs 9.2 months mPFS**, **46% vs 26% ORR**, minimal cognitive/bleed risk)—setting a brand-new 2nd-line standard for `GIST`!'
          ]
        }
      ]
    },
    hs: {
      hook: 'KIT and PDGFRA (2 of 5 Type III RTKs) drive ~85% of human GIST (and KIT D816V drives >90% of systemic mastocytosis)—exemplifying conformation-matched kinase chemistry from Gleevec through avapritinib to Nov 2026’s brain-sparing bezuclastinib + sunitinib PEAK breakthrough.',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            '**`KIT` (`CD117`)** and **`PDGFRA`** are **2 of 5 Type III receptor tyrosine kinases** (`KIT`, `PDGFRA`, `PDGFRB`, `CSF1R`, `FLT3`) among the **~58 human surface RTKs**, encoded side-by-side on chromosome `4q12`. Normally tuned to stem-cell and pacemaker growth factors while parallel **`MAPK`**, **`PI3K/AKT`**, and **`STAT`** circuits relay downstream signals in interstitial cells of Cajal, mast cells, and melanocytes, mutually exclusive gain-of-function mutations in **`KIT` (~75–80%)** or **`PDGFRA` (~5–10%)** drive **~85% of human Gastrointestinal Stromal Tumors (`GIST`)**.',
            'Beyond `GIST`, **`KIT D816V`** is the pathognomonic driver of **>90% of adult systemic mastocytosis**, `KIT` exon 8/17 hits occur in **~25–30% of `CBF-AML`**, `KIT` mutations/amplifications drive **~15% of acral/mucosal melanomas**, and `PDGFRA` alterations occur in **~13% of adult GBM** and pediatric diffuse midline gliomas. In comparative biology (maintaining strict species separation from human trials), homologous **`KIT` exon 11 ITDs** drive ~25–30% of **canine mast cell tumors**, treated with veterinary `FDA-CVM`-approved **toceranib (`Palladia`)**.'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'Wild-type `KIT` stays auto-inhibited via its intracellular **exon 11 juxtamembrane (`JM`) wedge (`Trp557–Lys558`)**, which inserts between the kinase lobes to hold the activation loop in its inactive `DFG-out` state until dimeric **Stem Cell Factor (`SCF`)** bridges extracellular domains `D1–D5` and pops the `JM` wedge out.',
            'Primary **`KIT` exon 11** deletions/missense hits (~65–70% of `GIST`) break that `JM` wedge while keeping `DFG-out` accessible (conferring exquisite sensitivity to imatinib), whereas **exon 9 duplications (`~8–10%`, small-bowel `GIST`)** mimic `D5` dimerization and need `800 mg/day` imatinib. Under chronic imatinib pressure, however, distinct metastases in the same patient diverge into two mutually incompatible secondary camps: **exon 13/14 ATP-pocket mutants (`V654A`, `T670I` gatekeeper)** versus **exon 17/18 activation-loop mutants (`D816V/H`, `N822K`, `Y823D`, plus primary `PDGFRA D842V`)** that lock the kinase permanently **`DFG-in`**!'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Examine the crystal structure (`1T46`) on the right showing **autoinhibited `DFG-out` `c-KIT` bound to imatinib**, highlighting gatekeeper **`Thr670`** and activation-loop **`Asp816`**. Because **Type-II inhibitors** (`imatinib`, `sunitinib`, `regorafenib`) require the `DFG` motif to flip OUT, substituting bulky valine at **`KIT D816V`** or **`PDGFRA D842V`** thermodynamically locks the kinase `DFG-in` and confers complete Type-II resistance.',
            'Medicinal chemists solved this conformational split three ways: (1) **Type-I `DFG-in` active-state inhibition (`avapritinib`)** crushed `D842V` and `D816V`, yet high blood–brain barrier entry at `300 mg` `GIST` doses caused **~40% cognitive effects** and **~1–3% intracranial hemorrhage**; (2) **switch-control binding (`ripretinib`)** wedges into the switch pocket to force mutant loops back inactive; and (3) **brain-sparing selective Type-I `bezuclastinib`** excludes CNS exposure while crushing `exon 17/18` mutants.'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'Mutant `KIT/PDGFRA` signals from both plasma membrane and ER/Golgi pools to activate `PI3K/AKT`, `JAK2/STAT3/5`, and an obligate **`ERK → ETV1 → KIT` positive feedback loop** (ERK protects lineage master TF `ETV1` from `COP1` degradation, and `ETV1` directly transcribes more `KIT`). `KIT` also induces **`IDO1`** via `ETV4`, depleting tryptophan to recruit `FOXP3+` Tregs and M2 macrophages.',
            'At the third degree of separation, recognizing that polyclonal `GIST` relapse bifurcates cleanly between `exon 13/14` and `exon 17/18` enabled the **complementary dual-camp pairing (`PEAK`)**: combining brain-sparing **`bezuclastinib` (`exon 17/18`)** with **`sunitinib` (`exon 13/14`)** covers the entire secondary resistance spectrum simultaneously without avapritinib’s CNS cognitive or bleeding wall.'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'Metastatic `GIST` evolved from 100% chemo-refractory (<1 yr OS) into a five-line targeted ladder: 1L **imatinib** (~54% ORR, ~20 mo mPFS, >5 yr OS; edema, cramps), 2L **sunitinib** (`exon 13/14` specialist; hypertension, hand-foot reaction, hypothyroidism), 3L **regorafenib (`GRID`)** (partial `exon 17`; severe hand-foot and black-box hepatotoxicity), and 4L switch-control **ripretinib (`INVICTUS`)** (`HR 0.15`, OS `15.1 vs 6.6 mo`; `INTRIGUE` matched sunitinib with much cleaner tolerability and alopecia).',
            'Type-I **avapritinib (`Ayvakit`)** revolutionized historically `0%`-response **`PDGFRA D842V` `GIST` (`NAVIGATOR`: 88% ORR, 98% DCR)** and **`KIT D816V` indolent/advanced systemic mastocytosis (`PIONEER` at low `25 mg` dose)**—though `300 mg` CNS toxicity/ICH capped broad `GIST` use (`VOYAGER` missed vs regorafenib). In **November 2026**, the FDA approved **bezuclastinib + sunitinib** for 2L `GIST` (`PEAK` Phase 3: **mPFS `16.5 vs 9.2 mo`, `HR 0.50`, ORR `46% vs 26%`**, reversible hair-color/LFT changes and **minimal CNS cognitive or ICH toxicity**)—finally breaking the polyclonal `GIST` stalemate.'
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 24. IDH1 / IDH2 (NEO-ENZYME METABOLIC DRIVERS)
  // =========================================================================
  idh1_2: {
    narrativeBridgeIn:
      'Every oncogenic kinase or hormone receptor we have studied so far simply ran its normal job too fast. Driver #24 (IDH1 / IDH2) introduces cancer biology’s strangest category of all—a Neo-Enzyme that rewires its own machinery to invent a toxic brand-new chemical!',
    narrativeBridgeOut:
      'IDH1/2 showed how brain-penetrant allosteric pills and public neoantigen vaccines can shut down a toxic oncometabolite inside diffuse gliomas. Now we arrive at our 25th and final spotlighted driver—NTRK—the rare tissue-agnostic fusion that proved driver biology overrides organ of origin across toddlers and adults alike.',
    eli5: {
      hook: 'A single letter swap turns the metabolic enzymes IDH1 or IDH2 into a rogue factory spitting out thick toxic 2-HG glue that gums up ~60–70 DNA/histone switches and paralyzes T-cells—until brain-crossing vorasidenib locks the factory shut!',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            'Among the thousands of metabolic enzymes running inside every human cell sit **3 isocitrate dehydrogenase enzymes (`IDH1`, `IDH2`, and `IDH3`)**. **`IDH1`** (working in the cytoplasm and peroxisomes) and **`IDH2`** (working inside the mitochondria) convert isocitrate into **`α-ketoglutarate` (`α-KG`)**—a shared cofactor needed by roughly **60–70 `α-KG`-dependent dioxygenase enzymes**, including **`TET1–3`** DNA demethylases, **`JmjC`** histone demethylases, and **`PHD`** oxygen sensors. When mutated by one swapped amino acid, `IDH1` or `IDH2` becomes a **Neo-Enzyme**: instead of just running too fast or breaking down, it turns into a **brand-new chemical factory** making a poison healthy cells never produce in bulk.',
            'That rogue factory is the defining founding spark in **~70–80% of lower-grade diffuse brain gliomas** (mostly `IDH1 R132H`), **~52% of cartilage bone sarcomas (chondrosarcomas)**, **~20% of Acute Myeloid Leukemias (`AML`)**, and **~18% of liver bile-duct cancers (cholangiocarcinomas)**.'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'In healthy cells, two identical copies of `IDH1` (or `IDH2`) team up as a pair to turn a normal food sugar (`isocitrate`) into **`α-KG`**—a vital helper molecule that epigenetic "eraser" enzymes (`TET2` and `JMJD`) need to wipe methyl tags off DNA so young stem cells can grow up into mature brain or blood cells.',
            'In mutant tumors, one copy stays healthy and the partner copy gets mutated (`IDH1 R132H` or `IDH2 R140Q/R172K`). The healthy half makes `α-KG`, and the rogue partner immediately grabs it and spits out **floods of toxic `2-HG` glue** (`10 to 100×` normal levels)! Because `2-HG` looks almost like a twin of `α-KG`, it jams right into the `TET2` and `JMJD` erasers—**gumming up DNA switches** so blood blasts and brain progenitors stay frozen forever as immature dividing cells!'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Spin the 3D crystal structure (`8T7O`) on the right showing the two-part **`IDH1 R132H` dimer** (blue and gray) with teal **ivosidenib** wedged cleanly right into the **seam between the two halves** (near red `Asp279`). Why didn’t chemists plug the sugar-handling active site directly? Because healthy `IDH1/2` uses that exact same active site across every normal cell in your body!',
            'Fortunately, mutant `IDH1/2` spends far more time propped slightly open, exposing a **secret allosteric tunnel right along the middle seam**! Plugging that seam freezes ONLY the broken mutant factory while leaving healthy `IDH1/2` untouched. Clinicians first tested **ivosidenib** and learned it could barely squeeze across the blood–brain barrier—so chemists engineered the **brain-penetrant dual `IDH1/2` inhibitor vorasidenib (`Voranigo`)**, which crosses into brain tumors cleanly and wipes out `>90%` of `2-HG`!'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'Excess `2-HG` glue causes two massive domino effects. Inside the tumor, jammed erasers pile methyl tags across DNA and break chromosomal "fences" (`CTCF`), accidentally switching on growth genes like `PDGFRA` in brain tumors while freezing `AML` blasts immature. Outside the tumor, leaked `2-HG` actually **soaks straight into visiting killer T-cells**, shutting down their batteries and turning `IDH`-mutant brain tumors into freezing-cold immune zones!',
            'That creates two dazzling 3rd-degree therapies: (1) shutting off `2-HG` with an allosteric pill **un-glues the DNA switches** so stalled `AML` blasts literally grow up into normal white blood cells (**differentiation therapy**)—and Grade 2 gliomas freeze in place for years! (2) Because **`IDH1 R132H`** is identical in almost every glioma patient and **absent from every healthy cell**, scientists built an **`IDH1(R132H)` peptide vaccine (`NOA-16`)** that trained T-cells to recognize it in **93.3%** of patients!'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'Allosteric `IDH` pills proved that cancer metabolism can be drugged cleanly. **Enasidenib** (`IDH2`, 2017) and **ivosidenib** (`IDH1`, 2018) won FDA approvals in `AML` (~40% responses, plus bile-duct cancer for ivosidenib). In `AML`, waking up millions of maturing white blood cells at once can trigger an on-mechanism inflammatory surge called **IDH Differentiation Syndrome** (~10–19% fever, shortness of breath, fluid)—which doctors treat quickly with steroid **dexamethasone**, never mistaking it for failing treatment!',
            'Then came the biggest low-grade brain-tumor breakthrough in over 20 years: on **August 6, 2024**, the FDA approved brain-crossing dual `IDH1/2` blocker **vorasidenib (`Voranigo`)** for Grade 2 `IDH`-mutant gliomas after Phase 3 **`INDIGO`** **more than doubled tumor-free time (`27.7 vs 11.1 months`)** and dramatically postponed harsh brain radiation and chemo! Its main side effect is reversible **liver-enzyme elevation** (monitored with simple blood tests), with zero differentiation syndrome in solid brain tumors.'
          ]
        }
      ]
    },
    hs: {
      hook: 'Heterozygous active-site arginine mutations turn 2 of 3 human isocitrate dehydrogenases (IDH1/IDH2) into neomorphic factories pumping millimolar D-2-hydroxyglutarate (2-HG)—poisoning ~60–70 α-KG-dependent dioxygenases and T-cells until brain-penetrant allosteric vorasidenib shuts the dimer down.',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            'Among thousands of cellular metabolic enzymes, **`IDH1`** (cytosolic/peroxisomal) and **`IDH2`** (mitochondrial) are **2 of 3 human isocitrate dehydrogenase isoforms** (`IDH1`, `IDH2`, `IDH3`) that convert isocitrate into **`α-ketoglutarate` (`α-KG`)**—a shared cofactor required by **~60–70 `α-KG`-dependent dioxygenases** (`TET1–3` DNA demethylases, `JmjC` histone demethylases, and `PHD` oxygen sensors). Rather than simple loss-of-function or hyperactive signaling, heterozygous active-site arginine mutations (**`IDH1 R132H/C`**, **`IDH2 R140Q/R172K`**) turn `IDH1/2` into cancer biology’s defining **Neo-Enzyme**, rewiring catalysis to execute a completely novel biochemical reaction (`Dang et al., Nature 2009`).',
            'This truncal neo-enzyme drives **~70–80% of WHO Grade 2–3 diffuse gliomas** (astrocytomas and oligodendrogliomas; ~85–90% `IDH1 R132H`), **~52% of central chondrosarcomas**, **~20% of adult `AML`** (~8–10% `IDH1`, ~12–15% `IDH2`), and **~18% of intrahepatic cholangiocarcinomas** (chiefly `IDH1 R132C`).'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'Wild-type `IDH1/2` homodimers oxidatively decarboxylate isocitrate + `NADP+` into **`α-ketoglutarate (α-KG)`** + `NADPH`, supplying both antioxidant redox defense and the obligate `α-KG` cosubstrate required by **`TET1–3`** DNA demethylases and **Jumonji (`JMJD`)** histone demethylases during normal lineage maturation.',
            'Because `IDH1/2` mutations are almost always strictly **heterozygous**, the wild-type subunit converts isocitrate → `α-KG` and channels it directly to the mutated partner, which consumes `NADPH` to reduce `α-KG` into millimolar (**`1–30 mM`!**) pools of the **oncometabolite `D-2-hydroxyglutarate ((R)-2-HG)`**. Structurally mimicking `α-KG`, `2-HG` competitively poisons >60 `Fe(II)/α-KG`-dependent dioxygenases—triggering genome-wide CpG hypermethylation (**`G-CIMP`**), disrupting `CTCF` chromatin insulators (aberrantly activating **`PDGFRA`** in gliomas), freezing myeloid/glial differentiation, and impairing `ALKBH/KDM4B` DNA repair.'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Rotate the crystal structure (`8T7O`) on the right showing the **`IDH1 R132H` homodimer** (`His132` on both chains) bound to **ivosidenib (`AG-120`)** wedged right inside the **allosteric dimer-interface pocket near `Asp279`**. Targeting the catalytic active site directly risked poisoning wild-type `IDH1/2` across normal tissues.',
            'Structural biology revealed an extraordinary gift: mutant `IDH1/2` dwells far longer in an open, `Mg²⁺`-free conformation that opens this deep **allosteric pocket along the dimer interface**. Allosteric inhibitors (`ivosidenib`, `enasidenib`, `vorasidenib`) lock the mutant dimer in that open, catalytically dead state while cleanly sparing wild-type `IDH1/2`. Once clinical experience showed that first-generation **ivosidenib** poorly penetrated intact brain parenchyma in glioma, chemists engineered the **brain-penetrant dual `IDH1/2` inhibitor vorasidenib (`AG-881`)**, achieving ~1.3:1 preclinical brain-to-plasma exposure and **`>90%` intratumoral `2-HG` suppression** in surgical glioma trials.'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'Beyond epigenetic arrest, `2-HG` drives textbook **paracrine metabolic immune warfare** (`Bunse et al., Nat Med 2018`): tumor-secreted `2-HG` enters infiltrating `CD8+` T-cells via **`SLC13A3`**, inhibits ATP synthase and calcium/`NFAT` signaling, downregulates `CXCL10`, and polarizes glioma microglia via `AHR` into an immunosuppressive desert.',
            'Two 3rd-degree therapeutic hooks exploit this biology directly: (1) **Allosteric `2-HG` shutdown** restores `TET2/JMJD` demethylation, inducing myeloid **differentiation therapy** in `AML` and multi-year disease arrest in early Grade 2 gliomas (before high-grade secondary mutations make tumors `2-HG`-independent); and (2) **clonal public-neoantigen vaccination** targeting `IDH1(R132H)` presented on `MHC-II` (`HLA-DR`)—which pairs naturally with brain-penetrant `vorasidenib` to lift `2-HG`’s metabolic brake off infiltrating vaccine-induced T-cells.'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'First-generation allosteric pills validated the neo-enzyme class in blood and biliary tumors: **`IDH2` blocker enasidenib (`Idhifa`, FDA 2017)** achieved `40.3%` ORR in R/R `AML` (though Phase 3 `IDHENTIFY` missed OS in older late-stage `AML` with `RAS/FLT3` co-clones; benign `UGT1A1` indirect hyperbilirubinemia ~35–40%), and **`IDH1` blocker ivosidenib (`Tibsovo`, FDA 2018+)** won approvals in R/R and `AGILE` 1L unfit `AML`, `MDS`, and `ClarIDHy` cholangiocarcinoma (`mPFS 2.7 vs 1.4 mo`, `HR 0.37`; `QTc` prolongation ~10%). In `AML`, both carry a black-box warning for on-mechanism **IDH Differentiation Syndrome (`~10–19%`)**—fever, dyspnea, infiltrates, and hypotension treated promptly with **dexamethasone**.',
            'On **August 6, 2024**, Servier’s brain-penetrant dual `IDH1/2` blocker **vorasidenib (`Voranigo`)** became the first major low-grade glioma breakthrough in >20 years after Phase 3 **`INDIGO`** (`NEJM 2023`) more than doubled mPFS (**`27.7 vs 11.1 months`, `HR 0.39`, `P<0.001`**) and delayed toxic brain radiation/chemo (`TTNI HR 0.26`)—with **reversible liver `ALT/AST` elevations (`Gr≥3 9.6%/4.2%`)** as the primary monitoring item. In parallel, the **`NOA-16` `IDH1(R132H)` 20-mer peptide vaccine** (`Nature 2021`) induced tumor-specific `CD4+` Th1 T-cell immunity in **93.3% (30/32)** of glioma patients (`84%` 3-year OS, benign MRI pseudoprogression).'
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 25. NTRK1 / NTRK2 / NTRK3 (TISSUE-AGNOSTIC FUSIONS)
  // =========================================================================
  ntrk: {
    narrativeBridgeIn:
      'After traveling through 24 spotlighted drivers spanning parallel tumor suppressors, kinases, nuclear hormone receptors, and neo-enzymes, we arrive at Driver #25 (NTRK)—the ultra-rare fusion that proved a single clean genetic spark matters more than which organ the tumor grew in.',
    narrativeBridgeOut:
      'You have completed all 25 Spotlighted Drivers of the Oncology Engineering Atlas! From TP53’s broken DNA-stress checkpoint to NTRK’s tissue-agnostic macrocycles, every therapy you met obeyed the same four laws of molecular shape, delivery scale, immune biology, and Darwinian evolution.',
    eli5: {
      hook: 'Ultra-rare NTRK fusions hijack 3 neurotrophin receptors to drive >17 kinds of adult and childhood cancers—shrinking dramatically with one tissue-agnostic pill while causing unmistakable nerve-system side effects like dizziness, extra appetite, and rebound pain when paused.',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            'Out of roughly **~58 human surface receptor tyrosine kinases (RTKs)**, **`TRKA`**, **`TRKB`**, and **`TRKC`** (encoded by `NTRK1`, `NTRK2`, and `NTRK3`) are **3 neurotrophin receptors** dedicated to guiding nerve survival and wiring—quietly tuning **pain sensation (`TRKA`)**, **feeling full after eating (`TRKB`)**, and **balance and coordination (`TRKC`)**. Healthy lung, breast, colon, and muscle tissues keep them switched off, relying instead on distinct parallel RTK and growth networks (`EGFR`, `FGFR`, `MET`, `MAPK`, `PI3K/AKT`).',
            'When a broken chromosome accidentally welds a `TRK` kinase motor onto an always-on partner (like `ETV6–NTRK3`), it creates a pure tissue-agnostic driver! Though ultra-rare in common adult lung or colon cancer (**<0.3%**), `NTRK` fusions drive **>90% of three rare orphan cancers**: **infantile fibrosarcoma** (a childhood limb tumor), **secretory breast cancer**, and **salivary `MASC`**, plus **~10% of infant brain gliomas** and **4–8% of a specific `MSI-H` colon cancer subset**—making RNA fusion testing a literal lifesaver.'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'In your nervous system, specific nerve messengers (`NGF`, `BDNF`, `NT-3`) gently tap `TRKA`, `TRKB`, and `TRKC` to maintain pain sensation, appetite balance, and steady walking.',
            'Inside a fusion-positive tumor, a sticky front partner forces two `TRK` motors together nonstop inside an organ that normally has zero `TRK`. Because that single glued-together engine is the tumor’s ENTIRE reason for growing—whether in a baby’s arm, a thyroid gland, or a lung—turning it off melts the tumor! When resistance eventually appears (~50–60% of the time), the tumor bolts a bulky **solvent-front bumper (`G595R` / `G623R`)** right across the doorway to bounce first-generation `TRK` inhibitors out.'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Rotate the 3D crystal structure (`5KVT`) on the right showing blue **`TRKA`** holding teal **entrectinib**, with red **`Gly595`** sitting right at the doorway rim (`Phe589` gatekeeper and `Gly667` `xDFG` deeper inside). First-generation `TRK` inhibitors (`larotrectinib`, `entrectinib`) had a tiny handle sticking toward `Gly595`—so swapping tiny glycine for giant arginine (`G595R`) slammed the door in their face!',
            'Learning from that steric doorframe clash, chemists folded **macrocyclic next-generation `TRK` inhibitor repotrectinib (`Augtyro`)** into an **ultra-tiny 3D ring (`355 Da` macrocycle)** that tucks completely inside the pocket without touching the doorframe! Yet look at the unavoidable catch of identical shapes: healthy adult nerve cells have the **exact same `TRK` pocket** as the tumor, so blocking `TRK` in the brain inevitably causes **dizziness/wobbliness (`TRKC`/`B`), big appetite/weight gain (`TRKB`), and rebound aches if pills stop suddenly (`TRKA`)**!'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'Fused `TRK` fires `RAS/MAPK`, `PI3K/AKT`, and `PLCγ` survival cables simultaneously across almost any tissue lineage—and except for `MSI-H` colon tumors, `NTRK` fusion cancers carry very few extra mutations, meaning standard immunotherapy barely works while `TRK` pills deliver **75%+ shrinkage**.',
            'Understanding healthy nerve biology uncovered one of oncology’s most memorable bedside tips: roughly **30–35% of patients feel sudden, intense body aches 1 to 3 days after pausing a `TRK` pill**—not because the cancer instantly exploded, but because healthy `TRKA` pain nerves suddenly woke back up all at once (**TRK withdrawal pain**)! Slowly tapering doses—and ramping up compact macrocycles like `repotrectinib` gently—lets patients stay comfortable and safely on therapy.'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'In **November 2018**, first-generation `TRK` inhibitor **larotrectinib (`Vitrakvi`)** made history as the **first small-molecule tissue-agnostic cancer drug**—delivering **75–79% shrinkage across >17 adult and pediatric cancers**, often shrinking infantile fibrosarcomas so dramatically that babies **avoided limb amputation**, with milder dizziness (~25%) thanks to moderate brain entry. Brain-penetrant **entrectinib (`Rozlytrek`, 2019)** added strong brain-metastasis shrinkage (**57% ORR**) at the trade-off of higher dizziness (~38%), taste changes (~43%), and weight gain (~25–30%).',
            'Once clinicians saw tumors escape first-generation `TRK` inhibitors through `G595R/G623R` solvent-front bumps, chemists engineered **macrocyclic next-generation `TRK` inhibitor repotrectinib (`Augtyro`)**, winning FDA approval in **June 2024** (`TRIDENT-1`: **58% ORR** in untreated and **50% ORR** in previously TKI-treated `NTRK+` tumors!)—using a 14-day gentle dose ramp-up to manage higher on-target dizziness (~60%+) and tingling/ataxia, while pioneer macrocycle **selitrectinib (`LOXO-195`)** proved the concept (~45% ORR) before halting commercially. Remaining late escapes switch tracks to `xDFG` (`G667C`) or off-target `BRAF`/`KRAS`/`MET` bypasses.'
          ]
        }
      ]
    },
    hs: {
      hook: 'Ultra-rare NTRK1/2/3 fusions hijack 3 neurotrophin RTKs to prove driver biology overrides organ of origin—delivering ~75%+ tissue-agnostic ORR, compact macrocyclic solvent-front rescue (repotrectinib), and textbook on-target neuronal TRK toxicities.',
      beats: [
        {
          visualId: 'organ-map',
          title: 'Where It Strikes & What Role It Plays',
          paragraphs: [
            '**`NTRK1`**, **`NTRK2`**, and **`NTRK3`** encode **`TRKA`**, **`TRKB`**, and **`TRKC`**—**3 neurotrophin receptor tyrosine kinases** out of the **~58 human surface RTKs**. Normally dedicated to neuronal survival and wiring while epithelial and mesenchymal organs rely on distinct parallel RTK and growth networks (`EGFR`, `FGFR`, `MET`, `MAPK`, `PI3K/AKT`), chromosomal translocations (`ETV6–NTRK3`, `TPM3–NTRK1`, `LMNA–NTRK1`) fuse an oligomerization-prone 5′ partner onto the `TRK` kinase domain to create a pure tissue-agnostic oncogenic driver.',
            'Although rare across common adult carcinomas (**~0.2–0.3% of NSCLC**, **<0.5% of CRC** overall—but enriched to **~4–8% in `MLH1`-hypermethylated `MSI-H` / `RAS-WT` / `BRAF-WT` CRC**, making **RNA-based NGS** essential!), `NTRK` fusions are **>90% pathognomonic** in **infantile fibrosarcoma**, **salivary `MASC`**, and **secretory breast carcinoma**, alongside **~10% of infant hemispheric high-grade gliomas** and **~6% of papillary thyroid cancers** (up to 10–15% in pediatric/radiation-associated cases).'
          ]
        },
        {
          visualId: 'mechanism',
          syncMode: 'wt_to_mut',
          title: 'Healthy Lifecycle vs. What Breaks When Mutated',
          paragraphs: [
            'In healthy adults, dimeric neurotrophins activate distinct neuronal circuits: **`NGF → TRKA`** tunes peripheral nociception (pain thresholds), **`BDNF/NT-4 → TRKB`** governs hypothalamic satiety and mood, and **`NT-3 → TRKC`** maintains vestibular balance and proprioception.',
            'When ectopically expressed as a constitutively dimerized chimeric fusion inside epithelial, mesenchymal, or glial cells, `TRK` drives pure single-driver addiction through `SHC1/FRS2 → RAS–ERK`, `GAB1 → PI3K–AKT`, and `PLCγ1`. Under first-generation `TRK` inhibitor pressure, **~50–60%** of on-target relapses evolve bulky **solvent-front mutations (`TRKA G595R`, `TRKB G639R`, `TRKC G623R`)**, while ~20–30% acquire **`xDFG` (`TRKA G667C`, `TRKC G696A`)** or **gatekeeper (`TRKA F589L`)** hits—or bypass `TRK` entirely via `BRAF V600E`, `KRAS`, or `MET`.'
          ]
        },
        {
          visualId: 'structure-3d',
          title: 'Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug',
          paragraphs: [
            'Inspect the crystal structure (`5KVT`) on the right showing **`TRKA` bound to entrectinib**, with **`Gly595`** guarding the solvent-front rim, **`Phe589`** at the gatekeeper, and **`Gly667`** at the `xDFG` motif. First-generation linear `TRK` inhibitors protrude toward `Gly595`, causing severe steric clash the moment bulky, positively charged arginine (`G595R`/`G623R`) appears.',
            'Two crisp drug-engineering lessons define `NTRK`: (1) **Macrocyclic geometry (`repotrectinib`, `MW 355 Da`)** cyclizes the inhibitor into a rigid, compact 3D ring packed entirely inside the inner ATP cleft without touching residue `595/623`, preserving single-digit nanomolar potency against solvent-front escape; and (2) **unavoidable on-target CNS physiology**—because wild-type neuronal `TRKA/B/C` share the **identical** kinase pocket with oncogenic fusions, higher BBB penetration boosts intracranial tumor control at the direct cost of vestibular dizziness/ataxia (`TRKB/C`), hypothalamic hyperphagia/weight gain (`BDNF–TRKB`), and rebound withdrawal pain (`NGF–TRKA`).'
          ]
        },
        {
          visualId: 'pathways',
          title: 'The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots',
          paragraphs: [
            'Because most `NTRK` fusion tumors (outside `MSI-H` CRC) carry very low tumor mutational burden, single-agent anti-PD-1 performs poorly—making RNA fusion sequencing critical so patients receive targeted TRK TKIs instead of ineffective immunotherapy.',
            'At the third degree of separation, clinical neurobiology taught an essential bedside management rule (`Liu et al., Ann Oncol 2020`): abruptly pausing a `TRK` TKI triggers **rebound `TRK` withdrawal pain in ~30–35% of patients**, peaking 24–72 hours after holding doses as suppressed `NGF–TRKA` pain fibers rebound—and vanishing within hours of restarting! Recognizing withdrawal pain prevents misdiagnosing tumor progression and guides gentle dose tapering.'
          ]
        },
        {
          visualId: 'battlefield',
          title: 'The 20-Year Biotech Race, Immune Evasion & Side Effects',
          paragraphs: [
            'First-generation `TRK` inhibitor **larotrectinib (`Vitrakvi`, FDA Nov 2018)** pioneered small-molecule **tissue-agnostic** approval across >17 adult and pediatric tumors (**75–79% ORR**, multi-year median DoR, sparing infants with fibrosarcoma from limb amputation; moderate CNS exposure kept dizziness ~25%, weight gain ~15–20%, withdrawal pain ~30%). CNS-penetrant **entrectinib (`Rozlytrek`, FDA Aug 2019, `STARTRK-2`)** delivered **57% ORR** and **~50%+ intracranial ORR** at higher rates of dizziness (~38%), dysgeusia (~43%), weight gain (~25–30%), ataxia, and rare CHF (~3%)/fractures.',
            'Learning from `G595R`/`G623R` solvent-front relapse on first-generation `TRK` inhibitors, chemists designed **macrocyclic next-generation `TRK` inhibitor repotrectinib (`Augtyro`, `TRIDENT-1`, FDA accelerated approval June 13, 2024)**, achieving **58% ORR** in TKI-naive and **50% ORR** in TKI-pretreated `NTRK+` solid tumors—managing pronounced on-target CNS toxicity (**dizziness ~60%+**, dysgeusia ~50%, neuropathy ~47%, ataxia ~20%, weight gain, withdrawal pain) with a 14-day `160 mg QD → BID` ramp-up. First-in-class macrocycle **selitrectinib (`LOXO-195`)** proved the clinical concept (~45% ORR) before commercial/ataxia/`xDFG G667C` headwinds ended development.'
          ]
        }
      ]
    }
  }
};
