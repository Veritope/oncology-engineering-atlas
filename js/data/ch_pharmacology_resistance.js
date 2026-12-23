// Part I, Chapter 8: Clinical Pharmacology, Therapeutic Windows & Darwinian Resistance
// Public educational scientific monograph — every PMID, NCT, and clinical fact verified live.

export const CH_PHARMACOLOGY_RESISTANCE = {
  id: 'pharmacology-resistance',
  number: 8,
  title: 'Clinical Pharmacology, Therapeutic Windows & Darwinian Resistance',
  subtitle:
    'Why potent biochemical binders fail in patients unless unbound exposure clears the efficacy floor without breaching normal-organ recovery clocks—and how Darwinian clonal selection, combination economics, and Project Optimus trial design determine durable cures.',
  readingTime: '16 min',
  keyTakeaways: [
    'Only unbound (free) drug concentration Cu(t) engages molecular targets in vivo; efficacy depends on keeping Cu(t) above the tumor IC80 floor while remaining below normal-organ toxicity ceilings.',
    'Normal-tissue injury follows distinct biological recovery clocks: bone marrow neutrophils drop 7–14 days after exposure (Friberg transit kinetics, MTT ~4–5 days), whereas Lgr5+ intestinal crypts turn over every ~84 hours—enabling pulsed or intermittent schedules (selinexor BIW/QW, VT3989) to rescue tolerability.',
    'A clinically detectable 1 cm³ solid tumor (~10^9 cells) typically already harbors microscopic pre-existing resistant subclones (0.01%–0.1%) carrying gatekeeper/solvent-front mutations, bypass-pathway amplifications, or lineage-plasticity programs before therapy begins.',
    'Most approved oncology combinations outperform single agents largely via Palmer–Sorger Independent Drug Action (patient-to-patient variability) rather than intracellular synergy; rational combinations must pair orthogonal resistance mechanisms with non-overlapping toxicities.',
    'FDA Project Optimus replaces legacy cytotoxic Maximum Tolerated Dose (MTD) escalation with Optimal Biological Dose (OBD) selection using model-assisted designs (BOIN) and randomized dose-optimization cohorts, while ctDNA MRD detects molecular relapse months before CT imaging.',
  ],
  sections: [
    {
      id: 'pk-pd-therapeutic-window',
      heading: 'Unbound Exposure, Therapeutic Windows & Normal-Organ Recovery Clocks',
      paragraphs: [
        'A nanomolar binding constant measured on purified recombinant protein is only the opening chapter of drug engineering. Inside a human patient, a medicine must survive absorption, evade premature clearance, cross capillary endothelium, and maintain pharmacologically active free concentration inside tumor tissue without injuring rapidly dividing healthy organs. Under the Free-Drug Hypothesis (Smith, Di & Kerns, Nat Rev Drug Discov 2010), drug molecules tightly bound to plasma albumin or alpha-1-acid glycoprotein cannot diffuse across lipid membranes or engage intracellular pockets: clinical target engagement is governed by the unbound plasma concentration Cu(t) rather than total blood concentration.',
        'Every systemic oncology therapy navigates a quantitative corridor bounded below by an Efficacy Floor (typically sustained target coverage near IC80–IC90 for reversible pathway inhibitors) and above by a Toxicity Ceiling defined by healthy-tissue biology—such as wild-type paralog inhibition, cardiac hERG channel blockade, bone marrow suppression, or intestinal epithelial injury. Three pharmacokinetic metrics define how a regimen travels through that corridor: peak concentration (Cmax), which drives acute toxicities such as cytokine release syndrome or transient organ spikes; trough concentration (Cmin), which determines whether oncogenic signaling rebounds overnight before the next dose; and Area Under the Curve (AUC), which governs cumulative tissue exposure.',
        'Crucially, healthy organs do not react instantaneously to drug exposure—they obey physiological turnover clocks that differ sharply from tumor kinetics. In human bone marrow, Friberg and colleagues (J Clin Oncol 2002) demonstrated across multiple cytotoxic agents that proliferating hematopoietic progenitors mature through sequential transit compartments with a mean transit time (MTT) of roughly 4 to 5 days (~100–120 hours) before entering blood as circulating neutrophils, regulated by endogenous G-CSF feedback. As a result, severe neutropenia strikes 7 to 14 days after dosing rather than on day 1. Meanwhile, the intestinal mucosa is the fastest-renewing adult epithelium, replenished from Lgr5+ crypt stem cells (Barker et al., Nature 2007) on a ~3.5-day (τ ≈ 84 h) transit clock.',
        'This kinetic asymmetry unlocks two powerful clinical-pharmacology levers when an unselective continuous daily pill crashes marrow or gut reserves. First, pulsed or intermittent dosing schedules exploit differential recovery: twice-weekly oral selinexor in STORM (Chari et al., N Engl J Med 2019; NCT02336815) and once-weekly selinexor in BOSTON (Grosicki et al., Lancet 2020) retained XPO1 nuclear-export blockade while curbing severe cytopenias and fatigue, and intermittent dosing of the oral TEAD palmitoylation inhibitor VT3989 (Yap et al., Nat Med 2025; NCT04665206) mitigated reversible kidney albuminuria (UACR elevation) while achieving a 32% ORR and 10-month median PFS in optimized mesothelioma cohorts. Second, engineering high mutant-over-wild-type or isoform selectivity—exemplified by the allosteric mutant-selective PI3Kα inhibitor RLY-2608 sparing wild-type insulin signaling (Varkaris et al., Cancer Discov 2024; NCT05216432) and the FGFR3-selective inhibitor dabogratinib sparing FGFR1/2/4 (NCT05544552)—raises the toxicity ceiling dramatically, widening the therapeutic window so continuous daily dosing becomes both potent and tolerable.',
      ],
      interactiveId: 'pk-pd-window-sim',
      table: {
        caption: 'Four Clinical Pharmacology Archetypes for Opening the Therapeutic Window',
        headers: ['Archetype', 'PK / Schedule Profile', 'Window Mechanism', 'Clinical Benchmark & Trade-Off'],
        rows: [
          [
            'Continuous Pan-Inhibitor',
            'Oral QD, t1/2 ~12–30 h, 1×–3× selectivity',
            'Narrow corridor; Cmin for tumor overlaps WT normal-organ ceiling',
            'Orthosteric pan-PI3Kα (hyperglycemia) & pan-FGFR (hyperphosphatemia); frequent dose holds erode real-world AUC.',
          ],
          [
            'Pulsed / Intermittent Oral Pill',
            'Oral BIW, QW, or intermittent cycles; t1/2 ~8–24 h',
            'High Cmax hits tumor PD; scheduled washout lets marrow (Friberg) & GI crypts (τ ≈ 84 h) rebound',
            'Selinexor BIW (STORM, NCT02336815) / QW (BOSTON); VT3989 intermittent TEAD blockade managing reversible UACR (NCT04665206).',
          ],
          [
            'Mutant- or Isoform-Selective Pill',
            'Oral QD, t1/2 ~18–36 h, >15×–25× selectivity',
            'Raises WT Toxicity Ceiling far above Tumor IC80 for wide, uninterrupted coverage',
            'RLY-2608 (mutant-selective PI3Kα, NCT05216432) decoupling efficacy from hyperinsulinemia; dabogratinib (FGFR3-selective, NCT05544552).',
          ],
          [
            'Long-Half-Life Biologic (IgG mAb)',
            'IV/SC Q2W–Q3W, t1/2 ~14–21 days (FcRn recycling)',
            'Minimal peak-to-trough swing holds flat receptor occupancy over weeks',
            'Anti-PD-1 / HER2 antibodies; smooth PK eliminates trough escape, but slow washout complicates management of severe immune toxicity.',
          ],
        ],
      },
      callout: {
        tone: 'rescue',
        title: 'Engineering Rule: Match the Dosing Schedule to the Organ Recovery Clock',
        text: 'When medicinal chemistry cannot achieve >15× mutant-versus-wild-type selectivity, pharmacology becomes an exercise in time-domain separation. Short-half-life agents dosed intermittently (BIW or on/off cycles) allow healthy hematopoietic progenitors and Lgr5+ GI crypts to repopulate during trough windows while tumor cells lag behind in transcriptional or apoptotic recovery.',
      },
    },
    {
      id: 'darwinian-resistance',
      heading: 'Darwinian Clonal Selection: Why Single-Agent Targeted Pills Relapse',
      paragraphs: [
        'Even when a targeted small molecule achieves a clean therapeutic window and shrinks a metastatic tumor by 70% on its first CT scan, single-agent therapy rarely cures solid tumors. The root cause is basic evolutionary arithmetic. A single 1 cm³ tumor nodule already contains roughly 10^9 malignant cells, and patients with stage IV metastatic disease routinely harbor 10^10 to 10^12 cancer cells. Because somatic point mutations arise at roughly 10^-9 to 10^-8 per base pair per cell division—and chromosomal instability generates copy-number gains even faster—nearly every viable single-step resistance mutation is already present in a rare subclone (0.01% to 0.1% of cells) before the patient takes the first dose. Diaz and colleagues (Nature 2012) confirmed this mathematically and clinically in colorectal cancer, detecting pre-existing KRAS-mutant subclones emerging in circulating tumor DNA months after initiating anti-EGFR therapy.',
        'Targeted therapy does not "teach" a cancer cell how to resist; it acts as an intense Darwinian sieve that eradicates the 99.7% drug-sensitive truncal population and clears ecological space for pre-existing resistant clones to expand. Across decades of clinical oncology, acquired resistance to molecular therapies converges onto three recurring biological architectures:',
        'First, on-target steric or allosteric mutations deform the drug binding pocket while preserving native enzymatic activity. Classic gatekeeper mutations such as EGFR T790M (blocking first-generation gefitinib/erlotinib) were followed by covalent-site escape mutations such as EGFR C797S after third-generation osimertinib (Thress et al., Nat Med 2015), and solvent-front substitutions such as ALK G1202R resisting first- and second-generation ALK inhibitors (Gainor et al., Cancer Discov 2016). Designing macrocyclic, high-potency, CNS-penetrant next-generation inhibitors can seal off most single-step on-target escape: in the 5-year CROWN update (Solomon et al., J Clin Oncol 2024; NCT03052608), lorlatinib delivered a 60% 5-year progression-free survival rate versus 8% for crizotinib (HR 0.19) with no newly emergent ALK resistance mutations detected in end-of-treatment ctDNA.',
        'Second, bypass-track signaling reactivates downstream survival pathways (MAPK, PI3K/AKT, or YAP/TEAD) through an alternate receptor or parallel oncogene even while the primary drug target remains fully blocked. Engelman et al. (Science 2007) demonstrated that focal MET amplification reactivates ERBB3–PI3K signaling to render EGFR-mutant lung tumors completely independent of EGFR kinase activity—a blueprint later repeated by HER3 upregulation, KRAS/NRAS secondary mutations, and YAP/TEAD or beta-catenin escape following RAS blockade.',
        'Third, lineage plasticity allows malignant cells to shed their original cellular identity—and therefore their dependence on the targeted driver or surface antigen—without even needing a new kinase-domain mutation. Examples include EGFR-mutant lung adenocarcinoma transdifferentiating into neuroendocrine small-cell lung cancer (SCLC), and SCLC shifting dynamically across ASCL1, NEUROD1, POU2F3, and YAP1/inflamed transcriptional states driven by MYC and chromatin remodeling (Ireland et al., Cancer Cell 2020; Gay et al., Cancer Cell 2021), which can extinguish neuroendocrine surface targets such as DLL3.',
      ],
      interactiveId: 'resistance-evolution-sim',
    },
    {
      id: 'combinations-and-adaptive',
      heading: 'Combination Economics, Palmer–Sorger Independent Action & Adaptive Evolution',
      paragraphs: [
        'Because single-agent therapy selects for pre-existing resistant clones, combining two drugs upfront is oncology’s oldest strategic ambition. If a single-mutant clone exists at frequency 10^-3, the probability that any single tumor cell simultaneously harbors two independent resistance lesions against two mechanistically orthogonal drugs falls toward 10^-6—suppressing clonal outgrowth when both agents maintain active exposure inside the same tumor.',
        'Yet a landmark quantitative analysis by Palmer and Sorger (Cell 2017) exposed a sobering clinical reality: across FDA-approved drug combinations and large patient-derived xenograft (PDX) screens, most real-world combination benefit does NOT arise from biochemical synergy inside individual cells. Instead, it arises from Independent Drug Action (IDA) driven by patient-to-patient heterogeneity. Because one patient’s tumor responds best to Drug A and another’s responds best to Drug B, giving both drugs together gives every patient two independent chances to receive an active agent—raising population response rate and PFS without any synergistic killing inside a single tumor.',
        'Distinguishing true within-patient orthogonal suppression from population-level IDA matters enormously because combination therapy is never toxicologically free. When Drug A and Drug B share overlapping dose-limiting toxicities—such as neutropenia, diarrhea, rash, or hepatotoxicity—clinicians are forced to reduce doses or interrupt cycles, dropping one or both drugs below their efficacy floor (Cmin). As a result, stacked toxicity can turn an attractive preclinical synergy hypothesis into a failed Phase 3 trial. Durable upfront combinations require both orthogonal resistance suppression and non-overlapping normal-organ toxicity ceilings.',
        'An orthogonal evolutionary alternative—Adaptive Therapy—challenges the dogma of continuous maximum-dose eradication altogether. Using Lotka–Volterra evolutionary game-theory models, Zhang et al. (Nat Commun 2017; NCT02415621) showed that continuous maximal abiraterone therapy in metastatic castration-resistant prostate cancer rapidly eliminates drug-sensitive cells that otherwise compete with and restrain slower-growing drug-resistant cells. By cycling therapy on and off according to individual PSA trajectories, adaptive therapy kept sensitive competitors alive to suppress resistant clones, extending median time to progression to at least 27 months (compared with ~16.5 months on continuous standard dosing) while reducing cumulative drug exposure to 47%.',
        'Closing the feedback loop in real time increasingly relies on circulating tumor DNA (ctDNA). In the TRACERx lung cancer cohort (Abbosh et al., Nature 2017), phylogenetic ctDNA profiling tracked subclonal relapse and identified emerging resistance months before lesions grew large enough to trigger RECIST progression on CT scans. Prospectively, the randomized Phase 2 DYNAMIC trial in Stage II colon cancer (Tie et al., N Engl J Med 2022) proved that ctDNA-guided minimal residual disease (MRD) decisions cut adjuvant chemotherapy use nearly in half (15% vs 28%) while maintaining noninferior 2-year recurrence-free survival (93.5% vs 92.4%).',
      ],
      table: {
        caption: 'Comparing Evolutionary Strategies Against Acquired Resistance',
        headers: ['Clinical Strategy', 'Effect on Pre-Existing Resistant Clones', 'Toxicity & Dosing Trade-Off', 'Clinical Evidence & Best Use Case'],
        rows: [
          [
            'Single-Agent Targeted Monotherapy',
            'Rapidly clears sensitive trunk; selects single-mutant escape clone (relapse ~8–14 mo unless next-gen potently blocks mutants)',
            'Lowest toxicity burden; easiest to sustain full daily Cmin coverage',
            'Standard baseline for single-driver tumors; exceptional durability only when drug blocks major escape mutants (e.g., lorlatinib in CROWN, HR 0.19).',
          ],
          [
            'Sequential Monotherapy (Drug A → Relapse → Drug B)',
            'Rescues first escape wave (e.g., T790M) but allows tumor burden to re-expand and acquire compound/bypass mutations (C797S, MET)',
            'Avoids stacked toxicity; spares healthy organs from simultaneous multi-drug exposure',
            'Classic EGFR/ALK playbook; loses patients to clinical deterioration or CNS relapse between lines of therapy.',
          ],
          [
            'Upfront Orthogonal Combination (Drug A + Drug B)',
            'Suppresses single-mutant clones simultaneously before expansion; also lifts population ORR via Palmer–Sorger IDA',
            'Overlapping marrow/GI/skin toxicity can force dose cuts below Cmin if ceilings collide',
            'Wins when mechanisms AND toxicities are orthogonal (e.g., EGFR TKI + MET/bispecific or targeted + IO backbones).',
          ],
          [
            'Adaptive / ctDNA-Guided Switching',
            'Intercepts rising mutant clones at molecular relapse (months before CT) or maintains sensitive competitors to suppress resistant clones',
            'Reduces cumulative drug exposure (47% in Zhang et al.; 15% vs 28% chemo in DYNAMIC)',
            'Pilot mCRPC adaptive therapy (NCT02415621, mTTP >=27 mo); Stage II CRC MRD de-escalation (DYNAMIC, PMID:35657320).',
          ],
        ],
      },
      callout: {
        tone: 'warn',
        title: 'The Palmer–Sorger Bar for Combination Trials',
        text: 'Before taking a two-drug combination into a multi-hundred-million-dollar Phase 3 trial, clinical pharmacologists benchmark expected PFS against the Independent Drug Action null model. If a combination cannot outperform independent action—or if overlapping toxicity forces dose reductions that cancel out added efficacy—patients pay a severe adverse-event tax for minimal biological gain.',
      },
    },
    {
      id: 'clinical-trial-architecture',
      heading: 'Clinical Trial Architecture, FDA Project Optimus & Reading Survival Curves',
      paragraphs: [
        'Translating a validated mechanism into an approved medicine requires passing through a rigorously staged clinical gauntlet designed to answer four escalating questions: Is it safe and bioavailable? What is the optimal biological dose? Does it meaningfully shrink tumors? And does it extend or improve human life compared with the current standard of care?',
        'For fifty years, Phase 1 oncology dose escalation borrowed the logic of cytotoxic chemotherapy: assume "more drug is always better," escalate cohorts using rigid 3+3 rules until 2 of 6 patients experience severe Dose-Limiting Toxicities (DLTs) within Cycle 1, and declare the step below as the Maximum Tolerated Dose (MTD). That paradigm broke down in the era of targeted kinase inhibitors, molecular glues, antibody-drug conjugates, and immunotherapies—agents whose target occupancy and efficacy frequently plateau well below MTD, while chronic low-grade Grade 2 diarrhea, rash, or fatigue cause patients to quit therapy months early.',
        'In response, the FDA Oncology Center of Excellence launched Project Optimus (Shah et al., N Engl J Med 2021; Fourie Zirkelbach et al., J Clin Oncol 2022), fundamentally rewriting Phase 1–2 drug development. Sponsors are now expected to replace legacy 3+3 escalation with flexible model-assisted designs such as the Bayesian Optimal Interval (BOIN) design (Yuan et al., Clin Cancer Res 2016) paired with randomized multi-dose backfilling (Zhao et al., Clin Cancer Res 2024) to compare at least two biologically active doses across PK exposure, pharmacodynamic target modulation, chronic tolerability, and early efficacy—selecting an Optimal Biological Dose (OBD) rather than blindly chasing MTD.',
        'Moving from Phase 2 signal finding to Phase 3 pivotal confirmation requires fluent literacy in survival endpoints. Objective Response Rate (ORR, defined by RECIST v1.1 as >=30% reduction in target lesion diameters) and Duration of Response (DoR) can support FDA Accelerated Approval in single-arm trials for high-unmet-need diseases, but single-arm ORR is vulnerable to patient-selection bias and non-durable shrinkages. Confirmatory randomized Phase 3 trials therefore evaluate Progression-Free Survival (PFS) and the gold standard, Overall Survival (OS), quantified via Kaplan–Meier curves and the Hazard Ratio (HR).',
        'An HR of 0.50 means the experimental regimen cuts the instantaneous rate of progression or death in half at any given time point—roughly doubling median survival under proportional hazards, as achieved by the pan-RAS(ON) molecular glue daraxonrasib in Phase 3 RASolute 302 (NCT06625320) in previously treated metastatic pancreatic ductal adenocarcinoma. By contrast, checkpoint immunotherapies frequently exhibit non-proportional hazards: early curves overlap during T-cell priming before separating into a durable long-term plateau ("the tail of the curve"). In the 10-year final analysis of CheckMate 067 (Wolchok et al., N Engl J Med 2025; NCT01844505), median overall survival reached 71.9 months with nivolumab plus ipilimumab versus 19.9 months with ipilimumab (HR 0.53), with 37% of patients alive at 10 years and median melanoma-specific survival exceeding 120 months.',
      ],
      interactiveId: 'trial-architecture-guide',
      callout: {
        tone: 'wt',
        title: 'Why Trial Design Can Decide Outcomes Between Nearly Identical Molecules',
        text: 'A superior molecule can still fail Phase 3 if enrolled without biomarker stratification, dosed above its chronic tolerability ceiling, or evaluated on an immature surrogate endpoint with unstratified arm imbalance. Disciplined Project Optimus dose selection, prospective biomarker enrichment, and clear statistical powering are as essential to clinical success as atomic-level pocket design.',
      },
    },
  ],
  references: [
    {
      citation: 'Smith DA, Di L, Kerns EH. The effect of plasma protein binding on in vivo efficacy: misconceptions in drug discovery. Nat Rev Drug Discov. 2010;9(12):929–939.',
      id: 'PMID:21119731',
    },
    {
      citation: 'Friberg LE, Henningsson A, Maas H, Nguyen L, Karlsson MO. Model of chemotherapy-induced myelosuppression with parameter consistency across drugs. J Clin Oncol. 2002;20(24):4713–4721.',
      id: 'PMID:12488418',
    },
    {
      citation: 'Barker N, van Es JH, Kuipers J, et al. Identification of stem cells in small intestine and colon by marker gene Lgr5. Nature. 2007;449(7165):1003–1007.',
      id: 'PMID:17934449',
    },
    {
      citation: 'Chari A, Vogl DT, Gavriatopoulou M, et al. Oral Selinexor-Dexamethasone for Triple-Class Refractory Multiple Myeloma (STORM). N Engl J Med. 2019;381(8):727–738.',
      id: 'PMID:31433920',
    },
    {
      citation: 'Grosicki S, Simonova M, Spicka I, et al. Once-per-week selinexor, bortezomib, and dexamethasone versus twice-per-week bortezomib and dexamethasone in patients with multiple myeloma (BOSTON): a randomised, open-label, phase 3 trial. Lancet. 2020;396(10262):1563–1573.',
      id: 'PMID:33189178',
    },
    {
      citation: 'Yap TA, Kwiatkowski DJ, Desai J, et al. YAP/TEAD inhibitor VT3989 in solid tumors: a phase 1/2 trial. Nat Med. 2025;31(12):4281–4290.',
      id: 'PMID:41111090',
    },
    {
      citation: 'Varkaris A, Pendergrass HA, Sacher AG, et al. Discovery and Clinical Proof-of-Concept of RLY-2608, a First-in-Class Mutant-Selective Allosteric PI3Kα Inhibitor That Decouples Antitumor Activity from Hyperinsulinemia. Cancer Discov. 2024;14(2):240–257.',
      id: 'PMID:37916956',
    },
    {
      citation: 'Diaz LA Jr, Williams RT, Wu J, et al. The molecular evolution of acquired resistance to targeted EGFR blockade in colorectal cancers. Nature. 2012;486(7404):537–540.',
      id: 'PMID:22722843',
    },
    {
      citation: 'Thress KS, Paweletz CP, Felip E, et al. Acquired EGFR C797S mutation mediates resistance to AZD9291 in non-small cell lung cancer harboring EGFR T790M. Nat Med. 2015;21(6):560–562.',
      id: 'PMID:25939061',
    },
    {
      citation: 'Gainor JF, Dardaei L, Yoda S, et al. Molecular Mechanisms of Resistance to First- and Second-Generation ALK Inhibitors in ALK-Rearranged Lung Cancer. Cancer Discov. 2016;6(10):1118–1133.',
      id: 'PMID:27432227',
    },
    {
      citation: 'Engelman JA, Zejnullahu K, Mitsudomi T, et al. MET amplification leads to gefitinib resistance in lung cancer by activating ERBB3 signaling. Science. 2007;316(5827):1039–1043.',
      id: 'PMID:17463250',
    },
    {
      citation: 'Ireland AS, Micinski AM, Kastner DW, et al. MYC Drives Temporal Evolution of Small Cell Lung Cancer Subtypes by Reprogramming Neuroendocrine Fate. Cancer Cell. 2020;38(1):60–78.',
      id: 'PMID:32473656',
    },
    {
      citation: 'Gay CM, Stewart CA, Park EM, et al. Patterns of transcription factor programs and immune pathway activation define four major subtypes of SCLC with distinct therapeutic vulnerabilities. Cancer Cell. 2021;39(3):346–360.',
      id: 'PMID:33482121',
    },
    {
      citation: 'Palmer AC, Sorger PK. Combination Cancer Therapy Can Confer Benefit via Patient-to-Patient Variability without Drug Additivity or Synergy. Cell. 2017;171(7):1678–1691.',
      id: 'PMID:29245013',
    },
    {
      citation: 'Zhang J, Cunningham JJ, Brown JS, Gatenby RA. Integrating evolutionary dynamics into treatment of metastatic castrate-resistant prostate cancer. Nat Commun. 2017;8(1):1816.',
      id: 'PMID:29180633',
    },
    {
      citation: 'Abbosh C, Birkbak NJ, Wilson GA, et al. Phylogenetic ctDNA analysis depicts early-stage lung cancer evolution (TRACERx). Nature. 2017;545(7655):446–451.',
      id: 'PMID:28445469',
    },
    {
      citation: 'Tie J, Cohen JD, Lahouel K, et al. Circulating Tumor DNA Analysis Guiding Adjuvant Therapy in Stage II Colon Cancer (DYNAMIC). N Engl J Med. 2022;386(24):2261–2272.',
      id: 'PMID:35657320',
    },
    {
      citation: 'Shah M, Rahman A, Theoret MR, Pazdur R. The Drug-Dosing Conundrum in Oncology - When Less Is More (FDA Project Optimus). N Engl J Med. 2021;385(16):1445–1447.',
      id: 'PMID:34623789',
    },
    {
      citation: 'Fourie Zirkelbach J, Shah M, Vallejo J, et al. Improving Dose-Optimization Processes Used in Oncology Drug Development to Minimize Toxicity and Maximize Benefit to Patients. J Clin Oncol. 2022;40(30):3489–3500.',
      id: 'PMID:36095296',
    },
    {
      citation: 'Yuan Y, Hess KR, Hilsenbeck SG, Gilbert MR. Bayesian Optimal Interval Design: A Simple and Well-Performing Design for Phase I Oncology Trials. Clin Cancer Res. 2016;22(17):4291–4301.',
      id: 'PMID:27407096',
    },
    {
      citation: 'Zhao Y, Yuan Y, Korn EL, Freidlin B. Backfilling Patients in Phase I Dose-Escalation Trials Using Bayesian Optimal Interval Design (BOIN). Clin Cancer Res. 2024;30(4):673–679.',
      id: 'PMID:38048044',
    },
    {
      citation: 'Solomon BJ, Liu G, Felip E, et al. Lorlatinib Versus Crizotinib in Patients With Advanced ALK-Positive Non-Small Cell Lung Cancer: 5-Year Outcomes From the Phase III CROWN Study. J Clin Oncol. 2024;42(29):3400–3409.',
      id: 'PMID:38819031',
    },
    {
      citation: 'Wolchok JD, Chiarion-Sileni V, Rutkowski P, et al. Final, 10-Year Outcomes with Nivolumab plus Ipilimumab in Advanced Melanoma (CheckMate 067). N Engl J Med. 2025;392(1):11–22.',
      id: 'PMID:39282897',
    },
    {
      citation: 'RASolute 302: Phase 3 Study of Daraxonrasib (RMC-6236) in Patients With Previously Treated Metastatic Pancreatic Ductal Adenocarcinoma.',
      id: 'NCT06625320',
    },
    {
      citation: 'SURF301: Safety and Preliminary Anti-Tumor Activity of Dabogratinib (TYRA-300) in Advanced Urothelial Carcinoma and Other Solid Tumors With FGFR3 Gene Alterations.',
      id: 'NCT05544552',
    },
  ],
};
