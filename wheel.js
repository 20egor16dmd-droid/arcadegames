const SECTORS = [
  { label: '10 🪙', type: 'coins', val: 10, w: 28, col: '#334155' },
  { label: '15 🪙', type: 'coins', val: 15, w: 22, col: '#1e3a8a' },
  { label: '25 🪙', type: 'coins', val: 25, w: 16, col: '#065f46' },
  { label: '50 🪙', type: 'coins', val: 50, w: 12, col: '#b45309' },
  { label: '💡 Сапёр', type: 'hint', val: 1, w: 9,  col: '#0e7490' },
  { label: '100 🪙', type: 'coins', val: 100, w: 6, col: '#be185d' },
  { label: '+2 🎡', type: 'spins', val: 2,  w: 4,  col: '#7c3aed' },
  { label: '250 🪙', type: 'coins', val: 250, w: 2.2, col: '#991b1b' },
  { label: '500 🪙', type: 'coins', val: 500, w: 0.8, col: '#ca8a04' }
];

let wheelAng = 0, spinning = false, wTimer = null;

function getWheelState() {
  const today = new Date().toISOString().slice(0, 10);
  if (user && getU()[user]) {
    const u = getU()[user];
    if (u.wDay !== today) {
      const all = getU();
      all[user].wDay = today;
      all[user].wSpins = (Number(all[user].wSpins) || 0) + 1;
      setU(all);
    }
    return Number(getU()[user].wSpins) || 0;
  } else {
    if (localStorage.getItem('gc_w_day') !== today) {
      localStorage.setItem('gc_w_day', today);
      const cur = (Number(localStorage.getItem('gc_w_spins')) || 0) + 1;
      localStorage.setItem('gc_w_spins', String(cur));
    }
    return Number(localStorage.getItem('gc_w_spins')) || 0;
  }
}

function setWheelSpins(cnt) {
  if (user && getU()[user]) {
    const all = getU(); all[user].wSpins = cnt; setU(all);
  } else localStorage.setItem('gc_w_spins', String(cnt));
}

function updWheelDot() {
  const dot = document.getElementById('w-dot');
  if (dot) dot.style.display = getWheelState() > 0 ? 'block' : 'none';
}

function pickSector() {
  const total = SECTORS.reduce((s, x) => s + x.w, 0);
  let r = Math.random() * total;
  for (let i = 0; i < SECTORS.length; i++) {
    if (r < SECTORS[i].w) return i;
    r -= SECTORS[i].w;
  }
  return 0;
}
function drawWheel(cv) {
  const ctx = cv.getContext('2d'), R = 140, cx = 160, cy = 155;
  const arc = (Math.PI * 2) / SECTORS.length;
  ctx.clearRect(0, 0, 320, 310);
  SECTORS.forEach((s, i) => {
    const a0 = wheelAng + i * arc, a1 = a0 + arc;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, a0, a1); ctx.closePath();
    ctx.fillStyle = s.col; ctx.fill();
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2; ctx.stroke();

    ctx.save(); ctx.translate(cx, cy); ctx.rotate(a0 + arc / 2);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'right';
    ctx.fillText(s.label, R - 12, 5);
    ctx.restore();
  });
  ctx.fillStyle = '#fde047';
  ctx.beginPath(); ctx.moveTo(cx - 12, 4); ctx.lineTo(cx + 12, 4); ctx.lineTo(cx, 24); ctx.closePath(); ctx.fill();
}

function openWheel() {
  clearInterval(wTimer);
  const box = modal('🎡 Колесо Фортуны');
  const info = el('div', 'font-size:13px;color:#38bdf8;font-weight:700;margin-top:4px;text-align:center', '', box);
  const cv = el('canvas', 'margin:6px auto;display:block', null, box);
  cv.width = 320; cv.height = 310;
  const res = el('div', 'min-height:20px;font-weight:800;color:#fbbf24;text-align:center;font-size:14px', '', box);
  const btns = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px', null, box);
  const btn = el('button', null, '🎡 Крутить!', btns); btn.className = 'btn-main';
  const buy = el('button', 'background:#065f46;border-color:#10b981', '➕ Прокрут (50 🪙)', btns); buy.className = 'btn';

  const getCoins = () => user && getU()[user] ? (Number(getU()[user].coins) || 0) : (Number(localStorage.getItem('gc_coins')) || 0);

  const updInfo = () => {
    if (!document.body.contains(info)) return clearInterval(wTimer);
    const sp = getWheelState(), c = getCoins();
    info.textContent = (sp > 0 ? 'Прокрутов: ' + sp : 'Бесплатный через: ' + fmtLeft('daily')) + ' • Баланс: ' + c + ' 🪙';
    btn.disabled = spinning || sp <= 0;
    btn.style.opacity = btn.disabled ? '0.5' : '1';
    buy.disabled = spinning || c < 50;
    buy.style.opacity = buy.disabled ? '0.5' : '1';
    updWheelDot();
  };
  updInfo(); drawWheel(cv);
  wTimer = setInterval(updInfo, 1000);

  buy.onclick = () => {
    const c = getCoins();
    if (spinning || c < 50) return;
    if (user && getU()[user]) { const a = getU(); a[user].coins -= 50; setU(a); applyUser(user); }
    else { localStorage.setItem('gc_coins', String(c - 50)); applyUser(null); }
    setWheelSpins(getWheelState() + 1);
    res.textContent = '✅ Куплен +1 прокрут!';
    updInfo();
  };

  btn.onclick = () => {
    let sp = getWheelState();
    if (spinning || sp <= 0) return;
    spinning = true; res.textContent = '';
    setWheelSpins(sp - 1); updInfo();

    const winIdx = pickSector();
    const arc = (Math.PI * 2) / SECTORS.length;
    const targetAng = -Math.PI / 2 - (winIdx + 0.5) * arc;
    const startAng = wheelAng;
    const delta = ((targetAng - startAng) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) + Math.PI * 10;
    const t0 = performance.now(), dur = 3600;

    const anim = now => {
      const p = Math.min(1, (now - t0) / dur);
      wheelAng = startAng + delta * (1 - Math.pow(1 - p, 3));
      drawWheel(cv);
      if (p < 1) return requestAnimationFrame(anim);

      spinning = false;
      const prize = SECTORS[winIdx];
      res.textContent = '🎉 Выпало: ' + prize.label + '!';
      if (prize.type === 'spins') setWheelSpins(getWheelState() + prize.val);
      else if (prize.type === 'coins') {
        if (user && getU()[user]) { const a = getU(); a[user].coins = (Number(a[user].coins) || 0) + prize.val; setU(a); applyUser(user); }
        else { localStorage.setItem('gc_coins', String(getCoins() + prize.val)); applyUser(null); }
      } else if (prize.type === 'hint') {
        if (user && getU()[user]) { const a = getU(); a[user].hints = (Number(a[user].hints) || 0) + 1; localStorage.setItem('gc_hints', String(a[user].hints)); setU(a); applyUser(user); }
        else { localStorage.setItem('gc_hints', String((Number(localStorage.getItem('gc_hints')) || 0) + 1)); applyUser(null); }
      }
      updInfo();
    };
    requestAnimationFrame(anim);
  };
}

updWheelDot();
