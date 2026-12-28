(function() {
  window.matchLocked = false;

  // 1. Настоящие 3D-фигурки бойцов в стиле Brawl Stars (без эмодзи!)
  window.draw3DBrawler = function(ctx, x, y, facing, cfg, walk, sc, alpha, ringCol, showCrown, hyperOn, ent) {
    ctx.save();
    ctx.globalAlpha = alpha || 1;

    // Неоновое кольцо под ногами
    if (ringCol) {
      ctx.strokeStyle = ringCol;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.ellipse(x, y + 6 * sc, 24 * sc, 11 * sc, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Тень под бойцом
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.beginPath();
    ctx.ellipse(x, y + 5 * sc, 18 * sc, 8 * sc, 0, 0, Math.PI * 2);
    ctx.fill();

    if (hyperOn) {
      ctx.shadowColor = '#c084fc';
      ctx.shadowBlur = 24;
    }

    // Плавное дыхание на месте и шаг только при движении (walk > 0)
    const isMoving = walk > 0 && (!ent || Math.hypot(ent.vx || 0, ent.vy || 0) > 5 || walk > 0.01);
    const legSwing = isMoving ? Math.sin(walk * 12) * 5 * sc : 0;
    const breath = isMoving ? Math.abs(Math.sin(walk * 12)) * 2.5 * sc : Math.sin(performance.now() * 0.004) * 1.2 * sc;

    // Ноги (сапоги)
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.roundRect(x - 11 * sc, y - 10 * sc + legSwing, 8 * sc, 12 * sc, 3 * sc); ctx.fill();
    ctx.beginPath(); ctx.roundRect(x + 3 * sc, y - 10 * sc - legSwing, 8 * sc, 12 * sc, 3 * sc); ctx.fill();

    // Туловище / Куртка / Броня
    const by = y - 34 * sc - breath;
    ctx.fillStyle = cfg.color;
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 2.2 * sc;
    ctx.beginPath();
    ctx.roundRect(x - 15 * sc, by, 30 * sc, 26 * sc, 8 * sc);
    ctx.fill();
    ctx.stroke();

    // Ремень с золотой пряжкой
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(x - 14 * sc, by + 18 * sc, 28 * sc, 5 * sc);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(x - 4 * sc, by + 17 * sc, 8 * sc, 7 * sc);

    // Руки и оружие по направлению взгляда
    const dirX = Math.cos(facing || 0);
    const armY = by + 10 * sc;
    ctx.fillStyle = '#fde68a';
    ctx.beginPath(); ctx.arc(x - 16 * sc, armY, 5 * sc, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 16 * sc, armY, 5 * sc, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Оружие в руке (ствол / меч / посох)
    ctx.save();
    ctx.translate(x + (dirX >= 0 ? 15 : -15) * sc, armY);
    ctx.rotate(dirX >= 0 ? -0.15 : Math.PI + 0.15);
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, -3.5 * sc, 18 * sc, 7 * sc);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(14 * sc, -4.5 * sc, 5 * sc, 9 * sc);
    ctx.restore();

    // Голова
    const hy = by - 12 * sc;
    ctx.fillStyle = cfg.id === 'spike' ? '#22c55e' : (cfg.id === 'crow' ? '#334155' : (cfg.id === 'boss' ? '#991b1b' : '#fde68a'));
    ctx.beginPath();
    ctx.arc(x, hy, 14 * sc, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Глаза (суровый взгляд Brawl Stars)
    const eyeShift = Math.cos(facing || 0) * 3 * sc;
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.ellipse(x - 5 * sc + eyeShift, hy, 3.4 * sc, 4.2 * sc, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + 5 * sc + eyeShift, hy, 3.4 * sc, 4.2 * sc, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = cfg.id === 'boss' ? '#ef4444' : '#090d16';
    ctx.beginPath(); ctx.arc(x - 4.5 * sc + eyeShift * 1.2, hy, 1.8 * sc, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 5.5 * sc + eyeShift * 1.2, hy, 1.8 * sc, 0, Math.PI * 2); ctx.fill();

    // Уникальные головные уборы бойцов (шляпа Шерифа, уши Ниты/Леона, рога Булла, капюшон, корона)
    if (cfg.id === 'sheriff' || cfg.id === 'colt') {
      ctx.fillStyle = cfg.isAlt ? '#facc15' : '#92400e';
      ctx.beginPath(); ctx.ellipse(x, hy - 11 * sc, 19 * sc, 4.5 * sc, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(x - 10 * sc, hy - 21 * sc, 20 * sc, 11 * sc, 4 * sc); ctx.fill(); ctx.stroke();
    } else if (cfg.id === 'bear' || cfg.id === 'leon') {
      ctx.fillStyle = cfg.color;
      ctx.beginPath(); ctx.arc(x - 11 * sc, hy - 12 * sc, 5.5 * sc, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(x + 11 * sc, hy - 12 * sc, 5.5 * sc, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (cfg.id === 'bull' || cfg.id === 'boss') {
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath(); ctx.moveTo(x - 12 * sc, hy - 8 * sc); ctx.lineTo(x - 22 * sc, hy - 20 * sc); ctx.lineTo(x - 7 * sc, hy - 13 * sc); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x + 12 * sc, hy - 8 * sc); ctx.lineTo(x + 22 * sc, hy - 20 * sc); ctx.lineTo(x + 7 * sc, hy - 13 * sc); ctx.fill();
    } else {
      ctx.fillStyle = cfg.color;
      ctx.beginPath(); ctx.arc(x, hy - 4 * sc, 14.5 * sc, Math.PI, 0); ctx.fill(); ctx.stroke();
    }

    // Золотая корона лидера / скина
    if (showCrown || cfg.isAlt) {
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(x - 9 * sc, hy - 21 * sc);
      ctx.lineTo(x - 5 * sc, hy - 30 * sc);
      ctx.lineTo(x, hy - 23 * sc);
      ctx.lineTo(x + 5 * sc, hy - 30 * sc);
      ctx.lineTo(x + 9 * sc, hy - 21 * sc);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Полоска HP и ник в бою
    if (ent) {
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#090d16';
      ctx.fillRect(x - 24, hy - 34, 48, 7);
      ctx.fillStyle = ent.team === 'red' ? '#ef4444' : '#4ade80';
      ctx.fillRect(x - 23, hy - 33, 46 * Math.max(0, ent.hp / ent.maxHp), 5);
      ctx.fillStyle = ent.isParty ? '#fde047' : '#f8fafc';
      ctx.font = '900 12px Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(ent.nick, x, hy - 40);
    }

    ctx.restore();
  };

  // 2. Жёсткая блокировка боя, пока не закроется меню «СОСТАВ БОЯ»
  const origStart = window.startMatch;
  if (typeof origStart === 'function') {
    window.startMatch = function() {
      origStart.apply(this, arguments);
      window.running = false;
      window.matchLocked = true;
      const vsBox = document.getElementById('vs-roster');
      if (vsBox) vsBox.style.display = 'flex';
      setTimeout(() => {
        if (vsBox) vsBox.style.display = 'none';
        window.matchLocked = false;
        window.running = true;
      }, 2600);
    };
  }
})();
