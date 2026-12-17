import { GAME_CONFIG } from './config.js';

const JERSEY_PALETTE = {
  crimson: { primary: '#dc2626', trim: '#ffffff' },
  navy: { primary: '#0f2952', trim: '#38bdf8' },
  royal: { primary: '#2563eb', trim: '#f8fafc' },
  forest: { primary: '#15803d', trim: '#fef08a' },
  gold: { primary: '#d97706', trim: '#0f172a' },
  white: { primary: '#f8fafc', trim: '#0284c7' }
};

const HELMET_PALETTE = {
  white: '#ffffff',
  black: '#1e293b',
  navy: '#0f2952',
  red: '#dc2626',
  gold: '#facc15',
  sky: '#38bdf8'
};

export const DEFAULT_PLAYER_GEAR = {
  username: 'Player',
  jerseyColor: 'crimson',
  helmetColor: 'white',
  shieldType: 'visor'
};

export function drawSkaterGearPreview(canvas, gear, yawDeg = 0) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const g = { ...DEFAULT_PLAYER_GEAR, ...(gear || {}) };
  const jersey = JERSEY_PALETTE[g.jerseyColor] || JERSEY_PALETTE.crimson;
  const helmetColor = HELMET_PALETTE[g.helmetColor] || HELMET_PALETTE.white;

  const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.82);
  skyGrad.addColorStop(0, '#e6f2fc');
  skyGrad.addColorStop(1, '#d4e8f8');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h * 0.82);

  const iceY = h * 0.82;
  ctx.fillStyle = '#cbe4f6';
  ctx.fillRect(0, iceY, w, h - iceY);

  ctx.strokeStyle = 'rgba(2, 132, 199, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, iceY);
  ctx.lineTo(w, iceY);
  ctx.stroke();

  const cx = w * 0.44;
  const rad = (Number(yawDeg) * Math.PI) / 180;
  const facing = Math.sin(rad);
  const depth = Math.cos(rad);
  const isFacingCamera = depth >= 0;

  ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
  ctx.beginPath();
  ctx.ellipse(cx + facing * 10, iceY + 3, 28 + Math.abs(facing) * 14, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  const roundRect = (x, y, rw, rh, rr) => {
    const r = Math.max(0, Math.min(rr, Math.abs(rw) / 2, Math.abs(rh) / 2));
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + rw, y, x + rw, y + rh, r);
    ctx.arcTo(x + rw, y + rh, x, y + rh, r);
    ctx.arcTo(x, y + rh, x, y, r);
    ctx.arcTo(x, y, x + rw, y, r);
    ctx.closePath();
  };

  const legSpread = 7 + Math.abs(facing) * 6;
  const legPositions = [
    { x: cx - legSpread * 0.55 + facing * 3, hipY: iceY - 28, footY: iceY - 4, back: facing > 0.2 },
    { x: cx + legSpread * 0.55 + facing * 4, hipY: iceY - 28, footY: iceY - 4, back: facing < -0.2 }
  ];

  [...legPositions].sort((a, b) => (b.back ? 1 : 0) - (a.back ? 1 : 0)).forEach((leg) => {
    const kneeX = leg.x + facing * 5;
    const kneeY = leg.hipY + 12;

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 7.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(leg.x, leg.hipY);
    ctx.lineTo(kneeX, kneeY);
    ctx.lineTo(leg.x + facing * 2, leg.footY - 4);
    ctx.stroke();

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(leg.x, leg.hipY);
    ctx.lineTo(kneeX, kneeY);
    ctx.lineTo(leg.x + facing * 2, leg.footY - 4);
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    roundRect(leg.x - 5 + facing * 2, leg.footY - 7, 13 + Math.abs(facing) * 4, 6, 2.5);
    ctx.fill();

    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(leg.x - 4 + facing * 2, leg.footY + 1);
    ctx.lineTo(leg.x + 10 + facing * 5, leg.footY + 1);
    ctx.stroke();
  });

  const torsoW = 24 + Math.abs(depth) * 10;
  const torsoH = 26;
  const torsoX = cx - torsoW / 2 + facing * 2;
  const torsoY = iceY - 52;

  ctx.fillStyle = jersey.primary;
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2;
  roundRect(torsoX, torsoY, torsoW, torsoH, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = jersey.trim;
  ctx.fillRect(torsoX + 2, torsoY + torsoH - 8, torsoW - 4, 3);
  ctx.fillRect(torsoX + 2, torsoY + 5, torsoW - 4, 2.5);

  const handX = cx + facing * 18;
  const handY = torsoY + 17;
  const bladeX = cx + facing * 34;
  const bladeY = iceY - 1;

  ctx.strokeStyle = jersey.primary;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx + facing * 6, torsoY + 7);
  ctx.lineTo(handX, handY);
  ctx.stroke();

  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx + facing * 6, torsoY + 7);
  ctx.lineTo(handX, handY);
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  roundRect(handX - 4.5, handY - 4, 9, 8, 3);
  ctx.fill();

  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(handX, handY + 2);
  ctx.lineTo(bladeX, bladeY);
  ctx.stroke();

  ctx.strokeStyle = jersey.primary;
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.moveTo(bladeX, bladeY);
  ctx.lineTo(bladeX + facing * 11, bladeY - 2);
  ctx.stroke();

  const puckX = bladeX + facing * 16;
  const puckY = iceY - 1.5;
  ctx.fillStyle = '#020617';
  roundRect(puckX - 5, puckY - 2.5, 10, 4.5, 1.5);
  ctx.fill();

  const headX = cx + facing * 3.5;
  const headY = torsoY - 10;
  const headR = 11.5;

  ctx.fillStyle = '#f1c29b';
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(headX, headY, headR - 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = helmetColor;
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  if (isFacingCamera) {
    ctx.arc(headX, headY - 1, headR, Math.PI * 0.95, Math.PI * 2.05);
  } else {
    ctx.arc(headX, headY - 1, headR, 0, Math.PI * 2);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (isFacingCamera && Math.abs(facing) < 0.92) {
    const faceOffsetX = facing * 5.5;
    if (g.shieldType === 'visor') {
      ctx.fillStyle = 'rgba(125, 211, 252, 0.72)';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 1.3;
      roundRect(headX + faceOffsetX - 6.5, headY - 2, 13, 6.5, 2.5);
      ctx.fill();
      ctx.stroke();
    } else if (g.shieldType === 'cage') {
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.2;
      const cxCage = headX + faceOffsetX;
      roundRect(cxCage - 6.5, headY - 2, 13, 7.5, 2.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cxCage - 3, headY - 2);
      ctx.lineTo(cxCage - 3, headY + 5.5);
      ctx.moveTo(cxCage + 3, headY - 2);
      ctx.lineTo(cxCage + 3, headY + 5.5);
      ctx.moveTo(cxCage - 6.5, headY + 2);
      ctx.lineTo(cxCage + 6.5, headY + 2);
      ctx.stroke();
    }
  }
}

export class ArenaAnimator {
  constructor(canvas, playerGear = DEFAULT_PLAYER_GEAR) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.playerGear = { ...DEFAULT_PLAYER_GEAR, ...(playerGear || {}) };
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

    if (this.canvas && this.ctx) {
      this._bindEvents();
      this.resize();
      this._loop(performance.now());
    }
  }

  setPlayerGear(gear) {
    this.playerGear = { ...DEFAULT_PLAYER_GEAR, ...(gear || {}) };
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
      boardGrad.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
      boardGrad.addColorStop(0.75, 'rgba(203, 213, 225, 0.85)');
      boardGrad.addColorStop(1, 'rgba(148, 163, 184, 0.45)');
    } else {
      boardGrad.addColorStop(0, 'rgba(51, 65, 85, 0.92)');
      boardGrad.addColorStop(0.75, 'rgba(71, 85, 105, 0.72)');
      boardGrad.addColorStop(1, 'rgba(100, 116, 139, 0.4)');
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
    redGrad.addColorStop(0, 'rgba(220, 38, 38, 0.95)');
    redGrad.addColorStop(0.8, 'rgba(220, 38, 38, 0.72)');
    redGrad.addColorStop(1, 'rgba(220, 38, 38, 0.35)');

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
      iceGrad.addColorStop(0, '#e9f4fc');
      iceGrad.addColorStop(0.68, '#f4f9fd');
      iceGrad.addColorStop(1, '#e1effa');
    } else {
      iceGrad.addColorStop(0, '#cfe6f7');
      iceGrad.addColorStop(0.68, '#e3f2fc');
      iceGrad.addColorStop(1, '#c8e2f5');
    }
    ctx.fillStyle = iceGrad;
    ctx.fillRect(0, 0, w, h);

    const stripeCount = 8;
    const stripeW = w / stripeCount;
    ctx.fillStyle = isXmas ? 'rgba(255, 255, 255, 0.45)' : 'rgba(255, 255, 255, 0.28)';
    for (let i = 0; i < stripeCount; i += 2) {
      ctx.fillRect(i * stripeW, 0, stripeW, h);
    }

    const { sx, sy, unit, toX, toY } = this._getRinkTransform(w, h);

    const boardLeft = toX(10);
    const boardRight = toX(390);
    const boardTop = toY(11);
    const cornerR = Math.min(28 * unit, (boardRight - boardLeft) * 0.08);

    this._drawBoardsAndCorners(ctx, w, h, boardLeft, boardRight, boardTop, cornerR, unit, isXmas);

    ctx.strokeStyle = 'rgba(220, 38, 38, 0.85)';
    ctx.lineWidth = Math.max(1.8, 2.2 * unit);
    ctx.beginPath();
    ctx.moveTo(boardLeft + 2, toY(54));
    ctx.lineTo(boardRight - 2, toY(54));
    ctx.stroke();

    const circleY = toY(114);
    const circleR = 34 * unit;
    [toX(88), toX(312)].forEach((cx) => {
      ctx.strokeStyle = 'rgba(220, 38, 38, 0.68)';
      ctx.lineWidth = Math.max(1.4, 1.7 * unit);
      ctx.beginPath();
      ctx.arc(cx, circleY, circleR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = 'rgba(220, 38, 38, 0.92)';
      ctx.beginPath();
      ctx.arc(cx, circleY, 3.2 * unit, 0, Math.PI * 2);
      ctx.fill();
    });

    const blueLineY = toY(182);
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(boardLeft + 2, blueLineY, boardRight - boardLeft - 4, Math.max(2.8, 3.8 * unit));

    const centerLineY = toY(232);
    ctx.save();
    ctx.strokeStyle = 'rgba(220, 38, 38, 0.84)';
    ctx.lineWidth = Math.max(2.8, 3.8 * unit);
    ctx.beginPath();
    ctx.moveTo(boardLeft + 2, centerLineY);
    ctx.lineTo(boardRight - 2, centerLineY);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.lineWidth = Math.max(1.4, 1.8 * unit);
    ctx.setLineDash([5 * unit, 5 * unit]);
    ctx.beginPath();
    ctx.moveTo(boardLeft + 8, centerLineY);
    ctx.lineTo(boardRight - 8, centerLineY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = 'rgba(2, 132, 199, 0.72)';
    ctx.lineWidth = Math.max(1.5, 1.9 * unit);
    ctx.beginPath();
    ctx.arc(toX(200), centerLineY, 32 * unit, Math.PI, Math.PI * 2, false);
    ctx.stroke();

    ctx.fillStyle = 'rgba(2, 132, 199, 0.92)';
    ctx.beginPath();
    ctx.arc(toX(200), centerLineY, 3.4 * unit, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = 'rgba(56, 189, 248, 0.34)';
    ctx.strokeStyle = 'rgba(2, 132, 199, 0.9)';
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

    ctx.fillStyle = 'rgba(15, 23, 42, 0.76)';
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
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.32)';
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

    ctx.strokeStyle = '#64748B';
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

    let puckX = 200;
    let puckY = 152;
    let trailFrom = null;
    let trailColor = '#0284c7';
    let trailWidth = 3;
    let trailOpacity = 0;

    let goalieX = 200;
    const goalieY = 58;
    let gloveX = -14;
    let gloveY = -2;
    let gloveScale = 1;

    let mySkaterX = 200 + Math.sin(elapsedSec * 2.2) * 16;
    let mySkaterY = 173;

    if (phase === 'idle') {
      const sway = Math.sin(elapsedSec * 2.2) * 16;
      mySkaterX = 200 + sway;
      mySkaterY = 173;
      puckX = mySkaterX + 7;
      puckY = 151;
    } else if (phase === 'save' || phase === 'expired') {
      const tShot = Math.max(0, Math.min(1, (p - 0.1) / 0.36));
      const ease = this._easeOutCubic(tShot);
      mySkaterX = 200;
      mySkaterY = 173;
      puckX = this._lerp(207, 185, ease);
      puckY = this._lerp(151, 57, ease);
      trailFrom = { x: 207, y: 151 };
      trailColor = '#EF4444';
      trailWidth = 2.8;
      trailOpacity = tShot < 1 ? 0.65 : 0;

      const gloveT = Math.max(0, Math.min(1, (p - 0.25) / 0.24));
      const pop = Math.sin(gloveT * Math.PI);
      goalieX = this._lerp(200, 190, pop);
      gloveX = this._lerp(-14, -17, pop);
      gloveY = this._lerp(-2, -3, pop);
      gloveScale = 1 + 0.3 * pop;
    } else if (phase === 'common') {
      const tShot = Math.max(0, Math.min(1, (p - 0.12) / 0.44));
      const ease = this._easeInOutQuad(tShot);
      mySkaterX = 205;
      mySkaterY = 173;
      puckX = this._lerp(212, 217, ease);
      puckY = this._lerp(151, 46, ease);
      trailFrom = { x: 212, y: 151 };
      trailColor = '#475569';
      trailWidth = 2.6;
      trailOpacity = tShot < 1 ? 0.55 : 0;

      const gT = Math.max(0, Math.min(1, (p - 0.28) / 0.32));
      goalieX = this._lerp(200, 207, this._easeOutCubic(gT));
    } else if (phase === 'uncommon') {
      const tShot = Math.max(0, Math.min(1, (p - 0.12) / 0.34));
      const ease = this._easeOutCubic(tShot);
      mySkaterX = 132;
      mySkaterY = 174;
      puckX = this._lerp(139, 184, ease);
      puckY = this._lerp(153, 43, ease);
      trailFrom = { x: 139, y: 153 };
      trailColor = '#0284c7';
      trailWidth = 3.2;
      trailOpacity = tShot < 1 ? 0.7 : 0;

      const gT = Math.max(0, Math.min(1, (p - 0.24) / 0.28));
      goalieX = this._lerp(200, 191, this._easeOutCubic(gT));
    } else if (phase === 'rare') {
      const tShot = Math.max(0, Math.min(1, (p - 0.12) / 0.28));
      const ease = this._easeOutCubic(tShot);
      mySkaterX = 282;
      mySkaterY = 171;
      puckX = this._lerp(289, 181, ease);
      puckY = this._lerp(150, 38, ease);
      trailFrom = { x: 289, y: 150 };
      trailColor = '#0369a1';
      trailWidth = 4.2;
      trailOpacity = tShot < 1 ? 0.85 : 0;

      const gT = Math.max(0, Math.min(1, (p - 0.22) / 0.25));
      goalieX = this._lerp(200, 187, this._easeOutCubic(gT));
    } else if (phase === 'legendary') {
      if (p < 0.14) {
        const t = p / 0.14;
        mySkaterX = this._lerp(200, 218, t);
        mySkaterY = this._lerp(173, 134, t);
        puckX = this._lerp(207, 296, t);
        puckY = this._lerp(151, 114, t);
        trailFrom = { x: 207, y: 151 };
        trailColor = '#dc2626';
        trailWidth = 2.8;
        trailOpacity = 0.75;
        goalieX = this._lerp(200, 210, t);
      } else if (p < 0.28) {
        const t = (p - 0.14) / 0.14;
        mySkaterX = this._lerp(218, 200, t);
        mySkaterY = this._lerp(134, 152, t);
        puckX = this._lerp(296, 200, t);
        puckY = this._lerp(114, 146, t);
        trailFrom = { x: 296, y: 114 };
        trailColor = '#dc2626';
        trailWidth = 2.8;
        trailOpacity = 0.75;
        goalieX = this._lerp(210, 202, t);
      } else if (p < 0.42) {
        const t = (p - 0.28) / 0.14;
        mySkaterX = this._lerp(200, 192, t);
        mySkaterY = this._lerp(152, 144, t);
        puckX = this._lerp(200, 104, t);
        puckY = this._lerp(146, 112, t);
        trailFrom = { x: 200, y: 146 };
        trailColor = '#dc2626';
        trailWidth = 3;
        trailOpacity = 0.8;
        goalieX = this._lerp(202, 184, this._easeOutCubic(t));
      } else if (p < 0.56) {
        const t = (p - 0.42) / 0.14;
        mySkaterX = this._lerp(192, 206, this._easeInOutQuad(t));
        mySkaterY = this._lerp(144, 138, this._easeInOutQuad(t));
        puckX = this._lerp(104, 296, this._easeInOutQuad(t));
        puckY = this._lerp(112, 114, this._easeInOutQuad(t));
        trailFrom = { x: 104, y: 112 };
        trailColor = '#0f172a';
        trailWidth = 3.2;
        trailOpacity = 0.82;
        goalieX = this._lerp(184, 176, this._easeOutCubic(t));
      } else {
        const tShot = Math.min(1, (p - 0.56) / 0.14);
        const ease = this._easeOutCubic(tShot);
        mySkaterX = 206;
        mySkaterY = 138;
        puckX = this._lerp(296, 216, ease);
        puckY = this._lerp(114, 40, ease);
        trailFrom = { x: 296, y: 114 };
        trailColor = '#dc2626';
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

    const matePrimary = '#1e293b';
    const mateTrim = '#94a3b8';
    if (phase === 'legendary' && p >= 0.02) {
      this._drawTeammateSkater(ctx, toX(296), toY(114), 0.92, unit, matePrimary, mateTrim, toX(puckX), toY(puckY));
      this._drawTeammateSkater(ctx, toX(104), toY(112), 0.92, unit, matePrimary, mateTrim, toX(puckX), toY(puckY));
    }

    this._drawCustomSkater(
      ctx,
      toX(mySkaterX),
      toY(mySkaterY),
      1,
      unit,
      this.playerGear,
      toX(puckX),
      toY(puckY)
    );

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
          ctx.fillStyle = `rgba(2, 132, 199, ${Math.max(0, d.alpha)})`;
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
      const sparkColor = isGoalPhase ? '#f59e0b' : '#dc2626';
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
      ctx.fillStyle = 'rgba(6, 12, 22, 0.9)';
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

  _drawCustomSkater(ctx, x, y, alpha, s, gear, targetX, targetY) {
    const g = { ...DEFAULT_PLAYER_GEAR, ...(gear || {}) };
    const jersey = JERSEY_PALETTE[g.jerseyColor] || JERSEY_PALETTE.crimson;
    const helmetColor = HELMET_PALETTE[g.helmetColor] || HELMET_PALETTE.white;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);

    const yaw = Math.atan2((targetY - y) || -1, (targetX - x) || 0.001);

    ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
    ctx.beginPath();
    ctx.ellipse(0, 6.2 * s, 11 * s, 3.8 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.rotate(yaw);
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2.1 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(5 * s, 1.5 * s);
    ctx.lineTo(15.5 * s, 2.2 * s);
    ctx.stroke();

    ctx.strokeStyle = jersey.primary;
    ctx.lineWidth = 2.8 * s;
    ctx.beginPath();
    ctx.moveTo(15.5 * s, 2.2 * s);
    ctx.lineTo(19 * s, -0.5 * s);
    ctx.stroke();
    ctx.restore();

    const dirX = Math.cos(yaw);
    const dirY = Math.sin(yaw);

    ctx.fillStyle = jersey.primary;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.5 * s;
    this._roundRectPath(ctx, -10 * s, -4.2 * s, 20 * s, 8.4 * s, 4.2 * s);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = jersey.trim;
    ctx.lineWidth = 1.4 * s;
    ctx.beginPath();
    ctx.moveTo(-7 * s, 0);
    ctx.lineTo(7 * s, 0);
    ctx.stroke();

    const headX = dirX * 1.4 * s;
    const headY = -1.6 * s + dirY * 1.2 * s;
    ctx.fillStyle = helmetColor;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.45 * s;
    ctx.beginPath();
    ctx.arc(headX, headY, 4.9 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (g.shieldType === 'visor') {
      ctx.fillStyle = 'rgba(125, 211, 252, 0.78)';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 0.95 * s;
      this._roundRectPath(
        ctx,
        headX - 3.2 * s + dirX * 1.6 * s,
        headY - 2.6 * s + dirY * 1.6 * s,
        6.4 * s,
        2.4 * s,
        1.1 * s
      );
      ctx.fill();
      ctx.stroke();
    } else if (g.shieldType === 'cage') {
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 0.95 * s;
      const cx = headX + dirX * 1.6 * s;
      const cy = headY - 1.2 * s + dirY * 1.6 * s;
      ctx.beginPath();
      ctx.moveTo(cx - 2.8 * s, cy - 1.2 * s);
      ctx.lineTo(cx + 2.8 * s, cy - 1.2 * s);
      ctx.moveTo(cx - 2.4 * s, cy + 0.5 * s);
      ctx.lineTo(cx + 2.4 * s, cy + 0.5 * s);
      ctx.moveTo(cx - 1 * s, cy - 2 * s);
      ctx.lineTo(cx - 1 * s, cy + 1 * s);
      ctx.moveTo(cx + 1 * s, cy - 2 * s);
      ctx.lineTo(cx + 1 * s, cy + 1 * s);
      ctx.stroke();
    }

    ctx.restore();
  }

  _drawTeammateSkater(ctx, x, y, alpha, s, primaryColor, secondaryColor, targetX, targetY) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);

    ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
    ctx.beginPath();
    ctx.ellipse(0, 6.5 * s, 10.5 * s, 3.8 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    const angle = Math.atan2((targetY - y) || -1, (targetX - x) || 0.001);
    ctx.save();
    ctx.rotate(angle);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(4 * s, 2 * s);
    ctx.lineTo(14 * s, 3.5 * s);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = primaryColor;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.5 * s;
    this._roundRectPath(ctx, -9.5 * s, -4 * s, 19 * s, 8.5 * s, 4.2 * s);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = secondaryColor;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.3 * s;
    ctx.beginPath();
    ctx.arc(0, -1.5 * s, 4.5 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  _drawGoalie(ctx, x, y, gloveX, gloveY, gloveScale, s) {
    ctx.save();
    ctx.translate(x, y);

    ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
    ctx.beginPath();
    ctx.ellipse(0, 5 * s, 14 * s, 5 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.2 * s;
    this._roundRectPath(ctx, -12 * s, 0, 9 * s, 6 * s, 2 * s);
    ctx.fill();
    ctx.stroke();
    this._roundRectPath(ctx, 3 * s, 0, 9 * s, 6 * s, 2 * s);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#334155';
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
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.4 * s;
    this._roundRectPath(ctx, -13 * s, -7 * s, 26 * s, 9 * s, 4.5 * s);
    ctx.fill();
    ctx.stroke();

    ctx.save();
    ctx.translate(gloveX, gloveY);
    ctx.scale(gloveScale, gloveScale);
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#EF4444';
    ctx.lineWidth = 1.6 * s;
    ctx.beginPath();
    ctx.arc(0, 0, 4.8 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.4 * s;
    ctx.beginPath();
    ctx.arc(0, -5 * s, 5.2 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1.1 * s;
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
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 0.9 * s;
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

    ctx.fillStyle = '#0284c7';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 0.9 * s;
    this._roundRectPath(ctx, -3.5 * s, 0, 7 * s, 11 * s, 2 * s);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0369a1';
    ctx.fillRect(-3.5 * s, 4 * s, 7 * s, 2 * s);

    ctx.fillStyle = '#FFFFFF';
    this._roundRectPath(ctx, -2 * s, -2.5 * s, 4 * s, 3 * s, 0.8 * s);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  _drawPuck(ctx, x, y, s) {
    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
    ctx.beginPath();
    ctx.ellipse(x, y + 2.2 * s, 5.4 * s, 2.9 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#020617';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.2 * s;
    ctx.beginPath();
    ctx.ellipse(x, y, 4.8 * s, 3.6 * s, 0, 0, Math.PI * 2);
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
