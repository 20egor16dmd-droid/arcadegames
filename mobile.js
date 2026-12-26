const MKEY = 'gc_mobile_mode_v1';

function applyMobileStyle(isOn) {
  let st = document.getElementById('mobile-menu-css');
  if (!isOn) {
    if (st) st.remove();
    return;
  }
  if (!st) {
    st = document.createElement('style');
    st.id = 'mobile-menu-css';
    document.head.appendChild(st);
  }
  st.textContent = `
    body { padding: 10px !important; align-items: stretch !important; justify-content: flex-start !important; }
    #menu { max-width: 100% !important; width: 100% !important; }
    #menu h1 { font-size: 32px !important; margin-top: 6px !important; }
    #menu > p { font-size: 14px !important; margin-bottom: 8px !important; }

    /* Верхняя панель: крупные кнопки в 2 колонки */
    .bar {
      display: grid !important;
      grid-template-columns: 1fr 1fr !important;
      gap: 8px !important;
      padding: 12px !important;
      border-radius: 18px !important;
    }
    .pill, .coins, .bar .btn, .bar .btn-main {
      width: 100% !important;
      padding: 13px 10px !important;
      font-size: 14px !important;
      border-radius: 12px !important;
      text-align: center !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      min-height: 46px !important;
    }
    #mob-btn {
      grid-column: span 2 !important;
      background: linear-gradient(135deg, #059669, #10b981) !important;
      color: #fff !important;
      border: none !important;
      font-size: 15px !important;
    }

    /* Сетка игр: крупные карточки по 2 в ряд */
    .grid {
      grid-template-columns: repeat(2, 1fr) !important;
      gap: 12px !important;
      margin-top: 16px !important;
      padding-bottom: 24px !important;
    }
    .card {
      padding: 20px 10px !important;
      border-radius: 20px !important;
    }
    .ico { font-size: 46px !important; margin-bottom: 8px !important; }
    .card h3 { font-size: 18px !important; }
    .card p { font-size: 13px !important; margin-top: 4px !important; }
    .rec { font-size: 14px !important; padding: 5px 12px !important; margin-top: 10px !important; }

    /* Крупные модальные окна (Профиль, Магазин, Задания, Кланы) */
    .m-bg { padding: 8px !important; }
    .m-box {
      max-width: 100% !important;
      width: 100% !important;
      max-height: 92vh !important;
      padding: 18px 14px !important;
      border-radius: 20px !important;
    }
    .m-box h2 { font-size: 22px !important; }
    .m-box input, .m-box select {
      padding: 13px !important;
      font-size: 16px !important;
      border-radius: 12px !important;
    }
    .m-box .btn, .m-box .btn-main {
      padding: 11px 12px !important;
      font-size: 14px !important;
    }
    .row { padding: 12px !important; font-size: 14px !important; }
  `;
}

function updMobileBtn() {
  const isOn = localStorage.getItem(MKEY) === '1';
  const btn = document.getElementById('mob-btn');
  if (btn) {
    btn.textContent = '📱 Режим телефона: ' + (isOn ? 'ВКЛ ✅' : 'ВЫКЛ');
  }
  applyMobileStyle(isOn);
}

function toggleMobile() {
  const isOn = localStorage.getItem(MKEY) === '1';
  localStorage.setItem(MKEY, isOn ? '0' : '1');
  updMobileBtn();
}

updMobileBtn();
setTimeout(updMobileBtn, 150);
