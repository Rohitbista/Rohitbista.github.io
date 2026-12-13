/* ============================================================
   search.js — optional "Find by skill" widget.

   Turn OFF  : set "features.projectSearch": false in content.json
   Remove    : delete this file, its <script> tag in index.html, and
               the "FIND-BY-SKILL WIDGET" block in styles.css
============================================================ */
window.initProjectSearch = function (projects) {
  const items = (projects && projects.items) || [];
  if (!items.length) return;

  const esc = (s) =>
    String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Most common skills across projects become quick-pick chips
  const freq = {};
  items.forEach((p) => (p.tech || []).forEach((t) => (freq[t] = (freq[t] || 0) + 1)));
  const topTags = Object.keys(freq)
    .sort((a, b) => freq[b] - freq[a] || a.localeCompare(b))
    .slice(0, 12);

  const root = document.createElement('div');
  root.className = 'psearch';
  root.innerHTML = `
    <div class="psearch-panel" role="dialog" aria-label="Find projects by skill">
      <div class="psearch-top">
        <div class="psearch-label">// find projects by skill</div>
        <input class="psearch-input" type="search" placeholder="Try: FastAPI, RAG, AWS…" autocomplete="off" aria-label="Skill to search for" />
      </div>
      <div class="psearch-chips">${topTags.map((t) => `<button class="tag psearch-chip">${esc(t)}</button>`).join('')}</div>
      <div class="psearch-results" aria-live="polite"></div>
    </div>
    <button class="psearch-fab" aria-expanded="false"><span aria-hidden="true">⌕</span><span class="txt">Find by skill</span></button>`;
  document.body.appendChild(root);

  const fab = root.querySelector('.psearch-fab');
  const input = root.querySelector('.psearch-input');
  const out = root.querySelector('.psearch-results');

  // Every word must match somewhere; skills weigh most, then title, category, description
  function search(q) {
    const terms = q.toLowerCase().split(/[\s,]+/).filter(Boolean);
    if (!terms.length) return [];
    const results = [];
    items.forEach((p, i) => {
      let score = 0;
      const hit = new Set();
      for (const t of terms) {
        let s = 0;
        (p.tech || []).forEach((x) => {
          const l = x.toLowerCase();
          if (l === t) { s += 4; hit.add(x); }
          else if (l.includes(t)) { s += 2; hit.add(x); }
        });
        if ((p.title || '').toLowerCase().includes(t)) s += 2;
        if ((p.category || '').toLowerCase().includes(t)) s += 1;
        if ((p.description || '').toLowerCase().includes(t)) s += 1;
        if (!s) return; // this word matched nothing -> skip project
        score += s;
      }
      results.push({ i, p, score, hit: [...hit] });
    });
    return results.sort((a, b) => b.score - a.score || a.i - b.i);
  }

  function render() {
    const q = input.value.trim();
    if (!q) { out.innerHTML = `<div class="psearch-note">${items.length} projects · pick a skill or type one</div>`; return; }
    const res = search(q);
    out.innerHTML = res.length
      ? `<div class="psearch-note">${res.length} of ${items.length} projects match</div>` +
        res.map((r) => `
          <button class="psearch-result" data-i="${r.i}">
            <b>${esc(r.p.title)}</b>
            <span class="psearch-meta">${esc(r.p.category)}${r.hit.length ? ' · <span class="psearch-hit">' + r.hit.slice(0, 4).map(esc).join(', ') + '</span>' : ''}</span>
          </button>`).join('')
      : `<div class="psearch-note">No projects match “${esc(q)}”. Try a broader skill.</div>`;
  }

  function setOpen(open) {
    root.classList.toggle('open', open);
    fab.setAttribute('aria-expanded', open);
    if (open) { render(); setTimeout(() => input.focus(), 50); }
  }

  function goTo(i) {
    setOpen(false);
    const el = document.getElementById('project-' + i);
    if (!el) return;
    el.classList.add('open');
    el.querySelector('.project-head').setAttribute('aria-expanded', 'true');
    el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
    setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
  }

  fab.addEventListener('click', () => setOpen(!root.classList.contains('open')));
  input.addEventListener('input', render);
  root.addEventListener('click', (e) => {
    const chip = e.target.closest('.psearch-chip');
    if (chip) { input.value = chip.textContent; render(); return; }
    const r = e.target.closest('.psearch-result');
    if (r) goTo(+r.dataset.i);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  document.addEventListener('click', (e) => { if (!root.contains(e.target)) setOpen(false); });
};