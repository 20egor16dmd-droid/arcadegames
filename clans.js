const CKEY = 'gc_clans_v1';
const getC = () => { try { return JSON.parse(localStorage.getItem(CKEY)) || {}; } catch { return {}; } };
const setC = c => { try { localStorage.setItem(CKEY, JSON.stringify(c)); } catch {} };

// Очищаем старые кубки из Печеньки у всех игроков при загрузке
(function purgeCookieCups() {
  try {
    if (typeof getU === 'function' && typeof setU === 'function') {
      const all = getU();
      let changed = false;
      for (const nick in all) {
        if (all[nick] && all[nick].records && all[nick].records.cookie) {
          delete all[nick].records.cookie;
          changed = true;
        }
      }
      if (changed) setU(all);
    }
    const recs = JSON.parse(localStorage.getItem('gc_records') || '{}');
    if (recs.cookie) {
      delete recs.cookie;
      localStorage.setItem('gc_records', JSON.stringify(recs));
    }
  } catch (e) {}
})();

function getPlayerCups(u) {
  if (!u || !u.records) return 0;
  let sum = 0;
  for (const k in u.records) {
    if (k === 'cookie' || k === 'chess_elo') continue;
    const val = Number(u.records[k]) || 0;
    sum += (k === 'mines' ? val * 50 : val);
  }
  return sum;
}

function getClanCups(clan, allUsers) {
  if (!clan || !clan.members) return 0;
  const membersSum = clan.members.reduce((acc, nick) => acc + getPlayerCups(allUsers[nick]), 0);
  return membersSum + (Number(clan.bonusCups) || 0);
}

function updClanDot() {
  const dot = document.getElementById('c-dot');
  const me = getActNick();
  if (!dot || !me) return;
  const all = getU(), u = all[me], clans = getC();
  if (!u) { dot.style.display = 'none'; return; }
  const hasInvite = (u.clanInvites || []).length > 0;
  const myClan = u.clan && clans[u.clan];
  const hasJoinReq = myClan && myClan.owner === me && (myClan.joinReqs || []).length > 0;
  dot.style.display = (hasInvite || hasJoinReq) ? 'block' : 'none';
}

setInterval(updClanDot, 3000);

function openClans(tab = 'my') {
  const me = getActNick();
  const box = modal('🛡️ Кланы и Кубки');
  if (!me || !getU()[me]) {
    el('div', 'color:#f87171;padding:20px;text-align:center', 'Войдите в аккаунт, чтобы создавать кланы и вступать в них.', box);
    return;
  }

  const tabs = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px', null, box);
  const bMy = el('button', 'background:' + (tab === 'my' ? '#6366f1' : '#0f172a'), '🛡️ Мой клан', tabs);
  bMy.className = 'btn'; bMy.onclick = () => openClans('my');
  const bTop = el('button', 'background:' + (tab === 'top' ? '#6366f1' : '#0f172a'), '🏆 Таблица кланов', tabs);
  bTop.className = 'btn'; bTop.onclick = () => openClans('top');

  const body = el('div', null, null, box);
  body.className = 'm-list';
  const all = getU(), u = all[me], clans = getC();

  if (tab === 'top') {
    const list = Object.values(clans).map(c => ({ c, cups: getClanCups(c, all) })).sort((a, b) => b.cups - a.cups);
    if (!list.length) {
      el('div', 'text-align:center;color:#94a3b8;padding:20px', 'Пока нет ни одного клана', body);
      return;
    }
    list.forEach((item, i) => {
      const r = el('div', item.c.id === u.clan ? 'border-color:#6366f1' : '', null, body);
      r.className = 'row';
      const info = el('div', null, null, r);
      el('div', 'font-weight:800;font-size:14px', '#' + (i + 1) + ' [' + item.c.tag + '] ' + item.c.name, info);
      el('div', 'font-size:11px;color:#94a3b8', 'Глава: ' + item.c.owner + ' • Участников: ' + item.c.members.length, info);
      const right = el('div', 'display:flex;align-items:center;gap:8px', null, r);
      el('div', 'font-weight:900;color:#fbbf24;font-size:14px', '🏆 ' + item.cups, right);
      if (!u.clan) {
        const sent = (item.c.joinReqs || []).includes(me);
        const jb = el('button', 'padding:5px 9px;font-size:11px;background:' + (sent ? '#334155' : '#10b981'), sent ? 'Заявка подана' : 'Вступить', right);
        jb.className = 'btn-main';
        if (!sent) jb.onclick = () => {
          const cs = getC(); cs[item.c.id].joinReqs = [...new Set([...(cs[item.c.id].joinReqs || []), me])];
          setC(cs); openClans('top');
        };
      }
    });
    return;
  }
  (u.clanInvites || []).forEach(cid => {
    const invClan = clans[cid];
    if (!invClan) return;
    const r = el('div', 'border-color:#10b981', null, body); r.className = 'row';
    el('div', 'font-size:12px;font-weight:700', '📩 Приглашение в [' + invClan.tag + '] ' + invClan.name, r);
    const btns = el('div', 'display:flex;gap:5px', null, r);
    const yes = el('button', 'background:#10b981;padding:5px 9px', '✓', btns); yes.className = 'btn-main';
    yes.onclick = () => {
      const a = getU(), cs = getC();
      a[me].clanInvites = (a[me].clanInvites || []).filter(x => x !== cid);
      if (!a[me].clan && cs[cid]) { a[me].clan = cid; cs[cid].members = [...new Set([...cs[cid].members, me])]; }
      setU(a); setC(cs); updClanDot(); openClans('my');
    };
    const no = el('button', 'background:#ef4444;padding:5px 9px', '✕', btns); no.className = 'btn-main';
    no.onclick = () => {
      const a = getU(); a[me].clanInvites = (a[me].clanInvites || []).filter(x => x !== cid);
      setU(a); updClanDot(); openClans('my');
    };
  });

  if (!u.clan || !clans[u.clan]) {
    const card = el('div', 'background:#0f172a;border:1px solid #1e293b;border-radius:14px;padding:14px;margin-top:6px', null, body);
    el('div', 'font-weight:800;font-size:15px;margin-bottom:4px', 'Создать свой клан (500 🪙)', card);
    el('div', 'font-size:12px;color:#94a3b8;margin-bottom:10px', 'Твои кубки: 🏆 ' + getPlayerCups(u) + ' • Или подай заявку во вкладке «Таблица кланов»', card);
    const iName = el('input', 'width:100%;padding:9px;margin-bottom:8px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff', null, card);
    iName.placeholder = 'Название клана (от 3 до 18 символов)';
    const iTag = el('input', 'width:100%;padding:9px;margin-bottom:8px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff;text-transform:uppercase', null, card);
    iTag.maxLength = 4; iTag.placeholder = 'Тег клана (2-4 буквы, напр. PRO)';
    const err = el('div', 'color:#f87171;font-size:12px;min-height:18px;margin-bottom:6px', '', card);
    const cBtn = el('button', 'width:100%;background:' + ((Number(u.coins) || 0) >= 500 ? '#6366f1' : '#1e293b'), '🛡️ Создать клан за 500 🪙', card);
    cBtn.className = 'btn-main';
    cBtn.onclick = () => {
      const name = iName.value.trim(), tag = iTag.value.trim().toUpperCase();
      const a = getU(), cs = getC();
      if ((Number(a[me].coins) || 0) < 500) { err.textContent = 'Недостаточно монет (нужно 500 🪙)'; return; }
      if (name.length < 3 || tag.length < 2) { err.textContent = 'Укажите название (мин. 3) и тег (мин. 2)'; return; }
      if (Object.values(cs).some(x => x.name.toLowerCase() === name.toLowerCase())) { err.textContent = 'Такое название уже занято'; return; }
      const id = 'cl_' + Date.now();
      cs[id] = { id, name, tag, owner: me, members: [me], joinReqs: [], bonusCups: 0 };
      a[me].coins -= 500; a[me].clan = id;
      setC(cs); setU(a); applyUser(me); openClans('my');
    };
    return;
  }

  const mc = clans[u.clan];
  const head = el('div', 'background:#0f172a;border:1px solid #334155;border-radius:14px;padding:12px;margin-bottom:10px', null, body);
  el('div', 'font-size:17px;font-weight:900;color:#38bdf8', '[' + mc.tag + '] ' + mc.name, head);
  el('div', 'font-size:13px;color:#fbbf24;font-weight:800;margin-top:4px', 'Общие кубки клана: 🏆 ' + getClanCups(mc, all), head);

  if (mc.owner === me) {
    (mc.joinReqs || []).forEach(reqNick => {
      const r = el('div', 'border-color:#f59e0b', null, body); r.className = 'row';
      el('div', 'font-size:13px;font-weight:700', '🙋 Заявка: ' + reqNick + ' (🏆 ' + getPlayerCups(all[reqNick]) + ')', r);
      const btns = el('div', 'display:flex;gap:5px', null, r);
      const ok = el('button', 'background:#10b981;padding:5px 9px', '✓ Принять', btns); ok.className = 'btn-main';
      ok.onclick = () => {
        const a = getU(), cs = getC();
        cs[mc.id].joinReqs = cs[mc.id].joinReqs.filter(x => x !== reqNick);
        if (a[reqNick] && !a[reqNick].clan) { a[reqNick].clan = mc.id; cs[mc.id].members = [...new Set([...cs[mc.id].members, reqNick])]; }
        setU(a); setC(cs); updClanDot(); openClans('my');
      };
      const no = el('button', 'background:#ef4444;padding:5px 9px', '✕', btns); no.className = 'btn-main';
      no.onclick = () => {
        const cs = getC(); cs[mc.id].joinReqs = cs[mc.id].joinReqs.filter(x => x !== reqNick);
        setC(cs); updClanDot(); openClans('my');
      };
    });

    const invRow = el('div', 'display:flex;gap:6px;margin-bottom:10px', null, body);
    const iFriend = el('input', 'flex:1;padding:8px;border-radius:10px;border:1px solid #334155;background:#090d16;color:#fff', null, invRow);
    iFriend.placeholder = 'Ник друга для приглашения...';
    const invBtn = el('button', null, 'Пригласить', invRow); invBtn.className = 'btn-main';
    const invMsg = el('div', 'font-size:11px;min-height:16px;margin-bottom:6px;font-weight:700', '', body);
    invBtn.onclick = () => {
      const fn = iFriend.value.trim(), a = getU();
      if (!a[fn]) { invMsg.style.color = '#f87171'; invMsg.textContent = 'Игрок не найден'; return; }
      if (a[fn].clan) { invMsg.style.color = '#fbbf24'; invMsg.textContent = 'Игрок уже состоит в клане'; return; }
      a[fn].clanInvites = [...new Set([...(a[fn].clanInvites || []), mc.id])];
      setU(a); iFriend.value = ''; invMsg.style.color = '#34d399'; invMsg.textContent = '✅ Приглашение отправлено ' + fn;
    };
  }

  mc.members.map(n => ({ n, cups: getPlayerCups(all[n]) })).sort((a, b) => b.cups - a.cups).forEach(m => {
    const r = el('div', null, null, body); r.className = 'row';
    el('div', 'font-weight:700;font-size:13px', (m.n === mc.owner ? '👑 ' : '👤 ') + m.n, r);
    el('div', 'color:#fbbf24;font-weight:800;font-size:13px', '🏆 ' + m.cups, r);
  });

  const leaveBtn = el('button', 'width:100%;margin-top:8px;background:#7f1d1d;border-color:#ef4444', mc.owner === me ? '🗑️ Распустить клан' : '🚪 Покинуть клан', body);
  leaveBtn.className = 'btn';
  leaveBtn.onclick = () => {
    const a = getU(), cs = getC();
    if (mc.owner === me) {
      mc.members.forEach(n => { if (a[n]) delete a[n].clan; });
      delete cs[mc.id];
    } else {
      cs[mc.id].members = cs[mc.id].members.filter(x => x !== me);
      delete a[me].clan;
    }
    setU(a); setC(cs); updClanDot(); openClans('my');
  };
}
