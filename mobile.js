function isMobileMode() {
  return localStorage.getItem('gc_mobile') === '1';
}

function updMobBtn() {
  const b = document.getElementById('mob-btn');
  if (!b) return;
  const on = isMobileMode();
  b.textContent = on ? '📱 Управление для телефона: ВКЛ' : '📱 Управление для телефона: ВЫКЛ';
  b.style.background = on ? '#059669' : '#1e293b';
  b.style.borderColor = on ? '#34d399' : '#334155';
}

function toggleMobile() {
  localStorage.setItem('gc_mobile', isMobileMode() ? '0' : '1');
  updMobBtn();
}

function fireKey(type, code, key) {
  const ev = new KeyboardEvent(type, { code, key, bubbles: true });
  document.dispatchEvent(ev);
}

function bindHoldBtn(btn, code, key) {
  const down = e => {
    e.preventDefault();
    btn.style.transform = 'scale(0.93)';
    fireKey('keydown', code, key);
  };
  const up = e => {
    e.preventDefault();
    btn.style.transform = 'scale(1)';
    fireKey('keyup', code, key);
  };
  btn.addEventListener('touchstart', down, { passive: false });
  btn.addEventListener('touchend', up, { passive: false });
  btn.addEventListener('touchcancel', up, { passive: false });
  btn.addEventListener('mousedown', down);
  window.addEventListener('mouseup', () => {
    btn.style.transform = 'scale(1)';
    fireKey('keyup', code, key);
  });
}
function initMobileControls() {
  updMobBtn();
  if (!isMobileMode()) return;
  const cv = document.getElementById('c');
  if (!cv) return;

  const page = location.pathname.split('/').pop().toLowerCase();
  const pad = document.createElement('div');
  pad.style.cssText = 'display:flex;gap:10px;justify-content:center;align-items:center;margin-top:12px;flex-wrap:wrap;max-width:96vw;user-select:none;touch-action:none;';

  const mk = (txt, w, code, key, bg = '#1e293b') => {
    const b = document.createElement('button');
    b.textContent = txt;
    b.style.cssText = 'width:' + w + 'px;height:62px;border-radius:16px;border:2px solid #475569;background:' + bg + ';color:#fff;font-size:21px;font-weight:900;cursor:pointer;touch-action:none;';
    bindHoldBtn(b, code, key);
    pad.appendChild(b);
  };

  if (page.includes('snake') || page.includes('g2048')) {
    mk('⬅️', 72, 'ArrowLeft', 'ArrowLeft');
    mk('⬆️', 72, 'ArrowUp', 'ArrowUp');
    mk('⬇️', 72, 'ArrowDown', 'ArrowDown');
    mk('➡️', 72, 'ArrowRight', 'ArrowRight');
  } else if (page.includes('tetris')) {
    mk('⬅️', 72, 'ArrowLeft', 'ArrowLeft');
    mk('🔄', 76, 'ArrowUp', 'ArrowUp', '#4f46e5');
    mk('⬇️', 72, 'ArrowDown', 'ArrowDown');
    mk('➡️', 72, 'ArrowRight', 'ArrowRight');
  } else if (page.includes('pong')) {
    mk('⬆️ Вверх', 145, 'ArrowUp', 'ArrowUp', '#0284c7');
    mk('⬇️ Вниз', 145, 'ArrowDown', 'ArrowDown', '#0284c7');
  } else if (page.includes('space')) {
    mk('⬅️', 88, 'ArrowLeft', 'ArrowLeft');
    mk('🔥 ОГОНЬ', 130, 'Space', ' ', '#dc2626');
    mk('➡️', 88, 'ArrowRight', 'ArrowRight');
  } else if (page.includes('arkanoid') || page.includes('catcher')) {
    mk('⬅️ Влево', 145, 'ArrowLeft', 'ArrowLeft', '#0284c7');
    mk('➡️ Вправо', 145, 'ArrowRight', 'ArrowRight', '#0284c7');
  } else {
    mk('⬆️ ПРЫЖОК / ДЕЙСТВИЕ', 290, 'Space', ' ', '#059669');
  }

  cv.insertAdjacentElement('afterend', pad);

  let sx = 0, sy = 0;
  cv.addEventListener('touchstart', e => {
    e.preventDefault();
    const t = e.touches[0];
    sx = t.clientX; sy = t.clientY;
    cv.dispatchEvent(new MouseEvent('mousedown', { clientX: t.clientX, clientY: t.clientY, bubbles: true }));
    cv.dispatchEvent(new MouseEvent('mousemove', { clientX: t.clientX, clientY: t.clientY, bubbles: true }));
  }, { passive: false });

  cv.addEventListener('touchmove', e => {
    e.preventDefault();
    const t = e.touches[0];
    cv.dispatchEvent(new MouseEvent('mousemove', { clientX: t.clientX, clientY: t.clientY, bubbles: true }));
  }, { passive: false });

  cv.addEventListener('touchend', e => {
    e.preventDefault();
    const t = e.changedTouches[0];
    const dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.max(Math.abs(dx), Math.abs(dy)) > 28) {
      const k = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'ArrowRight' : 'ArrowLeft') : (dy > 0 ? 'ArrowDown' : 'ArrowUp');
      fireKey('keydown', k, k);
      setTimeout(() => fireKey('keyup', k, k), 60);
    }
    window.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
  }, { passive: false });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initMobileControls);
else initMobileControls();
