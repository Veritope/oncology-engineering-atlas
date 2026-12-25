// Interactive 3Dmol.js WebGL Protein Structure Viewer
// Loads bundled RCSB PDB files via relative paths (works seamlessly on GitHub Pages subpaths).

let threeDmolPromise = null;
let structuresCachePromise = null;

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (window.$3Dmol) return resolve(window.$3Dmol);
      existing.addEventListener('load', () => resolve(window.$3Dmol));
      existing.addEventListener('error', reject);
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => {
      if (window.$3Dmol) resolve(window.$3Dmol);
      else reject(new Error('3Dmol loaded without global $3Dmol'));
    };
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(script);
  });
}

export function ensure3Dmol() {
  if (window.$3Dmol) return Promise.resolve(window.$3Dmol);
  if (!threeDmolPromise) {
    threeDmolPromise = loadScript('https://cdnjs.cloudflare.com/ajax/libs/3Dmol/2.4.2/3Dmol-min.js')
      .catch(() => loadScript('https://3dmol.org/build/3Dmol-min.js'))
      .catch((err) => {
        threeDmolPromise = null;
        throw err;
      });
  }
  return threeDmolPromise;
}

export async function getStructuresRegistry() {
  if (!structuresCachePromise) {
    structuresCachePromise = import('./data/structures.js')
      .then((mod) => mod?.STRUCTURES ?? {})
      .catch(() => ({}));
  }
  return structuresCachePromise;
}

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch (_e) {
    return false;
  }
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

export function mountStructureViewer(container, driver) {
  let destroyed = false;
  let viewer = null;
  let spinning = false;
  let displayMode = 'cartoon_pocket'; // 'cartoon_pocket' | 'surface' | 'sticks'
  let highlightMutations = true;
  let highlightDrug = true;
  let currentPdbText = null;
  let currentMeta = null;
  let pendingCreate = false;
  let needsZoomOnResize = false;
  let pending3Dmol = null;

  const sc = driver?.structuralChallenge ?? {};
  const keys = [];
  if (sc.defaultStructureKey) keys.push(sc.defaultStructureKey);
  if (Array.isArray(sc.additionalStructureKeys)) {
    for (const k of sc.additionalStructureKeys) {
      if (k && !keys.includes(k)) keys.push(k);
    }
  }
  let activeKey = keys[0] ?? null;

  container.innerHTML = `
    <div class="figure-plate">
      <div class="figure-head">
        <div>
          <div class="figure-label">INTERACTIVE 3D STRUCTURE · RCSB PDB</div>
          <div class="figure-title" data-v3d="title">3D Structural Challenge — ${driver?.symbol ?? ''}</div>
        </div>
        <div class="segmented" data-v3d="switcher" style="${keys.length > 1 ? '' : 'display:none;'}"></div>
      </div>

      <div class="figure-controls ctrl-strip-scroll">
        <div class="segmented" role="group" aria-label="Molecular representation">
          <button type="button" class="ctrl-btn active" data-v3d-mode="cartoon_pocket">Cartoon + Pocket</button>
          <button type="button" class="ctrl-btn" data-v3d-mode="surface">Smooth Surface ("Why it's hard")</button>
          <button type="button" class="ctrl-btn" data-v3d-mode="sticks">Atomic Detail</button>
        </div>
        <button type="button" class="ctrl-btn active-mut" data-v3d-toggle="mut">Highlight Mutation(s)</button>
        <button type="button" class="ctrl-btn active-rx" data-v3d-toggle="drug">Highlight Bound Drug</button>
        <button type="button" class="ctrl-btn" data-v3d-action="spin">Spin</button>
        <button type="button" class="ctrl-btn" data-v3d-action="reset">Reset View</button>
      </div>

      <div class="figure-body">
        <div class="viewer3d-wrap" data-v3d="wrap">
          <div class="viewer3d-canvas" data-v3d="canvas"></div>
          <div class="viewer3d-badge" data-v3d="badge" hidden></div>
          <div class="viewer3d-legend" data-v3d="legend" hidden></div>
          <div
            class="viewer3d-touch-guard"
            data-v3d="touch-guard"
            hidden
            style="position:absolute;inset:0;z-index:7;touch-action:pan-y;background:linear-gradient(to top,rgba(24,24,27,0.12) 0%,transparent 36%);display:flex;align-items:flex-end;justify-content:center;padding:0 12px 12px;cursor:pointer;"
          >
            <button
              type="button"
              data-v3d="unlock-btn"
              style="appearance:none;border:1px solid rgba(255,255,255,0.22);background:rgba(24,24,27,0.86);color:#FFFFFF;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-radius:999px;padding:7px 14px;font-family:var(--font-sans,Inter,sans-serif);font-size:0.74rem;font-weight:600;letter-spacing:0.01em;box-shadow:0 4px 14px rgba(0,0,0,0.2);cursor:pointer;white-space:nowrap;touch-action:manipulation;"
            >👆 Tap to Rotate 3D · Pinch to Zoom</button>
          </div>
          <button
            type="button"
            data-v3d="lock-btn"
            hidden
            style="position:absolute;top:10px;right:10px;z-index:8;appearance:none;border:1px solid rgba(15,118,110,0.35);background:rgba(15,118,110,0.94);color:#FFFFFF;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);border-radius:999px;padding:5px 11px;font-family:var(--font-sans,Inter,sans-serif);font-size:0.72rem;font-weight:600;box-shadow:0 3px 10px rgba(0,0,0,0.16);cursor:pointer;white-space:nowrap;touch-action:manipulation;"
          >Done Rotating</button>
          <div class="viewer3d-status" data-v3d="status">
            <span class="mono">Loading verified PDB coordinates…</span>
          </div>
        </div>
        <div
          class="viewer3d-mobile-legend"
          data-v3d="mobile-legend"
          hidden
          style="display:none;flex-wrap:wrap;gap:4px 12px;margin-top:8px;padding:7px 10px;background:var(--paper,#FAF9F6);border:1px solid var(--hairline,#E4E4E7);border-radius:var(--radius-sm,6px);font-size:0.71rem;"
        ></div>
      </div>

      <div class="figure-caption" data-v3d="caption">
        <strong>Structural takeaway:</strong> ${formatInline(sc.pocketDetails ?? sc.shapeAnalogy ?? 'Drag to rotate, scroll to zoom, right-drag to pan.')}
      </div>
    </div>
  `;

  const titleEl = container.querySelector('[data-v3d="title"]');
  const switcherEl = container.querySelector('[data-v3d="switcher"]');
  const wrapEl = container.querySelector('[data-v3d="wrap"]');
  const canvasEl = container.querySelector('[data-v3d="canvas"]');
  const badgeEl = container.querySelector('[data-v3d="badge"]');
  const legendEl = container.querySelector('[data-v3d="legend"]');
  const mobileLegendEl = container.querySelector('[data-v3d="mobile-legend"]');
  const statusEl = container.querySelector('[data-v3d="status"]');
  const captionEl = container.querySelector('[data-v3d="caption"]');
  const touchGuardEl = container.querySelector('[data-v3d="touch-guard"]');
  const unlockBtn = container.querySelector('[data-v3d="unlock-btn"]');
  const lockBtn = container.querySelector('[data-v3d="lock-btn"]');

  let touchUnlocked = false;
  let hasLegendRows = false;
  let lastCompactLabels = null;

  function isTouchOrMobileViewport() {
    const coarse = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
    return window.innerWidth <= 960 || coarse;
  }

  function isCompactLabelMode() {
    const w = canvasEl?.getBoundingClientRect().width || window.innerWidth || 800;
    return w < 520 || window.innerWidth <= 640;
  }

  function format3dLabel(raw) {
    const text = String(raw ?? '').trim();
    if (!isCompactLabelMode()) return text;
    // Strip verbose parenthetical notes on narrow phones so labels never clip off the right edge
    const stripped = text.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
    const chosen = stripped.length >= 2 ? stripped : text;
    return chosen.length > 18 ? `${chosen.slice(0, 17).trim()}…` : chosen;
  }

  function applyMobileErgonomics() {
    if (destroyed || !wrapEl) return;
    const isPinned = Boolean(container.closest('.is-mobile-pinned'));
    const mobileMode = isTouchOrMobileViewport() || isPinned;
    const narrowInline = window.innerWidth <= 960 || (wrapEl.getBoundingClientRect().width || window.innerWidth) <= 560;
    const legendBelowMode = window.innerWidth <= 640 || mobileMode;

    // Compact responsive height on phones and inside pinned mobile mini-stage
    if (isPinned) {
      wrapEl.style.height = '220px';
    } else if (narrowInline) {
      wrapEl.style.height = '300px';
    } else {
      wrapEl.style.height = '';
    }

    // Touch-scroll guard: protect vertical page scrolling by default on mobile/touch
    if (touchGuardEl && lockBtn) {
      if (!mobileMode) {
        touchGuardEl.hidden = true;
        touchGuardEl.style.display = 'none';
        touchGuardEl.style.pointerEvents = 'none';
        lockBtn.hidden = true;
        canvasEl.style.touchAction = '';
      } else if (touchUnlocked) {
        touchGuardEl.hidden = true;
        touchGuardEl.style.display = 'none';
        touchGuardEl.style.pointerEvents = 'none';
        lockBtn.hidden = false;
        canvasEl.style.touchAction = 'none';
      } else {
        touchGuardEl.hidden = false;
        touchGuardEl.style.display = 'flex';
        touchGuardEl.style.pointerEvents = 'auto';
        lockBtn.hidden = true;
        canvasEl.style.touchAction = 'pan-y';
      }
    }

    // Prevent badge collisions with top-right Done Rotating chip
    if (badgeEl) {
      if (mobileMode) {
        badgeEl.style.left = '10px';
        badgeEl.style.right = 'auto';
        badgeEl.style.top = '10px';
        badgeEl.style.fontSize = '0.67rem';
        badgeEl.style.padding = '4px 8px';
      } else {
        badgeEl.style.left = '';
        badgeEl.style.right = '';
        badgeEl.style.top = '';
        badgeEl.style.fontSize = '';
        badgeEl.style.padding = '';
      }
    }

    // On mobile, place legend cleanly below viewer3d-wrap so 100% of the 3D crystal is unobstructed!
    if (legendEl) {
      if (isPinned || legendBelowMode) {
        legendEl.style.display = 'none';
      } else {
        legendEl.style.display = '';
        legendEl.style.left = '';
        legendEl.style.bottom = '';
        legendEl.style.maxWidth = '';
        legendEl.style.padding = '';
        legendEl.style.fontSize = '';
      }
    }
    if (mobileLegendEl) {
      const showBelow = !isPinned && legendBelowMode && hasLegendRows;
      mobileLegendEl.hidden = !showBelow;
      mobileLegendEl.style.display = showBelow ? 'flex' : 'none';
    }
  }

  function unlockTouch() {
    touchUnlocked = true;
    applyMobileErgonomics();
  }

  function lockTouch() {
    touchUnlocked = false;
    applyMobileErgonomics();
  }

  touchGuardEl?.addEventListener('click', unlockTouch);
  unlockBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    unlockTouch();
  });
  lockBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    lockTouch();
  });

  applyMobileErgonomics();

  function setStatus(html, visible = true) {
    if (!statusEl) return;
    statusEl.innerHTML = html;
    statusEl.style.display = visible ? 'flex' : 'none';
  }

  function renderLegend(meta) {
    if (!legendEl || !meta) return;
    const rows = [];
    for (const ch of meta.chains ?? []) {
      rows.push(`<div class="legend-row"><span class="legend-swatch" style="background:${ch.color || '#1D4ED8'}"></span><span>Chain ${ch.id}: ${ch.label}</span></div>`);
    }
    if (meta.ligand) {
      rows.push(`<div class="legend-row"><span class="legend-swatch" style="background:${meta.ligand.color || '#0F766E'}"></span><span>Drug / Ligand: <strong>${meta.ligand.label}</strong> (${meta.ligand.resn})</span></div>`);
    }
    if (meta.cofactor) {
      rows.push(`<div class="legend-row"><span class="legend-swatch" style="background:${meta.cofactor.color || '#B45309'}"></span><span>Cofactor: ${meta.cofactor.label} (${meta.cofactor.resn})</span></div>`);
    }
    for (const mut of meta.mutationSites ?? []) {
      rows.push(`<div class="legend-row"><span class="legend-swatch" style="background:${mut.color || '#B91C1C'}"></span><span>Site ${mut.chain}:${mut.resi} — ${mut.label}</span></div>`);
    }
    const html = rows.join('');
    hasLegendRows = rows.length > 0;
    legendEl.innerHTML = html;
    legendEl.hidden = !hasLegendRows;
    if (mobileLegendEl) {
      mobileLegendEl.innerHTML = html;
    }
    applyMobileErgonomics();
  }

  function applyStyles() {
    if (!viewer || !currentMeta || destroyed) return;
    viewer.removeAllSurfaces();
    viewer.removeAllLabels();
    viewer.setStyle({}, {});

    const chains = currentMeta.chains ?? [];
    const primaryChain = chains[0]?.id;

    // 1. Base macromolecule styling per chain
    for (const ch of chains) {
      const sel = { chain: ch.id, hetflag: false };
      const col = ch.color || '#1D4ED8';
      if (displayMode === 'sticks') {
        viewer.setStyle(sel, {
          cartoon: { color: col, opacity: 0.45, thickness: 0.25 },
          stick: { colorscheme: 'default', radius: 0.12 },
        });
      } else {
        viewer.setStyle(sel, {
          cartoon: { color: col, style: 'oval', thickness: 0.32, opacity: displayMode === 'surface' ? 0.35 : 0.96 },
        });
      }
    }

    // Fallback if PDB contains nucleic acid / unlisted chains
    if (chains.length === 0) {
      viewer.setStyle({ hetflag: false }, { cartoon: { color: '#1D4ED8' } });
    }

    // 2. Smooth Molecular Surface ("Why it's hard!")
    if (displayMode === 'surface') {
      const surfaceSel = primaryChain ? { chain: primaryChain, hetflag: false } : { hetflag: false };
      viewer.addSurface(window.$3Dmol.SurfaceType.VDW, {
        opacity: 0.84,
        color: '#E4E4E7',
      }, surfaceSel);
    }

    // 3. Binding Pocket Residues
    if (displayMode === 'cartoon_pocket' && Array.isArray(currentMeta.pocketResidues) && currentMeta.pocketResidues.length > 0 && primaryChain) {
      const pocketSel = { chain: primaryChain, resi: currentMeta.pocketResidues, hetflag: false };
      viewer.addStyle(pocketSel, {
        stick: { color: '#475569', radius: 0.14 },
      });
      viewer.addSurface(window.$3Dmol.SurfaceType.SES, {
        opacity: 0.24,
        color: '#94A3B8',
      }, pocketSel);
    }

    // 4. Cofactor (e.g., GDP, GTP, Zn2+, MTA)
    if (currentMeta.cofactor?.resn) {
      const cofSel = { resn: currentMeta.cofactor.resn };
      if (currentMeta.cofactor.chain) cofSel.chain = currentMeta.cofactor.chain;
      const cofCol = currentMeta.cofactor.color || '#B45309';
      viewer.setStyle(cofSel, {
        stick: { color: cofCol, radius: 0.2 },
        sphere: { color: cofCol, scale: 0.34 },
      });
    }

    // 5. Bound Drug / Ligand
    const compactLabels = isCompactLabelMode();
    lastCompactLabels = compactLabels;
    const labelFontSize = compactLabels ? 9.5 : 11;

    if (highlightDrug && currentMeta.ligand?.resn) {
      const ligSel = { resn: currentMeta.ligand.resn };
      if (currentMeta.ligand.chain) ligSel.chain = currentMeta.ligand.chain;
      const ligCol = currentMeta.ligand.color || '#0F766E';
      viewer.setStyle(ligSel, {
        stick: { color: ligCol, radius: 0.26 },
        sphere: { color: ligCol, scale: 0.38 },
      });
      viewer.addSurface(window.$3Dmol.SurfaceType.VDW, {
        opacity: 0.25,
        color: ligCol,
      }, ligSel);
      viewer.addLabel(format3dLabel(currentMeta.ligand.label), {
        font: 'JetBrains Mono',
        fontSize: labelFontSize,
        fontColor: '#FFFFFF',
        backgroundColor: ligCol,
        backgroundOpacity: 0.9,
        borderRadius: 4,
        inFront: true,
      }, ligSel);
    } else if (currentMeta.ligand?.resn) {
      const ligSel = { resn: currentMeta.ligand.resn };
      if (currentMeta.ligand.chain) ligSel.chain = currentMeta.ligand.chain;
      viewer.setStyle(ligSel, { stick: { color: '#94A3B8', radius: 0.14, opacity: 0.45 } });
    }

    // 6. Mutation Hotspots
    if (highlightMutations && Array.isArray(currentMeta.mutationSites)) {
      for (const mut of currentMeta.mutationSites) {
        const mutSel = { chain: mut.chain, resi: mut.resi, hetflag: false };
        const mutCol = mut.color || '#B91C1C';
        viewer.addStyle(mutSel, {
          sphere: { color: mutCol, scale: 0.62 },
          stick: { color: mutCol, radius: 0.24 },
        });
        viewer.addLabel(format3dLabel(mut.label), {
          font: 'JetBrains Mono',
          fontSize: labelFontSize,
          fontColor: '#FFFFFF',
          backgroundColor: mutCol,
          backgroundOpacity: 0.92,
          borderRadius: 4,
          inFront: true,
        }, mutSel);
      }
    }

    viewer.render();
  }

  async function loadStructureKey(key, registry) {
    if (destroyed) return;
    activeKey = key;

    // Update switcher button state
    switcherEl.querySelectorAll('button').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.structKey === key);
    });

    const meta = registry?.[key];
    if (!meta) {
      setStatus(
        `<span class="mono">Structure entry <code>${key ?? 'none'}</code> is being curated.</span><span>Structural biology data will appear here automatically once <code>js/data/structures.js</code> publishes this entry.</span>`,
        true
      );
      return;
    }

    currentMeta = meta;
    titleEl.textContent = meta.title || `${driver?.symbol ?? ''} (${meta.pdbId})`;

    if (badgeEl) {
      const resTxt = meta.resolutionA ? `${meta.resolutionA} Å` : meta.method || '';
      badgeEl.innerHTML = `<a href="${meta.rcsbUrl || `https://www.rcsb.org/structure/${meta.pdbId}`}" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:none;">PDB <strong>${meta.pdbId}</strong> · ${resTxt} ↗</a>`;
      badgeEl.hidden = false;
    }

    if (captionEl) {
      const hintTxt = isTouchOrMobileViewport()
        ? 'Tap 3D view to rotate · Pinch to zoom'
        : 'Drag to rotate · Scroll to zoom';
      captionEl.innerHTML = `<strong>Visual takeaway:</strong> ${formatInline(meta.visualTakeaway || sc.pocketDetails || '')} <span class="mono" style="color:var(--ink-muted);margin-left:6px;">${hintTxt}</span>`;
    }

    renderLegend(meta);
    applyMobileErgonomics();

    if (!hasWebGL()) {
      setStatus(
        `<strong>WebGL is unavailable in this browser context.</strong><span>Inspect verified structure <a href="${meta.rcsbUrl || `https://www.rcsb.org/structure/${meta.pdbId}`}" target="_blank" rel="noopener noreferrer">PDB ${meta.pdbId} on RCSB ↗</a>.</span>`,
        true
      );
      return;
    }

    setStatus(`<span class="mono">Fetching ${meta.file} (PDB ${meta.pdbId})…</span>`, true);

    try {
      const [$3Dmol, resp] = await Promise.all([
        ensure3Dmol(),
        fetch(meta.file),
      ]);
      if (destroyed) return;
      if (!resp.ok) throw new Error(`HTTP ${resp.status} fetching ${meta.file}`);
      currentPdbText = await resp.text();
      if (destroyed) return;

      function initOrRefreshViewer($3DmolLib) {
        if (destroyed || !currentPdbText || !canvasEl) return false;
        const rect = canvasEl.getBoundingClientRect();
        if (rect.width < 20 || rect.height < 20) {
          pendingCreate = true;
          needsZoomOnResize = true;
          pending3Dmol = $3DmolLib;
          return false;
        }
        pendingCreate = false;
        if (!viewer) {
          canvasEl.innerHTML = '';
          viewer = $3DmolLib.createViewer(canvasEl, {
            backgroundColor: '#FFFFFF',
            antialias: true,
          });
        } else {
          viewer.clear();
        }
        viewer.addModel(currentPdbText, 'pdb');
        applyStyles();
        viewer.resize();
        viewer.zoomTo();
        viewer.zoom(isCompactLabelMode() ? 0.94 : 1.08);
        viewer.render();
        needsZoomOnResize = false;
        if (spinning) viewer.spin('y', 0.45);
        setStatus('', false);
        return true;
      }

      if (!initOrRefreshViewer($3Dmol)) {
        pending3Dmol = $3Dmol;
      }
    } catch (err) {
      if (destroyed) return;
      setStatus(
        `<strong>Could not render 3D structure (${meta.pdbId}).</strong><span class="mono" style="font-size:0.76rem;">${err.message}</span><a href="${meta.rcsbUrl || `https://www.rcsb.org/structure/${meta.pdbId}`}" target="_blank" rel="noopener noreferrer">Open PDB ${meta.pdbId} on RCSB ↗</a>`,
        true
      );
    }
  }

  function resize() {
    if (destroyed || !canvasEl) return;
    applyMobileErgonomics();
    const rect = canvasEl.getBoundingClientRect();
    if (rect.width < 20 || rect.height < 20) return;

    const $3DmolLib = pending3Dmol || window.$3Dmol;
    if (pendingCreate && currentPdbText && $3DmolLib) {
      try {
        pendingCreate = false;
        if (!viewer) {
          canvasEl.innerHTML = '';
          viewer = $3DmolLib.createViewer(canvasEl, {
            backgroundColor: '#FFFFFF',
            antialias: true,
          });
        } else {
          viewer.clear();
        }
        viewer.addModel(currentPdbText, 'pdb');
        applyStyles();
        viewer.resize();
        viewer.zoomTo();
        viewer.zoom(isCompactLabelMode() ? 0.94 : 1.08);
        viewer.render();
        needsZoomOnResize = false;
        if (spinning) viewer.spin('y', 0.45);
        setStatus('', false);
      } catch (_e) {
        // ignore transient resize error
      }
      return;
    }

    if (viewer) {
      try {
        viewer.resize();
        if (lastCompactLabels !== null && lastCompactLabels !== isCompactLabelMode()) {
          applyStyles();
        }
        if (needsZoomOnResize) {
          viewer.zoomTo();
          viewer.zoom(isCompactLabelMode() ? 0.94 : 1.08);
          needsZoomOnResize = false;
        }
        viewer.render();
      } catch (_e) {
        // ignore
      }
    }
  }

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => resize()) : null;
  if (ro && canvasEl) ro.observe(canvasEl);
  if (ro && container) ro.observe(container);
  const onWinResize = () => resize();
  window.addEventListener('resize', onWinResize);

  // Wire controls
  container.querySelectorAll('[data-v3d-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      displayMode = btn.dataset.v3dMode;
      container.querySelectorAll('[data-v3d-mode]').forEach((b) => b.classList.toggle('active', b === btn));
      applyStyles();
    });
  });

  const mutBtn = container.querySelector('[data-v3d-toggle="mut"]');
  mutBtn?.addEventListener('click', () => {
    highlightMutations = !highlightMutations;
    mutBtn.classList.toggle('active-mut', highlightMutations);
    applyStyles();
  });

  const drugBtn = container.querySelector('[data-v3d-toggle="drug"]');
  drugBtn?.addEventListener('click', () => {
    highlightDrug = !highlightDrug;
    drugBtn.classList.toggle('active-rx', highlightDrug);
    applyStyles();
  });

  const spinBtn = container.querySelector('[data-v3d-action="spin"]');
  spinBtn?.addEventListener('click', () => {
    spinning = !spinning;
    spinBtn.classList.toggle('active', spinning);
    if (viewer) viewer.spin(spinning ? 'y' : false, 0.45);
  });

  const resetBtn = container.querySelector('[data-v3d-action="reset"]');
  resetBtn?.addEventListener('click', () => {
    if (viewer) {
      viewer.zoomTo();
      viewer.zoom(isCompactLabelMode() ? 0.94 : 1.08);
      viewer.render();
    }
  });

  // Initialize registry + switcher
  getStructuresRegistry().then((registry) => {
    if (destroyed) return;
    if (keys.length > 1) {
      switcherEl.innerHTML = keys
        .map((k) => {
          const m = registry?.[k];
          const shortLabel = m?.pdbId ? `${k.replace(/^[^_]+_/, '').toUpperCase()} (${m.pdbId})` : k;
          return `<button type="button" class="ctrl-btn ${k === activeKey ? 'active' : ''}" data-struct-key="${k}">${shortLabel}</button>`;
        })
        .join('');
      switcherEl.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => loadStructureKey(btn.dataset.structKey, registry));
      });
    }
    if (activeKey) {
      loadStructureKey(activeKey, registry);
    } else {
      setStatus('<span class="mono">No PDB structure key mapped for this entry.</span>', true);
    }
  });

  return {
    resize,
    destroy() {
      destroyed = true;
      ro?.disconnect();
      window.removeEventListener('resize', onWinResize);
      try {
        if (viewer) {
          viewer.spin(false);
          viewer.clear();
        }
      } catch (_e) {
        // ignore cleanup errors
      }
      viewer = null;
    },
  };
}
