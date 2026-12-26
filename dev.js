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
  const all = getU();
  const nicks = Object.keys(all);

  el('div', 'font-size:12px;color:#94a3b8;margin:10px 0 4px', 'Никнейм игрока (оставь пустым для Гостя):', box);
  const iNick = el('input', 'width:100%;padding:10px;margin-bottom:8px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff', null, box);
  iNick.placeholder = nicks.length ? 'Зарегистрированы: ' + nicks.join(', ') : 'Никнейм аккаунта';
  if (user) iNick.value = user;

  el('div', 'font-size:12px;color:#94a3b8;margin-bottom:4px', 'Количество (монет или прокрутов):', box);
  const iAmt = el('input', 'width:100%;padding:10px;margin-bottom:10px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff;font-size:15px', null, box);
  iAmt.type = 'number';
  iAmt.value = '100';

  const st = el('div', 'font-size:12px;min-height:20px;margin-bottom:8px;font-weight:700', '', box);
  const row = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:8px', null, box);
  const bCoins = el('button', 'background:#d97706', '🪙 Выдать монеты', row);
  bCoins.className = 'btn-main';
  const bSpins = el('button', 'background:#7c3aed', '🎡 Выдать прокруты', row);
  bSpins.className = 'btn-main';

  function give(type) {
    const target = iNick.value.trim();
    const val = Math.floor(Number(iAmt.value));
    if (!val || val === 0) {
      st.style.color = '#f87171';
      st.textContent = 'Введите число больше 0';
      return;
    }

    if (!target) {
      if (type === 'coins') {
        const cur = Math.max(0, (Number(localStorage.getItem('gc_coins')) || 0) + val);
        localStorage.setItem('gc_coins', String(cur));
      } else {
        const cur = Math.max(0, (Number(localStorage.getItem('gc_w_spins')) || 0) + val);
        localStorage.setItem('gc_w_spins', String(cur));
      }
      if (!user) applyUser(null);
      if (typeof updWheelDot === 'function') updWheelDot();
      st.style.color = '#34d399';
      st.textContent = '✅ Выдано Гостю: +' + val + (type === 'coins' ? ' 🪙' : ' 🎡');
      return;
    }

    const users = getU();
    if (!users[target]) {
      st.style.color = '#f87171';
      st.textContent = '❌ Игрок "' + target + '" не найден';
      return;
    }

    if (type === 'coins') {
      users[target].coins = Math.max(0, (Number(users[target].coins) || 0) + val);
    } else {
      users[target].wSpins = Math.max(0, (Number(users[target].wSpins) || 0) + val);
    }
    setU(users);

    if (user === target) applyUser(user);
    if (typeof updWheelDot === 'function') updWheelDot();

    st.style.color = '#34d399';
    st.textContent = '✅ Игроку ' + target + ' выдано: +' + val + (type === 'coins' ? ' 🪙' : ' 🎡');
  }

  bCoins.onclick = () => give('coins');
  bSpins.onclick = () => give('spins');
}
