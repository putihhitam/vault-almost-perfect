const STORAGE_KEY_ACCOUNTS = 'vault_accounts_v4';
const STORAGE_KEY_POSTS = 'vault_posts_v4';
const STORAGE_KEY_CONFESSIONS = 'vault_confessions_v4';
const STORAGE_KEY_MISSIONS = 'vault_missions_v4';
const STORAGE_KEY_HISTORY = 'vault_history_v4';
const STORAGE_KEY_NOTIFS = 'vault_notifs_v4';
const STORAGE_KEY_PREFS = 'vault_prefs_v4';
const VERIFY_DURATION_MS = 60 * 60 * 1000;

if (localStorage.getItem('vault_logged_in') !== 'true') {
  window.location.href = 'login.html';
}

const activeRole = localStorage.getItem('vault_role') || 'user';
const activeUsername = localStorage.getItem('vault_user') || 'user';

const CASTE_LABELS = {
  royals: 'Royals',
  elite: 'Elite',
  populars: 'Populars',
  regulars: 'Regulars',
  blacklist: 'Blacklist'
};

const DEFAULT_ACCOUNTS = {
  elvano_jm: { name: 'Elvano Ji Mario', password: '', caste: 'royals', className: 'XII-A', points: 610 },
  mikhaela_w: { name: 'Mikhaela Wijanarko', password: '', caste: 'regulars', className: 'XI-B', points: 320 },
  darius_a: { name: 'Darius Albrecht', password: '', caste: 'elite', className: 'XII-A', points: 540 },
  shania_p: { name: 'Shania Permata', password: '', caste: 'blacklist', className: 'XII-C', points: 90 },
  neoma_cn: { name: 'Neoma Claudy Naratama', password: '', caste: 'royals', className: 'XII-A', points: 720 },
  alessa_j: { name: 'Alessa Jovanka', password: '', caste: 'populars', className: 'XI-A', points: 410 },
  ghanendra_w: { name: 'Ghanendra Wiratama', password: '', caste: 'royals', className: 'XII-A', points: 660 },
  calestine_m: { name: 'Calestine Moreau', password: '', caste: 'elite', className: 'XII-B', points: 515 },
  freya_x: { name: 'Freya Xaverius', password: '', caste: 'regulars', className: 'XI-C', points: 305 },
  zee_fh: { name: 'Zee Felisya Harrington', password: '', caste: 'royals', className: 'XII-A', points: 690 },
  alexander_p: { name: 'Alexander Pranaja', password: '', caste: 'blacklist', className: 'XII-C', points: 110 },
  naura_d: { name: 'Naura Daneswari', password: '', caste: 'populars', className: 'XI-A', points: 395 },
  kavian_l: { name: 'Kavian Laurent', password: '', caste: 'royals', className: 'XII-A', points: 645 },
  lucien_a: { name: 'Lucien Ashford', password: '', caste: 'elite', className: 'XII-A', points: 560 },
  kael_pw: { name: 'Kael Putra Wangsa', password: '', caste: 'regulars', className: 'XI-B', points: 340 },
  vanya_p: { name: 'Vanya Prameswari', password: '', caste: 'royals', className: 'XII-A', points: 655 },
  sereina_x: { name: 'Sereina Xie', password: '', caste: 'blacklist', className: 'XII-C', points: 75 },
  shaula_og: { name: 'Shaula Orius Ghanendra', password: '', caste: 'royals', className: 'XII-A', points: 705 },
  nathaniel_p: { name: 'Nathaniel Pradipta', password: '', caste: 'populars', className: 'XI-B', points: 400 },
  ravindra_a: { name: 'Ravindra Adiwangsa', password: '', caste: 'elite', className: 'XII-B', points: 530 },
  arula_tw: { name: 'Arula Theala Wicaksana', password: '', caste: 'royals', className: 'XII-A', points: 635 },
  zayyan_pr: { name: 'Zayyan Putra Reinhart', password: '', caste: 'regulars', className: 'XI-C', points: 315 },
  stefano_w: { name: 'Stefano Wijaya', password: '', caste: 'royals', className: 'XII-A', points: 625 },
  maureen_as: { name: 'Maureen Adeline S', password: '', caste: 'blacklist', className: 'XII-C', points: 120 },
  celine_a: { name: 'Celine Adiwijaya', password: '', caste: 'populars', className: 'XI-A', points: 425 },
  sabhita_jm: { name: 'Sabhita Jeslyn Mangkubumi', password: '', caste: 'royals', className: 'XII-A', points: 680 },
  rafka_m: { name: 'Rafka Mahendra', password: '', caste: 'regulars', className: 'XI-B', points: 330 },
  gabriel_ca: { name: 'Gabriel Cyrus Atmadja', password: '', caste: 'royals', className: 'XII-A', points: 670 },
  asteria_v: { name: 'Asteria Valentina', password: '', caste: 'royals', className: 'XII-A', points: 650 },
  axel_ja: { name: 'Axel Julian Anderson', password: '', caste: 'populars', className: 'XI-B', points: 405 },
  alaric_v: { name: 'Alaric Vanderbilt', password: '', caste: 'royals', className: 'XII-A', points: 695 },
  evandra_k: { name: 'Evandra Kusumawardhana', password: '', caste: 'royals', className: 'XII-A', points: 640 },
  calista_m: { name: 'Calista Montgomery', password: '', caste: 'royals', className: 'XII-A', points: 665 },
  rasyad_d: { name: 'Rasyad Daneswara', password: '', caste: 'royals', className: 'XII-A', points: 630 },
  naren_s: { name: 'Naren Suryadinata', password: '', caste: 'royals', className: 'XII-A', points: 620 },
  aurelia_k: { name: 'Aurelia Kensington', password: '', caste: 'royals', className: 'XII-A', points: 675 },
  kaivan_m: { name: 'Kaivan Mahardika', password: '', caste: 'royals', className: 'XII-A', points: 615 },
  felicia_w: { name: 'Felicia Whitmore', password: '', caste: 'royals', className: 'XII-A', points: 685 }
};

const DEFAULT_POSTS = [
  {
    id: 'p1',
    name: 'Kaivan Mahardika',
    username: 'kaivan_m',
    caste: 'royals',
    isBroadcast: false,
    time: '9m ago',
    text: 'Funny how everyone suddenly acts loyal the moment the leaderboard resets.',
    tags: ['#meteor', '#royals'],
    likes: 38,
    liked: false,
    reposts: 7,
    commentsOpen: false,
    comments: []
  },
  {
    id: 'p2',
    name: 'Darius Albrecht',
    username: 'darius_a',
    caste: 'elite',
    isBroadcast: false,
    time: '27m ago',
    text: 'Whoever leaked that draft from Cabinet B—check your mission timer before midnight.',
    tags: ['#cabinetB', '#rumor'],
    likes: 24,
    liked: false,
    reposts: 12,
    commentsOpen: false,
    comments: []
  },
  {
    id: 'p3',
    name: 'Alessa Jovanka',
    username: 'alessa_j',
    caste: 'populars',
    isBroadcast: false,
    time: '1h ago',
    text: 'East hallway lockers were quiet way too early today. Anyone else notice?',
    tags: ['#confession', '#meteor'],
    likes: 19,
    liked: false,
    reposts: 4,
    commentsOpen: false,
    comments: []
  }
];

const DEFAULT_MISSIONS = [
  {
    id: 'm1',
    assignedTo: 'all',
    title: 'Silent Witness',
    desc: 'Leave a cryptic hint under any #cabinetB post.',
    deadline: 'Today, 23:59',
    reward: 180,
    status: 'active',
    verifyUntil: null,
    proofType: null,
    accepted: false
  },
  {
    id: 'm2',
    assignedTo: 'kaivan_m',
    title: 'Locker Check',
    desc: 'Confirm who unlocked the east hallway cabinet.',
    deadline: 'Tomorrow, 18:00',
    reward: 250,
    status: 'pending',
    verifyUntil: Date.now() + VERIFY_DURATION_MS,
    proofType: 'video',
    accepted: false
  }
];

const MARKET_ITEMS = [
  { id: 'item_info', title: 'Private Information', desc: 'Request one verified text log about a student.', price: 300 },
  { id: 'item_exam', title: 'Exam Leak', desc: 'Unlock partial draft notes before midterms.', price: 500 },
  { id: 'item_special', title: 'Special Request', desc: 'Submit one custom request to VAULT operator.', price: 700 }
];

function cloneFallback(fallback) {
  if (typeof structuredClone === 'function') return structuredClone(fallback);
  return JSON.parse(JSON.stringify(fallback));
}

function loadJSON(key, fallback) {
  const raw = localStorage.getItem(key);
  if (!raw) {
    localStorage.setItem(key, JSON.stringify(fallback));
    return cloneFallback(fallback);
  }
  try {
    const parsed = JSON.parse(raw);
    if (key === STORAGE_KEY_ACCOUNTS && (!parsed || typeof parsed !== 'object' || Object.keys(parsed).length === 0)) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return cloneFallback(fallback);
    }
    if (key === STORAGE_KEY_POSTS && Array.isArray(parsed) && parsed.length === 0) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return cloneFallback(fallback);
    }
    return parsed;
  } catch {
    return cloneFallback(fallback);
  }
}

let accounts = loadJSON(STORAGE_KEY_ACCOUNTS, DEFAULT_ACCOUNTS);
let posts = loadJSON(STORAGE_KEY_POSTS, DEFAULT_POSTS);
let confessions = loadJSON(STORAGE_KEY_CONFESSIONS, []);
let missions = loadJSON(STORAGE_KEY_MISSIONS, DEFAULT_MISSIONS);
let history = loadJSON(STORAGE_KEY_HISTORY, []);
let notifications = loadJSON(STORAGE_KEY_NOTIFS, [{ id: 'n1', icon: 'bell', text: 'VAULT session connected.', time: 'Just now' }]);
let prefs = loadJSON(STORAGE_KEY_PREFS, { notifications: true, privateProfile: false });

let currentMissionFilter = 'active';
let currentListFilter = 'all';
let activeProofMissionId = null;
let proofMode = 'photo';
let proofDataUrl = null;

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function saveAll() {
  localStorage.setItem(STORAGE_KEY_ACCOUNTS, JSON.stringify(accounts));
  localStorage.setItem(STORAGE_KEY_POSTS, JSON.stringify(posts));
  localStorage.setItem(STORAGE_KEY_CONFESSIONS, JSON.stringify(confessions));
  localStorage.setItem(STORAGE_KEY_MISSIONS, JSON.stringify(missions));
  localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history));
  localStorage.setItem(STORAGE_KEY_NOTIFS, JSON.stringify(notifications));
  localStorage.setItem(STORAGE_KEY_PREFS, JSON.stringify(prefs));
}

function getUserPoints(username) {
  return Number(accounts[username]?.points ?? 350);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&')
    .replaceAll('<', '<')
    .replaceAll('>', '>')
    .replaceAll('"', '"');
}

function formatRemaining(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  return `${String(Math.floor(totalSec / 60)).padStart(2, '0')}:${String(totalSec % 60).padStart(2, '0')}`;
}

function pushNotif(icon, text) {
  notifications.unshift({
    id: 'n_' + Date.now(),
    icon,
    text,
    time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
  });
  saveAll();
}

function checkPendingVerifications() {
  const now = Date.now();
  let changed = false;
  missions.forEach((m) => {
    if (m.status === 'pending' && m.verifyUntil && now >= m.verifyUntil) {
      m.status = 'completed';
      m.accepted = true;
      m.deadline = 'Accepted';
      m.verifyUntil = null;
      const target = m.assignedTo === 'all' ? activeUsername : m.assignedTo;
      if (accounts[target]) accounts[target].points = getUserPoints(target) + m.reward;
      pushNotif('circle-check', `Mission "${m.title}" accepted! +${m.reward} PTS.`);
      changed = true;
    }
  });
  if (changed) saveAll();
}

function syncHeaderBalances() {
  const pts = getUserPoints(activeUsername);
  const mTag = document.getElementById('missionsBalanceTag');
  const marketPts = document.getElementById('marketPoints');
  if (mTag) mTag.innerText = `${pts} PTS`;
  if (marketPts) marketPts.innerText = String(pts);
}

function switchTab(tabName) {
  document.querySelectorAll('.tab-view').forEach((el) => el.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach((btn) => btn.classList.remove('active'));
  document.getElementById('tab-' + tabName)?.classList.add('active');
  document.querySelector(`.nav-btn[data-tab="${tabName}"]`)?.classList.add('active');

  if (tabName === 'home') renderFeed();
  if (tabName === 'explore') renderExplore();
  if (tabName === 'create') syncComposer();
  if (tabName === 'missions') renderMissions();
  if (tabName === 'marketplace') renderMarketplace();
  if (tabName === 'list') renderMemberList();
  if (tabName === 'notifications') renderNotifications();
  if (tabName === 'profile') renderProfile();
  if (tabName === 'settings') renderSettings();
  if (tabName === 'admin') renderAdmin();
  refreshIcons();
}

/* ================= USER: FEED, EXPLORE, CREATE ================= */
function syncComposer() {
  const acc = accounts[activeUsername] || { caste: 'regulars' };
  document.getElementById('composerUser').innerText = '@' + activeUsername;
  const b = document.getElementById('composerBadge');
  b.className = `badge badge-${acc.caste}`;
  b.innerText = CASTE_LABELS[acc.caste] || 'Regulars';
  updateCharCounter();
}

function renderPostCard(post) {
  const tagsHtml = (post.tags || [])
    .map((t) => `<span class="tag-pill" onclick="filterByTag('${escapeHtml(t)}')">${escapeHtml(t)}</span>`)
    .join('');
  const commentsHtml = (post.comments || [])
    .map((c) => `<div class="comment-item"><span class="comment-author">${escapeHtml(c.author)}</span>${escapeHtml(c.text)}</div>`)
    .join('');
  return `
    <article class="post-card">
      <div class="post-top">
        <div class="post-author-row">
          <span class="post-name">${escapeHtml(post.name)}</span>
          <span class="post-handle">@${escapeHtml(post.username)}</span>
          <span class="badge badge-${post.caste || 'regulars'}">${CASTE_LABELS[post.caste] || 'Regulars'}</span>
          ${post.isBroadcast ? `<span class="badge badge-royals">BROADCAST</span>` : ''}
        </div>
        <span class="post-time">${escapeHtml(post.time)}</span>
      </div>
      <div class="post-text">${escapeHtml(post.text)}</div>
      ${tagsHtml ? `<div class="post-tags">${tagsHtml}</div>` : ''}
      <div class="post-actions">
        <button class="action-btn ${post.liked ? 'liked' : ''}" onclick="toggleLike('${post.id}')"><i data-lucide="heart"></i><span>${post.likes}</span></button>
        <button class="action-btn" onclick="toggleComments('${post.id}')"><i data-lucide="message-circle"></i><span>${(post.comments || []).length}</span></button>
        <button class="action-btn" onclick="repostItem('${post.id}')"><i data-lucide="repeat-2"></i><span>${post.reposts || 0}</span></button>
      </div>
      ${post.commentsOpen ? `
        <div class="comments-box">
          ${commentsHtml}
          <form class="comment-form" onsubmit="addComment(event, '${post.id}')">
            <input type="text" placeholder="Add a reply..." required>
            <button type="submit" class="btn-gold-sm">Send</button>
          </form>
        </div>` : ''}
    </article>`;
}

function renderFeed() {
  const feedEl = document.getElementById('feedList');
  if (!feedEl) return;
  const list = Array.isArray(posts) && posts.length ? posts : DEFAULT_POSTS;
  feedEl.innerHTML = list.map(renderPostCard).join('');
  refreshIcons();
}

function toggleLike(id) {
  const p = posts.find((x) => x.id === id);
  if (!p) return;
  p.liked = !p.liked;
  p.likes += p.liked ? 1 : -1;
  saveAll();
  renderFeed();
}

function toggleComments(id) {
  const p = posts.find((x) => x.id === id);
  if (!p) return;
  p.commentsOpen = !p.commentsOpen;
  saveAll();
  renderFeed();
}

function repostItem(id) {
  const p = posts.find((x) => x.id === id);
  if (!p) return;
  p.reposts = (p.reposts || 0) + 1;
  saveAll();
  renderFeed();
}

function addComment(e, id) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  const text = input.value.trim();
  if (!text) return;
  const p = posts.find((x) => x.id === id);
  if (!p) return;
  p.comments.push({ author: '@' + activeUsername, text });
  p.commentsOpen = true;
  saveAll();
  renderFeed();
}

function updateCharCounter() {
  document.getElementById('charCounter').innerText = `${document.getElementById('postContent').value.length} / 280`;
}

function handleCreatePost(e) {
  e.preventDefault();
  const acc = accounts[activeUsername] || { name: activeUsername, caste: 'regulars' };
  const text = document.getElementById('postContent').value.trim();
  const tags = document
    .getElementById('postHashtags')
    .value.split(/[\s,]+/)
    .map((t) => t.trim())
    .filter(Boolean)
    .map((t) => (t.startsWith('#') ? t : '#' + t));
  posts.unshift({
    id: 'p_' + Date.now(),
    name: acc.name,
    username: activeUsername,
    caste: acc.caste,
    isBroadcast: false,
    time: 'Just now',
    text,
    tags,
    likes: 0,
    liked: false,
    reposts: 0,
    commentsOpen: false,
    comments: []
  });
  pushNotif('plus-square', 'Your post is live on the feed.');
  saveAll();
  e.target.reset();
  switchTab('home');
}

function renderExplore() {
  const q = (document.getElementById('exploreSearch').value || '').trim().toLowerCase();
  const tagCounts = {};
  posts.forEach((p) => (p.tags || []).forEach((t) => {
    tagCounts[t] = (tagCounts[t] || 0) + 1;
  }));
  const sorted = Object.entries(tagCounts).sort((a, b) => b[1] - a[1]);
  document.getElementById('trendingList').innerHTML = sorted
    .slice(0, 3)
    .map(([tag, c], i) => `<div class="trending-item" onclick="filterByTag('${escapeHtml(tag)}')"><div><div class="mono-tag">#${i + 1} TRENDING</div><div style="font-size:13px;font-weight:700;color:var(--gold);">${escapeHtml(tag)}</div></div><span class="mono-tag">${c * 17 + 25} posts</span></div>`)
    .join('');
  document.getElementById('hashtagChips').innerHTML = sorted
    .map(([tag]) => `<span class="tag-pill" onclick="filterByTag('${escapeHtml(tag)}')">${escapeHtml(tag)}</span>`)
    .join('');
  const filtered = posts.filter((p) => !q || `${p.name} ${p.username} ${p.text} ${(p.tags || []).join(' ')}`.toLowerCase().includes(q));
  document.getElementById('exploreResults').innerHTML = filtered.map(renderPostCard).join('');
  refreshIcons();
}

function filterByTag(tag) {
  document.getElementById('exploreSearch').value = tag;
  switchTab('explore');
}

/* ================= USER: MISSIONS & PROOF ================= */
function setMissionFilter(filter) {
  currentMissionFilter = filter;
  document.querySelectorAll('#tab-missions .subtab-btn').forEach((b) => b.classList.toggle('active', b.dataset.filter === filter));
  renderMissions();
}

function renderMissions() {
  checkPendingVerifications();
  syncHeaderBalances();
  const mine = missions.filter((m) => (m.assignedTo === 'all' || m.assignedTo === activeUsername) && m.status === currentMissionFilter);
  const now = Date.now();
  document.getElementById('missionsList').innerHTML = mine.length
    ? mine.map((m) => `
      <div class="mission-card">
        <div class="card-top-row"><span class="card-title">${escapeHtml(m.title)}</span><span class="status-pill status-${m.status}">${m.status}</span></div>
        <p class="card-desc">${escapeHtml(m.desc)}</p>
        <div class="card-meta-row">
          <div><span class="mono-tag">DEADLINE: ${escapeHtml(m.deadline)}</span><div class="reward-pill">+${m.reward} PTS</div></div>
          ${m.status === 'active' ? `<button class="btn-gold-sm" onclick="openProofModal('${m.id}')">Submit Proof</button>` : ''}
        </div>
        ${m.status === 'pending' ? `<div class="verify-box"><span class="verify-text">Waiting for verification (${formatRemaining((m.verifyUntil || now) - now)})</span></div>` : ''}
        ${m.status === 'completed' && m.accepted ? `<div class="accepted-tag"><i data-lucide="circle-check"></i><span>Accepted</span></div>` : ''}
      </div>`).join('')
    : `<div class="mission-card" style="color:var(--muted);font-size:12px;">No ${currentMissionFilter} missions.</div>`;
  refreshIcons();
}

function openProofModal(id) {
  activeProofMissionId = id;
  proofDataUrl = null;
  setProofMode('photo');
  document.getElementById('proofMissionTitle').innerText = missions.find((m) => m.id === id)?.title || 'Mission';
  document.getElementById('proofPreviewBox').classList.add('hidden');
  document.getElementById('submitProofBtn').disabled = true;
  document.getElementById('proofModal').classList.remove('hidden');
  refreshIcons();
}

function closeProofModal() {
  document.getElementById('proofModal').classList.add('hidden');
}

function setProofMode(mode) {
  proofMode = mode;
  document.getElementById('modePhotoBtn').classList.toggle('active', mode === 'photo');
  document.getElementById('modeVideoBtn').classList.toggle('active', mode === 'video');
  document.getElementById('uploadLabelText').innerText = mode === 'video' ? 'Select photo for simulated video proof' : 'Select photo proof (image file)';
  document.getElementById('fakePlayBtn').classList.toggle('hidden', mode !== 'video');
}

function handleProofFileChange(e) {
  const f = e.target.files?.[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    proofDataUrl = r.result;
    document.getElementById('proofPreviewImg').src = proofDataUrl;
    document.getElementById('proofPreviewBox').classList.remove('hidden');
    document.getElementById('submitProofBtn').disabled = false;
  };
  r.readAsDataURL(f);
}

function toggleFakePlay() {
  const lbl = document.getElementById('fakePlayLabel');
  lbl.innerText = lbl.innerText === 'Play' ? 'Playing...' : 'Play';
}

function submitMissionProof() {
  const m = missions.find((x) => x.id === activeProofMissionId);
  if (!m || !proofDataUrl) return;
  m.status = 'pending';
  m.assignedTo = activeUsername;
  m.proofType = proofMode;
  m.verifyUntil = Date.now() + VERIFY_DURATION_MS;
  m.deadline = 'Verifying (60m)';
  pushNotif('clock', `Proof sent for "${m.title}". Waiting admin verification.`);
  saveAll();
  closeProofModal();
  setMissionFilter('pending');
}

/* ================= USER: MARKETPLACE, LIST, NOTIFS, PROFILE, SETTINGS ================= */
function renderMarketplace() {
  syncHeaderBalances();
  document.getElementById('marketList').innerHTML = MARKET_ITEMS.map((i) => `<div class="market-card"><div class="card-top-row"><span class="card-title">${escapeHtml(i.title)}</span><span class="price-pill">${i.price} PTS</span></div><p class="card-desc">${escapeHtml(i.desc)}</p><button class="btn-gold-sm" onclick="redeemItem('${i.id}')">Redeem</button></div>`).join('');
  const mine = history.filter((h) => h.user === activeUsername);
  document.getElementById('historyList').innerHTML = mine.length
    ? mine.map((h) => `<div class="history-card"><div><div class="card-title">${escapeHtml(h.title)}</div><div class="mono-tag">${escapeHtml(h.date)}</div></div><span class="price-pill">-${h.price} PTS</span></div>`).join('')
    : `<div class="market-card" style="color:var(--muted);font-size:12px;">No redemptions yet.</div>`;
}

function redeemItem(id) {
  const item = MARKET_ITEMS.find((i) => i.id === id);
  const pts = getUserPoints(activeUsername);
  if (!item || pts < item.price) return alert('Insufficient points.');
  accounts[activeUsername].points = pts - item.price;
  history.unshift({ user: activeUsername, title: item.title, price: item.price, date: new Date().toLocaleString('id-ID') });
  pushNotif('coins', `Redeemed "${item.title}" (-${item.price} PTS).`);
  saveAll();
  renderMarketplace();
}

function setListFilter(filter, el) {
  currentListFilter = filter;
  document.querySelectorAll('#tab-list .tag-pill').forEach((c) => c.classList.remove('active-chip'));
  el.classList.add('active-chip');
  renderMemberList();
}

function renderMemberList() {
  const query = (document.getElementById('listSearch')?.value || '').trim().toLowerCase();

  const entries = Object.entries(accounts).filter(([u, acc]) => {
    const matchCaste = currentListFilter === 'all' || acc.caste === currentListFilter;
    if (!matchCaste) return false;
    if (!query) return true;

    const casteLabel = (CASTE_LABELS[acc.caste] || '').toLowerCase();
    const hay = `${acc.name} ${u} ${acc.className || ''} ${casteLabel}`.toLowerCase();
    return hay.includes(query);
  });

  const countTag = document.getElementById('listCountTag');
  if (countTag) countTag.innerText = `${entries.length} MEMBERS`;

  const container = document.getElementById('memberList');
  if (!container) return;

  container.innerHTML = entries.length
    ? entries.map(([u, acc]) => `
      <div class="member-row">
        <div>
          <div class="card-title">${escapeHtml(acc.name)}</div>
          <div class="post-handle">@${escapeHtml(u)} • ${escapeHtml(acc.className || 'Meteor')}</div>
        </div>
        <span class="badge badge-${acc.caste}">${CASTE_LABELS[acc.caste] || 'Regulars'}</span>
      </div>`).join('')
    : `<div class="member-row" style="color:var(--muted);font-size:12px;">No matching member found.</div>`;
}

function renderNotifications() {
  document.getElementById('notificationsList').innerHTML = notifications
    .map((n) => `<div class="notif-card"><i data-lucide="${escapeHtml(n.icon || 'bell')}" class="notif-icon"></i><div><div class="notif-text">${escapeHtml(n.text)}</div><div class="mono-tag">${escapeHtml(n.time)}</div></div></div>`)
    .join('');
  refreshIcons();
}

function clearNotifications() {
  notifications = [];
  saveAll();
  renderNotifications();
}

function handleSubmitConfession(e) {
  e.preventDefault();
  const input = document.getElementById('confessionInput');
  const text = input.value.trim();
  if (!text) return;

  const acc = accounts[activeUsername] || { name: activeUsername, caste: 'regulars' };
  confessions.unshift({
    id: 'c_' + Date.now(),
    username: activeUsername,
    name: acc.name,
    caste: acc.caste,
    text,
    reply: '',
    status: 'unread',
    time: new Date().toLocaleString('id-ID', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
  });

  pushNotif('lock', 'Your private confession was sent to Admin.');
  saveAll();
  input.value = '';
  renderProfile();
}

function renderProfile() {
  const acc = accounts[activeUsername] || { name: activeUsername, caste: 'regulars', className: 'Meteor Student' };
  document.getElementById('profileName').innerText = acc.name;
  document.getElementById('profileHandle').innerText = '@' + activeUsername;
  document.getElementById('profileClass').innerText = acc.className || 'Meteor Student';
  const b = document.getElementById('profileBadge');
  b.className = `badge badge-${acc.caste}`;
  b.innerText = CASTE_LABELS[acc.caste] || 'Regulars';
  document.getElementById('statPoints').innerText = String(getUserPoints(activeUsername));
  document.getElementById('statMissions').innerText = String(missions.filter((m) => m.status === 'completed' && (m.assignedTo === activeUsername || m.assignedTo === 'all')).length);

  const myConfessions = confessions.filter((c) => c.username === activeUsername);
  const confEl = document.getElementById('myConfessionsList');
  if (confEl) {
    confEl.innerHTML = myConfessions.length
      ? myConfessions.map((c) => `
          <div class="mission-card">
            <div class="card-top-row">
              <span class="mono-tag">${escapeHtml(c.time)}</span>
              <span class="status-pill status-${c.status === 'replied' ? 'completed' : 'pending'}">${c.status}</span>
            </div>
            <p class="card-desc">${escapeHtml(c.text)}</p>
            ${c.reply ? `<div class="verify-box"><span class="verify-text">Admin reply: ${escapeHtml(c.reply)}</span></div>` : ''}
          </div>`).join('')
      : `<div class="mission-card" style="color:var(--muted);font-size:12px;">No private confessions sent yet.</div>`;
  }

  const minePosts = posts.filter((p) => p.username === activeUsername);
  document.getElementById('statPosts').innerText = String(minePosts.length);
  document.getElementById('profilePostsList').innerHTML = minePosts.map(renderPostCard).join('') || `<div class="post-card" style="color:var(--muted);font-size:12px;">No posts yet.</div>`;
  refreshIcons();
}

function renderSettings() {
  document.getElementById('settingUsername').value = activeUsername;
  document.getElementById('toggleNotif').checked = Boolean(prefs.notifications);
  document.getElementById('togglePrivacy').checked = Boolean(prefs.privateProfile);
}

function saveAccountSettings(e) {
  e.preventDefault();
  const newUser = document.getElementById('settingUsername').value.trim().toLowerCase();
  const newPass = document.getElementById('settingPassword').value.trim();
  const acc = accounts[activeUsername];
  if (newPass) acc.password = newPass;
  if (newUser && newUser !== activeUsername && !accounts[newUser]) {
    accounts[newUser] = acc;
    delete accounts[activeUsername];
    localStorage.setItem('vault_user', newUser);
  }
  saveAll();
  alert('Saved. Re-login to refresh session.');
}

function savePreferences() {
  prefs.notifications = document.getElementById('toggleNotif').checked;
  prefs.privateProfile = document.getElementById('togglePrivacy').checked;
  saveAll();
}

function resetDemoData() {
  if (confirm('Reset all local VAULT demo data?')) {
    localStorage.clear();
    window.location.href = 'login.html';
  }
}

/* ================= ADMIN PANEL ================= */
function adminBroadcastPost(e) {
  e.preventDefault();
  const text = document.getElementById('adminBroadcastText').value.trim();
  if (!text) return;

  const tags = document
    .getElementById('adminBroadcastTags')
    .value.split(/[\s,]+/)
    .map((t) => t.trim())
    .filter(Boolean)
    .map((t) => (t.startsWith('#') ? t : '#' + t));

  posts.unshift({
    id: 'b_' + Date.now(),
    name: 'VAULT Operator',
    username: 'vault_admin',
    caste: 'royals',
    isBroadcast: true,
    time: 'Just now',
    text,
    tags: tags.length ? tags : ['#broadcast'],
    likes: 0,
    liked: false,
    reposts: 0,
    commentsOpen: false,
    comments: []
  });

  pushNotif('megaphone', 'Admin published a broadcast to all users.');
  saveAll();
  e.target.reset();
  renderAdmin();
}

function adminReplyConfession(id) {
  const c = confessions.find((x) => x.id === id);
  if (!c) return;
  const reply = prompt(`Reply to @${c.username}:`, c.reply || '');
  if (reply === null) return;
  c.reply = reply.trim();
  c.status = c.reply ? 'replied' : 'unread';
  saveAll();
  renderAdmin();
}

function adminDeleteConfession(id) {
  confessions = confessions.filter((c) => c.id !== id);
  saveAll();
  renderAdmin();
}

function renderAdmin() {
  const select = document.getElementById('adminTargetUser');
  select.innerHTML = Object.entries(accounts)
    .map(([u, acc]) => `<option value="${escapeHtml(u)}">@${escapeHtml(u)} (${escapeHtml(acc.name)})</option>`)
    .join('');

  const confAdminEl = document.getElementById('adminConfessionsList');
  if (confAdminEl) {
    confAdminEl.innerHTML = confessions.length
      ? confessions.map((c) => `
          <div class="mission-card">
            <div class="card-top-row">
              <span class="card-title">${escapeHtml(c.name)} <span class="post-handle">@${escapeHtml(c.username)}</span></span>
              <span class="mono-tag">${escapeHtml(c.time)}</span>
            </div>
            <p class="card-desc">${escapeHtml(c.text)}</p>
            ${c.reply ? `<div class="verify-box"><span class="verify-text">Reply: ${escapeHtml(c.reply)}</span></div>` : ''}
            <div style="display:flex; gap:8px; margin-top:8px;">
              <button class="btn-gold-sm" onclick="adminReplyConfession('${c.id}')">Reply</button>
              <button class="btn-danger-outline" onclick="adminDeleteConfession('${c.id}')">Delete</button>
            </div>
          </div>`).join('')
      : `<div class="mission-card" style="color:var(--muted);font-size:12px;">No private confessions yet.</div>`;
  }

  const pending = missions.filter((m) => m.status === 'pending');
  document.getElementById('adminPendingList').innerHTML = pending.length
    ? pending.map((m) => `
      <div class="mission-card">
        <div class="card-top-row"><span class="card-title">${escapeHtml(m.title)}</span><span class="mono-tag">@${escapeHtml(m.assignedTo)}</span></div>
        <p class="card-desc">Proof: ${escapeHtml(m.proofType || 'photo')} • Reward: +${m.reward} PTS</p>
        <div style="display:flex; gap:8px;">
          <button class="btn-gold-sm" onclick="adminReviewMission('${m.id}', true)">Accept</button>
          <button class="btn-danger-outline" onclick="adminReviewMission('${m.id}', false)">Reject</button>
        </div>
      </div>`).join('')
    : `<div class="mission-card" style="color:var(--muted);font-size:12px;">No pending proofs.</div>`;

  document.getElementById('adminUsersList').innerHTML = Object.entries(accounts)
    .map(([u, acc]) => `
      <div class="member-row">
        <div><div class="card-title">${escapeHtml(acc.name)}</div><div class="post-handle">@${escapeHtml(u)}</div></div>
        <span class="price-pill">${getUserPoints(u)} PTS</span>
      </div>`).join('');

  document.getElementById('adminPostsList').innerHTML = posts
    .map((p) => `
      <article class="post-card">
        <div class="post-top">
          <span class="post-handle">@${escapeHtml(p.username)} ${p.isBroadcast ? '• BROADCAST' : ''}</span>
          <button class="btn-danger-outline" onclick="adminDeletePost('${p.id}')">Delete</button>
        </div>
        <div class="post-text">${escapeHtml(p.text)}</div>
      </article>`).join('');
}

function adminReviewMission(id, accept) {
  const m = missions.find((x) => x.id === id);
  if (!m) return;
  m.verifyUntil = null;
  if (accept) {
    m.status = 'completed';
    m.accepted = true;
    m.deadline = 'Accepted by Admin';
    if (accounts[m.assignedTo]) accounts[m.assignedTo].points = getUserPoints(m.assignedTo) + m.reward;
    pushNotif('circle-check', `Admin accepted "${m.title}" for @${m.assignedTo}.`);
  } else {
    m.status = 'failed';
    m.deadline = 'Rejected by Admin';
    pushNotif('circle-x', `Admin rejected "${m.title}" for @${m.assignedTo}.`);
  }
  saveAll();
  renderAdmin();
}

function adminCreateMission(e) {
  e.preventDefault();
  const target = document.getElementById('adminTargetUser').value;
  missions.unshift({
    id: 'm_' + Date.now(),
    assignedTo: target,
    title: document.getElementById('adminMissionTitle').value.trim(),
    desc: document.getElementById('adminMissionDesc').value.trim(),
    deadline: document.getElementById('adminMissionDeadline').value.trim(),
    reward: Number(document.getElementById('adminMissionReward').value) || 100,
    status: 'active',
    verifyUntil: null,
    proofType: null,
    accepted: false
  });
  pushNotif('target', `New mission assigned to @${target}.`);
  saveAll();
  e.target.reset();
  renderAdmin();
}

function adminDeletePost(id) {
  posts = posts.filter((p) => p.id !== id);
  saveAll();
  renderAdmin();
}

function logoutVault() {
  localStorage.removeItem('vault_logged_in');
  localStorage.removeItem('vault_role');
  localStorage.removeItem('vault_user');
  window.location.href = 'login.html';
}

// Init Role Mode
checkPendingVerifications();
if (activeRole === 'admin') {
  document.getElementById('rolePill').innerText = 'ADMIN';
  document.getElementById('userHeaderActions').classList.add('hidden');
  document.getElementById('adminHeaderActions').classList.remove('hidden');
  document.getElementById('userBottomNav').classList.add('hidden');
  switchTab('admin');
} else {
  document.getElementById('rolePill').innerText = 'USER';
  switchTab('home');
}