/* ==========================================================================
   MonthlyStatement — Mobile App Logic (PWA + Capacitor Android APK)
   100% compatible with existing Firebase Firestore schema (monthlystatement-mm)
   ========================================================================== */
(() => {
  'use strict';

  // Firebase Configuration (preserved from existing MonthlyStatement project)
  const FIREBASE_CONFIG = {
    apiKey: "AIzaSyCVXCyr39RgVCcim6R-au6V02UB96Csuy8",
    authDomain: "monthlystatement-mm.firebaseapp.com",
    projectId: "monthlystatement-mm",
    appId: "1:258098056344:web:ef4ec9c79af9d1abfd14ed"
  };

  // Embedded ODM logo data URL (populated during build to prevent html2canvas CORS taint)
  const DEFAULT_LOGO = "data:image/png;base64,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";

  const $ = (id) => document.getElementById(id);
  const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const CUR = ['MMK', '¥', '₩'];
  const LB = { no: 'စဉ်', id: 'ID', name: 'အမည်', amt: 'ပမာဏ', cur: '¤', date: 'ရက်စွဲ', note: 'မှတ်ချက်' };

  // 10 Export Slip Sheet Themes (preserved exactly for visual parity)
  const TH = [
    ['မူလ အဖြူ', '#ffffff', '#ffffff', '#4a2a6a', '#f59a23', '#fdebd0', 'transparent', '#261a38'],
    ['အနက်ခေါင်းစီး', '#f4f4f4', '#f4f4f4', '#111111', '#1f9d55', '#e2f2e8', '#000000', '#ffffff'],
    ['ညပြာ', '#eef2fa', 'linear-gradient(180deg,#eef2fa,#dbe4f5)', '#14284b', '#d4af37', '#f7ecc4', '#0f1f3d', '#ffffff'],
    ['ရွှေရောင်', '#fffaf0', 'linear-gradient(135deg,#fffaf0,#f8e7bd)', '#8a6414', '#c9972b', '#f6e2ad', 'transparent', '#5c420c'],
    ['ကောင်းကင်ပြာ', '#f0f9ff', 'linear-gradient(180deg,#d9efff,#ffffff 45%,#e6f5ff)', '#1569a8', '#38a3e0', '#d3ecfb', 'transparent', '#0d3f66'],
    ['စိမ်းလန်း', '#f2fbf4', 'linear-gradient(135deg,#e1f5e5,#ffffff 50%,#e9f7d9)', '#23693c', '#6cbf4b', '#dcf0cf', 'transparent', '#174526'],
    ['ပန်းရောင်', '#fff3f7', 'linear-gradient(135deg,#ffe3ee,#ffffff 50%,#ffeef4)', '#a8325e', '#ee7aa3', '#fbd9e6', 'transparent', '#701b3c'],
    ['ခရမ်းနု', '#f6f2ff', 'linear-gradient(180deg,#ebe2ff,#ffffff 50%,#efe8ff)', '#53389e', '#9b7ae8', '#e4d9fc', 'transparent', '#35216b'],
    ['နေဝင်ချိန်', '#fff6ee', 'linear-gradient(160deg,#ffe0c7,#fff8f0 45%,#ffe3e3)', '#b4461f', '#ff8a3d', '#ffdfc2', 'transparent', '#7a2b0e'],
    ['ကော်ဖီ', '#faf6f0', 'linear-gradient(135deg,#efe3d3,#fdfaf6 55%,#eadbc6)', '#5a3e2b', '#a9744f', '#ecd9c0', '#3b281c', '#fff3e4']
  ];

  // App Theme Meta Colors for status bar
  const THEME_META = {
    navy: { light: '#0F2942', dark: '#0B1120' },
    emerald: { light: '#0A362C', dark: '#0B1120' },
    odm: { light: '#2D1B46', dark: '#0B1120' },
    slate: { light: '#18181B', dark: '#0B1120' }
  };

  // Runtime State
  const now = new Date();
  let y = Math.max(2026, now.getFullYear());
  let m = now.getFullYear() < 2026 ? 0 : now.getMonth();
  let lastMonth = m;
  let activeTab = 'statement'; // 'statement' | 'yearly' | 'export' | 'settings'
  let statementView = 'sheet'; // 'sheet' | 'cards'
  let chartCurIdx = 0;

  let edit = -1;
  let data = {};
  let set = { title: 'လစဉ်ငွေစာရင်း' };
  let col = null;
  let currentProjId = '';
  let projNames = {};
  let open = false;
  let view = '';
  let auto = false;
  let extraSig = '';
  let queue = Promise.resolve();
  const hist = [];
  const hideR = new Set();
  const hideC = new Set();

  const isNative = () => !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());

  // =========================================================================
  // Toast / Status Notifications
  // =========================================================================
  let toastTimer = null;
  function say(text, kind = 'ok') {
    const el = $('toast');
    const msg = $('msg');
    if (!text) {
      el.classList.remove('show');
      return;
    }
    msg.textContent = text;
    el.classList.remove('busy', 'err');
    if (kind === 'busy' || /နေပါတယ်/.test(text)) el.classList.add('busy');
    else if (kind === 'err' || /မရပါ|မသိမ်း|မှား|မမှန်|မဖျက်/.test(text)) el.classList.add('err');
    el.classList.add('show');
    clearTimeout(toastTimer);
    if (!el.classList.contains('busy')) {
      toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
    }
  }

  function showAuthAlert(text, isInfo = false) {
    const box = $('auth-alert');
    if (!text) {
      box.hidden = true;
      return;
    }
    box.textContent = text;
    box.classList.toggle('info', isInfo);
    box.hidden = false;
  }

  // =========================================================================
  // Appearance & Theme Controller (Light/Dark/Auto + 4 Fintech Palettes)
  // =========================================================================
  function isDarkActive(mode) {
    if (mode === 'dark') return true;
    if (mode === 'light') return false;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function applyAppearance(mode, palette) {
    const root = document.documentElement;
    const curMode = mode || root.dataset.mode || 'auto';
    const curPalette = palette || root.dataset.palette || 'navy';
    root.dataset.mode = curMode;
    root.dataset.palette = curPalette;
    try {
      localStorage.setItem('ms_mode', curMode);
      localStorage.setItem('ms_palette', curPalette);
    } catch (e) {}

    const dark = isDarkActive(curMode);
    const metaColor = (THEME_META[curPalette] || THEME_META.navy)[dark ? 'dark' : 'light'];
    const metaEl = $('meta-theme-color');
    if (metaEl) metaEl.content = metaColor;

    // Sync Settings controls
    document.querySelectorAll('#mode-seg button').forEach((b) =>
      b.classList.toggle('active', b.dataset.mode === curMode)
    );
    document.querySelectorAll('#palette-grid .palette-btn').forEach((b) =>
      b.classList.toggle('active', b.dataset.palette === curPalette)
    );

    // Sync Capacitor StatusBar if available
    try {
      const sb = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.StatusBar;
      if (sb) {
        sb.setBackgroundColor({ color: metaColor });
        sb.setStyle({ style: dark ? 'DARK' : 'LIGHT' });
      }
    } catch (e) {}
  }

  document.querySelectorAll('#mode-seg button').forEach((b) => {
    b.onclick = () => applyAppearance(b.dataset.mode, null);
  });
  document.querySelectorAll('#palette-grid .palette-btn').forEach((b) => {
    b.onclick = () => applyAppearance(null, b.dataset.palette);
  });
  $('quick-mode').onclick = () => {
    const dark = isDarkActive(document.documentElement.dataset.mode);
    applyAppearance(dark ? 'light' : 'dark', null);
  };
  applyAppearance(
    localStorage.getItem('ms_mode') || 'auto',
    localStorage.getItem('ms_palette') || 'navy'
  );

  // =========================================================================
  // Splash & Welcome Onboarding Carousel
  // =========================================================================
  let welcomeReturnToApp = false;
  let slideIdx = 0;

  function hideSplash() {
    const sp = $('splash');
    if (sp && !sp.classList.contains('fade-out')) {
      sp.classList.add('fade-out');
      setTimeout(() => { sp.hidden = true; }, 380);
    }
    try {
      const sc = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.SplashScreen;
      if (sc) sc.hide();
    } catch (e) {}
  }

  function updateSlideUI(idx) {
    slideIdx = Math.max(0, Math.min(2, idx));
    document.querySelectorAll('#w-dots button').forEach((d, i) =>
      d.classList.toggle('active', i === slideIdx)
    );
    $('w-next').textContent = slideIdx === 2
      ? (welcomeReturnToApp ? 'App သို့ ပြန်သွားမည်' : 'စတင်အသုံးပြုမည်')
      : 'ရှေ့ဆက်မည်';
  }

  function goToSlide(idx) {
    const track = $('w-track');
    const w = track.clientWidth;
    track.scrollTo({ left: idx * (w + 16), behavior: 'smooth' });
    updateSlideUI(idx);
  }

  $('w-track').addEventListener('scroll', () => {
    const track = $('w-track');
    const w = track.clientWidth || 1;
    const idx = Math.round(track.scrollLeft / (w + 16));
    if (idx !== slideIdx) updateSlideUI(idx);
  }, { passive: true });

  document.querySelectorAll('#w-dots button').forEach((b) => {
    b.onclick = () => goToSlide(+b.dataset.slide);
  });

  function finishWelcome() {
    try { localStorage.setItem('ms_welcomed', '1'); } catch (e) {}
    $('welcome').hidden = true;
    if (welcomeReturnToApp) {
      welcomeReturnToApp = false;
      $('app').hidden = false;
    } else {
      $('gate').hidden = false;
    }
  }

  $('w-skip').onclick = finishWelcome;
  $('w-next').onclick = () => {
    if (slideIdx < 2) goToSlide(slideIdx + 1);
    else finishWelcome();
  };

  $('show-welcome').onclick = () => {
    welcomeReturnToApp = false;
    $('gate').hidden = true;
    $('welcome').hidden = false;
    goToSlide(0);
  };
  $('replay-welcome').onclick = () => {
    welcomeReturnToApp = true;
    $('app').hidden = true;
    $('welcome').hidden = false;
    goToSlide(0);
  };

  // Auth mode tabs (Login / Sign Up) & password toggle
  let authMode = 'login';
  document.querySelectorAll('#auth-tabs button').forEach((b) => {
    b.onclick = () => {
      authMode = b.dataset.auth;
      document.querySelectorAll('#auth-tabs button').forEach((x) =>
        x.classList.toggle('active', x === b)
      );
      $('login').hidden = authMode !== 'login';
      $('signup').hidden = authMode !== 'signup';
      $('reset').hidden = authMode !== 'login';
      $('pw').autocomplete = authMode === 'login' ? 'current-password' : 'new-password';
      showAuthAlert('');
    };
  });
  $('pw-eye').onclick = () => {
    const inp = $('pw');
    inp.type = inp.type === 'password' ? 'text' : 'password';
  };

  // =========================================================================
  // Core Accounting Helpers (100% parity with original index.html)
  // =========================================================================
  const shown = (x, i) => $('hinc').checked || !hideR.has(i);
  const key = () => y + '-' + String(m + 1).padStart(2, '0');
  const rows = (k) => (data[k] && data[k].rows) || [];
  const noteCur = (n) =>
    /japan|ဂျပန်/i.test(n) ? '¥' :
    /korea|ကိုရီး/i.test(n) ? '₩' :
    /myanmar|မြန်မာ/i.test(n) ? 'MMK' : '';
  const curOf = (r) => noteCur(r.note || '') || (r.cur === 'K' ? 'MMK' : r.cur) || 'MMK';
  const tot = (a) => CUR.map((c) => a.reduce((s, r) => s + (curOf(r) === c ? r.amt : 0), 0));
  const fmt = (n) => n.toLocaleString('en-US');
  const norm = (v) => String(v || '').replace(/[၀-၉]/g, (d) => d.charCodeAt(0) - 4160).trim();
  const num = (v) => {
    const t = String(v || '').replace(/[၀-၉]/g, (d) => d.charCodeAt(0) - 4160).replace(/,/g, '').trim();
    return t && isFinite(t) ? Number(t) : NaN;
  };
  const isM = (k) => /^\d{4}-\d\d$/.test(k);
  const pid = (r) => norm(r.id || '') || 'n:' + (r.name || '').trim();
  const prevK = (k) => {
    const yr = +k.slice(0, 4);
    const mo = +k.slice(5);
    if (mo > 1) return yr + '-' + String(mo - 1).padStart(2, '0');
    return yr > 2026 ? (yr - 1) + '-12' : '';
  };
  const xs = (x) => JSON.stringify(Object.entries(x || {}).filter((e) => e[1]).sort());
  const lab = (k) => (set.labels || {})[k] || LB[k] || ((set.cols || []).find((c) => c.k === k) || {}).name || k;
  const keys = () => ['no', 'id', 'name', 'amt', 'cur', 'date', ...(set.cols || []).map((c) => c.k), 'note'];
  const val = (r, k) => (k === 'amt' ? fmt(r.amt) : k === 'cur' ? curOf(r) : k in LB ? r[k] : (r.x || {})[k] || '');

  function tr(cells, tag, nums) {
    const t = document.createElement('tr');
    cells.forEach((c, i) => {
      const d = document.createElement(tag || 'td');
      d.textContent = c;
      if (nums.includes(i)) d.className = 'n';
      t.append(d);
    });
    return t;
  }

  function theme() {
    const idx = TH[set.theme] ? set.theme : 0;
    const t = TH[idx];
    const s = $('sheet').style;
    ['--sbg', '--th', '--acc', '--tot', '--hb', '--ht'].forEach((v, i) => s.setProperty(v, t[i + 2]));
    $('theme').value = idx;
    document.querySelectorAll('#sheet-theme-grid .swatch-card').forEach((card, i) =>
      card.classList.toggle('active', i === idx)
    );
    return t;
  }

  // Build 10 visual sheet theme swatches
  const swatchGrid = $('sheet-theme-grid');
  TH.forEach((t, i) => {
    $('theme').add(new Option((i + 1) + '. ' + t[0], i));
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'swatch-card';
    btn.innerHTML =
      `<div class="swatch-preview" style="background:${t[2]};border-top:5px solid ${t[4]}">` +
        `<span class="swatch-bar" style="background:${t[3]}"></span>` +
        `<span class="swatch-bar" style="background:${t[5]}"></span>` +
      `</div>` +
      `<span class="swatch-name">${i + 1}. ${t[0]}</span>`;
    btn.onclick = () => setS({ theme: i });
    swatchGrid.append(btn);
  });
  $('theme').onchange = () => setS({ theme: +$('theme').value });

  // =========================================================================
  // Carry-Forward & Firestore Write Queue
  // =========================================================================
  function carry() {
    const dataYears = Object.keys(data).filter(isM).map((k) => +k.slice(0, 4));
    if (!dataYears.length) return;
    const minYr = Math.min(...dataYears);
    const maxYr = Math.max(...dataYears, y);
    for (let yr = minYr; yr <= maxYr; yr++) {
      for (let i = 1; i <= 12; i++) {
        const k = yr + '-' + String(i).padStart(2, '0');
        const pk = prevK(k);
        if (!pk) continue;
        const src = new Map();
        const doc = data[k] || { rows: [] };
        const skip = doc.skip || [];
        for (const r of rows(pk)) if (!src.has(pid(r))) src.set(pid(r), r);
        let changed = false;
        const a = [];
        for (const r of rows(k)) {
          const o = src.get(pid(r));
          if (r.c && !o && !r.amt && !r.date) { changed = true; continue; }
          if (r.c && o) {
            const n = { ...r, id: o.id || '', name: o.name, note: o.note || '', x: o.x || {}, cur: r.amt ? r.cur || 'MMK' : curOf(o) };
            if (n.id !== r.id || n.name !== r.name || n.note !== r.note || n.cur !== r.cur || xs(n.x) !== xs(r.x)) {
              changed = true;
              a.push(n);
              continue;
            }
          }
          a.push(r);
        }
        const have = new Set(a.map(pid));
        for (const [p, o] of src) {
          if (!have.has(p) && !skip.includes(p)) {
            changed = true;
            a.push({ id: o.id || '', name: o.name, amt: 0, date: '', note: o.note || '', cur: curOf(o), x: o.x || {}, c: 1 });
          }
        }
        if (changed) put(k, { ...doc, rows: a }, true);
      }
    }
  }

  function keepSkip(k, v) {
    const now_ = new Set(v.rows.map(pid));
    const before = new Set(rows(prevK(k)).map(pid));
    const skip = new Set((data[k] && data[k].skip) || []);
    for (const r of rows(k)) if (!now_.has(pid(r)) && before.has(pid(r))) skip.add(pid(r));
    now_.forEach((p) => skip.delete(p));
    return { ...v, skip: [...skip] };
  }

  function put(id, val_, quiet) {
    const c = col;
    if (!c) return Promise.resolve(false);
    if (!quiet && isM(id)) val_ = keepSkip(id, val_);
    if (!quiet) {
      hist.push({ c, id, prev: data[id] || { rows: [] } });
      if (hist.length > 50) hist.shift();
      $('undo').disabled = false;
    }
    data[id] = val_;
    say('သိမ်းနေပါတယ်…', 'busy');
    if (!quiet && isM(id)) carry();
    return (queue = queue.then(async () => {
      try {
        await c.doc(id).set(val_);
        say('အကောင့်ထဲ သိမ်းပြီးပါပြီ။', 'ok');
        return true;
      } catch (e) {
        say('မသိမ်းနိုင်ပါ။ အင်တာနက်ကို စစ်ပြီး ထပ်သိမ်းပါ။', 'err');
        return false;
      }
    }).then((ok) => {
      if (!$('tb').querySelector('input')) render();
      return ok;
    }));
  }

  const setS = (o) => {
    set = { ...set, ...o };
    put('settings', set);
    render();
  };

  function known(id) {
    id = norm(id);
    if (!id) return '';
    if (set.names && set.names['k' + id]) return set.names['k' + id];
    for (const k of Object.keys(data).sort().reverse()) {
      const r = rows(k).find((x) => norm(x.id) === id);
      if (r) return r.name;
    }
    return '';
  }

  function learn(id, name) {
    id = norm(id);
    if (!id || !name || (set.names && set.names['k' + id] === name)) return;
    set = { ...set, names: { ...set.names, ['k' + id]: name } };
    put('settings', set, true);
  }

  // =========================================================================
  // Tab Navigation & Sheet Slot Reparenting
  // =========================================================================
  function mountSheetTo(slotId) {
    const slot = $(slotId);
    const wrap = $('wrap');
    if (slot && wrap && wrap.parentElement !== slot) {
      slot.append(wrap);
    }
  }

  function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll('.nav-item').forEach((n) =>
      n.classList.toggle('active', n.dataset.tab === tab)
    );
    ['statement', 'yearly', 'export', 'settings'].forEach((t) => {
      $('tab-' + t).hidden = t !== tab;
    });

    if (tab === 'statement') {
      if (m < 0) m = lastMonth;
      mountSheetTo('statement-sheet-slot');
    } else if (tab === 'export') {
      mountSheetTo('export-sheet-slot');
    }

    updateFabVisibility();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function updateFabVisibility() {
    const hasProj = !!currentProjId;
    $('fab-add').hidden = !hasProj || activeTab !== 'statement' || m < 0 || open;
  }

  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.onclick = () => switchTab(btn.dataset.tab);
  });

  // Statement View Toggle (Sheet Table vs Mobile Cards)
  document.querySelectorAll('#view-toggle button').forEach((btn) => {
    btn.onclick = () => {
      statementView = btn.dataset.view;
      document.querySelectorAll('#view-toggle button').forEach((b) =>
        b.classList.toggle('active', b === btn)
      );
      $('sheet-view').hidden = statementView !== 'sheet';
      $('card-view').hidden = statementView !== 'cards';
    };
  });

  // Export Scope Toggle (Monthly vs Yearly)
  document.querySelectorAll('#export-scope button').forEach((btn) => {
    btn.onclick = () => {
      if (btn.dataset.scope === 'year') {
        if (m >= 0) lastMonth = m;
        m = -1;
      } else {
        m = lastMonth;
      }
      render();
    };
  });

  $('hero-export').onclick = () => {
    if (m < 0) m = lastMonth;
    switchTab('export');
  };
  $('yr-export-btn').onclick = () => {
    if (m >= 0) lastMonth = m;
    m = -1;
    switchTab('export');
  };

  // Yearly Chart Currency Switcher
  document.querySelectorAll('#chart-cur-pills button').forEach((btn) => {
    btn.onclick = () => {
      chartCurIdx = +btn.dataset.cur;
      document.querySelectorAll('#chart-cur-pills button').forEach((b) =>
        b.classList.toggle('active', b === btn)
      );
      renderYearly();
    };
  });

  // =========================================================================
  // Render Engine (Statement Hero, Cards, Slip Sheet, Yearly, Settings)
  // =========================================================================
  function fields() {
    for (const k of ['id', 'name', 'amt', 'cur', 'date', 'note']) {
      const span = $('f' + k).closest('.field').querySelector('span');
      if (span) span.textContent = k === 'cur' ? 'ငွေအမျိုးအစား' : lab(k);
    }
    const sig = JSON.stringify(set.cols || []);
    if (sig === extraSig) return;
    extraSig = sig;
    $('extra').textContent = '';
    (set.cols || []).forEach((c) => {
      const l = document.createElement('label');
      l.className = 'field full';
      const s = document.createElement('span');
      s.textContent = c.name;
      const i = document.createElement('input');
      i.className = 'input';
      i.id = 'x_' + c.k;
      l.append(s, i);
      $('extra').append(l);
    });
  }

  function renderCards(list) {
    const box = $('entry-list');
    box.textContent = '';
    if (!list.length) {
      box.innerHTML =
        `<div class="empty-state">` +
          `<p>${M[m]} ${y} အတွက် စာရင်း မရှိသေးပါ။</p>` +
          `<button type="button" class="btn btn-primary btn-sm" id="empty-add-btn">+ အတန်းသစ် ထည့်ရန်</button>` +
        `</div>`;
      const b = $('empty-add-btn');
      if (b) b.onclick = openNewForm;
      return;
    }
    list.forEach((r, i) => {
      const card = document.createElement('div');
      card.className = 'entry-card' + (r.c && !r.amt ? ' carried' : '');
      const cur = curOf(r);
      const metaBits = [];
      if (r.date) metaBits.push(r.date);
      if (r.note) metaBits.push(r.note);
      (set.cols || []).forEach((c) => {
        if (r.x && r.x[c.k]) metaBits.push(c.name + ': ' + r.x[c.k]);
      });

      card.innerHTML =
        `<div class="entry-idx num">${i + 1}</div>` +
        `<div class="entry-body">` +
          `<div class="entry-name"><span></span>${r.id ? '<span class="entry-id"></span>' : ''}</div>` +
          `<div class="entry-meta"></div>` +
        `</div>` +
        `<div class="entry-amt">` +
          `<span class="entry-amt-val num ${r.amt ? '' : 'zero'}">${fmt(r.amt || 0)}</span>` +
          `<span class="entry-cur">${cur}</span>` +
        `</div>`;
      card.querySelector('.entry-name span').textContent = r.name || '—';
      if (r.id) card.querySelector('.entry-id').textContent = r.id;
      const metaEl = card.querySelector('.entry-meta');
      if (metaBits.length) {
        metaBits.forEach((t) => {
          const sp = document.createElement('span');
          sp.textContent = t;
          metaEl.append(sp);
        });
      } else {
        const sp = document.createElement('span');
        sp.textContent = r.c ? 'ရှေ့လမှ ကူးယူထားသည်' : 'ပြင်ဆင်ရန် နှိပ်ပါ';
        metaEl.append(sp);
      }
      card.onclick = () => openEditForm(i);
      box.append(card);
    });
  }

  function renderYearly() {
    $('yr-hero-title').textContent = `${y} တစ်နှစ်တာ အနှစ်ချုပ်`;
    const perMonth = M.map((name, i) => {
      const k = y + '-' + String(i + 1).padStart(2, '0');
      const r = rows(k);
      const count = r.filter((x) => x.amt || !x.c).length;
      return { name, i, r, count, totals: tot(r) };
    });
    const allRows = perMonth.flatMap((x) => x.r);
    const grand = tot(allRows);
    const grandCount = allRows.filter((x) => x.amt || !x.c).length;

    $('yr-hero-count').textContent = `${grandCount} ကြိမ်`;
    $('yr-tot-mmk').textContent = fmt(grand[0]);
    $('yr-tot-jpy').textContent = fmt(grand[1]);
    $('yr-tot-krw').textContent = fmt(grand[2]);

    // Bar Chart
    const maxVal = Math.max(...perMonth.map((x) => x.totals[chartCurIdx]), 1);
    const chart = $('yr-chart');
    chart.textContent = '';
    perMonth.forEach((pm) => {
      const v = pm.totals[chartCurIdx];
      const pct = v > 0 ? Math.max(8, Math.round((v / maxVal) * 100)) : 0;
      const colEl = document.createElement('div');
      colEl.className = 'bar-col';
      colEl.title = `${pm.name} ${y}: ${fmt(v)} ${CUR[chartCurIdx]}`;
      colEl.innerHTML =
        `<div class="bar-track"><div class="bar-fill ${v === 0 ? 'zero' : ''}" style="height:${pct}%"></div></div>` +
        `<span class="bar-lbl">${pm.name.slice(0, 1)}</span>`;
      colEl.onclick = () => {
        m = pm.i;
        lastMonth = pm.i;
        switchTab('statement');
      };
      chart.append(colEl);
    });

    // Monthly Breakdown List
    const list = $('yr-month-list');
    list.textContent = '';
    perMonth.forEach((pm) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'yr-month-item';
      const lines = CUR.map((c, ci) => pm.totals[ci] > 0 ? `<div><b class="num">${fmt(pm.totals[ci])}</b> ${c}</div>` : '').filter(Boolean);
      item.innerHTML =
        `<div class="yr-m-left"><strong>${pm.name} ${y}</strong><span>${pm.count} ဦး / ကြိမ်</span></div>` +
        `<div class="yr-m-right">${lines.length ? lines.join('') : '<span style="color:var(--mute)">0 MMK</span>'}</div>`;
      item.onclick = () => {
        m = pm.i;
        lastMonth = pm.i;
        switchTab('statement');
      };
      list.append(item);
    });
  }

  function renderSettingsCols() {
    const box = $('col-chip-list');
    box.textContent = '';
    const cols = set.cols || [];
    if (!cols.length) {
      box.innerHTML = '<span style="font-size:12.5px;color:var(--mute)">ထပ်ထည့်ထားသော Column မရှိသေးပါ</span>';
      return;
    }
    cols.forEach((c) => {
      const chip = document.createElement('span');
      chip.className = 'col-chip';
      const txt = document.createElement('span');
      txt.textContent = c.name;
      const xBtn = document.createElement('button');
      xBtn.type = 'button';
      xBtn.textContent = '×';
      xBtn.title = 'ဖျက်မည်';
      xBtn.onclick = () => ask(`“${c.name}” column ကို ဖျက်မလား။`, () => {
        hideC.clear();
        setS({ cols: (set.cols || []).filter((cc) => cc.k !== c.k) });
      });
      chip.append(txt, xBtn);
      box.append(chip);
    });
  }

  function render() {
    theme();
    fields();
    renderSettingsCols();

    $('rtot').hidden = !(set.noTot || []).length;
    $('addcol').hidden = m < 0;

    const v = (col && col.path || $('psel').value) + '|' + y + '|' + m;
    if (v !== view) {
      view = v;
      hideR.clear();
      hideC.clear();
    }

    // Month strip active highlight
    [...$('tabs').children].forEach((b, i) => {
      const isOn = i === (m < 0 ? 12 : m);
      b.classList.toggle('on', isOn);
      if (isOn && activeTab === 'statement') {
        b.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });

    // Export scope pill highlight
    document.querySelectorAll('#export-scope button').forEach((b) =>
      b.classList.toggle('active', (b.dataset.scope === 'year') === (m < 0))
    );
    $('export-period-badge').textContent = m < 0 ? `${y} နှစ်ချုပ်` : `${M[m]} ${y}`;

    // Sheet header & logo
    const activeLogo = set.logo || DEFAULT_LOGO;
    $('st').textContent = set.title || 'လစဉ်ငွေစာရင်း';
    $('img').src = activeLogo;
    $('bar-logo').src = activeLogo;
    $('logo-preview').src = activeLogo;
    $('sub').textContent = m < 0 ? `${y} တစ်နှစ်တာ အနှစ်ချုပ်` : `${M[m]} ${y} Slip Sheet`;

    // Statement Hero & Cards (when viewing a month)
    if (m >= 0) {
      const list = rows(key());
      const sums = tot(list);
      const activeCount = list.filter((x) => x.amt || !x.c).length;
      $('hero-period').textContent = `${M[m]} ${y} Slip Sheet`;
      $('hero-title').textContent = set.title || 'လစဉ်ငွေစာရင်း';
      $('hero-count').textContent =
        list.length > activeCount ? `${activeCount}/${list.length} ဦး` : `${activeCount} ဦး`;
      $('tot-mmk').textContent = fmt(sums[0]);
      $('tot-jpy').textContent = fmt(sums[1]);
      $('tot-krw').textContent = fmt(sums[2]);
      renderCards(list);
    }

    // Yearly tab refresh
    if (activeTab === 'yearly') renderYearly();

    // Canonical Slip Sheet Table (#tb)
    const tb = $('tb');
    tb.textContent = '';
    const h = tb.createTHead();
    const b = tb.createTBody();
    const f = tb.createTFoot();

    if (m < 0) {
      h.append(tr(['လ', 'အရေအတွက်', ...CUR], 'th', [1, 2, 3, 4]));
      let all = [];
      M.forEach((n, i) => {
        const r = rows(y + '-' + String(i + 1).padStart(2, '0'));
        if (shown(n, i)) all = all.concat(r);
        b.append(tr([n + ' ' + y, r.filter((x) => x.amt || !x.c).length, ...tot(r).map(fmt)], 'td', [1, 2, 3, 4]));
      });
      f.append(tr(['စုစုပေါင်း', all.filter((x) => x.amt || !x.c).length, ...tot(all).map(fmt)], 'td', [1, 2, 3, 4]));
    } else {
      const K = keys();
      const nIdx = K.indexOf('amt');
      h.append(tr(K.map(lab), 'th', [nIdx]));
      [...h.rows[0].cells].forEach((c, i) => { c.dataset.k = K[i]; });
      rows(key()).forEach((r, i) => {
        const e = tr(K.map((k) => (k === 'no' ? i + 1 : val(r, k))), 'td', [nIdx]);
        e.dataset.i = i;
        b.append(e);
      });
      if (!rows(key()).length) {
        const e = tr(['စာရင်း မရှိသေးပါ။'], 'td', []);
        e.firstChild.colSpan = K.length;
        b.append(e);
      }
      tot(rows(key()).filter(shown)).forEach((v_, i) => {
        if ((set.noTot || []).includes(CUR[i])) return;
        const e = tr(['စုစုပေါင်း', fmt(v_), CUR[i], ''], 'td', [1]);
        e.dataset.c = CUR[i];
        e.firstChild.colSpan = 3;
        e.lastChild.colSpan = K.length - 5;
        f.append(e);
      });
    }
    applyHide(h, b, f);
    updateFabVisibility();
  }

  function applyHide(h, b, f) {
    const heads = [...h.rows[0].cells];
    const data_ = [...b.rows].filter((r) => r.cells.length > 1);
    const box = (el, list, set_, label) => {
      el.textContent = '';
      list.forEach((x, i) => {
        const l = document.createElement('label');
        const c = document.createElement('input');
        c.type = 'checkbox';
        c.checked = !set_.has(i);
        c.onchange = () => {
          c.checked ? set_.delete(i) : set_.add(i);
          render();
        };
        const sp = document.createElement('span');
        sp.textContent = label(x, i);
        l.append(c, sp);
        el.append(l);
      });
    };
    box($('hc'), heads, hideC, (x) => (x.textContent === '¤' ? 'ငွေအမျိုးအစား' : x.textContent));
    box($('hr'), data_, hideR, (r, i) => (m < 0 ? r.cells[0].textContent : (i + 1) + '. ' + r.cells[2].textContent));
    let n = 0;
    data_.forEach((r, i) => {
      r.hidden = hideR.has(i);
      if (m >= 0 && !r.hidden) r.cells[0].textContent = ++n;
    });
    [h.rows[0], ...data_].forEach((r) => [...r.cells].forEach((c, i) => { c.hidden = hideC.has(i); }));
    [...f.rows].forEach((r) => {
      const c = [...r.cells];
      if (m < 0) return c.forEach((x, i) => { x.hidden = hideC.has(i); });
      const span = (a) => a.filter((i) => !hideC.has(i)).length;
      const put_ = (x, k) => { x.hidden = !k; if (k) x.colSpan = k; };
      put_(c[0], span([0, 1, 2]));
      put_(c[3], span([...Array(h.rows[0].cells.length).keys()].slice(5)));
      c[1].hidden = hideC.has(3);
      c[2].hidden = hideC.has(4);
      if (hideC.has(4)) c[1].textContent += ' ' + c[2].textContent;
      r.hidden = hideC.has(3);
    });
  }

  // =========================================================================
  // Entry Add / Edit Bottom Sheet
  // =========================================================================
  function clearForm() {
    edit = -1;
    auto = false;
    ['fid', 'fname', 'famt', 'fnote', 'fdate'].forEach((i) => { $(i).value = ''; });
    $('extra').querySelectorAll('input').forEach((i) => { i.value = ''; });
    $('fcur').value = 'MMK';
    $('fcur').disabled = false;
    $('fh').textContent = 'စာရင်းအသစ်';
    $('add').textContent = 'ထည့်ပြီး သိမ်းမည်';
    $('del').hidden = true;
    $('del').textContent = 'ဖျက်မည်';
    $('sug').textContent = '';
  }

  function openNewForm() {
    if (m < 0) m = lastMonth;
    open = true;
    clearForm();
    $('form-modal').hidden = false;
    updateFabVisibility();
    setTimeout(() => $('fid').focus(), 60);
  }

  function openEditForm(i) {
    const r = rows(key())[i];
    if (!r) return;
    edit = i;
    ['id', 'name', 'amt', 'date', 'note'].forEach((f) => { $('f' + f).value = r[f] ?? ''; });
    $('fcur').value = curOf(r);
    $('fcur').disabled = !!noteCur(r.note);
    fields();
    (set.cols || []).forEach((c) => { $('x_' + c.k).value = (r.x || {})[c.k] || ''; });
    $('fh').textContent = `စဉ် ${i + 1} ကို ပြင်နေပါတယ်`;
    $('add').textContent = 'ပြင်ဆင်ချက် သိမ်းမည်';
    $('del').hidden = false;
    $('del').textContent = 'ဖျက်မည်';
    $('sug').textContent = '';
    open = true;
    $('form-modal').hidden = false;
    updateFabVisibility();
  }

  function closeForm() {
    open = false;
    $('form-modal').hidden = true;
    clearForm();
    updateFabVisibility();
  }

  $('new').onclick = openNewForm;
  $('fab-add').onclick = openNewForm;
  $('cancel').onclick = closeForm;
  $('form-modal').addEventListener('click', (e) => {
    if (e.target === $('form-modal')) closeForm();
  });

  $('fid').oninput = () => {
    const n = known($('fid').value);
    if (n && (auto || !$('fname').value)) {
      $('fname').value = n;
      auto = true;
    } else if (!n && auto) {
      $('fname').value = '';
      auto = false;
    }
  };
  $('fname').oninput = () => { auto = false; };
  $('fnote').addEventListener('input', () => {
    const c = noteCur($('fnote').value);
    if (c) $('fcur').value = c;
    $('fcur').disabled = !!c;
  });

  $('add').onclick = async () => {
    const amt = $('famt').value.trim() ? num($('famt').value) : 0;
    const name = $('fname').value.trim();
    if (!name || isNaN(amt)) return say('အမည်နဲ့ ပမာဏ (ဂဏန်း) ဖြည့်ပါ။', 'err');
    const r = {
      id: $('fid').value.trim(),
      name,
      amt,
      date: $('fdate').value.trim(),
      note: $('fnote').value.trim()
    };
    r.cur = noteCur(r.note) || $('fcur').value;
    r.x = {};
    (set.cols || []).forEach((c) => { r.x[c.k] = $('x_' + c.k).value.trim(); });
    const a = [...rows(key())];
    if (edit >= 0) {
      const o = a[edit];
      if (o.c && o.id === r.id && o.name === r.name && o.note === r.note && xs(o.x) === xs(r.x)) r.c = 1;
    }
    edit < 0 ? a.push(r) : (a[edit] = r);
    learn(r.id, r.name);
    const was = edit;
    clearForm();
    if (was >= 0) closeForm();
    put(key(), { rows: a });
    render();
    if (open) $('fid').focus();
  };

  $('del').onclick = async () => {
    if ($('del').textContent === 'ဖျက်မည်') {
      $('del').textContent = 'သေချာရင် ထပ်နှိပ်ပါ';
      return;
    }
    const a = rows(key()).filter((_, i) => i !== edit);
    hideR.clear();
    closeForm();
    put(key(), { rows: a });
    render();
  };

  // Autocomplete Suggestions
  const F = { fid: 'id', fname: 'name', famt: 'amt', fdate: 'date', fnote: 'note' };
  function suggest(el) {
    const f = F[el.id];
    const n = {};
    for (const k in data) {
      for (const r of rows(k)) {
        const v = String(r[f] ?? '');
        if (v && v !== '0') n[v] = (n[v] || 0) + 1;
      }
    }
    if (f === 'id' || f === 'name') {
      for (const k in set.names || {}) {
        const v = f === 'id' ? k.slice(1) : set.names[k];
        n[v] = n[v] || 1;
      }
    }
    const q = el.value.trim().toLowerCase();
    const box = $('sug');
    box.textContent = '';
    Object.keys(n)
      .filter((v) => v.toLowerCase().includes(q) && v.toLowerCase() !== q)
      .sort((a, b) => n[b] - n[a] || a.localeCompare(b))
      .slice(0, 8)
      .forEach((v) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = f === 'id' && known(v) ? v + ' ' + known(v) : v;
        b.onpointerdown = (e) => e.preventDefault();
        b.onclick = () => {
          el.value = v;
          el.dispatchEvent(new Event('input'));
          box.textContent = '';
        };
        box.append(b);
      });
    (el.id === 'fname' ? $('famt') : el).closest('.field').after(box);
  }
  for (const i in F) {
    $(i).addEventListener('focus', () => suggest($(i)));
    $(i).addEventListener('input', () => suggest($(i)));
    $(i).autocomplete = 'off';
  }

  // =========================================================================
  // Inline Sheet Cell Editing, Drag Reorder & Long-Press Delete
  // =========================================================================
  $('tb').onclick = (e) => {
    const th = e.target.closest('th');
    if (th && th.dataset.k) {
      const k = th.dataset.k;
      const n = prompt('ခေါင်းစဉ်အသစ်', lab(k));
      if (n && n.trim()) {
        k in LB
          ? setS({ labels: { ...set.labels, [k]: n.trim() } })
          : setS({ cols: set.cols.map((c) => (c.k === k ? { k, name: n.trim() } : c)) });
      }
      return;
    }
    const td = e.target.closest('td');
    const t = td && td.closest('tr[data-i]');
    if (!t || td.querySelector('input,select')) return;
    const i = +t.dataset.i;
    const k = key();
    const col_ = td.cellIndex;
    const r = rows(k)[i];
    if (!col_) {
      openEditForm(i);
      return;
    }
    const f = keys()[col_];
    const own = !(f in LB);
    const old = own ? (r.x || {})[f] || '' : r[f];
    if (f === 'cur' && noteCur(r.note)) {
      return say('ဒီအတန်းက မှတ်ချက်ထဲက နိုင်ငံအလိုက် ငွေအမျိုးအစား သတ်မှတ်ထားပါတယ်။');
    }
    const inp = document.createElement(f === 'cur' ? 'select' : 'input');
    if (f === 'cur') CUR.forEach((c) => inp.add(new Option(c, c)));
    inp.value = f === 'cur' ? curOf(r) : old;
    if (f === 'amt') inp.inputMode = 'decimal';
    td.textContent = '';
    td.append(inp);
    inp.focus();
    let done = false;
    const finish = (save) => {
      if (done) return;
      done = true;
      let v = inp.value.trim();
      inp.remove();
      if (f === 'amt') v = v ? num(v) : 0;
      if (!save || v === old) return render();
      if ((f === 'amt' && isNaN(v)) || (f === 'name' && !v)) {
        say('အမည်နဲ့ ပမာဏ (ဂဏန်း) မှန်အောင် ဖြည့်ပါ။', 'err');
        return render();
      }
      const a = [...rows(k)];
      a[i] = own ? { ...a[i], x: { ...a[i].x, [f]: v } } : { ...a[i], [f]: v };
      if (f === 'id' && known(v)) a[i].name = known(v);
      if (!['amt', 'date', 'cur'].includes(f)) delete a[i].c;
      put(k, { rows: a });
      if (f === 'id' || f === 'name') learn(a[i].id, a[i].name);
      clearForm();
      render();
    };
    inp.onblur = () => finish(true);
    if (f === 'cur') inp.onchange = () => finish(true);
    inp.onkeydown = (x) => {
      if (x.key === 'Enter') finish(true);
      if (x.key === 'Escape') finish(false);
    };
  };

  let timer, held = null, moved = false, sx, sy, yes;
  const ask = (t, fn) => {
    $('atext').textContent = t;
    yes = fn;
    $('act').showModal();
  };
  $('ayes').onclick = () => { $('act').close(); if (yes) yes(); };
  $('ano').onclick = () => $('act').close();

  const target = (el) => el.closest('tbody tr[data-i],tfoot tr[data-c],th[data-k]');
  function remove(el) {
    if (!el || m < 0) return;
    const k = key();
    if (el.dataset.i !== undefined) {
      const i = +el.dataset.i;
      ask(`စဉ် ${i + 1} “${rows(k)[i].name}” ကို ဖျက်မလား။`, () => {
        hideR.clear();
        closeForm();
        put(k, { rows: rows(k).filter((_, j) => j !== i) });
        render();
      });
    } else if (el.dataset.c) {
      ask(`${el.dataset.c} စုစုပေါင်း row ကို ဖျက်မလား။`, () =>
        setS({ noTot: [...(set.noTot || []), el.dataset.c] })
      );
    } else if (!(el.dataset.k in LB)) {
      ask(`“${lab(el.dataset.k)}” column ကို ဖျက်မလား။`, () => {
        hideC.clear();
        setS({ cols: set.cols.filter((c) => c.k !== el.dataset.k) });
      });
    }
  }

  let touched = 0;
  $('tb').addEventListener('touchstart', (e) => {
    touched = Date.now();
    clearTimeout(timer);
    const el = target(e.target);
    if (!el || e.target.closest('input,select') || e.touches.length > 1) return;
    sx = e.touches[0].clientX;
    sy = e.touches[0].clientY;
    moved = false;
    timer = setTimeout(() => {
      held = el;
      el.classList.add('held');
      navigator.vibrate && navigator.vibrate(30);
    }, 500);
  }, { passive: true });

  $('tb').addEventListener('touchmove', (e) => {
    const p = e.touches[0];
    const far = Math.hypot(p.clientX - sx, p.clientY - sy) > 10;
    if (!held) {
      if (far) clearTimeout(timer);
      return;
    }
    e.preventDefault();
    if (far) moved = true;
    if (!moved || held.dataset.i === undefined) return;
    const o = document.elementFromPoint(p.clientX, p.clientY);
    const r = o && o.closest('#tb tbody tr[data-i]');
    if (r && r !== held) {
      const b = held.parentNode;
      const a = [...b.children];
      a.indexOf(r) > a.indexOf(held) ? r.after(held) : r.before(held);
    }
  }, { passive: false });

  function release(e, cancel) {
    clearTimeout(timer);
    if (!held) return;
    if (e.cancelable) e.preventDefault();
    const el = held;
    held = null;
    el.classList.remove('held');
    if (cancel) return render();
    if (!moved) return remove(el);
    if (el.dataset.i === undefined) return;
    const k = key();
    const old = rows(k);
    const a = [...el.parentNode.children].map((t) => old[+t.dataset.i]);
    hideR.clear();
    closeForm();
    if (a.some((r, i) => r !== old[i])) put(k, { rows: a });
    render();
  }
  $('tb').addEventListener('touchend', (e) => release(e));
  $('tb').addEventListener('touchcancel', (e) => release(e, true));
  $('tb').addEventListener('contextmenu', (e) => {
    e.preventDefault();
    if (Date.now() - touched > 2000) remove(target(e.target));
  });

  // =========================================================================
  // Columns, Undo, Title, Logo, Month Strip & Year Selector
  // =========================================================================
  function promptAddCol() {
    const n = prompt('Column အမည်');
    if (n && n.trim()) {
      hideC.clear();
      setS({ cols: [...(set.cols || []), { k: 'c' + Date.now(), name: n.trim() }] });
    }
  }
  $('addcol').onclick = promptAddCol;
  $('addcol-set').onclick = promptAddCol;
  $('rtot').onclick = () => setS({ noTot: [] });
  $('hinc').onchange = () => render();
  $('hall').onclick = () => { hideR.clear(); hideC.clear(); render(); };

  $('undo').onclick = () => {
    const h = hist.pop();
    $('undo').disabled = !hist.length;
    if (!h || !col || h.c.path !== col.path) return;
    if (h.id === 'settings') {
      set = h.prev;
      $('title').value = set.title || '';
    }
    hideR.clear();
    hideC.clear();
    closeForm();
    put(h.id, h.prev, true);
    carry();
    render();
  };

  $('title').onchange = () => {
    set = { ...set, title: $('title').value.trim() || 'လစဉ်ငွေစာရင်း' };
    render();
    put('settings', set);
  };

  $('logo').onchange = () => {
    const f = $('logo').files[0];
    if (!f) return;
    const i = new Image();
    i.onload = () => {
      const c = document.createElement('canvas');
      const s = 240 / Math.max(i.width, i.height);
      c.width = i.width * s;
      c.height = i.height * s;
      c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
      set = { ...set, logo: c.toDataURL('image/png') };
      render();
      put('settings', set);
    };
    i.src = URL.createObjectURL(f);
  };

  $('logo-reset').onclick = () => {
    const next = { ...set };
    delete next.logo;
    set = next;
    $('logo').value = '';
    render();
    put('settings', set);
  };

  // Month Strip Buttons
  M.forEach((n, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = n;
    b.onclick = () => {
      m = i;
      lastMonth = i;
      closeForm();
      render();
    };
    $('tabs').append(b);
  });

  // Year Dropdown
  for (let i = 2026; i <= Math.max(2030, y + 3); i++) $('year').add(new Option(i, i));
  $('year').value = y;
  $('year').onchange = () => {
    y = +$('year').value;
    closeForm();
    carry();
    render();
  };

  // =========================================================================
  // High-DPI A4 Export (PDF, JPEG, Native Android Share / Web Share)
  // =========================================================================
  function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result).split(',')[1]);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  async function buildExportBlob(fmtType) {
    const s = $('sheet');
    const tb = $('tb');
    const wrap = $('wrap');
    const prevHidden = $('sheet-view').hidden;
    const prevSlot = wrap.parentElement;

    // Ensure sheet is visible in DOM during capture
    if (activeTab === 'statement' && prevHidden) $('sheet-view').hidden = false;

    try {
      await document.fonts.ready;
      s.classList.add('exp');
      s.style.width = '760px';
      s.style.minHeight = '1075px';
      wrap.style.overflow = 'visible';

      let z = 13;
      tb.style.fontSize = z + 'px';
      while (tb.offsetWidth > s.clientWidth - 56 && z > 8) {
        tb.style.fontSize = (z -= 0.5) + 'px';
      }
      if (tb.offsetWidth > s.clientWidth - 56) s.classList.add('wrap');

      const c = await html2canvas(s, { scale: 2, backgroundColor: '#ffffff', windowWidth: 800, useCORS: true });
      const a4 = document.createElement('canvas');
      a4.width = 1588;
      a4.height = 2246;
      const g = a4.getContext('2d');
      g.fillStyle = theme()[1];
      g.fillRect(0, 0, 1588, 2246);
      const k = Math.min(1588 / c.width, 2246 / c.height);
      g.drawImage(c, (1588 - c.width * k) / 2, 0, c.width * k, c.height * k);

      if (fmtType === 'jpg') {
        return await new Promise((r) => a4.toBlob(r, 'image/jpeg', 0.94));
      }
      const p = new jspdf.jsPDF('p', 'pt', 'a4');
      p.addImage(a4.toDataURL('image/jpeg', 0.94), 'JPEG', 0, 0, 595.28, 841.89);
      return p.output('blob');
    } finally {
      s.classList.remove('exp', 'wrap');
      wrap.style.overflow = '';
      s.style.width = s.style.minHeight = tb.style.fontSize = '';
      if (activeTab === 'statement' && prevHidden) $('sheet-view').hidden = true;
      if (prevSlot && wrap.parentElement !== prevSlot) prevSlot.append(wrap);
    }
  }

  async function saveOrShare(fmtType, preferShare = false) {
    say('File ပြင်ဆင်နေပါတယ်…', 'busy');
    const filename = 'statement-' + (m < 0 ? y + '-summary' : key()) + '.' + fmtType;
    const mime = fmtType === 'jpg' ? 'image/jpeg' : 'application/pdf';
    try {
      const blob = await buildExportBlob(fmtType);

      // Native Capacitor Android Save + Share Sheet
      const FS = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Filesystem;
      const Share = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Share;
      if (isNative() && FS) {
        const b64 = await blobToBase64(blob);
        const res = await FS.writeFile({ path: filename, data: b64, directory: 'CACHE' });
        if (Share) {
          await Share.share({
            title: set.title || 'MonthlyStatement',
            text: $('sub').textContent,
            url: res.uri,
            dialogTitle: 'Slip Sheet သိမ်းရန် / မျှဝေရန်'
          });
        }
        say(fmtType.toUpperCase() + ' file ပြင်ဆင်ပြီးပါပြီ။', 'ok');
        return;
      }

      // Web Share API (Mobile Browser / PWA)
      if (preferShare && navigator.canShare) {
        const file = new File([blob], filename, { type: mime });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ title: set.title || 'MonthlyStatement', files: [file] });
          say('မျှဝေပြီးပါပြီ။', 'ok');
          return;
        }
      }

      // Standard Browser Download
      const l = document.createElement('a');
      l.href = URL.createObjectURL(blob);
      l.download = filename;
      l.click();
      setTimeout(() => URL.revokeObjectURL(l.href), 4000);
      say(fmtType.toUpperCase() + ' file သိမ်းပြီးပါပြီ။', 'ok');
    } catch (e) {
      if (e && e.name === 'AbortError') return say('');
      say('File မသိမ်းရသေးပါ။ ထပ်ကြိုးစားပါ။', 'err');
    }
  }

  $('spdf').onclick = () => saveOrShare('pdf', false);
  $('sjpg').onclick = () => saveOrShare('jpg', false);
  $('sboth').onclick = async () => {
    await saveOrShare('jpg', false);
    await saveOrShare('pdf', false);
  };
  $('sshare').onclick = () => saveOrShare('jpg', true);

  // =========================================================================
  // Project Switcher Bottom Sheet
  // =========================================================================
  let openProjectFn = null;
  let createProjectFn = null;

  function renderProjSheetList() {
    const box = $('proj-sheet-list');
    box.textContent = '';
    const ids = Object.keys(projNames);
    if (!ids.length) {
      box.innerHTML = '<p style="color:var(--mute);font-size:13px;margin:4px 0">Project မရှိသေးပါ။ အောက်တွင် အသစ်ဖန်တီးပါ။</p>';
      return;
    }
    ids.forEach((id) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'proj-sheet-item' + (id === currentProjId ? ' active' : '');
      const nameSpan = document.createElement('span');
      nameSpan.textContent = projNames[id];
      const mark = document.createElement('span');
      mark.textContent = id === currentProjId ? '✓' : '';
      btn.append(nameSpan, mark);
      btn.onclick = () => {
        $('proj-modal').hidden = true;
        if (openProjectFn) openProjectFn(id);
      };
      box.append(btn);
    });
  }

  $('open-proj-sheet').onclick = () => {
    renderProjSheetList();
    $('proj-modal').hidden = false;
  };
  $('close-proj-sheet').onclick = () => { $('proj-modal').hidden = true; };
  $('proj-modal').addEventListener('click', (e) => {
    if (e.target === $('proj-modal')) $('proj-modal').hidden = true;
  });
  $('proj-sheet-new-btn').onclick = () => {
    const name = $('proj-sheet-new-name').value.trim();
    if (!name) return say('Project အမည် ရိုက်ထည့်ပါ။', 'err');
    $('proj-sheet-new-name').value = '';
    $('proj-modal').hidden = true;
    if (createProjectFn) createProjectFn(name);
  };
  $('noproj-btn').onclick = () => {
    const name = $('noproj-input').value.trim();
    if (!name) return say('Project အမည် ရိုက်ထည့်ပါ။', 'err');
    $('noproj-input').value = '';
    if (createProjectFn) createProjectFn(name);
  };

  // =========================================================================
  // PWA Install Prompt & Service Worker + Capacitor Hardware Back Button
  // =========================================================================
  let deferredInstall = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstall = e;
    $('pwa-install').hidden = false;
  });
  $('pwa-install').onclick = async () => {
    if (!deferredInstall) return;
    deferredInstall.prompt();
    await deferredInstall.userChoice;
    deferredInstall = null;
    $('pwa-install').hidden = true;
  };

  if ('serviceWorker' in navigator && !isNative() && /^https?:/.test(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Android Hardware Back Button handling inside Capacitor APK
  try {
    const CapApp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
    if (CapApp && CapApp.addListener) {
      CapApp.addListener('backButton', () => {
        if ($('act').open) return $('act').close();
        if (!$('form-modal').hidden) return closeForm();
        if (!$('proj-modal').hidden) return ($('proj-modal').hidden = true);
        if (!$('welcome').hidden && welcomeReturnToApp) return finishWelcome();
        if (!$('app').hidden && activeTab !== 'statement') return switchTab('statement');
        CapApp.exitApp();
      });
    }
  } catch (e) {}

  // =========================================================================
  // Firebase Auth & Firestore Bootstrap
  // =========================================================================
  // Safety splash timeout in case network is very slow
  const splashGuard = setTimeout(hideSplash, 4500);

  if (typeof firebase === 'undefined') {
    hideSplash();
    $('gate').hidden = false;
    showAuthAlert('အင်တာနက် ချိတ်ဆက်မှုကို စစ်ဆေးပြီး ပြန်ဖွင့်ပါ။');
    return;
  }

  firebase.initializeApp(FIREBASE_CONFIG);
  const auth = firebase.auth();

  const fail = (e) => {
    const map = {
      'auth/invalid-credential': 'Email သို့မဟုတ် Password မှားနေပါတယ်။',
      'auth/email-already-in-use': 'ဒီ Email နဲ့ အကောင့်ရှိပြီးသားပါ။ Login ဝင်ပါ။',
      'auth/weak-password': 'Password အနည်းဆုံး ၆ လုံး ထားပါ။',
      'auth/invalid-email': 'Email ပုံစံ မမှန်ပါ။',
      'auth/account-exists-with-different-credential': 'ဒီ Email ကို အခြားနည်းနဲ့ ဖွင့်ထားပါတယ်။ အဲ့ဒီနည်းနဲ့ ဝင်ပါ။',
      'auth/popup-blocked': 'Popup ပိတ်ထားပါတယ်။ Chrome / Safari ဖြင့် ဖွင့်ပါ သို့မဟုတ် Email ဖြင့် ဝင်ပါ။',
      'auth/operation-not-supported-in-this-environment': 'Android App ထဲတွင် Email & Password ဖြင့် တိုက်ရိုက်ဝင်ပါ (Google/Facebook ဝင်ရန် Browser မှ ဖွင့်ပါ)။',
      'auth/unauthorized-domain': 'Android App ထဲတွင် Email & Password ဖြင့် တိုက်ရိုက်ဝင်ပါ။'
    };
    const msg = map[e.code] || `ဝင်လို့မရပါ (${e.code})`;
    showAuthAlert(msg);
    say(msg, 'err');
  };

  auth.getRedirectResult().catch(fail);

  const socialLogin = (provider) => {
    showAuthAlert('');
    say('အကောင့်ချိတ်ဆက်နေပါတယ်…', 'busy');
    auth.signInWithPopup(provider).catch((e) => {
      if (e && e.code === 'auth/popup-blocked') {
        auth.signInWithRedirect(provider).catch(fail);
      } else if (e && e.code === 'auth/popup-closed-by-user') {
        say('');
      } else {
        fail(e);
      }
    });
  };

  $('google').onclick = () => {
    const provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    socialLogin(provider);
  };
  $('facebook').onclick = () => socialLogin(new firebase.auth.FacebookAuthProvider());
  $('auth-form').onsubmit = (e) => {
    e.preventDefault();
    (authMode === 'login' ? $('login') : $('signup')).click();
  };
  $('login').onclick = () => {
    showAuthAlert('');
    auth.signInWithEmailAndPassword($('em').value.trim(), $('pw').value).catch(fail);
  };
  $('signup').onclick = () => {
    showAuthAlert('');
    auth.createUserWithEmailAndPassword($('em').value.trim(), $('pw').value).catch(fail);
  };
  $('reset').onclick = () => {
    const email = $('em').value.trim();
    if (!email) return showAuthAlert('Password ပြန်ယူရန် Email လိပ်စာကို အရင်ရိုက်ထည့်ပါ။');
    auth.sendPasswordResetEmail(email)
      .then(() => showAuthAlert('အကောင့်ရှိရင် Password ပြောင်းဖို့ Email ရောက်ပါမယ်။', true))
      .catch(fail);
  };
  $('out').onclick = () => auth.signOut();

  let wasSignedIn = false;
  auth.onAuthStateChanged(async (u) => {
    clearTimeout(splashGuard);
    if (!u) {
      if (wasSignedIn) return location.reload();
      $('app').hidden = true;
      const welcomed = localStorage.getItem('ms_welcomed') === '1';
      $('welcome').hidden = welcomed;
      $('gate').hidden = !welcomed;
      hideSplash();
      return;
    }

    wasSignedIn = true;
    $('welcome').hidden = true;
    $('gate').hidden = true;
    $('app').hidden = false;
    hideSplash();
    say('စာရင်း ဖတ်နေပါတယ်…', 'busy');

    const root = firebase.firestore().collection('users').doc(u.uid);
    projNames = {};
    const ref = (p) =>
      p === 'old'
        ? root.collection('statements')
        : root.collection('projects').doc(p).collection('statements');

    const syncProjectSelect = () => {
      $('psel').textContent = '';
      $('psel').add(new Option('— Project မရွေးရသေးပါ —', ''));
      for (const p in projNames) $('psel').add(new Option(projNames[p], p));
      $('psel').value = currentProjId;
      $('bar-proj-name').textContent = projNames[currentProjId] || 'Project ရွေးရန်';
    };

    async function open_(p) {
      currentProjId = p || '';
      $('psel').value = currentProjId;
      $('bar-proj-name').textContent = projNames[currentProjId] || 'Project ရွေးရန်';
      $('pdel').hidden = !p;
      $('pdel').dataset.sure = '';
      $('pdel').textContent = 'ဒီ Project ကို ဖျက်မည်';
      view = '';

      if (!p) {
        $('workspace').hidden = true;
        $('noproj-view').hidden = false;
        $('settings-sheet-card').hidden = true;
        updateFabVisibility();
        return say('Project အသစ်ဆောက်ပါ သို့မဟုတ် ရွေးပါ။');
      }

      $('noproj-view').hidden = true;
      $('workspace').hidden = false;
      $('settings-sheet-card').hidden = false;
      say('စာရင်း ဖတ်နေပါတယ်…', 'busy');

      try {
        await queue;
        const docs = (await ref(p).get()).docs;
        if (currentProjId !== p) return;
        col = ref(p);
        data = {};
        docs.forEach((d) => { data[d.id] = d.data(); });
        set = data.settings || { title: p === 'old' ? 'လစဉ်ငွေစာရင်း' : projNames[p] };
        data.settings = set;
        hist.length = 0;
        $('undo').disabled = true;
        $('title').value = set.title || '';
        $('logo').value = '';
        try { localStorage.setItem('proj-' + u.uid, p); } catch (e) {}
        say('');
        closeForm();
        carry();
        render();
      } catch (e) {
        say(`Project ကို ဖတ်မရပါ (${e.code})။`, 'err');
      }
    }

    async function create_(name) {
      $('pnew').disabled = true;
      say('Project ဆောက်နေပါတယ်…', 'busy');
      try {
        const d = root.collection('projects').doc();
        await d.set({ name, created: Date.now() });
        projNames[d.id] = name;
        $('pname').value = '';
        syncProjectSelect();
        await open_(d.id);
        say('Project အသစ် ဖန်တီးပြီးပါပြီ။', 'ok');
      } catch (e) {
        say(`Project မဆောက်နိုင်ပါ (${e.code})။`, 'err');
      }
      $('pnew').disabled = false;
    }

    openProjectFn = open_;
    createProjectFn = create_;

    $('psel').onchange = () => open_($('psel').value);
    $('pnew').onclick = () => {
      const n = $('pname').value.trim();
      if (!n) return say('Project အမည် ရိုက်ထည့်ပါ။', 'err');
      create_(n);
    };

    $('pdel').onclick = async () => {
      const p = currentProjId;
      const b = $('pdel');
      if (!p) return;
      if (b.dataset.sure !== p) {
        b.dataset.sure = p;
        b.textContent = `“${projNames[p]}” နဲ့ စာရင်းအားလုံး ဖျက်ဖို့ ထပ်နှိပ်ပါ`;
        return;
      }
      b.disabled = true;
      say('ဖျက်နေပါတယ်…', 'busy');
      try {
        await queue;
        const docs = (await ref(p).get()).docs;
        await Promise.all(docs.map((d) => ref(p).doc(d.id).delete()));
        if (p !== 'old') await root.collection('projects').doc(p).delete();
        delete projNames[p];
        currentProjId = '';
        syncProjectSelect();
        await open_('');
        say('Project ဖျက်ပြီးပါပြီ။', 'ok');
      } catch (e) {
        say(`မဖျက်နိုင်ပါ (${e.code})။`, 'err');
      }
      b.disabled = false;
    };

    try {
      const [ps, old] = await Promise.all([
        root.collection('projects').get(),
        root.collection('statements').get()
      ]);
      if (!old.empty) projNames.old = 'ယခင်စာရင်း';
      ps.docs
        .sort((x, z) => (x.data().created || 0) - (z.data().created || 0))
        .forEach((d) => { projNames[d.id] = d.data().name; });

      $('wimg').src = u.photoURL || DEFAULT_LOGO;
      $('wname').textContent = u.displayName || u.email || 'အသုံးပြုသူ';
      $('wemail').textContent = u.email || 'Connected Account';
      syncProjectSelect();

      let last = '';
      try { last = localStorage.getItem('proj-' + u.uid) || ''; } catch (e) {}
      const initialProj = projNames[last] ? last : (Object.keys(projNames)[0] || '');
      await open_(initialProj);
    } catch (e) {
      say(`စာရင်းကို ဖတ်မရပါ (${e.code})။ Firestore setup ကို စစ်ပါ။`, 'err');
    }
  });
})();
