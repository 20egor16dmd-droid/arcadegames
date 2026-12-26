function findPlayerClan(nick, u) {
  let cId = u.clan || u.clanId || u.clanName;
  let allClans = (typeof getC === 'function') ? getC() : null;

  if (!allClans) {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.toLowerCase().includes('clan')) {
        try {
          const parsed = JSON.parse(localStorage.getItem(k));
          if (parsed && typeof parsed === 'object') { allClans = parsed; break; }
        } catch (e) {}
      }
    }
  }

  if (allClans) {
    const list = Array.isArray(allClans) ? allClans : Object.values(allClans);
    for (const c of list) {
      if (!c || typeof c !== 'object') continue;
      const members = Array.isArray(c.members) ? c.members : (c.members ? Object.keys(c.members) : []);
      if ((cId && (c.id === cId || c.name === cId || c.tag === cId)) || c.leader === nick || c.owner === nick || members.includes(nick)) {
        const isLeader = (c.leader === nick || c.owner === nick);
        const tag = c.tag ? '[' + c.tag + '] ' : '';
        const name = c.name || c.title || cId || 'Без названия';
        return tag + name + (isLeader ? ' (👑 Глава)' : '');
      }
    }
  }
  return cId ? String(cId) : 'Нет клана';
}

function openReportModal(targetNick) {
  const box = modal('🚩 Жалоба на ' + targetNick);
  el('div', 'font-size:12px;color:#94a3b8;margin:8px 0 4px', 'Выберите причину жалобы:', box);

  const sel = el('select', 'width:100%;padding:10px;margin-bottom:8px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff;font-size:14px', null, box);
  [
    '🤬 Оскорбления / Грубость',
    '🎮 Нечестная игра / Накрутка очков',
    '🐞 Использование ошибок игры',
    '📢 Спам / Реклама',
    '🚫 Неподходящий ник или название клана',
    '⚠️ Другое нарушение правил'
  ].forEach(r => {
    const o = document.createElement('option');
    o.value = r; o.textContent = r;
    sel.appendChild(o);
  });

  el('div', 'font-size:12px;color:#94a3b8;margin-bottom:4px', 'Комментарий (необязательно):', box);
  const inp = el('input', 'width:100%;padding:10px;margin-bottom:10px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff', null, box);
  inp.placeholder = 'Опишите подробнее, что произошло...';

  const st = el('div', 'font-size:12px;min-height:18px;margin-bottom:8px;font-weight:700', '', box);
  const row = el('div', 'display:grid;grid-template-columns:1fr 2fr;gap:8px', null, box);

  const bBack = el('button', null, '← Назад', row);
  bBack.className = 'btn'; bBack.onclick = () => openProfileSearch(targetNick);

  const bSend = el('button', 'background:#dc2626', '🚩 Отправить жалобу', row);
  bSend.className = 'btn-main';

  bSend.onclick = () => {
    const users = getU();
    if (!users[targetNick]) return;
    users[targetNick].reports = users[targetNick].reports || [];
    users[targetNick].reports.push({
      from: user || 'Гость',
      reason: sel.value,
      note: inp.value.trim(),
      date: new Date().toLocaleString('ru-RU')
    });
    setU(users);
    st.style.color = '#34d399';
    st.textContent = '✅ Жалоба отправлена администрации!';
    bSend.disabled = true;
    setTimeout(() => openProfileSearch(targetNick), 1200);
  };
}

function openProfileSearch(preNick) {
  const box = modal('🔍 Просмотр аккаунта');
  const all = getU();
  const nicks = Object.keys(all);

  el('div', 'font-size:12px;color:#94a3b8;margin:8px 0 4px', 'Введите никнейм игрока:', box);

  const row = el('div', 'display:flex;gap:8px;margin-bottom:8px', null, box);
  const inp = el('input', 'flex:1;padding:10px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff', null, row);
  inp.placeholder = nicks.length ? 'Например: ' + nicks[0] : 'Никнейм';
  if (preNick) inp.value = preNick;
  else if (user) inp.value = user;

  const btn = el('button', null, 'Найти', row);
  btn.className = 'btn-main';

  if (nicks.length) {
    const chips = el('div', 'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px', null, box);
    nicks.forEach(n => {
      const ch = el('button', 'font-size:11px;padding:4px 9px', '👤 ' + n, chips);
      ch.className = 'btn';
      ch.onclick = () => { inp.value = n; showUserStats(n); };
    });
  }

  const out = el('div', 'overflow-y:auto;padding-right:4px', null, box);

  function showUserStats(target) {
    out.replaceChildren();
    const nick = target.trim();
    const users = getU();
    const u = users[nick];

    if (!nick || !u) {
      el('div', 'color:#f87171;font-size:13px;padding:12px;text-align:center', '❌ Аккаунт «' + nick + '» не найден', out);
      return;
    }

    const skinObj = SKINS.find(s => s.id === (u.eq || 'default')) || SKINS[0];
    const clanText = findPlayerClan(nick, u);

    const head = el('div', 'background:#0f172a;border:1px solid #1e293b;border-radius:14px;padding:12px;margin-bottom:10px', null, out);
    el('div', 'font-size:16px;font-weight:900;color:#38bdf8;margin-bottom:8px', '👤 ' + nick + (nick === user ? ' (Вы)' : ''), head);

    const stats = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:13px;font-weight:700', null, head);
    el('div', 'color:#fde047', '🪙 Монеты: ' + (Number(u.coins) || 0), stats);
    el('div', 'color:#c084fc', '🎡 Прокруты: ' + (Number(u.wSpins) || 0), stats);
    el('div', 'color:#34d399', '💡 Подсказки: ' + (Number(u.hints) || 0), stats);
    el('div', 'color:#e2e8f0', '🎨 Скин: ' + skinObj.n, stats);
    el('div', 'color:#38bdf8;grid-column:span 2;margin-top:2px', '🛡️ Клан: ' + clanText, stats);

    if (nick !== user) {
      const repBtn = el('button', 'width:100%;margin-top:10px;background:#7f1d1d;border:1px solid #ef4444;color:#fecaca;padding:8px;border-radius:10px;font-weight:700;font-size:12px;cursor:pointer', '🚩 Пожаловаться на игрока', head);
      repBtn.onclick = () => openReportModal(nick);
    }

    el('div', 'font-size:12px;color:#94a3b8;font-weight:700;margin:8px 0 6px', '🏆 Рекорды в играх:', out);
    const recs = u.records || {};
    GAMES.forEach(g => {
      const r = el('div', null, null, out);
      r.className = 'row';
      el('div', 'font-weight:700;font-size:13px', g.i + ' ' + g.t, r);
      el('div', 'font-weight:800;color:#fbbf24', String(Number(recs[g.id]) || 0), r);
    });
  }

  btn.onclick = () => showUserStats(inp.value);
  inp.onkeydown = e => { if (e.key === 'Enter') showUserStats(inp.value); };
  if (inp.value) showUserStats(inp.value);
}
