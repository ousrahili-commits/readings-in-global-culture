{
const U = window.UNITS || [];
const EX = window.EXAM || {};
const CH = window.CHAPTERS || {};
// Arabic: the full translation of every definition, and names for the cards that had none.
const TERM = {}, key = t => t.replace(/<[^>]+>/g,'').replace(/\(.*?\)/g,'').trim().toLowerCase();
U.forEach(u=>{ let d = 0; u.sections.forEach((s,k)=>{ const c = [...(window.ARABIC?.cards[u.id+'.'+k]||[])]; s.blocks.forEach(b=>{
  if (b.t==='def') { b.arh = window.ARABIC?.defs[u.id]?.[d++]; if (b.ar) TERM[key(b.term)] = b.ar; }
  if (b.t==='cards') b.items.forEach(i=>{ if (!i[2] && c.length) i[2] = c.shift(); if (i[2]) TERM[key(i[0])] ||= i[2]; });
}); }); });
(EX.glossary||[]).forEach(g=>{ TERM[key(g[0])] ||= g[1]; });
// Colour family per unit: culture, first civilizations, Greece & Rome, China & Islam, gender & modernity.
const FAM = {culture:1,lenses:1,origins:2,mesopotamia:2,egypt:2,greece:3,rome:3,china:4,islam:4,gender:5,modern:5};
const $ = s => document.querySelector(s);
const main = $('#main');
const KEY = 'rigc-progress-v1';

/* ---------- progress ---------- */
let P = {xp:0, u:{}};
try { const s = localStorage.getItem(KEY); if (s) P = Object.assign(P, JSON.parse(s)); } catch(e) {}
if (window.claude?.hot?.data?.P) P = window.claude.hot.data.P;
window.claude?.hot?.snapshot?.(() => ({P}));
const up = id => (P.u[id] ||= {quiz:0, known:[], order:false, match:false});
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch(e) {} paintRank(); paintNav(); };
const unitMax = u => (u.quiz?.length||0)*10 + (u.cards?.length||0)*2 + (u.order?40:0) + (u.match?40:0);
const unitXp = u => { const p = up(u.id); return p.quiz*10 + p.known.length*2 + (p.order?40:0) + (p.match?40:0); };
const pct = u => { const m = unitMax(u); return m ? Math.round(unitXp(u)/m*100) : 0; };
const RANKS = [[0,'Hunter-gatherer'],[10,'Farmer'],[25,'Scribe'],[45,'Priest'],[65,'Philosopher'],[85,'Pharaoh']];
function paintRank(){
  const max = U.reduce((a,u)=>a+unitMax(u),0) || 1, xp = U.reduce((a,u)=>a+unitXp(u),0);
  const p = Math.round(xp/max*100);
  let r = RANKS[0][1]; for (const [t,n] of RANKS) if (p >= t) r = n;
  $('#rankName').textContent = r; $('#rankXp').textContent = xp + ' XP';
  $('#rankBar').style.width = p + '%';
  if (P.rank && P.rank !== r) toast('New rank: ' + r + '!');
  P.rank = r;
}
let tt; function toast(m){ const t=$('#toast'); t.textContent=m; t.classList.add('show'); clearTimeout(tt); tt=setTimeout(()=>t.classList.remove('show'),2600); }

/* ---------- nav ---------- */
function paintNav(){
  const cur = (location.hash||'#home').slice(1);
  $('#nav').innerHTML = `<a href="#home" class="${cur==='home'?'on':''}"><span class="n">★</span><span>Start here</span></a>
  <h4>Units</h4>` + U.map(u=>`<a href="#${u.id}" class="g${FAM[u.id]} ${cur===u.id||cur.startsWith(u.id+'-')?'on':''}"><span class="n">${u.n}</span><span>${u.short||u.title}</span><span class="p"><i style="width:${pct(u)}%"></i></span></a>`).join('') +
  `<h4>Exam tools</h4><a href="#exam" class="${cur==='exam'||cur.startsWith('exam-')?'on':''}"><span class="n">✎</span><span>Exam room</span></a>
  <a href="#mock" class="${cur==='mock'?'on':''}"><span class="n">?</span><span>Mock exam</span></a>
  <a href="#glossary" class="${cur==='glossary'?'on':''}"><span class="n">A</span><span>Glossary</span></a>`;
  const on = $('#nav a.on'); if (on && innerWidth < 960) on.scrollIntoView({block:'nearest',inline:'center'});
}

/* ---------- block renderer ---------- */
const lab = {def:'Definition',ex:'Example',tip:'Exam tip',mem:'Memory trick',warn:'Sources disagree'};
function blk(b){
  switch(b.t){
    case 'p': return `<p class="${b.big?'story':''}">${b.h}</p>`;
    case 'h3': return `<h3>${b.h}</h3>`;
    case 'def': return `<div class="box def"><span class="lab">Definition</span><div class="term">${b.term}${b.ar?` <span class="ar">${b.ar}</span>`:''}</div><p>${b.h}</p>${b.arh?`<p class="arh" dir="rtl" lang="ar">${b.arh}</p>`:''}</div>`;
    case 'ex': case 'tip': case 'mem': case 'warn': return `<div class="box ${b.t}"><span class="lab">${b.lab||lab[b.t]}</span><p>${b.h}</p></div>`;
    case 'ar': return `<div class="arline">${b.h}</div>`;
    case 'quote': return `<div class="quote">${b.h}${b.by?`<small>${b.by}</small>`:''}</div>`;
    case 'list': return `<${b.ol?'ol':'ul'}>${b.items.map(i=>`<li>${i}</li>`).join('')}</${b.ol?'ol':'ul'}>`;
    case 'steps': return `<div class="steps anim">${b.items.map((s,i)=>`${i?'<span class="ar2">→</span>':''}<div class="st" style="animation-delay:${i*70}ms">${s[2]?`<em>${s[2]}</em>`:''}<b>${s[0]}</b>${s[1]?`<span>${s[1]}</span>`:''}</div>`).join('')}</div>`;
    case 'time': return `<div class="tl">${b.items.map(e=>`<div class="ev"><div class="d">${e[0]}</div><div class="t"><b>${e[1]}</b>${e[2]?`<span>${e[2]}</span>`:''}</div></div>`).join('')}</div>`;
    case 'pyr': { const n=b.items.length; return `<div class="pyr">${b.items.map((r,i)=>`<div style="width:${30+70*i/Math.max(1,n-1)}%;background:${shade(i,n)}"><b>${r[0]}</b>${r[1]?`<span>${r[1]}</span>`:''}</div>`).join('')}</div>`; }
    case 'vs': return `<div class="vs"><div class="a"><h4>${b.a[0]}</h4>${b.a[1]}</div><div class="mid">${b.mid||'vs'}</div><div class="b"><h4>${b.b[0]}</h4>${b.b[1]}</div></div>`;
    case 'cards': return `<div class="cards">${b.items.map(c=>`<div><h4>${c[0]}${c[2]?` <span class="ar">${c[2]}</span>`:''}</h4><p>${c[1]}</p></div>`).join('')}</div>`;
    case 'table': return `<div class="scroll"><table class="stack"><thead><tr>${b.head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r=>`<tr>${r.map((c,i)=>`<td data-l="${b.head[i]||''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    case 'think': return `<div class="think"><div class="q">${b.q}</div><div class="a"><div><div>${b.a}</div></div></div><button class="btn plain" data-reveal>Show the answer</button></div>`;
    case 'essay': return essay(b);
    case 'html': return b.h;
  }
  return '';
}
function shade(i,n){ const c=[[22,41,122],[35,66,168],[60,95,190],[222,106,60]]; const t=i/Math.max(1,n-1); const a=c[Math.min(2,Math.floor(t*2))], z=c[Math.min(3,Math.floor(t*2)+1)]; const f=(t*2)%1; return `rgb(${a.map((v,k)=>Math.round(v+(z[k]-v)*f)).join(',')})`; }
function essay(b){
  return `<div class="essay"><div class="meta">${b.meta||'Essay plan'}</div><p class="eq">${b.q}</p>
  ${b.parts.map(p=>`<details><summary>${p[0]}</summary><div>${p[1]}</div></details>`).join('')}</div>`;
}

/* ---------- views ---------- */
const hero = `<svg viewBox="0 0 640 380" role="img" aria-label="An ancient skyline along a river: a Mesopotamian ziggurat, Egyptian pyramids, a Greek temple, a Chinese pagoda and a domed Islamic building under a setting sun">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a4cc0"/><stop offset="1" stop-color="#f19a6b"/></linearGradient>
<linearGradient id="riv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1fb5a3"/><stop offset="1" stop-color="#7ad9cc"/></linearGradient></defs>
<rect width="640" height="380" fill="url(#sky)"/>
<circle cx="470" cy="214" r="62" fill="#ffd6a0"/><circle cx="470" cy="214" r="46" fill="#ffe8c6"/>
<path d="M0 236 Q90 214 180 228 T360 222 T640 230 V380 H0Z" fill="#c9804f" opacity=".55"/>
<path d="M0 252 Q120 238 260 250 T640 246 V380 H0Z" fill="#d9946a"/>
<!-- ziggurat -->
<g transform="translate(36 150)"><path d="M0 102 H120 V80 H0Z" fill="#a8562f"/><path d="M14 80 H106 V58 H14Z" fill="#bd6537"/><path d="M28 58 H92 V38 H28Z" fill="#cf7643"/><path d="M44 38 H76 V20 H44Z" fill="#df8a55"/><path d="M54 20 H66 V8 H54Z" fill="#ecd3a8"/><path d="M56 102 H64 V20 H56Z" fill="#8c4424" opacity=".55"/><path d="M60 80 L120 80 V102 L60 102Z" fill="#000" opacity=".12"/></g>
<!-- pyramids -->
<g transform="translate(168 132)"><path d="M70 0 L140 120 H0Z" fill="#f0c27e"/><path d="M70 0 L140 120 H70Z" fill="#c9924f"/><path d="M150 50 L196 120 H104Z" fill="#e8b470"/><path d="M150 50 L196 120 H150Z" fill="#b98143"/></g>
<!-- temple -->
<g transform="translate(372 176)"><path d="M0 26 L64 2 L128 26Z" fill="#f4efe6"/><path d="M64 2 L128 26 H64Z" fill="#d9d2c4"/><rect x="2" y="26" width="124" height="8" fill="#ece5d8"/><g fill="#f7f2ea">${[8,30,52,74,96,114].map(x=>`<rect x="${x}" y="34" width="8" height="38"/>`).join('')}</g><g fill="#cfc6b6">${[13,35,57,79,101,119].map(x=>`<rect x="${x}" y="34" width="3" height="38"/>`).join('')}</g><rect x="-4" y="72" width="136" height="8" fill="#e2dacb"/></g>
<!-- pagoda -->
<g transform="translate(528 120)"><rect x="34" y="20" width="20" height="112" fill="#7d2a20"/>${[0,1,2,3].map(i=>`<path d="M${4+i*3} ${34+i*26} Q44 ${22+i*26} ${84-i*3} ${34+i*26} L${70-i*3} ${40+i*26} H${18+i*3}Z" fill="#b5352a"/><rect x="${22+i*2}" y="${40+i*26}" width="${44-i*4}" height="14" fill="#d9533f"/>`).join('')}<path d="M44 0 V20" stroke="#5e1f17" stroke-width="3"/></g>
<!-- dome -->
<g transform="translate(300 196)"><rect x="0" y="34" width="58" height="44" fill="#e9e1d3"/><path d="M4 36 Q29 -6 54 36Z" fill="#2fb6a5"/><path d="M29 2 Q46 14 54 36 H29Z" fill="#1d8f82"/><rect x="62" y="8" width="8" height="70" fill="#f2ebdf"/><path d="M60 10 L66 0 L72 10Z" fill="#2fb6a5"/></g>
<!-- river -->
<path d="M0 300 Q160 276 320 300 T640 292 V330 Q480 318 320 336 T0 322Z" fill="url(#riv)"/>
<path d="M60 306 Q110 300 150 306 M380 308 Q430 302 470 308" stroke="#d9fff8" stroke-width="2.5" fill="none" opacity=".8"/>
<path d="M0 330 Q200 344 360 334 T640 330 V380 H0Z" fill="#7c4a2c"/>
<!-- palms -->
<g fill="#2b6b3f">${[[120,252],[262,262],[588,256]].map(([x,y])=>`<rect x="${x}" y="${y}" width="4" height="40" fill="#6b4226"/><path d="M${x+2} ${y} q-18 -4 -26 8 q12 -12 26 -8 q-6 -16 -20 -16 q16 2 20 16 q8 -16 22 -14 q-16 4 -20 14 q18 -2 24 10 q-12 -8 -26 -10Z"/>`).join('')}</g>
</svg>`;

// The river: 11 units and the exam as stops, each ringed with its progress.
function river(cols, w, r){
  const stops = [...U.map(u=>({id:u.id, n:u.n, t:u.short, p:pct(u), g:FAM[u.id]})), {id:'exam', n:'✎', t:'Exam room', p:P.mock||0, g:0}];
  const gap = w/cols, row = 150, rows = Math.ceil(stops.length/cols);
  const at = i => { const y=Math.floor(i/cols), x=i%cols; return [gap*((y%2?cols-1-x:x)+.5), 46+y*row]; };
  let d = '';
  stops.forEach((_,i)=>{ const [x,y]=at(i); if(!i) d=`M${x} ${y}`; else if(i%cols) d+=` L${x} ${y}`; else { const [a,b]=at(i-1), o=(Math.floor(i/cols)%2?1:-1)*gap*.42; d+=` C${a+o} ${b} ${x+o} ${y} ${x} ${y}`; } });
  return `<svg class="river r${cols}" viewBox="0 0 ${w} ${rows*row-10}" role="group" aria-label="Map of the module: choose a stop"><path class="bank" d="${d}"/><path class="flow" d="${d}"/>${stops.map((s,i)=>{ const [x,y]=at(i), c=2*Math.PI*r;
    const l=[]; s.t.split(' ').forEach(t=>{ if(l.length && (l[l.length-1]+' '+t).length<=14) l[l.length-1]+=' '+t; else l.push(t); });
    return `<a href="#${s.id}" class="stop g${s.g}" aria-label="${typeof s.n==='number'?'Unit '+s.n+': ':''}${s.t}, ${s.p}% done"><circle class="disc" cx="${x}" cy="${y}" r="${r}"/><circle class="ringp" cx="${x}" cy="${y}" r="${r}" transform="rotate(-90 ${x} ${y})" stroke-dasharray="${c*s.p/100} ${c}"/><text class="no" x="${x}" y="${y+10}">${s.n}</text>${l.map((t,k)=>`<text class="nm" x="${x}" y="${y+r+24+k*18}">${t}</text>`).join('')}</a>`; }).join('')}</svg>`;
}
function home(){
  const last = U.find(u=>u.id===P.last);
  return `<section class="hero view"><div class="in">
    <div style="padding-bottom:clamp(20px,4vw,48px)">
      <h1>Readings in Global Culture</h1>
      <span class="ar">كل الوحدة، مشروحة خطوة بخطوة</span>
      <p>The whole S3 module, explained like a story: culture, Eurocentrism, the first farmers, Mesopotamia, Egypt, Greece, Rome, China, the Islamic Golden Age and al-Andalus, gender and myths, and the road from the Enlightenment to postmodernity. Read a unit, then prove it with flashcards, quizzes and games.</p>
      <div class="row">${last?`<a class="btn main" href="#${last.id}">Continue Unit ${last.n}: ${last.short}</a><a class="btn ghost" href="#exam">Exam room</a>`:`<a class="btn main" href="#${U[0]?.id}">Start Unit 1</a><a class="btn ghost" href="#exam">Go to the Exam room</a>`}</div>
    </div>
    <div class="arch">${hero}</div></div>
    <div class="rivers"><h2 class="h2">Follow the river</h2><p>Every stop is a unit. The ring around it fills as you practise. <span class="ar">كل محطة هي وحدة</span></p>${river(4,1000,36)}${river(2,360,32)}</div></section>

  <section class="band"><div class="wide">
    <h2 class="h2">How your exam works</h2>
    <p class="lede">Profs Rhouni and El Bouayadi, 2025 papers (final and make-up). You pick ONE question in each part.</p>
    <div class="exam2">
      <div class="p1"><div class="big">4 pts</div><b>Part I: one concise paragraph</b><p>A culture concept: society vs culture, Hofstede's quote, high vs low culture, social norms shown through an ancient culture.</p></div>
      <div class="p2"><div class="big">16 pts</div><b>Part II: one full essay</b><p>A civilization question: agriculture as a turning point, "Greece as the cradle of civilization is Eurocentric", what made China distinctive, the Islamic legacy in Spain and Portugal. Every unit below ends with essay plans for these.</p></div>
    </div>
  </div></section>

  <section class="band" style="padding-top:0"><div class="wide">
    <h2 class="h2">The ${U.length} units</h2>
    <p class="lede">Go in order: Units 1 and 2 are the tools you'll use to judge every civilization after them. The bar on each card fills as you practise.</p>
    <div class="units">${U.map(u=>`<a class="unit g${FAM[u.id]}" href="#${u.id}"><div class="num">${u.n}</div><h3>${u.title}</h3><span class="ar">${u.ar}</span><p>${u.blurb}</p><div class="p"><i style="width:${pct(u)}%"></i></div></a>`).join('')}</div>
  </div></section>

  <section class="band" style="padding-top:0"><div class="wide">
    <h2 class="h2">How to use this site</h2>
    <div class="how">
      <div><b>1. Follow the story</b>Every section tells you what happened and why. It stops to make you guess: choose an answer and the story goes on. The people in the stories are invented, the facts are not.</div>
      <div><b>2. Stop at the boxes</b>When the story reaches a new idea, its definition appears right there in English and Arabic, with the table or the timeline that goes with it. Longer parts are folded: tap the + to open them. Orange = exam tip, green = memory trick, red = sources disagree.</div>
      <div><b>3. Practise</b>Flashcards, a quiz, an ordering game and a matching game close every unit. They fill your progress bar and your rank.</div>
      <div><b>4. Write</b>The Exam room has every past question with a full essay plan, the source conflicts solved, and a mock exam.</div>
    </div>
    <p class="hint" style="margin-top:16px">Every section ends with an explanation in Darija (شرح بالدارجة); tap it to fold it. Write your exam in English. Your progress is saved in this browser only. Flashcard keys: ← → to move, F to flip, K for "I know it".</p>
    <div class="row" style="margin-top:12px"><button class="btn plain" id="reset">Reset my progress</button></div>
  </div></section>`;
}

const chOpen = c => `<div class="chap"><div class="wrap"><h2>${c.title}</h2><p>${c.idea}</p><p class="ar">${c.ar}</p></div></div>`;
const darija = t => t ? `<details class="dar" open><summary>شرح بالدارجة</summary><p dir="rtl" lang="ar">${t}</p></details>` : '';
// Lessons: a story with its definitions, tables and examples set in at the paragraph that needs them (places.js).
const STORY = window.STORIES || {}, PLACES = window.PLACES || {};
const opener = u => u.id==='culture' || u.id==='lenses';
const dominoes = u => { const d = u.sections[3].blocks.find(b=>b.t==='steps').items; return `<div class="dom"><div class="dom-row" aria-hidden="true">${d.map(x=>`<span><i>${x[0]}</i></span>`).join('')}</div><button class="btn lap" data-dom>Push the first domino</button><ol class="dom-out" aria-live="polite" hidden>${d.map(x=>`<li><b>${x[0]}</b>: ${x[1]}</li>`).join('')}</ol></div>`; };
const fold = (t, h) => `<details class="alld"><summary><b>${t}</b></summary><div>${h}</div></details>`;
function tale(u, k){
  const s = STORY[u.id]?.[k]; if (!s) return '';
  const B = u.sections[k].blocks, P0 = PLACES[u.id]?.[k] || [];
  const at = p => P0.filter(x=>x[1]===p).map(([ids,,f])=>{ const bs = ids.map(i=>B[i]); if (!f && bs.length===1 && bs[0].t==='p') return `<div class="crs"><span class="lab">In your course</span>${blk(bs[0])}</div>`; return f ? fold(f, (bs[0].t==='h3'?bs.slice(1):bs).map(blk).join('')) : bs.map(blk).join(''); }).join('');
  const list = t => t ? t.trim().split(/\n\s*\n/) : [], a = list(s.s), z = list(s.t);
  const run = (ps, n) => ps.map((p,i)=>`<div class="tale"><p>${p.replace(/\n/g,'<br>')}</p></div>${at(n+i)}`).join('');
  if (s.domino) return run(a,0) + dominoes(u) + run(z,a.length);
  if (!s.ask) return run(a,0);
  const id = u.id+'-'+k, seen = P.g?.[id], opts = shuf(s.ask[1].map((o,i)=>({o,ok:!i})));
  return `${run(a,0)}<div class="guess" data-g="${id}"><p class="gq">${s.ask[0]}</p><div class="gopts">${opts.map(x=>`<button data-ok="${x.ok?1:0}"${seen?' disabled':''}${seen&&x.ok?' class="ok"':''}>${x.o}</button>`).join('')}</div><button class="linkbtn" data-skip${seen?' hidden':''}>Just tell me</button></div>
  <div class="rest" tabindex="-1"${seen?'':' hidden'}><div class="tale"><p class="gwhy"><span></span>${s.ask[2]}</p></div>${at(a.length-.5)}${run(z,a.length)}</div>`;
}
const keep = (u, k) => { const s = STORY[u.id]?.[k]; return s?.keep ? `<div class="keep"><h3>Keep this in your head</h3><ul>${s.keep.map(x=>`<li>${x}</li>`).join('')}</ul></div>` : ''; };
function lesson(u, s, k){
  if (!STORY[u.id]?.[k]) return s.blocks.map(blk).join('');
  if (opener(u)) return tale(u,k) + s.blocks.map(blk).join('') + keep(u,k);
  return tale(u,k) + s.blocks.map((b,i)=>b.t==='essay' ? (s.blocks[i-1]?.t==='h3'?blk(s.blocks[i-1]):'')+blk(b) : '').join('') + keep(u,k);
}
const examCard = c => `<div class="asks"><h3>The exam asks</h3><p class="aq">${c.exam[0]}</p><details><summary>Show the model answer</summary><p>${c.exam[1]}</p></details></div>`;
const trapCard = c => `<div class="trap"><h3>Trap</h3><p>${c.trap}</p></div>`;
function unitView(u){
  const chs = CH[u.id]||[], chOf = k => chs.findLast(c=>c.from<=k), ends = k => k===u.sections.length-1 || chs.some(c=>c.from===k+1);
  const i = U.indexOf(u), prev = U[i-1], next = U[i+1];
  return `<section class="uhead band view"><div class="wrap">
    <div class="k"><span class="bignum">${u.n}</span><div><h1>${u.title}</h1><span class="ar">${u.ar}</span></div></div>
    <p class="hook">${u.hook}</p>
    <div class="chips">${(u.exam||[]).map(e=>`<span class="chip hot">${e}</span>`).join('')}<span class="chip">${u.sections.length} sections</span><span class="chip">${u.quiz?.length||0} quiz questions</span></div>
    ${u.src?`<details class="srcs"><summary>Built from ${u.src.filter(x=>x[1]!=='extra').length} of your course files${u.src.some(x=>x[1]==='extra')?' + extra reading':''}</summary><ul>${u.src.map(x=>`<li class="${x[1]}"><b>${({slides:'Slide photos',pdf:'Lecture PDF',notes:'Class notes',drive:'Prof\u2019s Drive',extra:'Extra'})[x[1]]}</b> ${x[0]}</li>`).join('')}</ul></details>`:''}
  </div></section>
  ${opener(u)?'':`<div class="openall"><button class="linkbtn" data-all>Open all the folded parts</button></div>`}
  <nav class="toc" aria-label="Sections">${u.sections.map((s,k)=>`<a href="#${u.id}-${k+1}">${k+1}. ${s.title}</a>`).join('')}<a class="go" href="#${u.id}-practice">Practice</a></nav>
  ${u.sections.map((s,k)=>{ const c=chOf(k); return `${c&&c.from===k?chOpen(c):''}<section class="sec" id="${u.id}-${k+1}"><div class="wrap"><h2><span><span class="sn">${k+1}.</span> ${s.title}</span>${s.ar?`<span class="ar">${s.ar}</span>`:''}</h2>${lesson(u,s,k)}${c?darija(c.lines[k-c.from]):''}${c&&ends(k)?`<div class="duo">${examCard(c)}${trapCard(c)}</div>`:''}</div></section>`; }).join('')}
  <section class="band practice" id="${u.id}-practice"><div class="wrap">
    <h2 class="h2">Practice zone</h2><p class="lede" style="margin-bottom:0">Prove you know Unit ${u.n}. Every round earns XP.</p>
    <div class="tabs" role="tablist">
      ${u.cards?`<button role="tab" data-tab="cards" aria-selected="true">Flashcards</button>`:''}
      ${u.quiz?`<button role="tab" data-tab="quiz" aria-selected="false">Quiz</button>`:''}
      ${u.order?`<button role="tab" data-tab="order" aria-selected="false">Put in order</button>`:''}
      ${u.match?`<button role="tab" data-tab="match" aria-selected="false">Match it</button>`:''}
    </div>
    <div class="pane" id="pane"></div>
  </div></section>
  <div class="next">${prev?`<a href="#${prev.id}"><small>← Previous unit</small><b>${prev.n}. ${prev.title}</b></a>`:'<span></span>'}${next?`<a href="#${next.id}" style="text-align:right"><small>Next unit →</small><b>${next.n}. ${next.title}</b></a>`:`<a href="#exam" style="text-align:right"><small>Finished all units →</small><b>Exam room</b></a>`}</div>`;
}

/* ---------- practice widgets ---------- */
const shuf = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
function cards(u, el){
  const p = up(u.id); let order = u.cards.map((_,i)=>i), k = 0;
  const draw = () => {
    const c = u.cards[order[k]], known = p.known.includes(order[k]);
    el.innerHTML = `<div class="fc-stage"><div class="fc" id="fc" tabindex="0" role="button" aria-label="Flip card"><div class="f">${c[0]}${TERM[key(c[0])]?`<span class="ar">${TERM[key(c[0])]}</span>`:''}<small>tap to flip</small></div><div class="b">${c[1]}</div></div></div>
    <div class="fc-count">Card ${k+1} of ${order.length} · ${p.known.length} known${known?' · you know this one':''}</div>
    <div class="fc-ctl"><button class="btn plain" data-a="prev" aria-label="Previous card">←</button><button class="btn plain" data-a="again">Again</button><button class="btn lap" data-a="know">I know it</button><button class="btn plain" data-a="next" aria-label="Next card">→</button></div><div class="fc-ctl2"><button class="linkbtn" data-a="shuf">Shuffle the deck</button></div>`;
    const fc = el.querySelector('#fc'); const flip = () => fc.classList.toggle('flip');
    fc.onclick = flip; fc.onkeydown = e => { if(e.key===' '||e.key==='Enter'){e.preventDefault();flip();} };
    const act = a => {
      if(a==='know'){ if(!p.known.includes(order[k])){p.known.push(order[k]); save();} k=(k+1)%order.length; }
      if(a==='again'){ p.known=p.known.filter(x=>x!==order[k]); save(); k=(k+1)%order.length; }
      if(a==='next') k=(k+1)%order.length;
      if(a==='prev') k=(k-1+order.length)%order.length;
      if(a==='shuf'){ order=shuf(order); k=0; }
      draw();
    };
    el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>act(b.dataset.a));
    deckKeys = e => {
      if (e.key==='ArrowRight') act('next'); else if (e.key==='ArrowLeft') act('prev');
      else if (e.key==='k'||e.key==='K') act('know'); else if (e.key==='f'||e.key==='F') flip(); else return;
      e.preventDefault();
    };
  };
  draw();
}
let deckKeys = null;
addEventListener('keydown', e => {
  if (!deckKeys || !document.querySelector('#pane .fc') || e.ctrlKey || e.metaKey || e.altKey) return;
  if (/input|textarea|select/i.test(document.activeElement?.tagName||'')) return;
  deckKeys(e);
});
function quiz(qs, el, done){
  const list = shuf(qs); let k=0, score=0; const wrong = [];
  const draw = () => {
    if (k >= list.length) {
      const pc = Math.round(score/list.length*100);
      let by = '';
      if (list.some(q=>q.u) && wrong.length) {
        const m = {}; wrong.forEach(w=>{ if(w.q.u) m[w.q.u.id]=(m[w.q.u.id]||0)+1; });
        const weak = Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([id,n])=>{ const x=U.find(y=>y.id===id); return `<a class="btn plain" href="#${id}">Unit ${x.n}: ${x.short} (${n} wrong)</a>`; }).join('');
        by = `<p class="hint" style="margin-top:18px"><b>Study these units next:</b></p><div class="row" style="justify-content:center">${weak}</div>`;
      }
      el.innerHTML = `<div class="result"><div class="score">${score}/${list.length}</div><p><b>${pc>=90?'Pharaoh-level. Ready.':pc>=70?'Strong. Review the mistakes below.':pc>=50?'Getting there. Read the unit again, then retry.':'Read the unit once more, then try again.'}</b></p><button class="btn lap" data-again>Try again</button>${by}</div>
      ${wrong.length?`<div class="review"><h3>Review your ${wrong.length} mistake${wrong.length>1?'s':''}</h3>${wrong.map(w=>`<div><p class="rq">${w.q.u?`<span class="tagu">Unit ${w.q.u.n}</span> `:''}${w.q.q}</p><p><span class="bad">You chose: ${w.picked}</span><br><span class="good">Answer: ${w.q.o[w.q.a]}</span></p>${w.q.why?`<p class="hint">${w.q.why}</p>`:''}</div>`).join('')}</div>`:''}`;
      el.querySelector('[data-again]').onclick = () => quiz(qs, el, done);
      done && done(score, list.length); return;
    }
    const q = list[k], opts = shuf(q.o.map((o,i)=>({o,ok:i===q.a})));
    el.innerHTML = `<div class="qz"><div class="bar2"><i style="width:${k/list.length*100}%"></i></div><div class="qn">Question ${k+1} of ${list.length} · score ${score}${q.u?` · Unit ${q.u.n}: ${q.u.short}`:''}</div><p class="qt">${q.q}</p><div class="opts">${opts.map((o,i)=>`<button data-i="${i}">${o.o}</button>`).join('')}</div><div id="why"></div></div>`;
    el.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{
      const o = opts[+b.dataset.i];
      el.querySelectorAll('.opts button').forEach((x,i)=>{ x.disabled=true; if(opts[i].ok) x.classList.add('ok'); });
      if (o.ok) score++; else { b.classList.add('no'); wrong.push({q, picked:o.o}); }
      el.querySelector('#why').innerHTML = `<div class="why"><b>${o.ok?'Correct.':'Not quite.'}</b> ${q.why||''}</div><div class="row" style="margin-top:12px"><button class="btn lap" id="nx">${k+1<list.length?'Next question':'See my score'}</button></div>`;
      el.querySelector('#nx').onclick = () => { k++; draw(); };
      el.querySelector('#nx').focus();
    });
  };
  draw();
}
function order(u, el){
  const g = u.order; let next = 0, miss = 0; const pool = shuf(g.items.map((t,i)=>({t,i})));
  const draw = () => {
    el.innerHTML = `<p class="hint"><b>${g.title}</b> Tap the items in the right order, first to last.</p><div class="og-target">${g.items.slice(0,next).map(t=>`<div>${t}</div>`).join('')}</div>
    ${next<g.items.length?`<div class="og-pool">${pool.filter(p=>p.i>=next).map(p=>`<button data-i="${p.i}">${p.t}</button>`).join('')}</div>`:`<div class="result"><div class="score">${miss===0?'Perfect':miss+' slip'+(miss>1?'s':'')}</div><p><b>Sequence complete.</b></p><button class="btn lap" data-again>Play again</button></div>`}`;
    el.querySelectorAll('.og-pool button').forEach(b=>b.onclick=()=>{
      if(+b.dataset.i===next){ next++; if(next===g.items.length){ const p=up(u.id); if(!p.order){p.order=true;save();toast('+40 XP: order game done');} } draw(); }
      else { miss++; b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); }
    });
    el.querySelector('[data-again]')?.addEventListener('click',()=>order(u,el));
  };
  draw();
}
function match(u, el){
  const pairs = u.match.pairs; let sel=null, done=0, miss=0;
  const L = shuf(pairs.map((p,i)=>({t:p[0],i}))), R = shuf(pairs.map((p,i)=>({t:p[1],i})));
  el.innerHTML = `<p class="hint"><b>${u.match.title}</b> Tap a term, then its partner.</p><div class="mg"><div class="col">${L.map(x=>`<button data-s="L" data-i="${x.i}">${x.t}</button>`).join('')}</div><div class="col">${R.map(x=>`<button data-s="R" data-i="${x.i}">${x.t}</button>`).join('')}</div></div><div id="mres"></div>`;
  el.querySelectorAll('.mg button').forEach(b=>b.onclick=()=>{
    if(b.dataset.s==='L'){ el.querySelectorAll('[data-s=L]').forEach(x=>x.classList.remove('sel')); b.classList.add('sel'); sel=b; return; }
    if(!sel) { toast('Pick a term on the left first'); return; }
    if(sel.dataset.i===b.dataset.i){ [sel,b].forEach(x=>{x.classList.remove('sel');x.classList.add('done');x.disabled=true;}); sel=null; done++;
      if(done===pairs.length){ el.querySelector('#mres').innerHTML=`<div class="result"><div class="score">${miss===0?'Perfect':miss+' miss'+(miss>1?'es':'')}</div><button class="btn lap" id="ma">Play again</button></div>`; el.querySelector('#ma').onclick=()=>match(u,el); const p=up(u.id); if(!p.match){p.match=true;save();toast('+40 XP: match game done');} }
    } else { miss++; b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); }
  });
}
function bindPractice(u){
  const pane = $('#pane'); if(!pane) return;
  const run = tab => {
    document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-selected', b.dataset.tab===tab));
    pane.classList.remove('rise'); void pane.offsetWidth; pane.classList.add('rise');
    if(tab==='cards') cards(u,pane);
    if(tab==='quiz') quiz(u.quiz,pane,s=>{ const p=up(u.id); if(s>p.quiz){ const g=(s-p.quiz)*10; p.quiz=s; save(); toast('+'+g+' XP: new best score'); } });
    if(tab==='order') order(u,pane);
    if(tab==='match') match(u,pane);
  };
  document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>run(b.dataset.tab));
  run(document.querySelector('.tabs button')?.dataset.tab);
}

// Exam room: a hub that looks like the paper, then one tool at a time (#exam-1..9 are the written sections).
const allCh = U.flatMap(u=>(CH[u.id]||[]).map(c=>({u,c})));
const ESS = [...U.flatMap(u=>u.sections), ...(EX.sections||[])].flatMap(s=>s.blocks).filter(b=>b.t==='essay');
const isP1 = b => /Part I\b/.test(b.meta||''), isPast = b => /2025/.test(b.meta||'');
const byUnit = f => U.filter(u=>CH[u.id]).map(u=>`<div class="g${FAM[u.id]}"><h3 class="bu"><a href="#${u.id}">${u.n}. ${u.title}</a></h3>${CH[u.id].map(f).join('')}</div>`).join('');
const TOOLS = {
  bank: {title:'Question bank', ar:'بنك الأسئلة', d:`${ESS.length} full questions with a plan or a model answer`, html:()=>{
    const grp = (t,l) => l.length ? `<h3>${t}</h3>${l.map(essay).join('')}` : '';
    return `<p>Choose a question, write your own plan on paper first, then open the parts and compare.</p>${[['Part I · paragraph, 4 points',isP1],['Part II · essay, 16 points',b=>!isP1(b)]].map(([t,f])=>`<h2 class="pt">${t}</h2>${grp('From the 2025 papers',ESS.filter(b=>f(b)&&isPast(b)))}${grp('Likely and practice questions',ESS.filter(b=>f(b)&&!isPast(b)))}`).join('')}`; }},
  answers: {title:'Short model answers', ar:'أجوبة نموذجية', d:`${allCh.length} questions, one per chapter`, html:()=>`<p>Say your answer out loud, then open it.</p>${byUnit(examCard)}`},
  traps: {title:'Every trap', ar:'الأخطاء الشائعة', d:`${allCh.length} mistakes to avoid. Read them the night before`, html:()=>byUnit(trapCard)},
};
const SEC_D = ['What each part wants, and how to use your time','All the questions from the final and the make-up','What could come next, with a quick plan for each','Openings, links and concepts to reuse','Where your files contradict each other, solved','Every date of the module on one line','Where each part of this site comes from','The links your professors gave','What is missing from your files'];
const toolOf = id => TOOLS[id] || (s => s && {title:s.title, ar:s.ar, html:()=>s.blocks.map(blk).join('')})((EX.sections||[])[id-1]);
const tile = id => { const t = toolOf(id); return t ? `<a class="tile" href="#exam-${id}"><b>${t.title}</b><span class="ar">${t.ar||''}</span><span>${t.d||SEC_D[id-1]||''}</span></a>` : ''; };
const STAGES = [['Know the paper','اعرف الامتحان',[1,2,3]],['Practise writing','تدرّب على الكتابة',['bank','answers',4]],['Last revision','المراجعة الأخيرة',['traps',6,5]]];
function examView(id){
  const t = id && toolOf(id);
  if (t) return `<section class="exbar view"><div class="wrap"><a class="back" href="#exam">← Exam room</a><h1>${t.title}</h1><span class="ar">${t.ar||''}</span></div></section>
  <section class="sec view" id="exam-${id}"><div class="wrap">${t.html()}</div></section>
  <div class="next"><a href="#exam"><small>← Back</small><b>Exam room</b></a><a href="#mock" style="text-align:right"><small>Test yourself →</small><b>Mock exam</b></a></div>`;
  return `<section class="exhero view"><div class="exin"><div>
    <h1>Exam room</h1><span class="ar">غرفة الامتحان</span><p>${EX.hook||''}</p>
    <div class="row"><a class="btn main" href="#mock">Start a mock exam</a><a class="btn ghost" href="#exam-bank">Open the question bank</a></div></div>
    <div class="paper" role="img" aria-label="The exam paper: Part I is 4 points, Part II is 16 points">
      <div class="ph"><b>Readings in Global Culture</b><span>20 points</span></div>
      <div class="scale"><i>4</i><i>16</i></div>
      <div class="pq"><b>Part I. A paragraph</b><span>One culture concept. Choose 1 question of 2.</span></div>
      <div class="pq"><b>Part II. An essay</b><span>The civilizations. Choose 1 topic of 2.</span></div>
    </div></div></section>
  <section class="band"><div class="wide">${STAGES.map(([h,ar,ids])=>`<h2 class="h2 st">${h} <span class="ar">${ar}</span></h2><div class="tiles">${ids.map(tile).join('')}</div>`).join('')}
    <h2 class="h2 st">About your files <span class="ar">مصادرك</span></h2><ul class="plainl">${[7,8,9].map(i=>toolOf(i)?`<li><a href="#exam-${i}">${toolOf(i).title}</a> <span>${SEC_D[i-1]}</span></li>`:'').join('')}</ul></div></section>`;
}
const POOL = U.flatMap(x=>(x.quiz||[]).map(q=>Object.assign({u:x}, q)));
function mockView(){
  const best = P.mock ? `Your best so far: <b>${P.mock}%</b>.` : 'No attempt yet.';
  return `<section class="uhead band view"><div class="wrap"><div class="k"><span class="bignum">?</span><div><h1>Mock exam</h1><span class="ar">امتحان تجريبي</span></div></div>
  <p class="hook">Questions drawn at random from all ${U.length} units (${POOL.length} in the bank), a new mix every time. At the end you get your mistakes explained and the units to revise. Aim for 80% before the real thing. ${best}</p></div></section>
  <section class="band"><div class="wrap"><div class="pane" id="mock"><p class="hint">How many questions?</p><div class="row">${[10,25,50].map(n=>`<button class="btn lap" data-n="${n}">${n} questions</button>`).join('')}<button class="btn plain" data-n="0">All ${POOL.length}</button></div></div></div></section>`;
}
const strip = h => h.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const esc = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let IDX = null;
function lessonIndex(){
  if (IDX) return IDX;
  IDX = [];
  U.forEach(u=>u.sections.forEach((s,k)=>IDX.push({u, k, title:s.title, text:strip([STORY[u.id]?.[k]?.s, STORY[u.id]?.[k]?.t].join(' ')+' '+((CH[u.id]||[]).flatMap(c=>c.lines)[k]||'')+' '+s.blocks.map(b=>[b.h,b.term,b.q,b.a,b.a&&b.a[1],b.b&&b.b[1],(b.items||[]).flat().join(' '),(b.rows||[]).flat().join(' '),(b.parts||[]).flat().join(' ')].filter(x=>typeof x==='string').join(' ')).join(' '))})));
  (EX.sections||[]).forEach((s,k)=>IDX.push({u:null, k, title:s.title, text:strip(s.blocks.map(b=>[b.h,(b.items||[]).flat().join(' '),(b.rows||[]).flat().join(' '),(b.parts||[]).flat().join(' ')].filter(x=>typeof x==='string').join(' ')).join(' '))}));
  return IDX;
}
function glossView(){
  const all = [];
  U.forEach(u=>u.sections.forEach((s,k)=>s.blocks.forEach(b=>{ if(b.t==='def') all.push({term:b.term, ar:b.ar||'', h:b.h+(b.arh?`<span class="arh" dir="rtl" lang="ar">${b.arh}</span>`:''), u, k}); })));
  (EX.glossary||[]).forEach(g=>all.push({term:g[0], ar:g[1], h:g[2], u:null}));
  all.sort((a,b)=>strip(a.term).localeCompare(strip(b.term)));
  window.__gl = all;
  return `<section class="uhead band view"><div class="wrap"><div class="k"><span class="bignum">A</span><div><h1>Glossary &amp; search</h1><span class="ar">المسرد والبحث</span></div></div>
  <p class="hook">Every definition from every unit, ${all.length} terms with Arabic, plus a search through all the lessons. Type a name, a date or a concept.</p></div></section>
  <section class="band"><div class="wide"><label for="q" class="hint" style="display:block;margin-bottom:6px">Search terms and lessons</label><input id="q" class="search" type="search" placeholder="e.g. hegemony, 1492, Ma'at, Lyotard, الاستشراق" autocomplete="off"><div id="hits"></div><div class="gl" id="gl"></div></div></section>`;
}
function paintGloss(f){
  const t = (f||'').trim().toLowerCase();
  const list = window.__gl.filter(g=>!t || (g.term+' '+g.ar+' '+g.h).toLowerCase().includes(t));
  let hits = '';
  if (t.length >= 3) {
    const found = lessonIndex().filter(x=>(x.title+' '+x.text).toLowerCase().includes(t)).slice(0,14);
    hits = `<h3 class="hits-h">In the lessons (${found.length}${found.length===14?'+':''})</h3>` + (found.length ? `<div class="hits">${found.map(x=>{ const i=x.text.toLowerCase().indexOf(t), a=Math.max(0,i-70); const snip = i<0 ? x.text.slice(0,140) : (a?'…':'')+esc(x.text.slice(a,i))+'<mark>'+esc(x.text.slice(i,i+t.length))+'</mark>'+esc(x.text.slice(i+t.length,i+t.length+90))+'…'; return `<a href="#${x.u?x.u.id+'-'+(x.k+1):'exam-'+(x.k+1)}"><b>${x.u?'Unit '+x.u.n+' · ':'Exam room · '}${esc(x.title)}</b><span>${snip}</span></a>`; }).join('')}</div>` : '<p class="hint">Nothing in the lessons.</p>') + `<h3 class="hits-h">Glossary (${list.length})</h3>`;
  }
  $('#hits').innerHTML = hits;
  $('#gl').innerHTML = list.map(g=>`<div><b>${g.term}</b>${g.ar?`<span class="ar">${g.ar}</span>`:''}<p>${g.h}</p>${g.u?`<a href="#${g.u.id}-${g.k+1}">Unit ${g.u.n}: ${g.u.short||g.u.title}</a>`:''}</div>`).join('') || '<p>No glossary term matches that search.</p>';
}

/* ---------- router ---------- */
function route(){
  const h = (location.hash||'#home').slice(1);
  let html, after = null, target = null;
  const u = U.find(x => h===x.id || h.startsWith(x.id+'-'));
  if (u) {
    if (main.dataset.u !== u.id) { html = unitView(u); after = () => bindPractice(u); }
    if (h!==u.id) target = h; else if (html === undefined) window.scrollTo(0,0);
    main.dataset.u = u.id;
    if (P.last !== u.id) { P.last = u.id; try { localStorage.setItem(KEY, JSON.stringify(P)); } catch(e) {} }
  }
  else if (h.startsWith('exam')) { html = examView(h.slice(5)); main.dataset.u='exam'; }
  else if (h==='mock') { html = mockView(); main.dataset.u='mock'; after = () => startMock(); }
  else if (h==='glossary') { html = glossView(); main.dataset.u='glossary'; after = () => { paintGloss(''); $('#q').addEventListener('input', e=>paintGloss(e.target.value)); }; }
  else { html = home(); main.dataset.u='home'; }
  main.className = u ? 'g'+FAM[u.id] : '';
  if (html !== undefined) { main.innerHTML = html + `<div class="foot">Built from the course slides, lectures, readings, coursepack and class notes. Arabic is a study aid only: write the exam in English.</div>`; if(!target) window.scrollTo(0,0); }
  after && after();
  if (target) goTo(target, html?60:0);
  paintNav();
}
function goTo(id, delay){
  const t = document.getElementById(id);
  if (t) setTimeout(()=>t.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}), delay||0);
}
function startMock(){
  const el = $('#mock'); if (!el) return;
  el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{
    const n = +b.dataset.n || POOL.length;
    quiz(shuf(POOL).slice(0,n), el, (s,len)=>{ const pc=Math.round(s/len*100); if(len>=10 && pc>(P.mock||0)){ P.mock=pc; save(); toast('New best mock score: '+pc+'%'); } });
  });
}
document.addEventListener('click', e => {
  const g = e.target.closest('.guess button');
  if (g) {
    const box = g.closest('.guess'), rest = box.nextElementSibling, skip = 'skip' in g.dataset;
    box.querySelectorAll('.gopts button').forEach(b=>{ b.disabled = true; if (b.dataset.ok==='1') b.classList.add('ok'); });
    if (!skip && g.dataset.ok!=='1') g.classList.add('no');
    box.querySelector('[data-skip]').hidden = true;
    rest.querySelector('.gwhy span').textContent = skip ? '' : g.dataset.ok==='1' ? 'Yes! ' : 'Not this time. ';
    rest.hidden = false; rest.focus({preventScroll:true});
    (P.g ||= {})[box.dataset.g] = 1; save(); return;
  }
  const dm = e.target.closest('[data-dom]');
  if (dm) {
    const box = dm.closest('.dom'), out = box.querySelector('.dom-out'), sl = [...box.querySelectorAll('.dom-row span')], li = [...out.children];
    dm.disabled = true; out.hidden = false; sl.forEach(x=>x.classList.remove('down')); li.forEach(x=>x.hidden=true);
    sl.forEach((x,i)=>setTimeout(()=>{ x.classList.add('down'); li[i].hidden = false; if (i===sl.length-1) { dm.disabled = false; dm.textContent = 'Play it again'; } }, i*650)); return;
  }
  const al = e.target.closest('[data-all]');
  if (al) { const d = [...document.querySelectorAll('.alld')], open = d.some(x=>!x.open); d.forEach(x=>x.open=open); al.textContent = open ? 'Fold them again' : 'Open all the folded parts'; return; }
  const r = e.target.closest('[data-reveal]');
  if (r) { const t = r.closest('.think'); t.classList.toggle('open'); r.textContent = t.classList.contains('open') ? 'Hide the answer' : 'Show the answer'; return; }
  const a = e.target.closest('a[href^="#"]');
  if (a && a.getAttribute('href') === (location.hash||'#home')) { e.preventDefault(); const id = a.getAttribute('href').slice(1); if (document.getElementById(id)) goTo(id); else window.scrollTo({top:0, behavior:'smooth'}); return; }
  if (e.target.closest('#reset')) {
    const b = e.target.closest('#reset');
    if (b.dataset.sure) { P = {xp:0, u:{}}; try { localStorage.removeItem(KEY); } catch(err) {} paintRank(); paintNav(); route(); toast('Progress reset'); }
    else { b.dataset.sure = '1'; b.textContent = 'Tap again to erase all progress'; setTimeout(()=>{ if(b.isConnected){ delete b.dataset.sure; b.textContent = 'Reset my progress'; } }, 4000); }
  }
});
const setTop = () => document.documentElement.style.setProperty('--toph', $('.top').offsetHeight + 'px');
addEventListener('resize', setTop); setTop();
addEventListener('hashchange', route);
route(); paintRank();
}
