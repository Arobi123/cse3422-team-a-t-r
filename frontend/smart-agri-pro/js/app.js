/* ==========================================================================
   CropSense — Shared App Controller (Nav, Theme, i18n, Store, Open-Meteo)
   ========================================================================== */

(function () {
  const STORE_KEYS = {
    lang: 'cs_lang',
    theme: 'cs_theme',
    user: 'cs_user',
    history: 'cs_crop_history',
    scans: 'cs_scans',
    requests: 'cs_requests',
    customCrops: 'cs_custom_crops',
    wxCache: 'cs_weather_cache'
  };

  /* Minimal Crisp Inline SVG Icons */
  const ICONS = {
    sprout: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>',
    sun: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
    globe: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    phone: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    volume: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    leaf: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    cloud: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',
    shield: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    users: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
  };

  /* Storage helpers */
  function getJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  }
  function setJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  /* Language */
  function getLang() {
    return localStorage.getItem(STORE_KEYS.lang) || 'bn';
  }
  function t(key) {
    const dict = window.CROPSENSE_I18N?.[getLang()] || {};
    return dict[key] || window.CROPSENSE_I18N?.en?.[key] || key;
  }
  function toBnNum(val) {
    if (getLang() !== 'bn') return String(val);
    const digits = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
    return String(val).replace(/[0-9]/g, d => digits[d]);
  }
  function applyI18n() {
    const lang = getLang();
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val) el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      const val = t(key);
      if (val) el.innerHTML = val;
    });
    document.querySelectorAll('[data-lang-label]').forEach(el => {
      el.textContent = lang === 'bn' ? 'EN' : 'বাংলা';
    });
    window.dispatchEvent(new CustomEvent('cropsense:langchange', { detail: { lang } }));
  }
  function toggleLang() {
    const next = getLang() === 'bn' ? 'en' : 'bn';
    localStorage.setItem(STORE_KEYS.lang, next);
    applyI18n();
  }

  /* Theme */
  function initTheme() {
    const saved = localStorage.getItem(STORE_KEYS.theme);
    const theme = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  }
  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(STORE_KEYS.theme, next);
    document.querySelectorAll('[data-theme-btn]').forEach(btn => {
      btn.innerHTML = next === 'dark' ? ICONS.sun : ICONS.moon;
    });
  }

  /* Auth Session */
  function getUser() {
    return getJSON(STORE_KEYS.user, {
      name: 'রফিকুল ইসলাম',
      phone: '01712345678',
      role: 'farmer',
      division: 'dhaka',
      landType: 'medium',
      farmSize: '2.5',
      isDemo: true
    });
  }
  function setUser(u) { setJSON(STORE_KEYS.user, u); }
  function logout() {
    localStorage.removeItem(STORE_KEYS.user);
    location.href = 'index.html';
  }

  /* Shared Header & Footer Injection */
  function renderChrome() {
    const header = document.getElementById('appHeader');
    const footer = document.getElementById('appFooter');
    const page = document.body.dataset.page || '';
    const user = getUser();
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const initials = (user.name || 'CS').split(/\s+/).slice(0, 2).map(s => s[0]).join('').toUpperCase();

    if (header) {
      const links = [
        { href: 'crop.html', id: 'crop', key: 'navCrop', icon: ICONS.sprout },
        { href: 'disease.html', id: 'disease', key: 'navDisease', icon: ICONS.leaf },
        { href: 'weather.html', id: 'weather', key: 'navWeather', icon: ICONS.cloud },
        { href: 'expert.html', id: 'expert', key: 'navExpert', icon: ICONS.users },
        { href: 'admin.html', id: 'admin', key: 'navAdmin', icon: ICONS.shield }
      ];
      header.innerHTML = `
        <header class="site-header">
          <div class="container nav-inner">
            <a class="brand" href="crop.html">
              <span class="brand-mark">${ICONS.sprout}</span>
              <span class="brand-text">
                <span class="brand-title" data-i18n="brandName"></span>
                <span class="brand-sub" data-i18n="brandSub"></span>
              </span>
            </a>
            <nav class="nav-links" id="navLinks" aria-label="Main navigation">
              ${links.map(l => `<a href="${l.href}" class="${page === l.id ? 'active' : ''}">${l.icon}<span data-i18n="${l.key}"></span></a>`).join('')}
            </nav>
            <div class="nav-actions">
              <button type="button" class="icon-btn" id="voiceBtn" title="${t('voiceTip')}" aria-label="${t('voiceTip')}">${ICONS.volume}</button>
              <button type="button" class="lang-toggle" data-lang-btn aria-label="Switch language">${ICONS.globe}<span data-lang-label>EN</span></button>
              <button type="button" class="icon-btn" data-theme-btn aria-label="Toggle color theme">${isDark ? ICONS.sun : ICONS.moon}</button>
              <a href="index.html" class="user-chip" title="${t('navLogin')}">
                <span class="user-avatar">${initials || 'F'}</span>
                <span class="user-name">${escapeHTML((user.name || '').split(' ')[0])}</span>
              </a>
              <button type="button" class="icon-btn nav-toggle" id="navToggle" aria-label="Toggle menu">${ICONS.menu}</button>
            </div>
          </div>
          <div class="header-accent"></div>
        </header>`;

      document.getElementById('navToggle')?.addEventListener('click', () => {
        document.getElementById('navLinks')?.classList.toggle('open');
      });
      document.getElementById('voiceBtn')?.addEventListener('click', speakSummary);
    }

    if (footer) {
      footer.innerHTML = `
        <div class="container">
          <div class="helpline-bar no-print">
            <div>
              <strong data-i18n="helplineTitle"></strong>
              <div class="text-sm muted" data-i18n="helplineDesc"></div>
            </div>
            <a class="btn-call" href="tel:16123">${ICONS.phone}<span data-i18n="helplineBtn"></span></a>
          </div>
        </div>
        <footer class="site-footer mt-4">
          <div class="container footer-inner">
            <div>
              <strong data-i18n="footerCredit"></strong>
              <div class="text-xs mt-1" data-i18n="demoNotice"></div>
            </div>
            <div class="footer-links">
              <a href="index.html" data-i18n="navLogin"></a>
              <a href="crop.html" data-i18n="navCrop"></a>
              <a href="disease.html" data-i18n="navDisease"></a>
              <a href="weather.html" data-i18n="navWeather"></a>
              <a href="admin.html" data-i18n="navAdmin"></a>
            </div>
          </div>
        </footer>`;
    }

    /* Bind global toggles (works on auth page too) */
    document.querySelectorAll('[data-lang-btn]').forEach(btn => btn.onclick = toggleLang);
    document.querySelectorAll('[data-theme-btn]').forEach(btn => btn.onclick = toggleTheme);
  }

  /* Toast */
  function toast(msg, type = 'info') {
    let wrap = document.querySelector('.toast-container');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'toast-container';
      document.body.appendChild(wrap);
    }
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(10px)';
      setTimeout(() => el.remove(), 250);
    }, 3200);
  }

  /* Web Speech Read-Aloud Helper (addresses README accessibility goal) */
  function speakSummary() {
    if (!('speechSynthesis' in window)) {
      toast(getLang() === 'bn' ? 'এই ব্রাউজার ভয়েস সমর্থন করে না।' : 'Speech synthesis is not supported in this browser.', 'warn');
      return;
    }
    window.speechSynthesis.cancel();
    const h1 = document.querySelector('h1')?.textContent?.trim() || '';
    const lead = document.querySelector('.page-hero p, .auth-hero-lead')?.textContent?.trim() || '';
    const utt = new SpeechSynthesisUtterance(`${h1}. ${lead}`);
    utt.lang = getLang() === 'bn' ? 'bn-BD' : 'en-US';
    utt.rate = 0.95;
    window.speechSynthesis.speak(utt);
    toast(getLang() === 'bn' ? 'পৃষ্ঠার সারসংক্ষেপ শোনানো হচ্ছে...' : 'Reading page summary aloud...');
  }

  /* HTML Escape */
  function escapeHTML(str) {
    return String(str ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
  }

  /* Live Open-Meteo Weather API with 15-min cache & graceful offline fallback */
  function weatherLabel(code, lang) {
    const map = {
      0: ['পরিষ্কার আকাশ', 'Clear Sky', '☀️'],
      1: ['প্রায় পরিষ্কার', 'Mainly Clear', '🌤️'],
      2: ['আংশিক মেঘলা', 'Partly Cloudy', '⛅'],
      3: ['মেঘলা আকাশ', 'Overcast', '☁️'],
      45: ['কুয়াশাচ্ছন্ন', 'Foggy', '🌫️'],
      48: ['ঘন কুয়াশা', 'Dense Fog', '🌫️'],
      51: ['হালকা গুঁড়ি বৃষ্টি', 'Light Drizzle', '🌦️'],
      61: ['হালকা বৃষ্টি', 'Light Rain', '🌧️'],
      63: ['মাঝারি বৃষ্টি', 'Moderate Rain', '🌧️'],
      65: ['ভারী বৃষ্টি', 'Heavy Rain', '⛈️'],
      80: ['বৃষ্টির ঝাপটা', 'Rain Showers', '🌦️'],
      95: ['বজ্রবৃষ্টি', 'Thunderstorm', '⛈️']
    };
    const match = map[code] || (code >= 60 ? map[61] : code >= 45 ? map[45] : map[2]);
    return { text: lang === 'bn' ? match[0] : match[1], icon: match[2] };
  }

  async function fetchWeather(divisionId) {
    const divs = window.CROPSENSE_DATA.divisions;
    const div = divs.find(d => d.id === divisionId) || divs[0];
    const cache = getJSON(STORE_KEYS.wxCache, {});
    const cached = cache[div.id];
    if (cached && Date.now() - cached.ts < 15 * 60 * 1000) {
      return { ...cached.data, division: div, live: cached.live, cached: true };
    }
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${div.lat}&longitude=${div.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&hourly=temperature_2m,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max&timezone=Asia%2FDhaka`;
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      cache[div.id] = { ts: Date.now(), data, live: true };
      setJSON(STORE_KEYS.wxCache, cache);
      return { ...data, division: div, live: true };
    } catch {
      /* Graceful realistic fallback if offline */
      const now = new Date();
      const dailyDates = Array.from({ length: 7 }, (_, i) => {
        const d = new Date(now.getTime() + i * 86400000);
        return d.toISOString().slice(0, 10);
      });
      const baseT = div.defaultTemp;
      const fallback = {
        current: {
          temperature_2m: baseT,
          apparent_temperature: baseT + 1.2,
          relative_humidity_2m: div.defaultHumidity,
          precipitation: 0,
          wind_speed_10m: 9.4,
          weather_code: 2
        },
        hourly: {
          time: Array.from({ length: 24 }, (_, i) => `${String((now.getHours() + i) % 24).padStart(2, '0')}:00`),
          temperature_2m: Array.from({ length: 24 }, (_, i) => +(baseT - 3 + Math.sin(i / 3.8) * 4.5).toFixed(1)),
          precipitation_probability: Array.from({ length: 24 }, (_, i) => (i % 5 === 0 ? 25 : 10))
        },
        daily: {
          time: dailyDates,
          weather_code: [2, 1, 0, 61, 2, 1, 0],
          temperature_2m_max: [baseT + 2, baseT + 3, baseT + 2, baseT, baseT + 1, baseT + 2, baseT + 3],
          temperature_2m_min: [baseT - 7, baseT - 6, baseT - 7, baseT - 5, baseT - 6, baseT - 7, baseT - 6],
          precipitation_probability_max: [15, 10, 5, 65, 25, 10, 5],
          precipitation_sum: [0, 0, 0, 8.2, 1.4, 0, 0]
        }
      };
      return { ...fallback, division: div, live: false };
    }
  }

  /* Export Public API */
  window.CropSense = {
    KEYS: STORE_KEYS,
    ICONS,
    getJSON,
    setJSON,
    getLang,
    t,
    toBnNum,
    applyI18n,
    toggleLang,
    toggleTheme,
    getUser,
    setUser,
    logout,
    toast,
    escapeHTML,
    weatherLabel,
    fetchWeather,
    speakSummary,
    getAllCrops() {
      const custom = getJSON(STORE_KEYS.customCrops, []);
      return [...window.CROPSENSE_DATA.crops, ...custom];
    },
    getScans() {
      const saved = getJSON(STORE_KEYS.scans, null);
      if (saved) return saved;
      setJSON(STORE_KEYS.scans, window.CROPSENSE_DATA.seedScans);
      return window.CROPSENSE_DATA.seedScans;
    },
    getRequests() {
      const saved = getJSON(STORE_KEYS.requests, null);
      if (saved) return saved;
      setJSON(STORE_KEYS.requests, window.CROPSENSE_DATA.seedRequests);
      return window.CROPSENSE_DATA.seedRequests;
    }
  };

  initTheme();
  document.addEventListener('DOMContentLoaded', () => {
    renderChrome();
    applyI18n();
  });
})();
