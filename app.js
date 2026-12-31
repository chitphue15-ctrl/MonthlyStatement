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
