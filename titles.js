const TITLES_LIST = [
  { id: 'none',     tag: '',           name: 'Без звания',    desc: 'Стандартный никнейм',                                                  cost: 0,    col: '#94a3b8' },
  { id: 'newbie',   tag: '[Новичок]',  name: 'Новичок',       desc: 'Стартовое звание',                                                     cost: 0,    col: '#38bdf8' },
  { id: 'engineer', tag: '[Инженер]',  name: 'Инженер',       desc: 'Строитель заводов',                                                    cost: 150,  col: '#f59e0b' },
  { id: 'pro',      tag: '[PRO]',      name: 'Профи',         desc: 'Наиграй 5 ч в игровом центре',                                         cost: -1,   col: '#38bdf8', hoursReq: 5 },
  { id: 'gamer',    tag: '[GAMER]',    name: 'Геймер',        desc: 'Наиграй 24 ч в игровом центре',                                        cost: -1,   col: '#06b6d4', hoursReq: 24 },
  { id: 'friendly', tag: '[FRIENDLY]', name: 'Душа компании', desc: 'Добавь 10 друзей в Игровом Центре',                                    cost: -1,   col: '#86efac', friendsReq: 10 },
  { id: 'leader',   tag: '[LEADER]',   name: 'Лидер клана',   desc: 'Создай свой клан и собери в нём 5 участников',                         cost: -1,   col: '#3b82f6', clanReq: 5 },
  { id: 'vip',      tag: '[VIP]',      name: 'VIP Игрок',     desc: 'Даёт преимущества в игровом центре',                                   cost: 5000, col: '#ffd700', glow: true },
  { id: 'boss',     tag: '[БОСС]',     name: 'Босс Арены',    desc: 'Повелитель битв',                                                      cost: 3000, col: '#ef4444' },
  { id: 'legend',   tag: '[ЛЕГЕНДА]',  name: 'Легенда 16в1',  desc: 'Мастер всех игр',                                                      cost: 7500, col: '#c084fc' },
  { id: 'hero',     tag: '[HERO]',     name: 'Герой портала', desc: 'Есть у людей которые уведомлили создателей о баге',                     cost: -1,   col: '#a855f7', devOnly: true },
  { id: 'tester',   tag: '[TESTER]',   name: 'Тестер',        desc: 'Этот титл есть у людей которые играли на самых раниих версиях игры', cost: -1,   col: '#090d14', outline: '#94a3b8', devOnly: true },
  { id: 'admin',    tag: '[ADMIN]',    name: 'Администратор', desc: 'Это особеные люди которые следят за порядком',                         cost: -1,   col: '#991b1b', devOnly: true },
  { id: 'owner',    tag: '[OWNER]',    name: 'Владелец',      desc: 'Есть только 1',                                                   cost: -1,   col: '#ff1e42', devOnly: true }
];

function getTitlesUser() {
  return (typeof getActNick === 'function') ? getActNick() : (localStorage.getItem('gc_active_user_v1') || 'Гость');
}

function getTitleTagStyle(t, extra = '') {
  if (!t) return '';
  if (t.outline) {
    return 'color:' + t.col + ';background:' + t.outline + ';padding:1px 6px;border-radius:6px;font-weight:900;' + extra;
  }
  return 'color:' + t.col + ';font-weight:900;text-shadow:0 0 8px ' + t.col + '55;' + extra;
}

function getMyTitlesData() {
  const me = getTitlesUser();
  const key = 'gc_titles_' + me;
  const def = { owned: ['none', 'newbie'], active: 'none' };
  try {
    return Object.assign(def, JSON.parse(localStorage.getItem(key) || 'null') || {});
  } catch (e) {
    return def;
  }
}

function saveMyTitlesData(data) {
  const me = getTitlesUser();
  localStorage.setItem('gc_titles_' + me, JSON.stringify(data));
  const tObj = TITLES_LIST.find(x => x.id === data.active);
  localStorage.setItem('gc_active_prefix', tObj ? tObj.tag : '');
  localStorage.setItem('gc_active_prefix_col', tObj ? tObj.col : '#94a3b8');

  if (typeof getU === 'function' && typeof setU === 'function' && me !== 'Гость') {
    const all = getU();
    if (all[me]) {
      all[me].prefix = tObj ? tObj.tag : '';
      all[me].prefixCol = tObj ? tObj.col : '#94a3b8';
      all[me].titlesData = data;
      setU(all);
    }
  }
  renderTitleBadge();
}

function renderTitleBadge() {
  const st = document.getElementById('auth-status');
  if (!st) return;
  const me = getTitlesUser();
  const data = getMyTitlesData();
  const tObj = TITLES_LIST.find(x => x.id === data.active);
  if (tObj && tObj.tag) {
    st.innerHTML = '<span style="' + getTitleTagStyle(tObj, 'margin-right:5px;') + '">' + tObj.tag + '</span>' + me;
  } else {
    st.textContent = me;
  }
}

function hasVipTitle() {
  return getMyTitlesData().owned.includes('vip');
}

function getVipCoinMult() {
  return hasVipTitle() ? 1.25 : 1.0;
}

function canClaimVipDaily() {
  const me = getTitlesUser();
  const last = Number(localStorage.getItem('gc_vip_daily_' + me) || 0);
  return (Date.now() - last) >= 24 * 3600 * 1000;
}

function claimVipDaily() {
  if (!hasVipTitle() || !canClaimVipDaily()) return;
  const me = getTitlesUser();
  localStorage.setItem('gc_vip_daily_' + me, String(Date.now()));

  const nextCoins = Number(localStorage.getItem('gc_coins') || 0) + 150;
  localStorage.setItem('gc_coins', String(nextCoins));
  const coinEl = document.getElementById('coin-status');
  if (coinEl) coinEl.textContent = '🪙 Монеты: ' + nextCoins;

  if (typeof saveToCloud === 'function') saveToCloud(true);
  alert('👑 VIP-бонус получен: +150 🪙!');
  openTitles();
}

function getPlaytimeSec() {
  const me = getTitlesUser();
  return Number(localStorage.getItem('gc_playtime_' + me) || 0);
}

function getMyFriendsCount() {
  const me = getTitlesUser();
  if (!me || me === 'Гость') return 0;
  try {
    if (typeof getU === 'function') {
      const u = getU()[me];
      if (u && Array.isArray(u.friends)) return u.friends.length;
    }
    const raw = JSON.parse(localStorage.getItem('gc_friends_' + me) || '[]');
    return Array.isArray(raw) ? raw.length : 0;
  } catch (e) {
    return 0;
  }
}

function getMyClanMembersCount() {
  const me = getTitlesUser();
  if (!me || me === 'Гость') return 0;
  try {
    const clansRaw = JSON.parse(localStorage.getItem('gc_clans_v1') || localStorage.getItem('gc_clans') || 'null');
    const list = Array.isArray(clansRaw) ? clansRaw : (clansRaw && typeof clansRaw === 'object' ? Object.values(clansRaw) : []);
    const myClan = list.find(c => c && (c.owner === me || c.leader === me || c.creator === me));
    if (myClan && Array.isArray(myClan.members)) return myClan.members.length;
  } catch (e) {}
  return 0;
}

function openTitles() {
  const box = document.getElementById('m-box');
  const bg = document.getElementById('m-bg');
  if (!box || !bg) return;

  const coinsNow = Number(localStorage.getItem('gc_coins') || 0);
  const data = getMyTitlesData();

  let html = '<div style="display:flex;justify-content:space-between;align-items:center">' +
    '<h2 style="color:#fde047;font-size:18px">🏷️ Звания и Префиксы</h2>' +
    '<button class="btn" onclick="closeM()">✕</button></div>' +
    '<div style="font-size:12px;color:#94a3b8;margin-top:6px">Твой баланс: <b style="color:#fde047">🪙 ' + coinsNow + '</b>. Выбранное звание отображается перед ником!</div>';

  if (data.owned.includes('vip')) {
    const canClaim = canClaimVipDaily();
    html += '<div class="row" style="border-color:#ffd700;background:rgba(255,215,0,0.08);margin-top:8px">' +
      '<div><b style="color:#ffd700">👑 VIP-привилегии активны</b><div style="font-size:11px;color:#cbd5e1">• +25% к заработку монет • Ежедневный подарок +150 🪙</div></div>' +
      '<button class="btn" style="' + (canClaim ? 'border-color:#ffd700;color:#ffd700' : 'opacity:0.45') + '" ' + (canClaim ? '' : 'disabled') + ' onclick="claimVipDaily()">' +
      (canClaim ? '🎁 +150 🪙' : '✅ Получено') + '</button></div>';
  }

  html += '<div class="m-list">';

  TITLES_LIST.forEach(t => {
    const isOwned = data.owned.includes(t.id);
    const isAct = data.active === t.id;
    let actionBtn = '';

    if (isAct) {
      actionBtn = '<button class="btn" style="border-color:#4ade80;color:#4ade80" disabled>✅ Выбрано</button>';
    } else if (isOwned) {
      actionBtn = '<button class="btn" style="border-color:#38bdf8" onclick="equipTitle(\'' + t.id + '\')">Надеть</button>';
    } else if (t.hoursReq) {
      const curH = (getPlaytimeSec() / 3600).toFixed(1);
      actionBtn = '<button class="btn" style="border-color:' + t.col + ';color:' + t.col + ';opacity:0.75" disabled>⏱️ ' + curH + ' / ' + t.hoursReq + ' ч</button>';
    } else if (t.clanReq) {
      const curMembers = getMyClanMembersCount();
      actionBtn = '<button class="btn" style="border-color:#3b82f6;color:#3b82f6;opacity:0.75" disabled>🛡️ ' + curMembers + ' / ' + t.clanReq + ' уч.</button>';
    } else if (t.friendsReq) {
      const curFriends = getMyFriendsCount();
      actionBtn = '<button class="btn" style="border-color:#86efac;color:#86efac;opacity:0.75" disabled>👥 ' + curFriends + ' / ' + t.friendsReq + ' др.</button>';
    } else if (t.devOnly) {
      actionBtn = '<button class="btn" style="border-color:#ff1e42;color:#ff1e42;opacity:0.65" disabled>🔒 Только Dev</button>';
    } else {
      const canBuy = coinsNow >= t.cost;
      actionBtn = '<button class="btn" style="' + (canBuy ? 'border-color:#f59e0b;color:#fde047' : 'opacity:0.45') + '" ' + (canBuy ? '' : 'disabled') + ' onclick="buyTitle(\'' + t.id + '\')">🪙 ' + t.cost + '</button>';
    }

    html += '<div class="row">' +
      '<div><div><span style="' + getTitleTagStyle(t, 'font-size:13px;') + '">' + (t.tag || '[Без тега]') + '</span> ' +
      '<b style="color:#f8fafc;font-size:12px">' + t.name + '</b></div>' +
      '<div style="font-size:11px;color:#94a3b8;margin-top:2px">' + (t.desc || '') + '</div></div>' +
      actionBtn + '</div>';
  });

  html += '</div>';
  box.innerHTML = html;
  bg.style.display = 'flex';
}

function buyTitle(id) {
  const t = TITLES_LIST.find(x => x.id === id);
  if (!t || t.devOnly || t.hoursReq || t.clanReq || t.friendsReq) return;

  let coinsNow = Number(localStorage.getItem('gc_coins') || 0);
  if (coinsNow < t.cost) return;
  coinsNow -= t.cost;
  localStorage.setItem('gc_coins', String(coinsNow));
  const coinEl = document.getElementById('coin-status');
  if (coinEl) coinEl.textContent = '🪙 Монеты: ' + coinsNow;

  const data = getMyTitlesData();
  if (!data.owned.includes(id)) data.owned.push(id);
  data.active = id;
  saveMyTitlesData(data);

  if (typeof saveToCloud === 'function') saveToCloud(true);
  openTitles();
}

function equipTitle(id) {
  const data = getMyTitlesData();
  if (!data.owned.includes(id)) return;
  data.active = id;
  saveMyTitlesData(data);
  if (typeof saveToCloud === 'function') saveToCloud(true);
  openTitles();
}

function unlockAutoTitle(id, notifyText) {
  const data = getMyTitlesData();
  if (data.owned.includes(id)) return;
  data.owned.push(id);
  if (data.active === 'none' || data.active === 'newbie') data.active = id;
  saveMyTitlesData(data);
  if (typeof saveToCloud === 'function') saveToCloud(true);
  alert(notifyText);
}

function trackPlaytimeAndTitles() {
  const me = getTitlesUser();
  if (!me || me === 'Гость') return;

  const key = 'gc_playtime_' + me;
  const nextSec = Number(localStorage.getItem(key) || 0) + 1;
  localStorage.setItem(key, String(nextSec));

  if (typeof getU === 'function' && typeof setU === 'function') {
    const all = getU();
    if (all[me]) {
      all[me].playtimeSec = nextSec;
      setU(all);
    }
  }

  if (nextSec >= 5 * 3600) {
    unlockAutoTitle('pro', '🎉 Поздравляем! Ты наиграл 5 часов и получил голубой титул [PRO]!');
  }
  if (nextSec >= 24 * 3600) {
    unlockAutoTitle('gamer', '🔥 Невероятно! Ты наиграл 24 часа в Игровом Центре и получил бирюзовый титул [GAMER]!');
  }

  if (nextSec % 5 === 0) {
    if (getMyFriendsCount() >= 10) {
      unlockAutoTitle('friendly', '🤝 Ты добавил 10 друзей и получил светло-зелёный титул [FRIENDLY]!');
    }
    if (getMyClanMembersCount() >= 5) {
      unlockAutoTitle('leader', '🛡️ В твоём клане собралось 5 участников! Ты получил синий титул [LEADER]!');
    }
  }
}

function grantDevTitle(titleId, targetNick) {
  const tObj = TITLES_LIST.find(x => x.id === titleId);
  if (!tObj) return;

  const me = getTitlesUser();
  const who = (targetNick || prompt('Кому выдать звание ' + tObj.tag + '? (ник игрока):', me) || '').trim();
  if (!who || who === 'Гость') return;

  const key = 'gc_titles_' + who;
  let data = { owned: ['none', 'newbie'], active: 'none' };
  try { data = Object.assign(data, JSON.parse(localStorage.getItem(key) || 'null') || {}); } catch (e) {}

  if (!data.owned.includes(titleId)) data.owned.push(titleId);
  data.active = titleId;
  localStorage.setItem(key, JSON.stringify(data));

  if (typeof getU === 'function' && typeof setU === 'function') {
    const all = getU();
    if (all[who]) {
      all[who].prefix = tObj.tag;
      all[who].prefixCol = tObj.col;
      all[who].titlesData = data;
      setU(all);
    }
  }
  if (who === me) {
    saveMyTitlesData(data);
    if (typeof saveToCloud === 'function') saveToCloud(true);
  }
  alert('🛡️ Звание ' + tObj.tag + ' выдано игроку "' + who + '"!');
}

function grantHeroTitle(targetNick) { grantDevTitle('hero', targetNick); }
function grantTesterTitle(targetNick) { grantDevTitle('tester', targetNick); }
function grantAdminTitle(targetNick) { grantDevTitle('admin', targetNick); }
function grantOwnerTitle(targetNick) { grantDevTitle('owner', targetNick); }
function syncPrefixFromStorage() {
  const me = getTitlesUser();
  if (!me || me === 'Гость') return;
  const data = getMyTitlesData();
  let tObj = TITLES_LIST.find(x => x.id === data.active);

  if ((!tObj || !tObj.tag) && typeof getU === 'function') {
    const u = getU()[me];
    if (u && u.titlesData && u.titlesData.active) {
      localStorage.setItem('gc_titles_' + me, JSON.stringify(u.titlesData));
      tObj = TITLES_LIST.find(x => x.id === u.titlesData.active);
    }
  }

  localStorage.setItem('gc_active_prefix', tObj ? tObj.tag : '');
  localStorage.setItem('gc_active_prefix_col', tObj ? tObj.col : '#94a3b8');
  renderTitleBadge();
}

window.addEventListener('DOMContentLoaded', syncPrefixFromStorage);

setInterval(() => {
  trackPlaytimeAndTitles();
  renderTitleBadge();
}, 1000);
