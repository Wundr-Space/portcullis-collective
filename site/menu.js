(function () {
  var header = document.querySelector('header');
  var button = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (!header || !button || !nav) return;

  function setOpen(open) {
    header.classList.toggle('menu-open', open);
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  button.addEventListener('click', function () {
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });

  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && header.classList.contains('menu-open')) {
      setOpen(false);
      button.focus();
    }
  });

  window.matchMedia('(min-width: 721px)').addEventListener('change', function (m) {
    if (m.matches) setOpen(false);
  });
})();
