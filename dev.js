const DEV_PASS = '44211';

function openDevAuth() {
  const box = modal('🔒 Доступ разработчика');
  el('div', 'font-size:12px;color:#94a3b8;margin:10px 0 6px', 'Введите код доступа:', box);
  const inp = el('input', 'width:100%;padding:10px;margin-bottom:8px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff;font-size:16px', null, box);
  inp.type = 'password';
  inp.placeholder = '•••••';

  const err = el('div', 'color:#f87171;font-size:12px;min-height:18px;margin-bottom:6px', '', box);
  const btn = el('button', 'width:100%', 'Открыть консоль', box);
  btn.className = 'btn-main';

  const check = () => {
    if (inp.value.trim() !== DEV_PASS) {
      err.textContent = '❌ Неверный пароль доступа';
      return;
    }
    openDevPanel();
  };
  btn.onclick = check;
  inp.onkeydown = e => { if (e.key === 'Enter') check(); };
  setTimeout(() => inp.focus(), 50);
}

function openDevPanel() {
  const box = modal('🛠️ Консоль разработчика');
  el('div', 'font-size:12px;color:#94a3b8;margin:8px 0 12px', 'Выберите действие:', box);

  const list = el('div', 'display:flex;flex-direction:column;gap:8px', null, box);

  const bCoins = el('button', 'width:100%;padding:12px;background:#d97706;font-size:14px', '🪙 Выдать монеты', list);
  bCoins.className = 'btn-main';
  bCoins.onclick = () => openDevGiveUser('coins');

  const bSpins = el('button', 'width:100%;padding:12px;background:#7c3aed;font-size:14px', '🎡 Выдать прокруты', list);
  bSpins.className = 'btn-main';
  bSpins.onclick = () => openDevGiveUser('spins');

  const bCups = el('button', 'width:100%;padding:12px;background:#0284c7;font-size:14px', '🏆 Выдать кубки клану', list);
  bCups.className = 'btn-main';
  bCups.onclick = () => openDevGiveClan();

  const bBan = el('button', 'width:100%;padding:12px;background:#dc2626;font-size:14px', '🔨 Бан / Разбан игрока', list);
  bBan.className = 'btn-main';
  bBan.onclick = () => openDevBan();
}

function openDevGiveUser(type) {
  const isCoins = (type === 'coins');
  const box = modal(isCoins ? '🪙 Выдать монеты' : '🎡 Выдать прокруты');
  const all = getU();
  const nicks = Object.keys(all);

  el('div', 'font-size:12px;color:#94a3b8;margin:10px 0 4px', 'Никнейм игрока (пусто — для Гостя):', box);
  const iNick = el('input', 'width:100%;padding:10px;margin-bottom:8px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff', null, box);
  iNick.placeholder = nicks.length ? 'Например: ' + nicks[0] : 'Никнейм аккаунта';
  if (user) iNick.value = user;

  el('div', 'font-size:12px;color:#94a3b8;margin-bottom:4px', isCoins ? 'Сколько монет выдать:' : 'Сколько прокрутов выдать:', box);
  const iAmt = el('input', 'width:100%;padding:10px;margin-bottom:10px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff;font-size:15px', null, box);
  iAmt.type = 'number';
  iAmt.value = isCoins ? '500' : '5';

  const st = el('div', 'font-size:12px;min-height:20px;margin-bottom:8px;font-weight:700', '', box);
  const row = el('div', 'display:grid;grid-template-columns:1fr 2fr;gap:8px', null, box);

  const bBack = el('button', null, '← Назад', row);
  bBack.className = 'btn';
  bBack.onclick = openDevPanel;

  const bGive = el('button', 'background:' + (isCoins ? '#d97706' : '#7c3aed'), 'Выдать', row);
  bGive.className = 'btn-main';

  bGive.onclick = () => {
    const target = iNick.value.trim();
    const val = Math.floor(Number(iAmt.value));
    if (!val) {
      st.style.color = '#f87171';
      st.textContent = 'Введите число (не 0)';
      return;
    }

    if (!target) {
      if (isCoins) {
        const cur = Math.max(0, (Number(localStorage.getItem('gc_coins')) || 0) + val);
        localStorage.setItem('gc_coins', String(cur));
      } else {
        const cur = Math.max(0, (Number(localStorage.getItem('gc_w_spins')) || 0) + val);
        localStorage.setItem('gc_w_spins', String(cur));
      }
      if (!user) applyUser(null);
      if (typeof updWheelDot === 'function') updWheelDot();
      st.style.color = '#34d399';
      st.textContent = '✅ Выдано Гостю: ' + (val > 0 ? '+' : '') + val + (isCoins ? ' 🪙' : ' 🎡');
      return;
    }

    const users = getU();
    if (!users[target]) {
      st.style.color = '#f87171';
      st.textContent = '❌ Игрок "' + target + '" не найден';
      return;
    }

    if (isCoins) {
      users[target].coins = Math.max(0, (Number(users[target].coins) || 0) + val);
    } else {
      users[target].wSpins = Math.max(0, (Number(users[target].wSpins) || 0) + val);
    }
    setU(users);

    if (user === target) applyUser(user);
    if (typeof updWheelDot === 'function') updWheelDot();

    st.style.color = '#34d399';
    st.textContent = '✅ Игроку ' + target + ' выдано: ' + (val > 0 ? '+' : '') + val + (isCoins ? ' 🪙' : ' 🎡');
  };
}
function openDevGiveClan() {
  const box = modal('🏆 Выдать кубки клану');
  const clans = getC();
  const clanList = Object.values(clans);

  el('div', 'font-size:12px;color:#94a3b8;margin:10px 0 4px', 'Название или тег клана:', box);
  const iClan = el('input', 'width:100%;padding:10px;margin-bottom:8px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff', null, box);
  iClan.placeholder = clanList.length ? 'Например: ' + clanList[0].name : 'Название клана';

  if (clanList.length) {
    const chips = el('div', 'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px', null, box);
    clanList.forEach(c => {
      const ch = el('button', 'font-size:11px;padding:4px 8px', '[' + c.tag + '] ' + c.name, chips);
      ch.className = 'btn';
      ch.onclick = () => { iClan.value = c.name; };
    });
  }

  el('div', 'font-size:12px;color:#94a3b8;margin-bottom:4px', 'Сколько кубков добавить:', box);
  const iAmt = el('input', 'width:100%;padding:10px;margin-bottom:10px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff;font-size:15px', null, box);
  iAmt.type = 'number';
  iAmt.value = '1000';

  const st = el('div', 'font-size:12px;min-height:20px;margin-bottom:8px;font-weight:700', '', box);
  const row = el('div', 'display:grid;grid-template-columns:1fr 2fr;gap:8px', null, box);

  const bBack = el('button', null, '← Назад', row);
  bBack.className = 'btn';
  bBack.onclick = openDevPanel;

  const bGive = el('button', 'background:#0284c7', 'Добавить кубки', row);
  bGive.className = 'btn-main';

  bGive.onclick = () => {
    const q = iClan.value.trim().toLowerCase();
    const val = Math.floor(Number(iAmt.value));
    if (!q) {
      st.style.color = '#f87171';
      st.textContent = 'Введите название клана';
      return;
    }
    if (!val) {
      st.style.color = '#f87171';
      st.textContent = 'Введите количество кубков';
      return;
    }

    const cs = getC();
    const found = Object.values(cs).find(c => c.name.toLowerCase() === q || c.tag.toLowerCase() === q);
    if (!found) {
      st.style.color = '#f87171';
      st.textContent = '❌ Клан "' + iClan.value.trim() + '" не найден';
      return;
    }

    found.bonusCups = Math.max(0, (Number(found.bonusCups) || 0) + val);
    setC(cs);

    st.style.color = '#34d399';
    st.textContent = '✅ Клану [' + found.tag + '] ' + found.name + ' добавлено: ' + (val > 0 ? '+' : '') + val + ' 🏆';
  };
}

function openDevBan() {
  const box = modal('🔨 Бан / Разбан игрока');
  const all = getU();
  const nicks = Object.keys(all);

  el('div', 'font-size:12px;color:#94a3b8;margin:10px 0 4px', 'Никнейм игрока:', box);
  const iNick = el('input', 'width:100%;padding:10px;margin-bottom:8px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff', null, box);
  iNick.placeholder = 'Введите никнейм...';

  if (nicks.length) {
    const chips = el('div', 'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px', null, box);
    nicks.forEach(n => {
      const isB = !!all[n].banned && (!all[n].banUntil || all[n].banUntil > Date.now());
      const ch = el('button', 'font-size:11px;padding:4px 8px;' + (isB ? 'border-color:#ef4444;color:#f87171' : ''), (isB ? '🚫 ' : '👤 ') + n, chips);
      ch.className = 'btn';
      ch.onclick = () => { iNick.value = n; };
    });
  }

  el('div', 'font-size:12px;color:#94a3b8;margin-bottom:4px', 'Срок блокировки:', box);
  const selTime = el('select', 'width:100%;padding:10px;margin-bottom:8px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff;font-size:14px', null, box);
  const times = [
    { label: '⏱️ На 10 минут', ms: 10 * 60 * 1000 },
    { label: '⏱️ На 1 час', ms: 60 * 60 * 1000 },
    { label: '📅 На 1 день (24 часа)', ms: 24 * 60 * 60 * 1000 },
    { label: '📅 На 7 дней', ms: 7 * 24 * 60 * 60 * 1000 },
    { label: '🗓️ На 1 месяц (30 дней)', ms: 30 * 24 * 60 * 60 * 1000 },
    { label: '♾️ Навсегда', ms: 0 }
  ];
  times.forEach(t => {
    const opt = document.createElement('option');
    opt.value = String(t.ms);
    opt.textContent = t.label;
    selTime.appendChild(opt);
  });

  el('div', 'font-size:12px;color:#94a3b8;margin-bottom:4px', 'Причина бана (покажется игроку):', box);
  const iReason = el('input', 'width:100%;padding:10px;margin-bottom:10px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff', null, box);
  iReason.placeholder = 'Например: Читы / Нарушение правил';

  const st = el('div', 'font-size:12px;min-height:20px;margin-bottom:8px;font-weight:700', '', box);
  const row = el('div', 'display:grid;grid-template-columns:1fr 1.2fr 1.2fr;gap:6px', null, box);

  const bBack = el('button', null, '← Назад', row);
  bBack.className = 'btn';
  bBack.onclick = openDevPanel;

  const bBan = el('button', 'background:#dc2626', '🔨 Забанить', row);
  bBan.className = 'btn-main';

  const bUnban = el('button', 'background:#10b981', '✅ Разбанить', row);
  bUnban.className = 'btn-main';

  bBan.onclick = () => {
    const target = iNick.value.trim();
    const users = getU();
    if (!target || !users[target]) {
      st.style.color = '#f87171';
      st.textContent = '❌ Игрок не найден';
      return;
    }
    const dur = Number(selTime.value);
    users[target].banned = true;
    users[target].banUntil = dur > 0 ? (Date.now() + dur) : 0;
    users[target].banReason = iReason.value.trim() || 'Нарушение правил портала';
    setU(users);
    if (user === target && typeof logoutUser === 'function') logoutUser();
    const timeText = selTime.options[selTime.selectedIndex].text.replace(/^[^\s]+\s/, '');
    st.style.color = '#f87171';
    st.textContent = '🚫 Игрок ' + target + ' забанен (' + timeText + ')!';
  };

  bUnban.onclick = () => {
    const target = iNick.value.trim();
    const users = getU();
    if (!target || !users[target]) {
      st.style.color = '#f87171';
      st.textContent = '❌ Игрок не найден';
      return;
    }
    delete users[target].banned;
    delete users[target].banUntil;
    delete users[target].banReason;
    setU(users);
    st.style.color = '#34d399';
    st.textContent = '✅ Игрок ' + target + ' разбанен!';
  };
}
