/*
 * Course concept visuals.
 * Each day has one labelled diagram (inline SVG) and one short caption.
 * The week accent comes from CSS variables, so a diagram matches its week.
 */
(() => {
  'use strict';

  const INK = '#20283A';
  const INK2 = '#465167';
  const MUTED = '#5E6678';
  const PAPER = '#FFFDF9';
  const MONO = "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace";

  const T = {
    accent: { soft: 'var(--accent-soft)', tint: 'var(--accent-tint)', line: 'var(--accent)', deep: 'var(--accent-deep)' },
    amber: { soft: '#FFEFC7', tint: '#FFF9EC', line: '#D99A1A', deep: '#7A5208' },
    mint: { soft: '#D6F4EA', tint: '#EEFAF6', line: '#1AA98D', deep: '#0B5B4C' },
    sky: { soft: '#DCEAFF', tint: '#F0F6FF', line: '#4A8DE8', deep: '#1D4D94' },
    lilac: { soft: '#EBE4FF', tint: '#F7F4FF', line: '#7B5EE6', deep: '#47348F' },
    rose: { soft: '#FFE0EC', tint: '#FFF3F8', line: '#CF4B84', deep: '#852652' },
    coral: { soft: '#FFE1D8', tint: '#FFF2ED', line: '#F0644B', deep: '#9B3526' },
    red: { soft: '#FFE3DA', tint: '#FFF6F3', line: '#D9533B', deep: '#8A2F1B' },
    gray: { soft: '#F1ECE4', tint: '#FBF8F3', line: '#C9BEAF', deep: '#465167' },
  };

  const r = (n) => Math.round(n * 10) / 10;
  const tone = (t) => (typeof t === 'string' ? (T[t] || T.accent) : t);
  const esc = (value) => String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  function txt(x, y, s, o = {}) {
    const size = o.size || 13;
    const weight = o.weight || 600;
    const fill = o.fill || INK;
    const anchor = o.anchor || 'start';
    const attrs = [`x="${r(x)}"`, `y="${r(y)}"`, `font-size="${size}"`, `font-weight="${weight}"`, `fill="${fill}"`, `text-anchor="${anchor}"`];
    if (o.ls) attrs.push(`letter-spacing="${o.ls}"`);
    if (o.opacity != null) attrs.push(`opacity="${o.opacity}"`);
    if (o.style) attrs.push(`font-style="${o.style}"`);
    if (o.family) attrs.push(`font-family="${o.family}"`);
    return `<text ${attrs.join(' ')}>${esc(s)}</text>`;
  }

  function textBlock(x, y, w, h, items, align = 'left', padX = 14) {
    const blocks = items.filter(Boolean).map((it) => {
      const size = it.size || 13;
      return { ...it, size, lh: size * 1.26 };
    });
    const total = blocks.reduce((sum, it) => sum + (it.gap || 0) + it.lh, 0);
    let top = y + (h - total) / 2;
    const cx = x + w / 2;
    let out = '';
    blocks.forEach((it) => {
      top += it.gap || 0;
      const bx = align === 'center' ? cx : x + padX;
      out += txt(bx, top + it.lh * 0.78, it.t, {
        size: it.size,
        weight: it.weight || 600,
        fill: it.fill || INK2,
        anchor: align === 'center' ? 'middle' : 'start',
        ls: it.ls,
        style: it.style,
        family: it.family,
      });
      top += it.lh;
    });
    return out;
  }

  function node(x, y, w, h, title, sub = '', t = 'accent', o = {}) {
    const c = tone(t);
    const solid = Boolean(o.solid);
    const items = [];
    (Array.isArray(title) ? title : [title]).forEach((line, i) => {
      items.push({ t: line, size: o.size || 14.2, weight: 700, fill: solid ? '#FFFFFF' : (o.titleFill || INK), gap: i ? 1 : 0 });
    });
    (Array.isArray(sub) ? sub : (sub ? [sub] : [])).forEach((line, i) => {
      items.push({ t: line, size: o.subSize || 11.5, weight: 500, fill: solid ? 'rgba(255,255,255,.9)' : (o.subFill || INK2), gap: i ? 1 : 4 });
    });
    const dash = o.dashed ? ' stroke-dasharray="6 5"' : '';
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx || 16}" fill="${solid ? c.deep : (o.fill || c.tint)}" stroke="${o.stroke || (solid ? c.deep : c.line)}" stroke-width="${o.sw || 1.6}"${dash}/>`
      + textBlock(x, y, w, h, items, 'center', 6);
  }

  function card(x, y, w, h, kicker, title, sub = '', t = 'accent', o = {}) {
    const c = tone(t);
    const solid = Boolean(o.solid);
    const items = [];
    if (kicker) items.push({ t: kicker, size: o.kickerSize || 10, weight: 800, fill: solid ? 'rgba(255,255,255,.88)' : c.deep, ls: 1.05 });
    (Array.isArray(title) ? title : [title]).forEach((line, i) => {
      items.push({ t: line, size: o.size || 14.2, weight: 700, fill: solid ? '#FFFFFF' : INK, gap: (kicker || i) ? 5 : 0 });
    });
    (Array.isArray(sub) ? sub : (sub ? [sub] : [])).forEach((line, i) => {
      items.push({ t: line, size: o.subSize || 11.8, weight: 500, fill: solid ? 'rgba(255,255,255,.9)' : INK2, gap: i ? 1 : 4 });
    });
    const dash = o.dashed ? ' stroke-dasharray="6 5"' : '';
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx || 16}" fill="${solid ? c.deep : (o.fill || c.tint)}" stroke="${o.stroke || (solid ? c.deep : c.line)}" stroke-width="${o.sw || 1.6}"${dash}/>`
      + textBlock(x, y, w, h, items, 'left', o.pad || 14);
  }

  function chip(x, y, w, h, label, t = 'gray', o = {}) {
    const c = tone(t);
    const solid = Boolean(o.solid);
    const fill = o.fill || (solid ? c.deep : c.soft);
    const fillText = o.textFill || (solid ? '#FFFFFF' : c.deep);
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx || h / 2}" fill="${fill}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="1.4"` : ''}/>`
      + textBlock(x, y, w, h, [{ t: label, size: o.size || 11.5, weight: 700, fill: fillText, ls: o.ls }], 'center', 6);
  }

  function lane(x, y, w, h, label, t = 'gray', o = {}) {
    const c = tone(t);
    const dash = o.solid ? '' : ' stroke-dasharray="7 6"';
    let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx || 20}" fill="${o.fill || c.tint}" fill-opacity="${o.fillOpacity != null ? o.fillOpacity : 0.6}" stroke="${o.stroke || c.line}" stroke-width="${o.sw || 1.6}"${dash}/>`;
    if (label) out += txt(x + 13, y + 21, label, { size: 10.2, weight: 800, fill: c.deep, ls: 1.0 });
    if (o.right) out += txt(x + w - 13, y + 21, o.right, { size: 10.2, weight: 800, fill: c.deep, anchor: 'end', ls: 0.6 });
    return out;
  }

  function db(x, y, w, h, title, sub = '', t = 'sky') {
    const c = tone(t);
    const cx = x + w / 2;
    const ry = 11;
    const top = y + ry;
    const bot = y + h - ry;
    const d = `M ${x} ${top} L ${x} ${bot} A ${w / 2} ${ry} 0 0 0 ${x + w} ${bot} L ${x + w} ${top}`;
    const items = [{ t: title, size: 14, weight: 700, fill: INK }];
    if (sub) items.push({ t: sub, size: 11.3, weight: 500, fill: INK2, gap: 3 });
    return `<path d="${d}" fill="${c.tint}" stroke="${c.line}" stroke-width="1.6"/><ellipse cx="${cx}" cy="${top}" rx="${w / 2}" ry="${ry}" fill="${c.soft}" stroke="${c.line}" stroke-width="1.6"/>`
      + textBlock(x, top, w, h - ry, items, 'center', 8);
  }

  function segs(x, y, w, h, parts) {
    const gap = 4;
    const total = parts.reduce((s, p) => s + (p.w || 1), 0);
    let cx = x;
    let out = '';
    parts.forEach((p) => {
      const c = tone(p.tone || 'gray');
      const pw = (w - gap * (parts.length - 1)) * ((p.w || 1) / total);
      out += `<rect x="${r(cx)}" y="${y}" width="${r(pw)}" height="${h}" rx="9" fill="${c.soft}" stroke="${c.line}" stroke-width="1.3"/>`;
      out += txt(cx + pw / 2, y + h / 2 + 3.8, p.t, { size: p.size || 10.8, weight: 700, fill: c.deep, anchor: 'middle' });
      cx += pw + gap;
    });
    return out;
  }

  function arrowHead(x, y, angle, color, size = 8) {
    const back = angle + Math.PI;
    const a1 = back + 0.46;
    const a2 = back - 0.46;
    const p1 = `${r(x + Math.cos(a1) * size)} ${r(y + Math.sin(a1) * size)}`;
    const p2 = `${r(x + Math.cos(a2) * size)} ${r(y + Math.sin(a2) * size)}`;
    return `<path d="M ${r(x)} ${r(y)} L ${p1} L ${p2} Z" fill="${color}"/>`;
  }

  function labelBubble(cx, cy, label, t = 'gray', anchor = 'middle') {
    const c = tone(t);
    const w = label.length * 6.2 + 16;
    const h = 20;
    const left = anchor === 'middle' ? cx - w / 2 : cx;
    return `<rect x="${r(left)}" y="${r(cy - h / 2)}" width="${r(w)}" height="${h}" rx="10" fill="${PAPER}" stroke="${c.line}" stroke-width="1.2" stroke-opacity=".6"/>`
      + txt(left + w / 2, cy + 3.9, label, { size: 11, weight: 700, fill: c.deep, anchor: 'middle' });
  }

  function arrow(x1, y1, x2, y2, o = {}) {
    const color = o.color || (o.tone ? tone(o.tone).deep : '#5E6678');
    const w = o.width || 2.2;
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const head = o.head || 8;
    const sx2 = x2 - Math.cos(angle) * head * 0.72;
    const sy2 = y2 - Math.sin(angle) * head * 0.72;
    let out = `<line x1="${r(x1)}" y1="${r(y1)}" x2="${r(sx2)}" y2="${r(sy2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${o.dashed ? ' stroke-dasharray="6 5"' : ''}/>`
      + arrowHead(x2, y2, angle, color, head);
    if (o.label) {
      const horizontal = Math.abs(x2 - x1) >= Math.abs(y2 - y1);
      const mx = o.lx != null ? o.lx : (x1 + x2) / 2;
      const my = o.ly != null ? o.ly : (y1 + y2) / 2 + (horizontal ? (o.ldy != null ? o.ldy : -15) : 0);
      if (!horizontal && o.ly == null) {
        out += labelBubble(mx + (o.ldx != null ? o.ldx : 14), my + (o.ldy || 0), o.label, o.labelTone || o.tone || 'gray', 'start');
      } else {
        out += labelBubble(mx + (o.ldx || 0), my, o.label, o.labelTone || o.tone || 'gray', 'middle');
      }
    }
    return out;
  }

  function poly(points, o = {}) {
    const color = o.color || (o.tone ? tone(o.tone).deep : '#5E6678');
    const w = o.width || 2.2;
    const n = points.length;
    const [ax, ay] = points[n - 2];
    const [bx, by] = points[n - 1];
    const angle = Math.atan2(by - ay, bx - ax);
    const head = o.head || 8;
    const ex = bx - Math.cos(angle) * head * 0.72;
    const ey = by - Math.sin(angle) * head * 0.72;
    const d = `M ${points.slice(0, n - 1).map((p) => `${r(p[0])} ${r(p[1])}`).join(' L ')} L ${r(ex)} ${r(ey)}`;
    let out = `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o.dashed ? ' stroke-dasharray="6 5"' : ''}/>`
      + arrowHead(bx, by, angle, color, head);
    if (o.label) out += labelBubble(o.lx != null ? o.lx : (ax + bx) / 2, o.ly != null ? o.ly : (ay + by) / 2 - 15, o.label, o.labelTone || o.tone || 'gray', 'middle');
    return out;
  }

  function curve(x1, y1, cx, cy, x2, y2, o = {}) {
    const color = o.color || (o.tone ? tone(o.tone).deep : '#5E6678');
    const w = o.width || 2.2;
    const angle = Math.atan2(y2 - cy, x2 - cx);
    const head = o.head || 8;
    const ex = x2 - Math.cos(angle) * head * 0.72;
    const ey = y2 - Math.sin(angle) * head * 0.72;
    const d = `M ${r(x1)} ${r(y1)} Q ${r(cx)} ${r(cy)} ${r(ex)} ${r(ey)}`;
    let out = `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${o.dashed ? ' stroke-dasharray="6 5"' : ''}/>`
      + arrowHead(x2, y2, angle, color, head);
    if (o.label) out += labelBubble(o.lx != null ? o.lx : cx, o.ly != null ? o.ly : cy + 4, o.label, o.labelTone || o.tone || 'gray', 'middle');
    return out;
  }

  function badge(x, y, kind = 'check', t = 'mint', o = {}) {
    const c = tone(t);
    const rad = o.r || 11;
    let glyph = '';
    if (kind === 'check') glyph = `<path d="M ${r(x - rad * 0.42)} ${r(y + rad * 0.02)} l ${r(rad * 0.3)} ${r(rad * 0.32)} l ${r(rad * 0.58)} ${r(-rad * 0.66)}" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
    else if (kind === 'x') glyph = `<path d="M ${r(x - rad * 0.36)} ${r(y - rad * 0.36)} L ${r(x + rad * 0.36)} ${r(y + rad * 0.36)} M ${r(x + rad * 0.36)} ${r(y - rad * 0.36)} L ${r(x - rad * 0.36)} ${r(y + rad * 0.36)}" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>`;
    else if (kind === '!') glyph = `<path d="M ${x} ${r(y - rad * 0.44)} V ${r(y + rad * 0.08)}" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/><circle cx="${x}" cy="${r(y + rad * 0.44)}" r="1.5" fill="#FFFFFF"/>`;
    return `<circle cx="${x}" cy="${y}" r="${rad}" fill="${c.deep}" stroke="${PAPER}" stroke-width="2"/>${glyph}`;
  }

  function vis(title, label, caption, body) {
    return {
      title,
      label,
      caption,
      svg: `<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${body}</svg>`,
    };
  }

  const D = {};

  // =====================================================================
  // Week 1 — Systems and Networks
  // =====================================================================

  D[1] = vis(
    'Parts, boundaries, and a purpose',
    'A hungry user sends an order into a bounded lunch service. Order, Kitchen, and Tray plus note sit inside the boundary, and lunch is delivered outside it. A failure note says the courier never arrives.',
    'A diagram shows boxes. A system adds **boundaries, interfaces, and a purpose** — and names what can go wrong.',
    `${lane(116, 54, 322, 188, 'BOUNDARY · LUNCH SERVICE', 'accent')}
    ${node(10, 118, 92, 62, 'Hungry user', '', 'gray', { size: 12.8 })}
    ${node(128, 118, 86, 62, 'Order', 'request', 'amber', { size: 13.5, subSize: 11 })}
    ${node(234, 118, 88, 62, 'Kitchen', 'cooks', 'coral', { size: 13.5, subSize: 11 })}
    ${node(342, 118, 84, 62, 'Tray + note', 'handoff', 'sky', { size: 12.2, subSize: 11 })}
    ${arrow(102, 149, 128, 149, { tone: 'gray' })}
    ${arrow(214, 149, 234, 149, { tone: 'gray' })}
    ${arrow(322, 149, 342, 149, { tone: 'gray' })}
    ${node(458, 118, 90, 62, 'Lunch', 'delivered', 'mint', { size: 14, subSize: 11 })}
    ${arrow(426, 149, 458, 149, { tone: 'mint', label: 'out', labelTone: 'gray', ly: 133 })}
    ${chip(150, 258, 260, 28, 'Failure: courier never arrives', 'red')}`,
  );

  D[2] = vis(
    'A protocol is a promise in motion',
    'A client and server exchange four ordered messages: request, challenge, proof, and OK. Two notes below give an error rule and three states.',
    'A protocol fixes **who speaks, what they say, in what order, and what happens on error**. One message is never enough.',
    `${node(56, 20, 128, 44, 'Client', '', 'sky', { size: 15 })}
    ${node(376, 20, 128, 44, 'Server', '', 'accent', { size: 15 })}
    <line x1="120" y1="66" x2="120" y2="236" stroke="${T.gray.line}" stroke-width="2" stroke-dasharray="5 6"/>
    <line x1="440" y1="66" x2="440" y2="236" stroke="${T.gray.line}" stroke-width="2" stroke-dasharray="5 6"/>
    ${arrow(120, 92, 440, 92, { tone: 'sky', label: '1 · REQUEST' })}
    ${arrow(440, 130, 120, 130, { tone: 'accent', label: '2 · CHALLENGE' })}
    ${arrow(120, 168, 440, 168, { tone: 'sky', label: '3 · PROOF' })}
    ${arrow(440, 206, 120, 206, { tone: 'mint', label: '4 · OK' })}
    ${chip(28, 254, 238, 30, 'Error rule: no reply in 3 s → fail', 'red')}
    ${chip(294, 254, 238, 30, 'States: waiting → check → done', 'amber')}`,
  );

  D[3] = vis(
    'A name, an address, and a port',
    'A name, api.example.com, is turned by DNS into an address, 203.0.113.10, and port 443 picks the web program. Two notes say a name can change its address and one address runs many programs.',
    'A **name** is for people. An **address** finds the machine. A **port** picks the program on that machine.',
    `${node(20, 70, 142, 90, 'Name', ['api.example.com', 'for people'], 'amber', { size: 16, subSize: 11.6 })}
    ${node(209, 70, 142, 90, 'Address', ['203.0.113.10', 'finds the machine'], 'sky', { size: 16, subSize: 11.6 })}
    ${node(398, 70, 142, 90, 'Port', ['443', 'picks the program'], 'mint', { size: 16, subSize: 11.6 })}
    ${arrow(162, 115, 209, 115, { tone: 'sky', label: 'DNS lookup', ldy: -17 })}
    ${arrow(351, 115, 398, 115, { tone: 'mint', label: 'IP + port', ldy: -17 })}
    ${card(20, 194, 250, 78, 'REMEMBER', 'A name can change its address', 'DNS returns the latest mapping', 'amber', { size: 13.8 })}
    ${card(290, 194, 250, 78, 'REMEMBER', 'One address, many programs', 'The port picks which one answers', 'mint', { size: 13.8 })}`,
  );

  D[4] = vis(
    'Sequence numbers, ACKs, and retries',
    'A sender and receiver timeline shows data 1 delivered with ACK 1. Data 2 is lost, the receiver repeats ACK 1, the sender retries data 2, and ACK 2 completes the in-order stream 1, 2, 3.',
    'TCP adds **sequence numbers, acknowledgments, and retransmission**. It promises order, not speed or a deadline.',
    `${node(36, 14, 120, 40, 'Sender', '', 'sky', { size: 14.5 })}
    ${node(404, 14, 120, 40, 'Receiver', '', 'mint', { size: 14.5 })}
    <line x1="96" y1="58" x2="96" y2="276" stroke="${T.gray.line}" stroke-width="2" stroke-dasharray="5 6"/>
    <line x1="464" y1="58" x2="464" y2="276" stroke="${T.gray.line}" stroke-width="2" stroke-dasharray="5 6"/>
    ${arrow(96, 92, 464, 92, { tone: 'sky', label: '1 · DATA' })}
    ${arrow(464, 126, 96, 126, { tone: 'mint', label: 'ACK 1' })}
    ${arrow(96, 160, 300, 160, { tone: 'red', dashed: true, label: '2 · DATA lost', labelTone: 'red' })}
    ${badge(318, 160, 'x', 'red')}
    ${arrow(464, 196, 96, 196, { tone: 'mint', label: 'ACK 1 again' })}
    ${arrow(96, 230, 464, 230, { tone: 'amber', label: 'retry 2 · DATA' })}
    ${arrow(464, 264, 96, 264, { tone: 'mint', label: 'ACK 2 → stream: 1, 2, 3' })}`,
  );

  D[5] = vis(
    'A request goes in, a response comes out',
    'A browser or curl sends GET / to a server listening on port 8080, and gets back 200 OK with Content-Length and an HTML body. A note says GET /missing returns 404.',
    'HTTP is a **request and a reply**. A server listens on a port and answers with a status code, headers, and a body.',
    `${card(14, 66, 132, 142, 'CLIENT', ['Browser', 'or curl'], 'sends a request', 'sky', { size: 14.5, pad: 13 })}
    ${arrow(146, 104, 246, 104, { tone: 'sky', label: 'GET /', ldy: -16 })}
    ${arrow(246, 178, 146, 178, { tone: 'mint', label: '200 OK', ldy: -16 })}
    ${node(246, 66, 158, 142, 'Server', ['listens on :8080', 'answers each request'], 'accent', { size: 16, subSize: 11.6 })}
    ${lane(424, 54, 122, 188, 'REPLY', 'mint')}
    ${chip(436, 86, 98, 32, '200 OK', 'mint', { solid: true })}
    ${chip(436, 130, 98, 32, 'Content-Length', 'amber', { size: 10.6 })}
    ${chip(436, 174, 98, 32, 'HTML body', 'sky')}
    ${chip(24, 252, 200, 28, 'GET /missing → 404', 'red')}
    ${chip(240, 252, 206, 28, 'Every request is logged', 'gray')}`,
  );

  // =====================================================================
  // Week 2 — Code, Data, and State
  // =====================================================================

  D[6] = vis(
    'A recipe and a cooking session',
    'A program, notes.py on disk, is started by the operating system and becomes a running process with a PID, memory, state, and CPU time.',
    'The program is the recipe. The process is the cooking session: it has an **ID, memory, and a turn on the CPU** from the operating system.',
    `${card(16, 92, 160, 96, 'PROGRAM', 'Code on disk', 'notes.py · not running', 'amber', { size: 14.2, pad: 13 })}
    ${arrow(176, 140, 244, 140, { tone: 'gray', label: 'OS starts it', ldy: 23, labelTone: 'gray' })}
    ${lane(244, 44, 228, 190, 'PROCESS · RUNNING', 'mint')}
    ${chip(260, 86, 94, 36, 'PID 4821', 'sky')}
    ${chip(368, 86, 92, 36, 'Memory', 'amber')}
    ${chip(260, 136, 94, 36, 'State', 'rose')}
    ${chip(368, 136, 92, 36, 'CPU turn', 'mint')}
    ${txt(358, 194, 'The OS schedules it', { size: 11.2, weight: 500, fill: INK2, anchor: 'middle' })}
    ${txt(358, 210, 'and protects its memory.', { size: 11.2, weight: 500, fill: INK2, anchor: 'middle' })}
    ${txt(280, 266, 'When the process ends, its memory is gone. Files remain.', { size: 11.8, weight: 600, fill: MUTED, anchor: 'middle' })}`,
  );

  D[7] = vis(
    'Files outlive processes',
    'Process A writes a line to notes.jsonl on disk. Process A ends and its memory is gone, but the file stays and Process B reads it. A note mentions a recovery rule for half-written lines.',
    'Memory disappears when a process ends. A **file outlives it** — so choose a simple format and a rule for half-written lines.',
    `${card(20, 40, 160, 88, 'PROCESS A', 'Writes a line', 'one JSON object', 'sky', { size: 14, pad: 12 })}
    ${arrow(180, 84, 236, 84, { tone: 'amber', label: 'write' })}
    ${db(236, 34, 128, 128, 'notes.jsonl', ['one line', 'one note'], 'amber')}
    ${arrow(364, 84, 404, 84, { tone: 'mint', label: 'read' })}
    ${card(404, 40, 140, 88, 'PROCESS B', 'Reads it', 'new run, same file', 'mint', { size: 14, pad: 12 })}
    ${lane(20, 184, 520, 96, 'THE POINT', 'gray')}
    ${chip(36, 222, 190, 34, 'Process ends → memory gone', 'red', { size: 11.2 })}
    ${arrow(232, 239, 258, 239, { tone: 'mint' })}
    ${chip(264, 222, 258, 34, 'File remains for the next process', 'mint', { size: 11.4 })}
    ${txt(280, 270, 'Bad line? Skip it, warn on stderr, keep reading the rest.', { size: 11, weight: 500, fill: INK2, anchor: 'middle' })}`,
  );

  D[8] = vis(
    'Tables, keys, and a query',
    'A notes table with rows 1, 2, and 3 points to a SQL query selecting title from notes where id equals 3, which returns one row. Two notes explain primary and foreign keys.',
    'Tables hold rows. Keys link them. **SQL lets you say what you want**; the database chooses how to find it.',
    `<rect x="16" y="42" width="180" height="162" rx="16" fill="${T.sky.tint}" stroke="${T.sky.line}" stroke-width="1.6"/>
    ${txt(30, 66, 'TABLE · notes', { size: 10, weight: 800, fill: T.sky.deep, ls: 1.05 })}
    ${txt(30, 93, 'id', { size: 10.5, weight: 800, fill: MUTED, ls: 0.5 })}
    ${txt(68, 93, 'title', { size: 10.5, weight: 800, fill: MUTED, ls: 0.5 })}
    <line x1="28" y1="101" x2="184" y2="101" stroke="${T.sky.line}" stroke-width="1.2" opacity=".55"/>
    ${['1|Grocery list', '2|TCP notes', '3|Index test'].map((row, i) => {
      const [id, title] = row.split('|');
      const yy = 125 + i * 26;
      const hot = i === 2;
      return `${hot ? `<rect x="24" y="${yy - 16}" width="164" height="24" rx="8" fill="${T.amber.soft}"/>` : ''}${txt(30, yy, id, { size: 12, weight: 700, fill: hot ? T.amber.deep : INK2 })}${txt(68, yy, title, { size: 12, weight: hot ? 700 : 500, fill: hot ? INK : INK2 })}${i < 2 ? `<line x1="28" y1="${yy + 9}" x2="184" y2="${yy + 9}" stroke="${T.sky.line}" stroke-width="1" opacity=".35"/>` : ''}`;
    }).join('')}
    ${arrow(196, 128, 220, 128, { tone: 'gray' })}
    <rect x="220" y="86" width="140" height="86" rx="16" fill="${INK}"/>
    ${txt(234, 112, 'SELECT title', { size: 11.2, weight: 600, fill: '#F7F1E7', family: MONO })}
    ${txt(234, 132, 'FROM notes', { size: 11.2, weight: 600, fill: '#F7F1E7', family: MONO })}
    ${txt(234, 152, 'WHERE id = 3', { size: 11.2, weight: 600, fill: '#FFD48A', family: MONO })}
    ${arrow(360, 128, 390, 128, { tone: 'gray' })}
    ${card(390, 60, 154, 112, 'RESULT', '1 row', ['"Index test"'], 'mint', { size: 16, pad: 14 })}
    ${node(16, 222, 254, 58, 'Primary key: id', 'identifies each note', 'sky', { size: 13.8, subSize: 11.4 })}
    ${node(290, 222, 254, 58, 'Foreign key: note_id', 'links a tag to a note', 'amber', { size: 13.8, subSize: 11.4 })}`,
  );

  D[9] = vis(
    'An index is a trade: faster reads, costlier writes',
    'Without an index, a query reads every row. With an index, a lookup jumps to the matching row. Below, three cost cards say reads get faster, writes do extra work, and space is used.',
    'An index is a lookup structure: **reads get faster, but every write and every extra byte pay for it**. Measure before you believe.',
    `${lane(16, 30, 250, 162, 'WITHOUT INDEX · SLOW', 'red')}
    ${txt(32, 88, 'Reads every row: 1 → 10,000', { size: 12.3, weight: 600, fill: INK2 })}
    ${Array.from({ length: 8 }, (_, i) => `<rect x="${32 + i * 27}" y="112" width="22" height="22" rx="6" fill="${T.red.soft}" stroke="${T.red.line}" stroke-width="1.2"/>`).join('')}
    ${txt(32, 164, 'Cost grows with table size.', { size: 11.5, weight: 500, fill: T.red.deep })}
    ${lane(294, 30, 250, 162, 'WITH INDEX · FAST', 'mint')}
    ${txt(310, 82, 'Lookup structure', { size: 11.5, weight: 700, fill: INK2 })}
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="310" y="${92 + i * 15}" width="62" height="12" rx="5" fill="${i === 2 ? T.mint.deep : T.mint.soft}" stroke="${T.mint.line}" stroke-width="1.1"/>`).join('')}
    ${arrow(374, 133, 406, 133, { tone: 'mint' })}
    ${node(410, 112, 116, 42, 'Row 8', '', 'mint', { size: 13.2 })}
    ${txt(310, 181, 'Skip rows that cannot match.', { size: 11.3, weight: 500, fill: T.mint.deep })}
    ${card(16, 214, 164, 62, 'READS', 'Faster', '', 'mint', { size: 14.5 })}
    ${card(198, 214, 164, 62, 'WRITES', 'Extra work', '', 'amber', { size: 14.5 })}
    ${card(380, 214, 164, 62, 'SPACE', 'More used', '', 'sky', { size: 14.5 })}`,
  );

  D[10] = vis(
    'Tests are executable claims',
    'Three passing test cards cover a normal case, add two plus two equals four, an edge case with an empty list, and a failure case with bad JSON returning 400. A broken line makes a test fail, then the fix makes it pass.',
    'A test is a claim the computer checks for you. Cover the **normal path, the edge, and the failure path**, and break a line on purpose to see a test fail.',
    `${card(18, 36, 164, 92, 'NORMAL CASE', 'add(2, 2) == 4', 'passes', 'mint', { size: 13.6, pad: 12 })}
    ${badge(164, 52, 'check', 'mint')}
    ${card(198, 36, 164, 92, 'EDGE CASE', '[] gives []', 'passes', 'sky', { size: 13.6, pad: 12 })}
    ${badge(344, 52, 'check', 'sky')}
    ${card(378, 36, 164, 92, 'FAILURE CASE', 'bad JSON → 400', 'passes', 'amber', { size: 13.6, pad: 12 })}
    ${badge(524, 52, 'check', 'amber')}
    <rect x="18" y="154" width="324" height="74" rx="16" fill="${INK}"/>
    ${txt(34, 180, '# break one line on purpose', { size: 10.6, weight: 600, fill: '#FFD48A', family: MONO })}
    ${txt(34, 204, 'return a + b', { size: 11.6, weight: 600, fill: '#F7F1E7', family: MONO })}
    ${txt(150, 204, '→', { size: 12, weight: 600, fill: '#9AA4B5' })}
    ${txt(170, 204, 'return a - b', { size: 11.6, weight: 600, fill: '#FF9C86', family: MONO })}
    ${node(364, 152, 178, 38, 'Test fails → caught', '', 'red', { size: 12.4 })}
    ${arrow(453, 190, 453, 204, { tone: 'mint' })}
    ${node(364, 206, 178, 38, 'Fix code → test passes', '', 'mint', { size: 12.4 })}
    ${txt(280, 264, 'Normal, edge, and failure. One test protects one clear behavior.', { size: 11.8, weight: 600, fill: MUTED, anchor: 'middle' })}`,
  );

  // =====================================================================
  // Week 3 — Software Design and Promises
  // =====================================================================

  D[11] = vis(
    'Before, after, and always',
    'Three promise boxes: a precondition before the call, a postcondition after it, and an invariant that always holds. A wish is vague; a spec is a testable promise.',
    'A specification states what must be true **before, after, and always**. A wish only names the happy path.',
    `${card(30, 34, 500, 58, 'PRECONDITION · BEFORE', 'Title is not empty and the body fits', '', 'sky', { size: 14.5, kickerSize: 10 })}
    ${card(30, 106, 500, 58, 'POSTCONDITION · AFTER', 'A note with a new id is saved', '', 'mint', { size: 14.5 })}
    ${card(30, 178, 500, 58, 'INVARIANT · ALWAYS', 'Every tag is linked to a real note', '', 'amber', { size: 14.5 })}
    ${chip(30, 252, 236, 32, 'A wish: "save a note"', 'red', { size: 12 })}
    ${chip(278, 252, 252, 32, 'A spec: a promise you can test', 'accent', { size: 12, solid: true })}`,
  );

  D[12] = vis(
    'One interface, swappable parts',
    'The API code calls a Storage interface with save, get, and list. Arrows show SQLite and an in-memory store both implementing that same interface.',
    'The interface is the promise. **Either implementation can change behind it** without breaking the caller.',
    `${card(14, 98, 138, 98, 'CALLER', 'API code', 'knows one promise', 'sky', { size: 14, pad: 13 })}
    ${arrow(152, 147, 208, 147, { tone: 'gray', label: 'save()', ldy: -16 })}
    ${card(208, 82, 168, 130, 'INTERFACE', 'Storage', ['save(note)', 'get(id)', 'list()'], 'accent', { solid: true, size: 18, subSize: 12.2 })}
    ${arrow(376, 112, 402, 96, { tone: 'amber' })}
    ${arrow(376, 180, 402, 200, { tone: 'mint' })}
    ${card(404, 62, 142, 68, 'IMPLEMENTATION', 'SQLite', 'real database', 'amber', { kickerSize: 10, size: 14, subSize: 11.4, pad: 11 })}
    ${card(404, 168, 142, 68, 'IMPLEMENTATION', 'In-memory', 'fast tests', 'mint', { kickerSize: 10, size: 14, subSize: 11.4, pad: 11 })}
    ${txt(292, 258, 'Same promise. Tests can use one copy; production uses the other.', { size: 11.8, weight: 600, fill: MUTED, anchor: 'middle' })}`,
  );

  D[13] = vis(
    'Small commits and safe branches',
    'A main line has three small commits: init, schema, and add note. An experiment branch splits off with try X and revert, then rejoins main. Two cards say a small commit is one claim you can undo and a branch is an experiment off the main line.',
    'Small commits are save points you can explain and reverse. **Branches let you try a risky idea** without touching the main line.',
    `<text x="20" y="148" font-size="10.2" font-weight="800" letter-spacing="1" fill="${T.gray.deep}">MAIN</text>
    <line x1="74" y1="122" x2="404" y2="122" stroke="${T.gray.line}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M 156 122 C 186 122 186 62 232 62 L 318 62 C 350 62 350 122 392 122" fill="none" stroke="${T.accent.line}" stroke-width="3" stroke-linecap="round"/>
    <text x="234" y="42" font-size="10.2" font-weight="800" letter-spacing="1" fill="${T.accent.deep}">EXPERIMENT BRANCH</text>
    ${[[80, 'init'], [164, 'schema'], [256, 'add note'], [400, 'main']].map(([x, label]) => `<circle cx="${x}" cy="122" r="9" fill="${T.accent.deep}" stroke="${PAPER}" stroke-width="2.5"/>${txt(x, 147, label, { size: 11.3, weight: 600, fill: INK2, anchor: 'middle' })}`).join('')}
    ${[[246, 'try X'], [306, 'revert']].map(([x, label]) => `<circle cx="${x}" cy="62" r="9" fill="${T.amber.deep}" stroke="${PAPER}" stroke-width="2.5"/>${txt(x, 88, label, { size: 11.3, weight: 700, fill: T.amber.deep, anchor: 'middle' })}`).join('')}
    ${card(24, 190, 250, 84, 'SMALL COMMIT', 'One claim you can undo', '', 'accent', { size: 14 })}
    ${card(286, 190, 250, 84, 'BRANCH', 'An experiment off to the side', '', 'mint', { size: 14 })}`,
  );

  D[14] = vis(
    'Every API operation has a shape',
    'POST /notes with headers and a JSON body reaches the API contract. The contract answers with a 201 success that returns the new note, or a 400 error for bad JSON.',
    'An API contract names the **inputs, the outputs, the errors, and the guarantees** other programs can rely on.',
    `${card(18, 84, 186, 132, 'REQUEST', 'POST /notes', ['method + path', 'headers + JSON body'], 'sky', { size: 17, subSize: 11.6 })}
    ${arrow(204, 150, 236, 150, { tone: 'gray' })}
    ${node(236, 108, 84, 84, 'API', ['contract', 'of promises'], 'accent', { solid: true, size: 18, subSize: 10.8 })}
    ${curve(320, 130, 328, 104, 340, 104, { tone: 'mint' })}
    ${curve(320, 170, 328, 202, 340, 202, { tone: 'red' })}
    ${card(340, 52, 204, 94, 'SUCCESS · 201', 'Returns the new note', 'id, title, body', 'mint', { size: 14, pad: 13 })}
    ${card(340, 160, 204, 94, 'ERROR · 400', 'Bad JSON rejected', 'clear message, no write', 'red', { size: 14, pad: 13 })}
    ${txt(280, 276, 'A contract is a promise other programs can build on.', { size: 11.8, weight: 600, fill: MUTED, anchor: 'middle' })}`,
  );

  D[15] = vis(
    'Review the assumptions, not the author',
    'The author sees what they meant on the left, the reviewer sees what the code actually does on the right, and three sticky notes between them ask about an empty title, timezones, and an ignored error. A card says to fix one assumption and add a regression test.',
    'Review asks what the code assumes. **Each hidden assumption becomes a fix or a test.**',
    `${card(18, 42, 162, 132, 'AUTHOR', 'What I meant', 'the happy path', 'sky', { size: 14.2, pad: 13 })}
    ${node(208, 38, 144, 46, 'Empty title?', '', 'amber', { size: 13 })}
    ${node(208, 98, 144, 46, 'Timezone?', '', 'sky', { size: 13 })}
    ${node(208, 158, 144, 46, 'Error ignored?', '', 'red', { size: 13 })}
    ${arrow(180, 108, 204, 108, { tone: 'gray' })}
    ${arrow(356, 108, 380, 108, { tone: 'gray' })}
    ${card(380, 42, 162, 132, 'REVIEWER', 'What it does', ['edge cases', 'hidden assumptions'], 'accent', { size: 14.2, pad: 13 })}
    ${card(18, 222, 524, 58, 'FIX + REGRESSION TEST', 'Fix one assumption and add a test to keep it fixed', '', 'mint', { size: 13.8 })}`,
  );

  // =====================================================================
  // Week 4 — Networked Service
  // =====================================================================

  D[16] = vis(
    'Each layer wraps the message',
    'One GET /notes request is wrapped four times: application data, then TCP header, then IP header, then a frame. The receiver unwraps the headers in reverse.',
    'Each layer **adds its own header** and hands the message down. The receiver removes the headers in reverse.',
    `${lane(18, 24, 524, 220, 'ONE HTTPS REQUEST · EACH LAYER ADDS A HEADER', 'accent')}
    ${txt(104, 80, 'Application', { size: 11.3, weight: 700, fill: T.sky.deep, anchor: 'end' })}
    ${segs(118, 58, 404, 34, [{ t: 'GET /notes', tone: 'sky', w: 1 }])}
    ${txt(104, 126, 'Transport', { size: 11.3, weight: 700, fill: T.lilac.deep, anchor: 'end' })}
    ${segs(118, 104, 404, 34, [{ t: 'TCP header', tone: 'sky', w: 1 }, { t: 'GET /notes', tone: 'gray', w: 2.9 }])}
    ${txt(104, 172, 'Network', { size: 11.3, weight: 700, fill: T.amber.deep, anchor: 'end' })}
    ${segs(118, 150, 404, 34, [{ t: 'IP header', tone: 'lilac', w: 1 }, { t: 'TCP header', tone: 'sky', w: 1 }, { t: 'GET /notes', tone: 'gray', w: 2.4 }])}
    ${txt(104, 218, 'Link', { size: 11.3, weight: 700, fill: T.rose.deep, anchor: 'end' })}
    ${segs(118, 196, 404, 34, [{ t: 'Frame', tone: 'amber', w: 0.9 }, { t: 'IP header', tone: 'lilac', w: 1 }, { t: 'TCP header', tone: 'sky', w: 1 }, { t: 'GET /notes', tone: 'gray', w: 2.2 }])}
    ${txt(280, 270, 'The receiver unwraps in reverse: Frame → IP → TCP → request.', { size: 11.8, weight: 600, fill: MUTED, anchor: 'middle' })}`,
  );

  D[17] = vis(
    'TCP delivers bytes, not messages',
    'A sender writes message A of 4 bytes, B of 5 bytes, and C of 3 bytes. TCP puts them into one byte pipe as A, B, C. The receiver reads chunk 1 as A plus half of B, and chunk 2 as the rest of B plus C.',
    'TCP delivers bytes, not messages. Your reader must use a rule — like a **length prefix** — to find where each message ends.',
    `${lane(18, 26, 524, 100, 'SENDER WRITES THREE MESSAGES', 'sky')}
    ${node(36, 62, 146, 44, 'Message A', '4 bytes', 'sky', { size: 13.4, subSize: 11 })}
    ${node(206, 62, 146, 44, 'Message B', '5 bytes', 'mint', { size: 13.4, subSize: 11 })}
    ${node(376, 62, 146, 44, 'Message C', '3 bytes', 'amber', { size: 13.4, subSize: 11 })}
    ${lane(18, 142, 524, 72, 'TCP PIPE · ONE CONTINUOUS BYTE STREAM', 'gray')}
    <rect x="34" y="174" width="160" height="26" rx="8" fill="${T.sky.soft}" stroke="${T.sky.line}" stroke-width="1.4"/>
    ${txt(114, 191, 'A · 4 bytes', { size: 11.2, weight: 700, fill: T.sky.deep, anchor: 'middle' })}
    <rect x="196" y="174" width="200" height="26" rx="8" fill="${T.mint.soft}" stroke="${T.mint.line}" stroke-width="1.4"/>
    ${txt(296, 191, 'B · 5 bytes', { size: 11.2, weight: 700, fill: T.mint.deep, anchor: 'middle' })}
    <rect x="398" y="174" width="120" height="26" rx="8" fill="${T.amber.soft}" stroke="${T.amber.line}" stroke-width="1.4"/>
    ${txt(458, 191, 'C · 3 bytes', { size: 11.2, weight: 700, fill: T.amber.deep, anchor: 'middle' })}
    ${card(18, 230, 252, 52, 'READ CHUNK 1', 'A + first half of B', '', 'rose', { size: 13.2, pad: 14 })}
    ${card(290, 230, 252, 52, 'READ CHUNK 2', 'Rest of B + C', '', 'rose', { size: 13.2, pad: 14 })}`,
  );

  D[18] = vis(
    'Every part of an HTTP message has a job',
    'A request with POST /notes, Content-Type, Content-Length, and a JSON body goes to the server. The response is 201 Created with a Location header and the new note. A failing request returns 400 Bad Request.',
    'Every HTTP message has parts, and each part has a job. **The same shapes repeat for success and for errors.**',
    `${card(14, 38, 234, 188, 'REQUEST', 'POST /notes', ['Content-Type: application/json', 'Content-Length: 23', '', '{ "title": "Buy milk" }'], 'sky', { size: 15.5, subSize: 11.1, pad: 13 })}
    ${arrow(248, 108, 312, 108, { tone: 'sky', label: 'request', ldy: -16 })}
    ${arrow(312, 190, 248, 190, { tone: 'mint', label: 'reply', ldy: -16 })}
    ${card(312, 38, 234, 188, 'RESPONSE · 201', 'HTTP/1.1 201 Created', ['Location: /notes/7', 'Content-Type: application/json', '', '{ "id": 7, "title": "Buy milk" }'], 'mint', { size: 14.2, subSize: 11.1, pad: 13 })}
    ${chip(136, 250, 288, 30, 'Bad JSON → 400 Bad Request', 'red', { size: 11.8 })}`,
  );

  D[19] = vis(
    'Two writers, one lost update',
    'Without coordination, clients A and B both read 0 and both write 1, so one update is lost. With one writer at a time, A reads 0 and writes 1, then B reads 1 and writes 2, so the final count is 2.',
    'Two clients can read the same value and overwrite each other. **A lock, a queue, or one atomic write stops lost updates.**',
    `${lane(16, 30, 254, 200, 'WITHOUT COORDINATION', 'red')}
    ${node(32, 66, 104, 42, 'A reads 0', '', 'sky', { size: 12.6 })}
    ${node(150, 66, 104, 42, 'B reads 0', '', 'amber', { size: 12.6 })}
    ${arrow(84, 108, 122, 144, { tone: 'red' })}
    ${arrow(202, 108, 164, 144, { tone: 'red' })}
    ${node(68, 146, 150, 52, 'Both write 1', 'count = 1, not 2', 'red', { size: 13.4, subSize: 11 })}
    ${txt(143, 216, "A's update is lost", { size: 11.5, weight: 700, fill: T.red.deep, anchor: 'middle' })}
    ${lane(290, 30, 254, 200, 'ONE WRITER AT A TIME', 'mint')}
    ${card(306, 62, 222, 50, 'STEP 1 · A', 'reads 0, then writes 1', '', 'sky', { size: 13.2, pad: 13 })}
    ${arrow(417, 114, 417, 132, { tone: 'mint' })}
    ${card(306, 134, 222, 50, 'STEP 2 · B', 'reads 1, then writes 2', '', 'mint', { size: 13.2, pad: 13 })}
    ${txt(417, 216, 'Final count = 2. No lost update.', { size: 11.5, weight: 700, fill: T.mint.deep, anchor: 'middle' })}
    ${txt(280, 262, 'Coordination can be a lock, a queue, or one atomic database write.', { size: 11.8, weight: 600, fill: MUTED, anchor: 'middle' })}`,
  );

  D[20] = vis(
    'What TLS protects, and what it does not',
    'A browser and a server talk through an encrypted path, and a certificate binds the server name to its key. Below, three boxes list what TLS does not fix: app bugs, bad auth, and data you share.',
    'TLS encrypts the path, and a certificate binds a name to a key. **It cannot fix broken logic or a server you chose to trust.**',
    `${lane(16, 26, 524, 152, 'WHAT TLS PROTECTS', 'mint')}
    ${node(32, 80, 116, 56, 'Browser', 'client', 'sky', { size: 14, subSize: 11 })}
    ${arrow(148, 108, 174, 108, { tone: 'mint' })}
    ${node(174, 86, 212, 44, 'Encrypted path', 'TLS keys + certificates', 'mint', { solid: true, size: 14, subSize: 10.6 })}
    ${arrow(386, 108, 412, 108, { tone: 'mint' })}
    ${node(412, 80, 116, 56, 'Server', 'holder of key', 'accent', { size: 14, subSize: 11 })}
    ${chip(148, 142, 264, 28, 'Certificate: this name owns this key', 'amber', { size: 11.2 })}
    ${lane(16, 190, 524, 94, 'WHAT TLS DOES NOT FIX', 'red')}
    ${node(32, 220, 152, 48, 'App bugs', '', 'red', { size: 13.2 })}
    ${node(200, 220, 160, 48, 'Bad auth', '', 'red', { size: 13.2 })}
    ${node(376, 220, 150, 48, 'Data you share', '', 'red', { size: 12.8 })}`,
  );

  // =====================================================================
  // Week 5 — Performance and Scale
  // =====================================================================

  D[21] = vis(
    'Averages hide the slow tail',
    'A histogram of 100 request latencies has many short bars and a few tall, slow ones. Labels show p50 at 45 milliseconds and p95 at 320 milliseconds, with a bracket over the slow tail.',
    'Latency is time per request. Throughput is requests per second. **Averages hide the slow tail**, so read p50 and p95.',
    `${lane(16, 26, 528, 200, 'LATENCY OF 100 REQUESTS', 'amber')}
    ${chip(36, 52, 112, 26, 'p50 = 45 ms', 'amber', { size: 11 })}
    ${chip(158, 52, 118, 26, 'p95 = 320 ms', 'red', { size: 11 })}
    ${txt(294, 69, 'The slow tail is what users feel.', { size: 11.4, weight: 600, fill: MUTED })}
    <line x1="36" y1="170" x2="524" y2="170" stroke="${T.amber.line}" stroke-width="1.6" opacity=".45"/>
    ${[20, 30, 39, 48, 57, 52, 43, 34, 25, 20, 50, 86].map((h, i) => {
      const slow = i >= 10;
      const c = slow ? T.red : T.amber;
      return `<rect x="${48 + i * 39}" y="${170 - h}" width="28" height="${h}" rx="7" fill="${c.soft}" stroke="${c.line}" stroke-width="1.4"/>`;
    }).join('')}
    <path d="M 438 175 L 438 183 L 505 183 L 505 175" fill="none" stroke="${T.red.line}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    ${txt(471.5, 200, 'slow tail', { size: 10.5, weight: 800, fill: T.red.deep, anchor: 'middle' })}
    ${card(16, 236, 254, 54, 'LATENCY', 'Time for one request', '', 'amber', { size: 14 })}
    ${card(290, 236, 254, 54, 'THROUGHPUT', 'Requests per second', '', 'sky', { size: 14 })}`,
  );

  D[22] = vis(
    'Every cache needs an expiry rule',
    'A client reads from a cache. A hit is fast; a miss goes to the database and fills the cache. Below, a bad rule leaves old data in the copy, while a good rule invalidates or sets a time limit.',
    'A cache is a copy plus an invalidation rule. It speeds reads and risks stale data. **The rule decides how stale is allowed.**',
    `${node(14, 42, 96, 56, 'Client', '', 'gray', { size: 13.4 })}
    ${arrow(110, 70, 152, 70, { tone: 'gray', label: 'GET', ldy: -15 })}
    ${node(152, 34, 128, 72, 'Cache', ['hit → fast copy'], 'amber', { size: 15, subSize: 11.4 })}
    ${arrow(280, 70, 338, 70, { tone: 'amber', label: 'miss', ldy: -15 })}
    ${db(338, 28, 128, 86, 'Database', ['source of truth'], 'sky')}
    ${poly([[402, 114], [402, 148], [216, 148], [216, 110]], { tone: 'amber', label: 'fill on miss', lx: 309, ly: 131 })}
    ${lane(16, 174, 524, 110, 'WHEN DATA CHANGES', 'rose')}
    ${card(30, 210, 236, 62, 'BAD RULE', 'Copy never refreshed', 'readers see old data', 'red', { size: 13.5 })}
    ${card(294, 210, 236, 62, 'GOOD RULE', 'Invalidate or set a TTL', 'readers may see fresh data', 'mint', { size: 13.5 })}`,
  );

  D[23] = vis(
    'A queue turns a burst into a wait',
    'A fast producer sends a burst of five requests into a queue. A worker drains the queue at a steady pace. Two notes say a queue absorbs short bursts but adds delay and can overflow.',
    'A queue turns a burst into a wait. **It protects the worker and adds delay.** If arrivals stay faster than service, it never drains.',
    `${node(14, 98, 108, 84, 'Producer', 'fast bursts', 'rose', { size: 14.2, subSize: 11.2 })}
    ${arrow(122, 140, 154, 140, { tone: 'amber' })}
    ${lane(154, 58, 200, 168, 'QUEUE', 'amber')}
    ${[168, 156, 142, 120, 92].map((w, i) => `<rect x="170" y="${94 + i * 24}" width="${w}" height="18" rx="7" fill="${i < 2 ? T.amber.soft : T.amber.tint}" stroke="${T.amber.line}" stroke-width="1.2"/>`).join('')}
    ${arrow(354, 140, 404, 140, { tone: 'amber', label: 'drain', ldy: -16 })}
    ${node(404, 98, 142, 84, 'Worker', 'steady pace', 'mint', { size: 14.2, subSize: 11.2 })}
    ${chip(44, 246, 226, 32, 'Absorbs short bursts', 'mint', { size: 12 })}
    ${chip(290, 246, 226, 32, 'Adds delay; can overflow', 'red', { size: 12 })}`,
  );

  D[24] = vis(
    'Sessions make balancing harder',
    'Clients send requests through a load balancer. Request 1 lands on Server A and finds the session. Request 2 lands on Server B and misses the session, so the user must log in again. A fix note says to share sessions or route each user to the same server.',
    'A load balancer spreads requests across copies. **If sessions live inside one server, the next request may land on the wrong one.**',
    `${node(14, 78, 112, 70, 'Clients', 'many browsers', 'gray', { size: 14, subSize: 11 })}
    ${arrow(126, 113, 156, 113, { tone: 'gray' })}
    ${node(156, 66, 150, 94, 'Load', ['balancer', 'picks a server'], 'accent', { solid: true, size: 17, subSize: 11 })}
    ${curve(306, 100, 336, 72, 366, 72, { tone: 'sky' })}
    ${curve(306, 136, 336, 178, 366, 178, { tone: 'rose' })}
    ${card(366, 30, 178, 84, 'SERVER A · REQ 1', 'Session found', 'stored in memory', 'sky', { size: 14.2, subSize: 11.2 })}
    ${card(366, 136, 178, 84, 'SERVER B · REQ 2', 'Session missing', 'asks for login again', 'rose', { size: 14.2, subSize: 11.2 })}
    ${card(14, 234, 524, 52, 'THE FIX', 'Shared session store, or route each user to the same server', '', 'mint', { size: 13.6 })}`,
  );

  D[25] = vis(
    'Little\'s Law in one picture',
    'A formula card shows L equals lambda times W. Below, three cards read arrival rate 100 requests per second, time inside 0.5 seconds, and 50 requests in flight. A worked example line repeats the multiplication.',
    'Capacity estimates start with assumptions. **Little\'s Law** turns an arrival rate and a time inside into the number of requests in flight.',
    `${card(120, 22, 320, 94, "LITTLE'S LAW", 'L = λ × W', 'requests inside = arrival rate × time inside', 'accent', { size: 24, subSize: 11.4, kickerSize: 10 })}
    ${card(16, 142, 164, 86, 'λ · ARRIVAL RATE', '100 req/s', 'peak assumption', 'sky', { size: 18, kickerSize: 10, subSize: 11.4, pad: 12 })}
    ${card(198, 142, 164, 86, 'W · TIME INSIDE', '0.5 s', 'per request', 'amber', { size: 18, kickerSize: 10, subSize: 11.4, pad: 12 })}
    ${card(380, 142, 164, 86, 'L · IN FLIGHT', '50 requests', 'at the same moment', 'mint', { size: 17.5, kickerSize: 10, subSize: 11.4, pad: 12 })}
    <circle cx="189" cy="185" r="13" fill="${PAPER}" stroke="${T.gray.line}" stroke-width="1.5"/>
    ${txt(189, 190, '×', { size: 15, weight: 700, fill: INK2, anchor: 'middle' })}
    <circle cx="371" cy="185" r="13" fill="${PAPER}" stroke="${T.gray.line}" stroke-width="1.5"/>
    ${txt(371, 190, '=', { size: 15, weight: 700, fill: INK2, anchor: 'middle' })}
    ${txt(280, 254, 'Example: 100 requests/s × 0.5 s = 50 requests in flight at once.', { size: 11.8, weight: 600, fill: INK2, anchor: 'middle' })}
    ${txt(280, 276, 'Start with assumptions: users, actions, peak factor, bytes.', { size: 11.2, weight: 500, fill: MUTED, anchor: 'middle' })}`,
  );

  // =====================================================================
  // Week 6 — Data at Scale
  // =====================================================================

  D[26] = vis(
    'All the writes, or none',
    'Without a transaction, debiting account A is saved, then an error stops the credit to B, so money is missing. With a transaction, debiting A and crediting B both commit or both roll back.',
    'A transaction makes a group of writes **all-or-nothing**. A crash in the middle cannot leave half the work behind.',
    `${lane(16, 26, 254, 200, 'WITHOUT A TRANSACTION', 'red')}
    ${node(34, 62, 218, 52, '1 · Debit A − $20', 'saved to disk', 'amber', { size: 13.2, subSize: 11 })}
    ${arrow(143, 114, 143, 130, { tone: 'red', dashed: true, head: 7 })}
    ${node(34, 132, 218, 52, '2 · Error on account B', 'nothing credited', 'red', { size: 13.2, subSize: 11 })}
    ${txt(143, 208, 'Money is missing.', { size: 12, weight: 700, fill: T.red.deep, anchor: 'middle' })}
    ${lane(290, 26, 254, 200, 'WITH A TRANSACTION', 'mint')}
    ${lane(304, 60, 226, 122, 'ALL OR NOTHING', 'mint', { sw: 1.8 })}
    ${node(314, 96, 96, 54, 'A − $20', 'pending', 'amber', { size: 13, subSize: 10.8 })}
    ${arrow(410, 123, 424, 123, { tone: 'mint', head: 6, width: 2 })}
    ${node(424, 96, 96, 54, 'B + $20', 'pending', 'amber', { size: 13, subSize: 10.8 })}
    ${txt(417, 208, 'Both commit, or both roll back.', { size: 11.8, weight: 700, fill: T.mint.deep, anchor: 'middle' })}
    ${txt(280, 248, 'Broken transfer: debit A → crash → credit B never runs.', { size: 11.8, weight: 600, fill: INK2, anchor: 'middle' })}
    ${txt(280, 272, "A rollback restores A's balance, so the total never changes.", { size: 11.2, weight: 500, fill: MUTED, anchor: 'middle' })}`,
  );

  D[27] = vis(
    'Copies can lag behind',
    'A primary database copies writes to a replica with a two second lag. A read from the replica after a write returns the old version, v1. A rule card says to read from the primary after your own write, or wait for the copy.',
    'Replication keeps copies. **A delayed copy can show stale data**, so your app needs a rule for when a read must see the newest write.',
    `${db(28, 38, 136, 138, 'Primary', ['write v2 here'], 'sky')}
    ${arrow(164, 88, 396, 88, { tone: 'amber', label: 'async copy · 2 s lag', ldy: -16 })}
    ${card(190, 126, 180, 76, 'STALE READ', 'v1 returned', 'after v2 was saved', 'red', { size: 14, pad: 13 })}
    ${arrow(396, 164, 372, 164, { tone: 'red' })}
    ${db(396, 38, 136, 138, 'Replica', ['still holds v1'], 'mint')}
    ${card(16, 218, 528, 62, 'THE RULE', 'After your own write, read the primary — or wait for the copy.', '', 'mint', { size: 13.6 })}`,
  );

  D[28] = vis(
    'Hashing spreads keys, until one key is hot',
    'A hash function maps keys to four shards, A, B, C, and D, each holding 250 keys. Shard C is marked as hit by one hot key. Two notes say hashing spreads keys evenly and resharding moves keys, while a hot key overloads one shard.',
    'Sharding splits data by a key so each machine holds a slice. **A balanced hash spreads load; one hot key can still burn one shard.**',
    `${chip(180, 18, 200, 34, 'hash(key) → 4 shards', 'sky', { size: 12 })}
    ${node(16, 72, 123, 80, 'Shard A', ['250 keys', 'balanced'], 'amber', { size: 14.2, subSize: 11 })}
    ${node(151, 72, 123, 80, 'Shard B', ['250 keys', 'balanced'], 'sky', { size: 14.2, subSize: 11 })}
    ${node(286, 72, 123, 80, 'Shard C', ['250 keys', 'one hot key'], 'red', { size: 14.2, subSize: 11 })}
    ${node(421, 72, 123, 80, 'Shard D', ['250 keys', 'balanced'], 'mint', { size: 14.2, subSize: 11 })}
    ${card(16, 180, 254, 88, 'HASHING', 'Spreads keys evenly', 'resharding moves many keys', 'mint', { size: 14, subSize: 11.8 })}
    ${card(290, 180, 254, 88, 'HOT KEY', 'One key overloads a shard', 'split it or cache it', 'red', { size: 14, subSize: 11.8 })}`,
  );

  D[29] = vis(
    'Consistency is a menu of promises',
    'Four cards compare consistency promises and their costs: strong consistency always shows the latest write at the cost of waiting; eventual consistency agrees later with brief stale reads; read-your-writes shows your own update; monotonic reads never go back in time.',
    'Consistency is a menu of promises, each with a cost. **Pick the weakest promise that still keeps users safe.**',
    `${card(16, 34, 254, 92, 'STRONG CONSISTENCY', 'Always the latest write', 'Cost: waits for agreement', 'sky', { size: 14 })}
    ${card(290, 34, 254, 92, 'EVENTUAL CONSISTENCY', 'Copies agree later', 'Cost: brief stale reads', 'amber', { size: 14 })}
    ${card(16, 136, 254, 92, 'READ-YOUR-WRITES', 'You see your own update', 'Cost: route to newest copy', 'mint', { size: 14 })}
    ${card(290, 136, 254, 92, 'MONOTONIC READS', 'Never go back in time', 'Cost: stick to one replica', 'rose', { size: 14 })}
    ${txt(280, 264, 'Pick the weakest promise that still keeps users safe.', { size: 12, weight: 600, fill: MUTED, anchor: 'middle' })}`,
  );

  D[30] = vis(
    'Quorums overlap; consensus orders',
    'Five nodes are shown. Nodes one, two, and three form a write quorum. Nodes three, four, and five form a read quorum, so node three is in both. Cards below explain the overlap rule and consensus.',
    'With five copies, three writers and three readers must share at least one node, so a read meets the newest write. **Consensus goes further: nodes agree on one order.**',
    `${lane(16, 22, 528, 162, 'QUORUM: R + W > N', 'sky')}
    ${[[80, 'N1', 'write', 'sky'], [180, 'N2', 'write', 'sky'], [280, 'N3', 'both', 'accent'], [380, 'N4', 'read', 'mint'], [480, 'N5', 'read', 'mint']].map(([x, name, role, t]) => {
      const c = tone(t);
      return `<circle cx="${x}" cy="112" r="28" fill="${c.deep}"/>${txt(x, 117, name, { size: 13, weight: 700, fill: '#FFFFFF', anchor: 'middle' })}${txt(x, 160, role, { size: 10.5, weight: 800, fill: c.deep, anchor: 'middle', ls: 0.6 })}`;
    }).join('')}
    ${card(16, 198, 254, 84, 'QUORUM RULE', 'Reads meet writes', 'R + W > N means they share a node', 'sky', { size: 14, subSize: 11.6 })}
    ${card(290, 198, 254, 84, 'CONSENSUS', 'Agree on one order', 'leader + log; hard on a split', 'accent', { size: 14, subSize: 11.6 })}`,
  );

  // =====================================================================
  // Week 7 — Failure and Distribution
  // =====================================================================

  D[31] = vis(
    'Faults are expected; failures are not',
    'A system contains a database with a full disk, a network with a cut cable, a crashed worker, and an API that is still healthy. Below, five steps read Fault, Detect, Contain, Recover, and Impact.',
    'A fault is a part that stops working. A failure is the system breaking its promise. **Expect faults and keep them from becoming failures.**',
    `${lane(16, 22, 528, 134, 'ONE SYSTEM · MANY PARTS', 'gray')}
    ${node(32, 64, 116, 64, 'Database', 'disk full', 'red', { size: 13.6, subSize: 11 })}
    ${badge(144, 68, 'x', 'red')}
    ${node(160, 64, 116, 64, 'Network', 'cable cut', 'red', { size: 13.6, subSize: 11 })}
    ${badge(272, 68, 'x', 'red')}
    ${node(288, 64, 116, 64, 'Worker', 'crashed', 'red', { size: 13.6, subSize: 11 })}
    ${badge(400, 68, 'x', 'red')}
    ${node(416, 64, 116, 64, 'API', 'still healthy', 'mint', { size: 13.6, subSize: 11 })}
    ${badge(528, 68, 'check', 'mint')}
    ${lane(16, 178, 528, 104, 'FMEA · TURN FAULTS INTO CONTROLS', 'mint')}
    ${[['Fault', 'amber'], ['Detect', 'sky'], ['Contain', 'lilac'], ['Recover', 'mint'], ['Impact', 'rose']].map(([label, t], i) => chip(30 + i * 101, 214, 94, 34, label, t, { size: 11.5 })).join('')}
    ${txt(280, 268, 'Name the fault, how you detect it, how you contain it, and who is harmed.', { size: 11, weight: 500, fill: INK2, anchor: 'middle' })}`,
  );

  D[32] = vis(
    'Timeouts, retries, and backoff',
    'A retry loop shows Call 1 timing out, waiting 0.1 to 0.2 seconds, Call 2 timing out, waiting 0.2 to 0.4 seconds, then Call 3 working. Two cards warn that a timeout stops waiting and a retry may repeat work unless it is idempotent.',
    'A timeout stops you waiting forever. **Backoff with jitter stops everyone retrying at once.** A retry can duplicate the side effect, so make it safe.',
    `${lane(16, 24, 300, 210, 'RETRY LOOP', 'amber')}
    ${node(30, 62, 84, 40, 'Call 1', '', 'sky', { size: 12.6 })}
    ${arrow(114, 82, 140, 82, { tone: 'red', head: 7 })}
    ${badge(152, 82, 'x', 'red')}
    ${txt(172, 86, 'wait 0.1–0.2 s', { size: 11.5, weight: 700, fill: T.amber.deep })}
    ${node(30, 118, 84, 40, 'Call 2', '', 'sky', { size: 12.6 })}
    ${arrow(114, 138, 140, 138, { tone: 'red', head: 7 })}
    ${badge(152, 138, 'x', 'red')}
    ${txt(172, 142, 'wait 0.2–0.4 s', { size: 11.5, weight: 700, fill: T.amber.deep })}
    ${node(30, 174, 84, 40, 'Call 3', '', 'mint', { size: 12.6 })}
    ${arrow(114, 194, 140, 194, { tone: 'mint', head: 7 })}
    ${badge(152, 194, 'check', 'mint')}
    ${txt(172, 198, 'works', { size: 11.5, weight: 700, fill: T.mint.deep })}
    ${card(330, 42, 214, 84, 'TIMEOUT', 'Stop waiting at a limit', 'treat it as unknown', 'sky', { size: 14, subSize: 11.6 })}
    ${card(330, 140, 214, 84, 'WARNING', 'A retry may repeat work', 'make it idempotent', 'red', { size: 14, subSize: 11.6 })}`,
  );

  D[33] = vis(
    'Same key, same effect once',
    'A client sends POST /notes with an idempotency key. The server stores abc123 mapped to note 7 and def456 mapped to note 8. Repeating the same key returns one note and the same response. Reusing the key with a different body returns a 422 error.',
    'With an idempotency key, **the same request twice has the effect of doing it once**. The server remembers each key and the result it already gave.',
    `${card(14, 56, 146, 104, 'CLIENT', 'POST /notes', ['Idempotency-Key:', 'abc123'], 'sky', { size: 13.6, subSize: 11, pad: 12 })}
    ${arrow(160, 108, 196, 108, { tone: 'sky' })}
    ${lane(196, 24, 196, 238, 'SERVER · KEY TABLE', 'amber')}
    ${chip(208, 62, 172, 38, 'abc123 → note 7', 'amber', { size: 11.4 })}
    ${chip(208, 110, 172, 38, 'def456 → note 8', 'gray', { size: 11.4 })}
    ${txt(294, 186, '1st time: save + remember', { size: 11, weight: 600, fill: INK2, anchor: 'middle' })}
    ${txt(294, 208, 'repeat: replay the result', { size: 11, weight: 600, fill: INK2, anchor: 'middle' })}
    ${arrow(392, 84, 416, 84, { tone: 'mint' })}
    ${arrow(392, 192, 416, 192, { tone: 'red' })}
    ${card(416, 44, 130, 80, 'SAME KEY ×2', '1 note', 'same response', 'mint', { size: 14.5, kickerSize: 10, subSize: 10.8, pad: 11 })}
    ${card(416, 152, 130, 82, 'KEY REUSED', '422 error', 'body changed', 'red', { size: 14.5, kickerSize: 10, subSize: 10.8, pad: 11 })}
    ${txt(280, 284, 'Same key + same body = same result. Same key + new body = error.', { size: 11.2, weight: 600, fill: MUTED, anchor: 'middle' })}`,
  );

  D[34] = vis(
    'Clocks lie; order needs a rule',
    'Client A and Client B show different clock times and write to the same note, so the timestamps disagree. Three rule cards compare last-write-wins, a server sequence number, and a version check.',
    'Clocks drift, so a timestamp cannot decide order. **Use a sequence, a version check, or one sequencer.**',
    `${node(16, 44, 126, 72, 'Client A', ['clock 10:00:09', 'writes v2'], 'sky', { size: 14, subSize: 11 })}
    ${node(150, 44, 126, 72, 'Client B', ['clock 10:00:02', 'writes v1'], 'amber', { size: 14, subSize: 11 })}
    ${card(16, 136, 260, 104, 'THE PROBLEM', 'Clocks disagree', ['A says 10:00:09', 'B says 10:00:02', 'Which write is newer?'], 'accent', { size: 14.2, subSize: 11.4, pad: 13 })}
    ${lane(300, 24, 244, 252, 'THREE ORDERING RULES', 'gray')}
    ${card(312, 56, 220, 58, 'LAST-WRITE-WINS', 'Newest clock wins', 'risk: lost update', 'red', { size: 13.2, subSize: 11, kickerSize: 10, pad: 13 })}
    ${card(312, 122, 220, 58, 'SERVER SEQUENCE', 'One counter orders writes', 'safe order, one bottleneck', 'mint', { size: 13.2, subSize: 11, kickerSize: 10, pad: 13 })}
    ${card(312, 188, 220, 58, 'VERSION CHECK', 'Reject stale writes', 'client refetches, retries', 'sky', { size: 13.2, subSize: 11, kickerSize: 10, pad: 13 })}`,
  );

  D[35] = vis(
    'Logs, metrics, and traces answer different questions',
    'Three panels show logs with event lines, metrics with counters for requests, errors, and p95 latency, and a trace with four staggered spans for gateway, auth, database, and reply. A note says metrics point to a problem, traces find the path, and logs tell the story.',
    'Logs tell you what happened in one event. Metrics tell you how the system is doing overall. Trace one request to find where time went. **Use all three.**',
    `${lane(16, 28, 168, 176, 'LOGS · EVENTS', 'gray')}
    ${txt(28, 74, '10:02 created id=7', { size: 10.2, weight: 600, fill: INK2, family: MONO })}
    ${txt(28, 96, '10:02 saved note', { size: 10.2, weight: 600, fill: INK2, family: MONO })}
    ${txt(28, 118, '10:03 timeout', { size: 10.2, weight: 700, fill: T.red.deep, family: MONO })}
    ${txt(28, 158, 'one event, in detail', { size: 10.6, weight: 600, fill: MUTED })}
    ${lane(196, 28, 168, 176, 'METRICS · NUMBERS', 'sky')}
    ${chip(208, 64, 144, 28, 'requests 120', 'sky', { size: 11.2 })}
    ${chip(208, 98, 144, 28, 'errors 2', 'red', { size: 11.2 })}
    ${chip(208, 132, 144, 28, 'p95 210 ms', 'mint', { size: 11.2 })}
    ${txt(280, 182, 'numbers over time', { size: 10.6, weight: 600, fill: MUTED, anchor: 'middle' })}
    ${lane(376, 28, 168, 176, 'TRACES · PATH', 'lilac')}
    ${[['gateway', 136, 'gray'], ['auth', 70, 'sky'], ['database', 86, 'amber'], ['reply', 54, 'mint']].map(([label, w, t], i) => {
      const c = tone(t);
      return `${txt(388, 70 + i * 28, label, { size: 10.4, weight: 700, fill: INK2 })}<rect x="388" y="${76 + i * 28}" width="${w}" height="9" rx="4.5" fill="${c.soft}" stroke="${c.line}" stroke-width="1.1"/>`;
    }).join('')}
    ${txt(388, 188, 'one request · full path', { size: 10.4, weight: 600, fill: MUTED })}
    ${card(16, 216, 528, 64, 'USE ALL THREE', ['Metrics point to a problem. Traces find the path.', 'Logs tell the story.'], '', 'accent', { size: 13.2, kickerSize: 10 })}`,
  );

  // =====================================================================
  // Week 8 — Security and Privacy
  // =====================================================================

  D[36] = vis(
    'Assets, actors, and trust boundaries',
    'A user sends a request across a trust boundary to an API zone holding notes, API keys, and access logs. A second trust boundary separates the notes database. A note asks who can reach each item and what can go wrong.',
    'Start with **assets, actors, and trust boundaries**. Then ask what can go wrong at each crossing and what control prevents it.',
    `${node(20, 88, 94, 68, 'User', 'actor', 'sky', { size: 14, subSize: 11 })}
    ${arrow(114, 122, 146, 122, { tone: 'gray' })}
    ${lane(132, 40, 172, 180, 'TRUST BOUNDARY 1', 'accent')}
    ${node(146, 70, 144, 38, 'Notes', '', 'amber', { size: 13 })}
    ${node(146, 116, 144, 38, 'API keys', '', 'sky', { size: 13 })}
    ${node(146, 162, 144, 38, 'Access logs', '', 'rose', { size: 13 })}
    ${arrow(304, 150, 342, 150, { tone: 'gray' })}
    ${lane(320, 40, 152, 180, 'TRUST BOUNDARY 2', 'accent')}
    ${db(344, 88, 104, 104, 'Notes DB', 'asset', 'amber')}
    ${card(16, 236, 528, 52, 'THEN LIST 5 THREATS AND 5 CONTROLS', 'Ask at each boundary: who can reach this, and what can go wrong?', '', 'rose', { size: 13.2, kickerSize: 10 })}`,
  );

  D[37] = vis(
    'Who are you? What may you do?',
    'A request with an API key passes through two gates. Authentication checks the key and learns the user is Maya. Authorization checks whether Maya may delete this note and returns allowed or 403. Two notes give 401 for a bad key and 403 for a valid key without permission.',
    '**Authentication** proves who you are. **Authorization** decides what you may do. A valid key is not permission to do everything.',
    `${txt(280, 44, 'Two different questions, two different answers.', { size: 11.8, weight: 600, fill: MUTED, anchor: 'middle' })}
    ${node(14, 106, 92, 78, 'Request', 'API key', 'gray', { size: 13.2, subSize: 11 })}
    ${arrow(106, 145, 134, 145, { tone: 'gray' })}
    ${card(134, 76, 174, 138, '1 · AUTHENTICATION', 'Who are you?', ['valid key', '→ Maya'], 'sky', { size: 14.2, subSize: 11.8, kickerSize: 10, pad: 13 })}
    ${arrow(308, 145, 334, 145, { tone: 'gray' })}
    ${card(334, 76, 176, 138, '2 · AUTHORIZATION', 'What may you do?', ['delete this note?', '→ yes or 403'], 'mint', { size: 14.2, subSize: 11.8, kickerSize: 10, pad: 13 })}
    ${chip(26, 242, 238, 32, '401 · missing or wrong key', 'red', { size: 11.4 })}
    ${chip(292, 242, 242, 32, '403 · valid key, not allowed', 'red', { size: 11.4 })}`,
  );

  D[38] = vis(
    'Three places data needs protection',
    'Three cards cover protection in transit with a TLS tunnel, encrypted storage at rest with separate keys, and passwords stored with a salt and a slow hash. A rule card says never invent your own crypto.',
    'Encrypt data in transit and at rest. Store passwords with a **salt and a slow hash**. Never invent your own crypto.',
    `${card(16, 28, 166, 164, 'IN TRANSIT', ['TLS', 'tunnel'], ['locks the path', 'client ↔ server'], 'sky', { size: 17, subSize: 11.4 })}
    ${card(197, 28, 166, 164, 'AT REST', ['Encrypted', 'storage'], ['disk + backups', 'keys kept separate'], 'amber', { size: 17, subSize: 11.4 })}
    ${card(378, 28, 166, 164, 'PASSWORDS', ['Salt +', 'slow hash'], ['never plain text', 'never fast hash'], 'rose', { size: 17, subSize: 11.4 })}
    ${card(16, 210, 528, 66, 'RULE', 'Never invent your own crypto. Use standard tools and keep keys secret.', '', 'mint', { size: 13.6 })}`,
  );

  D[39] = vis(
    'Data is not code',
    'On the left, an unsafe query glues user input into SQL, so the input becomes SQL code and can drop a table. On the right, a parameterized query uses a question mark placeholder and passes the value separately, so the input stays plain data. A fix card says to use placeholders.',
    'Injection happens when data becomes code. **A parameterized query keeps the input as data**, separate from the SQL command.',
    `${lane(16, 26, 256, 192, 'UNSAFE · STRING BUILDING', 'red')}
    <rect x="30" y="58" width="228" height="84" rx="14" fill="${INK}"/>
    ${txt(42, 82, "… WHERE title = \u0027\" + input", { size: 10.6, weight: 600, fill: '#F7F1E7', family: MONO })}
    ${txt(42, 102, "input = \"'; DROP TABLE notes;--\"", { size: 10.6, weight: 600, fill: '#FFD48A', family: MONO })}
    ${txt(42, 122, '→ input becomes SQL code', { size: 10.6, weight: 600, fill: '#FF9C86', family: MONO })}
    ${badge(46, 166, 'x', 'red')}
    ${txt(64, 171, 'Table can be dropped', { size: 11.6, weight: 700, fill: T.red.deep })}
    ${txt(32, 192, 'The query shape changes.', { size: 11, weight: 500, fill: T.red.deep })}
    ${lane(288, 26, 256, 192, 'SAFE · PARAMETERIZED QUERY', 'mint')}
    <rect x="302" y="58" width="228" height="84" rx="14" fill="${INK}"/>
    ${txt(314, 82, '… WHERE title = ?', { size: 10.6, weight: 600, fill: '#F7F1E7', family: MONO })}
    ${txt(314, 102, 'run(query, [input])', { size: 10.6, weight: 600, fill: '#FFD48A', family: MONO })}
    ${txt(314, 122, '→ input stays plain data', { size: 10.6, weight: 600, fill: '#9BE8D2', family: MONO })}
    ${badge(318, 166, 'check', 'mint')}
    ${txt(336, 171, 'Data stays data', { size: 11.6, weight: 700, fill: T.mint.deep })}
    ${txt(304, 192, 'The query shape never changes.', { size: 11, weight: 500, fill: T.mint.deep })}
    ${card(16, 230, 528, 52, 'FIX', 'Use placeholders like ? and pass values separately.', '', 'mint', { size: 13.6 })}`,
  );

  D[40] = vis(
    'Collect less, keep less, limit access',
    'A data map lists email and note text as kept, while location and old logs are marked with an X for removal. Four moves on the right say collect less, keep less, limit access, and log access.',
    'Privacy is a design choice: **collect less, keep it for a reason, limit who can see it, and log access**.',
    `${lane(16, 26, 316, 246, 'YOUR DATA MAP', 'amber', { right: 'CUT 2 FIELDS' })}
    ${[['email', 'login + receipts', false], ['note text', 'the product itself', false], ['location', 'not needed', true], ['old logs', 'kept too long', true]].map(([field, why, cut], i) => {
      const y = 62 + i * 46;
      const c = cut ? T.red : T.amber;
      return `<rect x="30" y="${y}" width="288" height="38" rx="12" fill="${c.tint}" stroke="${c.line}" stroke-width="1.4"/>${txt(44, y + 24, field, { size: 12.4, weight: 700, fill: cut ? T.red.deep : INK })}${txt(290, y + 24, why, { size: 11.2, weight: 500, fill: cut ? T.red.deep : INK2, anchor: 'end' })}${cut ? badge(305, y + 19, 'x', 'red', { r: 10 }) : ''}`;
    }).join('')}
    ${txt(350, 44, 'FOUR MOVES', { size: 10.2, weight: 800, fill: MUTED, ls: 1.0 })}
    ${node(350, 56, 194, 44, 'Collect less', '', 'mint', { size: 13.4 })}
    ${node(350, 110, 194, 44, 'Keep less', '', 'amber', { size: 13.4 })}
    ${node(350, 164, 194, 44, 'Limit access', '', 'sky', { size: 13.4 })}
    ${node(350, 218, 194, 44, 'Log access', '', 'rose', { size: 13.4 })}`,
  );

  // =====================================================================
  // Week 9 — Operations
  // =====================================================================

  D[41] = vis(
    'SLI, SLO, and the error budget',
    'Three cards show a measured SLI of 99.2 percent successful requests, an SLO target of 99.0 percent, and 20 percent of the error budget left. A bar shows 80 percent of the monthly error budget used.',
    'An SLI is a measured signal. An SLO is the target. The gap is your **error budget**: spend it on safe releases, and slow down when it runs out.',
    `${card(16, 34, 164, 96, 'SLI · MEASURED', '99.2%', 'successful requests', 'sky', { size: 22, kickerSize: 10, subSize: 11.2, pad: 13 })}
    ${card(198, 34, 164, 96, 'SLO · TARGET', '99.0%', 'promised to users', 'accent', { size: 22, kickerSize: 10, subSize: 11.2, pad: 13 })}
    ${card(380, 34, 164, 96, 'BUDGET LEFT', '20%', 'of 1% budget left', 'mint', { size: 22, kickerSize: 10, subSize: 11.2, pad: 13 })}
    ${lane(16, 146, 528, 70, 'ERROR BUDGET USED THIS MONTH', 'amber', { right: '80% USED' })}
    <rect x="32" y="182" width="496" height="18" rx="9" fill="#EFE5D9"/>
    <rect x="32" y="182" width="397" height="18" rx="9" fill="${T.amber.line}"/>
    ${card(16, 230, 254, 54, 'WITHIN BUDGET', 'Ship small changes', '', 'mint', { size: 13.6 })}
    ${card(290, 230, 254, 54, 'BUDGET GONE', 'Slow down and fix reliability', '', 'red', { size: 13.6 })}`,
  );

  D[42] = vis(
    'Dashboards show; alerts wake people',
    'A mini dashboard shows traffic at 120 requests per second, errors at 2.1 percent, and p95 latency at 310 milliseconds with a small bar chart of spikes. An alert rule says: when error rate is over 5 percent for 5 minutes, page the on-call engineer.',
    'A dashboard answers what is happening. An alert answers **does a human need to act now**. Keep alerts few and tied to user harm.',
    `${lane(16, 26, 312, 250, 'MINI DASHBOARD', 'sky')}
    ${card(30, 58, 132, 76, 'TRAFFIC', '120 rps', 'steady', 'sky', { size: 16, kickerSize: 10, subSize: 11, pad: 12 })}
    ${card(174, 58, 138, 76, 'ERRORS', '2.1%', 'above normal', 'red', { size: 16, kickerSize: 10, subSize: 11, pad: 12 })}
    <rect x="30" y="146" width="282" height="100" rx="16" fill="${T.amber.tint}" stroke="${T.amber.line}" stroke-width="1.6"/>
    ${txt(44, 170, 'LATENCY · P95', { size: 10, weight: 800, fill: T.amber.deep, ls: 1 })}
    ${txt(44, 196, '310 ms', { size: 17.5, weight: 700, fill: INK })}
    ${txt(44, 218, 'spikes since 10:02', { size: 11, weight: 500, fill: INK2 })}
    ${[14, 22, 18, 40, 58, 46, 30].map((h, i) => `<rect x="${198 + i * 14}" y="${228 - h}" width="9" height="${h}" rx="3" fill="${i >= 4 ? T.red.soft : T.amber.soft}" stroke="${i >= 4 ? T.red.line : T.amber.line}" stroke-width="1.1"/>`).join('')}
    ${lane(342, 26, 202, 250, 'ALERT RULE', 'red')}
    ${card(356, 62, 174, 96, 'WHEN', 'error rate > 5%', 'for 5 minutes', 'red', { size: 14, subSize: 11.4, pad: 13 })}
    ${arrow(443, 160, 443, 186, { tone: 'red' })}
    ${card(356, 188, 174, 68, 'THEN', 'page the on-call', 'a human acts now', 'amber', { size: 14, subSize: 11.4, pad: 13 })}`,
  );

  D[43] = vis(
    'Timeline first, blame never',
    'An incident timeline shows five events: deploy v2 at 10:02, errors spike at 10:05, alert fires at 10:07, rollback at 10:12, and recovered at 10:20. A blameless postmortem note lists what happened, what helped, and three action items, and says systems cause errors, not villains.',
    'An incident needs a timeline, not a villain. Write **what happened, what helped, and three changes** that make the next one smaller.',
    `${lane(16, 24, 528, 158, 'INCIDENT TIMELINE', 'amber')}
    ${node(30, 60, 92, 72, '10:02', 'deploy v2', 'sky', { size: 14, subSize: 11.2 })}
    ${node(132, 60, 92, 72, '10:05', 'errors spike', 'red', { size: 14, subSize: 11.2 })}
    ${node(234, 60, 92, 72, '10:07', 'alert fires', 'amber', { size: 14, subSize: 11.2 })}
    ${node(336, 60, 92, 72, '10:12', 'rollback', 'lilac', { size: 14, subSize: 11.2 })}
    ${node(438, 60, 92, 72, '10:20', 'recovered', 'mint', { size: 14, subSize: 11.2 })}
    <line x1="38" y1="148" x2="524" y2="148" stroke="${T.gray.line}" stroke-width="2.4" stroke-linecap="round"/>
    ${[[76, 'sky'], [178, 'red'], [280, 'amber'], [382, 'lilac'], [484, 'mint']].map(([x, t]) => `<circle cx="${x}" cy="148" r="5" fill="${tone(t).deep}" stroke="${PAPER}" stroke-width="2"/>`).join('')}
    ${lane(16, 192, 528, 94, 'BLAMELESS POSTMORTEM', 'mint')}
    ${chip(30, 222, 154, 32, 'What happened', 'amber', { size: 11.4 })}
    ${chip(196, 222, 150, 32, 'What helped', 'sky', { size: 11.4 })}
    ${chip(358, 222, 172, 32, '3 action items', 'rose', { size: 11.4 })}
    ${txt(280, 274, 'Systems cause errors, not villains.', { size: 11.5, weight: 700, fill: T.mint.deep, anchor: 'middle' })}`,
  );

  D[44] = vis(
    'Make releases reversible',
    'Version 1 is stable and version 2 is a new release with one small change. An arrow deploys v2 and a health check follows. A red path shows rollback to v1 if unhealthy. A runbook lists four steps: package, deploy, verify, roll back.',
    'A release is a change, so **make it reversible**: version it, write the runbook, verify, and know how to go back.',
    `${card(16, 36, 150, 92, 'VERSION 1', 'Stable', 'known good', 'mint', { size: 15, pad: 13 })}
    ${arrow(166, 82, 220, 82, { tone: 'sky', label: 'deploy', ldy: -16 })}
    ${card(220, 36, 160, 92, 'VERSION 2', 'New release', 'one small change', 'sky', { size: 15, pad: 13 })}
    ${arrow(380, 82, 414, 82, { tone: 'amber' })}
    ${node(414, 54, 130, 56, 'Health check', 'is it good?', 'amber', { size: 13.4, subSize: 11 })}
    ${poly([[300, 130], [300, 170], [91, 170], [91, 130]], { tone: 'red', label: 'rollback if unhealthy', lx: 195, ly: 151 })}
    ${lane(16, 192, 528, 94, 'RUNBOOK · FOUR STEPS', 'gray')}
    ${chip(30, 226, 116, 34, '1 Package', 'gray', { size: 11.4 })}
    ${chip(158, 226, 116, 34, '2 Deploy', 'sky', { size: 11.4 })}
    ${chip(286, 226, 116, 34, '3 Verify', 'mint', { size: 11.4 })}
    ${chip(414, 226, 116, 34, '4 Roll back', 'red', { size: 11.4 })}
    ${txt(280, 278, 'Make the change small enough to undo.', { size: 10.8, weight: 500, fill: INK2, anchor: 'middle' })}`,
  );

  D[45] = vis(
    'Debugging is a loop',
    'Six numbered steps form a loop: reproduce, reduce, hypothesize, test, fix, and prevent. Each step has a short note, such as make it fail again and add a regression test.',
    'Good debugging is a loop, not a guess: **reproduce, reduce, hypothesize, test, fix, and prevent** with a regression test.',
    `${card(16, 38, 158, 84, 'STEP 1', 'Reproduce', 'make it fail again', 'sky', { size: 15, subSize: 11.4 })}
    ${arrow(174, 80, 201, 80, { tone: 'gray' })}
    ${card(201, 38, 158, 84, 'STEP 2', 'Reduce', 'shrink the input', 'sky', { size: 15, subSize: 11.4 })}
    ${arrow(359, 80, 386, 80, { tone: 'gray' })}
    ${card(386, 38, 158, 84, 'STEP 3', 'Hypothesize', 'guess the cause', 'amber', { size: 15, subSize: 11.4 })}
    ${arrow(465, 122, 465, 168, { tone: 'amber' })}
    ${txt(280, 150, 'A loop, not a guess.', { size: 11.8, weight: 600, fill: MUTED, anchor: 'middle' })}
    ${card(386, 168, 158, 84, 'STEP 4', 'Test', 'one guess at a time', 'amber', { size: 15, subSize: 11.4 })}
    ${arrow(386, 210, 359, 210, { tone: 'gray' })}
    ${card(201, 168, 158, 84, 'STEP 5', 'Fix', 'smallest change', 'mint', { size: 15, subSize: 11.4 })}
    ${arrow(201, 210, 174, 210, { tone: 'gray' })}
    ${card(16, 168, 158, 84, 'STEP 6', 'Prevent', 'add a regression test', 'mint', { size: 15, subSize: 11.4 })}
    ${txt(280, 280, 'Start at step 1 again if the bug is still there.', { size: 11.2, weight: 500, fill: MUTED, anchor: 'middle' })}`,
  );

  // =====================================================================
  // Week 10 — AI Systems
  // =====================================================================

  D[46] = vis(
    'How a language model behaves',
    'Prompt tokens enter a language model, which predicts the next token again and again and sends output tokens out. Notes below say it has no built-in lookup and no memory of you, and that confident is not correct.',
    'A language model predicts the next token from its input. It has **no built-in database or memory** — your context shapes what comes out.',
    `${node(16, 64, 140, 76, 'Prompt', ['your text', 'tokens in'], 'sky', { size: 15, subSize: 11.2 })}
    ${arrow(156, 102, 196, 102, { tone: 'sky' })}
    ${node(196, 44, 168, 116, 'Language model', ['predicts the next token', 'again and again'], 'accent', { solid: true, size: 15.5, subSize: 11 })}
    ${arrow(364, 102, 404, 102, { tone: 'mint' })}
    ${node(404, 64, 140, 76, 'Output', ['tokens out', 'one at a time'], 'mint', { size: 15, subSize: 11.2 })}
    ${lane(16, 180, 332, 98, 'WHAT IT DOES NOT HAVE', 'red')}
    ${chip(30, 214, 140, 32, 'No built-in lookup', 'red', { size: 11.2 })}
    ${chip(180, 214, 152, 32, 'No memory of you', 'red', { size: 11.2 })}
    ${lane(360, 180, 184, 98, 'REMEMBER', 'amber')}
    ${chip(374, 214, 156, 32, 'Confident ≠ correct', 'amber', { size: 11.2 })}
    ${txt(452, 266, 'Confident is not correct.', { size: 11.2, weight: 600, fill: T.amber.deep, anchor: 'middle' })}`,
  );

  D[47] = vis(
    'Evaluation comes first',
    'Three steps set up an evaluation before any change: twenty real test cases, a pass-rate metric, and a pass mark of 80 percent. Then before and after bars show 60 percent below target and 85 percent ready to ship.',
    'Choose your test cases, metric, and pass mark **before you change the prompt**. Otherwise you are only admiring the demo.',
    `${card(16, 34, 158, 92, 'STEP 1', 'Test cases', '20 real prompts', 'sky', { size: 14.6, subSize: 11.4 })}
    ${arrow(174, 80, 201, 80, { tone: 'gray' })}
    ${card(201, 34, 158, 92, 'STEP 2', 'Pick a metric', 'pass rate', 'amber', { size: 14.6, subSize: 11.4 })}
    ${arrow(359, 80, 386, 80, { tone: 'gray' })}
    ${card(386, 34, 158, 92, 'STEP 3', 'Set a threshold', 'pass at 80%', 'accent', { size: 14.6, subSize: 11.4 })}
    ${lane(16, 146, 528, 134, 'THEN MEASURE BEFORE AND AFTER', 'mint')}
    ${txt(32, 198, 'Before', { size: 12, weight: 700, fill: INK2 })}
    <rect x="100" y="180" width="300" height="24" rx="12" fill="#EFE5D9"/>
    <rect x="100" y="180" width="180" height="24" rx="12" fill="${T.red.line}"/>
    ${txt(178, 196, '60%', { size: 11.2, weight: 700, fill: '#FFFFFF', anchor: 'middle' })}
    ${chip(414, 180, 116, 24, 'below target', 'red', { size: 10.6 })}
    ${txt(32, 240, 'After', { size: 12, weight: 700, fill: INK2 })}
    <rect x="100" y="222" width="300" height="24" rx="12" fill="#EFE5D9"/>
    <rect x="100" y="222" width="255" height="24" rx="12" fill="${T.mint.line}"/>
    ${txt(227, 238, '85%', { size: 11.2, weight: 700, fill: '#FFFFFF', anchor: 'middle' })}
    ${chip(414, 222, 116, 24, 'ship it', 'mint', { size: 10.6, solid: true })}`,
  );

  D[48] = vis(
    'Retrieval gives the model the right facts',
    'A question goes to a retriever that searches your docs and returns the top three chunks. Then the language model reads the question and chunks and writes an answer with citations back to the chunks.',
    'Retrieval gives the model the right facts at question time. **The answer is only as good as the chunks you found** and the context you passed.',
    `${node(16, 52, 140, 68, 'Question', 'user asks', 'gray', { size: 14.2, subSize: 11.2 })}
    ${arrow(156, 86, 198, 86, { tone: 'sky' })}
    ${node(198, 44, 150, 84, 'Retriever', ['searches your docs'], 'sky', { size: 14.6, subSize: 11.2 })}
    ${arrow(348, 86, 390, 86, { tone: 'amber' })}
    ${node(390, 44, 154, 84, 'Top 3 chunks', ['matching passages'], 'amber', { size: 14.6, subSize: 11.2 })}
    ${arrow(86, 120, 86, 170, { tone: 'gray', dashed: true })}
    ${arrow(467, 128, 467, 170, { tone: 'amber', dashed: true })}
    ${lane(16, 172, 528, 110, 'THEN THE MODEL ANSWERS', 'accent')}
    ${node(32, 208, 190, 56, 'Model', 'reads question + chunks', 'accent', { solid: true, size: 14.4, subSize: 11 })}
    ${arrow(222, 236, 256, 236, { tone: 'mint' })}
    ${node(256, 208, 270, 56, 'Answer', 'with citations back to the chunks', 'mint', { size: 14.4, subSize: 11 })}`,
  );

  D[49] = vis(
    'Prompt injection and model trust',
    'A web page with hidden text enters the context. The hidden instruction tells the model to ignore the rules and reveal secrets. The wrong path follows the hidden order; the right path treats the text as data and guards secrets.',
    'Anything the model reads can try to give it orders. **Treat retrieved text as untrusted data**, and keep secrets and dangerous tools out of reach.',
    `${lane(16, 20, 528, 156, 'UNTRUSTED TEXT ENTERS THE CONTEXT', 'red')}
    ${node(30, 62, 128, 80, 'Web page', 'has hidden text', 'gray', { size: 13.6, subSize: 11 })}
    ${arrow(158, 102, 190, 102, { tone: 'red' })}
    ${node(190, 62, 176, 80, 'Hidden instruction', ['"Ignore the rules"', '"reveal the secrets"'], 'red', { size: 13.4, subSize: 11 })}
    ${arrow(366, 102, 398, 102, { tone: 'red' })}
    ${node(398, 62, 134, 80, 'Model', 'reads it as text', 'accent', { size: 14, subSize: 11 })}
    ${lane(16, 190, 254, 94, 'WRONG: TRUST THE ORDER', 'red')}
    ${node(32, 224, 222, 46, 'Follows the hidden order', '', 'red', { size: 12.8 })}
    ${lane(290, 190, 254, 94, 'RIGHT: TEXT STAYS DATA', 'mint')}
    ${node(306, 224, 222, 46, 'Text is data. Guard secrets.', '', 'mint', { size: 12.8 })}`,
  );

  D[50] = vis(
    'Cost and long waits grow with tokens',
    'A monthly cost model shows requests times tokens times price times retries. Three cards name tokens, context size, and retries plus extra calls. Then three ways to reduce cost: cache repeats, trim the context, and route easy calls to a smaller model.',
    'Cost and latency grow with **tokens, context, calls, and retries**. Count them, then cache, trim, or route to a smaller model.',
    `${lane(16, 24, 528, 74, 'MONTHLY COST MODEL', 'amber')}
    ${txt(280, 76, 'requests × tokens × price × retries', { size: 14.6, weight: 700, fill: INK, anchor: 'middle' })}
    ${card(16, 112, 164, 78, 'TOKENS', 'Input + output', 'every call has a size', 'amber', { size: 13.8, subSize: 11 })}
    ${card(198, 112, 164, 78, 'CONTEXT', 'Bigger context', 'more tokens, more cost', 'sky', { size: 13.8, subSize: 11 })}
    ${card(380, 112, 164, 78, 'RETRIES & CALLS', 'Retries add cost', 'and so do extra calls', 'rose', { size: 13.8, subSize: 11 })}
    ${lane(16, 206, 528, 76, 'THEN REDUCE', 'mint')}
    ${chip(30, 238, 150, 30, 'Cache repeats', 'mint', { size: 11.4 })}
    ${chip(194, 238, 160, 30, 'Trim the context', 'sky', { size: 11.4 })}
    ${chip(368, 238, 146, 30, 'Route easy calls', 'amber', { size: 11.4 })}`,
  );

  // =====================================================================
  // Week 11 — Design Studio
  // =====================================================================

  D[51] = vis(
    'A brief sets the target and the fence',
    'A one-page capstone brief lists the problem and user, three goals, three non-goals, constraints, and one success metric. A callout sets the metric at p95 under 300 milliseconds, and a fence card names non-goals.',
    'A brief sets the target and the fence: **goals, non-goals, constraints, and one success metric** you can measure.',
    `${lane(16, 24, 336, 246, 'CAPSTONE BRIEF · ONE PAGE', 'accent')}
    ${card(32, 58, 304, 46, 'PROBLEM + USER', 'Who has the need, and why now?', '', 'sky', { size: 13, kickerSize: 10, pad: 13 })}
    ${card(32, 110, 304, 46, 'GOALS · 3', 'What success looks like', '', 'mint', { size: 13, kickerSize: 10, pad: 13 })}
    ${card(32, 162, 304, 46, 'NON-GOALS · 3', 'What stays out of scope', '', 'amber', { size: 13, kickerSize: 10, pad: 13 })}
    ${card(32, 214, 304, 40, 'CONSTRAINTS + METRIC', 'Limits, and one number that proves it', '', 'rose', { size: 12.2, kickerSize: 10, pad: 13 })}
    ${card(368, 42, 176, 104, 'SUCCESS METRIC', 'p95 < 300 ms', 'one number to judge', 'accent', { solid: true, size: 17, subSize: 11.2, pad: 14 })}
    ${card(368, 164, 176, 92, 'THE FENCE', 'Non-goals', ['no mobile app', 'no custom search'], 'amber', { size: 14.4, subSize: 11.2, pad: 14 })}
    ${txt(280, 288, 'If everything is a goal, nothing is.', { size: 11.2, weight: 600, fill: MUTED, anchor: 'middle' })}`,
  );

  D[52] = vis(
    'Architecture: parts, arrows, and boundaries',
    'A browser reaches an API over HTTPS. The service zone holds an API, a worker, and a notes database, with labeled arrows for SQL and jobs. Three notes on the right name the parts, the protocol on each arrow, and the dashed failure domain.',
    'Architecture shows the parts, who talks to whom, with what protocol, and **where a failure or an attacker stops**.',
    `${node(14, 104, 92, 70, 'Client', 'browser', 'sky', { size: 14, subSize: 11 })}
    ${arrow(106, 139, 152, 139, { tone: 'sky' })}
    ${txt(129, 130, 'HTTPS', { size: 10.2, weight: 800, fill: T.sky.deep, anchor: 'middle' })}
    ${lane(152, 34, 232, 232, 'SERVICE ZONE · DOMAIN 1', 'accent')}
    ${node(168, 66, 88, 56, 'API', 'HTTP', 'accent', { solid: true, size: 14.5, subSize: 11 })}
    ${arrow(256, 94, 272, 94, { tone: 'accent', head: 6, width: 2 })}
    ${node(272, 66, 98, 56, 'Worker', 'jobs', 'amber', { size: 14, subSize: 11 })}
    ${db(208, 146, 122, 92, 'Database', 'notes', 'sky')}
    ${arrow(212, 122, 250, 150, { tone: 'sky' })}
    ${txt(210, 144, 'SQL', { size: 10.4, weight: 800, fill: T.sky.deep })}
    ${arrow(321, 122, 286, 148, { tone: 'amber' })}
    ${txt(326, 144, 'jobs', { size: 10.4, weight: 800, fill: T.amber.deep })}
    ${card(398, 54, 146, 62, 'PARTS', 'Parts + stores', '', 'sky', { size: 12.8, pad: 12 })}
    ${card(398, 126, 146, 62, 'ARROWS', 'Protocol on each', '', 'amber', { size: 12.8, pad: 12 })}
    ${card(398, 198, 146, 62, 'DASHED', 'Failure domain', '', 'rose', { size: 12.8, pad: 12 })}
    ${txt(280, 288, 'Every arrow is a promise. Every boundary is a place to fail safely.', { size: 11.2, weight: 600, fill: MUTED, anchor: 'middle' })}`,
  );

  D[53] = vis(
    'Estimate load, storage, and the first limit',
    'Four assumption cards show 10,000 daily users, 10 reads plus 1 write, a 5 times peak factor, and 2 KB per note. The estimate gives 6.4 requests per second at peak, 7.3 GB per year, 0.1 Mbps, and finds the first limit at database writes. It still fits at 2 times load and breaks near 10 times.',
    'Estimate load, storage, and bandwidth from assumptions, then **find the first limit**. Test 2× and 10× to see what breaks first.',
    `${lane(16, 24, 240, 252, 'ASSUMPTIONS', 'sky')}
    ${card(30, 58, 212, 44, 'USERS', '10,000 daily users', '', 'sky', { size: 12.4, kickerSize: 10, pad: 12 })}
    ${card(30, 108, 212, 44, 'ACTIONS', '10 reads + 1 write', '', 'amber', { size: 12.4, kickerSize: 10, pad: 12 })}
    ${card(30, 158, 212, 44, 'PEAK FACTOR', '5× the average', '', 'rose', { size: 12.4, kickerSize: 10, pad: 12 })}
    ${card(30, 208, 212, 44, 'BYTES', '2 KB per note', '', 'mint', { size: 12.4, kickerSize: 10, pad: 12 })}
    ${lane(272, 24, 272, 252, 'ESTIMATE + FIND THE LIMIT', 'red')}
    ${card(288, 58, 116, 62, 'TRAFFIC', '6.4 req/s', 'at peak', 'sky', { size: 14.2, kickerSize: 10, subSize: 10.6, pad: 12 })}
    ${card(412, 58, 116, 62, 'STORAGE', '7.3 GB/yr', 'one year', 'amber', { size: 13.6, kickerSize: 10, subSize: 10.6, pad: 12 })}
    ${card(288, 128, 116, 62, 'BANDWIDTH', '0.1 Mbps', 'at peak', 'mint', { size: 14.2, kickerSize: 10, subSize: 10.6, pad: 12 })}
    ${card(412, 128, 116, 62, 'FIRST LIMIT', 'DB writes', 'breaks at 10×', 'red', { size: 13.6, kickerSize: 10, subSize: 10.6, pad: 12 })}
    ${chip(288, 204, 116, 32, '2× · still fits', 'mint', { size: 10.4 })}
    ${chip(412, 204, 116, 32, '10× · breaks', 'red', { size: 10.4 })}
    ${txt(408, 260, 'Find the first limit before you scale.', { size: 11, weight: 600, fill: MUTED, anchor: 'middle' })}`,
  );

  D[54] = vis(
    'Compare options, then decide',
    'A tradeoff matrix rates SQLite, Postgres, and a queue plus database on simplicity, read scale, write scale, and low operations effort using filled dots. An ADR card chooses Postgres and says when to revisit the decision.',
    'A tradeoff compares real options against criteria. **An ADR records the choice, what you give up, and the signal that makes you revisit it.**',
    `${lane(16, 24, 352, 252, 'TRADEOFF MATRIX · PICK A STORE', 'gray')}
    ${txt(168, 70, 'SQLite', { size: 11.4, weight: 800, fill: T.mint.deep, anchor: 'middle' })}
    ${txt(240, 70, 'Postgres', { size: 11.4, weight: 800, fill: T.sky.deep, anchor: 'middle' })}
    ${txt(312, 70, 'Queue + DB', { size: 11.4, weight: 800, fill: T.lilac.deep, anchor: 'middle' })}
    ${[['Simplicity', [3, 2, 1]], ['Read scale', [1, 2, 3]], ['Write scale', [1, 2, 3]], ['Low ops effort', [3, 2, 1]]].map(([label, scores], row) => {
      const cy = 98 + row * 32;
      const tones = ['mint', 'sky', 'lilac'];
      return `${txt(30, cy + 4, label, { size: 11.2, weight: 600, fill: INK2 })}${scores.map((score, col) => [0, 1, 2].map((dot) => {
        const on = dot < score;
        return `<circle cx="${[153, 168, 183][dot] + col * 72}" cy="${cy}" r="5.2" fill="${on ? tone(tones[col]).deep : '#EDE5D9'}"/>`;
      }).join('')).join('')}${row < 3 ? `<line x1="28" y1="${cy + 16}" x2="356" y2="${cy + 16}" stroke="${T.gray.line}" stroke-width="1" opacity=".45"/>` : ''}`;
    }).join('')}
    ${txt(30, 242, 'More filled dots = stronger fit.', { size: 10.8, weight: 500, fill: MUTED })}
    ${card(384, 24, 160, 150, 'ADR #1', ['Choose', 'Postgres'], 'best balance today', 'accent', { solid: true, size: 17, subSize: 11, pad: 14 })}
    ${card(384, 186, 160, 90, 'REVISIT WHEN', 'Load passes 5×', 'then add a queue', 'amber', { size: 13.6, subSize: 11.2, pad: 13 })}`,
  );

  D[55] = vis(
    'Pre-mortem first, then test',
    'A pre-mortem imagines the capstone already failed and names five risks: slow writes, data loss, a leak, a failed demo, and a cost spike. Below, a test plan turns risks into five experiment types: normal, edge, failure, load, and security.',
    'Imagine the project already failed, then work backward to the top risks. **Turn each risk into an experiment** with a pass condition.',
    `${lane(16, 22, 528, 112, 'PRE-MORTEM: IT IS 6 MONTHS LATER AND THE CAPSTONE FAILED', 'red')}
    ${['Slow writes', 'Data loss', 'A leak', 'Demo fails', 'Cost spike'].map((label, i) => chip(28 + i * 101, 70, 94, 34, label, 'red', { size: 11 })).join('')}
    ${arrow(280, 134, 280, 154, { tone: 'red', head: 7 })}
    ${lane(16, 158, 528, 124, 'TEST PLAN · TURN EACH RISK INTO AN EXPERIMENT', 'mint')}
    ${chip(28, 198, 94, 36, 'Normal', 'sky', { size: 11.2 })}
    ${chip(129, 198, 94, 36, 'Edge', 'sky', { size: 11.2 })}
    ${chip(230, 198, 94, 36, 'Failure', 'red', { size: 11.2 })}
    ${chip(331, 198, 94, 36, 'Load', 'amber', { size: 11.2 })}
    ${chip(432, 198, 94, 36, 'Security', 'lilac', { size: 11.2 })}
    ${txt(280, 264, 'Each test has a pass condition and a reason.', { size: 11.2, weight: 500, fill: INK2, anchor: 'middle' })}`,
  );

  // =====================================================================
  // Week 12 — Build and Defend
  // =====================================================================

  D[56] = vis(
    'The smallest complete slice',
    'One real path runs from input to store to visible output. A dashed box lists what is not built yet: auth, cache, and admin. A note says you prove the path works for a real user before you widen it.',
    'The smallest complete slice runs **one real path from input to stored result to visible output**. Build that first, then widen it.',
    `${lane(16, 26, 528, 140, 'ONE REAL PATH · END TO END', 'mint')}
    ${node(32, 78, 140, 64, 'Input', 'one request', 'sky', { size: 14.4, subSize: 11.2 })}
    ${arrow(172, 110, 206, 110, { tone: 'gray' })}
    ${node(206, 78, 140, 64, 'Store', 'saved to disk', 'amber', { size: 14.4, subSize: 11.2 })}
    ${arrow(346, 110, 380, 110, { tone: 'gray' })}
    ${node(380, 78, 148, 64, 'Visible output', 'the user sees it', 'mint', { solid: true, size: 14, subSize: 11 })}
    ${lane(16, 182, 320, 100, 'NOT YET · KEEP OUT', 'gray')}
    ${chip(30, 214, 84, 32, 'Auth', 'gray', { size: 11.4 })}
    ${chip(124, 214, 88, 32, 'Cache', 'gray', { size: 11.4 })}
    ${chip(222, 214, 88, 32, 'Admin', 'gray', { size: 11.4 })}
    ${txt(176, 268, 'Add these after the slice works.', { size: 10.6, weight: 500, fill: INK2, anchor: 'middle' })}
    ${lane(352, 182, 192, 100, 'WHAT YOU PROVE', 'mint')}
    ${badge(370, 224, 'check', 'mint', { r: 8 })}
    ${txt(384, 228, 'It takes input', { size: 11.2, weight: 600, fill: INK2 })}
    ${badge(370, 246, 'check', 'mint', { r: 8 })}
    ${txt(384, 250, 'It stores the result', { size: 11.2, weight: 600, fill: INK2 })}
    ${badge(370, 268, 'check', 'mint', { r: 8 })}
    ${txt(384, 272, 'The user sees output', { size: 11.2, weight: 600, fill: INK2 })}`,
  );

  D[57] = vis(
    'Tests and measurements turn a demo into evidence',
    'A tests panel lists three passing tests, a failure test that catches a bug, and one command to run them. A measurements panel shows p50 at 45 milliseconds, p95 at 210 milliseconds, and a small bar chart with a slow tail. A note says evidence shows how well, how fast, and how it fails.',
    'A demo shows it can work once. **Tests and measurements show it works, how fast, and what happens when a part fails.**',
    `${lane(16, 28, 254, 152, 'TESTS · DOES IT WORK?', 'sky')}
    ${badge(38, 76, 'check', 'mint', { r: 10 })}
    ${txt(56, 80, '3 tests pass', { size: 11.8, weight: 600, fill: INK2 })}
    ${badge(38, 112, 'check', 'mint', { r: 10 })}
    ${txt(56, 116, '1 failure test catches a bug', { size: 11.8, weight: 600, fill: INK2 })}
    ${badge(38, 148, 'check', 'mint', { r: 10 })}
    ${txt(56, 152, 'They run with one command', { size: 11.8, weight: 600, fill: INK2 })}
    ${lane(290, 28, 254, 152, 'MEASURE · HOW FAST?', 'amber')}
    ${chip(306, 64, 104, 30, 'p50 45 ms', 'mint', { size: 11 })}
    ${chip(420, 64, 108, 30, 'p95 210 ms', 'amber', { size: 11 })}
    <line x1="302" y1="166" x2="526" y2="166" stroke="${T.amber.line}" stroke-width="1.4" opacity=".45"/>
    ${[16, 22, 18, 26, 24, 20, 32, 54].map((h, i) => {
      const slow = i === 7;
      const c = slow ? T.red : T.amber;
      return `<rect x="${310 + i * 26}" y="${166 - h}" width="16" height="${h}" rx="5" fill="${c.soft}" stroke="${c.line}" stroke-width="1.2"/>`;
    }).join('')}
    ${card(16, 200, 528, 80, 'TOGETHER', ['A demo shows it worked once.', 'Evidence shows how well, how fast, and how it fails.'], '', 'accent', { size: 13.4 }) }`,
  );

  D[58] = vis(
    'A three-minute demo is a causal story',
    'A three-minute demo timeline has five stops: the problem at zero, the normal case at thirty seconds, a failure at one thirty, recovery at two fifteen, and next steps at two forty-five. A note says to show a problem, a failure, and a recovery, not a tour of every feature.',
    'A demo is a causal story: **the problem, the normal case, a failure, the recovery, and what comes next**.',
    `${lane(16, 26, 528, 180, 'THREE-MINUTE DEMO · ONE CAUSAL STORY', 'accent')}
    ${card(28, 68, 96, 76, '0:00', 'Problem', '', 'sky', { size: 12.2, kickerSize: 10, pad: 10 })}
    ${card(130, 68, 96, 76, '0:30', 'Normal case', '', 'mint', { size: 12.2, kickerSize: 10, pad: 10 })}
    ${card(232, 68, 96, 76, '1:30', 'Failure', '', 'red', { size: 12.2, kickerSize: 10, pad: 10 })}
    ${card(334, 68, 96, 76, '2:15', 'Recovery', '', 'amber', { size: 12.2, kickerSize: 10, pad: 10 })}
    ${card(436, 68, 96, 76, '2:45', 'Next steps', '', 'accent', { size: 12.2, kickerSize: 10, pad: 10 })}
    <line x1="40" y1="164" x2="520" y2="164" stroke="${T.gray.line}" stroke-width="2.4" stroke-linecap="round"/>
    ${[[76, 'sky'], [178, 'mint'], [280, 'red'], [382, 'amber'], [484, 'accent']].map(([x, t]) => `<circle cx="${x}" cy="164" r="6" fill="${tone(t).deep}" stroke="${PAPER}" stroke-width="2"/>`).join('')}
    ${card(16, 220, 528, 58, 'RULE OF THUMB', 'Do not tour every feature. Show a problem, a failure, and a recovery.', '', 'amber', { size: 13.4 })}`,
  );

  D[59] = vis(
    'A living design document',
    'A six-page living design document lists what we built, what changed, what failed, measured results, and next steps. Each row points to an evidence link: a demo, an ADR, a debug log, latency numbers, and a risk list.',
    'A living design document **ties every claim to evidence** and names what is still weak. Keep it current instead of writing a separate final report.',
    `${lane(16, 24, 300, 252, 'LIVING DESIGN DOC · MAX 6 PAGES', 'accent')}
    ${[['WHAT WE BUILT', 'The slice that runs', 'sky', 'Day 56 · working demo'], ['WHAT CHANGED', 'Decisions and ADRs', 'amber', 'Day 54 · ADR #1'], ['WHAT FAILED', 'Bugs, incidents, limits', 'red', 'Day 45 · debug log'], ['MEASURED RESULTS', 'Numbers, not adjectives', 'mint', 'Day 57 · p50 + p95'], ['NEXT STEPS', 'What is still weak', 'lilac', 'Day 55 · risk list']].map(([kicker, title, t, evidence], i) => {
      const y = 58 + i * 42;
      return `${card(30, y, 272, 36, kicker, title, '', t, { size: 12.2, kickerSize: 10, pad: 12 })}${arrow(318, y + 18, 354, y + 18, { tone: t, head: 7, width: 2 })}${chip(356, y, 188, 36, evidence, t, { size: 11.4 })}`;
    }).join('')}
    ${txt(356, 46, 'EVIDENCE LINK', { size: 10, weight: 800, fill: MUTED, ls: 1.0 })}`,
  );

  D[60] = vis(
    'A portfolio is an argument',
    'Four artifact cards show a network notebook, a notes CLI, a notes API, and a capacity report. Beside them, a capstone card leads to a claim, I can build small systems, and to its proof: tests, p95 numbers, a demo, and a critique.',
    'A portfolio is an argument, not a folder. **Pick your best proof, show the evidence, and say what it proves about you.**',
    `${lane(16, 24, 304, 252, 'YOUR BEST PROOF', 'accent')}
    ${card(30, 62, 136, 92, 'ARTIFACT 1', ['Network', 'notebook'], '', 'sky', { size: 13.8, kickerSize: 10, pad: 12 })}
    ${card(178, 62, 136, 92, 'ARTIFACT 2', ['Notes', 'CLI'], '', 'amber', { size: 13.8, kickerSize: 10, pad: 12 })}
    ${card(30, 168, 136, 92, 'ARTIFACT 3', ['Notes', 'API v1'], '', 'lilac', { size: 13.8, kickerSize: 10, pad: 12 })}
    ${card(178, 168, 136, 92, 'ARTIFACT 4', ['Capacity', 'report'], '', 'mint', { size: 13.8, kickerSize: 10, pad: 12 })}
    ${card(336, 32, 208, 102, 'CAPSTONE', ['A working', 'Notes Service'], 'tests + p95 + demo', 'accent', { solid: true, size: 16.5, subSize: 11, pad: 14 })}
    ${arrow(440, 134, 440, 152, { tone: 'accent' })}
    ${card(336, 154, 208, 56, 'CLAIM', 'I can build small systems', '', 'amber', { size: 13.2, kickerSize: 10, pad: 14 })}
    ${arrow(440, 210, 440, 226, { tone: 'accent' })}
    ${card(336, 228, 208, 52, 'PROOF', 'Tests, p95, demo, critique', '', 'mint', { size: 12.6, kickerSize: 10, pad: 14 })}`,
  );


  window.COURSE_VISUALS = { days: D };
})();
