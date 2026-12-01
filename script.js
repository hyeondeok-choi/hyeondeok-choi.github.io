/* Minimal interactions: theme toggle (dark default) + active section in nav. */
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#FFFFFF' : '#0D1117');
    if (btn) btn.setAttribute('aria-label', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
  }
  apply(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  if (btn) {
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      apply(next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  // GitHub link: on <username>.github.io, point it to github.com/<username>; stay hidden elsewhere (e.g. local preview).
  var gh = document.getElementById('link-github');
  var m = /^([a-z0-9-]+)\.github\.io$/i.exec(location.hostname);
  if (gh && m) { gh.href = 'https://github.com/' + m[1]; gh.hidden = false; }

  // Highlight the nav link of the section currently in view.
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__links a'));
  if (!('IntersectionObserver' in window) || !links.length) return;
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (a) { a.classList.remove('is-active'); });
      var a = byId[entry.target.id];
      if (a) a.classList.add('is-active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(byId).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) observer.observe(el);
  });
})();
