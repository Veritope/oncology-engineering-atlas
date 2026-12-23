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
    relation: driver?.roleLabel ?? 'Master Driver',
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

  // Compute coordinates in SVG space (880 x dynamic height)
  const colCounts = [1, Math.max(1, d1.length), Math.max(1, d2.length), Math.max(1, d3.length)];
  const maxRows = Math.max(...colCounts, 3);
  const SVG_W = 880;
  const SVG_H = Math.max(324, maxRows * 98 + 58);
  const colX = [82, 294, 524, 764];
  const nodeW = [126, 174, 186, 198];
  const nodeH = 68;

  const cols = [[rootNode], nodes.filter((n) => n.col === 1), nodes.filter((n) => n.col === 2), nodes.filter((n) => n.col === 3)];
  cols.forEach((colList, cIdx) => {
    const count = colList.length || 1;
    const usableH = SVG_H - 62;
    colList.forEach((n, rIdx) => {
      n.x = colX[cIdx];
      n.y = 46 + ((rIdx + 0.5) / count) * usableH;
      n.w = nodeW[cIdx];
      n.h = nodeH;
    });
  });

  let selectedId = d3[0]?.id ?? d2[0]?.id ?? d1[0]?.id ?? '__root__';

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

  function render() {
    const { activeNodes, activeEdges } = getHighlightedSet(selectedId);
    const sel = nodeMap.get(selectedId) || rootNode;

    const colHeaders = [
      { x: colX[0], text: 'DRIVER GENE' },
      { x: colX[1], text: '1ST DEGREE · DIRECT' },
      { x: colX[2], text: '2ND DEGREE · SIGNALING' },
      { x: colX[3], text: '3RD DEGREE · HOOKS' },
    ]
      .map(
        (h) =>
          `<text x="${h.x}" y="22" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600" fill="#71717A">${h.text}</text>`
      )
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
        return `<path d="M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}" fill="none" stroke="${col}" stroke-width="${on ? 2.4 : 1.3}" stroke-opacity="${on ? 0.95 : 0.65}" marker-end="${on ? 'url(#arrow-on)' : 'url(#arrow-off)'}" />`;
      })
      .join('');

    const nodeSvg = nodes
      .map((n) => {
        const on = activeNodes.has(n.id);
        const isSelected = n.id === selectedId;
        const isHook = n.col === 3 && n.therapeuticHook;
        const fill = isSelected
          ? isHook
            ? '#F0FDFA'
            : '#EFF6FF'
          : on
          ? '#FFFFFF'
          : '#FAF9F6';
        const stroke = isSelected
          ? isHook
            ? '#0F766E'
            : '#1D4ED8'
          : on
          ? n.col === 0
            ? '#B91C1C'
            : '#52525B'
          : '#E4E4E7';
        const maxChars = n.col === 0 ? 14 : n.col === 1 ? 23 : n.col === 2 ? 25 : 26;
        const lines = wrapLines(n.label, maxChars, 4);
        const lineH = lines.length >= 4 ? 11.4 : 12.6;
        const fontSize = n.col === 0 ? 11.8 : lines.length >= 4 ? 9.4 : 10.2;
        const startY = n.y - ((lines.length - 1) * lineH) / 2 + 3.5;
        const textEl = lines
          .map(
            (ln, i) =>
              `<text x="${n.x}" y="${(startY + i * lineH).toFixed(1)}" text-anchor="middle" font-family="${n.col === 0 ? 'JetBrains Mono, monospace' : 'Inter, sans-serif'}" font-size="${fontSize}" font-weight="${isSelected || n.col === 0 ? 700 : 500}" fill="${on ? '#18181B' : '#A1A1AA'}">${ln.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</text>`
          )
          .join('');
        const hookDot = isHook
          ? `<circle cx="${n.x + n.w / 2 - 8}" cy="${n.y - n.h / 2 + 8}" r="3.5" fill="#0F766E" />`
          : '';

        return `<g data-pw-node="${n.id}" style="cursor:pointer;">
          <title>${String(n.label || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</title>
          <rect x="${n.x - n.w / 2}" y="${n.y - n.h / 2}" width="${n.w}" height="${n.h}" rx="7" fill="${fill}" stroke="${stroke}" stroke-width="${isSelected ? 2.2 : 1.2}" />
          ${hookDot}
          ${textEl}
        </g>`;
      })
      .join('');

    // Gather downstream therapeutic hooks if clicking an upstream node
    const reachableHooks = nodes.filter((n) => n.col === 3 && n.therapeuticHook && activeNodes.has(n.id));

    const degLabel =
      sel.col === 0
        ? 'Master Driver'
        : sel.col === 1
        ? `1st Degree · ${sel.relation || 'Direct Partner'}`
        : sel.col === 2
        ? '2nd Degree · Signaling & Checkpoints'
        : '3rd Degree · Metabolic / TME / Therapeutic Localization';

    container.innerHTML = `
      <div class="figure-plate">
        <div class="figure-head">
          <div>
            <div class="figure-label">3-DEGREES-OF-SEPARATION NETWORK EXPLORER</div>
            <div class="figure-title">Causal Cascade &amp; Downstream Therapeutic Hooks — ${driver?.symbol ?? ''}</div>
          </div>
          <span class="badge badge-rx">Click any node to trace causal chain</span>
        </div>

        <div class="figure-body">
          <div class="pathway-grid">
            <div class="pathway-svg-wrap">
              <svg viewBox="0 0 ${SVG_W} ${SVG_H}" style="width:100%;min-width:680px;height:auto;display:block;" role="img" aria-label="Three degrees of separation pathway graph for ${driver?.symbol ?? ''}">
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
                ${nodeSvg}
              </svg>
            </div>

            <div class="pathway-inspector">
              <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
                <strong style="font-size:0.98rem;color:var(--ink);">${sel.label}</strong>
                <span class="badge">${degLabel}${sel.direction ? ` · ${sel.direction}` : ''}</span>
              </div>
              <p style="margin:0;color:var(--ink-secondary);line-height:1.55;">${formatInline(sel.detail || 'Select a node to inspect its mechanistic role in the cascade.')}</p>
              ${
                sel.therapeuticHook
                  ? `<div class="pathway-hook-box"><strong>Actionable 3rd-Order Therapeutic Hook:</strong> ${formatInline(sel.therapeuticHook)}</div>`
                  : reachableHooks.length
                  ? `<div class="pathway-hook-box"><strong>Downstream Therapeutic Hook${reachableHooks.length > 1 ? 's' : ''} on This Path:</strong> ${reachableHooks.map((h) => `<span><strong>${formatInline(h.label)}:</strong> ${formatInline(h.therapeuticHook)}</span>`).join(' · ')}</div>`
                  : ''
              }
            </div>
          </div>
        </div>

        <div class="figure-caption">
          <strong>Why 3 degrees matter:</strong> When a driver protein itself lacks a druggable pocket (such as a deleted brake), tracing 1st-degree partners → 2nd-degree checkpoints → 3rd-degree metabolic or microenvironment vulnerabilities exposes druggable synthetic-lethal and localization hooks (marked with teal dots).
        </div>
      </div>
    `;

    container.querySelectorAll('[data-pw-node]').forEach((el) => {
      el.addEventListener('click', () => {
        selectedId = el.dataset.pwNode;
        render();
      });
    });
  }

  render();
  return { destroy() {} };
}
