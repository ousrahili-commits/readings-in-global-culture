// Pure logic shared by the browser (app.js) and Node tests.
const KEY = 'gc.v1';

export function createStore(storage) {
  let data = {};
  try { data = JSON.parse(storage?.getItem(KEY) || '{}') || {}; } catch { data = {}; }
  const save = () => { try { storage?.setItem(KEY, JSON.stringify(data)); } catch { /* storage blocked: keep in memory */ } };
  const rec = id => (data[id] ??= {});
  return {
    get: id => ({ done: false, score: null, ...data[id] }),
    markDone(id) { rec(id).done = true; save(); },
    quizScore(id, score) { const r = rec(id); r.score = Math.max(score, r.score ?? 0); save(); },
    all: () => ({ ...data }),
  };
}

export function gradeQuiz(quiz, picks) {
  const results = quiz.map((q, i) => ({ correct: picks[i] === q.answer, why: q.why }));
  return { score: results.filter(r => r.correct).length, total: quiz.length, results };
}

export function partProgress(part, store) {
  return { done: part.lessons.filter(id => store.get(id).done).length, total: part.lessons.length };
}

/* Phonology data problems. */
const MODS = new Set(['ʰ', 'ː', 'ˑ', '\u0303', '\u031A', '˺', 'ʷ', 'ʲ', '\u0329', '\u0325', '\u032A']);
const AFFRICATES = ['tʃ', 'dʒ', 'ts', 'tɕ'];
export function segments(word) {
  const out = [], chars = [...word.replace(/[[\]/]/g, '')];
  for (let i = 0; i < chars.length; i++) {
    const two = chars[i] + (chars[i + 1] || '');
    if (AFFRICATES.includes(two)) { out.push(two); i++; }
    else if (MODS.has(chars[i]) && out.length) out[out.length - 1] += chars[i];
    else out.push(chars[i]);
  }
  return out;
}
export function environments(words, a, b) {
  const env = () => ({ before: new Set(), after: new Set() });
  const res = { a: env(), b: env(), minimalPairs: [] };
  const segs = words.map(segments);
  segs.forEach(s => s.forEach((x, i) => {
    const side = x === a ? res.a : x === b ? res.b : null;
    if (side) { side.before.add(i ? s[i - 1] : '#'); side.after.add(i < s.length - 1 ? s[i + 1] : '#'); }
  }));
  for (let i = 0; i < segs.length; i++) for (let j = i + 1; j < segs.length; j++) {
    const [s, t] = [segs[i], segs[j]];
    if (s.length !== t.length) continue;
    const diff = s.map((x, k) => [x, t[k]]).filter(([x, y]) => x !== y);
    if (diff.length === 1 && ((diff[0][0] === a && diff[0][1] === b) || (diff[0][0] === b && diff[0][1] === a))) res.minimalPairs.push([words[i], words[j]]);
  }
  return res;
}

/* Labelled brackets ↔ trees: "[S [NP John] [VP left]]" → { label, children: [node | word] } */
export function parseBrackets(s) {
  const toks = s.match(/\[|\]|[^\s[\]]+/g) || [];
  let i = 0;
  const node = () => {
    i++; // skip [
    const n = { label: toks[i++], children: [] };
    while (i < toks.length && toks[i] !== ']') n.children.push(toks[i] === '[' ? node() : toks[i++]);
    i++; // skip ]
    return n;
  };
  return toks[0] === '[' ? node() : null;
}
export const toBrackets = t => typeof t === 'string' ? t : `[${t.label} ${t.children.map(toBrackets).join(' ')}]`;

const INFLECTIONS = ['-s (plural)', "-'s", '-s (3rd person)', '-ed', '-ing', '-en', '-er (comparative)', '-est'];
export const classifyAffix = a => INFLECTIONS.includes(a) ? 'inflectional' : 'derivational';

/* Search over lessons (built at build time, queried in the browser). */
const plain = s => String(s ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
export const buildSearchIndex = lessons => lessons.map(l => ({ id: l.id, num: l.num, title: l.title, text: plain([l.title, l.idea, l.trap, l.exam?.q, l.exam?.a, ...l.sections.map(s => `${s.h} ${s.html}`)].join(' ')).toLowerCase() }));
export function search(index, query) {
  const words = String(query).toLowerCase().split(/\s+/).filter(w => w.length > 1);
  if (!words.length) return [];
  return index.map(e => ({ e, n: words.filter(w => e.text.includes(w)).length, t: words.some(w => e.title.toLowerCase().includes(w)) }))
    .filter(r => r.n === words.length).sort((a, b) => b.t - a.t).map(r => r.e).slice(0, 12);
}
