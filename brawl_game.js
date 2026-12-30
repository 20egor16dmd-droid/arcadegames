const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
function resize() { cv.width = window.innerWidth; cv.height = window.innerHeight; }
window.addEventListener('resize', resize); resize();

const BRAWLERS = [
  { id: 'sheriff',  name: 'Шериф',   ico: '🤠', rarity: 'Начальный',   color: '#38bdf8', skinName: 'Звёздный Шериф',   skinColor: '#facc15', skinPrice: 30,  hp: 4600, speed: 235, dmg: 380, pellets: 5, spread: 0.42, range: 360, reload: 1.15, projSpd: 660 },
  { id: 'bear',     name: 'Нита',    ico: '🐻', rarity: 'Редкий',      color: '#f97316', skinName: 'Панда Нита',       skinColor: '#f8fafc', skinPrice: 35,  hp: 5200, speed: 230, dmg: 850, pellets: 1, spread: 0,    range: 340, reload: 0.95, projSpd: 620 },
  { id: 'colt',     name: 'Кольт',   ico: '🔫', rarity: 'Редкий',      color: '#ef4444', skinName: 'Корсар Кольт',     skinColor: '#7c3aed', skinPrice: 40,  hp: 3800, speed: 245, dmg: 320, pellets: 6, spread: 0.06, range: 520, reload: 1.25, projSpd: 760 },
  { id: 'bull',     name: 'Булл',    ico: '🐂', rarity: 'Редкий',      color: '#a16207', skinName: 'Викинг Булл',      skinColor: '#0284c7', skinPrice: 40,  hp: 6800, speed: 240, dmg: 440, pellets: 5, spread: 0.48, range: 270, reload: 1.25, projSpd: 650 },
  { id: 'primo',    name: 'Эль Примо',ico:'💪', rarity: 'Редкий',      color: '#eab308', skinName: 'Эль Рудо',         skinColor: '#9333ea', skinPrice: 45,  hp: 7200, speed: 250, dmg: 410, pellets: 4, spread: 0.25, range: 185, reload: 0.85, projSpd: 600 },
  { id: 'dynamike', name: 'Динамайк',ico: '🧨', rarity: 'Сверхредкий', color: '#dc2626', skinName: 'Робо-Майк',        skinColor: '#10b981', skinPrice: 50,  hp: 3700, speed: 230, dmg: 920, pellets: 2, spread: 0.16, range: 470, reload: 1.3,  projSpd: 560 },
  { id: 'piper',    name: 'Пайпер',  ico: '☂️', rarity: 'Эпический',   color: '#ec4899', skinName: 'Розовая Пайпер',   skinColor: '#f43f5e', skinPrice: 60,  hp: 3400, speed: 230, dmg: 1350,pellets: 1, spread: 0,    range: 620, reload: 1.5,  projSpd: 880 },
  { id: 'frank',    name: 'Фрэнк',   ico: '🔨', rarity: 'Эпический',   color: '#6366f1', skinName: 'Диджей Фрэнк',     skinColor: '#06b6d4', skinPrice: 65,  hp: 8200, speed: 220, dmg: 1100,pellets: 3, spread: 0.35, range: 310, reload: 1.15, projSpd: 620 },
  { id: 'mortis',   name: 'Мортис',  ico: '🦇', rarity: 'Мифический',  color: '#a855f7', skinName: 'Ночной Мортис',    skinColor: '#1e1b4b', skinPrice: 80,  hp: 4800, speed: 270, dmg: 980, pellets: 1, spread: 0,    range: 230, reload: 1.4,  projSpd: 720 },
  { id: 'tara',     name: 'Тара',    ico: '🃏', rarity: 'Мифический',  color: '#d946ef', skinName: 'Уличная Тара',     skinColor: '#0ea5e9', skinPrice: 80,  hp: 4200, speed: 240, dmg: 450, pellets: 3, spread: 0.24, range: 440, reload: 1.25, projSpd: 720 },
  { id: 'spike',    name: 'Спайк',   ico: '🌵', rarity: 'Легендарный', color: '#22c55e', skinName: 'Тёмный Лорд Спайк',skinColor: '#7e22ce', skinPrice: 110, hp: 3600, speed: 235, dmg: 760, pellets: 1, spread: 0,    range: 460, reload: 1.25, projSpd: 640 },
  { id: 'crow',     name: 'Ворон',   ico: '🦅', rarity: 'Легендарный', color: '#64748b', skinName: 'Ворон-Феникс',     skinColor: '#f59e0b', skinPrice: 120, hp: 3400, speed: 275, dmg: 360, pellets: 3, spread: 0.26, range: 490, reload: 1.0,  projSpd: 760 },
  { id: 'leon',     name: 'Леон',    ico: '🦎', rarity: 'Легендарный', color: '#10b981', skinName: 'Акула Леон',       skinColor: '#0284c7', skinPrice: 120, hp: 4100, speed: 270, dmg: 460, pellets: 4, spread: 0.14, range: 470, reload: 1.15, projSpd: 740 },
  { id: 'amber',    name: 'Амбер',   ico: '🔥', rarity: 'Легендарный', color: '#f43f5e', skinName: 'Ледяная Королева', skinColor: '#38bdf8', skinPrice: 130, hp: 4200, speed: 245, dmg: 310, pellets: 1, spread: 0.12, range: 430, reload: 0.32, projSpd: 700 }
];

const MODES = [
  { id: 'showdown',  title: '💀 СТОЛКНОВЕНИЕ',    desc: 'Остров с озёрами и батутами • 8 бойцов + Онлайн' },
  { id: 'gemgrab',   title: '💎 ЗАХВАТ КРИСТАЛЛОВ',desc: '3 на 3 • Собери 10 кристаллов и удержи 10с' },
  { id: 'brawlball', title: '⚽ БРОУЛБОЛ',         desc: '3 на 3 • Забей 2 гола в ворота соперника' },
  { id: 'knockout',  title: '🥊 НОКАУТ',           desc: '3 на 3 • Выбей всю вражескую команду' },
  { id: 'bossfight', title: '👹 БОЙ С БОССОМ',     desc: '3 против Мега-Босса 45 000 HP' },
  { id: 'heist',     title: '🏰 ОСАДА СЕЙФА',      desc: '3 на 3 • Разнеси вражеский сейф (28 000 HP) первым!' },
  { id: 'hotzone',   title: '👑 ГОРЯЧАЯ ЗОНА',     desc: '3 на 3 • Удерживай золотую зону в центре до 100%' },
  { id: 'bounty',    title: '⭐ НАГРАДА',          desc: '3 на 3 • Набери 12 звёзд за нокауты соперников' },
  { id: 'roborumble',title: '🤖 РОБОРУБКА',        desc: '3 игрока • Защити Золотой Сейф от волн роботов' }
];

const SAVE_KEY = 'gc_brawl_save_v7';
const SB_URL = 'https://' + 'jmqoerglbesshsqhuqsg.supabase.co/rest/v1/saves';
const SB_KEY = 'sb_publishable_QXY586Sa1wFYRAOvUCIU8A_m7ZnmkL9';

let unlocked = ['sheriff'], selectedId = 'sheriff', cups = 0, bLevels = { sheriff: 1 }, bCups = { sheriff: 0 };
let rubies = 50, winStreak = 0, curModeIdx = 0, claimedRoad = [], ownedSkins = [], activeSkins = {};
let dailyDeals = [], lastDealDay = '';
let quests = [
  { id: 'q_wins', title: 'Победить 3 раза', cur: 0, max: 3, reward: 120, done: false },
  { id: 'q_kills', title: 'Сделать 6 нокаутов', cur: 0, max: 6, reward: 150, done: false }
];

try {
  const s = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}');
  if (Array.isArray(s.unlocked) && s.unlocked.length) unlocked = s.unlocked;
  if (s.selectedId) selectedId = s.selectedId;
  if (typeof s.cups === 'number') cups = s.cups;
  if (s.bLevels) bLevels = s.bLevels;
  if (typeof s.rubies === 'number') rubies = s.rubies;
  if (typeof s.winStreak === 'number') winStreak = s.winStreak;
  if (Array.isArray(s.claimedRoad)) claimedRoad = s.claimedRoad;
  if (Array.isArray(s.ownedSkins)) ownedSkins = s.ownedSkins;
  if (s.activeSkins) activeSkins = s.activeSkins;
  if (Array.isArray(s.quests) && s.quests.length) quests = s.quests;
  if (Array.isArray(s.dailyDeals)) dailyDeals = s.dailyDeals;
  if (s.lastDealDay) lastDealDay = s.lastDealDay;
} catch (e) {}

function ensureDailyDeals() {
  const today = new Date().toISOString().slice(0, 10);
  if (lastDealDay === today && dailyDeals.length === 3) return;
  lastDealDay = today;
  const pick1 = BRAWLERS[Math.floor(Math.random() * BRAWLERS.length)];
  const pick2 = BRAWLERS[(Math.floor(Math.random() * BRAWLERS.length) + 4) % BRAWLERS.length];
  dailyDeals = [
    { id: 'd_skin1', type: 'skin', bId: pick1.id, title: '3D Скин: ' + pick1.skinName, ico: pick1.ico, currency: 'rubies', price: Math.max(15, Math.round(pick1.skinPrice * 0.7)), bought: false },
    { id: 'd_skin2', type: 'skin', bId: pick2.id, title: '3D Скин: ' + pick2.skinName, ico: pick2.ico, currency: 'rubies', price: Math.max(15, Math.round(pick2.skinPrice * 0.75)), bought: false },
    { id: 'd_star',  type: 'star', bId: '',       title: 'Мега Приз Старр',            ico: '⭐',      currency: 'coins',  price: 120, bought: false }
  ];
}
ensureDailyDeals();

function getBrawlerStats(cfg) {
  const lvl = bLevels[cfg.id] || 1, mult = 1 + (lvl - 1) * 0.08, isAlt = activeSkins[cfg.id] === 'alt';
  return Object.assign({}, cfg, { lvl, isAlt, color: isAlt ? cfg.skinColor : cfg.color, hp: Math.round(cfg.hp * mult), maxHp: Math.round(cfg.hp * mult), dmg: Math.round(cfg.dmg * mult) });
}

function getLeague(c) {
  if (c >= 1200) return '👑 Мастер'; if (c >= 800) return '💎 Алмаз'; if (c >= 450) return '🥇 Золото'; if (c >= 200) return '🥈 Серебро'; return '🥉 Бронза';
}

function updTopUI() {
  document.getElementById('ui-coins').textContent = '🪙 ' + (localStorage.getItem('gc_coins') || 0);
  document.getElementById('ui-rubies').textContent = '💎 ' + rubies;
  document.getElementById('ui-cups').textContent = getLeague(cups) + ' • 🏆 ' + cups;
  document.getElementById('unlocked-cnt').textContent = unlocked.length;
  const stEl = document.getElementById('ui-streak');
  stEl.style.display = winStreak >= 2 ? 'inline-block' : 'none';
  stEl.textContent = '🔥 x' + winStreak;
}
updTopUI();

function cycleMode() {
  curModeIdx = (curModeIdx + 1) % MODES.length;
  document.getElementById('mode-title').textContent = MODES[curModeIdx].title;
  document.getElementById('mode-desc').textContent = MODES[curModeIdx].desc;
}

function saveProgress() {
  const coins = Number(localStorage.getItem('gc_coins') || 0);
  const payload = { unlocked, selectedId, cups, bLevels, bCups, rubies, winStreak, claimedRoad, ownedSkins, activeSkins, dailyDeals, lastDealDay, quests, coins };
  localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
  try { const r = JSON.parse(localStorage.getItem('gc_records') || '{}'); if (cups > (Number(r.brawl) || 0)) { r.brawl = cups; localStorage.setItem('gc_records', JSON.stringify(r)); } } catch (e) {}
  syncSupabase(true);
}
let sbKeyCol = 'player_id', sbJsonCol = 'save_data', sbDetected = false;
async function upsertBrawlRow(rawKey, obj) {
  const headers = { 'apikey': SB_KEY, 'Authorization': 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', 'Prefer': 'return=representation' };
  const bodyObj = sbJsonCol ? { [sbKeyCol]: rawKey, [sbJsonCol]: JSON.stringify(obj) } : Object.assign({ [sbKeyCol]: rawKey }, obj);
  const pRes = await fetch(SB_URL + '?' + sbKeyCol + '=eq.' + encodeURIComponent(rawKey), { method: 'PATCH', headers, body: JSON.stringify(bodyObj) });
  if (pRes.ok) { const u = await pRes.json(); if (Array.isArray(u) && u.length > 0) return true; }
  const cRes = await fetch(SB_URL, { method: 'POST', headers: Object.assign({}, headers, { 'Prefer': 'return=minimal' }), body: JSON.stringify(bodyObj) });
  return cRes.ok;
}

async function syncSupabase(forcePush) {
  const st = document.getElementById('cloud-status');
  const nick = localStorage.getItem('gc_active_user_v1') || 'Гость';
  const pid = 'BRAWL_' + nick, headers = { 'apikey': SB_KEY, 'Authorization': 'Bearer ' + SB_KEY };
  try {
    if (!sbDetected) {
      const probe = await fetch(SB_URL + '?limit=1', { headers });
      if (probe.ok) {
        const sample = await probe.json();
        if (Array.isArray(sample) && sample.length > 0) {
          const cols = Object.keys(sample.at(0));
          if (cols.includes('player_id')) sbKeyCol = 'player_id'; else if (cols.includes('id')) sbKeyCol = 'id';
          if (cols.includes('save_data')) sbJsonCol = 'save_data'; else sbJsonCol = null;
        }
        sbDetected = true;
      }
    }
    if (!forcePush) {
      const res = await fetch(SB_URL + '?' + sbKeyCol + '=eq.' + encodeURIComponent(pid), { headers });
      if (res.ok) {
        const rows = await res.json(), first = Array.isArray(rows) ? rows.at(0) : null;
        const raw = first ? (first.save_data ? JSON.parse(first.save_data) : (sbJsonCol && first[sbJsonCol] ? first[sbJsonCol] : first)) : null;
        if (raw && Array.isArray(raw.unlocked)) {
          unlocked = raw.unlocked; selectedId = raw.selectedId || selectedId; cups = Math.max(cups, Number(raw.cups) || 0);
          rubies = Math.max(rubies, Number(raw.rubies) || 0);
          if (Array.isArray(raw.ownedSkins)) ownedSkins = raw.ownedSkins;
          if (raw.activeSkins) activeSkins = raw.activeSkins;
          updTopUI();
        }
      }
    }
    const coins = Number(localStorage.getItem('gc_coins') || 0);
    await upsertBrawlRow(pid, { nick, unlocked, selectedId, cups, bLevels, bCups, rubies, winStreak, claimedRoad, ownedSkins, activeSkins, quests, coins });
    st.textContent = '☁️ В облаке'; st.style.color = '#4ade80';
  } catch (e) { st.textContent = '☁️ Локально'; st.style.color = '#f87171'; }
}
syncSupabase(false);

function openStar(freeRoadTier) {
  let taps = 0, rarity = 'РЕДКИЙ', rCol = '#38bdf8';
  const rarities = new Array({ n: 'СВЕРХРЕДКИЙ', c: '#3b82f6' }, { n: 'ЭПИЧЕСКИЙ', c: '#a855f7' }, { n: 'МИФИЧЕСКИЙ', c: '#ef4444' }, { n: 'ЛЕГЕНДАРНЫЙ', c: '#facc15' });
  const box = document.getElementById('modal-body');
  const renderStar = () => {
    box.innerHTML = '';
    const w = document.createElement('div'); w.style.textAlign = 'center';
    const h = document.createElement('h2'); h.style.color = rCol; h.textContent = '⭐ ПРИЗ СТАРР (' + rarity + ')';
    const st = document.createElement('div'); st.textContent = '⭐'; st.style.cssText = 'font-size:96px;margin:18px 0;cursor:pointer;filter:drop-shadow(0 0 24px ' + rCol + ')';
    const p = document.createElement('p'); p.style.cssText = 'font-size:13px;color:#cbd5e1'; p.textContent = 'Жми на звезду (' + taps + '/4)!';
    w.appendChild(h); w.appendChild(st); w.appendChild(p); box.appendChild(w);
    document.getElementById('main-modal').style.display = 'flex';
    st.onclick = () => {
      taps += 1;
      if (taps < 4) { const up = rarities.at(Math.min(rarities.length - 1, taps - 1)); if (Math.random() < 0.65) { rarity = up.n; rCol = up.c; } renderStar(); return; }
      if (freeRoadTier > 0 && !claimedRoad.includes(freeRoadTier)) claimedRoad.push(freeRoadTier);
      const locked = BRAWLERS.filter(b => !unlocked.includes(b.id));
      let prizeTxt = '';
      if (locked.length && (rarity === 'МИФИЧЕСКИЙ' || rarity === 'ЛЕГЕНДАРНЫЙ' || Math.random() < 0.35)) {
        const nb = locked.at(Math.floor(Math.random() * locked.length));
        unlocked.push(nb.id); bLevels[nb.id] = 1; selectedId = nb.id;
        prizeTxt = '🎉 НОВЫЙ БОЕЦ: ' + nb.name + '!';
      } else if (rarity === 'ЭПИЧЕСКИЙ' || Math.random() < 0.35) {
        const g = 25 + Math.floor(Math.random() * 25); rubies += g; prizeTxt = '💎 +' + g + ' Рубинов!';
      } else {
        const c = 80 + Math.floor(Math.random() * 120); localStorage.setItem('gc_coins', String(Number(localStorage.getItem('gc_coins') || 0) + c)); prizeTxt = '🪙 +' + c + ' Монет!';
      }
      saveProgress(); updTopUI();
      box.innerHTML = '';
      const w2 = document.createElement('div'); w2.style.textAlign = 'center';
      const h2 = document.createElement('h2'); h2.style.color = '#fde047'; h2.textContent = prizeTxt;
      const b2 = document.createElement('button'); b2.className = 'play-btn'; b2.style.marginTop = '16px'; b2.textContent = 'ЗАБРАТЬ';
      b2.onclick = () => { document.getElementById('main-modal').style.display = 'none'; };
      w2.appendChild(h2); w2.appendChild(b2); box.appendChild(w2);
    };
  };
  renderStar();
}

let brawlDevUnlocked = false, lastBrawlGiftId = 0, lastPartyInviteId = 0, joinedMatchId = 0;
const remotePlayers = {};

function applyBrawlGift(gift) {
  if (!gift) return;
  if (gift.kind === 'rubies') rubies += Number(gift.cnt || 100);
  else if (gift.kind === 'coins') localStorage.setItem('gc_coins', String(Number(localStorage.getItem('gc_coins') || 0) + Number(gift.cnt || 100)));
  else if (gift.kind === 'star') { saveProgress(); updTopUI(); openStar(-1); return; }
  else if (gift.kind === 'brawler' && gift.bId) {
    if (!unlocked.includes(gift.bId)) unlocked.push(gift.bId);
    bLevels[gift.bId] = bLevels[gift.bId] || 1; selectedId = gift.bId;
  } else if (gift.kind === 'skin' && gift.bId) {
    if (!unlocked.includes(gift.bId)) { unlocked.push(gift.bId); bLevels[gift.bId] = 1; }
    if (!ownedSkins.includes(gift.bId)) ownedSkins.push(gift.bId);
    activeSkins[gift.bId] = 'alt'; selectedId = gift.bId;
  }
  saveProgress(); updTopUI();
}

function addOpt(sel, val, txt) { const o = document.createElement('option'); o.value = val; o.textContent = txt; sel.appendChild(o); }

function openBrawlDev() {
  if (!brawlDevUnlocked) {
    const pass = prompt('Введите пароль разработчика:');
    if (pass !== '44211') { if (pass !== null) alert('❌ Неверный пароль!'); return; }
    brawlDevUnlocked = true;
  }
  const myNick = localStorage.getItem('gc_active_user_v1') || 'Игрок';
  document.getElementById('bdev-nick').value = myNick;
  const selOn = document.getElementById('bdev-online'); selOn.innerHTML = '';
  addOpt(selOn, myNick, myNick + ' (Вы)');
  Object.keys(remotePlayers).forEach(n => addOpt(selOn, n, n));
  const selType = document.getElementById('bdev-type'); selType.innerHTML = '';
  addOpt(selType, 'rubies', '💎 Рубины'); addOpt(selType, 'coins', '🪙 Монеты'); addOpt(selType, 'star', '⭐ Приз Старр (открыть звезду)');
  BRAWLERS.forEach(b => { addOpt(selType, 'b_' + b.id, '🦸 Боец: ' + b.name); addOpt(selType, 's_' + b.id, '🎨 Скин: ' + b.skinName + ' (' + b.name + ')'); });
  document.getElementById('brawl-dev-modal').style.display = 'flex';
}

async function sendBrawlDevGift() {
  const myNick = localStorage.getItem('gc_active_user_v1') || 'Игрок';
  const target = (document.getElementById('bdev-nick').value || '').trim();
  const val = document.getElementById('bdev-type').value;
  const cnt = Math.max(1, Math.min(99999, Math.floor(Number(document.getElementById('bdev-cnt').value) || 1)));
  if (!target || !val) return;
  let gift = { id: Date.now(), from: myNick, kind: val, cnt };
  if (val.startsWith('b_')) gift = { id: Date.now(), from: myNick, kind: 'brawler', bId: val.slice(2), cnt: 1 };
  else if (val.startsWith('s_')) gift = { id: Date.now(), from: myNick, kind: 'skin', bId: val.slice(2), cnt: 1 };
  document.getElementById('brawl-dev-modal').style.display = 'none';
  if (target.toLowerCase() === myNick.toLowerCase()) { applyBrawlGift(gift); return; }
  try { await upsertBrawlRow('brawl_gift_' + target, gift); alert('🎁 Награда отправлена игроку ' + target); } catch (e) { alert('❌ Ошибка сети'); }
}
function makeModalHeader(titleTxt, titleCol) {
  const box = document.getElementById('modal-body'); box.innerHTML = '';
  const top = document.createElement('div'); top.style.cssText = 'display:flex;justify-content:space-between;align-items:center';
  const h = document.createElement('h2'); h.style.color = titleCol; h.textContent = titleTxt;
  const x = document.createElement('button'); x.className = 'btn'; x.textContent = '✕'; x.onclick = () => { document.getElementById('main-modal').style.display = 'none'; };
  top.appendChild(h); top.appendChild(x); box.appendChild(top);
  const grid = document.createElement('div'); grid.className = 'b-grid'; box.appendChild(grid);
  document.getElementById('main-modal').style.display = 'flex';
  return grid;
}

function openShopModal() {
  ensureDailyDeals();
  const grid = makeModalHeader('🛒 Акции дня', '#f472b6');
  dailyDeals.forEach((d, idx) => {
    const card = document.createElement('div'); card.className = 'b-card';
    const ic = document.createElement('div'); ic.style.fontSize = '38px'; ic.textContent = d.ico;
    const nm = document.createElement('b'); nm.textContent = d.title;
    const btn = document.createElement('button'); btn.className = 'btn';
    btn.disabled = !!d.bought;
    btn.textContent = d.bought ? '✅ Куплено' : ((d.currency === 'rubies' ? '💎 ' : '🪙 ') + d.price);
    btn.onclick = () => buyDeal(idx);
    card.appendChild(ic); card.appendChild(nm); card.appendChild(btn); grid.appendChild(card);
  });
}

function buyDeal(idx) {
  const d = dailyDeals.at(idx); if (!d || d.bought) return;
  if (d.currency === 'rubies') { if (rubies < d.price) { alert('Не хватает 💎!'); return; } rubies -= d.price; }
  else { const c = Number(localStorage.getItem('gc_coins') || 0); if (c < d.price) { alert('Не хватает 🪙!'); return; } localStorage.setItem('gc_coins', String(c - d.price)); }
  d.bought = true;
  if (d.type === 'skin' && d.bId) { if (!unlocked.includes(d.bId)) unlocked.push(d.bId); if (!ownedSkins.includes(d.bId)) ownedSkins.push(d.bId); activeSkins[d.bId] = 'alt'; selectedId = d.bId; }
  saveProgress(); updTopUI();
  if (d.type === 'star') openStar(-1); else openShopModal();
}

function openBrawlersModal() {
  const grid = makeModalHeader('🦸 Бойцы и 3D-Скины', '#fde047');
  BRAWLERS.forEach(b => {
    const has = unlocked.includes(b.id), st = getBrawlerStats(b), upCost = st.lvl * 60;
    const card = document.createElement('div'); card.className = 'b-card' + (selectedId === b.id ? ' sel' : '');
    card.onclick = () => { if (has) { selectedId = b.id; saveProgress(); openBrawlersModal(); } };
    const ic = document.createElement('div'); ic.style.fontSize = '34px'; ic.textContent = b.ico;
    const nm = document.createElement('b'); nm.textContent = b.name;
    const info = document.createElement('div'); info.style.cssText = 'font-size:11px;color:#94a3b8';
    info.textContent = has ? ('Ур. ' + st.lvl + ' • ❤️' + st.hp) : b.rarity;
    card.appendChild(ic); card.appendChild(nm); card.appendChild(info);
    if (has) {
      const upB = document.createElement('button'); upB.className = 'btn'; upB.textContent = '⬆️ Ур.' + (st.lvl + 1) + ' (' + upCost + '🪙)';
      upB.onclick = e => { e.stopPropagation(); lvlUp(b.id); }; card.appendChild(upB);
      const skB = document.createElement('button'); skB.className = 'btn';
      if (ownedSkins.includes(b.id)) {
        skB.textContent = '🎨 ' + (st.isAlt ? b.skinName : 'Обычный');
        skB.onclick = e => { e.stopPropagation(); activeSkins[b.id] = (activeSkins[b.id] === 'alt' ? 'def' : 'alt'); saveProgress(); openBrawlersModal(); };
      } else {
        skB.textContent = '💎 ' + b.skinPrice + ' Скин';
        skB.onclick = e => { e.stopPropagation(); buySkin(b.id); };
      }
      card.appendChild(skB);
    }
    grid.appendChild(card);
  });
}

function lvlUp(id) {
  const cost = (bLevels[id] || 1) * 60, c = Number(localStorage.getItem('gc_coins') || 0);
  if (c < cost) { alert('Нужно ' + cost + ' 🪙'); return; }
  localStorage.setItem('gc_coins', String(c - cost)); bLevels[id] = (bLevels[id] || 1) + 1;
  saveProgress(); updTopUI(); openBrawlersModal();
}

function buySkin(id) {
  const b = BRAWLERS.find(x => x.id === id); if (!b || rubies < b.skinPrice) { alert('Не хватает 💎'); return; }
  rubies -= b.skinPrice; ownedSkins.push(id); activeSkins[id] = 'alt';
  saveProgress(); updTopUI(); openBrawlersModal();
}

function openRoadModal() {
  const grid = makeModalHeader('🏆 Путь славы', '#c084fc');
  new Array(50, 150, 300, 500, 800, 1200).forEach(t => {
    const done = claimedRoad.includes(t), can = cups >= t && !done;
    const card = document.createElement('div'); card.className = 'b-card';
    const ic = document.createElement('div'); ic.style.fontSize = '32px'; ic.textContent = '⭐';
    const nm = document.createElement('b'); nm.textContent = t + ' 🏆';
    const btn = document.createElement('button'); btn.className = 'btn'; btn.disabled = !can;
    btn.textContent = done ? '✅ Получено' : (can ? 'Открыть!' : 'Закрыто');
    btn.onclick = () => openStar(t);
    card.appendChild(ic); card.appendChild(nm); card.appendChild(btn); grid.appendChild(card);
  });
}

function openQuestsModal() {
  const grid = makeModalHeader('📋 Квесты', '#4ade80');
  quests.forEach((q, idx) => {
    const can = q.cur >= q.max && !q.done;
    const card = document.createElement('div'); card.className = 'b-card';
    const nm = document.createElement('b'); nm.textContent = q.title;
    const pr = document.createElement('div'); pr.textContent = q.cur + '/' + q.max;
    const btn = document.createElement('button'); btn.className = 'btn'; btn.disabled = !can;
    btn.textContent = q.done ? '✅ Забрано' : ('+' + q.reward + ' 🪙');
    btn.onclick = () => claimQuest(idx);
    card.appendChild(nm); card.appendChild(pr); card.appendChild(btn); grid.appendChild(card);
  });
}

function claimQuest(idx) {
  const q = quests.at(idx); if (!q || q.done || q.cur < q.max) return;
  q.done = true; localStorage.setItem('gc_coins', String(Number(localStorage.getItem('gc_coins') || 0) + q.reward));
  saveProgress(); updTopUI(); openQuestsModal();
}
const FRIENDS_KEY = 'gc_brawl_friends_v1';
let brawlFriends = new Array();
try { const sf = JSON.parse(localStorage.getItem(FRIENDS_KEY)); if (Array.isArray(sf)) brawlFriends = sf; } catch (e) {}
let partyState = { leader: null, members: new Array(), readyMap: {}, modeIdx: 0, matchId: 0 };

function updatePartyLobbyUI() {
  const myNick = localStorage.getItem('gc_active_user_v1') || 'Игрок';
  const bar = document.getElementById('party-lobby-bar');
  const btn = document.getElementById('main-play-btn');
  if (!bar || !btn) return;
  if (!partyState.leader || partyState.members.length <= 1) {
    bar.style.display = 'none';
    btn.textContent = 'ИГРАТЬ';
    btn.style.background = 'linear-gradient(180deg, #fde047, #ea580c)';
    return;
  }
  bar.style.display = 'block';
  const rMap = partyState.readyMap || {};
  bar.textContent = '🔥 PARTY: ' + partyState.members.map(m => {
    const isOk = m === partyState.leader || !!rMap[m];
    return (isOk ? '✅ ' : '⏳ ') + m;
  }).join('  •  ');

  if (partyState.leader === myNick) {
    const allReady = partyState.members.every(m => m === myNick || !!rMap[m]);
    btn.textContent = allReady ? 'ИГРАТЬ (ВСЕ ГОТОВЫ)' : 'ЖДЁМ ГОТОВНОСТИ...';
    btn.style.background = allReady ? 'linear-gradient(180deg, #4ade80, #16a34a)' : 'linear-gradient(180deg, #64748b, #334155)';
  } else {
    const amReady = !!rMap[myNick];
    btn.textContent = amReady ? '✅ ГОТОВ (нажми чтобы отменить)' : 'НАЖМИ «ГОТОВ»';
    btn.style.background = amReady ? 'linear-gradient(180deg, #4ade80, #16a34a)' : 'linear-gradient(180deg, #38bdf8, #0284c7)';
  }
}

async function onPlayOrReadyClick() {
  const myNick = localStorage.getItem('gc_active_user_v1') || 'Игрок';
  if (!partyState.leader || partyState.members.length <= 1) { beginMatchmaking(false); return; }
  const rMap = partyState.readyMap || {};
  if (partyState.leader === myNick) {
    const allReady = partyState.members.every(m => m === myNick || !!rMap[m]);
    if (!allReady) { alert('⏳ Дождитесь, пока все игроки в Party нажмут «ГОТОВ»!'); return; }
    partyState.matchId = Date.now(); partyState.readyMap = {}; updatePartyLobbyUI();
    await upsertBrawlRow('brawl_party_' + myNick, partyState).catch(() => {});
    beginMatchmaking(true);
  } else {
    rMap[myNick] = !rMap[myNick]; partyState.readyMap = rMap; updatePartyLobbyUI();
    await upsertBrawlRow('brawl_party_' + partyState.leader, partyState).catch(() => {});
  }
}

function saveFriends() { localStorage.setItem(FRIENDS_KEY, JSON.stringify(brawlFriends)); }

function addBrawlFriend(nickArg) {
  const myNick = localStorage.getItem('gc_active_user_v1') || 'Игрок';
  const inp = document.getElementById('friend-add-in');
  const nick = (nickArg || (inp ? inp.value : '') || '').trim();
  if (!nick || nick.toLowerCase() === myNick.toLowerCase()) return;
  if (!brawlFriends.includes(nick)) { brawlFriends.push(nick); saveFriends(); }
  if (inp) inp.value = ''; openFriendsModal();
}

function removeBrawlFriend(nick) { brawlFriends = brawlFriends.filter(f => f !== nick); saveFriends(); openFriendsModal(); }

async function inviteToParty(targetNick) {
  const myNick = localStorage.getItem('gc_active_user_v1') || 'Игрок';
  if (!partyState.leader) partyState = { leader: myNick, members: new Array(myNick), readyMap: {}, modeIdx: curModeIdx, matchId: 0 };
  if (partyState.leader !== myNick) { alert('Только лидер Party может приглашать!'); return; }
  if (partyState.members.length >= 3) { alert('В Party максимум 3 игрока!'); return; }
  if (partyState.members.includes(targetNick)) return;
  try { await upsertBrawlRow('brawl_party_inv_' + targetNick, { id: Date.now(), from: myNick, leader: partyState.leader }); alert('📨 Приглашение отправлено игроку ' + targetNick); } catch (e) {}
}

async function joinParty(leaderNick) {
  const myNick = localStorage.getItem('gc_active_user_v1') || 'Игрок';
  try {
    const res = await fetch(SB_URL + '?' + sbKeyCol + '=eq.brawl_party_' + encodeURIComponent(leaderNick), { headers: { 'apikey': SB_KEY, 'Authorization': 'Bearer ' + SB_KEY } });
    const rows = await res.json(), first = Array.isArray(rows) ? rows.at(0) : null;
    const data = first ? (first.save_data ? JSON.parse(first.save_data) : (sbJsonCol ? first[sbJsonCol] : first)) : null;
    const mems = (data && Array.isArray(data.members)) ? data.members : new Array(leaderNick);
    if (mems.length >= 3 && !mems.includes(myNick)) { alert('В этой Party уже 3 человека!'); return; }
    if (!mems.includes(myNick)) mems.push(myNick);
    const rMap = (data && data.readyMap) ? data.readyMap : {}; rMap[myNick] = false;
    partyState = { leader: leaderNick, members: mems, readyMap: rMap, modeIdx: data ? (data.modeIdx || 0) : 0, matchId: 0 };
    await upsertBrawlRow('brawl_party_' + leaderNick, partyState);
    updatePartyLobbyUI(); openFriendsModal();
  } catch (e) {}
}

async function leaveParty() {
  const myNick = localStorage.getItem('gc_active_user_v1') || 'Игрок';
  if (partyState.leader) {
    const updated = partyState.members.filter(m => m !== myNick);
    if (partyState.leader === myNick || updated.length <= 1) {
      await fetch(SB_URL + '?' + sbKeyCol + '=eq.brawl_party_' + encodeURIComponent(partyState.leader), { method: 'DELETE', headers: { 'apikey': SB_KEY, 'Authorization': 'Bearer ' + SB_KEY } }).catch(() => {});
    } else {
      partyState.members = updated; if (partyState.readyMap) delete partyState.readyMap[myNick];
      await upsertBrawlRow('brawl_party_' + partyState.leader, partyState).catch(() => {});
    }
  }
  partyState = { leader: null, members: new Array(), readyMap: {}, modeIdx: curModeIdx, matchId: 0 };
  updatePartyLobbyUI(); openFriendsModal();
}

function openFriendsModal() {
  const pBox = document.getElementById('party-box'); pBox.innerHTML = '';
  if (partyState.leader && partyState.members.length > 0) {
    const top = document.createElement('div'); top.style.cssText = 'display:flex;justify-content:space-between;align-items:center';
    const title = document.createElement('b'); title.style.cssText = 'color:#fde047;font-size:13px'; title.textContent = '🔥 Ваше Party (' + partyState.members.length + '/3):';
    const outB = document.createElement('button'); outB.className = 'btn'; outB.textContent = 'Выйти'; outB.style.cssText = 'padding:4px 8px;border-color:#f87171;color:#f87171'; outB.onclick = () => leaveParty();
    top.appendChild(title); top.appendChild(outB);
    const listLine = document.createElement('div'); listLine.style.cssText = 'margin-top:6px;font-size:12px;color:#fde047;font-weight:800';
    const rMap = partyState.readyMap || {};
    listLine.textContent = partyState.members.map(m => (m === partyState.leader ? '👑 ' : (rMap[m] ? '✅ ' : '⏳ ')) + m).join(' • ');
    pBox.appendChild(top); pBox.appendChild(listLine);
  } else {
    const hint = document.createElement('div'); hint.style.cssText = 'font-size:12px;color:#94a3b8';
    hint.textContent = 'Вы не в Party. Пригласите до 2 друзей, чтобы встать на один подиум и играть в одной команде!';
    pBox.appendChild(hint);
  }
  const fList = document.getElementById('friends-list'); fList.innerHTML = '';
  if (!brawlFriends.length) {
    const emp = document.createElement('div'); emp.style.cssText = 'font-size:12px;color:#64748b'; emp.textContent = 'Список друзей пуст'; fList.appendChild(emp);
  } else {
    brawlFriends.forEach(fn => {
      const isOnline = !!remotePlayers[fn], inMyParty = partyState.members.includes(fn);
      const row = document.createElement('div'); row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;background:#060913;padding:8px 10px;border-radius:10px;border:1px solid #1e293b';
      const nm = document.createElement('span'); nm.style.cssText = 'font-size:13px;font-weight:800'; nm.textContent = (isOnline ? '🟢 ' : '⚫ ') + fn; row.appendChild(nm);
      const acts = document.createElement('div'); acts.style.display = 'flex'; acts.style.gap = '5px';
      if (isOnline && !inMyParty) {
        const invB = document.createElement('button'); invB.className = 'btn'; invB.textContent = '➕ В Party'; invB.style.cssText = 'border-color:#38bdf8;color:#38bdf8';
        invB.onclick = () => inviteToParty(fn); acts.appendChild(invB);
      }
      const delB = document.createElement('button'); delB.className = 'btn'; delB.textContent = '✕'; delB.style.padding = '5px 8px';
      delB.onclick = () => removeBrawlFriend(fn); acts.appendChild(delB);
      row.appendChild(acts); fList.appendChild(row);
    });
  }
  const sug = document.getElementById('online-suggest'); sug.innerHTML = '';
  Object.keys(remotePlayers).forEach(on => {
    if (brawlFriends.includes(on)) return;
    const b = document.createElement('button'); b.className = 'btn'; b.textContent = '+ ' + on;
    b.onclick = () => addBrawlFriend(on); sug.appendChild(b);
  });
  document.getElementById('friends-modal').style.display = 'flex';
}
const BOT_NICKS = new Array('Max', 'Viper', 'Shadow', 'Blaze', 'SpikePro', 'Neo', 'Storm', 'Rex');
const MAP_W = 1900, MAP_H = 1900;
let running = false, matchLocked = false, gameMode = 'showdown', entities = new Array(), projs = new Array(), walls = new Array(), bushes = new Array(), waters = new Array(), jumpPads = new Array(), safes = new Array(), floatTexts = new Array();
let blueScore = 0, redScore = 0, hotZonePct = 0, mmInterval = null, mmSeconds = 10.0;

function beginMatchmaking(skipSync) {
  if (mmInterval || running || matchLocked) return;
  const myNick = localStorage.getItem('gc_active_user_v1') || 'Игрок';
  if (!skipSync && partyState.leader === myNick) {
    partyState.matchId = Date.now();
    upsertBrawlRow('brawl_party_' + myNick, partyState).catch(() => {});
  }
  mmSeconds = 10.0;
  const needTotal = MODES.at(curModeIdx).id === 'showdown' ? 8 : ((MODES.at(curModeIdx).id === 'bossfight' || MODES.at(curModeIdx).id === 'roborumble') ? 3 : 6);
  document.getElementById('mm-overlay').style.display = 'flex';
  const updateMmUI = () => {
    const partyMems = (partyState.members && partyState.members.length) ? partyState.members : new Array(myNick);
    const liveOthers = Object.keys(remotePlayers).filter(n => !partyMems.includes(n));
    const realList = partyMems.concat(liveOthers).slice(0, needTotal);
    const botsFill = Math.min(needTotal - realList.length, Math.floor(((10.0 - mmSeconds) / 9.2) * (needTotal - realList.length)));
    const foundNow = Math.min(needTotal, realList.length + Math.max(0, botsFill));
    document.getElementById('mm-timer').textContent = Math.max(0, mmSeconds).toFixed(1) + 'с';
    document.getElementById('mm-found').textContent = 'Найдено игроков: ' + foundNow + ' / ' + needTotal;
    const namesBox = document.getElementById('mm-names'); namesBox.innerHTML = '';
    realList.forEach((n, idx) => {
      if (idx > 0) namesBox.appendChild(document.createTextNode(' • '));
      const sp = document.createElement('span'); sp.style.color = partyMems.includes(n) ? '#fde047' : '#ffffff'; sp.textContent = n; namesBox.appendChild(sp);
    });
    for (let b = 0; b < botsFill; b++) {
      namesBox.appendChild(document.createTextNode(' • '));
      const sp = document.createElement('span'); sp.style.color = '#94a3b8'; sp.textContent = 'BOT ' + BOT_NICKS.at(b % BOT_NICKS.length); namesBox.appendChild(sp);
    }
  };
  updateMmUI();
  mmInterval = setInterval(() => {
    mmSeconds -= 0.1; updateMmUI();
    if (mmSeconds <= 0) { clearInterval(mmInterval); mmInterval = null; document.getElementById('mm-overlay').style.display = 'none'; startMatch(); }
  }, 100);
}

function cancelMatchmaking() { if (mmInterval) { clearInterval(mmInterval); mmInterval = null; } document.getElementById('mm-overlay').style.display = 'none'; }

function buildArenaMap(modeId) {
  walls = new Array(); bushes = new Array(); waters = new Array(); jumpPads = new Array(); safes = new Array();
  if (modeId === 'showdown') {
    waters.push({ x: 640, y: 640, w: 180, h: 140 }, { x: 1120, y: 1120, w: 180, h: 140 });
    jumpPads.push({ x: 340, y: 950, tx: 780, ty: 950 }, { x: 1560, y: 950, tx: 1120, ty: 950 });
  } else if (modeId === 'gemgrab' || modeId === 'hotzone') {
    waters.push({ x: 910, y: 320, w: 80, h: 360 }, { x: 910, y: 1220, w: 80, h: 360 });
    jumpPads.push({ x: 380, y: 420, tx: 780, ty: 780 }, { x: 1520, y: 1480, tx: 1120, ty: 1120 });
  } else if (modeId === 'heist' || modeId === 'roborumble') {
    waters.push({ x: 750, y: 860, w: 400, h: 90 });
    jumpPads.push({ x: 520, y: 450, tx: 1220, ty: 520 }, { x: 1380, y: 1450, tx: 680, ty: 1380 });
    if (modeId === 'heist') safes.push({ team: 'blue', x: 260, y: 950, hp: 28000, maxHp: 28000 }, { team: 'red', x: 1640, y: 950, hp: 28000, maxHp: 28000 });
    if (modeId === 'roborumble') safes.push({ team: 'blue', x: 950, y: 950, hp: 35000, maxHp: 35000 });
  } else {
    waters.push({ x: 540, y: 900, w: 130, h: 110 }, { x: 1230, y: 900, w: 130, h: 110 });
    jumpPads.push({ x: 950, y: 360, tx: 950, ty: 820 }, { x: 950, y: 1540, tx: 950, ty: 1080 });
  }
  for (let i = 0; i < 14; i++) {
    const wx = 360 + (i % 5) * 290, wy = 380 + Math.floor(i / 5) * 520;
    walls.push({ x: wx, y: wy, w: 86, h: 68 }); bushes.push({ x: wx + 130, y: wy + 70, r: 50 });
  }
}

function makeEnt(rawCfg, isBot, x, y, team, nick, isParty, remoteRef) {
  const cfg = rawCfg.id === 'boss' ? rawCfg : getBrawlerStats(rawCfg);
  const finalNick = rawCfg.id === 'boss' ? 'МЕГА-БОСС' : (isBot ? ('BOT ' + nick) : nick);
  return { cfg, isBot, isParty: !!isParty, remoteRef: remoteRef || null, x, y, spawnX: x, spawnY: y, team, nick: finalNick, hp: cfg.hp, maxHp: cfg.hp, ammo: 3, ult: 0, hyper: 0, hyperT: 0, gadgets: 3, respawnT: 0, shieldT: 3.0, regenDelay: 0, padCd: 0, facing: 0, walk: 0, moving: false };
}

function startMatch() {
  gameMode = MODES.at(curModeIdx).id;
  buildArenaMap(gameMode);
  entities = new Array(); projs = new Array(); floatTexts = new Array();
  blueScore = 0; redScore = 0; hotZonePct = 0;
  const myNick = localStorage.getItem('gc_active_user_v1') || 'Игрок';
  const myRaw = BRAWLERS.find(b => b.id === selectedId) || BRAWLERS.at(0);
  const pMems = (partyState.members && partyState.members.length) ? partyState.members : new Array(myNick);
  entities.push(makeEnt(myRaw, false, 450, 950, 'blue', myNick, pMems.length > 1, null));

  const mateNicks = pMems.filter(n => n !== myNick).slice(0, 2);
  mateNicks.forEach((mn, idx) => {
    const rp = remotePlayers[mn] || { nick: mn, bId: 'sheriff', x: 450, y: 740 + idx * 420, hp: 4600, facing: 0 };
    remotePlayers[mn] = rp;
    const bRaw = BRAWLERS.find(b => b.id === rp.bId) || BRAWLERS.at(0);
    entities.push(makeEnt(bRaw, false, 450, 740 + idx * 420, 'blue', mn, true, rp));
  });

  const needTotal = gameMode === 'showdown' ? 8 : ((gameMode === 'bossfight' || gameMode === 'roborumble') ? 3 : 6);
  const otherOnline = Object.keys(remotePlayers).filter(n => !pMems.includes(n));

  if (gameMode === 'bossfight') {
    while (entities.length < 3) {
      const oNick = otherOnline.shift(), bRaw = BRAWLERS.at((entities.length + 2) % BRAWLERS.length);
      entities.push(makeEnt(bRaw, !oNick, 450, 650 + entities.length * 250, 'blue', oNick || BOT_NICKS.at(entities.length), false, oNick ? remotePlayers[oNick] : null));
    }
    const bossCfg = { id: 'boss', name: 'МЕГА-БОСС', color: '#ef4444', hp: 45000, maxHp: 45000, speed: 185, dmg: 780, pellets: 5, spread: 0.5, range: 460, reload: 1.25, projSpd: 600, lvl: 11, isAlt: false };
    entities.push(makeEnt(bossCfg, true, 1450, 950, 'red', 'МЕГА-БОСС', false, null));
  } else if (gameMode === 'roborumble') {
    while (entities.length < 3) {
      const oNick = otherOnline.shift(), bRaw = BRAWLERS.at((entities.length + 1) % BRAWLERS.length);
      entities.push(makeEnt(bRaw, !oNick, 780, 780 + entities.length * 160, 'blue', oNick || BOT_NICKS.at(entities.length), false, oNick ? remotePlayers[oNick] : null));
    }
    for (let r = 0; r < 5; r++) {
      const roboCfg = { id: 'bull', name: 'Робо-Боец', color: '#64748b', hp: 4200, maxHp: 4200, speed: 195, dmg: 380, pellets: 3, spread: 0.3, range: 360, reload: 1.35, projSpd: 580, lvl: 5, isAlt: false };
      entities.push(makeEnt(roboCfg, true, r % 2 === 0 ? 220 : 1680, 350 + r * 280, 'red', 'Робо-' + (r + 1), false, null));
    }
  } else {
    let botIdx = 0;
    while (entities.length < needTotal) {
      const isBlue = gameMode !== 'showdown' && entities.filter(e => e.team === 'blue').length < 3;
      const team = gameMode === 'showdown' ? ('solo_' + entities.length) : (isBlue ? 'blue' : 'red');
      const sx = gameMode === 'showdown' ? (320 + (entities.length % 3) * 620) : (isBlue ? 450 : 1450);
      const sy = gameMode === 'showdown' ? (340 + Math.floor(entities.length / 3) * 600) : (620 + (entities.length % 3) * 320);
      const oNick = otherOnline.shift(), bRaw = BRAWLERS.at((entities.length * 3 + 1) % BRAWLERS.length);
      entities.push(makeEnt(bRaw, !oNick, sx, sy, team, oNick || BOT_NICKS.at(botIdx++ % BOT_NICKS.length), false, oNick ? remotePlayers[oNick] : null));
    }
  }

  document.getElementById('menu').style.display = 'none';
  document.getElementById('ui-alive').style.display = 'inline-block';
  if ('ontouchstart' in window || localStorage.getItem('gc_mobile_mode_v1') === '1') document.getElementById('mob-controls').style.display = 'block';

  running = false; matchLocked = true;
  const vsBox = document.getElementById('vs-roster'), vsList = document.getElementById('vs-list');
  document.getElementById('vs-mode-hdr').textContent = MODES.at(curModeIdx).title + ' — СОСТАВ БОЯ';
  vsList.innerHTML = '';
  entities.forEach(e => {
    const row = document.createElement('div');
    const nameColor = e.isParty ? '#fde047' : (e.isBot ? '#94a3b8' : '#ffffff');
    const teamTag = gameMode === 'showdown' ? '' : (e.team === 'blue' ? '🔵 ' : '🔴 ');
    row.style.cssText = 'background:#060913;border:1px solid ' + (e.isParty ? '#fde047' : '#1e293b') + ';padding:7px 10px;border-radius:11px;font-size:13px;font-weight:900;color:' + nameColor;
    row.textContent = teamTag + e.nick + ' (' + e.cfg.name + ')';
    vsList.appendChild(row);
  });
  vsBox.style.display = 'flex';
  setTimeout(() => { vsBox.style.display = 'none'; matchLocked = false; running = true; }, 2600);
}
function endMatch(won) {
  running = false; matchLocked = false;
  document.getElementById('menu').style.display = 'flex';
  document.getElementById('ui-alive').style.display = 'none';
  document.getElementById('mob-controls').style.display = 'none';
  const cupDelta = won ? (8 + Math.min(4, winStreak)) : -4;
  cups = Math.max(0, cups + cupDelta); winStreak = won ? (winStreak + 1) : 0;
  const coinGain = won ? 45 : 12;
  localStorage.setItem('gc_coins', String(Number(localStorage.getItem('gc_coins') || 0) + coinGain));
  if (won) quests.forEach(q => { if (q.id === 'q_wins' && !q.done) q.cur = Math.min(q.max, q.cur + 1); });
  saveProgress(); updTopUI();
  const box = document.getElementById('modal-body'); box.innerHTML = '';
  const wrap = document.createElement('div'); wrap.style.textAlign = 'center';
  const h2 = document.createElement('h2'); h2.style.color = won ? '#fde047' : '#f87171'; h2.textContent = won ? '🏆 ПОБЕДА!' : '💀 ПОРАЖЕНИЕ';
  const p = document.createElement('p'); p.style.cssText = 'margin:10px 0;font-size:15px;font-weight:800'; p.textContent = 'Кубки: ' + (cupDelta >= 0 ? '+' + cupDelta : cupDelta) + ' 🏆 • Монеты: +' + coinGain + ' 🪙';
  const btn = document.createElement('button'); btn.className = 'play-btn'; btn.textContent = 'В ЛОББИ'; btn.onclick = () => { document.getElementById('main-modal').style.display = 'none'; };
  wrap.appendChild(h2); wrap.appendChild(p); wrap.appendChild(btn); box.appendChild(wrap);
  document.getElementById('main-modal').style.display = 'flex';
}

function canWalkTo(nx, ny) {
  if (nx < 36 || nx > MAP_W - 36 || ny < 36 || ny > MAP_H - 36) return false;
  for (let i = 0; i < waters.length; i++) { const wt = waters.at(i); if (nx > wt.x - 16 && nx < wt.x + wt.w + 16 && ny > wt.y - 16 && ny < wt.y + wt.h + 16) return false; }
  for (let i = 0; i < walls.length; i++) { const wl = walls.at(i); if (Math.abs(nx - wl.x) < wl.w / 2 + 16 && Math.abs(ny - wl.y) < wl.h / 2 + 16) return false; }
  return true;
}

function fireAttack(ent, ang, isUlt) {
  if (!running || matchLocked || ent.hp <= 0) return;
  if (!isUlt && ent.ammo < 1) return;
  if (!isUlt) ent.ammo -= 1; else ent.ult = 0;
  ent.regenDelay = 3.0;
  if (ent === entities.at(0)) window._lastShotSync = { t: Date.now(), ang, isUlt: !!isUlt };
  const cnt = isUlt ? (ent.cfg.pellets + 3) : ent.cfg.pellets;
  const dmg = Math.round(ent.cfg.dmg * (ent.hyperT > 0 ? 1.25 : 1) * (isUlt ? 1.3 : 1));
  for (let i = 0; i < cnt; i++) {
    const off = cnt === 1 ? 0 : ((i / (cnt - 1)) - 0.5) * (ent.cfg.spread * (isUlt ? 1.4 : 1));
    projs.push({ owner: ent, x: ent.x, y: ent.y, vx: Math.cos(ang + off) * ent.cfg.projSpd, vy: Math.sin(ang + off) * ent.cfg.projSpd, dmg, life: ent.cfg.range / ent.cfg.projSpd, isUlt, col: isUlt ? '#facc15' : ent.cfg.color });
  }
}

const keys = {};
let mouseX = cv.width / 2, mouseY = cv.height / 2, joyVec = { x: 0, y: 0 };
window.addEventListener('keydown', e => {
  keys[e.code] = true;
  if (!running || matchLocked) return;
  const me = entities.at(0); if (!me || me.hp <= 0) return;
  if (e.code === 'Space') fireAttack(me, me.facing, false);
  if (e.code === 'KeyE' && me.ult >= 100) fireAttack(me, me.facing, true);
  if (e.code === 'KeyQ' && me.gadgets > 0) { me.gadgets -= 1; me.hp = Math.min(me.maxHp, me.hp + 1500); floatTexts.push({ x: me.x, y: me.y - 45, txt: '+1500 HP', col: '#4ade80', life: 0.9 }); }
  if (e.code === 'KeyR' && me.hyper >= 100) { me.hyper = 0; me.hyperT = 6.0; floatTexts.push({ x: me.x, y: me.y - 50, txt: 'ГИПЕРЗАРЯД!', col: '#c084fc', life: 1.0 }); }
});
window.addEventListener('keyup', e => { keys[e.code] = false; });
cv.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });
cv.addEventListener('mousedown', e => {
  if (!running || matchLocked) return;
  const me = entities.at(0); if (!me || me.hp <= 0) return;
  const ang = Math.atan2(e.clientY - cv.height / 2, e.clientX - cv.width / 2);
  me.facing = ang;
  if (e.button === 2 && me.ult >= 100) fireAttack(me, ang, true); else fireAttack(me, ang, false);
});
cv.addEventListener('contextmenu', e => e.preventDefault());

const joyL = document.getElementById('joy-l'), stickL = document.getElementById('stick-l');
joyL.addEventListener('touchmove', e => {
  e.preventDefault(); const t = e.touches.item(0), r = joyL.getBoundingClientRect();
  const dx = t.clientX - (r.left + 55), dy = t.clientY - (r.top + 55), d = Math.min(40, Math.hypot(dx, dy)), a = Math.atan2(dy, dx);
  joyVec = { x: (Math.cos(a) * d) / 40, y: (Math.sin(a) * d) / 40 };
  stickL.style.transform = 'translate(' + (joyVec.x * 34) + 'px,' + (joyVec.y * 34) + 'px)';
}, { passive: false });
joyL.addEventListener('touchend', () => { joyVec = { x: 0, y: 0 }; stickL.style.transform = 'translate(0,0)'; });
document.getElementById('btn-atk').addEventListener('touchstart', e => { e.preventDefault(); const me = entities.at(0); if (me && me.hp > 0) fireAttack(me, me.facing, false); });
document.getElementById('btn-ult').addEventListener('touchstart', e => { e.preventDefault(); const me = entities.at(0); if (me && me.hp > 0 && me.ult >= 100) fireAttack(me, me.facing, true); });
document.getElementById('btn-gad').addEventListener('touchstart', e => { e.preventDefault(); const me = entities.at(0); if (me && me.hp > 0 && me.gadgets > 0) { me.gadgets -= 1; me.hp = Math.min(me.maxHp, me.hp + 1500); } });
document.getElementById('btn-hyp').addEventListener('touchstart', e => { e.preventDefault(); const me = entities.at(0); if (me && me.hp > 0 && me.hyper >= 100) { me.hyper = 0; me.hyperT = 6.0; } });

function draw3DBox(ctx, x, y, w, d, h, col) {
  ctx.fillStyle = 'rgba(0,0,0,0.42)'; ctx.fillRect(x - w / 2 + 6, y - d / 2 + 8, w, d);
  ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - d / 2 - h, w, d + h);
  ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2; ctx.strokeRect(x - w / 2, y - d / 2 - h, w, d);
}

function draw3DBush(ctx, x, y, r, now) {
  const sway = Math.sin(now * 0.004 + x * 0.02) * 3;
  ctx.fillStyle = '#15803d'; ctx.beginPath(); ctx.arc(x + sway, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(x + sway - 4, y - 6, r * 0.78, 0, Math.PI * 2); ctx.fill();
}

function draw3DBrawler(ctx, x, y, facing, cfg, walk, sc, alpha, ringCol, showCrown, hyperOn, ent) {
  ctx.save(); ctx.globalAlpha = alpha || 1;
  if (ringCol) { ctx.strokeStyle = ringCol; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.ellipse(x, y + 6 * sc, 24 * sc, 11 * sc, 0, 0, Math.PI * 2); ctx.stroke(); }
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.ellipse(x, y + 5 * sc, 18 * sc, 8 * sc, 0, 0, Math.PI * 2); ctx.fill();
  if (hyperOn) { ctx.shadowColor = '#c084fc'; ctx.shadowBlur = 22; }
  const isMoving = ent ? !!ent.moving : false;
  const legSwing = isMoving ? Math.sin(walk * 12) * 5 * sc : 0;
  const breath = isMoving ? Math.abs(Math.sin(walk * 12)) * 2 * sc : 0;
  ctx.fillStyle = '#0f172a';
  ctx.beginPath(); ctx.roundRect(x - 11 * sc, y - 10 * sc + legSwing, 8 * sc, 12 * sc, 3 * sc); ctx.fill();
  ctx.beginPath(); ctx.roundRect(x + 3 * sc, y - 10 * sc - legSwing, 8 * sc, 12 * sc, 3 * sc); ctx.fill();
  const by = y - 34 * sc - breath;
  ctx.fillStyle = cfg.color; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 2.2 * sc;
  ctx.beginPath(); ctx.roundRect(x - 15 * sc, by, 30 * sc, 26 * sc, 8 * sc); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1e293b'; ctx.fillRect(x - 14 * sc, by + 18 * sc, 28 * sc, 5 * sc);
  ctx.fillStyle = '#facc15'; ctx.fillRect(x - 4 * sc, by + 17 * sc, 8 * sc, 7 * sc);
  const dirX = Math.cos(facing || 0), armY = by + 10 * sc;
  ctx.fillStyle = '#fde68a';
  ctx.beginPath(); ctx.arc(x - 16 * sc, armY, 5 * sc, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + 16 * sc, armY, 5 * sc, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.translate(x + (dirX >= 0 ? 15 : -15) * sc, armY); ctx.rotate(dirX >= 0 ? -0.15 : Math.PI + 0.15);
  ctx.fillStyle = '#334155'; ctx.fillRect(0, -3.5 * sc, 18 * sc, 7 * sc);
  ctx.fillStyle = '#94a3b8'; ctx.fillRect(14 * sc, -4.5 * sc, 5 * sc, 9 * sc);
  ctx.restore();
  const hy = by - 12 * sc;
  ctx.fillStyle = cfg.id === 'spike' ? '#22c55e' : (cfg.id === 'crow' ? '#334155' : (cfg.id === 'boss' ? '#991b1b' : '#fde68a'));
  ctx.beginPath(); ctx.arc(x, hy, 14 * sc, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  const eyeShift = Math.cos(facing || 0) * 3 * sc;
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.ellipse(x - 5 * sc + eyeShift, hy, 3.4 * sc, 4.2 * sc, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 5 * sc + eyeShift, hy, 3.4 * sc, 4.2 * sc, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = cfg.id === 'boss' ? '#ef4444' : '#090d16';
  ctx.beginPath(); ctx.arc(x - 4.5 * sc + eyeShift * 1.2, hy, 1.8 * sc, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 5.5 * sc + eyeShift * 1.2, hy, 1.8 * sc, 0, Math.PI * 2); ctx.fill();
  if (cfg.isAlt && cfg.id === 'crow') {
    ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.moveTo(x - 10 * sc, hy - 10 * sc); ctx.lineTo(x, hy - 28 * sc); ctx.lineTo(x + 10 * sc, hy - 10 * sc); ctx.fill();
  } else if (cfg.isAlt && cfg.id === 'leon') {
    ctx.fillStyle = '#0284c7'; ctx.beginPath(); ctx.moveTo(x, hy - 13 * sc); ctx.lineTo(x + 4 * sc, hy - 29 * sc); ctx.lineTo(x - 8 * sc, hy - 14 * sc); ctx.fill();
  } else if (cfg.isAlt && cfg.id === 'spike') {
    ctx.fillStyle = '#a855f7'; ctx.beginPath(); ctx.moveTo(x - 12 * sc, hy - 10 * sc); ctx.lineTo(x - 19 * sc, hy - 26 * sc); ctx.lineTo(x - 4 * sc, hy - 13 * sc); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + 12 * sc, hy - 10 * sc); ctx.lineTo(x + 19 * sc, hy - 26 * sc); ctx.lineTo(x + 4 * sc, hy - 13 * sc); ctx.fill();
  } else if (cfg.isAlt && cfg.id === 'amber') {
    ctx.fillStyle = '#7dd3fc'; ctx.beginPath(); ctx.moveTo(x - 11 * sc, hy - 12 * sc); ctx.lineTo(x, hy - 30 * sc); ctx.lineTo(x + 11 * sc, hy - 12 * sc); ctx.fill();
  } else if (cfg.isAlt && cfg.id === 'bear') {
    ctx.fillStyle = '#090d16'; ctx.beginPath(); ctx.arc(x - 11 * sc, hy - 12 * sc, 6 * sc, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(x + 11 * sc, hy - 12 * sc, 6 * sc, 0, Math.PI * 2); ctx.fill();
  } else if (cfg.id === 'sheriff' || cfg.id === 'colt') {
    ctx.fillStyle = cfg.isAlt ? '#1e1b4b' : '#92400e';
    ctx.beginPath(); ctx.ellipse(x, hy - 11 * sc, 20 * sc, 4.8 * sc, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(x - 10 * sc, hy - 22 * sc, 20 * sc, 12 * sc, 4 * sc); ctx.fill(); ctx.stroke();
  } else if (cfg.id === 'bear' || cfg.id === 'leon') {
    ctx.fillStyle = cfg.color; ctx.beginPath(); ctx.arc(x - 11 * sc, hy - 12 * sc, 5.5 * sc, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(x + 11 * sc, hy - 12 * sc, 5.5 * sc, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (cfg.id === 'bull' || cfg.id === 'boss') {
    ctx.fillStyle = cfg.isAlt ? '#facc15' : '#f8fafc';
    ctx.beginPath(); ctx.moveTo(x - 12 * sc, hy - 8 * sc); ctx.lineTo(x - 23 * sc, hy - 22 * sc); ctx.lineTo(x - 7 * sc, hy - 13 * sc); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + 12 * sc, hy - 8 * sc); ctx.lineTo(x + 23 * sc, hy - 22 * sc); ctx.lineTo(x + 7 * sc, hy - 13 * sc); ctx.fill();
  } else {
    ctx.fillStyle = cfg.color; ctx.beginPath(); ctx.arc(x, hy - 4 * sc, 14.5 * sc, Math.PI, 0); ctx.fill(); ctx.stroke();
  }
  if (cfg.isAlt) { ctx.strokeStyle = cfg.skinColor; ctx.lineWidth = 2.5 * sc; ctx.beginPath(); ctx.roundRect(x - 17 * sc, by - 2 * sc, 34 * sc, 30 * sc, 10 * sc); ctx.stroke(); }
  if (showCrown) {
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.moveTo(x - 9 * sc, hy - 21 * sc); ctx.lineTo(x - 5 * sc, hy - 30 * sc); ctx.lineTo(x, hy - 23 * sc); ctx.lineTo(x + 5 * sc, hy - 30 * sc); ctx.lineTo(x + 9 * sc, hy - 21 * sc); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  if (ent) {
    ctx.shadowBlur = 0;
    if (ent.shieldT > 0) { ctx.strokeStyle = 'rgba(56, 189, 248, 0.75)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y - 24, 34, 0, Math.PI * 2); ctx.stroke(); }
    ctx.fillStyle = '#090d16'; ctx.fillRect(x - 26, hy - 36, 52, 8);
    ctx.fillStyle = ent.team === 'red' ? '#ef4444' : '#4ade80'; ctx.fillRect(x - 25, hy - 35, 50 * Math.max(0, ent.hp / ent.maxHp), 6);
    ctx.fillStyle = '#fff'; ctx.font = '900 10px Segoe UI, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(Math.ceil(ent.hp), x, hy - 40);
    ctx.fillStyle = ent.isParty ? '#fde047' : '#f8fafc'; ctx.font = '900 12px Segoe UI, sans-serif'; ctx.fillText(ent.nick, x, hy - 52);
  }
  ctx.restore();
}

async function syncBrawlOnline() {
  const myNick = localStorage.getItem('gc_active_user_v1') || 'Гость';
  if (!myNick || myNick === 'Гость') return;
  const headers = { 'apikey': SB_KEY, 'Authorization': 'Bearer ' + SB_KEY };
  const me = running ? entities.at(0) : null;
  try {
    await upsertBrawlRow('brawl_live_' + myNick, { nick: myNick, bId: selectedId, skin: activeSkins[selectedId] || 'def', x: me ? Math.round(me.x) : 0, y: me ? Math.round(me.y) : 0, hp: me ? Math.round(me.hp) : 4600, facing: me ? me.facing : 0, shot: window._lastShotSync || null, inMatch: (running || matchLocked || !!mmInterval), t: Date.now() });
    const res = await fetch(SB_URL + '?' + sbKeyCol + '=like.brawl_live_*', { headers });
    if (res.ok) {
      const rows = await res.json(), now = Date.now(), seen = new Set(new Array(myNick));
      rows.forEach(r => { try { const p = r.save_data ? JSON.parse(r.save_data) : (sbJsonCol && r[sbJsonCol] ? r[sbJsonCol] : r); if (!p || !p.nick || p.nick === myNick || (now - p.t) > 15000) return; seen.add(p.nick); remotePlayers[p.nick] = p; } catch (e) {} });
      Object.keys(remotePlayers).forEach(k => { if (!seen.has(k)) delete remotePlayers[k]; });
      document.getElementById('ui-online').textContent = '👥 Онлайн: ' + (Object.keys(remotePlayers).length + 1);
    }
    const gRes = await fetch(SB_URL + '?' + sbKeyCol + '=eq.brawl_gift_' + encodeURIComponent(myNick), { headers });
    if (gRes.ok) {
      const gRows = await gRes.json(), f = Array.isArray(gRows) ? gRows.at(0) : null;
      const g = f ? (f.save_data ? JSON.parse(f.save_data) : (sbJsonCol && f[sbJsonCol] ? f[sbJsonCol] : f)) : null;
      if (g && g.id && g.id !== lastBrawlGiftId) { lastBrawlGiftId = g.id; await fetch(SB_URL + '?' + sbKeyCol + '=eq.brawl_gift_' + encodeURIComponent(myNick), { method: 'DELETE', headers }); applyBrawlGift(g); }
    }
    const invRes = await fetch(SB_URL + '?' + sbKeyCol + '=eq.brawl_party_inv_' + encodeURIComponent(myNick), { headers });
    if (invRes.ok) {
      const iRows = await invRes.json(), f = Array.isArray(iRows) ? iRows.at(0) : null;
      const inv = f ? (f.save_data ? JSON.parse(f.save_data) : (sbJsonCol && f[sbJsonCol] ? f[sbJsonCol] : f)) : null;
      if (inv && inv.id && inv.id !== lastPartyInviteId) { lastPartyInviteId = inv.id; await fetch(SB_URL + '?' + sbKeyCol + '=eq.brawl_party_inv_' + encodeURIComponent(myNick), { method: 'DELETE', headers }); if (confirm('📨 Игрок ' + inv.from + ' приглашает тебя в Party! Принять?')) joinParty(inv.leader); }
    }
    if (partyState.leader) {
      if (partyState.leader === myNick) {
        const pRes = await fetch(SB_URL + '?' + sbKeyCol + '=eq.brawl_party_' + encodeURIComponent(myNick), { headers });
        if (pRes.ok) {
          const pRows = await pRes.json(), f = Array.isArray(pRows) ? pRows.at(0) : null;
          const pd = f ? (f.save_data ? JSON.parse(f.save_data) : (sbJsonCol && f[sbJsonCol] ? f[sbJsonCol] : f)) : null;
          if (pd && pd.readyMap) partyState.readyMap = pd.readyMap;
          if (pd && Array.isArray(pd.members)) partyState.members = pd.members;
        }
        partyState.modeIdx = curModeIdx; updatePartyLobbyUI();
        await upsertBrawlRow('brawl_party_' + myNick, partyState);
      } else {
        const pRes = await fetch(SB_URL + '?' + sbKeyCol + '=eq.brawl_party_' + encodeURIComponent(partyState.leader), { headers });
        if (pRes.ok) {
          const pRows = await pRes.json(), f = Array.isArray(pRows) ? pRows.at(0) : null;
          const pd = f ? (f.save_data ? JSON.parse(f.save_data) : (sbJsonCol && f[sbJsonCol] ? f[sbJsonCol] : f)) : null;
          if (pd && Array.isArray(pd.members)) {
            const myReady = partyState.readyMap ? !!partyState.readyMap[myNick] : false;
            partyState = pd; partyState.readyMap = partyState.readyMap || {}; partyState.readyMap[myNick] = myReady;
            updatePartyLobbyUI();
            await upsertBrawlRow('brawl_party_' + partyState.leader, partyState);
            if (typeof pd.modeIdx === 'number' && pd.modeIdx !== curModeIdx) { curModeIdx = pd.modeIdx; document.getElementById('mode-title').textContent = MODES.at(curModeIdx).title; document.getElementById('mode-desc').textContent = MODES.at(curModeIdx).desc; }
            if (pd.matchId && pd.matchId !== joinedMatchId && !running && !matchLocked && !mmInterval) { joinedMatchId = pd.matchId; beginMatchmaking(true); }
          }
        }
      }
    }
  } catch (e) {}
}
setInterval(syncBrawlOnline, 1200);
let lastT = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
  if (!running) {
    const cx = cv.width / 2, cy = cv.height * 0.54;
    const sky = ctx.createRadialGradient(cx, cy - 80, 40, cx, cy, Math.max(cv.width, cv.height) * 0.75);
    sky.addColorStop(0, '#1e1b4b'); sky.addColorStop(0.5, '#0f172a'); sky.addColorStop(1, '#040711');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, cv.width, cv.height);
    for (let i = 0; i < 4; i++) {
      const beamAng = -Math.PI / 2 + Math.sin(now * 0.0008 + i * 1.6) * 0.55;
      ctx.save(); ctx.translate(cx + (i - 1.5) * 190, cy + 40); ctx.rotate(beamAng);
      const bg = ctx.createLinearGradient(0, 0, 0, -480);
      bg.addColorStop(0, i % 2 === 0 ? 'rgba(56, 189, 248, 0.16)' : 'rgba(250, 204, 21, 0.14)'); bg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(-110, -480); ctx.lineTo(110, -480); ctx.lineTo(18, 0); ctx.closePath(); ctx.fill(); ctx.restore();
    }
    const fg = ctx.createLinearGradient(0, cy - 30, 0, cv.height);
    fg.addColorStop(0, '#090d16'); fg.addColorStop(1, '#1e293b');
    ctx.fillStyle = fg; ctx.fillRect(0, cy - 20, cv.width, cv.height - cy + 20);
    draw3DBox(ctx, cx - 230, cy + 10, 56, 44, 65, '#334155');
    draw3DBox(ctx, cx + 230, cy + 10, 56, 44, 65, '#334155');
    draw3DBush(ctx, cx - 275, cy + 55, 36, now);
    draw3DBush(ctx, cx + 275, cy + 55, 36, now);
    ctx.save(); ctx.shadowColor = '#38bdf8'; ctx.shadowBlur = 28;
    ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.ellipse(cx, cy + 36, 175, 50, 0, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = '#38bdf8'; ctx.stroke();
    ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(cx, cy + 32, 115, 34, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    const myNickLobby = localStorage.getItem('gc_active_user_v1') || 'Игрок';
    const mates = (partyState.members || new Array()).filter(m => m !== myNickLobby).slice(0, 2);
    mates.forEach((mNick, idx) => {
      const rp = remotePlayers[mNick];
      const mRaw = BRAWLERS.find(b => b.id === (rp ? rp.bId : 'sheriff')) || BRAWLERS.at(0);
      const mCfg = Object.assign({}, mRaw, { isAlt: rp && rp.skin === 'alt', color: (rp && rp.skin === 'alt') ? mRaw.skinColor : mRaw.color });
      const mx = cx + (idx === 0 ? -145 : 145), my = cy + 10;
      draw3DBrawler(ctx, mx, my, Math.PI / 2, mCfg, 0, 1.85, 1, '#fde047', false, false, null);
      ctx.save(); ctx.font = '900 14px Segoe UI, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fde047';
      ctx.fillText(mNick, mx, my - 112); ctx.restore();
    });
    const rawSel = BRAWLERS.find(b => b.id === selectedId) || BRAWLERS.at(0);
    const selCfg = getBrawlerStats(rawSel);
    draw3DBrawler(ctx, cx, cy + 16, Math.PI / 2, selCfg, 0, 2.25, 1, '#38bdf8', true, selCfg.lvl >= 11, null);
    ctx.save(); ctx.font = '900 16px Segoe UI, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fde047';
    ctx.fillText(selCfg.name.toUpperCase() + ' • УР. ' + selCfg.lvl + (selCfg.isAlt ? ' [' + selCfg.skinName + ']' : ''), cx, cy + 96);
    ctx.restore();
    requestAnimationFrame(loop);
    return;
  }
  const me = entities.at(0);
  if (me && me.hp > 0) {
    let mx = joyVec.x, my = joyVec.y;
    if (keys['KeyA'] || keys['ArrowLeft']) mx -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) mx += 1;
    if (keys['KeyW'] || keys['ArrowUp']) my -= 1;
    if (keys['KeyS'] || keys['ArrowDown']) my += 1;
    const len = Math.hypot(mx, my);
    me.moving = len > 0;
    if (len > 0) {
      const spd = me.cfg.speed * (me.hyperT > 0 ? 1.2 : 1);
      const nx = me.x + (mx / len) * spd * dt, ny = me.y + (my / len) * spd * dt;
      if (canWalkTo(nx, me.y)) me.x = nx;
      if (canWalkTo(me.x, ny)) me.y = ny;
      me.walk += dt;
    }
    if (!('ontouchstart' in window)) me.facing = Math.atan2(mouseY - cv.height / 2, mouseX - cv.width / 2);
  }
  entities.forEach((e, idx) => {
    if (e.hp <= 0) {
      if (gameMode !== 'showdown' && gameMode !== 'knockout') { e.respawnT -= dt; if (e.respawnT <= 0) { e.hp = e.maxHp; e.x = e.spawnX; e.y = e.spawnY; e.shieldT = 3.0; } }
      return;
    }
    if (e.shieldT > 0) e.shieldT = Math.max(0, e.shieldT - dt);
    if (e.padCd > 0) e.padCd = Math.max(0, e.padCd - dt);
    if (e.regenDelay > 0) e.regenDelay = Math.max(0, e.regenDelay - dt);
    else if (e.hp < e.maxHp) e.hp = Math.min(e.maxHp, e.hp + e.maxHp * 0.12 * dt);
    jumpPads.forEach(jp => { if (e.padCd <= 0 && Math.hypot(e.x - jp.x, e.y - jp.y) < 34) { e.x = jp.tx; e.y = jp.ty; e.padCd = 2.0; floatTexts.push({ x: e.x, y: e.y - 45, txt: 'ПРЫЖОК!', col: '#4ade80', life: 0.8 }); } });
    e.ammo = Math.min(3, e.ammo + dt / e.cfg.reload);
    if (e.hyperT > 0) e.hyperT = Math.max(0, e.hyperT - dt);
    if (idx === 0) return;
    if (e.remoteRef) {
      const rp = remotePlayers[e.remoteRef.nick] || e.remoteRef;
      if (rp && typeof rp.x === 'number' && rp.x > 0) {
        e.moving = Math.hypot(rp.x - e.x, rp.y - e.y) > 2;
        e.x += (rp.x - e.x) * Math.min(1, dt * 14); e.y += (rp.y - e.y) * Math.min(1, dt * 14);
        e.facing = rp.facing || 0;
        if (typeof rp.hp === 'number') e.hp = rp.hp;
        if (rp.shot && rp.shot.t && rp.shot.t !== e._lastShotT) {
          e._lastShotT = rp.shot.t; e.ammo = Math.max(1, e.ammo); if (rp.shot.isUlt) e.ult = 100;
          fireAttack(e, rp.shot.ang, rp.shot.isUlt);
        }
        if (e.moving) e.walk += dt;
      }
      return;
    }
    let target = null, bestDist = Infinity;
    entities.forEach(t => { if (t !== e && t.hp > 0 && t.team !== e.team) { const d = Math.hypot(t.x - e.x, t.y - e.y); if (d < bestDist) { bestDist = d; target = t; } } });
    if (!target) safes.forEach(sf => { if (sf.hp > 0 && sf.team !== e.team) { const d = Math.hypot(sf.x - e.x, sf.y - e.y); if (d < bestDist) { bestDist = d; target = sf; } } });
    if (target) {
      const ang = Math.atan2(target.y - e.y, target.x - e.x), dist = Math.hypot(target.x - e.x, target.y - e.y);
      e.facing = ang;
      if (dist > e.cfg.range * 0.72) {
        const nx = e.x + Math.cos(ang) * e.cfg.speed * 0.82 * dt, ny = e.y + Math.sin(ang) * e.cfg.speed * 0.82 * dt;
        if (canWalkTo(nx, e.y)) e.x = nx; if (canWalkTo(e.x, ny)) e.y = ny;
        e.moving = true; e.walk += dt;
      } else { e.moving = false; if (e.ammo >= 1) fireAttack(e, ang, e.ult >= 100); }
    }
  });
  for (let i = projs.length - 1; i >= 0; i--) {
    const p = projs.at(i);
    p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
    let hit = walls.some(wl => Math.abs(p.x - wl.x) < wl.w / 2 && Math.abs(p.y - wl.y) < wl.h / 2);
    if (!hit) safes.forEach(sf => { if (!hit && sf.hp > 0 && sf.team !== p.owner.team && Math.hypot(sf.x - p.x, sf.y - p.y) < 42) { hit = true; sf.hp = Math.max(0, sf.hp - p.dmg); floatTexts.push({ x: sf.x, y: sf.y - 50, txt: '-' + p.dmg, col: '#fde047', life: 0.7 }); } });
    if (!hit) {
      entities.forEach(t => {
        if (!hit && t !== p.owner && t.hp > 0 && t.team !== p.owner.team && Math.hypot(t.x - p.x, t.y - p.y) < 28) {
          hit = true;
          if (t.shieldT <= 0) {
            t.hp = Math.max(0, t.hp - p.dmg); t.regenDelay = 3.0;
            p.owner.ult = Math.min(100, p.owner.ult + 15); p.owner.hyper = Math.min(100, p.owner.hyper + 9);
            floatTexts.push({ x: t.x, y: t.y - 40, txt: '-' + p.dmg, col: '#f87171', life: 0.7 });
            if (t.hp <= 0) {
              t.respawnT = 3.0;
              if (p.owner.team === 'blue') blueScore += 2; else redScore += 2;
              if (p.owner === me) quests.forEach(q => { if (q.id === 'q_kills' && !q.done) q.cur = Math.min(q.max, q.cur + 1); });
            }
          }
        }
      });
    }
    if (hit || p.life <= 0) projs.splice(i, 1);
  }
  if (gameMode === 'hotzone' && me && me.hp > 0 && Math.hypot(me.x - 950, me.y - 950) < 150) hotZonePct = Math.min(100, hotZonePct + 8 * dt);
  for (let i = floatTexts.length - 1; i >= 0; i--) { const f = floatTexts.at(i); f.y -= 30 * dt; f.life -= dt; if (f.life <= 0) floatTexts.splice(i, 1); }
  const alive = entities.filter(e => e.hp > 0);
  document.getElementById('ui-alive').textContent = gameMode === 'hotzone' ? ('👑 Зона: ' + Math.round(hotZonePct) + '%') : (gameMode === 'bounty' ? ('⭐ ' + blueScore + ' : ' + redScore) : ('👥 Бойцов: ' + alive.length));
  if (me && me.hp <= 0 && (gameMode === 'showdown' || gameMode === 'knockout')) { endMatch(false); requestAnimationFrame(loop); return; }
  if (gameMode === 'showdown' && alive.length === 1 && alive.at(0) === me) { endMatch(true); requestAnimationFrame(loop); return; }
  if (gameMode === 'hotzone' && hotZonePct >= 100) { endMatch(true); requestAnimationFrame(loop); return; }
  if (gameMode === 'bounty' && (blueScore >= 12 || redScore >= 12)) { endMatch(blueScore >= 12); requestAnimationFrame(loop); return; }
  if (gameMode === 'heist' && safes.some(s => s.hp <= 0)) { endMatch(safes.find(s => s.team === 'red').hp <= 0); requestAnimationFrame(loop); return; }
  if (gameMode === 'roborumble' && safes.some(s => s.hp <= 0)) { endMatch(false); requestAnimationFrame(loop); return; }
  if (gameMode !== 'showdown' && gameMode !== 'hotzone' && gameMode !== 'bounty' && gameMode !== 'heist' && entities.filter(e => e.team === 'red' && e.hp > 0).length === 0) { endMatch(true); requestAnimationFrame(loop); return; }
  const camX = (me ? me.x : 950) - cv.width / 2, camY = (me ? me.y : 950) - cv.height / 2;
  ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.save(); ctx.translate(-camX, -camY);
  ctx.fillStyle = '#1e293b'; ctx.fillRect(0, 0, MAP_W, MAP_H);
  waters.forEach(wt => { ctx.fillStyle = '#0284c7'; ctx.fillRect(wt.x, wt.y, wt.w, wt.h); ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3; ctx.strokeRect(wt.x, wt.y, wt.w, wt.h); });
  if (gameMode === 'hotzone') { ctx.strokeStyle = '#facc15'; ctx.lineWidth = 5; ctx.fillStyle = 'rgba(250, 204, 21, 0.15)'; ctx.beginPath(); ctx.arc(950, 950, 150, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
  jumpPads.forEach(jp => { ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(jp.x, jp.y, 26, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 3; ctx.stroke(); });
  safes.forEach(sf => { draw3DBox(ctx, sf.x, sf.y, 64, 64, 44, sf.team === 'blue' ? '#2563eb' : '#dc2626'); ctx.fillStyle = '#fff'; ctx.font = '900 12px Segoe UI, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('СЕЙФ: ' + Math.ceil(sf.hp), sf.x, sf.y - 56); });
  walls.forEach(w => draw3DBox(ctx, w.x, w.y, w.w, w.h, 36, '#475569'));
  bushes.forEach(b => draw3DBush(ctx, b.x, b.y, b.r, now));
  projs.forEach(p => { ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, p.isUlt ? 11 : 7, 0, Math.PI * 2); ctx.fill(); });
  entities.forEach(e => { if (e.hp <= 0) return; const rCol = e.isParty ? '#fde047' : (e.team === 'red' ? '#ef4444' : '#38bdf8'); draw3DBrawler(ctx, e.x, e.y, e.facing, e.cfg, e.walk, 1, 1, rCol, e === me, e.hyperT > 0, e); });
  floatTexts.forEach(f => { ctx.fillStyle = f.col; ctx.font = '900 14px Segoe UI, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(f.txt, f.x, f.y); });
  ctx.restore();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
