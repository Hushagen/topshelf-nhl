import { GAME_CONFIG } from './config.js';

export class ArenaAnimator {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.rafId = null;
    this.lastTime = performance.now();

    this.state = {
      phase: 'idle',
      timer: 0,
      duration: 2.5,
      finished: false,
      pointsText: '',
      clockProgress: 1,
      sparks: [],
      waterDrops: [],
      bottlePopped: false
    };

    this._bindEvents();
    this.resize();
    this._loop(performance.now());
  }

  _isChristmas() {
    return Boolean(GAME_CONFIG?.CHRISTMAS_THEME);
  }

  _bindEvents() {
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    if (!this.canvas || !this.ctx) return;
    const rect = this.canvas.getBoundingClientRect();
    const width = Math.max(280, Math.floor(rect.width || this.canvas.clientWidth || 420));
    const rawHeight = Math.max(185, Math.floor(rect.height || this.canvas.clientHeight || 225));
    const maxCompactHeight = Math.max(195, Math.min(245, Math.round(width * 0.52)));
    const height = Math.min(rawHeight, maxCompactHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.canvas.width = Math.floor(width * dpr);
    this.canvas.height = Math.floor(height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.width = width;
    this.height = height;
  }

  setClockProgress(ratio) {
    this.state.clockProgress = Math.max(0, Math.min(1, Number(ratio) || 0));
  }

  _normalizeOutcome(outcome, pointsText = '') {
    const raw = String(outcome ?? '').toLowerCase().trim();

    if (raw === 'expired' || raw === 'timeout' || /\bexpired\b/.test(raw) || /\btimeout\b/.test(raw)) {
      return 'expired';
    }
    if (raw === 'save' || raw === 'saved' || raw === 'miss' || /\bsaved\b/.test(raw)) {
      return 'save';
    }

    if (
      raw === 'krillion_dollar_shot' ||
      /\bkrillion\b/.test(raw) ||
      /\blegendary\b/.test(raw) ||
      raw === 'perfect'
    ) {
      return 'legendary';
    }

    const ptsMatch = String(pointsText || '').match(/(\d+)/);
    if (ptsMatch) {
      const pts = Number(ptsMatch[1]);
      if (pts >= 95) return 'legendary';
      if (pts >= 70) return 'rare';
      if (pts >= 45) return 'uncommon';
      if (pts > 0) return 'common';
    }

    if (/\buncommon\b/.test(raw) || raw === 'decent') {
      return 'uncommon';
    }
    if (/\bcommon\b/.test(raw) || raw === 'simple_goal') {
      return 'common';
    }
    if (/\brare\b/.test(raw) || raw === 'filthy_deke' || raw === 'goal' || raw === 'great') {
      return 'rare';
    }

    return 'save';
  }

  _spawnSideSparks(phase, sx, sy) {
    const total = phase === 'rare' ? 14 : phase === 'uncommon' ? 10 : phase === 'common' ? 6 : 6;
    const half = Math.ceil(total / 2);

    const makeSideSpark = (side) => {
      const baseX = side === 'left' ? 162 * sx : 238 * sx;
      const baseY = (44 + Math.random() * 12) * sy;
      return {
        x: baseX + (Math.random() - 0.5) * 8 * sx,
        y: baseY,
        vx: (Math.random() - 0.5) * 10 * sx,
        vy: -(24 + Math.random() * 28) * sy,
        len: (4 + Math.random() * 4.5) * sy,
        life: 0.45 + Math.random() * 0.3,
        maxLife: 0.75
      };
    };

    this.state.sparks = [
      ...Array.from({ length: half }, () => makeSideSpark('left')),
      ...Array.from({ length: Math.max(0, total - half) }, () => makeSideSpark('right'))
    ];
  }

  triggerOutcome(outcome, pointsText = '') {
    this.state.phase = this._normalizeOutcome(outcome, pointsText);
    this.state.timer = 0;
    this.state.duration = this.state.phase === 'legendary' ? 2.85 : 2.35;
    this.state.finished = false;
    this.state.pointsText = pointsText;
    this.state.bottlePopped = false;
    this.state.waterDrops = [];
    this.state.sparks = [];
    this._sparksSpawned = false;
  }

  _spawnWaterSpray(originX, originY) {
    if (this.state.phase !== 'legendary' || this.state.bottlePopped) {
      return;
    }
    this.state.bottlePopped = true;
    const isXmas = this._isChristmas();
    const count = 42;
    const paperColors = ['#ef4444', '#22c55e', '#facc15', '#ffffff', '#fb7185'];

    this.state.waterDrops = Array.from({ length: count }, (_, i) => {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const speed = 55 + Math.random() * 135;
      return {
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 22,
        radius: 1.8 + Math.random() * 2.5,
        w: 4.5 + Math.random() * 4.5,
        h: 2.5 + Math.random() * 2.5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 14,
        color: paperColors[i % paperColors.length],
        isPaper: isXmas,
        alpha: 1,
        decay: 0.85 + Math.random() * 0.35
      };
    });
  }

  resetIdle() {
    this.state.phase = 'idle';
    this.state.timer = 0;
    this.state.finished = false;
    this.state.pointsText = '';
    this.state.sparks = [];
    this.state.waterDrops = [];
    this.state.bottlePopped = false;
    this._sparksSpawned = false;
  }

  _getRinkTransform(w, h) {
    // Virtuell bane utvidet i lengden (248 i stedet for 215) for å vise blålinje + deler av midtsonen
    const virtualW = 400;
    const virtualH = 248;

    const rawSx = w / virtualW;
    const rawSy = h / virtualH;
    const sx = Math.min(rawSx, rawSy * 1.32);
    const sy = rawSy;
    const unit = Math.min(sx, sy);
    const rinkW = virtualW * sx;
    const rinkH = virtualH * sy;
    const offsetX = (w - rinkW) / 2;
    const offsetY = (h - rinkH) / 2;

    const toX = (vx) => offsetX + vx * sx;
    const toY = (vy) => offsetY + vy * sy;

    return { sx, sy, unit, rinkW, rinkH, offsetX, offsetY, toX, toY };
  }

  _loop(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;

    if (this.state.phase !== 'idle') {
      const p = Math.min(1, this.state.timer / this.state.duration);
      const { sx, sy } = this._getRinkTransform(this.width || 420, this.height || 225);
      if (this.state.phase !== 'legendary' && !this._sparksSpawned && p >= 0.38) {
        this._sparksSpawned = true;
        this._spawnSideSparks(this.state.phase, sx, sy);
      }

      this.state.sparks.forEach((s) => {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.life -= dt;
      });
      this.state.sparks = this.state.sparks.filter((s) => s.life > 0);

      if (this.state.phase === 'legendary') {
        this.state.waterDrops.forEach((d) => {
          d.x += d.vx * dt;
          d.y += d.vy * dt;
          d.vx *= 0.93;
          d.vy = d.vy * 0.93 + 68 * dt;
          if (d.isPaper) {
            d.rot += d.vRot * dt;
          }
          d.alpha -= d.decay * dt;
        });
        this.state.waterDrops = this.state.waterDrops.filter((d) => d.alpha > 0.02);
      } else {
        this.state.waterDrops = [];
        this.state.bottlePopped = false;
      }

      if (!this.state.finished) {
        this.state.timer += dt;
        if (this.state.timer >= this.state.duration) {
          this.state.timer = this.state.duration;
          this.state.finished = true;
        }
      }
    } else {
      this.state.waterDrops = [];
      this.state.bottlePopped = false;
    }

    this._render(now / 1000);
    this.rafId = requestAnimationFrame((t) => this._loop(t));
  }

  _lerp(a, b, t) {
    return a + (b - a) * t;
  }

  _easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  _easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  _drawDirectionalTrail(ctx, fromX, fromY, toX, toY, color, width, maxAlpha, toXFn, toYFn) {
    const dx = toX - fromX;
    const dy = toY - fromY;
    const len = Math.hypot(dx, dy);
    if (len < 1 || maxAlpha <= 0) return;

    const tailFrac = Math.min(1, 34 / len);
    const startX = toXFn(toX - dx * tailFrac);
    const startY = toYFn(toY - dy * tailFrac);
    const endX = toXFn(toX);
    const endY = toYFn(toY);

    const grad = ctx.createLinearGradient(startX, startY, endX, endY);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
    grad.addColorStop(1, color);

    ctx.save();
    ctx.strokeStyle = grad;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.globalAlpha = maxAlpha;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
    ctx.stroke();
    ctx.restore();
  }

  _drawBoardsAndCorners(ctx, w, h, boardLeft, boardRight, boardTop, cornerR, unit, isXmas) {
    const traceBoardPath = () => {
      ctx.beginPath();
      ctx.moveTo(boardLeft, h + 10);
      ctx.lineTo(boardLeft, boardTop + cornerR);
      ctx.quadraticCurveTo(boardLeft, boardTop, boardLeft + cornerR, boardTop);
      ctx.lineTo(boardRight - cornerR, boardTop);
      ctx.quadraticCurveTo(boardRight, boardTop, boardRight, boardTop + cornerR);
      ctx.lineTo(boardRight, h + 10);
    };

    const boardThickness = Math.max(7, 9.5 * unit);
    const boardGrad = ctx.createLinearGradient(0, boardTop, 0, h);
    if (isXmas) {
      boardGrad.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
      boardGrad.addColorStop(0.75, 'rgba(226, 232, 240, 0.72)');
      boardGrad.addColorStop(1, 'rgba(255, 255, 255, 0.25)');
    } else {
      boardGrad.addColorStop(0, 'rgba(71, 85, 105, 0.72)');
      boardGrad.addColorStop(0.75, 'rgba(51, 65, 85, 0.48)');
      boardGrad.addColorStop(1, 'rgba(30, 41, 59, 0.14)');
    }

    ctx.save();
    traceBoardPath();
    ctx.strokeStyle = boardGrad;
    ctx.lineWidth = boardThickness;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    const redInset = boardThickness * 0.45;
    const redCornerR = Math.max(4, cornerR - redInset);
    const rLeft = boardLeft + redInset;
    const rRight = boardRight - redInset;
    const rTop = boardTop + redInset;

    const redGrad = ctx.createLinearGradient(0, rTop, 0, h);
    redGrad.addColorStop(0, 'rgba(220, 38, 38, 0.92)');
    redGrad.addColorStop(0.8, 'rgba(220, 38, 38, 0.62)');
    redGrad.addColorStop(1, 'rgba(220, 38, 38, 0.22)');

    ctx.beginPath();
    ctx.moveTo(rLeft, h + 10);
    ctx.lineTo(rLeft, rTop + redCornerR);
    ctx.quadraticCurveTo(rLeft, rTop, rLeft + redCornerR, rTop);
    ctx.lineTo(rRight - redCornerR, rTop);
    ctx.quadraticCurveTo(rRight, rTop, rRight, rTop + redCornerR);
    ctx.lineTo(rRight, h + 10);
    ctx.strokeStyle = redGrad;
    ctx.lineWidth = Math.max(1.8, 2.2 * unit);
    ctx.stroke();
    ctx.restore();
  }

  _render(elapsedSec) {
    if (!this.ctx || !this.width || !this.height) return;
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    const isXmas = this._isChristmas();

    const phase = this.state.phase;
    if (phase !== 'legendary') {
      this.state.waterDrops = [];
      this.state.bottlePopped = false;
    }

    const p = phase === 'idle' ? 0 : Math.min(1, this.state.timer / this.state.duration);

    let shakeX = 0;
    let shakeY = 0;
    if (!this.state.finished && phase === 'legendary' && p >= 0.58 && p <= 0.85) {
      const mag = (1 - (p - 0.58) / 0.27) * 3.8;
      shakeX = Math.sin(elapsedSec * 65) * mag;
      shakeY = Math.cos(elapsedSec * 55) * mag;
    }

    ctx.save();
    ctx.translate(shakeX, shakeY);
    ctx.clearRect(-10, -10, w + 20, h + 20);

    const iceGrad = ctx.createLinearGradient(0, 0, 0, h);
    if (isXmas) {
      iceGrad.addColorStop(0, '#e2eff8');
      iceGrad.addColorStop(0.68, '#eef6fc');
      iceGrad.addColorStop(1, '#dcebf6');
    } else {
      iceGrad.addColorStop(0, '#0d223d');
      iceGrad.addColorStop(0.68, '#102b4c');
      iceGrad.addColorStop(1, '#0e243f');
    }
    ctx.fillStyle = iceGrad;
    ctx.fillRect(0, 0, w, h);

    const stripeCount = 8;
    const stripeW = w / stripeCount;
    ctx.fillStyle = isXmas ? 'rgba(255, 255, 255, 0.35)' : 'rgba(255, 255, 255, 0.015)';
    for (let i = 0; i < stripeCount; i += 2) {
      ctx.fillRect(i * stripeW, 0, stripeW, h);
    }

    const { sx, sy, unit, toX, toY } = this._getRinkTransform(w, h);

    const boardLeft = toX(10);
    const boardRight = toX(390);
    const boardTop = toY(11);
    const cornerR = Math.min(28 * unit, (boardRight - boardLeft) * 0.08);

    this._drawBoardsAndCorners(ctx, w, h, boardLeft, boardRight, boardTop, cornerR, unit, isXmas);

    // Mållinje
    ctx.strokeStyle = 'rgba(220, 38, 38, 0.82)';
    ctx.lineWidth = Math.max(1.8, 2.2 * unit);
    ctx.beginPath();
    ctx.moveTo(boardLeft + 2, toY(54));
    ctx.lineTo(boardRight - 2, toY(54));
    ctx.stroke();

    // Dropp-sirkler i angrepssonen
    const circleY = toY(118);
    const circleR = 36 * unit;
    [toX(88), toX(312)].forEach((cx) => {
      ctx.strokeStyle = 'rgba(220, 38, 38, 0.62)';
      ctx.lineWidth = Math.max(1.4, 1.7 * unit);
      ctx.beginPath();
      ctx.arc(cx, circleY, circleR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = 'rgba(220, 38, 38, 0.92)';
      ctx.beginPath();
      ctx.arc(cx, circleY, 3.2 * unit, 0, Math.PI * 2);
      ctx.fill();
    });

    // Blålinje (skiller angrepssone og midtsone)
    const blueLineY = toY(182);
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(boardLeft + 2, blueLineY, boardRight - boardLeft - 4, Math.max(2.6, 3.6 * unit));

    // Midtsone: Rød senterlinje + øvre del av midtsirkelen og senter-droppunkt
    const centerLineY = toY(232);
    ctx.save();
    ctx.strokeStyle = 'rgba(220, 38, 38, 0.78)';
    ctx.lineWidth = Math.max(2.8, 3.8 * unit);
    ctx.beginPath();
    ctx.moveTo(boardLeft + 2, centerLineY);
    ctx.lineTo(boardRight - 2, centerLineY);
    ctx.stroke();

    // Hvite markeringer i midtlinjen (klassisk NHL/IIHF-detalj)
    ctx.strokeStyle = isXmas ? 'rgba(255, 255, 255, 0.85)' : 'rgba(16, 43, 76, 0.85)';
    ctx.lineWidth = Math.max(1.4, 1.8 * unit);
    ctx.setLineDash([5 * unit, 5 * unit]);
    ctx.beginPath();
    ctx.moveTo(boardLeft + 8, centerLineY);
    ctx.lineTo(boardRight - 8, centerLineY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Øvre bue av midtsirkelen + senterpunkt
    ctx.strokeStyle = 'rgba(14, 165, 233, 0.65)';
    ctx.lineWidth = Math.max(1.5, 1.9 * unit);
    ctx.beginPath();
    ctx.arc(toX(200), centerLineY, 34 * unit, Math.PI, Math.PI * 2, false);
    ctx.stroke();

    ctx.fillStyle = 'rgba(14, 165, 233, 0.9)';
    ctx.beginPath();
    ctx.arc(toX(200), centerLineY, 3.4 * unit, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Målgården (crease)
    ctx.fillStyle = isXmas ? 'rgba(56, 189, 248, 0.36)' : 'rgba(14, 165, 233, 0.28)';
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
    ctx.lineWidth = Math.max(1.5, 1.8 * unit);
    ctx.beginPath();
    ctx.arc(toX(200), toY(54), 26 * unit, 0, Math.PI, false);
    ctx.fill();
    ctx.stroke();

    const nFL = toX(172);
    const nFR = toX(228);
    const nBL = toX(178);
    const nBR = toX(222);
    const nTL = toX(182);
    const nTR = toX(218);
    const yFront = toY(54);
    const yMid = toY(33);
    const yTop = toY(27);

    ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
    ctx.beginPath();
    ctx.moveTo(nFL, yFront);
    ctx.lineTo(nBL, yMid);
    ctx.lineTo(nTL, yTop);
    ctx.lineTo(nTR, yTop);
    ctx.lineTo(nBR, yMid);
    ctx.lineTo(nFR, yFront);
    ctx.closePath();
    ctx.fill();

    ctx.save();
    ctx.clip();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.26)';
    ctx.lineWidth = 1;
    const step = 6.5 * sx;
    for (let x = nFL - 20 * sx; x < nFR + 20 * sx; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, yTop);
      ctx.lineTo(x + 14 * sx, yFront);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(x + 14 * sx, yTop);
      ctx.lineTo(x, yFront);
      ctx.stroke();
    }
    ctx.restore();

    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(nFL, yFront);
    ctx.lineTo(nBL, yMid);
    ctx.lineTo(nTL, yTop);
    ctx.lineTo(nTR, yTop);
    ctx.lineTo(nBR, yMid);
    ctx.lineTo(nFR, yFront);
    ctx.stroke();

    ctx.strokeStyle = '#DC2626';
    ctx.lineWidth = Math.max(2.6, 3.4 * unit);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(nFL, yFront);
    ctx.lineTo(toX(174), yMid);
    ctx.lineTo(toX(226), yMid);
    ctx.lineTo(nFR, yFront);
    ctx.stroke();

    const lampX = toX(200);
    const lampY = toY(17);
    const isGoalPhase = phase === 'common' || phase === 'uncommon' || phase === 'rare' || phase === 'legendary';
    const lampTriggerP = phase === 'legendary' ? 0.58 : 0.42;
    const lampActive = isGoalPhase && (this.state.finished || p >= lampTriggerP);
    const flashSpeed = phase === 'legendary' ? 18 : phase === 'rare' ? 14 : 10;
    const flashAlpha = lampActive ? 0.25 + 0.75 * Math.abs(Math.sin(elapsedSec * flashSpeed)) : 0;

    if (flashAlpha > 0) {
      const glowR = (phase === 'legendary' ? 52 : 42) * unit;
      const glowGrad = ctx.createRadialGradient(lampX, lampY, 2, lampX, lampY, glowR);
      glowGrad.addColorStop(0, `rgba(239, 68, 68, ${0.88 * flashAlpha})`);
      glowGrad.addColorStop(0.5, `rgba(239, 68, 68, ${0.34 * flashAlpha})`);
      glowGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(lampX, lampY, glowR, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#450A0A';
    ctx.strokeStyle = '#7F1D1D';
    ctx.lineWidth = 1;
    this._roundRectPath(ctx, toX(193), toY(13), 14 * sx, 8 * sy, 3 * sy);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = lampActive ? '#EF4444' : '#991B1B';
    ctx.beginPath();
    ctx.arc(lampX, lampY, 4.2 * unit, 0, Math.PI * 2);
    ctx.fill();

    // Puck starter nå lenger bak ved blålinja / midtsonen (y ~ 206)
    let puckX = 200;
    let puckY = 206;
    let trailFrom = null;
    let trailColor = '#38BDF8';
    let trailWidth = 3;
    let trailOpacity = 0;

    let goalieX = 200;
    const goalieY = 58;
    let gloveX = -14;
    let gloveY = -2;
    let gloveScale = 1;

    if (phase === 'idle') {
      puckX = 200 + Math.sin(elapsedSec * 2.2) * 16;
      puckY = 206;
    } else if (phase === 'save' || phase === 'expired') {
      const tShot = Math.max(0, Math.min(1, (p - 0.1) / 0.36));
      const ease = this._easeOutCubic(tShot);
      puckX = this._lerp(200, 185, ease);
      puckY = this._lerp(206, 57, ease);
      trailFrom = { x: 200, y: 206 };
      trailColor = '#EF4444';
      trailWidth = 2.8;
      trailOpacity = tShot < 1 ? 0.55 : 0;

      const gloveT = Math.max(0, Math.min(1, (p - 0.25) / 0.24));
      const pop = Math.sin(gloveT * Math.PI);
      goalieX = this._lerp(200, 190, pop);
      gloveX = this._lerp(-14, -17, pop);
      gloveY = this._lerp(-2, -3, pop);
      gloveScale = 1 + 0.3 * pop;
    } else if (phase === 'common') {
      const tShot = Math.max(0, Math.min(1, (p - 0.12) / 0.44));
      const ease = this._easeInOutQuad(tShot);
      puckX = this._lerp(205, 217, ease);
      puckY = this._lerp(204, 46, ease);
      trailFrom = { x: 205, y: 204 };
      trailColor = '#94A3B8';
      trailWidth = 2.4;
      trailOpacity = tShot < 1 ? 0.45 : 0;

      const gT = Math.max(0, Math.min(1, (p - 0.28) / 0.32));
      goalieX = this._lerp(200, 207, this._easeOutCubic(gT));
    } else if (phase === 'uncommon') {
      const tShot = Math.max(0, Math.min(1, (p - 0.12) / 0.34));
      const ease = this._easeOutCubic(tShot);
      puckX = this._lerp(132, 184, ease);
      puckY = this._lerp(208, 43, ease);
      trailFrom = { x: 132, y: 208 };
      trailColor = '#60A5FA';
      trailWidth = 3.2;
      trailOpacity = tShot < 1 ? 0.65 : 0;

      const gT = Math.max(0, Math.min(1, (p - 0.24) / 0.28));
      goalieX = this._lerp(200, 191, this._easeOutCubic(gT));
    } else if (phase === 'rare') {
      const tShot = Math.max(0, Math.min(1, (p - 0.12) / 0.28));
      const ease = this._easeOutCubic(tShot);
      puckX = this._lerp(282, 181, ease);
      puckY = this._lerp(202, 38, ease);
      trailFrom = { x: 282, y: 202 };
      trailColor = '#38BDF8';
      trailWidth = 4.2;
      trailOpacity = tShot < 1 ? 0.85 : 0;

      const gT = Math.max(0, Math.min(1, (p - 0.22) / 0.25));
      goalieX = this._lerp(200, 187, this._easeOutCubic(gT));
    } else if (phase === 'legendary') {
      if (p < 0.14) {
        const t = p / 0.14;
        puckX = this._lerp(200, 296, t);
        puckY = this._lerp(172, 114, t);
        trailFrom = { x: 200, y: 172 };
        trailColor = '#ef4444';
        trailWidth = 2.6;
        trailOpacity = 0.7;
        goalieX = this._lerp(200, 210, t);
      } else if (p < 0.28) {
        const t = (p - 0.14) / 0.14;
        puckX = this._lerp(296, 200, t);
        puckY = this._lerp(114, 154, t);
        trailFrom = { x: 296, y: 114 };
        trailColor = '#ef4444';
        trailWidth = 2.6;
        trailOpacity = 0.7;
        goalieX = this._lerp(210, 202, t);
      } else if (p < 0.42) {
        const t = (p - 0.28) / 0.14;
        puckX = this._lerp(200, 104, t);
        puckY = this._lerp(154, 112, t);
        trailFrom = { x: 200, y: 154 };
        trailColor = '#ef4444';
        trailWidth = 2.8;
        trailOpacity = 0.75;
        goalieX = this._lerp(202, 184, this._easeOutCubic(t));
      } else if (p < 0.56) {
        const t = (p - 0.42) / 0.14;
        puckX = this._lerp(104, 296, this._easeInOutQuad(t));
        puckY = this._lerp(112, 114, this._easeInOutQuad(t));
        trailFrom = { x: 104, y: 112 };
        trailColor = '#f8fafc';
        trailWidth = 3.2;
        trailOpacity = 0.85;
        goalieX = this._lerp(184, 176, this._easeOutCubic(t));
      } else {
        const tShot = Math.min(1, (p - 0.56) / 0.14);
        const ease = this._easeOutCubic(tShot);
        puckX = this._lerp(296, 216, ease);
        puckY = this._lerp(114, 40, ease);
        trailFrom = { x: 296, y: 114 };
        trailColor = '#ef4444';
        trailWidth = 4.2;
        trailOpacity = tShot < 1 ? 0.9 : 0;
        goalieX = 176;
      }
    }

    if (trailFrom && trailOpacity > 0) {
      this._drawDirectionalTrail(
        ctx,
        trailFrom.x,
        trailFrom.y,
        puckX,
        puckY,
        trailColor,
        trailWidth,
        trailOpacity,
        toX,
        toY
      );
    }

    const jerseyRed = '#ef4444';
    const jerseyWhite = '#f8fafc';
    if (phase === 'legendary' && p >= 0.02) {
      this._drawSkater(ctx, toX(200), toY(172), 0.95, unit, jerseyRed, jerseyWhite, toX(puckX), toY(puckY));
      this._drawSkater(ctx, toX(296), toY(114), 0.95, unit, jerseyRed, jerseyWhite, toX(puckX), toY(puckY));
      this._drawSkater(ctx, toX(104), toY(112), 0.95, unit, jerseyRed, jerseyWhite, toX(puckX), toY(puckY));
    }

    this._drawGoalie(ctx, toX(goalieX), toY(goalieY), gloveX * sx, gloveY * sy, gloveScale, unit);

    let bottleX = 210;
    let bottleY = 22;
    let bottleRot = 0;
    let bottleOpacity = 1;

    if (phase === 'legendary') {
      if (!this.state.finished && p >= 0.64) {
        const bT = Math.min(1, (p - 0.64) / 0.32);
        if (bT > 0.12) {
          this._spawnWaterSpray(toX(210), toY(22));
        }
        bottleX = this._lerp(210, 268, bT);
        bottleY = 22 - Math.sin(bT * Math.PI) * 34 + bT * 20;
        bottleRot = bT * 520;
        if (bT > 0.88) {
          bottleOpacity = Math.max(0, 1 - (bT - 0.88) * 8);
        }
      }

      this.state.waterDrops.forEach((d) => {
        if (d.isPaper) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, d.alpha);
          ctx.translate(d.x, d.y);
          ctx.rotate(d.rot);
          ctx.fillStyle = d.color;
          ctx.fillRect(-(d.w * unit) / 2, -(d.h * unit) / 2, d.w * unit, d.h * unit);
          ctx.restore();
        } else {
          ctx.fillStyle = `rgba(56, 189, 248, ${Math.max(0, d.alpha)})`;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    }

    if (isXmas) {
      this._drawGiftBox(ctx, toX(bottleX), toY(bottleY), bottleRot, bottleOpacity, unit);
    } else {
      this._drawWaterBottle(ctx, toX(bottleX), toY(bottleY), bottleRot, bottleOpacity, unit);
    }

    if (phase !== 'legendary' && this.state.sparks.length > 0) {
      const sparkColor = isGoalPhase ? '#fbbf24' : '#fde68a';
      ctx.save();
      ctx.strokeStyle = sparkColor;
      ctx.lineWidth = Math.max(1.2, 1.5 * unit);
      ctx.lineCap = 'round';
      this.state.sparks.forEach((s) => {
        ctx.globalAlpha = Math.max(0, Math.min(1, s.life / s.maxLife));
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x, s.y + s.len);
        ctx.stroke();
      });
      ctx.restore();
    }

    this._drawPuck(ctx, toX(puckX), toY(puckY), unit);

    const calloutTriggerP = phase === 'legendary' ? 0.68 : 0.44;
    if (phase !== 'idle' && (this.state.finished || p >= calloutTriggerP)) {
      const alpha = this.state.finished ? 1 : Math.min(1, (p - calloutTriggerP) / 0.12);

      ctx.save();
      ctx.globalAlpha = alpha;

      const badge = this._getBadgeMeta(phase);
      const textY = h * 0.54;
      const boxW = phase === 'legendary' ? Math.min(w * 0.86, 330) : w * 0.72;
      const boxX = (w - boxW) / 2;

      this._roundRectPath(ctx, boxX, textY - 17, boxW, 34, 11);
      ctx.fillStyle = 'rgba(6, 12, 22, 0.88)';
      ctx.fill();
      ctx.strokeStyle = badge.color;
      ctx.lineWidth = phase === 'legendary' ? 1.6 : 1.3;
      ctx.stroke();

      ctx.font = phase === 'legendary'
        ? '900 italic 15.5px Inter, system-ui, -apple-system, sans-serif'
        : '900 italic 17px Inter, system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = badge.color;
      ctx.fillText(badge.title, w / 2, textY + 1);

      if (this.state.pointsText) {
        const pillW = 84;
        const pillH = 21;
        const pillX = w / 2 - pillW / 2;
        const pillY = textY + 21;

        this._roundRectPath(ctx, pillX, pillY, pillW, pillH, 10.5);
        ctx.fillStyle = 'rgba(9, 15, 26, 0.94)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.font = '700 11px Inter, system-ui, -apple-system, sans-serif';
        ctx.fillStyle = '#f8fafc';
        ctx.fillText(this.state.pointsText, w / 2, pillY + pillH / 2 + 0.5);
      }

      ctx.restore();
    }

    ctx.restore();
  }

  _drawSkater(ctx, x, y, alpha, s, primaryColor, secondaryColor, targetX, targetY) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
    ctx.beginPath();
    ctx.ellipse(0, 6.5 * s, 11 * s, 4 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    const angle = Math.atan2((targetY - y) || -1, (targetX - x) || 0.001);
    ctx.save();
    ctx.rotate(angle);
    ctx.strokeStyle = secondaryColor;
    ctx.lineWidth = 2 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(4 * s, 2 * s);
    ctx.lineTo(15 * s, 4 * s);
    ctx.stroke();

    ctx.strokeStyle = primaryColor;
    ctx.lineWidth = 2.6 * s;
    ctx.beginPath();
    ctx.moveTo(15 * s, 4 * s);
    ctx.lineTo(18 * s, 1 * s);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = primaryColor;
    ctx.strokeStyle = secondaryColor;
    ctx.lineWidth = 1.6 * s;
    this._roundRectPath(ctx, -10 * s, -4.5 * s, 20 * s, 9 * s, 4.5 * s);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = secondaryColor;
    ctx.strokeStyle = primaryColor;
    ctx.lineWidth = 1.4 * s;
    ctx.beginPath();
    ctx.arc(0, -1.5 * s, 4.8 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  _drawGoalie(ctx, x, y, gloveX, gloveY, gloveScale, s) {
    ctx.save();
    ctx.translate(x, y);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.beginPath();
    ctx.ellipse(0, 5 * s, 14 * s, 5 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#F8FAFC';
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 1;
    this._roundRectPath(ctx, -12 * s, 0, 9 * s, 6 * s, 2 * s);
    ctx.fill();
    ctx.stroke();
    this._roundRectPath(ctx, 3 * s, 0, 9 * s, 6 * s, 2 * s);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2.2 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(9 * s, 2 * s);
    ctx.lineTo(18 * s, 10 * s);
    ctx.stroke();

    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 3.2 * s;
    ctx.beginPath();
    ctx.moveTo(18 * s, 10 * s);
    ctx.lineTo(8 * s, 13 * s);
    ctx.stroke();

    ctx.fillStyle = '#1E293B';
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 1.4 * s;
    this._roundRectPath(ctx, -13 * s, -7 * s, 26 * s, 9 * s, 4.5 * s);
    ctx.fill();
    ctx.stroke();

    ctx.save();
    ctx.translate(gloveX, gloveY);
    ctx.scale(gloveScale, gloveScale);
    ctx.fillStyle = '#F8FAFC';
    ctx.strokeStyle = '#EF4444';
    ctx.lineWidth = 1.5 * s;
    ctx.beginPath();
    ctx.arc(0, 0, 4.8 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#F8FAFC';
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 1.4 * s;
    ctx.beginPath();
    ctx.arc(0, -5 * s, 5.2 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1 * s;
    ctx.beginPath();
    ctx.moveTo(-2.5 * s, -4 * s);
    ctx.lineTo(2.5 * s, -4 * s);
    ctx.moveTo(-2 * s, -2 * s);
    ctx.lineTo(2 * s, -2 * s);
    ctx.stroke();

    ctx.restore();
  }

  _drawGiftBox(ctx, x, y, rotDeg, opacity, s) {
    if (opacity <= 0) return;
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.translate(x, y);
    ctx.rotate((rotDeg * Math.PI) / 180);

    ctx.fillStyle = '#DC2626';
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 0.8 * s;
    this._roundRectPath(ctx, -4.5 * s, -1 * s, 9 * s, 8.5 * s, 1.5 * s);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FACC15';
    ctx.fillRect(-1 * s, -1 * s, 2 * s, 8.5 * s);
    ctx.fillRect(-4.5 * s, 2.2 * s, 9 * s, 2 * s);

    ctx.fillStyle = '#EF4444';
    this._roundRectPath(ctx, -5 * s, -3 * s, 10 * s, 2.6 * s, 1 * s);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  _drawWaterBottle(ctx, x, y, rotDeg, opacity, s) {
    if (opacity <= 0) return;
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.translate(x, y);
    ctx.rotate((rotDeg * Math.PI) / 180);

    ctx.fillStyle = '#06B6D4';
    ctx.strokeStyle = '#67E8F9';
    ctx.lineWidth = 0.8 * s;
    this._roundRectPath(ctx, -3.5 * s, 0, 7 * s, 11 * s, 2 * s);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0E7490';
    ctx.fillRect(-3.5 * s, 4 * s, 7 * s, 2 * s);

    ctx.fillStyle = '#F8FAFC';
    this._roundRectPath(ctx, -2 * s, -2.5 * s, 4 * s, 3 * s, 0.8 * s);
    ctx.fill();

    ctx.restore();
  }

  _drawPuck(ctx, x, y, s) {
    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.beginPath();
    ctx.ellipse(x, y + 2 * s, 5.5 * s, 3 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#020617';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1 * s;
    ctx.beginPath();
    ctx.ellipse(x, y, 5 * s, 3.8 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  _getBadgeMeta(phase) {
    switch (phase) {
      case 'legendary':
        return { title: 'KRILLION DOLLAR SHOT!', color: '#fbbf24' };
      case 'rare':
        return { title: 'TOP CORNER SNIPE!', color: '#38bdf8' };
      case 'uncommon':
        return { title: 'WRIST SHOT GOAL!', color: '#60a5fa' };
      case 'common':
        return { title: 'TAP-IN GOAL!', color: '#cbd5e1' };
      case 'expired':
        return { title: "TIME'S UP! SAVED!", color: '#fbbf24' };
      default:
        return { title: 'SAVED!', color: '#f87171' };
    }
  }

  _roundRectPath(ctx, x, y, w, h, r) {
    const radius = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2));
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  destroy() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }
}
