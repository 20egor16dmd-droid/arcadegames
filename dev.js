const DEV_PASS = '44211';

function openDevAuth() {
  const box = modal('🔒 Доступ разработчика');
  el('div', 'font-size:12px;color:#94a3b8;margin:10px 0 6px', 'Введите код доступа:', box);
  const inp = el('input', 'width:100%;padding:10px;margin-bottom:8px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff;font-size:16px', null, box);
  inp.type = 'password'; inp.placeholder = '•••••';
  const err = el('div', 'color:#f87171;font-size:12px;min-height:18px;margin-bottom:6px', '', box);
  const btn = el('button', 'width:100%', 'Открыть консоль', box); btn.className = 'btn-main';
  const check = () => {
    if (inp.value.trim() !== DEV_PASS) { err.textContent = '❌ Неверный пароль доступа'; return; }
    openDevPanel();
  };
  btn.onclick = check; inp.onkeydown = e => { if (e.key === 'Enter') check(); };
  setTimeout(() => inp.focus(), 50);
}

function openDevPanel() {
  const box = modal('🛠️ Консоль разработчика');
  const all = getU();
  const totalRep = Object.values(all).reduce((s, u) => s + ((u.reports || []).length), 0);

  el('div', 'font-size:12px;color:#94a3b8;margin:8px 0 12px', 'Выберите действие:', box);
  const list = el('div', 'display:flex;flex-direction:column;gap:8px', null, box);

  const bBuild = el('button', 'width:100%;padding:12px;background:linear-gradient(135deg,#059669,#10b981);font-size:14px', '🧱 Режим строителя (3D Мир)', list);
  bBuild.className = 'btn-main';
  bBuild.onclick = () => {
    localStorage.setItem('gc_dev_builder_v1', '1');
    location.href = 'world3d.html';
  };

  const bCoins = el('button', 'width:100%;padding:12px;background:#d97706;font-size:14px', '🪙 Выдать монеты', list);
  bCoins.className = 'btn-main'; bCoins.onclick = () => openDevGiveUser('coins');

  const bSpins = el('button', 'width:100%;padding:12px;background:#7c3aed;font-size:14px', '🎡 Выдать прокруты', list);
  bSpins.className = 'btn-main'; bSpins.onclick = () => openDevGiveUser('spins');

  const bCups = el('button', 'width:100%;padding:12px;background:#0284c7;font-size:14px', '🏆 Выдать кубки клану', list);
  bCups.className = 'btn-main'; bCups.onclick = () => openDevGiveClan();

  const bTitles = el('button', 'width:100%;padding:12px;background:#9333ea;font-size:14px', '🏷️ Выдать / Снять титул', list);
  bTitles.className = 'btn-main'; bTitles.onclick = () => openDevGiveTitle();

  const bRep = el('button', 'width:100%;padding:12px;background:#ea580c;font-size:14px', '🚩 Жалобы игроков (' + totalRep + ')', list);
  bRep.className = 'btn-main'; bRep.onclick = () => openDevReports();

  const bBan = el('button', 'width:100%;padding:12px;background:#dc2626;font-size:14px', '🔨 Бан / Разбан игрока', list);
  bBan.className = 'btn-main'; bBan.onclick = () => openDevBan();
}

function openDevGiveUser(type) {
  const isCoins = (type === 'coins');
  const box = modal(isCoins ? '🪙 Выдать монеты' : '🎡 Выдать прокруты');
  const nicks = Object.keys(getU());
  el('div', 'font-size:12px;color:#94a3b8;margin:10px 0 4px', 'Никнейм игрока (пусто — для Гостя):', box);
  const iNick = el('input', 'width:100%;padding:10px;margin-bottom:8px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff', null, box);
  iNick.placeholder = nicks.length ? 'Например: ' + nicks[0] : 'Никнейм аккаунта';
  if (user) iNick.value = user;
  el('div', 'font-size:12px;color:#94a3b8;margin-bottom:4px', isCoins ? 'Сколько монет выдать:' : 'Сколько прокрутов выдать:', box);
  const iAmt = el('input', 'width:100%;padding:10px;margin-bottom:10px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff;font-size:15px', null, box);
  iAmt.type = 'number'; iAmt.value = isCoins ? '500' : '5';
  const st = el('div', 'font-size:12px;min-height:20px;margin-bottom:8px;font-weight:700', '', box);
  const row = el('div', 'display:grid;grid-template-columns:1fr 2fr;gap:8px', null, box);
  const bBack = el('button', null, '← Назад', row); bBack.className = 'btn'; bBack.onclick = openDevPanel;
  const bGive = el('button', 'background:' + (isCoins ? '#d97706' : '#7c3aed'), 'Выдать', row); bGive.className = 'btn-main';
  bGive.onclick = () => {
    const target = iNick.value.trim(), val = Math.floor(Number(iAmt.value));
    if (!val) { st.style.color = '#f87171'; st.textContent = 'Введите число (не 0)'; return; }
    if (!target) {
      const k = isCoins ? 'gc_coins' : 'gc_w_spins';
      localStorage.setItem(k, String(Math.max(0, (Number(localStorage.getItem(k)) || 0) + val)));
      if (!user) applyUser(null);
      if (typeof updWheelDot === 'function') updWheelDot();
      st.style.color = '#34d399'; st.textContent = '✅ Выдано Гостю: ' + (val > 0 ? '+' : '') + val;
      return;
    }
    const users = getU();
    if (!users[target]) { st.style.color = '#f87171'; st.textContent = '❌ Игрок "' + target + '" не найден'; return; }
    if (isCoins) users[target].coins = Math.max(0, (Number(users[target].coins) || 0) + val);
    else users[target].wSpins = Math.max(0, (Number(users[target].wSpins) || 0) + val);
    setU(users);
    if (user === target) applyUser(user);
    if (typeof updWheelDot === 'function') updWheelDot();
    st.style.color = '#34d399'; st.textContent = '✅ Игроку ' + target + ' выдано: ' + (val > 0 ? '+' : '') + val;
  };
}

function openDevGiveClan() {
  const box = modal('🏆 Выдать кубки клану'), clanList = Object.values(getC());
  el('div', 'font-size:12px;color:#94a3b8;margin:10px 0 4px', 'Название или тег клана:', box);
  const iClan = el('input', 'width:100%;padding:10px;margin-bottom:8px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff', null, box);
  if (clanList.length) {
    const chips = el('div', 'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px', null, box);
    clanList.forEach(c => {
      const ch = el('button', 'font-size:11px;padding:4px 8px', '[' + c.tag + '] ' + c.name, chips);
      ch.className = 'btn'; ch.onclick = () => { iClan.value = c.name; };
    });
  }
  el('div', 'font-size:12px;color:#94a3b8;margin-bottom:4px', 'Сколько кубков добавить:', box);
  const iAmt = el('input', 'width:100%;padding:10px;margin-bottom:10px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff;font-size:15px', null, box);
  iAmt.type = 'number'; iAmt.value = '1000';
  const st = el('div', 'font-size:12px;min-height:20px;margin-bottom:8px;font-weight:700', '', box);
  const row = el('div', 'display:grid;grid-template-columns:1fr 2fr;gap:8px', null, box);
  const bBack = el('button', null, '← Назад', row); bBack.className = 'btn'; bBack.onclick = openDevPanel;
  const bGive = el('button', 'background:#0284c7', 'Добавить кубки', row); bGive.className = 'btn-main';
  bGive.onclick = () => {
    const q = iClan.value.trim().toLowerCase(), val = Math.floor(Number(iAmt.value));
    if (!q || !val) { st.style.color = '#f87171'; st.textContent = 'Заполните поля'; return; }
    const cs = getC();
    const found = Object.values(cs).find(c => c.name.toLowerCase() === q || c.tag.toLowerCase() === q);
    if (!found) { st.style.color = '#f87171'; st.textContent = '❌ Клан не найден'; return; }
    found.bonusCups = Math.max(0, (Number(found.bonusCups) || 0) + val);
    setC(cs); st.style.color = '#34d399'; st.textContent = '✅ Добавлено: +' + val + ' 🏆';
  };
}

function openDevGiveTitle() {
  const box = modal('🏷️ Выдать / Снять титул');
  const all = getU(), nicks = Object.keys(all);

  el('div', 'font-size:12px;color:#94a3b8;margin:10px 0 4px', 'Никнейм игрока:', box);
  const iNick = el('input', 'width:100%;padding:10px;margin-bottom:8px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff', null, box);
  if (user) iNick.value = user;

  if (nicks.length) {
    const chips = el('div', 'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px', null, box);
    nicks.forEach(n => {
      const ch = el('button', 'font-size:11px;padding:4px 8px', '👤 ' + n, chips);
      ch.className = 'btn'; ch.onclick = () => { iNick.value = n; };
    });
  }

  el('div', 'font-size:12px;color:#94a3b8;margin-bottom:4px', 'Выберите титул:', box);
  const selTitle = el('select', 'width:100%;padding:10px;margin-bottom:10px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff;font-size:14px', null, box);
  const listTitles = (typeof TITLES_LIST !== 'undefined') ? TITLES_LIST.filter(t => t.id !== 'none') : [];
  listTitles.forEach(t => {
    const o = document.createElement('option');
    o.value = t.id;
    o.textContent = t.tag + ' — ' + t.name + (t.devOnly ? ' (Dev)' : '');
    selTitle.appendChild(o);
  });

  const st = el('div', 'font-size:12px;min-height:20px;margin-bottom:8px;font-weight:700', '', box);
  const row = el('div', 'display:grid;grid-template-columns:1fr 1.2fr 1.2fr;gap:6px', null, box);
  const bBack = el('button', null, '← Назад', row); bBack.className = 'btn'; bBack.onclick = openDevPanel;
  const bGive = el('button', 'background:#9333ea', '🏷️ Выдать', row); bGive.className = 'btn-main';
  const bRemove = el('button', 'background:#dc2626', '🗑️ Снять', row); bRemove.className = 'btn-main';

  bGive.onclick = () => {
    const target = iNick.value.trim();
    const tid = selTitle.value;
    const tObj = listTitles.find(x => x.id === tid);
    if (!target || !tObj) { st.style.color = '#f87171'; st.textContent = '❌ Укажите игрока и титул'; return; }

    const users = getU();
    if (!users[target]) { st.style.color = '#f87171'; st.textContent = '❌ Игрок "' + target + '" не найден'; return; }

    const key = 'gc_titles_' + target;
    let data = { owned: ['none', 'newbie'], active: 'none' };
    try { data = Object.assign(data, users[target].titlesData || JSON.parse(localStorage.getItem(key) || 'null') || {}); } catch (e) {}

    if (!data.owned.includes(tid)) data.owned.push(tid);
    data.active = tid;
    localStorage.setItem(key, JSON.stringify(data));

    users[target].prefix = tObj.tag;
    users[target].prefixCol = tObj.col;
    users[target].titlesData = data;
    setU(users);

    if (user === target && typeof saveMyTitlesData === 'function') saveMyTitlesData(data);
    if (typeof saveToCloud === 'function') saveToCloud(true);

    st.style.color = '#34d399';
    st.textContent = '✅ Титул ' + tObj.tag + ' выдан игроку ' + target + '!';
  };

  bRemove.onclick = () => {
    const target = iNick.value.trim();
    const tid = selTitle.value;
    const tObj = listTitles.find(x => x.id === tid);
    if (!target || !tObj) { st.style.color = '#f87171'; st.textContent = '❌ Укажите игрока и титул'; return; }

    const users = getU();
    if (!users[target]) { st.style.color = '#f87171'; st.textContent = '❌ Игрок "' + target + '" не найден'; return; }

    const key = 'gc_titles_' + target;
    let data = { owned: ['none', 'newbie'], active: 'none' };
    try { data = Object.assign(data, users[target].titlesData || JSON.parse(localStorage.getItem(key) || 'null') || {}); } catch (e) {}

    data.owned = data.owned.filter(x => x !== tid);
    if (data.active === tid) data.active = 'none';
    localStorage.setItem(key, JSON.stringify(data));

    const actObj = (typeof TITLES_LIST !== 'undefined') ? TITLES_LIST.find(x => x.id === data.active) : null;
    users[target].prefix = actObj ? actObj.tag : '';
    users[target].prefixCol = actObj ? actObj.col : '#94a3b8';
    users[target].titlesData = data;
    setU(users);

    if (user === target && typeof saveMyTitlesData === 'function') saveMyTitlesData(data);
    if (typeof saveToCloud === 'function') saveToCloud(true);

    st.style.color = '#f87171';
    st.textContent = '🗑️ Титул ' + tObj.tag + ' снят с игрока ' + target;
  };
}

function openDevReports() {
  const box = modal('🚩 Жалобы игроков');
  const bBack = el('button', 'margin-top:8px;width:100%', '← Назад в консоль', box);
  bBack.className = 'btn'; bBack.onclick = openDevPanel;

  const list = el('div', null, null, box);
  list.className = 'm-list';

  const users = getU();
  const flagged = Object.keys(users).filter(n => (users[n].reports || []).length > 0);

  if (!flagged.length) {
    el('div', 'text-align:center;color:#94a3b8;padding:24px', '✅ Активных жалоб нет', list);
    return;
  }

  flagged.forEach(nick => {
    const reps = users[nick].reports || [];
    const card = el('div', 'background:#0f172a;border:1px solid #334155;border-radius:12px;padding:10px;margin-bottom:8px', null, list);
    const top = el('div', 'display:flex;justify-content:space-between;align-items:center;margin-bottom:6px', null, card);
    el('div', 'font-weight:800;font-size:14px;color:#f87171', '👤 ' + nick + ' (жалоб: ' + reps.length + ')', top);

    reps.forEach(r => {
      const item = el('div', 'font-size:12px;background:#090d16;padding:6px 8px;border-radius:8px;margin-bottom:4px;border-left:3px solid #ea580c', null, card);
      el('div', 'font-weight:700;color:#fbbf24', r.reason + ' • от ' + r.from, item);
      if (r.note) el('div', 'color:#cbd5e1;margin-top:2px', '«' + r.note + '»', item);
      if (r.date) el('div', 'color:#64748b;font-size:10px;margin-top:2px', r.date, item);
    });

    const acts = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px', null, card);
    const bGoBan = el('button', 'background:#dc2626;padding:6px;font-size:12px', '🔨 Забанить', acts);
    bGoBan.className = 'btn-main';
    bGoBan.onclick = () => openDevBan(nick, reps[reps.length - 1].reason);

    const bClear = el('button', 'padding:6px;font-size:12px', '🗑️ Очистить жалобы', acts);
    bClear.className = 'btn';
    bClear.onclick = () => {
      const uAll = getU();
      if (uAll[nick]) { delete uAll[nick].reports; setU(uAll); }
      openDevReports();
    };
  });
}

function openDevBan(preNick, preReason) {
  const box = modal('🔨 Бан / Разбан игрока'), all = getU(), nicks = Object.keys(all);
  el('div', 'font-size:12px;color:#94a3b8;margin:10px 0 4px', 'Никнейм игрока:', box);
  const iNick = el('input', 'width:100%;padding:10px;margin-bottom:8px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff', null, box);
  if (preNick) iNick.value = preNick;

  if (nicks.length) {
    const chips = el('div', 'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px', null, box);
    nicks.forEach(n => {
      const isB = !!all[n].banned && (!all[n].banUntil || all[n].banUntil > Date.now());
      const ch = el('button', 'font-size:11px;padding:4px 8px;' + (isB ? 'border-color:#ef4444;color:#f87171' : ''), (isB ? '🚫 ' : '👤 ') + n, chips);
      ch.className = 'btn'; ch.onclick = () => { iNick.value = n; };
    });
  }
  el('div', 'font-size:12px;color:#94a3b8;margin-bottom:4px', 'Срок блокировки:', box);
  const selTime = el('select', 'width:100%;padding:10px;margin-bottom:8px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff;font-size:14px', null, box);
  const times = [
    { label: '⏱️ На 10 минут', ms: 600000 },
    { label: '⏱️ На 1 час', ms: 3600000 },
    { label: '📅 На 1 день', ms: 86400000 },
    { label: '📅 На 7 дней', ms: 604800000 },
    { label: '🗓️ На 1 месяц (30 дней)', ms: 2592000000 },
    { label: '♾️ Навсегда', ms: 0 }
  ];
  times.forEach(t => { const o = document.createElement('option'); o.value = String(t.ms); o.textContent = t.label; selTime.appendChild(o); });

  el('div', 'font-size:12px;color:#94a3b8;margin-bottom:4px', 'Причина:', box);
  const iReason = el('input', 'width:100%;padding:10px;margin-bottom:10px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff', null, box);
  if (preReason) iReason.value = preReason;

  const st = el('div', 'font-size:12px;min-height:20px;margin-bottom:8px;font-weight:700', '', box);
  const row = el('div', 'display:grid;grid-template-columns:1fr 1.2fr 1.2fr;gap:6px', null, box);
  const bBack = el('button', null, '← Назад', row); bBack.className = 'btn'; bBack.onclick = openDevPanel;
  const bBan = el('button', 'background:#dc2626', '🔨 Забанить', row); bBan.className = 'btn-main';
  const bUnban = el('button', 'background:#10b981', '✅ Разбанить', row); bUnban.className = 'btn-main';

  bBan.onclick = () => {
    const target = iNick.value.trim(), users = getU();
    if (!target || !users[target]) { st.style.color = '#f87171'; st.textContent = '❌ Игрок не найден'; return; }
    const dur = Number(selTime.value);
    users[target].banned = true; users[target].banUntil = dur > 0 ? (Date.now() + dur) : 0;
    users[target].banReason = iReason.value.trim() || 'Нарушение правил портала';
    delete users[target].reports;
    setU(users);
    if (user === target && typeof logoutUser === 'function') logoutUser();
    st.style.color = '#f87171'; st.textContent = '🚫 Игрок ' + target + ' забанен!';
  };
  bUnban.onclick = () => {
    const target = iNick.value.trim(), users = getU();
    if (!target || !users[target]) { st.style.color = '#f87171'; st.textContent = '❌ Игрок не найден'; return; }
    delete users[target].banned; delete users[target].banUntil; delete users[target].banReason;
    setU(users); st.style.color = '#34d399'; st.textContent = '✅ Игрок ' + target + ' разбанен!';
  };
}
