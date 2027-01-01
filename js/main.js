(() => {
  const root = document.documentElement;
  const theme = document.getElementById('theme');
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let manual = root.hasAttribute("data-manual");
  function applyTheme(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', String(dark));
    theme.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
  }
  applyTheme(manual ? root.dataset.theme === 'dark' : system.matches);
  system.addEventListener('change', event => {
    if (!manual) applyTheme(event.matches);
  });
  theme.addEventListener('click', () => {
    manual = true;
    applyTheme(root.dataset.theme !== 'dark');
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  });

  const menu = document.getElementById('menu');
  const nav = document.querySelector('nav');
  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
  });
  document.querySelector('footer time').textContent = new Date().getFullYear();
})();
