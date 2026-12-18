// Small HTML builders so lessons are visual (cards, comparisons, steps, flashcards) instead of walls of text.
export const q = (q, choices, answer, why) => ({ q, choices, answer, why });
export const ipa = s => `<span class="ipa">${s}</span>`;
export const ar = s => `<bdi dir="rtl" lang="ar">${s}</bdi>`;
export const key = (html, label = 'Key idea') => `<div class="key"><span class="k">${label}</span>${html}</div>`;
export const note = html => `<div class="note">${html}</div>`;
export const p = html => `<p>${html}</p>`;
export const ul = items => `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
// cards([{ big?, tag?, t, d }])
export const cards = items => `<div class="cards">${items.map(c => `<div class="card">${c.big ? `<span class="big">${c.big}</span>` : ''}${c.tag ? `<span class="tag">${c.tag}</span>` : ''}${c.t ? `<h3>${c.t}</h3>` : ''}${c.d ? `<p>${c.d}</p>` : ''}</div>`).join('')}</div>`;
// vs({ t, html }, { t, html })
export const vs = (a, b) => `<div class="vs"><div><h3>${a.t}</h3>${a.html}</div><div><h3>${b.t}</h3>${b.html}</div></div>`;
// steps([{ t, d }])
export const steps = items => `<ol class="steps">${items.map(s => `<li><b>${s.t}</b>${s.d || ''}</li>`).join('')}</ol>`;
// flips([{ f, sub?, b }]) tap to flip
export const flips = items => `<div class="flips">${items.map(c => `<button type="button" class="flip" aria-label="Flashcard: ${String(c.f).replace(/<[^>]+>/g, '')}. Tap to see the answer"><span class="in"><span class="f"><span>${c.f}${c.sub ? `<small>${c.sub}</small>` : ''}</span></span><span class="b"><span>${c.b}</span></span></span></button>`).join('')}</div>`;
// examples([['word', '[ipa]'], ...])
export const examples = items => `<div class="examples">${items.map(([w, x]) => `<span><b>${w}</b>${x ? ` ${x}` : ''}</span>`).join('')}</div>`;
export const table = (head, rows) => `<div class="scroll"><table><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
