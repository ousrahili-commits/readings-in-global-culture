import { createStore, gradeQuiz, search } from './core.js';

let storage = null;
try { storage = window.localStorage; } catch { storage = null; }
const store = createStore(storage);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.body.dataset.root || '';
const lastKey = 'gc.v1.last';
const getLast = () => { try { return JSON.parse(storage?.getItem(lastKey) || 'null'); } catch { return null; } };

/* Remember the lesson being read, for "Continue" on the home page. */
const lessonMain = $('main[data-lesson-id]');
if (lessonMain) { try { storage?.setItem(lastKey, JSON.stringify({ id: lessonMain.dataset.lessonId, title: lessonMain.dataset.lessonTitle })); } catch { /* blocked */ } }

/* Reading progress bar. */
const bar = $('.scrollbar');
if (bar && lessonMain) {
  const upd = () => { const h = document.documentElement; const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight); bar.style.transform = `scaleX(${Math.min(1, p)})`; };
  addEventListener('scroll', upd, { passive: true }); upd();
}

/* Quiz: one question at a time with progress dots; without JS every question shows. */
for (const form of $$('form.quiz')) {
  const id = form.dataset.quiz;
  const sets = $$('fieldset', form);
  const dots = $$('.qdots i', form);
  const picks = new Array(sets.length).fill(null);
  const scoreEl = $('.score', form);
  form.classList.add('js');
  let cur = 0;
  const show = i => { sets.forEach((s, j) => s.classList.toggle('cur', j === i)); dots.forEach((d, j) => d.classList.toggle('cur', j === i)); };
  show(0);
  const finish = () => {
    const r = gradeQuiz(sets.map(s => ({ answer: Number(s.dataset.answer) })), picks);
    store.quizScore(id, Math.round(r.score / r.total * 100));
    const pass = r.score / r.total >= 0.5;
    if (pass) store.markDone(id);
    sets.forEach(s => s.classList.add('cur'));
    scoreEl.innerHTML = `${r.score} / ${r.total}. ${pass ? 'Lesson done ✓' : 'Less than half: read the lesson again, then retry.'}`;
    const again = document.createElement('button');
    again.type = 'button'; again.className = 'btn ghost'; again.textContent = pass ? 'Redo the quiz' : 'Try again';
    again.onclick = () => location.reload();
    scoreEl.after(again);
  };
  sets.forEach((fs, i) => {
    const answer = Number(fs.dataset.answer);
    fs.addEventListener('change', e => {
      if (picks[i] !== null) return;
      const pick = Number(e.target.value);
      picks[i] = pick;
      $$('label', fs).forEach((lab, j) => {
        $('input', lab).disabled = true;
        if (j === answer) lab.classList.add('right'); else if (j === pick) lab.classList.add('wrong');
      });
      dots[i]?.classList.add(pick === answer ? 'ok' : 'no');
      const why = $('.why', fs);
      why.hidden = false;
      why.insertAdjacentHTML('afterbegin', `<b>${pick === answer ? '✓ Right.' : '✗ Not quite.'}</b> `);
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'btn qnext';
      const last = picks.every(p => p !== null);
      btn.textContent = last ? 'See my score' : 'Next question →';
      btn.onclick = () => { btn.remove(); if (last) finish(); else { cur = picks.indexOf(null); show(cur); } };
      fs.append(btn);
    });
  });
}

/* Flashcards. */
for (const f of $$('.flip')) f.addEventListener('click', () => f.classList.toggle('on'));

/* Home: mind map, stats, rings, continue. */
const mm = $('[data-mindmap]');
if (mm) {
  const panel = $('.mm-panel', mm);
  const open = n => {
    $$('.branch', mm).forEach(b => b.classList.toggle('on', b.dataset.part === n));
    $$('.pnode', mm).forEach(b => b.classList.toggle('on', b.dataset.p === n));
    mm.classList.add('dim');
    panel.dataset.part = n;
    panel.style.setProperty('--accent', `var(--p${n})`);
    panel.innerHTML = $(`template[data-list="${n}"]`, mm).innerHTML;
    $$('[data-done]', panel).forEach(m => { m.hidden = !store.get(m.dataset.done).done; });
  };
  mm.addEventListener('click', e => { const p = e.target.closest('.pnode'); if (p) open(p.dataset.p); });
  mm.addEventListener('keydown', e => { const p = e.target.closest('.pnode'); if (p && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(p.dataset.p); } });
  $$('.leaf', mm).forEach(l => l.classList.toggle('done', store.get(l.dataset.leaf).done));
}
const rings = $$('[data-ring]');
if (rings.length) {
  let done = 0, total = 0, scores = [];
  for (const card of $$('.partcard')) {
    const ids = $$('[data-lesson]', card).map(a => a.dataset.lesson);
    const all = $$('.llist li', card).length;
    const d = ids.filter(id => store.get(id).done).length;
    done += d; total += all;
    ids.forEach(id => { const s = store.get(id).score; if (s !== null && s <= 100) scores.push(s); $(`[data-ok="${id}"]`, card)?.classList.toggle('on', store.get(id).done); });
    const ring = $('[data-ring]', card);
    ring.style.setProperty('--v', Math.round(d / all * 100));
    $('span', ring).textContent = `${d}/${all}`;
  }
  const dc = $('[data-done-count]'); if (dc) dc.textContent = done;
  const best = $('[data-best]'); if (best && scores.length) best.textContent = `${Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)}%`;
  const last = getLast(), cont = $('[data-continue]');
  if (cont && last?.id) { cont.href = `lessons/${last.id}.html`; $('[data-continue-label]').textContent = 'Continue where you stopped'; $('[data-continue-title]').textContent = last.title; }
}
const cd = $('[data-countdown]');
if (cd) {
  const days = Math.max(0, Math.ceil((new Date(cd.dataset.countdown + 'T08:00:00') - new Date()) / 864e5));
  const el = $('[data-days]'); if (el) el.textContent = days;
}

/* Video facade: privacy-enhanced player only on tap. */
for (const b of $$('button[data-yt]')) {
  b.addEventListener('click', () => {
    const f = document.createElement('div');
    f.className = 'frame';
    f.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.yt)}?autoplay=1&rel=0" title="${b.getAttribute('aria-label')}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    b.replaceWith(f);
  });
}

/* Reveal on scroll. */
const reveals = $$('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
  reveals.forEach(el => io.observe(el));
} else reveals.forEach(el => el.classList.add('in'));
// Safety net: if the browser never reports visibility, show everything anyway.
setTimeout(() => reveals.forEach(el => el.classList.add('in')), 2500);

/* Interactive widgets: assets/widgets/<name>.js exports mount(el, config). */
const widgets = $$('[data-widget]');
if (widgets.length) {
  const load = async el => {
    if (el.dataset.loaded) return;
    el.dataset.loaded = '1';
    try {
      const mod = await import(`${root}assets/widgets/${el.dataset.widget}.js`);
      mod.mount(el, el.dataset.config ? JSON.parse(el.dataset.config) : {});
    } catch (err) {
      el.insertAdjacentHTML('beforeend', '<p style="text-align:center;color:#b9b6d3">This part could not load. The lesson below has everything you need.</p>');
      console.error(err);
    }
  };
  if ('IntersectionObserver' in window) {
    const wo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { wo.unobserve(e.target); load(e.target); } }), { rootMargin: '300px' });
    widgets.forEach(el => wo.observe(el));
  } else widgets.forEach(load);
  setTimeout(() => widgets.forEach(load), 2500);
}

/* Mock exam timer. */
const tb = $('[data-timer]');
if (tb) {
  const clock = $('[data-clock]');
  let end = 0, iv = 0;
  tb.addEventListener('click', () => {
    if (iv) { clearInterval(iv); iv = 0; tb.textContent = 'Restart the 1h30 timer'; return; }
    end = Date.now() + Number(tb.dataset.timer) * 60000; tb.textContent = 'Stop the timer';
    const tick = () => {
      const s = Math.max(0, Math.round((end - Date.now()) / 1000));
      clock.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
      if (!s) { clearInterval(iv); iv = 0; clock.textContent = 'Time is up. Mark your paper with the keys.'; }
    };
    tick(); iv = setInterval(tick, 1000);
  });
}

/* Glossary filter. */
for (const f of $$('[data-filter]')) f.addEventListener('input', () => {
  const v = f.value.trim().toLowerCase();
  $$(f.dataset.filter).forEach(it => { it.hidden = Boolean(v) && !it.textContent.toLowerCase().includes(v); });
});

/* Search every lesson. */
const sbox = $('[data-search]');
if (sbox) {
  let idx = null;
  const out = $('[data-results]');
  sbox.addEventListener('input', async () => {
    if (!idx) idx = await fetch(`${root}assets/search.json`).then(r => r.json()).catch(() => []);
    const res = search(idx, sbox.value);
    out.innerHTML = sbox.value.trim().length < 2 ? '' : res.length
      ? res.map(r => `<a class="card" style="text-decoration:none;display:block" href="${root}lessons/${r.id}.html"><span class="tag">Lesson ${r.num}</span><h3>${r.title}</h3></a>`).join('')
      : '<p style="color:var(--muted)">Nothing found. Try another word.</p>';
  });
}
