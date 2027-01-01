(() => {
  const root = document.documentElement;
  const theme = document.getElementById('theme');
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let manual = root.hasAttribute("data-manual");
  function applyTheme(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', String(dark));
    theme.title = root.lang === 'hi'
      ? (dark ? 'लाइट मोड चुनें' : 'डार्क मोड चुनें')
      : (dark ? 'Switch to light mode' : 'Switch to dark mode');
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
  const language = document.getElementById('language');
  const translations = Array.from(document.querySelectorAll('[data-hi]'), element => {
    const key = element.tagName === 'META' ? 'content' : 'textContent';
    return {element, key, english: element[key]};
  });
  const brandIcon = document.querySelector('.brand img');
  const marks = {code: brandIcon.getAttribute('src'), en: 'assets/mark-en.svg', hi: 'assets/mark-hi.svg'};
  const original = document.querySelector('main');
  const code = buildCodeView(original);
  function setLanguage(value) {
    const hindi = value === 'hi';
    language.value = ['en', 'hi'].includes(value) ? value : 'code';
    root.lang = hindi ? 'hi' : 'en';
    brandIcon.src = marks[language.value];
    const next = language.value === 'code' ? code : original;
    if (!next.isConnected) document.querySelector('main').replaceWith(next);
    for (const {element, key, english} of translations) {
      element[key] = hindi ? element.dataset.hi : english;
    }
    language.setAttribute('aria-label', hindi ? 'भाषा' : 'Language');
    nav.setAttribute('aria-label', hindi ? 'मुख्य नेविगेशन' : 'Main');
    menu.setAttribute('aria-label', hindi ? 'मेन्यू' : 'Navigation menu');
    theme.setAttribute('aria-label', hindi ? 'डार्क मोड' : 'Dark mode');
    document.querySelector('#resume iframe').title = hindi ? 'अमन त्यागी का रिज़्यूमे (अंग्रेज़ी में)' : 'Aman Tyagi resume';
    applyTheme(root.dataset.theme === 'dark');
  }
  let preferred = 'code';
  try { preferred = localStorage.getItem('portfolioView') || 'code'; } catch {}
  setLanguage(preferred);
  language.addEventListener('change', () => {
    const section = Array.from(document.querySelectorAll('main section, #message')).reverse()
      .find(item => item.getBoundingClientRect().top <= 100);
    setLanguage(language.value);
    if (section && window.scrollY > 80) {
      document.getElementById(section.id).scrollIntoView({behavior: 'instant'});
    }
    try { localStorage.setItem('portfolioView', language.value); } catch {}
  });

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
  const inquiry = document.getElementById('inquiry');
  const note = inquiry.elements.message;
  note.addEventListener('input', () => note.setCustomValidity(''));
  inquiry.addEventListener('submit', event => {
    event.preventDefault();
    if (!note.value.trim()) {
      note.setCustomValidity(root.lang === 'hi' ? 'अपना संदेश लिखें।' : 'Please enter a message.');
      note.reportValidity();
      return;
    }
    const fields = new FormData(inquiry);
    const subject = fields.get('subject').trim() || 'Portfolio inquiry';
    const body = [
      fields.get('message').trim(), '',
      fields.get('name').trim(), fields.get('email').trim()
    ].join('\n').replace(/\r?\n/g, '\r\n');
    inquiry.querySelector('[role="status"]').hidden = false;
    window.location.href = inquiry.action + '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  });

  document.querySelector('footer time').textContent = new Date().getFullYear();
})();
