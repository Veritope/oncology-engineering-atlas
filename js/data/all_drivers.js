// Aggregates the three disjoint driver batches (1-8, 9-17, 18-25) sorted by rank.
// Uses resilient dynamic imports so the UI renders cleanly even if a batch is still loading.

async function safeImport(path, exportName) {
  try {
    const mod = await import(path);
    const list = mod?.[exportName];
    return Array.isArray(list) ? list : [];
  } catch (_err) {
    return [];
  }
}

const [batch1, batch2, batch3] = await Promise.all([
  safeImport('./drivers_1_to_8.js', 'DRIVERS_1_TO_8'),
  safeImport('./drivers_9_to_17.js', 'DRIVERS_9_TO_17'),
  safeImport('./drivers_18_to_25.js', 'DRIVERS_18_TO_25'),
]);

export const BATCH_STATUS = {
  batch1Count: batch1.length,
  batch2Count: batch2.length,
  batch3Count: batch3.length,
};

export const ALL_DRIVERS = [...batch1, ...batch2, ...batch3].sort(
  (a, b) => (a?.rank ?? 999) - (b?.rank ?? 999)
);

export const DRIVERS_BY_ID = Object.fromEntries(
  ALL_DRIVERS.filter((d) => d && d.id).map((d) => [d.id, d])
);

export function getDriverById(id) {
  return DRIVERS_BY_ID[id] ?? null;
}

export const CANONICAL_DRIVER_STUBS = [
  { rank: 1, id: 'tp53', symbol: 'TP53', proteinName: 'p53 Tumor Suppressor', roleType: 'brake' },
  { rank: 2, id: 'kras', symbol: 'KRAS', proteinName: 'KRAS / NRAS GTPase', roleType: 'gas_pedal' },
  { rank: 3, id: 'apc', symbol: 'APC', proteinName: 'Adenomatous Polyposis Coli', roleType: 'brake' },
  { rank: 4, id: 'ctnnb1', symbol: 'CTNNB1', proteinName: 'β-Catenin', roleType: 'gas_pedal' },
  { rank: 5, id: 'pik3ca', symbol: 'PIK3CA', proteinName: 'PI3Kα Catalytic Subunit', roleType: 'gas_pedal' },
  { rank: 6, id: 'egfr', symbol: 'EGFR', proteinName: 'Epidermal Growth Factor Receptor', roleType: 'gas_pedal' },
  { rank: 7, id: 'myc', symbol: 'MYC', proteinName: 'c-MYC Transcription Factor', roleType: 'gas_pedal' },
  { rank: 8, id: 'braf', symbol: 'BRAF', proteinName: 'B-Raf Serine/Threonine Kinase', roleType: 'gas_pedal' },
  { rank: 9, id: 'rb1', symbol: 'RB1', proteinName: 'Retinoblastoma Protein', roleType: 'brake' },
  { rank: 10, id: 'pten', symbol: 'PTEN', proteinName: 'Phosphatase and Tensin Homolog', roleType: 'brake' },
  { rank: 11, id: 'brca1_2', symbol: 'BRCA1/2', proteinName: 'Homologous Recombination Repair', roleType: 'brake' },
  { rank: 12, id: 'fgfr3', symbol: 'FGFR3', proteinName: 'Fibroblast Growth Factor Receptor 3', roleType: 'gas_pedal' },
  { rank: 13, id: 'erbb2', symbol: 'ERBB2', proteinName: 'HER2 Receptor Tyrosine Kinase', roleType: 'gas_pedal' },
  { rank: 14, id: 'alk_ros1_ret', symbol: 'ALK/ROS1/RET', proteinName: 'Receptor Tyrosine Kinase Fusions', roleType: 'gas_pedal' },
  { rank: 15, id: 'smad4', symbol: 'SMAD4', proteinName: 'TGF-β Transcriptional Mediator', roleType: 'brake' },
  { rank: 16, id: 'cdkn2a_mtap', symbol: 'CDKN2A+MTAP', proteinName: '9p21 Co-Deletion & Synthetic Lethality', roleType: 'brake' },
  { rank: 17, id: 'stk11', symbol: 'STK11', proteinName: 'LKB1 Energy-Sensor Kinase', roleType: 'brake' },
  { rank: 18, id: 'keap1_nfe2l2', symbol: 'KEAP1/NFE2L2', proteinName: 'Oxidative Stress Switch (NRF2)', roleType: 'brake' },
  { rank: 19, id: 'esr1', symbol: 'ESR1', proteinName: 'Estrogen Receptor Alpha', roleType: 'gas_pedal' },
  { rank: 20, id: 'ar', symbol: 'AR', proteinName: 'Androgen Receptor', roleType: 'gas_pedal' },
  { rank: 21, id: 'bcr_abl', symbol: 'BCR-ABL', proteinName: 'Philadelphia Chromosome Fusion Kinase', roleType: 'gas_pedal' },
  { rank: 22, id: 'nf2_yap_tead', symbol: 'NF2/YAP/TEAD', proteinName: 'Hippo Pathway Brake & TEAD Switch', roleType: 'brake_to_gas' },
  { rank: 23, id: 'kit_pdgfra', symbol: 'KIT/PDGFRA', proteinName: 'Type III Receptor Tyrosine Kinases', roleType: 'gas_pedal' },
  { rank: 24, id: 'idh1_2', symbol: 'IDH1/2', proteinName: 'Isocitrate Dehydrogenase Neo-Enzyme', roleType: 'neo_enzyme' },
  { rank: 25, id: 'ntrk', symbol: 'NTRK', proteinName: 'TRK Neurotrophin Receptor Fusions', roleType: 'gas_pedal' },
];
