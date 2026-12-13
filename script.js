/* ============================================================
   script.js — loads content.json and builds the page.
   You normally only edit content.json, not this file.
============================================================ */
(function () {
  'use strict';

  /* ── Helpers ─────────────────────────────────────────── */

  // Escape text so it is always safe to place inside HTML
  const esc = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const isExternal = (url) => /^https?:/i.test(url);
  const safeUrl = (url) => (/^(https?:|mailto:|tel:|#)/i.test(url) ? esc(url) : '#');
  const targetAttrs = (url) => (isExternal(url) ? ' target="_blank" rel="noopener"' : '');

  // Tiny inline markup for text fields in content.json:
  //   **bold**   *italic*   `code`   [link text](https://url)
  function md(text) {
    let h = esc(text);
    h = h.replace(/`([^`]+)`/g, '<code>$1</code>');
    h = h.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    h = h.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    h = h.replace(
      /\[([^\]]+)\]\(((?:https?:|mailto:)[^)\s]+)\)/g,
      (_, label, url) => `<a href="${url}" target="_blank" rel="noopener" class="link-accent">${label}</a>`
    );
    return h;
  }

  // Name that is optionally a link: { "name": "...", "url": "..." }
  function ref(obj) {
    if (!obj) return '';
    if (!obj.url) return esc(obj.name);
    return `<a href="${safeUrl(obj.url)}"${targetAttrs(obj.url)} class="link-underline">${esc(obj.name)}</a>`;
  }

  const pad2 = (n) => String(n).padStart(2, '0');
  const list = (v) => (Array.isArray(v) ? v : []);
  const tags = (arr) => list(arr).map((t) => `<span class="tag">${esc(t)}</span>`).join('');

  const sectionHeader = (s) => `
      <div class="section-header reveal">
        <div class="section-eyebrow">${esc(s.eyebrow)}</div>
        <h2 class="section-title">${esc(s.title)} <span class="accent">${esc(s.accent)}</span></h2>
      </div>`;

  /* ── Section renderers ───────────────────────────────── */

  function renderNav(nav) {
    if (!nav) return '';
    const links = list(nav.links)
      .map((l) => `<li><a href="${safeUrl(l.href)}">${esc(l.label)}</a></li>`)
      .join('');
    return `
  <nav>
    <div class="nav-inner">
      <a href="#" class="nav-logo">${esc(nav.logo)}</a>
      <ul class="nav-links">${links}</ul>
    </div>
  </nav>`;
  }

  function renderHero(h) {
    if (!h) return '';
    const ctas = list(h.ctas)
      .map((c) => `<a href="${safeUrl(c.url)}"${targetAttrs(c.url)} class="btn btn-${c.style === 'primary' ? 'primary' : 'outline'}">${esc(c.label)}</a>`)
      .join('');
    const stats = list(h.stats)
      .map((s) => `<div><div class="stat-num">${esc(s.value)}</div><div class="stat-label">${esc(s.label)}</div></div>`)
      .join('');
    return `
  <section id="hero">
    <div class="hero-glow"></div>
    <div class="container hero-content">
      <div class="hero-badge fade-up"><span class="dot"></span>${esc(h.badge)}</div>
      <h1 class="hero-name fade-up delay-1">${esc(h.name?.line1)}<br /><span class="accent">${esc(h.name?.accent)}</span></h1>
      <p class="hero-tagline fade-up delay-2">${md(h.tagline)}</p>
      <div class="hero-ctas fade-up delay-3">${ctas}</div>
      <div class="hero-stats fade-up">${stats}</div>
    </div>
  </section>`;
  }

  function renderExperience(s) {
    if (!s) return '';
    const items = list(s.items)
      .map((job) => `
        <div class="timeline-item reveal">
          <div class="timeline-meta">
            <span class="timeline-period">${esc(job.period)}</span>
            <span class="timeline-company">${ref(job.company)}</span>
          </div>
          <div class="timeline-role">${esc(job.role)}</div>
          <ul class="timeline-bullets">${list(job.bullets).map((b) => `<li>${md(b)}</li>`).join('')}</ul>
        </div>`)
      .join('');
    return `
  <section id="experience">
    <div class="container">${sectionHeader(s)}
      <div class="timeline">${items}</div>
    </div>
  </section>`;
  }

  function renderSkills(s) {
    if (!s) return '';
    const cards = list(s.items)
      .map((c) => `
        <div class="skill-card reveal">
          <div class="skill-card-icon">${esc(c.icon)}</div>
          <div class="skill-card-title">${esc(c.title)}</div>
          <div class="skill-tags">${tags(c.tags)}</div>
        </div>`)
      .join('');
    return `
  <section id="skills">
    <div class="container">${sectionHeader(s)}
      <div class="skills-grid">${cards}</div>
    </div>
  </section>`;
  }

  function renderProjects(s) {
    if (!s) return '';
    const rows = list(s.items)
      .map((p, i) => `
        <div class="project reveal" id="project-${i}">
          <button class="project-head" aria-expanded="false" aria-controls="project-body-${i}">
            <span class="project-num">${pad2(i + 1)}</span>
            <span class="project-main">
              <span class="project-title">${esc(p.title)}</span>
              <span class="project-cat">${esc(p.category)}</span>
            </span>
            <span class="project-preview">${tags(list(p.tech).slice(0, 3))}</span>
            <span class="project-chevron" aria-hidden="true">+</span>
          </button>
          <div class="project-body" id="project-body-${i}">
            <div class="project-body-inner"><div class="project-content">
              <p class="project-desc">${md(p.description)}</p>
              <div class="project-tech">${tags(p.tech)}</div>
            </div></div>
          </div>
        </div>`)
      .join('');
    return `
  <section id="projects">
    <div class="container">${sectionHeader(s)}
      <div class="projects-list">${rows}</div>
    </div>
  </section>`;
  }

  function renderEducation(s) {
    if (!s) return '';
    const edu = list(s.items)
      .map((e) => `
          <div class="edu-item">
            <div class="edu-year">${esc(e.year)}</div>
            <div class="edu-degree">${esc(e.degree)}</div>
            <div class="edu-school">${ref(e.school)}</div>
            ${e.score ? `<span class="edu-score">${esc(e.score)}</span>` : ''}
          </div>`)
      .join('');
    const achievements = list(s.achievements)
      .map((a) => `
          <div class="achieve-item"><span class="icon">▸</span><span>${md(a)}</span></div>`)
      .join('');
    return `
  <section id="education">
    <div class="container">${sectionHeader(s)}
      <div class="edu-grid">
        <div class="edu-card reveal">
          <div class="edu-card-label">${esc(s.educationLabel)}</div>${edu}
        </div>
        <div class="edu-card reveal">
          <div class="edu-card-label">${esc(s.achievementsLabel)}</div>${achievements}
        </div>
      </div>
    </div>
  </section>`;
  }

  function renderContact(c) {
    if (!c) return '';
    const links = list(c.links)
      .map((l) => `<a href="${safeUrl(l.url)}"${targetAttrs(l.url)} class="contact-link">${esc(l.label)}</a>`)
      .join('');
    return `
  <section id="contact">
    <div class="container">
      <div class="contact-card reveal">
        <h2 class="contact-title">${esc(c.title)} <span class="accent">${esc(c.accent)}</span></h2>
        <p class="contact-sub">${md(c.subtitle)}</p>
        <div class="contact-links">${links}</div>
      </div>
    </div>
  </section>`;
  }

  const renderFooter = (text) =>
    text ? `
  <footer><div class="container">${esc(text)}</div></footer>` : '';

  /* ── Scroll reveal (runs after the page is built) ────── */
  function initReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // stagger children if multiple visible at once
            const siblings = Array.from(
              entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')
            );
            const idx = siblings.indexOf(entry.target);
            setTimeout(() => entry.target.classList.add('visible'), idx * 80);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  }

  /* ── Expand / collapse projects ──────────────────────── */
  function initProjectToggle(app) {
    app.addEventListener('click', (e) => {
      const head = e.target.closest('.project-head');
      if (!head) return;
      const open = head.parentElement.classList.toggle('open');
      head.setAttribute('aria-expanded', open);
    });
  }

  /* ── Hero background: a drifting knowledge graph ─────────
     Nodes = concepts, edges = relations, travelling dots = data
     being retrieved. The cursor acts as the "query" node.      */
  function initHeroBg() {
    const hero = document.getElementById('hero');
    if (!hero) return;
    const cv = document.createElement('canvas');
    cv.className = 'hero-canvas';
    cv.setAttribute('aria-hidden', 'true');
    hero.prepend(cv);
    const ctx = cv.getContext && cv.getContext('2d');
    if (!ctx) return;

    const SKY = '56,189,248', INDIGO = '129,140,248', LINK = 130, REACH = 180;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w, h, nodes = [], pulses = [], visible = true, tick = 0;
    const mouse = { x: -999, y: -999 };

    function resize() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = hero.clientWidth; h = hero.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(Math.round((w * h) / 13000), 95);
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28,
        r: 1 + Math.random() * 1.7, c: Math.random() < 0.25 ? INDIGO : SKY,
      }));
      if (reduce) frame();
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);
      tick++;
      for (const n of nodes) {
        if (!reduce) { n.x += n.vx; n.y += n.vy; }
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            ctx.strokeStyle = `rgba(${SKY},${(1 - d / LINK) * 0.3})`;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        a.glow = dm < REACH ? 1 - dm / REACH : 0;
        if (a.glow) {
          ctx.strokeStyle = `rgba(${INDIGO},${a.glow * 0.7})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
      // occasionally send a pulse along an edge
      if (!reduce && tick % 35 === 0 && pulses.length < 7) {
        const a = nodes[Math.floor(Math.random() * nodes.length)];
        const b = nodes.find((n) => n !== a && Math.hypot(a.x - n.x, a.y - n.y) < LINK);
        if (a && b) pulses.push({ a, b, t: 0 });
      }
      pulses = pulses.filter((p) => (p.t += 0.018) < 1);
      for (const p of pulses) {
        const x = p.a.x + (p.b.x - p.a.x) * p.t, y = p.a.y + (p.b.y - p.a.y) * p.t;
        ctx.fillStyle = `rgba(${SKY},.95)`;
        ctx.shadowColor = `rgb(${SKY})`; ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.arc(x, y, 2.2, 0, 7); ctx.fill();
        ctx.shadowBlur = 0;
      }
      for (const n of nodes) {
        ctx.fillStyle = `rgba(${n.c},${0.55 + n.glow * 0.45})`;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r + n.glow * 2, 0, 7); ctx.fill();
      }
    }

    function loop() { if (visible) frame(); requestAnimationFrame(loop); }
    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    hero.addEventListener('mouseleave', () => { mouse.x = mouse.y = -999; });
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(hero);
    addEventListener('resize', resize);
    resize();
    if (!reduce) loop();
  }

  /* ── Boot ────────────────────────────────────────────── */
  async function init() {
    const app = document.getElementById('app');
    try {
      const res = await fetch('content.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      if (data.meta?.title) document.title = data.meta.title;

      app.innerHTML =
        renderNav(data.nav) +
        renderHero(data.hero) +
        renderExperience(data.experience) +
        renderSkills(data.skills) +
        renderProjects(data.projects) +
        renderEducation(data.education) +
        renderContact(data.contact) +
        renderFooter(data.footer);

      initReveal();
      initProjectToggle(app);
      if (data.features?.heroBackground !== false) initHeroBg();
      if (data.features?.projectSearch && window.initProjectSearch) {
        window.initProjectSearch(data.projects);
      }

      // The page didn't exist yet when the browser tried to jump to #section
      if (location.hash.length > 1) {
        try { document.querySelector(location.hash)?.scrollIntoView(); } catch (_) {}
      }
    } catch (err) {
      console.error('Could not load content.json:', err);
      app.innerHTML = `
        <div class="container" style="padding:140px 24px;text-align:center">
          <h1 style="font-size:24px;margin-bottom:12px">Couldn't load content.json</h1>
          <p style="color:var(--text-muted)">
            If you opened index.html directly from your files, browsers block this.
            Run a local server instead (e.g. <code>python -m http.server</code>) or check
            content.json for a JSON syntax error. Details are in the browser console.
          </p>
        </div>`;
    }
  }

  init();
})();