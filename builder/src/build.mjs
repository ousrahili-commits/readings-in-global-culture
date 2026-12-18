// node src/build.mjs --source <classic data dir> --out <site dir>
import { readdirSync, mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { loadSource } from './content/source.mjs';
import { buildLessons, blockHtml } from './content/convert.mjs';
import { validateLesson } from './validate.mjs';
import { renderHome, renderLesson, renderExamHome, renderTraps, renderModels, renderMock, renderGlossary } from './templates.mjs';
import { buildSearchIndex } from '../assets/core.js';

const here = dirname(fileURLToPath(import.meta.url));
const arg = (name, def) => { const i = process.argv.indexOf(name); return i > 0 ? resolve(process.argv[i + 1]) : def; };
const srcDir = arg('--source', resolve(here, '../../classic'));
const outDir = arg('--out', resolve(here, '../..'));

const { units, exam } = loadSource(srcDir);
const meta = {};
const dDir = join(here, 'content', 'darija');
for (const f of readdirSync(dDir).filter(f => f.endsWith('.mjs'))) Object.assign(meta, (await import(pathToFileURL(join(dDir, f)).href)).default);

const { lessons, parts, glossary, errors, fixLinks } = buildLessons(units, meta, process.argv.includes('--draft'));
for (const l of Object.values(lessons)) errors.push(...validateLesson(l));
for (const p of parts) for (const id of p.lessons) fixLinks(lessons[id].sections.map(s => s.html).join(''));
if (errors.length) { console.error('Build failed:\n  ' + errors.join('\n  ')); process.exit(1); }

const order = parts.flatMap(p => p.lessons);
mkdirSync(join(outDir, 'lessons'), { recursive: true });
mkdirSync(join(outDir, 'exam'), { recursive: true });
mkdirSync(join(outDir, 'assets'), { recursive: true });
for (const f of ['app.js', 'core.js', 'site.css']) copyFileSync(join(here, '..', 'assets', f), join(outDir, 'assets', f));

writeFileSync(join(outDir, 'index.html'), renderHome(parts, lessons));
for (const p of parts) p.lessons.forEach((id, i) => {
  const at = order.indexOf(id), pick = x => x && { id: x, title: lessons[x].title };
  writeFileSync(join(outDir, 'lessons', `${id}.html`), fixLinks(renderLesson(lessons[id], { prev: pick(order[at - 1]), next: pick(order[at + 1]), partTitle: p.title, index: i + 1, total: p.lessons.length })));
});

// Exam room: the classic exam sections, in full, then the practice links.
const ordered = order.map(id => lessons[id]);
const sn = i => String(i + 2).padStart(2, '0');
const examSections = exam.sections.map((s, i) => `<section class="block reveal"><div class="shead"><span class="sn" style="color:var(--gold-ink)">${sn(i)}</span><h2>${s.title}</h2></div>${s.blocks.map(blockHtml).join('')}</section>`).join('');
const n = exam.sections.length + 2;
const examLinks = examSections + `<section class="block reveal"><div class="shead"><span class="sn" style="color:var(--gold-ink)">${String(n).padStart(2, '0')}</span><h2>Practise</h2></div><div class="cards">
<a class="card" href="mock.html" style="text-decoration:none"><span class="big" style="color:var(--gold-ink)">I+II</span><h3>Practice paper</h3><p>Every Part I and Part II question from the papers and the likely list, with a model answer behind each.</p></a>
<a class="card" href="models.html" style="text-decoration:none"><span class="big" style="color:var(--gold-ink)">✓</span><h3>Model answers</h3><p>One exam question per lesson, answered the way the marker wants.</p></a>
<a class="card" href="traps.html" style="text-decoration:none"><span class="big" style="color:var(--red)">!</span><h3>Every trap</h3><p>${ordered.length} traps in one page. Read it the night before.</p></a>
<a class="card" href="glossary.html" style="text-decoration:none"><span class="big" style="color:var(--gold-ink)">A–Z</span><h3>Glossary</h3><p>${glossary.length + exam.glossary.length} key terms in one line each.</p></a>
<a class="card" href="../classic/index.html#mock" style="text-decoration:none"><span class="big" style="color:var(--gold-ink)">?</span><h3>Quick-fire quiz</h3><p>The ${units.reduce((a, u) => a + u.quiz.length, 0)}-question mock from the classic site: 10, 25, 50 or all.</p></a>
</div></section>
<section class="block reveal"><div class="shead"><span class="sn" style="color:var(--gold-ink)">${String(n + 1).padStart(2, '0')}</span><h2>Find anything</h2></div>
<input type="search" data-search placeholder="Search every lesson: Hammurabi, Ma’at, hegemony, Pandora…" style="width:100%;padding:14px 16px;border-radius:14px;border:1px solid var(--line-2);font:16px var(--sans);background:var(--card)"><div data-results style="display:grid;gap:8px;margin-top:12px"></div></section>`;
writeFileSync(join(outDir, 'exam', 'index.html'), fixLinks(renderExamHome(examLinks)));
writeFileSync(join(outDir, 'exam', 'traps.html'), renderTraps(ordered));
writeFileSync(join(outDir, 'exam', 'models.html'), renderModels(lessons, parts));

// Practice paper: every essay block on the site, sorted into Part I and Part II.
const essays = [...units.flatMap(u => u.sections.flatMap(s => s.blocks)), ...exam.sections.flatMap(s => s.blocks)].filter(b => b.t === 'essay');
const item = b => ({ q: `${b.q} <small style="color:var(--muted)">(${b.meta || 'Essay'})</small>`, key: b.parts.map(([t, h]) => `<p><b>${t}.</b> ${h}</p>`).join('') });
const seen = new Set(), uniq = b => !seen.has(b.q) && seen.add(b.q);
const one = essays.filter(b => /Part I\b/.test(b.meta || '')).filter(uniq), two = essays.filter(b => !/Part I\b/.test(b.meta || '')).filter(uniq);
writeFileSync(join(outDir, 'exam', 'mock.html'), fixLinks(renderMock([{ part: 'Part I · a paragraph (4 pts)', items: one.map(item) }, { part: 'Part II · an essay (16 pts)', items: two.map(item) }])));
writeFileSync(join(outDir, 'exam', 'glossary.html'), renderGlossary([...exam.glossary.map(([t, a, d]) => [`${t} <bdi dir="rtl" lang="ar">${a}</bdi>`, d, '']), ...glossary]));
writeFileSync(join(outDir, 'assets', 'search.json'), JSON.stringify(buildSearchIndex(ordered)));
console.log(`Built home + ${order.length} lessons, ${one.length + two.length} practice questions, ${glossary.length + exam.glossary.length} glossary terms into ${outDir}`);
