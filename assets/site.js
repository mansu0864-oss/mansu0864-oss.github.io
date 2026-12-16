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
    }
  });
})();
