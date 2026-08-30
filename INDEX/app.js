/* ============================================================
   INDEX — application logic
   Hash-based router, local data rendering, search, theme toggle,
   favorites, and a local-only discussion placeholder.
   No network requests. No backend.
   ============================================================ */

(function () {
  "use strict";

  /* -------------------- Icons -------------------- */
  const ICONS = {
    atom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>',
    chip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="6" width="12" height="12" rx="1.5"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/><rect x="9.5" y="9.5" width="5" height="5" rx="0.5"/></svg>',
    column: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 21h16M5 21V9l7-5 7 5v12M9 21V12h6v9"/></svg>',
    brain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 4a3 3 0 00-3 3 3 3 0 00-1 5.8A3.5 3.5 0 007 19a3 3 0 002.8-2M9 4a3 3 0 013 3v9a3 3 0 01-3 3M9 4v15M15 4a3 3 0 013 3 3 3 0 011 5.8A3.5 3.5 0 0117 19a3 3 0 01-2.8-2M15 4a3 3 0 00-3 3M15 4v15"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 20c0-8 5-14.5 16-16 0 11-6 16-14 16H4z"/><path d="M4 20c3-4 6-7 12-11"/></svg>',
    mask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 6c2 6 0 9-1 10 2 3 6 3 6 0 0 3 4 3 6 0 0-1 2-4 1-10-3 3-9 3-12 0z"/><circle cx="9" cy="12" r="0.8" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="0.8" fill="currentColor" stroke="none"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.5A8.5 8.5 0 1111.5 3 7 7 0 0021 12.5z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8l1.8-1.8M18 6l1.8-1.8"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3.5h12a1 1 0 011 1V21l-7-4-7 4V4.5a1 1 0 011-1z"/></svg>',
    bookmarkFill: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8"><path d="M6 3.5h12a1 1 0 011 1V21l-7-4-7 4V4.5a1 1 0 011-1z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 5l14 14M19 5L5 19"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 13l4 4L19 7"/></svg>'
  };
  function icon(name) { return ICONS[name] || ''; }

  /* -------------------- Local storage helpers -------------------- */
  const LS_KEY = "index_prefs_v1";
  const LS_DISCUSS = "index_discuss_v1";

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return { theme: null, favorites: [] };
      const parsed = JSON.parse(raw);
      return { theme: parsed.theme || null, favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [] };
    } catch (e) { return { theme: null, favorites: [] }; }
  }
  function savePrefs(prefs) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(prefs)); } catch (e) { /* storage unavailable — fail silently */ }
  }
  function loadDiscussions() {
    try {
      const raw = localStorage.getItem(LS_DISCUSS);
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  }
  function saveDiscussions(obj) {
    try { localStorage.setItem(LS_DISCUSS, JSON.stringify(obj)); } catch (e) { }
  }

  let prefs = loadPrefs();
  let discussions = loadDiscussions();

  /* -------------------- Theme -------------------- */
  function applyTheme(theme) {
    document.documentElement.classList.toggle("dark", theme === "dark");
    const btn = document.getElementById("themeToggle");
    if (btn) btn.innerHTML = icon(theme === "dark" ? "sun" : "moon");
  }
  function initTheme() {
    let theme = prefs.theme;
    if (!theme) {
      theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    applyTheme(theme);
    prefs.theme = theme;
  }
  function toggleTheme() {
    const isDark = document.documentElement.classList.contains("dark");
    const next = isDark ? "light" : "dark";
    applyTheme(next);
    prefs.theme = next;
    savePrefs(prefs);
  }

  /* -------------------- Favorites -------------------- */
  function isFavorite(id) { return prefs.favorites.includes(id); }
  function toggleFavorite(id) {
    if (isFavorite(id)) {
      prefs.favorites = prefs.favorites.filter(f => f !== id);
      showToast("Removed from your library");
    } else {
      prefs.favorites.push(id);
      showToast("Saved to your library");
    }
    savePrefs(prefs);
  }

  /* -------------------- Toast -------------------- */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  /* -------------------- Data helpers -------------------- */
  function catById(id) { return CATEGORIES.find(c => c.id === id); }
  function articleById(id) { return ARTICLES.find(a => a.id === id); }
  function articlesByCategory(catId) { return ARTICLES.filter(a => a.category === catId); }
  function relatedArticles(article) {
    return (article.related || []).map(articleById).filter(Boolean);
  }
  function featuredArticles() {
    const f = ARTICLES.filter(a => a.featured);
    return f.length ? f : ARTICLES.slice(0, 3);
  }
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, s => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[s]));
  }

  /* -------------------- Templates -------------------- */
  function articleCardHTML(a, opts) {
    opts = opts || {};
    const cat = catById(a.category);
    return `
      <article class="card article-card reveal" data-nav="article" data-id="${a.id}" tabindex="0" role="link" aria-label="Read: ${escapeHtml(a.title)}">
        <div class="tag-row">
          <span class="pill">${cat.label}</span>
          <span class="read-time">${a.readTime} min read</span>
        </div>
        <h3>${escapeHtml(a.title)}</h3>
        <p>${escapeHtml(a.teaser)}</p>
        <div class="card-foot"><span>Read the piece</span>${icon("arrow")}</div>
      </article>`;
  }

  function catCardHTML(c) {
    const count = articlesByCategory(c.id).length;
    return `
      <div class="card cat-card reveal" data-nav="category" data-id="${c.id}" tabindex="0" role="link" aria-label="Browse ${c.label}">
        <div class="cat-icon">${icon(c.icon)}</div>
        <div>
          <h3>${c.label}</h3>
          <p>${c.tagline}</p>
          <div class="cat-count">${count} ${count === 1 ? "piece" : "pieces"}</div>
        </div>
      </div>`;
  }

  /* -------------------- Views -------------------- */
  const app = document.getElementById("app");

  function renderHome() {
    const featured = featuredArticles();
    const rest = ARTICLES.filter(a => !featured.includes(a)).slice(0, 6);
    app.innerHTML = `
      <section class="hero">
        <div class="hero-grid" aria-hidden="true"></div>
        <div class="container">
          <div class="hero-inner">
            <div class="eyebrow">A field guide to what's true</div>
            <h1>Real knowledge,<br>written to <em>actually</em> be read.</h1>
            <p class="lede">INDEX collects well-sourced facts and short essays across science, technology, history, psychology, nature and culture — organized like a library, built for curiosity.</p>
            <div class="hero-actions">
              <button class="btn btn-primary" id="heroSearchBtn">${icon("search")} Search the index</button>
              <a class="btn btn-ghost" data-nav="random" href="#">${icon("shuffle")} Surprise me</a>
            </div>
            <div class="hero-stats">
              <div class="hero-stat"><b>${ARTICLES.length}</b><span>Articles</span></div>
              <div class="hero-stat"><b>${CATEGORIES.length}</b><span>Categories</span></div>
              <div class="hero-stat"><b>${ARTICLES.reduce((s, a) => s + a.sources.length, 0)}</b><span>Cited sources</span></div>
            </div>
          </div>
          <aside class="hero-float card" data-nav="article" data-id="${featured[0].id}" tabindex="0">
            <div style="padding:20px 20px 18px;">
              <span class="pill">${catById(featured[0].category).label}</span>
              <h3 style="font-size:15px;margin:14px 0 6px;line-height:1.4;">${escapeHtml(featured[0].title)}</h3>
              <p style="font-size:12.5px;color:var(--muted);margin:0;">${featured[0].readTime} min read</p>
            </div>
          </aside>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-head">
            <div>
              <div class="eyebrow">Browse</div>
              <h2>Six ways into the archive</h2>
            </div>
          </div>
          <div class="cat-grid">${CATEGORIES.map(catCardHTML).join("")}</div>
        </div>
      </section>

      <section class="section section-alt">
        <div class="container">
          <div class="section-head">
            <div>
              <div class="eyebrow">Editor's picks</div>
              <h2>Featured this week</h2>
              <p>Three pieces our editors keep coming back to.</p>
            </div>
            <a class="section-link" href="#" data-nav="category" data-id="${featured[0].category}">See more ${icon("arrow")}</a>
          </div>
          <div class="featured-row">
            ${featured.slice(0, 3).map(articleCardHTML).join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-head">
            <div>
              <div class="eyebrow">Fresh from the index</div>
              <h2>More to explore</h2>
            </div>
            <a class="section-link" href="#" data-nav="search" data-open="1">Search everything ${icon("arrow")}</a>
          </div>
          <div class="article-grid">${rest.map(a => articleCardHTML(a)).join("")}</div>
        </div>
      </section>
    `;
    bindCardNav();
    observeReveals();
    const heroBtn = document.getElementById("heroSearchBtn");
    if (heroBtn) heroBtn.addEventListener("click", openSearch);
  }

  function renderCategory(catId) {
    const cat = catById(catId);
    if (!cat) { renderNotFound(); return; }
    const items = articlesByCategory(catId);
    app.innerHTML = `
      <section class="section" style="padding-top:52px;">
        <div class="container">
          <div class="breadcrumb"><a href="#/" data-nav="home">Index</a><span>/</span><span>${cat.label}</span></div>
          <div class="category-header">
            <div class="cat-icon-lg">${icon(cat.icon)}</div>
            <h1>${cat.label}</h1>
            <p>${cat.tagline} — ${items.length} article${items.length === 1 ? "" : "s"} and counting.</p>
          </div>
          <div class="category-filter-row">
            ${CATEGORIES.map(c => `<span class="filter-chip ${c.id === catId ? "active" : ""}" data-nav="category" data-id="${c.id}">${c.label}</span>`).join("")}
          </div>
          <div class="article-grid">
            ${items.map(a => articleCardHTML(a)).join("") || `<p style="color:var(--muted)">Nothing here yet.</p>`}
          </div>
        </div>
      </section>
    `;
    bindCardNav();
    observeReveals();
  }

  function renderArticle(id) {
    const a = articleById(id);
    if (!a) { renderNotFound(); return; }
    const cat = catById(a.category);
    const related = relatedArticles(a);
    const fav = isFavorite(a.id);

    app.innerHTML = `
      <article class="section" style="padding-top:52px;">
        <div class="container">
          <div class="breadcrumb">
            <a href="#/" data-nav="home">Index</a><span>/</span>
            <a href="#" data-nav="category" data-id="${cat.id}">${cat.label}</a><span>/</span>
            <span>${escapeHtml(a.title)}</span>
          </div>
          <header class="article-header">
            <span class="pill">${cat.label}</span>
            <h1>${escapeHtml(a.title)}</h1>
            <div class="article-meta">
              <span>${a.readTime} min read</span>
              <span>&middot;</span>
              <span>${a.sources.length} source${a.sources.length === 1 ? "" : "s"} cited</span>
            </div>
          </header>

          <div class="article-body drop-cap">
            ${a.content.map(p => `<p>${escapeHtml(p)}</p>`).join("")}
          </div>

          <div class="tag-list">
            ${a.tags.map(t => `<span class="tag-chip">#${escapeHtml(t)}</span>`).join("")}
          </div>

          <div class="sources-box">
            <h4>Sources</h4>
            ${a.sources.map((s, i) => `
              <div class="source-item">
                <span class="source-index">[${i + 1}]</span>
                <div><a href="${s.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.name)}</a><br><span class="pub">${escapeHtml(s.publisher)}</span></div>
              </div>`).join("")}
          </div>

          <div class="article-actions">
            <button class="btn btn-ghost" id="favBtn">${icon(fav ? "bookmarkFill" : "bookmark")} ${fav ? "Saved to library" : "Save to library"}</button>
            <button class="btn btn-ghost" id="shareBtn">${icon("send")} Copy link</button>
          </div>

          ${discussionPanelHTML(a.id)}

          ${related.length ? `
          <div class="related-block">
            <h4>Related reading</h4>
            <div class="related-grid">${related.map(r => articleCardHTML(r)).join("")}</div>
          </div>` : ""}
        </div>
      </article>
    `;
    bindCardNav();
    observeReveals();

    const favBtn = document.getElementById("favBtn");
    favBtn.addEventListener("click", () => {
      toggleFavorite(a.id);
      const nowFav = isFavorite(a.id);
      favBtn.innerHTML = `${icon(nowFav ? "bookmarkFill" : "bookmark")} ${nowFav ? "Saved to library" : "Save to library"}`;
    });
    const shareBtn = document.getElementById("shareBtn");
    shareBtn.addEventListener("click", async () => {
      const url = location.href;
      try {
        if (navigator.clipboard) await navigator.clipboard.writeText(url);
        showToast("Link copied");
      } catch (e) { showToast("Copy this page's URL from your address bar"); }
    });

    bindDiscussion(a.id);
  }

  function renderSearchPage() {
    app.innerHTML = `
      <section class="section" style="padding-top:64px;">
        <div class="container">
          <div class="hero-inner" style="max-width:640px;">
            <div class="eyebrow">Search</div>
            <h1 style="font-size:clamp(30px,4vw,44px);margin:16px 0 24px;">Find anything in the index.</h1>
            <p class="lede" style="margin-bottom:0;">Press <kbd style="font-family:var(--font-mono);border:1px solid var(--line-strong);border-radius:5px;padding:2px 7px;">⌘K</kbd> anytime to search, or use the box that just opened.</p>
          </div>
        </div>
      </section>
    `;
    openSearch();
  }

  function renderLibrary() {
    const items = prefs.favorites.map(articleById).filter(Boolean);
    app.innerHTML = `
      <section class="section" style="padding-top:52px;">
        <div class="container">
          <div class="breadcrumb"><a href="#/" data-nav="home">Index</a><span>/</span><span>Your library</span></div>
          <div class="category-header">
            <h1>Your library</h1>
            <p>Saved locally on this device — ${items.length} article${items.length === 1 ? "" : "s"}.</p>
          </div>
          ${items.length ? `<div class="article-grid">${items.map(a => articleCardHTML(a)).join("")}</div>` : `
            <div class="empty-state">
              <h3>Nothing saved yet</h3>
              <p>Open any article and tap "Save to library" to keep it here — stored only in this browser.</p>
            </div>`}
        </div>
      </section>
    `;
    bindCardNav();
    observeReveals();
  }

  function renderAbout() {
    app.innerHTML = `
      <section class="section" style="padding-top:64px;">
        <div class="container prose-page">
          <div class="eyebrow">About INDEX</div>
          <h1>A library, not a feed.</h1>
          <p class="lede">INDEX exists to make well-sourced knowledge feel like something worth spending time with — short enough to finish, sourced enough to trust, and organized so one good article leads honestly to the next.</p>
          <h2>What we're building</h2>
          <p>Every article on INDEX is written in-house, checked against primary or authoritative sources, and cited openly at the bottom of the page. We'd rather publish fewer pieces we can stand behind than chase volume.</p>
          <h2>How it works</h2>
          <p>INDEX is entirely static: everything you're reading right now runs client-side, in your browser, from a local dataset. There's no account system and no server tracking your reading — preferences like your theme and saved articles live only in this browser's local storage.</p>
          <h2>What's next</h2>
          <p>We're prototyping a peer-to-peer discussion layer so readers can leave notes on an article and see others', without routing conversations through a central server. It's early — the Discussion panel you see on articles today is a local preview of that idea, not the real thing yet.</p>
          <div class="value-grid">
            <div class="card value-card"><h3>Sourced, always</h3><p>Every claim links back to where it came from.</p></div>
            <div class="card value-card"><h3>No dark patterns</h3><p>No infinite scroll tricks, no manufactured urgency.</p></div>
            <div class="card value-card"><h3>Built to last</h3><p>Static, fast, and readable years from now.</p></div>
          </div>
        </div>
      </section>
    `;
  }

  function renderNotFound() {
    app.innerHTML = `
      <section class="section" style="padding-top:100px;">
        <div class="container">
          <div class="empty-state">
            <h3>This page isn't in the index</h3>
            <p>The article or category you're looking for may have moved.</p>
            <div style="margin-top:22px;"><a class="btn btn-primary" href="#/" data-nav="home">Back to the homepage</a></div>
          </div>
        </div>
      </section>
    `;
    bindCardNav();
  }

  /* -------------------- Discussion — P2P WebRTC + Local Notes -------------------- */

  /* Destroy any previous P2PChat when navigating away from an article */
  let _activeChatInstance = null;
  function destroyActiveChat() {
    if (_activeChatInstance) {
      _activeChatInstance.destroy();
      _activeChatInstance = null;
    }
  }

  /* Shared message bubble renderer (used by both tabs) */
  function msgHTML(m) {
    return `
      <div class="msg ${m.local ? "local" : ""}">
        <div class="avatar">${m.local ? "YOU" : "P2P"}</div>
        <div>
          <div class="bubble">${escapeHtml(m.text)}</div>
          <div class="meta">${m.time}</div>
        </div>
      </div>`;
  }

  /* ---- Static HTML scaffold for the whole panel ---- */
  function discussionPanelHTML(articleId) {
    const msgs = discussions[articleId] || [];
    return `
      <div class="discuss-panel" id="discussPanel">

        <!-- Tab strip -->
        <div class="p2p-tabs" role="tablist" aria-label="Discussion tabs">
          <button class="p2p-tab active" id="tabP2P" role="tab" aria-selected="true"  aria-controls="panelP2P"  data-tab="p2p">P2P Chat</button>
          <button class="p2p-tab"        id="tabLocal" role="tab" aria-selected="false" aria-controls="panelLocal" data-tab="local">Local Notes</button>
        </div>

        <!-- ========== TAB 1: P2P Chat ========== -->
        <div id="panelP2P" role="tabpanel" aria-labelledby="tabP2P">

          <!-- Header -->
          <div class="p2p-header">
            <div class="p2p-header-left">
              <h4>P2P Chat</h4>
              <span class="beta-tag">Beta</span>
            </div>
            <span class="p2p-status" id="p2pStatus" data-state="idle" aria-live="polite">Idle</span>
          </div>

          <!-- Dynamic inner area — rendered by bindP2P() -->
          <div id="p2pInner">
            <!-- idle setup screen injected here -->
          </div>

        </div>

        <!-- ========== TAB 2: Local Notes (unchanged behaviour) ========== -->
        <div id="panelLocal" role="tabpanel" aria-labelledby="tabLocal" hidden>
          <p class="discuss-sub">Notes visible only on this device.</p>
          <div class="discuss-thread">
            <div class="discuss-messages" id="discussMessages">
              ${msgs.length ? msgs.map(msgHTML).join("") : `<div class="discuss-empty">No notes yet — be the first to leave one.</div>`}
            </div>
            <div class="discuss-input-row">
              <input type="text" id="discussInput" maxlength="240" placeholder="Add a note about this article…" aria-label="Write a discussion note">
              <button class="btn btn-primary btn-sm" id="discussSend">${icon("send")}</button>
            </div>
          </div>
          <div class="discuss-note">
            ${icon("info")}
            <span>Stored only in this browser. Switch to P2P Chat to talk with another real user in real time.</span>
          </div>
        </div>

      </div>
    `;
  }

  /* ---- Bind tabs + both panels ---- */
  function bindDiscussion(articleId) {
    /* -- Tab switching -- */
    const tabP2P = document.getElementById("tabP2P");
    const tabLocal = document.getElementById("tabLocal");
    const panelP2P = document.getElementById("panelP2P");
    const panelLocal = document.getElementById("panelLocal");

    function switchTab(tab) {
      const isP2P = (tab === "p2p");
      tabP2P.classList.toggle("active", isP2P);
      tabLocal.classList.toggle("active", !isP2P);
      tabP2P.setAttribute("aria-selected", isP2P);
      tabLocal.setAttribute("aria-selected", !isP2P);
      panelP2P.hidden = !isP2P;
      panelLocal.hidden = isP2P;
    }
    tabP2P.addEventListener("click", () => switchTab("p2p"));
    tabLocal.addEventListener("click", () => switchTab("local"));

    /* -- Local Notes (original logic, untouched) -- */
    const localInput = document.getElementById("discussInput");
    const localSend = document.getElementById("discussSend");
    const localList = document.getElementById("discussMessages");
    if (localInput && localSend) {
      function commitLocal() {
        const val = localInput.value.trim();
        if (!val) return;
        if (!discussions[articleId]) discussions[articleId] = [];
        const time = new Date().toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
        discussions[articleId].push({ text: val, local: true, time });
        saveDiscussions(discussions);
        localInput.value = "";
        localList.innerHTML = discussions[articleId].map(msgHTML).join("");
        localList.scrollTop = localList.scrollHeight;
      }
      localSend.addEventListener("click", commitLocal);
      localInput.addEventListener("keydown", e => { if (e.key === "Enter") commitLocal(); });
    }

    /* -- P2P Chat -- */
    bindP2P();
  }

  /* ================================================================
     bindP2P — all WebRTC UI logic, wired to P2PChat from p2p.js
     ================================================================ */
  function bindP2P() {
    destroyActiveChat();

    const statusEl = document.getElementById("p2pStatus");
    const innerEl = document.getElementById("p2pInner");
    if (!statusEl || !innerEl) return;

    /* Guard: WebRTC not supported */
    if (typeof RTCPeerConnection === "undefined" || typeof P2PChat === "undefined") {
      innerEl.innerHTML = `<div class="p2p-error">WebRTC is not supported in this browser. Try a modern version of Chrome, Firefox, or Edge.</div>`;
      return;
    }

    /* -- Helpers -- */
    function setStatus(state, label) {
      statusEl.dataset.state = state;
      statusEl.textContent = label || state.charAt(0).toUpperCase() + state.slice(1);
    }

    function copyCode(btn, textarea) {
      const txt = textarea.value;
      if (!txt) return;
      navigator.clipboard.writeText(txt).then(() => {
        btn.textContent = "Copied!";
        btn.classList.add("copied");
        setTimeout(() => { btn.textContent = "Copy"; btn.classList.remove("copied"); }, 1800);
      }).catch(() => {
        textarea.select();
        document.execCommand("copy");
        btn.textContent = "Copied!";
        btn.classList.add("copied");
        setTimeout(() => { btn.textContent = "Copy"; btn.classList.remove("copied"); }, 1800);
      });
    }

    function scrollChat() {
      const msgs = document.getElementById("p2pMessages");
      if (msgs) msgs.scrollTop = msgs.scrollHeight;
    }

    function appendMessage(m) {
      const msgs = document.getElementById("p2pMessages");
      if (!msgs) return;
      const empty = msgs.querySelector(".discuss-empty");
      if (empty) empty.remove();
      const el = document.createElement("div");
      el.innerHTML = msgHTML(m);
      msgs.appendChild(el.firstElementChild);
      scrollChat();
    }

    /* -- Chat thread UI (shown when connected or disconnected) -- */
    function renderChatThread(disconnected) {
      innerEl.innerHTML = `
        <div class="p2p-chat-wrap" id="p2pChatWrap">
          <div class="p2p-chat-header">
            <span>End-to-end encrypted · No server</span>
            <button class="p2p-reset" id="p2pNewConn">New connection</button>
          </div>
          <div class="discuss-messages" id="p2pMessages" style="max-height:220px;">
            <div class="discuss-empty">Connected — say hello!</div>
          </div>
          <div class="discuss-input-row" id="p2pInputRow">
            <input type="text" id="p2pInput" maxlength="500" placeholder="Type a message…" aria-label="Chat message" ${disconnected ? "disabled" : ""}>
            <button class="btn btn-primary btn-sm" id="p2pSend" ${disconnected ? "disabled" : ""}>${icon("send")}</button>
          </div>
          ${disconnected ? `<div class="p2p-disconnected-bar">Peer disconnected. <button class="p2p-reset" id="p2pReconnect">Start new connection</button></div>` : ""}
        </div>
      `;

      const input = document.getElementById("p2pInput");
      const sendBtn = document.getElementById("p2pSend");
      const newConnBtn = document.getElementById("p2pNewConn");
      const reconnBtn = document.getElementById("p2pReconnect");

      function sendMsg() {
        if (!input || !input.value.trim()) return;
        chat.sendMessage(input.value);
        input.value = "";
        input.focus();
      }
      if (sendBtn) sendBtn.addEventListener("click", sendMsg);
      if (input) input.addEventListener("keydown", e => { if (e.key === "Enter") sendMsg(); });
      if (newConnBtn) newConnBtn.addEventListener("click", () => renderSetup());
      if (reconnBtn) reconnBtn.addEventListener("click", () => renderSetup());
    }

    /* ---- CREATOR FLOW ---- */
    function renderCreatorStep1(offerCode) {
      innerEl.innerHTML = `
        <div class="p2p-steps">
          <p style="font-size:13px;color:var(--muted);margin:0 0 18px;">
            Share this offer code with the person you want to chat with (copy it and send via any channel — email, message, etc.).
          </p>
          <div class="p2p-step">
            <div class="p2p-step-label"><span class="p2p-step-num">1</span>Copy your offer code &amp; send it to your peer</div>
            <div class="signal-row">
              <textarea class="signal-box" id="offerCodeBox" readonly>${offerCode}</textarea>
              <button class="signal-copy" id="copyOffer">Copy</button>
            </div>
          </div>
          <div class="p2p-step">
            <div class="p2p-step-label"><span class="p2p-step-num">2</span>Paste their answer code here</div>
            <textarea class="signal-box" id="answerCodeBox" placeholder="Paste the answer code your peer sends back…"></textarea>
          </div>
          <div style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" id="completeBtn">Complete connection</button>
            <button class="p2p-reset" id="cancelCreator" style="margin-top:0;">Cancel</button>
          </div>
          <div id="p2pErrCreator"></div>
        </div>
      `;
      const copyBtn = document.getElementById("copyOffer");
      const offerBox = document.getElementById("offerCodeBox");
      const answerBox = document.getElementById("answerCodeBox");
      const completeBtn = document.getElementById("completeBtn");
      const cancelBtn = document.getElementById("cancelCreator");
      const errEl = document.getElementById("p2pErrCreator");

      copyBtn.addEventListener("click", () => copyCode(copyBtn, offerBox));

      completeBtn.addEventListener("click", () => {
        const code = answerBox.value.trim();
        if (!code) { errEl.innerHTML = `<div class="p2p-error">Paste the answer code first.</div>`; return; }
        completeBtn.disabled = true;
        completeBtn.textContent = "Connecting…";
        errEl.innerHTML = "";
        chat.acceptAnswer(code).catch(err => {
          errEl.innerHTML = `<div class="p2p-error">${escapeHtml(err.message)}</div>`;
          completeBtn.disabled = false;
          completeBtn.textContent = "Complete connection";
        });
      });

      cancelBtn.addEventListener("click", () => renderSetup());
    }

    function renderCreatorGenerating() {
      setStatus("waiting", "Waiting");
      innerEl.innerHTML = `
        <div class="p2p-setup">
          <span class="p2p-spinner"></span>
          <p style="margin-top:14px;">Generating offer code…</p>
        </div>
      `;
    }

    /* ---- JOINER FLOW ---- */
    function renderJoinerStep1() {
      innerEl.innerHTML = `
        <div class="p2p-steps">
          <p style="font-size:13px;color:var(--muted);margin:0 0 18px;">
            Paste the offer code you received from the other person, then generate an answer code to send back.
          </p>
          <div class="p2p-step">
            <div class="p2p-step-label"><span class="p2p-step-num">1</span>Paste the offer code from your peer</div>
            <textarea class="signal-box" id="offerPasteBox" placeholder="Paste offer code here…"></textarea>
          </div>
          <div style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" id="genAnswerBtn">Generate answer</button>
            <button class="p2p-reset" id="cancelJoiner" style="margin-top:0;">Cancel</button>
          </div>
          <div id="p2pErrJoiner"></div>
        </div>
      `;
      const offerBox = document.getElementById("offerPasteBox");
      const genBtn = document.getElementById("genAnswerBtn");
      const cancelBtn = document.getElementById("cancelJoiner");
      const errEl = document.getElementById("p2pErrJoiner");

      genBtn.addEventListener("click", () => {
        const code = offerBox.value.trim();
        if (!code) { errEl.innerHTML = `<div class="p2p-error">Paste the offer code first.</div>`; return; }
        genBtn.disabled = true;
        genBtn.textContent = "Generating…";
        errEl.innerHTML = "";
        setStatus("connecting", "Connecting");
        chat.acceptOffer(code).then(answerCode => {
          renderJoinerStep2(answerCode);
        }).catch(err => {
          errEl.innerHTML = `<div class="p2p-error">${escapeHtml(err.message)}</div>`;
          genBtn.disabled = false;
          genBtn.textContent = "Generate answer";
          setStatus("idle", "Idle");
        });
      });

      cancelBtn.addEventListener("click", () => renderSetup());
    }

    function renderJoinerStep2(answerCode) {
      innerEl.innerHTML = `
        <div class="p2p-steps">
          <p style="font-size:13px;color:var(--muted);margin:0 0 18px;">
            Send this answer code back to your peer. Once they paste it and complete the connection, you'll both be connected.
          </p>
          <div class="p2p-step">
            <div class="p2p-step-label"><span class="p2p-step-num">2</span>Copy your answer code &amp; send it back</div>
            <div class="signal-row">
              <textarea class="signal-box" id="answerCodeBox" readonly>${answerCode}</textarea>
              <button class="signal-copy" id="copyAnswer">Copy</button>
            </div>
          </div>
          <div style="margin-top:8px;font-size:13px;color:var(--muted);display:flex;align-items:center;gap:8px;">
            <span class="p2p-spinner"></span> Waiting for peer to complete connection…
          </div>
          <button class="p2p-reset" id="cancelJoiner2" style="margin-top:14px;">Cancel</button>
        </div>
      `;
      const copyBtn = document.getElementById("copyAnswer");
      const answerBox = document.getElementById("answerCodeBox");
      const cancelBtn = document.getElementById("cancelJoiner2");
      copyBtn.addEventListener("click", () => copyCode(copyBtn, answerBox));
      cancelBtn.addEventListener("click", () => renderSetup());
    }

    /* ---- IDLE SETUP SCREEN ---- */
    function renderSetup() {
      chat.destroy();
      setStatus("idle", "Idle");
      innerEl.innerHTML = `
        <div class="discuss-thread">
          <div class="p2p-setup">
            <p>Connect directly with another person — no server, no account. Your messages travel peer-to-peer.</p>
            <div class="p2p-setup-btns">
              <button class="btn btn-primary btn-sm" id="btnCreate">Create connection</button>
              <button class="btn btn-ghost btn-sm"   id="btnJoin">Join connection</button>
            </div>
          </div>
        </div>
        <div class="discuss-note" style="margin-top:14px;">
          ${icon("info")}
          <span>Uses WebRTC. Works between two tabs on the same machine or between two devices on the same network. Copy-paste the codes to connect.</span>
        </div>
      `;
      document.getElementById("btnCreate").addEventListener("click", () => {
        renderCreatorGenerating();
        chat.createOffer().then(offerCode => {
          renderCreatorStep1(offerCode);
        }).catch(() => {
          renderSetup();
        });
      });
      document.getElementById("btnJoin").addEventListener("click", () => {
        renderJoinerStep1();
      });
    }

    /* ---- Instantiate P2PChat ---- */
    const chat = new P2PChat({
      onStateChange: function (state) {
        const labels = { idle: "Idle", waiting: "Waiting", connecting: "Connecting…", connected: "Connected", disconnected: "Disconnected" };
        setStatus(state, labels[state] || state);
        if (state === "connected") {
          renderChatThread(false);
        } else if (state === "disconnected") {
          // If we were in chat, show disconnected state
          const chatWrap = document.getElementById("p2pChatWrap");
          if (chatWrap) {
            renderChatThread(true);
          }
        }
      },
      onMessage: function (m) {
        appendMessage(m);
      },
      onError: function (msg) {
        const errEls = document.querySelectorAll("#p2pErrCreator, #p2pErrJoiner");
        if (errEls.length) {
          errEls.forEach(el => { el.innerHTML = `<div class="p2p-error">${escapeHtml(msg)}</div>`; });
        } else {
          showToast("P2P error: " + msg);
        }
      }
    });
    _activeChatInstance = chat;

    /* Initial render */
    renderSetup();
  }

  /* -------------------- Search overlay -------------------- */
  const searchOverlay = document.getElementById("searchOverlay");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");

  function openSearch(inline) {
    if (!inline) {
      searchOverlay.classList.add("open");
      document.body.style.overflow = "hidden";
      setTimeout(() => searchInput.focus(), 60);
    }
    runSearch("");
  }
  function closeSearch() {
    searchOverlay.classList.remove("open");
    document.body.style.overflow = "";
    searchInput.value = "";
  }
  function runSearch(q) {
    q = q.trim().toLowerCase();
    let results;
    if (!q) {
      results = ARTICLES.slice(0, 6);
    } else {
      results = ARTICLES.filter(a => {
        return a.title.toLowerCase().includes(q)
          || a.teaser.toLowerCase().includes(q)
          || a.tags.some(t => t.toLowerCase().includes(q))
          || catById(a.category).label.toLowerCase().includes(q);
      });
    }
    if (!results.length) {
      searchResults.innerHTML = `<div class="search-empty">No results for "${escapeHtml(q)}" — try a different word or browse by category.</div>`;
      return;
    }
    searchResults.innerHTML = results.map(a => `
      <div class="search-result" data-nav="article" data-id="${a.id}">
        <div>
          <div class="sr-title">${escapeHtml(a.title)}</div>
          <div class="sr-cat">${catById(a.category).label}</div>
        </div>
        ${icon("arrow")}
      </div>`).join("");
  }

  searchInput.addEventListener("input", e => runSearch(e.target.value));
  document.getElementById("searchClose").addEventListener("click", closeSearch);
  searchOverlay.addEventListener("click", e => { if (e.target === searchOverlay) closeSearch(); });
  document.addEventListener("keydown", e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); }
    if (e.key === "Escape" && searchOverlay.classList.contains("open")) closeSearch();
  });
  searchResults.addEventListener("click", e => {
    const target = e.target.closest("[data-nav]");
    if (!target) return;
    closeSearch();
  });

  /* -------------------- Modals (legal pages) -------------------- */
  const modalOverlay = document.getElementById("modalOverlay");
  const modalPanel = document.getElementById("modalPanel");
  const LEGAL = {
    privacy: {
      title: "Privacy Policy",
      body: `
        <h3>What INDEX stores</h3>
        <p>INDEX runs entirely in your browser. We do not operate a server that logs your visits, and there is no account system. The only data saved is stored locally on your device via your browser's local storage: your theme preference (light or dark), articles you save to your library, and any discussion notes you add on the Discussion preview panel.</p>
        <h3>What we don't collect</h3>
        <ul>
          <li>No personal information, names, or email addresses</li>
          <li>No analytics tracking of individual reading behavior</li>
          <li>No cookies used for advertising or cross-site tracking</li>
          <li>No content is transmitted to any server — everything renders from local, static data</li>
        </ul>
        <h3>Local storage and your control</h3>
        <p>Because all preference data lives in your browser, clearing your browser's site data for INDEX permanently removes it. Nothing is recoverable from our end, because we never had a copy.</p>
        <h3>Future features</h3>
        <p>The Discussion panel is a preview of a planned peer-to-peer system. When that system ships, this policy will be updated in advance to describe exactly what, if anything, is shared with other readers before the feature is enabled.</p>
        <h3>Changes to this policy</h3>
        <p>We'll update the date below whenever this policy changes and will not make material changes without clearly noting them here.</p>
      `
    },
    terms: {
      title: "Terms of Use",
      body: `
        <h3>Using INDEX</h3>
        <p>INDEX is provided as a free, static reference resource. You're welcome to read, share links to, and reference INDEX articles for personal, educational, and non-commercial use, provided you credit INDEX and link back where practical.</p>
        <h3>Accuracy</h3>
        <p>We take sourcing seriously and cite primary or authoritative references for every article, but knowledge evolves and occasional errors are possible. INDEX is provided "as is," without warranty of completeness or fitness for a particular purpose. If you spot an error, please let us know via the Contact link in the footer.</p>
        <h3>Acceptable use</h3>
        <ul>
          <li>Do not scrape or republish the full dataset in bulk without permission</li>
          <li>Do not use the Discussion preview to post spam, harassment, or unlawful content</li>
          <li>Do not attempt to interfere with the normal operation of the site</li>
        </ul>
        <h3>Intellectual property</h3>
        <p>Article text, structure, and design are © INDEX Knowledge Project unless otherwise noted. Cited third-party sources remain the property of their respective publishers.</p>
        <h3>Changes</h3>
        <p>We may update these terms as the product evolves, particularly as new features like peer-to-peer discussions move from preview to production.</p>
      `
    },
    cookies: {
      title: "Cookie Policy",
      body: `
        <p>INDEX does not use cookies for advertising, tracking, or analytics. The only client-side storage in use is your browser's local storage, which functions similarly to a cookie but is never transmitted to a server — it stays on your device and is only ever read by this site, in this browser.</p>
        <h3>What's stored locally</h3>
        <ul>
          <li><strong>Theme preference</strong> — whether you're viewing INDEX in light or dark mode</li>
          <li><strong>Library</strong> — the list of articles you've chosen to save</li>
          <li><strong>Discussion drafts</strong> — notes you've added to the local Discussion preview</li>
        </ul>
        <p>You can clear all of this at any time by clearing your browser's site data for this domain.</p>
      `
    },
    accessibility: {
      title: "Accessibility Statement",
      body: `
        <p>INDEX aims to meet WCAG 2.1 AA guidelines. The site is built with semantic HTML, visible keyboard focus states, sufficient color contrast in both light and dark themes, and respects your operating system's reduced-motion setting.</p>
        <h3>Ongoing work</h3>
        <p>Accessibility is an ongoing process rather than a one-time checklist. If you encounter a barrier using INDEX with a screen reader, keyboard navigation, or any assistive technology, please tell us via the Contact link — reports like this directly shape what we prioritize fixing next.</p>
      `
    },
    contact: {
      title: "Contact",
      body: `
        <p>INDEX is a small, independent project. The fastest way to reach us for corrections, source disputes, or accessibility issues is through the feedback channels linked in the footer.</p>
        <p>For press or partnership inquiries, please include "INDEX" in your subject line so it doesn't get lost.</p>
      `
    }
  };
  function openModal(key) {
    const data = LEGAL[key];
    if (!data) return;
    modalPanel.innerHTML = `
      <button class="modal-close" id="modalCloseBtn" aria-label="Close">${icon("close")}</button>
      <h2>${data.title}</h2>
      <div class="modal-updated">Last updated August 2026</div>
      ${data.body}
    `;
    modalOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
    document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
  }
  function closeModal() {
    modalOverlay.classList.remove("open");
    document.body.style.overflow = "";
  }
  modalOverlay.addEventListener("click", e => { if (e.target === modalOverlay) closeModal(); });

  /* -------------------- Reveal-on-scroll -------------------- */
  let observer;
  function observeReveals() {
    if (observer) observer.disconnect();
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(el => el.classList.add("in"));
      return;
    }
    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(el => observer.observe(el));
  }

  /* -------------------- Card navigation binding -------------------- */
  function bindCardNav() {
    document.querySelectorAll("[data-nav]").forEach(el => {
      if (el.__bound) return;
      el.__bound = true;
      el.addEventListener("click", (e) => {
        const type = el.getAttribute("data-nav");
        const id = el.getAttribute("data-id");
        if (type === "home") { e.preventDefault(); location.hash = "#/"; }
        else if (type === "category") { e.preventDefault(); location.hash = `#/category/${id}`; }
        else if (type === "article") { e.preventDefault(); location.hash = `#/article/${id}`; }
        else if (type === "random") {
          e.preventDefault();
          const pick = ARTICLES[Math.floor(Math.random() * ARTICLES.length)];
          location.hash = `#/article/${pick.id}`;
        }
        else if (type === "search") { e.preventDefault(); openSearch(); }
      });
      if (el.getAttribute("role") === "link") {
        el.addEventListener("keydown", e => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); el.click(); }
        });
      }
    });
  }

  /* -------------------- Router -------------------- */
  function route() {
    destroyActiveChat(); // clean up any active P2P session when navigating
    const hash = location.hash.replace(/^#/, "") || "/";
    const parts = hash.split("/").filter(Boolean);
    updateActiveNav(hash);

    if (parts.length === 0) {
      renderHome();
    } else if (parts[0] === "category" && parts[1]) {
      renderCategory(parts[1]);
    } else if (parts[0] === "article" && parts[1]) {
      renderArticle(parts[1]);
    } else if (parts[0] === "search") {
      renderSearchPage();
    } else if (parts[0] === "library") {
      renderLibrary();
    } else if (parts[0] === "about") {
      renderAbout();
    } else {
      renderNotFound();
    }
    app.classList.remove("page-enter");
    void app.offsetWidth;
    app.classList.add("page-enter");
    closeMobileNav();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function updateActiveNav(hash) {
    document.querySelectorAll(".nav-links a[data-hash]").forEach(a => {
      const target = a.getAttribute("data-hash");
      a.classList.toggle("active", hash === target || (target !== "/" && hash.startsWith(target)));
    });
  }

  window.addEventListener("hashchange", route);

  /* -------------------- Mobile nav -------------------- */
  const navLinks = document.getElementById("navLinks");
  const navToggle = document.getElementById("navToggle");
  function closeMobileNav() { navLinks.classList.remove("open"); }
  navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));

  /* -------------------- Global bindings -------------------- */
  document.getElementById("themeToggle").addEventListener("click", toggleTheme);
  document.getElementById("searchTrigger").addEventListener("click", openSearch);
  document.querySelectorAll("[data-legal]").forEach(el => {
    el.addEventListener("click", (e) => { e.preventDefault(); openModal(el.getAttribute("data-legal")); });
  });
  document.getElementById("year").textContent = new Date().getFullYear();

  /* -------------------- Init -------------------- */
  initTheme();
  route();
  document.addEventListener("click", e => {
    // Delegate any future dynamically-added data-nav elements not yet bound
    if (e.target.closest("[data-nav]")) bindCardNav();
  }, true);

})();
