// Turns the classic site's units into lessons for the linguistics-style templates. Every block is kept.
import { key, note, p, cards, vs, steps, flips, table } from './ui.mjs';
import { PARTS, SPLIT } from './source.mjs';

const LAB = { ex: 'Example', tip: 'Exam tip', mem: 'Memory trick', warn: 'Careful' };
const list = b => `<${b.ol ? 'ol' : 'ul'}>${b.items.map(i => `<li>${i}</li>`).join('')}</${b.ol ? 'ol' : 'ul'}>`;
const essay = b => `<div class="essay"><span class="k">${b.meta || 'Essay plan'}</span><p class="eq">${b.q}</p>${b.parts.map(([t, h]) => `<details><summary>${t}</summary><div>${h}</div></details>`).join('')}</div>`;

export function blockHtml(b) {
  switch (b.t) {
    case 'p': return p(b.h);
    case 'h3': return `<h3>${b.h}</h3>`;
    case 'def': return key(b.h, `${b.term}${b.ar ? ` · <bdi dir="rtl" lang="ar">${b.ar}</bdi>` : ''}`);
    case 'ex': case 'tip': case 'mem': case 'warn': return `<div class="note ${b.t}"><span class="lab">${b.lab || LAB[b.t]}</span>${b.h}</div>`;
    case 'ar': return `<p class="arline" dir="rtl" lang="ar">${b.h}</p>`;
    case 'quote': return `<blockquote class="quote">${b.h}${b.by ? `<cite>${b.by}</cite>` : ''}</blockquote>`;
    case 'list': return list(b);
    case 'steps': case 'pyr': return steps(b.items.map(s => ({ t: (s[2] ? `${s[2]} · ` : '') + s[0], d: s[1] ? `<p>${s[1]}</p>` : '' })));
    case 'time': return `<ol class="tline">${b.items.map(e => `<li><span class="d">${e[0]}</span><b>${e[1]}</b>${e[2] ? `<p>${e[2]}</p>` : ''}</li>`).join('')}</ol>`;
    case 'vs': return vs({ t: b.a[0], html: b.a[1].startsWith('<') ? b.a[1] : p(b.a[1]) }, { t: b.b[0], html: b.b[1].startsWith('<') ? b.b[1] : p(b.b[1]) });
    case 'cards': return cards(b.items.map(c => ({ tag: c[2] ? `<bdi dir="rtl" lang="ar">${c[2]}</bdi>` : '', t: c[0], d: c[1] })));
    case 'table': return table(b.head, b.rows);
    case 'think': return `<div class="think"><span class="k">Think it over</span><p class="tq">${b.q}</p><details><summary>Show the answer</summary><div>${b.a}</div></details></div>`;
    case 'essay': return essay(b);
    case 'html': return b.h;
  }
  throw new Error(`Unknown block type ${b.t}`);
}

// Deterministic shuffle: the classic quiz always had the right answer first.
const seed = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) / 4294967296); };
function quizItem(q) {
  const r = seed(q.q), idx = q.o.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return { q: q.q, choices: idx.map(i => q.o[i]), answer: idx.indexOf(q.a ?? 0), why: q.why };
}
// Card-based questions, only to top a lesson up to the five-question minimum.
const cardQuiz = (cardsArr, k) => { const c = cardsArr[k % cardsArr.length], others = cardsArr.filter(x => x !== c); const o = [c[1], ...[1, 2, 3].map(i => others[(k * 7 + i * 5) % others.length][1])]; return { q: `Which line describes <b>${c[0]}</b>?`, o, a: 0, why: c[1] }; };

const chunks = (arr, n) => { const out = []; let at = 0; for (let i = 0; i < n; i++) { const size = Math.round((arr.length - at) / (n - i)); out.push(arr.slice(at, at + size)); at += size; } return out; };

export function buildLessons(units, meta, draft = false) {
  const byId = Object.fromEntries(units.map(u => [u.id, u]));
  const lessons = {}, parts = [], glossary = [], errors = [], where = {};
  for (const P of PARTS) {
    const ids = [];
    for (const uid of P.units) {
      const u = byId[uid], groups = SPLIT[uid], quizzes = chunks(u.quiz, groups.length);
      groups.forEach((secIdx, gi) => {
        const id = `${P.n}-${ids.length + 1}`, m = meta[id] ?? (draft && { title: u.sections[secIdx[0]].title, idea: 'Draft', darija: 'مسودة', exam: { q: 'Draft', a: 'Draft' }, trap: 'Draft', lines: secIdx.map(() => 'مسودة') });
        if (!m) { errors.push(`${id}: no title, Darija or exam card yet`); ids.push(id); return; }
        secIdx.forEach((k, pos) => { (where[uid] ??= [])[k] = { id, pos }; });
        const sections = secIdx.map(k => ({ h: u.sections[k].title, html: u.sections[k].blocks.map(blockHtml).join('') }));
        if (gi === 0) sections[0].html = `<div class="unitintro"><span class="k">Unit ${u.n} · ${u.title} · <bdi dir="rtl" lang="ar">${u.ar}</bdi></span><p>${u.hook}</p><p class="chips">${u.exam.map(e => `<span>${e}</span>`).join('')}</p><details><summary>Built from ${u.src.length} of your course files</summary><ul>${u.src.map(s => `<li>${s[0]}</li>`).join('')}</ul></details></div>` + sections[0].html;
        if (gi === groups.length - 1) {
          sections.at(-1).html += `<div class="note mem"><span class="lab">${u.order.title} (the right order)</span><ol>${u.order.items.map(i => `<li>${i}</li>`).join('')}</ol></div>`
            + `<div class="note tip"><span class="lab">${u.match.title}</span>${table(['', ''], u.match.pairs)}</div>`
            + `<h3>Flashcards: all of Unit ${u.n}</h3>` + flips(u.cards.map(c => ({ f: c[0], sub: 'Tap me', b: c[1] })));
        }
        const quiz = quizzes[gi].map(quizItem);
        for (let k = 0; quiz.length < 5; k++) quiz.push(quizItem(cardQuiz(u.cards, gi * 3 + k)));
        if (m.lines?.length !== sections.length) errors.push(`${id}: needs ${sections.length} Darija lines, has ${m.lines?.length ?? 0}`);
        else sections.forEach((s, i) => { s.ar = m.lines[i]; });
        lessons[id] = { id, part: P.n, num: id.replace('-', '.'), unit: u.n, title: m.title, idea: m.idea, darija: m.darija, minutes: Math.max(5, Math.round(sections.reduce((n, s) => n + s.html.replace(/<[^>]+>/g, '').split(/\s+/).length, 0) / 200)), sections, exam: m.exam, trap: m.trap, quiz };
        ids.push(id);
      });
      u.cards.forEach(c => glossary.push([c[0], c[1], `${P.n}-${ids.length}`]));
    }
    parts.push({ n: P.n, slug: P.slug, title: P.title, blurb: P.blurb, lessons: ids });
  }
  // Classic routes #unit-k (k counts sections from 1) now point at the lesson section that holds them.
  const fixLinks = html => html.replace(/href="#([a-z]+)-(\d+)"/g, (m, uid, k) => { const w = where[uid]?.[k - 1]; if (!w) { errors.push(`unresolved link ${m}`); return m; } return `href="../lessons/${w.id}.html#s${w.pos + 1}"`; });
  return { lessons, parts, glossary, errors, fixLinks };
}
