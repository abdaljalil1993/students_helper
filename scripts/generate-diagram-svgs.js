const fs = require('fs');
const path = require('path');

const sourceDir = path.join(__dirname, '..', 'docs', 'diagrams', 'source');
const outputDir = path.join(__dirname, '..', 'docs', 'diagrams', 'images');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function escapeXml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function parseNodeToken(token) {
  const t = token.trim();

  let match = t.match(/^([A-Za-z0-9_]+)\[([^\]]+)\]$/);
  if (match) {
    return { id: match[1], label: match[2], shape: 'rect' };
  }

  match = t.match(/^([A-Za-z0-9_]+)\(\(([^)]+)\)\)$/);
  if (match) {
    return { id: match[1], label: match[2], shape: 'round' };
  }

  match = t.match(/^([A-Za-z0-9_]+)\{([^}]+)\}$/);
  if (match) {
    return { id: match[1], label: match[2], shape: 'diamond' };
  }

  match = t.match(/^([A-Za-z0-9_]+)$/);
  if (match) {
    return { id: match[1], label: match[1], shape: 'rect' };
  }

  return null;
}

function flowSvg(content, title) {
  const lines = content.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const edges = [];
  const nodes = new Map();

  for (const line of lines) {
    if (line.startsWith('flowchart') || line.startsWith('%%') || line.startsWith('subgraph') || line === 'end') {
      continue;
    }

    const standaloneNode = parseNodeToken(line);
    if (standaloneNode) {
      if (!nodes.has(standaloneNode.id)) {
        nodes.set(standaloneNode.id, standaloneNode);
      }
      continue;
    }

    const m = line.match(/^(.*?)\s*--(?:\s*[^-]*)?>\s*(.*)$/);
    if (!m) {
      continue;
    }

    const left = parseNodeToken(m[1]);
    const right = parseNodeToken(m[2]);
    if (!left || !right) {
      continue;
    }

    if (!nodes.has(left.id)) {
      nodes.set(left.id, left);
    }
    if (!nodes.has(right.id)) {
      nodes.set(right.id, right);
    }
    edges.push({ from: left.id, to: right.id });
  }

  const indeg = {};
  const depth = {};
  for (const id of nodes.keys()) {
    indeg[id] = 0;
    depth[id] = 0;
  }
  for (const e of edges) {
    indeg[e.to] = (indeg[e.to] || 0) + 1;
  }

  const queue = Object.keys(indeg).filter((k) => indeg[k] === 0);
  while (queue.length) {
    const cur = queue.shift();
    const outgoing = edges.filter((e) => e.from === cur);
    for (const e of outgoing) {
      depth[e.to] = Math.max(depth[e.to], depth[cur] + 1);
      indeg[e.to] -= 1;
      if (indeg[e.to] === 0) {
        queue.push(e.to);
      }
    }
  }

  const layers = {};
  for (const id of nodes.keys()) {
    const d = depth[id] || 0;
    if (!layers[d]) {
      layers[d] = [];
    }
    layers[d].push(id);
  }

  const layerKeys = Object.keys(layers).map(Number).sort((a, b) => a - b);
  const nodeW = 220;
  const nodeH = 54;
  const hGap = 70;
  const vGap = 34;
  const padding = 30;

  const maxCols = Math.max(...layerKeys.map((k) => layers[k].length), 1);
  const width = padding * 2 + maxCols * nodeW + (maxCols - 1) * hGap;
  const height = padding * 2 + layerKeys.length * nodeH + (layerKeys.length - 1) * vGap + 70;

  const positions = {};
  layerKeys.forEach((k, row) => {
    const arr = layers[k];
    const rowWidth = arr.length * nodeW + (arr.length - 1) * hGap;
    const startX = (width - rowWidth) / 2;
    arr.forEach((id, col) => {
      positions[id] = {
        x: startX + col * (nodeW + hGap),
        y: padding + row * (nodeH + vGap) + 50,
      };
    });
  });

  let svg = '';
  svg += `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`;
  svg += '<defs><marker id="arrow" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="#4a6785"/></marker></defs>';
  svg += '<rect x="0" y="0" width="100%" height="100%" fill="#f8fbff"/>';
  svg += `<text x="${width / 2}" y="30" text-anchor="middle" font-family="Tahoma" font-size="18" font-weight="700" fill="#16324f">${escapeXml(title)}</text>`;

  for (const e of edges) {
    const p1 = positions[e.from];
    const p2 = positions[e.to];
    if (!p1 || !p2) continue;
    const x1 = p1.x + nodeW / 2;
    const y1 = p1.y + nodeH;
    const x2 = p2.x + nodeW / 2;
    const y2 = p2.y;
    svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#4a6785" stroke-width="2" marker-end="url(#arrow)"/>`;
  }

  for (const id of nodes.keys()) {
    const n = nodes.get(id);
    const p = positions[id];
    if (!p) continue;

    if (n.shape === 'round') {
      svg += `<rect x="${p.x}" y="${p.y}" rx="26" ry="26" width="${nodeW}" height="${nodeH}" fill="#eef6ff" stroke="#7fa9d1"/>`;
    } else if (n.shape === 'diamond') {
      const cx = p.x + nodeW / 2;
      const cy = p.y + nodeH / 2;
      const hw = nodeW / 2;
      const hh = nodeH / 2;
      const pts = `${cx} ${cy - hh} ${cx + hw} ${cy} ${cx} ${cy + hh} ${cx - hw} ${cy}`;
      svg += `<polygon points="${pts}" fill="#fff7e9" stroke="#d09a48"/>`;
    } else {
      svg += `<rect x="${p.x}" y="${p.y}" rx="10" ry="10" width="${nodeW}" height="${nodeH}" fill="#ffffff" stroke="#7fa9d1"/>`;
    }

    svg += `<text x="${p.x + nodeW / 2}" y="${p.y + nodeH / 2 + 6}" text-anchor="middle" font-family="Tahoma" font-size="14" fill="#1b3a59">${escapeXml(n.label)}</text>`;
  }

  svg += '</svg>';
  return svg;
}

function seqSvg(content, title) {
  const lines = content.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const participants = [];
  const messages = [];

  for (const line of lines) {
    if (line.startsWith('sequenceDiagram')) continue;

    let m = line.match(/^(actor|participant)\s+([A-Za-z0-9_]+)\s+as\s+(.+)$/);
    if (m) {
      participants.push({ id: m[2], label: m[3] });
      continue;
    }

    m = line.match(/^([A-Za-z0-9_]+)\s*(-?>>|-->>|->>)\s*([A-Za-z0-9_]+)\s*:\s*(.+)$/);
    if (m) {
      messages.push({ from: m[1], to: m[3], label: m[4], dashed: m[2].includes('--') });
    }
  }

  const width = Math.max(980, participants.length * 180 + 120);
  const headerH = 90;
  const rowH = 54;
  const height = headerH + messages.length * rowH + 80;

  const xPos = {};
  participants.forEach((p, i) => {
    xPos[p.id] = 80 + i * ((width - 160) / Math.max(participants.length - 1, 1));
  });

  let svg = '';
  svg += `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`;
  svg += '<defs><marker id="arrowSeq" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="#2a5c8f"/></marker></defs>';
  svg += '<rect x="0" y="0" width="100%" height="100%" fill="#f8fbff"/>';
  svg += `<text x="${width / 2}" y="30" text-anchor="middle" font-family="Tahoma" font-size="18" font-weight="700" fill="#16324f">${escapeXml(title)}</text>`;

  participants.forEach((p) => {
    const x = xPos[p.id];
    svg += `<rect x="${x - 60}" y="45" width="120" height="32" rx="8" ry="8" fill="#ffffff" stroke="#7fa9d1"/>`;
    svg += `<text x="${x}" y="66" text-anchor="middle" font-family="Tahoma" font-size="13" fill="#1b3a59">${escapeXml(p.label)}</text>`;
    svg += `<line x1="${x}" y1="80" x2="${x}" y2="${height - 20}" stroke="#8aa8c6" stroke-dasharray="5,5"/>`;
  });

  messages.forEach((m, i) => {
    const y = headerH + i * rowH;
    const x1 = xPos[m.from];
    const x2 = xPos[m.to];
    if (x1 == null || x2 == null) return;
    const dash = m.dashed ? ' stroke-dasharray="6,4"' : '';
    svg += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#2a5c8f" stroke-width="2"${dash} marker-end="url(#arrowSeq)"/>`;
    svg += `<text x="${(x1 + x2) / 2}" y="${y - 8}" text-anchor="middle" font-family="Tahoma" font-size="12" fill="#1b3a59">${escapeXml(m.label)}</text>`;
  });

  svg += '</svg>';
  return svg;
}

const files = fs.readdirSync(sourceDir).filter((f) => f.endsWith('.mmd'));

for (const file of files) {
  const sourcePath = path.join(sourceDir, file);
  const outPath = path.join(outputDir, file.replace(/\.mmd$/i, '.svg'));
  const content = fs.readFileSync(sourcePath, 'utf8');
  const title = file.replace(/\.mmd$/i, '').replace(/_/g, ' ');

  let svg;
  if (content.includes('sequenceDiagram')) {
    svg = seqSvg(content, title);
  } else {
    svg = flowSvg(content, title);
  }

  fs.writeFileSync(outPath, svg, 'utf8');
}

console.log(`Generated ${files.length} SVG files in ${outputDir}`);
