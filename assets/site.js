(function () {
  var body = document.body;
  function q(sel) { return document.querySelector(sel); }
  function setDrawer(open) {
    body.classList.toggle('drawer-open', open);
    var d = document.getElementById('drawer');
    if (d) d.setAttribute('aria-hidden', open ? 'false' : 'true');
    var b = q('[data-drawer-open]');
    if (b) b.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  /* ---------- 헤더 돋보기 검색 버튼 (모든 페이지 공통) ---------- */
  var topActs = q('header.top .top-acts');
  var searchBtn = null;
  if (topActs && !q('.top-search-btn')) {
    var st = document.createElement('style');
    st.textContent =
      '.top-search-btn{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;flex:none;padding:0;border:1px solid var(--line,#E2DDD1);border-radius:12px;background:var(--card,#fff);color:var(--ink,#1B211C);cursor:pointer}' +
      '.top-search-btn:hover{border-color:var(--green2,var(--green,#1D3B2F))}' +
      '.top-search-btn:focus-visible{outline:2px solid var(--clay,#B56734);outline-offset:2px}' +
      '.ss-bar{display:block;border-top:1px solid var(--line,#E2DDD1);background:var(--bg,#F7F5F0);padding:10px 18px 12px}' +
      '.ss-bar[hidden]{display:none}' +
      '.ss-form{display:flex;align-items:center;gap:9px;max-width:1120px;margin:0 auto;height:46px;padding:0 8px 0 14px;border:1px solid var(--line,#E2DDD1);border-radius:999px;background:var(--card,#fff);color:var(--muted,#6B6C63);box-shadow:0 6px 18px rgba(15,24,18,.10)}' +
      '.ss-form:focus-within{border-color:var(--green,#1D3B2F);box-shadow:0 0 0 3px rgba(44,87,68,.18)}' +
      '.ss-form input{flex:1;min-width:0;height:100%;border:0;outline:0;background:none;font:inherit;font-size:15px;color:var(--ink,#1B211C);-webkit-appearance:none;appearance:none}' +
      '.ss-form input::placeholder{color:var(--muted,#6B6C63);opacity:1}' +
      '.ss-form input::-webkit-search-cancel-button,.ss-form input::-webkit-search-decoration{-webkit-appearance:none;display:none}' +
      '.ss-close{flex:none;width:32px;height:32px;padding:0;margin:0;border:0;border-radius:999px;background:none;color:var(--muted,#6B6C63);font-family:inherit;font-size:14px;line-height:1;cursor:pointer}' +
      '.ss-close:hover{background:var(--bg2,var(--bg-2,#EFEBE1))}' +
      '@media (max-width:480px){' +
        'header.top .top-in{gap:8px}' +
        'header.top .brand{font-size:14.5px}' +
        'header.top .brand small{display:none}' +
        'header.top .top-acts{gap:6px}' +
        'header.top .call-btn{padding:8px 10px;font-size:12px;gap:4px}' +
        'header.top .call-btn svg{width:13px;height:13px}' +
        'header.top .top-search-btn{width:36px;height:36px;border-radius:10px}' +
        'header.top .menu-btn{width:36px;height:36px;border-radius:10px}' +
      '}';
    document.head.appendChild(st);

    searchBtn = document.createElement('button');
    searchBtn.type = 'button';
    searchBtn.className = 'top-search-btn';
    searchBtn.setAttribute('aria-label', '제품 검색');
    searchBtn.setAttribute('aria-controls', 'siteSearchBar');
    searchBtn.setAttribute('aria-expanded', 'false');
    searchBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>';
    topActs.insertBefore(searchBtn, topActs.firstChild);

    var bar = document.getElementById('siteSearchBar');
    function ensureBar() {
      if (bar) return bar;
      var header = q('header.top');
      if (!header) return null;
      bar = document.createElement('div');
      bar.id = 'siteSearchBar';
      bar.className = 'ss-bar';
      bar.setAttribute('role', 'search');
      bar.hidden = true;
      bar.innerHTML = '<form class="ss-form" action="/" method="get">' +
        '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>' +
        '<input type="search" name="q" placeholder="제품 검색 — 초가정자, 공룡, 화분" aria-label="제품 검색" autocomplete="off" enterkeyhint="search">' +
        '<button type="button" class="ss-close" aria-label="검색 닫기">✕</button></form>';
      header.appendChild(bar);
      bar.querySelector('.ss-close').addEventListener('click', function () { setBar(false); });
      var bi = bar.querySelector('input');
      bi.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setBar(false); try { searchBtn.focus(); } catch (err) {} } });
      return bar;
    }
    function setBar(open) {
      var b = ensureBar();
      if (!b) return;
      b.hidden = !open;
      searchBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        var inp = b.querySelector('input');
        inp.value = '';
        setTimeout(function () { try { inp.focus(); } catch (err) {} }, 30);
      }
    }
    searchBtn.addEventListener('click', function () {
      if (typeof window.SHINK_OPEN_SEARCH === 'function') { window.SHINK_OPEN_SEARCH(); return; }
      var b = ensureBar();
      if (!b) return;
      setBar(b.hidden);
    });
    window.__shSetSearchBar = setBar;
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-drawer-open],[data-drawer-close]') : null;
    if (t) {
      if (t.hasAttribute('data-drawer-open')) {
        e.preventDefault();
        setDrawer(true);
      } else {
        setDrawer(false);
      }
      return;
    }
    var cm = q('.catmenu[open]');
    if (cm && !cm.contains(e.target)) cm.removeAttribute('open');
    if (body.classList.contains('drawer-open') && e.target.closest && e.target.closest('.drawer a')) setDrawer(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      setDrawer(false);
      var cm = q('.catmenu[open]');
      if (cm) cm.removeAttribute('open');
      if (typeof window.__shSetSearchBar === 'function') window.__shSetSearchBar(false);
    }
  });
})();
