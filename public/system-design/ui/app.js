(() => {
  'use strict';

  const DATA = window.COURSE_DATA;
  const VISUALS = window.COURSE_VISUALS || { days: {} };
  const PHOTOS = window.COURSE_PHOTOS || {};
  const viewEl = document.getElementById('view');
  if (!DATA) {
    viewEl.innerHTML = '<div class="panel-card"><h2>Course data did not load.</h2><p>Open <code>index.html</code> from the <code>system-design-course</code> folder so it can find <code>ui/course-data.js</code>.</p></div>';
    return;
  }

  const WEEKS = DATA.weeks;
  const DAYS = DATA.days;
  const MEMO = DATA.memoQuestions;
  const DAILY_Q = DATA.dailyQuestions;
  const STORAGE_KEY = 'system-design-apprenticeship:v1';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const icon = (name, cls = '') => `<svg class="icon${cls ? ' ' + cls : ''}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
  const pad2 = (n) => String(n).padStart(2, '0');
  const isFilled = (value) => typeof value === 'string' && value.trim().length > 0;
  const weekOf = (day) => WEEKS[DAYS[String(day)].week - 1];
  const firstDayOfWeek = (week) => (week - 1) * 5 + 1;

  function esc(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escAttr(value) {
    return esc(value).replace(/'/g, '&#39;');
  }

  // ---------- Inline and block Markdown ----------

  let headingSlugCount = new Map();

  function emphasize(text) {
    return text
      .replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');
  }

  function inlineMd(source) {
    let text = esc(source);
    const stash = [];
    const put = (html) => `\u0000${stash.push(html) - 1}\u0000`;

    text = text.replace(/`([^`\n]+)`/g, (_, code) => put(`<code>${code}</code>`));
    text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
      const safe = /^(https?:\/\/|mailto:|#)/i.test(url) ? url : '#';
      const ext = /^https?:\/\//i.test(safe) ? ' target="_blank" rel="noopener noreferrer"' : '';
      return put(`<a href="${safe}"${ext}>${emphasize(label)}</a>`);
    });
    text = emphasize(text);

    let guard = 0;
    while (text.includes('\u0000') && guard < 6) {
      text = text.replace(/\u0000(\d+)\u0000/g, (_, index) => stash[Number(index)] ?? '');
      guard += 1;
    }
    return text;
  }

  function slugify(raw) {
    const plain = raw
      .replace(/`/g, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[*_]/g, '')
      .replace(/[^a-zA-Z0-9\s-]/g, '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '-') || 'section';
    const seen = headingSlugCount.get(plain) || 0;
    headingSlugCount.set(plain, seen + 1);
    return seen ? `${plain}-${seen + 1}` : plain;
  }

  function listItemAt(lines, index) {
    const match = /^(\s*)([-*+]|\d+\.)\s+(.*)$/.exec(lines[index]);
    if (!match) return null;
    return {
      indent: match[1].replace(/\t/g, '  ').length,
      ordered: /\d/.test(match[2]),
      text: match[3],
    };
  }

  function isBlockStart(line) {
    const trimmed = line.trim();
    return /^(#{1,4}\s|```|>)/.test(trimmed)
      || /^([-*+]|\d+\.)\s+/.test(trimmed)
      || /^---+\s*$/.test(trimmed)
      || trimmed.startsWith('|');
  }

  function splitTableRow(line) {
    let row = line.trim();
    if (row.startsWith('|')) row = row.slice(1);
    if (row.endsWith('|')) row = row.slice(0, -1);
    return row.split('|').map((cell) => cell.trim());
  }

  function isTableSeparator(line) {
    return /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(line);
  }

  function renderMarkdown(markdown) {
    headingSlugCount = new Map();
    const lines = String(markdown || '').replace(/\r\n?/g, '\n').split('\n');
    const out = [];
    let i = 0;

    function parseList(start, baseIndent) {
      const first = listItemAt(lines, start);
      const ordered = first.ordered;
      let html = ordered ? '<ol>' : '<ul>';
      let k = start;

      while (k < lines.length) {
        const item = listItemAt(lines, k);
        if (!item || item.indent !== baseIndent) break;
        let content = item.text;
        let children = '';
        k += 1;

        while (k < lines.length) {
          const nextLine = lines[k];
          if (!nextLine.trim()) break;
          const nextItem = listItemAt(lines, k);
          if (nextItem) {
            if (nextItem.indent > baseIndent) {
              const sub = parseList(k, nextItem.indent);
              children += sub.html;
              k = sub.next;
              continue;
            }
            break;
          }
          if (/^\s+/.test(nextLine) && !isBlockStart(nextLine)) {
            content += ' ' + nextLine.trim();
            k += 1;
            continue;
          }
          break;
        }

        html += `<li>${inlineMd(content)}${children}</li>`;
      }

      html += ordered ? '</ol>' : '</ul>';
      return { html, next: k };
    }

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();
      if (!trimmed) {
        i += 1;
        continue;
      }

      const fence = /^```(.*)$/.exec(trimmed);
      if (fence) {
        i += 1;
        const code = [];
        while (i < lines.length && !/^```/.test(lines[i].trim())) {
          code.push(lines[i]);
          i += 1;
        }
        if (i < lines.length) i += 1;
        const lang = fence[1].trim();
        out.push(`<pre class="code-block"${lang ? ` data-lang="${escAttr(lang)}"` : ''}><code>${esc(code.join('\n'))}</code></pre>`);
        continue;
      }

      if (/^---+\s*$/.test(trimmed)) {
        out.push('<hr>');
        i += 1;
        continue;
      }

      const heading = /^(#{1,4})\s+(.+?)\s*$/.exec(line);
      if (heading) {
        const level = heading[1].length;
        const id = slugify(heading[2]);
        out.push(`<h${level} id="${id}">${inlineMd(heading[2])}</h${level}>`);
        i += 1;
        continue;
      }

      if (trimmed.startsWith('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
        const headers = splitTableRow(line);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith('|')) {
          rows.push(splitTableRow(lines[i]));
          i += 1;
        }
        const thead = headers.map((cell) => `<th>${inlineMd(cell)}</th>`).join('');
        const tbody = rows.map((row) => `<tr>${headers.map((_, cellIndex) => `<td>${inlineMd(row[cellIndex] ?? '')}</td>`).join('')}</tr>`).join('');
        out.push(`<div class="table-wrap"><table><thead><tr>${thead}</tr></thead><tbody>${tbody}</tbody></table></div>`);
        continue;
      }

      if (/^>\s?/.test(line)) {
        const quoted = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) {
          quoted.push(lines[i].replace(/^>\s?/, ''));
          i += 1;
        }
        out.push(`<blockquote><p>${inlineMd(quoted.join(' ').trim())}</p></blockquote>`);
        continue;
      }

      const startItem = listItemAt(lines, i);
      if (startItem) {
        const list = parseList(i, startItem.indent);
        out.push(list.html);
        i = list.next;
        continue;
      }

      const paragraph = [trimmed];
      i += 1;
      while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) {
        paragraph.push(lines[i].trim());
        i += 1;
      }
      out.push(`<p>${inlineMd(paragraph.join(' '))}</p>`);
    }

    return out.join('\n');
  }

  // ---------- Local state ----------

  function blankState() {
    return { version: 1, logs: {}, completed: {}, weekly: {} };
  }

  function normalizeState(raw) {
    const base = blankState();
    if (!raw || typeof raw !== 'object') return base;

    if (raw.logs && typeof raw.logs === 'object') {
      Object.entries(raw.logs).forEach(([day, log]) => {
        if (!DAYS[String(day)] || !log || typeof log !== 'object') return;
        const clean = {};
        Object.entries(log).forEach(([key, value]) => {
          if (typeof value === 'string') clean[key] = value;
        });
        base.logs[String(day)] = clean;
      });
    }

    if (raw.completed && typeof raw.completed === 'object') {
      Object.entries(raw.completed).forEach(([day, stamp]) => {
        if (!DAYS[String(day)] || !stamp) return;
        base.completed[String(day)] = typeof stamp === 'string' ? stamp : new Date().toISOString();
      });
    }

    if (raw.weekly && typeof raw.weekly === 'object') {
      Object.entries(raw.weekly).forEach(([week, value]) => {
        const number = Number(week);
        if (!Number.isInteger(number) || number < 1 || number > 12 || !value || typeof value !== 'object') return;
        const clean = { link: typeof value.link === 'string' ? value.link : '', checks: {}, memo: {} };
        if (value.checks && typeof value.checks === 'object') {
          Object.entries(value.checks).forEach(([key, checked]) => {
            if (checked === true) clean.checks[key] = true;
          });
        }
        if (value.memo && typeof value.memo === 'object') {
          Object.entries(value.memo).forEach(([key, text]) => {
            if (typeof text === 'string') clean.memo[key] = text;
          });
        }
        base.weekly[String(number)] = clean;
      });
    }

    return base;
  }

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? normalizeState(JSON.parse(raw)) : blankState();
    } catch (error) {
      return blankState();
    }
  }

  let state = loadState();
  const ui = {
    view: 'today',
    tab: 'learn',
    activeDay: null,
    artifactWeek: null,
    doc: 'guide',
    storageError: false,
  };

  try {
    const probe = `${STORAGE_KEY}:probe`;
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
  } catch (error) {
    ui.storageError = true;
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      ui.storageError = false;
      return true;
    } catch (error) {
      ui.storageError = true;
      return false;
    }
  }

  function logFor(day) {
    const key = String(day);
    if (!state.logs[key]) state.logs[key] = {};
    return state.logs[key];
  }

  function weekly(week) {
    const key = String(week);
    if (!state.weekly[key]) state.weekly[key] = { link: '', checks: {}, memo: {} };
    const entry = state.weekly[key];
    if (typeof entry.link !== 'string') entry.link = '';
    if (!entry.checks || typeof entry.checks !== 'object') entry.checks = {};
    if (!entry.memo || typeof entry.memo !== 'object') entry.memo = {};
    return entry;
  }

  function peekWeekly(week) {
    return state.weekly[String(week)] || { link: '', checks: {}, memo: {} };
  }

  // ---------- Course logic ----------

  function isDayComplete(day) {
    return Boolean(state.completed[String(day)]);
  }

  function completedCount() {
    return Object.keys(state.completed).filter((day) => Boolean(DAYS[String(day)])).length;
  }

  function gateStatus(week) {
    const weekData = WEEKS[week - 1];
    const entry = peekWeekly(week);
    const daysDone = weekData.days.filter(isDayComplete).length;
    const linkDone = isFilled(entry.link);
    const checks = weekData.checks.map((_, index) => entry.checks[index] === true || entry.checks[String(index)] === true);
    const checksDone = checks.filter(Boolean).length;
    const checksTotal = weekData.checks.length;
    const memoTotal = MEMO.length;
    const memoDoneCount = MEMO.filter((question) => isFilled(entry.memo[question.key])).length;
    const memoDone = memoDoneCount === memoTotal;
    const stepsTotal = 5 + 1 + checksTotal + memoTotal;
    const stepsDone = daysDone + (linkDone ? 1 : 0) + checksDone + memoDoneCount;
    return {
      week,
      daysDone,
      linkDone,
      checks,
      checksDone,
      checksTotal,
      memoDoneCount,
      memoTotal,
      memoDone,
      stepsDone,
      stepsTotal,
      pct: Math.round((stepsDone / stepsTotal) * 100),
      complete: daysDone === 5 && linkDone && checksDone === checksTotal && memoDone,
    };
  }

  function weekGateComplete(week) {
    return gateStatus(week).complete;
  }

  function isWeekUnlocked(week) {
    return week === 1 || weekGateComplete(week - 1);
  }

  function isDayUnlocked(day) {
    if (day < 1 || day > 60) return false;
    if (day === 1) return true;
    const week = DAYS[String(day)].week;
    if (week > 1 && !weekGateComplete(week - 1)) return false;
    if (day === firstDayOfWeek(week)) return true;
    return isDayComplete(day - 1);
  }

  function getFocus() {
    for (let day = 1; day <= 60; day += 1) {
      if (isDayComplete(day)) continue;
      const week = DAYS[String(day)].week;
      if (week > 1 && !weekGateComplete(week - 1)) return { type: 'weekGate', week: week - 1 };
      return { type: 'day', day };
    }
    for (let week = 1; week <= 12; week += 1) {
      if (!weekGateComplete(week)) return { type: 'weekGate', week };
    }
    return { type: 'allDone' };
  }

  function lockReason(day) {
    const week = DAYS[String(day)].week;
    if (week > 1 && !weekGateComplete(week - 1)) {
      const previousGate = gateStatus(week - 1);
      const previousWeek = WEEKS[week - 2];
      if (previousGate.daysDone < 5) {
        const firstIncomplete = previousWeek.days.find((item) => !isDayComplete(item));
        return `Finish Week ${week - 1}, then its artifact gate. Next up: Day ${firstIncomplete}.`;
      }
      return `Finish the Week ${week - 1} artifact gate ("${previousWeek.artifact}") to open this week.`;
    }
    if (day > firstDayOfWeek(week) && !isDayComplete(day - 1)) {
      return `Finish Day ${day - 1} first.`;
    }
    return 'Finish the earlier step first.';
  }

  function gateHint(gate) {
    if (gate.daysDone < 5) {
      const left = 5 - gate.daysDone;
      return `Log ${left} more day${left === 1 ? '' : 's'} in Week ${gate.week} first.`;
    }
    if (!gate.linkDone) return 'Add the artifact link or folder.';
    if (gate.checksDone < gate.checksTotal) {
      const left = gate.checksTotal - gate.checksDone;
      return `Confirm ${left} more self-check line${left === 1 ? '' : 's'}.`;
    }
    if (gate.memoDoneCount < gate.memoTotal) {
      const left = gate.memoTotal - gate.memoDoneCount;
      return `Write ${left} more Why Memo answer${left === 1 ? '' : 's'}.`;
    }
    return 'Gate ready.';
  }

  function focusWeekNumber(focus) {
    if (focus.type === 'weekGate') return focus.week;
    if (focus.type === 'day') return DAYS[String(focus.day)].week;
    return 12;
  }

  function displayedDay(focus) {
    if (ui.activeDay != null && DAYS[String(ui.activeDay)] && isDayUnlocked(ui.activeDay)) {
      return Number(ui.activeDay);
    }
    if (focus.type === 'day') return focus.day;
    return null;
  }

  // ---------- Daily worksheet fields ----------

  function getLogFields(day) {
    const dayData = DAYS[String(day)];
    const fields = [
      {
        key: 'idea', group: 'Show your work', label: 'One new idea, in my own words',
        hint: 'Close your notes. Say the main idea simply, as if to a friend.',
        placeholder: 'The main idea is...', rows: 3, size: 'full',
      },
      {
        key: 'built', group: 'Show your work', label: 'What I built',
        hint: day === 1 ? 'Describe your map. Your six-question Why Memo has its own box below.' : 'Name the files, links, or pages you made.',
        placeholder: 'I built...', rows: 4, size: 'full',
      },
      {
        key: 'evidence', group: 'Show your work', label: 'Evidence',
        hint: 'A test output, log, measurement, diagram, or link. "It works" is not evidence.',
        placeholder: 'Paste the result, or link the file...', rows: 3, size: 'full',
      },
      {
        key: 'broke', group: 'Defend it', label: 'What broke or still confuses me',
        hint: 'Be specific. A hidden error is a future outage.',
        placeholder: 'What went wrong, or what is still fuzzy?', rows: 3, size: 'half',
      },
      {
        key: 'question', group: 'Defend it', label: 'One question I still cannot answer',
        hint: 'Leave one real question for your professor.',
        placeholder: 'How does...?', rows: 3, size: 'half',
      },
      {
        key: 'answers', group: 'Defend it', label: 'Answers to the professor questions',
        hint: dayData.studio ? 'Answer the five daily questions from the Build tab.' : 'Number your answers to match the questions in the Build tab.',
        placeholder: '1. ...', rows: dayData.studio ? 4 : 5, size: 'full',
      },
    ];

    if (day === 1) {
      fields.push({
        key: 'whyMemo', group: 'Defend it', label: 'Six-question Why Memo',
        hint: 'Use the six questions in the Build tab. Keep it to one page. The weekly version lives in Artifacts.',
        placeholder: '1. Why this problem...\n2. Why this design...', rows: 7, size: 'full',
      });
    }

    fields.push(
      {
        key: 'memo', group: 'Close the loop', label: 'Daily memo',
        hint: 'Three sentences: what I built and why; what I traded away; what evidence would change my mind.',
        placeholder: 'I built... I traded... I would change my mind if...', rows: 3, size: 'full', sentences: true,
      },
      {
        key: 'ai', group: 'Close the loop', label: 'AI use log',
        hint: 'Write what you asked, what you received, and what you verified. Or write "None".',
        placeholder: 'None - no AI used.', rows: 2, size: 'full', quickFill: true,
      }
    );

    return fields;
  }

  function getGroups(day) {
    const fields = getLogFields(day);
    const log = logFor(day);
    const groups = [];
    fields.forEach((field) => {
      let group = groups.find((item) => item.name === field.group);
      if (!group) {
        group = { name: field.group, fields: [], filled: 0, total: 0 };
        groups.push(group);
      }
      group.fields.push(field);
      group.total += 1;
      if (isFilled(log[field.key])) group.filled += 1;
    });
    return groups;
  }

  function logProgress(day) {
    const fields = getLogFields(day);
    const groups = getGroups(day);
    const filled = groups.reduce((total, group) => total + group.filled, 0);
    const total = fields.length;
    return {
      filled,
      total,
      pct: total ? Math.round((filled / total) * 100) : 0,
      groups,
    };
  }

  function countSentences(text) {
    const trimmed = String(text || '').trim();
    if (!trimmed) return 0;
    const matches = trimmed.match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g) || [];
    return matches.filter((part) => part.trim()).length;
  }

  // ---------- Instant log feedback ----------

  const FEEDBACK_ICONS = { good: 'check', tip: 'bulb', warn: 'info' };

  function wordCount(text) {
    return String(text || '').trim().split(/\s+/).filter(Boolean).length;
  }

  function plainText(text) {
    return String(text || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function hasLinkOrPath(text) {
    return /(https?:\/\/|www\.|\S+\/\S+|[\w-]+\.(py|js|json|jsonl|md|txt|sql|db|html|css|csv|log|sh)\b)/i.test(text);
  }

  function hasNumber(text) {
    return /\d/.test(text);
  }

  function countNumberedAnswers(text, max) {
    const clean = String(text || '').replace(/[*_`]/g, '');
    const collect = (re) => {
      const found = new Set();
      let match;
      while ((match = re.exec(clean))) {
        const n = Number(match[1]);
        if (n >= 1 && n <= max) found.add(n);
      }
      return found;
    };
    const onLines = collect(/(?:^|\n)\s*(\d+)\s*[-.):]\s+\S/g);
    if (onLines.size >= 2) return onLines.size;
    const inline = collect(/(?:^|\s)(\d+)\s*[-.):]\s+\S/g);
    return Math.max(onLines.size, inline.size);
  }

  function logFeedback(day, field, value) {
    const text = String(value || '').trim();
    if (!isFilled(text)) return null;
    const words = wordCount(text);
    const dayData = DAYS[String(day)];

    switch (field.key) {
      case 'idea': {
        if (words < 5) return { level: 'warn', text: 'Say the idea in one full sentence. Add a few more words.' };
        const mine = plainText(text);
        const lesson = plainText(dayData.idea);
        if (mine.length >= 24 && lesson.includes(mine)) {
          return { level: 'tip', text: 'That copies the lesson. Close your notes and say it your own way.' };
        }
        if (words < 8) return { level: 'tip', text: 'Short is good. Add one reason or example so it stands on its own.' };
        return { level: 'good', text: 'Clear and in your own words. Check that it matches the lesson.' };
      }
      case 'built': {
        const concrete = hasLinkOrPath(text)
          || /\b(file|files|script|page|pages|diagram|table|test|tests|command|server|database|map|chart|notebook|doc|document|repo|commit|function|program|app|query|schema|index|report|model|brief|plan|drawing|sketch|wireframe|code|module|endpoint|route|api|cli|json|jsonl|sqlite|screenshot|spreadsheet)\b/i.test(text);
        if (concrete) return { level: 'good', text: 'Concrete. Now make sure the evidence box shows it worked.' };
        if (words < 6) return { level: 'warn', text: 'Name what you made and how you made it.' };
        return { level: 'tip', text: 'Add one concrete detail: a file name, a link, a command, or a page.' };
      }
      case 'evidence': {
        const concrete = hasNumber(text) || hasLinkOrPath(text);
        const resultWord = /\b(passed|failed|output|result|results|log|logs|measured|measure|screenshot|diagram|trace|traceback|assert|expected|actual|returned|printed|shows|showed|responded|commit|diff|error|timeout|exception)\b/i.test(text);
        if (!concrete && !resultWord) {
          if (words < 4) return { level: 'warn', text: 'Evidence beats "it works". Paste a result, a number, a log line, or a link.' };
          return { level: 'warn', text: 'That is a claim, not evidence. Add a result, a number, a log line, or a link.' };
        }
        const future = /\b(hope|will|going to|plan to|later|soon|tomorrow|should)\b/i.test(text);
        if (future && !concrete) return { level: 'tip', text: 'That sounds like a plan. Paste the result when you have it.' };
        return { level: 'good', text: 'That reads like evidence. Keep the raw output too.' };
      }
      case 'broke': {
        if (/^(nothing|none|nope|no|not really|nothing broke|all good|no problems?)[.!]?$/i.test(text)) {
          return { level: 'tip', text: 'If nothing broke, name one thing that still feels fuzzy. That is where the learning is.' };
        }
        if (words < 3) return { level: 'warn', text: 'Be specific: what went wrong, or what is still fuzzy?' };
        return { level: 'good', text: 'Specific. Naming the weak spot is how you fix it.' };
      }
      case 'question': {
        if (words < 3) return { level: 'warn', text: 'Write one real question you cannot answer yet.' };
        const isQuestion = /\?/.test(text) || /^(how|what|why|when|where|which|who|can|could|should|would|does|do|is|are|will)\b/i.test(text);
        if (!isQuestion) return { level: 'tip', text: 'Phrase it as a question, for example: "How does ...?"' };
        if (words < 5) return { level: 'tip', text: 'Make it specific enough for your professor to answer.' };
        return { level: 'good', text: 'A real question. Bring it to your professor.' };
      }
      case 'answers': {
        if (words < 8) return { level: 'warn', text: 'Answer the five questions in a few words each. Number them 1 to 5.' };
        const n = countNumberedAnswers(text, 5);
        if (n < 5) return { level: 'tip', text: `You have ${n} of 5 numbered answers. Number each answer 1 to 5 to match the questions.` };
        if (words < 25) return { level: 'tip', text: 'All 5 are numbered. Add one sentence of reasoning to each.' };
        return { level: 'good', text: 'All 5 answers are numbered. Check that each one points to a fact from your build.' };
      }
      case 'whyMemo': {
        if (words < 10) return { level: 'warn', text: 'Answer the six questions from the Build tab. Number them 1 to 6.' };
        const n = countNumberedAnswers(text, 6);
        if (n < 6) return { level: 'tip', text: `You have ${n} of 6 numbered answers. Number each answer 1 to 6.` };
        if (words < 40) return { level: 'tip', text: 'All 6 are numbered. Add one sentence of evidence to each.' };
        return { level: 'good', text: 'All 6 questions answered. Keep it to one page.' };
      }
      case 'memo': {
        const sentences = countSentences(text);
        if (sentences < 3) return { level: 'warn', text: 'The memo needs three sentences: what you built and why, what you traded, and what would change your mind.' };
        const built = /\b(built|made|wrote|created|drew|mapped|implemented|added|fixed|tested|ran|set up|designed|finished)\b/i.test(text);
        const traded = /\b(traded|trade|gave up|give up|sacrificed|cost|costs|simpler|instead|chose|chosen|cut|dropped|limit|limitation|gave away)\b/i.test(text);
        const mind = /\b(change my mind|change your mind|would change|evidence would|prove me wrong|proved wrong|falsif|disprove|if .* fail|if .* broke)\b/i.test(text);
        if (!traded && !mind) return { level: 'tip', text: 'Name what you traded away and what evidence would change your mind.' };
        if (!traded) return { level: 'tip', text: 'Add what you traded away.' };
        if (!mind) return { level: 'tip', text: 'Add what evidence would change your mind.' };
        if (!built) return { level: 'tip', text: 'Say what you built and why.' };
        if (sentences > 5) return { level: 'tip', text: 'Three tight sentences beat six loose ones. Trim if you can.' };
        return { level: 'good', text: 'Three parts in place: what you built, what you traded, and what would change your mind.' };
      }
      case 'ai': {
        if (/^(none|no|nope|n\/a|na|not used|no ai( used)?|none[ -]+no ai( used)?|no ai was used( here| in this work)?|i (did not|didn'?t) use (any )?ai( at all| here| in this work)?)[.!]?$/i.test(text)) {
          return { level: 'good', text: 'Logged as none. Good.' };
        }
        if (words < 6) return { level: 'warn', text: 'Say what you asked, what you got, and what you checked.' };
        const verified = /\b(verified|checked|tested|ran|compared|confirmed|read|reviewed|validated|reproduced|tried|rewrote|fixed)\b/i.test(text);
        if (!verified) return { level: 'tip', text: 'Add what you verified yourself. AI output is a claim until you check it.' };
        return { level: 'good', text: 'Logged with what you verified. Good.' };
      }
      default:
        return null;
    }
  }

  function logFeedbackSummary(day) {
    const fields = getLogFields(day);
    const log = logFor(day);
    const counts = { good: 0, tip: 0, warn: 0, empty: 0 };
    let firstIssue = null;
    fields.forEach((field) => {
      const value = log[field.key] || '';
      if (!isFilled(value)) { counts.empty += 1; return; }
      const fb = logFeedback(day, field, value);
      if (!fb) { counts.empty += 1; return; }
      if (fb.level === 'good') counts.good += 1;
      else {
        counts[fb.level] += 1;
        if (!firstIssue) firstIssue = { label: field.label, fb };
      }
    });
    let line;
    if (counts.good === 0 && counts.tip === 0 && counts.warn === 0) {
      line = 'Feedback appears as you type. Start with the first box.';
    } else if (firstIssue) {
      line = `Start with "${firstIssue.label}": ${firstIssue.fb.text}`;
    } else if (counts.empty > 0) {
      line = `${counts.empty} empty ${counts.empty === 1 ? 'box' : 'boxes'} left. Keep going.`;
    } else {
      line = 'All boxes look solid. Read it once, then finish the day.';
    }
    return { ...counts, line };
  }

  function feedbackHtml(fb) {
    if (!fb) return '';
    return `${icon(FEEDBACK_ICONS[fb.level] || 'info')}<span>${esc(fb.text)}</span>`;
  }

  function renderCoachSummary(day) {
    const summary = logFeedbackSummary(day);
    return `<div class="coach-strip" data-coach-summary>
      <span class="coach-icon" aria-hidden="true">${icon('sparkles')}</span>
      <div class="coach-copy">
        <strong>Instant feedback</strong>
        <p data-coach-line>${esc(summary.line)}</p>
        <p class="coach-note">This is a local writing check on this device. For real review, <button class="text-btn" type="button" data-action="copy-submission" data-day="${day}">copy your submission</button> and send it to your professor.</p>
      </div>
      <div class="coach-pills" aria-hidden="true">
        <span class="coach-pill is-good"><b data-coach-good>${summary.good}</b> strong</span>
        <span class="coach-pill is-tip"><b data-coach-tip>${summary.tip + summary.warn}</b> to improve</span>
        <span class="coach-pill"><b data-coach-empty>${summary.empty}</b> empty</span>
      </div>
    </div>`;
  }

  // ---------- Formatting helpers ----------

  function formatToday() {
    return new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date());
  }

  function greeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  }

  function formatCompleted(stamp) {
    if (!stamp) return '';
    const date = new Date(stamp);
    if (Number.isNaN(date.getTime())) return '';
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(date);
  }

  function setTheme(weekNumber) {
    const week = WEEKS[Math.min(12, Math.max(1, Number(weekNumber) || 1)) - 1];
    const p = week.palette;
    const root = document.documentElement;
    root.style.setProperty('--accent', p.accent);
    root.style.setProperty('--accent-deep', p.deep);
    root.style.setProperty('--accent-soft', p.soft);
    root.style.setProperty('--accent-tint', p.tint);
    root.style.setProperty('--hero', p.hero);
    root.style.setProperty('--second', p.second);
    root.dataset.week = String(week.week);
  }

  function pageHead(eyebrow, title, sub, right = '') {
    return `<header class="page-head">
      <div class="page-head-copy">
        <p class="eyebrow">${eyebrow}</p>
        <h1 class="page-title">${title}</h1>
        <p class="page-sub">${sub}</p>
      </div>
      ${right ? `<div class="page-head-right">${right}</div>` : ''}
    </header>`;
  }

  function renderOrbit(main, label, fraction, chips) {
    const radius = 92;
    const circumference = 2 * Math.PI * radius;
    const clamped = Math.max(0, Math.min(1, fraction));
    const dash = circumference * clamped;
    return `<div class="hero-art" aria-hidden="true">
      <div class="orbit">
        <svg class="orbit-ring" viewBox="0 0 220 220">
          <circle class="orbit-track" cx="110" cy="110" r="${radius}"></circle>
          <circle class="orbit-value" cx="110" cy="110" r="${radius}" stroke-dasharray="${dash.toFixed(1)} ${circumference.toFixed(1)}"></circle>
        </svg>
        <div class="orbit-center"><span class="orbit-main">${main}</span><span class="orbit-label">${esc(label)}</span></div>
        ${chips.map((chip, index) => `<span class="orbit-chip orbit-chip-${index + 1}">${icon(chip.icon)} ${esc(chip.label)}</span>`).join('')}
        <span class="orbit-spark orbit-spark-1">${icon('sparkles')}</span>
        <span class="orbit-spark orbit-spark-2">${icon('sparkles')}</span>
      </div>
    </div>`;
  }

  function renderDots(done, total) {
    return `<span class="dot-progress" aria-hidden="true">${Array.from({ length: total }, (_, index) => `<span class="${index < done ? 'is-on' : ''}"></span>`).join('')}</span>`;
  }

  // ---------- Visuals ----------

  function weekCover(weekNumber) {
    return `ui/img/week-${pad2(weekNumber)}.jpg`;
  }

  function renderConceptVisual(day) {
    const visual = VISUALS.days && VISUALS.days[String(day)];
    if (!visual) return '';
    const week = weekOf(day);
    return `<figure class="concept-card" data-concept-visual="${day}">
      <div class="concept-head">
        <div class="concept-title">
          <span class="concept-badge" aria-hidden="true">${icon('bulb')}</span>
          <div><span class="eyebrow">Concept in a picture</span><h3>${esc(visual.title)}</h3></div>
        </div>
        <span class="concept-day">Day ${day} · W${week.week}</span>
      </div>
      <div class="concept-canvas">
        <div class="concept-svg" role="img" aria-label="${escAttr(visual.label)}">${visual.svg}</div>
      </div>
      <p class="concept-swipe">${icon('arrow')} Scroll or swipe the picture to see all of it.</p>
      <figcaption class="concept-caption"><span class="mini-label">${icon('bulb')} What to notice</span><p>${inlineMd(visual.caption)}</p></figcaption>
    </figure>`;
  }

  function examplePhotoHtml(day, photo) {
    return `<figure class="example-photo" data-example-photo="${day}">
      <div class="example-photo-frame">
        <img src="${escAttr(photo.src)}" alt="${escAttr(photo.alt)}" width="1200" height="800" loading="lazy" decoding="async">
        <span class="example-photo-tag">Illustration · ${esc(photo.tag)}</span>
      </div>
      <figcaption>
        <span class="mini-label">Example in real life</span>
        <strong>${esc(photo.title)}</strong>
        <p>${inlineMd(photo.caption)}</p>
      </figcaption>
    </figure>`;
  }

  function withExamplePhotos(day, html) {
    const photos = PHOTOS[String(day)] || [];
    let out = html;
    photos.forEach((photo) => {
      const fig = examplePhotoHtml(day, photo);
      const at = out.indexOf(photo.after);
      const close = at === -1 ? -1 : out.indexOf('</p>', at);
      if (close !== -1) {
        const insertAt = close + 4;
        out = out.slice(0, insertAt) + fig + out.slice(insertAt);
        return;
      }
      // The lesson text changed: keep the photo visible after the first paragraph.
      const first = out.indexOf('</p>');
      const fallbackAt = first === -1 ? 0 : first + 4;
      out = out.slice(0, fallbackAt) + fig + out.slice(fallbackAt);
      if (typeof console !== 'undefined' && console.warn) {
        console.warn(`Example photo anchor not found for day ${day}. Check the "after" text in photos.js.`);
      }
    });
    return out;
  }

  // ---------- Today: day view ----------

  function renderDayHero(day, focus) {
    const dayData = DAYS[String(day)];
    const week = weekOf(day);
    const complete = isDayComplete(day);
    const isFocusDay = focus.type === 'day' && focus.day === day;
    const pct = completedCount() / 60;
    return `<section class="hero" aria-labelledby="day-title">
      <div class="hero-copy">
        <div class="hero-pills">
          <span class="soft-chip">Week ${week.week} · ${esc(week.theme)}</span>
          <span class="soft-chip soft-chip--ghost">${icon('clock')} ${esc(dayData.timebox)}</span>
          ${complete ? `<span class="soft-chip soft-chip--done">${icon('check')} Complete</span>` : ''}
        </div>
        <p class="hero-kicker">${isFocusDay ? 'Today' : 'Review'} · Day ${day} of 60</p>
        <h2 class="hero-title" id="day-title">${esc(dayData.title)}</h2>
        <p class="hero-idea">${inlineMd(dayData.idea)}</p>
        <div class="hero-actions">
          <button class="btn btn-dark" type="button" data-tab="learn">${icon('book')} ${isFocusDay ? 'Start lesson' : 'Review lesson'}</button>
          <button class="btn btn-light" type="button" data-tab="build">${icon('hammer')} Open the build</button>
        </div>
      </div>
      ${renderOrbit(pad2(day), 'of 60 days', pct, [
        { icon: 'bulb', label: 'One idea' },
        { icon: 'hammer', label: 'One build' },
        { icon: 'flag', label: 'One proof' },
      ])}
    </section>`;
  }

  function reviewBanner(focus, day) {
    if (focus.type === 'day' && focus.day === day) return '';
    if (focus.type === 'day') {
      return `<div class="review-banner"><span>${icon('compass')} You are reviewing Day ${day}. Your next open day is Day ${focus.day}.</span><button class="btn btn-mini btn-soft" type="button" data-action="go-focus">Back to Day ${focus.day} ${icon('arrow')}</button></div>`;
    }
    if (focus.type === 'weekGate') {
      return `<div class="review-banner"><span>${icon('compass')} You are reviewing Day ${day}. The Week ${focus.week} artifact gate is next.</span><button class="btn btn-mini btn-soft" type="button" data-action="go-focus">Open Week ${focus.week} gate ${icon('arrow')}</button></div>`;
    }
    return `<div class="review-banner"><span>${icon('compass')} You are reviewing Day ${day}. The 60-day core is complete.</span><button class="btn btn-mini btn-soft" type="button" data-action="go-focus">Back to the finish ${icon('arrow')}</button></div>`;
  }

  function todaySubtitle(focus, day) {
    if (day != null) {
      if (focus.type === 'day' && focus.day === day) {
        return `Day ${day} of 60 is ready. One idea, one build, and one honest note.`;
      }
      if (focus.type === 'day') return `Reviewing Day ${day}. Day ${focus.day} is your next open day.`;
      if (focus.type === 'weekGate') return `Reviewing Day ${day}. The Week ${focus.week} artifact gate is next.`;
      return `Reviewing Day ${day}. All 60 days are complete.`;
    }
    if (focus.type === 'weekGate') {
      if (focus.week === 12) return 'All five days of Week 12 are logged. Finish the final artifact gate to close the loop.';
      return `All five days of Week ${focus.week} are logged. Finish the artifact gate to open the next week.`;
    }
    return 'All 60 days and 12 artifact gates are complete. Now make the work easy to see.';
  }

  function renderWorkspace(day) {
    const fields = getLogFields(day);
    const progress = logProgress(day);
    const tabs = [
      { id: 'learn', label: 'Learn', iconName: 'book' },
      { id: 'build', label: 'Build', iconName: 'hammer' },
      { id: 'log', label: 'Log', iconName: 'pen' },
    ];
    return `<section class="workspace" id="workspace" aria-label="Day ${day} workspace">
      <div class="workspace-main">
        <div class="tabbar" role="tablist" aria-label="Lesson, build, and log">
          ${tabs.map((tab) => {
            const active = ui.tab === tab.id;
            return `<button class="tab ${active ? 'is-active' : ''}" id="tab-${tab.id}" role="tab" aria-selected="${active}" aria-controls="tab-panel" tabindex="${active ? 0 : -1}" type="button" data-tab="${tab.id}">
              ${icon(tab.iconName)}<span>${tab.label}</span>${tab.id === 'log' ? `<span class="tab-count" data-tab-count>${progress.filled}/${fields.length}</span>` : ''}
            </button>`;
          }).join('')}
        </div>
        <div class="panel-card tab-panel" id="tab-panel" role="tabpanel" aria-labelledby="tab-${ui.tab}" tabindex="0">
          ${ui.tab === 'learn' ? renderLearnTab(day) : ui.tab === 'build' ? renderBuildTab(day) : renderLogTab(day)}
        </div>
      </div>
      <aside class="rail" aria-label="Day tools">
        <div id="rail-log">${renderRailLog(day)}</div>
        ${renderRhythmCard()}
        ${renderNudgeCard(day)}
      </aside>
    </section>`;
  }

  function panelNext(tab, lead, text, label) {
    return `<div class="panel-next">
      <div class="panel-next-copy"><strong>${esc(lead)}</strong><span>${esc(text)}</span></div>
      <button class="btn btn-accent" type="button" data-tab="${tab}">${esc(label)} ${icon('arrow')}</button>
    </div>`;
  }

  function sourceAnchor(source) {
    return `<a class="source-link" href="${escAttr(source.url)}" target="_blank" rel="noopener noreferrer">
      <span class="source-code">${esc(source.code)}</span><span class="source-name">${esc(source.label)}</span>${icon('arrow-up-right')}
    </a>`;
  }

  function readingAnchor(item) {
    const badge = item.kind === 'pdf' ? 'Free PDF' : 'Free online';
    return `<li class="reading-item">
      <a class="reading-link" href="${escAttr(item.url)}" target="_blank" rel="noopener noreferrer">
        <span class="source-code">${esc(item.code)}</span>
        <span class="reading-main">
          <span class="reading-title">${esc(item.source)} · ${esc(item.section)}</span>
          <span class="reading-meta">${esc(item.meta)}</span>
        </span>
        <span class="reading-badge is-${escAttr(item.kind)}">${badge}</span>
        ${icon('arrow-up-right')}<span class="sr-only"> (opens in a new tab)</span>
      </a>
    </li>`;
  }

  function renderWeekReadings(week) {
    const readings = week.readings || [];
    if (!readings.length && !week.paidNote) return '';
    const list = readings.length
      ? `<ul class="reading-list">${readings.map(readingAnchor).join('')}</ul>`
      : '';
    const paid = week.paidNote
      ? `<p class="reading-paid">${icon('info')} ${esc(week.paidNote)}</p>`
      : '';
    return `<div class="reading-block">
      <div class="reading-head"><h4 class="reading-kicker">Free readings and sections</h4><span class="reading-hint">PDF links open at the chapter or section. Free online readings are marked.</span></div>
      ${list}${paid}
    </div>`;
  }

  function renderWeekSources(week) {
    const head = `<div class="source-head"><span class="source-icon">${icon('book')}</span><div><span class="eyebrow">Go deeper</span><h3>Sources for Week ${week.week}</h3></div></div>`;
    const body = `${renderWeekReadings(week)}${week.sourcesMd
      ? `<div class="prose source-prose">${renderMarkdown(week.sourcesMd)}</div>`
      : `<div class="source-links">${week.sources.map(sourceAnchor).join('')}</div>`}`;
    return `<aside class="source-card">
      ${head}${body}
      <p class="source-note">${icon('info')} The plain words are mine. Check the original source when you want more depth.</p>
    </aside>`;
  }

  function renderLearnTab(day) {
    const dayData = DAYS[String(day)];
    const week = weekOf(day);
    if (dayData.studio) return renderStudioLearn(day);
    return `${renderConceptVisual(day)}
      <article class="lesson-prose prose">${withExamplePhotos(day, renderMarkdown(dayData.learnMd))}</article>
      ${renderWeekSources(week)}
      ${panelNext('build', 'Idea in view.', 'Now make the smallest complete version.', "Open today's build")}`;
  }

  function renderStudioLearn(day) {
    const dayData = DAYS[String(day)];
    const week = weekOf(day);
    const note = week.note ? `<p class="studio-note">${icon('info')} ${esc(week.note)}</p>` : '';
    return `<div class="studio-hero">
        <div class="studio-badge">${icon('sparkles')} Taught in chat</div>
        <h2>This lesson opens with your professor.</h2>
        <p class="studio-lede">Weeks 3 to 12 are taught one day at a time in chat. Ask for the lesson first, then do the build yourself. The map gives you the brief; your professor adds the full explanation and asks questions about your work.</p>
        <div class="studio-idea">
          <span class="mini-label">${icon('bulb')} The one new idea</span>
          <p>${inlineMd(dayData.idea)}</p>
        </div>
        ${note}
        <div class="studio-actions">
          <button class="btn btn-accent" type="button" data-action="copy-tutor" data-day="${day}">${icon('copy')} Copy tutor request</button>
          <button class="btn btn-ghost" type="button" data-tab="build">Preview today's build ${icon('arrow')}</button>
          ${week.week === 10 ? `<button class="btn btn-soft" type="button" data-action="open-doc" data-doc="prompt">${icon('book')} Prompt engineering notes</button>` : ''}
        </div>
      </div>
      ${renderConceptVisual(day)}
      <section class="studio-steps">
        <h3>How to open this day</h3>
        <ol>
          <li><span class="step-num">1</span><div><strong>Ask for the lesson.</strong><p>Send the tutor request, or ask in your own words. Do not ask for the build.</p></div></li>
          <li><span class="step-num">2</span><div><strong>Explain it back.</strong><p>Write the main idea in your own words in today's log.</p></div></li>
          <li><span class="step-num">3</span><div><strong>Build the small thing.</strong><p>Use the build and evidence on the next tab. Log what breaks.</p></div></li>
        </ol>
      </section>
      ${renderWeekSources(week)}
      ${panelNext('build', 'Brief in hand.', 'Ask for the lesson, then make the smallest complete version.', "Preview today's build")}`;
  }

  function renderHeavyBox(heavy) {
    if (!heavy) return '';
    return `<aside class="heavy-box">
      <div class="heavy-head">${icon('flag')} Heavy day: do the minimum pass first</div>
      <div class="heavy-grid">
        <div><span class="mini-label">Minimum pass</span><p>${inlineMd(heavy.min)}</p></div>
        <div><span class="mini-label">Stretch · only after the minimum is checked</span><p>${inlineMd(heavy.stretch)}</p></div>
      </div>
    </aside>`;
  }

  function renderFridayCard(week) {
    if (!week.bullshit) return '';
    return `<aside class="friday-card">
      <div class="friday-icon">${icon('sparkles')}</div>
      <div><span class="mini-label">Friday Bullshit Check #${week.week} · 15 minutes</span><p>${inlineMd(week.bullshit)}</p><p class="friday-source">Use the habit from UW <em>Calling Bullshit</em>. Name the claim, the evidence, and what is missing.</p></div>
    </aside>`;
  }

  function renderBuildTab(day) {
    const dayData = DAYS[String(day)];
    const week = weekOf(day);
    const tutorRule = `<aside class="tutor-rule">${icon('sparkles')}<p><strong>AI is a tutor, not a builder.</strong> Ask for hints, questions, and feedback, not finished code. <button class="text-btn" type="button" data-action="open-doc" data-doc="prompt">Read the rule</button></p></aside>`;
    if (dayData.studio) {
      return `${tutorRule}<div class="build-head">
          <div><span class="eyebrow">Today's build</span><h2>${esc(dayData.title)}</h2></div>
          <span class="soft-chip soft-chip--time">${icon('clock')} ${esc(dayData.timebox)}</span>
        </div>
        ${renderHeavyBox(dayData.heavy)}
        <div class="brief-grid">
          <section class="brief-card brief-card--mint"><span class="brief-label">${icon('hammer')} Make this</span><p>${inlineMd(dayData.build)}</p></section>
          <section class="brief-card brief-card--sky"><span class="brief-label">${icon('flag')} Evidence to keep</span><p>${inlineMd(dayData.evidence)}</p></section>
        </div>
        ${day % 5 === 0 ? renderFridayCard(week) : ''}
        <section class="prof-questions">
          <h3>${icon('sparkles')} Professor questions for today</h3>
          <ol>${DAILY_Q.map((question, index) => `<li><span class="prof-num">${index + 1}</span><span>${esc(question)}</span></li>`).join('')}</ol>
          <p class="hint">Answer these in writing in today's log. Then add the day's evidence.</p>
        </section>
        ${panelNext('log', 'Built it?', 'Show what happened. Evidence beats memory.', "Write today's log")}`;
    }
    return `${tutorRule}<div class="build-head">
        <div><span class="eyebrow">Today's build</span><h2>${esc(dayData.projectTitle)}</h2></div>
        <span class="soft-chip soft-chip--time">${icon('clock')} ${esc(dayData.timebox)}</span>
      </div>
      ${renderHeavyBox(dayData.heavy)}
      <article class="lesson-prose prose build-prose">${renderMarkdown(dayData.buildMd)}</article>
      ${day % 5 === 0 ? renderFridayCard(week) : ''}
      ${panelNext('log', 'Built it?', 'Show what happened. Evidence beats memory.', "Write today's log")}`;
  }

  function renderLogField(field, value, day) {
    const filled = isFilled(value);
    const fb = filled ? logFeedback(day, field, value) : null;
    const sentences = field.sentences ? countSentences(value) : 0;
    const quick = field.quickFill
      ? `<button class="quick-fill" type="button" data-action="fill-ai">None - no AI used</button>`
      : '';
    const sentenceCount = field.sentences
      ? `<span class="sentence-count ${sentences >= 3 ? 'is-good' : ''}" data-sentence-count>${sentences} sentence${sentences === 1 ? '' : 's'}</span>`
      : '';
    return `<div class="log-field size-${field.size} ${filled ? 'is-filled' : ''}" data-field-wrap="${field.key}">
      <div class="field-top">
        <label for="log-${field.key}">${esc(field.label)}</label>
        ${sentenceCount}${quick}
      </div>
      <textarea id="log-${field.key}" data-log-field="${field.key}" rows="${field.rows}" placeholder="${escAttr(field.placeholder)}" spellcheck="true" aria-describedby="hint-${field.key} fb-${field.key}">${esc(value)}</textarea>
      <p class="field-hint" id="hint-${field.key}">${esc(field.hint)}</p>
      <p class="field-feedback ${fb ? `is-${fb.level}` : ''}" id="fb-${field.key}" data-field-feedback="${field.key}" role="status" aria-live="polite"${fb ? '' : ' hidden'}>${feedbackHtml(fb)}</p>
    </div>`;
  }

  function renderFinishBox(day, progress) {
    const remaining = progress.total - progress.filled;
    const allFilled = remaining === 0;
    return `<div class="finish-card">
      <div class="finish-copy">
        <span class="finish-icon">${icon('pen')}</span>
        <div>
          <h3>${allFilled ? 'All notes are in. Ready to finish?' : `Fill every note box to finish Day ${day}.`}</h3>
          <p>${allFilled ? 'Finishing opens the next step on this device. The chat gate is still real: send your work to your professor.' : `${remaining} empty ${remaining === 1 ? 'box' : 'boxes'} left. The day is not finished until the worksheet is complete.`}</p>
        </div>
      </div>
      <div class="finish-actions">
        <button class="btn btn-soft" type="button" data-action="copy-submission" data-day="${day}">${icon('copy')} Copy submission</button>
        <button class="btn btn-accent" type="button" data-action="finish-day" data-day="${day}">Finish Day ${day} ${icon('check')}</button>
      </div>
      <p class="form-message" id="form-message" role="alert" hidden></p>
    </div>`;
  }

  function nextStepForDay(day) {
    if (day === 60) return { type: 'gate', week: 12, label: 'Open Week 12 gate', attrs: 'data-open-gate="12"' };
    const next = day + 1;
    if (isDayUnlocked(next)) {
      return { type: 'day', day: next, label: `Start Day ${next}`, attrs: `data-action="next-day" data-day="${next}"` };
    }
    const week = DAYS[String(day)].week;
    return { type: 'gate', week, label: `Finish Week ${week} artifact`, attrs: `data-open-gate="${week}"` };
  }

  function renderCompletedBox(day) {
    const step = nextStepForDay(day);
    let nextCopy;
    if (step.type === 'day') {
      nextCopy = `Day ${step.day} is open on this device. Send Day ${day} to your professor before you move on.`;
    } else if (day === 60) {
      nextCopy = 'That was the last day. Finish the Week 12 gate to close the loop.';
    } else {
      nextCopy = `Week ${step.week} ${step.week === 12 ? 'final gate' : 'artifact gate'} is the next step. Send Day ${day} to your professor before you move on.`;
    }
    return `<div class="finish-card finish-card--done">
      <div class="finish-spark" aria-hidden="true">${icon('sparkles')}</div>
      <div class="finish-copy">
        <span class="finish-icon finish-icon--done">${icon('check')}</span>
        <div><h3>Day ${day} is in the books.</h3><p>${esc(nextCopy)}</p></div>
      </div>
      <div class="finish-actions">
        <button class="btn btn-accent" type="button" ${step.attrs}>${esc(step.label)} ${icon('arrow')}</button>
        <button class="btn btn-soft" type="button" data-action="copy-submission" data-day="${day}">${icon('copy')} Copy submission</button>
      </div>
      <div class="finish-links">
        <span>Completed ${esc(formatCompleted(state.completed[String(day)]))}. Edits still save.</span>
        <button class="text-btn" type="button" data-action="reopen-day" data-day="${day}">${icon('rotate')} Reopen day</button>
      </div>
    </div>`;
  }

  function renderLogTab(day) {
    const groups = getGroups(day);
    const log = logFor(day);
    const progress = logProgress(day);
    const complete = isDayComplete(day);
    return `<form class="log-form" data-day="${day}" novalidate>
      <div class="log-head">
        <div class="log-head-copy">
          <span class="eyebrow">Daily worksheet</span>
          <h2>Write the honest short version.</h2>
          <p>Short notes are enough. Your work saves in this browser as you type. Your professor reads your reasoning, not polished prose.</p>
        </div>
        <div class="log-head-side">
          <div class="log-progress-pill"><strong data-log-count>${progress.filled} of ${progress.total}</strong><span>notes</span></div>
          <span class="save-state"><span class="save-dot"></span><span data-save-state>${ui.storageError ? 'Not saved - copy your work' : 'Autosave on'}</span></span>
        </div>
      </div>
      <div class="log-meter" aria-hidden="true"><span data-log-meter style="width:${progress.pct}%"></span></div>
      ${renderCoachSummary(day)}
      ${groups.map((group, groupIndex) => `<section class="log-group">
        <div class="log-group-head">
          <span class="group-num">${pad2(groupIndex + 1)}</span>
          <h3>${esc(group.name)}</h3>
          <span class="group-count" data-group-count="${groupIndex}">${group.filled}/${group.total}</span>
        </div>
        <div class="log-grid">${group.fields.map((field) => renderLogField(field, log[field.key] || '', day)).join('')}</div>
      </section>`).join('')}
      <div class="log-finish" id="log-finish">${complete ? renderCompletedBox(day) : renderFinishBox(day, progress)}</div>
    </form>`;
  }

  function renderRailLog(day) {
    const groups = getGroups(day);
    const progress = logProgress(day);
    const complete = isDayComplete(day);
    const radius = 24;
    const circumference = 2 * Math.PI * radius;
    const dash = circumference * (progress.pct / 100);
    return `<section class="rail-card log-mini">
      <div class="rail-head">
        <div><span class="eyebrow">Today's log</span><h3>${complete ? 'Day complete' : 'Keep the thread'}</h3></div>
        <div class="mini-ring ${complete ? 'is-done' : ''}">
          <svg viewBox="0 0 60 60" aria-hidden="true">
            <circle class="mini-ring-track" cx="30" cy="30" r="${radius}"></circle>
            <circle class="mini-ring-value" cx="30" cy="30" r="${radius}" stroke-dasharray="${dash.toFixed(1)} ${circumference.toFixed(1)}" transform="rotate(-90 30 30)"></circle>
          </svg>
          <span>${complete ? icon('check') : `${progress.pct}%`}</span>
        </div>
      </div>
      <p class="rail-copy">${complete ? 'Your worksheet is complete. You can still edit it.' : `${progress.filled} of ${progress.total} notes written. Saves as you type.`}</p>
      <ul class="mini-checklist">
        ${progress.groups.map((group) => `<li class="${group.filled === group.total ? 'is-done' : ''}"><span class="mini-check">${group.filled === group.total ? icon('check') : ''}</span><span>${esc(group.name)}</span><span class="mini-count">${group.filled}/${group.total}</span></li>`).join('')}
      </ul>
      <button class="btn btn-soft btn-block" type="button" data-tab="log">${complete ? 'Open or edit log' : "Open today's log"} ${icon('arrow')}</button>
    </section>`;
  }

  function renderRhythmCard() {
    const rows = [
      ['Recall', '5 min', 'yellow'],
      ['Learn', '15–20 min', 'sky'],
      ['Build', '45–70 min', 'coral'],
      ['Check', '5 min', 'mint'],
      ['Reflect', '5–10 min', 'lilac'],
    ];
    return `<section class="rail-card rhythm-card">
      <span class="eyebrow">The daily loop</span>
      <h3>A small, sane rhythm.</h3>
      <ul class="rhythm-list">
        ${rows.map(([label, time, color]) => `<li><span class="rhythm-dot rhythm-dot--${color}"></span><span class="rhythm-label">${label}</span><span class="rhythm-time">${time}</span></li>`).join('')}
      </ul>
      <p class="rail-note">Stop at 120 minutes. Log what is unfinished. Cut features, not evidence.</p>
    </section>`;
  }

  const NUDGES = {
    1: 'A diagram is a map, not a design. Show the promise behind every arrow.',
    2: 'If your protocol needs a reader to guess, a rule is missing.',
    3: 'Name each step. "The internet connects" is not an explanation.',
    4: 'Late ACKs are harmless when the receiver remembers what it already has.',
    5: '404 is an answer, not a crash.',
    6: 'The recipe is not the cooking session. Code is not a process.',
    7: 'A half-written line is a failure your reader must survive.',
    8: 'Constraints are promises the database keeps for you.',
    9: 'Measure before you believe. An index is a tradeoff.',
    10: 'A passing test is evidence of one behavior, not proof of everything.',
  };

  function renderNudgeCard(day) {
    const text = NUDGES[day] || 'Do the minimum pass first. A small thing that works and is measured beats a large thing that almost works.';
    return `<section class="rail-card nudge-card">
      <div class="nudge-mark">${icon('sparkles')}</div>
      <span class="eyebrow">Professor's nudge</span>
      <p>“${esc(text)}”</p>
    </section>`;
  }

  // ---------- Today: week gate and finish ----------

  function renderWeekRail(week) {
    return `<section class="rail-card week-rail">
      <span class="eyebrow">Week ${week.week}</span>
      <h3>Five days, logged.</h3>
      <ul class="week-rail-list">
        ${week.days.map((day) => `<li><span class="mini-check is-done">${icon('check')}</span><span class="mini-day">Day ${day} · ${esc(DAYS[String(day)].title)}</span><button class="text-btn mini-view" type="button" data-open-log="${day}">View</button></li>`).join('')}
      </ul>
      <button class="btn btn-soft btn-block" type="button" data-open-gate="${week.week}">Open the artifact gate ${icon('arrow')}</button>
    </section>`;
  }

  function renderGateHome(focus) {
    const week = WEEKS[focus.week - 1];
    const gate = gateStatus(focus.week);
    return `<section class="workspace workspace--gate" id="workspace">
      <div class="workspace-main">
        <div class="panel-card gate-preview">
          <div class="gate-preview-top">
            <div><span class="eyebrow">Week ${week.week} artifact</span><h2>${esc(week.artifact)}</h2><p>${esc(week.blurb)}</p></div>
            <div class="gate-preview-badge"><strong>${gate.pct}%</strong><span>gate ready</span></div>
          </div>
          <div class="gate-preview-grid">
            <section class="preview-tile preview-tile--yellow">
              <div class="preview-tile-head"><span class="tile-icon">${icon('bulb')}</span><h3>Why Memo</h3></div>
              <p>${gate.memoDoneCount} of ${gate.memoTotal} answers written. One page total is plenty.</p>
              ${renderDots(gate.memoDoneCount, gate.memoTotal)}
            </section>
            <section class="preview-tile preview-tile--mint">
              <div class="preview-tile-head"><span class="tile-icon">${icon('flag')}</span><h3>Self-check</h3></div>
              <p>${gate.checksDone} of ${gate.checksTotal} gate lines confirmed. Honest ticks only.</p>
              ${renderDots(gate.checksDone, gate.checksTotal)}
            </section>
            <section class="preview-tile preview-tile--sky">
              <div class="preview-tile-head"><span class="tile-icon">${icon('layers')}</span><h3>Artifact link</h3></div>
              <p>${gate.linkDone ? 'The link or folder is saved and ready for your professor.' : 'Add the file, folder, or link a reader needs to find the work.'}</p>
              ${renderDots(gate.linkDone ? 1 : 0, 1)}
            </section>
          </div>
          <div class="gate-cta-row">
            <button class="btn btn-accent" type="button" data-open-gate="${week.week}">Open Week ${week.week} notebook ${icon('arrow')}</button>
            <button class="btn btn-soft" type="button" data-action="review-day-log" data-day="${week.days[4]}">Review Day ${week.days[4]} log</button>
          </div>
          <p class="fine-print">${icon('info')} This is a self-check gate. Your professor still reviews the real one in chat.</p>
        </div>
      </div>
      <aside class="rail" aria-label="Week tools">
        ${renderWeekRail(week)}
        ${renderRhythmCard()}
        ${renderNudgeCard(week.days[4])}
      </aside>
    </section>`;
  }

  function renderTodayGate(focus) {
    const week = WEEKS[focus.week - 1];
    const gate = gateStatus(focus.week);
    const title = week.week === 12 ? 'Finish your capstone and portfolio.' : `Finish your ${week.artifact}.`;
    const idea = week.week === 12
      ? 'The five capstone days are logged. Now complete the final gate and make the whole pile of work easy to see.'
      : `The five daily builds are logged. Now collect the proof, write the six-question Why Memo, and check the gate. Week ${week.week + 1} opens after this.`;
    return `<div class="page page--today">
      ${pageHead(`<span class="eyebrow-dot"></span>${esc(formatToday())}`, `${greeting()}, engineer.`, todaySubtitle(focus, null))}
      <section class="hero hero--gate" aria-labelledby="gate-title">
        <div class="hero-copy">
          <div class="hero-pills">
            <span class="soft-chip">Week ${week.week} · ${esc(week.theme)}</span>
            <span class="soft-chip soft-chip--ghost">${icon('layers')} Artifact gate</span>
            <span class="soft-chip soft-chip--done">${icon('check')} 5 days logged</span>
          </div>
          <p class="hero-kicker">One last step for Week ${week.week}</p>
          <h2 class="hero-title" id="gate-title">${esc(title)}</h2>
          <p class="hero-idea">${esc(idea)}</p>
          <div class="hero-actions">
            <button class="btn btn-dark" type="button" data-open-gate="${week.week}">${icon('layers')} Open Week ${week.week} notebook</button>
            <button class="btn btn-light" type="button" data-action="review-day-log" data-day="${week.days[4]}">${icon('pen')} Review Day ${week.days[4]}</button>
          </div>
        </div>
        ${renderOrbit(`W${week.week}`, 'artifact gate', gate.pct / 100, [
          { icon: 'layers', label: 'Artifact' },
          { icon: 'bulb', label: 'Why Memo' },
          { icon: 'flag', label: 'Self-check' },
        ])}
      </section>
      ${renderGateHome(focus)}
    </div>`;
  }

  function renderDoneHome() {
    const steps = [
      'Fix the two weakest items from your Day 60 critique.',
      'Read the prompt engineering notes again. Write a one-page summary from memory.',
      'Make one small open-source contribution: a docs fix, a test, or a bug reproduction.',
      'Write one design note about a failure you actually had.',
    ];
    return `<section class="workspace" id="workspace">
      <div class="workspace-main">
        <div class="panel-card done-card">
          <div class="done-stats">
            <div class="done-stat done-stat--coral"><strong>60</strong><span>daily logs</span></div>
            <div class="done-stat done-stat--mint"><strong>12</strong><span>artifacts ready</span></div>
            <div class="done-stat done-stat--sky"><strong>12</strong><span>Why Memos</span></div>
          </div>
          <span class="eyebrow">After Day 60 · The next 30 days</span>
          <h2>Keep the evidence visible.</h2>
          <p class="done-lede">The core is done. Do not collect more certificates. Fix the weakest work, publish the strongest, and keep the habit of finishing.</p>
          <ol class="next-list">
            ${steps.map((step, index) => `<li><span class="next-num">${index + 1}</span><span>${esc(step)}</span></li>`).join('')}
          </ol>
          <div class="gate-cta-row">
            <button class="btn btn-accent" type="button" data-open-gate="12">Open Week 12 notebook ${icon('arrow')}</button>
            <button class="btn btn-soft" type="button" data-open-doc="portfolio">${icon('flag')} Open the portfolio standard</button>
          </div>
          <p class="fine-print">${icon('book')} The next 90 days and the career plan live in the Portfolio standard. Read the Frontier Seminar plan after a real rest.</p>
        </div>
      </div>
      <aside class="rail" aria-label="Next steps">
        ${renderRhythmCard()}
        ${renderNudgeCard(60)}
      </aside>
    </section>`;
  }

  function renderToday(focus) {
    const day = displayedDay(focus);
    if (day != null) {
      setTheme(DAYS[String(day)].week);
      return `<div class="page page--today">
        ${pageHead(`<span class="eyebrow-dot"></span>${esc(formatToday())}`, `${greeting()}, engineer.`, todaySubtitle(focus, day))}
        ${reviewBanner(focus, day)}
        ${renderDayHero(day, focus)}
        ${renderWorkspace(day)}
      </div>`;
    }
    if (focus.type === 'weekGate') {
      setTheme(focus.week);
      return renderTodayGate(focus);
    }
    setTheme(12);
    return `<div class="page page--today">
      ${pageHead(`<span class="eyebrow-dot"></span>${esc(formatToday())}`, `${greeting()}, engineer.`, todaySubtitle(focus, null))}
      <section class="hero hero--done" aria-labelledby="done-title">
        <div class="hero-copy">
          <div class="hero-pills">
            <span class="soft-chip">60 of 60 days</span>
            <span class="soft-chip soft-chip--ghost">${icon('layers')} 12 artifact gates</span>
            <span class="soft-chip soft-chip--done">${icon('check')} Core complete</span>
          </div>
          <p class="hero-kicker">Day 60 · The core is complete</p>
          <h2 class="hero-title" id="done-title">You finished the 60-day core.</h2>
          <p class="hero-idea">Not a label. A pile of evidence. You built small systems, measured them, broke them, and wrote down what happened.</p>
          <div class="hero-actions">
            <button class="btn btn-dark" type="button" data-open-gate="12">${icon('layers')} Open Week 12 notebook</button>
            <button class="btn btn-light" type="button" data-route="map">${icon('map')} See your trail</button>
          </div>
        </div>
        ${renderOrbit('60', 'days done', 1, [
          { icon: 'hammer', label: 'Built' },
          { icon: 'flag', label: 'Measured' },
          { icon: 'bulb', label: 'Defended' },
        ])}
      </section>
      ${renderDoneHome()}
    </div>`;
  }

  // ---------- Course map ----------

  function weekCardStatus(week, focus) {
    const gate = gateStatus(week.week);
    const unlocked = isWeekUnlocked(week.week);
    const current = focus.type === 'weekGate' ? focus.week === week.week : focus.type === 'day' ? DAYS[String(focus.day)].week === week.week : false;
    if (!unlocked) return { label: 'Locked', cls: 'locked', iconName: 'lock' };
    if (gate.complete) return { label: 'Week complete', cls: 'done', iconName: 'check' };
    if (gate.daysDone === 5) return { label: 'Gate next', cls: 'gate', iconName: 'sparkles' };
    if (gate.daysDone > 0) return { label: 'In progress', cls: 'current', iconName: '' };
    return { label: current ? 'Starts here' : 'Open', cls: 'current', iconName: '' };
  }

  function renderMapDayRow(day, focus) {
    const dayData = DAYS[String(day)];
    const complete = isDayComplete(day);
    const unlocked = isDayUnlocked(day);
    const isNext = focus.type === 'day' && focus.day === day;
    const tag = complete ? 'Complete' : isNext ? 'Next up' : unlocked ? 'Open' : 'Locked';
    const mark = complete ? icon('check') : unlocked ? icon('chevron-right') : icon('lock');
    return `<button class="week-day ${complete ? 'is-done' : ''} ${unlocked ? '' : 'is-locked'} ${isNext ? 'is-next' : ''}" type="button" data-day-row="${day}" aria-label="Day ${day}: ${esc(dayData.title)}, ${tag}">
      <span class="day-num">${pad2(day)}</span>
      <span class="day-copy"><span class="day-title">${esc(dayData.title)}</span><span class="day-tag">${tag}</span></span>
      <span class="day-mark">${mark}</span>
    </button>`;
  }

  function renderWeekCard(week, focus) {
    const status = weekCardStatus(week, focus);
    const gate = gateStatus(week.week);
    const p = week.palette;
    const unlocked = isWeekUnlocked(week.week);
    const current = focus.type === 'weekGate' ? focus.week === week.week : focus.type === 'day' ? DAYS[String(focus.day)].week === week.week : false;
    return `<article class="week-card ${unlocked ? '' : 'is-locked'} ${current ? 'is-current' : ''}" style="--wc-accent:${p.accent};--wc-deep:${p.deep};--wc-soft:${p.soft};--wc-tint:${p.tint}">
      <div class="week-top">
        <span class="week-chip">Week ${week.week}</span>
        <span class="week-status status-${status.cls}">${status.iconName ? icon(status.iconName) : '<span class="status-dot"></span>'}${status.label}</span>
      </div>
      <div class="week-cover"><img src="${weekCover(week.week)}" alt="" width="1200" height="514" loading="lazy" decoding="async"></div>
      <h2 class="week-title">${esc(week.theme)}${week.motto ? `<span>${esc(week.motto)}</span>` : ''}</h2>
      <p class="week-goal">${esc(week.goal)}</p>
      ${week.note ? `<p class="week-note">${icon('info')} ${esc(week.note)}</p>` : ''}
      <div class="week-days">${week.days.map((day) => renderMapDayRow(day, focus)).join('')}</div>
      <div class="week-artifact">
        <span class="artifact-icon">${icon('layers')}</span>
        <div class="artifact-copy"><span>Weekly artifact</span><strong>${esc(week.artifact)}</strong></div>
        <button class="btn btn-mini ${gate.complete ? 'btn-soft' : unlocked ? 'btn-tint' : 'btn-soft'}" type="button" data-open-gate="${week.week}">${gate.complete ? 'Review gate' : unlocked ? 'Open gate' : `${icon('lock')} Preview`}</button>
      </div>
    </article>`;
  }

  function renderMap(focus) {
    const done = completedCount();
    const currentWeek = focusWeekNumber(focus);
    const radius = 44;
    const circumference = 2 * Math.PI * radius;
    const dash = circumference * (done / 60);
    let sentence;
    if (focus.type === 'allDone') {
      sentence = 'All 60 days and 12 artifact gates are complete. Show the pile.';
    } else if (focus.type === 'weekGate') {
      sentence = focus.week === 12
        ? 'All five days of Week 12 are logged. Finish the final capstone gate to close the loop.'
        : `All five days of Week ${focus.week} are logged. Finish the artifact gate to open what comes next.`;
    } else if (done === 0) {
      sentence = 'Day 1 is ready. Start small, finish one day, and let the trail grow.';
    } else {
      sentence = `${done} day${done === 1 ? '' : 's'} behind you. Day ${focus.day} is your next open day.`;
    }
    const facts = [
      { icon: 'sun', label: '5 days a week', color: 'coral' },
      { icon: 'clock', label: '60–120 min a day', color: 'sky' },
      { icon: 'layers', label: '12 weekly artifacts', color: 'yellow' },
      { icon: 'flag', label: '1 capstone', color: 'mint' },
    ];
    return `<div class="page page--map">
      ${pageHead('Course map', 'Your 60-day trail.', 'Twelve weeks. Five small builds each week. Open a day to work, or see what is still locked.')}
      <section class="map-overview">
        <div class="map-progress-card">
          <div class="progress-copy">
            <span class="eyebrow">Your progress</span>
            <div class="progress-big">${done}<span> / 60 days</span></div>
            <p>${esc(sentence)}</p>
          </div>
          <div class="map-ring" aria-hidden="true">
            <svg viewBox="0 0 110 110">
              <circle class="ring-track" cx="55" cy="55" r="${radius}"></circle>
              <circle class="ring-value" cx="55" cy="55" r="${radius}" stroke-dasharray="${dash.toFixed(1)} ${circumference.toFixed(1)}" transform="rotate(-90 55 55)"></circle>
            </svg>
            <span>${Math.round((done / 60) * 100)}%</span>
          </div>
        </div>
        <div class="map-facts">
          ${facts.map((fact) => `<div class="map-fact"><span class="fact-icon fact-icon--${fact.color}">${icon(fact.icon)}</span><span>${esc(fact.label)}</span></div>`).join('')}
        </div>
      </section>
      <div class="week-grid">${WEEKS.map((week) => renderWeekCard(week, focus)).join('')}</div>
    </div>`;
  }

  // ---------- Artifacts ----------

  function artifactTabsHtml(activeWeek) {
    return WEEKS.map((week) => {
      const gate = gateStatus(week.week);
      const unlocked = isWeekUnlocked(week.week);
      const p = week.palette;
      const active = week.week === activeWeek;
      const mark = gate.complete ? icon('check') : unlocked ? '' : icon('lock');
      return `<button class="week-pill ${active ? 'is-active' : ''} ${gate.complete ? 'is-done' : ''} ${unlocked ? '' : 'is-locked'}" type="button" role="tab" aria-selected="${active}" data-artifact-week="${week.week}" title="Week ${week.week}: ${esc(week.theme)}" style="--wc-accent:${p.accent};--wc-deep:${p.deep};--wc-soft:${p.soft};--wc-tint:${p.tint}">
        <span class="week-pill-num">${pad2(week.week)}</span><span class="week-pill-label">Week ${week.week}</span>${mark}
      </button>`;
    }).join('');
  }

  function gateFooterAction(week, gate) {
    if (gate.complete) {
      if (week < 12) {
        const nextWeek = week + 1;
        const nextDay = firstDayOfWeek(nextWeek);
        return `<button class="btn btn-accent" type="button" data-open-day="${nextDay}">Start Week ${nextWeek} · Day ${nextDay} ${icon('arrow')}</button>`;
      }
      return `<button class="btn btn-accent" type="button" data-open-doc="guide">${icon('book')} Open the course guide</button>`;
    }
    return `<p class="gate-next-hint">${icon('info')} ${esc(gateHint(gate))}</p>`;
  }

  function lockedGateHtml(weekNumber, focus) {
    const week = WEEKS[weekNumber - 1];
    const previous = weekNumber - 1;
    const previousGate = gateStatus(previous);
    const left = 5 - previousGate.daysDone;
    const lockCopy = left > 0
      ? `Week ${previous} still has ${left} day${left === 1 ? '' : 's'} to finish. Complete those days and the Week ${previous} artifact gate first.`
      : `The Week ${previous} artifact gate is not ready yet. Finish its self-check, Why Memo, and artifact link to open Week ${weekNumber}.`;
    let button;
    if (focus.type === 'day') {
      button = `<button class="btn btn-accent" type="button" data-action="go-focus">Go to Day ${focus.day} ${icon('arrow')}</button>`;
    } else if (focus.type === 'weekGate') {
      button = `<button class="btn btn-accent" type="button" data-action="go-focus">Open Week ${focus.week} gate ${icon('arrow')}</button>`;
    } else {
      button = `<button class="btn btn-accent" type="button" data-route="map">See your trail ${icon('arrow')}</button>`;
    }
    return `<section class="panel-card gate-locked">
      <div class="gate-locked-art">${icon('lock')}</div>
      <span class="eyebrow">Week ${weekNumber} · Locked for now</span>
      <h2>${esc(week.artifact)}</h2>
      <p class="gate-locked-blurb">${esc(week.blurb)}</p>
      <p class="lock-explain">${icon('info')} ${esc(lockCopy)}</p>
      <div class="locked-preview">
        <h3>What this gate will ask</h3>
        <ul>${week.checks.map((check) => `<li><span class="preview-check"></span><span>${esc(check)}</span></li>`).join('')}</ul>
      </div>
      <div class="gate-cta-row">${button}</div>
    </section>`;
  }

  function gateCardHtml(weekNumber) {
    const week = WEEKS[weekNumber - 1];
    const entry = weekly(weekNumber);
    const gate = gateStatus(weekNumber);
    const radius = 34;
    const circumference = 2 * Math.PI * radius;
    const dash = circumference * (gate.pct / 100);
    const continueCopy = gate.complete
      ? (weekNumber < 12 ? `Week ${weekNumber + 1} is open on this device.` : 'All 12 gates are complete.')
      : gateHint(gate);
    return `<section class="gate-card panel-card" data-gate-card="${weekNumber}">
      <div class="gate-banner">
        <img class="gate-banner-art" src="${weekCover(weekNumber)}" alt="" loading="lazy" decoding="async">
        <div class="gate-banner-copy">
          <div class="hero-pills">
            <span class="soft-chip">Week ${weekNumber}</span>
            <span class="soft-chip soft-chip--ghost">${gate.daysDone}/5 days logged</span>
            <span class="soft-chip soft-chip--ghost" data-gate-pct-long>${gate.pct}% gate ready</span>
          </div>
          <h2>${esc(week.artifact)}</h2>
          <p>${esc(week.blurb)}</p>
        </div>
        <div class="gate-status-card ${gate.complete ? 'is-ready' : ''}" data-gate-status-card>
          <div class="gate-ring-sm">
            <svg viewBox="0 0 84 84" aria-hidden="true">
              <circle class="ring-track" cx="42" cy="42" r="${radius}"></circle>
              <circle class="ring-value" cx="42" cy="42" r="${radius}" data-gate-ring stroke-dasharray="${dash.toFixed(1)} ${circumference.toFixed(1)}" transform="rotate(-90 42 42)"></circle>
            </svg>
            <span data-gate-pct>${gate.pct}%</span>
          </div>
          <div><strong data-gate-status-label>${gate.complete ? 'Gate ready' : 'Gate in progress'}</strong><span data-gate-status-copy>${esc(continueCopy)}</span></div>
        </div>
      </div>
      <div class="gate-body">
        <section class="gate-section">
          <div class="section-heading"><span class="group-num">01</span><div><h3>Point to the artifact</h3><p>Where can your professor find the work?</p></div></div>
          <label class="sr-only" for="artifact-link">Artifact link or folder path</label>
          <input class="soft-input" id="artifact-link" type="text" data-week-link="${weekNumber}" value="${escAttr(entry.link)}" placeholder="notes-service/README.md, a Git commit, or a link" autocomplete="off" spellcheck="false">
          <p class="field-hint">A local folder path, a file name, or a URL is enough. Nothing is uploaded.</p>
        </section>
        <section class="gate-section">
          <div class="section-heading"><span class="group-num">02</span><div><h3>The gate check</h3><p><span data-gate-checks-count>${gate.checksDone}/${gate.checksTotal} checked</span>. Tick a line only when it is true.</p></div></div>
          <div class="check-list">
            ${week.checks.map((check, index) => `<label class="check-card ${gate.checks[index] ? 'is-checked' : ''}">
              <input type="checkbox" data-week-check="${index}" data-week="${weekNumber}" ${gate.checks[index] ? 'checked' : ''}>
              <span class="custom-check">${icon('check')}</span>
              <span class="check-text">${esc(check)}</span>
            </label>`).join('')}
          </div>
        </section>
        <section class="gate-section">
          <div class="section-heading"><span class="group-num">03</span><div><h3>Six-question Why Memo</h3><p><span data-gate-memo-count>${gate.memoDoneCount}/${gate.memoTotal} answered</span>. One page total is plenty.</p></div></div>
          <div class="memo-grid">
            ${MEMO.map((question, index) => {
              const value = entry.memo[question.key] || '';
              return `<div class="memo-field ${isFilled(value) ? 'is-filled' : ''}" data-memo-wrap="${question.key}">
                <label for="memo-${weekNumber}-${question.key}">
                  <span class="memo-num">${index + 1}</span>
                  <span class="memo-q"><strong>${esc(question.title)}</strong><small>${esc(question.hint)}</small></span>
                </label>
                <textarea id="memo-${weekNumber}-${question.key}" data-week-memo="${question.key}" data-week="${weekNumber}" rows="4" placeholder="Write your answer here...">${esc(value)}</textarea>
              </div>`;
            }).join('')}
          </div>
        </section>
        <section class="gate-section">
          <div class="section-heading"><span class="group-num">04</span><div><h3>Daily captures</h3><p>The five pieces of evidence that feed this artifact.</p></div></div>
          <div class="capture-list">
            ${week.days.map((day) => {
              const complete = isDayComplete(day);
              const unlocked = isDayUnlocked(day);
              return `<div class="capture-row ${complete ? 'is-done' : ''}">
                <span class="capture-num">${pad2(day)}</span>
                <div class="capture-copy"><strong>${esc(DAYS[String(day)].title)}</strong><span>${complete ? 'Logged' : 'Not logged yet'}</span></div>
                ${unlocked ? `<button class="btn btn-mini btn-soft" type="button" data-open-log="${day}">${complete ? 'View log' : 'Open day'} ${icon('arrow')}</button>` : `<span class="capture-lock">${icon('lock')} Locked</span>`}
              </div>`;
            }).join('')}
          </div>
        </section>
        <div class="gate-footer">
          <button class="btn btn-soft" type="button" data-action="copy-week" data-week="${weekNumber}">${icon('copy')} Copy week packet</button>
          <div id="gate-footer-action">${gateFooterAction(weekNumber, gate)}</div>
        </div>
      </div>
    </section>`;
  }

  function renderArtifacts(focus) {
    let activeWeek = ui.artifactWeek;
    if (!activeWeek) {
      activeWeek = focus.type === 'weekGate' ? focus.week : focus.type === 'day' ? DAYS[String(focus.day)].week : 12;
    }
    activeWeek = Math.min(12, Math.max(1, Number(activeWeek) || 1));
    ui.artifactWeek = activeWeek;
    setTheme(activeWeek);
    const unlocked = isWeekUnlocked(activeWeek);
    return `<div class="page page--artifacts">
      ${pageHead('Weekly artifacts', 'Proof, not potential.', 'Each week ends with one small artifact and a six-question Why Memo. Finish the self-check gate to open the next week.')}
      <div class="artifact-tabs" id="artifact-tabs" role="tablist" aria-label="Choose a week">${artifactTabsHtml(activeWeek)}</div>
      <div id="gate-content">${unlocked ? gateCardHtml(activeWeek) : lockedGateHtml(activeWeek, focus)}</div>
      <p class="fine-print artifact-footnote">${icon('info')} Your writing saves in this browser as you type. This page is a self-check; the real gate is your professor's review in chat.</p>
    </div>`;
  }

  // ---------- Toolkit ----------

  const DOC_ICONS = { guide: 'compass', contract: 'layers', portfolio: 'flag', prompt: 'sparkles', glossary: 'book' };
  const DOC_FILES = {
    guide: 'README.md',
    contract: 'SPINE-CONTRACT.md',
    portfolio: 'PORTFOLIO.md',
    prompt: 'PROMPT-ENGINEERING.md',
    glossary: 'SYLLABUS.md (glossary section)',
  };

  function renderToolkit() {
    const activeDoc = DATA.docs.find((doc) => doc.id === ui.doc) || DATA.docs[0];
    ui.doc = activeDoc.id;
    return `<div class="page page--toolkit">
      ${pageHead('Toolkit', 'Your field library.', 'The rules, contracts, and templates behind the course. Open one when you need it. You do not need to memorize them.')}
      <div class="toolkit-layout">
        <aside class="doc-nav" aria-label="Library documents">
          ${DATA.docs.map((doc) => `<button class="doc-tab ${doc.id === activeDoc.id ? 'is-active' : ''}" type="button" data-doc="${doc.id}">
            <span class="doc-icon doc-icon--${doc.id}">${icon(DOC_ICONS[doc.id] || 'book')}</span>
            <span class="doc-tab-copy"><strong>${esc(doc.title)}</strong><small>${esc(doc.kicker)}</small></span>
          </button>`).join('')}
        </aside>
        <article class="doc-card panel-card" id="doc-card">
          <header class="doc-head">
            <span class="eyebrow">${esc(activeDoc.kicker)}</span>
            <h2>${esc(activeDoc.title)}</h2>
            <p>${esc(activeDoc.summary)}</p>
          </header>
          <div class="lesson-prose prose doc-prose">${renderMarkdown(activeDoc.markdown)}</div>
          <footer class="doc-foot">${icon('book')} Source file: <code>${esc(DOC_FILES[activeDoc.id] || '')}</code></footer>
        </article>
      </div>
    </div>`;
  }

  // ---------- Navigation and rendering ----------

  function renderTrailAndNav() {
    const focus = getFocus();
    const done = completedCount();
    $$('.side-nav [data-route], .dock [data-route]').forEach((button) => {
      const active = button.dataset.route === ui.view;
      button.classList.toggle('is-active', active);
      if (active) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    const gateDot = $('#side-gate-dot');
    if (gateDot) gateDot.hidden = focus.type !== 'weekGate';
    const chip = $('#mobile-day-chip');
    if (chip) {
      chip.textContent = focus.type === 'day' ? `Day ${focus.day} of 60` : focus.type === 'weekGate' ? `Week ${focus.week} gate` : '60 days done';
    }
    const trail = $('#side-trail');
    if (!trail) return;
    const focusWeek = focusWeekNumber(focus);
    const bars = WEEKS.map((week) => {
      const gate = gateStatus(week.week);
      const pct = Math.round((gate.daysDone / 5) * 100);
      return `<span class="trail-bar ${gate.complete ? 'is-done' : ''} ${week.week === focusWeek ? 'is-current' : ''}" title="Week ${week.week}: ${gate.daysDone} of 5 days"><span style="width:${pct}%"></span></span>`;
    }).join('');
    let sub;
    if (focus.type === 'weekGate') sub = `Week ${focus.week} artifact gate`;
    else if (focus.type === 'day') {
      const weekNumber = DAYS[String(focus.day)].week;
      sub = `Week ${weekNumber} · ${gateStatus(weekNumber).daysDone} of 5 days`;
    } else sub = 'Core complete';
    trail.innerHTML = `<div class="trail-head"><span class="eyebrow">Your trail</span><strong>${done}<span> / 60 days</span></strong></div>
      <div class="trail-bars" aria-hidden="true">${bars}</div>
      <p class="trail-sub">${esc(sub)}</p>`;
  }

  function centerActivePill() {
    const tabs = $('#artifact-tabs');
    const pill = tabs?.querySelector('.week-pill.is-active');
    if (!tabs || !pill) return;
    const target = pill.offsetLeft - (tabs.clientWidth - pill.clientWidth) / 2;
    tabs.scrollLeft = Math.max(0, target);
  }

  function render() {
    const focus = getFocus();
    if (ui.activeDay != null && (!DAYS[String(ui.activeDay)] || !isDayUnlocked(ui.activeDay))) {
      ui.activeDay = null;
    }
    renderTrailAndNav();
    if (ui.view === 'map') {
      setTheme(focusWeekNumber(focus));
      viewEl.innerHTML = renderMap(focus);
    } else if (ui.view === 'artifacts') {
      viewEl.innerHTML = renderArtifacts(focus);
      centerActivePill();
    } else if (ui.view === 'toolkit') {
      setTheme(focusWeekNumber(focus));
      viewEl.innerHTML = renderToolkit();
    } else {
      ui.view = 'today';
      viewEl.innerHTML = renderToday(focus);
    }
  }

  // ---------- Scroll, dialog, toast, confetti ----------

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function scrollToWorkspace() {
    requestAnimationFrame(() => {
      const target = $('#workspace');
      if (target) target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
      else scrollTop();
    });
  }

  let toastTimer = null;
  function showToast(message, iconName = 'check') {
    const toast = $('#toast');
    if (!toast) return;
    toast.innerHTML = `${icon(iconName)}<span>${esc(message)}</span>`;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3200);
  }

  function closeDialogIfOpen() {
    const dialog = $('#day-dialog');
    if (dialog && dialog.open) dialog.close();
  }

  function openDayDialog(day) {
    const dialog = $('#day-dialog');
    const dayData = DAYS[String(day)];
    const week = weekOf(day);
    const focus = getFocus();
    let focusButton = `<button class="btn btn-accent" type="button" data-action="close-dialog">Close ${icon('check')}</button>`;
    if (focus.type === 'day') focusButton = `<button class="btn btn-accent" type="button" data-action="go-focus">Go to Day ${focus.day} ${icon('arrow')}</button>`;
    else if (focus.type === 'weekGate') focusButton = `<button class="btn btn-accent" type="button" data-action="go-focus">Open Week ${focus.week} gate ${icon('arrow')}</button>`;
    else if (focus.type === 'allDone') focusButton = `<button class="btn btn-accent" type="button" data-action="close-dialog">Close ${icon('check')}</button>`;
    dialog.innerHTML = `<div class="dialog-inner">
      <div class="dialog-head">
        <span class="week-chip">Week ${week.week} · Day ${day}</span>
        <button class="icon-btn" type="button" data-action="close-dialog" aria-label="Close dialog">${icon('x')}</button>
      </div>
      <h2 id="dialog-title">${esc(dayData.title)}</h2>
      <p class="dialog-lock">${icon('lock')} <span>${esc(lockReason(day))}</span></p>
      <p class="dialog-note">${icon('bulb')} <span>The brief stays closed until this day opens. Keep your focus on the step in front of you.</span></p>
      <div class="dialog-actions">
        <button class="btn btn-soft" type="button" data-action="close-dialog">Close</button>
        ${focusButton}
      </div>
    </div>`;
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }

  function fireConfetti() {
    if (prefersReduced) return;
    const layer = $('#confetti');
    if (!layer) return;
    layer.innerHTML = '';
    const colors = ['#F0644B', '#F2B33D', '#159C82', '#4A8DE8', '#7B5EE6', '#E85D88', '#FFD166'];
    for (let index = 0; index < 44; index += 1) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[index % colors.length];
      piece.style.setProperty('--x', `${(Math.random() - 0.5) * 200}px`);
      piece.style.setProperty('--r', `${Math.random() * 720 - 360}deg`);
      piece.style.setProperty('--delay', `${Math.random() * 0.22}s`);
      piece.style.setProperty('--dur', `${1.5 + Math.random() * 0.9}s`);
      piece.style.borderRadius = index % 3 === 0 ? '50%' : '3px';
      piece.style.width = index % 4 === 0 ? '9px' : '10px';
      piece.style.height = index % 3 === 0 ? '10px' : '16px';
      layer.appendChild(piece);
    }
    window.setTimeout(() => {
      layer.innerHTML = '';
    }, 2800);
  }

  // ---------- Actions ----------

  function setTab(tab, fromTabbar) {
    if (!['learn', 'build', 'log'].includes(tab)) return;
    ui.tab = tab;
    render();
    $(`#workspace .tabbar [role="tab"][data-tab="${tab}"]`)?.focus({ preventScroll: true });
    if (!fromTabbar) scrollToWorkspace();
  }

  function openDay(day, tab = 'learn') {
    if (!isDayUnlocked(day)) {
      openDayDialog(day);
      return;
    }
    ui.activeDay = day;
    ui.tab = tab;
    ui.view = 'today';
    render();
    scrollTop();
  }

  function openGate(week) {
    closeDialogIfOpen();
    ui.artifactWeek = week;
    ui.view = 'artifacts';
    render();
    scrollTop();
  }

  function openDoc(docId) {
    closeDialogIfOpen();
    ui.doc = docId;
    ui.view = 'toolkit';
    render();
    scrollTop();
  }

  function goFocus() {
    closeDialogIfOpen();
    const focus = getFocus();
    ui.activeDay = null;
    ui.view = 'today';
    if (focus.type === 'day') ui.tab = 'learn';
    render();
    scrollTop();
  }

  function setView(route) {
    closeDialogIfOpen();
    if (!['today', 'map', 'artifacts', 'toolkit'].includes(route)) return;
    ui.view = route;
    if (route === 'today') {
      const focus = getFocus();
      if (ui.activeDay != null && focus.type === 'day' && focus.day !== ui.activeDay) ui.tab = 'learn';
      ui.activeDay = null;
    }
    render();
    scrollTop();
  }

  function selectArtifactWeek(week) {
    ui.artifactWeek = week;
    ui.view = 'artifacts';
    render();
    centerActivePill();
  }

  function copyText(text, okMessage) {
    const finish = (ok) => showToast(ok ? okMessage : 'Copy failed. Your browser blocked the clipboard.', ok ? 'copy' : 'info');
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => finish(true)).catch(() => finish(fallbackCopy(text)));
      return;
    }
    finish(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch (error) {
      return false;
    }
  }

  function submissionText(day, withHeader = true) {
    const dayData = DAYS[String(day)];
    const week = weekOf(day);
    const log = logFor(day);
    const fields = getLogFields(day);
    const lines = [];
    if (withHeader) {
      lines.push(`System Design Apprenticeship - Day ${day}`, dayData.title, `Week ${week.week} · ${week.theme}`, '');
    } else {
      lines.push(`DAY ${day} - ${dayData.title}`);
    }
    fields.forEach((field) => {
      lines.push(field.label.toUpperCase(), (log[field.key] || '(empty)').trim(), '');
    });
    return lines.join('\n').trim();
  }

  function copySubmission(day) {
    copyText(submissionText(day, true), `Day ${day} submission copied.`);
  }

  function copyTutorRequest(day) {
    const dayData = DAYS[String(day)];
    const week = weekOf(day);
    const sources = week.sourcesLine || week.sources.map((source) => source.code).join(', ');
    const lines = [
      `Please teach me Day ${day} of the System Design Apprenticeship: "${dayData.title}".`,
      `Week ${week.week} theme: ${week.theme}.`,
      `Idea from the map: ${dayData.idea}`,
      sources ? `Sources: ${sources}` : '',
      'Teach the idea in plain words first, then give me the build and questions. Do not solve the build for me.',
    ].filter(Boolean);
    copyText(lines.join('\n'), `Tutor request for Day ${day} copied.`);
  }

  function copyWeekPacket(weekNumber) {
    const week = WEEKS[weekNumber - 1];
    const entry = peekWeekly(weekNumber);
    const lines = [
      `System Design Apprenticeship - Week ${weekNumber} Artifact Packet`,
      `Theme: ${week.theme}`,
      `Artifact: ${week.artifact}`,
      `Artifact link or folder: ${entry.link.trim() || '(empty)'}`,
      '',
      'SELF-CHECK GATE',
      ...week.checks.map((check, index) => `[${entry.checks[index] ? 'x' : ' '}] ${check}`),
      '',
      'WHY MEMO',
    ];
    MEMO.forEach((question, index) => {
      lines.push(`${index + 1}. ${question.title}`, (entry.memo[question.key] || '(empty)').trim(), '');
    });
    lines.push('DAILY LOGS');
    week.days.forEach((day) => {
      const log = state.logs[String(day)] || {};
      const hasWork = Object.values(log).some(isFilled) || isDayComplete(day);
      lines.push('');
      lines.push(hasWork ? submissionText(day, false) : `DAY ${day} - ${DAYS[String(day)].title}\n(empty)`);
    });
    copyText(lines.join('\n').trim(), `Week ${weekNumber} packet copied.`);
  }

  function updateLogUI(day) {
    const progress = logProgress(day);
    const log = logFor(day);
    const form = $(`.log-form[data-day="${day}"]`);
    if (form) {
      getLogFields(day).forEach((field) => {
        const wrap = form.querySelector(`[data-field-wrap="${field.key}"]`);
        if (!wrap) return;
        const filled = isFilled(log[field.key]);
        wrap.classList.toggle('is-filled', filled);
        if (filled) wrap.classList.remove('needs-attention');
      });
      progress.groups.forEach((group, index) => {
        const count = form.querySelector(`[data-group-count="${index}"]`);
        if (count) count.textContent = `${group.filled}/${group.total}`;
      });
      const sentenceCount = form.querySelector('[data-sentence-count]');
      if (sentenceCount) {
        const count = countSentences(log.memo || '');
        sentenceCount.textContent = `${count} sentence${count === 1 ? '' : 's'}`;
        sentenceCount.classList.toggle('is-good', count >= 3);
      }
      const total = form.querySelector('[data-log-count]');
      if (total) total.textContent = `${progress.filled} of ${progress.total}`;
      const meter = form.querySelector('[data-log-meter]');
      if (meter) meter.style.width = `${progress.pct}%`;
      const finish = form.querySelector('#log-finish');
      if (finish && !isDayComplete(day)) finish.innerHTML = renderFinishBox(day, progress);
      $$('[data-save-state]', form).forEach((node) => {
        node.textContent = ui.storageError ? 'Not saved - copy your work' : 'Saved';
      });
    }
    const rail = $('#rail-log');
    if (rail) rail.innerHTML = renderRailLog(day);
    const tabCount = $('[data-tab-count]');
    if (tabCount) tabCount.textContent = `${progress.filled}/${progress.total}`;
  }

  let feedbackTimer = null;

  function updateLogFeedback(day) {
    const form = $(`.log-form[data-day="${day}"]`);
    if (!form) return;
    const log = logFor(day);
    getLogFields(day).forEach((field) => {
      const node = form.querySelector(`[data-field-feedback="${field.key}"]`);
      if (!node) return;
      const fb = isFilled(log[field.key]) ? logFeedback(day, field, log[field.key]) : null;
      const key = fb ? `${fb.level}|${fb.text}` : '';
      if (node.dataset.fbKey === key) return;
      node.dataset.fbKey = key;
      node.hidden = !fb;
      node.className = `field-feedback${fb ? ` is-${fb.level}` : ''}`;
      node.innerHTML = feedbackHtml(fb);
    });
    const summary = logFeedbackSummary(day);
    const line = form.querySelector('[data-coach-line]');
    if (line && line.textContent !== summary.line) line.textContent = summary.line;
    const good = form.querySelector('[data-coach-good]');
    if (good) good.textContent = String(summary.good);
    const tip = form.querySelector('[data-coach-tip]');
    if (tip) tip.textContent = String(summary.tip + summary.warn);
    const empty = form.querySelector('[data-coach-empty]');
    if (empty) empty.textContent = String(summary.empty);
  }

  function scheduleLogFeedback(day) {
    window.clearTimeout(feedbackTimer);
    feedbackTimer = window.setTimeout(() => {
      feedbackTimer = null;
      updateLogFeedback(day);
    }, 420);
  }

  function finishDay(day) {
    const form = $(`.log-form[data-day="${day}"]`);
    const fields = getLogFields(day);
    const log = logFor(day);
    const missing = fields.filter((field) => !isFilled(log[field.key]));
    if (missing.length) {
      if (form) {
        const message = form.querySelector('#form-message');
        if (message) {
          message.hidden = false;
          message.innerHTML = `${icon('info')} Still empty: ${missing.map((field) => esc(field.label)).join(', ')}. Fill every box, then finish.`;
        }
        missing.forEach((field) => {
          form.querySelector(`[data-field-wrap="${field.key}"]`)?.classList.add('needs-attention');
        });
        const first = form.querySelector(`[data-log-field="${missing[0].key}"]`);
        if (first) {
          first.focus({ preventScroll: true });
          first.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' });
        }
      }
      showToast(`Day ${day} needs ${missing.length} more note${missing.length === 1 ? '' : 's'}.`, 'pen');
      return;
    }
    ui.activeDay = day;
    ui.tab = 'log';
    state.completed[String(day)] = new Date().toISOString();
    saveState();
    render();
    fireConfetti();
    window.requestAnimationFrame(() => {
      const finish = $('#log-finish');
      if (!finish) return;
      finish.querySelector('.finish-actions .btn-accent')?.focus({ preventScroll: true });
      finish.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' });
    });
  }

  function reopenDay(day) {
    ui.activeDay = day;
    ui.tab = 'log';
    delete state.completed[String(day)];
    saveState();
    render();
    showToast(`Day ${day} is open again. Finish it when the log is ready.`, 'rotate');
  }

  function fillAi() {
    const form = $('.log-form');
    if (!form) return;
    const day = Number(form.dataset.day);
    const textarea = form.querySelector('[data-log-field="ai"]');
    if (!textarea) return;
    if (!isFilled(textarea.value)) {
      textarea.value = 'None - no AI used.';
      logFor(day).ai = textarea.value;
      saveState();
      updateLogUI(day);
      updateLogFeedback(day);
      showToast('AI use log filled with "None". Edit it if you used a tutor.', 'check');
    }
    const fresh = document.querySelector('[data-log-field="ai"]');
    fresh?.focus();
  }

  function updateGateIndicators(week, wasComplete) {
    const gate = gateStatus(week);
    const pct = gate.pct;
    const circumference = 2 * Math.PI * 34;
    const dash = circumference * (pct / 100);
    $$('[data-gate-pct]').forEach((node) => { node.textContent = `${pct}%`; });
    $$('[data-gate-pct-long]').forEach((node) => { node.textContent = `${pct}% gate ready`; });
    $$('[data-gate-ring]').forEach((node) => {
      node.setAttribute('stroke-dasharray', `${dash.toFixed(1)} ${circumference.toFixed(1)}`);
    });
    $$('[data-gate-memo-count]').forEach((node) => { node.textContent = `${gate.memoDoneCount}/${gate.memoTotal} answered`; });
    $$('[data-gate-checks-count]').forEach((node) => { node.textContent = `${gate.checksDone}/${gate.checksTotal} checked`; });
    const statusCard = $('[data-gate-status-card]');
    if (statusCard) {
      statusCard.classList.toggle('is-ready', gate.complete);
      const label = statusCard.querySelector('[data-gate-status-label]');
      const copy = statusCard.querySelector('[data-gate-status-copy]');
      if (label) label.textContent = gate.complete ? 'Gate ready' : 'Gate in progress';
      if (copy) copy.textContent = gate.complete ? (week < 12 ? `Week ${week + 1} is open on this device.` : 'All 12 gates are complete.') : gateHint(gate);
    }
    const footer = $('#gate-footer-action');
    if (footer) footer.innerHTML = gateFooterAction(week, gate);
    const tabs = $('#artifact-tabs');
    if (tabs) tabs.innerHTML = artifactTabsHtml(week);
    renderTrailAndNav();
    if (gate.complete && !wasComplete) {
      fireConfetti();
      showToast(`Week ${week} gate is ready. ${week < 12 ? `Week ${week + 1} is open on this device.` : 'All 12 gates are complete.'}`, 'sparkles');
    }
  }

  // ---------- Events ----------

  function handleClick(event) {
    const actionEl = event.target.closest('[data-action]');
    if (actionEl) {
      const action = actionEl.dataset.action;
      if (action === 'open-ai-rule') { openDoc('prompt'); return; }
      if (action === 'close-dialog') { closeDialogIfOpen(); return; }
      if (action === 'go-focus') { goFocus(); return; }
      if (action === 'finish-day') { finishDay(Number(actionEl.dataset.day)); return; }
      if (action === 'reopen-day') { reopenDay(Number(actionEl.dataset.day)); return; }
      if (action === 'copy-submission') { copySubmission(Number(actionEl.dataset.day)); return; }
      if (action === 'copy-week') { copyWeekPacket(Number(actionEl.dataset.week)); return; }
      if (action === 'copy-tutor') { copyTutorRequest(Number(actionEl.dataset.day)); return; }
      if (action === 'fill-ai') { fillAi(); return; }
      if (action === 'next-day') { openDay(Number(actionEl.dataset.day), 'learn'); return; }
      if (action === 'review-day-log') { openDay(Number(actionEl.dataset.day), 'log'); return; }
      if (action === 'open-doc') { openDoc(actionEl.dataset.doc); return; }
      return;
    }

    const routeEl = event.target.closest('[data-route]');
    if (routeEl) {
      if (routeEl.dataset.doc) ui.doc = routeEl.dataset.doc;
      setView(routeEl.dataset.route);
      return;
    }

    const tabEl = event.target.closest('[data-tab]');
    if (tabEl) {
      setTab(tabEl.dataset.tab, Boolean(tabEl.closest('.tabbar')));
      return;
    }

    const gateEl = event.target.closest('[data-open-gate]');
    if (gateEl) {
      openGate(Number(gateEl.dataset.openGate));
      return;
    }

    const weekPill = event.target.closest('[data-artifact-week]');
    if (weekPill) {
      selectArtifactWeek(Number(weekPill.dataset.artifactWeek));
      return;
    }

    const docEl = event.target.closest('[data-doc]');
    if (docEl) {
      openDoc(docEl.dataset.doc);
      return;
    }

    const mapDay = event.target.closest('[data-day-row]');
    if (mapDay) {
      const day = Number(mapDay.dataset.dayRow);
      if (isDayUnlocked(day)) openDay(day, 'learn');
      else openDayDialog(day);
      return;
    }

    const openDayEl = event.target.closest('[data-open-day]');
    if (openDayEl) {
      openDay(Number(openDayEl.dataset.openDay), 'learn');
      return;
    }

    const openLogEl = event.target.closest('[data-open-log]');
    if (openLogEl) {
      openDay(Number(openLogEl.dataset.openLog), 'log');
      return;
    }

    const openDocEl = event.target.closest('[data-open-doc]');
    if (openDocEl) {
      openDoc(openDocEl.dataset.openDoc);
    }
  }

  function handleInput(event) {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    if (target.matches('[data-log-field]')) {
      const form = target.closest('.log-form');
      if (!form) return;
      const day = Number(form.dataset.day);
      logFor(day)[target.dataset.logField] = target.value;
      saveState();
      updateLogUI(day);
      scheduleLogFeedback(day);
      return;
    }

    if (target.matches('[data-week-memo]')) {
      const week = Number(target.dataset.week);
      const before = gateStatus(week).complete;
      weekly(week).memo[target.dataset.weekMemo] = target.value;
      saveState();
      target.closest('.memo-field')?.classList.toggle('is-filled', isFilled(target.value));
      updateGateIndicators(week, before);
      return;
    }

    if (target.matches('[data-week-link]')) {
      const week = Number(target.dataset.weekLink);
      const before = gateStatus(week).complete;
      weekly(week).link = target.value;
      saveState();
      updateGateIndicators(week, before);
    }
  }

  function handleChange(event) {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    if (!target.matches('[data-week-check]')) return;
    const week = Number(target.dataset.week);
    const before = gateStatus(week).complete;
    const index = Number(target.dataset.weekCheck);
    const entry = weekly(week);
    if (target.checked) entry.checks[index] = true;
    else delete entry.checks[index];
    saveState();
    target.closest('.check-card')?.classList.toggle('is-checked', target.checked);
    updateGateIndicators(week, before);
  }

  function handleKeydown(event) {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    if (target.getAttribute('role') !== 'tab') return;
    const list = target.closest('[role="tablist"]');
    if (!list) return;
    const tabs = $$('[role="tab"]', list);
    const index = tabs.indexOf(target);
    if (index < 0) return;
    let next = -1;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    if (next < 0) return;
    event.preventDefault();
    const artifactWeek = tabs[next].dataset.artifactWeek;
    const dayTab = tabs[next].dataset.tab;
    tabs[next].focus();
    tabs[next].click();
    if (!tabs[next].isConnected) {
      const replacement = artifactWeek
        ? $(`[role="tab"][data-artifact-week="${artifactWeek}"]`)
        : dayTab ? $(`#workspace .tabbar [role="tab"][data-tab="${dayTab}"]`) : null;
      replacement?.focus({ preventScroll: true });
    }
  }

  // ---------- Start ----------

  document.addEventListener('click', handleClick);
  document.addEventListener('input', handleInput);
  document.addEventListener('change', handleChange);
  document.addEventListener('keydown', handleKeydown);
  document.addEventListener('focusout', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement) || !target.matches('[data-log-field]')) return;
    const form = target.closest('.log-form');
    if (!form) return;
    window.clearTimeout(feedbackTimer);
    feedbackTimer = null;
    updateLogFeedback(Number(form.dataset.day));
  });

  const dayDialog = $('#day-dialog');
  if (dayDialog) {
    dayDialog.addEventListener('click', (event) => {
      if (event.target === dayDialog) dayDialog.close();
    });
  }

  render();
})();
