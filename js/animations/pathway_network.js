// Interactive 3-Degrees-of-Separation Causal Pathway & Metabolic Network Explorer
// Renders Driver -> 1st Degree (Direct Partners) -> 2nd Degree (Signaling) -> 3rd Degree (Therapeutic Hooks)

function directionColor(dir) {
  const d = String(dir || '').toLowerCase();
  if (d.includes('inhibit') || d.includes('loss') || d.includes('repress') || d.includes('down')) {
    return '#B45309';
  }
  if (d.includes('activ') || d.includes('up') || d.includes('gain') || d.includes('drive')) {
    return '#B91C1C';
  }
  return '#1D4ED8';
}

function wrapLines(text, maxChars = 23, maxLines = 4) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if (!cur) {
      cur = w;
    } else if ((cur + ' ' + w).length <= maxChars) {
      cur = cur + ' ' + w;
    } else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);

  if (lines.length <= maxLines) return lines;

  const kept = lines.slice(0, maxLines);
  let last = kept[maxLines - 1].replace(/[\s,&→/+\-:(]+$/g, '').trim();
  if (!last && maxLines > 1) {
    kept.pop();
    last = kept[kept.length - 1].replace(/[\s,&→/+\-:(]+$/g, '').trim();
    kept[kept.length - 1] = `${last}…`;
  } else {
    if (last.length > maxChars - 1) {
      last = last.slice(0, maxChars - 1).replace(/[\s,&→/+\-:(]+$/g, '').trim();
    }
    kept[maxLines - 1] = `${last}…`;
  }
  return kept;
}

function formatInline(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

export function mountPathwayNetwork(container, driver) {
  const p = driver?.pathwaysThreeDegrees ?? {};
  const d1 = Array.isArray(p.firstDegree) ? p.firstDegree : [];
  const d2 = Array.isArray(p.secondDegree) ? p.secondDegree : [];
  const d3 = Array.isArray(p.thirdDegree) ? p.thirdDegree : [];

  const rootNode = {
    id: '__root__',
    col: 0,
    label: driver?.symbol ?? 'Driver',
    relation: driver?.roleLabel ?? 'Spotlight Driver Hub',
    direction: driver?.roleType === 'brake' ? 'inhibited' : 'activated',
    detail: driver?.oneLineHook ?? driver?.overview ?? '',
    therapeuticHook: null,
    parentIds: [],
  };

  const nodes = [rootNode];
  const nodeMap = new Map([['__root__', rootNode]]);

  d1.forEach((n, idx) => {
    const obj = { ...n, id: n.id || `d1_${idx}`, col: 1, parentIds: ['__root__'] };
    nodes.push(obj);
    nodeMap.set(obj.id, obj);
  });

  d2.forEach((n, idx) => {
    const parents = Array.isArray(n.parentIds) && n.parentIds.length ? n.parentIds : [d1[0]?.id || '__root__'];
    const obj = { ...n, id: n.id || `d2_${idx}`, col: 2, parentIds: parents };
    nodes.push(obj);
    nodeMap.set(obj.id, obj);
  });

  d3.forEach((n, idx) => {
    const parents = Array.isArray(n.parentIds) && n.parentIds.length ? n.parentIds : [d2[0]?.id || '__root__'];
    const obj = { ...n, id: n.id || `d3_${idx}`, col: 3, parentIds: parents };
    nodes.push(obj);
    nodeMap.set(obj.id, obj);
  });

  // Build edges
  const edges = [];
  for (const n of nodes) {
    if (n.col === 0) continue;
    for (const pid of n.parentIds) {
      const parent = nodeMap.get(pid) || rootNode;
      edges.push({ from: parent.id, to: n.id, direction: n.direction });
    }
  }

  // Compute coordinates in SVG space (890 x dynamic height, generous side padding)
  const colCounts = [1, Math.max(1, d1.length), Math.max(1, d2.length), Math.max(1, d3.length)];
  const maxRows = Math.max(...colCounts, 3);
  const SVG_W = 890;
  const SVG_H = Math.max(348, maxRows * 104 + 62);
  const colX = [80, 288, 518, 766];
  const nodeW = [128, 174, 188, 200];
  const nodeH = 74;

  const cols = [[rootNode], nodes.filter((n) => n.col === 1), nodes.filter((n) => n.col === 2), nodes.filter((n) => n.col === 3)];
  cols.forEach((colList, cIdx) => {
    const count = colList.length || 1;
    const usableH = SVG_H - 64;
    colList.forEach((n, rIdx) => {
      n.x = colX[cIdx];
      n.y = 48 + ((rIdx + 0.5) / count) * usableH;
      n.w = nodeW[cIdx];
      n.h = nodeH;
    });
  });

  let selectedId = d3[0]?.id ?? d2[0]?.id ?? d1[0]?.id ?? '__root__';
  let dominoStep = null; // null (inspect single chain) | 0 | 1 | 2 | 3
  let dominoPlaying = false;
  let mobileView = 'cards'; // 'cards' | 'svg' (used only when isNarrow)
  let isNarrow = (container.getBoundingClientRect().width || window.innerWidth || 800) < 500;
  let isPinned = Boolean(container.closest('.is-mobile-pinned'));
  let rafId = null;
  let stepClock = 0;
  let pulsePhase = 0;
  let lastTs = performance.now();

  // Helper: evaluate point on cubic Bezier at t in [0, 1]
  function cubicAt(x1, y1, cx1, cy1, cx2, cy2, x2, y2, u) {
    const m = 1 - u;
    const x = m * m * m * x1 + 3 * m * m * u * cx1 + 3 * m * u * u * cx2 + u * u * u * x2;
    const y = m * m * m * y1 + 3 * m * m * u * cy1 + 3 * m * u * u * cy2 + u * u * u * y2;
    return { x, y };
  }

  // Compute connected causal path (all ancestors + all descendants of selected node)
  function getHighlightedSet(targetId) {
    const activeNodes = new Set([targetId]);
    const activeEdges = new Set();

    // Walk upstream
    const upQueue = [targetId];
    while (upQueue.length) {
      const cur = upQueue.shift();
      for (const e of edges) {
        if (e.to === cur) {
          activeEdges.add(`${e.from}->${e.to}`);
          if (!activeNodes.has(e.from)) {
            activeNodes.add(e.from);
            upQueue.push(e.from);
          }
        }
      }
    }

    // Walk downstream
    const downQueue = [targetId];
    while (downQueue.length) {
      const cur = downQueue.shift();
      for (const e of edges) {
        if (e.from === cur) {
          activeEdges.add(`${e.from}->${e.to}`);
          if (!activeNodes.has(e.to)) {
            activeNodes.add(e.to);
            downQueue.push(e.to);
          }
        }
      }
    }
    return { activeNodes, activeEdges };
  }

  function getActiveState() {
    if (dominoStep === null) {
      return getHighlightedSet(selectedId);
    }
    const activeNodes = new Set();
    const activeEdges = new Set();
    for (const n of nodes) {
      if (n.col <= dominoStep) activeNodes.add(n.id);
    }
    for (const e of edges) {
      const target = nodeMap.get(e.to);
      if (target && target.col <= dominoStep) {
        activeEdges.add(`${e.from}->${e.to}`);
      }
    }
    return { activeNodes, activeEdges };
  }

  function updatePulsePositions() {
    const pulseLayer = container.querySelector('[data-pw-pulses]');
    if (!pulseLayer) return;
    const circles = pulseLayer.querySelectorAll('circle[data-edge-idx]');
    circles.forEach((el) => {
      const idx = Number(el.dataset.edgeIdx);
      const e = edges[idx];
      if (!e) return;
      const a = nodeMap.get(e.from);
      const b = nodeMap.get(e.to);
      if (!a || !b) return;
      const x1 = a.x + a.w / 2;
      const y1 = a.y;
      const x2 = b.x - b.w / 2;
      const y2 = b.y;
      const mx = (x1 + x2) / 2;
      const u = (pulsePhase + (idx % 5) * 0.14) % 1;
      const pt = cubicAt(x1, y1, mx, y1, mx, y2, x2, y2, u);
      el.setAttribute('cx', pt.x.toFixed(1));
      el.setAttribute('cy', pt.y.toFixed(1));
    });
  }

  function startLoop() {
    if (rafId) return;
    lastTs = performance.now();
    const tick = (ts) => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      pulsePhase = (pulsePhase + dt * 0.62) % 1;
      updatePulsePositions();

      if (dominoPlaying) {
        stepClock += dt;
        if (stepClock >= 2.2) {
          stepClock = 0;
          dominoStep = dominoStep === null ? 0 : (dominoStep + 1) % 4;
          render();
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  }

  const DOMINO_CAPTIONS = [
    {
      title: `Step 0 · Trigger (${driver?.symbol ?? 'Driver'})`,
      text: `Signal originates at ${driver?.symbol ?? 'the mutated driver'} inside a cell running ~10,000 proteins in parallel.`,
    },
    {
      title: 'Step 1 · 1st-Degree Direct Binding Partners',
      text: `Immediate physical partners (${d1.map((n) => n.label).slice(0, 3).join(', ') || 'direct effectors'}) receive the altered enzymatic or binding output.`,
    },
    {
      title: 'Step 2 · 2nd-Degree Signaling & Checkpoint Cascade',
      text: `Downstream signaling relays and checkpoint nodes (${d2.map((n) => n.label).slice(0, 3).join(', ') || 'signaling hubs'}) amplify the perturbation across compartments.`,
    },
    {
      title: 'Step 3 · 3rd-Degree Actionable Therapeutic Hooks',
      text: `Metabolic, synthetic-lethal, and microenvironment vulnerabilities (${d3.map((n) => n.label).slice(0, 3).join(', ') || '3rd-order hooks'}) emerge as druggable engineering targets.`,
    },
  ];

  function buildMobileCardsHtml(activeNodes) {
    const tierMeta = [
      { col: 0, title: '0 · DRIVER HUB', accent: '#B91C1C', list: cols[0] },
      { col: 1, title: '1ST DEGREE · DIRECT PARTNERS', accent: '#1D4ED8', list: cols[1] },
      { col: 2, title: '2ND DEGREE · SIGNALING CASCADE', accent: '#B45309', list: cols[2] },
      { col: 3, title: '3RD DEGREE · THERAPEUTIC HOOKS', accent: '#0F766E', list: cols[3] },
    ];
    return `
      <div class="pathway-mobile-cards" style="display:flex;flex-direction:column;gap:6px;">
        ${tierMeta
          .map((tier, idx) => {
            const isFront = dominoStep !== null && tier.col === dominoStep;
            const isReached = dominoStep === null || tier.col <= dominoStep;
            return `
              <div style="border:1px solid ${isFront ? tier.accent : 'var(--hairline)'};border-left:3px solid ${tier.accent};border-radius:8px;padding:${isPinned ? '6px 8px' : '8px 10px'};background:${isFront ? '#F0FDFA' : '#FFFFFF'};opacity:${isReached ? '1' : '0.45'};transition:opacity 160ms ease,border-color 160ms ease;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:6px;">
                  <span class="mono" style="font-size:0.65rem;font-weight:700;letter-spacing:0.04em;color:${isFront ? '#0F766E' : 'var(--ink-muted)'};">${tier.title}</span>
                  ${isFront ? `<span class="mono" style="font-size:0.62rem;font-weight:700;color:#0F766E;background:#CCFBF1;padding:1px 6px;border-radius:999px;">ACTIVE WAVE</span>` : ''}
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:6px;">
                  ${tier.list
                    .map((n) => {
                      const on = activeNodes.has(n.id);
                      const isSel = dominoStep === null && n.id === selectedId;
                      const isHook = n.col === 3 && n.therapeuticHook;
                      const borderCol = isSel || isFront ? (isHook ? '#0F766E' : '#1D4ED8') : on ? directionColor(n.direction) : '#E4E4E7';
                      const bgCol = isSel || isFront ? (isHook ? '#F0FDFA' : '#EFF6FF') : on ? '#FFFFFF' : '#FAF9F6';
                      return `<button type="button" data-pw-node="${n.id}" style="appearance:none;text-align:left;cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:7px;border:${isSel || isFront ? '2px' : '1px'} solid ${borderCol};background:${bgCol};color:${on ? '#18181B' : '#71717A'};font-family:${n.col === 0 ? 'var(--font-mono)' : 'var(--font-sans)'};font-size:0.76rem;font-weight:${isSel || isFront || n.col === 0 ? '700' : '500'};line-height:1.25;max-width:100%;touch-action:manipulation;">
                        ${isHook ? '<span style="width:7px;height:7px;border-radius:50%;background:#0F766E;flex:0 0 7px;"></span>' : ''}
                        <span>${formatInline(n.label)}</span>
                      </button>`;
                    })
                    .join('')}
                </div>
              </div>
              ${idx < tierMeta.length - 1 ? `<div style="text-align:center;line-height:1;font-size:0.78rem;color:${dominoStep !== null && idx < dominoStep ? '#0F766E' : '#A1A1AA'};user-select:none;">↓</div>` : ''}
            `;
          })
          .join('')}
      </div>
    `;
  }

  function render() {
    const { activeNodes, activeEdges } = getActiveState();
    const sel = nodeMap.get(selectedId) || rootNode;
    const showMobileCards = isNarrow && mobileView === 'cards';

    const colHeaders = [
      { x: colX[0], text: '0 · DRIVER HUB', col: 0 },
      { x: colX[1], text: '1ST DEGREE · DIRECT', col: 1 },
      { x: colX[2], text: '2ND DEGREE · SIGNALING', col: 2 },
      { x: colX[3], text: '3RD DEGREE · HOOKS', col: 3 },
    ]
      .map((h) => {
        const lit = dominoStep !== null && h.col === dominoStep;
        return `<text x="${h.x}" y="24" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="${lit ? 700 : 600}" fill="${lit ? '#0F766E' : '#71717A'}">${h.text}</text>`;
      })
      .join('');

    const edgeSvg = edges
      .map((e) => {
        const a = nodeMap.get(e.from);
        const b = nodeMap.get(e.to);
        if (!a || !b) return '';
        const x1 = a.x + a.w / 2;
        const y1 = a.y;
        const x2 = b.x - b.w / 2;
        const y2 = b.y;
        const mx = (x1 + x2) / 2;
        const key = `${e.from}->${e.to}`;
        const on = activeEdges.has(key);
        const col = on ? directionColor(e.direction) : '#D4D4D8';
        return `<path d="M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}" fill="none" stroke="${col}" stroke-width="${on ? 2.6 : 1.4}" stroke-opacity="${on ? 0.95 : 0.45}" marker-end="${on ? 'url(#arrow-on)' : 'url(#arrow-off)'}" />`;
      })
      .join('');

    const pulseSvg = edges
      .map((e, idx) => {
        const key = `${e.from}->${e.to}`;
        if (!activeEdges.has(key)) return '';
        const b = nodeMap.get(e.to);
        // In domino step mode, animate pulses prominently on the active wave front (and all active edges in inspect mode)
        if (dominoStep !== null && b && b.col !== dominoStep) return '';
        const col = directionColor(e.direction);
        return `<circle data-edge-idx="${idx}" cx="0" cy="0" r="4.8" fill="${col}" stroke="#FFFFFF" stroke-width="1.3" />`;
      })
      .join('');

    const nodeSvg = nodes
      .map((n) => {
        const on = activeNodes.has(n.id);
        const isSelected = dominoStep === null && n.id === selectedId;
        const isFront = dominoStep !== null && n.col === dominoStep;
        const isHook = n.col === 3 && n.therapeuticHook;
        const fill =
          isSelected || isFront
            ? isHook
              ? '#F0FDFA'
              : '#EFF6FF'
            : on
            ? '#FFFFFF'
            : '#FAF9F6';
        const stroke =
          isSelected || isFront
            ? isHook
              ? '#0F766E'
              : '#1D4ED8'
            : on
            ? n.col === 0
              ? '#B91C1C'
              : '#52525B'
            : '#E4E4E7';
        const maxChars = n.col === 0 ? 12 : n.col === 1 ? 20 : n.col === 2 ? 22 : 24;
        const lines = wrapLines(n.label, maxChars, 4);
        const lineH = lines.length >= 4 ? 13.0 : 14.4;
        const fontSize = n.col === 0 ? 13.2 : lines.length >= 4 ? 10.8 : 11.8;
        const startY = n.y - ((lines.length - 1) * lineH) / 2 + 4.0;
        const textEl = lines
          .map(
            (ln, i) =>
              `<text x="${n.x}" y="${(startY + i * lineH).toFixed(1)}" text-anchor="middle" font-family="${n.col === 0 ? 'JetBrains Mono, monospace' : 'Inter, sans-serif'}" font-size="${fontSize}" font-weight="${isSelected || isFront || n.col === 0 ? 700 : 500}" fill="${on ? '#18181B' : '#A1A1AA'}">${ln.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</text>`
          )
          .join('');
        const hookDot = isHook
          ? `<circle cx="${n.x + n.w / 2 - 9}" cy="${n.y - n.h / 2 + 9}" r="4.2" fill="#0F766E" />`
          : '';

        return `<g data-pw-node="${n.id}" style="cursor:pointer;">
          <title>${String(n.label || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</title>
          <rect x="${n.x - n.w / 2}" y="${n.y - n.h / 2}" width="${n.w}" height="${n.h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="${isSelected || isFront ? 2.4 : 1.3}" />
          ${hookDot}
          ${textEl}
        </g>`;
      })
      .join('');

    // Gather downstream therapeutic hooks if clicking an upstream node
    const reachableHooks = nodes.filter((n) => n.col === 3 && n.therapeuticHook && activeNodes.has(n.id));

    const degLabel =
      sel.col === 0
        ? 'Spotlight Driver Hub (1 of ~300–500)'
        : sel.col === 1
        ? `1st Degree · ${sel.relation || 'Direct Partner'}`
        : sel.col === 2
        ? '2nd Degree · Signaling & Checkpoints'
        : '3rd Degree · Metabolic / TME / Therapeutic Localization';

    const familyCtx =
      driver?.familyAndPathwayContext && !isPinned
        ? `<div class="pathway-context-note"><strong>Whole-Cell Context:</strong> ${formatInline(driver.familyAndPathwayContext)}</div>`
        : '';

    const dominoInfo = dominoStep !== null ? DOMINO_CAPTIONS[dominoStep] : null;

    const graphMarkup = showMobileCards
      ? buildMobileCardsHtml(activeNodes)
      : `
          ${isNarrow ? `<div class="mono" style="font-size:0.65rem;color:var(--ink-muted);margin-bottom:4px;display:flex;justify-content:space-between;align-items:center;"><span>↔ Swipe graph left/right · Tap any node</span></div>` : ''}
          <div class="pathway-svg-wrap" style="-webkit-overflow-scrolling:touch;">
            <svg viewBox="0 0 ${SVG_W} ${SVG_H}" style="width:100%;${isNarrow ? 'min-width:720px;' : ''}height:auto;display:block;" role="img" aria-label="Three degrees of separation pathway graph for ${driver?.symbol ?? ''}">
              <defs>
                <marker id="arrow-on" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#18181B" />
                </marker>
                <marker id="arrow-off" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#D4D4D8" />
                </marker>
              </defs>
              ${colHeaders}
              ${edgeSvg}
              <g data-pw-pulses>${pulseSvg}</g>
              ${nodeSvg}
            </svg>
          </div>
        `;

    container.innerHTML = `
      <div class="figure-plate">
        <div class="figure-head">
          <div>
            <div class="figure-label">3-DEGREES-OF-SEPARATION NETWORK EXPLORER</div>
            <div class="figure-title">Causal Cascade &amp; Downstream Therapeutic Hooks — ${driver?.symbol ?? ''}</div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            ${
              isNarrow
                ? `<div class="segmented" role="group" aria-label="Mobile pathway view mode">
                     <button type="button" class="ctrl-btn ${mobileView === 'cards' ? 'active' : ''}" data-pw-view="cards">Domino Cards</button>
                     <button type="button" class="ctrl-btn ${mobileView === 'svg' ? 'active' : ''}" data-pw-view="svg">Full SVG</button>
                   </div>`
                : ''
            }
            <button type="button" class="ctrl-btn ${dominoPlaying ? 'active-rx' : ''}" data-pw-play>
              ${dominoPlaying ? '⏸ Pause Domino' : '▶ Play Domino Effect'}
            </button>
          </div>
        </div>

        <div class="figure-controls pathway-domino-bar ctrl-strip-scroll" role="group" aria-label="Time-unfolded cascade steps">
          <span class="mono" style="font-size:0.68rem;text-transform:uppercase;color:var(--ink-muted);margin-right:2px;white-space:nowrap;">Unfold:</span>
          <button type="button" class="ctrl-btn ${dominoStep === null ? 'active' : ''}" data-pw-step="inspect">Inspect Node</button>
          <button type="button" class="ctrl-btn ${dominoStep === 0 ? 'active-mut' : ''}" data-pw-step="0">0 · Driver</button>
          <button type="button" class="ctrl-btn ${dominoStep === 1 ? 'active-wt' : ''}" data-pw-step="1">1 · Direct</button>
          <button type="button" class="ctrl-btn ${dominoStep === 2 ? 'active-wt' : ''}" data-pw-step="2">2 · Signaling</button>
          <button type="button" class="ctrl-btn ${dominoStep === 3 ? 'active-rx' : ''}" data-pw-step="3">3 · Hooks</button>
        </div>

        <div class="figure-body">
          ${familyCtx}
          <div class="pathway-grid">
            ${graphMarkup}

            <div class="pathway-inspector">
              ${
                dominoInfo
                  ? `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
                       <strong style="font-size:0.98rem;color:var(--ink);">${formatInline(dominoInfo.title)}</strong>
                       <span class="badge badge-rx">${dominoPlaying ? 'Playing Step 0 → 3' : `Step ${dominoStep} of 3`}</span>
                     </div>
                     <p style="margin:0;color:var(--ink-secondary);line-height:1.55;">${formatInline(dominoInfo.text)}</p>`
                  : `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
                       <strong style="font-size:0.98rem;color:var(--ink);">${formatInline(sel.label)}</strong>
                       <span class="badge">${degLabel}${sel.direction ? ` · ${sel.direction}` : ''}</span>
                     </div>
                     <p style="margin:0;color:var(--ink-secondary);line-height:1.55;">${formatInline(sel.detail || 'Select a node to inspect its mechanistic role in the cascade.')}</p>`
              }
              ${
                dominoStep === null && sel.therapeuticHook
                  ? `<div class="pathway-hook-box"><strong>Actionable 3rd-Order Therapeutic Hook:</strong> ${formatInline(sel.therapeuticHook)}</div>`
                  : reachableHooks.length
                  ? `<div class="pathway-hook-box"><strong>Downstream Therapeutic Hook${reachableHooks.length > 1 ? 's' : ''} on This Path:</strong> ${reachableHooks.map((h) => `<span><strong>${formatInline(h.label)}:</strong> ${formatInline(h.therapeuticHook)}</span>`).join(' · ')}</div>`
                  : ''
              }
            </div>
          </div>
        </div>

        <div class="figure-caption">
          <strong>Why 3 degrees matter inside a whole cell:</strong> No driver acts in isolation—each sits among ~10,000 active proteins and parallel signaling circuits. Tap <em>Play Domino Effect</em> to unfold the cascade step-by-step over time, or tap any node to trace its druggable 3rd-degree hooks (marked with teal dots).
        </div>
      </div>
    `;

    updatePulsePositions();

    container.querySelector('[data-pw-play]')?.addEventListener('click', () => {
      dominoPlaying = !dominoPlaying;
      stepClock = 0;
      if (dominoPlaying && dominoStep === null) {
        dominoStep = 0;
      }
      render();
    });

    container.querySelectorAll('[data-pw-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mobileView = btn.dataset.pwView;
        render();
      });
    });

    container.querySelectorAll('[data-pw-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.pwStep;
        dominoPlaying = false;
        stepClock = 0;
        dominoStep = val === 'inspect' ? null : Number(val);
        render();
      });
    });

    container.querySelectorAll('[data-pw-node]').forEach((el) => {
      el.addEventListener('click', () => {
        dominoPlaying = false;
        dominoStep = null;
        selectedId = el.dataset.pwNode;
        render();
      });
    });
  }

  function handleResize() {
    const w = container.getBoundingClientRect().width;
    if (w < 20) return;
    const nextNarrow = w < 500;
    const nextPinned = Boolean(container.closest('.is-mobile-pinned'));
    if (nextNarrow !== isNarrow || nextPinned !== isPinned) {
      isNarrow = nextNarrow;
      isPinned = nextPinned;
      render();
    }
  }

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
  if (ro) ro.observe(container);

  render();
  startLoop();
  return {
    resize: handleResize,
    destroy() {
      ro?.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
    },
  };
}
