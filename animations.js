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
    this.snowflakes = [];

    this._initSnowflakes();
    this._handleResize();
    window.addEventListener('resize', () => this._handleResize());
    requestAnimationFrame((t) => this._loop(t));
  }

  _isChristmas() {
    return Boolean(GAME_CONFIG?.CHRISTMAS_THEME);
  }

  _initSnowflakes() {
    this.snowflakes = Array.from({ length: 24 }, (_, i) => ({
      x: ((i * 37) % 100) / 100,
      y: ((i * 53) % 100) / 100,
      r: 1.5 + (i % 3) * 0.9,
      speedY: 0.08 + (i % 4) * 0.04,
      drift: (i % 2 === 0 ? 1 : -1) * 0.02
    }));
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

    const isScoring =
      type === 'goal' ||
      type === 'simple_goal' ||
      type === 'filthy_deke' ||
      type === 'krillion_dollar_shot';

    if (isScoring) {
      const count = type === 'krillion_dollar_shot' ? 56 : type === 'filthy_deke' ? 42 : 30;
      const palette = this._isChristmas()
        ? ['#ef4444', '#ffffff', '#facc15', '#22c55e', '#f87171']
        : ['#38bdf8', '#7dd3fc', '#e0f2fe', '#22c55e', '#fde047'];

      for (let i = 0; i < count; i++) {
        const angle = -Math.PI * 0.85 + Math.random() * Math.PI * 0.7;
        const speed = 1.4 + Math.random() * 4.2;
        this.particles.push({
          x: goalX + (Math.random() - 0.5) * 24,
          y: goalY + (Math.random() - 0.5) * 12,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          size: this._isChristmas() ? 4 + Math.random() * 4 : 2.5 + Math.random() * 3.5,
          color: palette[i % palette.length],
          alpha: 1,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.25,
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
    if (this._isChristmas()) {
      for (const flake of this.snowflakes) {
        flake.y += flake.speedY * 0.012;
        flake.x += flake.drift * 0.01;
        if (flake.y > 1.05) {
          flake.y = -0.05;
          flake.x = Math.random();
        }
        if (flake.x > 1.05) flake.x = -0.05;
        if (flake.x < -0.05) flake.x = 1.05;
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.isPaper ? 0.055 : 0.09;
      if (p.isPaper) {
        p.vx += Math.sin((nowMs + i * 37) * 0.008) * 0.03;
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

    // Bakgrunn og isflate (mer hvit snø-is i juletema)
    ctx.fillStyle = isXmas ? '#0f2920' : '#091422';
    ctx.fillRect(0, 0, w, h);

    const padX = 24;
    const padY = 12;
    const rinkW = Math.max(180, w - padX * 2);
    const rinkH = Math.max(100, h - padY * 2);

    ctx.save();
    this._roundRect(ctx, padX, padY, rinkW, rinkH, 24);
    ctx.fillStyle = isXmas ? '#dcebf5' : '#0f2238';
    ctx.fill();
    ctx.lineWidth = isXmas ? 2.5 : 2;
    ctx.strokeStyle = isXmas ? '#ffffff' : 'rgba(148, 163, 184, 0.35)';
    ctx.stroke();
    ctx.clip();

    // Snøfnugg på isen kun i juletema
    if (isXmas) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      for (const flake of this.snowflakes) {
        ctx.beginPath();
        ctx.arc(flake.x * w, flake.y * h, flake.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Blålinje og senterlinje
    const blueLineY = padY + rinkH * 0.68;
    ctx.strokeStyle = isXmas ? 'rgba(37, 99, 235, 0.45)' : 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padX, blueLineY);
    ctx.lineTo(padX + rinkW, blueLineY);
    ctx.stroke();

    // Mål og målgård øverst
    const goalX = w * 0.5;
    const goalY = padY + 26;
    const goalW = 74;
    const goalH = 26;

    ctx.fillStyle = isXmas ? 'rgba(220, 38, 38, 0.14)' : 'rgba(56, 189, 248, 0.14)';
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

    ctx.fillStyle = isXmas ? '#166534' : '#38bdf8';
    ctx.beginPath();
    ctx.arc(goalX + goalieShift, goalY + 4, 8, 0, Math.PI * 2);
    ctx.fill();

    // Julepakke på toppen av målet i juletema (sprekker når man scorer), ellers flaske
    const scored =
      this.outcomeType === 'goal' ||
      this.outcomeType === 'simple_goal' ||
      this.outcomeType === 'filthy_deke' ||
      this.outcomeType === 'krillion_dollar_shot';

    if (isXmas) {
      if (!scored) {
        this._drawGiftBox(ctx, goalX + goalW / 2 + 12, goalY - 10, 14, 12);
      } else {
        // Sprekt pakke / to halve pakkedeler på sidene
        this._drawGiftBox(ctx, goalX + goalW / 2 + 6, goalY - 12, 8, 7);
        this._drawGiftBox(ctx, goalX + goalW / 2 + 18, goalY - 6, 8, 7);
      }
    } else {
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(goalX + goalW / 2 + 8, goalY - 12, 7, 11);
    }

    // Puck
    const puckX = goalX;
    const puckY = scored ? goalY : padY + rinkH * 0.82;
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.ellipse(puckX, puckY, 6, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isXmas ? '#ffffff' : 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Gavepapir / partikler i lufta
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

    // Poeng-kall øverst ved målet når du scorer
    if (scored && this.outcomeLabel && elapsed < 1.8) {
      ctx.save();
      ctx.font = '800 13px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = isXmas ? '#ffffff' : '#fde047';
      ctx.shadowColor = 'rgba(0,0,0,0.65)';
      ctx.shadowBlur = 6;
      ctx.fillText(this.outcomeLabel, goalX, goalY - 16);
      ctx.restore();
    }
  }

  _drawGiftBox(ctx, x, y, w, h) {
    ctx.save();
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(x - w / 2, y - h / 2, w, h);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(x - w / 2, y - h / 2, w, h);

    // Gullbånd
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
