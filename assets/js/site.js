(function () {
  var root = document.documentElement;
  var toggle = document.getElementById('nav-toggle');
  var header = document.getElementById('site-header');

  // Full-screen menu
  function setMenu(open) {
    root.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', function () {
    setMenu(!root.classList.contains('menu-open'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });
  // Close the menu if the window grows back to the desktop layout
  window.addEventListener('resize', function () {
    if (getComputedStyle(toggle).display === 'none') setMenu(false);
  });

  // The header tightens slightly once the page is scrolled
  function onScroll() { header.classList.toggle('is-shrunk', window.scrollY > 0); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Tabs on the problem pages
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.problem-tab'));
  function selectTab(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
      document.getElementById(t.getAttribute('aria-controls')).style.display = on ? 'block' : 'none';
    });
  }
  tabs.forEach(function (t) { t.addEventListener('click', function () { selectTab(t); }); });
  if (tabs.length) selectTab(tabs[0]);
})();
