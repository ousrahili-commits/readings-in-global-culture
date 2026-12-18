// Page templates. Content strings are authored by us (trusted HTML); plain-text fields are escaped.
export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ar = s => s ? `<bdi dir="rtl" lang="ar">${esc(s)}</bdi>` : '';
// Darija text: each English/IPA piece is isolated left-to-right, or the browser reorders rules like /s/ → [ʃ] / _ i.
// A non-Arabic run is cut at sentence breaks (". ", ": ") and at brackets whose partner is in another run,
// so each piece stays beside its own Arabic. Punctuation at a piece's edges stays with the Arabic.
const ltrPiece = t => {
  if (!/[A-Za-zÀ-˿Ͱ-Ͽ]/.test(t)) return esc(t);
  const [, pre, mid, post] = t.match(/^([\s:.!?,;=]*)(.*?)([\s:.!?,;=]*)$/s);
  return `${esc(pre)}<bdi dir="ltr">${esc(mid)}</bdi>${esc(post)}`;
};
const arText = s => String(s).split(/([^؀-ۿ]+)/).map((run, i) => {
  if (i % 2 === 0) return esc(run);
  const open = [], lone = new Set(), partner = { ')': '(', ']': '[' };
  for (let j = 0; j < run.length; j++) {
    if (run[j] === '(' || run[j] === '[') open.push(j);
    else if (partner[run[j]]) run[open.at(-1)] === partner[run[j]] ? open.pop() : lone.add(j);
  }
  open.forEach(j => lone.add(j));
  let out = '', cur = '', depth = 0; // a sentence break inside paired brackets is not cut: (Where? In the garden)
  for (let j = 0; j < run.length; j++) {
    if (lone.has(j)) { out += ltrPiece(cur) + esc(run[j]); cur = ''; continue; }
    cur += run[j];
    depth += '(['.includes(run[j]) - ')]'.includes(run[j]);
    if (!depth && /[.:;!?]/.test(run[j]) && /\s/.test(run[j + 1] ?? '')) { out += ltrPiece(cur); cur = ''; }
  }
  return out + ltrPiece(cur);
}).join('');
const numHtml = num => { const [a, b] = String(num).split('.'); return b ? `${esc(a)}<small>.${esc(b)}</small>` : esc(a); };
const strip = s => String(s ?? '').replace(/<[^>]+>/g, '');

const FONTS = 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&family=Gentium+Book+Plus:ital@0;1&family=Plus+Jakarta+Sans:ital,wght@0,400..800;1,400..600&family=Tajawal:wght@400;500;700&display=swap';

export function page({ title, body, depth = 0, desc = '', dark = false, part = null }) {
  const up = depth ? '../'.repeat(depth) : '';
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#0e0d1f">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc || 'Learn Readings in Global Culture (S3) from zero: culture and norms, Eurocentrism, Mesopotamia, Egypt, Greece, Rome, China, Islam, gender and modernity, with a Darija explanation for every section and exam practice.')}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${up}assets/site.css">
<script type="module" src="${up}assets/app.js"></script>
</head>
<body data-root="${up}"${dark ? ' class="dark"' : ''}${part !== null ? ` data-part="${part}"` : ''}>
<div class="scrollbar" aria-hidden="true"></div>
<header class="bar"><div class="wide">
<a class="brand" href="${up}index.html"><i>G</i><span>Global Culture<small>S3 · Readings in Global Culture</small></span></a><span class="sp"></span>
<a class="chip solid" href="${up}exam/index.html">Exam room</a>
</div></header>
${body}
<footer class="foot"><div class="wrap">Made for S3 English students, Readings in Global Culture (Prof. Rhouni and Prof. El Bouayadi). Written for revision: always compare with your class notes. <a href="${up}classic/index.html">The classic version of this site</a> is still here.</div></footer>
</body>
</html>
`;
}

export function videoSlot(id, title = 'Watch the video') {
  const url = `https://www.youtube.com/watch?v=${esc(id)}`;
  return `<div class="video reveal">
<button type="button" data-yt="${esc(id)}" aria-label="Play video: ${esc(title)}"><span class="play" aria-hidden="true">▶</span><span><span class="vt">${esc(title)}</span><br><span class="vs2">Video lesson · plays right here</span></span></button>
<a class="alt" href="${url}" target="_blank" rel="noopener">Open on YouTube instead ↗</a>
</div>`;
}

/* ---------- Home ---------- */
function mindMap(parts, lessonsById) {
  const C = 200, R = 122, rad = d => d * Math.PI / 180;
  let d = 0.15;
  const branches = parts.map((p, i) => {
    const a = -90 + i * 72, px = C + R * Math.cos(rad(a)), py = C + R * Math.sin(rad(a));
    const k = p.lessons.length, spread = Math.min(150, 19 * (k - 1));
    const leaves = p.lessons.map((id, j) => {
      const la = a - spread / 2 + (k > 1 ? j * spread / (k - 1) : 0);
      const lx = px + 54 * Math.cos(rad(la)), ly = py + 54 * Math.sin(rad(la));
      return `<line class="edge" x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${lx.toFixed(1)}" y2="${ly.toFixed(1)}" style="--len:80;--d:${(d + .9 + j * .05).toFixed(2)}s"/>`
        + `<circle class="leaf pop" data-leaf="${id}" cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="5.5" style="--d:${(d + 1.1 + j * .05).toFixed(2)}s"><title>${esc(id.replace('-', '.'))} ${esc(lessonsById[id]?.title || '')}</title></circle>`;
    }).join('');
    const below = Math.sin(rad(a)) < 0.3;
    const ty = below ? py + 46 : py - 38;
    const mx = (C + px) / 2 + 18 * Math.cos(rad(a + 90)), my = (C + py) / 2 + 18 * Math.sin(rad(a + 90));
    const g = `<g class="branch" data-part="${p.n}">
<path class="edge" d="M${C} ${C} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)}" style="--len:160;--d:${d.toFixed(2)}s"/>
${leaves}
<g class="pnode pop" data-p="${p.n}" tabindex="0" role="button" aria-label="Part ${p.n}: ${esc(p.title)}, ${k} lessons" style="--d:${(d + .55).toFixed(2)}s">
<circle class="ring" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="27"/>
<text x="${px.toFixed(1)}" y="${(py + 8).toFixed(1)}" text-anchor="middle" font-size="24" font-style="italic" font-family="Fraunces, Georgia, serif" fill="#fff">${p.n}</text>
<text x="${px.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#f3efe6">${esc(p.title)}</text>
</g></g>`;
    d += .18;
    return g;
  }).join('');
  const lists = parts.map(p => `<template data-list="${p.n}"><h2>${p.n} · ${esc(p.title)}</h2><p>${esc(p.blurb)}</p><ol>${p.lessons.map(id => `<li><a href="lessons/${id}.html"><span class="n">${id.replace('-', '.')}</span><span>${esc(lessonsById[id]?.title || 'Coming soon')}</span><span class="ok" data-done="${id}" hidden>✓</span></a></li>`).join('')}</ol></template>`).join('');
  return `<div class="mm mm-anim" data-mindmap>
<svg viewBox="0 0 400 400" role="group" aria-label="Mind map of the module: tap a part to see its lessons">
${branches}
<g class="center pop" style="--d:0s"><circle cx="${C}" cy="${C}" r="50" fill="#f5b335"/><text x="${C}" y="${C - 2}" text-anchor="middle" font-size="13.5" font-style="italic" fill="#0e0d1f">Global Culture</text><text x="${C}" y="${C + 17}" text-anchor="middle" font-size="9.5" font-weight="800" letter-spacing="1.5" fill="#0e0d1f" font-family="Plus Jakarta Sans, sans-serif">${parts.reduce((n, p) => n + p.lessons.length, 0)} LESSONS</text></g>
</svg>
<div class="mm-panel" aria-live="polite"><h2>Tap a branch</h2><p>Each colour is one part of the module. Tap it to see its lessons. Dots fill up as you finish lessons.</p></div>
${lists}
</div>`;
}

export function renderHome(parts, lessonsById) {
  const total = parts.reduce((n, p) => n + p.lessons.length, 0);
  const cards = parts.map(p => `
<article class="partcard reveal" id="part-${p.n}" data-part="${p.n}">
<header><span class="pn" aria-hidden="true">${p.n}</span><div><span class="k" style="color:var(--muted)">Part ${p.n} · ${p.lessons.length} lessons</span><h3>${esc(p.title)}</h3><p>${esc(p.blurb)}</p></div>
<span class="ring" data-ring="${p.n}" aria-label="progress"><span>0/${p.lessons.length}</span></span></header>
<ol class="llist">${p.lessons.map(id => {
    const l = lessonsById[id]; const n = id.replace('-', '.');
    return l
      ? `<li><a href="lessons/${id}.html" data-lesson="${id}"><span class="n">${n}</span><span class="t">${esc(l.title)}</span><span class="ok" data-ok="${id}" aria-hidden="true"></span></a></li>`
      : `<li><a aria-disabled="true" style="opacity:.5"><span class="n">${n}</span><span class="t">Coming soon</span></a></li>`;
  }).join('')}</ol>
</article>`).join('');
  const body = `
<main>
<section class="home-hero zellige"><div class="wide">
<span class="k eyebrow">Readings in Global Culture · Semester 3</span>
<h1>Learn it once.<br><em>Pass it calm.</em></h1>
<p class="lead">The whole module, from zero, in ${total} lessons. Culture and norms, Eurocentrism, Mesopotamia, Egypt, Greece, Rome, China, Islam, gender and modernity, with a Darija explanation for every section, things to tap and exam practice.<bdi dir="rtl" lang="ar" style="display:block;margin-top:8px">المقرر كامل، بالإنجليزية ومشروح بالدارجة</bdi></p>
${mindMap(parts, lessonsById)}
<div class="stats">
<div class="stat"><b>11</b><span>units, nothing left out</span></div>
<div class="stat"><b data-done-count>0</b><span>of ${total} lessons done</span></div>
<div class="stat"><b data-best>–</b><span>average quiz score</span></div>
</div>
<a class="continue" href="lessons/0-1.html" data-continue><span><small data-continue-label>Start here</small><span data-continue-title>0.1 · ${esc(lessonsById['0-1'].title)}</span></span><span aria-hidden="true">→</span></a>
</div></section>
<section class="module"><div class="wrap">
<span class="k" style="color:var(--muted)">The module</span>
<h2 class="sec">Every lesson, in order</h2>
${cards}
<a class="examcta" href="exam/index.html"><span class="k" style="color:var(--gold)">Exam room</span><h3>Ready for the exam?</h3><p>The format, the 2025 papers with model answers, every trap and a practice paper.</p><span class="go" aria-hidden="true">→</span></a>
</div></section>
</main>`;
  return page({ title: 'Readings in Global Culture · S3 study site', body, dark: true });
}

/* ---------- Lesson ---------- */
export function renderLesson(l, { prev, next, partTitle, index, total }) {
  const quiz = l.quiz.map((q, i) => `
<fieldset data-answer="${q.answer}">
<legend>${i + 1}. ${q.q}</legend>
${q.choices.map((c, j) => `<label><input type="radio" name="q${i}" value="${j}"><span>${c}</span></label>`).join('')}
<p class="why" hidden>${q.why}</p>
</fieldset>`).join('');
  const sections = l.sections.map((s, i) => `<section class="block reveal" id="s${i + 1}">${s.h ? `<div class="shead"><span class="sn">${String(i + 1).padStart(2, '0')}</span><h2>${esc(s.h)}</h2></div>` : ''}${s.html}${s.ar ? `<details class="ar-box"><summary>شرح بالدارجة</summary><p dir="rtl" lang="ar">${arText(s.ar)}</p></details>` : ''}</section>`).join('');
  const toc = l.sections.filter(s => s.h).length > 2 ? `<nav class="toc" aria-label="On this page">${l.sections.map((s, i) => s.h ? `<a href="#s${i + 1}"><b>${String(i + 1).padStart(2, '0')}</b>${esc(s.h)}</a>` : '').join('')}</nav>` : '';
  const stage = l.widget ? `<div class="stage zellige reveal" data-widget="${esc(l.widget)}"${l.widgetData ? ` data-config="${esc(JSON.stringify(l.widgetData))}"` : ''}><span class="k">${esc(l.widgetLabel || 'Try it')}</span><noscript><p>This interactive part needs JavaScript.</p></noscript></div>` : '';
  const vid = l.video ? videoSlot(typeof l.video === 'string' ? l.video : l.video.id, l.video.title || 'Watch the video') : '';
  const body = `
<main class="lesson" data-lesson-id="${esc(l.id)}" data-lesson-title="${esc(l.num)} · ${esc(l.title)}">
<section class="lhero zellige"><div class="wrap">
<div class="crumbs k"><a href="../index.html#part-${l.part}">← Part ${l.part} · ${esc(partTitle)}</a><span>${index} / ${total}</span></div>
<div class="lnum"><div class="bignum" aria-hidden="true">${numHtml(l.num)}</div></div>
<h1 class="title"><span class="sr">Lesson ${esc(l.num)}: </span>${esc(l.title)}</h1>
<p class="lidea">${l.idea}${ar(l.darija)}</p>
<div class="meta"><span>${l.minutes || 5} min read</span><span>${l.sections.length} sections</span><span>${l.quiz.length}-question quiz</span>${l.video ? '<span>video</span>' : ''}</div>
</div></section>
<div class="wrap">
${toc}
${stage}
${sections}
<div class="duo reveal">
<div class="exam"><span class="k">Exam asks</span><p class="q">${l.exam.q}</p><p class="a">${l.exam.a}</p></div>
<div class="trap"><span class="k">Trap</span><p>${l.trap}</p></div>
</div>
${vid}
<form class="quiz" data-quiz="${esc(l.id)}">
<span class="k" style="color:var(--gold)">Check yourself</span><h2>Quick quiz</h2><p class="sub">${l.quiz.length} questions. Answer, read the reason, move on.</p>
<div class="qdots" aria-hidden="true">${l.quiz.map(() => '<i></i>').join('')}</div>
${quiz}
<p class="score" aria-live="polite"></p>
</form>
${next ? `<a class="nextcard" href="${next.id}.html"><span class="k">Next lesson · ${next.id.replace('-', '.')}</span><span class="t">${esc(next.title)}</span><span class="go" aria-hidden="true">→</span></a>` : `<a class="nextcard" href="../exam/index.html"><span class="k">You finished every lesson</span><span class="t">Go to the exam room</span><span class="go" aria-hidden="true">→</span></a>`}
${prev ? `<a class="prevlink" href="${prev.id}.html">← Previous: ${esc(prev.title)}</a>` : ''}
</div>
</main>`;
  return page({ title: `${l.num} ${l.title} · Global Culture S3`, body, depth: 1, desc: strip(l.idea), part: l.part });
}

/* ---------- Exam room ---------- */
export function renderExamHome(extra = '') {
  const body = `
<main class="lesson">
<section class="lhero zellige"><div class="wrap">
<div class="crumbs k"><a href="../index.html">← Home</a><span>Exam room</span></div>
<div class="lnum"><div class="bignum" aria-hidden="true" style="color:var(--gold)">I<small>+II</small></div></div>
<h1 class="title">The exam room</h1>
<p class="lidea">Know the rules of the game before you play it.<bdi dir="rtl" lang="ar">عرف القواعد ديال الامتحان قبل ما تدخل</bdi></p>
</div></section>
<div class="wrap">
<section class="block reveal"><div class="shead"><span class="sn" style="color:var(--gold-ink)">01</span><h2>How the exam works</h2></div>
<div class="cards">
<div class="card"><span class="big" style="color:var(--gold-ink)">4</span><h3>Part I · a paragraph</h3><p>A concise paragraph on a culture concept. Choose 1 of 2 questions.</p></div>
<div class="card"><span class="big" style="color:var(--red)">16</span><h3>Part II · an essay</h3><p>A well-written essay on the civilizations. Choose 1 of 2 topics. It is worth 4× more.</p></div>
<div class="card"><span class="big" style="color:var(--green)">e.g.</span><h3>Always give examples</h3><p>Names, dates and a course concept (Eurocentrism, relativism, hegemony, norms) win the marks.</p></div>
</div></section>
${extra}
</div>
</main>`;
  return page({ title: 'Exam room · Global Culture S3', body, depth: 1, part: 0 });
}

const subPage = (title, kicker, big, lead, inner) => page({ title: `${title} · Exam room · Global Culture S3`, depth: 1, part: 0, body: `
<main class="lesson">
<section class="lhero zellige"><div class="wrap">
<div class="crumbs k"><a href="index.html">← Exam room</a><span>${kicker}</span></div>
<div class="lnum"><div class="bignum" aria-hidden="true" style="color:var(--gold)">${big}</div></div>
<h1 class="title">${title}</h1>
<p class="lidea">${lead}</p>
</div></section>
<div class="wrap">${inner}</div>
</main>` });

export function renderTraps(lessons) {
  const inner = `<section class="block">${lessons.map(l => `<div class="trap reveal" style="margin:12px 0"><span class="k">${esc(l.num)} · ${esc(l.title)}</span><p>${l.trap}</p><p style="margin-top:8px"><a href="../lessons/${l.id}.html">Open the lesson →</a></p></div>`).join('')}</section>`;
  return subPage('Every trap', 'Read before the exam', '!', 'One page with every trap from every lesson. Read it the night before.', inner);
}

export function renderModels(lessons, parts) {
  const inner = parts.map(p => `<section class="block"><div class="shead"><span class="sn" style="color:var(--gold-ink)">Part ${p.n}</span><h2>${esc(p.title)}</h2></div>${p.lessons.filter(id => lessons[id]).map(id => { const l = lessons[id]; return `<div class="exam reveal" style="margin:12px 0"><span class="k">${esc(l.num)} · ${esc(l.title)}</span><p class="q">${l.exam.q}</p><p class="a">${l.exam.a}</p></div>`; }).join('')}</section>`).join('');
  return subPage('Model answers', 'Question by question', '✓', 'A model answer for every type of question, part by part. Notice how each one gives the reason.', inner);
}

export function renderMock(sections) {
  const inner = `
<div class="key" style="margin-top:24px"><span class="k">How to use it</span>Close your notes. Pick one Part I question and one Part II question, plan for 5–8 minutes, write on paper, then open the key and compare. Part II is worth 4× more.</div>
${sections.map((s, i) => `<section class="mock-part block"><div class="shead"><h2>${esc(s.part)}</h2></div>
${s.items.map((it, j) => `<div class="card" style="margin:12px 0"><h3>${i + 1}.${j + 1} ${it.q}</h3>${it.data ? `<div style="margin-top:8px">${it.data}</div>` : ''}<details style="margin-top:10px"><summary style="cursor:pointer;font-weight:800;color:var(--gold-ink)">Show the key</summary><div style="margin-top:8px">${it.key}</div></details></div>`).join('')}
</section>`).join('')}`;
  return subPage('Practice paper', 'Part I + Part II', 'I<small>+II</small>', 'Every paragraph and essay question from the 2025 papers and the likely list, with a model answer behind each.', inner);
}

export function renderGlossary(terms) {
  const inner = `<section class="block"><input type="search" placeholder="Filter the glossary…" data-filter=".gl-item" style="width:100%;padding:14px 16px;border-radius:14px;border:1px solid var(--line-2);font:16px var(--sans);background:var(--card)">
<div style="display:grid;gap:8px;margin-top:14px">${terms.map(([t, d, id]) => `<div class="card gl-item"><h3>${t}</h3><p>${d}${id ? ` <a href="../lessons/${id}.html">${id.replace('-', '.')} →</a>` : ''}</p></div>`).join('')}</div></section>`;
  return subPage('Glossary', `${terms.length} terms`, 'A<small>–Z</small>', 'Every key term of the module in one line, with the lesson where it is explained.', inner);
}
