const c = document.getElementById('c'), ctx = c.getContext('2d');
const bestEl = document.getElementById('best'), rest = document.getElementById('rest');
const netSt = document.getElementById('net-status'), startNetBtn = document.getElementById('start-net-btn');

let recs = JSON.parse(localStorage.getItem('gc_records') || '{}');
let coins = Number(localStorage.getItem('gc_coins') || 0);
const skin = localStorage.getItem('gc_skin') || '#38bdf8';

const MODES = {
  easy: { bot: 2.3, ball: 3.4, err: 16, reward: 5 },
  med:  { bot: 3.6, ball: 4.3, err: 9,  reward: 12 },
  hard: { bot: 5.1, ball: 5.2, err: 3,  reward: 25 }
};

let gameMode = 'bot', curDiff = 'easy';
let peer = null, conn = null, role = null, roomCode = '';
let dead = false, netPlaying = false, py = 210, by = 210, ps = 0, bs = 0, bl = {}, wait = 0, keys = {};

function switchMode(m) {
  gameMode = m;
  document.getElementById('m-bot').classList.toggle('act', m === 'bot');
  document.getElementById('m-net').classList.toggle('act', m === 'net');
  document.getElementById('diffs').style.display = m === 'bot' ? 'flex' : 'none';
  document.getElementById('net-panel').style.display = m === 'net' ? 'flex' : 'none';
  rest.style.display = 'none';
  if (m === 'bot') { netPlaying = false; initBot(); }
  else { dead = true; netPlaying = false; drawIdle('Сетевой режим: ждём игроков'); }
}

function setDiff(d, btn) {
  curDiff = d;
  document.querySelectorAll('#diffs .btn').forEach(b => b.classList.remove('act'));
  btn.classList.add('act');
  initBot();
}

function setupConn(connection) {
  conn = connection;
  conn.on('open', () => {
    if (role === 'host') {
      netSt.textContent = '✅ Игрок 2 вошёл в комнату ' + roomCode + '! Можно начинать.';
      startNetBtn.style.display = 'block';
    } else {
      netSt.textContent = '✅ Вы в комнате ' + roomCode + '! Ждём, когда хост нажмёт «Начать».';
    }
  });
  conn.on('data', data => {
    if (role === 'host' && data.t === 'y') by = data.y;
    if (role === 'guest') {
      if (data.t === 'start') { netPlaying = true; dead = false; rest.style.display = 'none'; }
      if (data.t === 'state') { py = data.py; bl = data.bl; ps = data.ps; bs = data.bs; wait = data.wait; }
      if (data.t === 'end') { endNetMatch(data.guestWin); }
    }
  });
  conn.on('close', () => {
    netPlaying = false; dead = true; startNetBtn.style.display = 'none';
    netSt.textContent = '⚠️ Соперник отключился';
  });
}

function createRoom() {
  if (typeof Peer === 'undefined') { netSt.textContent = '⏳ Загрузка модуля сети, нажми ещё раз...'; return; }
  if (peer) peer.destroy();
  role = 'host'; netPlaying = false; startNetBtn.style.display = 'none';
  roomCode = String(Math.floor(10000 + Math.random() * 90000));
  netSt.textContent = '⏳ Подключаемся к серверу...';
  peer = new Peer('gc_pong_' + roomCode, { debug: 1 });
  peer.on('open', () => { netSt.textContent = '🔑 Код комнаты: ' + roomCode + ' (ждём друга)'; });
  peer.on('connection', setupConn);
  peer.on('error', err => { netSt.textContent = '❌ Ошибка: ' + err.type; });
}

function joinRoom() {
  if (typeof Peer === 'undefined') { netSt.textContent = '⏳ Загрузка модуля сети, нажми ещё раз...'; return; }
  const code = document.getElementById('join-code').value.trim();
  if (code.length < 4) { netSt.textContent = 'Введите 5-значный код комнаты'; return; }
  if (peer) peer.destroy();
  role = 'guest'; roomCode = code; netPlaying = false; startNetBtn.style.display = 'none';
  netSt.textContent = '⏳ Подключаемся к ' + code + '...';
  peer = new Peer({ debug: 1 });
  peer.on('open', () => setupConn(peer.connect('gc_pong_' + code)));
  peer.on('error', err => { netSt.textContent = '❌ Ошибка: ' + err.type; });
}
function hostStartMatch() {
  if (!conn || !conn.open) return;
  ps = 0; bs = 0; py = 210; by = 210; dead = false; netPlaying = true;
  rest.style.display = 'none'; startNetBtn.style.display = 'none';
  resetBall(1, 4.1);
  conn.send({ t: 'start' });
}

function onRestart() {
  if (gameMode === 'bot') initBot();
  else if (role === 'host') hostStartMatch();
}

function resetBall(dir, sp) {
  bl = { x: 260, y: 260, dx: sp * dir, dy: (Math.random() * 3.4 - 1.7) || 1.5 };
  wait = 55;
}

function initBot() {
  ps = 0; bs = 0; py = 210; by = 210; dead = false;
  bestEl.textContent = recs.pong || 0; rest.style.display = 'none';
  resetBall(1, MODES[curDiff].ball);
}

function endBotMatch(win) {
  dead = true; rest.style.display = 'block';
  const rw = MODES[curDiff].reward;
  if (win) {
    coins += rw; localStorage.setItem('gc_coins', String(coins));
    recs.pong = (recs.pong || 0) + 10; localStorage.setItem('gc_records', JSON.stringify(recs));
    bestEl.textContent = recs.pong;
  }
  drawEnd(win ? 'Победа (' + ps + ':' + bs + ')! +' + rw + ' 🪙' : 'Бот победил (' + ps + ':' + bs + ')', win);
}

function endNetMatch(win) {
  dead = true; netPlaying = false;
  if (role === 'host') rest.style.display = 'block';
  if (win) {
    coins += 15; localStorage.setItem('gc_coins', String(coins));
    recs.pong = (recs.pong || 0) + 15; localStorage.setItem('gc_records', JSON.stringify(recs));
    bestEl.textContent = recs.pong;
  }
  drawEnd(win ? 'Вы победили! +15 🪙' : 'Соперник победил!', win);
}

function drawIdle(txt) {
  ctx.clearRect(0, 0, 520, 520);
  ctx.fillStyle = '#94a3b8'; ctx.font = 'bold 18px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(txt, 260, 260);
}

function drawEnd(txt, win) {
  ctx.fillStyle = 'rgba(6,9,19,0.85)'; ctx.fillRect(0, 0, 520, 520);
  ctx.fillStyle = win ? '#34d399' : '#f87171'; ctx.font = 'bold 25px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(txt, 260, 260);
}

function moveMyPaddle(val) {
  const clamped = Math.max(10, Math.min(410, val));
  if (gameMode === 'net' && role === 'guest') {
    by = clamped;
    if (conn && conn.open) conn.send({ t: 'y', y: by });
  } else py = clamped;
}

function loop() {
  if (keys['arrowup'] || keys['w']) moveMyPaddle((gameMode === 'net' && role === 'guest' ? by : py) - 6.8);
  if (keys['arrowdown'] || keys['s']) moveMyPaddle((gameMode === 'net' && role === 'guest' ? by : py) + 6.8);

  if (gameMode === 'bot' && !dead) {
    const cfg = MODES[curDiff], targetY = bl.dx > 0 ? bl.y - 50 : 210, diff = targetY - by;
    if (Math.abs(diff) > cfg.err) by += Math.sign(diff) * Math.min(cfg.bot, Math.abs(diff));
    by = Math.max(10, Math.min(410, by));
    stepBall(true);
  } else if (gameMode === 'net' && netPlaying && !dead) {
    if (role === 'host') {
      stepBall(false);
      if (conn && conn.open) conn.send({ t: 'state', py, bl, ps, bs, wait });
    }
    if (!dead) renderField();
  }
  requestAnimationFrame(loop);
}

function stepBall(isBot) {
  if (wait > 0) { wait--; }
  else {
    bl.x += bl.dx; bl.y += bl.dy;
    if (bl.y < 10 || bl.y > 510) bl.dy = -bl.dy;
    if (bl.x < 36 && bl.x > 16 && bl.y > py - 6 && bl.y < py + 106) { bl.dx = Math.min(8.5, Math.abs(bl.dx) * 1.03); bl.dy = ((bl.y - py - 50) / 50) * 4.8; }
    if (bl.x > 484 && bl.x < 504 && bl.y > by - 6 && bl.y < by + 106) { bl.dx = -Math.min(8.5, Math.abs(bl.dx) * 1.03); bl.dy = ((bl.y - by - 50) / 50) * 4.8; }
    if (bl.x < 0) {
      bs++;
      if (bs >= 7) { if (isBot) return endBotMatch(false); conn.send({ t: 'end', guestWin: true }); return endNetMatch(false); }
      resetBall(-1, isBot ? MODES[curDiff].ball : 4.2);
    }
    if (bl.x > 520) {
      ps++;
      if (ps >= 7) { if (isBot) return endBotMatch(true); conn.send({ t: 'end', guestWin: false }); return endNetMatch(true); }
      resetBall(1, isBot ? MODES[curDiff].ball : 4.2);
    }
  }
  if (!dead && isBot) renderField();
}

function renderField() {
  ctx.clearRect(0, 0, 520, 520);
  ctx.fillStyle = '#1e293b'; for (let y = 10; y < 520; y += 28) ctx.fillRect(258, y, 4, 14);
  ctx.fillStyle = '#475569'; ctx.font = 'bold 46px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(ps + ' : ' + bs, 260, 62);
  ctx.fillStyle = skin; ctx.fillRect(20, py, 14, 100);
  ctx.fillStyle = '#f43f5e'; ctx.fillRect(486, by, 14, 100);
  if (wait > 0) {
    ctx.strokeStyle = 'rgba(253,224,71,0.55)'; ctx.setLineDash([6, 6]); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(bl.x, bl.y); ctx.lineTo(bl.x + bl.dx * 28, bl.y + bl.dy * 28); ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(bl.x, bl.y, 9, 0, 7); ctx.fill();
}

document.addEventListener('keydown', e => { keys[e.key.toLowerCase()] = true; });
document.addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
c.addEventListener('mousemove', e => { const r = c.getBoundingClientRect(); moveMyPaddle((e.clientY - r.top) * (520 / r.height) - 50); });
initBot(); requestAnimationFrame(loop);
