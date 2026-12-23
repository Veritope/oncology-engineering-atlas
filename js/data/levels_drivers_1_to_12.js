// Veritope Oncology Engineering Atlas — Scrollytelling Narrative Editions (Drivers 1–12)
// Owned exclusively by narratives-drivers-a: ELI5 & High School editions strictly grounded
// in Carbon-verified drivers_1_to_8.js, drivers_9_to_17.js, structures.js, and foundations.js.

export const DRIVER_LEVELS_1_TO_12 = {
  // =========================================================================
  // 1. TP53 (p53) — FLAGSHIP
  // =========================================================================
  tp53: {
    narrativeBridgeIn:
      "Now that you have seen how healthy cells police division, how tumors hide from the immune system, and why molecular size decides which drugs can enter a cell, we step into the engine room of human cancer—starting with the single most frequently broken safety system in all of oncology.",
    narrativeBridgeOut:
      "Losing p53 disables one of the cell's central DNA-damage checkpoints, letting damaged cells keep dividing. Next we meet the opposite kind of trouble: KRAS, one of three closely related RAS relay switches inside the MAPK growth circuit whose jammed-ON mutations defied drug hunters for forty years.",
    eli5: {
      hook: "Among dozens of tumor-suppressor brakes guarding a human cell, p53 is the central DNA-damage checkpoint hub—broken in half of all human cancers, where one bent subunit can jam the whole four-protein team.",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "A single human cell runs on roughly 10,000 active proteins wired into dozens of parallel growth, DNA-repair, and safety circuits—not just one switch or brake. Inside that safety network, p53 (built from the TP53 gene) is one central DNA-damage and stress-checkpoint hub—sharing a three-member protein family with its cousins p63 and p73, and working alongside dozens of other independent tumor-suppressor brakes such as RB1, ATM, BRCA1/2, CDKN2A, and PTEN.",
            "While each organ uses its own mix of growth pathways, almost every tissue relies on p53 as a core DNA-stress checkpoint—which is why breaking TP53 shows up across roughly half of all human cancers. Look across the body map on the right: it is broken in more than 9 out of 10 high-grade ovarian cancers, 9 out of 10 small-cell lung cancers and uterine serous cancers, roughly 8 out of 10 esophageal and head-and-neck cancers, 7 out of 10 pancreatic cancers, and 6 out of 10 colon cancers.",
            "Even in triple-negative breast cancer, bladder cancer, brain tumors, and hard-to-treat blood cancers, losing p53 lets damaged cells keep multiplying when they should have stopped and fixed themselves."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "In a calm, healthy cell, you do not want a DNA-stress alarm ringing every second. So the cell makes p53 continuously while a dedicated clean-up helper called MDM2 grabs it and recycles it in under twenty minutes. The moment X-rays, smoking toxins, oxygen starvation, or a runaway growth signal crack the DNA, upstream sensors like ATM and ATR sound the alarm, push the clean-up crew aside, and let p53 pile up inside the nucleus.",
            "Four healthy p53 proteins then lock arms into a four-person rescue squad and grab onto DNA. If the damage is small, the squad calls a quick pause so repair workers can patch the breaks. If the damage is too severe to fix safely, the squad makes the bravest call in biology: it tells the cell to gently self-destruct so a broken cell never grows into a tumor. Once a minor repair succeeds, p53 even orders fresh clean-up helpers to reset the alarm.",
            "When TP53 mutates in cancer, two disasters happen at once. About three out of four times, a single typo leaves behind a misshapen mutant p53 that can no longer read DNA—and because it never orders fresh clean-up helpers, the broken protein piles up everywhere. Worse, because p53 works as a four-person squad, even one broken teammate locks arms with healthy copies and jams almost every squad in the cell, ripping out the early checkpoint brake completely."
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Spin the 3D crystal structure on the right and imagine trying to rebuild a collapsed protein scaffold using a tiny pocket wrench. Most small-molecule pills work like a key fitting into a deep keyhole. Healthy p53 has no keyhole on its DNA-grabbing face—just a smooth, flat grip held together by a single tiny zinc atom (shown in gold). When common typos erase the exact fingers that touch DNA or make the whole protein unravel like melted wax at body temperature, there is simply nowhere for a normal pill to latch on.",
            "For decades, that smooth shape made broken p53 seem impossible to fix directly. Then scientists spotted a remarkable exception: a rare typo called Y220C, found in about 1 in 100 solid tumors. Swapping out one bulky building block leaves a neat, deep dent right on the side of p53's helmet (highlighted in red on the 3D model), making the helmet wobble and collapse at normal body heat.",
            "Look at the teal molecule tucked right into that red-rimmed dent on the 3D viewer: it acts like a custom-molded wedge! By plugging that exact accidental keyhole, a real clinical pill called rezatapopt braces the dented helmet back into its crisp healthy shape so p53 can lock arms again and restart its DNA-damage checkpoint."
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "When p53 disappears, the first domino is losing its immediate stop-sign helpers and self-destruct switches. That triggers the second domino: cells barrel straight into copying broken chromosomes, creating messy extra DNA fragments that leak into the cell and cranking up sugar burning and antioxidant shields that block a rusty form of cell death called ferroptosis.",
            "Follow the dominoes one step further, though, and cancer's recklessness exposes clever back-door weak spots. Because TP53-broken cells ripped out their first safety gate before copying DNA, they are now 100 percent dependent on a last-second backup alarm right before the cell splits in two. Drugs that cut that backup alarm force damaged cancer cells to divide before their chromosomes are stitched together, shattering them on the spot.",
            "Broken p53 also hijacks a cell's cholesterol-making factory to keep growth switches humming, and it actively muffles the cell's internal virus-style DNA alarm that would normally summon immune guards. Scientists are testing ways to target that cholesterol link, strip away its antioxidant armor, or reignite the muffled alarm."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "Broken p53 helps tumors dodge the immune system in multiple ways: it silences internal DNA danger alarms, pulls in peacekeeper immune cells that guard the tumor, lowers the ID plates that display cancer flags, and—when paired with a second broken brake called RB1—lets lung or prostate tumors disguise themselves as fast-growing neuroendocrine cells. Over twenty years, drug makers tried almost everything: cold-virus gene deliveries and fat-bubble carriers could not reach enough tumor cells throughout the body, and a reactive chemical called eprenetapopt missed its big late-stage trial because it stuck too messily to other molecules inside cells.",
            "Even clever pills and stapled peptides designed to block the MDM2 clean-up crew hit a harsh biological speed limit: they only work when p53 is still unbroken, and waking up healthy p53 everywhere also slams the brakes inside healthy blood-making bone marrow and gut linings, causing dangerous drops in platelets and white blood cells.",
            "Two bright breakthroughs are finally changing the story. Rezatapopt proved in a 2026 landmark clinical study that a pill can truly refold mutant Y220C p53 inside patients—shrinking tumors in 30 percent of patients with normal KRAS, with manageable stomach upset and anemia that improved when taken with food. And for common mutants like R175H that cannot be refolded, immune engineers are turning the piled-up mutant protein into a glowing bullseye, teaching T-cells and specialized antibody bridges to spot tiny mutant p53 tags displayed on the tumor's outer surface."
          ]
        }
      ]
    },
    hs: {
      hook: "One of oncology's central DNA-damage checkpoint hubs (alongside cousins p63/p73 and parallel suppressors like RB1, ATM, and BRCA1/2)—mutated in ~50% of human cancers, where dominant-negative missense proteins poison wild-type tetramers.",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "A human cell coordinates roughly 10,000 expressed proteins across parallel growth, repair, and checkpoint circuits rather than relying on any single switch. Within that multi-layered tumor-suppressor network—alongside RB1, ATM/ATR, BRCA1/2, CDKN2A, PTEN, and APC—TP53 encodes p53, a 43.7 kDa nuclear transcription factor (one of ~1,600 human transcription factors, sharing a family with paralogs p63 and p73, and assembling into a ~175 kDa homotetramer) that integrates DNA double-strand breaks, stalled replication forks, hypoxia, and hyperactive oncogene stress to trigger repair arrest or mitochondrial apoptosis.",
            "Because virtually every epithelial and hematopoietic tissue depends on this checkpoint, TP53 is the single most frequently mutated gene in oncology—altered in roughly 50% of all solid tumors. The organ map highlights its staggering footprint: >95% of high-grade serous ovarian cancers (HGSOC), ~90% of small-cell lung cancers (SCLC) and uterine serous carcinomas, ~80–83% of esophageal and HPV-negative head-and-neck squamous carcinomas, ~80% of triple-negative breast cancers, ~70% of pancreatic ductal adenocarcinomas (PDAC), and ~60% of microsatellite-stable colorectal cancers (MSS CRC).",
            "TP53 loss also hits ~50% of muscle-invasive bladder cancers, ~35% of gliomas (and >85% of IDH-mutant astrocytomas), and >70% of therapy-related complex-karyotype AML and MDS, where it confers notorious resistance to chemotherapy and venetoclax."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "In unstressed healthy cells, p53 operates on a hair-trigger negative-feedback loop: it is synthesized nonstop, yet immediately bound at its N-terminal transactivation domain by the E3 ubiquitin ligase MDM2 (and its partner MDMX/MDM4), polyubiquitylated, and destroyed by the 26S proteasome in under 20 minutes. When DNA breaks trigger ATM/CHK2 or replication stress triggers ATR/CHK1—or when oncogenic MYC/RAS induces p14ARF to trap MDM2 in the nucleolus—phosphorylation severs the MDM2 handshake. Nuclear p53 spikes 10- to 50-fold, p300/CBP acetylation stabilizes it, and four monomers assemble into a symmetric homotetramer that binds consensus DNA response elements.",
            "That tetramer runs a graded triage program: mild stress activates high-affinity arrest and repair promoters—especially CDKN1A (p21), which blocks CDK2/4/6 to keep RB1 locked shut at the G1/S gate, plus GADD45A, XPC, and the glycolytic brake TIGAR—while severe damage triggers pro-apoptotic PUMA, NOXA, and BAX to permeabilize mitochondria. Wild-type p53 also transcribes MDM2 and the phosphatase WIP1 so the brake cleanly resets once DNA is repaired.",
            "Unlike classic tumor suppressors that only suffer deletions, ~75% of TP53 mutations are missense substitutions clustered in the central DNA-binding domain—spanning DNA-contact mutants (R248Q/W, R273H/C) and thermal structural destabilizers (R175H, R249S, G245S, R282W, Y220C)—while ~25–30% are truncating/null lesions. Because missense mutants fail to transcribe MDM2, they accumulate to intense nuclear levels, keep their intact oligomerization domain, and co-assemble with any remaining wild-type p53 into poisoned heterotetramers (15 of 16 stoichiometric combinations carry at least one mutant subunit), while unfolded mutants like R175H also co-aggregate and sequester paralogs p63 and p73."
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Inspect the 3D crystal structure on the right (PDB 8DC8, plus toggle to wild-type p53 bound to DNA in PDB 1TUP) to see why restoring a broken tumor suppressor is one of structural biology's hardest problems. Wild-type p53's central DNA-binding domain (residues 94–292) is a zinc-stabilized β-sandwich with a flat, polar DNA-contact surface and zero deep hydrophobic binding pocket. Truncating mutations leave no protein to drug, contact mutants like R248 and R273 strip away DNA-gripping arginines without opening a cleft, and severe structural mutants like R175H distort the Zn²⁺-coordinating L2/L3 loops and unfold globally at 37°C.",
            "The celebrated structural exception is Y220C (~1% of all solid tumors, ~1.8% of TP53 missense mutations). Replacing the buried, bulky aromatic ring of Tyr220 on the far side of the β-sandwich with a tiny cysteine carves a crisp, water-filled ~150 Å³ hydrophobic crevice (highlighted in red at Cys220) distant from the DNA-binding face. That cavity costs ~4 kcal/mol of folding stability and drops p53's melting temperature from ~45°C down to ~36°C—right below human body temperature.",
            "Notice the teal stabilizer wedged squarely into the Cys220 crevice on the 3D viewer (covalent stabilizer KG13 in PDB 8DC8, illustrating the exact pocket targeted by PMV Pharmaceuticals' oral drug rezatapopt / PC14586). Filling that crevice restores ~3–4 kcal/mol of thermal stability, snapping mutant Y220C p53 back into its wild-type tetramer fold so it re-engages DNA and reactivates p21 and PUMA."
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "Tracing three degrees outward from TP53 loss reveals why tumors survive—and where they become fragile. At the first degree, mutant p53 fails to induce p21 (CDKN1A), PUMA/NOXA/BAX, GADD45A/XPC DNA repair, or TIGAR, and loses repression of the cystine importer SLC7A11. At the second degree, losing p21 collapses the G1/S restriction point (hyperphosphorylating RB1), dumping unrepaired DNA breaks into S phase to generate chromosomal instability and cytosolic micronuclei, while derepressed SLC7A11 floods cells with glutathione to resist ferroptosis and mutant p53 co-activates SREBP2 to ramp up mevalonate synthesis.",
            "At the third degree, four actionable therapeutic hooks emerge. First, with the G1/S brake gone, TP53-mutant cells rely 100% on the S- and G2/M-phase kinases ATR, CHK1, and WEE1 to keep CDK1 phosphorylated and prevent premature entry into mitosis with shattered chromosomes—making ATR/CHK1/WEE1 inhibition a classic synthetic vulnerability (mitotic catastrophe).",
            "Second, high SLC7A11 glutathione buffering creates a targetable ferroptosis axis (System xc- or GPX4/FSP1 blockade). Third, mutant-p53-driven SREBP2/mevalonate flux fuels geranylgeranylation required for RhoA and YAP/TAZ signaling. Fourth, although ruptured micronuclei should ignite cGAS–STING interferon alarms, missense mutant p53 binds TBK1 directly to mute STING—pointing toward STING reactivation or bypassing innate priming altogether via pMHC-targeted T-cell therapies."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "TP53 loss simultaneously fortifies tumors against the immune system: suppressing cGAS–STING–TBK1 and reprogramming WNT/CCL2/CSF1 chemokines floods tumors with immunosuppressive SPP1+ macrophages and MDSCs (Trick 7), losing p53-induced miR-34a elevates PD-L1 (Trick 1), blunted TAP1/ERAP1 lowers MHC-I presentation (Trick 3), and co-loss with RB1 unlocks neuroendocrine lineage plasticity (Trick 5). For two decades, therapeutic approaches collided with physical and selectivity walls: intratumoral adenoviruses (Gendicine, Advexin) and liposomal DNA (SGT-53) could not transduce disseminated metastases; cysteine-reactive prodrug eprenetapopt (APR-246) reacted promiscuously with cellular thiols and missed its Phase 3 MDS primary endpoint (CR 33.3% vs 22.4%, p=0.13) with reversible CNS ataxia/confusion; and WEE1/ATR inhibitors (adavosertib, azenosertib) face narrow bone-marrow/GI margins.",
            "Similarly, MDM2–p53 antagonists (idasanutlin, milademetan, brigimadlin, and dual MDM2/MDMX stapled peptide ALRN-6924) are completely inactive in TP53-mutant cancers and hit an unforgiving on-target ceiling in TP53-WT tumors: activating wild-type p53 in healthy bone marrow megakaryocytes and gut crypts causes severe delayed Grade 3/4 thrombocytopenia and neutropenia while selecting for emergent TP53-mutant escape clones (with navtemadlin still active in Phase 3 myelofibrosis).",
            "Learning from those delivery, promiscuity, and marrow-toxicity bottlenecks, two precision strategies now lead the field: mutation-specific structural stabilizers and mutant-pMHC immune targeting. In the 2026 NEJM Phase 1 PYNNACLE readout (n=77), PMV's Y220C-cavity stabilizer rezatapopt delivered 20% overall ORR and 30% ORR in KRAS-WT Y220C solid tumors (RP2D 2000 mg daily with food; side effects of nausea, vomiting, elevated creatinine, fatigue, and Grade ≥3 anemia in 16%, with only 3% discontinuation), proving a human tumor suppressor can be refolded in vivo. Meanwhile, because abundant mutant R175H p53 is chopped into the cancer-exclusive HLA-A*02:01 peptide HMTEVVRHC (~1–3 copies/cell), Johns Hopkins' TCR-mimic bispecific H2-scDb and NCI's autologous p53 TCR-T (which produced a 55% partial response in chemorefractory breast cancer) are converting an unrefoldable intracellular checkpoint protein into a precision immune target."
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 2. KRAS / NRAS — FLAGSHIP
  // =========================================================================
  kras: {
    narrativeBridgeIn:
      "If TP53 disables a major DNA-damage checkpoint, KRAS jams one of the cell's central growth-relay circuits ON—a tiny, smooth GTPase switch (one of three RAS family cousins) that defeated chemists for forty years before being cracked twice in a single decade.",
    narrativeBridgeOut:
      "KRAS relays signals down the MAPK growth pathway from just beneath the plasma membrane. Next, we travel to the lining of the colon to meet APC—a giant scaffolding tumor suppressor in a completely separate parallel circuit, the WNT/β-catenin pathway.",
    eli5: {
      hook: "KRAS—one of three RAS relay switches inside the MAPK growth pathway—looks like a greased bowling ball with no finger holes, until scientists latched onto a mutant sulfur hook and later engineered a Cyclophilin-A helper clamp to grab the active switch directly.",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "A single human cell runs on roughly 10,000 different proteins wired into dozens of parallel growth, metabolic, and safety circuits—never just one switch. Right beneath the inner cell membrane, KRAS is one of three closely related RAS relay proteins (KRAS, NRAS, and HRAS) sitting inside one major growth circuit—the MAPK pathway. Whenever any of the cell's ~58 surface growth receptors catches an outside signal, helper proteins briefly flip KRAS ON to relay that message downstream (and nudge the parallel PI3K/AKT survival pathway), while separate circuits like WNT/β-catenin, Hippo/YAP, and hormone signaling run alongside it.",
            "When a typo jams this MAPK relay switch permanently ON, cells keep dividing without waiting for outside permission. Look at the body map on the right: mutant KRAS drives roughly 9 out of 10 pancreatic cancers, nearly half of all colon cancers, and about 3 out of 10 lung adenocarcinomas. It also shows up in low-grade and mucinous ovarian cancers, uterine cancers, and blood cancers, while its cousin NRAS drives about 1 in 5 skin melanomas.",
            "For forty years after its discovery, KRAS was nicknamed the Mount Everest of cancer drug hunting—everyone knew it was the culprit in our deadliest tumors, yet nobody could build a pill that could hold onto it."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "Healthy KRAS acts like a spring-loaded light switch anchored to the inside of the cell wall by a greasy tail. At rest, it holds a spent battery called GDP (OFF). When a growth signal arrives, helper proteins pop out the spent battery and let a fresh, charged battery called GTP snap in (ON). That flips two flexible arms on KRAS into position so it can tag downstream runners like RAF and start cell division.",
            "Because KRAS is very slow at turning itself off, healthy cells send in a reset helper that pokes a tiny finger right next to the battery and speeds up the switch-off a hundred thousand times, snapping KRAS cleanly back to OFF.",
            "Cancer typos at spot 12, 13, or 61 (like G12D, G12V, G12C, or Q61R) act like jamming a wooden wedge right where that reset finger needs to go. The reset helper bounces off, the fresh GTP battery stays locked in, and the RAS relay keeps firing nonstop. Worse, in starved pancreatic tumors, jammed KRAS makes cancer cells ripple their outer walls to literally gulp down surrounding protein soup, recycle their own parts for fuel, and build a thick scar-tissue wall that keeps immune cells out."
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Rotate the 3D structures on the right and try toggling between the three views to see forty years of drug-hunting history unfold! Start with the smooth wild-type KRAS view: it looks like a wet, polished billiard ball with no deep pockets to grab, and it grips its GTP battery millions of times tighter than any pill could ever pry loose.",
            "The first breakthrough came when scientists noticed that one smoker-linked lung cancer typo—called G12C—bolts a tiny reactive sulfur hook (highlighted in red at Cys12) right beside a hidden crease that briefly opens whenever KRAS flips OFF. Look at the sotorasib 3D model: the teal pill slips into that crease, snaps onto the red sulfur hook like a carabiner, and locks KRAS G12C permanently OFF.",
            "But G12C only accounts for 1 to 2 percent of pancreatic cancers—most patients have G12D, G12V, or G12R, which have NO sulfur hook! Switch to the third 3D view (the tri-complex glue) to see the 2026 miracle: instead of trying to stick a tiny pill onto the smooth blue bowling ball alone, a clever ring-shaped 'molecular glue' (teal) first grabs an abundant helper protein floating inside every cell (Cyclophilin A, shown in gray). Together, the glue and helper form a custom two-part clamp that snaps right over the active, GTP-loaded bowling ball and blocks it from firing!"
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "When KRAS jams ON, the first domino is activating growth relays right beneath the cell wall (RAF kinases, a survival enzyme called PI3K, and shape-shifting helpers that make the membrane ruffle). The second domino keeps growth switches firing nonstop, protects cancer cells from self-destructing, and turns on giant nutrient-gulping bubbles and cellular recycling.",
            "Follow those dominoes to the third degree, and you uncover why blocking KRAS once is rarely the end of the chess match—and where tumors expose hidden traps. First, when you shut down KRAS, starving pancreatic tumors immediately crank up their internal recycling machinery (autophagy) to stay alive, making recycling blockers a tempting combination partner. Second, colon tumors fight back within 48 hours by turning up a surface growth receptor called EGFR to wake up healthy backup HRAS and NRAS switches.",
            "Third, when tumors try to escape the newest pan-RAS pills, they lean on backup growth switches like YAP/TEAD or β-catenin—which is why 2026 clinical trials are pairing the new RAS molecular glue with drugs that shut down those exact escape doors. And fourth, turning off KRAS stops the tumor from chewing up its own immune ID plates, potentially waking the immune system back up."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "Mutant KRAS turns pancreatic and lung tumors into immune fortresses: it pours out chemical signals that summon tumor-protecting immune guards, orders its internal recycling system to rip off its own immune ID plates, wraps itself in dense scar tissue, and floods the neighborhood with acid that puts killer T-cells to sleep. Researchers first cracked the smooth bowling ball by trapping one specific mutant, KRAS G12C, in its inactive GDP-bound OFF state with FDA-approved covalent pills (sotorasib and brain-reaching adagrasib)—shrinking lung tumors and pairing with anti-EGFR antibodies in colon cancer, with manageable diarrhea, nausea, fatigue, and liver-enzyme spikes (especially if sotorasib followed immunotherapy too closely).",
            "Learning that tumors escape OFF-state G12C pills into active GTP-bound RAS—and that common pancreatic mutants like G12D, G12V, and G12R have no cysteine hook—chemists then engineered tri-complex pan-RAS(ON) molecular glues that recruit Cyclophilin A to clamp active RAS directly. That leap transformed the battlefield on August 26, 2026, when the FDA approved Revolution Medicines' oral daraxonrasib (RASONQUE) for previously treated metastatic pancreatic cancer after it doubled median overall survival over chemotherapy—simultaneously clamping G12D, G12V, G12R, G12C, and rebounding wild-type HRAS/NRAS, with manageable skin rash, mouth sores, and stomach upset from briefly nudging healthy skin and gut RAS.",
            "Not every non-G12C effort worked: an early G12D pill (MRTX1133) shrank mouse tumors dramatically but could not absorb well enough as a pill in humans, shifting the G12D race toward targeted protein-shredders (like ASP3082). Meanwhile, because mutant KRAS exists ONLY inside cancer cells and never in healthy organs, lymph-node-aimed KRAS vaccines (ELI-002) after surgery and custom-engineered T-cell therapies (which shrank a patient's metastatic pancreatic tumors by 72 percent!) offer virtually zero healthy-organ damage."
          ]
        }
      ]
    },
    hs: {
      hook: "Forty years of 'undruggable smooth billiard ball' dogma shattered twice—first by covalent G12C Switch-II pills, and in August 2026 by FDA-approved Cyclophilin-A tri-complex pan-RAS(ON) molecular glues.",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "Within a human cell's ~10,000 expressed proteins and parallel signaling networks (MAPK, PI3K/AKT, WNT/β-catenin, Hippo/YAP, JAK/STAT, and nuclear-receptor circuits), KRAS (21.7 kDa) is one of three closely related RAS small GTPase paralogs (KRAS, NRAS, and HRAS) anchored on the inner plasma membrane. Activated downstream of ~58 surface receptor tyrosine kinases, KRAS acts as a binary GDP/GTP relay switch feeding RAF→MEK→ERK, PI3Kα→AKT, and RALGDS; when mutated, it locks into a dominant constitutively active oncogene.",
            "Scan the organ map on the right to see why cracking KRAS became oncology's defining four-decade quest: KRAS is the truncal driver in ~90% of pancreatic ductal adenocarcinomas (PDAC, led by G12D ~40%, G12V ~30%, and G12R ~16%, with G12C at only ~1–2%), ~45% of colorectal cancers (plus ~4% NRAS), and ~30% of lung adenocarcinomas (where smoker-linked G12C accounts for ~13% of all cases).",
            "RAS mutations also drive ~50% of mucinous and ~30% of low-grade serous ovarian cancers, ~20% of endometrial carcinomas, ~15–20% of cutaneous melanomas (via NRAS Q61R/K/L, mutually exclusive with BRAF V600E), and ~15–40% of AML, CMML, and multiple myeloma."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "Newly translated KRAS is tagged with a farnesyl lipid at its C-terminal CAAX motif and ferried by PDEδ to the inner plasma membrane, where its positively charged polybasic tail grips negatively charged phospholipids. In resting cells, KRAS sits OFF bound to GDP. When growth factors activate RTKs (like EGFR or HER2), GRB2, SHP2, and the guanine-nucleotide exchange factor SOS1 pry GDP out so abundant intracellular GTP (~0.5 mM, ~10× higher than GDP) snaps in, spring-loading the Switch-I (residues 30–38) and Switch-II (residues 60–76) loops to recruit RAF dimers and PI3Kα.",
            "Because KRAS's own GTPase catalysis is sluggish, healthy cells rely on GTPase-activating proteins (GAPs like NF1 and p120RASGAP) to insert a catalytic 'arginine finger' beside Gly12 and Gln61, accelerating GTP→GDP hydrolysis ~100,000-fold and cleanly resetting the switch to OFF.",
            "Codon 12, 13, and 61 mutations destroy that turn-off valve: bulky side chains at G12D, G12V, G12R, or G12C sterically collide with the GAP arginine finger (while Q61H/R/K eliminates the catalytic water-positioning residue). Crucially, G12C retains near-wild-type intrinsic hydrolysis and briefly visits the GDP-bound OFF state, whereas G12D, G12V, and Q61X stay overwhelmingly trapped in active GTP-bound RAS(ON)—and G12R uniquely warps Switch-II so it cannot bind PI3Kα directly, forcing PDAC reliance on PI3Kγ and macropinocytosis. Once jammed ON, KRAS stabilizes MYC, fuels macropinocytosis of extracellular albumin, drives lysosomal autophagy, and when drugged triggers fierce adaptive RTK→SHP2→wild-type HRAS/NRAS rebound or Switch-II resistance mutations (Y96D, R68S, H95D)."
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Use the 3D viewer on the right—and toggle between all three crystal structures—to see the exact geometry that broke 40 years of 'undruggable' dogma. In wild-type GDP-bound KRAS (PDB 4OBE), the 21.7 kDa globular surface is remarkably smooth with zero deep allosteric clefts, while the nucleotide pocket grips GTP/GDP with picomolar affinity (Kd ~10–50 pM) against ~500 µM cellular GTP—making ATP-competitive kinase-style pills thermodynamically impossible.",
            "Breakthrough #1 (PDB 6OIM, default view) came from Ostrem and Shokat (2013): when KRAS G12C cycles transiently to GDP-bound OFF, a cryptic Switch-II pocket opens beneath Tyr96 (red). Covalent pills like sotorasib (teal) slip into this pocket and form an irreversible bond with the mutant Cys12 sulfur hook (red), trapping KRAS G12C OFF. You can also see right on the model why mutating Tyr96 to Asp (Y96D) wrecks the pocket wall and confers cross-resistance to both sotorasib and adagrasib.",
            "Breakthrough #2 (toggle to PDB 8TBM, the tri-complex) conquered non-cysteine active RAS(ON) alleles like G12V and G12D. Here, a macrocyclic molecular glue (teal RMC-7977, the structural blueprint of FDA-approved daraxonrasib) first binds abundant intracellular Cyclophilin A (CypA, slate-gray) to build a neo-composite protein–drug surface that clamps straight onto the Switch-I/II effector lobe of active GTP-analog-bound KRAS—sterically blocking RAF docking without needing a pre-existing pocket or a Cys12 hook!"
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "At the first degree, active KRAS·GTP directly engages RAF kinases (CRAF/BRAF/ARAF dimers), PI3Kα (p110α), and RALGDS/RAC1 while relying on upstream SHP2/SOS1 for nucleotide reloading. At the second degree, RAF→MEK→ERK phosphorylates MYC at Ser62 to block its degradation, induces Cyclin D1, destroys pro-apoptotic BIM, and shuts down DUSP/SPRY brakes; meanwhile PI3K→AKT buffers survival, RAC1/PAK1 drives macropinocytosis and lysosomal autophagy, and acute ERK blockade lifts negative feedback on EGFR/HER2—causing explosive wild-type RAS rebound within 48 hours (especially in CRC).",
            "At the third degree, four major therapeutic vulnerabilities open up. First, blocking ERK or KRAS triggers a compensatory surge in protective ULK1/lysosomal autophagy (Bryant et al., Nat Med 2019), exposing a metabolic trap for autophagy co-inhibition. Second, KRAS rewires glutamine through a non-canonical GOT1/ME1 pathway and activates NRF2 antioxidant defense—which explains why co-mutations in KEAP1 or STK11 blunt G12C pill responses.",
            "Third, tumors escaping direct pan-RAS(ON) blockade lean heavily on parallel pathways such as YAP1/TEAD amplification, WNT/β-catenin activation, or MTAP-deleted metabolic circuits—driving 2026 mechanism-matched combinations pairing daraxonrasib with TEAD blockers (VT3989), β-catenin Helicons (zolucatetide), or MTA-cooperative PRMT5 inhibitors (TNG462). Fourth, direct KRAS shutdown rapidly collapses GM-CSF/CXCL1–5 chemokine output and restores MHC-I on the cell surface, opening a rational window for checkpoint immunotherapy or vaccines."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "Mutant KRAS constructs one of oncology's coldest immune microenvironments: it secretes GM-CSF, IL-6, and CXCL1/2/5 to swarm tumors with MDSCs and SPP1+ macrophages (Trick 7), uses NBR1-mediated selective autophagy to pull MHC-I into lysosomes for destruction (Trick 3), activates CAF collagen walls in PDAC (Trick 6), and exports lactate and CD73 adenosine (Trick 8). Researchers first proved KRAS is druggable using covalent GDP-bound G12C(OFF) Switch-II pills—Amgen's sotorasib (CodeBreaK 100 ORR 37% in NSCLC; CodeBreaK 300 + panitumumab in CRC; diarrhea and hepatotoxicity especially near anti-PD-1) and BMS/Mirati's CNS-penetrant adagrasib (KRYSTAL-1 ORR 43%, CNS ORR ~33–42%; KRYSTAL-12 PFS win; + cetuximab in CRC)—but those early pills remained confined to Cys12 mutants and fell to Switch-II Y96D mutations and RTK-driven wild-type RAS rebound.",
            "Learning from those OFF-state and Cys12-only ceilings, chemists engineered Cyclophilin-A tri-complex pan-RAS(ON) molecular glues—reshaping pancreatic oncology on August 26, 2026 when the FDA approved Revolution Medicines' oral daraxonrasib (RMC-6236 / RASONQUE) for previously treated metastatic PDAC after Phase 3 RASolute 302 doubled median overall survival versus chemotherapy. By clamping active GTP-bound G12D/G12V/G12R/G12C AND suppressing wild-type HRAS/NRAS rebound in one pill, daraxonrasib overcame both early G12C(OFF) limits—trading off manageable on-target WT RAS epithelial toxicities (acneiform rash, stomatitis, diarrhea, nausea, fatigue).",
            "Meanwhile, non-covalent G12D salt-bridge pill MRTX1133 failed Phase 1 due to poor oral bioavailability, passing the G12D-selective torch to catalytic VHL PROTAC degraders like Astellas's IV ASP3082 (confirmed responses in PDAC/NSCLC). On the immunotherapy frontier, lymph-node-targeted amphiphile vaccine ELI-002 primed mutant-KRAS T-cells in 84% of post-surgery MRD+ PDAC/CRC patients (whereas Moderna/Merck's mRNA-5671 was halted), and autologous mutant-KRAS TCR-T therapies (NEJM 2022 72% PDAC regression; commercial NT-112 for HLA-C*08:02 G12D and AFNT-211 for HLA-A*11:01 G12V) prove near-zero healthy-organ toxicity, limited mainly by HLA matching and tumor HLA loss."
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 3. APC — ADENOMATOUS POLYPOSIS COLI
  // =========================================================================
  apc: {
    narrativeBridgeIn:
      "While KRAS jams the growth switch on the inner cell wall, colorectal cancer almost always begins one step earlier—when epithelial cells in the gut lose APC, the gigantic molecular trash-tagger that keeps intestinal stemness under control.",
    narrativeBridgeOut:
      "Because APC is almost always chopped off and missing in colon cancer, drug hunters had to follow its wreckage straight downstream to the runaway protein it fails to destroy—β-catenin (CTNNB1), our next flagship driver.",
    eli5: {
      hook: "APC is a gigantic 312-kilodalton molecular trash-catcher lost in 8 out of 10 colon cancers—ripping it out floods the control room with β-catenin and traps gut cells in endless stem-cell growth.",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "The lining of your colon renews itself completely every four to five days, with each gut cell coordinating roughly 10,000 proteins across parallel WNT, MAPK, PI3K/AKT, Notch, and TGF-β pathways. Deep in tiny pockets called crypts, stem cells divide under local WNT cues—and as those new cells climb up the wall, a giant scaffolding tumor suppressor called APC (partnering with scaffolds Axin1/2 and kinases CK1α and GSK3β inside the WNT/β-catenin circuit, alongside independent checkpoints like TP53 and SMAD4) helps shut off stem-cell division so cells mature into calm, working gut lining.",
            "APC is a classic tumor-suppressor brake, and losing it is the founding event in about 8 out of 10 sporadic colorectal cancers—and 100 percent of people born with an inherited condition called FAP, who grow hundreds to thousands of colon polyps by young adulthood if untreated.",
            "Check the organ map on the right: while colon cancer is APC's overwhelmingly dominant home, broken APC also drives about 15 percent of rare connective-tissue desmoid tumors, roughly 12 percent of stomach cancers, about 20 percent of a rarer pancreatic acinar cancer, and childhood liver hepatoblastomas in FAP families."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "Healthy APC does not act like a chemical scissors or an engine—it is a giant steel scaffolding net floating in the cell's main room. Its day job is to catch a powerful growth messenger called β-catenin and hold it right next to two tagging enzymes so β-catenin gets stamped with a trash label and fed into the cell's shredder. Only when a local WNT growth signal arrives at the very bottom of a gut crypt does the net briefly pause so stem cells can divide.",
            "APC also has a tail that latches onto the cell's internal train tracks during division, helping pull chromosomes apart evenly so each new cell gets the exact right set.",
            "In colon cancer, mutations chop APC in half right through its middle zone, slicing off the hooks that hold the trash-tagging crew together and the tail that steadies chromosomes. Interestingly, cancer cells often keep a small stub of APC to dial in a 'just-right' sweet spot of supercharged growth. With the trash net broken, β-catenin pours into the control room nonstop—even with zero outside WNT signals—locking gut cells into eternal, dividing polyp stem cells while scrambling their chromosomes."
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Look at the 3D crystal structure on the right: the long, twisted blue barrel is β-catenin, and the gray ribbon snaking right down its groove is a short piece of healthy APC holding β-catenin firmly in place so it can be tagged for disposal.",
            "When cancer truncates APC, half to four-fifths of that massive steel bridge is literally never built! Because APC is not an enzyme and has no deep keyhole pocket to plug, no pill can glue a missing scaffold back together.",
            "That left scientists trying workarounds upstream—like blocking outside WNT signals—only to realize that a broken downstream trash net does not care whether outside WNT signals arrive or not! Even drugs that tried to boost backup parts of the trash net accidentally wiped out healthy gut stem cells. So the modern engineering win skips broken APC completely and reaches straight into the control room to grip that blue β-catenin groove itself."
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "Breaking APC triggers three cascading tiers of dominoes through a colon cell. First, the cytoplasmic trash-tagging crew collapses and β-catenin piles up while chromosome-guiding tracks lose their anchor. Second, β-catenin storms the nucleus, switches on amplifying growth genes like MYC and Cyclin D1, and locks gut cells in a permanent crypt-stem-cell identity while chromosome errors speed up later hits in KRAS and TP53.",
            "At the third degree, two crucial clinical lessons jump off the map. First, MYC is the essential metabolic engine of APC loss—fueling sugar burning, glutamine appetite, and ribosome factories—so blocking β-catenin inside the nucleus collapses MYC directly downstream of broken APC, and pairs naturally with pan-RAS pills in colon cancers carrying both APC and KRAS hits.",
            "Second, runaway β-catenin switches on a silencer (ATF3) that turns off the chemical distress beacon (CCL4) needed to summon dendritic immune scouts—explaining why more than 95 percent of typical APC-mutant colon cancers stay 'cold' and ignore standard checkpoint immunotherapy. Meanwhile, healthy gut crypts only need short bursts of WNT rather than nonstop firing, which gives carefully timed nuclear blockers a safer window than blunt pan-WNT drugs."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "By shutting off dendritic-cell beacons, pulling in suppressive macrophages, building stiff scar-tissue fences, and dumping lactic acid, APC-mutant colon cancer became one of immuno-oncology's toughest cold walls. For twenty years, drug programs trying to target WNT upstream crashed into two hard lessons. Porcupine-blocking pills (like WNT974) stopped outside WNT signals completely—causing loss of taste in over half of patients and bone thinning that risked fractures—yet delivered zero tumor shrinkage in APC-mutant colon cancer because APC sits downstream of the outside signal!",
            "Next, Tankyrase inhibitors (inspired by XAV939) tried to rebuild the trash net by boosting a partner scaffold called Axin. They shrank tumors in mice, but in people they hit an unforgiving normal-organ ceiling: wiping out healthy intestinal stem cells caused severe diarrhea, gut lining breakdown, and weight loss before tumors could be cleared. Older anti-inflammatory pills like sulindac and celecoxib can modestly shrink early polyps in FAP families, though chronic COX-2 blockers carry stomach bleeding and heart risks and cannot cure invasive cancer.",
            "Today's real breakthrough bypasses broken APC entirely downstream: Parabilis Medicines' cell-entering stapled peptide zolucatetide (FOG-001) slips into the nucleus to block β-catenin directly, achieving 72 to 74 percent tumor shrinkage in pure β-catenin desmoid tumors with manageable GI and fatigue side effects—and in 2026 is teaming up with pan-RAS glue daraxonrasib to hit colon cancer's two truncal engines together."
          ]
        }
      ]
    },
    hs: {
      hook: "The giant 312 kDa β-catenin destruction-complex scaffold lost truncally in ~80% of colorectal cancers—locking Lgr5+ crypt stemness ON downstream of WNT ligands while silencing CCL4 dendritic-cell alarms.",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "Inside colonic epithelial cells running ~10,000 proteins across parallel WNT, MAPK, PI3K/AKT, Notch, and TGF-β/SMAD signaling circuits, APC (Adenomatous Polyposis Coli; with its neural-enriched paralog APC2) is not an enzyme—it is a massive 311.6 kDa (~22 nm) cytoplasmic tumor-suppressor scaffold anchoring the β-catenin destruction complex alongside Axin1/2, CK1α, and GSK3β (operating independently of separate tumor suppressors like TP53, RB1, and SMAD4). In healthy mucosa, APC restricts WNT/β-catenin firing strictly to the base of intestinal crypts so Lgr5+ stem cells renew every 4–5 days and then differentiate cleanly.",
            "As the organ map shows, APC is the quintessential truncal gatekeeper of colorectal adenocarcinoma—mutated in ~80% of sporadic microsatellite-stable (MSS) CRC and 100% of Familial Adenomatous Polyposis (FAP) patients, who inherit one broken allele and develop hundreds to thousands of colonic polyps by young adulthood with near-100% lifetime CRC risk without prophylactic surgery.",
            "Outside the colon, biallelic APC loss drives ~10–15% of desmoid fibromatosis tumors (Gardner syndrome, mutually exclusive with CTNNB1), ~20% of pancreatic acinar cell carcinomas, ~12% of intestinal-type gastric adenocarcinomas, and elevated pediatric hepatoblastoma risk in FAP carriers."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "In healthy differentiated colonocytes (WNT-OFF), APC binds Axin1/2 through three SAMP repeats and captures cytosolic β-catenin through its 15- and 20-amino-acid repeats, concentrating β-catenin inside phase-separated puncta with the kinases CK1α and GSK3β. CK1α primes β-catenin at Ser45, enabling processive GSK3β phosphorylation at Thr41, Ser37, and Ser33; that phosphodegron recruits the SCFβ-TrCP E3 ligase to polyubiquitylate β-catenin for 26S proteasomal destruction. Separately, APC's C-terminal basic and EB1-binding domains tether mitotic kinetochores to microtubules to preserve chromosomal stability.",
            "In >60% of sporadic CRCs, nonsense or frameshift truncations cluster tightly in APC's Mutation Cluster Region (MCR, codons 1286–1513, e.g., R1450*, Q1367*), deleting all Axin-binding SAMP repeats and the C-terminal EB1 domain while preserving 1–3 of the seven 20-AA β-catenin repeats. This selects for 'just-right' intermediate-high WNT signaling—strong enough to lock in adenoma stemness without triggering toxic hyper-WNT signaling.",
            "Critically, truncating APC breaks the destruction complex strictly DOWNSTREAM of extracellular WNT ligands and Frizzled/LRP6 receptors. Unphosphorylated β-catenin escapes β-TrCP, pours into the nucleus independently of external WNT, displaces Groucho/TLE repressors from TCF4/LEF1, and drives MYC, CCND1, LGR5, and ASCL2—trapping cells as immortal crypt stem cells while C-terminal EB1 loss fuels chromosomal instability (CIN) that accelerates downstream KRAS, SMAD4, and TP53 hits."
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Examine the 3D crystal structure on the right (PDB 1TH1): the phosphorylated 20-amino-acid repeat of intact APC (slate-gray) winds across more than 30 Å of the elongated, positively charged Armadillo-repeat groove of β-catenin (blue), locking onto two critical electrostatic 'charge buttons' at Lys312 and Lys435 (highlighted in red).",
            "In APC-mutant colorectal cancer, truncations delete 50–80% of this 312 kDa scaffold, leaving no catalytic pocket and no intact protein to reactivate with a small molecule. That explains why upstream Porcupine (PORCN) inhibitors—which block extracellular WNT palmitoleoylation and secretion—are mechanistically impotent in ~80% of APC-mutant CRCs.",
            "Attempts to rescue the destruction complex indirectly with Tankyrase (TNKS1/2) inhibitors—which stabilize Axin to partially reassemble the kinase hub—collided with healthy gut physiology because normal Lgr5+ crypt stem cells require episodic WNT signaling. The modern structural solution therefore bypasses missing APC completely and targets the nuclear β-catenin Armadillo groove directly (Parabilis's stapled Helicon zolucatetide)."
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "At the first degree, truncating APC dismantles the Axin/GSK3β/CK1α destruction scaffold, stabilizes cytosolic→nuclear β-catenin, and strips EB1 kinetochore-microtubule anchoring. At the second degree, nuclear β-catenin:TCF4/LEF1 complexes (with CBP/p300 and BCL9/PYGO) enforce an undifferentiated Lgr5+/ASCL2 crypt stem-cell lock, ignite MYC and Cyclin D1, and pair with CIN/aneuploidy to drive adenoma-to-carcinoma progression via 18q (SMAD4) and 17p (TP53) loss.",
            "At the third degree, three pivotal biological hooks define modern CRC strategy. First, MYC-driven glycolysis, glutaminolysis, and ribosome biogenesis form the indispensable metabolic engine of APC loss (genetically deleting MYC rescues APC-deficient intestinal phenotypes in mice); direct β-catenin:TCF blockade with zolucatetide collapses MYC transcription downstream of APC and pairs synergistically with pan-RAS(ON) daraxonrasib in KRAS+APC co-mutant CRC.",
            "Second, hyperactive β-catenin induces the transcriptional repressor ATF3 to silence CCL4, starving tumors of Batf3+ cDC1 dendritic cells and explaining why >95% of APC-mutant MSS CRCs resist anti-PD-1 monotherapy; shutting down nuclear β-catenin:TCF is hypothesized to de-repress CCL4 and re-warm MSS CRC for IO. Third, because healthy colon crypts need intermittent WNT bursts while tumors run WNT constitutively, pulsatile nuclear TCF selectivity offers a far cleaner safety corridor than continuous pan-WNT ablation."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "APC loss drives primary immune exclusion by silencing CCL4 (blocking Batf3+ cDC1 priming) and skewing infiltrates toward SPP1+ macrophages (Trick 7), later reinforced by CMS4 TGF-β collagen fences after SMAD4 loss (Trick 6) and MYC-driven lactic acid export (Trick 8). Two decades of upstream WNT-pathway drugs taught brutal translational lessons: Porcupine inhibitor WNT974 (LGK974) achieved on-target skin AXIN2 suppression in Phase 1 but delivered 0% ORR in APC-mutant CRC while causing dysgeusia (>50%), osteopenia/fragility fractures (requiring bisphosphonates), and hypercalcemia.",
            "Tankyrase 1/2 inhibitors (pioneered by tool compound XAV939 in Nature 2009 and preclinical G007-LK) stalled clinically because systemic Axin stabilization wiped out normal intestinal crypt stem cells, triggering dose-limiting diarrhea, crypt degeneration, and weight loss (E7449/stenoparib pivoted primarily as a PARP1/2 inhibitor in ovarian cancer). Meanwhile, COX-2/NSAID chemoprevention (sulindac, celecoxib) reduces FAP polyp burden by ~28–45% via indirect PGE2 suppression, but carries GI bleeding and cardiovascular thrombotic risk (celecoxib's FAP label was withdrawn in 2011) and cannot eradicate invasive carcinoma.",
            "Learning that both upstream ligand blockers and systemic Axin stabilizers hit epistatic or crypt-toxicity walls, chemists pivoted strictly downstream of APC to the nuclear β-catenin:TCF interface itself. Parabilis Medicines' cell-penetrating stapled Helicon zolucatetide (FOG-001) posted 72–74% ORR in its clean CTNNB1-mutant desmoid beachhead with manageable IV-dosed GI symptoms and fatigue (far cleaner gut-crypt tolerability than Tankyrase blockers) and is now advancing into rational 2026 CRC combinations with Revolution Medicines' daraxonrasib to simultaneously extinguish APC/WNT and KRAS."
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 4. CTNNB1 (β-Catenin) — FLAGSHIP
  // =========================================================================
  ctnnb1: {
    narrativeBridgeIn:
      "APC is the broken trash-catcher in 80% of colon cancers; now we meet the runaway messenger itself—β-catenin (CTNNB1), which directly erases its own trash tag to drive tumors across soft tissue, brain, liver, and uterus, and whose flat 'basketball' surface was finally cracked in 2026.",
    narrativeBridgeOut:
      "Cracking β-catenin took a cell-entering stapled peptide wide enough to palm a flat nuclear protein surface. Next we shift to PIK3CA, a lipid kinase with a deep, easy-to-plug keyhole—where the hidden trap is not shape at all, but healthy liver insulin physiology.",
    eli5: {
      hook: "β-catenin is a double-duty builder whose surface is as flat as a basketball—small pills bounced off for 30 years until a cell-entering 'molecular hand' palmed it in 2026 and shrank nearly three out of four desmoid tumors.",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "Inside a human cell running roughly 10,000 proteins across parallel WNT, MAPK, PI3K/AKT, Hippo, and hormone pathways, β-catenin (made by CTNNB1, part of the catenin/Armadillo-repeat family alongside cousins α-catenin, p120-catenin, and plakoglobin) performs two distinct jobs. Most of the time it works a calm construction job at the cell's outer edge, linking E-cadherin bridges that glue neighboring cells together; its second job is serving as the nuclear transcriptional messenger specifically for the canonical WNT circuit when tissues need to renew.",
            "When an activating typo makes CTNNB1 indestructible, β-catenin ignores its WNT-circuit off-switch and floods the nucleus nonstop. Look across the organ map on the right: in two rare tumors—aggressive soft-tissue desmoid tumors (~85 percent) and a pituitary brain tumor called craniopharyngioma (over 90 percent)—broken β-catenin is virtually the sole genetic driver causing the tumor!",
            "It also directly drives roughly 3 out of 10 adult liver cancers, 7 out of 10 childhood liver hepatoblastomas, 1 in 4 uterine cancers, about 1 in 3 endometrioid ovarian cancers, and the remaining colon cancers that still have intact APC—meaning together, APC and β-catenin power about 90 percent of all colon cancers."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "Healthy cells keep β-catenin on a very strict leash. The structural pool stays safely glued to cell-to-cell bridges called E-cadherin, while any extra β-catenin floating freely in the cytoplasm is immediately grabbed by the APC trash crew. Two enzymes stamp four chemical 'trash tags' in a neat row near the front tip of β-catenin (a spot called exon 3), signaling the shredder to chew it up in minutes—unless an outside WNT signal briefly pauses the shredder for normal tissue repair.",
            "In cancer, a single tiny typo in just ONE copy of CTNNB1 erases one of those four tag spots (like T41A or S45F). Even when the APC trash crew is 100 percent healthy and waiting, it can no longer stamp the mutant protein!",
            "Indestructible β-catenin piles up, marches straight into the nucleus, locks onto DNA-binding partners called TCF and LEF, and cranks up growth genes like MYC and Cyclin D1 forever. Just as dramatically, it flips on an immune-hushing switch that cuts off the distress flare needed to bring dendritic scout cells into the tumor—turning liver cancers and melanomas into silent immune deserts."
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Spin the 3D crystal structure on the right and you will immediately see why β-catenin defeated pill makers for thirty years! Its blue core is built from twelve repeating coils stacked into a long, smooth, twisted superhelix with a wide, shallow groove—like trying to palm a smooth basketball with one hand. There is no deep enzyme keyhole anywhere for a tiny thumbtack-sized pill to stick into.",
            "Look at the gray ribbon (TCF-4) stretching across the blue groove and locking onto two bright red electrostatic anchor spots (Lys312 and Lys435). There is a second catch, too: healthy E-cadherin cell-wall glue grabs an overlapping stretch of that exact same blue groove! A clumsy drug that knocked β-catenin off E-cadherin could make healthy gut and skin walls fall apart.",
            "In 2026, chemists at Parabilis cracked both puzzles with a totally different shape of medicine called a stapled Helicon (zolucatetide): a curled, chemical-stapled mini-helix about 2.8 nanometers long—big enough to palm multiple grip points along the flat TCF groove at once, engineered over a decade to slip inside living cells, yet shaped selectively to leave healthy E-cadherin wall bridges alone!"
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "Because β-catenin cannot grip DNA on its own, its first domino is latching onto TCF/LEF partners and chromatin helpers inside the nucleus (while its separate membrane pool holds E-cadherin walls together). The second domino fires up MYC, Cyclin D1, and survival shields, flips on the immune silencer ATF3, and—specifically in liver cancer—cranks up a glutamine-making enzyme called GLUL.",
            "Jump to the third degree and three sharp therapeutic hooks appear. First, silencing the CCL4/CCL5 scout flares explains why β-catenin-mutant liver cancers and melanomas famously ignore Keytruda and Opdivo; directly shutting down β-catenin:TCF gives researchers a mechanistic shot at turning those ice-cold immune deserts hot again.",
            "Second, in colon cancer, KRAS stabilizes MYC protein while β-catenin churns out fresh MYC blueprints—which is why late-2026 trials are pairing the β-catenin Helicon (zolucatetide) with the newly approved pan-RAS glue (daraxonrasib) to crush MYC from both sides. Third, in mutant liver cancer, excessive glutamine production over-activates a growth hub called mTORC1, creating a distinct metabolic weak spot."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "β-catenin is the textbook architect of immune-excluded 'desert' tumors: by shutting off CCL4/CCL5 so dendritic scouts never arrive, encouraging peacekeeper T-cells, and stiffening the surrounding scar matrix, it leaves checkpoint immunotherapy with nobody inside the tumor to wake up. Earlier small molecules trying to block β-catenin indirectly struggled: PRI-724 needed continuous seven-day IV drips and barely shrank solid tumors, while TBL1-blocker tegavivint offered clean safety but modest ~15 to 20 percent response rates in desmoid tumors.",
            "In 2023, the FDA approved nirogacestat as the first medicine for progressing desmoid tumors—an indirect Notch-pathway pill that shrank 41 percent of tumors versus 8 percent on placebo. It proved desmoid tumors could be treated medically, but carried a tough class side effect: ovarian dysfunction in roughly 75 percent of women of childbearing potential, alongside heavy diarrhea (84 percent) and low phosphate.",
            "That set the stage for 2026's landmark modality win: direct β-catenin:TCF stapled Helicon zolucatetide (FOG-001) achieved 72 to 74 percent tumor shrinkage in CTNNB1-mutant desmoid tumors—launching a registrational Phase 3 trial in December 2026—with manageable IV-dosed GI and fatigue side effects while avoiding the severe ovarian failure seen with indirect Notch pills. Going straight at the flat root cause beat indirect workarounds hands down."
          ]
        }
      ]
    },
    hs: {
      hook: "A smooth 12-Armadillo-repeat 'basketball surface' (~4,800 Å²) that defied small molecules for 30 years—finally cracked in 2026 by cell-penetrating stapled Helicon zolucatetide (72–74% ORR in desmoid tumors).",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "Within a cell's ~10,000 expressed proteins and parallel growth circuits (MAPK, PI3K/AKT, Hippo/YAP, Notch, and nuclear hormone pathways), CTNNB1 encodes β-catenin—an 85.5 kDa Armadillo-repeat catenin family member (alongside structural cousins plakoglobin/γ-catenin, α-catenin, and p120-catenin) with two distinct jobs: structurally linking E-cadherin to α-catenin and actin at adherens junctions, and serving as the principal nuclear transcriptional co-activator of the canonical WNT circuit. When activating exon 3 mutations erase its phosphodegron tag, CTNNB1 becomes a dominant constitutive oncogene.",
            "The organ map distinguishes ultra-clean single-driver clinical beachheads from complex carcinomas: CTNNB1 exon 3 mutations are virtually the sole genetic driver in ~85% of desmoid fibromatosis tumors (T41A ~50–55%, S45F/P ~25–30%), >90% of adamantinomatous craniopharyngiomas (ACP), and ~100% of WNT-subgroup medulloblastomas.",
            "Across major carcinomas, direct CTNNB1 mutations drive ~25–35% of adult hepatocellular carcinomas (HCC, strongly tied to immune-cold anti-PD-1 resistance), ~70% of pediatric hepatoblastomas, ~25% of endometrioid endometrial carcinomas, ~35% of endometrioid ovarian cancers, ~5–8% of melanomas (with pathway activation in ~30–40%), and ~5–10% of APC-wild-type CRCs (making ~90% of CRC β-catenin-driven overall)."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "Healthy cells strictly compartmentalize β-catenin. Most of the protein remains locked at plasma membrane E-cadherin adherens junctions maintaining barrier integrity, while any free cytosolic β-catenin is captured by the APC/Axin destruction complex. CK1α adds a priming phosphate at Ser45, enabling sequential GSK3β phosphorylation at Thr41, Ser37, and Ser33; the dually phosphorylated DS(p)GIHS(p) degron recruits SCFβ-TrCP for K48-linked ubiquitylation and proteasomal disposal. Only when WNT ligands engage Frizzled/LRP6 does β-catenin enter the nucleus to pair with TCF/LEF—where it also transcribes AXIN2 and RNF43/ZNRF3 to reset the circuit.",
            "Unlike APC (which requires biallelic loss), a single heterozygous missense mutation or in-frame deletion in CTNNB1 exon 3 creates a dominant, degradation-proof protein. T41A breaks GSK3β's processive relay, S45F/P abolishes mandatory CK1α priming (S45F is linked to higher surgical desmoid recurrence), and S33/S37 or D32/G34 mutations directly ablate the β-TrCP recognition motif.",
            "Invisible to an intact APC/Axin/GSK3β complex, mutant β-catenin floods the nucleus, displaces Groucho/TLE co-repressors from TCF1/3/4 and LEF1, recruits CBP/p300, BCL9/PYGO, and TBL1, and relentlessly transcribes MYC, CCND1, AXIN2, LGR5, and MMP7—while simultaneously inducing ATF3 to silence CCL4 (and CCL5 in HCC) and lock out dendritic cells."
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Inspect the 3D crystal structure on the right (PDB 1JDH, Graham et al., Cell 2000): β-catenin's core (residues ~141–664) is a ~10.5 nm superhelix built from 12 stacked α-helical Armadillo repeats forming a broad, positively charged ~4,800 Å² contact groove with TCF-4 (slate-gray), anchored by salt bridges at red Lys312 and Lys435. With zero enzymatic active site and no deep hydrophobic pocket, classical Lipinski small molecules simply bounce off this 'basketball surface.'",
            "Worse, membrane-bound E-cadherin binds an overlapping stretch of this exact same Armadillo groove—meaning a crude binder that strips β-catenin from E-cadherin risks dissolving healthy epithelial adherens junctions in gut and skin!",
            "Parabilis Medicines solved both physics barriers with zolucatetide (FOG-001), a ~2.8 nm cell-penetrating hydrocarbon-stapled α-helical peptide (Helicon). After a decade of membrane-permeability and endosomal-escape engineering, this 'molecular hand' enters nuclei, spans multiple hot spots along the Armadillo groove to block TCF4/LEF1 binding cleanly, and selectively spares E-cadherin structural adhesion."
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "At the first degree, β-catenin partners directly with TCF/LEF DNA-binding factors and chromatin co-activators (CBP/p300, BCL9/PYGO, TBL1) in the nucleus while maintaining E-cadherin/α-catenin junctions at the membrane. At the second degree, nuclear complexes drive MYC, Cyclin D1 (CCND1), and Survivin (BIRC5), induce the transcriptional repressor ATF3, and—in CTNNB1-mutant HCC—massively overexpress glutamine synthetase (GLUL) to elevate intracellular glutamine and hyper-activate mTORC1.",
            "At the third degree, three clinical leverage points stand out. First, ATF3-mediated silencing of CCL4/CCL5 prevents Batf3+ CD103+/CD141+ cDC1 dendritic cells from cross-presenting antigens to prime CD8+ T-cells (Spranger et al., Nature 2015), explaining notorious checkpoint resistance in CTNNB1-mutant HCC and melanoma—and making direct β-catenin:TCF blockade a prime strategy to re-heat immune deserts.",
            "Second, in APC/CTNNB1 + KRAS colorectal cancer, β-catenin transcribes MYC mRNA while KRAS/ERK stabilizes MYC protein—fueling late-2026 clinical combinations pairing Parabilis's zolucatetide with Revolution Medicines' pan-RAS(ON) glue daraxonrasib to collapse MYC from both sides. Third, GLUL-driven glutamine/mTORC1 addiction creates a distinct metabolic vulnerability in CTNNB1-mutant liver cancer."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "CTNNB1 is oncology's canonical driver of primary immune exclusion: ATF3-driven CCL4/CCL5 silencing blocks cDC1 priming (Trick 7), hepatic/colorectal WNT signaling expands tolerogenic dendritic cells and Tregs (Trick 2), and MMP7/fibronectin remodeling stiffens the matrix (Trick 6). Early indirect small-molecule disruptors disappointed: CBP:β-catenin blocker PRI-724 (ICG-001 prodrug) suffered a short half-life requiring continuous 7-day IV infusions with minimal solid-tumor responses and hyperbilirubinemia/thrombocytopenia, while TBL1 disruptor tegavivint (BC2059, active in Phase 1/2 HCC, osteosarcoma, and desmoid trials) showed a cleaner safety profile but modest ~15–20% ORR in desmoid tumors.",
            "In 2023, SpringWorks' oral γ-secretase inhibitor nirogacestat (Ogsiveo) earned the first FDA approval for progressing desmoid tumors (Phase 3 DeFi: 41% ORR vs 8% placebo, HR 0.29) by hitting an indirect Notch co-pathway—yet imposed ovarian dysfunction/premature ovarian insufficiency in ~75% of women of childbearing potential alongside 84% diarrhea, hypophosphatemia, and rash.",
            "The paradigm shifted in 2026 when Parabilis's direct β-catenin:TCF stapled Helicon zolucatetide (FOG-001) posted ~72–74% ORR in CTNNB1-mutant desmoid tumors (NCT05919264), launched its registrational Phase 3 trial on December 17, 2026, and entered CRC combination trials with daraxonrasib. With manageable GI and fatigue side effects, monitored bone/electrolyte homeostasis, and none of the severe ovarian failure of γ-secretase inhibitors, zolucatetide validated stapled Helicons as a true intracellular PPI modality—with IV/SC delivery logistics and complex carcinoma combinations as the next engineering frontiers."
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 5. PIK3CA (PI3Kα)
  // =========================================================================
  pik3ca: {
    narrativeBridgeIn:
      "After fighting flat, pocketless surfaces on KRAS and β-catenin, you might expect an enzyme with a crisp, deep keyhole to be easy to drug. PIK3CA proves otherwise—revealing how healthy liver sugar metabolism can boomerang right back to rescue a tumor.",
    narrativeBridgeOut:
      "PIK3CA operates on the inside of the cell membrane inside the PI3K/AKT lipid circuit. Next we step up to the cell surface to meet EGFR—one of four ERBB receptors out of ~58 human surface receptor tyrosine kinases, and precision oncology's 25-year chess match across small-molecule TKIs, bispecifics, and a stark 2026 T-cell safety lesson.",
    eli5: {
      hook: "PI3Kα—one of four Class I lipid-kinase isoforms running the PI3K/AKT circuit—has a deep, easy-to-plug keyhole, yet healthy liver cells use that exact same isoform for insulin sugar uptake and fire back a 5- to 20-fold insulin surge!",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "Among the ~10,000 proteins running a human cell's parallel growth and metabolic circuits (such as MAPK, WNT, JAK/STAT, and hormone signaling), the PI3K/AKT/mTOR lipid pathway uses four closely related Class I PI3K enzyme isoforms—PI3Kα, PI3Kβ, PI3Kγ, and PI3Kδ (within a broader family of eight human PI3Ks). While PI3Kγ and PI3Kδ act mainly in immune cells and PI3Kβ responds to G-protein-coupled cues, PI3Kα (built from PIK3CA) is the isoform specifically wired to insulin and growth-factor receptors to coordinate blood-sugar uptake in liver and muscle alongside cell growth and survival.",
            "When a typo jams PI3Kα permanently ON, cancer cells act as if they are bathed in endless growth and sugar signals even when hormones are shut off. Look across the body map on the right: PIK3CA is mutated in nearly 4 out of 10 hormone-receptor-positive breast cancers, 4 out of 10 uterine cancers, and 4 out of 10 ovarian clear-cell cancers.",
            "It also strikes roughly 1 in 5 head-and-neck cancers (especially HPV-positive tumors), bladder cancers, and colon cancers, plus about 1 in 8 squamous lung cancers."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "In a healthy cell, the active PI3Kα engine (called p110α) carries its own built-in safety cover (called p85α) clamped tightly over its side so it stays asleep until needed. When insulin or a growth factor activates a surface receptor, the safety cover unlatches, docks the engine onto the inner cell wall, and lets it flip fat molecules in the membrane from PIP2 into high-energy PIP3 beacons. Those beacons summon survival helpers (AKT and mTOR) and send sugar doors (GLUT4) to the surface of healthy muscle and fat cells.",
            "Cancer mutations jam this engine open in two totally different ways. Typos in the middle coil (like E542K and E545K) flip an electrical charge so the safety cover gets pushed away like two repelling magnets. Typos near the business end (like H1047R) reshape its tail so the engine sticks straight onto the cell membrane and fires on its own—and roughly 1 in 8 breast tumors even carry two typos on the same copy, cranking it even hotter!",
            "Here is the wild twist when doctors tried plugging PI3Kα with early pills: blocking normal PI3Kα inside a patient's healthy liver and muscles stops them from absorbing sugar. Blood sugar shoots sky-high, and the pancreas panics and dumps 5 to 20 times normal insulin into the bloodstream—and that giant insulin surge lands right on the tumor's own insulin receptors and turns PI3K right back ON!"
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Rotate the 3D crystal structure on the right and you will spot the exact design puzzle in a single glance! The blue engine (p110α) is clasped by its gray safety cover (p85α), and the teal first-generation pill (alpelisib) fits neatly into the deep fuel keyhole right at Val851.",
            "Now find the two bright red cancer hotspots—Glu545 (sitting right where the gray safety cover touches) and His1047 (out on the membrane-hugging edge). Notice how far away BOTH red hotspots sit from the teal pill's keyhole! Because the fuel keyhole looks almost identical in mutant cancer cells and healthy liver cells, a pill plugged into that main keyhole shuts down healthy liver sugar control just as hard as it hits the tumor.",
            "To beat that insulin boomerang, next-generation drug designers used giant computer movies of the moving protein to spot hidden side pockets that ONLY open up in mutant PI3Kα. New pills like RLY-2608 and tersolisib slip into those mutant-only side pockets, shutting off cancer PI3Kα while leaving healthy liver PI3Kα undisturbed!"
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "Flipping PI3Kα permanently ON sets off a rapid three-step chain reaction. First, PIP3 beacons flood the inner wall and summon AKT, overwhelming its main PIP3-clearing brake PTEN (alongside parallel feedback brakes like SHIP2 and S6K1). Second, AKT fires up protein-building factories (mTOR), locks self-destruct switches (FOXO) out of the nucleus, and helps estrogen receptors keep growing even during hormone-blocking therapy.",
            "Trace the dominoes to the third degree and you see why early ATP-pocket pills struggled and how newer combinations and mutant-selective side-pocket pills broke through. First, blocking PI3Kα inside the tumor wakes up FOXO, which immediately orders the cell to build MORE surface receptors (HER3, IGF1R, and insulin receptors) just as the liver's 5- to 20-fold insulin tsunami arrives—unless you pair PI3Kα drugs with hormone and cell-cycle blockers or switch to mutant-selective allosteric pills.",
            "Second, blocking PI3Kα in breast cancer can unexpectedly unlock estrogen gene switches unless estrogen receptors are degraded at the exact same time—the exact secret behind the landmark triple combo with inavolisib. Third, tumors that eventually escape PI3Kα pills often delete their PTEN brake so a cousin enzyme (PI3Kβ) takes over, telling doctors to step one rung lower to block AKT."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "Hyperactive PI3Kα also starves nearby killer T-cells: by gobbling up local sugar and dumping lactic acid, while pulling in suppressive macrophages and nudging PD-L1 up, it turns the tumor neighborhood acidic and exhausting for immune fighters. Early 'pan-PI3K' pills like buparlisib hit all four PI3K cousins—including inside the brain—causing severe depression, anxiety, liver injury, and high blood sugar before being abandoned.",
            "Learning from pan-PI3K brain and liver toxicity, chemists first narrowed focus to α-isoform-selective ATP-pocket pills like alpelisib (FDA-approved in 2019 for breast cancer)—which proved PI3Kα clinical benefit yet still blocked healthy liver PI3Kα, triggering severe high blood sugar in more than a third of patients, heavy rashes, and high dropout rates. In October 2024, inavolisib improved selectivity further by preferentially triggering degradation of mutant p110α, enabling a frontline three-drug combo with palbociclib and fulvestrant that doubled progression-free time and extended overall survival (though blood sugar and mouth sores still need watching).",
            "Recognizing that avoiding healthy liver PI3Kα meant leaving the shared ATP pocket altogether, teams then engineered mutant-selective allosteric side-pocket pills—pan-mutant RLY-2608 (zovegalisib) and H1047-focused tersolisib (STX-478)—now racing through late-stage Phase 3 trials after slashing severe Grade 3+ high blood sugar from 37 percent down to low single digits, finally breaking the healthy-liver insulin trap."
          ]
        }
      ]
    },
    hs: {
      hook: "One of four Class I PI3K lipid-kinase isoforms (mutated in ~40% of HR+ breast cancers)—where early orthosteric ATP-pocket pills triggered a 5–20× hepatic insulin boomerang that drove engineers to design mutant-selective allosteric inhibitors.",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "Among a human cell's ~10,000 expressed proteins and parallel signaling circuits (MAPK, WNT, Hippo, JAK/STAT, and nuclear receptors), PIK3CA encodes p110α (124.3 kDa)—one of four Class I PI3K catalytic isoforms (p110α, β, γ, δ, within eight human PI3Ks), pairing with regulatory partner p85α (PIK3R1) as an obligate ~208 kDa heterodimer inside the PI3K/AKT/mTOR lipid pathway. Unlike leukocyte-enriched PI3Kγ/δ or GPCR-coupled PI3Kβ, wild-type PI3Kα specifically executes insulin-driven glucose uptake in liver, skeletal muscle, and adipose tissue while relaying RTK survival cues; when mutated, PIK3CA becomes a dominant constitutive oncogene.",
            "Check the organ map on the right: PIK3CA is mutated in ~35–40% of hormone-receptor-positive (HR+/HER2-) breast cancers (~25% HER2+, ~15% TNBC), ~40% of endometrioid endometrial carcinomas (frequently co-mutated with PTEN), and ~35–45% of ovarian clear-cell carcinomas (often paired with ARID1A).",
            "It is also altered in ~22% of head-and-neck squamous carcinomas (reaching ~30–35% in HPV+ HNSCC with an APOBEC helical-domain signature), ~22% of urothelial bladder cancers, ~18% of colorectal cancers (where co-occurring KRAS blunts single-agent PI3Kα blockade), and ~12% of squamous NSCLC (alongside frequent 3q26 amplification)."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "In quiescent cells, the nSH2 domain of p85α makes inhibitory electrostatic contacts directly against acidic residues (Glu542/Glu545) in p110α's helical domain, clamping kinase activity OFF. When insulin or growth factors phosphorylate YXXM motifs on RTKs or IRS1/2, p85α's SH2 domains grab those phosphotyrosines, lifting the clamp and recruiting p110α to the inner plasma membrane. Assisted by RAS·GTP, p110α phosphorylates membrane PIP2 to PIP3, recruiting PDK1 and AKT to drive mTORC1 growth, nuclear FOXO exclusion, and GLUT4 translocation/hepatic glycogen synthesis—until PTEN erases PIP3 and S6K1 negative feedback degrades IRS1.",
            "Cancer hotspots hijack two distinct structural mechanisms: exon 9 helical-domain mutants (E542K/E545K, ~30–35% of cases) flip negative Glu to positive Lys to electrostatically repel the inhibitory p85α nSH2 clamp, whereas exon 20 kinase-domain mutants (H1047R/L, ~35–40%) remodel the C-terminal tail and activation loop to super-charge membrane lipid engagement independently of RAS. Remarkably, ~12–15% of PIK3CA-mutant breast cancers carry double-cis mutations on the same allele—which paradoxically sensitizes them even more strongly to PI3Kα inhibitors.",
            "Yet drugging PI3Kα uncovered an astonishing systemic boomerang (Hopkins et al., Nature 2018): when a non-mutant-selective pill blocks wild-type p110α in healthy liver and muscle, GLUT4 translocation stalls, blood glucose spikes, and the pancreas releases a 5- to 20-fold surge of insulin—which binds tumor insulin receptors (amplified simultaneously by intracellular FOXO→HER3/IGF1R/INSR rebound and lost S6K1→IRS1 feedback) and reactivates PIP3/AKT right through the drug!"
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Inspect the 3D crystal structure on the right (PDB 4JPS): p110α (blue) forms a classic, deep ATP-binding kinase cleft anchored at Val851 (red), occupied cleanly by the early α-selective orthosteric inhibitor alpelisib (teal), while the inhibitory p85α nSH2 domain (slate-gray) presses against the helical domain.",
            "Now locate the two primary oncogenic hotspots highlighted in red: Glu545 sits far away at the p85α helical interface, and His1047 sits out on the membrane-binding C-terminal loop. Because neither mutation alters the conserved ATP cleft directly, orthosteric ATP-competitive pills hit mutant and wild-type hepatic p110α with virtually identical affinity—driving on-target hyperglycemia and the insulin boomerang.",
            "Learning that the shared ATP cleft cannot cleanly separate mutant cancer p110α from wild-type liver p110α, structural biologists turned to long-timescale molecular dynamics and cryo-EM/X-ray crystallography to uncover cryptic allosteric pockets adjacent to the activation loop and C-terminal tail that open selectively in mutant p110α. Relay's pan-mutant RLY-2608 (zovegalisib) and Scorpion/Lilly's H1047X-selective, CNS-penetrant STX-478 (tersolisib) bind these mutant-deformed pockets while sparing wild-type liver PI3Kα—while Roche's orthosteric inavolisib exploits differential stability to selectively trigger ubiquitin-proteasome degradation of mutant p110α."
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "At the first degree, mutant p110α generates constitutive membrane PIP3 to recruit PDK1 and AKT1/2/3 while evading p85α autoinhibition and opposing the PTEN lipid phosphatase. At the second degree, AKT switches ON TSC2-|Rheb→mTORC1→S6K1/4E-BP1 translation, phosphorylates KMT2D and ERα to drive ligand-independent endocrine resistance, locks FOXO3a out of the nucleus, and—in healthy liver/muscle—governs GLUT4 glucose clearance.",
            "At the third degree, three clinical engineering hooks govern modern therapy. First, sparing wild-type hepatic GLUT4 with mutant-selective allosteric pills (RLY-2608, STX-478) breaks the 5–20× insulin-surge boomerang (whereas orthosteric ATP-pocket pills require ketogenic or SGLT2-inhibitor protocols to blunt those surges). Second, because PI3K blockade relieves AKT suppression of KMT2D and opens ERα chromatin, simultaneously blocking ER, CDK4/6, and mutant p110α upfront (INAVO120) converts cytostasis into an overall survival win.",
            "Third, tumors progressing on PI3Kα inhibitors frequently acquire biallelic PTEN loss, shifting PIP3 production onto basal PI3Kβ—signaling a rational pivot downstream to pan-AKT inhibition (capivasertib) or combined PI3Kα+β coverage."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "Constitutive PI3Kα→AKT→mTORC1 fuels intense GLUT1 Warburg glycolysis and lactic-acid export that starves CD8+ T-cells (Trick 8), recruits M2/SPP1+ macrophages via VEGF/CCL2/CSF1 (Trick 7), and boosts PD-L1 translation (Trick 1). Early pan-Class-I PI3K inhibitors like Novartis's brain-penetrant buparlisib (BKM120) failed despite modest BELLE-2 PFS because blocking all four isoforms across the BBB caused severe depression, anxiety, suicidal ideation, and ~25% Grade 3/4 hepatotoxicity.",
            "Learning from pan-Class-I brain and liver toxicity, teams first developed ~50× α-isoform-selective orthosteric inhibitor alpelisib (SOLAR-1, FDA approved 2019 + fulvestrant: mPFS 11.0 vs 5.7 mo, HR 0.65), yet WT hepatic blockade still caused 64% any-grade / 37% Grade 3/4 hyperglycemia, severe rash, diarrhea, and ~25% discontinuation. Genentech/Roche's >300× α-selective mutant-degrader inavolisib (Itovebi, FDA approved Oct 2024) cleared frontline triplet pairing with palbociclib + fulvestrant in Phase 3 INAVO120—doubling mPFS (15.0 vs 7.3 mo, HR 0.43) and delivering a landmark OS win (34.0 vs 27.0 mo, HR 0.67), with manageable hyperglycemia (59% all-grade, ~6% Gr3/4), neutropenia, and stomatitis (51%).",
            "To break the hepatic insulin ceiling completely, chemists next engineered mutant-selective allosteric inhibitors that bypass the conserved ATP pocket: Relay's pan-mutant RLY-2608 (zovegalisib, ReDiscover-2 Phase 3 vs capivasertib) slashed Grade 3+ hyperglycemia to ~2–3% with strong post-CDK4/6i PFS, while Lilly/Scorpion's CNS-penetrant H1047X-selective tersolisib (STX-478, >14× over WT, now in Phase 3) posted minimal severe hyperglycemia or rash—trading narrower activity in helical E542K/E545K mutants for exquisite kinase-mutant selectivity."
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 6. EGFR — FLAGSHIP
  // =========================================================================
  egfr: {
    narrativeBridgeIn:
      "If PIK3CA taught oncology about healthy-organ metabolic boomerangs, EGFR is precision medicine's grand 25-year chess match—spanning three generations of mutant-selective pills, dual-receptor bispecifics, tumor-anchored scar-wall sponges, and April 2026's unforgettable lesson in T-cell target hygiene.",
    narrativeBridgeOut:
      "Signals from parallel circuits like EGFR/MAPK, WNT/β-catenin, and PI3K/AKT frequently converge inside the nucleus on MYC—one of three MYC-family transcription factors (among ~1,600 human transcription factors) whose flexible coiled-coil shape cranks up ribosomes, glutamine hunger, and a double immune cloak all at once.",
    eli5: {
      hook: "EGFR—one of four ERBB surface receptors out of ~58 human receptor tyrosine kinases—sparked a 25-year chess match across three TKI generations, while dense healthy EGFR in skin and gut halted a masked T-cell engager in 2026.",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "A human cell's outer membrane is studded with roughly 58 different surface receptor tyrosine kinases—plus hundreds of hormone, cytokine, and WNT sensors—feeding parallel MAPK, PI3K/AKT, and JAK/STAT circuits rather than a single sensor. EGFR (ERBB1/HER1) is one of four closely related ERBB receptors (EGFR, HER2, HER3, and HER4) protruding through the surface of skin, gut, and lung cells to catch specific EGF-family repair signals and switch on an indoor kinase motor alongside neighboring receptors like MET, FGFR, and IGF1R.",
            "Look across the organ map on the right: EGFR causes trouble in two different ways depending on the organ. In lung adenocarcinoma—about 15 percent of Western cases and 40 to 50 percent of East Asian cases, especially in people who never smoked—typos jam the indoor motor permanently ON. In over 8 out of 10 head-and-neck cancers and 7 out of 10 left-sided colon cancers, cancer cells simply plaster way too many normal EGFR antennas across their roof.",
            "In nearly half of deadly adult glioblastoma brain tumors, EGFR is massively copied or loses part of its outdoor cap so it hums on its own, and it is also frequently amplified in esophageal cancer."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "Normally, a single EGFR antenna rests folded shut on the cell surface so it cannot fire by accident. When an outside growth signal snaps onto its roof, the antenna unfolds an arm and locks back-to-back with a neighbor antenna. Inside the cell, one motor nudges its partner's motor awake, lighting up docking hooks on its tail that launch both the RAS growth highway and the PI3K survival highway—until a clean-up tag pulls the used antenna inside to be recycled.",
            "In EGFR-mutant lung cancer, two classic typos (called exon 19 deletions and L858R) jam the indoor motor open even with zero outside signal. Because the lung tumor becomes totally addicted to this single stuck motor, third-generation pill osimertinib shuts it off so sharply that roughly 3 out of 4 tumors shrink fast—even metastases hiding in the brain!",
            "Yet cancer plays an astonishing game of Darwinian chess. A tiny 1-percent pocket of quiet 'persister' cells hunkers down until one of three escapes emerges: a tiny change right inside the motor that breaks the pill's grip (T790M beat early pills, then C797S broke osimertinib's sulfur hook); turning up a backup rooftop antenna called MET or HER3 to route around EGFR; or—in 5 to 15 percent of cases—shape-shifting completely into EGFR-negative small-cell lung cancer!"
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Spin the 3D crystal structure on the right to see precision chemistry at its finest. Unlike smooth KRAS or flat β-catenin, EGFR's indoor blue kinase motor has a crisp, deep fuel keyhole—which is why tiny oral pills have fought a twenty-five-year chess match right inside this pocket!",
            "Look closely at the two bright red residues guarding the teal drug (osimertinib). First-generation pills got kicked out when cancer mutated the 'gatekeeper' hinge to a bulky bump called Met790 (top red marker). Third-generation osimertinib was custom-sculpted to tuck neatly past that bulky red Met790 bump AND snap an irreversible chemical bond onto a nearby sulfur hook called Cys797 (second red marker)—hitting mutant lung cancer over a hundred times harder than healthy skin EGFR!",
            "That exact red Cys797 hook also explains the next chess move: when lung tumors mutate Cys797 to a serine (C797S), the sulfur hook vanishes and osimertinib can no longer lock on, driving fourth-generation pills that grip outside pockets instead. Meanwhile, EGFR's outer rooftop antenna is super easy for giant antibodies to grab—but because healthy skin and gut cells are covered in normal EGFR antennas, turning T-cells loose on it proved far too dangerous."
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "Firing EGFR sets off a dual highway from the first domino: one branch switches on KRAS and ERK to drive division and erase self-destruct proteins, while the second pairs EGFR with a partner antenna called HER3 to switch on PI3K and AKT survival—and if EGFR gets blocked, a neighbor antenna called MET can step right in to light up both highways again.",
            "Move out to the third degree and four clever engineering angles jump out. First, blocking BOTH EGFR and its favorite backup antenna MET at the same time (with a two-headed antibody called amivantamab) or firing a guided-missile ADC at partner HER3 closes the biggest bypass escape routes.",
            "Second, in head-and-neck tumors stuffed with EGFR, scar-making fibroblasts weave dense TGF-β collagen walls around the cancer—so a clever fusion drug (ficerafusp alfa) uses EGFR simply as a rooftop parking spot to park a local TGF-β sponge right on the tumor without causing bleeding across the body! Third, spotting broken TP53 and RB1 warns doctors early about small-cell lung cancer shape-shifting. And fourth, healthy skin and gut EGFR sets a strict safety ceiling on how lethal any surface-attacking drug is allowed to be."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "EGFR-driven tumors dodge immunity by staying 'cold' with low T-cell numbers and high calming adenosine in lung cancer, weaving TGF-β scar walls in head-and-neck cancer, or shape-shifting into small-cell lung cancer. Over 25 years, drug engineers solved each clinical wall in turn: first-generation reversible pills (gefitinib, erlotinib) launched targeted lung therapy before tumors evolved the T790M pocket bump and patients struggled with wild-type skin rash; learning from that escape, chemists built third-generation brain-reaching covalent osimertinib to clear T790M while sparing normal skin EGFR (with milder rash, dry skin, nail inflammation, diarrhea, and rare 3–4% lung inflammation); meanwhile extracellular antibodies cetuximab and panitumumab became colon and head-and-neck staples (causing classic acne-like rash and low magnesium).",
            "Once osimertinib revealed that tumors escape through bypass receptors like MET and HER3—or through TGF-β scar walls in head-and-neck cancer—protein engineers built multi-specific antibodies and ADCs to close those exact detours: J&J's two-headed EGFR×MET antibody amivantamab (plus lazertinib) preemptively shut down MET escape to beat osimertinib alone on overall survival (trading heavier skin/nail sores, swelling, and blood-clot risk requiring preventive blood thinners, plus an easier under-the-skin shot), Bicara's EGFR×TGF-β sponge ficerafusp alfa advanced into late-stage head-and-neck trials with Keytruda, and HER3-DXd proved mutation-agnostic rescue with modest progression gains and lung ILD monitoring.",
            "Yet April 2026 delivered one of modern oncology's starkest physics lessons: Janux halted its protease-masked EGFR×CD3 T-cell engager (JANX008). Even with a safety mask designed to stay ~99 percent closed outside tumors, healthy skin and gut cells pack so much normal EGFR—and just enough natural scissors to nick the mask—that unleashing killer T-cells crossed an unforgiving skin-and-gut toxicity cliff, teaching drug engineers why super-lethal immune weapons demand cleaner tumor-only targets or double-locked masks."
          ]
        }
      ]
    },
    hs: {
      hook: "Precision oncology's 25-year chess match: three generations of covalent TKIs, EGFR×MET bispecifics, and tumor-anchored TGF-β traps—paired with April 2026's stark proof that healthy skin/gut WT EGFR breaks masked CD3 T-cell engagers.",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "Out of ~58 human surface receptor tyrosine kinases (operating across ~10,000 cellular proteins alongside parallel WNT, Hippo, Notch, and nuclear-receptor pathways), EGFR (ERBB1 / HER1, 134.3 kDa, ~16 nm) is one of four ERBB family receptors (EGFR, HER2, HER3, HER4) feeding the RAS→RAF→MEK→ERK and PI3K→AKT→mTORC1 cascades alongside parallel RTKs such as MET, FGFR, and IGF1R. As a dominant oncogene, EGFR drives cancer via two completely different genetic architectures depending on tissue lineage.",
            "In lung adenocarcinoma (~15% of Western and ~40–50% of East Asian cases, strongly enriched in never-smokers), activating intracellular kinase-domain mutations—exon 19 deletions (~45%), L858R (~40%), and sterically occluded exon 20 insertions (~8–10%)—lock the kinase asymmetrically ON and create profound oncogene addiction to oral TKIs.",
            "Conversely, in >80–90% of head-and-neck squamous cell carcinomas (HNSCC), ~70% of left-sided RAS/BRAF-WT colorectal cancers, and ~20% of esophageal squamous carcinomas, wild-type EGFR overexpression drives proliferation extracellularly—while ~45–50% of IDH-WT glioblastomas harbor EGFR amplification and ~25% express the truncated EGFRvIII ectodomain mutant."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "Wild-type EGFR rests on the plasma membrane as an intramolecularly tethered monomer (domains II and IV folded shut) with its intracellular kinase locked in an inactive αC-helix-out state. Binding EGF, TGF-α, amphiregulin, or epiregulin bridges domains I and III, snapping open the dimerization arm so two receptors (EGFR:EGFR or EGFR:HER2/HER3) lock back-to-back. Inside, EGFR activates asymmetrically: the C-lobe of the 'activator' kinase pushes the αC-helix of the 'receiver' kinase inward, driving trans-autophosphorylation of C-terminal tyrosines (Tyr992/1068/1148/1173) to recruit GRB2/SOS1, HER3/PI3K, and STAT3—until Tyr1045 recruits the E3 ligase c-CBL for lysosomal downregulation.",
            "Activating NSCLC mutations (exon 19 del shortening the β3–αC loop; L858R destabilizing the inactive activation loop) lock the αC-helix permanently inward while paradoxically lowering ATP affinity—giving oral TKIs a huge biochemical window. Shutting off mutant EGFR with osimertinib collapses ERK/AKT within hours, triggering massive BIM accumulation and ~75–80% clinical response rates including CNS metastases.",
            "Under continuous TKI selection, ~1% quiescent drug-tolerant persisters (sustained by YAP1/TEAD, AXL, and HER3) incubate a classic three-way resistance split: (1) on-target pocket escape—first gatekeeper T790M (~50–60% post-1st-gen TKIs, restoring high ATP affinity), then covalent-anchor loss C797S (~10–25% post-osimertinib); (2) bypass RTKs—especially MET amplification (~15–20%) and HER3 dimerization re-igniting PI3K/ERK; or (3) RB1/TP53-licensed neuroendocrine lineage transformation into EGFR-negative SCLC (~5–15%)."
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Examine the 3D crystal structure on the right (PDB 6JX0): EGFR's intracellular kinase domain (blue) presents a deep, highly druggable ATP-binding cleft flanked by two pivotal resistance residues highlighted in red—gatekeeper Met790 (T790M) and solvent-front Cys797—alongside Leu858 on the activation loop.",
            "While 1st-generation reversible quinazolines (gefitinib, erlotinib) hit wild-type EGFR in skin/gut and clashed sterically with bulky T790M, AstraZeneca's 3rd-generation osimertinib (teal) packs cleanly against Met790 while forming an irreversible covalent bond with the nucleophilic Cys797 thiol—achieving >100× selectivity for sensitizing/T790M mutants over WT EGFR! Look right at that teal-to-red Cys797 bond to see why mutating Cys797 to Ser (C797S) instantly breaks covalent anchoring and drives 4th-generation non-covalent/allosteric TKI programs.",
            "Extracellularly, EGFR's 16 nm ectodomain is effortlessly accessible to antibodies (cetuximab, amivantamab, ficerafusp), ADCs, and T-cell engagers—yet its dense wild-type expression across normal skin keratinocytes and intestinal crypt epithelium imposes an unforgiving modality-hygiene boundary: signaling blockers cause manageable rash/diarrhea, whereas picomolar CD3 T-cell cytolysis cannot tolerate even tiny mask leakage."
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "At the first degree, phosphorylated EGFR recruits GRB2/SOS1→KRAS, trans-phosphorylates kinase-dead HER3 (six p85 docking sites) to fire PI3Kα→AKT, cross-talks with MET bypass receptors, and activates STAT3/PLCγ1. At the second degree, sustained ERK degrades pro-apoptotic BIM, HER3/MET sustains AKT/mTORC1 survival, and in EGFR-high HNSCC/NSCLC, TGF-β drives CAF collagen walls and EMT.",
            "At the third degree, four high-leverage clinical hooks emerge. First, preemptively blocking MET alongside EGFR (amivantamab + lazertinib) or deploying a HER3 cleavable bystander ADC (patritumab deruxtecan) closes the dominant non-genetic bypass routes. Second, baseline TP53+RB1 co-mutation in EGFR NSCLC warns clinicians to watch for ~5–15% SCLC neuroendocrine transformation requiring platinum-etoposide or DLL3 TCE surveillance rather than another EGFR TKI.",
            "Third, because untargeted systemic TGF-β antibodies caused mucosal bleeding and keratoacanthomas, Bicara's ficerafusp alfa exploits abundant HNSCC EGFR as a surface anchor to park a TGF-βRII cytokine sponge right on the tumor—dissolving CAF collagen walls locally to potentiate pembrolizumab. Fourth, WT epithelial EGFR in skin and gut defines the 2026 modality-hygiene wall against single-masked CD3 T-cell engagers."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "EGFR tumors deploy four immune-escape tricks: CAF TGF-β collagen walls in HNSCC/NSCLC (Trick 6), low-TMB myeloid/Treg-suppressed 'cold' lung TMEs that resist PD-1 monotherapy (Trick 7), SCLC lineage transformation (Trick 5), and CD73/adenosine export (Trick 8). Precision lung therapy began with 1st-gen TKIs (gefitinib IPASS 71% ORR in mutant vs 1% WT; acneiform rash, diarrhea, T790M relapse at ~10 mo), before 3rd-gen CNS-penetrant osimertinib (Tagrisso) set the modern backbone across FLAURA (mPFS 18.9 vs 10.2 mo; mOS 38.6 vs 31.8 mo), FLAURA2 (+ chemo mPFS 25.5 mo), and adjuvant ADAURA (with mild-to-moderate rash, paronychia, diarrhea, and rare ~3–4% ILD). Extracellular mAbs cetuximab/panitumumab remain indispensable in left-sided WT CRC, HNSCC, and BRAF/KRAS CRC feedback combinations (acneiform rash >80%, hypomagnesemia).",
            "Next-generation biologics expanded the battlefield: J&J's Fc-enhanced EGFR×MET bispecific amivantamab (Rybrevant) won approvals in 1L exon 20 ins (PAPILLON) and 1L classical EGFR NSCLC + lazertinib (MARIPOSA beating osimertinib on PFS [23.7 vs 16.6 mo] and OS, with heavier rash/paronychia, edema, and VTE requiring prophylactic anticoagulation; SC formulation slashes infusion reactions). Bicara's EGFR×TGF-β trap ficerafusp alfa advanced to pivotal Phase 2/3 FORTIFI-HN01 + pembrolizumab in HPV-negative HNSCC (manageable EGFR rash and mild mucocutaneous bleeding), while HER3-DXd posted 29.8% post-osimertinib ORR (HERTHENA-Lung01) and met PFS in HERTHENA-Lung02 (5.8 vs 5.4 mo, with ~5% DXd-class ILD and cytopenias; BLA withdrawn in 2025 pending strategy reassessment).",
            "Finally, April 2026 etched Wall 3 into industry memory when Janux halted its protease-masked EGFR×CD3 T-cell engager JANX008 (NCT05783622): because healthy skin and GI crypts express abundant WT EGFR alongside non-zero basal proteases, even a ~99%-attenuated single mask leaked enough picomolar CD3 killing to breach the skin/gut safety window—pivoting T-cell engineering toward cleaner intracellular pMHC targets and double-masked AND-gates."
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 7. MYC
  // =========================================================================
  myc: {
    narrativeBridgeIn:
      "Signals from parallel upstream pathways like EGFR/MAPK, WNT/β-catenin, and PI3K/AKT frequently converge inside the nucleus on MYC—one of three MYC-family transcription factors (among ~1,600 human transcription factors) whose flexible coiled-coil shape amplifies ribosomes, glutamine hunger, and a double immune cloak all at once.",
    narrativeBridgeOut:
      "MYC sits at the bottom of the signaling cascade where its spaghetti-like shape resists tiny pills. Next we step back up the MAPK relay to BRAF—a crisp kinase whose dimer physics shocked drug hunters with paradoxical secondary skin cancers and a colon-cancer feedback trap.",
    eli5: {
      hook: "MYC—one of three MYC-family gene-readers among ~1,600 human transcription factors—folds with partner MAX into two slick chopsticks on DNA, amplifying protein factories, glutamine hunger, and a double immune cloak all at once.",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "Inside a human cell's nucleus, roughly 1,600 different gene-reading proteins (transcription factors) run specialized genetic programs across parallel circuits—such as p53 for DNA damage, TCF/LEF for WNT, E2F for DNA copying, and hormone receptors like ER and AR. Within that huge cast, c-MYC (MYC) is one of three closely related MYC-family transcription factors (alongside MYCN and MYCL) that acts as a broad growth amplifier whenever upstream circuits like MAPK, WNT/β-catenin, or PI3K/AKT turn it on—making it dysregulated in over half of all human cancers through extra gene copies, chromosome swaps, or nonstop upstream signals.",
            "Scan the organ map on the right to see MYC (along with its close siblings MYCN and MYCL) in action: a chromosome swap putting MYC under an immune-gene booster drives virtually 100 percent of Burkitt lymphomas—some of the fastest-dividing tumors known—as well as aggressive 'double-hit' B-cell lymphomas and ~40 percent of multiple myeloma.",
            "Extra copies of MYC family genes also power roughly a third of high-grade ovarian cancers, triple-negative breast cancers, late-stage prostate cancers, and small-cell lung cancers, about a quarter of liver cancers, and high-risk childhood brain medulloblastomas and neuroblastomas (MYCN)."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "Healthy cells treat MYC like rocket fuel: they keep it tightly rationed with a lifespan of just twenty to thirty minutes! When a growth signal briefly arrives, MYC pairs up with its mandatory buddy MAX to grab DNA, wakes up paused gene-copying machines to build fresh ribosomes and nutrients, and then gets tagged twice in sequence so a shredder helper (FBXW7) destroys it promptly. Best of all, healthy MYC carries a built-in self-destruct fuse: if too much MYC ever builds up by mistake, it immediately trips the p53 emergency alarm to kill the rogue cell.",
            "Cancer cuts that safety fuse (usually by breaking p53 or boosting survival shields) and floods the nucleus with 10 to 100 times normal MYC—via giant gene copies, tiny floating DNA rings, chromosome swaps, or typos that erase its twenty-minute shredder tag.",
            "At those towering levels, MYC spills past its usual DNA parking spots and blankets active control switches across the entire genome! It coordinates all three of the cell's RNA-making factories at once to double ribosome production, hooks the cell's power plants completely onto an amino acid called glutamine, and marches straight onto the DNA switches for TWO immune shields—telling both macrophages ('don't eat me') and T-cells ('stand down') to back off."
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Spin the 3D crystal structure on the right and you will understand instantly why MYC has been called oncology's ultimate 'undruggable' target! Floating alone, most of MYC is floppy like cooked spaghetti with no fixed 3D shape at all. Only when it zips onto its gray buddy MAX does its tail fold into the sleek blue-and-gray pair of coiled chopsticks straddling the orange DNA double helix.",
            "Look all along those smooth blue and gray helices: there is ZERO deep keyhole, ZERO enzyme slot, and nowhere for a tiny classical pill to grip tightly without slipping straight off!",
            "Because thumbtack-sized pills could not handcuff two slick chopsticks, scientists invented clever workarounds—led by OMO-103 (Omomyc), a 91-amino-acid cell-entering mini-protein built like a decoy pair of chopsticks! It slips into the nucleus, grabs MYC and MAX into dud pairs, and pries active MYC cleanly off DNA—clearing its first human trial safely in 2024."
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "MYC's first domino is zipping onto MAX, calling in chromatin boosters (BRD4) and gene-release motors (CDK7/CDK9), and hiding behind a bodyguard kinase (Aurora A) that blocks its shredder. Its second domino fires three massive engines simultaneously: hyper-speed ribosome factories, heavy glutamine burning inside mitochondria, and direct printing of the CD47 and PD-L1 surface cloaks.",
            "Follow those engines out to the third degree and MYC's own greed exposes three juicy weak spots. First, MYC-high tumors get so addicted to glutamine fuel and fresh DNA building blocks that starving their glutamine pipeline can trigger rapid oxidative cell death (though clever tumors try backup routes, so combinations help).",
            "Second, running ribosome factories at breakneck speed tangles DNA strands during copying, creating vulnerability to drugs that stall ribosomal RNA production or protein-building starters. Third, because MYC directly turns ON both CD47 and PD-L1, turning MYC down collapses BOTH immune shields at the same time—giving a strong reason to pair future MYC blockers with checkpoint immunotherapy."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "Few drivers cloak a tumor as thoroughly as MYC: it directly prints the CD47 'don't eat me' badge against macrophages and the PD-L1 brake against T-cells, strips the neighborhood of sugar and glutamine while dumping acid, and teams up with KRAS to pull in tumor-guarding macrophages. For years, drug hunters tried shutting down MYC indirectly using epigenetic BET/BRD4 pills (birabresib, molibresib) or gene-copying kinase blockers (CDK7/CDK9 inhibitors like SY-5609 and enitociclib). Almost all stalled in solid tumors because those broad switches also run healthy bone marrow and gut lining—causing severe drops in platelets and white blood cells before MYC ever disappeared.",
            "Another creative angle used Aurora A kinase blocker alisertib to bend Aurora A out of shape so it drops MYC into the shredder—showing promising hints in MYC-high small-cell lung cancer, yet hitting bone-marrow white-cell limits because healthy dividing cells also need Aurora A.",
            "The historic turning point came in 2024 with Peptomyc's cell-entering mini-protein OMO-103 (Omomyc). For twenty years, experts feared blocking MYC directly would wreck healthy gut and bone marrow—yet OMO-103 proved safely tolerated in humans with mostly mild infusion chills/fever and fatigue, verified MYC gene shutdown in patient biopsies, and stabilized tumors (now advancing in pancreatic cancer and osteosarcoma combos). Alongside early oral MYC-glue degraders like WBC100, direct MYC targeting is finally moving from impossible dream to active clinical race."
          ]
        }
      ]
    },
    hs: {
      hook: "One of three MYC paralogs (among ~1,600 human transcription factors) acting as a major convergence amplifier downstream of KRAS, WNT, and EGFR—an intrinsically disordered bHLH-LZ heterodimer with MAX driving ribosomes, glutamine addiction, and direct CD47 + PD-L1 immune cloaking.",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "Among ~1,600 human transcription factors coordinating specialized gene programs across ~10,000 expressed cellular proteins (alongside parallel nuclear effectors such as E2F, TCF/LEF, YAP/TEAD, FOXO, and nuclear hormone receptors), MYC (c-MYC, 48.8 kDa; sharing a three-paralog family with MYCN and MYCL) serves as a major convergence oncogene—dysregulated in >50–70% of malignancies via chromosomal translocation, focal/ecDNA amplification, or relentless upstream stabilization by KRAS/ERK, APC/β-catenin, and PI3K/AKT. Unlike pathway-restricted factors, overabundant MYC invades enhancers to act as a broad transcriptional amplifier.",
            "The organ map reveals its sweeping clinical reach: t(8;14) IGH–MYC super-enhancer translocations drive ~100% of Burkitt lymphomas (Ki-67 ~100%) and ~10–15% of aggressive 'double-hit' DLBCLs (with ~40% dysregulation in multiple myeloma). Focal 8q24 MYC (or 2p24 MYCN / 1p34 MYCL) amplification strikes ~35–45% of basal-like TNBC, ~30–40% of high-grade serous ovarian cancers, ~30% of CRPC and SCLC (driving NEUROD1/YAP1 lineage switching), ~25% of HCC, ultra-high-risk Group 3 medulloblastoma, and ~20–25% of high-risk pediatric neuroblastoma (MYCN)."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "In healthy cells, MYC is an ultra-short-lived (~20–30 min) mitogen pulse. Unfolded MYC acquires structure only upon heterodimerizing with its obligate partner MAX (18.3 kDa) via their basic helix-loop-helix leucine-zipper (bHLH-LZ) domains to grip canonical E-box DNA motifs (CACGTG), recruiting TRRAP/GCN5 histone acetyltransferases and P-TEFb (CDK9) to phosphorylate RNA Polymerase II (Ser2) and release paused transcription. A dual-phosphorylation clock limits MYC's lifespan: ERK stabilizes Ser62, then GSK3β phosphorylates Thr58 once PI3K/AKT subsides, triggering PP2A removal of Ser62 and SCFFBXW7 ubiquitylation. Crucially, supraphysiological MYC normally activates p14ARF -| MDM2 → p53 and BIM to trigger intrinsic self-destruction.",
            "Once apoptosis/p53 checkpoints fail, tumors unleash MYC via 10–100× gene/ecDNA amplification, IGH super-enhancer hijacking, Thr58/Pro57 degron mutations (blocking FBXW7 degradation while impairing BIM apoptosis), or upstream KRAS/WNT/FBXW7-loss stabilization.",
            "Flooding the nucleus causes 'enhancer invasion' (Lin et al., Cell 2012): MYC:MAX saturates low-affinity enhancers genome-wide, coordinating all three RNA polymerases (Pol I, II, III) to double ribosome biogenesis, transcribing SLC1A5 and suppressing miR-23a/b to crank up mitochondrial glutaminase (GLS1) for obligate glutamine addiction, directly binding CD47 and CD274 (PD-L1) promoters (Casey et al., Science 2016), and leaning on non-catalytic Aurora A (AURKA) scaffolding to block FBXW7 destruction."
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Inspect the 3D crystal structure on the right (PDB 1NKP): c-MYC's bHLH-LZ domain (blue) folds ONLY when zipped onto its obligate MAX partner (slate-gray), forming two sleek, smooth α-helical coiled-coil chopsticks straddling the major groove of E-box DNA (orange), while MYC's entire N-terminal transactivation domain (residues 1–354) is intrinsically disordered with no stable 3D fold.",
            "Notice that zero deep enzymatic cleft, cofactor pocket, or hydrophobic groove exists anywhere along that coiled-coil surface—explaining why decades of classical Lipinski small-molecule MYC:MAX disruptors hit weak micromolar potency and poor in vivo pharmacokinetics.",
            "Modern engineering tackles MYC from four angles: (1) Peptomyc's 91-amino-acid cell-penetrating dominant-negative mini-protein OMO-103 (Omomyc), carrying four leucine-zipper mutations so it mimics the entire coiled-coil interface to sequester MYC/MAX away from DNA; (2) indirect super-enhancer/Pol II blockade (BET/BRD4, CDK7/9); (3) allosteric AURKA stabilizers (alisertib) that bend AURKA to eject MYCN/MYC toward FBXW7; and (4) early small-molecule/glue degraders (MYCi975, oral CHIP-recruiting glue WBC100)."
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "At the first degree, MYC pairs with MAX on chromatin, recruits BRD4 super-enhancers and CDK7/CDK9 (P-TEFb) elongation machinery, and relies on AURKA to fend off FBXW7 degradation. At the second degree, MYC drives RNA Pol I/II/III ribosome biogenesis, SLC1A5/GLS1 mitochondrial glutaminolysis, and direct CD47 + PD-L1 transcription.",
            "At the third degree, three actionable therapeutic vulnerabilities emerge. First, MYC-addicted tumors depend acutely on glutamine anaplerosis and de novo nucleotide synthesis (Wise et al., PNAS 2008), exposing fragility to glutamine prodrugs (DRP-104) or DHODH/IMPDH blockers—though metabolic plasticity via pyruvate carboxylase and macropinocytosis demands combinations.",
            "Second, hyper-active rDNA transcription triggers acute replication-transcription conflicts and vulnerability to RNA Pol I/G-quadruplex inhibitors (CX-5461 / pidnarulex) and eIF4A translation blockers. Third, shutting down MYC (via OMO-103 or MYCi975) collapses BOTH CD47 and PD-L1 simultaneously while restoring interferon recruitment, creating powerful rationale for MYC-inhibitor + anti-PD-1 combinations."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "MYC orchestrates a four-layer immune shield: direct CD47 promoter activation blocking macrophage phagocytosis (Trick 9), direct PD-L1 transcription braking CD8+ T-cells (Trick 1), intense LDHA/GLUT1 Warburg acidosis and glutamine depletion (Trick 8), and KRAS-cooperative CCL9/IL-23 macrophage recruitment (Trick 7). Because direct MYC inhibition long seemed impossible, researchers first tried indirect transcriptional pills targeting chromatin and Pol II cofactors—BET/BRD4 bromodomain inhibitors (birabresib, molibresib; ~5–15% solid-tumor ORRs halted by dose-limiting thrombocytopenia and GI toxicity) and CDK7/CDK9 inhibitors (SY-5609 discontinued 2023; enitociclib narrow therapeutic windows; neutropenia, thrombocytopenia, and GI/liver toxicity)—learning that broad Pol II suppression damages healthy marrow and gut before clearing MYC.",
            "Allosteric AURKA inhibitor alisertib validated conformational MYC/MYCN destabilization (Gustafson et al., Cancer Cell 2014) with intriguing biomarker signals in MYC-high/RB1-null SCLC (+ paclitaxel), though on-target mitotic neutropenia and mucositis constrained broad dosing.",
            "The landmark direct breakthrough arrived in Nature Medicine (2024) with Peptomyc's cell-penetrating mini-protein OMO-103 (Omomyc, n=22 Phase 1): shattering 20 years of dogma that direct MYC blockade would devastate healthy gut and marrow, OMO-103 achieved a remarkably clean safety profile (predominantly Grade 1 infusion chills/fever/rash and mild fatigue, minimal marrow/GI tox), verified biopsy MYC transcriptional shutdown, and yielded 8/19 durable disease stabilizations—now advancing into Phase 1b PDAC (+ chemo) and Phase 2 osteosarcoma alongside early-stage MYC glue degraders like WBC100."
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 8. BRAF
  // =========================================================================
  braf: {
    narrativeBridgeIn:
      "Returning from the nucleus to the cytoplasmic MAPK relay right beneath KRAS, we meet BRAF—a cleanly druggable kinase that nevertheless humbled oncology by teaching us how paired protein dimers and tissue-specific feedback loops can flip a miracle pill into a paradox.",
    narrativeBridgeOut:
      "We have now explored eight flagship oncogenes and tumor suppressors spanning parallel surface, cytoplasmic, and nuclear circuits. Next we move into Drivers 9–12, beginning with RB1—one of three pocket proteins guarding the G1/S cell-cycle restriction point, whose loss breaks CDK4/6 pills and fuels >90% of small-cell lung cancer.",
    eli5: {
      hook: "BRAF is a two-seat tandem bicycle of a kinase—early pills locked solo V600E riders cold in melanoma, yet accidentally pedaled paired normal skin riders into overdrive and needed an EGFR partner to work in colon cancer!",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "Among roughly 518 protein kinases operating across a human cell's ~10,000 proteins and parallel signaling circuits (such as PI3K/AKT, WNT, Hippo, and JAK/STAT), BRAF is one of three closely related RAF kinase cousins—ARAF, BRAF, and CRAF—sitting one step below RAS inside the MAPK growth pathway. All three can pass growth signals down to MEK and ERK, yet BRAF is mutated far more often because its resting shape sits closest to the ON state; when mutated, it fires the MAPK relay nonstop.",
            "Look across the organ map on the right: BRAF mutations power roughly half of all skin melanomas, nearly half of papillary thyroid cancers (plus 30 to 40 percent of aggressive anaplastic thyroid cancers), about 1 in 10 colon cancers, over 95 percent of rare hairy cell leukemias, and roughly 4 percent of lung adenocarcinomas.",
            "Even more strikingly, fused versions of BRAF drive 60 to 70 percent of pediatric low-grade brain gliomas—making BRAF one of the rare cancer genes where drug engineering has transformed both adult and childhood oncology."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "In healthy cells, BRAF stays folded shut and quiet until active KRAS pulls it to the cell wall and locks TWO RAF molecules side-by-side into a working pair (called a dimer)—like two riders climbing onto a tandem bicycle so they can pedal together and switch on MEK and ERK.",
            "In cancer, BRAF breaks in three totally different ways. The famous Class I typo (V600E, ~80 to 90 percent of cases) mimics an always-ON charge so BRAF revs 500 times faster all by itself as a SOLO rider, no partner needed! Class II typos and childhood brain fusions lock two BRAF riders into a permanent pair, while sneaky Class III typos have a broken motor of their own yet grab healthy partner CRAF and super-charge it.",
            "When first-generation BRAF pills hit the clinic in 2011, they shrank V600E melanomas dramatically within weeks—but stunned doctors with two huge surprises! First, in sun-damaged healthy skin cells with paired RAF riders, locking ONE rider with a pill accidentally kicked the EMPTY partner rider into turbo speed, popping up brand-new skin cancers within weeks! Second, in colon cancer (which carries tons of rooftop EGFR antennas, unlike skin pigment cells), turning off BRAF made EGFR roar awake and spin up paired CRAF riders—dropping single-pill tumor shrinkage from ~50 percent in melanoma down to just ~5 percent in colon cancer!"
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Rotate the 3D crystal structure on the right and you are looking straight at that famous tandem bicycle! Notice the two BRAF kinase partners sitting back-to-back—blue on the left, gray on the right—with the teal first-generation pill (vemurafenib) plugged into the blue rider's fuel pocket while the red Glu600 mutation sits on the activation loop.",
            "Watch what happens mechanically: when vemurafenib (or dabrafenib or encorafenib) plugs into the blue rider, it shoves a key spiral hinge coil OUTWARD. On a solo V600E rider, that locks the bike frozen. On a two-seat pair, though, shoving the blue rider's hinge out physically blocks a second pill from fitting into the gray partner AND mechanically pushes the empty gray partner's engine into overdrive!",
            "Chemists solved this tandem-bike puzzle with two brilliant new 3D shapes: 'Type-II' dimer pills like tovorafenib fit smoothly into BOTH seats at the exact same time (conquering childhood brain fusions), while 'paradox breakers' like plixorafenib add a chemical wedge tail that literally splits the tandem bicycle into two separate harmless pieces!"
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "BRAF's first domino is switching on MEK1/2 right below it—while interacting closely with partner CRAF and, in colon and thyroid cells, an instant rooftop EGFR feedback wire. The second domino fires ERK to drive growth and erase cell-death proteins, sparks paradoxical skin growths when solo BRAF pills transactivate CRAF in healthy keratinocytes, and lets melanoma cells shift between pigment-rich and drug-tolerant disguised states.",
            "Step to the third degree and three textbook engineering breakthroughs stand out. First, pairing a BRAF pill with a MEK pill right underneath it is one of oncology's rarest 'double wins': blocking MEK BOTH delays tumor resistance AND cuts paradoxical skin cancers by more than 80 percent! And in colon cancer, swapping in an anti-EGFR antibody slams shut the colon-specific EGFR rebound, turning a 5 percent failure into a 61 percent frontline response regimen.",
            "Second, Type-II pan-RAF pills (tovorafenib) and paradox breakers (plixorafenib) unlock paired Class II fusions and splice-variant resistance that solo pills cannot touch. Third, shutting down BRAF/MEK briefly brings melanoma's immune ID flags back to the surface—though clinical trials proved starting with immunotherapy first still gives melanoma patients the best shot at long-term durable remissions."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "Mutant BRAF dampens immunity by pouring out inflammatory signals (VEGF, IL-6, IL-8) that summon suppressive myeloid cells, pulling immune ID plates off the cell surface, and letting melanoma cells shed pigment identities under therapy. Vemurafenib launched the era in 2011 with Lazarus-like two-week melanoma shrinkages—yet caused paradoxical skin squamous cancers in nearly 1 in 5 patients, fierce sun sensitivity, and 6-month relapse.",
            "Vertical BRAF+MEK pairs (dabrafenib + trametinib; encorafenib + binimetinib) conquered both problems, pushing melanoma shrinkage to ~70 percent, slashing paradoxical skin cancers to 1 to 3 percent, and winning a landmark 2022 'tissue-agnostic' FDA approval across ALL BRAF V600E solid tumors (except colon cancer, which needed encorafenib + anti-EGFR cetuximab + chemo to smash frontline response rates to 61 percent!). Key side effects differ by pair: dabrafenib+trametinib brings frequent fevers (~50%), while encorafenib+binimetinib has far fewer fevers alongside monitored eye fluid and muscle-enzyme checks.",
            "Learning why early monomer-only pills actually sped UP paired RAF dimers, chemists next engineered dimer-compatible Type-II pan-RAF pills and dimer-splitting paradox breakers. In April 2024, that structural insight delivered a landmark pediatric victory: Day One's once-weekly brain-reaching Type-II pan-RAF pill tovorafenib won FDA approval for relapsed childhood low-grade brain gliomas with BRAF fusions—with harmless hair lightening (76 percent), rash, and growth monitoring as its main side effects. Meanwhile, dimer-splitting paradox breaker plixorafenib is posting responses across fusion and V600E tumors with zero paradoxical skin cancers."
          ]
        }
      ]
    },
    hs: {
      hook: "The kinase that taught oncology dimer physics the hard way—1st-gen αC-out pills shrank V600E melanomas in days yet sparked paradoxical skin SCCs via RAF dimer transactivation and failed in CRC until paired with anti-EGFR.",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "Among the ~518 human protein kinases operating across a cell's ~10,000 proteins and parallel signaling circuits (PI3K/AKT, WNT/β-catenin, Hippo/YAP, and JAK/STAT), BRAF (84.4 kDa) is one of three RAF serine/threonine kinase paralogs (ARAF, BRAF, CRAF/RAF1) sitting immediately downstream of RAS in the MAPK (RAS→RAF→MEK→ERK) cascade. Physiologically an obligate dimer partner, BRAF mutates into a dominant MAPK oncogene across three structurally distinct classes.",
            "The organ map highlights BRAF's remarkable breadth: Class I V600E/K mutations drive ~45–50% of cutaneous melanomas, ~45% of papillary and ~30–40% of anaplastic thyroid cancers, ~8–12% of right-sided colorectal cancers, >95% of classic hairy cell leukemias, ~55% of Erdheim-Chester histiocytosis, and ~2% of lung adenocarcinomas.",
            "Meanwhile, Class II dimer-forming KIAA1549–BRAF chromosomal fusions drive ~60–70% of pediatric pilocytic astrocytomas (low-grade gliomas), alongside ~2% Class II/III non-V600 alterations in NSCLC, CRC, and melanoma."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "Wild-type BRAF rests in the cytoplasm as an autoinhibited monomer cradled by a 14-3-3 dimer across phospho-Ser365 and Ser729. Active RAS·GTP recruits BRAF to the plasma membrane where the SHOC2–MRAS–PP1C phosphatase strips Ser365, enabling side-to-side RAF dimerization (BRAF:CRAF or BRAF:BRAF) that allosterically drives the αC-helix IN to phosphorylate MEK1/2 → ERK1/2—before ERK feedback phosphorylates BRAF/CRAF/SOS1 and induces DUSP/SPRY brakes.",
            "Oncogenic BRAF splits into three mechanistic classes (Yao et al.): Class I (V600E/K, ~80–90%) mimics activation-loop phosphorylation to fire at ~500× WT activity as a RAS-independent MONOMER; Class II (K601E, L597Q, KIAA1549–BRAF fusions) signals as RAS-independent constitutive DIMERS immune to monomer drugs; and Class III (D594G, G466V) is kinase-dead yet binds RAS·GTP tightly to hyper-activate wild-type CRAF in a heterodimer.",
            "First-generation V600E monomer inhibitors revealed two textbook systems-biology surprises: (1) in sun-damaged normal skin keratinocytes carrying latent HRAS mutations, binding one protomer of a BRAF:CRAF dimer transactivates the drug-free CRAF partner (Poulikakos et al., Nature 2010), rapidly triggering keratoacanthomas and cutaneous SCCs; and (2) in BRAF V600E CRC (which expresses dense EGFR, unlike melanocytes), blocking BRAF drops ERK feedback, causing explosive EGFR → RAS → CRAF dimer rebound that collapsed vemurafenib monotherapy ORR to ~5% (Prahallad et al., Nature 2012). Acquired resistance similarly shifts to dimers via NRAS Q61K, NF1 loss, or p61 BRAF(V600E) exon 4–8 splice variants."
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Examine the 3D crystal structure on the right (PDB 3OG7): two BRAF V600E kinase protomers sit locked back-to-back (blue drug-bound protomer + slate-gray partner protomer), with teal vemurafenib (PLX4032) occupying the ATP pocket of the blue protomer while red Glu600 marks the activation loop and Asp594 marks the DFG motif.",
            "Type-I½ inhibitors (vemurafenib, dabrafenib, encorafenib) bind in an αC-helix-out, DFG-in conformation. That geometry cleanly silences solo V600E monomers, yet on a two-seat RAF dimer, pushing one protomer's αC-helix outward creates strong negative allostery against binding the second pocket while mechanically forcing the empty partner's αC-helix IN—causing paradoxical ERK activation!",
            "Two structural breakthroughs solved RAF dimers: (1) Type-II (αC-in, DFG-out) pan-RAF inhibitors (tovorafenib / DAY101, naporafenib) bind both protomers symmetrically without negative allostery—conquering Class II fusions and dimers at the trade-off of WT RAF melanocyte/rash effects; and (2) 'paradox breakers' (plixorafenib / PLX8394) insert a sulfonamide wedge directly into the dimer interface to physically split BRAF homodimers and BRAF:CRAF heterodimers apart."
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "At the first degree, BRAF phosphorylates its primary canonical substrates MEK1/2 while coupling allosterically with CRAF dimers and, in colon/thyroid lineages, rapid EGFR feedback loops. At the second degree, ERK drives CCND1/MYC proliferation, suppresses BIM/BMF apoptosis, controls DUSP/SPRY negative feedback, sparks paradoxical keratinocyte ERK hyper-activation under monomer pills, and governs MITF-high ↔ AXL-high melanoma phenotype switching.",
            "At the third degree, three clinical engineering wins emerge. First, vertical BRAF + MEK pairing simultaneously delays MAPK resistance AND slashes paradoxical cutaneous SCC rates from ~18–20% down to ~1–3%, while BRAF + anti-EGFR (cetuximab) neutralizes colonic EGFR rebound.",
            "Second, Type-II pan-RAF inhibitors and dimer-splitting paradox breakers conquer Class II fusions, Class II non-V600 dimers, and p61 splice-variant escape. Third, BRAF/MEK blockade acutely restores melanoma differentiation antigens (MART-1, gp100) and MHC-I while slashing VEGF/IL-8—though clinical sequencing (DREAMseq) established 1L immunotherapy before BRAF/MEK for optimal long-term melanoma survival."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "BRAF V600E suppresses immunity by secreting IL-1α/β, IL-6, IL-8, CCL2, and VEGF to recruit MDSCs and Tregs (Trick 7), driving clathrin-mediated MHC-I internalization (Trick 3), and undergoing MITF→AXL/NGFR+ neural-crest dedifferentiation under therapy (Trick 5). Vemurafenib (Zelboraf, BRIM-3 FDA approved 2011: 48% vs 5% dacarbazine ORR) proved dramatic rapid shrinkage but brought ~18–20% paradoxical cSCC/keratoacanthomas, UVA photosensitivity, arthralgia, and ~6-month resistance.",
            "Vertical BRAF+MEK combinations (dabrafenib + trametinib in COMBI-d/v, ~50% pyrexia; encorafenib + binimetinib in COLUMBUS, >30 h target residence time, mPFS 14.9 mo, mOS 33.6 mo, ~18% pyrexia plus monitored serous retinopathy/CK) pushed melanoma ORR to ~70% and earned tissue-agnostic FDA approval (2022, ROAR) across BRAF V600E solid tumors—excluding CRC, where systems-biology feedback mapping unlocked encorafenib + cetuximab (BEACON mOS 9.3 vs 5.9 mo) and frontline BREAKWATER (+ mFOLFOX6, NEJM 2025: 61% vs 40% ORR with PFS/OS wins; anti-EGFR rash, diarrhea, chemo cytopenias).",
            "Learning from αC-out monomer transactivation and fusion-dimer escape, medicinal chemists next engineered Type-II pan-RAF inhibitors and dimer-splitting paradox breakers: Day One's CNS-penetrant Type-II pan-RAF pill tovorafenib (Ojemda, FIREFLY-1 ~51–67% ORR, once-weekly oral dosing) earned April 2024 FDA approval for relapsed/refractory BRAF-fusion/V600 pediatric low-grade glioma (where 1st-gen monomer pills accelerated growth!), with hair color changes/depigmentation (~76%), rash, CPK elevation, and growth-velocity monitoring. In parallel, paradox breaker plixorafenib (PLX8394 + cobicistat booster) posted durable responses across BRAF fusions and dimers with ZERO paradoxical cSCCs (reversible ALT/bilirubin rises), while Type-II naporafenib + trametinib advanced into Phase 3 NRAS-mutant melanoma."
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 9. RB1
  // =========================================================================
  rb1: {
    narrativeBridgeIn:
      "Signals from parallel growth pathways such as EGFR/MAPK, PI3K/AKT, WNT, and hormone receptors all push a cell toward one decisive checkpoint: committing to copy its DNA. Now we meet RB1—the first human tumor-suppressor gene ever discovered and one of three pocket proteins guarding that G1/S restriction point.",
    narrativeBridgeOut:
      "Losing RB1 removes the core G1/S cell-cycle latch inside the nucleus. Next we head back to the inner cell membrane to meet PTEN—the primary D3-position lipid-phosphatase brake inside the PI3K/AKT circuit, whose loss floods the membrane with PIP3 and walls out killer T-cells.",
    eli5: {
      hook: "RB1—one of three nuclear pocket proteins guarding the DNA-copying restriction point alongside parallel brakes like TP53 and CDKN2A—is lost in >90% of small-cell lung cancers, breaking CDK4/6 pills and unlocking neuroendocrine plasticity.",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "To keep cell division safe across roughly 10,000 cellular proteins, healthy cells layer multiple independent tumor-suppressor checkpoints—DNA-damage hubs like TP53 and ATM, CDK brakes like CDKN2A (p16) and p21, lipid brakes like PTEN, and scaffold brakes like APC. Specifically at the G1-to-S cell-division gate, pRB (built from RB1, the very first human tumor-suppressor gene discovered) is one of three closely related 'pocket proteins' (pRB, p107/RBL1, and p130/RBL2) that physically latch DNA-copying starters shut until legitimate growth pathways clear the cell to divide.",
            "Look across the organ map on the right: losing RB1 (almost always alongside broken TP53) strikes over 9 out of 10 small-cell lung cancers—one of oncology's fastest-moving tumors—and also drives ~5 to 10 percent of EGFR-mutant lung cancers that transform into small-cell lung cancer to escape osimertinib!",
            "Missing RB1 also drives 100 percent of childhood eye retinoblastomas, roughly 45 percent of bone osteosarcomas and soft-tissue sarcomas, about 35 percent of late-stage hormone-escaping neuroendocrine prostate cancers, nearly 1 in 5 invasive bladder cancers, and resistant subsets of breast and brain tumors."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "In a resting healthy cell, pRB sits squarely inside the nucleus like a two-jaw clamp wrapped tightly around a DNA-copying starter called E2F—while calling in gene-silencing helpers so S-phase copying stays locked shut. When real growth signals arrive, two molecular key-turners (Cyclin D–CDK4/6 and Cyclin E–CDK2) bolt chemical phosphate tags onto pRB, folding its tail back so it releases E2F and opens the DNA-copying gate. Once division finishes, a reset enzyme strips the tags off and snaps the latch shut again.",
            "In cancer, RB1 is usually erased outright—either chopped up by nonsense mutations or physically deleted right off chromosome 13—or twisted at its central pocket so it can no longer grab E2F.",
            "Without pRB, E2F fires nonstop with zero permission! That causes three dramatic consequences: first, blockbuster breast cancer pills that block CDK4/6 (like palbociclib) become completely useless because their only job was keeping pRB latched shut—and there is no latch left! Second, racing through DNA copying without enough spare building blocks shreds chromosomes and makes cells desperate for last-second cell-division rescuers (Aurora B, PLK1, CHK1, WEE1). Third, losing pRB wakes up an epigenetic shapeshifter called EZH2 that hides immune ID plates and lets lung or prostate cancers transform into neuroendocrine tumors."
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Spin the 3D crystal structure on the right and picture trying to fix a missing nuclear clamp! You are looking at pRB's central blue two-box pocket cradling a gray ribbon of the E2F starter protein right inside its groove, with two red cancer mutation spots (Arg661 and Cys706) that collapse the pocket when altered.",
            "In most RB1-driven tumors, however, chromosome 13 deletion or truncating typos mean this giant 106-kilodalton nuclear scaffold is simply NEVER BUILT. Even when intact, pRB is a physical protein clamp—not an enzyme with a chemical keyhole.",
            "Because no pill can replace a deleted 106-kilodalton clamp, modern drug engineers attack RB1-deleted tumors indirectly from two brilliant angles: sabotaging the backup mitotic helpers (Aurora B/A, WEE1, CHK1) that RB1-null cells desperately need to survive messy cell division, or exploiting a brand-new surface flag called DLL3 that neuroendocrine small-cell lung tumors accidentally hang on their outer membrane!"
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "Deleting RB1 trips three rapid dominoes. First, unleashed E2F fires DNA-copying genes nonstop, upstream CDK4/6 becomes irrelevant, and E2F cranks up the epigenetic silencer EZH2 (PRC2). Second, over-firing replication origins exhausts DNA building blocks—creating severe replication stress and fragile mitotic spindles—while EZH2 teams up with identity switches (SOX2 and ASCL1) to reprogram cells into neuroendocrine tumors.",
            "Jump to the third degree and RB1's own chaos hands engineers three remarkable hooks! First, neuroendocrine ASCL1 pushes an unusual protein called DLL3 onto the outer surface of ~85 percent of small-cell lung cancers, while healthy adult organs keep DLL3 tucked safely indoors—creating a spotless bullseye for T-cell-bridging antibodies like tarlatamab!",
            "Second, because RB1-null cells lack a G1 brake and constantly fumble chromosome alignment, blocking Aurora B, Aurora A, PLK1, CHK1, or WEE1 shatters them into lethal mitotic catastrophe (though protecting healthy dividing bone marrow requires careful dosing). Third, EZH2 hides the tumor's MHC-I immune ID plates—so blocking EZH2 can unmask them, while DLL3 T-cell engagers bypass MHC-I altogether!"
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "RB1/TP53-null small-cell lung cancer is remarkably adept at immune invisibility: EZH2 epigenetically silences MHC-I ID plates so killer CD8+ T-cells fly straight past blind, and lineage plasticity lets tumors shed old targets like EGFR, androgen receptor, or even DLL3 itself—explaining why standard anti-PD-L1 antibodies add only about two months of survival to chemo despite heavy smoking mutations. Meanwhile, CDK4/6 pills (palbociclib, abemaciclib) shine in RB1-intact breast cancer yet fail cold once polyclonal RB1 loss mutations emerge.",
            "Synthetic-lethal mitotic pills proved the biology in lab screens yet hit a brutal bone-marrow speed limit in patients: Aurora A inhibitor alisertib missed its broad Phase 2 small-cell lung trial (despite encouraging signals in MYC-high/RB1 subsets) because stacking it with chemo caused severe drops in white blood cells, and early clinical WEE1, CHK1, and Aurora B kinase inhibitors (adavosertib, prexasertib, AZD2811) delivered ~10 to 20 percent responses before running into bone-marrow neutropenia and low platelets—teaching teams to pursue intermittent scheduling and nanoparticle delivery.",
            "The true breakthrough came from bypassing missing RB1 AND missing MHC-I at the exact same time: Amgen's DLL3×CD3 bispecific T-cell engager tarlatamab (Imdelltra) won FDA approval in May 2024 (40 percent response rate, nearly 10-month median duration) and proved an overall survival win over chemo in Phase 3 DeLLphi-304! By handcuffing T-cells directly onto cancer-exclusive surface DLL3, it unlocked small-cell lung cancer—with manageable cytokine-release fevers (~51%, mostly mild with step-up dosing), monitored neurotoxicity, taste changes, and fatigue."
          ]
        }
      ]
    },
    hs: {
      hook: "One of three nuclear pocket proteins (RB1/pRB, RBL1/p107, RBL2/p130) guarding the G1/S restriction point—whose loss unleashes E2F1–3 replication, breaks CDK4/6 inhibitors, and drives PRC2/EZH2 neuroendocrine plasticity in >90% of SCLC.",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "Across a human cell's ~10,000 expressed proteins and multi-layered tumor-suppressor network (including DNA-damage checkpoints TP53/ATM/BRCA1/2, CDK inhibitors CDKN2A/p21/p27, and pathway brakes PTEN/APC/NF2), RB1 (encoding 106.2 kDa nuclear protein pRB)—the very first human tumor-suppressor gene cloned via Knudson's two-hit hypothesis—is one of three retinoblastoma pocket-protein paralogs (pRB, p107/RBL1, and p130/RBL2). Hypophosphorylated pRB specifically guards the G1/S restriction point by clamping E2F1–3 transcription factors shut until mitogenic pathways license DNA synthesis.",
            "The organ map reveals where losing this brake hits hardest: near-universal truncal biallelic co-inactivation with TP53 occurs in ~92% of Small Cell Lung Cancer (SCLC), and RB1 loss also drives SCLC histologic transformation in ~5–10% of EGFR-mutant NSCLC progressing on osimertinib.",
            "RB1 is also lost in 100% of hereditary/sporadic retinoblastomas, ~45% of osteosarcomas and soft-tissue sarcomas, ~35% of lineage-plastic metastatic/neuroendocrine castration-resistant prostate cancers (NEPC), ~18% of muscle-invasive bladder cancers, ~12% of glioblastomas (with CDKN2A/CDK4 disrupting the axis in ~80%), and ~15–20% of TNBC plus ~5–10% of HR+ breast cancers acquiring resistance to CDK4/6 inhibitors."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "In quiescent or early-G1 cells, pRB's central bipartite A/B pocket clamps directly onto the transactivation domain of E2F1–3/DP1 while its LXCXE cleft recruits HDAC1/2 and SWI-SNF chromatin repressors to silence S-phase promoters. Mitogenic growth factors induce Cyclin D–CDK4/6 to mono-phosphorylate pRB across 14 conserved Ser/Thr sites, priming the gate; once signals cross the restriction point, Cyclin E–CDK2 hyperphosphorylates pRB, folding its C-terminal tail over the pocket to eject E2F1–3 and transcribe DNA replication genes (Cyclin E, DHFR, MCM2–7, RRM2) until PP1 phosphatase resets pRB at mitotic exit.",
            "In cancer, biallelic truncating/nonsense/splice mutations, focal 13q14.2 chromosomal deletions, or pocket-unfolding missense mutations (R661W, C706F) eliminate pRB control permanently—and in HR+ breast cancer, polyclonal acquired RB1 loss-of-function mutations emerge in ctDNA of ~5–10% of patients progressing on palbociclib, ribociclib, or abemaciclib.",
            "Without pRB, E2F1–3 fires constitutively regardless of growth-factor withdrawal or CDK4/6 blockade (making CDK4/6 inhibitors mechanistically inert!). Unscheduled replication-origin firing exhausts dNTP pools, stalls forks, and triggers chromosomal passenger stress—creating acute dependency on AURKB, AURKA, PLK1, CHK1, and WEE1—while E2F hyper-transcribes EZH2/PRC2 to derepress SOX2/ASCL1 neuroendocrine plasticity, silence MHC-I via H3K27me3, and push surface DLL3 onto the membrane."
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Inspect the 3D crystal structure on the right (PDB 1N4M): wild-type pRB's central bipartite A/B cyclin-fold pocket (residues ~379–792, blue) cradles the E2F-2 transactivation peptide (slate-gray) in an extended groove, flanked by recurring pocket-collapsing mutation sites Arg661 (R661W) and Cys706 (C706F) highlighted in red.",
            "Because tumors overwhelmingly delete chromosome 13q14 or truncate the 106.2 kDa scaffold—and even intact pRB operates as a stoichiometric protein-protein clamp rather than a catalytic enzyme—direct small-molecule agonism is biochemically impossible.",
            "Every viable engineering approach therefore targets downstream vulnerabilities created by RB1 loss: mitotic/replication-stress synthetic lethality (AURKB/AURKA, PLK1, CHK1, WEE1) or lineage-specific, MHC-independent cell-surface markers induced by neuroendocrine reprogramming (DLL3)."
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "At the first degree, RB1 loss unleashes constitutive E2F1–3/DP1 transcription, bypasses upstream Cyclin D–CDK4/6 completely, and derepresses EZH2/PRC2 chromatin silencing. At the second degree, relentless E2F origin firing fuels ATR/CHK1/WEE1 replication-stress dependency and sister-chromatid/mitotic-spindle hyper-dependence on AURKB/AURKA/PLK1, while EZH2+SOX2+ASCL1 drive epithelial-to-neuroendocrine plasticity.",
            "At the third degree, three landmark therapeutic hooks emerge. First, ASCL1 drives ectopic cell-surface presentation of the inhibitory Notch ligand DLL3 in ~85% of SCLC while healthy adult tissues retain DLL3 intracellularly—enabling MHC-independent DLL3×CD3 T-cell engagers (tarlatamab) and DLL3 ADCs.",
            "Second, RB1/TP53-null cells cannot arrest in G1 and depend acutely on Aurora B (Oser et al., Cancer Discov 2019), Aurora A, PLK1, and CHK1/WEE1 to survive mitosis without lethal polyploidy and mitotic catastrophe—though healthy hematopoietic progenitors share these exact kinases. Third, EZH2-deposited H3K27me3 silences B2M, TAP1/2, and HLA-A/B/C (Burr et al., Cancer Cell 2019), pointing toward EZH2 inhibition to re-express MHC-I alongside checkpoint IO."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "RB1/TP53-null SCLC exemplifies two primary immune-escape walls: PRC2/EZH2 epigenetic MHC-I silencing that blinds natural CD8+ TCR surveillance (Trick 3) and rapid lineage plasticity—shedding EGFR/AR to become neuroendocrine, or switching under DLL3 pressure from ASCL1+ (DLL3-high) into POU2F3+/YAP1+ (DLL3-negative) states (Trick 5)—which explains why PD-L1 blockade adds only ~2 months median OS to platinum-etoposide despite ultra-high smoking TMB. Meanwhile, FDA-approved CDK4/6 inhibitors (palbociclib ~65% Gr3–4 neutropenia; abemaciclib diarrhea) serve as textbook epistatic proof: blocking upstream CDK4/6 cannot halt division once downstream pRB is deleted.",
            "Synthetic-lethal mitotic/checkpoint drugs confirmed DepMap's cleanest RB1-null dependencies yet faced brutal hematopoietic windows: AURKA inhibitor alisertib missed its unselected SCLC Phase 2 PFS endpoint (+ paclitaxel, mPFS 3.3 vs 2.2 mo, P=0.11; severe Gr3–4 neutropenia/stomatitis) despite strong exploratory c-MYC/RB1 signals, while early clinical AURKB (AZD2811), WEE1 (adavosertib), and CHK1 (prexasertib) kinase inhibitors hit ~10–20% ORR ceilings due to dose-limiting neutropenia and thrombocytopenia—teaching teams to explore intermittent and nanoparticle delivery schedules.",
            "The decisive clinical triumph came from Amgen's half-life-extended DLL3×CD3 BiTE tarlatamab (Imdelltra): bypassing PRC2-silenced MHC-I cleanly via CD3 redirection onto DLL3's spotless normal-tissue firewall, tarlatamab posted 40% ORR and 9.7-month mDoR in DeLLphi-301 (FDA Accelerated Approval May 2024) and proved significant overall survival superiority over chemotherapy in Phase 3 DeLLphi-304—with CRS (~51%, mostly Grade 1–2 managed via step-up dosing), monitored ICANS, dysgeusia, and fatigue."
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 10. PTEN
  // =========================================================================
  pten: {
    narrativeBridgeIn:
      "Earlier we saw mutant PIK3CA flood the cell membrane with PIP3 growth beacons; now we meet its main D3-position lipid-phosphatase counterweight inside the PI3K/AKT circuit—PTEN, whose loss turns PI3K/AKT/mTOR permanently ON while walling out killer T-cells.",
    narrativeBridgeOut:
      "PTEN loss taught oncology how to bypass a missing brake downstream using intermittent AKT scheduling. Next we meet BRCA1 and BRCA2—the missing DNA-repair scaffolds that gave medicine its gold-standard proof of Synthetic Lethality.",
    eli5: {
      hook: "PTEN is the main D3 lipid-phosphatase brake reversing PIP3 back to PIP2 inside the PI3K/AKT circuit—when cancer deletes it, AKT survival locks ON, VEGF/CCL2 signals wall off T-cells, and only intermittent 4-on/3-off AKT dosing tames the flood.",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "Inside a cell running ~10,000 proteins across parallel growth pathways (MAPK, WNT, Hippo, JAK/STAT, and PI3K/AKT) and multiple independent tumor suppressors (TP53, RB1, APC, LKB1), the PI3K/AKT lipid circuit has a striking asymmetry. Four Class I PI3K isoforms (PI3Kα, β, γ, δ) can stamp inner-membrane PIP2 fats into active PIP3 beacons, and while other lipid phosphatases (such as 5'-phosphatases SHIP1/SHIP2 and INPP4B) trim PIP3 into different intermediates, PTEN—one member of the ~100-enzyme human phosphatase superfamily—is the primary D3-position cleanup brake that directly reverses PIP3 back into resting PIP2.",
            "PTEN is so sensitive that losing even 20 to 30 percent of it—just one of a cell's two copies—already lets PIP3 beacons pile up! Look across the body map on the right: PTEN loss is the top driver in endometrial uterine cancer (45 to 65 percent), strikes roughly 35 to 40 percent of glioblastoma brain tumors and late-stage metastatic prostate cancers, and hits about 14 percent of skin melanomas, 9 percent of breast cancers, and 8 percent of colon cancers."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "In a healthy cell, PTEN unfolds its tail, docks onto the inner cell membrane, and uses an extra-wide catalytic pocket to snip the third phosphate straight off bulky PIP3—turning it harmlessly back into resting PIP2 so PI3K-pathway survival switches (AKT and mTOR) stay quiet until truly needed. A smaller pool of PTEN even sits in the nucleus helping keep chromosomes steady.",
            "In cancer, PTEN gets knocked out by deletions on chromosome 10, truncating typos, or catalytic bullseye mutations like R130G and G129E. Sneakily, broken full-length PTEN mutants (like R130G or C124S) can pair up with the remaining healthy PTEN copy and poison it too!",
            "Once PTEN disappears, even gentle background PI3Kβ humming keeps the inner cell wall flooded with PIP3. That recruits AKT nonstop—locking growth factories (mTORC1) ON, silencing cell-death switches, super-charging sugar gulping, and pumping out VEGF and CCL2 signals that pull in suppressive myeloid cells and lock killer T-cells out of the tumor."
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Rotate the 3D crystal structure on the right to inspect PTEN's lipid-clearing active site! You are looking at PTEN's blue catalytic domain packed tightly against its membrane-grabbing C2 domain, with a teal stand-in molecule (tartrate) sitting right inside the unusually wide pocket shaped to swallow bulky PIP3, flanked by bright red catalytic workers Cys124 and Arg130.",
            "When a tumor deletes, truncates, or jams that phosphatase pocket, no small molecule can restore a missing enzyme! So drug engineers stepped downstream inside the PI3K/AKT cascade to block AKT or PI3Kβ—both of which carry crisp, classic ATP keyholes.",
            "The catch? Healthy liver, muscle, and fat cells use those exact same AKT valves every single day for normal insulin sugar control! Continuously shutting AKT off every day caused brutal blood sugar spikes, rashes, and diarrhea—until engineers invented a clever 4-days-on, 3-days-off dosing rhythm that starves the tumor while giving healthy liver and muscle weekly breathing room."
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "Ripping out PTEN sets off a clean three-step cascade. First, membrane PIP3 floods unchecked (often fed by basal cousin PI3Kβ) and recruits AKT1/2/3. Second, AKT turns ON mTORC1 protein building, locks pro-death FOXO out of the nucleus, and—in prostate cancer—talks back and forth with the androgen receptor so blocking male hormones alone ironically makes AKT roar even louder!",
            "Blocking PI3Kβ alone also uncovered a famous trap: high mTORC1 normally keeps cousin PI3Kα quiet, so shutting off PI3Kβ abruptly wakes up PI3Kα within hours and refills the PIP3 flood!",
            "Step to the third degree and three big clinical lessons appear. First, intermittent 4-on/3-off pan-AKT pills (capivasertib) paired with hormone or androgen blockers beat both the insulin toxicity wall and the hormone crosstalk loop. Second, hyperactive AKT/mTOR pours out VEGF and CCL2 to wall off killer T-cells (driving PD-1 immunotherapy resistance), pointing toward AKT/VEGF normalization combos. Third, super-charged sugar burning dumps immunosuppressive lactic acid that starves T-cells."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "PTEN-null melanomas, prostate tumors, and glioblastomas famously resist checkpoint immunotherapy because AKT/mTOR drives VEGF and CCL2 to recruit suppressive macrophages and exclude killer T-cells, while intense sugar consumption bathes the area in acid and supports peacekeeper Tregs. Early PI3Kβ-selective pills (GSK2636771, AZD8186) avoided severe blood sugar spikes yet shrank fewer than 10 percent of tumors because the PI3Kα rebound loop refilled PIP3 within hours.",
            "Roche's continuous daily pan-AKT pill ipatasertib taught an unforgettable scheduling lesson in metastatic prostate cancer (IPATential150): even though it nudged progression time slightly in PTEN-loss patients, daily AKT blockade stacked onto hormone therapy caused severe Grade 3–4 side effects (rash, diarrhea, high blood sugar, liver/nerve irritation) in 70 percent of patients, forced 21 percent to quit, and missed overall survival.",
            "AstraZeneca's capivasertib (Truqap) cracked the window by switching to an intermittent 4-days-on, 3-days-off pill schedule! In breast cancer (CAPItello-291, FDA approved November 2023 + fulvestrant), it more than doubled progression-free time (7.3 vs 3.1 months) across PIK3CA/AKT1/PTEN-altered tumors while cutting severe Grade 3+ high blood sugar down to ~2 percent (with manageable diarrhea and rash)—and went on to win a statistically significant radiographic progression win with abiraterone in PTEN-deficient prostate cancer (CAPItello-281)."
          ]
        }
      ]
    },
    hs: {
      hook: "The primary D3-position lipid phosphatase reversing PIP3 back to PIP2 inside the PI3K/AKT circuit—when lost, AKT/mTOR locks ON while VEGF and CCL2 exclude killer T-cells, conquered downstream by intermittent 4-on/3-off pan-AKT dosing.",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "Operating within a cell's ~10,000 proteins alongside parallel tumor-suppressor networks (TP53, RB1, APC, LKB1, SMAD4), PTEN (Phosphatase and Tensin Homolog, 47.2 kDa)—one member of the ~100-enzyme human protein-tyrosine/dual-specificity phosphatase superfamily—is the primary D3-position lipid-phosphatase brake on the Class I PI3K–AKT–mTOR circuit. While four Class I PI3K isoforms generate PI(3,4,5)P3 (PIP3) and 5'-phosphatases (SHIP1/2) plus INPP4B convert phosphoinositides along side routes, PTEN is the main enzyme that directly hydrolyzes the D3 phosphate of PIP3 back to PI(4,5)P2 to extinguish signaling.",
            "Because PTEN is strongly haploinsufficient—losing even 20–30% of protein dosage measurably elevates AKT—it is among oncology's broadest brakes. The organ map shows its highest incidence in endometrial adenocarcinoma (~45–65%, especially endometrioid and MSI-H tumors), IDH-WT glioblastoma (~35–40%), and metastatic castration-resistant prostate cancer (~35–40% vs ~15–20% localized).",
            "PTEN loss also hits ~14% of cutaneous melanomas (frequently co-occurring with BRAF V600E to drive both MAPK and anti-PD-1 resistance), ~5–10% of breast cancers (part of the FDA-approved CAPItello-291 biomarker panel), and ~8% of colorectal cancers (enriched in MSI-H via coding poly-A tract frameshifts)."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "Dephosphorylation of PTEN's C-terminal tail opens its closed conformation so its N-terminal PIP2-binding motif and C2 domain dock onto the inner plasma membrane (forming active homodimers). An unusually wide, positively charged catalytic P-loop (Cys124/Arg130) swallows the bulky inositol-triphosphate headgroup of PIP3 and converts it back to PIP2—preventing PDK1 and AKT membrane recruitment so TSC2 brakes mTORC1 and pro-apoptotic FOXO stays nuclear. A smaller nuclear PTEN pool independently stabilizes centromeres and RAD51 genome integrity.",
            "Cancer eliminates PTEN via 10q23.31 deletions, C2-domain microsatellite frameshifts (K267fs/N323fs), or catalytic-loop hotspots—led by R130G/Q/* and C124S (which also heterodimerize with wild-type PTEN to exert dominant-negative poisoning) and Cowden-syndrome hotspot G129E (which narrows the pocket strictly against bulky PIP3 while preserving protein-phosphatase catalysis, proving PIP3 hydrolysis is PTEN's essential tumor-suppressive role).",
            "With PTEN gone, unopposed basal PI3Kβ and RTK-driven PI3Kα sustain high membrane PIP3 continuously, recruiting AKT1–3 for dual PDK1 (Thr308) + mTORC2 (Ser473) activation. Active AKT disables TSC2 (locking mTORC1 ON), BAD, GSK3β, and FOXO—while mTORC1/S6K feedback suppresses IRS1/PI3Kα (creating an explosive PI3Kα rebound trap if PI3Kβ is blocked alone) and AKT/mTOR drives VEGF and CCL2 secretion to exclude CD8+ T-cells."
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Inspect the 3D crystal structure on the right (PDB 1D5R): PTEN's 185-residue N-terminal dual-specificity phosphatase domain packs tightly against its 165-residue C2 membrane-docking domain (blue), with a tartrate molecule (teal) mimicking the bulky PIP3 headgroup inside the widened TI-loop active site framed by red catalytic nucleophile Cys124, P-loop hotspot Arg130, and interdomain stabilizer Arg173.",
            "Because tumors delete, truncate, or destabilize PTEN, direct small-molecule reactivation of the missing phosphatase is infeasible. Instead, drug hunters bypass PTEN downstream at AKT1/2/3 or PI3Kβ—enzymes with deep, classic ATP-binding pockets.",
            "The true bottleneck is target-hygiene pharmacology: AKT1/2/3 inside tumors is 100% identical to the AKT running normal metabolic insulin signaling in liver, muscle, and adipose tissue—requiring intermittent 4-days-on/3-days-off dosing (capivasertib) to carve a safe clinical corridor."
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "At the first degree, PTEN loss piles up membrane PIP3, leans on basal GPCR-coupled PI3Kβ (p110β), and recruits PDK1/AKT1–3. At the second degree, AKT turns ON TSC2-|mTORC1/S6K/4E-BP1, silences FOXO while engaging reciprocal Androgen Receptor (AR) cross-talk in prostate cancer (blocking AR alone hyper-activates AKT!), and establishes an adaptive PI3Kβ→RTK/PI3Kα rebound loop.",
            "At the third degree, three engineering hooks guide therapy. First, intermittent 4-on/3-off pan-AKT inhibition paired with endocrine/AR blockade preserves tumor apoptosis while giving hepatic/muscle insulin signaling weekly recovery.",
            "Second, AKT/mTOR-driven HIF-1α/VEGF and CCL2 recruit immunosuppressive TAMs/MDSCs and wall out CD8+ T-cells (Peng et al., Cancer Discov 2016), pointing toward AKT/VEGF normalization paired with checkpoint blockade. Third, AKT-driven GLUT1/4 hyper-glycolysis and hexokinase-2 activation flood the TME with immunosuppressive lactic acid."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "PTEN loss drives primary anti-PD-1 resistance via VEGF/CCL2 myeloid exclusion (Trick 7), Warburg glucose starvation and lactic acidosis (Trick 8), and lactate/VEGF/TGF-β Treg expansion (Trick 2). Selective PI3Kβ inhibitors (GSK2636771, AZD8186) avoided severe PI3Kα hyperglycemia yet delivered <10% ORR because blocking p110β relieved FOXO/IRS negative feedback and woke up RTK-driven p110α within hours (Schwartz et al., Cancer Cell 2015).",
            "Continuous daily pan-AKT inhibitor ipatasertib (GDC-0068) paired with abiraterone in Phase 3 IPATential150 (mCRPC) modestly nudged rPFS in IHC PTEN-loss tumors (18.5 vs 16.5 mo, HR 0.77) but failed ITT and overall survival—undermined by 70% Grade 3–4 adverse events (rash, diarrhea, hyperglycemia, transaminitis, peripheral neuropathy) and 21% discontinuation from continuous daily dosing.",
            "AstraZeneca's intermittent 4-days-on/3-days-off pan-AKT inhibitor capivasertib (Truqap) solved the PK/toxicity ceiling: Phase 3 CAPItello-291 doubled mPFS (+ fulvestrant, 7.3 vs 3.1 mo, HR 0.50; FDA approved Nov 2023 in PIK3CA/AKT1/PTEN-altered HR+/HER2- breast cancer) with diarrhea (~72% any, ~9% Gr3+), rash (~38%, ~12% Gr3+), and dramatically reduced Grade 3+ hyperglycemia (~2%), and subsequently achieved a statistically significant rPFS win (+ abiraterone, HR 0.81, P=0.034) in PTEN-deficient de novo mHSPC in Phase 3 CAPItello-281."
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 11. BRCA1 / BRCA2
  // =========================================================================
  brca1_2: {
    narrativeBridgeIn:
      "So far, every missing brake forced us to either refold a rare mutant crevice or block a growth valve downstream. Now we arrive at oncology's cleanest conceptual triumph: BRCA1 and BRCA2—where losing DNA-repair Bridge A lets a pill blow up Bridge B and collapse the tumor while healthy cells walk away intact.",
    narrativeBridgeOut:
      "BRCA1/2 proved how selectivity between cousin enzymes (PARP1 over PARP2) saves healthy bone marrow. Next we finish Drivers 1–12 with FGFR3—where cracking a 90%-identical cousin enzyme (FGFR1) transformed bladder cancer therapy in 2026.",
    eli5: {
      hook: "BRCA1 and BRCA2 are two core scaffolds inside one of the cell's five DNA-repair systems (error-free homologous recombination)—when cancer breaks Bridge A, PARP1-trapping pills shut backup Bridge B so tumor chromosomes shatter while healthy cells survive!",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "Every single day, your cells suffer thousands of tiny scratches and double-strand snaps in their DNA—and they protect that code using at least five distinct, parallel DNA-repair systems built from hundreds of proteins (out of ~10,000 cellular proteins): single-strand base-excision repair (led by PARP1), nucleotide-excision repair, mismatch repair, fast end-joining (NHEJ), and error-free homologous recombination (HR). Inside that error-free HR system, BRCA1 and BRCA2 are two giant scaffolding tumor suppressors—partnering with BARD1, PALB2, RAD51, ATM, and ATR alongside separate cell-cycle brakes like TP53 and RB1—that rebuild broken chromosomes letter-for-letter from the undamaged twin copy.",
            "When people inherit a broken copy of BRCA1 or BRCA2 (or when a tumor breaks both copies on its own), cancer cells lose this spotless DNA-repair bridge. Look across the organ map on the right: BRCA1/2 mutations strike about 22 percent of high-grade ovarian cancers (and nearly half show the broader repair defect), ~12 percent of metastatic prostate cancers (mostly BRCA2), ~10 percent of breast cancers (BRCA1 heavily tied to triple-negative breast cancer), and ~5 to 7 percent of pancreatic cancers."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "When a DNA copying fork hits a double-strand break in a healthy cell, BRCA1 rushes in first to push aside a sloppy-patching guard (called 53BP1) and trim the broken DNA ends cleanly. Then BRCA1 calls a connector (PALB2) to bring in giant BRCA2, which loads a neat row of RAD51 repair helpers onto the loose DNA strand so it can match up with its undamaged sister copy and repair the break letter-for-letter.",
            "In BRCA-mutant cancer, truncating typos or domain-collapsing mutations wipe out that spotless repair bridge—leaving jagged genomic scars across every chromosome. How does the tumor stay alive? It leans 100 percent on two backup bridges: an enzyme called PARP1 that patches tiny single-strand nicks before copying forks hit them, and a sloppy backup welder called POLQ that stitches broken ends together using short matching snippets.",
            "That sets up oncology's legendary 'Two-Bridge Trick' (Synthetic Lethality): healthy cells have BOTH Bridge A (BRCA) and Bridge B (PARP1), so blocking PARP1 barely bothers them. In BRCA-broken tumors, Bridge A is already gone—so PARP inhibitors physically glue PARP1 right onto DNA nicks, causing oncoming copying forks to smash straight into the roadblock and shatter the tumor's chromosomes! Cancer's sneakiest counter-move? Roughly 20 to 40 percent of resistant tumors use sloppy welder POLQ to snip out the original typo, literally rebuilding the BRCA reading frame ('reversion mutations')—or in BRCA1 tumors, deleting 53BP1 to restart repair!"
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Spin the 3D crystal structures on the right! Toggle to the second structure (BRCA1 BRCT) and you will see just one tiny tip of giant BRCA1 (208 kilodaltons; BRCA2 is an even bigger 384 kilodaltons!) clamping a repair partner. Because cancer deletes or chops up these colossal scaffolds, you cannot fix BRCA1 or BRCA2 directly with a pill.",
            "Now look at the default 3D structure (PARP1 + olaparib): this is the beauty of Synthetic Lethality! Instead of chasing a missing giant scaffold, chemists aimed straight at the crisp, deep NAD+ fuel keyhole of backup enzyme PARP1 (blue), where the teal pill olaparib locks tightly against red Gly863 and Tyr907 and freezes PARP1's lid right onto broken DNA!",
            "Even better: between 2022 and 2026, chemists discovered why early PARP pills caused tough anemia and low platelets—they accidentally hit PARP1's close twin, PARP2, which healthy bone marrow needs to make red blood cells! Exploiting tiny loop differences right beside this pocket let next-gen pill saruparib hit PARP1 over 500 times harder than PARP2, sparing healthy bone marrow."
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "Losing BRCA1/2 sets off a dramatic three-step chain reaction. First, RAD51 repair filaments vanish, forcing complete survival reliance on PARP1 single-strand patching and POLQ backup stitching. Second, trapping PARP1 onto DNA shatters replication forks and sprays broken DNA micronuclei into the cell—while hitting twin PARP2 hurts healthy red-blood-cell marrow, and sloppy POLQ stitching inadvertently generates BRCA reversion deletions that restore resistance!",
            "Jump to the third degree and three mechanism-driven engineering breakthroughs shine. First, once researchers proved that PARP2 blockade drives healthy red-cell anemia while PARP1 drives tumor trapping, chemists built >500-fold PARP1-selective trappers (saruparib) that spare marrow and unlock previously intolerable combinations with chemo-loaded ADCs!",
            "Second, blocking backup welder POLQ (with ART6043 or novobiocin) kills both BRCA-null and 53BP1-escaping resistant tumors while throttling the exact sloppy deletion tool that creates BRCA reversions! Third, ruptured DNA micronuclei trip the cell's internal cGAS–STING immune alarm—calling in killer T-cells (though tumors try to counter by flashing PD-L1)."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "BRCA-mutant tumors adapt to DNA-damage immune alarms by flashing PD-L1 to brake incoming T-cells, pulling in suppressive macrophages, and evolving fast via POLQ-driven reversion mutations. Early clinical dual PARP1/2 trappers delivered one of modern oncology's greatest triumphs: AstraZeneca/Merck's olaparib (Lynparza) achieved a landmark 7-year SOLO1 ovarian cancer survival rate of 67.0 percent versus 46.5 percent on placebo—with multi-year cures—plus FDA approvals in BRCA breast, prostate (PROfound), and pancreatic (POLO) cancers.",
            "Fellow dual PARP1/2 inhibitors niraparib, rucaparib, and ultra-potent trapper talazoparib expanded the class across ovarian, breast, and prostate cancers—yet also revealed the biological bottleneck behind their side effects: blocking twin enzyme PARP2 harms healthy red-blood-cell marrow, causing heavy anemia (up to 40 percent severe with talazoparib), low platelets (especially niraparib), nausea, fatigue, rare (1 to 2 percent) secondary bone-marrow cancers (MDS/AML), and narrowed late-line non-BRCA ovarian labels where biomarker-negative patients did not benefit.",
            "Learning directly from that PARP2 toxicity and POLQ-driven reversion escape, chemists engineered two targeted solutions: AstraZeneca's >500-fold PARP1-selective saruparib (AZD5305) posted strong responses across BRCA/PALB2/RAD51C/D tumors in PETRA with sharply reduced severe anemia and platelet drops (entering Phase 3 EvoPAR and ADC combos), while Artios's POLQ inhibitor ART6043 (POLKA) and novobiocin are testing upfront pairing to block backup MMEJ repair and prevent BRCA reversion escape."
          ]
        }
      ]
    },
    hs: {
      hook: "Oncology's gold-standard proof of Synthetic Lethality—losing Bridge A (BRCA1/2 HR repair) makes tumors collapse when PARP1 trappers or POLQ inhibitors sever Bridge B, now refined by >500× PARP1-selective saruparib.",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "Human cells safeguard their genome with at least five distinct, parallel DNA-repair pathways (BER via PARP1, NER, MMR, NHEJ, and HR) involving hundreds of repair enzymes alongside checkpoint tumor suppressors like TP53, RB1, and ATM/ATR. Within the error-free S/G2 Homologous Recombination (HR) pathway, BRCA1 (207.7 kDa, 1,863 aa) and BRCA2 (384.2 kDa, 3,418 aa) are two colossal nuclear scaffolding tumor suppressors—partnering with BARD1, PALB2, CtIP–MRN, and RAD51—that repair DNA double-strand breaks (DSBs) against the intact sister chromatid.",
            "Germline or somatic biallelic BRCA1/2 inactivation drives homologous recombination deficiency (HRD) across four flagship tumor types on the organ map: ~22% of high-grade serous ovarian cancers (~15% germline + ~7% somatic, with ~50% total HRD), ~12% of metastatic castration-resistant prostate cancers (BRCA2 ~10% vs BRCA1 ~1–2%), ~10% of breast cancers (BRCA1 strongly predisposing to basal-like TNBC; BRCA2 to both ER+ and TNBC), and ~5–7% of platinum-hypersensitive pancreatic ductal adenocarcinomas (PDAC)."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "At S/G2 double-strand breaks, ATM/ATR phosphorylates chromatin (γH2AX) and partner proteins so BRCA1's tandem BRCT repeats anchor the obligate BRCA1:BARD1 heterodimer at the break. BRCA1 evicts the NHEJ-promoting 53BP1/Shieldin shield and activates CtIP–MRN nucleases for 5′-to-3′ end resection, then recruits PALB2 to bridge BRCA2—whose eight BRC repeats displace RPA and load RAD51 recombinase filaments onto ssDNA to invade the identical sister chromatid for error-free repair.",
            "Founder or sporadic frameshift/nonsense truncations (e.g., BRCA1 185delAG/5382insC, BRCA2 6174delT) or domain-unfolding missense mutations (BRCA1 RING C61G disrupting BARD1; BRCT M1775R) plus loss of the second allele collapse RAD51 foci and leave unmistakable HRD genomic scars. Surviving clones become 100% reliant on PARP1 for single-strand break sealing and on error-prone DNA Polymerase θ (POLQ) for microhomology-mediated end joining (MMEJ).",
            "PARP inhibitors execute the 'Two-Bridge Trick' (Farmer et al., Nature 2005): they block PARP1 auto-PARylation and allosterically trap PARP1 onto DNA so oncoming replication forks smash into the trapped complex and shatter chromosomes. Under treatment pressure, ~20–40% of resistant tumors evolve secondary intragenic reversion mutations—ironically often generated by error-prone POLQ microhomology deletions that excise the original frameshift to restore the BRCA1/2 reading frame (Edwards et al., Nature 2008)—while BRCA1-null tumors can also delete 53BP1/Shieldin to restart end resection."
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Explore both 3D structures on the right: toggle to PDB 1T29 (BRCA1 tandem BRCT repeats clamping a slate-gray phospho-BACH1 repair peptide at Ser1655, Arg1699, and Met1775) to see why direct reactivation of missing 208–384 kDa nuclear scaffolds is impossible—then return to the default synthetic-lethal target PDB 7KK4 (PARP1 catalytic + helical domain bound to teal olaparib).",
            "Olaparib seats squarely inside PARP1's deep, highly druggable NAD⁺ catalytic pocket—forming key hydrogen bonds and π-stacking contacts with red Gly863, Tyr907, and catalytic Glu988—while allosterically locking PARP1's helical domain (HD) onto DNA breaks.",
            "Once clinical trials of dual PARP1/2 inhibitors revealed that PARP2—not PARP1—is essential for normal erythroid bone-marrow maturation, medicinal chemists in 2022–2026 exploited subtle loop differences adjacent to this pocket to engineer >500-fold PARP1-selective trappers like AstraZeneca's saruparib (AZD5305), decoupling tumor synthetic lethality from bone-marrow myelosuppression."
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "At the first degree, BRCA1/2 loss abolishes PALB2/RAD51 loading and forces strict dependency on PARP1 SSB repair and POLQ MMEJ. At the second degree, PARP1 trapping collapses replication forks into cytosolic micronuclei, dual PARP1/2 blockade damages PARP2-dependent erythropoietic marrow, and POLQ MMEJ / 53BP1 loss fuels BRCA reversion escape.",
            "At the third degree, three mechanism-driven clinical hooks lead the field. First, >500× PARP1-selective saruparib decouples tumor trapping from PARP2 marrow toxicity, unlocking higher target engagement and previously intolerable PARP + TOP1i ADC combinations.",
            "Second, POLQ polymerase (ART4215/ART6043) and ATPase/helicase (novobiocin) inhibitors kill both HR-deficient and 53BP1-loss PARPi-resistant tumors while throttling the microhomology-deletion machinery that creates BRCA reversions (Ceccaldi et al., Nature 2015). Third, PARP-induced ruptured micronuclei activate cytosolic cGAS–STING Type-I IFN alarms—rationalizing PARP1 + ATR or checkpoint combinations."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "BRCA-deficient tumors counter STING/IFN-γ alarms by upregulating PD-L1 via STAT1/IRF1 (Trick 1), recruiting M2/CSF1R-polarized macrophages post-PARPi (Trick 7), and escaping via POLQ-driven reversion diversity (Trick 5). Early clinical dual PARP1/2 trappers set a landmark standard: olaparib (Lynparza) delivered 7-year SOLO1 ovarian cancer OS of 67.0% vs 46.5% (HR 0.55) alongside FDA approvals in breast (OlympiAD/OlympiA), prostate (PROfound mOS 19.1 vs 14.7 mo), and pancreatic (POLO) cancers—with anemia (~40%, Gr3+ ~20%), nausea, fatigue, cytopenias, and rare (~1–2%) therapy-related MDS/AML.",
            "Niraparib (PRIMA, prominent Gr3–4 thrombocytopenia and hypertension), rucaparib (ARIEL3), and ultra-potent trapper talazoparib (EMBRACA, TALAPRO-2 + enzalutamide; ~40% Gr3+ anemia) proved trapping potency across BRCA/HRD tumors, while late-line non-BRCA ovarian indications were narrowed after OS detriments highlighted the tight PARP2 toxicity margin in biomarker-negative patients.",
            "Learning that PARP2 blockade drives marrow anemia while POLQ drives reversion deletions, medicinal chemists next engineered two complementary solutions: AstraZeneca's >500× PARP1-selective saruparib (AZD5305, PETRA Phase 1/2 → Phase 3 EvoPAR and TOP1i ADC combos) confirmed robust responses in BRCA1/2/PALB2/RAD51C/D tumors with dramatically reduced severe anemia/thrombocytopenia, while Artios's POLQ polymerase inhibitor ART6043 (POLKA Phase 1/2 ± olaparib/talazoparib) and novobiocin attack backup MMEJ and reversion resistance with clean single-agent tolerability since healthy HR-proficient cells rarely need POLQ."
          ]
        }
      ]
    }
  },

  // =========================================================================
  // 12. FGFR3
  // =========================================================================
  fgfr3: {
    narrativeBridgeIn:
      "Just as sparing cousin PARP2 rescued bone marrow in BRCA cancers, our twelfth driver—FGFR3—delivers one of 2026's cleanest triumphs of isoform-selective medicinal chemistry, transforming bladder cancer from a kidney-phosphate toxicity headache into a clean oral pill.",
    narrativeBridgeOut:
      "We have now explored twelve core drivers spanning parallel nuclear checkpoints, GTPase relays, WNT scaffolds, lipid kinases, DNA-repair bridges, and isoform-selective RTKs. Next, Driver 13 brings us to ERBB2 (HER2)—another of the four ERBB receptors out of ~58 human RTKs, and oncology's 25-year showcase of antibodies, brain-reaching pills, and bystander ADCs.",
    eli5: {
      hook: "In 7 out of 10 low-grade bladder cancers, unpaired cysteines staple FGFR3 rooftop antennas permanently ON—now cleanly turned off by 2026 precision pills that spare its near-twin FGFR1 in the kidneys!",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "Out of roughly 58 surface receptor tyrosine kinases wired across a human cell's ~10,000 proteins and parallel signaling circuits (alongside EGFR/ERBB, MET, IGF1R, WNT, and Hippo pathways), FGFR3 is one of four closely related Fibroblast Growth Factor Receptors—FGFR1, FGFR2, FGFR3, and FGFR4. Each cousin plays distinct tissue roles: FGFR1 controls phosphate clearance in the kidneys, FGFR4 manages liver bile acids, and FGFR3 creates one of biology's sharpest context reversals—acting as a natural growth-plate brake in childhood bones (where an inherited always-ON typo causes achondroplasia) yet feeding relentless MAPK and PI3K growth signaling in the urinary bladder lining!",
            "Look across the organ map on the right: altered FGFR3 drives about 7 out of 10 low-grade superficial bladder cancers, 35 to 50 percent of upper urinary-tract tumors, and 15 to 20 percent of metastatic bladder cancers. It also shows up in ~15 percent of high-risk multiple myeloma blood cancers (via a chromosome 4-to-14 swap), plus ~3 to 5 percent of adult brain glioblastomas, squamous lung cancers, and HPV-positive head-and-neck tumors."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "In healthy cells, FGFR3 sits on the outer cell wall waiting for a fibroblast growth factor (FGF) signal plus a sugar-chain helper to bridge two FGFR3 antennas into a neat pair. Pairing wakes up the indoor kinase motors, which pass growth instructions through an adapter called FRS2α straight into RAS/ERK and PI3K/AKT—until clean-up tags pull the antenna inside and a tiny silencer RNA (miR-99a) dials down new copies.",
            "Remarkably, most bladder cancer mutations do not even touch FGFR3's indoor motor! Instead, hotspot typos like S249C (~60 percent) and Y373C (~20 percent) plant an unpaired sticky sulfur amino acid (cysteine) right on the outdoor stalk—literally welding two FGFR3 antennas permanently together with a chemical staple so they fire nonstop with zero FGF signal! In other tumors, a chromosome fusion called FGFR3–TACC3 welds the indoor tails into a spiral coil AND snips off the miR-99a silencer, boosting FGFR3 tenfold.",
            "Once locked ON, FGFR3 drives nonstop papillary bladder tumor growth while keeping killer T-cells out—creating an immune-desert subtype. And when doctors blocked it with early pan-FGFR pills, resistant clones simply grew a bulky bump (V555M) right inside the fuel pocket to shove those early pills out."
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Spin the 3D crystal structure on the right and imagine four nearly identical locks sitting on four different doors—FGFR1, FGFR2, FGFR3, and FGFR4! The blue FGFR3 kinase has a deep, inviting fuel keyhole (occupied here by a teal pan-FGFR pill), right beside the red Val555 gatekeeper hinge where the bulky V555M resistance bump forms.",
            "Here was the huge engineering snag: FGFR1, FGFR2, and FGFR3 share roughly 90 percent identical lining around that exact fuel keyhole! Early 'master-key' pan-FGFR pills like erdafitinib jammed ALL four doors—including FGFR1 inside healthy kidney tubes, which normally responds to a bone hormone (FGF23) to flush excess phosphate into urine! Blocking kidney FGFR1 made blood phosphate skyrocket in nearly 8 out of 10 patients, causing painful nail loss, eye fluid swelling, and strict low-phosphate diets.",
            "Learning from that kidney FGFR1 phosphate bottleneck and bulky V555M gatekeeper escape, medicinal chemists in 2025–2026 exploited tiny single-atom flexibility differences right along the hinge and roof of the pocket to build FGFR3-selective inhibitors—oral pills like dabogratinib (TYRA-300) and vepugratinib (LOXO-435) that hit FGFR3 14 to 20+ times harder than FGFR1, sparing the kidneys completely while sliding cleanly past the red V555M bump!"
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "At the first degree, stapled FGFR3 dimers phosphorylate docking adapter FRS2α and PLCγ1—while off-target cousin FGFR1 governs renal FGF23 phosphate excretion. At the second degree, FRS2α powers RAS→RAF→MEK→ERK tumor growth (with EGFR/HER3 standing by as a bypass escape) and locks bladder tumors into a quiet, T-cell-excluded PPARγ luminal state—while accidental FGFR1 blockade triggers high blood phosphate and retinal side effects.",
            "Move to the third degree and three sharp clinical wins appear. First, sparing FGFR1 opens a super-clean chronic oral window for early low-grade bladder cancer—giving patients a simple daily pill instead of repeated surgeries and uncomfortable bladder-catheter washes (~70 percent of patients dislike intravesical catheters!), while fine-tuning daily dose (like moving from 60 to 70 mg) keeps blood levels steady overnight so tumors cannot rebound.",
            "Second, FGFR3–TACC3 fusions super-charge mitochondrial energy factories, creating unique metabolic hooks alongside EGFR-bypass combos. Third, turning off FGFR3 lifts the luminal immune-desert cloak and invites T-cells back in—making clean combinations with anti-PD-1 or bladder ADC enfortumab vedotin especially compelling."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "FGFR3-mutant bladder cancers are classic non-inflamed 'immune deserts' with scarce T-cells and low interferon signals, which is why checkpoint immunotherapy alone often underperforms compared to other bladder subtypes. Clinicians first tried pan-FGFR inhibitor erdafitinib (Balversa), which hit all four FGFR family members—proving FGFR3 blockade extends life in metastatic bladder cancer (Phase 3 THOR: 12.1 vs 7.8 months median survival; 45.6 vs 11.5 percent response rate), yet revealing that blocking cousin FGFR1 disrupts kidney phosphate clearance (~78 percent high blood phosphate) alongside diarrhea (~55 percent), mouth sores (~46 percent), nail shedding, and eye retinopathy (~17 percent), making chronic early-stage use intolerable.",
            "Learning from that FGFR1 kidney-phosphate toxicity, chemists in 2025–2026 engineered >14–20× FGFR3-selective oral inhibitors that spare FGFR1. Tyra Biosciences' dabogratinib (TYRA-300) achieved striking tumor clearance in low-grade superficial bladder cancer (~79 percent response rate, 64 percent complete responses) with ZERO severe FGFR1 phosphate toxicity at 60 mg (evaluating 70 mg to cover ~20 percent of patients with lower overnight trough levels) and clean mild liver-enzyme and stomach profiles—expanding across early bladder cancer, upper-tract urinary cancer, and even childhood achondroplasia!",
            "Hot on its heels, Eli Lilly's FGFR3-selective vepugratinib (LOXO-435) confirmed clean clinical activity across S249C/Y373C, FGFR3–TACC3, and V555M mutants with low-grade diarrhea/fatigue and minimal phosphate or eye toxicity—establishing isoform-selective FGFR3 inhibitors as the cleaner clinical successor to pan-FGFR drugs."
          ]
        }
      ]
    },
    hs: {
      hook: "Unpaired extracellular cysteines (S249C/Y373C) staple FGFR3 dimers constitutively ON in ~70% of low-grade bladder cancer—now cleanly cracked by >14–20× FGFR3-selective pills sparing renal FGFR1 phosphate toxicity.",
      beats: [
        {
          visualId: "organ-map",
          title: "Where It Strikes & What Role It Plays",
          paragraphs: [
            "Among ~58 human surface receptor tyrosine kinases operating alongside parallel ERBB/EGFR, MET, WNT, and Hippo signaling networks across ~10,000 cellular proteins, FGFR3 (Fibroblast Growth Factor Receptor 3, 87.7 kDa, ~11 nm) is one of four closely related FGFR paralogs (FGFR1–4, with FGFR1 governing renal phosphate clearance and FGFR4 hepatic bile acids). FGFR3 exhibits one of oncology's sharpest tissue-context reversals: in developing bone growth plates it acts as a physiological chondrocyte brake (so germline activating G380R causes achondroplasia), whereas in urothelial epithelium it functions as a potent oncogenic RTK driving FRS2α→MAPK/PI3K proliferation.",
            "As shown on the organ map, FGFR3 alterations drive ~65–75% of low-grade non-muscle-invasive bladder cancer (NMIBC), ~35–50% of upper-tract urothelial carcinoma (UTUC), and ~15–20% of metastatic urothelial carcinoma (mUC). Beyond urothelium, t(4;14) IgH translocations overexpress FGFR3 (and NSD2) in ~15% of high-risk multiple myeloma, while S249C mutations and FGFR3–TACC3 fusions recur in ~3–5% of IDH-WT glioblastoma, lung squamous cell carcinoma, and HPV+ HNSCC."
          ]
        },
        {
          visualId: "mechanism",
          syncMode: "wt_to_mut",
          title: "Healthy Lifecycle vs. What Breaks When Mutated",
          paragraphs: [
            "Normally, secreted FGF ligands and cell-surface heparan sulfate proteoglycans bridge FGFR3's extracellular IgII–IgIII loops into a symmetric 2:2:2 dimer, triggering intracellular split-kinase trans-autophosphorylation (Tyr647/648). Phosphorylated FRS2α recruits GRB2/SOS→RAS-MAPK and GAB1→PI3K/AKT while Tyr760 engages PLCγ1, before CBL ubiquitylation drives lysosomal degradation and 3′-UTR microRNA-99a restrains translation.",
            "Remarkably, ~85–90% of urothelial mutations never touch the kinase pocket: hotspot extracellular substitutions S249C (~60%), Y373C (~20%), and R248C (~8%) introduce unpaired cysteines on the outer linker/juxtamembrane stalk that covalently staple two FGFR3 monomers together via constitutive intermolecular disulfide bonds! Meanwhile, 4p16.3 FGFR3–TACC3 chromosomal fusions (~3–6% mUC, ~3% GBM) force permanent cytoplasmic coiled-coil dimerization while deleting the 3′-UTR miR-99a silencer to boost expression >10-fold.",
            "Constitutive FRS2α→ERK/PI3K firing drives papillary proliferation and a PPARγ-enriched, non-T-cell-inflamed luminal-papillary 'immune desert'—and under pan-FGFR erdafitinib pressure, resistant subclones acquire bulky V555M/L kinase gatekeeper (or N540K molecular-brake) mutations that sterically reject early pan-FGFR pills."
          ]
        },
        {
          visualId: "structure-3d",
          title: "Up Close in 3D: Why Its Shape Makes It Easy or Hard to Drug",
          paragraphs: [
            "Inspect the 3D crystal structure on the right (PDB 8UDT): FGFR3's intracellular tyrosine kinase domain (blue) presents a deep, highly druggable ATP cleft occupied by a teal pan-FGFR inhibitor right beside two highlighted red landmarks—gatekeeper Val555 (where bulky V555M resistance emerges) and activating hotspot Lys650.",
            "The central structural challenge is paralog homology: FGFR1, FGFR2, and FGFR3 share ~88–92% sequence identity around the ATP pocket. Because bone-derived FGF23 signals through renal proximal-tubule FGFR1/α-Klotho to excrete dietary phosphate (and FGFR4 regulates hepatic bile-acid synthesis), early pan-FGFR1–4 pills inevitably induced severe hyperphosphatemia, nail dystrophy, central serous retinopathy, and diarrhea.",
            "Learning from that FGFR1 kidney-phosphate ceiling and V555M gatekeeper escape, chemists engineered FGFR3-selective inhibitors (Tyra's dabogratinib / TYRA-300 and Eli Lilly's vepugratinib / LOXO-435) that exploit subtle conformational flexibility in the glycine-rich P-loop and hinge region to achieve >14–20× selectivity for FGFR3 over FGFR1/2/4 while keeping a compact hinge geometry that accommodates bulky V555M gatekeeper mutants cleanly."
          ]
        },
        {
          visualId: "pathways",
          title: "The Domino Effect: 3 Degrees of Separation & Hidden Weak Spots",
          paragraphs: [
            "At the first degree, active FGFR3 dimers phosphorylate FRS2α and PLCγ1—while homologous cousin FGFR1 controls the renal FGF23 phosphate axis. At the second degree, FRS2α drives RAS→RAF→MEK→ERK proliferation (with EGFR/ERBB3 upregulation as a classic bypass escape) and PPARγ luminal-papillary T-cell exclusion (low CXCL9/10), whereas accidental FGFR1 inhibition elevates serum phosphate >5.5–7.0 mg/dL and triggers ocular/nail toxicity.",
            "At the third degree, three high-leverage translational hooks stand out. First, >14–20× FGFR3 selectivity unlocks chronic oral therapy in low-grade NMIBC (overcoming ~70% patient refusal of repeated intravesical catheter instillations), paired with PK trough Cmin optimization (e.g., 60 → 70 mg) to eliminate sub-therapeutic relapse.",
            "Second, FGFR3–TACC3 fusions phosphorylate PIN4 to hyper-activate peroxisome and mitochondrial OXPHOS biogenesis, creating distinct metabolic/EGFR-bypass hooks. Third, inhibiting FGFR3 reverses luminal immune exclusion and restores CD8+ infiltration—rationalizing clean combinations with anti-PD-1 or Nectin-4 ADC enfortumab vedotin."
          ]
        },
        {
          visualId: "battlefield",
          title: "The 20-Year Biotech Race, Immune Evasion & Side Effects",
          paragraphs: [
            "FGFR3-altered luminal-papillary bladder tumors form textbook non-T-cell-inflamed immune deserts with low IFN-γ and scarce CD8+ cells (Tricks 7 and 6, plus adaptive PD-L1 upon progression, Trick 1). Clinicians first deployed pan-FGFR1–4 inhibitor erdafitinib (Balversa, FDA approved), which proved genuine survival benefit in post-PD-(L)1 mUC in Phase 3 THOR (mOS 12.1 vs 7.8 mo, HR 0.64; ORR 45.6% vs 11.5%), yet exposed a steep paralog-toxicity ceiling—FGFR1/2/4 blockade caused hyperphosphatemia (~78%, requiring phosphate-guided titration and binders), diarrhea (~55%), stomatitis (~46%), palmar-plantar erythrodysesthesia, nail onycholysis, and central serous retinopathy (~17%)—blocking broad early-stage NMIBC adoption.",
            "Learning from that renal FGFR1 phosphate toxicity, chemists in 2025–2026 engineered >14–20× FGFR3-selective oral inhibitors: Tyra's dabogratinib (TYRA-300, active against S249C/Y373C, fusions, and V555M) posted ~79% ORR / 64% CR in NMIBC cohorts with 0% Grade 3 FGFR1 hyperphosphatemia at 60 mg (evaluating 70 mg to resolve ~20% PK trough under-exposure; mild AST/ALT and low-grade GI events), expanding across SURF302 (NMIBC), UTUC, and pediatric achondroplasia.",
            "In parallel, Eli Lilly/Loxo's selective FGFR3 inhibitor vepugratinib (LOXO-435 / LY3866288, FORAGER-1 monotherapy and pembrolizumab/EV combinations) confirmed clean clinical efficacy across S249C/Y373C, FGFR3–TACC3, and V555M tumors with low-grade diarrhea/fatigue and minimal hyperphosphatemia or retinopathy—establishing FGFR3-selective inhibition as the cleaner clinical successor to pan-FGFR drugs."
          ]
        }
      ]
    }
  }
};
