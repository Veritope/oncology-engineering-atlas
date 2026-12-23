// Part I: Foundations — Multi-Level Scrollytelling Narratives (ELI5 & High School)
// Preserves existing PhD monograph data in foundations.js & ch_*.js.
// Public educational scientific text — 100% faithful to Carbon-verified source chapters.

export const FOUNDATION_LEVELS = {
  // ==========================================================================
  // ACT I · CH. 1 — CELL CYCLE & CANCER GENETICS
  // ==========================================================================
  'cell-cycle': {
    actLabel: 'Act I · The Enemy · Ch. 1',
    narrativeBridgeIn:
      'Every human body is a metropolis of roughly 37 trillion cooperating cells—and each single cell is no simple one-switch machine. At any moment, one cell runs ~10,000–12,000 different proteins simultaneously (encoded by ~20,000 protein-coding genes), wired into dozens of parallel, cross-talking signaling and safety circuits. Cancer begins when mutations across a subset of ~300–500 recurrent driver genes jam multiple growth circuits open, disable overlapping checkpoints, and unlock invasion.',
    narrativeBridgeOut:
      'A rogue cell that smashes through its own internal safety gates still faces an even bigger threat outside its walls: your immune system’s killer T-cells. Next, in Chapter 2, we step into the tumor neighborhood to watch all nine survival tricks cancer evolves to hide from the body’s patrol.',
    eli5: {
      subtitle:
        'A single human cell runs ~10,000–12,000 different proteins at once, wired into dozens of parallel growth circuits and overlapping safety brakes—never just one switch. Cancer starts when mutations jam several growth accelerators open, knock out multiple safety checkpoints, and let cells wander into other organs.',
      keyTakeaways: [
        'Every human cell runs ~10,000–12,000 active proteins (from ~20,000 protein-coding genes) wired into dozens of parallel signaling circuits; ~300–500 genes are recurrent cancer drivers, and Part II spotlights 25 of the most frequently altered, clinically instructive hubs—not the only proteins in a cell.',
        'Cancer is not one single disease—different tissues (skin and lung linings, blood, brain, or bone) make very different kinds of tumors depending on which parallel circuits that tissue relies on.',
        'Healthy cells divide on a four-stop merry-go-round policed by overlapping safety checkpoints (G1/S and G2/M); when an overactive growth accelerator causes oncogenic stress, stress checkpoints like p53 normally halt division—so tumors almost always have to break multiple brakes too.',
        'Even when a tumor-suppressor brake is completely missing and cannot be rebuilt, scientists can collapse a remaining redundant backup bridge (synthetic lethality) while healthy cells stay completely safe.',
      ],
      beats: [
        {
          beatIndex: 0,
          visualId: 'tumor-types-visual',
          title: 'Inside a 10,000-Protein Cell: Parallel Circuits, Five Tumor Neighborhoods & Clonal Trees',
          paragraphs: [
            'First, let’s bust the biggest cartoon myth in biology: a human cell does **not** run on a single gas pedal, a single receptor, or a single brake. At any moment, one healthy cell expresses **~10,000 to 12,000 different proteins simultaneously** (built from **~20,000 protein-coding genes**), wired into **dozens of parallel, redundant, cross-talking circuits**—including `MAPK/RAS`, `PI3K/AKT/mTOR`, `WNT/β-catenin`, `Hippo/YAP-TEAD`, `JAK/STAT`, `TGF-β/SMAD`, `Notch`, `Hedgehog`, nuclear hormone receptors, DNA repair, cell-cycle checkpoints, metabolism, and chromatin control. Explore the **Whole-Cell Network** on the right: out of roughly **300 to 500 recurrently mutated cancer driver genes**, Part II of this atlas spotlights **25 of the most frequently altered, clinically instructive hubs** across those parallel circuits—never the only proteins in a cell!',
            '**Cancer** happens when spelling mistakes creep into a cell’s DNA across these driver circuits, turning a polite team player into a rule-breaker that keeps copying itself nonstop. Because different organs lean on different combinations of circuits, doctors sort cancers into five major neighborhoods. About **80% to 85%** of human cancers are **carcinomas**, starting in the busy protective linings of the lung, colon, breast, pancreas, bladder, or skin. Other neighborhoods have their own personalities: **small-cell lung cancer** is a hyper-fast neuroendocrine tumor that knocks out two major checkpoints (`TP53` and `RB1`) at once; **blood cancers** grow in bone marrow and blood; **gliomas** hide behind the brain’s tight security fence; and **sarcomas** grow in structural tissues like bone, muscle, and fat.',
            'As a tumor grows, it branches like a tree. The very first DNA break sits in the **trunk** of the tree, which means **100% of the cancer cells** carry it—making trunk breaks the best bullseyes for medicines. Later spelling mistakes only appear on outer **branches**, so a medicine aimed at a branch only trims one twig while the rest of the tree keeps growing.',
            'Early cancer stays parked inside its home organ, where a surgeon can often remove it cleanly. The real danger—called **metastasis**—starts when runaway cells release chemical scissors that chew through the basement floor, slip into blood vessels like rafts on a river, and set up new colonies in the liver, lung, brain, or bone. Once cancer travels through the body, doctors need medicines that can travel everywhere too.',
          ],
        },
        {
          beatIndex: 1,
          visualId: 'cell-cycle-sim',
          title: 'The Four-Stop Division Wheel & The Over-Revving Engine Alarm',
          paragraphs: [
            'Before a healthy cell splits into two, it rides a four-stop merry-go-round called the **cell cycle**: grow bigger (`G1`), make a photocopy of all its DNA (`S`), double-check the photocopy (`G2`), and neatly split in two (`M`). Multiple overlapping safety checkpoints stand along the track—anchored by a major restriction gate before copying DNA (`G1/S`) and a backup DNA-repair gate right before splitting (`G2/M`).',
            'If a cell’s DNA snaps in half, damage sensors (`ATM` and `ATR`) activate one of the cell’s central stress-checkpoint hubs, a protein called **`p53`** (working alongside dozens of other repair and checkpoint proteins like `BRCA1/2`, `RB1`, and `CDKN2A`). Normally, a regulator named **`MDM2`** keeps `p53` tucked away while everything is peaceful. The moment danger strikes, `p53` escapes `MDM2` and turns on a stop signal called **`p21`**, freezing the cell at the `G1/S` gate so repairs can happen—or triggering safe self-destruction if the DNA damage is too severe.',
            'Something even smarter happens when an overactive growth accelerator inside one of the cell’s parallel circuits—such as **`MYC`** (one of ~1,600 gene-reading transcription factors) or **`KRAS`** (one of three `RAS` relay proteins in the `MAPK` circuit)—revs proliferation way too fast, a state called **oncogenic stress**. That frantic revving switches on an alarm protein (`p14ARF`) that locks `MDM2` away, freeing `p53` to shut down the rogue cell before a tumor can even begin!',
            'That is why roughly half of all human cancers disable **`TP53`** (the gene that builds `p53`), and fast-growing tumors like small-cell lung cancer also delete **`RB1`**, a key padlock guarding the `G1/S` gate. Without `p53`, damaged cells barrel right past the first stop sign—leaving them leaning heavily on the **backup `G2/M` checkpoint (`ATR`/`WEE1`)** just to survive. Click the simulator on the right to see what happens when a drug knocks out that backup brake (`WEE1`/`ATR`): the cancer cell splits with shattered DNA and crumbles apart.',
          ],
        },
        {
          beatIndex: 2,
          visualId: 'synth-lethality-sim',
          title: 'Stuck Growth Accelerators, Missing Checkpoints & The Two-Bridge Trick',
          paragraphs: [
            'Across the cell’s parallel signaling circuits, most cancer driver mutations fall into two functional buckets. **Oncogenes** are **stuck growth accelerators**—such as `KRAS`, `EGFR`, `BRAF`, or `MYC`, each operating inside a distinct signaling pathway—where mutating even one copy overrides the healthy copy and pushes division forward. **Tumor suppressors** are **disabled safety checkpoints**—such as `TP53`, `RB1`, `APC`, `PTEN`, or `BRCA1/2`—where a cell usually has to lose both copies before that specific safety gate collapses.',
            'Drug designers often target stuck growth accelerators directly because the overactive protein is still physically there to block, clamp, or degrade. Missing tumor suppressors pose a harder puzzle: if a checkpoint gene was deleted from the DNA, you cannot swallow a pill that magically welds a missing protein back into existence.',
            'So how do scientists attack a missing checkpoint? Enter one of the cleverest ideas in modern medicine: **synthetic lethality**, also known as the **two-bridge trick**. Imagine a river with two wooden bridges—Bridge A and Bridge B. Healthy cells still have both bridges, so if a medicine closes Bridge B, healthy traffic simply crosses Bridge A and nobody gets hurt.',
            'A cancer cell that already lost Bridge A—like **`BRCA1/2`** DNA-repair loss—depends on Bridge B (**`PARP`**) for its life, so a `PARP` inhibitor collapses its remaining path across the river! The same insight powers **`MTAP` + `PRMT5`** medicines: early `PRMT5` blockers hit healthy bone marrow too hard, so chemists learned to exploit **`MTA`**—a leftover chemical that piles up **only** inside `MTAP`-deleted cancer cells—building `MTA`-cooperative `PRMT5` drugs (`AMG 193`, `BMS-986504`, `TNG462`) that lock the `PRMT5` bridge strictly inside cancer cells while leaving healthy marrow untouched.',
          ],
        },
      ],
    },
    hs: {
      subtitle:
        'A human cell expresses ~10,000–12,000 proteins simultaneously across dozens of parallel signaling and checkpoint circuits. Cancer emerges when somatic mutations across ~300–500 recurrent driver genes jam growth pathways open, erase overlapping checkpoints, and unlock metastasis—exposing backup dependencies engineers can exploit.',
      keyTakeaways: [
        'A single human cell expresses ~10,000–12,000 distinct proteins (from ~20,000 protein-coding genes) wired into dozens of parallel, redundant signaling circuits (MAPK, PI3K/AKT, WNT, Hippo, JAK/STAT, TGF-β, Notch, Hedgehog, nuclear receptors, DNA repair, checkpoints, metabolism, chromatin); Part II spotlights 25 clinically instructive hubs out of ~300–500 known cancer driver genes.',
        'Human cancers span five major tissue lineages—dominated by epithelial carcinomas (~80–85%)—and evolve as clonal trees where founding truncal mutations sit in 100% of tumor cells while later branch mutations appear only in subclones.',
        'The four-phase cell cycle (G1 → S → G2 → M) is policed by overlapping safety checkpoints, including the G1/S restriction point (p53 → p21 and RB1/E2F) and the G2/M DNA-repair gate (ATR → CHK1 → WEE1), backed by oncogenic-stress surveillance (MYC/KRAS → p14ARF → MDM2 sequestration → p53).',
        'While gain-of-function oncogenes (overactive pathway accelerators) can be blocked or degraded directly, loss-of-function tumor suppressors (deleted checkpoints) require downstream pathway blockade or synthetic lethality (BRCA1/2 + PARP; MTAP deletion + MTA-cooperative PRMT5).',
      ],
      beats: [
        {
          beatIndex: 0,
          visualId: 'tumor-types-visual',
          title: 'A 10,000-Protein Parallel Ecosystem, Five Tissue Lineages & Clonal Trees',
          paragraphs: [
            'Before zooming into individual cancer genes, keep the true scale of cellular architecture in view: a single human cell expresses **~10,000–12,000 distinct proteins simultaneously** (from **~20,000 protein-coding genes**), wired into **dozens of parallel, redundant, cross-talking signaling and maintenance circuits**—including `MAPK/RAS`, `PI3K/AKT/mTOR`, `WNT/β-catenin`, `Hippo/YAP-TEAD`, `JAK/STAT`, `TGF-β/SMAD`, `Notch`, `Hedgehog`, nuclear hormone receptors, DNA repair, cell-cycle checkpoints, metabolism, and chromatin/epigenetics. No single receptor, relay, or checkpoint runs a cell alone. Across large tumor sequencing atlases, roughly **300–500 genes** act as recurrent cancer drivers; Part II of this atlas dissects **25 of the most frequently altered, clinically instructive hubs** spanning those parallel circuits—interactive in the **Whole-Cell Network** tab on the right.',
            '**Cancer** begins when accumulated somatic mutations across these circuits break tissue homeostasis, allowing a rogue lineage to proliferate indefinitely and evolve under selection. Because a cell’s lineage determines which parallel circuits it depends on, oncology divides tumors into five major classes. Roughly **80–85%** of adult cancers are **carcinomas**, arising from rapidly renewing epithelial linings of the lung, colon, breast, pancreas, prostate, bladder, and skin (`TP53`, `KRAS`, `APC`, `PIK3CA`, `EGFR`, `ERBB2`, `FGFR3`). **Neuroendocrine and Small Cell Lung Cancer (`SCLC`, ~13–15% of lung cancers)** are defined by near-universal co-loss of `TP53` and `RB1` plus rapid lineage plasticity (`ASCL1`, `NEUROD1`, `POU2F3`, `YAP1`). **Hematologic malignancies (~9–10%)** emerge from blood and marrow (`BCR-ABL`, `CD19`, `BCMA`), **CNS gliomas (~1–2% adult)** sit behind the blood-brain barrier (`BBB`), and **sarcomas (~1% adult, ~15% pediatric)** arise in connective tissues with crisp pathway dependencies (`KIT/PDGFRA`, `CTNNB1`, `NF2`).',
            'Every growing tumor is an evolutionary tree. A **truncal mutation** is the founding genetic break present in **100% of cancer cells** across both the primary tumor and every distant metastasis—such as `APC` loss in ~80% of colorectal cancers or `KRAS` mutation in ~90% of pancreatic ductal adenocarcinomas. Later **branch mutations** emerge only inside descendant subclones; drugging a branch trims one twig, whereas drugging a truncal dependency strikes the entire tree.',
            'As long as a tumor remains **localized** inside its tissue of origin, surgery or focal radiation can often cure it. **Metastatic (Stage IV)** disease begins when malignant cells secrete extracellular proteases (`MMP-2/9/14`, `uPA`) that digest the basement membrane, survive fluid shear stress in the bloodstream or lymphatics, and colonize distant organs such as the liver, lung, brain, or bone—forcing therapy to shift from local removal to whole-body systemic medicines.',
          ],
        },
        {
          beatIndex: 1,
          visualId: 'cell-cycle-sim',
          title: 'The Four-Phase Cell Cycle, Checkpoints & What "Oncogenic Stress" Really Means',
          paragraphs: [
            'Every dividing eukaryotic cell progresses through four tightly choreographed phases: **`G1`** (growth and multi-pathway signal integration), **`S`** (DNA replication), **`G2`** (error inspection and preparation), and **`M`** (mitosis, splitting duplicated chromosomes into two daughter cells). In normal tissues, cells wait in `G1` until converging signals from parallel growth pathways activate `Cyclin D / CDK4–6`, which phosphorylates the **Retinoblastoma pocket protein (`RB1`)** so it releases **`E2F`** transcription factors and opens the **`G1/S` restriction point**.',
            'A central DNA-damage and stress checkpoint hub guarding that gate is **`p53`** (encoded by `TP53`, operating alongside overlapping checkpoint and repair proteins such as `ATM`, `ATR`, `CHK1/2`, `BRCA1/2`, `RB1`, and `CDKN2A`). In unstressed cells, an E3 ubiquitin ligase named **`MDM2`** continually tags `p53` for disposal, keeping its levels low. When ionizing radiation or replication errors cause a **DNA double-strand break**, `ATM`/`CHK2` kinases phosphorylate `p53` so `MDM2` loses its grip; stabilized `p53` tetramers immediately transcribe **`p21` (`CDKN1A`)**, freezing `CDK2`/`RB1` at `G1/S` for repair—or activating `PUMA`/`BAX` to trigger **apoptosis** (programmed cell suicide) if the chromosomes are beyond saving.',
            'Crucially, `p53` does not only watch for broken DNA—it also detects **oncogenic stress**, the molecular panic triggered when a hyperactive growth accelerator like `MYC` or `KRAS` drives abnormal hyper-signaling. Excessive oncogenic drive induces **`p14ARF`** (an alternate-reading-frame protein encoded at the `CDKN2A` locus), which physically grabs `MDM2` and traps it inside the nucleolus. Freed from `MDM2`, `p53` spikes and locks the rogue clone into permanent `p21`-driven senescence before it can ever form a tumor!',
            'To become malignant, cancer must therefore shatter multiple overlapping brakes. Losing **`RB1`** (both copies) permanently unleashes `E2F`, bypassing `G1/S` even without growth factors. Losing **`TP53`** erases the `p53 → p21` `G1/S` gate completely, letting damaged chromosomes blast straight into `S`-phase—yet creating a striking vulnerability: `TP53`-mutant tumors survive by leaning heavily on the backup **`G2/M` checkpoint (`ATR → CHK1 → WEE1` restraining `CDK1`)**. As you can test in the live simulator on the right, blocking `WEE1` or `ATR` in a `TP53`-mutant cell collapses that remaining safety gate and drives unrepaired chromosomes straight into lethal **mitotic catastrophe**.',
          ],
        },
        {
          beatIndex: 2,
          visualId: 'synth-lethality-sim',
          title: 'Growth Accelerators vs. Missing Checkpoints & The Two-Bridge Logic of Synthetic Lethality',
          paragraphs: [
            'Across those parallel signaling circuits, cancer genetics divides driver mutations into two asymmetric engineering problems. **Oncogenes** act as **hyperactive growth accelerators** (`KRAS`, `EGFR`, `BRAF`, `FGFR3`, `CTNNB1`, `MYC`): a single gain-of-function point mutation, gene amplification, or chromosomal fusion locks one signaling hub permanently ON, so mutating just **one copy (one allele)** overrides the wild-type copy and drives relentless division. **Tumor suppressors** act as **disabled safety checkpoints** (`TP53`, `RB1`, `APC`, `PTEN`, `SMAD4`, `BRCA1/2`, `STK11`): under **Knudson’s two-hit hypothesis**, a cell usually must lose **both copies** before that checkpoint collapses.',
            'From a drug-hunter’s perspective, that asymmetry changes everything. A hyperactive oncogene protein is physically present inside the cell, so a small molecule can jam its active pocket, clamp it with a molecular glue, or tag it for destruction. By contrast, when a truncating mutation or chromosomal deletion erases a tumor suppressor like `RB1`, `PTEN`, or `BRCA1`, there is **no broken protein left to inhibit**—forcing engineers either to block a hyperactive downstream partner (like targeting `β-catenin` after `APC` loss or `TEAD` after `NF2` loss) or to deploy **synthetic lethality**.',
            '**Synthetic lethality** occurs when losing Gene A alone is survivable and blocking Gene B alone is survivable, yet losing **both together** is fatal—like a river spanned by two redundant bridges. Healthy human cells retain both bridges; tumor cells already demolished Bridge A via mutation. The textbook triumph is **`BRCA1/2` + `PARP`**: `BRCA1/2`-deficient breast, ovarian, prostate, and pancreatic cancers lose high-fidelity homologous recombination (`HR`) repair for double-strand DNA breaks. Blocking **`PARP`** traps single-strand break repair complexes on DNA, converting routine replication forks into double-strand breaks that healthy `BRCA`-intact cells mend effortlessly while `BRCA`-mutant tumor cells shatter.',
            'A recent metabolic breakthrough applies the exact same logic to **`MTAP` deletion + `PRMT5`**. Roughly 10–15% of solid tumors co-delete the metabolic enzyme `MTAP` alongside the adjacent `CDKN2A` tumor suppressor, causing its unprocessed substrate **`MTA` (methylthioadenosine)** to accumulate exclusively inside cancer cells. Early clinical trials of non-cooperative `PRMT5` inhibitors injured healthy bone marrow indiscriminately; learning from that hematologic toxicity ceiling, medicinal chemists engineered **MTA-cooperative `PRMT5` inhibitors** (`AMG 193`, `BMS-986504`, `TNG462`, `TNG456`) that bind and shut down `PRMT5` **only when `MTA` is present in the pocket**—delivering selective tumor killing with clean marrow safety.',
          ],
        },
      ],
    },
  },

  // ==========================================================================
  // ACT I · CH. 2 — ALL 9 IMMUNE-ESCAPE TRICKS
  // ==========================================================================
  'immune-escape': {
    actLabel: 'Act I · The Enemy · Ch. 2',
    narrativeBridgeIn:
      'In Chapter 1, we watched cancer smash its own internal cell-cycle brakes. Yet breaking out of the cell cycle is only half the battle: your body’s killer T-cells patrol every tissue looking for abnormal cells, so any tumor that survives long enough to be diagnosed has already passed a brutal immune obstacle course.',
    narrativeBridgeOut:
      'Now we know our enemy inside and out—both the broken gears inside the cancer cell and the nine concentric shields protecting its neighborhood. In Act II (starting with Chapter 3), we open the engineer’s armory and discover why physical size and a 4.5-nanometer grease wall dictate which weapons can break through.',
    eli5: {
      subtitle:
        'Tumors do not have brains and cannot plan ahead—instead, your immune guards wipe out the easy targets, leaving behind lucky survivors armed with nine sneaky hiding tricks.',
      keyTakeaways: [
        'Darwinian selection—not clever planning—explains immune escape: out of billions of messy tumor copies, killer T-cells eat the exposed ones and accidentally leave the best-disguised survivors behind.',
        'The nine tricks form three rings of defense: disguises on the cancer cell’s skin (Layer A), walls and turncoat bodyguards in the neighborhood (Layer B), and chemical fog or deaf ears (Layer C).',
        'Blocking just one trick (like PD-L1) works miracles when killer T-cells are already inside the tumor, but fails if collagen walls lock T-cells outside or if the tumor rips off its ID plates.',
        'Modern oncology matches each escape trick to a specific counter-weapon—from checkpoint blockers and tumor-anchored traps to MHC-bypassing CAR-T cells and dual-warhead missiles.',
      ],
      beats: [
        {
          beatIndex: 0,
          visualId: 'immune-tme-sim',
          trickSync: 0,
          title: 'The Tumor Neighborhood & Survival of the Sneakiest',
          paragraphs: [
            'A solid tumor is never just a pile of cancer cells sitting alone—it is a messy, crowded neighborhood called the **Tumor Microenvironment (`TME`)**, packed with blood vessels, scar-tissue builders, roaming cleanup cells, and patrolling **`CD8+` killer T-cells** (your body’s elite immune police). Every day, those police catch and erase abnormal cells before you ever feel a thing.',
            'So how does a tumor beat an army of trained police? It does **not** think, plot, or read a playbook. Instead, a fast-dividing tumor makes billions of sloppy copies with random spelling mistakes. Your killer T-cells quickly wipe out the loud, obvious cancer cells—and by pure **Darwinian survival**, the rare cells that randomly stumbled into a good disguise or bodyguard live to multiply and take over.',
            'Across thousands of human tumors, those surviving defenses fall into **nine recurring tricks** arranged in three rings: **Layer A** changes the cancer cell’s own skin and ID badge; **Layer B** builds physical scar walls and hires peacekeeper bodyguards in the alleyways; and **Layer C** floods the street with sleepy chemicals or ignores alarm bells. As you scroll down through all nine tricks, watch the live battlefield on the right demonstrate each one in action!',
          ],
        },
        {
          beatIndex: 1,
          visualId: 'immune-tme-sim',
          trickSync: 1,
          title: 'Trick 1 · The Fake "Stand Down" Badge (`PD-L1` Brake Display)',
          paragraphs: [
            'Your healthy organs need a way to tell aggressive killer T-cells, "Hey, I’m one of the good guys—don’t shoot!" They do that by holding up a peace-sign protein called **`PD-L1`**, which shakes hands with an off-switch button named **`PD-1`** on the T-cell and instantly puts the guard’s weapon back in its holster.',
            'Cancer cells that accidentally plaster thousands of `PD-L1` badges across their surface survive T-cell encounters completely unscathed—even when killer T-cells are standing nose-to-nose with them. It is the biological equivalent of a bank robber flashing a stolen police badge.',
            'Scientists broke this disguise with **checkpoint inhibitor antibodies** like **pembrolizumab (`Keytruda`)**, **nivolumab (`Opdivo`)**, and **atezolizumab (`Tecentriq`)**, which act like plastic covers snapped over the handshake so the T-cell’s off-switch can never be pressed. Those drugs transformed modern cancer care—yet they only work if killer T-cells are actually inside the neighborhood and able to see the tumor!',
          ],
        },
        {
          beatIndex: 2,
          visualId: 'immune-tme-sim',
          trickSync: 2,
          title: 'Trick 2 · Hiring Peacekeeper Bodyguards (`Treg` Recruitment)',
          paragraphs: [
            'Whenever you scrape your knee, your body eventually sends in special referee cells called **regulatory T-cells (`Tregs`)** to calm down inflammation so the wound can heal. Tumors are often starved of oxygen and full of alarm signals, making them look to the body like a "wound that never heals."',
            'Cancer cells pump out chemical homing beacons (`CCL22`, `CCL17`, and `TGF-β`) that summon swarms of `Tregs` right into the tumor. Once those peacekeeper bodyguards arrive, they act like greedy sponges—soaking up the T-cell energy drink **`IL-2`** through a super-sticky straw (`CD25`) so the real killer T-cells next door run out of fuel and fall asleep.',
            'This explains why early clinical attempts with unmodified `IL-2` and hydrolysable `PEG-IL-2` (`NKTR-214`) accidentally fed the tumor’s own bodyguards! Learning from that setback, newer medicines clear out tumor-specific `CCR8+` `Tregs` directly, or redesign `IL-2` (`STK-012`, `WTX-124`) so it supercharges killer T-cells inside the tumor instead of feeding peacekeepers.',
          ],
        },
        {
          beatIndex: 3,
          visualId: 'immune-tme-sim',
          trickSync: 3,
          title: 'Trick 3 · Ripping Off the License Plates (`MHC-I` / `B2M` Deletion)',
          paragraphs: [
            'Normal killer T-cells cannot look straight through a cancer cell’s outer wall to inspect broken proteins inside. Instead, every cell constantly chops tiny pieces of its indoor proteins and bolts them onto outdoor display trays called **`MHC-I` license plates** so passing T-cells can scan them.',
            'If a tumor cell breaks a crucial bolt named **`B2M`**—or turns off the genes that build `MHC-I` trays—its license plates vanish completely. Natural killer T-cells fly right past an empty wall completely blind, even if you block `PD-L1` with `Keytruda`!',
            'To catch a license-plate-free tumor, engineers switch to weapons that do **not** read `MHC-I` at all: **`CAR-T` cells** and **T-cell engagers (`TCEs`)** grab whole flags waving directly on the cancer cell’s roof, while **Natural Killer (`NK`) cells** are wired specifically to attack any suspicious cell caught driving with missing license plates.',
          ],
        },
        {
          beatIndex: 4,
          visualId: 'immune-tme-sim',
          trickSync: 4,
          title: 'Trick 4 · Turning On Backup Off-Switches (`CTLA-4`, `LAG-3`, `TIGIT`, `TIM-3`)',
          paragraphs: [
            'When a killer T-cell fights a stubborn tumor week after week without winning, it grows exhausted and starts sprouting extra emergency off-switches alongside `PD-1`—proteins with names like **`CTLA-4`**, **`LAG-3`**, **`TIGIT`**, and **`TIM-3`**. Even if a doctor covers up `PD-1`, the tumor simply presses one of the backup buttons.',
            'Pairing two checkpoint blockers together can reopen the attack, as proven by **`CTLA-4`** (`ipilimumab`) and **`LAG-3`** (`relatlimab` / `Opdualag`) extending survival in melanoma—though taking off two brakes at once also raises the risk that over-excited T-cells nibble on healthy organs.',
            'Not every backup switch is equally important, either: early clinical **`TIGIT`** antibodies (`tiragolumab` in the `SKYSCRAPER` trials) largely disappointed in late-stage lung cancer, reminding drug engineers that adding a second checkpoint blocker only helps when it truly unlocks fresh tumor killing.',
          ],
        },
        {
          beatIndex: 5,
          visualId: 'immune-tme-sim',
          trickSync: 5,
          title: 'Trick 5 · Costume Changes & Vanishing Flags (Antigen Loss & Plasticity)',
          paragraphs: [
            'Suppose engineers outsmart missing `MHC-I` license plates by building a **`CAR-T`** cell or a **T-cell engager** (`tarlatamab`) that locks onto one bright flag on the cancer cell’s surface—like `CD19` on blood cancer or `DLL3` on small-cell lung cancer. At first, the tumor melts away.',
            'Then a tiny pocket of survivor cells pulls off a dramatic magic trick: they either erase that surface flag completely or **shapeshift into a different cell type altogether**. Small-cell lung cancer is famous for this—transforming from `DLL3`-covered cells into completely different `DLL3`-negative identities (`POU2F3` or `YAP1`) that our targeted weapon can no longer grab.',
            'Stopping a shapeshifter means never relying on a single flag alone. Engineers counter this with **bystander guided missiles** (ADCs whose released poison drifts next door to hit flag-free neighbors), **dual-warhead ADCs** like `KH815`, or multi-target combinations that block escape routes before shapeshifting happens.',
          ],
        },
        {
          beatIndex: 6,
          visualId: 'immune-tme-sim',
          trickSync: 6,
          title: 'Trick 6 · Building a Brick Wall of Scar Tissue (`TGF-β` Collagen Cages)',
          paragraphs: [
            'Sometimes your killer T-cells are awake, furious, and ready to fight—yet when doctors look under a microscope, all the T-cells are bunched up hopelessly at the outer fence of the tumor, unable to step inside.',
            'The culprit is a construction signal called **`TGF-β`**, which bosses around nearby helper cells called **fibroblasts (`CAFs`)** and tells them to weave dense, stiff ropes of **collagen**—essentially pouring a thick wall of scar-tissue concrete right around the cancer nests.',
            'Blocking `TGF-β` everywhere in the body is dangerous because healthy blood vessels and heart valves need `TGF-β` to stay sturdy. Smart new two-headed drugs like **`ficerafusp alfa`** (`EGFR × TGF-β` trap) solve this by anchoring onto `EGFR` on the tumor first and soaking up `TGF-β` **only** right at the fortress wall so T-cells can finally march in.',
          ],
        },
        {
          beatIndex: 7,
          visualId: 'immune-tme-sim',
          trickSync: 7,
          title: 'Trick 7 · Brainwashing the Cleanup Crew (`TAMs` & `MDSCs`)',
          paragraphs: [
            'Walk inside many solid tumors and you will get a shock: up to **30% to 50%** of the lump is not even cancer cells! It is packed with **macrophages** and **myeloid cells**—immune cleanup crews that are supposed to swallow invaders, yet have been brainwashed by the tumor into working for the enemy.',
            'Instead of eating cancer cells, these hijacked **`SPP1+` macrophages (`TAMs`)** and **`MDSCs`** spray out **`VEGF`** (which builds leaky, tangled tumor blood pipes), calming signals (`IL-10`), and an enzyme (`arginase`) that eats up an essential nutrient (`arginine`) killer T-cells need to multiply.',
            'One of the biggest breakthroughs of 2025–2026 attacks this trick with two-in-one **`PD-(L)1 × VEGF` bispecific antibodies**—like **`ivonescimab`**, **`pumitamig`**, and **`SSGJ-707`**—which untangle the tumor’s leaky blood roads, calm down the hijacked cleanup crew, and take off the `PD-1` brake in a single molecule.',
          ],
        },
        {
          beatIndex: 8,
          visualId: 'immune-tme-sim',
          trickSync: 8,
          title: 'Trick 8 · Starving the Street & Dumping Sleepy Gas (Metabolic Poisoning)',
          paragraphs: [
            'Fast-growing cancer cells are greedy eaters. They gulp down almost all the local sugar (**glucose**) in the neighborhood and dump out piles of **lactic acid**—turning the street around the tumor sour and leaving incoming killer T-cells hungry and sluggish.',
            'Even worse, when dying cells spill out their cellular batteries (`ATP`), tumor surface enzymes named **`CD39`** and **`CD73`** chop that energy molecule into **adenosine**—a natural drowsiness chemical that plugs into **`A2AR`** sleep receptors on T-cells and NK cells and puts them right to sleep.',
            'First-generation drugs blocking `CD73` or `A2AR` alone delivered mixed results in patients, teaching scientists a practical lesson: clearing away the sleepy fog helps most when you pair it with drugs that also fix blood flow and wake up fresh killer T-cells.',
          ],
        },
        {
          beatIndex: 9,
          visualId: 'immune-tme-sim',
          trickSync: 9,
          title: 'Trick 9 · The "Don’t Eat Me" Sign (`CD47`) & Cutting the Alarm Wires (`JAK1/2`)',
          paragraphs: [
            'Even if a hungry macrophage refuses to be brainwashed and tries to swallow a cancer cell whole, the tumor can flash one more stolen pass: **`CD47`**, a `"don’t eat me"` badge that healthy red blood cells wear so your spleen does not accidentally digest them.',
            'Early anti-`CD47` antibodies like **`magrolimab`** tried to rip that badge off everywhere—but because real red blood cells wear `CD47` too, macrophages accidentally ate patients’ healthy blood cells and caused dangerous anemia. That forced engineers to invent **masked, blood-sparing `CD47` blockers** that only uncover inside tumors.',
            'Finally, some cancer clones break their own alarm receivers—genes called **`JAK1`** and **`JAK2`**—so when killer T-cells shout the chemical alarm **`IFN-γ`**, the tumor stays completely deaf and refuses to slow down or put up `MHC-I` plates. Against deaf tumors, doctors turn to direct-hit weapons like **ADCs** and **targeted radiation** that shatter cancer cells without waiting for alarm signals.',
          ],
        },
      ],
    },
    hs: {
      subtitle:
        'Tumors have no foresight—under relentless CD8+ T-cell predation, Darwinian selection leaves behind clones deploying nine recurring defenses across three physical layers of the tumor microenvironment.',
      keyTakeaways: [
        'Immune evasion is pure Darwinian selection inside the Tumor Microenvironment (TME): T-cells eliminate immunogenic clones, leaving survivors organized into Layer A (cell-surface/identity), Layer B (physical & cellular shields), and Layer C (metabolic & cytokine warfare).',
        'Checkpoint blockade (anti-PD-1/PD-L1) releases T-cell brakes (Trick 1), yet fails whenever tumors recruit CD25+ Tregs (Trick 2), delete MHC-I/B2M presentation (Trick 3), or weave TGF-β collagen exclusion walls (Trick 6).',
        'Even MHC-independent CAR-T and T-cell engagers face antigen loss and lineage plasticity (Trick 5)—such as SCLC switching from DLL3+ neuroendocrine states into POU2F3 or YAP1 states.',
        'Next-generation 2025–2026 immunotherapies match exact counter-modalities to each layer: tumor-anchored EGFR×TGF-β traps (ficerafusp alfa), PD-1×VEGF bispecifics (ivonescimab, pumitamig), αβ-biased/caged IL-2 (STK-012, WTX-124), and bystander/dual-payload ADCs (KH815).',
      ],
      beats: [
        {
          beatIndex: 0,
          visualId: 'immune-tme-sim',
          trickSync: 0,
          title: 'The Tumor Microenvironment (TME) & Darwinian Immunoediting',
          paragraphs: [
            'A growing solid tumor is not a sterile cluster of identical cancer cells—it is a complex, evolving ecosystem called the **Tumor Microenvironment (`TME`)**, woven from malignant clones, abnormal blood vessels, structural fibroblasts, myeloid scavengers, and infiltrating **`CD8+` cytotoxic T-cells**. Because cancer mutations generate abnormal peptide fragments called neoantigens, your adaptive immune system continually hunts and destroys nascent mutant clones.',
            'Tumors possess neither strategy nor foresight. Out of billions of randomly mutating progeny, T-cells kill off every exposed clone—a process called **Darwinian immunoediting**—leaving behind the rare variants that happened to upregulate an inhibitory ligand, silence an antigen pathway, or hijack surrounding stromal cells.',
            'Across human oncology, these surviving immune-escape mechanisms converge onto **nine distinct tricks** grouped into three concentric physical rings: **Layer A** (cell-surface checkpoints, `MHC-I` deletion, and lineage identity), **Layer B** (cellular bodyguards and physical collagen walls), and **Layer C** (metabolic poisoning, `"don’t eat me"` innate cloaking, and cytokine deafness). Scroll through all nine beats while the live TME simulator on the right demonstrates each defense.',
          ],
        },
        {
          beatIndex: 1,
          visualId: 'immune-tme-sim',
          trickSync: 1,
          title: 'Trick 1 · `PD-L1` Brake Display (Layer A · Cell Surface)',
          paragraphs: [
            'In healthy physiology, tissues express the surface ligand **`PD-L1`** during inflammation to engage the inhibitory receptor **`PD-1`** on activated T-cells—a vital "stand down" checkpoint that prevents collateral autoimmune organ damage. Cancer clones that constitutively overproduce `PD-L1` hijack this exact brake, paralyzing tumor-infiltrating `CD8+` killers right at the point of contact.',
            'Monoclonal antibodies blocking this handshake—**pembrolizumab (`Keytruda`)**, **nivolumab (`Opdivo`)**, and **atezolizumab (`Tecentriq`)**—built the foundation of modern immuno-oncology, unleashing durable, sometimes decade-long remissions across melanoma, lung, kidney, and MSI-high cancers.',
            'Yet `PD-1`/`PD-L1` blockade has a clear physical prerequisite: functional, tumor-reactive `CD8+` T-cells must already recognize and reach the tumor. Whenever T-cells are locked outside by collagen stroma, absent in "immune-desert" tumors, or blinded by `MHC-I` loss, cutting the `PD-L1` brake alone produces zero tumor clearance.',
          ],
        },
        {
          beatIndex: 2,
          visualId: 'immune-tme-sim',
          trickSync: 2,
          title: 'Trick 2 · `Treg` Bodyguard Recruitment (Layer B · Cellular Shield)',
          paragraphs: [
            'Hypoxic, chronically inflamed solid tumors mimic a "wound that never heals," secreting chemokines (**`CCL22`**, **`CCL17`**) and **`TGF-β`** that summon **`FOXP3+` regulatory T-cells (`Tregs`)** and convert conventional helper T-cells into suppressive `Tregs` right inside the tumor bed.',
            'Once entrenched, `Tregs` silence neighboring `CD8+` killers through inhibitory cytokines and a brutal metabolic trick: they display the high-affinity **`CD25` (`IL-2Rα`)** trimeric receptor, acting as a molecular vacuum that strips local **`IL-2`** growth factor out of the TME before effector T-cells can divide.',
            'This explains why unmodified `IL-2` and early hydrolysable `PEG-IL-2` (`NKTR-214`) inadvertently expanded `Tregs` alongside systemic toxicity. Learning from those failures, counter-engineering focuses on depleting tumor-enriched **`CCR8+` `Tregs`** selectively or tuning newer `IL-2` designs (`STK-012`, `WTX-124`) to favor tumor-infiltrating `CD8+` effectors over suppressive `Tregs`.',
          ],
        },
        {
          beatIndex: 3,
          visualId: 'immune-tme-sim',
          trickSync: 3,
          title: 'Trick 3 · `MHC-I` / `B2M` Deletion (Layer A · Cell Surface)',
          paragraphs: [
            'Classical `CD8+` T-cell receptors (`TCRs`) cannot bind intact intracellular proteins directly. Instead, every nucleated human cell chops sample intracellular proteins into short peptides and presents them on its exterior via **Major Histocompatibility Complex Class I (`MHC-I`)** scaffolds stabilized by the essential subunit **beta-2-microglobulin (`B2M`)**.',
            'Tumor clones that acquire loss-of-function mutations in **`B2M`**—or epigenetically silence `MHC-I` genes via the `PRC2`/`EZH2` chromatin complex—strip away their surface ID plates. Even fully reinvigorated `CD8+` T-cells and engineered **`TCR-T`** therapies fly past `MHC-I`-null clones completely blind, making this a dominant acquired resistance route to checkpoint blockade.',
            'Engineers outflank `MHC-I` loss in three ways: deploying **`CAR-T` cells** and **T-cell engagers (`TCEs`)** that bind intact surface proteins independently of `MHC-I`, unleashing **Natural Killer (`NK`) cells** wired to lyse `"missing-self"` `MHC-I`-low targets, or using **`EZH2` inhibitors** to reopen silenced `MHC-I` transcription.',
          ],
        },
        {
          beatIndex: 4,
          visualId: 'immune-tme-sim',
          trickSync: 4,
          title: 'Trick 4 · Extra Checkpoint Brakes (`CTLA-4`, `LAG-3`, `TIGIT`, `TIM-3`)',
          paragraphs: [
            'When `CD8+` T-cells endure chronic antigen stimulation inside a persistent tumor, they enter an epigenetically locked state called **T-cell exhaustion** and simultaneously upregulate parallel inhibitory receptors alongside `PD-1`—including **`CTLA-4`**, **`LAG-3`**, **`TIGIT`**, and **`TIM-3`**. Blocking `PD-1` alone leaves backup brakes engaged.',
            'Dual-checkpoint blockade has delivered landmark clinical wins: pairing `PD-1` with **`CTLA-4`** (`ipilimumab`) or **`LAG-3`** (`relatlimab` / `Opdualag`) significantly improved survival in advanced melanoma, at the cost of higher immune-related adverse events as peripheral self-tolerance loosens.',
            'However, not every co-inhibitory receptor translates cleanly into Phase 3 survival gains. First-generation anti-**`TIGIT`** monoclonal antibodies (such as `tiragolumab` across the `SKYSCRAPER` lung cancer trials) largely missed primary Phase 3 endpoints—underscoring why combination immunotherapies must clear strict mechanistic and statistical bars rather than assuming every co-inhibitory receptor matters equally.',
          ],
        },
        {
          beatIndex: 5,
          visualId: 'immune-tme-sim',
          trickSync: 5,
          title: 'Trick 5 · Antigen Loss & Lineage Plasticity (Layer A · Cell Identity)',
          paragraphs: [
            'Even therapies that completely bypass `MHC-I`—such as `CD19` `CAR-T` in B-cell leukemias or the `DLL3` T-cell engager **`tarlatamab`** in small-cell lung cancer—impose fierce selective pressure on a single cell-surface marker. Surviving clones can splice out the epitope, downregulate target copy number, or switch cellular identity altogether.',
            'Small-cell lung cancer (`SCLC`) illustrates **lineage plasticity** at its most extreme: under immune or targeted pressure, neuroendocrine clones governed by `ASCL1` or `NEUROD1` (which express high `DLL3`) transdifferentiate into non-neuroendocrine **`POU2F3`** or **`YAP1`** states that erase `DLL3` completely—without needing a single new point mutation.',
            'Defeating antigen escape requires hitting heterogeneous populations before escape clones expand: using cleavable **bystander ADCs** whose membrane-permeable payload diffuses into adjacent antigen-low cells, **dual-payload ADCs** (like `KH815`, engineered after single-warhead `TOP1i` cross-resistance emerged), or orthogonal multi-target combinations.',
          ],
        },
        {
          beatIndex: 6,
          visualId: 'immune-tme-sim',
          trickSync: 6,
          title: 'Trick 6 · Physical `TGF-β` Collagen Walls (Layer B · Physical Shield)',
          paragraphs: [
            'Biopsies of many pancreatic, colorectal, and head-and-neck tumors reveal a frustrating spatial paradox called **immune exclusion**: activated `CD8+` T-cells reach the tumor margin in huge numbers, yet pile up outside the perimeter unable to physically touch a single cancer cell.',
            'That fortress is constructed by **cancer-associated fibroblasts (`CAFs`)** instructed by **`TGF-β`** to deposit dense, cross-linked extracellular **collagen matrices**. T-cells trying to migrate through the stiffened fiber mesh get trapped mechanically along the border.',
            'Systemic anti-`TGF-β` antibodies hit a harsh safety wall because healthy blood vessels and heart valves rely on `TGF-β` homeostasis (risking bleeding and cardiac valvulopathy). Tumor-anchored bifunctional traps like Bicara’s **`ficerafusp alfa`** (`EGFR × TGF-β` trap) solve this spatially—tethering `TGF-β` sequestration onto `EGFR+` tumor cells to dissolve local collagen walls while sparing healthy vasculature.',
          ],
        },
        {
          beatIndex: 7,
          visualId: 'immune-tme-sim',
          trickSync: 7,
          title: 'Trick 7 · Suppressive Myeloid Cells (`SPP1+` `TAMs` & `MDSCs`)',
          paragraphs: [
            'Surprisingly, **30% to 50%** of a solid tumor’s physical mass often consists not of cancer cells, but of hijacked innate myeloid cells—specifically **`SPP1+` tumor-associated macrophages (`TAMs`)** and **myeloid-derived suppressor cells (`MDSCs`)**.',
            'Instead of phagocytosing malignant cells and presenting antigens, reprogrammed `TAMs` and `MDSCs` choke adaptive immunity: they secrete **`VEGF`** (driving tortuous, leaky tumor blood vessels that impede T-cell homing), **`IL-10`**, and **arginase**, an enzyme that depletes local `L-arginine` required for T-cell receptor expression and proliferation.',
            'Because `VEGF` fuels both abnormal vasculature and myeloid recruitment simultaneously, **single-molecule `PD-(L)1 × VEGF` bispecific antibodies**—including **`ivonescimab`**, **`pumitamig`**, and **`SSGJ-707`**—normalize tumor vessels, relieve myeloid suppression, and block `PD-1` in concert, reshaping frontline lung cancer trials alongside emerging `TREM2` and `CSF1R` myeloid modulators.',
          ],
        },
        {
          beatIndex: 8,
          visualId: 'immune-tme-sim',
          trickSync: 8,
          title: 'Trick 8 · Metabolic Poisoning (Glucose Starvation, Lactic Acid & Adenosine)',
          paragraphs: [
            'Hyper-proliferative tumors rewire cellular metabolism toward **Warburg aerobic glycolysis**, voraciously consuming extracellular **glucose** and exporting huge quantities of **lactic acid**. That acidifies the tumor microenvironment (lowering local pH) and starves infiltrating `CD8+` effector T-cells, which depend on glucose to sustain cytolytic bursts.',
            'In parallel, necrotic and stressed tumor cells leak intracellular `ATP` into the extracellular space. Tumor and stromal surface ectonucleotidases—**`CD39`** and **`CD73`**—rapidly hydrolyze that pro-inflammatory `ATP` into **adenosine**, which binds **`A2AR`** receptors on T-cells and NK cells to elevate intracellular `cAMP` and chemically sedate immune killing.',
            'First-generation `CD73` and `A2AR` antagonists posted mixed monotherapy outcomes in solid tumors—demonstrating that lifting chemical sedation alone is rarely enough unless paired with vascular normalization, checkpoint blockade, or active T-cell priming.',
          ],
        },
        {
          beatIndex: 9,
          visualId: 'immune-tme-sim',
          trickSync: 9,
          title: 'Trick 9 · `"Don’t Eat Me"` (`CD47`) & `IFN-γ` Deafness (`JAK1`/`JAK2` Loss)',
          paragraphs: [
            'To neutralize innate macrophage surveillance, healthy red blood cells display the surface protein **`CD47`**, binding `SIRPα` on macrophages as a `"don’t eat me"` self-signal. Tumors overexpress `CD47` to block phagocytic clearance. However, early unmasked anti-`CD47` monoclonal antibodies (**`magrolimab`**) collided directly with target hygiene: clearing `CD47` systemically provoked macrophage destruction of healthy red blood cells and severe on-target anemia, motivating next-generation **masked or RBC-sparing `CD47` designs**.',
            'At the signaling level, tumors also evolve **interferon-gamma (`IFN-γ`) deafness** via loss-of-function mutations in **`JAK1`** or **`JAK2`**. Normally, `IFN-γ` released by attacking T-cells arrests tumor growth and forces cancer cells to upregulate `MHC-I` presentation; `JAK1`/`JAK2`-mutant clones become chemically deaf to `IFN-γ`, breaking the positive feedback loop of checkpoint immunotherapy.',
            'When cancer cuts its own cytokine wires, engineers pivot to **`IFN-γ`-independent direct cytotoxic modalities**—including membrane-permeable bystander **ADCs** and **targeted radiopharmaceuticals** that shatter tumor DNA physically regardless of downstream immune signaling.',
          ],
        },
      ],
    },
  },

  // ==========================================================================
  // ACT II · CH. 3 — PHYSICAL SCALE & ALL 10 MODERN DRUG MODALITIES
  // ==========================================================================
  'scale-modalities': {
    actLabel: 'Act II · The Arsenal · Ch. 3',
    narrativeBridgeIn:
      'Act I showed us how cancer breaks internal brakes and throws up nine immune shields. Now we enter Act II—The Arsenal. Before choosing a drug, every oncology engineer asks one simple physical question: where does the broken protein live, and is our weapon small enough to get through the door?',
    narrativeBridgeOut:
      'Knowing which of the ten drug modalities fits your target’s address is the blueprint—now we need to find the exact starting molecule out of trillions of possibilities. In Chapter 4, we walk inside modern hit-discovery labs and antibody-engineering studios.',
    eli5: {
      subtitle:
        'A tiny swallowable pill is 15,000 times smaller than a cancer cell—and a thin oily wall around every cell decides which medicines walk right inside and which ones must stay outside.',
      keyTakeaways: [
        'Every cell is wrapped in a 4.5-nanometer oily fence (the lipid bilayer): tiny pills (~1 nm) slip right through, while bulky antibodies (~15 nm) bounce off the outside wall.',
        'Smooth indoor proteins without deep holes used to be called "undruggable"—until scientists invented helper-protein clamps (molecular glues) and stapled peptide "palms" (Helicons).',
        'Outside the cell, antibodies act like precision shields, ADCs act like guided missiles with wall-crossing warheads, and radiopharma fires tiny radioactive bullets directly at tumor DNA.',
        'Living immune weapons—engineered IL-2 liquid adrenaline, masked T-cell handcuffs (TCEs), and living CAR-T or TCR-T armies—turn the patient’s own cells into cancer hunters.',
      ],
      beats: [
        {
          beatIndex: 0,
          visualId: 'scale-explorer',
          title: 'The Size Game: From 1-Nanometer Pills to 15,000-Nanometer Cells',
          paragraphs: [
            'Imagine shrinking a cancer cell down until it is the size of a **15-meter house** (`15,000 nanometers` wide). On that exact same scale, a swallowable small-molecule cancer pill is only **1 millimeter wide**—roughly the size of a single grain of sand! Between those two extremes sit proteins like `KRAS` (`4.2 nm`), `p53` (`8.5 nm`), antibodies (`15 nm`), protein-making ribosomes (`25 nm`), and virus-sized lipid bubbles (`95 nm`).',
            'Why does physical size matter so much? Because every human cell is wrapped in an oily, water-hating skin called the **lipid bilayer**, just **`4.5 nanometers` thick**. Tiny, greasy small-molecule pills (~`1 nm`), molecular glues (~`1.5 nm`), and clever stapled peptides (~`2.8 nm`) can slip straight across that oily fence to reach broken gears hiding deep inside the cell or its DNA control room.',
            'Now try pushing a standard **monoclonal antibody (`15 nm`)** through that same `4.5 nm` fence: it is more than **three times thicker than the wall itself** and covered in water-loving pockets! Unless a cell actively swallows it into a bubble, an antibody simply cannot walk inside—which means antibodies only work on targets sitting in the bloodstream or sticking out on the cell’s front porch.',
            'Slide the logarithmic ruler on the right to compare any two biological objects side by side. One glance at those size ratios explains a fundamental law of cancer engineering: **geometry decides the weapon** before a single clinical trial ever starts.',
          ],
        },
        {
          beatIndex: 1,
          visualId: 'modalities-studio',
          title: 'A Guided Tour of All 10 Modern Cancer Weapons',
          paragraphs: [
            'To reach targets inside the cell, engineers deploy three indoor tools. **1. Small-molecule pocket inhibitors** (`osimertinib`, `lorlatinib`, `vorasidenib`, `dabogratinib`, `VT3989`) fit like a thumbtack into a deep finger hole on a protein—and can even slip across the brain’s protective fence. When a target is smooth like a bowling ball with no holes, **2. Molecular glues** (`daraxonrasib`/`RASONQUE`, FDA-approved in August 2026) recruit an indoor helper protein (`CypA`) to clamp it shut, while **`PROTAC` degraders** (`vepdegestrant`) staple a `"trash"` tag onto the whole protein. And for broad, flat indoor surfaces, **3. Stapled Helicon peptides** (`zolucatetide`, hitting `72–74%` responses in desmoid tumors) act like a stiff miniature hand gripping a basketball.',
            'Outside the cell door, bulky protein biologics shine. **4. Monoclonal antibodies (`mAbs`)** like `Keytruda` and `Herceptin` patrol the bloodstream for 2 to 3 weeks thanks to an automatic recycling shuttle (`FcRn`). **5. Bifunctional traps and bispecifics** bolt two jobs onto one antibody—like `ficerafusp alfa` (`EGFR × TGF-β`) melting collagen walls or `ivonescimab` and `pumitamig` (`PD-1 × VEGF`) fixing leaky blood vessels while lifting the `PD-1` brake.',
            'To deliver pure destructive punch, **6. Antibody-Drug Conjugates (`ADCs`)** like `Enhertu` (`T-DXd`) and dual-warhead `KH815` bolt ultra-potent chemo onto a homing antibody, letting released warheads drift through walls to wipe out neighboring cancer cells—though leaky linkers can irritate the lungs. **7. Targeted radiopharmaceuticals** swap chemo for nuclear physics: `Pluvicto` (`Lu-177`) sprays millimeter-wide beta rays (which can bother salivary glands and kidneys), while full-sized alpha-antibody missiles (`CONV01-α` with `Ac-225`) fire ultra-short, DNA-shattering alpha bullets that spare salivary glands.',
            'Finally, three modalities recruit your own immune army. **8. Engineered `IL-2` cytokines** tune immune `"liquid adrenaline"` so it feeds killer T-cells inside tumors (`STK-012`, `WTX-124`, `AB248`) instead of causing dangerous blood-vessel leaks. **9. Masked T-cell engagers (`TCEs`)** like `tarlatamab` and `JANX007` act as off-the-shelf handcuffs snapping any nearby T-cell straight onto a cancer cell—guarded by safety caps that pop open inside tumors. And **10. Living `CAR-T` & `TCR-T` therapies** (`Yescarta`, `Tecelra`, `OPB-201`) turn living T-cells into self-multiplying SWAT teams, with `TCR-T` adding `"X-ray vision"` to spot clean indoor targets displayed on `MHC-I` license plates!',
          ],
        },
      ],
    },
    hs: {
      subtitle:
        'A target’s subcellular address—and how big a drug is compared to the 4.5 nm lipid bilayer—determines whether an oral pill, a stapled peptide, a guided ADC, or a living engineered T-cell can reach it.',
      keyTakeaways: [
        'Oncology spans four orders of physical magnitude—from ~1 nm oral small molecules (~450 Da) to 15 nm IgG antibodies (~150 kDa) to 15,000 nm cancer cells—divided cleanly by the 4.5 nm hydrophobic lipid bilayer.',
        'Intracellular drivers demand membrane-crossing physics: pocket small molecules (osimertinib, dabogratinib), tri-complex molecular glues & PROTACs (daraxonrasib, ARV-471), or hydrocarbon-stapled Helicon peptides (zolucatetide).',
        'Extracellular and cell-surface targets unlock 15 nm biologics with 2–3 week FcRn half-lives: mAbs, dual-action bispecifics (PD-1×VEGF, EGFR×TGF-β), bystander/dual-payload ADCs, and α/β radio-theranostics.',
        'Immune-mobilizing modalities span engineered IL-2 muteins/prodrugs (αβ-biased STK-012, caged WTX-124, CD8β-cis AB248), protease-masked T-cell engagers (tarlatamab, JANX007+JANX013), and living CAR-T or intracellular-reading TCR-T cells.',
      ],
      beats: [
        {
          beatIndex: 0,
          visualId: 'scale-explorer',
          title: 'Four Orders of Physical Scale & The 4.5 nm Lipid Bilayer Wall',
          paragraphs: [
            'Most biology textbooks draw a small-molecule pill, a `KRAS` protein, an antibody, and a cancer cell at roughly the same cartoon size—hiding the physical constraint that actually governs drug engineering. In reality, oncology spans more than **four orders of magnitude**: a `~450 Da` small-molecule inhibitor measures roughly **`1 nm`**, `KRAS` (`21 kDa`) is **`4.2 nm`**, an active `p53` tetramer (`175 kDa`) is **`8.5 nm`**, a `150 kDa` `IgG` antibody is **`15 nm`**, a lipid nanoparticle (`LNP`) or adenovirus is **`~95 nm`**, a killer T-cell is **`10,000 nm` (`10 µm`)**, and an epithelial cancer cell is **`15,000 nm` (`15 µm`)**—15,000 times wider than a daily pill!',
            'Sitting right across the middle of that ruler is the cell’s outer **phospholipid bilayer**: a **`4.5 nm`-thick** hydrophobic membrane separating the aqueous bloodstream and tumor microenvironment (`TME`) from the cytoplasm and nucleus. Roughly 80% of human cancer drivers—including `TP53`, `KRAS`, `MYC`, `β-catenin`, and `BRCA1/2`—live strictly inside that membrane.',
            'Small molecules (`~0.8–1.2 nm`), beyond-Rule-of-5 molecular glues and `PROTACs` (`~1.2–1.8 nm`), and specially engineered stapled Helicon peptides (`~2.5–3.2 nm`) can cross the lipid bilayer (via passive diffusion or endosomal escape) to reach intracellular and nuclear targets; optimized small molecules can even penetrate the tight endothelial junctions of the **blood-brain barrier (`BBB`)**. By contrast, a **`15 nm` `IgG` monoclonal antibody** is 3.3× wider than the membrane itself and heavily polar—meaning antibodies cannot diffuse into cells and remain restricted to secreted ligands and cell-surface receptors unless actively internalized via receptor-mediated endocytosis.',
            'Use the interactive Scale Explorer on the right to compare any two objects and watch membrane-crossing physics in action. Choosing the right modality always begins with compartment physics: **you cannot use an extracellular weapon to hit an intracellular protein—unless the cell presents a peptide fragment of that protein on `MHC-I`!**',
          ],
        },
        {
          beatIndex: 1,
          visualId: 'modalities-studio',
          title: 'The Complete 10-Modality Oncology Engineering Armory',
          paragraphs: [
            '**Intracellular Chemical Modalities (1–3):** **1. Small-molecule pocket inhibitors** (`osimertinib`, `lorlatinib`, `vorasidenib`, `FGFR3`-selective `dabogratinib`, `TEAD` blocker `VT3989`) deliver convenient oral dosing and low manufacturing cost, but require a deep hydrophobic binding cavity and risk paralog off-isoform toxicity. **2. Molecular glues & `PROTAC` degraders** break smooth "undruggable" targets: glues like **`daraxonrasib` (`RASONQUE`, FDA-approved Aug 2026)** recruit abundant intracellular **Cyclophilin A (`CypA`)** to build a composite clamp around active `RAS(ON)`, while `PROTACs` (`ARV-471`/`vepdegestrant`) recruit E3 ubiquitin ligases (`CRBN`/`VHL`) to destroy entire proteins catalytically. **3. Stapled Helicon peptides** (`zolucatetide`, `72–74%` ORR in desmoid tumors, Phase 3 launched Dec 2026) span broad, flat intracellular protein–protein interfaces (`β-catenin:TCF`) unreachable by small molecules.',
            '**Extracellular Biologics & Cytotoxic Carriers (4–7):** **4. Monoclonal antibodies (`mAbs`)** (`pembrolizumab`, `nivolumab`, `trastuzumab`, `cetuximab`) offer exquisite surface specificity and a 2–3 week serum half-life via **`FcRn`** (neonatal Fc receptor) endosomal recycling. **5. Bifunctional traps & bispecific mAbs** co-localize stromal or vascular rescue onto tumors—such as `ficerafusp alfa` (`EGFR × TGF-β`) and `PD-(L)1 × VEGF` bispecifics (`ivonescimab`, `pumitamig`, `SSGJ-707`). **6. Antibody-Drug Conjugates (`ADCs`)** (`trastuzumab deruxtecan`/`Enhertu`, `I-DXd`, dual-payload `KH815`) internalize picomolar chemo payloads with cleavable **bystander killing** of antigen-low neighbors, balanced against interstitial lung disease (`ILD`) and `TOP1i` cross-resistance. **7. Targeted radiopharmaceuticals** pair surface homing with ionizing tracks: beta-emitting `Lu-177` small ligands (`Pluvicto`) create millimeter crossfire (with salivary/renal exposure), while full-size `Ac-225` alpha antibodies (`CONV01-α`) deliver irreparable double-strand breaks across 2–3 cell widths while sparing salivary glands and kidneys via split dosing.',
            '**Engineered Cytokines & T-Cell Redirectors (8–9):** **8. Engineered `IL-2` Cytokines** rescue a classic curative cytokine whose native `αβγ` receptor binding caused ICU-level capillary leak syndrome (`CLS`) and `Treg` expansion. Scientists first tried hydrolysable `PEG-IL-2` (`NKTR-214`), which shed chains in blood, and then site-specific non-`α` muteins (`THOR-707`), which starved `CD25+` intratumoral T-cells while feeding peripheral NK-cell sinks; learning from both walls, newer clinical architectures succeed via **`αβ`-bias** (`STK-012`, `50–61%` ORR in `PD-L1`-negative/`STK11` NSCLC), **protease caging** (`WTX-124`, `0%` CLS outpatient), or **`CD8β` cis-targeting** (`AB248`). **9. Masked T-cell engagers (`TCEs`)** (`tarlatamab` in SCLC; `PSMA` `JANX007`/`JANX014` + `CD28` Signal-2 `JANX013`) bridge `CD3` on T-cells straight to tumor antigens—bypassing `MHC-I` loss completely while protease masks curb systemic cytokine release syndrome (`CRS`).',
            '**Living Cellular & Genetic Medicines (10):** **10. `CAR-T`, `TCR-T`, and Viral/mRNA Therapies** deploy `10,000 nm` living cells that proliferate `1,000×` inside patients for durable remissions (`Yescarta` `CD19` `CAR-T`). Because `CAR-T` hits any healthy organ sharing its surface antigen (forcing the halt of mesothelin `OPB-101`), solid-tumor cell therapy increasingly turns to **`TCR-T`** (`Tecelra` `MAGE-A4`, `OPB-201` `PRAME`), which reads ultra-clean intracellular cancer-testis peptides presented on `HLA`/`MHC-I`—trading surface-antigen overlap for `HLA`-allele restriction and `MHC-I` dependence.',
          ],
        },
      ],
    },
  },

  // ==========================================================================
  // ACT II · CH. 4 — HIT DISCOVERY & ANTIBODY ENGINEERING
  // ==========================================================================
  'discovery-antibodies': {
    actLabel: 'Act II · The Arsenal · Ch. 4',
    narrativeBridgeIn:
      'Chapter 3 mapped out the ten weapon classes—from 1-nanometer pills to 15-nanometer antibodies. Yet before you can build any medicine, you face an almost impossible needle-in-a-haystack search: how do engineers find a single selective binder out of more potential molecules than atoms in the observable universe—and sculpt it so it actually survives inside a human body?',
    narrativeBridgeOut:
      'Discovering a clean binder and sculpting its antibody tail solves the first half of molecular engineering. Next, in Chapter 5, we follow what happens when a drug actually enters a human patient—surviving stomach acid and the liver, stapling peptides to cross membranes, rewriting DNA to six letters, and pairing generative AI with unforgiving wet-lab reality.',
    eli5: {
      subtitle:
        'Finding the first working piece of a cancer medicine means searching billions of tiny chemical keys—or teaching immune cells, yeast, and llamas to build custom antibodies that do not clump, stick, or misfire.',
      keyTakeaways: [
        'Instead of testing one chemical at a time, scientists now attach tiny DNA barcodes to billions of molecules in one drop of water (DELs), weld two tiny puzzle pieces together (FBDD), hunt sticky sulfur hooks inside live cells, or test a billion virtual keys on supercomputers.',
        'Antibodies can be grown inside mice carrying human antibody genes, sorted on glowing yeast cells, or borrowed from llamas as tiny 15 kDa "nanobodies" that squeeze into tight protein crevices.',
        'Even the tightest-sticking antibody fails if it turns thick like honey in a syringe, clumps together, or sets off the patient’s own immune alarm—so every candidate must pass a strict durability test.',
        'Building a two-headed bispecific antibody without ending up with 90% mismatched junk requires clever puzzle locks (Knobs-into-Holes, CrossMab, or DuoBody), while tuning the antibody’s Fc tail lets engineers crank NK-cell killing up 50×, turn it completely off, or recycle antibodies like reusable trash trucks.',
      ],
      beats: [
        {
          beatIndex: 0,
          visualId: 'hit-discovery-lab',
          title: 'Finding a Tiny Key in a Haystack of Billions (`DELs`, Fragments & Scouts)',
          paragraphs: [
            'There are roughly **`10^60`** possible small drug-like molecules—more than all the sand grains on every beach on Earth multiplied trillions of times. Testing one molecule per test tube with robots (`HTS`) only checks about a million keys, costs a fortune, and gets tricked by troublemaker chemicals called **`PAINS`** that gum up lab tests like fake rubber coins jamming a vending machine.',
            'So drug hunters invented four smarter search engines. First, **DNA-Encoded Libraries (`DELs`)** clip a unique **DNA barcode** onto every tiny molecule—just like putting a scannable price tag on **billions to 100 billion molecules inside a single drop of water**! Scientists wash the whole drop over a cancer protein, keep only the molecules that stick, and read their DNA barcodes to see what won (then always remake the winner **without** the DNA tag to be sure).',
            'Second, **Fragment-Based Drug Discovery (`FBDD`)** starts with ultra-tiny puzzle crumbs (`150–250 Da`) that fit snugly into shallow corners where big clunky keys bounce off. Chemists either grow one crumb step-by-step (creating the melanoma pill **`vemurafenib`**) or snap **two neighboring crumbs together** with a tiny bridge—jumping sticking power more than **`10,000×`** to invent the blood-cancer pill **`venetoclax`**!',
            'Third, **covalent chemoproteomics (`isoTOP-ABPP`)** sends gentle chemical "scouts" straight into living cells to discover hidden reactive sulfur hooks (**cysteines**) on smooth proteins—helping unlock `KRAS G12C`, `BTK`, `EGFR`, and `TEAD`. Fourth, **ultra-large virtual docking** tests **hundreds of millions to over a billion** unbuilt molecules on computers first (`Enamine REAL`, `VirtualFlow`) before ordering a single chemical in the lab.',
          ],
        },
        {
          beatIndex: 1,
          visualId: 'antibody-discovery-lab',
          title: 'Growing Human Antibodies, Llama Nanobodies & Passing the Durability Test',
          paragraphs: [
            'When the target sits outside the cell, scientists hunt for **monoclonal antibodies (`150 kDa`)** using three clever living toolboxes. First, **humanized mice** (`VelocImmune`, `XenoMouse`) have their mouse antibody genes swapped out for human ones, so their immune systems naturally mature rock-solid human antibodies—and light-guided micro-chips (**`Beacon`**) now inspect tens of thousands of single B-cells in **under 24 hours**!',
            'What if a mouse ignores a target because it looks too similar to its own body? Scientists move outside animals completely using **phage display** (viruses wearing billions of antibody tips) or **yeast surface display**, where glowing laser sorters (`FACS`) check millions of yeast cells per second and pick only antibodies that grab the cancer target tightly while refusing to stick randomly to healthy cell gunk.',
            'Nature also handed engineers a surprise gift from camels and llamas: **nanobodies (`VHH`)**, miniature single-piece antibodies weighing only **`15 kDa`** (one-tenth the size of a normal antibody!). Their long, curved finger pokes into deep enzyme cracks and swims roughly **`5×` faster** through dense tumors—like the approved nanobody **`caplacizumab`**—though because they are so small, the kidneys flush them out in under an hour unless you tie them to a blood-protein lifejacket like albumin.',
            'Here is the plot twist that shocks beginners: **the tightest-sticking antibody is often NOT the winner!** A famous study of **137 clinical antibodies** (`Jain et al.`) showed that a great medicine must also pass five durability checks—it cannot turn syrupy thick in a syringe, carry too much positive charge, chemically spoil on a pharmacy shelf, stick randomly to fat and DNA, or look foreign enough to make the patient’s body attack the medicine itself.',
          ],
        },
        {
          beatIndex: 2,
          visualId: 'fc-bispecific-lab',
          title: 'Two-Headed Puzzle Locks & The Antibody Tail Control Panel (`Fc` Tuning)',
          paragraphs: [
            'Many modern cancer drugs are **bispecific antibodies**—two-headed Y-shaped bridges that grab a cancer cell with one arm and a T-cell (or a second cancer signal) with the other. Yet if you simply toss two different heavy chains and two different light chains into a factory cell, they scramble randomly into **10 different combinations**—leaving **`~87.5%–90%` useless mismatched junk**!',
            'Engineers solved that puzzle with atomic carpentry. **Knobs-into-Holes (`KiH`)** builds a bulky bump ("knob") on Heavy Chain A and carves a matching dent ("hole") on Heavy Chain B so the two heavy halves snap together cleanly. To keep the light chains from swapping onto the wrong arms, teams either share one **Common Light Chain** or flip one arm’s connector backwards (**`CrossMab`**, used in `faricimab`). Better yet, **`DuoBody`** makes two pure normal antibodies separately, mixes them in a tank with a gentle unclipping chemical, and lets two tiny matching locks (`F405L`/`K409R`) automatically trade halves to **`>95%` purity**—powering `amivantamab`, `teclistamab`, and `epcoritamab`!',
            'Once the two arms are built, engineers tune the Y-shaped antibody’s **stem (the `Fc` tail)** like a stereo volume dial. Need maximum attack power to wipe out tumor cells or `CCR8+` `Treg` bodyguards? Snip off one tiny fucose sugar (**afucosylation**, used in `obinutuzumab` and `amivantamab`) or install `S239D/I332E` to crank up Natural Killer cell killing **`10–50×`**. Targeting a T-cell (`Keytruda` or a T-cell engager)? Turn the tail **completely silent** (`IgG4 S228P` or `LALA-PG`) so immune cells do not accidentally kill your own T-cells!',
            'Finally, tuning how the tail rides the cell’s **`FcRn` recycling escalator** unlocks two superpowers: **`YTE` or `LS`** tweaks stretch an antibody’s lifetime in blood from 3 weeks to **2–3 months**, while **pH-dependent "sweeping" antibodies** (`satralizumab`) grab floating poison molecules in neutral blood, drop them into the cell’s acidic trash incinerator (`pH 6.0`), and ride back out empty to sweep up **50 to 1,000 times more trash per dose**!',
          ],
        },
      ],
    },
    hs: {
      subtitle:
        'Before a cancer target can be drugged in the clinic, engineers must pull selective hits from vast molecular spaces—then solve developability, 10-species bispecific assembly, and Fc/FcRn immunology.',
      keyTakeaways: [
        'Four orthogonal hit-discovery engines surpass million-compound HTS (and its PAINS false positives): DNA-Encoded Libraries (10^9–10^11 barcoded compounds in one microtube), Fragment-Based Drug Discovery (growing vemurafenib; linking BCL-2 fragments >10,000× into venetoclax), covalent chemoproteomics (isoTOP-ABPP mapping cryptic cysteines), and billion-scale make-on-demand docking.',
        'Biologic discovery pairs humanized transgenic mice (VelocImmune/XenoMouse) + <24-hour Beacon single B-cell optofluidics with tolerance-breaking phage/yeast FACS display (gating affinity + low PSR polyspecificity) and compact 15 kDa camelid VHH nanobodies.',
        'Profiling 137 clinical antibodies (Jain et al., 2017) proved affinity alone fails: leads must clear a strict developability corridor eliminating high viscosity, extreme pI (>9.0), CDR Asn-Gly/Asp-Gly degradation hotspots, polyspecificity, and MHC-II anti-drug antibody (ADA) epitopes.',
        'Asymmetric bispecific co-expression generates 10 species (~87.5–90% mispaired junk)—solved to >95% purity via Knobs-into-Holes (T366W / T366S:L368A:Y407V) + Common Light Chain or CrossMab, or bypassed via DuoBody controlled Fab-arm exchange (F405L / K409R).',
        'Precision Fc engineering dials immunity across orders of magnitude: afucosylation at Asn297 or S239D/I332E amplifies NK ADCC 10–50×, IgG1 LALA-PG or IgG4 S228P silences effector cross-linking to stop T-cell fratricide, YTE/LS extends FcRn half-life 3–4×, and pH-sweeping antibodies clear 50–1,000× more soluble antigen.',
      ],
      beats: [
        {
          beatIndex: 0,
          visualId: 'hit-discovery-lab',
          title: 'Small-Molecule Hit Engines: DELs, Fragments, Chemoproteomics & Billion-Scale Docking',
          paragraphs: [
            'Discovering the first chemical "hit" against a cancer protein means searching an estimated **`10^60`** theoretically possible drug-like structures. Traditional robotic **High-Throughput Screening (`HTS`)** tests `500,000` to `2 million` archived compounds one well at a time—valuable for deep kinase pockets, but expensive, scaffold-stale, and plagued by **Pan-Assay Interference Compounds (`PAINS`)** and colloidal micro-aggregates that create bogus enzyme inhibition unless counter-screened with detergent and biophysics.',
            '**DNA-Encoded Libraries (`DELs`)** compress `10^9` to `10^11` distinct molecules into a single microtube using split-and-pool chemistry, ligating a unique double-stranded **DNA barcode** onto each chemical step. Pouring the entire pool over immobilized target protein, washing away non-binders, and sequencing the retained barcodes via `PCR` + `NGS` identifies enriched hits in days—provided teams keep reactions water-compatible and always **resynthesize hits off-DNA** to confirm authentic binding.',
            'To crack shallow protein grooves where clunky `500 Da` molecules sterically clash, **Fragment-Based Drug Discovery (`FBDD`)** screens just `1,000–3,000` tiny `"Rule-of-3"` fragments (`150–250 Da`) using sensitive X-ray crystallography, NMR, or SPR to catch weak `100 µM–1 mM` binders with high atom-by-atom **Ligand Efficiency**. Chemists then either **grow** a single fragment—turning a `~200 µM` scaffold into the `BRAF V600E` drug **`vemurafenib`**—or **link** two fragments occupying adjacent sub-pockets so the joined drug pays the rigid-body entropy penalty only once, driving a **`>10,000×` affinity leap** that created the `BCL-2`-selective drug **`venetoclax`** (sparing `BCL-XL`-dependent platelets).',
            'Rounding out the toolkit, **covalent chemoproteomics (`isoTOP-ABPP`)** deploys mild electrophile "scout" fragments paired with quantitative mass spectrometry inside intact cells to map ligandable cryptic cysteines proteome-wide—alongside covalent breakthroughs on **`KRAS G12C`**, **`BTK C481`** (`ibrutinib`), **`EGFR C797`** (`osimertinib`), and the buried **`TEAD`** palmitate-pocket cysteine. Meanwhile, **ultra-large structure-based virtual docking** screens `170 million` to **`>1 billion`** unbuilt make-on-demand scaffolds (`Enamine REAL`, `VirtualFlow`) directly against cryo-EM or X-ray structures before a chemist synthesizes a single milligram.',
          ],
        },
        {
          beatIndex: 1,
          visualId: 'antibody-discovery-lab',
          title: 'Antibody & VHH Discovery Engines Plus the 137-mAb Developability Gauntlet',
          paragraphs: [
            'For extracellular and cell-surface targets, engineers choose among complementary biologic discovery platforms. **Humanized transgenic mice** (`XenoMouse`, `VelocImmune`) replace megabase stretches of murine variable genes with human germline loci, letting natural in vivo somatic hypermutation produce soluble, high-affinity human `IgG`s. Pairing immunized mice with **optofluidic single B-cell screening (`Beacon` NanoPens)** uses structured light to isolate tens of thousands of individual plasma cells and measure live binding and blocking function in **under 24 hours**—eliminating months of leaky hybridoma fusion.',
            'When a target is toxic or `>98%` conserved between mouse and human (triggering murine self-tolerance), in vitro display breaks the barrier by linking DNA genotype directly to surface phenotype. **Phage display** pans `10^10–10^11` `scFv`/`Fab` variants against defined conformations or pH states, while **yeast surface display** (`Adimab`) adds eukaryotic endoplasmic-reticulum folding QC and **dual-axis FACS sorting**—simultaneously selecting high target affinity and low stickiness against a **Polyspecificity Reagent (`PSR`)**.',
            'Compact **camelid nanobodies (`VHH`)**—cloned from heavy-chain-only antibodies natural to camels, llamas, and alpacas—shrink the binder to **`~15 kDa`** (`2.5 × 4 nm`, 1/10th an `IgG`). Their elongated convex **`CDR3` loop** probes deep recessed enzyme clefts inaccessible to flat `IgG` grooves and diffuses roughly **`5×` faster** into dense solid tumors (clinically validated by **`caplacizumab`** and dual-`VHH` `CAR-T`). Because `15 kDa` falls far below the **`~60 kDa` kidney filtration threshold**, systemic oncology `VHH`s are fused to an anti-albumin `VHH` or an `Fc` stalk to survive in blood.',
            'Critically, picomolar affinity never guarantees a clinic-ready drug. Profiling **137 clinical-stage antibodies** (`Jain et al., PNAS 2017`) revealed that approved medicines cluster inside a strict **developability corridor**: engineers must scrub out **high subcutaneous viscosity (`>20–30 cP`)**, **extreme positive isoelectric point (`pI > 9.0`)** that speeds endothelial clearance, **`CDR` chemical degradation hotspots** (`Asn-Gly` deamidation, `Asp-Gly` isomerization, `Met`/`Trp` oxidation), **polyspecificity**, and **`MHC-II` T-cell epitopes** that provoke neutralizing **anti-drug antibodies (`ADA`)**.',
          ],
        },
        {
          beatIndex: 2,
          visualId: 'fc-bispecific-lab',
          title: 'Solving the 10-Species Bispecific Puzzle & Dialing Fc / FcRn Immunology',
          paragraphs: [
            'Asymmetric **bispecific antibodies** bridge two distinct targets (`CD3 × TAA`, `EGFR × MET`, `VEGF-A × Ang-2`), requiring two different heavy chains (`H_A`, `H_B`) and two different light chains (`L_A`, `L_B`). Simply co-expressing all four genes in a CHO cell triggers a combinatorial catastrophe: random pairing yields **10 distinct IgG species**, of which only **1 (`~12.5%`)** is the intended bispecific—leaving `~87.5%–90%` chemically near-identical mispaired junk!',
            'Protein engineers conquered this 10-to-1 wall through three precision architectures. **Knobs-into-Holes (`KiH`)** installs a bulky tryptophan **`T366W` ("knob")** in one `CH3` domain and a matching **`T366S:L368A:Y407V` ("hole")** cavity in the other (plus an optional `S354C`/`Y349C` disulfide) to lock heavy-chain heterodimerization at `>95%`. Pairing `KiH` with a single shared **`Common Light Chain`** or Roche’s **`CrossMab`** (`CH1–CL` domain crossover on one arm, used in `faricimab`) eliminates light-chain scrambling completely. Genmab’s **`DuoBody`** controlled Fab-arm exchange bypasses four-chain co-expression altogether: two pure parental `IgG1`s carrying `CH3` **`F405L`** and **`K409R`** are mixed post-purification with a mild reductant (`2-MEA`), spontaneously reassembling into **`>95%` native bispecific `IgG1`** (`amivantamab`, `teclistamab`, `talquetamab`, `epcoritamab`).',
            'Beyond the antigen-binding arms, the antibody’s **`Fc` stalk (`CH2–CH3`)** controls immune killing and blood half-life (`~21 days` via **`FcRn`** salvage inside `pH 6.0` endosomes). To **supercharge NK-cell ADCC `10–50×`** against tumors or **`CCR8+` intratumoral `Tregs`**, engineers delete the single core fucose sugar at `Asn297` (**afucosylation**, removing a steric clash with `FcγRIIIa Asn162` in `obinutuzumab`, `amivantamab`, and `CHS-114`) or introduce `S239D/I332E`. Conversely, for `PD-1` antibodies or `CD3` T-cell engagers where active `Fc` would trigger **T-cell fratricide** or myeloid cytokine storm, engineers switch the tail completely off using hinge-stabilized **`IgG4 S228P`** (`pembrolizumab`, `nivolumab`) or effector-null **`IgG1 LALA-PG` (`L234A/L235A/P329G`)**.',
            'Finally, tuning `FcRn` trafficking transforms dosing schedules and soluble-target clearance. **`YTE` (`M252Y/S254T/T256E`)** and **`LS` (`M428L/N434S`)** tighten `pH 6.0` `FcRn` binding to stretch serum half-life **`3–4×` (`~60–90+ days`)**. And to defeat abundant soluble cytokines (`IL-6`, `TGF-β`, `C5`) that conventional antibodies accidentally carry through recycling, **pH-dependent recycling and "sweeping" antibodies** (`satralizumab`) insert `CDR` histidines (`pK_a ≈ 6.0`) that release bound antigen inside acidic endosomes for lysosomal destruction while riding `FcRn` back into blood empty—accelerating soluble antigen clearance **`50–1,000×`**!',
          ],
        },
      ],
    },
  },

  // ==========================================================================
  // ACT II · CH. 5 — HOW DRUGS ARE ACTUALLY ENGINEERED
  // ==========================================================================
  'drug-engineering': {
    actLabel: 'Act II · The Arsenal · Ch. 5',
    narrativeBridgeIn:
      'Chapter 4 showed how drug hunters pluck a clean binder from billions of candidates. Yet a molecule that works in a plastic dish still has to survive the brutal physical obstacle course of a human body—stomach acid, liver shredders, oily cell walls, and precision chemical assembly. Welcome to the engineering workshop of Chapter 5.',
    narrativeBridgeOut:
      'Oral chameleons, stapled Helicons, six-letter DNA, site-specific ADCs, and AI protein generators push chemical and biologic design to atomic limits. Next, in Chapter 6, we turn to the next-generation living machines and frontier modalities—armored logic-gated CAR-T, masked T-cell engagers, lipid-nanoparticle mRNA, oncolytic viruses, and alpha radiation.',
    eli5: {
      subtitle:
        'Turning a lab idea into a real medicine means helping pills survive the stomach and liver, stapling floppy peptides into rigid cell-crossing hands, writing with six-letter DNA, and pairing AI designers with wet-lab tests.',
      keyTakeaways: [
        'A swallowed pill must dissolve in gut water, slip across oily gut walls, dodge cellular bouncer pumps, and survive the liver’s chemical shredder—while huge antibodies must be injected instead.',
        'Oversized oral drugs (PROTACs and glues) sneak into the body like "molecular chameleons," folding their water-loving parts inward when crossing oily cell walls.',
        'Stapling a tiny carbon brace onto a spiral peptide turns a floppy noodle into a rigid Helicon hand that grips flat indoor cancer proteins—after thousands of safety tweaks to escape bubbles without popping red blood cells.',
        'Synthetic six-letter DNA proved we can weld a single permanent PEG cloak onto IL-2 at one exact atom—yet clinical reality taught us that biology still beats pure chemistry, while AI tools like RFdiffusion speed up design but still need real-world biology checks.',
      ],
      beats: [
        {
          beatIndex: 0,
          visualId: 'oral-adme-lab',
          title: 'The Obstacle Course of a Swallowed Pill (And Why Antibodies Get Injected)',
          paragraphs: [
            'Swallowing a cancer pill with breakfast feels effortless, yet that tiny tablet is embarking on a wild obstacle course. First it has to dissolve in harsh stomach acid (`pH 1–2`) and survive food-chopping enzymes. Next it must cross the oily wall of gut cells while dodging bouncer pumps (`P-gp`) that try to toss foreign chemicals right back into the intestine.',
            'Even after crossing the gut, every swallowed pill gets routed straight into a highway leading directly to the **liver**—the body’s chemical recycling plant. Liver enzymes like **`CYP3A4`** chew up a huge fraction of many drugs on that very first pass, meaning liver cells can briefly get hit with **5 to 20 times more drug** than the tumor ever sees! For small traditional pills like **`osimertinib`**, chemists keep them light and balanced (**Rule of Five**) so plenty survives the liver and even crosses the tight security fence around the brain.',
            'What about heavier modern pills like **`PROTAC` degraders** and **molecular glues** (`650–1,000 Da`) that look too big to cross oily walls? Chemists engineer them as **molecular chameleons**: in watery gut fluid they open up to dissolve nicely, and the moment they touch an oily cell wall they fold their water-loving parts inside like a turtle pulling into its shell so they can slide straight across!',
            'Try swallowing a **`150 kDa` antibody** and it gets shredded by stomach acid and enzymes instantly (`<0.1%` survives). That is why antibodies are delivered into a vein—or now pushed gently under the skin in **3 to 5 minutes** by mixing them with a safe gel-melting helper enzyme (**`rHuPH20` / `ENHANZE`**, proven with subcutaneous **`daratumumab`**). Meanwhile, super-oily drugs like **`fulvestrant`** are parked as a slow-release castor-oil depot in muscle that drips medicine steadily for **40 to 50 days**.',
          ],
        },
        {
          beatIndex: 1,
          visualId: 'helicon-lab',
          title: 'Stapled Helicons: Turning Floppy Noodles Into Cell-Crossing Hands',
          paragraphs: [
            'Roughly **80%** of indoor cancer drivers—like **`β-catenin:TCF4`** and **`MYC:MAX`**—have wide, flat surfaces with no deep pocket for a tiny pill to grip. Nature grips flat proteins using corkscrew spirals called **α-helices**, yet if you snip one short spiral out by itself, it immediately flops into a tangled spaghetti noodle, gets eaten by blood enzymes in minutes, and cannot cross the oily cell wall.',
            'Chemists rescued the spiral using **hydrocarbon stapling**: they place two special chemical hooks on the same side of the corkscrew (one or two turns apart) and weld them together into a stiff carbon brace using a **Ruthenium catalyst (`RCM`)**. Locked rigidly into its corkscrew shape, this stapled peptide—called a **Helicon**—refuses to unravel and shields its backbone from enzyme scissors.',
            'To find the best Helicon, engineers fish through **billions to trillions** of spiral sequences using phage or test-tube mRNA display (`RaPID`), and then face the hardest engineering puzzle of all: **escaping the bubble trap**. Stapled peptides usually enter cells inside tiny delivery bubbles (endosomes); if they cannot pop out into the cell’s interior, the cell digests them like trash. Modern labs measure real escape honestly with clever glowing tests (`CAPA` and split-`NanoBiT`) instead of getting fooled by microscope photos.',
            'Make the Helicon slightly too greasy or positively charged and it acts like soap—popping red blood cells and hurting the kidneys. Make it slightly too mild and it stays trapped inside bubbles forever. Threading that razor-thin sweet spot took **thousands of custom variants**, culminating in **`zolucatetide` (`FOG-001`)**, a `β-catenin` Helicon that shrank tumors in **72% to 74%** of desmoid tumor patients and entered Phase 3 testing in December 2026!',
          ],
        },
        {
          beatIndex: 2,
          visualId: 'synbio-lab',
          title: 'Six-Letter DNA, Precision Missiles & AI Protein Architects',
          paragraphs: [
            'All natural life writes its genetic instructions with four DNA letters: `A`, `T`, `C`, and `G`. To fix an immune booster called **`IL-2`**—where early random chemical coats (`NKTR-214`) peeled off in blood and failed a major Phase 3 melanoma trial (`PIVOT IO-001`)—synthetic biologists engineered bacteria that read a **six-letter DNA alphabet** by adding two brand-new synthetic letters (`dNaM–dTPT3`)!',
            'Those extra letters told the cell’s protein factory to drop a single click-chemistry handle at **one exact spot (`P65`)** on `IL-2`, permanently snapping on a single polymer cloak to make **`THOR-707` (`SAR444245`)**. The chemistry worked flawlessly—yet the drug was halted in January 2025! Why? Because blocking `CD25` permanently accidentally sent `IL-2` into a giant crowd of circulating blood `NK` cells while starving activated killer T-cells inside the tumor—teaching biotech that **perfect chemistry cannot override biology**, and inspiring receptor-tuned, protease-caged, and `CD8`-targeted `IL-2` designs (`STK-012`, `WTX-124`, `AB248`).',
            'That same single-atom precision revolutionized **guided-missile ADCs**. Early ADCs glued warheads onto antibodies at random (`0` to `8` bombs per antibody), causing overloaded missiles to get tossed out by the liver while empty antibodies hogged parking spots. Modern **site-specific ADCs (`THIOMAB`)** and water-friendly scissor linkers (**`GGFG`** on **`Enhertu` / `T-DXd`**) pack a clean, uniform load whose neutral warhead drifts through walls to knock out nearby low-target cancer cells—now evolving into **dual-warhead ADCs** like **`KH815`**.',
            'Today, **AI protein designers** speed up the very front of this workshop dramatically: **`RFdiffusion`** sculpts brand-new 3D protein shapes right onto a cancer target, **`ProteinMPNN`** writes the matching amino-acid recipe, **`AlphaFold 3`** and **`Boltz-2`** predict how tightly the pieces snap together, and physics engines (**`FEP+`**) rank chemical tweaks before synthesis. Even with AI, though, **biology gets the final vote**: only real wet-lab and patient tests reveal whether a computer-designed protein dodges the immune system and stays safe inside living organs.',
          ],
        },
      ],
    },
    hs: {
      subtitle:
        'Converting a biochemical hit into a clinical drug requires mastering oral ADME physics and chameleonic bRo5 chemistry, hydrocarbon-stapled Helicon SAR, six-letter synthetic biology, site-specific ADCs, and generative AI design.',
      keyTakeaways: [
        'Oral pills navigate gastric pH, enterocyte lipid bilayers, P-gp efflux, hepatic portal CYP3A4 first-pass peaks (5–20× arterial blood), plasma protein binding (only unbound free drug f_u acts), and the BBB—while bRo5 PROTACs/glues survive via dynamic intramolecular hydrogen bonds (IMHBs).',
        'Because 150 kDa antibodies are destroyed in the stomach (<0.1% oral F), route engineering turns multi-hour IV infusions into 3–5 min SC pushes via rHuPH20 hyaluronidase (COLUMBA) or 40–50 day IM oil depots (fulvestrant).',
        'Hydrocarbon-stapled Helicons (locked at i,i+4 or i,i+7 via Ruthenium RCM) crack flat intracellular PPIs like β-catenin:TCF4 (zolucatetide, 72–74% ORR in desmoid, Ph3 Dec 2026) only after 10^9–10^13 display screening and thousands of SAR cycles optimizing CAPA/NanoBiT cytosolic escape against hemolysis and renal toxicity.',
        'Six-letter semi-synthetic DNA (dNaM–dTPT3) surgically welded a permanent 30 kDa PEG onto IL-2 P65 (THOR-707 / SAR444245) to fix NKTR-214 blood hydrolysis—yet its Jan 2025 halt proved that deleting CD25 feeds peripheral βγ NK sinks and starves CD25+ tumor CD8 T-cells.',
        'THIOMAB site-specific conjugation, hydrophilic cleavable GGFG bystander linkers (T-DXd vs non-cleavable T-DM1), dual-payload ADCs (KH815), and AI stacks (RFdiffusion → ProteinMPNN → AlphaFold 3 / Boltz-2 → FEP+) compress binder design, while in vivo PK and human safety remain wet-lab realities.',
      ],
      beats: [
        {
          beatIndex: 0,
          visualId: 'oral-adme-lab',
          title: 'The Oral Pill Gauntlet: Rule of Five, Chameleonic bRo5 & Route Physics',
          paragraphs: [
            'Swallowing a daily tablet hides one of the steepest physical-chemistry gauntlets in medicine. An oral drug must dissolve in gut fluids, survive gastric acid (`pH 1–2`) and digestive proteases, cross the `4.5 nm` lipid bilayer of intestinal enterocytes without being ejected by **P-glycoprotein (`P-gp` / `ABCB1`)** efflux pumps, travel up the **hepatic portal vein** straight into the liver, survive **cytochrome P450 (`CYP3A4`)** first-pass oxidation, circulate with sufficient **unbound free fraction (`f_u`)**, and—for brain tumors or metastases—penetrate the **blood-brain barrier (`BBB`)**. Whenever hepatic extraction is high, liver cells suffer a **5–20× higher transient portal-vein drug peak** than systemic arterial blood, driving liver toxicity (`DILI`) and drug–drug interactions.',
            'Classical targeted inhibitors such as **`osimertinib`** obey **Lipinski’s Rule of Five (`Ro5`)** (`MW ≤ 500 Da`, `cLogP ≤ 5`, `≤ 5` H-bond donors, `≤ 10` acceptors), achieving high oral bioavailability (`%F`) and strong unbound CNS penetration (`K_p,uu`) against `EGFR`-mutant brain metastases.',
            'Yet modern `PROTAC` degraders, macrocycles, and tri-complex glues like `daraxonrasib` weigh **`650–1,000 Da`**—deep inside **Beyond-Rule-of-5 (`bRo5`)** space. They remain orally bioavailable by acting as **molecular chameleons**: exposing polar groups to dissolve in aqueous gut fluid, then folding inward via dynamic **intramolecular hydrogen bonds (`IMHBs`)** to hide polarity while crossing the nonpolar lipid membrane core (systematically mapped in cyclic-peptide permeability databases like `CycPeptMPDB`).',
            'When molecular mass crosses into biologics, oral physics hits a hard wall: **`150 kDa` monoclonal antibodies** are denatured by stomach acid, shredded by pepsin, and blocked by gut tight junctions (`%F < 0.1%`). To replace multi-hour IV infusions, engineers co-formulate antibodies with **recombinant human hyaluronidase PH20 (`rHuPH20`, `ENHANZE`)**, which transiently breaks down subcutaneous hyaluronan gel so `15 mL` doses inject subcutaneously in **3–5 minutes** with fewer infusion reactions (proven in Phase 3 **COLUMBA** for SC **`daratumumab`**). Meanwhile, ultra-lipophilic endocrine blockers like **`fulvestrant`** bypass negligible oral absorption via an **intramuscular castor-oil depot** releasing drug over a `~40–50 day` half-life.',
          ],
        },
        {
          beatIndex: 1,
          visualId: 'helicon-lab',
          title: 'Hydrocarbon-Stapled Helicons: Cracking Flat Intracellular Interfaces',
          paragraphs: [
            'Nearly 80% of intracellular oncology drivers—including transcription-factor hubs like **`β-catenin:TCF4`** and **`MYC:MAX`**—present broad, shallow protein–protein interaction (`PPI`) surfaces (`1,500–3,000 Å²`) lacking deep pockets for `500 Da` kinase pills. Isolated 15–22 amino-acid α-helices clipped from natural binding partners unravel into random coils in water, lose `100–1,000×` affinity, suffer rapid serum proteolysis, and fail to cross cell membranes.',
            '**All-hydrocarbon peptide stapling** locks the helix into its bioactive conformation by inserting two olefin-bearing non-natural amino acids on the same helical face—at **`i, i+4`** (one turn) or **`i, i+7`** (two turns)—and stitching them together via **Ruthenium-catalyzed Ring-Closing Metathesis (`RCM`)**. The rigid hydrophobic carbon brace eliminates folding entropy loss upon target binding and sterically shields backbone amide bonds from proteases.',
            'Building a clinical **Helicon** starts by panning **`10^9–10^13`** sequence libraries via **phage display** or cell-free **`RaPID` mRNA display** (incorporating non-natural amino acids) to find nanomolar helical leads. The steeper climb is **cytosolic delivery**: stapled peptides enter predominantly via energy-dependent endocytosis and must escape endosomes to reach cytosolic or nuclear targets. Because standard fluorescence microscopy confuses dead endosomal trapping with true entry, modern pipelines quantify true cytosolic access using the **Chloroalkane Penetration Assay (`CAPA`)** and split-luciferase **`NanoBiT`** complementation.',
            'Too little hydrophobicity or positive charge (`+Q`) leaves the peptide trapped in lysosomes; too much turns it into a nonspecific membrane detergent causing red-blood-cell **hemolysis** and **renal proximal tubular toxicity**. Navigating this narrow five-axis Pareto corridor requires synthesizing and profiling **thousands of sequence, staple, and charge variants**—a decade-long climb validated clinically by Parabilis’s **`zolucatetide` (`FOG-001`)**, a direct intracellular `β-catenin:TCF4` Helicon achieving **`72–74%` ORR** in desmoid tumors and entering Phase 3 in December 2026.',
          ],
        },
        {
          beatIndex: 2,
          visualId: 'synbio-lab',
          title: 'Six-Letter Synthetic DNA, Homogeneous ADCs & Generative AI Design',
          paragraphs: [
            'For thirty years, engineers sought to tame **`IL-2`**—a cytokine capable of durable metastatic cures (`~6–8%` CR), yet crippled by ICU-level **capillary leak syndrome (`CLS`)** via endothelial `IL-2Rαβγ` (`CD25+`) receptors and `Treg` expansion. Early random chemical PEGylation (**`NKTR-214` / `bempegaldesleukin`**) produced heterogeneous positional isomers whose labile esters hydrolyzed continuously in `pH 7.4` blood, dripping native-like `IL-2` and failing Phase 3 **`PIVOT IO-001`** (`27.7%` vs. `36.0%` ORR for nivolumab alone).',
            'Learning from random heterogeneity and blood hydrolysis, synthetic biologists engineered a semi-synthetic E. coli using an expanded **six-letter DNA alphabet (`dNaM–dTPT3`, `AXC`/`GYT` codons)** to insert one click-chemistry-ready non-natural amino acid (`AzK`) strictly at **proline 65 (`P65`)** inside the `CD25` interface, permanently welding a `30 kDa` PEG via copper-free click chemistry to build **`THOR-707` (`SAR444245`)**. Remarkably, even flawless chemistry hit a deeper biological wall: `SAR444245` was discontinued in January 2025 because deleting `CD25` fed a massive peripheral **`IL-2Rβγ` blood NK-cell sink** while starving newly activated `CD25+` intratumoral `CD8+` T-cells—prompting engineers to pivot to three receptor-geometry architectures: cis-targeted `PD-1×IL-2` (`eciskafusp alfa`) and `CD8β×IL-2` (**`AB248`**), `αβ`-biased **`STK-012`**, and protease-caged **`WTX-124`**.',
            'Parallel precision transformed **Antibody-Drug Conjugates (`ADCs`)**. Early stochastic lysine/cysteine attachment generated wide `DAR 0–8` mixtures where hydrophobic `DAR 8` species cleared rapidly in the liver while `DAR 0` naked antibodies competed for tumor receptors. Site-specific **`THIOMAB`** engineered cysteines and hydrophilic cathepsin-cleavable **`GGFG`** linkers (**`trastuzumab deruxtecan` / `T-DXd`**, uniform `DAR ~8`) solved liver clearance and unlocked **bystander killing** via membrane-permeable `DXd` (unlike non-cleavable **`SMCC`** `T-DM1`, whose charged catabolite misses `HER2`-low neighbors)—now evolving into **dual-payload ADCs** (`KH815`) engineered to preempt single-warhead `TOP1i` cross-resistance and manage lung `ILD`.',
            'At the computational frontier—building on Rosetta’s de novo IL-2 mimic **`Neo-2/15`**—an integrated AI stack now compresses structural design from years to weeks: **`RFdiffusion`** generates 3D protein backbones directly against target hotspots, **`ProteinMPNN`** assigns foldable sequences, **`AlphaFold 3`** and **`Boltz-2`** co-fold biomolecular complexes and triage binding affinities, and explicit-solvent **`FEP+`** predicts small-molecule `ΔΔG` edits to `~1 kcal/mol`. Yet binding in silico is only the opening 20%: immunogenicity (`ADA`), endosomal escape, hepatic portal peaks, and human organ toxicity still belong to rigorous wet-lab pharmacology.',
          ],
        },
      ],
    },
  },

  // ==========================================================================
  // ACT II · CH. 6 — NEXT-GENERATION ENGINEERING
  // ==========================================================================
  'nextgen-modalities': {
    actLabel: 'Act II · The Arsenal · Ch. 6',
    narrativeBridgeIn:
      'Chapter 5 revealed how medicinal chemists and synthetic biologists engineer pills, peptides, cytokines, and ADCs down to the single atom. Yet solid tumors still crush first-generation cell therapies, engagers, and nanoparticles—so in Chapter 6 we explore the frontier molecular machines built to break every remaining solid-tumor barrier.',
    narrativeBridgeOut:
      'We have now toured the entire modern oncology arsenal—from 1-nanometer chameleons to living logic-gated CAR-T cells and nuclear alpha-emitters. In Act III—The Gauntlet (starting with Chapter 7)—we confront why 95% of mouse cures fail in humans and how these extraordinary therapies are actually manufactured at clinical scale.',
    eli5: {
      subtitle:
        'When cancer walls stop first-generation treatments, scientists upgrade living T-cells with armor and logic switches, put safety caps on T-cell handcuffs, ship mRNA in organ-guided bubbles, recruit cancer-eating viruses, and fire microscopic alpha cannonballs.',
      keyTakeaways: [
        'Next-generation CAR-T cells add armor against tumor shields (like IL-18 or TGF-β decoys), install "AND" or "NOT" safety computers so they spare healthy organs, or even build CAR-T directly inside the body using targeted mRNA bubbles.',
        'Protease-masked T-cell handcuffs (TRACTr) calm blood storms on cleaner targets like PSMA, yet even 1% mask leakage hurts normal skin and gut on widespread EGFR—pushing engineers toward double masks, CD28 turbo boosters, and intracellular ImmTACs.',
        'Extracellular trash-taggers (LYTACs) drag surface proteins into the cell’s acid recycler, SORT lipid bubbles steer mRNA beyond the liver to lungs or spleen, and local oncolytic viruses turn tumor defects into viral factories.',
        'Dual-warhead ADCs fight copycat resistance, epigenetic pills coax stuck leukemia cells to grow up or restore hidden ID plates, and Ac-225 alpha particles smash tumor DNA across just 2 to 4 cell widths.',
      ],
      beats: [
        {
          beatIndex: 0,
          visualId: 'cart-workbench',
          title: 'Upgrading Living T-Cells: Armor, Safety Computers & In-Body Reprogramming',
          paragraphs: [
            'First-generation **`CAR-T`** cells worked miracles in blood cancers by bolting a cancer-grabbing claw onto a patient’s own T-cells—picking either a sprinter engine (`CD28`, fast burst) or a marathon engine (`4-1BB`, long memory). Inside solid tumors, though, bare `CAR-T` cells quickly get exhausted, silenced by `TGF-β` and `PD-L1`, or risk attacking healthy organs that wear the same surface flag.',
            'Fourth-generation **armored `CAR-T` cells (`TRUCKs`)** carry built-in survival gear. Engineers can bolt on a fake **`TGF-β` sponge** (`dnTGFβRII`) that soaks up calming signals, boost an anti-fatigue switch (`c-Jun`), flip an inhibitory **`PD-1` off-switch into a `CD28` costimulatory boost**, or program the cell to spray **`IL-18`**—a tactic (`huCART19-IL18`, made in just 3 days!) that achieved an **81% response rate** in lymphoma patients who had already failed standard `CAR-T`.',
            'Even better, engineers are installing tiny **safety computers** right inside living T-cells! An **AND-gate (`SynNotch`)** forces the T-cell to see **both Flag A and Flag B** before attacking, sparing healthy organs that show only one. A **NOT-gate (`Tmod`)** gives the T-cell a safety brake that slams shut whenever it touches a normal `HLA-A*02` ID badge—so it ignores healthy organs and destroys only tumor cells that permanently lost that badge!',
            'Finally, because making custom `CAR-T` from each patient’s blood takes 3 to 4 weeks, scientists are building **off-the-shelf donor `CAR-T`** (editing out `TRAC` and `B2M` and adding an `HLA-E` cloak so donor cells neither attack the patient nor get rejected) and even **`in vivo` `CAR-T`**: injecting `CD8`-targeted fat bubbles carrying `CAR` mRNA straight into the bloodstream so the patient’s own body becomes the factory—no cleanroom and no pre-conditioning chemo needed!',
          ],
        },
        {
          beatIndex: 1,
          visualId: 'tce-lab',
          title: 'Smart Handcuffs: Safety Masks, Turbo Boosters & X-Ray Vision `ImmTACs`',
          paragraphs: [
            '**T-cell engagers (`TCEs`)** act like off-the-shelf double handcuffs sitting ready in a pharmacy vial: one ring clips onto `CD3` on any nearby T-cell, and the other clips onto a cancer flag—proven by approved drugs **`blinatumomab`** (leukemia), **`teclistamab`** (myeloma), and **`tarlatamab`** (FDA-approved May 2024 for small-cell lung cancer). The catch? Unmasked handcuffs can accidentally set off dangerous fever storms (**`CRS`**) in the blood, and pulling only **Signal 1 (`CD3`)** without **Signal 2 (`CD28`)** leaves T-cells tired out inside solid tumors.',
            'To keep handcuffs quiet in blood, **protease-masked `TRACTr`** drugs slip a snap-off safety cap over the grip plus an albumin lifejacket. Inside tumors, cancer enzymes slice the cap off so the handcuff snaps shut—and any active handcuff that drifts back into blood flushes harmlessly out through the kidneys. On a fairly clean prostate target (`PSMA`, **`JANX007`**), masking tamed severe blood storms nicely. Yet on **`EGFR`** (**`JANX008`**, halted April 2026), healthy skin and gut wear so much `EGFR` that even **`~1%` cap leakage** triggered painful toxicity—driving engineers to **double-masked** handcuffs (`JANX014`).',
            'To give tired T-cells their second wind without repeating the scary 2006 **`TGN1412`** accident (where an unguided `CD28` booster caused severe storms in healthy volunteers), engineers now build **tumor-locked `CD28` helpers** (like `JANX013` paired with `JANX007`) that stay 100% asleep in blood and deliver Signal 2 **only** when anchored right onto a cancer cell.',
            'And what if no clean flag exists on the outside of a solid tumor at all? **`ImmTACs`**—soluble, super-tight T-cell receptors glued to a `CD3` handcuff—give T-cells **X-ray vision** to spot clean **indoor** cancer proteins displayed on `HLA` license plates! **`Tebentafusp`** became the first FDA-approved `TCR` medicine (2022) in eye melanoma, **`brenetafusp`** targets `PRAME` across solid tumors, and experimental **`H2-scDb`** can even spot fewer than 10 copies of mutant `p53 R175H` per cell.',
          ],
        },
        {
          beatIndex: 2,
          visualId: 'frontier-studio',
          title: 'Six Frontier Machines: Trash Taggers, Guided Bubbles, Viruses & Alpha Cannonballs',
          paragraphs: [
            'Beyond T-cells, six bold new platforms are breaking old limits. First, **extracellular degraders (`LYTACs`, `AbTACs`, `KineTACs`)** clean up the 40% of proteins sitting outside cells—clipping cancer surface flags or floating proteins onto cellular recycling hooks (`CI-M6PR`, liver `ASGPR`, `RNF43`, or `CXCR7`) that haul them straight into the cell’s acid trash bin.',
            'Second, **mRNA cancer vaccines** (`mRNA-4157`, cutting melanoma recurrence with `Keytruda` in `KEYNOTE-942`: **79% vs. 62%** recurrence-free at 18 months) teach T-cells to recognize up to 34 personal tumor fingerprints. Because **98%–99%** of fat-bubble cargo normally gets stuck inside cellular bubbles and default bubbles rush straight to the liver, **`SORT` nanoparticles** add a fifth charged fat to steer mRNA deliberately into the **lungs or spleen** instead. Third, **oncolytic viruses** turn cancer’s broken defenses against itself: **`T-VEC`** (injected into melanoma) and **`cretostimogene`** (washed directly into the bladder, achieving a **75% complete response rate** with zero severe side effects in `BOND-003`) replicate selectively inside broken tumor cells while avoiding the antibodies and liver filters that block viruses injected into a vein.',
            'Fourth, **dual-payload ADCs** like **`KH815`** load **two completely different chemo warheads** onto one antibody so a cancer cell resistant to one still gets knocked out by the other—learning from early immune-stimulating `ISACs` (`BDC-1001`) that tripped over peripheral myeloid cytokine storms. Fifth, **epigenetic reprogrammers** flip stuck chromatin switches without changing a single DNA letter: **`revumenib`** (FDA-approved November 2024) coaxes trapped leukemia cells to mature into normal blood cells, **`EZH2` blockers** (`tazemetostat`) force silent tumors to put their `MHC-I` ID plates back up, and **`SMARCA2` degraders** exploit synthetic lethality in `SMARCA4`-mutant cancers.',
            'Sixth, **targeted radio-theranostics** swap drugs for nuclear physics! **`Lu-177` (`Pluvicto`)** shoots millimeter-long beta rays that cover patchy tumors well, whereas **`Ac-225`** fires four heavy **alpha cannonballs** across just **2 to 4 cell widths**, shattering double-stranded tumor DNA cleanly. Here size trades one side effect for another: tiny `Ac-225` ligands sneak into salivary glands (causing dry mouth in **68%** of patients in `WARMTH Act`), whereas full-size **`Ac-225` antibodies** (`225Ac-J591` / `CONV01-α`) are too big to enter salivary glands or kidneys—shifting attention to manageable, split-dosed bone marrow protection.',
          ],
        },
      ],
    },
    hs: {
      subtitle:
        'First-generation cell therapies, T-cell engagers, LNPs, ADCs, and radioligands proved clinical potency yet hit hard solid-tumor walls—driving armored/logic-gated CAR-T, masked/Signal-2 TCEs, ImmTACs, LYTACs, SORT LNPs, viruses, epigenetics, and alpha therapy.',
      keyTakeaways: [
        'Solid-tumor CAR-T evolves from 2nd-gen CD28 (glycolytic burst) vs 4-1BB (mitochondrial OXPHOS memory) to 4th-gen armored TRUCKs (dnTGFβRII, c-Jun, PD-1:CD28 switch, huCART19-IL18 81% ORR), Boolean logic gates (SynNotch AND; Tmod HLA-LOH NOT), allogeneic CRISPR-cloaked cells, and CD8-tLNP in vivo mRNA CAR-T.',
        'Protease-masked TRACTr TCEs tame blood CRS on PSMA (JANX007) but hit a picomolar 1% leakage wall on high-copy skin/gut EGFR (JANX008 halted Apr 2026), pushing double masking (JANX014), tumor-crosslinked CD28 Signal 2 (avoiding TGN1412 storm), and intracellular pMHC ImmTACs (tebentafusp, brenetafusp, H2-scDb).',
        'Extracellular degraders (LYTAC, AbTAC, KineTAC) route surface/secreted proteins to lysosomes; SORT LNPs overcome ApoE liver lock-in alongside ~1–2% endosomal escape (powering mRNA-4157 KEYNOTE-942); local oncolytic viruses (T-VEC, cretostimogene 75% CR in BOND-003) bypass IV neutralization and Kupffer clearance.',
        'Dual-payload ADCs (KH815) counter single-payload TOP1i cross-resistance (contrasting with terminated first-generation ISAC BDC-1001), epigenetic drugs force differentiation (revumenib FDA Nov 2024) or restore MHC-I (EZH2i), and Ac-225 alpha mAbs (225Ac-J591/CONV01-α) trade small-ligand salivary/renal tox for fractionated marrow management.',
      ],
      beats: [
        {
          beatIndex: 0,
          visualId: 'cart-workbench',
          title: 'Armored, Logic-Gated, Allogeneic & In Vivo CAR-T Engineering',
          paragraphs: [
            'Second-generation **`CAR-T`** cells revolutionized B-cell malignancies by pairing an extracellular antigen-binding `scFv` with `CD3ζ` (Signal 1) and a costimulatory domain (Signal 2)—where **`CD28`** drives explosive aerobic glycolysis and fast lysis while **`4-1BB`** drives mitochondrial biogenesis and durable central-memory persistence. Inside solid tumors, however, bare 2nd-gen `CAR-T` stalls against `TGF-β` suppression, `PD-L1` braking, chronic exhaustion, and shared healthy-organ surface antigens.',
            'Fourth-generation **armored `CAR-T` cells (`TRUCKs`)** embed intrinsic countermeasures directly into the engineered T-cell: a signaling-dead **`dnTGFβRII`** decoy receptor lets `PSMA` `CAR-T` expand inside `TGF-β`-rich prostate tumors (while revealing CRS ceilings); overexpressing **`c-Jun`** displaces exhaustion-driving `IRF`/`BATF` complexes; **`PD-1:CD28` chimeric switch receptors** invert tumor `PD-L1` into a costimulatory accelerator; and **`IL-18`-armored `huCART19-IL18`** (manufactured in just 3 days) achieved an **`81%` ORR and `52%` CR** in lymphoma patients who had failed prior commercial `CAR-T` (NEJM 2025).',
            'Because armoring amplifies normal-organ damage on dirty targets, solid-tumor safety demands **cellular Boolean logic**. **`SynNotch` AND-gates** require binding Antigen A to transcriptionally induce a CAR against Antigen B, sparing single-positive normal organs. Conversely, **`Tmod` NOT-gates** exploit irreversible tumor **`HLA` loss of heterozygosity (`LOH`)** present in ~15–25% of solid tumors: pairing an activating CAR (`CEA` in `A2B530` or mesothelin in `A2B694`) with a dominant **`LIR-1` inhibitory blocker** against `HLA-A*02` instantaneously vetoes killing on healthy organs while lysing `HLA-A*02`-deleted tumor clones.',
            'To shatter the 3–4 week bespoke autologous factory bottleneck, **allogeneic off-the-shelf `CAR-T`** uses CRISPR to knock out `TRAC` (preventing graft-versus-host disease) and `B2M` (blocking host T-cell rejection) while knocking in an **`HLA-E` cloak** so host NK cells do not kill `MHC-I`-null donor cells. Pushing scalability further, **`CD8`-targeted lipid nanoparticles (`tLNPs`)** delivering CAR mRNA (`Hunter et al., Science 2025`) generated functional **in vivo `CAR-T`** directly inside primates with zero ex vivo factory and zero lymphodepleting chemotherapy.',
          ],
        },
        {
          beatIndex: 1,
          visualId: 'tce-lab',
          title: 'Next-Gen T-Cell Engagers: Protease Masking, Signal-2 Co-Stimulation & ImmTACs',
          paragraphs: [
            '**T-cell engagers (`TCEs`)** deliver off-the-shelf, `MHC-I`-independent tumor lysis by crosslinking `CD3ε` on polyclonal T-cells to a tumor antigen—validated by FDA approvals for **`blinatumomab`** (`CD19`, B-ALL), **`teclistamab`** (`BCMA`, myeloma, `63%` ORR), and **`tarlatamab`** (`DLL3`, FDA accelerated approval May 2024 for SCLC with `40%` ORR in `DeLLphi-301`). Yet unmasked solid-tumor TCEs trigger systemic blood **Cytokine Release Syndrome (`CRS`)** and T-cell burnout from chronic Signal 1 (`CD3`) without Signal 2.',
            'Protease-activated **`TRACTr`** prodrugs cap the binding arms with a steric mask (`>100×` attenuation) plus an albumin-binding half-life extender above the `60 kDa` kidney cutoff; inside protease-rich tumors (`MMP-2/9/14`, matriptase, `uPA`), cleavage unmasks active TCE while escaped active drug flushes rapidly via the kidneys. Clinical data through 2026 exposed the **picomolar leakage cliff**: masking tamed CRS on cleaner `PSMA` (**`JANX007`**, `~30%` ORR), whereas high-copy healthy `EGFR` in skin and gut meant `~1%` background cleavage still crossed the picomolar `CD3` toxicity threshold—halting **`JANX008`** in April 2026 and accelerating **double-masked `JANX014`**.',
            'To restore T-cell proliferation and survival inside stroma without risking the catastrophic 2006 **`TGN1412`** systemic `CD28` superagonist cytokine storm, engineers built **conditionally active `TAA × CD28` Signal-2 bispecifics** (`Skokos et al., 2020`; `JANX007 + JANX013`) that remain 100% inert in blood and deliver `CD28` co-stimulation exclusively when crosslinked onto a tumor surface alongside `CD3`.',
            'Bypassing shared surface targets altogether, **ImmTACs** fuse a picomolar affinity-enhanced soluble `TCR` to an anti-`CD3` arm to read the `~80%` **intracellular proteome** presented on `HLA Class I`. **`Tebentafusp`** (`gp100`, FDA Jan 2022) proved an overall survival breakthrough in metastatic uveal melanoma (`HR 0.51`), **`brenetafusp`** (`PRAME`) advanced into Phase 3 melanoma (`PRISM-MEL-301`), and TCR-mimic **`H2-scDb`** demonstrated killing of ultra-low-copy mutant **`TP53 R175H`** peptides (`<10` copies/cell)—trading surface overlap for `HLA` allele restriction (`HLA-A*02:01`) and `MHC-I` dependence.',
          ],
        },
        {
          beatIndex: 2,
          visualId: 'frontier-studio',
          title: 'Six Frontier Modalities: Degraders, SORT LNPs, Viruses, Dual-ADCs, Epigenetics & α-Therapy',
          paragraphs: [
            '**1. Extracellular Degraders** extend targeted protein destruction to the `~40%` cell-surface and secreted proteome unreachable by intracellular `PROTACs`: **`LYTACs`** link antibodies to glycopolymers (`CI-M6PR`) or liver-selective `GalNAc` (`ASGPR`) for lysosomal destruction, **`AbTACs`** recruit transmembrane E3 ligase `RNF43`, and **`KineTACs`** co-opt rapid `CXCR7` cytokine-receptor internalization. **2. `mRNA` Vaccines & `SORT` LNPs** face two brutal delivery walls—only **`~1%–2%`** of endocytosed LNP cargo escapes endosomes into the cytosol, and adsorbed serum **`ApoE`** routes `>80%` of standard IV LNPs straight into liver hepatocytes. Adding a fifth permanently charged lipid (**`SORT` LNPs**) retunes the protein corona to reach lungs (`DOTAP`) or spleen (`18PA`), while personalized neoantigen vaccine **`mRNA-4157`** + pembrolizumab boosted 18-month melanoma recurrence-free survival to **`79%` vs. `62%`** (`KEYNOTE-942`, `HR 0.561`).',
            '**3. Oncolytic Viruses** exploit broken tumor `RB1` and antiviral interferon (`IFN`) defenses to replicate selectively inside cancer cells and prime dendritic cells via `GM-CSF`: **`T-VEC`** (FDA Oct 2015, intralesional melanoma) and **`cretostimogene grenadenorepvec`** (intravesical `E2F-1`-driven adenovirus hitting **`75%` CR** with `0%` Grade 3–4 treatment-related toxicity in `BOND-003` BCG-unresponsive bladder CIS) succeed by local dosing—sidestepping the neutralizing antibodies, complement, and hepatic Kupffer macrophages that clear systemic IV viruses.',
            '**4. Dual-Payload ADCs vs. ISACs:** Because first-generation single-payload `TOP1i` ADCs induce cross-resistance via `ABCG2` efflux or DNA-repair rewiring, **dual-payload ADCs** (like **`KH815`**, pairing `TOP1i` + RNA Pol II inhibition on one `TROP2` mAb) attack heterogeneous clones upfront—contrasting with first-generation myeloid-activating **`ISACs`** (`BDC-1001`, terminated) that tripped over peripheral `FcγR` cytokine release. **5. Epigenetic Reprogrammers** rewrite locked chromatin states without altering DNA: the oral Menin–`KMT2A` blocker **`revumenib`** (FDA Nov 2024, `63.2%` ORR in `AUGMENT-101`) forces leukemia blast differentiation (with differentiation syndrome and `QTc` monitoring), **`EZH2`/`PRC2` inhibitors** (`tazemetostat`) unlock epigenetically silenced `MHC-I` in SCLC, and **`SMARCA2` degraders** (`PRT3789`) target `SMARCA4`-mutant synthetic lethality.',
            '**6. Targeted Radio-Theranostics (`Ac-225` α vs. `Lu-177` β):** Paired with diagnostic `Ga-68` PET imaging, beta-emitting **`177Lu-PSMA-617` (`Pluvicto`)** delivers `~1–2 mm` crossfire (`VISION` OS `15.3` vs. `11.3 mo`, `HR 0.62`), whereas **`Ac-225`** fires four high-LET alpha particles across just **`~50–80 µm` (2–4 cell widths)**, shattering double-stranded DNA regardless of hypoxia or `TP53` status. Biodistribution dictates toxicity: small ligands (`225Ac-PSMA-617`, `WARMTH Act`) enter salivary glands (`68%` xerostomia) and kidneys, whereas full-size **`150 kDa` mAbs (`225Ac-J591` / `CONV01-α`)** are too bulky for salivary/renal entry—trading irreversible dry mouth for manageable fractionated bone-marrow dosing.',
          ],
        },
      ],
    },
  },

  // ==========================================================================
  // ACT III · CH. 7 — PRECLINICAL TRANSLATION & BIOMANUFACTURING (CMC)
  // ==========================================================================
  'translation-cmc': {
    actLabel: 'Act III · The Gauntlet · Ch. 7',
    narrativeBridgeIn:
      'Act II equipped us with the full modern oncology arsenal. Now we enter Act III—The Gauntlet—where brilliant lab molecules collide with human biology and industrial reality. In Chapter 7, we uncover why roughly 95% of mouse cures fail in human patients, and peek inside the extraordinary factories that actually manufacture pills, antibodies, living cells, mRNA bubbles, and decaying radioactive isotopes.',
    narrativeBridgeOut:
      'Clearing the translational gauntlet and building a spotless GMP factory gets a medicine to the clinic—yet keeping it working inside a living, evolving human body is a whole new battle. Next, in Chapter 8, we master clinical pharmacology, dosing clocks, Darwinian resistance, and how modern clinical trials prove a drug truly extends life.',
    eli5: {
      subtitle:
        'Why do 95% of cancer drugs that cure mice fail in people—and how do engineers build medicines inside giant living-cell vats, personal 4-week T-cell cleanrooms, and overnight radioactive air-cargo races?',
      keyTakeaways: [
        'Only about 3.4% to 5.1% of Phase 1 cancer drugs ever reach FDA approval because lab dishes and immunodeficient mice leave out human immune cells, human organ signals, and human-only side effects.',
        'The 2006 TGN1412 trial tragedy—when monkeys tolerated 500× more drug than humans because monkey T-cells lacked CD28—forced scientists to adopt super-cautious MABEL starting doses and slow step-up priming.',
        'Making a pill costs pennies to dollars per dose and lasts years on a shelf, whereas antibodies need 15,000-liter living-cell bioreactors and enjoy a longer 13-year Medicare pricing window than pills (9 years).',
        'Living CAR-T cells take 3 to 4 weeks per person, mRNA bubbles must be mixed in milliseconds and kept deep-frozen, and radioactive Ac-225 melts away by half every 9.92 days—so it can never sit in a warehouse!',
      ],
      beats: [
        {
          beatIndex: 0,
          visualId: 'translational-gauntlet-lab',
          title: 'Why Mouse Models Lie: The Six-Step Reality Check Before Humans',
          paragraphs: [
            'Every year, headlines celebrate a brand-new drug that cured 100% of tumors in lab mice—yet across **406,038 clinical trial entries**, only **3.4% to 5.1%** of Phase 1 cancer drugs ever win FDA approval! That is not bad luck; it happens because every lab shortcut strips away crucial pieces of real human biology.',
            'Step 1—**2D plastic dishes**—tests if a chemical kills cells fast, yet plastic has no bloodstream, no immune system, and no hormone reflexes: a `PI3Kα` pill looks spotless on plastic, yet in a living body it blocks sugar uptake and triggers a huge pancreatic **insulin surge** that wakes the tumor right back up! Step 2—**3D mini-tumors (organoids / `PDOs`)** and air-liquid biopsy slices (`ALI`)—keeps real patient cell clumps and embedded T-cells alive, predicting human drug response far better, yet still has no liver or kidneys.',
            'The biggest mirage happens at Step 3: **immunodeficient `NSG` mice** carrying human tumor grafts (`PDX`). A human-specific T-cell engager or `CAR-T` looks like a spotless **"100% cure!"** in these mice because **zero healthy mouse organs carry the human target flag**—completely hiding human-only dangers like `CD19` sitting on human brain blood-vessel cells (`pericytes`), which helped explain severe brain swelling (`ICANS`) in patients! Meanwhile, immune-intact mouse tumors (Step 4) diverged from humans **65 million years ago**, with totally different blood-cell ratios and immune receptors.',
            'Even primate safety tests can hide deadly surprises. In 2006, monkeys calmly tolerated **50 mg/kg** of an immune-booster antibody called **`TGN1412`**, so doctors started six healthy human volunteers at **500× less (`0.1 mg/kg`)**—and within **90 minutes**, all six erupted into a life-threatening cytokine storm! Four years later, detectives solved why: **monkey memory T-cells do not wear `CD28`**, while human ones do. That terrifying lesson created **`MABEL`**—starting high-risk immune drugs at the tiniest biologically active human whisper (`10%–30%` lab activity) plus gentle **step-up priming doses**.',
          ],
        },
        {
          beatIndex: 1,
          visualId: 'cmc-manufacturing-lab',
          title: 'Inside the Five Factories: Pills, Living Vats, Personal Cells & Melting Isotopes',
          paragraphs: [
            'Inventing a great molecule is only half the mountain; **biomanufacturing (`CMC`)** asks how to make it cleanly for thousands of patients. **Small-molecule pills** are cooked in chemical reactors for roughly **`$0.50–$5` per pill**, often dissolved inside water-loving polymer blends (**amorphous solid dispersions**) so greasy modern drugs actually dissolve in your gut, and stay stable at room temperature for years. Yet a 2022 U.S. law (**the Inflation Reduction Act**) starts Medicare price negotiation **9 years** after approval for pills versus **13 years** for biologics—a 4-year "pill penalty" reshaping where biotech invests.',
            '**Antibodies and ADCs** are too intricate for chemical vats—they must be grown inside living **Chinese Hamster Ovary (`CHO`) cells** swirling in **`2,000` to `15,000`-liter stainless-steel bioreactors**! Engineers carefully monitor microscopic sugar tags (like `Asn297` afucosylation that supercharges NK killing), scrub out viruses through `20 nm` filters, and—for ADCs—handle ultra-toxic warheads inside high-containment suits.',
            '**Autologous `CAR-T`** flips manufacturing completely upside down: it is **one factory batch per single human patient**, taking **3 to 4 weeks** from collecting blood to freezing, shipping, engineering T-cells with viral vectors, running 14-day sterility checks, and infusing back (`$350,000–$500,000` list price)—fueling a race toward `<2`-day factories, donor cells, and in-body mRNA reprogramming. Meanwhile, **`mRNA-LNP` medicines** swap natural RNA letters for **`m1Ψ`** so cells do not mistake them for viruses, mix RNA and four lipids inside microscopic **T-junction channels** in milliseconds, and travel on ultra-cold **`-20 °C` to `-80 °C`** ice chains.',
            'Finally, **targeted radiopharmaceuticals** turn logistics into a ticking bomb of nuclear physics: **`Lu-177`** loses half its power every **`6.65 days`** and **`Ac-225`** loses half every **`9.92 days`**! You can **never stockpile a finished dose on a shelf**—every single patient syringe is mixed to order inside radiation hot cells and flown overnight by air courier before decay erodes the medicine, while global engineers race to build **`226Ra` cyclotrons** to relieve scarce `Ac-225` supply.',
          ],
        },
      ],
    },
    hs: {
      subtitle:
        'Roughly 95% of preclinical mouse cures fail in humans because each animal shortcut hides key human immunity, PK, or target-expression physics—and scaling survivors demands mastering five vastly different cGMP factory models.',
      keyTakeaways: [
        'Across 406,038 trial entries (Wong, Siah & Lo, 2019), only ~3.4%–5.1% of Phase 1 oncology assets win FDA approval (<8% animal translation)—and prospective biomarker selection sharply improves odds.',
        'Immunodeficient NSG PDX mice create the "100% cure mirage": zero human T-cells, mismatched murine HGF/IL-6 stroma, ~10× faster small-molecule clearance, and ZERO human normal-organ epitopes (hiding human-only CD19+ brain mural pericytes).',
        'Because cynomolgus monkey CD4+ effector memory T-cells lack CD28, TGN1412 triggered catastrophic human cytokine storm at 1/500th the monkey NOAEL—establishing functional 10%–30% PA MABEL + step-up priming for CD3 bispecifics and immune agonists.',
        'CMC governs both biology ("the process IS the product") and economics: oral API/ASD pills (~$0.50–$5/dose) face the 2022 IRA 9-year NDA clock vs 13-year BLA protection for 2,000–15,000 L CHO biologics.',
        'Frontier factories rewrite logistics: 3–4 week autologous CAR-T vein-to-vein chains, m1Ψ mRNA-LNP millisecond microfluidic assembly + sub-zero cold chains, and make-to-order Ac-225 (t½ = 9.92 d) / Lu-177 (t½ = 6.65 d) isotope flights.',
      ],
      beats: [
        {
          beatIndex: 0,
          visualId: 'translational-gauntlet-lab',
          title: 'Why Mouse Models Lie: The 6-Stage Preclinical Gauntlet & The MABEL Revolution',
          paragraphs: [
            'Across an audit of **406,038 clinical trial entries** (`Wong, Siah & Lo, 2019`), only **3.4%** of Phase 1 oncology candidates reached FDA approval (versus `5.1%` in curated industry estimates), and fewer than **8%** of animal-model cures translate clinically. Rather than random misfortune, attrition occurs because each preclinical stage strips away specific layers of human physiology. **Stage 1 (`2D` plastic cell lines / `DepMap`)** maps cell-autonomous genetic dependencies rapidly, yet removes 3D hypoxia, stromal niches (`PI3Kδ`), and endocrine reflexes—such as systemic **`PI3Kα` blockade** causing hyperglycemia and a pancreatic **insulin surge** that reactivates tumor `PI3K–mTOR` (`Hopkins et al., Nature 2018`). **Stage 2 (`3D` Patient-Derived Organoids `PDOs` & Air-Liquid Interface `ALI` biopsies)** preserves glandular polarity, clonal heterogeneity, and native tumor-infiltrating lymphocytes (`TILs`)—predicting gastrointestinal patient outcomes with `100%` sensitivity and `93%` specificity (`Vlachogiannis et al., Science 2018`)—yet lacks systemic PK and organ clearance.',
            '**Stage 3 (`CDX`/`PDX` in immunodeficient `NSG` mice)** generates oncology’s most seductive mirage. While 1,000-PDX population screens improve biomarker discovery, a glowing **"100% NSG cure"** hides four traps: (1) zero human adaptive immunity; (2) species-mismatched mouse stromal ligands (mouse `HGF` and `IL-6` poorly activate human receptors); (3) up to **`~10×` faster murine drug clearance**; and (4) **ZERO human normal-organ epitopes**—meaning a human-specific `CD3` TCE or `CAR-T` appears completely nontoxic in mice while hiding fatal human on-target injury, exemplified by **`CD19` expression on human (not mouse) brain mural pericytes** driving `CAR-T` neurotoxicity (`ICANS`; `Parker et al., Cell 2020`). **Stage 4 (Syngeneic immunocompetent mice like `MC38`/`B16F10`)** restores host immunity, yet 65 million years of divergence yield mismatched `FcγR` hierarchies, reversed neutrophil-to-lymphocyte ratios, and surrogate mouse antibodies.',
            'To bridge animal blind spots, **Stage 5** deploys human ex vivo safety profiling: **Tissue Microarrays (`TMAs`)** plus single-cell human organ atlases, **immobilized human PBMC Cytokine Release Assays (`CRAs`)**, and **`MAPPs`** mass spectrometry identifying `HLA-II` peptides prone to provoking anti-drug antibodies (`ADAs`).',
            'Even **Stage 6 (`GLP` cynomolgus monkey toxicology)** broke dramatically in March 2006 with **`TGN1412`** (an anti-`CD28` superagonist): monkeys tolerated **50 mg/kg (`NOAEL`)**, yet six healthy volunteers dosed **500× lower (`0.1 mg/kg`)** suffered acute ICU multi-organ cytokine storm within 90 minutes because **cynomolgus `CD4+` effector memory T-cells lack `CD28`** (`Eastwood et al., 2010`)! Post-`TGN1412`, regulators split first-in-human dosing: small molecules use `NOAEL` or `ICH S9` (`STD10`/`HNSTD`), whereas `CD3` bispecifics—which trigger full cytolysis and CRS at **`<1%–5%` receptor occupancy** (`Saber et al., 2017`)—must start at **`MABEL`** (**Minimum Anticipated Biological Effect Level**, anchored to **`10%–30%` functional pharmacologic activity** in human ex vivo assays) paired with **intra-patient step-up priming doses**.',
          ],
        },
        {
          beatIndex: 1,
          visualId: 'cmc-manufacturing-lab',
          title: 'Biomanufacturing (CMC): From Spray-Dried Pills & CHO Vats to Living & Radioactive Factories',
          paragraphs: [
            'In regulatory science, **Chemistry, Manufacturing, and Controls (`CMC`)** follows one iron law: **"the process IS the product."** **Small-molecule oral pills** are synthesized via deterministic 6–15 step organic chemistry verified to `>99.5%` purity. Because hydrophobic kinase inhibitors and `bRo5` macrocycles resist aqueous gut dissolution, CMC engineers control salt forms and crystal polymorphs—often dissolving crystalline `API` inside hydrophilic polymers (`HPMCAS`, `PVP-VA`) via spray drying or hot-melt extrusion to create **Amorphous Solid Dispersions (`ASDs`)**. Marginal pill `COGS` falls to **`~$0.50–$5/dose`** with 2–5 year room-temperature stability—yet under the **2022 U.S. Inflation Reduction Act (`IRA`)**, top-spending small-molecule `NDA`s hit Medicare price negotiation **9 years** post-approval versus **13 years** for `BLA` biologics, reshaping oncology investment strategy.',
            '**Monoclonal antibodies, bispecifics, and ADCs** are expressed by living **Chinese Hamster Ovary (`CHO`) cells** in **`2,000–15,000 L` fed-batch (`3–8+ g/L`) or perfusion bioreactors**, captured via Protein A chromatography, scrubbed with low-pH viral inactivation and `20 nm` nanofiltration, and analytically locked across Critical Quality Attributes (`CQAs`) such as `Asn297` N-glycan/afucosylation levels, charge variants, and aggregates. For **ADCs**, picomolar warheads require high-potency `OEB-5` containment and separate cGMP campaigns before site-specific conjugation.',
            '**Autologous `CAR-T`** (`ZUMA-1`, `ELIANA`) shatters bulk manufacturing into a **3–4 week, one-patient-one-batch vein-to-vein chain**: leukapheresis → liquid-nitrogen shipment → lentiviral transduction & expansion → 14-day sterility and Replication-Competent Lentivirus (`RCL`) release QC → `Flu/Cy` lymphodepletion → bedside infusion (`$350k–$500k` list price, with ~9% wait-time attrition in `ZUMA-1`), spurring `<2`-day manufacturing (`YTB323`), allogeneic donors, and in vivo `tLNP` reprogramming. Meanwhile, **`mRNA-LNP`** factories enzymatically transcribe **`N1-methylpseudouridine` (`m1Ψ`)**-modified mRNA (evading `TLR7/8` shutdown), polish away `dsRNA` byproducts, and collide acidic mRNA with four lipids (ionizable cationic lipid, `DSPC`, cholesterol, `PEG`-lipid) via millisecond **microfluidic T-junction mixing** followed by `TFF` buffer exchange and **`-20 °C` to `-80 °C`** cold-chain storage.',
            'Finally, **targeted radiopharmaceuticals** turn CMC into a nuclear decay clock obeying `A(t) = A_0 · 2^(-t / t_1/2)`: **`177Lu` (`t½ = 6.65 days`)** loses `26.8%` activity in a 72-hour flight window, while **`225Ac` (`t½ = 9.92 days`)** unleashes a 4-alpha cascade yet faces severe global scarcity from finite `229Th` generators—forcing massive build-outs of **`226Ra(p,2n)225Ac` cyclotrons** and `232Th` spallation lines alongside just-in-time overnight air couriers.',
          ],
        },
      ],
    },
  },

  // ==========================================================================
  // ACT III · CH. 8 — CLINICAL PHARMACOLOGY, RESISTANCE & TRIAL DESIGN
  // ==========================================================================
  'pharmacology-resistance': {
    actLabel: 'Act III · The Gauntlet · Ch. 8',
    narrativeBridgeIn:
      'Chapter 7 got our drug safely out of the animal lab and off the cGMP factory line. Now it enters a living human patient—where blood levels rise and fall every hour, healthy bone marrow and gut cells race on strict recovery clocks, and a billion-cell tumor immediately launches a Darwinian counterattack.',
    narrativeBridgeOut:
      'You now understand how PK/PD corridors, organ clocks, clonal evolution, and modern Phase 1–3 trials govern whether a patient thrives or relapses. In our Part I finale—Chapter 9—we distill thirty-four years of oncology trials (1992–2026) into Four Quantitative Physics Walls and prepare to dissect 25 major cancer driver hubs spanning the cell’s parallel circuits!',
    eli5: {
      subtitle:
        'A great cancer medicine walks a tightrope between too little drug (tumor wakes up) and too much drug (healthy organs get hurt)—while trying to outsmart a billion mutating tumor cells and prove it truly saves lives.',
      keyTakeaways: [
        'Only "free" drug floating unbound in blood can enter cancer cells—and doctors must keep levels above the tumor-stopping floor without crashing into the toxicity ceiling.',
        'Healthy bone marrow (7–14 day dip) and gut linings (3.5-day rebuild) recover on predictable clocks, so pulsing pills on and off—or building ultra-selective drugs—gives healthy organs time to bounce back.',
        'A grape-sized tumor already hides tiny pre-existing resistant cells before Dose 1, escaping by changing the drug lock, taking a detour road, or shapeshifting—best beaten with non-overlapping combos and blood-DNA radar (ctDNA).',
        'Modern trials (FDA Project Optimus) stop blindly pushing doses to maximum misery and instead pick the smartest biological dose, then prove real survival gains on Kaplan–Meier curves.',
      ],
      beats: [
        {
          beatIndex: 0,
          visualId: 'pk-pd-window-sim',
          title: 'Walking the Tightrope: Free Drug Levels & Organ Recovery Clocks',
          paragraphs: [
            'Giving a cancer medicine is like filling a leaky bathtub with a safety line painted near the top. Only **unbound, free drug** floating loose in blood (not stuck to sticky blood proteins like albumin) can slip into cancer cells. Every dose must stay above the **efficacy floor** (the lowest dip, **`Cmin`**, right before your next pill) so the tumor does not wake up overnight, while staying below the **toxicity ceiling** (the highest spike, **`Cmax`**) so healthy organs stay safe!',
            'Here is a crucial secret about your body: healthy organs do not get hurt and bounce back at the same speed. White blood cells born inside your **bone marrow** take **4 to 5 days** to finish maturing before marching into blood—which is why a tough drug causes a neutrophil drop **7 to 14 days later**, not on Day 1! Meanwhile, your **gut lining** (`Lgr5+` stem cells) completely refreshes itself every **3.5 days (84 hours)**.',
            'Smart pharmacologists turn those clocks into a superpower! When a continuous daily pill exhausts bone marrow or kidneys, **pulsed or on/off schedules**—like twice- or once-weekly **`selinexor`** or intermittent **`VT3989`** (preventing reversible kidney protein leaks)—give healthy marrow and gut cells scheduled weekends to rebuild while tumor cells stay knocked back.',
            'Even better is building a **laser-selective pill** that ignores the healthy twin protein altogether: **`RLY-2608`** hits mutant `PI3Kα` while sparing normal sugar-handling `PI3Kα`, and **`dabogratinib`** blocks `FGFR3` while sparing `FGFR1/2/4`—lifting the toxicity ceiling sky-high so patients can take a comfortable daily pill with almost zero side effects!',
          ],
        },
        {
          beatIndex: 1,
          visualId: 'resistance-evolution-sim',
          title: 'Why Single Pills Relapse: Darwin’s Math, Combos & Blood-DNA Radar',
          paragraphs: [
            'Even when a smart pill shrinks a tumor by 70% on the first scan, a single pill rarely cures advanced solid cancer on its own. Why? Pure math! A tiny **1-centimeter lump** already packs roughly **1 billion (`10^9`) cancer cells**. Because dividing cells make random spelling errors constantly, a few hundred cells (`0.01%–0.1%`) **already carry a drug-resistant mutation before the patient swallows Pill #1**!',
            'The medicine does not teach cancer how to resist—it acts like a giant weed-killer that clears out the 99.9% sensitive cells, leaving wide-open sunlight for the rare resistant weeds to grow back. Tumors escape down **three classic roads**: changing the shape of the drug’s lock (**on-target mutations** like `EGFR T790M`/`C797S` or `ALK G1202R`—though ultra-tight **`lorlatinib`** kept **60%** of `ALK` lung patients progression-free at 5 years!), taking a **detour highway** (`MET` amplification or `YAP/TEAD`), or **shapeshifting** into a totally new cell identity (like `EGFR` lung cancer turning into small-cell lung cancer).',
            'Why not just combine two drugs upfront? If one escape cell hides in `1,000`, a cell escaping two completely different drugs at once is closer to `1 in a million`! Yet scientists (`Palmer & Sorger`) discovered a surprise: many real-world combos mostly work by giving each patient **two independent lottery tickets** rather than true inside-the-cell teamwork—and if both drugs hurt bone marrow or gut at the same time, stacked side effects force doctors to cut doses too low. Winning combos must block **different escape roads** with **non-overlapping side effects**!',
            'Two futuristic tactics are rewriting the game even further. **Adaptive therapy** cycles medicine on and off so harmless sensitive cells stay around to crowd out slower-growing resistant rivals (stretching prostate-cancer control to `≥27 months` using less than half the total drug!). And **`ctDNA` liquid biopsies** scan tiny shreds of tumor DNA floating in a routine blood draw—spotting returning mutant clones **months before a CT scan**, and already cutting unnecessary colon-cancer chemo nearly in half (`15% vs. 28%` in the `DYNAMIC` trial)!',
          ],
        },
        {
          beatIndex: 2,
          visualId: 'trial-architecture-guide',
          title: 'How Clinical Trials Work: Project Optimus & Reading Survival Curves',
          paragraphs: [
            'Before any cancer drug reaches patients, it must climb a three-phase clinical ladder: **Phase 1** asks "What dose is safe and actually hits the target?"; **Phase 2** asks "Does it reliably shrink real human tumors?"; and **Phase 3** pits the new medicine head-to-head against today’s best standard treatment in hundreds of patients to prove it truly extends or improves life.',
            'For fifty years, Phase 1 cancer trials followed old chemotherapy thinking (**`3+3` escalation**): crank the dose higher and higher until patients get severely sick, then step down one notch and call it the **Maximum Tolerated Dose (`MTD`)**. That broke down for modern targeted pills and immunotherapies, which often hit 100% of their target far below misery levels while lingering fatigue or diarrhea makes patients quit months early.',
            'So the FDA launched **Project Optimus**: replacing rigid `3+3` ladders with smarter adaptive math (**`BOIN`**) and randomized side-by-side dose checks to pick the **Optimal Biological Dose (`OBD`)**—maximum tumor punch with livable daily life!',
            'Finally, doctors judge Phase 3 winners using **Kaplan–Meier survival curves** and a single magic number called the **Hazard Ratio (`HR`)**. An `HR` of **`0.50`** means the new drug cuts the risk of progression or death in **half** at any moment—roughly doubling median survival, just as **`daraxonrasib`** did in pancreatic cancer (`RASolute 302`). Meanwhile, immunotherapies often create a famous flat **"tail of the curve"** where long-term survivors stay cancer-free for a decade—like **37% of advanced melanoma patients alive at 10 years** in `CheckMate 067`!',
          ],
        },
      ],
    },
    hs: {
      subtitle:
        'Potent lab binders fail in humans unless unbound exposure clears the efficacy floor without breaching normal-organ recovery clocks—and durable cures depend on beating Darwinian resistance, Independent Drug Action math, and Project Optimus trial design.',
      keyTakeaways: [
        'Under the Free-Drug Hypothesis, only unbound concentration Cu(t) engages targets—navigating between the tumor IC80–IC90 trough floor (Cmin) and healthy-tissue peak/AUC ceilings (Cmax).',
        'Normal organs obey distinct recovery clocks—Friberg bone-marrow neutrophil transit (MTT ~4–5 days, nadir days 7–14) and Lgr5+ GI crypt turnover (~84 h)—enabling pulsed schedules (selinexor, VT3989) or >15–25× selectivity (RLY-2608, dabogratinib) to open the therapeutic window.',
        'A 1 cm³ tumor (~10^9 cells) already contains 0.01%–0.1% pre-existing resistant clones before Dose 1, escaping via on-target pocket mutations (EGFR T790M/C797S, ALK G1202R), bypass tracks (MET, YAP/TEAD), or lineage plasticity (NSCLC→SCLC).',
        'Palmer–Sorger analysis proved most approved combinations succeed via Independent Drug Action (patient-to-patient variability) rather than intracellular synergy—requiring orthogonal combinations with non-overlapping toxicities, adaptive therapy, and ctDNA MRD surveillance (TRACERx, DYNAMIC).',
        'FDA Project Optimus replaces legacy 3+3 MTD escalation with BOIN + randomized multi-dose Optimal Biological Dose (OBD) selection, while Phase 3 Kaplan–Meier curves separate proportional HR ~0.50 gains (RASolute 302) from durable IO survival tails (10-yr CheckMate 067).',
      ],
      beats: [
        {
          beatIndex: 0,
          visualId: 'pk-pd-window-sim',
          title: 'Unbound Exposure (`Cu`), Therapeutic Windows & Normal-Organ Recovery Clocks',
          paragraphs: [
            'Inside a living patient, nanomolar test-tube potency means nothing unless the drug maintains active tissue exposure. Under the **Free-Drug Hypothesis**, molecules bound to plasma albumin or `α1`-acid glycoprotein cannot cross membranes—target engagement is driven strictly by **unbound concentration `Cu(t)`**. Every regimen navigates a quantitative corridor between an **Efficacy Floor** (typically sustained trough **`Cmin`** near tumor `IC80–IC90` so signaling cannot rebound overnight) and a **Toxicity Ceiling** (governed by peak **`Cmax`** acute spikes and cumulative **`AUC`** exposure in healthy organs).',
            'Crucially, normal human tissues obey delayed physiological recovery clocks. In bone marrow, **Friberg myelosuppression kinetics** show proliferating progenitors mature through sequential transit compartments with a mean transit time (`MTT`) of **4 to 5 days** before entering blood as neutrophils—meaning severe neutropenia hits **7 to 14 days** post-dose rather than on Day 1. Meanwhile, the intestinal epithelium regenerates continuously from **`Lgr5+` crypt stem cells** on a **~3.5-day (`τ ≈ 84 h`)** turnover clock.',
            'This kinetic asymmetry unlocks two powerful pharmacology strategies. First, **pulsed or intermittent dosing** uses scheduled drug washouts so rapidly dividing marrow and GI crypts repopulate while tumors lag behind—exemplified by twice-weekly (**`STORM`**) and once-weekly (**`BOSTON`**) oral **`selinexor`**, and intermittent dosing of the oral `TEAD` inhibitor **`VT3989`**, which controlled reversible kidney albuminuria (`UACR` elevation) while delivering `32%` ORR and `10-month` median PFS in optimized mesothelioma cohorts.',
            'Second, **high mutant-over-wild-type or paralog isoform selectivity (`>15–25×`)** lifts the normal-organ toxicity ceiling far above tumor `IC80`: allosteric mutant-selective `PI3Kα` inhibitor **`RLY-2608`** decouples tumor control from wild-type insulin surges, and `FGFR3`-selective **`dabogratinib`** eliminates `FGFR1/2/4` hyperphosphatemia so uninterrupted daily dosing remains clean and potent.',
          ],
        },
        {
          beatIndex: 1,
          visualId: 'resistance-evolution-sim',
          title: 'Darwinian Clonal Relapse, Independent Drug Action & `ctDNA` Adaptive Control',
          paragraphs: [
            'Even dramatic `70%` monotherapy tumor shrinkages routinely relapse because of evolutionary arithmetic. A single `1 cm³` solid tumor already holds **`~10^9` cancer cells** (and metastatic burden reaches `10^10–10^12`). At natural somatic mutation rates (`10^-9–10^-8` per base per division), nearly every single-step resistance mutation already exists inside a rare subclone (**`0.01%–0.1%`**) before Dose 1—proven clinically in colorectal cancer by `Diaz et al. (Nature 2012)`. Targeted therapy acts as a Darwinian sieve clearing sensitive cells and exposing three recurring escape routes.',
            'First, **on-target binding-pocket mutations** deform drug fit while keeping enzyme activity intact—such as gatekeeper `EGFR T790M`, covalent-site `EGFR C797S` after osimertinib, and solvent-front `ALK G1202R`. Ultra-potent macrocyclic drugs can largely seal single-step escape: in the 5-year **`CROWN`** update, **`lorlatinib`** achieved **`60%` 5-year PFS vs. `8%` for crizotinib (`HR 0.19`)** with zero newly emergent `ALK` mutations in end-of-treatment `ctDNA`. Second, **bypass tracks** (`MET` amplification reactivating `ERBB3–PI3K`, or `YAP/TEAD` and `β-catenin` after `RAS` blockade) detour around a fully blocked target. Third, **lineage plasticity** switches cell fate outright—such as `EGFR`-mutant lung adenocarcinoma transforming into `SCLC`, or `SCLC` shifting across `ASCL1`/`NEUROD1` into `DLL3`-negative `POU2F3`/`YAP1` states.',
            'Combining two orthogonal drugs upfront drops single-cell dual-escape odds from `~10^-3` toward `~10^-6`. Yet **`Palmer & Sorger (Cell 2017)`** proved a sobering truth: most approved combinations outperform single agents primarily via **Independent Drug Action (`IDA`)**—giving heterogeneous patients two independent chances to receive an active drug—rather than true intracellular synergy. Whenever two drugs share overlapping marrow, GI, or liver toxicity, forced dose cuts drop `Cmin` below the efficacy floor and sink Phase 3 trials.',
            'Two dynamic strategies close the evolutionary loop. **Adaptive Therapy** (`Zhang et al., Nat Commun 2017`) cycles abiraterone on and off by `PSA` trajectories so drug-sensitive cells remain alive to outcompete slower resistant clones—extending median time to progression to **`≥27 months` vs. `~16.5 months`** at just **`47%` cumulative dose**. Meanwhile, **`ctDNA` liquid biopsy** tracks subclonal relapse months before CT scans (`TRACERx`) and guided Stage II colon cancer de-escalation in **`DYNAMIC`** (halving adjuvant chemo **`15% vs. 28%`** with noninferior `93.5%` vs. `92.4%` 2-year RFS).',
          ],
        },
        {
          beatIndex: 2,
          visualId: 'trial-architecture-guide',
          title: 'Phase 1–3 Trial Architecture, FDA Project Optimus & Reading Kaplan–Meier Curves',
          paragraphs: [
            'Every oncology medicine climbs a rigorous clinical sequence: **Phase 1** establishes human safety, PK, pharmacodynamic target engagement, and dose; **Phase 2** measures preliminary antitumor activity (**Objective Response Rate `ORR`**, defined by `RECIST v1.1` as `≥30%` target-lesion diameter shrinkage, plus **Duration of Response `DoR`**); and randomized **Phase 3** pivotal trials test whether the therapy beats standard of care on **Progression-Free Survival (`PFS`)** and the ultimate gold standard, **Overall Survival (`OS`)**.',
            'For half a century, Phase 1 dose escalation borrowed cytotoxic chemotherapy’s **"more is better" `3+3` rule**, escalating until 2 of 6 patients hit acute Cycle-1 Dose-Limiting Toxicities (`DLTs`) to lock in the **Maximum Tolerated Dose (`MTD`)**. For modern targeted inhibitors, glues, ADCs, and immunotherapies—whose target engagement plateaus far below `MTD` while chronic Grade 2 rash, diarrhea, or fatigue drives long-term treatment discontinuation—`MTD` dosing actively harms patients and sabotages trials.',
            '**FDA Project Optimus** (`Shah et al., NEJM 2021`) modernized oncology dose selection by shifting sponsors toward model-assisted designs such as **Bayesian Optimal Interval (`BOIN`)** escalation paired with randomized multi-dose backfill cohorts comparing at least two active doses across PK, PD, chronic tolerability, and efficacy to establish an **Optimal Biological Dose (`OBD`)** before Phase 3.',
            'Interpreting Phase 3 readouts hinges on **Kaplan–Meier survival curves** and the **Hazard Ratio (`HR`)**. Under proportional hazards, **`HR = 0.50`** cuts the instantaneous rate of progression or death in half—roughly doubling median survival, as **`daraxonrasib`** achieved in Phase 3 **`RASolute 302`** in metastatic pancreatic cancer. Conversely, checkpoint immunotherapies often display non-proportional hazards with early overlap followed by a durable long-term plateau (**"the tail of the curve"**): in the 10-year final analysis of **`CheckMate 067`**, nivolumab plus ipilimumab delivered **`71.9 months` median OS** (`HR 0.53`), with **`37%` of metastatic melanoma patients still alive at 10 years**.',
          ],
        },
      ],
    },
  },

  // ==========================================================================
  // ACT III · CH. 9 — THE 4 PHYSICS WALLS & CLINICAL REALITY (1992–2026)
  // ==========================================================================
  'physics-walls': {
    actLabel: 'Act III · The Gauntlet · Ch. 9',
    narrativeBridgeIn:
      'We have reached the summit of Part I. Across eight chapters, you have learned how cancer breaks cell-cycle checkpoints across parallel circuits, hides behind nine immune shields, and faces ten modern weapon classes across preclinical models, factories, and clinical trials. Now, in Chapter 9, we fuse thirty-four years of oncology wins and heartbreaks (1992–2026) into Four Quantitative Physics Walls—the exact blueprint you will use to judge every drug in Part II.',
    narrativeBridgeOut:
      'Part I is complete—you now hold the complete engineering lens of modern oncology. Turn the page into Part II: 25 Major Human Cancer Drivers (spotlight hubs drawn from ~300–500 known driver genes across the cell’s parallel circuits), beginning with Driver #1 (`TP53`), a central DNA-damage and stress checkpoint hub mutated in roughly half of all human tumors, where atomic-scale refolding chemistry is finally rewriting a forty-year "undruggable" myth!',
    eli5: {
      subtitle:
        'Making a tight-sticking drug in a lab is not enough: over thirty years of real human trials, cancer medicines have won or failed at four stubborn physical walls—and the breakthroughs of 2025–2026 finally learned how to climb them.',
      keyTakeaways: [
        'Every cancer medicine faces Four Physics Walls: (1) staying inside the blood-level sweet spot, (2) sparing healthy organs that wear the same flag, (3) leaky safety-mask math, and (4) proving two drugs truly help more than they hurt.',
        'The 60-kilodalton kidney filter acts like a clever safety drain: bulky masked drugs stay in blood for days, while any active piece that escapes a tumor gets flushed straight out of the body!',
        'A 99% safety mask is plenty to keep a cytokine like IL-2 completely safe (WTX-124), yet even 1% leakage hurts skin and gut when hooked onto a hair-trigger T-cell handcuff against EGFR (JANX008).',
        'Thirty-four years of real trial battles—from Proleukin (1992) and Keytruda (2016) to daraxonrasib, zolucatetide, dabogratinib, and STK-012 in 2025–2026—prove that smart physics and trial design beat raw sticking power every time.',
      ],
      beats: [
        {
          beatIndex: 0,
          visualId: 'physics-walls-visual',
          title: 'The Four Unforgiving Physics Walls That Decide Real Trials',
          paragraphs: [
            'Why do gleaming, billion-dollar lab drugs still stumble in hospitals? Looking back across three decades of oncology trials, almost every triumph or shipwreck boils down to **Four Quantitative Physics Walls**. Click any wall on the right to see which real drugs smashed into it—and which ones engineered a way around it.',
            '**Wall 1 is Blood-Level Physics (`PK` Exposure):** Keep free drug above the tumor-stopping floor (`Cmin`) without hitting the side-effect ceiling (`Cmax`) or losing your drug into a crowd of healthy blood-cell "sinks." **Wall 2 is Target Hygiene (On-Target, Off-Tumor Safety):** Immune cells and chemo missiles cannot tell a healthy organ from a cancer cell wearing the exact same surface flag! Safe medicines rely on four natural firewalls—expendable blood cells (`CD19`), tumor-only embryonic/indoor flags (`DLL3`, `PRAME`), cancer addiction (`β-catenin`), or `>14–20×` cousin selectivity (`dabogratinib` sparing `FGFR1/2/4`).',
            '**Wall 3 is Safety-Mask Math:** Tumor-cutting enzymes are super busy inside cancers, yet **never strictly zero** in healthy skin, gut, or blood—so a tiny `1%` leak can be harmless for one weapon and painful for another. **Wall 4 is Honest Combination Math:** Mixing two drugs often just gives patients two independent chances to respond while **stacking side effects**—unless Drug B specifically blocks Drug A’s exact escape tunnel with non-overlapping organ limits!',
            'Keep these Four Walls taped to your mental dashboard. Every single cancer driver we explore in Part II—from `TP53` and `KRAS` to `HER2` and `IDH1`—is a real-world chess match played against these exact four boundaries.',
          ],
        },
        {
          beatIndex: 1,
          visualId: 'pk-physics-widget',
          title: 'Zooming Into the Math: Kidney Drains, Trough Coverage & The 1% Leakage Cliff',
          paragraphs: [
            'Play with the live physics sliders on the right to see Walls 1 and 3 come alive! First, notice the **`60 kDa` kidney filter**: tiny proteins like natural `IL-2` (`~15 kDa`) slip straight through kidney sieves and vanish from blood in minutes. Engineers turn that drain into a **brilliant safety valve**: strap a snap-off albumin lifejacket onto a caged drug (`WTX-124` or `TRACTr`) so the quiet prodrug circulates for days—and if any unlocked active piece ever leaks out of the tumor, the kidneys flush it away before it can hurt healthy organs!',
            'Second, watch what happens when you compare **99% masking** on a cytokine versus a T-cell engager. On `WTX-124` (`IL-2`), letting `1%` slip through sits safely **below** the threshold that makes blood vessels leak—delivering **0% capillary leak syndrome** in outpatient clinics! On an `EGFR` T-cell engager (`JANX008`), however, `CD3` handcuffs are so hair-trigger sensitive (firing at picomolar specks!) and healthy skin and gut wear so much `EGFR` that the exact same `1%` leak crosses the toxicity cliff.',
            'Finally, watch the gap between peaks (`Cmax`) and valleys (`Cmin`). When `~20%` of bladder-cancer patients on `60 mg` daily **`dabogratinib`** dipped a bit low overnight, doctors tested `70 mg` to keep the trough covered without waking up side effects—while **`VT3989`** (intermittent pills) and **`CONV01-α`** (split radioactive antibody doses) reshape timing so healthy kidneys and bone marrow recover comfortably between doses.',
          ],
        },
        {
          beatIndex: 2,
          visualId: 'industry-timeline-visual',
          title: 'The 1992–2026 Battlefield & Five Engineering Lessons Launching Us Into Part II',
          paragraphs: [
            'Scroll across the interactive **1992–2026 Industry Timeline** on the right to watch oncology’s grand learning curve unfold. It began in 1992 when raw **`Proleukin` (`IL-2`)** proved the human immune system could cure metastatic cancer (`6–8%` complete remissions) at the cost of ICU capillary leak. In 2016–2018, **`Keytruda`** beat nearly identical **`Opdivo`** in frontline lung cancer not because its molecule was magically different, but because disciplined `PD-L1 ≥50%` trial design beat sloppy enrollment.',
            'Next came a series of painful—and priceless—early clinical setbacks that taught oncology where the real physics walls sit: hydrolysable `PEG-IL-2` (**`NKTR-214`**) failed Phase 3 `PIVOT IO-001`, site-specific non-`α` **`THOR-707` (`SAR444245`)** halted in January 2025 after feeding blood NK sinks, unmasked `CD47` (**`magrolimab`**) caused anemia, `EGFR` TCE (**`JANX008`**) halted in April 2026, and mesothelin `CAR-T` (**`OPB-101`**) pivoted to clean indoor `PRAME` `TCR-T` (**`OPB-201`**).',
            'Learning directly from each setback, engineers built the **2025–2026 next-generation breakthroughs**: **`STK-012`**, **`WTX-124`**, and **`AB248`** re-engineered `IL-2` cleanly; **`ivonescimab`** beat `Keytruda` + chemo in global Phase 3 `HARMONi-3` (Nov 2026); **`daraxonrasib` (`RASONQUE`)** won FDA approval in August 2026 after doubling pancreatic-cancer survival; **`zolucatetide`** hit `72–74%` responses in desmoid tumors and entered Phase 3 (Dec 2026); **`dabogratinib`** delivered `79%` ORR / `64%` CR with `0%` severe toxicity in bladder cancer; and `MTA`-cooperative **`PRMT5`** drugs, **`CONV01-α`**, **`VT3989`**, and dual-payload **`KH815`** pushed every physics wall backward.',
            'Five clear clinical-engineering rules emerge: move from single-warhead ADCs to **dual-payload** designs; pair truncal inhibitors with **orthogonal escape-blockers**; trade widespread surface targets for **intracellular `pMHC` or double-masked logic gates**; upgrade `PD-1` backbones with **`PD-1 × VEGF` and `αβ`-biased `IL-2`**; and engineer for the **whole-body therapeutic window**, never raw affinity alone. You are ready—let’s step into **Part II** and dissect **25 major cancer driver hubs** spanning the cell’s parallel circuits, starting with **`#1 TP53`**!',
          ],
        },
      ],
    },
    hs: {
      subtitle:
        'Tight test-tube binding never guarantees clinical success: across three decades of oncology trials (1992–2026), programs have lived or died along four quantitative physical boundaries—PK exposure, target hygiene, protease-masking math, and true combination synergy.',
      keyTakeaways: [
        'Wall 1 (PK Exposure) governs Cmin efficacy floors, Cmax toxicity ceilings, peripheral receptor sinks, and the 60 kDa glomerular filtration threshold—exploited by protease-removable albumin tails to flush leaked active drug via the kidneys.',
        'Wall 2 (Target Hygiene) enforces four biological safety firewalls: expendable lineages (CD19), oncofetal/cancer-testis restriction (DLL3, PRAME), constitutive tumor dependence (β-catenin), and >14–20× isoform selectivity (dabogratinib).',
        'Wall 3 (Protease-Masking Math) explains why 99% attenuation yields 0% CLS for outpatient IL-2 (WTX-124) yet fails on high-copy skin/gut EGFR TCEs (JANX008 halted Apr 2026) where 1% leakage still crosses picomolar CD3 lysis thresholds.',
        'Wall 4 (Synergy vs. IDA) separates true within-patient escape blockade (RAS(ON) + β-catenin/TEAD/PRMT5, or TCE + CD28 Signal 2) from Palmer–Sorger independent drug action and stacked Grade 3+ adverse events.',
        'The 1992–2026 Industry Battlefield—from Proleukin and KEYNOTE-024 to 2026 landmarks (RASONQUE FDA approval, HARMONi-3, zolucatetide Phase 3, dabogratinib, STK-012, CONV01-α)—proves that quantitative therapeutic-window engineering beats affinity-first screening.',
      ],
      beats: [
        {
          beatIndex: 0,
          visualId: 'physics-walls-visual',
          title: 'The Four Quantitative Physics Walls Governing Oncology Trials',
          paragraphs: [
            'Generating a picomolar binder on a display screen is only the starting line of oncology engineering. Across thirty-four years of human clinical trials, drugs have succeeded or failed along **Four Quantitative Physics Walls**—interactive in the diagnostic matrix on the right.',
            '**Wall 1 · PK Exposure (`Cmax`, `Cmin`, `AUC`, `60 kDa` Cutoff & Peripheral Sinks):** Every medicine must hold trough `Cmin` above tumor signaling recovery without letting peak `Cmax` trigger acute toxicity or losing dose into abundant healthy receptor sinks (such as circulating `βγ` NK cells). **Wall 2 · On-Target, Off-Tumor Toxicity (Target Hygiene):** Effector T-cells and picomolar warheads cannot distinguish normal epithelium from cancer displaying the exact same antigen. Safe windows rely on four biological firewalls: (1) expendable lineages (`CD19` B-cells), (2) oncofetal or cancer-testis restriction (`DLL3`, `PRAME`), (3) constitutive tumor addiction vs. intermittent healthy need (`β-catenin`), or (4) `>14–20×` paralog selectivity (`dabogratinib` sparing `FGFR1/2/4`). Ignoring hygiene breaks trials regardless of molecular brilliance—from `magrolimab` anemia (`CD47` on RBCs) to `JANX008` skin/gut tox (`EGFR`) and `OPB-101` serosal tox (mesothelin).',
            '**Wall 3 · Protease-Unmasking vs. Background Leakage Math:** Tumor proteases (`MMP-2/9/14`, matriptase, `uPA`, cathepsins) are hyperactive inside solid tumors—but never strictly zero in healthy skin, gut, or circulation. Whether a `99%` mask creates a safe clinical window depends entirely on whether `1%` residual leakage sits below or above the effector’s activation cliff.',
            '**Wall 4 · True Combination Synergy vs. Independent Drug Action (`IDA`) & Stacked Toxicity:** Because most combinations win primarily through `Palmer–Sorger` patient-to-patient `IDA` while stacking Grade 3+ adverse events, durable Phase 3 combinations require **mechanistic within-patient escape blockade**—pairing pan-`RAS(ON)` (`daraxonrasib`) with `β-catenin` (`zolucatetide`), `TEAD` (`VT3989`), or `MTA`-cooperative `PRMT5`, or pairing a masked `PSMA` TCE (`JANX007`) with `CD28` Signal 2 (`JANX013`)—rather than redundant checkpoint overlays like first-generation anti-`TIGIT` + anti-`PD-L1`.',
          ],
        },
        {
          beatIndex: 1,
          visualId: 'pk-physics-widget',
          title: 'Inside the Numbers: The `60 kDa` Kidney Safety Valve, Trough Math & Masking Cliffs',
          paragraphs: [
            'The live PK & Masking Physics simulator on the right lets you test Walls 1 and 3 directly. Consider the **`60 kDa` renal glomerular filtration cutoff**: small native cytokines like `IL-2` (`~15 kDa`) wash through the kidneys in minutes. By tethering a **protease-removable albumin-binding tail** onto caged `IL-2` (`WTX-124`) or masked `TRACTr` TCEs (`JANX007`), engineers keep the intact prodrug circulating for days while guaranteeing that any active fragment escaping the tumor drops below `60 kDa` and flushes harmlessly out via the kidneys!',
            'Now compare `99%` masking efficiency across two potency regimes. For an agonist cytokine like **`WTX-124`**, `1%` peripheral leakage falls safely below the nanomolar endothelial `αβγ` activation threshold—achieving **`0%` capillary leak syndrome** in outpatient dosing with clinical responses in melanoma and NSCLC. By contrast, a `CD3` T-cell engager triggers cytolysis at **picomolar concentrations**: `1%` background cleavage across high-copy healthy `EGFR` in skin and gut (`JANX008`) still breaches the toxicity cliff—prompting engineers to build **double-masked AND-gate TCEs** (`JANX014`).',
            'Precision schedule and trough tuning complete the window: when `~20%` of bladder-cancer patients on `60 mg` daily **`dabogratinib`** showed lower `Cmin` trough coverage, clinical pharmacologists evaluated `70 mg` while maintaining `0%` Grade 3+ toxicity; **`VT3989`** uses intermittent schedules to control reversible kidney `UACR`; and **`CONV01-α`** pairs full-size `150 kDa` `Ac-225` mAb geometry (zero salivary/kidney uptake) with fractionated split dosing to protect bone marrow.',
          ],
        },
        {
          beatIndex: 2,
          visualId: 'industry-timeline-visual',
          title: 'The Grand Clinical Battlefield (1992–2026) & Five Engineering Lessons Into Part II',
          paragraphs: [
            'Scrub across the **1992–2026 Industry Timeline** on the right to trace how clinical physics shaped modern oncology. Wild-type **`Proleukin` (`IL-2`, 1992)** proved durable solid-tumor cures (`6–8%` CR) were possible despite ICU capillary leak. In 2016–2018, **`Keytruda`** captured frontline NSCLC (`KEYNOTE-024`/`189`) while near-identical **`Opdivo`** missed `CheckMate-026`—proving biomarker stratification (`PD-L1 ≥50%`) and trial design can outweigh molecule similarity. Early `IL-2` engineering missteps—random hydrolysable **`NKTR-214`** failing `PIVOT IO-001` (`27.7%` vs. `36.0%` ORR) and site-specific non-`α` **`SAR444245`** halting in Jan 2025 over peripheral blood NK sinks—directly informed today’s receptor-tuned and conditionally activated `IL-2` contenders (**`STK-012`** `50–61%` ORR in `PD-L1`-negative/`STK11` NSCLC; **`WTX-124`**; **`AB248`**).',
            'Across 2025–2026, iterative mechanistic engineering cracked targets once written off as impossible. **`Ivonescimab`** (`PD-1 × VEGF`), after receiving an FDA CRL on a China-heavy EGFR filing (Nov 2026), beat pembrolizumab + chemo in global multi-regional Phase 3 **`HARMONi-3`** (Nov 30, 2026). **`Daraxonrasib` (`RASONQUE`)** earned **FDA approval on August 26, 2026** in metastatic pancreatic cancer after doubling median OS in `RASolute 302` via `CypA` tri-complex clamping. **`Zolucatetide`** achieved **`72–74%` ORR** in desmoid tumors and launched Phase 3 (Dec 17, 2026), **`dabogratinib`** posted **`79%` ORR / `64%` CR** with `0%` Grade 3+ tox in NMIBC, and `MTA`-cooperative **`PRMT5`** inhibitors (`AMG 193`, `BMS-986504`, `TNG462`, `TNG456`) unlocked clean synthetic lethality across `MTAP`-deleted solid tumors.',
            'Together, these trials crystallize **Five Iterative Clinical-to-Engineering Lessons**: (1) move from single-warhead `TOP1i` ADCs to **dual-payload ADCs (`KH815`)**; (2) pair truncal inhibitors with **mechanistic escape-blockers**; (3) swap single-masked widespread surface antigens for **intracellular `pMHC` (`PRAME` `TCR-T`) or double-masked logic gates**; (4) upgrade `PD-1` backbones via **`PD-1 × VEGF` and `αβ`-biased `IL-2`** with global Phase 3 rigor; and (5) prioritize **quantitative therapeutic-window engineering** over raw affinity.',
            'With the complete Part I engineering framework locked in—whole-cell parallel signaling circuits, nine immune shields, ten modalities, discovery, CMC, PK/PD, resistance, and the Four Physics Walls—you are ready for **Part II: 25 Major Human Cancer Drivers**, spotlighting 25 clinically instructive hubs across those circuits and launching next with **`#1 TP53`**, a central DNA-damage and oncogenic-stress checkpoint hub!',
          ],
        },
      ],
    },
  },
};
