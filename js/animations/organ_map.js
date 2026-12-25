// Interactive Human Body Organ Prevalence Map
// Maps all 18 canonical SCHEMA.md organId values onto a refined anatomical SVG paired with ranked bars.

const ORGAN_COORDS = {
  brain:            { x: 110, y: 34,  r: 13, label: 'Brain / CNS' },
  head_neck:        { x: 110, y: 66,  r: 9,  label: 'Head & Neck' },
  thyroid:          { x: 110, y: 84,  r: 7,  label: 'Thyroid' },
  esophagus:        { x: 110, y: 108, r: 6,  label: 'Esophagus' },
  lung:             { x: 84,  y: 124, r: 14, label: 'Lung', mirrorX: 136 },
  breast:           { x: 140, y: 146, r: 10, label: 'Breast' },
  liver:            { x: 88,  y: 168, r: 12, label: 'Liver' },
  stomach:          { x: 128, y: 174, r: 10, label: 'Stomach' },
  pancreas:         { x: 112, y: 192, r: 9,  label: 'Pancreas' },
  kidney:           { x: 82,  y: 204, r: 8,  label: 'Kidney', mirrorX: 138 },
  colon:            { x: 110, y: 224, r: 13, label: 'Colon / Rectum' },
  ovary:            { x: 88,  y: 254, r: 7,  label: 'Ovary', mirrorX: 132 },
  uterus:           { x: 110, y: 256, r: 8,  label: 'Uterus / Endometrium' },
  bladder:          { x: 110, y: 274, r: 8,  label: 'Bladder / Urothelial' },
  prostate:         { x: 110, y: 289, r: 7,  label: 'Prostate' },
  skin:             { x: 46,  y: 158, r: 9,  label: 'Skin (Melanoma)' },
  blood_marrow:     { x: 174, y: 158, r: 9,  label: 'Blood / Bone Marrow' },
  bone_soft_tissue: { x: 82,  y: 344, r: 10, label: 'Bone & Soft Tissue' },
};

function prevalenceColor(pct) {
  if (pct >= 65) return '#991B1B';
  if (pct >= 35) return '#B91C1C';
  if (pct >= 15) return '#D97706';
  return '#B45309';
}

function formatInline(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

function stripInline(str) {
  return String(str ?? '')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1');
}

export function mountOrganMap(container, driver) {
  const cancers = [...(driver?.cancers ?? [])].sort(
    (a, b) => (b?.prevalencePct ?? 0) - (a?.prevalencePct ?? 0)
  );

  // Group highest prevalence per organId for hotspot coloring
  const organMap = new Map();
  for (const c of cancers) {
    if (!c?.organId) continue;
    const prev = organMap.get(c.organId);
    if (!prev || (c.prevalencePct ?? 0) > (prev.prevalencePct ?? 0)) {
      organMap.set(c.organId, c);
    }
  }

  let selectedOrgan = cancers[0]?.organId ?? null;

  const hotspotMarkup = Object.entries(ORGAN_COORDS)
    .map(([organId, pt]) => {
      const hit = organMap.get(organId);
      const pct = hit?.prevalencePct ?? 0;
      const isHit = Boolean(hit);
      const fill = isHit ? prevalenceColor(pct) : '#E4E4E7';
      const stroke = isHit ? '#FFFFFF' : '#D4D4D8';
      const opacity = isHit ? Math.min(1, 0.45 + pct / 120) : 0.65;
      const radius = isHit ? pt.r + Math.min(4, pct / 28) : Math.max(4, pt.r * 0.52);

      const circles = [];
      if (isHit) {
        // Generous invisible touch target halo for comfortable mobile tapping
        circles.push(
          `<circle cx="${pt.x}" cy="${pt.y}" r="${Math.max(radius + 6, 16).toFixed(1)}" fill="transparent" stroke="none" />`
        );
      }
      circles.push(
        `<circle class="organ-dot" cx="${pt.x}" cy="${pt.y}" r="${radius.toFixed(1)}" fill="${fill}" fill-opacity="${opacity.toFixed(2)}" stroke="${stroke}" stroke-width="${isHit ? 1.8 : 1}" />`
      );
      if (pt.mirrorX) {
        if (isHit) {
          circles.push(
            `<circle cx="${pt.mirrorX}" cy="${pt.y}" r="${Math.max(radius + 6, 16).toFixed(1)}" fill="transparent" stroke="none" />`
          );
        }
        circles.push(
          `<circle class="organ-dot" cx="${pt.mirrorX}" cy="${pt.y}" r="${radius.toFixed(1)}" fill="${fill}" fill-opacity="${opacity.toFixed(2)}" stroke="${stroke}" stroke-width="${isHit ? 1.8 : 1}" />`
        );
      }
      if (isHit && pct >= 10) {
        circles.push(
          `<text x="${pt.x}" y="${pt.y + 3}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#FFFFFF" pointer-events="none">${Math.round(pct)}%</text>`
        );
      }
      return `<g class="organ-hotspot ${isHit ? 'hit' : 'inactive'}" data-organ-id="${organId}" style="cursor:${isHit ? 'pointer' : 'default'};">
        <title>${pt.label}${hit ? `: ${stripInline(hit.cancerName)} (${hit.prevalencePct}%)` : ' (Low/uncommon)'}</title>
        ${circles.join('')}
      </g>`;
    })
    .join('');

  const barsMarkup = cancers
    .map(
      (c, idx) => `
      <div class="organ-bar-item ${c.organId === selectedOrgan && idx === 0 ? 'active' : ''}" data-organ-bar="${c.organId}" style="touch-action:manipulation;">
        <div class="organ-bar-top">
          <span class="organ-bar-name">${formatInline(c.cancerName)}</span>
          <span class="organ-bar-pct">~${c.prevalencePct}%</span>
        </div>
        <div class="organ-bar-track">
          <div class="organ-bar-fill" style="width:${Math.min(100, Math.max(3, c.prevalencePct))}%;background:${prevalenceColor(c.prevalencePct)};"></div>
        </div>
        <div class="organ-bar-note">${formatInline(c.note ?? '')}</div>
      </div>
    `
    )
    .join('');

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">ANATOMICAL PREVALENCE ATLAS</div>
          <div class="figure-title">Where ${driver?.symbol ?? ''} Mutations Drive Human Cancer</div>
        </div>
        <span class="badge badge-mut" data-organ-hint>Tap or hover organ / bar</span>
      </div>
      <div class="figure-body">
        <div class="organ-layout">
          <div class="organ-svg-box">
            <svg data-organ-svg viewBox="0 0 220 400" width="220" height="400" style="max-width:100%;height:auto;" role="img" aria-label="Anatomical mutation prevalence map for ${driver?.symbol ?? ''}">
              <!-- Refined minimalist anatomical silhouette -->
              <g fill="#F4F2EC" stroke="#CFCBC2" stroke-width="1.5" stroke-linejoin="round">
                <!-- Head & Neck -->
                <ellipse cx="110" cy="40" rx="22" ry="27" />
                <path d="M99 65 L99 86 L121 86 L121 65" />
                <!-- Torso & Arms -->
                <path d="M99 86 C76 88 54 98 46 122 L34 214 C32 222 42 225 46 216 L58 144 L66 144 L64 252 C64 274 74 288 84 294 L80 384 C80 392 94 392 96 384 L106 302 L114 302 L124 384 C126 392 140 392 140 384 L136 294 C146 288 156 274 156 252 L154 144 L162 144 L174 216 C178 225 188 222 186 214 L174 122 C166 98 144 88 121 86 Z" />
              </g>
              <!-- Subtle peripheral tags for systemic compartments -->
              <text x="46" y="142" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#71717A">SKIN</text>
              <text x="174" y="142" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#71717A">MARROW</text>
              <text x="82" y="366" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#71717A">BONE/ST</text>
              ${hotspotMarkup}
            </svg>
            <div class="mono" style="font-size:0.72rem;color:var(--ink-muted);margin-top:6px;text-align:center;" data-organ-readout>
              ${cancers[0] ? `${stripInline(cancers[0].cancerName)}: ~${cancers[0].prevalencePct}%` : 'No organ data'}
            </div>
          </div>

          <div class="organ-bars">
            ${barsMarkup || '<p class="mono" style="color:var(--ink-muted);">Prevalence breakdown unavailable.</p>'}
          </div>
        </div>
      </div>
      <div class="figure-caption">
        <strong>Reading the map:</strong> Hotspot area and crimson saturation scale with approximate somatic alteration prevalence across major tumor lineages. Systemic compartments (skin, bone marrow, bone/soft tissue) are anchored along the flanks.
      </div>
    </div>
  `;

  const readout = container.querySelector('[data-organ-readout]');
  const svgEl = container.querySelector('[data-organ-svg]');

  function resize() {
    if (!svgEl) return;
    const isPinned = Boolean(container.closest('.is-mobile-pinned'));
    const w = container.getBoundingClientRect().width || window.innerWidth;
    if (isPinned) {
      svgEl.style.maxHeight = '175px';
      svgEl.style.width = 'auto';
    } else if (w < 480) {
      svgEl.style.maxHeight = '255px';
      svgEl.style.width = 'auto';
    } else {
      svgEl.style.maxHeight = '';
      svgEl.style.width = '';
    }
  }
  resize();
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  if (ro) ro.observe(container);

  function highlightOrgan(organId) {
    selectedOrgan = organId;
    const hit = organMap.get(organId);
    container.querySelectorAll('[data-organ-bar]').forEach((el) => {
      el.classList.toggle('active', el.dataset.organBar === organId);
    });
    container.querySelectorAll('.organ-hotspot').forEach((g) => {
      const isMatch = g.dataset.organId === organId;
      g.querySelectorAll('circle.organ-dot').forEach((c) => {
        c.setAttribute('stroke', isMatch ? '#18181B' : (organMap.has(g.dataset.organId) ? '#FFFFFF' : '#D4D4D8'));
        c.setAttribute('stroke-width', isMatch ? '2.8' : (organMap.has(g.dataset.organId) ? '1.8' : '1'));
      });
    });
    if (readout && hit) {
      readout.textContent = `${stripInline(hit.cancerName)}: ~${hit.prevalencePct}%`;
    }
  }

  container.querySelectorAll('.organ-hotspot.hit').forEach((g) => {
    const fn = () => highlightOrgan(g.dataset.organId);
    g.addEventListener('mouseenter', fn);
    g.addEventListener('click', fn);
  });

  container.querySelectorAll('[data-organ-bar]').forEach((bar) => {
    const fn = () => highlightOrgan(bar.dataset.organBar);
    bar.addEventListener('mouseenter', fn);
    bar.addEventListener('click', fn);
  });

  if (selectedOrgan) highlightOrgan(selectedOrgan);

  return {
    resize,
    destroy() {
      ro?.disconnect();
    },
  };
}
