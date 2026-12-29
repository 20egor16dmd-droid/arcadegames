const GAMES = [
  { id: 'snake', i: '🐍', t: 'Змейка' }, { id: 'arkanoid', i: '🧱', t: 'Арканоид' },
  { id: 'flappy', i: '🐦', t: 'Прыгун' }, { id: 'g2048', i: '🔢', t: '2048' },
  { id: 'space', i: '👾', t: 'Космос' }, { id: 'mines', i: '💣', t: 'Сапёр' },
  { id: 'tetris', i: '🧩', t: 'Тетрис' }, { id: 'pong', i: '🏓', t: 'Пинг-Понг' },
  { id: 'catcher', i: '🍎', t: 'Ловец' }, { id: 'world3d', i: '🌐', t: '3D Мир' },
  { id: 'chess_elo', i: '♟️', t: 'Шахматы (Elo)' }
];

const SKINS = [
  { id: 'default', n: 'Классика', p: 0, c: '#10b981' },
  { id: 'crimson', n: 'Алый Рубин', p: 100, c: '#f43f5e' },
  { id: 'gold', n: 'Золотой Слиток', p: 250, c: '#eab308' },
  { id: 'cyber', n: 'Кибер-Пурпур', p: 500, c: '#a855f7' },
  { id: 'cyan', n: 'Ледяной Неон', p: 800, c: '#06b6d4' }
];

const DAILY_POOL = [
  { id: 'd2', i: '🐍', t: 'Свежий улов', d: '80 очков в Змейке', g: 'snake', goal: 80, r: 25 },
  { id: 'd3', i: '🧱', t: 'Ломатель стен', d: '120 очков в Арканоиде', g: 'arkanoid', goal: 120, r: 25 },
  { id: 'd4', i: '🐦', t: 'Первый полёт', d: '8 очков в Прыгуне', g: 'flappy', goal: 8, r: 30 },
  { id: 'd5', i: '🔢', t: 'Сложение дня', d: '800 очков в 2048', g: 'g2048', goal: 800, r: 35 },
  { id: 'd6', i: '👾', t: 'Патруль орбиты', d: '120 очков в Космосе', g: 'space', goal: 120, r: 35 },
  { id: 'd7', i: '💣', t: 'Чистое поле', d: '1 победа в Сапёре', g: 'mines', goal: 1, r: 40 },
  { id: 'd8', i: '🧩', t: 'Строитель дня', d: '200 очков в Тетрисе', g: 'tetris', goal: 200, r: 30 },
  { id: 'd9', i: '🏓', t: 'Быстрый сет', d: '70 очков в Пинг-Понге', g: 'pong', goal: 70, r: 45 },
  { id: 'd10', i: '🍎', t: 'Звёздный дождь', d: '150 очков в Ловце', g: 'catcher', goal: 150, r: 50 }
];

const WEEKLY_POOL = [
  { id: 'w2', i: '🐍', t: 'Гигантский питон', d: '220 очков в Змейке', g: 'snake', goal: 220, r: 65 },
  { id: 'w3', i: '🧱', t: 'Полная зачистка', d: '350 очков в Арканоиде', g: 'arkanoid', goal: 350, r: 70 },
  { id: 'w4', i: '🐦', t: 'Ас небес', d: '20 очков в Прыгуне', g: 'flappy', goal: 20, r: 75 },
  { id: 'w5', i: '🔢', t: 'Гроссмейстер 2048', d: '2500 очков в 2048', g: 'g2048', goal: 2500, r: 75 },
  { id: 'w6', i: '👾', t: 'Защитник галактики', d: '350 очков в Космосе', g: 'space', goal: 350, r: 80 },
  { id: 'w7', i: '💣', t: 'Мастер сапёра', d: '4 победы в Сапёре', g: 'mines', goal: 4, r: 70 },
  { id: 'w8', i: '🧩', t: 'Мастер тетриса', d: '600 очков в Тетрисе', g: 'tetris', goal: 600, r: 80 },
  { id: 'w9', i: '🍎', t: 'Охотник за звёздами', d: '300 очков в Ловце', g: 'catcher', goal: 300, r: 65 }
];

const MONTHLY_POOL = [
  { id: 'm2', i: '🐍', t: 'Повелитель змей', d: '450 очков в Змейке', g: 'snake', goal: 450, r: 150 },
  { id: 'm3', i: '🔢', t: 'Абсолютный разум', d: '5000 очков в 2048', g: 'g2048', goal: 5000, r: 180 },
  { id: 'm4', i: '👾', t: 'Адмирал флота', d: '750 очков в Космосе', g: 'space', goal: 750, r: 190 },
  { id: 'm5', i: '💣', t: 'Легендарный сапёр', d: '10 побед в Сапёре', g: 'mines', goal: 10, r: 170 },
  { id: 'm6', i: '🧩', t: 'Архитектор месяца', d: '1200 очков в Тетрисе', g: 'tetris', goal: 1200, r: 200 },
  { id: 'm7', i: '🍎', t: 'Ловец комет', d: '500 очков в Ловце', g: 'catcher', goal: 500, r: 165 }
];

const UKEY = 'gc_users_v1', SKEY = 'gc_active_user_v1';
let user = localStorage.getItem(SKEY) || null, qTimer = null;
const getU = () => { try { return JSON.parse(localStorage.getItem(UKEY)) || {}; } catch { return {}; } };
const setU = u => { try { localStorage.setItem(UKEY, JSON.stringify(u)); } catch {} };
const el = (t, css, txt, p) => { const e = document.createElement(t); if (css) e.style.cssText = css; if (txt != null) e.textContent = txt; if (p) p.appendChild(e); return e; };

function fmtBanLeft(ms) {
  const mins = Math.ceil(ms / 60000);
  if (mins < 60) return mins + ' мин.';
  const hours = Math.floor(mins / 60);
  if (hours < 24) return hours + ' ч. ' + (mins % 60) + ' мин.';
  return Math.floor(hours / 24) + ' дн. ' + (hours % 24) + ' ч.';
}

function isUserBanned(nick) {
  const users = getU(), u = users[nick];
  if (!u || !u.banned) return null;
  if (u.banUntil && u.banUntil > 0 && Date.now() >= u.banUntil) {
    delete u.banned; delete u.banUntil; delete u.banReason;
    setU(users); return null;
  }
  return {
    reason: u.banReason || 'Нарушение правил портала',
    left: (u.banUntil && u.banUntil > 0) ? fmtBanLeft(u.banUntil - Date.now()) : 'Навсегда'
  };
}

function fmtLeft(tab) {
  const now = new Date();
  let end;
  if (tab === 'daily') end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  else if (tab === 'weekly') {
    const add = (8 - (now.getDay() || 7)) % 7 || 7;
    end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + add);
  } else end = new Date(now.getFullYear(), now.getMonth() + 1, 1);

  const s = Math.max(0, Math.floor((end - now) / 1000));
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  const pad = n => String(n).padStart(2, '0');
  return (d > 0 ? d + 'д ' : '') + pad(h) + ':' + pad(m) + ':' + pad(sec);
}

function getActiveQuests() {
  const now = new Date(), y = now.getFullYear(), m = String(now.getMonth() + 1).padStart(2, '0'), d = String(now.getDate()).padStart(2, '0');
  const dayNum = Math.floor(Date.UTC(y, now.getMonth(), now.getDate()) / 86400000);
  const weekNum = Math.floor((dayNum + 3) / 7);
  const pick = (pool, seed) => {
    const res = [], used = new Set();
    for (let i = 0; i < 3; i++) {
      let idx = (seed * 7 + i * 3) % pool.length;
      while (used.has(idx)) idx = (idx + 1) % pool.length;
      used.add(idx); res.push(pool[idx]);
    }
    return res.sort((a, b) => a.r - b.r);
  };
  return {
    daily: { key: 'D_' + y + '-' + m + '-' + d, list: pick(DAILY_POOL, dayNum) },
    weekly: { key: 'W_' + weekNum, list: pick(WEEKLY_POOL, weekNum) },
    monthly: { key: 'M_' + y + '-' + m, list: pick(MONTHLY_POOL, y * 12 + now.getMonth()) }
  };
}

function syncFromGames() {
  const liveRec = JSON.parse(localStorage.getItem('gc_records') || '{}');
  if (liveRec.cookie) {
    delete liveRec.cookie;
    localStorage.setItem('gc_records', JSON.stringify(liveRec));
  }
  const liveCoins = Number(localStorage.getItem('gc_coins') || 0);
  const liveHints = Number(localStorage.getItem('gc_hints') || 0);

  if (user && getU()[user]) {
    const all = getU();
    all[user].coins = Math.max(Number(all[user].coins) || 0, liveCoins);
    all[user].hints = liveHints;
    all[user].records = all[user].records || {};
    if (all[user].records.cookie) delete all[user].records.cookie;
    for (const k in liveRec) {
      if (k === 'cookie') continue;
      all[user].records[k] = Math.max(Number(all[user].records[k]) || 0, Number(liveRec[k]) || 0);
    }
    setU(all);
  }
}

function applyUser(nick) {
  if (nick) {
    const banInfo = isUserBanned(nick);
    if (banInfo) {
      localStorage.removeItem(SKEY);
      nick = null;
      alert('🚫 Аккаунт заблокирован!\nПричина: ' + banInfo.reason + '\nОсталось: ' + banInfo.left);
    }
  }
  user = nick; const all = getU();
  const st = document.getElementById('auth-status'), co = document.getElementById('coin-status'), out = document.getElementById('logout-btn'), op = document.getElementById('open-auth-btn');
  if (nick && all[nick]) {
    const u = all[nick], recs = u.records || {}, coins = Number(u.coins) || 0, hints = Number(u.hints) || 0;
    if (recs.cookie) { delete recs.cookie; setU(all); }
    const skin = SKINS.find(s => s.id === (u.eq || 'default')) || SKINS[0];
    localStorage.setItem('gc_records', JSON.stringify(recs)); localStorage.setItem('gc_coins', String(coins));
    localStorage.setItem('gc_hints', String(hints)); localStorage.setItem('gc_skin', skin.c);
    st.textContent = '👤 ' + nick; co.textContent = '🪙 Монеты: ' + coins; out.style.display = 'inline-block'; op.textContent = 'Сменить';
    GAMES.forEach(g => {
      const elR = document.getElementById('r-' + g.id);
      if (elR) elR.textContent = (g.id === 'chess_elo') ? (recs[g.id] || 1000) : (recs[g.id] || 0);
    });
  } else {
    const recs = JSON.parse(localStorage.getItem('gc_records') || '{}'), coins = Number(localStorage.getItem('gc_coins') || 0);
    st.textContent = 'Гость'; co.textContent = '🪙 Монеты: ' + coins; out.style.display = 'none'; op.textContent = 'Войти / Регистрация';
    localStorage.setItem('gc_skin', '#10b981');
    GAMES.forEach(g => {
      const elR = document.getElementById('r-' + g.id);
      if (elR) elR.textContent = (g.id === 'chess_elo') ? (recs[g.id] || 1000) : (recs[g.id] || 0);
    });
  }
  updDot();
}

function goGame(url) {
  if (user && getU()[user]) {
    localStorage.setItem('gc_coins', String(getU()[user].coins || 0));
    localStorage.setItem('gc_hints', String(getU()[user].hints || 0));
  }
  location.href = url;
}

function modal(title) {
  const bg = document.getElementById('m-bg'), box = document.getElementById('m-box'); box.replaceChildren();
  const hd = el('div', 'display:flex;justify-content:space-between;align-items:center', null, box);
  el('h2', 'font-size:20px', title, hd);
  const cls = el('button', null, '✕', hd); cls.className = 'btn'; cls.onclick = closeM;
  bg.style.display = 'flex'; return box;
}

function closeM() { clearInterval(qTimer); document.getElementById('m-bg').style.display = 'none'; }

function openAuth(mode) {
  const box = modal(mode === 'login' ? 'Вход' : 'Регистрация');
  const tabs = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0', null, box);
  const bIn = el('button', 'background:' + (mode === 'login' ? '#6366f1' : '#0f172a'), 'Войти', tabs); bIn.className = 'btn'; bIn.onclick = () => openAuth('login');
  const bRg = el('button', 'background:' + (mode === 'register' ? '#6366f1' : '#0f172a'), 'Регистрация', tabs); bRg.className = 'btn'; bRg.onclick = () => openAuth('register');
  const iN = el('input', 'width:100%;padding:10px;margin-bottom:8px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff', null, box); iN.placeholder = 'Никнейм (маленькие a-z и _)';
  const iP = el('input', 'width:100%;padding:10px;margin-bottom:8px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff', null, box); iP.type = 'password'; iP.placeholder = 'Пароль (мин. 4 символа)';
  const err = el('div', 'color:#f87171;font-size:12px;min-height:18px;margin-bottom:6px', '', box);
  const sub = el('button', null, mode === 'login' ? 'Войти' : 'Создать', box); sub.className = 'btn-main';
  sub.onclick = async () => {
    const nick = iN.value.trim(), pass = iP.value;
    if (!/^[a-z_]+$/.test(nick)) { err.textContent = 'Только маленькие a-z и _'; return; }
    if (pass.length < 4) { err.textContent = 'Пароль минимум 4 символа'; return; }
    const all = getU(), hash = btoa(encodeURIComponent(nick + ':' + pass));
    sub.disabled = true;
    err.style.color = '#38bdf8';
    err.textContent = '☁️ Проверка в облаке...';

    try {
      const headers = { 'apikey': SB_KEY, 'Authorization': 'Bearer ' + SB_KEY };
      const resCloud = await fetch(SB_URL + '?player_id=eq.ACC_' + encodeURIComponent(nick) + '&select=save_data', { headers });
      const rowsCloud = resCloud.ok ? await resCloud.json() : new Array();
      const cloudFirst = Array.isArray(rowsCloud) ? rowsCloud.at(0) : null;
      const cloudAcc = (cloudFirst && cloudFirst.save_data) ? JSON.parse(cloudFirst.save_data) : null;

      if (mode === 'register') {
        if (all[nick] || cloudAcc) {
          err.style.color = '#f87171';
          err.textContent = 'Никнейм уже занят!';
          sub.disabled = false;
          return;
        }
        all[nick] = { hash, coins: 0, hints: 0, claimed: new Array(), owned: new Array('default'), eq: 'default', records: {} };
        setU(all);
        localStorage.setItem(SKEY, nick);
        applyUser(nick);
        if (typeof saveToCloud === 'function') await saveToCloud(true);
        closeM();
        return;
      } else {
        if (cloudAcc) {
          if (cloudAcc.hash && cloudAcc.hash !== hash) {
            err.style.color = '#f87171';
            err.textContent = 'Неверный логин или пароль';
            sub.disabled = false;
            return;
          }
          all[nick] = cloudAcc;
          setU(all);
          const resBr = await fetch(SB_URL + '?player_id=eq.BRAWL_' + encodeURIComponent(nick) + '&select=save_data', { headers });
          const rowsBr = resBr.ok ? await resBr.json() : new Array();
          const brFirst = Array.isArray(rowsBr) ? rowsBr.at(0) : null;
          if (brFirst && brFirst.save_data) localStorage.setItem('gc_brawl_save_v7', brFirst.save_data);
          else if (cloudAcc.brawlSave) localStorage.setItem('gc_brawl_save_v7', cloudAcc.brawlSave);
        } else if (!all[nick] || all[nick].hash !== hash) {
          err.style.color = '#f87171';
          err.textContent = 'Аккаунт не найден или неверный пароль';
          sub.disabled = false;
          return;
        }

        const banInfo = isUserBanned(nick);
        if (banInfo) {
          err.style.color = '#f87171';
          err.textContent = '🚫 Аккаунт забанен (' + banInfo.reason + '). Осталось: ' + banInfo.left;
          sub.disabled = false;
          return;
        }
        localStorage.setItem(SKEY, nick);
        applyUser(nick);
        closeM();
      }
    } catch (e) {
      if (mode === 'login' && all[nick] && all[nick].hash === hash) {
        localStorage.setItem(SKEY, nick); applyUser(nick); closeM();
      } else {
        err.style.color = '#f87171';
        err.textContent = 'Ошибка сети при обращении к облаку';
        sub.disabled = false;
      }
    }
  };
}

function logoutUser() { localStorage.removeItem(SKEY); applyUser(null); }

const qProg = (u, q) => !u ? 0 : (Number((u.records || {})[q.g]) || 0);
function updDot() {
  const dot = document.getElementById('q-dot'); if (!user) { dot.style.display = 'none'; return; }
  const u = getU()[user], cl = (u && u.claimed) || new Array(), aq = getActiveQuests();
  const hasReady = new Array('daily', 'weekly', 'monthly').some(t => aq[t].list.some(q => !cl.includes(aq[t].key + ':' + q.id) && qProg(u, q) >= q.goal));
  dot.style.display = u && hasReady ? 'block' : 'none';
}

function openQuests(tab = 'daily') {
  clearInterval(qTimer);
  const box = modal('📋 Задания'), all = getU(), u = user ? all[user] : null, cl = (u && u.claimed) || new Array();
  const tabs = el('div', 'display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:10px', null, box);
  const names = { daily: '☀️ Дневные', weekly: '📅 Недельные', monthly: '🗓️ Месячные' };
  new Array('daily', 'weekly', 'monthly').forEach(t => {
    const b = el('button', 'font-size:11px;padding:7px 4px;' + (t === tab ? 'background:#6366f1' : ''), names[t], tabs);
    b.className = 'btn'; b.onclick = () => openQuests(t);
  });
  const cd = el('div', 'font-size:12px;color:#38bdf8;font-weight:700;margin-top:8px;text-align:center', '', box);
  const updCd = () => { if (!document.body.contains(cd)) return clearInterval(qTimer); cd.textContent = '⏳ Обновление через: ' + fmtLeft(tab); };
  updCd(); qTimer = setInterval(updCd, 1000);

  const aq = getActiveQuests()[tab], list = el('div', null, null, box); list.className = 'm-list';
  aq.list.forEach(q => {
    const cid = aq.key + ':' + q.id, val = qProg(u, q), done = val >= q.goal, got = cl.includes(cid);
    const row = el('div', null, null, list); row.className = 'row';
    if (done && !got) row.style.borderColor = '#10b981';
    const l = el('div', 'display:flex;align-items:center;gap:10px', null, row); el('div', 'font-size:22px', q.i, l);
    const inf = el('div', null, null, l); el('div', 'font-weight:700;font-size:14px', q.t, inf);
    el('div', 'font-size:11px;color:#94a3b8', q.d + ' (' + Math.min(val, q.goal) + '/' + q.goal + ')', inf);
    if (!u) el('span', 'font-size:11px', 'Войдите', row);
    else if (got) el('span', 'color:#34d399;font-size:12px;font-weight:700', '✓ Получено', row);
    else if (done) {
      const b = el('button', 'background:#10b981', '+' + q.r + ' 🪙', row); b.className = 'btn-main';
      b.onclick = () => { const a = getU(), p = a[user]; p.claimed = p.claimed || new Array(); p.claimed.push(cid); p.coins = (Number(p.coins) || 0) + q.r; setU(a); applyUser(user); if (typeof saveToCloud === 'function') saveToCloud(true); openQuests(tab); };
    } else el('span', 'color:#fbbf24;font-size:12px;font-weight:700', '+' + q.r + ' 🪙', row);
  });
}

function openShop() {
  const box = modal('🛒 Магазин'), all = getU(), u = user ? all[user] : null;
  const coins = u ? (Number(u.coins) || 0) : Number(localStorage.getItem('gc_coins') || 0);
  const hints = u ? (Number(u.hints) || 0) : Number(localStorage.getItem('gc_hints') || 0);
  el('div', 'color:#fbbf24;font-weight:700;font-size:13px;margin-top:6px', 'Баланс: 🪙 ' + coins, box);
  const list = el('div', null, null, box); list.className = 'm-list';
  const hr = el('div', null, null, list); hr.className = 'row';
  el('div', 'font-weight:700;font-size:13px', '💡 Подсказка для Сапёра (есть: ' + hints + ')', hr);
  const hb = el('button', 'background:' + (coins >= 50 ? '#10b981' : '#1e293b'), '🪙 50', hr); hb.className = 'btn-main';
  hb.onclick = () => {
    if (coins < 50) return;
    if (u) { const a = getU(); a[user].coins -= 50; a[user].hints = (Number(a[user].hints) || 0) + 1; localStorage.setItem('gc_hints', String(a[user].hints)); setU(a); applyUser(user); if (typeof saveToCloud === 'function') saveToCloud(true); }
    else { localStorage.setItem('gc_coins', String(coins - 50)); localStorage.setItem('gc_hints', String(hints + 1)); applyUser(null); }
    openShop();
  };
  const owned = (u && u.owned) || new Array('default'), eq = (u && u.eq) || 'default';
  SKINS.forEach(s => {
    const row = el('div', null, null, list); row.className = 'row';
    const l = el('div', 'display:flex;align-items:center;gap:10px', null, row);
    el('div', 'width:24px;height:24px;border-radius:6px;background:' + s.c, null, l); el('div', 'font-weight:700', s.n, l);
    if (!u) return;
    if (eq === s.id) el('span', 'color:#34d399;font-size:12px;font-weight:700', '✓ Выбрано', row);
    else if (owned.includes(s.id)) { const b = el('button', null, 'Надеть', row); b.className = 'btn'; b.onclick = () => { const a = getU(); a[user].eq = s.id; setU(a); applyUser(user); if (typeof saveToCloud === 'function') saveToCloud(true); openShop(); }; }
    else { const b = el('button', 'background:' + (coins >= s.p ? '#6366f1' : '#1e293b'), '🪙 ' + s.p, row); b.className = 'btn-main'; b.onclick = () => { const a = getU(), p = a[user]; if ((Number(p.coins) || 0) < s.p) return; p.coins -= s.p; p.owned = p.owned || new Array('default'); p.owned.push(s.id); p.eq = s.id; setU(a); applyUser(user); if (typeof saveToCloud === 'function') saveToCloud(true); openShop(); }; }
  });
}

function openLeaders(gk = 'snake') {
  const box = modal('🏆 Лидеры'), tabs = el('div', 'display:flex;gap:5px;flex-wrap:wrap;margin-top:8px', null, box);
  GAMES.forEach(g => { const b = el('button', 'font-size:11px;padding:5px 8px;' + (g.id === gk ? 'background:#6366f1' : ''), g.i + ' ' + g.t, tabs); b.className = 'btn'; b.onclick = () => openLeaders(g.id); });
  const list = el('div', null, null, box); list.className = 'm-list'; const all = getU();
  const defVal = (gk === 'chess_elo') ? 1000 : 0;
  const rows = Object.keys(all).filter(n => !isUserBanned(n)).map(n => ({ n, v: (all[n].records && all[n].records[gk] != null) ? Number(all[n].records[gk]) : defVal })).sort((a, b) => b.v - a.v);
  if (!rows.length) { el('div', 'text-align:center;color:#94a3b8;padding:20px', 'Нет игроков', list); return; }
  rows.forEach((r, i) => { const row = el('div', null, null, list); row.className = 'row'; el('div', 'font-weight:700', '#' + (i + 1) + ' ' + r.n, row); el('div', 'color:#fbbf24;font-weight:800', r.v, row); });
}

setInterval(() => { if (user) applyUser(user); }, 2000);
syncFromGames();
applyUser(user && getU()[user] ? user : null);
