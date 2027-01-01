/* ==========================================================================
   MonthlyStatement v4.0 — Multi-Project Platform
   - Every signed-in user can create Projects (creator = Project Admin)
   - Project Admins can add 3+ Admins, approve/reject Member Join Requests,
     map Member <-> Sheet ID & Name, upload/update Sheets, hide Comments
   - Other users can search Projects by Name & send Member Join Requests
   - Project-scoped Messenger Chat & Reports with real-time Notifications
   ========================================================================== */
(() => {
  'use strict';

  const FIREBASE_CONFIG = {
    apiKey: "AIzaSyCVXCyr39RgVCcim6R-au6V02UB96Csuy8",
    authDomain: "monthlystatement-mm.firebaseapp.com",
    projectId: "monthlystatement-mm",
    appId: "1:258098056344:web:ef4ec9c79af9d1abfd14ed"
  };

  const DEFAULT_LOGO = "data:image/png;base64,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";
  const FIRESTORE_RULES_TEXT = "rules_version = '2';\nservice cloud.firestore {\n  match /databases/{database}/documents {\n\n    function isSignedIn() {\n      return request.auth != null;\n    }\n\n    function userEmail() {\n      return request.auth.token.email != null ? request.auth.token.email.lower() : '';\n    }\n\n    function projData(projectId) {\n      return get(/databases/$(database)/documents/projects/$(projectId)).data;\n    }\n\n    function isProjAdmin(projectId) {\n      let p = projData(projectId);\n      return isSignedIn() && (\n        p.ownerUid == request.auth.uid ||\n        (p.adminUids is list && request.auth.uid in p.adminUids) ||\n        (userEmail() != '' && p.adminEmails is list && userEmail() in p.adminEmails)\n      );\n    }\n\n    function isProjMember(projectId) {\n      let p = projData(projectId);\n      return isSignedIn() && (\n        isProjAdmin(projectId) ||\n        (p.memberUids is list && request.auth.uid in p.memberUids)\n      );\n    }\n\n    // Legacy personal & v3 shared collections (kept readable for seamless 1-tap import)\n    match /users/{userId}/{document=**} {\n      allow read, write: if isSignedIn() && request.auth.uid == userId;\n    }\n    match /shared_projects/{projectId}/{document=**} {\n      allow read: if isSignedIn();\n      allow write: if false;\n    }\n    match /shared_projects/{projectId} {\n      allow read: if isSignedIn();\n      allow write: if false;\n    }\n\n    // Multi-Tenant Projects: Any signed-in user can create & search public projects\n    match /projects/{projectId} {\n      allow read: if isSignedIn();\n      allow create: if isSignedIn()\n        && request.resource.data.ownerUid == request.auth.uid;\n      allow update: if isProjAdmin(projectId)\n        && (resource.data.ownerUid == request.auth.uid\n            || request.resource.data.get('isPrivate', false) == resource.data.get('isPrivate', false));\n      allow delete: if isProjAdmin(projectId);\n\n      // Slip Sheets & Settings (Approved members read; Project Admins edit)\n      match /statements/{docId} {\n        allow read: if isProjMember(projectId);\n        allow create, update, delete: if isProjAdmin(projectId);\n      }\n\n      // Project Member Roster (ID <-> Name mapping managed by Project Admins)\n      match /members/{memberUid} {\n        allow read: if isProjMember(projectId);\n        allow create, update, delete: if isProjAdmin(projectId)\n          || (isProjMember(projectId) && request.auth.uid == memberUid);\n      }\n\n      // Join Requests (Public projects only; Project Admins approve/reject)\n      match /requests/{reqUid} {\n        allow read: if isProjAdmin(projectId) || (isSignedIn() && request.auth.uid == reqUid);\n        allow create: if isSignedIn() && request.auth.uid == reqUid\n          && !projData(projectId).get('isPrivate', false);\n        allow update: if isSignedIn() && request.auth.uid == reqUid;\n        allow delete: if isProjAdmin(projectId) || (isSignedIn() && request.auth.uid == reqUid);\n      }\n\n      // Sheet Comments (Members comment; Project Admins hide/unhide/delete)\n      match /comments/{commentId} {\n        allow read: if isProjMember(projectId);\n        allow create: if isProjMember(projectId)\n          && request.resource.data.uid == request.auth.uid\n          && request.resource.data.hidden == false;\n        allow update: if isProjAdmin(projectId);\n        allow delete: if isProjAdmin(projectId)\n          || (isProjMember(projectId) && resource.data.uid == request.auth.uid);\n      }\n\n      // Project-Scoped Messenger Chats & Reports\n      match /chats/{roomId} {\n        function canAccessRoom() {\n          return isProjMember(projectId) && (\n            roomId == 'general' ||\n            (roomId == 'admins' && isProjAdmin(projectId)) ||\n            (roomId.matches('^dm_.*') && (\n              roomId.matches('^dm_' + request.auth.uid + '_.*') ||\n              roomId.matches('^dm_.*_' + request.auth.uid + '$') ||\n              isProjAdmin(projectId)\n            ))\n          );\n        }\n\n        allow read, create, update: if canAccessRoom();\n        allow delete: if isProjAdmin(projectId);\n\n        match /messages/{messageId} {\n          allow read: if canAccessRoom();\n          allow create: if canAccessRoom() && request.resource.data.uid == request.auth.uid;\n          allow update: if isProjAdmin(projectId)\n            || (canAccessRoom()\n                && resource.data.uid == request.auth.uid\n                && request.resource.data.uid == resource.data.uid\n                && request.resource.data.recorded == resource.data.recorded);\n          allow delete: if isProjAdmin(projectId)\n            || (canAccessRoom() && resource.data.uid == request.auth.uid);\n        }\n      }\n    }\n  }\n}\n";

  const $ = (id) => document.getElementById(id);
  const msTr = (s) => (window.msT ? window.msT(s) : s);
  const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const CUR = ['MMK', '¥', '₩'];
  const LB = { no: 'စဉ်', id: 'ID', name: 'အမည်', amt: 'ပမာဏ', cur: '¤', date: 'ရက်စွဲ', note: 'မှတ်ချက်' };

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
  let activeTab = 'statement'; // 'statement' | 'yearly' | 'chat' | 'export' | 'settings'
  let statementView = 'sheet';
  let chartCurIdx = 0;

  let currentUser = null;
  let db = null;
  let legacyPersonalMode = false;
  let localPreviewTheme = null;

  // Multi-Project State
  let allProjectsMap = {};     // projectId -> active project doc data
  let myProjectsMap = {};      // projectId -> active project doc data (where I am admin or approved member)
  let myDeletedProjectsMap = {}; // projectId -> soft-deleted projects owned/administered by THIS account only
  let myPendingReqIds = new Set(); // projectIds where I currently have a pending join request
  let currentProjId = '';
  let currentProjData = null;
  let isAdmin = false;         // Admin of the CURRENTLY SELECTED project!

  let projectMembersMap = {};  // uid -> { uid, name, email, photo, role, sheetId, sheetName, defaultCur, defaultNote }
  let pendingRequests = [];    // Join requests for current project (Admin only)
  let allComments = [];        // Comments for current project
  let activeChatRoom = 'general';
  let pendingChatPhoto = '';
  let pendingChatRecord = null; // { projectId, roomId, msgId }
  let editingMemberUid = null;
  let unreadChatCount = 0;

  // Firestore Unsubscribers
  let unsubAllProjects = null;
  let unsubStatements = null;
  let unsubProjectMembers = null;
  let unsubRequests = null;
  let unsubComments = null;
  let unsubChat = null;
  let unsubGeneralNotify = null;
  let unsubAdminNotify = null;

  // Sheet State
  let edit = -1;
  let data = {};
  let set = { title: 'လစဉ်ငွေစာရင်း' };
  let col = null;
  let open = false;
  let view = '';
  let auto = false;
  let extraSig = '';
  let queue = Promise.resolve();
  const hist = [];
  const hideR = new Set();
  const hideC = new Set();

  const canEdit = () => (!!currentProjId && isAdmin) || legacyPersonalMode;
  const isNative = () => !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());

  const myEmailOf = (u) => ((u && u.email) || '').trim().toLowerCase();
  const myNameOf = (u) => (u && (u.displayName || (u.email || '').split('@')[0])) || 'User';

  function isProjAdmin(p, u) {
    if (!p || !u) return false;
    const em = myEmailOf(u);
    if (p.ownerUid === u.uid) return true;
    if (Array.isArray(p.adminUids) && p.adminUids.includes(u.uid)) return true;
    if (em && Array.isArray(p.adminEmails) && p.adminEmails.map((x) => String(x).toLowerCase()).includes(em)) return true;
    return false;
  }

  function isProjMember(p, u) {
    if (!p || !u) return false;
    return isProjAdmin(p, u) || (Array.isArray(p.memberUids) && p.memberUids.includes(u.uid));
  }

  const isProjOwner = (p, u) => !!(p && u && p.ownerUid === u.uid);
  const projLogoOf = (p) => (p && p.logo) || DEFAULT_LOGO;

  function getProjectAdminCount(p) {
    if (!p) return 0;
    const keys = new Set();
    const ownerEm = String(p.ownerEmail || '').trim().toLowerCase();
    const myUid = currentUser ? currentUser.uid : '';
    const myEm = currentUser ? myEmailOf(currentUser) : '';
    const addKey = (uid, email) => {
      const em = String(email || '').trim().toLowerCase();
      if (em) return keys.add('e:' + em);
      if (uid) {
        if (uid === p.ownerUid && ownerEm) return keys.add('e:' + ownerEm);
        if (uid === myUid && myEm) return keys.add('e:' + myEm);
        const mb = projectMembersMap[uid];
        const mbEm = mb && mb.email ? String(mb.email).trim().toLowerCase() : '';
        keys.add(mbEm ? 'e:' + mbEm : 'u:' + uid);
      }
    };
    addKey(p.ownerUid, p.ownerEmail);
    if (Array.isArray(p.adminEmails)) p.adminEmails.forEach((em) => addKey('', em));
    if (Array.isArray(p.adminUids)) p.adminUids.forEach((uid) => addKey(uid, ''));
    return keys.size;
  }

  function isSoloProject(p) {
    if (!p || !currentUser) return false;
    if (getProjectAdminCount(p) > 1) return false;
    const uids = new Set();
    if (p.ownerUid) uids.add(p.ownerUid);
    if (Array.isArray(p.memberUids)) p.memberUids.forEach((id) => { if (id) uids.add(id); });
    if (Array.isArray(p.adminUids)) p.adminUids.forEach((id) => { if (id) uids.add(id); });
    Object.keys(projectMembersMap).forEach((id) => { if (id) uids.add(id); });
    return uids.size <= 1;
  }

  // =========================================================================
  // Utilities: Toast, Notifications (In-App Banner + Chime + System), Images
  // =========================================================================
  let toastTimer = null;
  function say(text, kind = 'ok') {
    const el = $('toast');
    const msg = $('msg');
    if (!text) { el.classList.remove('show'); return; }
    msg.textContent = text;
    el.classList.remove('busy', 'err');
    if (kind === 'busy' || /နေပါတယ်/.test(text)) el.classList.add('busy');
    else if (kind === 'err' || /မရပါ|မသိမ်း|မှား|မမှန်|မဖျက်|မပို့/.test(text)) el.classList.add('err');
    el.classList.add('show');
    clearTimeout(toastTimer);
    if (!el.classList.contains('busy')) {
      toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
    }
  }

  function showAuthAlert(text, isInfo = false) {
    const box = $('auth-alert');
    if (!text) { box.hidden = true; return; }
    box.textContent = text;
    box.classList.toggle('info', isInfo);
    box.hidden = false;
  }

  function fmtTime(ts) {
    if (!ts) return '';
    const d = new Date(ts);
    const sameDay = d.toDateString() === new Date().toDateString();
    const hm = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    return sameDay ? hm : `${d.getDate()}/${d.getMonth() + 1} ${hm}`;
  }

  // Gentle 2-tone Web Audio Chime (no external audio files needed)
  let notifSoundEnabled = localStorage.getItem('ms_notif_sound') !== '0';
  $('notif-sound-toggle').checked = notifSoundEnabled;
  $('notif-sound-toggle').onchange = () => {
    notifSoundEnabled = $('notif-sound-toggle').checked;
    try { localStorage.setItem('ms_notif_sound', notifSoundEnabled ? '1' : '0'); } catch (e) {}
  };

  function playChime() {
    if (!notifSoundEnabled) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const nowT = ctx.currentTime;
      [880, 1174.66].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, nowT + idx * 0.11);
        gain.gain.setValueAtTime(0.001, nowT + idx * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.09, nowT + idx * 0.11 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, nowT + idx * 0.11 + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(nowT + idx * 0.11);
        osc.stop(nowT + idx * 0.11 + 0.24);
      });
      setTimeout(() => ctx.close().catch(() => {}), 600);
    } catch (e) {}
    try { navigator.vibrate && navigator.vibrate([70, 40, 70]); } catch (e) {}
  }

  let notifTimer = null;
  let notifClickAction = null;
  function showNotification({ title, text, avatar, onClick }) {
    if (!notifSoundEnabled) return;
    playChime();
    $('notif-avatar').src = avatar || DEFAULT_LOGO;
    $('notif-title').textContent = title || 'MonthlyStatement';
    $('notif-text').textContent = text || '';
    notifClickAction = onClick || null;
    $('notif-banner').hidden = false;
    clearTimeout(notifTimer);
    notifTimer = setTimeout(() => { $('notif-banner').hidden = true; }, 5500);

    // Also fire Browser/OS notification if permission granted
    try {
      if ('Notification' in window && Notification.permission === 'granted' && document.hidden) {
        const n = new Notification(msTr(title || 'MonthlyStatement'), {
          body: msTr(text || ''),
          icon: './icons/icon-192.png'
        });
        n.onclick = () => { window.focus(); if (onClick) onClick(); n.close(); };
      }
    } catch (e) {}
  }

  $('notif-banner').onclick = (e) => {
    if (e.target === $('notif-close')) return;
    $('notif-banner').hidden = true;
    if (notifClickAction) notifClickAction();
  };
  $('notif-close').onclick = (e) => {
    e.stopPropagation();
    $('notif-banner').hidden = true;
  };

  function updateSysNotifButton() {
    const btn = $('enable-sys-notif');
    if (!('Notification' in window)) {
      btn.hidden = true;
      return;
    }
    if (Notification.permission === 'granted') {
      btn.textContent = '✓ System Notification ဖွင့်ပြီးပါပြီ';
      btn.disabled = true;
    } else if (Notification.permission === 'denied') {
      btn.textContent = 'Browser Setting မှ Notification ပြန်ဖွင့်ပေးပါ';
    }
  }
  updateSysNotifButton();
  $('enable-sys-notif').onclick = async () => {
    if (!('Notification' in window)) return;
    try {
      const res = await Notification.requestPermission();
      updateSysNotifButton();
      if (res === 'granted') say('System Notification ဖွင့်ပြီးပါပြီ။', 'ok');
    } catch (e) {}
  };

  function getPendingLeaveRequests() {
    if (!currentProjId || legacyPersonalMode) return [];
    return Object.values(projectMembersMap)
      .filter((mb) => mb && mb.leaveRequest && mb.leaveRequest.status === 'pending')
      .sort((a, b) => (b.leaveRequest.requestedAt || 0) - (a.leaveRequest.requestedAt || 0));
  }

  function hasPendingDeleteForMe() {
    if (!isAdmin || !currentProjId || legacyPersonalMode || !currentProjData || !currentUser) return false;
    const dr = currentProjData.deleteRequest;
    if (!dr || !dr.requestedByUid) return false;
    const approved = Array.isArray(dr.approvedUids) ? dr.approvedUids : [dr.requestedByUid];
    return !approved.includes(currentUser.uid);
  }

  function updateMenuBadge() {
    const mb = $('menu-badge');
    if (!mb) return;
    const chatCnt = (unreadChatCount > 0 && activeTab !== 'chat') ? unreadChatCount : 0;
    const reqCnt = (isAdmin && !!currentProjId && !legacyPersonalMode)
      ? (pendingRequests.length + getPendingLeaveRequests().length + (hasPendingDeleteForMe() ? 1 : 0))
      : 0;
    const total = chatCnt + reqCnt;
    if (total > 0) {
      mb.textContent = total > 99 ? '99+' : String(total);
      mb.hidden = false;
    } else {
      mb.hidden = true;
    }
  }

  function updateChatUnreadBadge() {
    const el = $('chat-unread-badge');
    if (unreadChatCount > 0 && activeTab !== 'chat') {
      el.textContent = unreadChatCount > 99 ? '99+' : String(unreadChatCount);
      el.hidden = false;
    } else {
      el.hidden = true;
    }
    updateMenuBadge();
  }

  function compressImageFile(file, maxDim = 760, quality = 0.72) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(url);
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.width * scale));
        c.height = Math.max(1, Math.round(img.height * scale));
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL('image/jpeg', quality));
      };
      img.onerror = (e) => { URL.revokeObjectURL(url); reject(e); };
      img.src = url;
    });
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      say(successMsg || 'Copy ကူးပြီးပါပြီ။', 'ok');
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.append(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      say(successMsg || 'Copy ကူးပြီးပါပြီ။', 'ok');
    }
  }

  // Lightbox & Rules Modal
  function openLightbox(src) {
    if (!src) return;
    $('img-modal-src').src = src;
    $('img-modal').hidden = false;
  }
  $('img-modal-close').onclick = () => { $('img-modal').hidden = true; };
  $('img-modal').addEventListener('click', (e) => { if (e.target === $('img-modal')) $('img-modal').hidden = true; });

  $('rules-code-box').textContent = FIRESTORE_RULES_TEXT;
  const openRulesModal = () => { $('rules-modal').hidden = false; };
  $('banner-open-rules').onclick = openRulesModal;
  if ($('open-rules-modal')) $('open-rules-modal').onclick = openRulesModal;
  $('rules-close').onclick = () => { $('rules-modal').hidden = true; };
  $('rules-modal').addEventListener('click', (e) => { if (e.target === $('rules-modal')) $('rules-modal').hidden = true; });
  $('banner-copy-rules').onclick = () => copyText(FIRESTORE_RULES_TEXT, 'v4 Firestore Rules Copy ကူးပြီးပါပြီ။ Firebase Console တွင် Publish လုပ်ပါ။');
  $('rules-copy-btn').onclick = () => copyText(FIRESTORE_RULES_TEXT, 'v4 Firestore Rules Copy ကူးပြီးပါပြီ။');

  // =========================================================================
  // Appearance & Theme Controller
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

    document.querySelectorAll('#mode-seg button').forEach((b) =>
      b.classList.toggle('active', b.dataset.mode === curMode)
    );
    document.querySelectorAll('#palette-grid .palette-btn').forEach((b) =>
      b.classList.toggle('active', b.dataset.palette === curPalette)
    );
  }

  document.querySelectorAll('#mode-seg button').forEach((b) => { b.onclick = () => applyAppearance(b.dataset.mode, null); });
  document.querySelectorAll('#palette-grid .palette-btn').forEach((b) => { b.onclick = () => applyAppearance(null, b.dataset.palette); });
  $('quick-mode').onclick = () => {
    const dark = isDarkActive(document.documentElement.dataset.mode);
    applyAppearance(dark ? 'light' : 'dark', null);
  };
  applyAppearance(localStorage.getItem('ms_mode') || 'auto', localStorage.getItem('ms_palette') || 'navy');

  // =========================================================================
  // Per-Project Role UI Helper
  // =========================================================================
  function applyRoleUI() {
    const admin = canEdit();
    document.querySelectorAll('.admin-only').forEach((el) => {
      if (el.id === 'rtot') {
        el.hidden = !admin || !currentProjId || !(set.noTot || []).length;
      } else if (el.id === 'project-profile-card') {
        el.hidden = !isAdmin || !currentProjId || legacyPersonalMode;
      } else if (el.id === 'pending-requests-card') {
        el.hidden = !isAdmin || !currentProjId || legacyPersonalMode || !pendingRequests.length;
      } else if (el.id === 'pending-leave-card') {
        el.hidden = !isAdmin || !currentProjId || legacyPersonalMode || !getPendingLeaveRequests().length;
      } else if (el.id === 'proj-delete-req-box') {
        // Controlled by renderDeleteRequestUI()
      } else if (el.id === 'pdel-note') {
        el.hidden = !isAdmin || !currentProjId || legacyPersonalMode;
      } else {
        el.hidden = !admin || !currentProjId;
      }
    });

    const teamPanel = $('admin-panel');
    if (teamPanel) teamPanel.hidden = !currentProjId || legacyPersonalMode;

    document.querySelectorAll('.member-only').forEach((el) => {
      el.hidden = admin || !currentProjId;
    });

    const roleBadge = $('profile-role-badge');
    if (roleBadge) {
      if (!currentProjId) {
        roleBadge.textContent = 'USER';
        roleBadge.className = 'role-badge';
      } else {
        roleBadge.textContent = admin ? 'PROJECT ADMIN' : 'MEMBER';
        roleBadge.className = 'role-badge ' + (admin ? 'admin' : 'member');
      }
    }

    $('sheet-tip-text').textContent = admin
      ? 'အကွက်ကိုနှိပ်ပြီး တိုက်ရိုက်ပြင်နိုင် · ဖိထားပြီး အစီအစဉ်ရွှေ့/ဖျက်နိုင်'
      : 'Project Admin တင်ထားသော လစဉ်စာရင်း (ကြည့်ရှုရန်နှင့် Comment ရေးရန်သာ)';

    const cardTip = $('card-view-tip');
    if (cardTip) {
      cardTip.textContent = admin
        ? 'Member icon ကိုနှိပ်၍ ထိုသူ၏ လစဉ် / တစ်နှစ်စာ Slip Sheet ထုတ်ယူနိုင်ပါသည်'
        : 'Member icon ကိုနှိပ်၍ ထိုသူ၏ လစဉ် / တစ်နှစ်စာ စာရင်းကို ကြည့်ရှုနိုင်ပါသည်';
    }

    if (!admin && activeChatRoom === 'admins') {
      selectChatRoom('general');
    }
    if (!admin && activeTab === 'export') {
      switchTab('statement');
      return;
    }
    if (typeof renderProjectProfileCard === 'function') renderProjectProfileCard();
    if (typeof updateRequestAlerts === 'function') updateRequestAlerts();
    if (typeof renderDeleteRequestUI === 'function') renderDeleteRequestUI();
  }

  function renderDeleteRequestUI() {
    const box = $('proj-delete-req-box');
    const banner = $('del-alert-banner');
    const pdelBtn = $('pdel');
    if (!box || !banner || !pdelBtn) return;

    const dr = currentProjData && currentProjData.deleteRequest;
    const active = isAdmin && !!currentProjId && !legacyPersonalMode && !!(dr && dr.requestedByUid);
    const pdelNote = $('pdel-note');
    if (pdelNote && isAdmin && currentProjData && !legacyPersonalMode) {
      pdelNote.textContent = isSoloProject(currentProjData)
        ? '🔒 မိမိတစ်ဦးတည်းရှိသော Project ဖြစ်၍ တိုက်ရိုက်ဖျက်နိုင်ပြီး Deleted History မှ ပြန်ယူသုံးနိုင်ပါသည်။'
        : '🔒 အဖွဲ့ဝင်ရှိသော Project ဖြစ်၍ Admin ၂ ဦး (အဆိုပြုသူ + ထောက်ခံသူ) သဘောတူမှသာ ဖျက်နိုင်ပါမည်။';
    }

    if (!active) {
      box.hidden = true;
      banner.hidden = true;
      pdelBtn.hidden = !canEdit() || !currentProjId;
      updateMenuBadge();
      return;
    }

    const approved = Array.isArray(dr.approvedUids) ? dr.approvedUids : [dr.requestedByUid];
    const iProposed = !!(currentUser && (dr.requestedByUid === currentUser.uid || approved.includes(currentUser.uid)));
    const pName = (currentProjData && currentProjData.name) || 'Project';
    const byName = dr.requestedByName || dr.requestedByEmail || 'Admin';

    box.hidden = false;
    pdelBtn.hidden = true;
    $('del-req-title').textContent = '⚠️ Project ဖျက်ရန် အဆိုပြုထားသည် (1/2 Admin)';
    if (iProposed) {
      $('del-req-detail').textContent = `သင် (${byName}) မှ “${pName}” ကို ဖျက်ရန် အဆိုပြုထားပါသည်။ အခြား Admin တစ်ဦး ထပ်မံထောက်ခံ (Confirm) မှသာ Project အပြီးတိုင် ပျက်သွားပါမည်။`;
      $('pdel-confirm').hidden = true;
      $('pdel-cancel').textContent = 'အဆိုပြုချက် ပယ်ဖျက်မည်';
    } else {
      $('del-req-detail').textContent = `${byName} မှ “${pName}” ကို ဖျက်ရန် အဆိုပြုထားပါသည်။ သင်ထပ်မံထောက်ခံပါက Project နှင့် စာရင်းအားလုံး အပြီးတိုင် ပျက်သွားပါမည်။`;
      $('pdel-confirm').hidden = false;
      $('pdel-cancel').textContent = 'ငြင်းပယ် / ပယ်ဖျက်မည်';
    }

    banner.hidden = activeTab === 'settings';
    $('del-alert-title').textContent = iProposed
      ? '⚠️ Project ဖျက်ရန် အဆိုပြုထားသည် (အခြား Admin ထောက်ခံမှု စောင့်နေဆဲ)'
      : `⚠️ ${byName} မှ Project ဖျက်ရန် အဆိုပြုထားသည်`;
    $('del-alert-sub').textContent = iProposed
      ? 'အခြား Admin တစ်ဦး ထောက်ခံမှသာ ဖျက်ပစ်ပါမည်။ Settings တွင် ပယ်ဖျက်နိုင်ပါသည်။'
      : 'Settings တွင် စစ်ဆေးပြီး ထောက်ခံ (Confirm) သို့မဟုတ် ပယ်ဖျက်နိုင်ပါသည်။';
    updateMenuBadge();
  }

  $('del-alert-go').onclick = () => {
    switchTab('settings');
    setTimeout(() => {
      const box = $('proj-delete-req-box');
      if (box && !box.hidden) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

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
  }

  function updateSlideUI(idx) {
    slideIdx = Math.max(0, Math.min(2, idx));
    document.querySelectorAll('#w-dots button').forEach((d, i) => d.classList.toggle('active', i === slideIdx));
    $('w-next').textContent = slideIdx === 2
      ? (welcomeReturnToApp ? 'App သို့ ပြန်သွားမည်' : 'စတင်အသုံးပြုမည်')
      : 'ရှေ့ဆက်မည်';
  }

  function goToSlide(idx) {
    const track = $('w-track');
    track.scrollTo({ left: idx * (track.clientWidth + 16), behavior: 'smooth' });
    updateSlideUI(idx);
  }

  $('w-track').addEventListener('scroll', () => {
    const track = $('w-track');
    const idx = Math.round(track.scrollLeft / ((track.clientWidth || 1) + 16));
    if (idx !== slideIdx) updateSlideUI(idx);
  }, { passive: true });
  document.querySelectorAll('#w-dots button').forEach((b) => { b.onclick = () => goToSlide(+b.dataset.slide); });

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
  $('w-next').onclick = () => (slideIdx < 2 ? goToSlide(slideIdx + 1) : finishWelcome());
  $('show-welcome').onclick = () => { welcomeReturnToApp = false; $('gate').hidden = true; $('welcome').hidden = false; goToSlide(0); };
  $('replay-welcome').onclick = () => { welcomeReturnToApp = true; $('app').hidden = true; $('welcome').hidden = false; goToSlide(0); };

  let authMode = 'login';
  document.querySelectorAll('#auth-tabs button').forEach((b) => {
    b.onclick = () => {
      authMode = b.dataset.auth;
      document.querySelectorAll('#auth-tabs button').forEach((x) => x.classList.toggle('active', x === b));
      $('login').hidden = authMode !== 'login';
      $('signup').hidden = authMode !== 'signup';
      $('reset').hidden = authMode !== 'login';
      $('pw').autocomplete = authMode === 'login' ? 'current-password' : 'new-password';
      showAuthAlert('');
    };
  });
  $('pw-eye').onclick = () => { $('pw').type = $('pw').type === 'password' ? 'text' : 'password'; };

  // =========================================================================
  // Core Accounting Helpers & Cross-Year Carry-Forward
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
    const rawIdx = (!canEdit() && localPreviewTheme !== null) ? localPreviewTheme : set.theme;
    const idx = TH[rawIdx] ? rawIdx : 0;
    const t = TH[idx];
    const s = $('sheet').style;
    ['--sbg', '--th', '--acc', '--tot', '--hb', '--ht'].forEach((v, i) => s.setProperty(v, t[i + 2]));
    $('theme').value = idx;
    document.querySelectorAll('#sheet-theme-grid .swatch-card').forEach((card, i) => card.classList.toggle('active', i === idx));
    return t;
  }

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
    btn.onclick = () => {
      if (canEdit()) { localPreviewTheme = null; setS({ theme: i }); }
      else { localPreviewTheme = i; theme(); }
    };
    swatchGrid.append(btn);
  });
  $('theme').onchange = () => { if (canEdit()) setS({ theme: +$('theme').value }); };

  function carry() {
    if (!canEdit()) return;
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
    if (!canEdit() || !col) return Promise.resolve(false);
    const c = col;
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
        say('သိမ်းပြီးပါပြီ။', 'ok');
        return true;
      } catch (e) {
        say('မသိမ်းနိုင်ပါ။ အင်တာနက် သို့မဟုတ် Admin ခွင့်ပြုချက်ကို စစ်ပါ။', 'err');
        return false;
      }
    }).then((ok) => {
      if (!$('tb').querySelector('input')) render();
      return ok;
    }));
  }

  const setS = (o) => {
    if (!canEdit()) return;
    set = { ...set, ...o };
    put('settings', set);
    render();
  };

  function known(id) {
    id = norm(id);
    if (!id) return '';
    // Check mapped project members roster first!
    for (const mb of Object.values(projectMembersMap)) {
      if (mb.sheetId && norm(mb.sheetId) === id && mb.sheetName) return mb.sheetName;
    }
    if (set.names && set.names['k' + id]) return set.names['k' + id];
    for (const k of Object.keys(data).sort().reverse()) {
      const r = rows(k).find((x) => norm(x.id) === id);
      if (r) return r.name;
    }
    return '';
  }

  function learn(id, name) {
    if (!canEdit()) return;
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
    if (slot && wrap && wrap.parentElement !== slot) slot.append(wrap);
  }

  // =========================================================================
  // Slide-Out Side Navigation Drawer
  // =========================================================================
  let drawerCloseTimer = null;

  function syncDrawerMeta() {
    if (currentUser) {
      $('drawer-avatar').src = currentUser.photoURL || DEFAULT_LOGO;
      $('drawer-user-name').textContent = myNameOf(currentUser);
      $('drawer-user-email').textContent = currentUser.email || 'Connected Account';
    }
    const drb = $('drawer-role-badge');
    if (drb) {
      if (!currentProjId) {
        drb.textContent = 'USER';
        drb.className = 'role-badge';
      } else {
        const owner = isProjOwner(currentProjData, currentUser);
        const adm = canEdit();
        drb.textContent = owner ? 'OWNER' : (adm ? 'ADMIN' : 'MEMBER');
        drb.className = 'role-badge ' + (adm ? 'admin' : 'member');
      }
    }
    $('drawer-proj-logo').src = projLogoOf(currentProjData);
    $('drawer-proj-name').textContent = (currentProjData && currentProjData.name) || 'Project ရွေး / ရှာရန်';
  }

  function openDrawer() {
    const bd = $('side-drawer-backdrop');
    if (!bd) return;
    clearTimeout(drawerCloseTimer);
    syncDrawerMeta();
    bd.hidden = false;
    requestAnimationFrame(() => bd.classList.add('open'));
  }

  function closeDrawer() {
    const bd = $('side-drawer-backdrop');
    if (!bd || bd.hidden) return;
    bd.classList.remove('open');
    clearTimeout(drawerCloseTimer);
    drawerCloseTimer = setTimeout(() => { bd.hidden = true; }, 230);
  }

  $('menu-btn').onclick = openDrawer;
  $('drawer-close').onclick = closeDrawer;
  $('side-drawer-backdrop').addEventListener('click', (e) => {
    if (e.target === $('side-drawer-backdrop')) closeDrawer();
  });
  $('drawer-proj-btn').onclick = () => { closeDrawer(); openProjectModal('mine'); };
  $('drawer-discover-btn').onclick = () => { closeDrawer(); openProjectModal('discover'); };
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('side-drawer-backdrop').hidden) closeDrawer();
  });

  // Swipe-left to close drawer on touch devices
  let drawerTouchX = null;
  $('side-drawer').addEventListener('touchstart', (e) => {
    drawerTouchX = e.touches && e.touches[0] ? e.touches[0].clientX : null;
  }, { passive: true });
  $('side-drawer').addEventListener('touchend', (e) => {
    if (drawerTouchX === null) return;
    const endX = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientX : drawerTouchX;
    if (endX - drawerTouchX < -55) closeDrawer();
    drawerTouchX = null;
  }, { passive: true });

  function switchTab(tab) {
    if (tab === 'export' && !canEdit()) {
      say('Admin များသာ Project Sheet ထုတ်ယူနိုင်ပါသည်။', 'err');
      tab = 'statement';
    }
    activeTab = tab;
    closeDrawer();
    document.querySelectorAll('.nav-item').forEach((n) => n.classList.toggle('active', n.dataset.tab === tab));
    ['statement', 'yearly', 'chat', 'export', 'members', 'settings'].forEach((t) => { $('tab-' + t).hidden = t !== tab; });

    const needsProj = tab === 'statement' || tab === 'yearly' || tab === 'export' || tab === 'chat' || tab === 'members';
    if (!currentProjId && needsProj) {
      $('workspace').hidden = true;
      $('noproj-view').hidden = false;
    } else {
      $('noproj-view').hidden = true;
      $('workspace').hidden = false;
    }

    applyRoleUI();

    if (tab === 'statement') {
      if (m < 0) m = lastMonth;
      mountSheetTo('statement-sheet-slot');
    } else if (tab === 'export') {
      mountSheetTo('export-sheet-slot');
    } else if (tab === 'chat') {
      unreadChatCount = 0;
      updateChatUnreadBadge();
      if (currentProjId && !legacyPersonalMode && !unsubChat) selectChatRoom(activeChatRoom);
    }

    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  document.querySelectorAll('.nav-item').forEach((btn) => { btn.onclick = () => switchTab(btn.dataset.tab); });
  $('req-alert-go').onclick = () => switchTab('members');

  document.querySelectorAll('#view-toggle button').forEach((btn) => {
    btn.onclick = () => {
      statementView = btn.dataset.view;
      document.querySelectorAll('#view-toggle button').forEach((b) => b.classList.toggle('active', b === btn));
      $('sheet-view').hidden = statementView !== 'sheet';
      $('card-view').hidden = statementView !== 'cards';
    };
  });

  document.querySelectorAll('#export-scope button').forEach((btn) => {
    btn.onclick = () => {
      if (btn.dataset.scope === 'year') { if (m >= 0) lastMonth = m; m = -1; }
      else m = lastMonth;
      render();
    };
  });

  $('hero-export').onclick = () => { if (m < 0) m = lastMonth; switchTab('export'); };
  $('hero-report-btn').onclick = () => { switchTab('chat'); openReportModal(); };
  $('yr-export-btn').onclick = () => { if (m >= 0) lastMonth = m; m = -1; switchTab('export'); };

  document.querySelectorAll('#chart-cur-pills button').forEach((btn) => {
    btn.onclick = () => {
      chartCurIdx = +btn.dataset.cur;
      document.querySelectorAll('#chart-cur-pills button').forEach((b) => b.classList.toggle('active', b === btn));
      renderYearly();
    };
  });

  // =========================================================================
  // Render Engine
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
          (canEdit() ? `<button type="button" class="btn btn-primary btn-sm" id="empty-add-btn">+ အတန်းသစ် ထည့်ရန်</button>` : '') +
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
      (set.cols || []).forEach((c) => { if (r.x && r.x[c.k]) metaBits.push(c.name + ': ' + r.x[c.k]); });

      card.innerHTML =
        `<button type="button" class="member-icon-btn" title="တစ်ဦးချင်း Slip Sheet ထုတ်ရန်" aria-label="Member Slip Sheet">` +
          `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M5 20c1.5-3.5 4.2-5 7-5s5.5 1.5 7 5"/></svg>` +
          `<span class="mi-num num">${i + 1}</span>` +
        `</button>` +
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
        metaBits.forEach((t) => { const sp = document.createElement('span'); sp.textContent = t; metaEl.append(sp); });
      } else {
        const sp = document.createElement('span');
        sp.textContent = r.c ? 'ရှေ့လမှ ကူးယူထားသည်' : (canEdit() ? 'ပြင်ဆင်ရန် နှိပ်ပါ' : 'Slip Sheet ကြည့်ရန် နှိပ်ပါ');
        metaEl.append(sp);
      }
      card.querySelector('.member-icon-btn').onclick = (e) => {
        e.stopPropagation();
        openMemberSlipModal(r);
      };
      card.onclick = () => (canEdit() ? openEditForm(i) : openMemberSlipModal(r));
      box.append(card);
    });
  }

  // =========================================================================
  // Individual Member Monthly & Yearly Slip Sheet Modal + A4 Export
  // =========================================================================
  let activeMemberSlipRow = null;
  let memberSlipScope = 'month'; // 'month' | 'year'

  function openMemberSlipModal(r) {
    if (!r) return;
    activeMemberSlipRow = r;
    memberSlipScope = 'month';
    document.querySelectorAll('#ms-scope button').forEach((b) =>
      b.classList.toggle('active', b.dataset.mscope === 'month')
    );
    $('ms-title').textContent = r.name || 'Member Slip Sheet';
    $('ms-subtitle').textContent = `${r.id ? 'ID: ' + r.id + ' · ' : ''}${y} ခုနှစ်`;
    renderMemberSlip();
    $('member-slip-modal').hidden = false;
  }

  function renderMemberSlip() {
    if (!activeMemberSlipRow) return;
    const targetPid = pid(activeMemberSlipRow);
    const t = theme();
    const ms = $('msheet');
    ['--sbg', '--th', '--acc', '--tot', '--hb', '--ht'].forEach((v, i) => ms.style.setProperty(v, t[i + 2]));

    $('mst').textContent = set.title || 'လစဉ်ငွေစာရင်း';
    $('mimg').src = set.logo || projLogoOf(currentProjData);
    const idLabel = activeMemberSlipRow.id ? ` (ID: ${activeMemberSlipRow.id})` : '';
    const activeM = m < 0 ? lastMonth : m;
    $('msub').textContent = memberSlipScope === 'month'
      ? `${activeMemberSlipRow.name}${idLabel} — ${M[activeM]} ${y} Slip Sheet`
      : `${activeMemberSlipRow.name}${idLabel} — ${y} တစ်နှစ်စာ အချုပ်`;

    const mtb = $('mtb');
    mtb.textContent = '';
    const h = mtb.createTHead();
    const b = mtb.createTBody();
    const f = mtb.createTFoot();

    if (memberSlipScope === 'month') {
      const mk = y + '-' + String(activeM + 1).padStart(2, '0');
      const matched = rows(mk).filter((x) => pid(x) === targetPid);
      const extraCols = set.cols || [];
      const headers = ['စဉ်', lab('id'), lab('name'), lab('amt'), lab('cur'), lab('date'), ...extraCols.map((c) => c.name), lab('note')];
      h.append(tr(headers, 'th', [3]));
      if (!matched.length) {
        const e = tr(['စာရင်း မရှိသေးပါ။'], 'td', []);
        e.firstChild.colSpan = headers.length;
        b.append(e);
      } else {
        matched.forEach((r, idx) => {
          const cells = [idx + 1, r.id || '', r.name || '', fmt(r.amt || 0), curOf(r), r.date || '', ...extraCols.map((c) => (r.x || {})[c.k] || ''), r.note || ''];
          b.append(tr(cells, 'td', [3]));
        });
      }
      const sums = tot(matched);
      let anyTot = false;
      sums.forEach((v_, ci) => {
        if (v_ > 0 || (ci === 0 && !matched.some((r) => r.amt > 0))) {
          if (v_ > 0) anyTot = true;
        }
      });
      sums.forEach((v_, ci) => {
        if (anyTot && v_ === 0) return;
        if (!anyTot && CUR[ci] !== curOf(activeMemberSlipRow)) return;
        const e = tr(['စုစုပေါင်း', fmt(v_), CUR[ci], ''], 'td', [1]);
        e.firstChild.colSpan = 3;
        e.lastChild.colSpan = Math.max(1, headers.length - 5);
        f.append(e);
      });
    } else {
      h.append(tr(['လ', lab('amt'), lab('cur'), lab('date'), lab('note')], 'th', [1]));
      let allMatched = [];
      M.forEach((mName, mi) => {
        const mk = y + '-' + String(mi + 1).padStart(2, '0');
        const list = rows(mk).filter((x) => pid(x) === targetPid);
        allMatched = allMatched.concat(list);
        if (!list.length) {
          b.append(tr([`${mName} ${y}`, '0', curOf(activeMemberSlipRow), '', ''], 'td', [1]));
        } else if (list.length === 1) {
          const r = list[0];
          b.append(tr([`${mName} ${y}`, fmt(r.amt || 0), curOf(r), r.date || '', r.note || ''], 'td', [1]));
        } else {
          list.forEach((r, idx) => {
            b.append(tr([idx === 0 ? `${mName} ${y}` : '', fmt(r.amt || 0), curOf(r), r.date || '', r.note || ''], 'td', [1]));
          });
        }
      });
      const sums = tot(allMatched);
      const hasAny = sums.some((v_) => v_ > 0);
      sums.forEach((v_, ci) => {
        if (hasAny && v_ === 0) return;
        if (!hasAny && CUR[ci] !== curOf(activeMemberSlipRow)) return;
        const e = tr(['တစ်နှစ်စာ စုစုပေါင်း', fmt(v_), CUR[ci], ''], 'td', [1]);
        e.lastChild.colSpan = 2;
        f.append(e);
      });
    }
  }

  async function exportMemberSlip(fmtType, preferShare = false) {
    if (!activeMemberSlipRow) return;
    say('Member Slip ပြင်ဆင်နေပါတယ်…', 'busy');
    const ms = $('msheet'), mtb = $('mtb'), wrap = $('msheet-wrap');
    const safeTag = (activeMemberSlipRow.id || activeMemberSlipRow.name || 'member').replace(/[^\w\u1000-\u109F-]+/g, '_');
    const activeM = m < 0 ? lastMonth : m;
    const periodTag = memberSlipScope === 'month' ? `${y}-${String(activeM + 1).padStart(2, '0')}` : `${y}-summary`;
    const filename = `slip-${safeTag}-${periodTag}.${fmtType}`;
    const mime = fmtType === 'jpg' ? 'image/jpeg' : 'application/pdf';
    try {
      await document.fonts.ready;
      ms.classList.add('exp');
      ms.style.width = '760px';
      ms.style.minHeight = '1075px';
      wrap.style.overflow = 'visible';
      const c = await html2canvas(ms, { scale: 2, backgroundColor: '#ffffff', windowWidth: 800, useCORS: true });
      const a4 = document.createElement('canvas');
      a4.width = 1588; a4.height = 2246;
      const g = a4.getContext('2d');
      g.fillStyle = theme()[1];
      g.fillRect(0, 0, 1588, 2246);
      const k = Math.min(1588 / c.width, 2246 / c.height);
      g.drawImage(c, (1588 - c.width * k) / 2, 0, c.width * k, c.height * k);
      const blob = fmtType === 'jpg'
        ? await new Promise((r) => a4.toBlob(r, 'image/jpeg', 0.94))
        : (() => {
            const p = new jspdf.jsPDF('p', 'pt', 'a4');
            p.addImage(a4.toDataURL('image/jpeg', 0.94), 'JPEG', 0, 0, 595.28, 841.89);
            return p.output('blob');
          })();

      if (preferShare && navigator.canShare) {
        const file = new File([blob], filename, { type: mime });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ title: $('msub').textContent, files: [file] });
          say('မျှဝေပြီးပါပြီ။', 'ok');
          return;
        }
      }
      const l = document.createElement('a');
      l.href = URL.createObjectURL(blob);
      l.download = filename;
      l.click();
      setTimeout(() => URL.revokeObjectURL(l.href), 4000);
      say(fmtType.toUpperCase() + ' Slip Sheet သိမ်းပြီးပါပြီ။', 'ok');
    } catch (e) {
      if (e && e.name === 'AbortError') return say('');
      say('Slip Sheet မသိမ်းနိုင်သေးပါ။ ထပ်ကြိုးစားပါ။', 'err');
    } finally {
      ms.classList.remove('exp');
      wrap.style.overflow = '';
      ms.style.width = ms.style.minHeight = '';
    }
  }

  document.querySelectorAll('#ms-scope button').forEach((b) => {
    b.onclick = () => {
      memberSlipScope = b.dataset.mscope;
      document.querySelectorAll('#ms-scope button').forEach((x) => x.classList.toggle('active', x === b));
      renderMemberSlip();
    };
  });
  $('ms-close').onclick = () => { $('member-slip-modal').hidden = true; };
  $('member-slip-modal').addEventListener('click', (e) => { if (e.target === $('member-slip-modal')) $('member-slip-modal').hidden = true; });
  $('ms-pdf').onclick = () => { if (!canEdit()) return say('Admin များသာ Project Sheet ထုတ်ယူနိုင်ပါသည်။', 'err'); exportMemberSlip('pdf', false); };
  $('ms-jpg').onclick = () => { if (!canEdit()) return say('Admin များသာ Project Sheet ထုတ်ယူနိုင်ပါသည်။', 'err'); exportMemberSlip('jpg', false); };
  $('ms-share').onclick = () => { if (!canEdit()) return say('Admin များသာ Project Sheet ထုတ်ယူနိုင်ပါသည်။', 'err'); exportMemberSlip('jpg', true); };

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
      colEl.onclick = () => { m = pm.i; lastMonth = pm.i; switchTab('statement'); };
      chart.append(colEl);
    });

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
      item.onclick = () => { m = pm.i; lastMonth = pm.i; switchTab('statement'); };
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
      chip.append(txt);
      if (canEdit()) {
        const xBtn = document.createElement('button');
        xBtn.type = 'button';
        xBtn.textContent = '×';
        xBtn.onclick = () => ask(`“${c.name}” column ကို ဖျက်မလား။`, () => {
          hideC.clear();
          setS({ cols: (set.cols || []).filter((cc) => cc.k !== c.k) });
        });
        chip.append(xBtn);
      }
      box.append(chip);
    });
  }

  function render() {
    theme();
    fields();
    renderSettingsCols();

    $('rtot').hidden = !canEdit() || !(set.noTot || []).length;
    $('addcol').hidden = !canEdit() || m < 0;

    const v = (col && col.path || currentProjId) + '|' + y + '|' + m;
    if (v !== view) { view = v; hideR.clear(); hideC.clear(); }

    [...$('tabs').children].forEach((b, i) => {
      const isOn = i === (m < 0 ? 12 : m);
      b.classList.toggle('on', isOn);
      if (isOn && activeTab === 'statement') {
        b.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });

    document.querySelectorAll('#export-scope button').forEach((b) =>
      b.classList.toggle('active', (b.dataset.scope === 'year') === (m < 0))
    );
    $('export-period-badge').textContent = m < 0 ? `${y} နှစ်ချုပ်` : `${M[m]} ${y}`;

    const projLogo = projLogoOf(currentProjData);
    const activeLogo = set.logo || projLogo;
    $('st').textContent = set.title || 'လစဉ်ငွေစာရင်း';
    $('img').src = activeLogo;
    $('bar-logo').src = projLogo;
    $('logo-preview').src = activeLogo;
    $('sub').textContent = m < 0 ? `${y} တစ်နှစ်တာ အနှစ်ချုပ်` : `${M[m]} ${y} Slip Sheet`;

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
      renderComments();
    }

    if (activeTab === 'yearly') renderYearly();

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
    applyRoleUI();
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
        c.onchange = () => { c.checked ? set_.delete(i) : set_.add(i); render(); };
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
  // Project-Scoped Sheet Comments (Live + Notification + Admin Hide/Unhide)
  // =========================================================================
  function subscribeComments(projectId) {
    if (unsubComments) { unsubComments(); unsubComments = null; }
    allComments = [];
    if (!db || !projectId || legacyPersonalMode) {
      $('comments-card').hidden = legacyPersonalMode || !projectId;
      renderComments();
      return;
    }
    $('comments-card').hidden = false;
    let ready = false;
    unsubComments = db.collection('projects').doc(projectId)
      .collection('comments')
      .orderBy('createdAt', 'asc')
      .onSnapshot((snap) => {
        if (ready) {
          snap.docChanges().forEach((chg) => {
            if (chg.type === 'added') {
              const c = chg.doc.data();
              if (currentUser && c.uid !== currentUser.uid && !c.hidden) {
                showNotification({
                  title: `${c.name || 'Member'} · Comment အသစ်`,
                  text: c.text || '',
                  avatar: c.photo,
                  onClick: () => { switchTab('statement'); $('comments-card').scrollIntoView({ behavior: 'smooth' }); }
                });
              }
            }
          });
        }
        ready = true;
        allComments = snap.docs.map((d) => ({ _id: d.id, ...d.data() }));
        renderComments();
      }, () => {});
  }

  function renderComments() {
    const listEl = $('comment-list');
    const period = m < 0 ? `${y}-year` : key();
    const visible = allComments.filter((c) => {
      if (c.period !== period) return false;
      if (c.hidden && !isAdmin) return false;
      return true;
    });
    const publicCount = visible.filter((c) => !c.hidden).length;
    $('comment-count').textContent = isAdmin && visible.length !== publicCount
      ? `${publicCount} (+${visible.length - publicCount} hidden)`
      : String(publicCount);

    listEl.textContent = '';
    if (!visible.length) {
      listEl.innerHTML = `<p class="muted-empty">${M[m] || y} အတွက် မှတ်ချက် မရှိသေးပါ။</p>`;
      return;
    }

    visible.forEach((c) => {
      const item = document.createElement('div');
      item.className = 'comment-item' + (c.hidden ? ' is-hidden' : '');

      const av = document.createElement('img');
      av.className = 'comment-avatar';
      av.src = c.photo || DEFAULT_LOGO;
      av.alt = '';

      const body = document.createElement('div');
      body.className = 'comment-body';

      const meta = document.createElement('div');
      meta.className = 'comment-meta';
      const strong = document.createElement('strong');
      strong.textContent = c.name || 'Member';
      meta.append(strong);
      if (c.isAdmin) {
        const rb = document.createElement('span');
        rb.className = 'role-badge admin';
        rb.textContent = 'ADMIN';
        meta.append(rb);
      }
      if (c.hidden) {
        const ht = document.createElement('span');
        ht.className = 'hidden-tag';
        ht.textContent = 'ဖျောက်ထားသည်';
        meta.append(ht);
      }
      const tm = document.createElement('span');
      tm.className = 'comment-time';
      tm.textContent = fmtTime(c.createdAt);
      meta.append(tm);

      const txt = document.createElement('p');
      txt.className = 'comment-text';
      txt.textContent = c.text || '';
      body.append(meta, txt);

      const isMine = currentUser && c.uid === currentUser.uid;
      if (isAdmin || isMine) {
        const acts = document.createElement('div');
        acts.className = 'comment-actions';
        if (isAdmin) {
          const hideBtn = document.createElement('button');
          hideBtn.type = 'button';
          hideBtn.className = 'comment-act-btn';
          hideBtn.textContent = c.hidden ? 'ပြန်ပြမည် (Unhide)' : 'ဖျောက်မည် (Hide)';
          hideBtn.onclick = () => toggleHideComment(c._id, !c.hidden);
          acts.append(hideBtn);
        }
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'comment-act-btn danger';
        delBtn.textContent = 'ဖျက်မည်';
        delBtn.onclick = () => deleteComment(c._id);
        acts.append(delBtn);
        body.append(acts);
      }

      item.append(av, body);
      listEl.append(item);
    });
  }

  async function toggleHideComment(commentId, hidden) {
    if (!isAdmin || !currentProjId) return;
    try {
      await db.collection('projects').doc(currentProjId)
        .collection('comments').doc(commentId)
        .update({ hidden, hiddenBy: hidden ? myEmailOf(currentUser) : '' });
      say(hidden ? 'Comment ကို ဖျောက်ထားလိုက်ပါပြီ။' : 'Comment ကို ပြန်ပြလိုက်ပါပြီ။', 'ok');
    } catch (e) { say('Comment မပြောင်းနိုင်ပါ။', 'err'); }
  }

  async function deleteComment(commentId) {
    if (!currentProjId) return;
    try {
      await db.collection('projects').doc(currentProjId).collection('comments').doc(commentId).delete();
      say('Comment ဖျက်ပြီးပါပြီ။', 'ok');
    } catch (e) { say('Comment မဖျက်နိုင်ပါ။', 'err'); }
  }

  $('comment-form').onsubmit = async (e) => {
    e.preventDefault();
    if (!currentUser || !currentProjId || legacyPersonalMode) return;
    const text = $('comment-input').value.trim();
    if (!text) return;
    $('comment-send').disabled = true;
    const myMember = projectMembersMap[currentUser.uid] || {};
    try {
      await db.collection('projects').doc(currentProjId).collection('comments').add({
        period: m < 0 ? `${y}-year` : key(),
        uid: currentUser.uid,
        name: myMember.sheetName || myNameOf(currentUser),
        email: myEmailOf(currentUser),
        photo: currentUser.photoURL || '',
        isAdmin: !!isAdmin,
        text,
        hidden: false,
        createdAt: Date.now()
      });
      $('comment-input').value = '';
    } catch (err) { say('Comment မပို့နိုင်ပါ။', 'err'); }
    $('comment-send').disabled = false;
  };

  // =========================================================================
  // Project-Scoped Messenger Chat, Reports & Live Notification Listeners
  // =========================================================================
  function dmRoomId(uidA, uidB) {
    return 'dm_' + [uidA, uidB].sort().join('_');
  }

  function subscribeProjectChatNotifications(projectId) {
    if (unsubGeneralNotify) { unsubGeneralNotify(); unsubGeneralNotify = null; }
    if (unsubAdminNotify) { unsubAdminNotify(); unsubAdminNotify = null; }
    if (!db || !projectId || legacyPersonalMode) return;

    const watchRoom = (roomId, labelPrefix) => {
      let ready = false;
      return db.collection('projects').doc(projectId)
        .collection('chats').doc(roomId)
        .collection('messages')
        .orderBy('createdAt', 'desc')
        .limit(1)
        .onSnapshot((snap) => {
          if (!ready) { ready = true; return; }
          snap.docChanges().forEach((chg) => {
            if (chg.type === 'added') {
              const msg = chg.doc.data();
              if (!currentUser || msg.uid === currentUser.uid) return;
              if (activeTab !== 'chat' || activeChatRoom !== roomId) {
                unreadChatCount++;
                updateChatUnreadBadge();
              }
              const preview = msg.report
                ? `Payment Report: ${fmt(msg.report.amt || 0)} ${msg.report.cur || 'MMK'}${msg.report.note ? ' · ' + msg.report.note : ''}`
                : (msg.text || '📷 Slip Photo ပို့ထားသည်');
              showNotification({
                title: `${msg.name || 'Member'} · ${labelPrefix}`,
                text: preview,
                avatar: msg.photo,
                onClick: () => { switchTab('chat'); selectChatRoom(roomId); }
              });
            }
          });
        }, () => {});
    };

    unsubGeneralNotify = watchRoom('general', 'Report & Chat');
    if (isAdmin) {
      unsubAdminNotify = watchRoom('admins', 'Admin Chat');
    }
  }

  function renderDmStrip() {
    const strip = $('dm-strip');
    strip.textContent = '';
    if (!currentUser) return;
    const others = Object.values(projectMembersMap)
      .filter((u) => u.uid !== currentUser.uid)
      .sort((a, b) => (b.role === 'admin') - (a.role === 'admin') || (a.sheetName || a.name || '').localeCompare(b.sheetName || b.name || ''));

    others.forEach((u) => {
      const rid = dmRoomId(currentUser.uid, u.uid);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dm-person' + (activeChatRoom === rid ? ' active' : '');
      btn.innerHTML =
        `<div class="dm-avatar-wrap">` +
          `<img src="${u.photo || DEFAULT_LOGO}" alt="">` +
          (u.role === 'admin' ? `<span class="dm-admin-dot">A</span>` : '') +
        `</div>` +
        `<span></span>`;
      btn.querySelector('span:last-child').textContent = u.sheetName || u.name || (u.email || '').split('@')[0] || 'User';
      btn.onclick = () => selectChatRoom(rid, u);
      strip.append(btn);
    });
  }

  function selectChatRoom(roomId, dmTarget) {
    activeChatRoom = roomId;
    document.querySelectorAll('#chat-room-pills .chat-pill').forEach((p) =>
      p.classList.toggle('active', p.dataset.room === roomId)
    );
    renderDmStrip();

    const pName = (currentProjData && currentProjData.name) || 'Project';
    if (roomId === 'general') {
      $('chat-room-title').textContent = `${pName} · Report & Chat`;
      $('chat-room-sub').textContent = 'Member များ ငွေလွှဲ Report ပို့ပြီး Admin များ Sheet ထဲဖြည့်နိုင်သည်';
    } else if (roomId === 'admins') {
      $('chat-room-title').textContent = `${pName} · Admin Chat`;
      $('chat-room-sub').textContent = 'ဒီ Project ၏ Admin များသာ မြင်ရသော သီးသန့်ခန်း';
    } else {
      const target = dmTarget || Object.values(projectMembersMap).find((u) => dmRoomId(currentUser.uid, u.uid) === roomId);
      $('chat-room-title').textContent = target ? (target.sheetName || target.name || target.email) : 'Direct Message';
      $('chat-room-sub').textContent = target && target.sheetId ? `ID: ${target.sheetId} · 1-on-1 Messenger` : '1-on-1 Messenger Chat';
    }

    if (unsubChat) { unsubChat(); unsubChat = null; }
    if (!db || !currentProjId || legacyPersonalMode) {
      $('chat-messages').innerHTML = '<p class="muted-empty">Chat သုံးရန် Project တစ်ခုရွေးပြီး v4 Firestore Rules ကို Publish လုပ်ပေးပါ။</p>';
      return;
    }

    $('chat-messages').innerHTML = '<p class="muted-empty">စာများ ဖတ်နေပါတယ်…</p>';
    const projId = currentProjId;
    unsubChat = db.collection('projects').doc(projId)
      .collection('chats').doc(roomId)
      .collection('messages')
      .orderBy('createdAt', 'asc')
      .limitToLast(100)
      .onSnapshot((snap) => {
        if (currentProjId !== projId) return;
        renderChatMessages(projId, roomId, snap.docs.map((d) => ({ _id: d.id, ...d.data() })));
      }, () => {
        $('chat-messages').innerHTML = '<p class="muted-empty">စကားပြောခန်း မဖွင့်နိုင်သေးပါ။</p>';
      });
  }

  document.querySelectorAll('#chat-room-pills .chat-pill').forEach((p) => {
    p.onclick = () => selectChatRoom(p.dataset.room);
  });

  function renderChatMessages(projId, roomId, msgs) {
    const box = $('chat-messages');
    box.textContent = '';
    if (!msgs.length) {
      box.innerHTML = '<p class="muted-empty">မက်ဆေ့ချ် မရှိသေးပါ။ စတင်နှုတ်ဆက်ပါ သို့မဟုတ် Report ပို့ပါ။</p>';
      return;
    }

    msgs.forEach((msg) => {
      const mine = currentUser && msg.uid === currentUser.uid;
      const mb = projectMembersMap[msg.uid] || {};
      const displaySender = mb.sheetName || msg.name || 'Member';
      const row = document.createElement('div');
      row.className = 'msg-row' + (mine ? ' mine' : '');

      const av = document.createElement('img');
      av.className = 'msg-avatar';
      av.src = msg.photo || DEFAULT_LOGO;
      av.alt = '';

      const colEl = document.createElement('div');
      colEl.className = 'msg-col';

      if (!mine) {
        const sender = document.createElement('div');
        sender.className = 'msg-sender';
        const nm = document.createElement('span');
        nm.textContent = mb.sheetId ? `${displaySender} (ID: ${mb.sheetId})` : displaySender;
        sender.append(nm);
        if (msg.isAdmin) {
          const rb = document.createElement('span');
          rb.className = 'role-badge admin';
          rb.textContent = 'ADMIN';
          sender.append(rb);
        }
        colEl.append(sender);
      }

      if (msg.report) {
        const rep = msg.report;
        const card = document.createElement('div');
        card.className = 'report-card';
        card.innerHTML =
          `<div class="report-card-top">` +
            `<span class="report-tag">Payment Report</span>` +
            (msg.recorded ? `<span class="recorded-pill">✓ Sheet ထဲ ဖြည့်ပြီး</span>` : '') +
          `</div>` +
          `<div class="report-amt num"></div>` +
          `<div class="report-detail"></div>`;
        card.querySelector('.report-amt').textContent = `${fmt(rep.amt || 0)} ${rep.cur || 'MMK'}`;
        const bits = [];
        const effId = rep.id || mb.sheetId || '';
        const effName = rep.name || displaySender;
        if (effId) bits.push('ID: ' + effId);
        if (effName) bits.push('အမည်: ' + effName);
        if (rep.note) bits.push(rep.note);
        if (msg.recorded && msg.recordedPeriod) bits.push(`(${msg.recordedPeriod} တွင် ဖြည့်ပြီး)`);
        card.querySelector('.report-detail').textContent = bits.join(' · ');

        if (msg.image) {
          const img = document.createElement('img');
          img.className = 'msg-photo';
          img.src = msg.image;
          img.alt = 'Payment slip';
          img.onclick = () => openLightbox(msg.image);
          card.append(img);
        }

        if (isAdmin && !msg.recorded) {
          const fillBtn = document.createElement('button');
          fillBtn.type = 'button';
          fillBtn.className = 'fill-sheet-btn';
          fillBtn.textContent = '+ Sheet ထဲဖြည့် / Update လုပ်မည်';
          fillBtn.onclick = () => prefillSheetFromChat(projId, roomId, msg);
          card.append(fillBtn);
        }
        colEl.append(card);
      } else {
        const bubble = document.createElement('div');
        bubble.className = 'msg-bubble';
        if (msg.text) {
          const p = document.createElement('div');
          p.textContent = msg.text;
          bubble.append(p);
        }
        if (msg.image) {
          const img = document.createElement('img');
          img.className = 'msg-photo';
          img.src = msg.image;
          img.alt = 'Attached image';
          img.onclick = () => openLightbox(msg.image);
          bubble.append(img);
        }
        if (msg.recorded) {
          const rec = document.createElement('div');
          rec.style.marginTop = '6px';
          rec.innerHTML = `<span class="recorded-pill">✓ Sheet ထဲ ဖြည့်ပြီး</span>`;
          bubble.append(rec);
        }
        colEl.append(bubble);
      }

      const foot = document.createElement('div');
      foot.className = 'msg-foot';
      const tm = document.createElement('span');
      tm.className = 'msg-time';
      tm.textContent = fmtTime(msg.createdAt);
      foot.append(tm);
      if (msg.editedAt) {
        const ed = document.createElement('span');
        ed.className = 'edited-tag';
        ed.textContent = 'ပြင်ထားသည်';
        foot.append(ed);
      }
      // Strictly ONLY Project Admins or the original sender can Edit / Delete chat messages
      if (isAdmin || mine) {
        const canEditMsg = msg.report ? (isAdmin || !msg.recorded) : !!msg.text;
        if (canEditMsg) {
          const editBtn = document.createElement('button');
          editBtn.type = 'button';
          editBtn.className = 'comment-act-btn';
          editBtn.textContent = 'ပြင်';
          editBtn.onclick = () => openChatEditModal(projId, roomId, msg);
          foot.append(editBtn);
        }
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'comment-act-btn danger';
        del.textContent = 'ဖျက်';
        del.onclick = () => ask('ဒီမက်ဆေ့ချ်ကို ဖျက်မလား။', () => {
          db.collection('projects').doc(projId).collection('chats').doc(roomId).collection('messages').doc(msg._id).delete()
            .then(() => say('မက်ဆေ့ချ် ဖျက်ပြီးပါပြီ။', 'ok'))
            .catch(() => say('မဖျက်နိုင်ပါ။', 'err'));
        });
        foot.append(del);
      }
      colEl.append(foot);

      row.append(av, colEl);
      box.append(row);
    });

    box.scrollTop = box.scrollHeight;
  }

  // Chat Message Edit Modal (Admin or Original Sender Only)
  let editingChatCtx = null;
  function openChatEditModal(projId, roomId, msg) {
    const mine = currentUser && msg.uid === currentUser.uid;
    if (!isAdmin && !mine) return;
    editingChatCtx = { projId, roomId, msg };
    if (msg.report) {
      $('ce-h').textContent = 'Payment Report ပြင်ဆင်ရန်';
      $('ce-text-wrap').hidden = true;
      $('ce-rep-wrap').hidden = false;
      $('ce-id').value = msg.report.id || '';
      $('ce-name').value = msg.report.name || '';
      $('ce-amt').value = msg.report.amt ? String(msg.report.amt) : '';
      $('ce-cur').value = msg.report.cur || 'MMK';
      $('ce-note').value = msg.report.note || '';
    } else {
      $('ce-h').textContent = 'မက်ဆေ့ချ် ပြင်ဆင်ရန်';
      $('ce-rep-wrap').hidden = true;
      $('ce-text-wrap').hidden = false;
      $('ce-text').value = msg.text || '';
    }
    $('chat-edit-modal').hidden = false;
  }
  $('ce-cancel').onclick = () => { $('chat-edit-modal').hidden = true; editingChatCtx = null; };
  $('chat-edit-modal').addEventListener('click', (e) => {
    if (e.target === $('chat-edit-modal')) { $('chat-edit-modal').hidden = true; editingChatCtx = null; }
  });
  $('ce-save').onclick = async () => {
    if (!editingChatCtx) return;
    const { projId, roomId, msg } = editingChatCtx;
    const mine = currentUser && msg.uid === currentUser.uid;
    if (!isAdmin && !mine) return;
    $('ce-save').disabled = true;
    try {
      const ref = db.collection('projects').doc(projId).collection('chats').doc(roomId).collection('messages').doc(msg._id);
      if (msg.report) {
        const amt = $('ce-amt').value.trim() ? num($('ce-amt').value) : 0;
        const name = $('ce-name').value.trim();
        if (!name || isNaN(amt) || amt <= 0) {
          $('ce-save').disabled = false;
          return say('အမည်နှင့် ပမာဏ မှန်အောင် ဖြည့်ပါ။', 'err');
        }
        const note = $('ce-note').value.trim();
        const cur = noteCur(note) || $('ce-cur').value;
        await ref.update({
          report: { id: $('ce-id').value.trim(), name, amt, cur, note },
          editedAt: Date.now()
        });
      } else {
        const text = $('ce-text').value.trim();
        if (!text) {
          $('ce-save').disabled = false;
          return say('စာသား ဖြည့်ပါ။', 'err');
        }
        await ref.update({ text, editedAt: Date.now() });
      }
      $('chat-edit-modal').hidden = true;
      editingChatCtx = null;
      say('ပြင်ဆင်ပြီးပါပြီ။', 'ok');
    } catch (e) {
      say('မပြင်နိုင်ပါ။ Firestore Rules ကို စစ်ပါ။', 'err');
    }
    $('ce-save').disabled = false;
  };

  function prefillSheetFromChat(projectId, roomId, msg) {
    // Only Project Admins can fill Sheet entries, and ONLY from Payment Report messages
    if (!isAdmin || !msg || !msg.report) return;
    const rep = msg.report || {};
    const mb = projectMembersMap[msg.uid] || {};
    const mappedId = rep.id || mb.sheetId || '';
    const mappedName = rep.name || mb.sheetName || msg.name || '';
    const d = new Date();
    const todayStr = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;

    switchTab('statement');
    if (m < 0) m = lastMonth;

    // Smart check: if an unpaid carried-over row already exists for this member ID/Name, update it in place!
    const curRows = rows(key());
    const matchIdx = curRows.findIndex((r) => {
      if (r.amt && r.amt > 0) return false;
      if (mappedId && norm(r.id) === norm(mappedId)) return true;
      if (mappedName && (r.name || '').trim().toLowerCase() === mappedName.trim().toLowerCase()) return true;
      return false;
    });

    if (matchIdx >= 0) {
      openEditForm(matchIdx);
      pendingChatRecord = { projectId, roomId, msgId: msg._id };
      if (mappedId) $('fid').value = mappedId;
      if (mappedName) $('fname').value = mappedName;
      if (rep.amt) $('famt').value = String(rep.amt);
      if (rep.note || msg.text) $('fnote').value = rep.note || msg.text;
      const inferredCur = noteCur($('fnote').value);
      $('fcur').value = inferredCur || rep.cur || mb.defaultCur || curOf(curRows[matchIdx]);
      $('fcur').disabled = !!inferredCur;
      $('fdate').value = todayStr;
      $('fh').textContent = `စဉ် ${matchIdx + 1} ကို Chat Report မှ Update လုပ်နေသည်`;
    } else {
      pendingChatRecord = { projectId, roomId, msgId: msg._id };
      openNewForm();
      $('fid').value = mappedId;
      $('fname').value = mappedName;
      $('famt').value = rep.amt ? String(rep.amt) : '';
      $('fnote').value = rep.note || mb.defaultNote || msg.text || '';
      const inferredCur = noteCur($('fnote').value);
      $('fcur').value = inferredCur || rep.cur || mb.defaultCur || 'MMK';
      $('fcur').disabled = !!inferredCur;
      $('fdate').value = todayStr;
      $('fh').textContent = 'Chat Report မှ Sheet ထဲဖြည့်နေသည်';
    }
  }

  async function sendChatMessage({ text = '', image = '', report = null }) {
    if (!currentUser || !db || !currentProjId || legacyPersonalMode) return say('Chat ချိတ်ဆက်မှု မရသေးပါ။', 'err');
    if (!text && !image && !report) return;
    const projId = currentProjId;
    const roomId = activeChatRoom;
    const myMember = projectMembersMap[currentUser.uid] || {};
    const payload = {
      uid: currentUser.uid,
      name: myMember.sheetName || myNameOf(currentUser),
      email: myEmailOf(currentUser),
      photo: currentUser.photoURL || '',
      isAdmin: !!isAdmin,
      text,
      image,
      recorded: false,
      createdAt: Date.now()
    };
    if (report) payload.report = report;

    try {
      await db.collection('projects').doc(projId).collection('chats').doc(roomId).set({
        updatedAt: Date.now(),
        lastText: report ? `Report: ${fmt(report.amt || 0)} ${report.cur || 'MMK'}` : (text || '📷 Slip Photo')
      }, { merge: true });
      await db.collection('projects').doc(projId).collection('chats').doc(roomId).collection('messages').add(payload);
    } catch (e) {
      say('မက်ဆေ့ချ် မပို့နိုင်ပါ။', 'err');
    }
  }

  $('chat-photo').onchange = async () => {
    const f = $('chat-photo').files[0];
    if (!f) return;
    say('Slip ပုံ ပြင်ဆင်နေပါတယ်…', 'busy');
    try {
      pendingChatPhoto = await compressImageFile(f, 760, 0.72);
      $('chat-attach-img').src = pendingChatPhoto;
      $('chat-attach-preview').hidden = false;
      say('');
    } catch (e) { say('ပုံဖတ်မရပါ။', 'err'); }
  };
  $('chat-attach-clear').onclick = () => {
    pendingChatPhoto = '';
    $('chat-photo').value = '';
    $('chat-attach-preview').hidden = true;
  };
  $('chat-form').onsubmit = async (e) => {
    e.preventDefault();
    const text = $('chat-input').value.trim();
    const image = pendingChatPhoto;
    if (!text && !image) return;
    $('chat-send').disabled = true;
    $('chat-input').value = '';
    pendingChatPhoto = '';
    $('chat-photo').value = '';
    $('chat-attach-preview').hidden = true;
    await sendChatMessage({ text, image });
    $('chat-send').disabled = false;
  };

  function openReportModal() {
    if (legacyPersonalMode) return openRulesModal();
    if (!currentProjId) return say('Project တစ်ခု အရင်ရွေးပါ။', 'err');
    const myMember = (currentUser && projectMembersMap[currentUser.uid]) || {};
    $('rep-id').value = myMember.sheetId || '';
    $('rep-name').value = myMember.sheetName || myNameOf(currentUser);
    $('rep-amt').value = '';
    $('rep-cur').value = myMember.defaultCur || 'MMK';
    $('rep-note').value = myMember.defaultNote || '';
    $('rep-photo').value = '';
    $('report-modal').hidden = false;
  }
  $('open-report-btn').onclick = openReportModal;
  $('rep-cancel').onclick = () => { $('report-modal').hidden = true; };
  $('report-modal').addEventListener('click', (e) => { if (e.target === $('report-modal')) $('report-modal').hidden = true; });
  $('rep-send').onclick = async () => {
    const amt = $('rep-amt').value.trim() ? num($('rep-amt').value) : 0;
    const name = $('rep-name').value.trim();
    if (!name || isNaN(amt) || amt <= 0) return say('အမည်နှင့် ပမာဏ မှန်အောင် ဖြည့်ပါ။', 'err');
    $('rep-send').disabled = true;
    let image = '';
    const f = $('rep-photo').files[0];
    if (f) { try { image = await compressImageFile(f, 760, 0.72); } catch (e) {} }
    const note = $('rep-note').value.trim();
    const cur = noteCur(note) || $('rep-cur').value;
    await sendChatMessage({
      text: '',
      image,
      report: { id: $('rep-id').value.trim(), name, amt, cur, note }
    });
    $('rep-send').disabled = false;
    $('report-modal').hidden = true;
    say('ငွေလွှဲ Report ပို့ပြီးပါပြီ။ Admin များထံ Notification ရောက်သွားပါပြီ။', 'ok');
  };

  // =========================================================================
  // Project Team Directory, Join Requests, Leave Requests (Yes/No) & Self-Leave
  // =========================================================================
  function updateRequestAlerts() {
    const joinCnt = pendingRequests.length;
    const leaveCnt = getPendingLeaveRequests().length;
    const total = joinCnt + leaveCnt;
    const showAny = isAdmin && !!currentProjId && !legacyPersonalMode && total > 0;
    $('req-alert-banner').hidden = !showAny || activeTab === 'members';
    $('req-nav-badge').hidden = !showAny;
    $('req-nav-badge').textContent = total > 99 ? '99+' : String(total);
    if (joinCnt > 0 && leaveCnt > 0) {
      $('req-alert-title').textContent = `Join Request (${joinCnt}) နှင့် Leave Request (${leaveCnt}) စောင့်ဆိုင်းနေပါသည်`;
    } else if (leaveCnt > 0) {
      $('req-alert-title').textContent = `Project မှ Leave ခွင့်တောင်းဆိုမှု (${leaveCnt} ဦး) စောင့်ဆိုင်းနေပါသည်`;
    } else {
      $('req-alert-title').textContent = `အဖွဲ့ဝင် Request အသစ် (${joinCnt} ဦး) စောင့်ဆိုင်းနေပါသည်`;
    }
    updateMenuBadge();
  }

  function renderPendingRequests() {
    const cnt = pendingRequests.length;
    const show = isAdmin && !!currentProjId && !legacyPersonalMode && cnt > 0;
    $('pending-requests-card').hidden = !show;
    $('req-count-pill').textContent = String(cnt);
    updateRequestAlerts();

    const box = $('request-list');
    box.textContent = '';
    pendingRequests.forEach((req) => {
      const card = document.createElement('div');
      card.className = 'request-card';
      card.innerHTML =
        `<div class="request-top">` +
          `<img src="${req.photo || DEFAULT_LOGO}" alt="">` +
          `<div><strong></strong><small></small></div>` +
        `</div>` +
        (req.note ? `<div class="request-note"></div>` : '') +
        `<div class="row-8">` +
          `<button type="button" class="btn btn-primary btn-sm req-approve">လက်ခံမည် (Approve)</button>` +
          `<button type="button" class="btn btn-danger btn-sm req-reject">ငြင်းမည်</button>` +
        `</div>`;
      card.querySelector('strong').textContent = req.name || 'User';
      card.querySelector('small').textContent = `${req.email || ''} · ${fmtTime(req.createdAt)}`;
      if (req.note) card.querySelector('.request-note').textContent = req.note;
      card.querySelector('.req-approve').onclick = () => approveJoinRequest(req);
      card.querySelector('.req-reject').onclick = () => rejectJoinRequest(req);
      box.append(card);
    });
  }

  function renderLeaveRequests() {
    const list = getPendingLeaveRequests();
    const show = isAdmin && !!currentProjId && !legacyPersonalMode && list.length > 0;
    $('pending-leave-card').hidden = !show;
    $('leave-count-pill').textContent = String(list.length);
    updateRequestAlerts();

    const box = $('leave-request-list');
    if (!box) return;
    box.textContent = '';
    list.forEach((mb) => {
      const lr = mb.leaveRequest || {};
      const card = document.createElement('div');
      card.className = 'request-card';
      card.innerHTML =
        `<div class="request-top">` +
          `<img src="${mb.photo || DEFAULT_LOGO}" alt="">` +
          `<div><strong></strong><small></small></div>` +
        `</div>` +
        `<div class="leave-reason-pill"></div>` +
        `<div class="row-8">` +
          `<button type="button" class="btn btn-primary btn-sm leave-yes">Yes (ထွက်ခွင့်ပြု)</button>` +
          `<button type="button" class="btn btn-danger btn-sm leave-no">No (ငြင်းပယ်)</button>` +
        `</div>`;
      card.querySelector('strong').textContent = mb.sheetName || mb.name || 'Member';
      card.querySelector('small').textContent = `${mb.email || ''} · ${fmtTime(lr.requestedAt)}`;
      card.querySelector('.leave-reason-pill').textContent = `အကြောင်းအရင်း: ${lr.reason || '—'}`;
      card.querySelector('.leave-yes').onclick = () => approveLeaveRequest(mb);
      card.querySelector('.leave-no').onclick = () => rejectLeaveRequest(mb);
      box.append(card);
    });
  }

  async function approveLeaveRequest(mb) {
    if (!isAdmin || !currentProjId || !mb) return;
    await removeProjectMember(mb, `${mb.sheetName || mb.name} အား Project မှ ထွက်ခွင့်ပြုပြီးပါပြီ (Yes)။`);
  }

  async function rejectLeaveRequest(mb) {
    if (!isAdmin || !currentProjId || !mb) return;
    try {
      const prev = mb.leaveRequest || {};
      await db.collection('projects').doc(currentProjId).collection('members').doc(mb.uid).set({
        leaveRequest: {
          ...prev,
          status: 'rejected',
          decidedAt: Date.now(),
          decidedBy: myNameOf(currentUser)
        }
      }, { merge: true });
      say(`${mb.sheetName || mb.name} ၏ Leave တောင်းဆိုမှုကို ငြင်းပယ်လိုက်ပါပြီ (No)။`, 'ok');
    } catch (e) {
      say('Leave တောင်းဆိုမှု မငြင်းပယ်နိုင်ပါ။', 'err');
    }
  }

  async function approveJoinRequest(req) {
    if (!isAdmin || !currentProjId) return;
    const pid_ = currentProjId;
    say('Member လက်ခံနေပါတယ်…', 'busy');
    try {
      await db.collection('projects').doc(pid_).update({
        memberUids: firebase.firestore.FieldValue.arrayUnion(req.uid)
      });
      await db.collection('projects').doc(pid_).collection('members').doc(req.uid).set({
        uid: req.uid,
        name: req.name || 'Member',
        email: (req.email || '').toLowerCase(),
        photo: req.photo || '',
        role: 'member',
        sheetId: req.requestedId || '',
        sheetName: req.name || 'Member',
        defaultCur: 'MMK',
        defaultNote: '',
        joinedAt: Date.now()
      }, { merge: true });
      await db.collection('projects').doc(pid_).collection('requests').doc(req.uid).delete();
      say(`${req.name || 'Member'} ကို အဖွဲ့ဝင်အဖြစ် လက်ခံပြီးပါပြီ။ Sheet ID သတ်မှတ်နိုင်ပါပြီ။`, 'ok');
    } catch (e) {
      say('လက်ခံမရပါ။ ထပ်ကြိုးစားပါ။', 'err');
    }
  }

  async function rejectJoinRequest(req) {
    if (!isAdmin || !currentProjId) return;
    try {
      await db.collection('projects').doc(currentProjId).collection('requests').doc(req.uid).delete();
      say('Request ကို ငြင်းပယ်ပြီးပါပြီ။', 'ok');
    } catch (e) { say('မငြင်းပယ်နိုင်ပါ။', 'err'); }
  }

  let activeActionMemberUid = null;

  function closeMemberActionModal() {
    activeActionMemberUid = null;
    $('member-action-modal').hidden = true;
  }
  $('ma-close').onclick = closeMemberActionModal;
  $('member-action-modal').addEventListener('click', (e) => {
    if (e.target === $('member-action-modal')) closeMemberActionModal();
  });

  function openMemberActionModal(uid) {
    if (!currentProjData || !uid || !projectMembersMap[uid]) return closeMemberActionModal();
    activeActionMemberUid = uid;
    const mb = projectMembersMap[uid];
    const admins = Array.isArray(currentProjData.adminEmails) ? currentProjData.adminEmails : [];
    const adminUids = Array.isArray(currentProjData.adminUids) ? currentProjData.adminUids : [];
    const mbEmail = (mb.email || '').toLowerCase();
    const isMe = !!(currentUser && mb.uid === currentUser.uid);
    const isMbOwner = mb.uid === currentProjData.ownerUid;
    const isMbAdmin = isMbOwner
      || (mbEmail && admins.map((x) => String(x).toLowerCase()).includes(mbEmail))
      || adminUids.includes(mb.uid);
    const lr = mb.leaveRequest;

    $('ma-avatar').src = mb.photo || DEFAULT_LOGO;
    $('ma-name').textContent = (mb.sheetName || mb.name || 'User') + (isMe ? ' (သင်)' : '');
    $('ma-email').textContent = mb.email || mb.name || '';

    const roleBadge = $('ma-role-badge');
    if (isMbAdmin) {
      roleBadge.textContent = isMbOwner ? 'Admin · Owner' : 'Admin';
      roleBadge.hidden = false;
    } else {
      roleBadge.hidden = true;
    }

    const grid = $('ma-info-grid');
    grid.textContent = '';
    const infoCells = [
      ['Sheet ID', mb.sheetId || 'မသတ်မှတ်ရသေး'],
      ['အမည်', mb.sheetName || mb.name || '—']
    ];
    if (isAdmin) {
      infoCells.push(['ပုံမှန်ငွေကြေး', mb.defaultCur || 'MMK']);
      infoCells.push(['မှတ်ချက်', mb.defaultNote || '—']);
    }
    infoCells.forEach(([k, v]) => {
      const cell = document.createElement('div');
      cell.className = 'ma-info-cell';
      const sp = document.createElement('span');
      sp.textContent = k;
      const st = document.createElement('strong');
      st.textContent = v;
      cell.append(sp, st);
      grid.append(cell);
    });

    const leaveBox = $('ma-leave-box');
    leaveBox.textContent = '';
    if (lr && lr.status === 'pending' && isAdmin) {
      leaveBox.hidden = false;
      const pill = document.createElement('div');
      pill.className = 'leave-reason-pill';
      pill.style.marginBottom = '8px';
      pill.textContent = `Leave အကြောင်းအရင်း: ${lr.reason || '—'}`;
      const row = document.createElement('div');
      row.className = 'row-8';
      const yesB = document.createElement('button');
      yesB.type = 'button';
      yesB.className = 'btn btn-primary btn-sm';
      yesB.textContent = 'Yes (ထွက်ခွင့်ပြု)';
      yesB.onclick = () => { closeMemberActionModal(); approveLeaveRequest(mb); };
      const noB = document.createElement('button');
      noB.type = 'button';
      noB.className = 'btn btn-danger btn-sm';
      noB.textContent = 'No (ငြင်းပယ်)';
      noB.onclick = () => { closeMemberActionModal(); rejectLeaveRequest(mb); };
      row.append(yesB, noB);
      leaveBox.append(pill, row);
    } else if (lr && lr.status === 'pending' && isMe && !isAdmin) {
      leaveBox.hidden = false;
      const pill = document.createElement('div');
      pill.className = 'leave-reason-pill';
      pill.textContent = `⏳ Leave ခွင့်တောင်းထားသည် — ${lr.reason || ''}`;
      leaveBox.append(pill);
    } else {
      leaveBox.hidden = true;
    }

    const actions = $('ma-actions');
    actions.textContent = '';

    if (isAdmin) {
      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'btn btn-primary';
      editBtn.textContent = 'Sheet ID / အမည် သတ်မှတ် / ပြင်မည်';
      editBtn.onclick = () => { closeMemberActionModal(); openMemberEditModal(mb); };
      actions.append(editBtn);

      if (!isMbAdmin) {
        const promBtn = document.createElement('button');
        promBtn.type = 'button';
        promBtn.className = 'btn btn-secondary';
        promBtn.textContent = 'Admin အဖြစ် ခန့်အပ်မည်';
        promBtn.onclick = () => addProjectAdmin(mbEmail, mb.uid);
        actions.append(promBtn);
      } else if (!isMbOwner) {
        const demBtn = document.createElement('button');
        demBtn.type = 'button';
        demBtn.className = 'btn btn-soft';
        demBtn.textContent = 'Admin ရာထူး ဖြုတ်မည်';
        demBtn.onclick = () => removeProjectAdmin(mbEmail, mb.uid);
        actions.append(demBtn);
      }
    }

    if (currentUser && !isMe) {
      const chatBtn = document.createElement('button');
      chatBtn.type = 'button';
      chatBtn.className = 'btn btn-soft';
      chatBtn.textContent = 'Chat စကားပြောမည်';
      chatBtn.onclick = () => {
        closeMemberActionModal();
        switchTab('chat');
        selectChatRoom(dmRoomId(currentUser.uid, mb.uid), mb);
      };
      actions.append(chatBtn);
    }

    if (isMe) {
      if (isAdmin) {
        const slBtn = document.createElement('button');
        slBtn.type = 'button';
        slBtn.className = 'btn btn-danger';
        slBtn.textContent = 'Project မှ ထွက်မည် (Admin Leave)';
        slBtn.onclick = () => { closeMemberActionModal(); handleAdminSelfLeave(); };
        actions.append(slBtn);
      } else if (lr && lr.status === 'pending') {
        const clBtn = document.createElement('button');
        clBtn.type = 'button';
        clBtn.className = 'btn btn-soft';
        clBtn.textContent = 'Leave တောင်းဆိုမှု ပြန်ရုပ်သိမ်းမည်';
        clBtn.onclick = () => { closeMemberActionModal(); $('cancel-leave-btn').click(); };
        actions.append(clBtn);
      } else {
        const lvBtn = document.createElement('button');
        lvBtn.type = 'button';
        lvBtn.className = 'btn btn-danger';
        lvBtn.textContent = 'Project မှ ထွက်ခွင့်တောင်းမည် (Leave)';
        lvBtn.onclick = () => { closeMemberActionModal(); openLeaveModal(); };
        actions.append(lvBtn);
      }
    } else if (isAdmin && !isMbOwner) {
      const kickBtn = document.createElement('button');
      kickBtn.type = 'button';
      kickBtn.className = 'btn btn-danger';
      kickBtn.textContent = 'Project မှ ထုတ်ပယ်မည်';
      kickBtn.onclick = () => {
        closeMemberActionModal();
        ask(
          `“${mb.sheetName || mb.name}” ကို ဒီ Project မှ ထုတ်ပစ်မှာ သေချာပါသလား။`,
          () => removeProjectMember(mb),
          'ထုတ်မည်',
          'မထုတ်ပါ'
        );
      };
      actions.append(kickBtn);
    }

    $('member-action-modal').hidden = false;
  }

  function renderAdminPanel() {
    if (!currentProjData || legacyPersonalMode) return;
    const admins = Array.isArray(currentProjData.adminEmails) ? currentProjData.adminEmails : [];
    const adminUids = Array.isArray(currentProjData.adminUids) ? currentProjData.adminUids : [];
    const allMembers = Object.values(projectMembersMap);

    // Build deduplicated Admin list (for count pill & collapsible email admin manager)
    const adminEntries = [];
    const seenAdminKeys = new Set();
    const pushAdminEntry = (label, email, uid, isOwner) => {
      const key = (email || uid || label).toLowerCase();
      if (!key || seenAdminKeys.has(key)) return;
      seenAdminKeys.add(key);
      adminEntries.push({ label, email, uid, isOwner });
    };
    const ownerMb = allMembers.find((x) => x.uid === currentProjData.ownerUid);
    if (currentProjData.ownerEmail || currentProjData.ownerUid) {
      const oLabel = (ownerMb && ownerMb.name) || currentProjData.ownerName || currentProjData.ownerEmail || 'Owner';
      pushAdminEntry(oLabel, (currentProjData.ownerEmail || '').toLowerCase(), currentProjData.ownerUid || '', true);
    }
    admins.forEach((email) => {
      const em = String(email || '').toLowerCase();
      const mb = allMembers.find((x) => (x.email || '').toLowerCase() === em);
      const isOw = em === (currentProjData.ownerEmail || '').toLowerCase() || (mb && mb.uid === currentProjData.ownerUid);
      pushAdminEntry((mb && mb.name) || em, em, (mb && mb.uid) || '', isOw);
    });
    adminUids.forEach((auid) => {
      const mb = projectMembersMap[auid];
      if (!mb) return;
      pushAdminEntry(mb.name || mb.email || 'Admin', (mb.email || '').toLowerCase(), auid, auid === currentProjData.ownerUid);
    });

    $('admin-count-pill').textContent = `${adminEntries.length} Admin`;
    $('member-count-num').textContent = String(allMembers.length);

    const listEl = $('admin-list');
    if (listEl) {
      listEl.textContent = '';
      adminEntries.forEach((adm) => {
        const row = document.createElement('div');
        row.className = 'admin-row';
        const sp = document.createElement('span');
        sp.textContent = (adm.email || adm.label) + (adm.isOwner ? ' (Owner)' : '');
        row.append(sp);
        if (isAdmin && !adm.isOwner && adminEntries.length > 1) {
          const rm = document.createElement('button');
          rm.type = 'button';
          rm.className = 'btn btn-danger btn-sm';
          rm.textContent = 'ဖြုတ်';
          rm.onclick = () => removeProjectAdmin(adm.email, adm.uid);
          row.append(rm);
        }
        listEl.append(row);
      });
    }

    const q = (($('member-search') && $('member-search').value) || '').trim().toLowerCase();
    const members = allMembers
      .filter((mb) => {
        if (!q) return true;
        return (mb.sheetId || '').toLowerCase().includes(q)
          || (mb.sheetName || '').toLowerCase().includes(q)
          || (mb.name || '').toLowerCase().includes(q)
          || (mb.email || '').toLowerCase().includes(q);
      })
      .sort((a, b) => {
        const aOwn = a.uid === currentProjData.ownerUid ? 2 : (isProjAdmin(currentProjData, { uid: a.uid, email: a.email }) ? 1 : 0);
        const bOwn = b.uid === currentProjData.ownerUid ? 2 : (isProjAdmin(currentProjData, { uid: b.uid, email: b.email }) ? 1 : 0);
        return (bOwn - aOwn) || (a.sheetId || 'zzz').localeCompare(b.sheetId || 'zzz') || (a.sheetName || a.name || '').localeCompare(b.sheetName || b.name || '');
      });

    const dirEl = $('member-dir-list');
    dirEl.textContent = '';
    if (!members.length) {
      dirEl.innerHTML = `<p class="muted-empty" style="padding:14px">${q ? `“${q}” နှင့် ကိုက်ညီသော အဖွဲ့ဝင် မတွေ့ပါ။` : 'အဖွဲ့ဝင် မရှိသေးပါ။'}</p>`;
    }

    members.forEach((mb) => {
      const mbEmail = (mb.email || '').toLowerCase();
      const isMe = !!(currentUser && mb.uid === currentUser.uid);
      const isMbOwner = mb.uid === currentProjData.ownerUid;
      const isMbAdmin = isMbOwner
        || (mbEmail && admins.map((x) => String(x).toLowerCase()).includes(mbEmail))
        || adminUids.includes(mb.uid);
      const lr = mb.leaveRequest;

      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'member-row';

      const av = document.createElement('img');
      av.className = 'member-row-avatar';
      av.src = mb.photo || DEFAULT_LOGO;
      av.alt = '';

      const idPill = document.createElement('span');
      idPill.className = 'member-row-id';
      idPill.textContent = mb.sheetId || '—';

      const nameWrap = document.createElement('span');
      nameWrap.className = 'member-row-name';
      nameWrap.textContent = mb.sheetName || mb.name || 'User';
      if (isMe) {
        const meTag = document.createElement('span');
        meTag.className = 'member-row-me';
        meTag.textContent = '(သင်)';
        nameWrap.append(meTag);
      }

      const right = document.createElement('span');
      right.className = 'member-row-right';

      if (lr && lr.status === 'pending' && (isAdmin || isMe)) {
        const dot = document.createElement('span');
        dot.className = 'member-row-leave-dot';
        dot.title = 'Leave ခွင့်တောင်းထားသည်';
        dot.textContent = '⏳';
        right.append(dot);
      }

      if (isMbAdmin) {
        const badge = document.createElement('span');
        badge.className = 'role-badge admin';
        badge.textContent = 'Admin';
        right.append(badge);
      }

      const chev = document.createElement('span');
      chev.className = 'member-row-chev';
      chev.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>';
      right.append(chev);

      row.append(av, idPill, nameWrap, right);
      row.onclick = () => openMemberActionModal(mb.uid);
      dirEl.append(row);
    });

    // Live-refresh open member action sheet if member data updated
    if (activeActionMemberUid && !$('member-action-modal').hidden) {
      openMemberActionModal(activeActionMemberUid);
    }

    // Update Leave Project Bar for the signed-in user (Member vs Admin)
    const myMb = currentUser ? projectMembersMap[currentUser.uid] : null;
    const myLr = myMb && myMb.leaveRequest;
    const statusBox = $('my-leave-status');
    const leaveBtn = $('leave-project-btn');
    const cancelBtn = $('cancel-leave-btn');

    if (isAdmin) {
      statusBox.hidden = true;
      cancelBtn.hidden = true;
      leaveBtn.hidden = false;
      leaveBtn.textContent = 'Project မှ ထွက်မည် (Admin Leave)';
    } else if (myLr && myLr.status === 'pending') {
      statusBox.className = 'leave-status-box pending';
      statusBox.textContent = `⏳ Leave ခွင့်တောင်းဆိုထားပြီး Admin များ စစ်ဆေးနေဆဲဖြစ်ပါသည်။ အကြောင်းအရင်း: “${myLr.reason || ''}”`;
      statusBox.hidden = false;
      leaveBtn.hidden = true;
      cancelBtn.hidden = false;
    } else {
      if (myLr && myLr.status === 'rejected') {
        statusBox.className = 'leave-status-box rejected';
        statusBox.textContent = `❌ သင်၏ Leave ခွင့်တောင်းဆိုမှုကို Admin (${myLr.decidedBy || 'Admin'}) မှ ငြင်းပယ်ထားပါသည်။ ထပ်မံတောင်းဆိုလိုပါက အောက်ပါခလုတ်ကို နှိပ်ပါ။`;
        statusBox.hidden = false;
      } else {
        statusBox.hidden = true;
      }
      leaveBtn.hidden = false;
      leaveBtn.textContent = 'Project မှ ထွက်ခွင့်တောင်းမည် (Leave)';
      cancelBtn.hidden = true;
    }
  }

  $('member-search').oninput = renderAdminPanel;

  function openLeaveModal() {
    if (!currentProjId || !currentProjData || legacyPersonalMode) return;
    $('leave-proj-label').textContent = currentProjData.name || 'Project';
    $('leave-reason').value = '';
    $('leave-modal').hidden = false;
    setTimeout(() => $('leave-reason').focus(), 60);
  }

  $('leave-cancel').onclick = () => { $('leave-modal').hidden = true; };
  $('leave-modal').addEventListener('click', (e) => {
    if (e.target === $('leave-modal')) $('leave-modal').hidden = true;
  });

  $('leave-submit').onclick = async () => {
    if (!db || !currentUser || !currentProjId || legacyPersonalMode) return;
    const reason = $('leave-reason').value.trim();
    if (!reason) return say('Project မှ ထွက်ခွာလိုသည့် အကြောင်းအရင်း ရေးထည့်ပါ။', 'err');
    $('leave-submit').disabled = true;
    try {
      await db.collection('projects').doc(currentProjId).collection('members').doc(currentUser.uid).set({
        uid: currentUser.uid,
        name: myNameOf(currentUser),
        email: myEmailOf(currentUser),
        photo: currentUser.photoURL || '',
        leaveRequest: {
          status: 'pending',
          reason,
          requestedAt: Date.now()
        }
      }, { merge: true });
      $('leave-modal').hidden = true;
      say('Admin များထံ Leave ခွင့်တောင်းဆိုမှု ပို့ပြီးပါပြီ။', 'ok');
    } catch (e) {
      say('Leave ခွင့်တောင်းဆိုမှု မပို့နိုင်ပါ။', 'err');
    }
    $('leave-submit').disabled = false;
  };

  $('cancel-leave-btn').onclick = async () => {
    if (!db || !currentUser || !currentProjId || legacyPersonalMode) return;
    try {
      await db.collection('projects').doc(currentProjId).collection('members').doc(currentUser.uid).set({
        leaveRequest: null
      }, { merge: true });
      say('Leave ခွင့်တောင်းဆိုမှုကို ပြန်ရုပ်သိမ်းပြီးပါပြီ။', 'ok');
    } catch (e) {
      say('ပြန်မရုပ်သိမ်းနိုင်ပါ။', 'err');
    }
  };

  function handleAdminSelfLeave() {
    if (!db || !currentUser || !currentProjId || !currentProjData || legacyPersonalMode) return;
    const pName = currentProjData.name || 'Project';
    const myUid = currentUser.uid;
    const myEm = myEmailOf(currentUser);
    const owner = isProjOwner(currentProjData, currentUser);

    if (!owner) {
      ask(
        `“${pName}” မှ Admin အဖြစ်မှ ထွက်ခွာမှာ သေချာပါသလား။`,
        async () => {
          say('Project မှ ထွက်ခွာနေပါတယ်…', 'busy');
          try {
            const upd = {
              memberUids: firebase.firestore.FieldValue.arrayRemove(myUid),
              adminUids: firebase.firestore.FieldValue.arrayRemove(myUid)
            };
            if (myEm) upd.adminEmails = firebase.firestore.FieldValue.arrayRemove(myEm);
            await db.collection('projects').doc(currentProjId).update(upd);
            await db.collection('projects').doc(currentProjId).collection('members').doc(myUid).delete().catch(() => {});
            say(`“${pName}” မှ ထွက်ခွာပြီးပါပြီ။`, 'ok');
          } catch (e) {
            say('Project မှ မထွက်နိုင်ပါ။', 'err');
          }
        },
        'ထွက်မည်',
        'မထွက်ပါ'
      );
      return;
    }

    // Owner leaving: transfer ownership to another Admin (or first remaining Member)
    const others = Object.values(projectMembersMap).filter((m_) => m_ && m_.uid !== myUid);
    if (!others.length) {
      return say('ဒီ Project တွင် သင်တစ်ဦးတည်းသာ ရှိပါသည်။ Project ဖျက်လိုပါက “ဒီ Project ကို ဖျက်မည်” ကို သုံးပါ။', 'err');
    }
    const otherAdmins = others.filter((m_) => isProjAdmin(currentProjData, { uid: m_.uid, email: m_.email }));
    const nextOwner = otherAdmins[0] || others[0];
    const nextLabel = nextOwner.name || nextOwner.email || 'Admin အသစ်';

    ask(
      `သင်သည် Owner ဖြစ်ပါသည်။ ထွက်ခွာပါက “${nextLabel}” ထံ Owner တာဝန် လွှဲပြောင်းပေးပါမည်။ “${pName}” မှ ထွက်ခွာမှာ သေချာပါသလား။`,
      async () => {
        say('Owner လွှဲပြောင်းပြီး ထွက်ခွာနေပါတယ်…', 'busy');
        try {
          const pid_ = currentProjId;
          const nextEmail = (nextOwner.email || '').toLowerCase();
          const curAdminUids = Array.isArray(currentProjData.adminUids) ? currentProjData.adminUids : [];
          const curAdminEmails = Array.isArray(currentProjData.adminEmails) ? currentProjData.adminEmails : [];
          const curMemberUids = Array.isArray(currentProjData.memberUids) ? currentProjData.memberUids : [];

          const nextAdminUids = [...new Set([...curAdminUids.filter((x) => x !== myUid), nextOwner.uid])];
          const nextMemberUids = [...new Set([...curMemberUids.filter((x) => x !== myUid), nextOwner.uid])];
          const nextAdminEmails = [...new Set([
            ...curAdminEmails.map((x) => String(x).toLowerCase()).filter((x) => x && x !== myEm),
            ...(nextEmail ? [nextEmail] : [])
          ])];

          await db.collection('projects').doc(pid_).update({
            ownerUid: nextOwner.uid,
            ownerEmail: nextEmail,
            ownerName: nextOwner.name || nextLabel,
            adminUids: nextAdminUids,
            adminEmails: nextAdminEmails,
            memberUids: nextMemberUids
          });
          await db.collection('projects').doc(pid_).collection('members').doc(nextOwner.uid).set({ role: 'admin' }, { merge: true }).catch(() => {});
          await db.collection('projects').doc(pid_).collection('members').doc(myUid).delete().catch(() => {});
          say(`Owner တာဝန် လွှဲပြောင်းပြီး “${pName}” မှ ထွက်ခွာပြီးပါပြီ။`, 'ok');
        } catch (e) {
          say('Project မှ မထွက်နိုင်ပါ။', 'err');
        }
      },
      'လွှဲပြောင်းပြီး ထွက်မည်',
      'မထွက်ပါ'
    );
  }

  $('leave-project-btn').onclick = () => {
    if (!currentProjId || !currentProjData || legacyPersonalMode) return;
    if (isAdmin) handleAdminSelfLeave();
    else openLeaveModal();
  };

  async function addProjectAdmin(rawEmail, knownUid = '') {
    const email = String(rawEmail || '').trim().toLowerCase();
    if (!knownUid && (!email || !email.includes('@'))) return say('Email ပုံစံ မှန်အောင် ရိုက်ထည့်ပါ။', 'err');
    if (!isAdmin || !currentProjId || !currentProjData) return;
    const updateObj = {};
    if (email) updateObj.adminEmails = firebase.firestore.FieldValue.arrayUnion(email);
    const foundMb = knownUid
      ? projectMembersMap[knownUid]
      : Object.values(projectMembersMap).find((x) => (x.email || '').toLowerCase() === email);
    const targetUid = knownUid || (foundMb && foundMb.uid) || '';
    if (targetUid) {
      updateObj.adminUids = firebase.firestore.FieldValue.arrayUnion(targetUid);
      updateObj.memberUids = firebase.firestore.FieldValue.arrayUnion(targetUid);
    }
    try {
      await db.collection('projects').doc(currentProjId).update(updateObj);
      if (targetUid) {
        await db.collection('projects').doc(currentProjId).collection('members').doc(targetUid).set({ role: 'admin' }, { merge: true });
      }
      $('new-admin-email').value = '';
      const who = (foundMb && foundMb.name) || email || 'Member';
      say(`${who} ကို ဒီ Project ၏ Admin အဖြစ် ခန့်အပ်ပြီးပါပြီ။`, 'ok');
    } catch (e) { say('Admin မထည့်နိုင်ပါ။', 'err'); }
  }

  async function removeProjectAdmin(email, knownUid = '') {
    if (!isAdmin || !currentProjId || !currentProjData) return;
    const em = String(email || '').toLowerCase();
    const foundMb = knownUid
      ? projectMembersMap[knownUid]
      : Object.values(projectMembersMap).find((x) => (x.email || '').toLowerCase() === em);
    const targetUid = knownUid || (foundMb && foundMb.uid) || '';
    const updateObj = {};
    if (em) updateObj.adminEmails = firebase.firestore.FieldValue.arrayRemove(em);
    if (targetUid) updateObj.adminUids = firebase.firestore.FieldValue.arrayRemove(targetUid);
    try {
      await db.collection('projects').doc(currentProjId).update(updateObj);
      if (targetUid) {
        await db.collection('projects').doc(currentProjId).collection('members').doc(targetUid).set({ role: 'member' }, { merge: true });
      }
      say(`${(foundMb && foundMb.name) || em} ကို Admin မှ ဖြုတ်ပြီးပါပြီ။`, 'ok');
    } catch (e) { say('Admin မဖြုတ်နိုင်ပါ။', 'err'); }
  }

  async function removeProjectMember(mb, customMsg = '') {
    if (!isAdmin || !currentProjId) return;
    try {
      const upd = {
        memberUids: firebase.firestore.FieldValue.arrayRemove(mb.uid),
        adminUids: firebase.firestore.FieldValue.arrayRemove(mb.uid)
      };
      if (mb.email) upd.adminEmails = firebase.firestore.FieldValue.arrayRemove(mb.email.toLowerCase());
      await db.collection('projects').doc(currentProjId).update(upd);
      await db.collection('projects').doc(currentProjId).collection('members').doc(mb.uid).delete();
      say(customMsg || `${mb.sheetName || mb.name} ကို Project မှ ထုတ်ပယ်ပြီးပါပြီ။`, 'ok');
    } catch (e) { say('မဖယ်ရှားနိုင်ပါ။', 'err'); }
  }

  $('add-admin-btn').onclick = () => addProjectAdmin($('new-admin-email').value);

  // Member ID & Name Mapping Modal
  function openMemberEditModal(mb) {
    editingMemberUid = mb.uid;
    $('me-account').textContent = `Account: ${mb.name || 'User'} (${mb.email || ''})`;
    $('me-id').value = mb.sheetId || '';
    $('me-name').value = mb.sheetName || mb.name || '';
    $('me-cur').value = mb.defaultCur || 'MMK';
    $('me-note').value = mb.defaultNote || '';
    $('me-sync-sheet').checked = true;
    $('member-edit-modal').hidden = false;
  }
  $('me-cancel').onclick = () => { $('member-edit-modal').hidden = true; editingMemberUid = null; };
  $('member-edit-modal').addEventListener('click', (e) => {
    if (e.target === $('member-edit-modal')) { $('member-edit-modal').hidden = true; editingMemberUid = null; }
  });
  $('me-save').onclick = async () => {
    if (!isAdmin || !currentProjId || !editingMemberUid) return;
    const sheetId = $('me-id').value.trim();
    const sheetName = $('me-name').value.trim();
    const defaultCur = $('me-cur').value;
    const defaultNote = $('me-note').value.trim();
    if (!sheetName) return say('Sheet အမည် ဖြည့်ပါ။', 'err');

    $('me-save').disabled = true;
    try {
      await db.collection('projects').doc(currentProjId)
        .collection('members').doc(editingMemberUid)
        .set({ sheetId, sheetName, defaultCur, defaultNote }, { merge: true });

      if (sheetId) learn(sheetId, sheetName);

      // Optionally insert or update Member directly inside current month's Slip Sheet!
      if ($('me-sync-sheet').checked && col) {
        const targetM = m < 0 ? lastMonth : m;
        const mk = y + '-' + String(targetM + 1).padStart(2, '0');
        const list = [...rows(mk)];
        const prevMb = projectMembersMap[editingMemberUid] || {};
        const idx = list.findIndex((r) =>
          (sheetId && norm(r.id) === norm(sheetId)) ||
          (prevMb.sheetId && norm(r.id) === norm(prevMb.sheetId)) ||
          (r.name || '').trim().toLowerCase() === (prevMb.sheetName || sheetName).trim().toLowerCase()
        );
        const effCur = noteCur(defaultNote) || defaultCur;
        if (idx >= 0) {
          list[idx] = { ...list[idx], id: sheetId, name: sheetName, cur: list[idx].amt ? list[idx].cur : effCur, note: defaultNote || list[idx].note || '' };
        } else {
          list.push({ id: sheetId, name: sheetName, amt: 0, date: '', cur: effCur, note: defaultNote, x: {} });
        }
        await put(mk, { rows: list });
      }
      $('member-edit-modal').hidden = true;
      editingMemberUid = null;
      say('Member ID နှင့် Sheet အမည် သိမ်းဆည်းပြီးပါပြီ။', 'ok');
    } catch (e) {
      say('မသိမ်းနိုင်ပါ။', 'err');
    }
    $('me-save').disabled = false;
  };

  // =========================================================================
  // Project Hub Modal: My Projects + Search Any Project & Send Join Request
  // =========================================================================
  let openProjectFn = null;
  let createProjectFn = null;

  function openProjectModal(tab = 'mine') {
    document.querySelectorAll('#proj-modal-tabs button').forEach((b) =>
      b.classList.toggle('active', b.dataset.pmtab === tab)
    );
    $('pm-mine-panel').hidden = tab !== 'mine';
    $('pm-discover-panel').hidden = tab !== 'discover';
    renderProjSheetList();
    renderDiscoverList();
    $('proj-modal').hidden = false;
    if (tab === 'discover') {
      refreshMyPendingRequests();
      setTimeout(() => $('proj-search-input').focus(), 60);
    }
  }

  document.querySelectorAll('#proj-modal-tabs button').forEach((b) => {
    b.onclick = () => openProjectModal(b.dataset.pmtab);
  });

  function renderProjSheetList() {
    const box = $('proj-sheet-list');
    box.textContent = '';
    const ids = Object.keys(myProjectsMap);
    if (!ids.length) {
      box.innerHTML = '<p style="color:var(--mute);font-size:13px;margin:4px 0">Project မရှိသေးပါ။ အောက်တွင် အသစ်ဖန်တီးပါ သို့မဟုတ် “Project ရှာ & ဝင်မည်” မှ ရှာဖွေပါ။</p>';
      return;
    }
    ids.forEach((id) => {
      const p = myProjectsMap[id];
      const owner = isProjOwner(p, currentUser);
      const admin = isProjAdmin(p, currentUser) || legacyPersonalMode;
      const isPriv = !!p.isPrivate;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'proj-sheet-item' + (id === currentProjId ? ' active' : '');

      const left = document.createElement('span');
      left.className = 'proj-sheet-left';

      const logo = document.createElement('img');
      logo.className = 'proj-list-logo';
      logo.src = projLogoOf(p);
      logo.alt = '';

      const meta = document.createElement('span');
      meta.className = 'proj-sheet-meta';

      const nm = document.createElement('span');
      nm.className = 'proj-sheet-title';
      nm.textContent = p.name || 'Project';

      const badges = document.createElement('span');
      badges.className = 'proj-sheet-badges';

      const rb = document.createElement('span');
      rb.className = 'role-badge ' + (admin ? 'admin' : 'member');
      rb.textContent = owner ? 'OWNER' : (admin ? 'ADMIN' : 'MEMBER');
      badges.append(rb);

      if (!legacyPersonalMode) {
        const vb = document.createElement('span');
        vb.className = 'vis-badge ' + (isPriv ? 'private' : 'public');
        vb.textContent = isPriv ? '🔒 Private' : '🌐 Public';
        badges.append(vb);
      }

      meta.append(nm, badges);
      left.append(logo, meta);

      const mark = document.createElement('span');
      mark.className = 'proj-sheet-check';
      mark.textContent = id === currentProjId ? '✓' : '';

      btn.append(left, mark);
      btn.onclick = () => {
        $('proj-modal').hidden = true;
        if (openProjectFn) openProjectFn(id);
      };
      box.append(btn);
    });
  }

  async function refreshMyPendingRequests() {
    if (!db || !currentUser || legacyPersonalMode) return;
    const otherIds = Object.keys(allProjectsMap).filter((id) => !myProjectsMap[id] && !allProjectsMap[id].isPrivate);
    await Promise.all(otherIds.map(async (id) => {
      try {
        const d = await db.collection('projects').doc(id).collection('requests').doc(currentUser.uid).get();
        if (d.exists) myPendingReqIds.add(id);
        else myPendingReqIds.delete(id);
      } catch (e) {}
    }));
    renderDiscoverList();
  }

  function renderDiscoverList() {
    const box = $('proj-discover-list');
    box.textContent = '';
    if (legacyPersonalMode) {
      box.innerHTML = '<p class="muted-empty">Project ရှာဖွေရန် v4 Firestore Rules ကို အရင် Publish လုပ်ပေးပါ။</p>';
      return;
    }
    const q = ($('proj-search-input').value || '').trim().toLowerCase();
    const candidates = Object.entries(allProjectsMap)
      .filter(([id, p]) => !myProjectsMap[id] && !p.isPrivate)
      .filter(([, p]) => !q || (p.name || '').toLowerCase().includes(q) || (p.ownerName || '').toLowerCase().includes(q))
      .sort((a, b) => (b[1].created || 0) - (a[1].created || 0));

    if (!candidates.length) {
      box.innerHTML = `<p class="muted-empty">${q ? `“${q}” နှင့် ကိုက်ညီသော Public Project မတွေ့ပါ။` : 'ဝင်ရောက်ရန် အခြား Public Project မရှိသေးပါ။'}</p>`;
      return;
    }

    candidates.forEach(([id, p]) => {
      const pending = myPendingReqIds.has(id);
      const item = document.createElement('div');
      item.className = 'discover-item';
      const memCount = Array.isArray(p.memberUids) ? p.memberUids.length : 1;

      const logo = document.createElement('img');
      logo.className = 'proj-list-logo';
      logo.src = projLogoOf(p);
      logo.alt = '';

      const info = document.createElement('div');
      info.className = 'discover-info';
      const strong = document.createElement('strong');
      strong.textContent = p.name || 'Project';
      const small = document.createElement('small');
      small.textContent = `Admin: ${p.ownerName || p.ownerEmail || 'Owner'} · ${memCount} ဦး`;
      info.append(strong, small);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn ${pending ? 'btn-soft' : 'btn-primary'} btn-sm`;
      btn.textContent = pending ? 'ပို့ပြီး (ဖျက်)' : 'Request ပို့';
      btn.onclick = () => (pending ? cancelJoinRequest(id) : sendJoinRequest(id, p.name));

      item.append(logo, info, btn);
      box.append(item);
    });
  }

  // =========================================================================
  // Project Profile Logo, Name Rename & Owner-Only Public / Private Controls
  // =========================================================================
  function renderProjectProfileCard() {
    if (!currentProjData || !isAdmin || legacyPersonalMode) return;
    const isPriv = !!currentProjData.isPrivate;
    const owner = isProjOwner(currentProjData, currentUser);

    $('proj-logo-preview').src = projLogoOf(currentProjData);
    $('proj-logo-reset').hidden = !currentProjData.logo;

    const renameEl = $('proj-rename-input');
    if (document.activeElement !== renameEl) {
      renameEl.value = currentProjData.name || '';
    }

    const visPill = $('proj-vis-pill');
    visPill.className = 'vis-badge ' + (isPriv ? 'private' : 'public');
    visPill.textContent = isPriv ? '🔒 Private' : '🌐 Public';

    const seg = $('proj-vis-seg');
    seg.classList.toggle('locked', !owner);
    seg.querySelectorAll('button').forEach((b) => {
      b.classList.toggle('active', (b.dataset.vis === 'private') === isPriv);
      b.disabled = !owner;
    });

    const baseNote = isPriv
      ? 'Private ဖြစ်သောကြောင့် Project ရှာဖွေမှုတွင် မပေါ်တော့ပါ။ Owner၊ Admin နှင့် ရှိပြီးသား Member များသာ ဝင်သုံးနိုင်ပါမည်။'
      : 'Public ဖြစ်သောကြောင့် အခြားသူများက Project အမည်ရှာပြီး Member Request ပို့နိုင်ပါသည်။';
    $('proj-vis-note').textContent = owner
      ? baseNote
      : `${baseNote} (Owner ဖြစ်သူသာ Public / Private ပြောင်းလဲနိုင်ပါသည်။)`;
  }

  $('proj-logo-input').onchange = () => {
    if (!db || !currentProjId || !isAdmin || legacyPersonalMode) return;
    const f = $('proj-logo-input').files[0];
    if (!f) return;
    const img = new Image();
    img.onload = async () => {
      try {
        const size = 200;
        const c = document.createElement('canvas');
        c.width = size;
        c.height = size;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, size, size);
        const scale = Math.min(size / img.width, size / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
        const dataUrl = c.toDataURL('image/jpeg', 0.85);
        await db.collection('projects').doc(currentProjId).update({ logo: dataUrl });
        if (currentProjData) currentProjData.logo = dataUrl;
        $('proj-logo-input').value = '';
        renderProjectProfileCard();
        render();
        say('Project Profile Logo ပြောင်းပြီးပါပြီ။', 'ok');
      } catch (e) {
        say('Project Logo မပြောင်းနိုင်ပါ။', 'err');
      }
      URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(f);
  };

  $('proj-logo-reset').onclick = async () => {
    if (!db || !currentProjId || !isAdmin || legacyPersonalMode) return;
    try {
      await db.collection('projects').doc(currentProjId).update({ logo: '' });
      if (currentProjData) currentProjData.logo = '';
      $('proj-logo-input').value = '';
      renderProjectProfileCard();
      render();
      say('App Default Logo ပြန်သုံးထားပါပြီ။', 'ok');
    } catch (e) {
      say('Logo ပြန်မပြောင်းနိုင်ပါ။', 'err');
    }
  };

  $('proj-rename-btn').onclick = async () => {
    if (!db || !currentProjId || !isAdmin || legacyPersonalMode) return;
    const nextName = $('proj-rename-input').value.trim();
    if (!nextName) return say('Project အမည် ရိုက်ထည့်ပါ။', 'err');
    if (currentProjData && nextName === currentProjData.name) return say('အမည်တူနေပါသည်။', 'ok');
    $('proj-rename-btn').disabled = true;
    try {
      await db.collection('projects').doc(currentProjId).update({
        name: nextName,
        nameLower: nextName.toLowerCase()
      });
      if (currentProjData) {
        currentProjData.name = nextName;
        currentProjData.nameLower = nextName.toLowerCase();
      }
      $('bar-proj-name').textContent = nextName;
      say(`Project အမည်ကို “${nextName}” သို့ ပြောင်းပြီးပါပြီ။`, 'ok');
    } catch (e) {
      say('Project အမည် မပြောင်းနိုင်ပါ။', 'err');
    }
    $('proj-rename-btn').disabled = false;
  };

  $('proj-vis-seg').querySelectorAll('button').forEach((btn) => {
    btn.onclick = async () => {
      if (!db || !currentProjId || !currentProjData || legacyPersonalMode) return;
      if (!isProjOwner(currentProjData, currentUser)) {
        return say('Project Owner ဖြစ်သူသာ Public / Private ပြောင်းလဲနိုင်ပါသည်။', 'err');
      }
      const nextPriv = btn.dataset.vis === 'private';
      if (!!currentProjData.isPrivate === nextPriv) return;
      try {
        await db.collection('projects').doc(currentProjId).update({ isPrivate: nextPriv });
        currentProjData.isPrivate = nextPriv;
        renderProjectProfileCard();
        say(
          nextPriv
            ? 'Project ကို Private ပြောင်းပြီးပါပြီ။ ရှာဖွေမှုတွင် မပေါ်တော့ပါ။'
            : 'Project ကို Public ပြောင်းပြီးပါပြီ။ အခြားသူများ ရှာဖွေနိုင်ပါပြီ။',
          'ok'
        );
      } catch (e) {
        say('Privacy မပြောင်းနိုင်ပါ။', 'err');
      }
    };
  });

  async function sendJoinRequest(projectId, projectName) {
    if (!db || !currentUser) return;
    const note = prompt(msTr(`“${projectName}” သို့ Member ဝင်ရန် မိတ်ဆက်စာ သို့မဟုတ် ID (မထည့်လည်းရ)`), '') ?? null;
    if (note === null) return;
    try {
      await db.collection('projects').doc(projectId).collection('requests').doc(currentUser.uid).set({
        uid: currentUser.uid,
        name: myNameOf(currentUser),
        email: myEmailOf(currentUser),
        photo: currentUser.photoURL || '',
        note: note.trim(),
        createdAt: Date.now()
      });
      myPendingReqIds.add(projectId);
      renderDiscoverList();
      say(`“${projectName}” Admin ထံ Member Request ပို့ပြီးပါပြီ။`, 'ok');
    } catch (e) {
      say('Request မပို့နိုင်ပါ။', 'err');
    }
  }

  async function cancelJoinRequest(projectId) {
    if (!db || !currentUser) return;
    try {
      await db.collection('projects').doc(projectId).collection('requests').doc(currentUser.uid).delete();
      myPendingReqIds.delete(projectId);
      renderDiscoverList();
      say('Member Request ကို ဖျက်လိုက်ပါပြီ။', 'ok');
    } catch (e) { say('မဖျက်နိုင်ပါ။', 'err'); }
  }

  $('proj-search-input').oninput = renderDiscoverList;
  $('open-proj-sheet').onclick = () => openProjectModal('mine');
  $('noproj-search-btn').onclick = () => openProjectModal('discover');
  $('settings-search-proj').onclick = () => openProjectModal('discover');
  $('close-proj-sheet').onclick = () => { $('proj-modal').hidden = true; };
  $('proj-modal').addEventListener('click', (e) => { if (e.target === $('proj-modal')) $('proj-modal').hidden = true; });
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
  // Entry Add / Edit Bottom Sheet & Inline Sheet Editing (Project Admin Only)
  // =========================================================================
  function clearForm() {
    edit = -1;
    auto = false;
    pendingChatRecord = null;
    ['fid', 'fname', 'famt', 'fnote', 'fdate'].forEach((i) => { $(i).value = ''; });
    $('extra').querySelectorAll('input').forEach((i) => { i.value = ''; });
    $('fcur').value = 'MMK';
    $('fcur').disabled = false;
    $('fh').textContent = 'စာရင်းအသစ်';
    $('add').textContent = 'ထည့်ပြီး သိမ်းမည်';
    $('del').hidden = true;
    $('del').dataset.armed = '';
    $('del').textContent = 'ဖျက်မည်';
    $('sug').textContent = '';
  }

  function openNewForm() {
    if (!canEdit()) return;
    if (m < 0) m = lastMonth;
    const keepPending = pendingChatRecord;
    open = true;
    clearForm();
    pendingChatRecord = keepPending;
    $('form-modal').hidden = false;
    applyRoleUI();
    setTimeout(() => $('fid').focus(), 60);
  }

  function openEditForm(i) {
    if (!canEdit()) return;
    const r = rows(key())[i];
    if (!r) return;
    edit = i;
    pendingChatRecord = null;
    ['id', 'name', 'amt', 'date', 'note'].forEach((f) => { $('f' + f).value = r[f] ?? ''; });
    $('fcur').value = curOf(r);
    $('fcur').disabled = !!noteCur(r.note);
    fields();
    (set.cols || []).forEach((c) => { $('x_' + c.k).value = (r.x || {})[c.k] || ''; });
    $('fh').textContent = `စဉ် ${i + 1} ကို ပြင်နေပါတယ်`;
    $('add').textContent = 'ပြင်ဆင်ချက် သိမ်းမည်';
    $('del').hidden = false;
    $('del').dataset.armed = '';
    $('del').textContent = 'ဖျက်မည်';
    $('sug').textContent = '';
    open = true;
    $('form-modal').hidden = false;
    applyRoleUI();
  }

  function closeForm() {
    open = false;
    $('form-modal').hidden = true;
    clearForm();
    applyRoleUI();
  }

  $('new').onclick = () => { pendingChatRecord = null; openNewForm(); };
  $('cancel').onclick = closeForm;
  $('form-modal').addEventListener('click', (e) => { if (e.target === $('form-modal')) closeForm(); });

  $('fid').oninput = () => {
    const n = known($('fid').value);
    if (n && (auto || !$('fname').value)) { $('fname').value = n; auto = true; }
    else if (!n && auto) { $('fname').value = ''; auto = false; }
  };
  $('fname').oninput = () => { auto = false; };
  $('fnote').addEventListener('input', () => {
    const c = noteCur($('fnote').value);
    if (c) $('fcur').value = c;
    $('fcur').disabled = !!c;
  });

  $('add').onclick = async () => {
    if (!canEdit()) return;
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

    const chatRec = pendingChatRecord;
    const was = edit;
    clearForm();
    if (was >= 0 || chatRec) closeForm();
    const ok = await put(key(), { rows: a });
    if (ok && chatRec && db && !legacyPersonalMode) {
      db.collection('projects').doc(chatRec.projectId)
        .collection('chats').doc(chatRec.roomId)
        .collection('messages').doc(chatRec.msgId).update({
          recorded: true,
          recordedBy: myNameOf(currentUser),
          recordedPeriod: `${M[m]} ${y}`
        }).catch(() => {});
    }
    render();
    if (open) $('fid').focus();
  };

  $('del').onclick = async () => {
    if (!canEdit()) return;
    if (!$('del').dataset.armed) { $('del').dataset.armed = '1'; $('del').textContent = 'သေချာရင် ထပ်နှိပ်ပါ'; return; }
    $('del').dataset.armed = '';
    const a = rows(key()).filter((_, i) => i !== edit);
    hideR.clear();
    closeForm();
    put(key(), { rows: a });
    render();
  };

  const F = { fid: 'id', fname: 'name', famt: 'amt', fdate: 'date', fnote: 'note' };
  function suggest(el) {
    const f = F[el.id];
    const n = {};
    for (const k in data) for (const r of rows(k)) { const v = String(r[f] ?? ''); if (v && v !== '0') n[v] = (n[v] || 0) + 1; }
    if (f === 'id' || f === 'name') {
      for (const mb of Object.values(projectMembersMap)) {
        const v = f === 'id' ? mb.sheetId : (mb.sheetName || mb.name);
        if (v) n[v] = (n[v] || 0) + 2;
      }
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
        b.onclick = () => { el.value = v; el.dispatchEvent(new Event('input')); box.textContent = ''; };
        box.append(b);
      });
    (el.id === 'fname' ? $('famt') : el).closest('.field').after(box);
  }
  for (const i in F) {
    $(i).addEventListener('focus', () => suggest($(i)));
    $(i).addEventListener('input', () => suggest($(i)));
    $(i).autocomplete = 'off';
  }

  $('tb').onclick = (e) => {
    if (!canEdit()) return;
    const th = e.target.closest('th');
    if (th && th.dataset.k) {
      const k = th.dataset.k;
      const n = prompt(msTr('ခေါင်းစဉ်အသစ်'), msTr(lab(k)));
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
    if (!col_) { openEditForm(i); return; }
    const f = keys()[col_];
    const own = !(f in LB);
    const old = own ? (r.x || {})[f] || '' : r[f];
    if (f === 'cur' && noteCur(r.note)) return say('ဒီအတန်းက မှတ်ချက်ထဲက နိုင်ငံအလိုက် ငွေအမျိုးအစား သတ်မှတ်ထားပါတယ်။');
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
    inp.onkeydown = (x) => { if (x.key === 'Enter') finish(true); if (x.key === 'Escape') finish(false); };
  };

  let timer, held = null, moved = false, sx, sy, yes;
  const ask = (t, fn, yesLabel = 'ဖျက်မည်', noLabel = 'မဖျက်ပါ') => {
    $('atext').textContent = t;
    $('ayes').textContent = yesLabel;
    $('ano').textContent = noLabel;
    yes = fn;
    $('act').showModal();
  };
  $('ayes').onclick = () => { $('act').close(); if (yes) yes(); };
  $('ano').onclick = () => $('act').close();

  const target = (el) => el.closest('tbody tr[data-i],tfoot tr[data-c],th[data-k]');
  function remove(el) {
    if (!canEdit() || !el || m < 0) return;
    const k = key();
    if (el.dataset.i !== undefined) {
      const i = +el.dataset.i;
      ask(`စဉ် ${i + 1} “${rows(k)[i].name}” ကို ဖျက်မလား။`, () => {
        hideR.clear(); closeForm(); put(k, { rows: rows(k).filter((_, j) => j !== i) }); render();
      });
    } else if (el.dataset.c) {
      ask(`${el.dataset.c} စုစုပေါင်း row ကို ဖျက်မလား။`, () => setS({ noTot: [...(set.noTot || []), el.dataset.c] }));
    } else if (!(el.dataset.k in LB)) {
      ask(`“${lab(el.dataset.k)}” column ကို ဖျက်မလား။`, () => {
        hideC.clear(); setS({ cols: set.cols.filter((c) => c.k !== el.dataset.k) });
      });
    }
  }

  let touched = 0;
  $('tb').addEventListener('touchstart', (e) => {
    if (!canEdit()) return;
    touched = Date.now();
    clearTimeout(timer);
    const el = target(e.target);
    if (!el || e.target.closest('input,select') || e.touches.length > 1) return;
    sx = e.touches[0].clientX; sy = e.touches[0].clientY; moved = false;
    timer = setTimeout(() => { held = el; el.classList.add('held'); navigator.vibrate && navigator.vibrate(30); }, 500);
  }, { passive: true });
  $('tb').addEventListener('touchmove', (e) => {
    if (!canEdit()) return;
    const p = e.touches[0];
    const far = Math.hypot(p.clientX - sx, p.clientY - sy) > 10;
    if (!held) { if (far) clearTimeout(timer); return; }
    e.preventDefault();
    if (far) moved = true;
    if (!moved || held.dataset.i === undefined) return;
    const o = document.elementFromPoint(p.clientX, p.clientY);
    const r = o && o.closest('#tb tbody tr[data-i]');
    if (r && r !== held) {
      const b = held.parentNode, a = [...b.children];
      a.indexOf(r) > a.indexOf(held) ? r.after(held) : r.before(held);
    }
  }, { passive: false });
  function release(e, cancel) {
    clearTimeout(timer);
    if (!held) return;
    if (e.cancelable) e.preventDefault();
    const el = held; held = null; el.classList.remove('held');
    if (cancel) return render();
    if (!moved) return remove(el);
    if (el.dataset.i === undefined) return;
    const k = key(), old = rows(k), a = [...el.parentNode.children].map((t) => old[+t.dataset.i]);
    hideR.clear(); closeForm();
    if (a.some((r, i) => r !== old[i])) put(k, { rows: a });
    render();
  }
  $('tb').addEventListener('touchend', (e) => release(e));
  $('tb').addEventListener('touchcancel', (e) => release(e, true));
  $('tb').addEventListener('contextmenu', (e) => {
    if (!canEdit()) return;
    e.preventDefault();
    if (Date.now() - touched > 2000) remove(target(e.target));
  });

  // Columns, Undo, Title, Logo, Month Strip & Year Selector
  function promptAddCol() {
    if (!canEdit()) return;
    const n = prompt(msTr('Column အမည်'));
    if (n && n.trim()) { hideC.clear(); setS({ cols: [...(set.cols || []), { k: 'c' + Date.now(), name: n.trim() }] }); }
  }
  $('addcol').onclick = promptAddCol;
  $('addcol-set').onclick = promptAddCol;
  $('rtot').onclick = () => { if (canEdit()) setS({ noTot: [] }); };
  $('hinc').onchange = () => render();
  $('hall').onclick = () => { hideR.clear(); hideC.clear(); render(); };

  $('undo').onclick = () => {
    if (!canEdit()) return;
    const h = hist.pop();
    $('undo').disabled = !hist.length;
    if (!h || !col || h.c.path !== col.path) return;
    if (h.id === 'settings') { set = h.prev; $('title').value = set.title || ''; }
    hideR.clear(); hideC.clear(); closeForm(); put(h.id, h.prev, true); carry(); render();
  };

  $('title').onchange = () => { if (canEdit()) { set = { ...set, title: $('title').value.trim() || 'လစဉ်ငွေစာရင်း' }; render(); put('settings', set); } };
  $('logo').onchange = () => {
    if (!canEdit()) return;
    const f = $('logo').files[0];
    if (!f) return;
    const i = new Image();
    i.onload = () => {
      const c = document.createElement('canvas'), s = 240 / Math.max(i.width, i.height);
      c.width = i.width * s; c.height = i.height * s;
      c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
      set = { ...set, logo: c.toDataURL('image/png') };
      render(); put('settings', set);
    };
    i.src = URL.createObjectURL(f);
  };
  $('logo-reset').onclick = () => {
    if (!canEdit()) return;
    const next = { ...set }; delete next.logo; set = next; $('logo').value = ''; render(); put('settings', set);
  };

  M.forEach((n, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = n;
    b.onclick = () => { m = i; lastMonth = i; closeForm(); render(); };
    $('tabs').append(b);
  });

  for (let i = 2026; i <= Math.max(2030, y + 3); i++) $('year').add(new Option(i, i));
  $('year').value = y;
  $('year').onchange = () => { y = +$('year').value; closeForm(); carry(); render(); };

  // =========================================================================
  // High-DPI A4 Export (PDF, JPEG, Share)
  // =========================================================================
  async function buildExportBlob(fmtType) {
    const s = $('sheet'), tb = $('tb'), wrap = $('wrap');
    const prevHidden = $('sheet-view').hidden;
    const prevSlot = wrap.parentElement;
    if (activeTab === 'statement' && prevHidden) $('sheet-view').hidden = false;
    try {
      await document.fonts.ready;
      s.classList.add('exp'); s.style.width = '760px'; s.style.minHeight = '1075px'; wrap.style.overflow = 'visible';
      let z = 13; tb.style.fontSize = z + 'px';
      while (tb.offsetWidth > s.clientWidth - 56 && z > 8) tb.style.fontSize = (z -= 0.5) + 'px';
      if (tb.offsetWidth > s.clientWidth - 56) s.classList.add('wrap');
      const c = await html2canvas(s, { scale: 2, backgroundColor: '#ffffff', windowWidth: 800, useCORS: true });
      const a4 = document.createElement('canvas'); a4.width = 1588; a4.height = 2246;
      const g = a4.getContext('2d'); g.fillStyle = theme()[1]; g.fillRect(0, 0, 1588, 2246);
      const k = Math.min(1588 / c.width, 2246 / c.height);
      g.drawImage(c, (1588 - c.width * k) / 2, 0, c.width * k, c.height * k);
      if (fmtType === 'jpg') return await new Promise((r) => a4.toBlob(r, 'image/jpeg', 0.94));
      const p = new jspdf.jsPDF('p', 'pt', 'a4');
      p.addImage(a4.toDataURL('image/jpeg', 0.94), 'JPEG', 0, 0, 595.28, 841.89);
      return p.output('blob');
    } finally {
      s.classList.remove('exp', 'wrap'); wrap.style.overflow = '';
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
      if (preferShare && navigator.canShare) {
        const file = new File([blob], filename, { type: mime });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ title: set.title || 'MonthlyStatement', files: [file] });
          say('မျှဝေပြီးပါပြီ။', 'ok');
          return;
        }
      }
      const l = document.createElement('a');
      l.href = URL.createObjectURL(blob); l.download = filename; l.click();
      setTimeout(() => URL.revokeObjectURL(l.href), 4000);
      say(fmtType.toUpperCase() + ' file သိမ်းပြီးပါပြီ။', 'ok');
    } catch (e) {
      if (e && e.name === 'AbortError') return say('');
      say('File မသိမ်းရသေးပါ။ ထပ်ကြိုးစားပါ။', 'err');
    }
  }

  $('spdf').onclick = () => { if (!canEdit()) return say('Admin များသာ Project Sheet ထုတ်ယူနိုင်ပါသည်။', 'err'); saveOrShare('pdf', false); };
  $('sjpg').onclick = () => { if (!canEdit()) return say('Admin များသာ Project Sheet ထုတ်ယူနိုင်ပါသည်။', 'err'); saveOrShare('jpg', false); };
  $('sboth').onclick = async () => { if (!canEdit()) return say('Admin များသာ Project Sheet ထုတ်ယူနိုင်ပါသည်။', 'err'); await saveOrShare('jpg', false); await saveOrShare('pdf', false); };
  $('sshare').onclick = () => { if (!canEdit()) return say('Admin များသာ Project Sheet ထုတ်ယူနိုင်ပါသည်။', 'err'); saveOrShare('jpg', true); };

  // =========================================================================
  // PWA & iOS Install Helpers + Service Worker
  // =========================================================================
  let deferredInstall = null;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstall = e; $('pwa-install').hidden = false; });
  $('pwa-install').onclick = async () => {
    if (!deferredInstall) return;
    deferredInstall.prompt(); await deferredInstall.userChoice;
    deferredInstall = null; $('pwa-install').hidden = true;
  };

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (isIOS && !isStandalone) $('ios-install-btn').hidden = false;
  $('ios-install-btn').onclick = () => { $('ios-modal').hidden = false; };
  $('ios-modal-close').onclick = () => { $('ios-modal').hidden = true; };
  $('ios-modal-ok').onclick = () => { $('ios-modal').hidden = true; };
  $('ios-modal').addEventListener('click', (e) => { if (e.target === $('ios-modal')) $('ios-modal').hidden = true; });

  if ('serviceWorker' in navigator && !isNative() && /^https?:/.test(location.protocol)) {
    let swRefreshing = false;
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || swRefreshing) return;
      swRefreshing = true;
      location.reload();
    });
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
        reg.update().catch(() => {});
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') reg.update().catch(() => {});
        });
      }).catch(() => {});
    });
  }

  // =========================================================================
  // Firebase Auth & Multi-Tenant Project Bootstrap
  // =========================================================================
  const splashGuard = setTimeout(hideSplash, 4500);

  if (typeof firebase === 'undefined') {
    hideSplash(); $('gate').hidden = false;
    showAuthAlert('အင်တာနက် ချိတ်ဆက်မှုကို စစ်ဆေးပြီး ပြန်ဖွင့်ပါ။');
    return;
  }

  firebase.initializeApp(FIREBASE_CONFIG);
  const auth = firebase.auth();
  db = firebase.firestore();

  const fail = (e) => {
    const map = {
      'auth/invalid-credential': 'Email သို့မဟုတ် Password မှားနေပါတယ်။',
      'auth/email-already-in-use': 'ဒီ Email နဲ့ အကောင့်ရှိပြီးသားပါ။ Login ဝင်ပါ။',
      'auth/weak-password': 'Password အနည်းဆုံး ၆ လုံး ထားပါ။',
      'auth/invalid-email': 'Email ပုံစံ မမှန်ပါ။',
      'auth/account-exists-with-different-credential': 'ဒီ Email ကို အခြားနည်းနဲ့ ဖွင့်ထားပါတယ်။ အဲ့ဒီနည်းနဲ့ ဝင်ပါ။',
      'auth/popup-blocked': 'Popup ပိတ်ထားပါတယ်။ Chrome / Safari ဖြင့် ဖွင့်ပါ သို့မဟုတ် Email ဖြင့် ဝင်ပါ။'
    };
    const msg = map[e.code] || `ဝင်လို့မရပါ (${e.code})`;
    showAuthAlert(msg); say(msg, 'err');
  };

  auth.getRedirectResult().catch(fail);

  const socialLogin = (provider) => {
    showAuthAlert(''); say('အကောင့်ချိတ်ဆက်နေပါတယ်…', 'busy');
    auth.signInWithPopup(provider).catch((e) => {
      if (e && e.code === 'auth/popup-blocked') auth.signInWithRedirect(provider).catch(fail);
      else if (e && e.code === 'auth/popup-closed-by-user') say('');
      else fail(e);
    });
  };
  $('google').onclick = () => {
    const p = new firebase.auth.GoogleAuthProvider();
    p.setCustomParameters({ prompt: 'select_account' });
    socialLogin(p);
  };
  $('facebook').onclick = () => socialLogin(new firebase.auth.FacebookAuthProvider());
  $('auth-form').onsubmit = (e) => { e.preventDefault(); (authMode === 'login' ? $('login') : $('signup')).click(); };
  $('login').onclick = () => { showAuthAlert(''); auth.signInWithEmailAndPassword($('em').value.trim(), $('pw').value).catch(fail); };
  $('signup').onclick = () => { showAuthAlert(''); auth.createUserWithEmailAndPassword($('em').value.trim(), $('pw').value).catch(fail); };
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

    currentUser = u;
    wasSignedIn = true;
    $('welcome').hidden = true;
    $('gate').hidden = true;
    $('app').hidden = false;
    hideSplash();
    say('စာရင်း ဖတ်နေပါတယ်…', 'busy');

    $('wimg').src = u.photoURL || DEFAULT_LOGO;
    $('wname').textContent = myNameOf(u);
    $('wemail').textContent = u.email || 'Connected Account';

    const userRoot = db.collection('users').doc(u.uid);
    const myEmail = myEmailOf(u);
    const myName = myNameOf(u);

    const syncProjectSelect = () => {
      $('psel').textContent = '';
      $('psel').add(new Option('— Project မရွေးရသေးပါ —', ''));
      for (const id in myProjectsMap) {
        const p = myProjectsMap[id];
        const lock = p.isPrivate ? '🔒 ' : '';
        const tag = (isProjAdmin(p, u) || legacyPersonalMode) ? ' [Admin]' : ' [Member]';
        $('psel').add(new Option(lock + p.name + tag, id));
      }
      $('psel').value = currentProjId;
      const curP = myProjectsMap[currentProjId] || null;
      $('bar-proj-name').textContent = (curP && curP.name) || 'Project ရွေး / ရှာရန်';
      $('bar-logo').src = projLogoOf(curP);
    };

    const getStatementsCol = (p) => {
      if (legacyPersonalMode) {
        return p === 'old'
          ? userRoot.collection('statements')
          : userRoot.collection('projects').doc(p).collection('statements');
      }
      return db.collection('projects').doc(p).collection('statements');
    };

    function clearProjectListeners() {
      [unsubStatements, unsubProjectMembers, unsubRequests, unsubComments, unsubChat, unsubGeneralNotify, unsubAdminNotify].forEach((fn) => {
        if (fn) try { fn(); } catch (e) {}
      });
      unsubStatements = unsubProjectMembers = unsubRequests = unsubComments = unsubChat = unsubGeneralNotify = unsubAdminNotify = null;
      projectMembersMap = {};
      pendingRequests = [];
      allComments = [];
      unreadChatCount = 0;
      updateChatUnreadBadge();
      renderPendingRequests();
      renderLeaveRequests();
    }

    async function open_(p) {
      clearProjectListeners();
      currentProjId = p || '';
      currentProjData = (p && myProjectsMap[p]) || null;
      isAdmin = !!currentProjData && (isProjAdmin(currentProjData, u) || legacyPersonalMode);
      localPreviewTheme = null;
      $('psel').value = currentProjId;
      $('bar-proj-name').textContent = (currentProjData && currentProjData.name) || 'Project ရွေး / ရှာရန်';
      $('bar-logo').src = projLogoOf(currentProjData);
      $('pdel').dataset.sure = '';
      $('pdel').textContent = 'ဒီ Project ကို ဖျက်မည်';
      view = '';

      if (!p || !currentProjData) {
        col = null;
        const needsProj = activeTab !== 'settings';
        $('workspace').hidden = needsProj;
        $('noproj-view').hidden = !needsProj;
        applyRoleUI();
        return say('');
      }

      $('noproj-view').hidden = true;
      $('workspace').hidden = false;
      say('စာရင်း ဖတ်နေပါတယ်…', 'busy');
      col = getStatementsCol(p);
      hist.length = 0;
      $('undo').disabled = true;
      try { localStorage.setItem('proj-' + u.uid, p); } catch (e) {}

      if (!legacyPersonalMode) {
        // Ensure my own member profile exists inside this project (e.g., if added as Admin by email)
        db.collection('projects').doc(p).collection('members').doc(u.uid).set({
          uid: u.uid,
          name: myName,
          email: myEmail,
          photo: u.photoURL || '',
          role: isAdmin ? 'admin' : 'member'
        }, { merge: true }).catch(() => {});

        // Live Project Members Roster + Real-time Leave Request Notifications!
        let membersReady = false;
        unsubProjectMembers = db.collection('projects').doc(p).collection('members').onSnapshot((snap) => {
          const prevMap = projectMembersMap;
          const nextMap = {};
          snap.docs.forEach((d) => { nextMap[d.id] = d.data(); });

          if (membersReady) {
            if (isAdmin) {
              Object.values(nextMap).forEach((mb) => {
                const prevLr = prevMap[mb.uid] && prevMap[mb.uid].leaveRequest;
                const nextLr = mb.leaveRequest;
                if (nextLr && nextLr.status === 'pending' && (!prevLr || prevLr.status !== 'pending' || prevLr.requestedAt !== nextLr.requestedAt)) {
                  showNotification({
                    title: `Leave ခွင့်တောင်းဆိုမှု: ${mb.sheetName || mb.name || 'Member'}`,
                    text: nextLr.reason || 'Project မှ ထွက်ခွင့်တောင်းထားပါသည်',
                    avatar: mb.photo,
                    onClick: () => switchTab('members')
                  });
                }
              });
            }
            const prevMeLr = prevMap[u.uid] && prevMap[u.uid].leaveRequest;
            const nextMeLr = nextMap[u.uid] && nextMap[u.uid].leaveRequest;
            if (prevMeLr && prevMeLr.status === 'pending' && nextMeLr && nextMeLr.status === 'rejected') {
              showNotification({
                title: 'Leave ခွင့်တောင်းဆိုမှု ငြင်းပယ်ခံရသည်',
                text: `Admin (${nextMeLr.decidedBy || 'Admin'}) မှ သင်၏ Leave တောင်းဆိုမှုကို ငြင်းပယ်လိုက်ပါသည်။`,
                onClick: () => switchTab('members')
              });
            }
          }
          membersReady = true;
          projectMembersMap = nextMap;
          renderDmStrip();
          renderLeaveRequests();
          renderAdminPanel();
          applyRoleUI();
        }, () => {});

        // Live Pending Join Requests (Admin Only) + Real-time Notification!
        if (isAdmin) {
          let reqReady = false;
          unsubRequests = db.collection('projects').doc(p).collection('requests')
            .orderBy('createdAt', 'desc')
            .onSnapshot((snap) => {
              if (reqReady) {
                snap.docChanges().forEach((chg) => {
                  if (chg.type === 'added') {
                    const r = chg.doc.data();
                    showNotification({
                      title: `အဖွဲ့ဝင် Request အသစ်: ${r.name || 'User'}`,
                      text: r.note || r.email || 'Member အဖြစ် ဝင်ခွင့်တောင်းထားသည်',
                      avatar: r.photo,
                      onClick: () => switchTab('members')
                    });
                  }
                });
              }
              reqReady = true;
              pendingRequests = snap.docs.map((d) => d.data());
              renderPendingRequests();
              applyRoleUI();
            }, () => {});
        }

        // Live Comments & Chat Notifications
        subscribeComments(p);
        subscribeProjectChatNotifications(p);
        if (activeTab === 'chat') selectChatRoom('general');
      } else {
        $('comments-card').hidden = true;
      }

      let firstLoad = true;
      unsubStatements = col.onSnapshot((snap) => {
        if (currentProjId !== p) return;
        data = {};
        snap.docs.forEach((d) => { data[d.id] = d.data(); });
        set = data.settings || { title: p === 'old' ? 'လစဉ်ငွေစာရင်း' : (currentProjData.name || 'လစဉ်ငွေစာရင်း') };
        data.settings = set;
        $('title').value = set.title || '';
        $('logo').value = '';
        if (firstLoad) {
          firstLoad = false;
          say('');
          closeForm();
          if (canEdit()) carry();
        }
        if (!$('tb').querySelector('input')) render();
      }, (e) => {
        say(`Project ကို ဖတ်မရပါ (${e.code})။`, 'err');
      });

      applyRoleUI();
      renderAdminPanel();
    }

    // ANY signed-in user can create a new Project (creator automatically becomes Admin!)
    async function create_(name) {
      $('pnew').disabled = true;
      $('noproj-btn').disabled = true;
      say('Project ဆောက်နေပါတယ်…', 'busy');
      try {
        if (legacyPersonalMode) {
          const d = userRoot.collection('projects').doc();
          await d.set({ name, created: Date.now() });
          myProjectsMap[d.id] = { name, ownerUid: u.uid, created: Date.now() };
          $('pname').value = '';
          syncProjectSelect();
          await open_(d.id);
        } else {
          const d = db.collection('projects').doc();
          const projObj = {
            name,
            nameLower: name.toLowerCase(),
            logo: '',
            isPrivate: false,
            ownerUid: u.uid,
            ownerEmail: myEmail,
            ownerName: myName,
            adminEmails: myEmail ? [myEmail] : [],
            adminUids: [u.uid],
            memberUids: [u.uid],
            created: Date.now()
          };
          await d.set(projObj);
          await d.collection('members').doc(u.uid).set({
            uid: u.uid,
            name: myName,
            email: myEmail,
            photo: u.photoURL || '',
            role: 'admin',
            sheetId: '',
            sheetName: myName,
            defaultCur: 'MMK',
            defaultNote: '',
            joinedAt: Date.now()
          });
          myProjectsMap[d.id] = projObj;
          allProjectsMap[d.id] = projObj;
          $('pname').value = '';
          syncProjectSelect();
          await open_(d.id);
        }
        say('Project အသစ် ဖန်တီးပြီးပါပြီ။ သင်သည် ဤ Project ၏ Admin ဖြစ်ပါသည်။', 'ok');
      } catch (e) {
        say(`Project မဆောက်နိုင်ပါ (${e.code})။`, 'err');
      }
      $('pnew').disabled = false;
      $('noproj-btn').disabled = false;
    }

    openProjectFn = open_;
    createProjectFn = create_;

    $('psel').onchange = () => open_($('psel').value);
    $('pnew').onclick = () => {
      const n = $('pname').value.trim();
      if (!n) return say('Project အမည် ရိုက်ထည့်ပါ။', 'err');
      create_(n);
    };

    async function executeProjectDelete(p) {
      if (!p) return;
      $('pdel').disabled = true;
      $('pdel-confirm').disabled = true;
      say('Project ဖျက်နေပါတယ်…', 'busy');
      try {
        await queue;
        if (legacyPersonalMode) {
          const cRef = getStatementsCol(p);
          const docs = (await cRef.get()).docs;
          await Promise.all(docs.map((d) => cRef.doc(d.id).delete()));
          if (p !== 'old') await userRoot.collection('projects').doc(p).delete();
          delete myProjectsMap[p];
          delete allProjectsMap[p];
          currentProjId = '';
          syncProjectSelect();
          await open_('');
          say('Project ဖျက်ပြီးပါပြီ။', 'ok');
        } else {
          // Soft-delete so ONLY this project's Admin account(s) can search & recover if deleted by mistake
          await db.collection('projects').doc(p).update({
            isDeleted: true,
            deletedAt: Date.now(),
            deletedByUid: u.uid,
            deletedByName: myName,
            deleteRequest: null
          });
          say('Project ဖျက်ပြီးပါပြီ။ မှားဖျက်မိပါက “ဖျက်ထားသော Project များ” မှ ပြန်ယူနိုင်ပါသည်။', 'ok');
        }
      } catch (e) {
        say(`မဖျက်နိုင်ပါ (${e.code})။`, 'err');
      }
      $('pdel').disabled = false;
      $('pdel-confirm').disabled = false;
    }

    async function restoreDeletedProject(p) {
      if (!p || !myDeletedProjectsMap[p]) return;
      const pName = myDeletedProjectsMap[p].name || 'Project';
      say('Project ပြန်ယူနေပါတယ်…', 'busy');
      try {
        await db.collection('projects').doc(p).update({
          isDeleted: false,
          deletedAt: null,
          deletedByUid: '',
          deletedByName: '',
          deleteRequest: null
        });
        $('trash-modal').hidden = true;
        setTimeout(() => { if (myProjectsMap[p]) open_(p); }, 180);
        say(`“${pName}” Project ကို ပြန်ယူသုံးစွဲနိုင်ပါပြီ။`, 'ok');
      } catch (e) {
        say('Project ပြန်မယူနိုင်ပါ။', 'err');
      }
    }

    async function permanentDeleteProject(p) {
      if (!p || !myDeletedProjectsMap[p]) return;
      const pName = myDeletedProjectsMap[p].name || 'Project';
      say('အပြီးတိုင် ဖျက်နေပါတယ်…', 'busy');
      try {
        const cRef = db.collection('projects').doc(p).collection('statements');
        const sDocs = (await cRef.get()).docs;
        await Promise.all(sDocs.map((d) => cRef.doc(d.id).delete()));
        try {
          const mDocs = (await db.collection('projects').doc(p).collection('members').get()).docs;
          await Promise.all(mDocs.map((d) => db.collection('projects').doc(p).collection('members').doc(d.id).delete()));
        } catch (e) {}
        await db.collection('projects').doc(p).delete();
        say(`“${pName}” ကို အပြီးတိုင် ဖျက်ပြီးပါပြီ။`, 'ok');
      } catch (e) {
        say(`အပြီးတိုင် မဖျက်နိုင်ပါ (${e.code})။`, 'err');
      }
    }

    $('pdel').onclick = () => {
      if (!canEdit()) return;
      const p = currentProjId;
      if (!p || !currentProjData) return;
      const pName = currentProjData.name || 'Project';

      if (legacyPersonalMode) {
        ask(`“${pName}” နှင့် စာရင်းအားလုံးကို ဖျက်မှာ သေချာပါသလား။`, () => executeProjectDelete(p), 'ဖျက်မည်', 'မဖျက်ပါ');
        return;
      }

      // 1-person solo project -> allow direct soft-delete into Deleted History (recoverable anytime!)
      if (isSoloProject(currentProjData)) {
        ask(
          `“${pName}” ကို ဖျက်မှာ သေချာပါသလား။ (လိုအပ်ပါက Deleted History မှ ပြန်ရှာ၍ ပြန်ယူသုံးနိုင်ပါသည်။)`,
          () => executeProjectDelete(p),
          'ဖျက်မည်',
          'မဖျက်ပါ'
        );
        return;
      }

      // Multi-member team project -> enforce 2-Admin safety guard!
      const adminCnt = getProjectAdminCount(currentProjData);
      if (adminCnt < 2) {
        return say('အခြားအဖွဲ့ဝင်များ ရှိနေသော Project ဖြစ်၍ Admin အနည်းဆုံး ၂ ဦး ရှိပြီး အခြား Admin တစ်ဦး ထောက်ခံမှသာ ဖျက်နိုင်ပါမည်။ အဖွဲ့ဝင်များ စာမျက်နှာတွင် Admin ထပ်ခန့်ပါ။', 'err');
      }

      ask(
        `“${pName}” ကို ဖျက်ရန် အဆိုပြုမည်လား။ အခြား Admin တစ်ဦး ထပ်မံထောက်ခံ (Confirm) မှသာ Project ဖျက်သွားပါမည်။`,
        async () => {
          $('pdel').disabled = true;
          try {
            const reqObj = {
              requestedByUid: u.uid,
              requestedByName: myName,
              requestedByEmail: myEmail,
              requestedAt: Date.now(),
              approvedUids: [u.uid],
              approvedNames: [myName]
            };
            await db.collection('projects').doc(p).update({ deleteRequest: reqObj });
            if (currentProjData) currentProjData.deleteRequest = reqObj;
            renderDeleteRequestUI();
            say('Project ဖျက်ရန် အဆိုပြုပြီးပါပြီ (1/2 Admin)။ အခြား Admin တစ်ဦး ထောက်ခံမှသာ ဖျက်သွားပါမည်။', 'ok');
          } catch (e) {
            say('အဆိုပြုချက် မပို့နိုင်ပါ။', 'err');
          }
          $('pdel').disabled = false;
        },
        'ဖျက်ရန် အဆိုပြုမည်',
        'မလုပ်ပါ'
      );
    };

    $('pdel-cancel').onclick = async () => {
      if (!isAdmin || !currentProjId || legacyPersonalMode) return;
      $('pdel-cancel').disabled = true;
      try {
        await db.collection('projects').doc(currentProjId).update({ deleteRequest: null });
        if (currentProjData) currentProjData.deleteRequest = null;
        renderDeleteRequestUI();
        say('Project ဖျက်ရန် အဆိုပြုချက်ကို ပယ်ဖျက်ပြီးပါပြီ။', 'ok');
      } catch (e) {
        say('မပယ်ဖျက်နိုင်ပါ။', 'err');
      }
      $('pdel-cancel').disabled = false;
    };

    $('pdel-confirm').onclick = () => {
      if (!isAdmin || !currentProjId || !currentProjData || legacyPersonalMode) return;
      const dr = currentProjData.deleteRequest;
      if (!dr || !dr.requestedByUid) return;
      const approved = Array.isArray(dr.approvedUids) ? dr.approvedUids : [dr.requestedByUid];
      if (dr.requestedByUid === u.uid || approved.includes(u.uid)) {
        return say('အဆိုပြုသူကိုယ်တိုင် ပြန်လည်ထောက်ခံ၍ မရပါ။ အခြား Admin တစ်ဦး ထောက်ခံရန် လိုအပ်ပါသည်။', 'err');
      }
      const pName = currentProjData.name || 'Project';
      const byName = dr.requestedByName || dr.requestedByEmail || 'Admin';
      const pid_ = currentProjId;
      ask(
        `${byName} ၏ အဆိုပြုချက်ကို ထောက်ခံပြီး “${pName}” ကို ဖျက်မှာ သေချာပါသလား။ (မှားဖျက်မိပါက “ဖျက်ထားသော Project များ” မှ ပြန်ယူနိုင်ပါသည်။)`,
        () => executeProjectDelete(pid_),
        'ထောက်ခံပြီး ဖျက်မည်',
        'မဖျက်ပါ'
      );
    };

    // Account-Scoped Deleted Projects Recovery (Trash Modal) — strictly THIS account's deleted projects only!
    function syncTrashUI() {
      const cnt = Object.keys(myDeletedProjectsMap).length;
      const noprojBox = $('noproj-trash-box');
      if (noprojBox) noprojBox.hidden = legacyPersonalMode || cnt === 0;
      const noprojCnt = $('noproj-trash-cnt');
      if (noprojCnt) noprojCnt.textContent = String(cnt);
      const btnCnt = $('trash-btn-cnt');
      if (btnCnt) btnCnt.textContent = cnt > 0 ? `(${cnt})` : '';
      const openBtn = $('open-trash-btn');
      if (openBtn) openBtn.hidden = legacyPersonalMode;
      if (!$('trash-modal').hidden) renderTrashList();
    }

    function renderTrashList() {
      const box = $('trash-list');
      if (!box) return;
      box.textContent = '';
      const q = ($('trash-search-input').value || '').trim().toLowerCase();
      const items = Object.entries(myDeletedProjectsMap)
        .filter(([, p]) => !q || (p.name || '').toLowerCase().includes(q))
        .sort((a, b) => (b[1].deletedAt || 0) - (a[1].deletedAt || 0));

      if (!items.length) {
        box.innerHTML = `<p class="muted-empty">${q ? `“${q}” နှင့် ကိုက်ညီသော ဖျက်ထားသည့် Project မတွေ့ပါ။` : 'သင့်အကောင့်မှ ဖျက်ထားသော Project မရှိသေးပါ။'}</p>`;
        return;
      }

      items.forEach(([id, p]) => {
        const card = document.createElement('div');
        card.className = 'trash-item';

        const top = document.createElement('div');
        top.className = 'trash-item-top';

        const logo = document.createElement('img');
        logo.className = 'proj-list-logo';
        logo.src = projLogoOf(p);
        logo.alt = '';

        const info = document.createElement('div');
        info.className = 'trash-item-info';
        const nm = document.createElement('strong');
        nm.textContent = p.name || 'Project';
        const sub = document.createElement('small');
        sub.textContent = `ဖျက်ခဲ့သူ: ${p.deletedByName || 'Admin'} · ${fmtTime(p.deletedAt)}`;
        info.append(nm, sub);
        top.append(logo, info);

        const row = document.createElement('div');
        row.className = 'row-8';

        const resBtn = document.createElement('button');
        resBtn.type = 'button';
        resBtn.className = 'btn btn-primary btn-sm';
        resBtn.textContent = 'ပြန်ယူသုံးမည် (Restore)';
        resBtn.onclick = () => restoreDeletedProject(id);

        const permBtn = document.createElement('button');
        permBtn.type = 'button';
        permBtn.className = 'btn btn-danger btn-sm';
        permBtn.style.flex = 'none';
        permBtn.textContent = 'အပြီးဖျက်';
        permBtn.onclick = () => ask(
          `“${p.name || 'Project'}” ကို အပြီးတိုင် ဖျက်ပစ်မှာ သေချာပါသလား။ နောက်တစ်ကြိမ် ပြန်ယူ၍ မရတော့ပါ။`,
          () => permanentDeleteProject(id),
          'အပြီးဖျက်မည်',
          'မဖျက်ပါ'
        );

        row.append(resBtn, permBtn);
        card.append(top, row);
        box.append(card);
      });
    }

    function openTrashModal() {
      $('trash-search-input').value = '';
      renderTrashList();
      $('trash-modal').hidden = false;
    }

    $('open-trash-btn').onclick = openTrashModal;
    $('noproj-trash-btn').onclick = openTrashModal;
    $('trash-close').onclick = () => { $('trash-modal').hidden = true; };
    $('trash-modal').addEventListener('click', (e) => { if (e.target === $('trash-modal')) $('trash-modal').hidden = true; });
    $('trash-search-input').oninput = renderTrashList;

    // Probe v4 Multi-Tenant `projects` Collection
    try {
      await db.collection('projects').limit(1).get();
      legacyPersonalMode = false;
      $('rules-banner').hidden = true;

      let projInit = false;
      if (unsubAllProjects) unsubAllProjects();
      unsubAllProjects = db.collection('projects').onSnapshot(async (snap) => {
        const prevMyIds = new Set(Object.keys(myProjectsMap));
        allProjectsMap = {};
        myProjectsMap = {};
        myDeletedProjectsMap = {};
        snap.docs
          .sort((a, b) => (a.data().created || 0) - (b.data().created || 0))
          .forEach((d) => {
            const pd = d.data();
            if (pd.isDeleted) {
              // Strictly account-scoped: ONLY this project's Admin account(s) can see & recover it!
              if (isProjAdmin(pd, u)) myDeletedProjectsMap[d.id] = pd;
              return;
            }
            allProjectsMap[d.id] = pd;
            if (isProjMember(pd, u)) myProjectsMap[d.id] = pd;
          });

        // Notify user if an Admin just approved their Member Join Request!
        if (projInit) {
          for (const id of Object.keys(myProjectsMap)) {
            if (!prevMyIds.has(id) && myPendingReqIds.has(id)) {
              myPendingReqIds.delete(id);
              const pn = myProjectsMap[id].name;
              showNotification({
                title: 'Member Request လက်ခံပြီးပါပြီ!',
                text: `“${pn}” Project ထဲ ဝင်ရောက်ကြည့်ရှုနိုင်ပါပြီ။`,
                onClick: () => open_(id)
              });
            }
          }
        }
        projInit = true;

        syncProjectSelect();
        renderProjSheetList();
        renderDiscoverList();
        syncTrashUI();

        if (currentProjId && myProjectsMap[currentProjId]) {
          // Live update current project metadata & role (e.g., logo, rename, visibility, delete proposal!)
          const wasAdm = isAdmin;
          const prevLogo = currentProjData ? currentProjData.logo : '';
          const prevDelAt = currentProjData && currentProjData.deleteRequest ? currentProjData.deleteRequest.requestedAt : 0;
          currentProjData = myProjectsMap[currentProjId];
          isAdmin = isProjAdmin(currentProjData, u);
          const nextDr = currentProjData.deleteRequest;
          if (isAdmin && nextDr && nextDr.requestedByUid && nextDr.requestedByUid !== u.uid && nextDr.requestedAt && nextDr.requestedAt !== prevDelAt) {
            showNotification({
              title: '⚠️ Project ဖျက်ရန် အဆိုပြုချက်',
              text: `${nextDr.requestedByName || 'Admin'} မှ “${currentProjData.name}” ကို ဖျက်ရန် အဆိုပြုထားပါသည်။`,
              onClick: () => {
                switchTab('settings');
                setTimeout(() => {
                  const box = $('proj-delete-req-box');
                  if (box && !box.hidden) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 120);
              }
            });
          }
          $('bar-logo').src = projLogoOf(currentProjData);
          $('bar-proj-name').textContent = currentProjData.name || 'Project';
          applyRoleUI();
          renderAdminPanel();
          if (wasAdm !== isAdmin) {
            await open_(currentProjId);
          } else if (prevLogo !== currentProjData.logo && !$('tb').querySelector('input')) {
            render();
          }
        } else {
          const leftName = (currentProjId && prevMyIds.has(currentProjId) && currentProjData) ? currentProjData.name : '';
          let last = '';
          try { last = localStorage.getItem('proj-' + u.uid) || ''; } catch (e) {}
          const initial = myProjectsMap[last] ? last : (Object.keys(myProjectsMap)[0] || '');
          await open_(initial);
          if (leftName) say(`“${leftName}” Project မှ ထွက်ခွာပြီးပါပြီ။`, 'ok');
        }
      }, (e) => {
        say(`Project များ ဖတ်မရပါ (${e.code})။`, 'err');
      });
    } catch (e) {
      // Seamless fallback to legacy personal mode until v4 rules are published
      legacyPersonalMode = true;
      isAdmin = true;
      $('rules-banner').hidden = false;
      try {
        const [ps, old] = await Promise.all([
          userRoot.collection('projects').get(),
          userRoot.collection('statements').get()
        ]);
        myProjectsMap = {};
        if (!old.empty) myProjectsMap.old = { name: 'ယခင်စာရင်း', ownerUid: u.uid };
        ps.docs
          .sort((x, z) => (x.data().created || 0) - (z.data().created || 0))
          .forEach((d) => { myProjectsMap[d.id] = { name: d.data().name, ownerUid: u.uid }; });
        syncProjectSelect();
        let last = '';
        try { last = localStorage.getItem('proj-' + u.uid) || ''; } catch (err) {}
        const initialProj = myProjectsMap[last] ? last : (Object.keys(myProjectsMap)[0] || '');
        await open_(initialProj);
      } catch (err) {
        say(`စာရင်းကို ဖတ်မရပါ (${err.code})။ Firestore setup ကို စစ်ပါ။`, 'err');
      }
    }
  });
})();
