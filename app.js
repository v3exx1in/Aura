(() => {
  'use strict';

  // scripts/site-release.mjs rewrites this block after every build.
  const RELEASE = {
    version: '2.0.0',
    portable: {"file":"Solis-2.0.0-portable.exe","size":103755784,"sha":"5844b2bac9aecfc2226ee89341e6b81357c174db5d66ed178fc9434e202570ca","url":"https://github.com/v3exx1in/Solis/releases/download/v2.0.0/Solis-2.0.0-portable.exe"},
    setup: {"file":"Solis-2.0.0-Setup.exe","size":113922635,"sha":"be10c7c3d539a407b060c2b08b0e2fad6bd695cee48dd35181e43a7b9ef16516","url":"https://github.com/v3exx1in/Solis/releases/download/v2.0.0/Solis-2.0.0-Setup.exe"},
  };

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------- the day ---------- */

  // Hour -> sky. Deeper than in the browser, so white text stays readable.
  const SKY = [
    [0, '#070b1f', '#111a3d', '#27305f', '#0a0f24'],
    [5, '#0c1230', '#2b2450', '#55365f', '#0d1026'],
    [6.5, '#1c2350', '#7a3f63', '#b8573f', '#1b1230'],
    [9, '#16366c', '#2a5b92', '#3d6f9c', '#142c4c'],
    [13, '#123a72', '#1f5a96', '#2f6ea8', '#123252'],
    [16.5, '#1b356b', '#4a5288', '#7f5f7c', '#1a2548'],
    [18.5, '#1f2152', '#7d3a60', '#b4523f', '#1a1130'],
    [20.5, '#0f1536', '#2d2654', '#4d3660', '#0e1028'],
    [24, '#070b1f', '#111a3d', '#27305f', '#0a0f24'],
  ];
  const mix = (a, b, t) => `rgb(${[1, 3, 5].map((i) => { const x = parseInt(a.slice(i, i + 2), 16); return Math.round(x + (parseInt(b.slice(i, i + 2), 16) - x) * t); }).join()})`;
  const root = document.documentElement;
  const slider = $('#time');
  const wins = $$('#heroWin img');
  let shown = 7;

  function paint(h) {
    const H = h % 24;
    const i = Math.max(1, SKY.findIndex((s) => s[0] >= H));
    const [a, b] = [SKY[i - 1], SKY[i]];
    const t = (H - a[0]) / (b[0] - a[0]);
    ['top', 'mid', 'low', 'hill'].forEach((k, n) => root.style.setProperty(`--${k}`, mix(a[n + 1], b[n + 1], t)));
    const day = H >= 6 && H < 18.5;
    root.style.setProperty('--stars', clamp(H < 12 ? (6 - H) / 1.5 : (H - 18.8) / 1.8, 0, 1));
    root.style.setProperty('--orb', day ? '#ffc968' : '#dbe0f5');
    const min = Math.floor(H * 60);
    $('#clock').textContent = `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;
    $('#sunlet').style.marginLeft = `calc(${(clamp((h - 6) / 24, 0, 1) * 100).toFixed(2)}% - ${(clamp((h - 6) / 24, 0, 1) * 16).toFixed(1)}px)`;
  }

  // The hero follows the slider, the rest of the page follows the scroll.
  function target() {
    const hero = $('.hero').offsetHeight * 0.55;
    if (scrollY < hero) return Number(slider.value);
    const end = root.scrollHeight - innerHeight;
    return 8.5 + clamp((scrollY - hero) / (end - hero), 0, 1) * 21.7; // ends at the next dawn
  }

  function heroTime() {
    const h = Number(slider.value);
    const at = [7, 12, 18.5, 23];
    wins.forEach((img, n) => { if (n) img.style.opacity = clamp((h - at[n - 1]) / (at[n] - at[n - 1]) * 1.6 - 0.3, 0, 1); });
    const p = h < 18.5 ? (h - 6) / 12.5 : (h - 18.5) / 9;
    const sun = $('#sun');
    sun.style.left = `${clamp(p, 0, 1) * 100}%`;
    sun.style.top = `${26 - Math.sin(clamp(p, 0, 1) * Math.PI) * 27}%`;
  }

  let raf = 0;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  function tick() {
    const goal = target();
    const gap = goal - shown;
    shown = still.matches || Math.abs(gap) < 0.02 ? goal : shown + gap * 0.16;
    paint(shown);
    raf = shown === goal ? 0 : requestAnimationFrame(tick);
  }
  const wake = () => { raf ||= requestAnimationFrame(tick); };
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', wake);
  slider.addEventListener('input', () => { heroTime(); wake(); });
  const rnd = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
  $('#stars').innerHTML = Array.from({ length: 80 }, (_, n) => `<i style="left:${(rnd(n + 1) * 100).toFixed(1)}%;top:${(rnd(n + 200) * 70).toFixed(1)}%;opacity:${(0.35 + rnd(n + 400) * 0.6).toFixed(2)}"></i>`).join('');

  /* ---------- scenes and comparisons ---------- */

  const SCENES = [['solstice', '#c2657d', '#ffb56b'], ['daybreak', '#5fa4df', '#c4e4f4'], ['campfire', '#8a3b22', '#ff9648'], ['stargazer', '#141c46', '#8b7bff'], ['hanami', '#b3608f', '#ffc4dc'], ['undergrowth', '#2f5a3f', '#5ee6b0'], ['terminal', '#0c0c0e', '#c8ff3d'], ['classic', '#6d5cff', '#c8ff3d']];
  const nameOf = (s) => (s === 'classic' ? 'Classic Aura' : s[0].toUpperCase() + s.slice(1));
  $('#chips').innerHTML = SCENES.map(([s, a, b]) => `<button type="button" id="scene-${s}" aria-pressed="${s === 'hanami'}"><i style="background:linear-gradient(135deg,${a} 50%,${b} 50%)"></i>${nameOf(s)}</button>`).join('');
  $('#chips').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const s = b.id.slice(6);
    $$('#chips button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    $('#sceneImg').src = `assets/shots/${s}.jpg`;
    $('#sceneImg').alt = nameOf(s);
  });
  $$('.cmp input').forEach((i) => {
    const set = () => i.parentElement.style.setProperty('--p', `${i.value}%`);
    i.addEventListener('input', set);
    set();
  });

  /* ---------- languages ---------- */

  const MORE = [
    ['Таймер фокуса', 'Пока он идёт, отвлекающие сайты из твоего списка не открываются.', 'Focus timer', 'While it runs, the distracting sites on your list stay closed.'],
    ['Задачи, заметки, погода', 'Живут прямо на новой вкладке.', 'To-dos, notes, weather', 'Right there on the new tab.'],
    ['Приватное окно', 'История и вкладки не сохраняются, данные сайтов исчезают вместе с окном.', 'Private window', 'No history or saved tabs, and site data goes away with the window.'],
    ['Умная адресная строка', 'Считает 12*(3+4) и понимает короткие команды: !yt, !w, !gh.', 'A clever address bar', 'It works out 12*(3+4) and knows shortcuts such as !yt, !w and !gh.'],
    ['Ctrl+Б тоже работает', 'Горячие клавиши не зависят от раскладки.', 'Any keyboard layout', 'Shortcuts work even when the keyboard is set to Russian.'],
    ['Пароли под защитой Windows', 'Хранилище зашифровано ключом твоей учётной записи.', 'Passwords sealed by Windows', 'The vault is encrypted with the key of your Windows account.'],
    ['Видео в отдельном окне', 'Поверх других программ, скорость тоже меняется.', 'Pop-out video', 'It floats above other apps, and you can change the speed.'],
    ['Страница в PDF', 'Или на печать, или перевод на твой язык.', 'Page to PDF', 'Or print it, or translate it.'],
    ['Снег, лепестки, светлячки', 'Семь эффектов поверх окна, с ползунком.', 'Snow, petals, fireflies', 'Seven effects over the window, with a slider.'],
  ];
  const EN = {
    get: 'Download', h1: 'The browser that follows the sun', lead: 'The sky on your new tab changes with the day outside. Everything else in Solis is yours to shape.',
    dlWin: 'Download for Windows', watch: 'Watch the film', free: 'Free, for Windows 10 and 11', drag: 'Move the sun',
    scH: 'Eight scenes, all yours to rework', scP: 'A scene changes everything at once: theme, wallpaper, effect and clock font. Then keep going: 10 themes, your own colors, roundness, density, tabs on top or on the side, custom CSS. Share the result as a single code.',
    rdH: 'F9 clears the clutter', rdP: 'Reader view keeps the text and pictures and hides banners, menus and side columns. Drag the edge to compare.',
    spH: 'Two pages in one window', spP: '<kbd>Ctrl</kbd> <kbd>\\</kbd> puts tabs side by side. Drag the divider, and the address bar belongs to the half you clicked.',
    shH: 'trackers stopped on a single page', shP: 'This is our own test page with twelve well-known trackers. Shield let none of them through. It works from a list of domains, so it will not remove ads inside YouTube. Sites ask separately for camera, microphone and location.',
    ntH: 'Sites stop glaring at night', ntP: 'Dark pages dim white sites even when the site has no dark mode of its own. Colors may be off on some sites, and then it is easy to switch off.',
    moH: 'And more, every day', fiH: 'One day in 22 seconds', fiP: 'The sky in the film is drawn by the same code as in the browser, and the windows are the real Solis.',
    dlH: 'New day, new browser', setT: 'Installer', setP: 'Shortcuts and a normal Windows uninstall. Right for almost everyone.', porT: 'Portable', porP: 'One file, nothing to install. Handy for a quick try.',
    soon: 'The 2.0.0 files are still being uploaded. For now the buttons lead to the releases page.',
    tip1: '<b>Windows shows a warning?</b> The build has no digital signature. Choose “More info”, then “Run anyway”.',
    tip2: '<b>Coming from Aura?</b> Close it before the first start. Solis copies your tabs, passwords, bookmarks and themes and leaves Aura as it is.',
    tip3: '<b>Check your file</b> against the <a href="downloads/SHA256SUMS.txt">SHA-256 checksums</a>.', rel: 'All versions', up: 'Back to top',
  };
  const RU = Object.fromEntries($$('[data-t]').map((e) => [e.dataset.t, e.innerHTML]));
  RU.get = 'Скачать';
  let lang = 'ru';
  function setLang(next) {
    lang = next;
    root.lang = lang;
    document.title = lang === 'ru' ? 'Solis: браузер, который живёт по солнцу' : 'Solis: the browser that follows the sun';
    $$('[data-t]').forEach((e) => { e.innerHTML = (lang === 'ru' ? RU : EN)[e.dataset.t]; });
    $('#lang').textContent = lang === 'ru' ? 'English' : 'Русский';
    $('#lang').lang = lang === 'ru' ? 'en' : 'ru';
    $('#more').innerHTML = MORE.map((m) => (lang === 'ru' ? m.slice(0, 2) : m.slice(2))).map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('');
    $$('[data-size]').forEach((e) => {
      const mb = (RELEASE[e.dataset.size].size / 1048576).toFixed(0);
      e.textContent = lang === 'ru' ? `${mb} МБ, версия ${RELEASE.version}` : `${mb} MB, version ${RELEASE.version}`;
    });
    wake();
  }
  $('#lang').addEventListener('click', () => {
    setLang(lang === 'ru' ? 'en' : 'ru');
    try { localStorage.setItem('solis-site-lang', lang); } catch { /* private mode */ }
  });
  let saved = null;
  try { saved = localStorage.getItem('solis-site-lang'); } catch { /* private mode */ }
  setLang(saved === 'ru' || saved === 'en' ? saved : /^(ru|uk|be|kk)/i.test(navigator.language) ? 'ru' : 'en');

  /* ---------- downloads ---------- */

  // Buttons lead to the releases page until GitHub confirms the file is there.
  fetch(`https://api.github.com/repos/v3exx1in/Solis/releases/tags/v${RELEASE.version}`)
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then(({ assets }) => {
      let missing = false;
      for (const kind of ['setup', 'portable']) {
        const file = assets.find((a) => a.name === RELEASE[kind].file && a.state === 'uploaded');
        if (!file) { missing = true; continue; }
        $$(`[data-dl="${kind}"]`).forEach((a) => { a.href = RELEASE[kind].url; });
      }
      $('#soon').hidden = !missing;
    })
    .catch(() => { /* the releases page still works */ });

  heroTime();
  shown = target();
  paint(shown);
})();
