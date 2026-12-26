const GAME_TITLES = {
  'index.html': 'В меню', 'snake.html': 'Змейку', 'arkanoid.html': 'Арканоид',
  'flappy.html': 'Прыгуна', 'g2048.html': '2048', 'space.html': 'Космос',
  'mines.html': 'Сапёра', 'tetris.html': 'Тетрис', 'pong.html': 'Пинг-Понг', 'catcher.html': 'Ловца'
};

function getActNick() {
  return (typeof user !== 'undefined' && user) ? user : localStorage.getItem('gc_active_user_v1');
}

function updatePresence(offline = false) {
  const me = getActNick();
  if (!me) return;
  const all = getU();
  if (!all[me]) return;
  const page = location.pathname.split('/').pop() || 'index.html';
  all[me].lastSeen = Date.now();
  all[me].online = !offline;
  all[me].act = offline ? '' : (GAME_TITLES[page] || 'В меню');
  setU(all);
  updFriendDot();
}

function formatStatus(u) {
  if (!u || !u.lastSeen) return { txt: '⚫ Не в сети', on: false };
  const diff = Date.now() - u.lastSeen;
  if (u.online && diff < 12000) {
    const label = u.act === 'В меню' ? '🟢 В сети (в меню)' : '🎮 Играет в ' + u.act;
    return { txt: label, on: true };
  }
  const mins = Math.max(1, Math.floor(diff / 60000));
  if (mins < 60) return { txt: '⚫ Не в сети ' + mins + ' мин.', on: false };
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return { txt: '⚫ Не в сети ' + hrs + ' ч.', on: false };
  return { txt: '⚫ Не в сети ' + Math.floor(hrs / 24) + ' дн.', on: false };
}

function updFriendDot() {
  const dot = document.getElementById('f-dot');
  const me = getActNick();
  if (!dot || !me) return;
  const u = getU()[me];
  if (!u) { dot.style.display = 'none'; return; }
  const hasReq = (u.reqs || []).length > 0;
  const hasUnread = Object.values(u.unread || {}).some(v => v > 0);
  dot.style.display = (hasReq || hasUnread) ? 'block' : 'none';
}

setInterval(() => updatePresence(false), 3000);
window.addEventListener('beforeunload', () => updatePresence(true));
updatePresence(false);
let chatTimer = null;

function openFriends() {
  clearInterval(chatTimer);
  const me = getActNick();
  const box = modal('👥 Друзья и чат');
  if (!me || !getU()[me]) {
    el('div', 'color:#f87171;padding:20px;text-align:center', 'Войдите в аккаунт, чтобы добавлять друзей и общаться.', box);
    return;
  }

  const addRow = el('div', 'display:flex;gap:8px;margin:10px 0', null, box);
  const inp = el('input', 'flex:1;padding:9px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff', null, addRow);
  inp.placeholder = 'Никнейм друга...';
  const addBtn = el('button', null, '➕ Добавить', addRow);
  addBtn.className = 'btn-main';
  const msgEl = el('div', 'font-size:12px;min-height:18px;margin-bottom:6px;font-weight:700', '', box);

  addBtn.onclick = () => {
    const target = inp.value.trim();
    const all = getU();
    if (!target || !all[target]) { msgEl.style.color = '#f87171'; msgEl.textContent = '❌ Игрок не найден'; return; }
    if (target === me) { msgEl.style.color = '#f87171'; msgEl.textContent = 'Нельзя добавить самого себя'; return; }
    all[me].friends = all[me].friends || [];
    if (all[me].friends.includes(target)) { msgEl.style.color = '#fbbf24'; msgEl.textContent = 'Вы уже друзья!'; return; }
    all[target].reqs = all[target].reqs || [];
    if (!all[target].reqs.includes(me)) all[target].reqs.push(me);
    setU(all);
    inp.value = '';
    msgEl.style.color = '#34d399';
    msgEl.textContent = '✅ Приглашение отправлено игроку ' + target;
  };

  const list = el('div', null, null, box);
  list.className = 'm-list';
  const all = getU(), u = all[me];

  (u.reqs || []).forEach(sender => {
    const r = el('div', 'border-color:#6366f1', null, list);
    r.className = 'row';
    el('div', 'font-size:13px;font-weight:700', '📩 Заявка от ' + sender, r);
    const btns = el('div', 'display:flex;gap:6px', null, r);
    const yes = el('button', 'background:#10b981;padding:6px 10px', '✓ Принять', btns);
    yes.className = 'btn-main';
    yes.onclick = () => {
      const a = getU();
      a[me].reqs = (a[me].reqs || []).filter(x => x !== sender);
      a[me].friends = [...new Set([...(a[me].friends || []), sender])];
      if (a[sender]) a[sender].friends = [...new Set([...(a[sender].friends || []), me])];
      setU(a); updFriendDot(); openFriends();
    };
    const no = el('button', 'background:#ef4444;padding:6px 10px', '✕', btns);
    no.className = 'btn-main';
    no.onclick = () => {
      const a = getU();
      a[me].reqs = (a[me].reqs || []).filter(x => x !== sender);
      setU(a); updFriendDot(); openFriends();
    };
  });

  const friends = u.friends || [];
  if (!friends.length && !(u.reqs || []).length) {
    el('div', 'text-align:center;color:#94a3b8;padding:20px;font-size:13px', 'Список друзей пуст. Введите ник выше!', list);
    return;
  }

  friends.forEach(fn => {
    const fu = all[fn];
    if (!fu) return;
    const st = formatStatus(fu);
    const unread = (u.unread && u.unread[fn]) || 0;
    const r = el('div', null, null, list);
    r.className = 'row';
    const info = el('div', null, null, r);
    el('div', 'font-weight:800;font-size:14px', '👤 ' + fn + (unread ? ' 🔴 +' + unread : ''), info);
    el('div', 'font-size:11px;margin-top:2px;color:' + (st.on ? '#34d399' : '#94a3b8'), st.txt, info);
    const chatBtn = el('button', 'background:#3b82f6;padding:7px 12px', '💬 Чат', r);
    chatBtn.className = 'btn-main';
    chatBtn.onclick = () => openChat(fn);
  });
}

function openChat(friendNick) {
  clearInterval(chatTimer);
  const me = getActNick();
  const box = modal('💬 Чат с ' + friendNick);
  const chatKey = 'gc_chat_' + [me, friendNick].sort().join('_');

  const stBar = el('div', 'font-size:12px;margin:4px 0 8px;font-weight:700', '', box);
  const msgsBox = el('div', 'height:230px;overflow-y:auto;background:#090d16;border:1px solid #1e293b;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:6px', null, box);

  const sendRow = el('div', 'display:flex;gap:8px;margin-top:10px', null, box);
  const inp = el('input', 'flex:1;padding:9px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff', null, sendRow);
  inp.placeholder = 'Сообщение...';
  const sendBtn = el('button', null, '➤', sendRow);
  sendBtn.className = 'btn-main';

  const backBtn = el('button', 'margin-top:8px;width:100%', '← К списку друзей', box);
  backBtn.className = 'btn';
  backBtn.onclick = () => { clearInterval(chatTimer); openFriends(); };

  let lastCount = -1;
  function renderChat() {
    if (!document.body.contains(msgsBox)) return clearInterval(chatTimer);
    const all = getU();
    if (all[me] && all[me].unread && all[me].unread[friendNick]) {
      all[me].unread[friendNick] = 0; setU(all); updFriendDot();
    }
    const st = formatStatus(all[friendNick]);
    stBar.style.color = st.on ? '#34d399' : '#94a3b8';
    stBar.textContent = st.txt;

    const msgs = JSON.parse(localStorage.getItem(chatKey) || '[]');
    if (msgs.length === lastCount) return;
    lastCount = msgs.length;
    msgsBox.replaceChildren();
    if (!msgs.length) {
      el('div', 'color:#64748b;font-size:12px;text-align:center;margin:auto', 'Напишите первое сообщение!', msgsBox);
      return;
    }
    msgs.forEach(m => {
      const isMe = m.from === me;
      const b = el('div', 'max-width:80%;padding:8px 11px;border-radius:12px;font-size:13px;align-self:' + (isMe ? 'flex-end;background:#4f46e5' : 'flex-start;background:#1e293b'), null, msgsBox);
      el('div', null, m.text, b);
      el('div', 'font-size:9px;opacity:0.7;text-align:right;margin-top:2px', m.time, b);
    });
    msgsBox.scrollTop = msgsBox.scrollHeight;
  }

  function sendMsg() {
    const txt = inp.value.trim();
    if (!txt) return;
    const msgs = JSON.parse(localStorage.getItem(chatKey) || '[]');
    const now = new Date(), t = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    msgs.push({ from: me, text: txt, time: t });
    localStorage.setItem(chatKey, JSON.stringify(msgs.slice(-60)));

    const all = getU();
    if (all[friendNick]) {
      all[friendNick].unread = all[friendNick].unread || {};
      all[friendNick].unread[me] = (all[friendNick].unread[me] || 0) + 1;
      setU(all);
    }
    inp.value = '';
    renderChat();
  }

  sendBtn.onclick = sendMsg;
  inp.onkeydown = e => { if (e.key === 'Enter') sendMsg(); };
  renderChat();
  chatTimer = setInterval(renderChat, 1500);
}
