import { GAME_CONFIG } from './config.js';

export class ArenaAnimator {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.clockProgress = 1;
    this.outcomeType = null;
    this.outcomeLabel = '';
    this.outcomeStartMs = 0;
    this.particles = [];

    this._handleResize();
    window.addEventListener('resize', () => this._handleResize());
    requestAnimationFrame((t) => this._loop(t));
  }

  _isChristmas() {
    return Boolean(GAME_CONFIG?.CHRISTMAS_THEME);
  }

  _handleResize() {
    if (!this.canvas) return;
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(280, Math.round(rect.width || 520));
    const h = Math.max(140, Math.round(rect.height || 170));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    if (this.ctx) {
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    this.viewWidth = w;
    this.viewHeight = h;
  }

  setClockProgress(ratio) {
    this.clockProgress = Math.max(0, Math.min(1, Number(ratio) || 0));
  }

  resetIdle() {
    this.outcomeType = null;
    this.outcomeLabel = '';
    this.particles = [];
  }

  triggerOutcome(type, label = '') {
    this.outcomeType = type;
    this.outcomeLabel = label;
    this.outcomeStartMs = performance.now();

    const w = this.viewWidth || 520;
    const h = this.viewHeight || 170;
    const goalX = w * 0.5;
    const goalY = h * 0.24;
    const giftX = goalX;
    const giftY = goalY - 16;

    const isScoring =
      type === 'goal' ||
      type === 'simple_goal' ||
      type === 'filthy_deke' ||
      type === 'krillion_dollar_shot';

    if (isScoring) {
      const count = type === 'krillion_dollar_shot' ? 55 : type === 'filthy_deke' ? 40 : 28;
      const palette = this._isChristmas()
        ? ['#ef4444', '#ffffff', '#facc15', '#22c55e', '#fb7185']
        : ['#38bdf8', '#7dd3fc', '#e0f2fe', '#93c5fd'];

      for (let i = 0; i < count; i++) {
        const angle = -Math.PI * 0.9 + Math.random() * Math.PI * 0.8;
        const speed = 1.3 + Math.random() * 3.8;
        this.particles.push({
          x: this._isChristmas() ? giftX + (Math.random() - 0.5) * 14 : goalX + (Math.random() - 0.5) * 20,
          y: this._isChristmas() ? giftY : goalY - 8,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.1,
          size: this._isChristmas() ? 4 + Math.random() * 3.5 : 2.5 + Math.random() * 3,
          color: palette[i % palette.length],
          alpha: 1,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.24,
          isPaper: this._isChristmas()
        });
      }
    }
  }

  _loop(nowMs) {
    this._update(nowMs);
    this._draw(nowMs);
    requestAnimationFrame((t) => this._loop(t));
  }

  _update(nowMs) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.isPaper ? 0.05 : 0.08;
      if (p.isPaper) {
        p.vx += Math.sin((nowMs + i * 29) * 0.008) * 0.025;
      }
      p.rot += p.vRot;
      p.alpha -= 0.016;
      if (p.alpha <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  _draw(nowMs) {
    if (!this.ctx || !this.canvas) return;
    const ctx = this.ctx;
    const w = this.viewWidth || 520;
    const h = this.viewHeight || 170;
    const isXmas = this._isChristmas();

    ctx.clearRect(0, 0, w, h);

    // Standard isflate-bakgrunn (CSS-filter på canvas gir lysere vinter/snø-preg i juletema)
    ctx.fillStyle = '#091422';
    ctx.fillRect(0, 0, w, h);

    const padX = 24;
    const padY = 12;
    const rinkW = Math.max(180, w - padX * 2);
    const rinkH = Math.max(100, h - padY * 2);

    ctx.save();
    this._roundRect(ctx, padX, padY, rinkW, rinkH, 24);
    ctx.fillStyle = '#0f2238';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.stroke();
    ctx.clip();

    // Blålinje
    const blueLineY = padY + rinkH * 0.68;
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padX, blueLineY);
    ctx.lineTo(padX + rinkW, blueLineY);
    ctx.stroke();

    // Mål og målgård
    const goalX = w * 0.5;
    const goalY = padY + 26;
    const goalW = 74;
    const goalH = 26;

    ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.beginPath();
    ctx.arc(goalX, goalY + 8, 28, 0, Math.PI);
    ctx.fill();

    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3;
    ctx.strokeRect(goalX - goalW / 2, goalY - goalH / 2, goalW, goalH);

    // Keeper
    const elapsed = this.outcomeType ? (nowMs - this.outcomeStartMs) / 1000 : 0;
    const goalieShift =
      this.outcomeType === 'filthy_deke' || this.outcomeType === 'krillion_dollar_shot'
        ? Math.sin(elapsed * 16) * 14
        : 0;

    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(goalX + goalieShift, goalY + 4, 8, 0, Math.PI * 2);
    ctx.fill();

    // Oppå selve målet: gavepakke i juletema (sprekker når man scorer), ellers flaske
    const scored =
      this.outcomeType === 'goal' ||
      this.outcomeType === 'simple_goal' ||
      this.outcomeType === 'filthy_deke' ||
      this.outcomeType === 'krillion_dollar_shot';

    const topOfGoalY = goalY - goalH / 2 - 7;
    if (isXmas) {
      if (!scored) {
        this._drawGiftOnGoal(ctx, goalX, topOfGoalY, 15, 12);
      } else {
        this._drawGiftOnGoal(ctx, goalX - 9, topOfGoalY - 3, 8, 7);
        this._drawGiftOnGoal(ctx, goalX + 9, topOfGoalY - 3, 8, 7);
      }
    } else {
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(goalX - 3.5, topOfGoalY - 5, 7, 10);
    }

    // Puck
    const puckX = goalX;
    const puckY = scored ? goalY : padY + rinkH * 0.82;
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.ellipse(puckX, puckY, 6, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Gavepapir / partikler
    for (const p of this.particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.isPaper) {
        ctx.fillRect(-p.size * 0.7, -p.size * 0.35, p.size * 1.4, p.size * 0.7);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.restore();

    if (scored && this.outcomeLabel && elapsed < 1.8) {
      ctx.save();
      ctx.font = '800 13px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fde047';
      ctx.shadowColor = 'rgba(0,0,0,0.65)';
      ctx.shadowBlur = 6;
      ctx.fillText(this.outcomeLabel, goalX, goalY - 22);
      ctx.restore();
    }
  }

  _drawGiftOnGoal(ctx, x, y, w, h) {
    ctx.save();
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(x - w / 2, y - h / 2, w, h);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(x - w / 2, y - h / 2, w, h);

    ctx.fillStyle = '#facc15';
    ctx.fillRect(x - 1.5, y - h / 2, 3, h);
    ctx.fillRect(x - w / 2, y - 1.5, w, 3);
    ctx.restore();
  }

  _roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
}
