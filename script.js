/* ===== CONTENT: edit here. The search demo indexes this same data. ===== */
const A = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const D = {
  work: [
    { when: 'Dec 2025 – now', role: 'Software Engineer I, AI Developer', org: 'Coding Mountain', pts: [
      '<strong>basecamp-chatbot:</strong> production RAG chatbot over company policy documents in Google Drive, served to a web app, Slack and a voice endpoint (STT, RAG, TTS). An LLM router sorts each message into 7 intents so greetings and live-data questions never trigger retrieval.',
      'Raised answer accuracy from <strong>70–80% to 95%+</strong> by replacing dense-only search with <strong>hybrid retrieval</strong> (dense + BM25 fused with weighted Reciprocal Rank Fusion), tuned by a benchmark sweep to an <strong>MRR of 0.912</strong>.',
      'Cut query response time from <strong>5–8 s to 2–5 s</strong> by removing LangChain and moving embeddings to FastEmbed (ONNX, no PyTorch).',
      'Built a retrieval benchmark and an end-to-end RAG harness scored by an LLM judge (faithfulness, relevance, correctness), gated in CI at an 80% pass rate.',
      '<strong>voyanti-risk-engine:</strong> geospatial risk microservice aggregating <strong>4 live threat sources</strong> into PostgreSQL + PostGIS behind <strong>20+ REST endpoints</strong>. Consumes SQS, publishes SNS alerts, streams logs to Kinesis Firehose, with circuit breakers, rate limiting and caching.',
      'Added Claude (Haiku) risk summaries and shipped through GitHub Actions across dev, UAT and prod with SonarQube.'] },
    { when: 'Sep – Nov 2025', role: 'AI Trainee', org: 'Coding Mountain', pts: [
      'Built an AI CV screening tool that uses LLMs and RAG to rank resumes against job descriptions, with Python, Docker and ChromaDB.'] },
    { when: 'Jul – Aug 2025', role: 'AI Intern', org: 'Coding Mountain', pts: [
      'Built a RAG pipeline for semantic search over Nepali legal documents: scraped and cleaned Nepal Kanun Patrika into SQLite, then embedded it. Live demo: ' + A('https://huggingface.co/spaces/rbbist/RAG_System_For_Nepali_Law_V2', 'RAG System for Nepali Law V2')] },
    { when: 'Jun – Aug 2023', role: 'Research Intern', org: 'SRM University-AP', pts: [
      'Built a BERT disaster-tweet classifier (TensorFlow, Hugging Face) and published it in a peer-reviewed IEEE conference paper: ' + A('https://ieeexplore.ieee.org/abstract/document/10724689', 'view paper')] }
  ],
  projects: [
    { path: 'voyanti-risk-engine', desc: 'Production microservice for voyanti.ai that aggregates USGS, GDACS, OpenWeather and an internal travel-risk module. Async PostgreSQL + PostGIS, AWS SQS/SNS/Kinesis, and Claude-written risk summaries over 20+ REST endpoints.', tags: ['FastAPI', 'PostGIS', 'AWS SQS/SNS', 'Anthropic Claude', 'Docker', 'Alembic'] },
    { path: 'basecamp-chatbot', desc: 'RAG chatbot over Google Drive documents. DOCX ingestion keeps section structure, retrieval fuses sparse and dense search with RRF, answers come from a Groq-hosted LLM, and a custom Jinja2 viewer shows app and LLM logs.', tags: ['FastAPI', 'ChromaDB', 'Hybrid Retrieval', 'FastEmbed', 'Groq', 'Pytest'] },
    { path: 'web-research-agent', desc: 'Multi-user research assistant. A planner proposes queries, a tool-using agent reads the web, a synthesizer writes a cited report. Bring-your-own-key for Groq, OpenAI, Gemini and Anthropic with Fernet-encrypted keys, async jobs with live progress, argon2id + JWT auth.', tags: ['FastAPI', 'AI Agents', 'Tool Calling', 'PostgreSQL', 'httpx', 'JWT', 'Alembic'] },
    { path: 'async-coin', desc: 'Crypto tracker. An async FastAPI backend syncs the top 1,000 coins from CoinGecko into PostgreSQL as append-only snapshots, with JWT auth, email verification, rate limits and price alerts. Neon database, vanilla JS frontend on GitHub Pages.', tags: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'JWT', 'GitHub Actions'], url: 'https://rohitbista.github.io/AsyncCoin/#/login' },
    { path: 'nepali-law-rag', desc: 'Semantic search and Q&A over Nepal Kanun Patrika, scraped into a vector database. Live on Hugging Face Spaces.', tags: ['LangChain', 'ChromaDB', 'SQLite', 'Hugging Face'], url: 'https://huggingface.co/spaces/rbbist/RAG_System_For_Nepali_Law_V2' },
    { path: 'cv-screening-tool', desc: 'Web tool that uses LLMs and RAG to analyze and rank resumes against job descriptions.', tags: ['LLM', 'RAG', 'ChromaDB', 'Docker'] },
    { path: 'produce-weight-estimator', desc: 'Estimates the weight of fruits and vegetables from a photo: depth estimation, segmentation and classification, then volume-density mapping.', tags: ['MiDaS', 'Mask R-CNN', 'CNN', 'OpenCV'] },
    { path: 'iot-intrusion-detection', desc: 'Deep learning intrusion detection for IoT networks using SMOTE balancing, mRMR feature selection and a hybrid convolutional, recurrent and attention model.', tags: ['CNN', 'RNN', 'Attention', 'SMOTE'] },
    { path: 'disaster-tweets', desc: 'BERT classifier for disaster-related tweets (TensorFlow, Hugging Face), published in an IEEE conference paper.', tags: ['BERT', 'TensorFlow', 'Hugging Face', 'NLP'], url: 'https://ieeexplore.ieee.org/abstract/document/10724689' }
  ],
  skills: {
    'AI & LLM systems': ['LLMs', 'RAG', 'AI Agents', 'Prompt Engineering', 'RAG Evaluation'],
    'Retrieval': ['Embeddings', 'Vector Databases', 'Hybrid Retrieval', 'FastEmbed', 'FAISS', 'ChromaDB', 'Pinecone'],
    'ML & NLP': ['PyTorch', 'TensorFlow', 'scikit-learn', 'Hugging Face', 'LangChain', 'BERT', 'CNN', 'RNN'],
    'Backend & data': ['FastAPI', 'REST APIs', 'PostgreSQL', 'PostGIS', 'SQLAlchemy', 'Alembic', 'Pytest', 'JWT'],
    'Cloud & delivery': ['AWS SQS/SNS', 'Kinesis Firehose', 'Docker', 'GitHub Actions', 'SonarQube'],
    'Languages & tools': ['Python', 'Java', 'C / C++', 'uv', 'Groq', 'Anthropic Claude']
  },
  edu: [
    ['2021 – 2025', 'B.Tech, Computer Science Engineering', 'SRM University-AP, Andhra Pradesh · CGPA 8.14 / 10'],
    ['2021', 'GCE A Level', "Little Angels' College · 80%"],
    ['2018', 'SEE', "Little Angels' School · 88%"]
  ],
  ach: [
    'Solved <strong>500+</strong> LeetCode and <strong>200+</strong> GeeksforGeeks problems.',
    'Completed the <strong>Prompt Engineering Fundamentals</strong> certification.',
    'Published NLP disaster-tweet research at an ' + A('https://ieeexplore.ieee.org/abstract/document/10724689', 'IEEE conference') + '.',
    'Deployed ' + A('https://rohitbista.github.io/AsyncCoin/#/login', 'AsyncCoin') + ': FastAPI backend, Neon database, GitHub Pages frontend.'
  ]
};

/* ===== RENDER ===== */
const $ = (s) => document.querySelector(s);
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const plain = (h) => h.replace(/<[^>]+>/g, '');

$('#log').innerHTML = D.work.map((w) => `<article class="entry"><div class="meta">${w.when} · ${w.org}</div><h3>${w.role}</h3><ul>${w.pts.map((p) => `<li>${p}</li>`).join('')}</ul></article>`).join('');

$('#api').innerHTML = D.projects.map((p) => `<details data-t="${esc((p.tags.join(' ') + ' ' + p.desc).toLowerCase())}">
  <summary><span class="m">GET</span><span>/projects/${p.path}</span><span class="st">200 OK</span></summary>
  <div class="body"><p>${p.desc}</p>${p.url ? `<p>${A(p.url, 'Open live ↗')}</p>` : ''}<div class="tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div></div></details>`).join('');

$('#skillgrid').innerHTML = Object.entries(D.skills).map(([g, t]) => `<div><h3>${g}</h3>${t.map((s) => `<button type="button" aria-pressed="false">${s}</button>`).join('')}</div>`).join('');
$('#edu').innerHTML = D.edu.map((e) => `<div><span class="y">${e[0]}</span><b>${e[1]}</b><span>${e[2]}</span></div>`).join('');
$('#ach').innerHTML = D.ach.map((a) => `<li>${a}</li>`).join('');

/* skill -> project filter */
let active = null;
document.querySelectorAll('#skillgrid button').forEach((b) => b.addEventListener('click', () => {
  active = active === b.textContent ? null : b.textContent;
  document.querySelectorAll('#skillgrid button').forEach((x) => x.setAttribute('aria-pressed', String(x.textContent === active)));
  let n = 0;
  document.querySelectorAll('#api details').forEach((d) => {
    const hit = !active || d.dataset.t.includes(active.toLowerCase());
    d.classList.toggle('dim', !hit); d.classList.toggle('hit-p', !!active && hit); if (hit) n++;
  });
  $('#filter-note').textContent = active ? `${n} of ${D.projects.length} projects use ${active}. Tap it again to clear.` : 'Tap a skill to filter the projects above.';
  if (active) $('#projects').scrollIntoView({ behavior: 'smooth' });
}));

/* ===== HYBRID SEARCH DEMO: BM25 + char-trigram "semantic" stand-in, fused with RRF ===== */
const C = [];
D.work.forEach((w) => w.pts.forEach((p) => C.push({ src: `${w.role} @ ${w.org}`, html: p })));
D.projects.forEach((p) => C.push({ src: `/projects/${p.path}`, html: `${p.desc} Stack: ${p.tags.join(', ')}.` }));
Object.entries(D.skills).forEach(([g, t]) => C.push({ src: `skills/${g}`, html: `${g}: ${t.join(', ')}` }));
D.ach.forEach((a) => C.push({ src: 'achievements', html: a }));
D.edu.forEach((e) => C.push({ src: 'education', html: e.slice(1).join(', ') }));
C.forEach((c) => (c.text = plain(c.html)));

const STOP = new Set('a an the of to in on for and or is are was were do did does you your how what which who with at by it this that i me my have has can many much project using use used had built about any'.split(' '));
const tok = (s) => (s.toLowerCase().match(/[a-z0-9+#]+/g) || []).filter((w) => !STOP.has(w)).map((w) => (w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w)).filter((w) => !STOP.has(w));
const AL = { embedding: 'fastembed vector chromadb faiss pinecone', aws: 'sqs sns kinesis', llm: 'groq claude anthropic gemini', database: 'postgresql postgis sqlite chromadb', ml: 'pytorch tensorflow bert cnn', agent: 'tool planner' };
const exp = (q) => q + ' ' + tok(q).map((t) => AL[t] || '').join(' ');
const tri = (s) => { s = ' ' + s.toLowerCase().replace(/[^a-z0-9]+/g, ' ') + ' '; const m = {}; for (let i = 0; i < s.length - 2; i++) m[s.slice(i, i + 3)] = (m[s.slice(i, i + 3)] || 0) + 1; return m; };

const docs = C.map((c) => tok(c.text));
const avgdl = docs.reduce((a, d) => a + d.length, 0) / docs.length;
const df = {}; docs.forEach((d) => new Set(d).forEach((t) => (df[t] = (df[t] || 0) + 1)));
const tv = C.map((c) => tri(c.text)); const tdf = {};
tv.forEach((v) => Object.keys(v).forEach((t) => (tdf[t] = (tdf[t] || 0) + 1)));
const idf3 = (t) => Math.log(1 + C.length / (tdf[t] || 1));
const norm = tv.map((v) => Math.sqrt(Object.entries(v).reduce((a, [t, f]) => a + (f * idf3(t)) ** 2, 0)));

function bm25(q) {
  const qs = tok(q);
  return docs.map((d) => qs.reduce((s, t) => {
    const f = d.filter((x) => x === t).length; if (!f) return s;
    const idf = Math.log(1 + (C.length - (df[t] || 0) + .5) / ((df[t] || 0) + .5));
    return s + idf * (f * 2.5) / (f + 1.5 * (.25 + .75 * d.length / avgdl));
  }, 0));
}
function semantic(q) {
  const qv = tri(q), qn = Math.sqrt(Object.entries(qv).reduce((a, [t, f]) => a + (f * idf3(t)) ** 2, 0)) || 1;
  return tv.map((v, i) => Object.entries(qv).reduce((s, [t, f]) => s + (v[t] ? f * v[t] * idf3(t) ** 2 : 0), 0) / (qn * norm[i]));
}
const ranks = (sc) => { const r = {}; sc.map((s, i) => [s, i]).filter((x) => x[0] > 0).sort((a, b) => b[0] - a[0]).forEach((x, k) => (r[x[1]] = k + 1)); return r; };

function search(q) {
  const qx = exp(q), rb = ranks(bm25(qx)), rs = ranks(semantic(qx)), K = 60, W = { s: .5, b: .5 };
  return C.map((c, i) => ({ i, rb: rb[i], rs: rs[i], score: (rs[i] ? W.s / (K + rs[i]) : 0) + (rb[i] ? W.b / (K + rb[i]) : 0) }))
    .filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 4);
}

const out = $('#out'); let timers = [];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hl = (html, q) => { const w = tok(q).filter((t) => t.length > 2).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')); if (!w.length) return html; const re = new RegExp('(' + w.join('|') + ')', 'gi'); return html.split(/(<[^>]+>)/).map((p) => (p[0] === '<' ? p : p.replace(re, '<mark>$1</mark>'))).join(''); };
const stage = (k, v) => `<div class="st"><span class="k">${k}</span><div class="v">${v}</div></div>`;

function run(q) {
  q = q.trim(); if (!q) return;
  timers.forEach(clearTimeout); timers = []; out.innerHTML = '';
  const intent = /^(hi|hello|hey|namaste|yo)\b/i.test(q) ? 'greeting' : /\b(contact|email|phone|reach|hire|linkedin|github)\b/i.test(q) ? 'contact' : /\bhow many\b/i.test(q) ? 'count' : 'knowledge';
  const steps = [stage('route', `intent: <b>${intent}</b> ${intent === 'knowledge' ? '→ retrieval' : intent === 'count' ? '→ count matching projects' : '→ retrieval skipped'}`)];
  if (intent === 'greeting') steps.push(stage('reply', '<div class="ans">Hi! Ask about a project, a tool, or a number, like “MRR” or “AWS”.</div>'));
  else if (intent === 'contact') steps.push(stage('reply', '<div class="ans">Email <a href="mailto:bistarohit333@gmail.com">bistarohit333@gmail.com</a>, or find me on <a href="https://www.linkedin.com/in/rohit-bahadur-bista">LinkedIn</a>.</div>'));
  else if (intent === 'count') {
    const terms = tok(exp(q)), base = tok(q).join(', ') || 'anything';
    const m = D.projects.filter((p) => { const w = new Set(tok(p.tags.join(' ') + ' ' + p.desc)); return !terms.length || terms.some((t) => w.has(t)); });
    steps.push(stage('count', `<div class="ans"><b>${m.length} of ${D.projects.length}</b> projects mention ${esc(base)} or closely related tools: ${m.map((p) => esc(p.path)).join(', ') || 'none'}.</div><div class="src">Counted directly from my project list. No LLM, nothing generated.</div>`));
  } else {
    const hits = search(q);
    if (!hits.length) steps.push(stage('result', '<span class="muted">No chunk matched. Try a tool, project or number.</span>'));
    else {
      const top = hits[0].score;
      steps.push(stage('bm25 + n-gram', `<span class="muted">${C.length} chunks scored by keyword (BM25) and by character n-gram similarity, a lightweight stand-in for embeddings.</span>`));
      steps.push(stage('fuse (RRF)', hits.map((h, n) => `<div class="hit"><span class="nm">[${n + 1}] ${esc(C[h.i].src)}</span><span>n-gram #${h.rs || '–'} · bm25 #${h.rb || '–'}<span class="bar" style="width:${Math.round(h.score / top * 60)}px"></span></span></div>`).join('')));
      steps.push(stage('top match', `<div class="ans">${hl(C[hits[0].i].html, q)}</div><div class="src">Returned as written from my portfolio. No LLM, nothing generated. sources: ${hits.slice(0, 3).map((h, n) => `[${n + 1}] ${esc(C[h.i].src)}`).join(' · ')}</div>`));
    }
  }
  steps.forEach((s, n) => timers.push(setTimeout(() => out.insertAdjacentHTML('beforeend', s), reduce ? 0 : n * 380)));
}

$('#ask').addEventListener('submit', (e) => { e.preventDefault(); run($('#q').value); });
['How did you raise RAG accuracy?', 'What did you ship to production?', 'Do you know AWS?', 'Any published research?', 'hello'].forEach((t) => {
  const b = document.createElement('button'); b.type = 'button'; b.textContent = t;
  b.addEventListener('click', () => { $('#q').value = t; run(t); });
  $('#chips').appendChild(b);
});

/* copy email */
$('#copy').addEventListener('click', async (e) => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText('bistarohit333@gmail.com'); b.textContent = 'Copied bistarohit333@gmail.com'; }
  catch { b.textContent = 'Copy failed. Select the address above instead.'; }
  setTimeout(() => (b.textContent = 'Copy email address'), 2200);
});