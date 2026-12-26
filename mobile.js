const MKEY = 'gc_mobile_mode_v1';

function ensureViewport() {
  if (!document.querySelector('meta[name="viewport"]')) {
    const m = document.createElement('meta');
    m.name = 'viewport';
    m.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
    document.head.appendChild(m);
  }
}

function fireKey(type, key, code, keyCode) {
  const ev = new KeyboardEvent(type, {
    key: key,
    code: code,
    keyCode: keyCode,
    which: keyCode,
    bubbles: true,
    cancelable: true
  });
  window.dispatchEvent(ev);
  document.dispatchEvent(ev);
}

function createTouchPad() {
  if (document.getElementById('gc-touch-pad')) return;
  const pad = document.createElement('div');
  pad.id = 'gc-touch-pad';
  pad.innerHTML = `
    <div class="dpad">
      <div></div><button data-k="ArrowUp" data-c="ArrowUp" data-kc="38">▲</button><div></div>
      <button data-k="ArrowLeft" data-c="ArrowLeft" data-kc="37">◀</button>
      <button data-k="ArrowDown" data-c="ArrowDown" data-kc="40">▼</button>
      <button data-k="ArrowRight" data-c="ArrowRight" data-kc="39">▶</button>
    </div>
    <button class="act-btn" data-k=" " data-c="Space" data-kc="32">🔥 / ПРЫЖОК</button>
  `;
  document.body.appendChild(pad);

  pad.querySelectorAll('button').forEach(btn => {
    const k = btn.dataset.k, c = btn.dataset.c, kc = Number(btn.dataset.kc);
    const press = e => {
      e.preventDefault();
      btn.classList.add('active');
      fireKey('keydown', k, c, kc);
    };
    const release = e => {
      e.preventDefault();
      btn.classList.remove('active');
      fireKey('keyup', k, c, kc);
    };
    btn.addEventListener('touchstart', press, { passive: false });
    btn.addEventListener('touchend', release, { passive: false });
    btn.addEventListener('mousedown', press);
    btn.addEventListener('mouseup', release);
  });
}

function applyMobileStyle(isOn) {
  ensureViewport();
  let st = document.getElementById('mobile-menu-css');
  const oldPad = document.getElementById('gc-touch-pad');

  if (!isOn) {
    if (st) st.remove();
    if (oldPad) oldPad.remove();
    return;
  }

  if (!st) {
    st = document.createElement('style');
    st.id = 'mobile-menu-css';
    document.head.appendChild(st);
  }

  const isMenu = !!document.getElementById('menu');

  if (isMenu) {
    st.textContent = `
      body { padding: 10px !important; align-items: stretch !important; justify-content: flex-start !important; }
      #menu { max-width: 100% !important; width: 100% !important; }
      #menu h1 { font-size: 32px !important; margin-top: 6px !important; }
      #menu > p { font-size: 14px !important; margin-bottom: 8px !important; }
      .bar { display: grid !important; grid-template-columns: 1fr 1fr !important; gap: 8px !important; padding: 12px !important; border-radius: 18px !important; }
      .pill, .coins, .bar .btn, .bar .btn-main { width: 100% !important; padding: 13px 10px !important; font-size: 14px !important; border-radius: 12px !important; display: flex !important; align-items: center !important; justify-content: center !important; min-height: 46px !important; }
      #mob-btn { grid-column: span 2 !important; background: linear-gradient(135deg, #059669, #10b981) !important; color: #fff !important; border: none !important; font-size: 15px !important; }
      .grid { grid-template-columns: repeat(2, 1fr) !important; gap: 12px !important; margin-top: 16px !important; padding-bottom: 24px !important; }
      .card { padding: 20px 10px !important; border-radius: 20px !important; }
      .ico { font-size: 46px !important; margin-bottom: 8px !important; }
      .card h3 { font-size: 18px !important; }
      .card p { font-size: 13px !important; margin-top: 4px !important; }
      .rec { font-size: 14px !important; padding: 5px 12px !important; margin-top: 10px !important; }
      .m-bg { padding: 8px !important; }
      .m-box { max-width: 100% !important; width: 100% !important; max-height: 92vh !important; padding: 18px 14px !important; border-radius: 20px !important; }
      .m-box h2 { font-size: 22px !important; }
      .m-box input, .m-box select { padding: 13px !important; font-size: 16px !important; border-radius: 12px !important; }
      .m-box .btn, .m-box .btn-main { padding: 11px 12px !important; font-size: 14px !important; }
      .row { padding: 12px !important; font-size: 14px !important; }
    `;
  } else {
    st.textContent = `
      body { padding: 8px 8px 175px 8px !important; overflow-x: hidden !important; touch-action: manipulation !important; }
      canvas { max-width: 100% !important; max-height: 56vh !important; height: auto !important; width: auto !important; object-fit: contain !important; }
      button, .btn { padding: 11px 15px !important; font-size: 15px !important; }
      #gc-touch-pad {
        position: fixed; bottom: 10px; left: 10px; right: 10px; z-index: 9999;
        display: flex; justify-content: space-between; align-items: flex-end; pointer-events: none;
      }
      #gc-touch-pad .dpad {
        display: grid; grid-template-columns: repeat(3, 54px); grid-template-rows: repeat(2, 54px); gap: 6px; pointer-events: auto;
      }
      #gc-touch-pad button {
        background: rgba(30, 41, 59, 0.88); color: #f8fafc; border: 2px solid #6366f1;
        border-radius: 14px; font-size: 22px; font-weight: 900; user-select: none; touch-action: none;
      }
      #gc-touch-pad button.active { background: #6366f1; transform: scale(0.93); }
      #gc-touch-pad .act-btn {
        pointer-events: auto; height: 74px; padding: 0 18px !important; font-size: 15px !important;
        background: rgba(217, 119, 6, 0.9) !important; border-color: #fbbf24 !important;
      }
    `;
    createTouchPad();
  }
}

function updMobileBtn() {
  const isOn = localStorage.getItem(MKEY) === '1';
  const btn = document.getElementById('mob-btn');
  if (btn) btn.textContent = '📱 Режим телефона: ' + (isOn ? 'ВКЛ ✅' : 'ВЫКЛ');
  applyMobileStyle(isOn);
}

function toggleMobile() {
  const isOn = localStorage.getItem(MKEY) === '1';
  localStorage.setItem(MKEY, isOn ? '0' : '1');
  updMobileBtn();
}

updMobileBtn();
window.addEventListener('DOMContentLoaded', updMobileBtn);
