(() => {
  'use strict';

  const RELEASE = {
    version: '1.6.0',
    portable: {"file":"Aura-1.6.0-portable.exe","size":103879437,"sha":"6f3b2ff2d68032f9cbb4ac76140e5a30f4e2192cda44d0d0e79d3f626ab8f031","url":"https://github.com/v3exx1in/Aura/releases/download/Aura/Aura-1.6.0-portable.exe"},
    setup: {"file":"Aura-1.6.0-Setup.exe","size":114265277,"sha":"063c5d1b99418bf178ae02103e892815c60360a1f40bd1fd50204ae9c5039f8e","url":"https://github.com/v3exx1in/Aura/releases/download/Aura/Aura-1.6.0-Setup.exe"},
  };

  const FEATURES = [
    {
      tag: { ru: 'Ctrl+Б', en: 'Ctrl+B' }, tagClass: 'tag-green',
      ru: { title: 'Шорткаты на любой раскладке', desc: 'Ctrl+Б работает как Ctrl+B, даже когда включена русская раскладка: клавиши читаются по физическому коду.', foot: 'Управление' },
      en: { title: 'Shortcuts on any keyboard layout', desc: 'Ctrl+Б works like Ctrl+B even with a Russian layout active — shortcuts follow physical key codes, not letters.', foot: 'Controls' },
    },
    {
      tag: { ru: '5 шагов', en: '5 steps' }, tagClass: 'tag-gold',
      ru: { title: 'Своя тема за 5 шагов', desc: 'Пошаговый конструктор: готовый пресет, фон, панели, текст, акцент. Всё меняется вживую и сохраняется.', foot: 'Кастомизация' },
      en: { title: 'Your own theme in 5 steps', desc: 'A step-by-step builder: preset, background, chrome, text, accent. Every change previews live and gets saved.', foot: 'Customization' },
    },
    {
      tag: { ru: 'FX', en: 'FX' }, tagClass: 'tag-blue',
      ru: { title: 'Снег, дождь и листья', desc: 'Атмосфера прямо в окне браузера: снег, дождь или осенние листья. Интенсивность — ползунком.', foot: 'Атмосфера' },
      en: { title: 'Snow, rain and autumn leaves', desc: 'Ambient weather right inside the window: snow, rain or falling leaves, with an intensity slider.', foot: 'Atmosphere' },
    },
    {
      tag: { ru: 'hold ←', en: 'hold ←' }, tagClass: 'tag-violet',
      ru: { title: 'История по зажатию стрелки', desc: 'Зажми «Назад» или «Вперёд» — выпадет список всех прошлых и будущих страниц вкладки.', foot: 'Навигация' },
      en: { title: 'Hold an arrow for full history', desc: 'Press and hold Back or Forward to drop down every past and upcoming page of the tab.', foot: 'Navigation' },
    },
    {
      tag: { ru: 'vibe', en: 'vibe' }, tagClass: 'tag-gold',
      ru: { title: 'Украшения и неоновая рамка', desc: 'Сердечки, звёзды и другие глифы на новой вкладке, свечение по краю окна и своё приветствие.', foot: 'Кастомизация' },
      en: { title: 'Decorations and a glow frame', desc: 'Hearts, stars and other glyphs on the new tab, an edge glow around the window and a custom greeting.', foot: 'Customization' },
    },
    {
      tag: { ru: 'Ctrl+Shift+S', en: 'Ctrl+Shift+S' }, tagClass: 'tag-green',
      ru: { title: 'Скриншот и копия ссылки', desc: 'Снимок страницы сразу в папку «Изображения» и копирование адреса одной комбинацией.', foot: 'Инструменты' },
      en: { title: 'Screenshot and copy link', desc: 'Save the page as a PNG straight into Pictures, or copy the current address with one shortcut.', foot: 'Tools' },
    },
    {
      tag: { ru: 'DPAPI', en: 'DPAPI' }, tagClass: 'tag-violet',
      ru: { title: 'Пароли под защитой Windows', desc: 'Менеджер паролей шифрует хранилище через DPAPI: в файле нет открытых паролей.', foot: 'Приватность' },
      en: { title: 'Passwords sealed by Windows', desc: 'The password manager encrypts its vault with DPAPI — no plaintext passwords ever touch the disk.', foot: 'Privacy' },
    },
    {
      tag: { ru: '1.6.0', en: '1.6.0' }, tagClass: 'tag-blue',
      ru: { title: 'Зум колёсиком мыши', desc: 'Зажми Ctrl и крути колесо: вверх — крупнее, вниз — мельче. Работает и на странице, и поверх интерфейса.', foot: 'Новое' },
      en: { title: 'Ctrl + mouse wheel zoom', desc: 'Hold Ctrl and scroll: up zooms in, down zooms out. Works inside the page and over the browser UI.', foot: 'New' },
    },
    {
      tag: { ru: 'tabs', en: 'tabs' }, tagClass: 'tag-green',
      ru: { title: 'Вкладки как в Chrome', desc: 'Перетаскивай, закрепляй, заглушай, ищи по названию — и все вкладки восстановятся после перезапуска.', foot: 'Вкладки' },
      en: { title: 'Tabs like Chrome', desc: 'Drag, pin, mute and search tabs — and every open tab comes back after a restart.', foot: 'Tabs' },
    },
    {
      tag: { ru: 'auto', en: 'auto' }, tagClass: 'tag-gold',
      ru: { title: 'Встроенные обновления', desc: 'Кнопка «Обновить» проверяет фид, сверяет SHA-256 и сама ставит новую версию.', foot: 'Обновления' },
      en: { title: 'Built-in updates', desc: 'The Update button checks the feed, verifies SHA-256 and installs the new version for you.', foot: 'Updates' },
    },
  ];

  const I18N = {
    ru: {
      title: 'Aura — aura-maxxing браузер для Windows',
      desc: 'Aura — браузер с плавными анимациями, своими темами, снегом и дождём на фоне и шорткатами на любой раскладке. Скачать бесплатно для Windows 10/11.',
      ver: 'v1.6.0 · Windows',
      heroHi: 'привет, я',
      heroLede: 'браузер, который максит ауру: плавные анимации, твои цвета, снег и дождь на фоне — и при этом открывает любые сайты.',
      pillDownload: 'Скачать',
      pillFeatures: 'Что умеет',
      themeLight: 'Светлая',
      themeDark: 'Тёмная',
      langSwitch: 'English',
      dlTitle: 'Скачать Aura 1.6.0 для Windows',
      dlSub: 'Windows 10/11 · x64 · сборка от 21 декабря 2026. Установщик или портативная версия — выбирай, что удобнее.',
      tagPortable: 'portable',
      tagInstaller: 'installer',
      dlPortableDesc: 'Один exe без установки: распакуй в любую папку и запускай. Идеально, чтобы попробовать.',
      dlInstallerDesc: 'Установит Aura в систему, добавит ярлыки на рабочий стол и в меню «Пуск», с деинсталлятором.',
      dlGo: 'Скачать',
      dlFine: 'Сборка без цифровой подписи, поэтому SmartScreen может спросить подтверждение: «Подробнее» → «Всё равно запустить». Файлы лежат в GitHub Releases — сайт скачивает их прямо оттуда. Контрольные суммы — в <a href="downloads/SHA256SUMS.txt" download>SHA256SUMS.txt</a>.',
      dlNoUrl: 'Ссылка на скачивание ещё не настроена: запусти node scripts/site-release.mjs --repo ВЛАДЕЛЕЦ/РЕПО',
      scroll: 'Прокрути вниз',
      featTitle: 'Что умеет Aura',
      howTitle: 'Как начать за минуту',
      steps: '<li><span class="step-n">1</span><span>Скачай <b>portable</b> или <b>Setup</b> в блоке выше — файлы лежат в GitHub Releases.</span></li><li><span class="step-n">2</span><span>Запусти exe. Если SmartScreen предупредит о неизвестном издателе, нажми «Подробнее» → «Всё равно запустить».</span></li><li><span class="step-n">3</span><span>Нажми «Сделать браузером по умолчанию» на стартовой вкладке Aura — и пользуйся. Обновления встроены: кнопка «Обновить» сама скачает новую версию.</span></li>',
      toTop: 'наверх ↑',
      sizeUnit: 'МБ',
    },
    en: {
      title: 'Aura — the aura-maxxing browser for Windows',
      desc: 'Aura is a browser with silky animations, custom theme builder, ambient snow and rain, and shortcuts on any keyboard layout. Free download for Windows 10/11.',
      ver: 'v1.6.0 · Windows',
      heroHi: "hi, i'm",
      heroLede: 'the aura-maxxing browser: silky animations, your own colors, snow and rain in the background — and it still opens every website.',
      pillDownload: 'Download',
      pillFeatures: 'Features',
      themeLight: 'Light',
      themeDark: 'Dark',
      langSwitch: 'Русский',
      dlTitle: 'Download Aura 1.6.0 for Windows',
      dlSub: 'Windows 10/11 · x64 · built December 21, 2026. Grab the installer or the portable build — whichever you like.',
      tagPortable: 'portable',
      tagInstaller: 'installer',
      dlPortableDesc: 'A single exe with no installation: unpack it anywhere and run. Perfect for a quick spin.',
      dlInstallerDesc: 'Installs Aura for your user, adds desktop and Start menu shortcuts, and ships an uninstaller.',
      dlGo: 'Download',
      dlFine: 'The build is not code-signed, so SmartScreen may ask for confirmation: "More info" → "Run anyway". The files live in GitHub Releases and the site downloads them straight from there. Checksums live in <a href="downloads/SHA256SUMS.txt" download>SHA256SUMS.txt</a>.',
      dlNoUrl: 'The download link is not configured yet: run node scripts/site-release.mjs --repo OWNER/REPO',
      scroll: 'Scroll down',
      featTitle: 'What Aura can do',
      howTitle: 'Up and running in a minute',
      steps: '<li><span class="step-n">1</span><span>Grab <b>portable</b> or <b>Setup</b> in the block above — the files are hosted on GitHub Releases.</span></li><li><span class="step-n">2</span><span>Run the exe. If SmartScreen warns about an unknown publisher, click "More info" → "Run anyway".</span></li><li><span class="step-n">3</span><span>Hit "Make default browser" on the Aura new tab and you are set. Updates are built in: the Update button fetches new versions itself.</span></li>',
      toTop: 'back to top ↑',
      sizeUnit: 'MB',
    },
  };

  const root = document.documentElement;
  const $ = (sel) => document.querySelector(sel);
  const store = {
    get(key, fallback) { try { const v = localStorage.getItem(key); return v == null ? fallback : v; } catch { return fallback; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { /* ignore */ } },
  };

  let lang = store.get('aura-site-lang', '');
  if (lang !== 'ru' && lang !== 'en') {
    const nav = (navigator.language || 'en').toLowerCase();
    lang = nav.startsWith('ru') ? 'ru' : 'en';
  }
  let theme = store.get('aura-site-theme', 'dark');
  if (theme !== 'dark' && theme !== 'light') theme = 'dark';

  const fmtSize = (bytes) => {
    const mb = bytes / 1048576;
    const text = mb.toFixed(1);
    return `${lang === 'ru' ? text.replace('.', ',') : text} ${I18N[lang].sizeUnit}`;
  };

  function renderFeatures() {
    const grid = $('#featGrid');
    if (!grid) return;
    grid.innerHTML = '';
    for (const f of FEATURES) {
      const t = f[lang];
      const el = document.createElement('div');
      el.className = 'mini feat';
      const top = document.createElement('div');
      top.className = 'mini-top';
      const title = document.createElement('span');
      title.className = 'mini-title';
      title.textContent = t.title;
      const tag = document.createElement('span');
      tag.className = `tag ${f.tagClass}`;
      tag.textContent = f.tag[lang];
      top.append(title, tag);
      const desc = document.createElement('p');
      desc.className = 'muted small';
      desc.textContent = t.desc;
      const foot = document.createElement('div');
      foot.className = 'feat-foot';
      foot.textContent = t.foot;
      el.append(top, desc, foot);
      grid.appendChild(el);
    }
  }

  function releaseUrl(info) {
    if (info.url) return info.url;
    const host = location.hostname;
    if (host.endsWith('.github.io')) {
      const owner = host.slice(0, -'.github.io'.length);
      const repo = location.pathname.split('/').filter(Boolean)[0] || `${owner}.github.io`;
      return `https://github.com/${owner}/${repo}/releases/download/v${RELEASE.version}/${info.file}`;
    }
    // Plain-http hosting is the local preview / LAN server, which streams the exes from dist/.
    if (location.protocol === 'http:') return `downloads/${info.file}`;
    return '';
  }

  function renderDownloads() {
    const rows = [['portable', RELEASE.portable], ['setup', RELEASE.setup]];
    for (const [key, info] of rows) {
      const el = document.querySelector(`[data-dl-meta="${key}"]`);
      if (el) {
        const shortSha = info.sha ? `sha256 ${info.sha.slice(0, 8)}…` : 'sha256';
        el.textContent = `${fmtSize(info.size)} · ${shortSha}`;
        if (info.sha) el.title = `${info.file}\n${info.size} bytes\nsha256 ${info.sha}`;
      }
      const card = document.querySelector(`[data-dl="${key}"]`);
      if (!card) continue;
      const url = releaseUrl(info);
      if (url) {
        card.href = url;
        card.removeAttribute('role');
      } else {
        card.href = '#';
      }
    }
  }

  function applyLang(next) {
    lang = next === 'en' ? 'en' : 'ru';
    const dict = I18N[lang];
    root.lang = lang;
    document.title = dict.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', dict.desc);
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (typeof dict[key] === 'string') el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (typeof dict[key] === 'string') el.innerHTML = dict[key];
    });
    const langLabel = $('#langLabel');
    if (langLabel) langLabel.textContent = dict.langSwitch;
    const themeLabel = $('#themeLabel');
    if (themeLabel) themeLabel.textContent = theme === 'dark' ? dict.themeLight : dict.themeDark;
    renderFeatures();
    renderDownloads();
  }

  function applyTheme(next, persist = true) {
    theme = next === 'light' ? 'light' : 'dark';
    root.dataset.theme = theme;
    if (persist) store.set('aura-site-theme', theme);
    const themeLabel = $('#themeLabel');
    if (themeLabel) themeLabel.textContent = theme === 'dark' ? I18N[lang].themeLight : I18N[lang].themeDark;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#050c15' : '#e9f1f7');
    snow.setColors(theme);
  }

  /* ---------- snow + stars ---------- */

  const snow = (() => {
    const canvas = $('#snow');
    const ctx = canvas ? canvas.getContext('2d') : null;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let flakes = [];
    let stars = [];
    let W = 0;
    let H = 0;
    let dpr = 1;
    let raf = 0;
    let running = false;
    let colors = { flake: '255,255,255', star: '190,225,255' };
    const rand = (a, b) => a + Math.random() * (b - a);

    function setColors(mode) {
      colors = mode === 'light'
        ? { flake: '58,110,155', star: '40,95,145' }
        : { flake: '255,255,255', star: '190,225,255' };
      if (!running) draw(0);
    }

    function seed() {
      const count = Math.max(36, Math.min(120, Math.round((W * H) / 16000)));
      flakes = Array.from({ length: count }, () => ({
        x: rand(0, W),
        y: rand(0, H),
        r: rand(0.7, 2.6),
        vy: rand(0.22, 0.85),
        vx: rand(-0.22, 0.34),
        phase: rand(0, Math.PI * 2),
        wob: rand(0.4, 1.4),
        a: rand(0.22, 0.82),
      }));
      stars = Array.from({ length: Math.round(count * 0.55) }, () => ({
        x: rand(0, W),
        y: rand(0, H * 0.72),
        r: rand(0.5, 1.25),
        phase: rand(0, Math.PI * 2),
        speed: rand(0.4, 1.3),
      }));
    }

    function resize() {
      if (!canvas || !ctx) return;
      W = window.innerWidth;
      H = window.innerHeight;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      if (!running) draw(0);
    }

    function draw(t) {
      if (!ctx) return;
      ctx.clearRect(0, 0, W, H);
      const ts = t / 1000;
      for (const st of stars) {
        const tw = 0.35 + 0.35 * Math.sin(ts * st.speed + st.phase);
        ctx.beginPath();
        ctx.fillStyle = `rgba(${colors.star},${(tw * 0.55).toFixed(3)})`;
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const f of flakes) {
        const x = f.x + Math.sin(ts * f.wob + f.phase) * 14;
        const y = f.y;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${colors.flake},${f.a.toFixed(3)})`;
        ctx.arc(x, y, f.r, 0, Math.PI * 2);
        ctx.fill();
        if (f.r > 1.9) {
          ctx.beginPath();
          ctx.fillStyle = `rgba(${colors.flake},${(f.a * 0.16).toFixed(3)})`;
          ctx.arc(x, y, f.r * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function step(t) {
      if (!running) return;
      const ts = t / 1000;
      for (const f of flakes) {
        f.y += f.vy;
        f.x += f.vx;
        if (f.y - 8 > H) { f.y = -8; f.x = rand(0, W); }
        if (f.x < -20) f.x = W + 12;
        if (f.x > W + 20) f.x = -12;
      }
      draw(t);
      raf = requestAnimationFrame(step);
    }

    function start() {
      if (!canvas || !ctx) return;
      if (reduce.matches) {
        running = false;
        draw(0);
        return;
      }
      if (running) return;
      running = true;
      raf = requestAnimationFrame(step);
    }

    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    if (canvas && ctx) {
      resize();
      window.addEventListener('resize', resize, { passive: true });
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) stop();
        else start();
      });
      if (reduce.addEventListener) {
        reduce.addEventListener('change', () => {
          stop();
          if (reduce.matches) draw(0);
          else start();
        });
      }
      start();
    }

    return { setColors };
  })();

  /* ---------- downloads: link to the GitHub Release assets ---------- */

  function initDownloads() {
    document.querySelectorAll('[data-dl]').forEach((card) => {
      card.addEventListener('click', (e) => {
        const info = RELEASE[card.dataset.dl];
        if (info && releaseUrl(info)) return;
        e.preventDefault();
        const box = document.querySelector(`[data-dl-progress="${card.dataset.dl}"]`);
        const status = box && box.querySelector('.dl-status');
        if (box) box.hidden = false;
        if (status) status.textContent = I18N[lang].dlNoUrl;
        card.classList.add('dl-error');
      });
    });
  }

  /* ---------- aura cursor ---------- */

  function initCursor() {
    const el = $('#cursor');
    if (!el) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ring = el.querySelector('.cursor-ring');
    const dot = el.querySelector('.cursor-dot');
    const linkSel = 'a, button';
    let x = -100, y = -100, rx = -100, ry = -100;
    let raf = 0;
    let seen = false;
    const place = (node, px, py) => { node.style.transform = `translate3d(${px}px, ${py}px, 0)`; };
    function frame() {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      place(dot, x, y);
      place(ring, rx, ry);
      raf = requestAnimationFrame(frame);
    }
    function pulse(px, py) {
      const p = document.createElement('span');
      p.className = 'cursor-pulse';
      p.style.left = `${px}px`;
      p.style.top = `${py}px`;
      p.addEventListener('animationend', () => p.remove());
      el.appendChild(p);
    }
    const isLink = (target) => !!(target && target.closest && target.closest(linkSel));
    root.classList.add('has-cursor');
    window.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      if (!seen) {
        seen = true;
        rx = x;
        ry = y;
        el.classList.add('on');
      }
      el.classList.toggle('is-link', isLink(e.target));
      if (!raf) raf = requestAnimationFrame(frame);
    }, { passive: true });
    window.addEventListener('pointerover', (e) => {
      if (e.pointerType === 'mouse' || e.pointerType === undefined) el.classList.toggle('is-link', isLink(e.target));
    }, { passive: true });
    window.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      el.classList.add('is-down');
      pulse(e.clientX, e.clientY);
    });
    window.addEventListener('pointerup', () => el.classList.remove('is-down'));
    window.addEventListener('blur', () => el.classList.remove('is-down'));
    document.addEventListener('mouseleave', () => el.classList.remove('on'));
    document.addEventListener('mouseenter', () => { if (seen) el.classList.add('on'); });
  }

  /* ---------- reveal on scroll ---------- */

  function initReveal() {
    const items = Array.from(document.querySelectorAll('.reveal'));
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });
    items.forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i, 4) * 55}ms`;
      io.observe(el);
    });
  }

  /* ---------- wire up ---------- */

  root.dataset.theme = theme;
  snow.setColors(theme);
  applyLang(lang);
  applyTheme(theme, false);

  const themeBtn = $('#themeToggle');
  if (themeBtn) themeBtn.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));
  const langBtn = $('#langToggle');
  if (langBtn) langBtn.addEventListener('click', () => {
    const next = lang === 'ru' ? 'en' : 'ru';
    store.set('aura-site-lang', next);
    applyLang(next);
  });

  initCursor();
  initDownloads();
  initReveal();
})();
