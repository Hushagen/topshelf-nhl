import {
  TopShelfEngine,
  normalizeQuestion,
  getTodayKey,
  getPlayerRole,
  getDailyWorldStats,
  TOTAL_ROUNDS,
  SHOT_CLOCK_SECONDS
} from './game.js';
import { ArenaAnimator } from './animations.js';

// Set to false before release so Daily Challenge is strictly 1 shift per day
const DEV_ALLOW_REPLAY = false;
const MAX_SHIFT_SCORE = TOTAL_ROUNDS * 100;

const STORAGE_KEYS = {
  dailyHistory: 'top_shelf_nhl_daily_v1',
  streak: 'top_shelf_nhl_streak_v1',
  hasPass: 'top_shelf_nhl_pass_v1',
  practiceCount: 'top_shelf_nhl_practice_count_v1'
};

const FALLBACK_QUESTIONS = [
  {
    id: 'fb-1',
    category: 'Players',
    prompt: 'Name a player who has recorded 100 or more assists in a single NHL regular season.',
    answers: [
      { value: 'Wayne Gretzky', aliases: ['Gretzky', 'The Great One'], rarity: 'common' },
      { value: 'Connor McDavid', aliases: ['McDavid', 'McJesus'], rarity: 'uncommon' },
      { value: 'Mario Lemieux', aliases: ['Lemieux', 'Super Mario'], rarity: 'rare' },
      { value: 'Nikita Kucherov', aliases: ['Kucherov', 'Kuch'], rarity: 'rare' },
      { value: 'Bobby Orr', aliases: ['Orr'], rarity: 'legendary' }
    ],
    detail: 'Five players in NHL history have reached 100 assists in a single season.'
  },
  {
    id: 'fb-2',
    category: 'Teams',
    prompt: 'Name one of the Original Six NHL franchises.',
    answers: [
      { value: 'Toronto Maple Leafs', aliases: ['Maple Leafs', 'Leafs', 'Toronto'], rarity: 'common' },
      { value: 'Montreal Canadiens', aliases: ['Canadiens', 'Habs', 'Montreal'], rarity: 'common' },
      { value: 'Boston Bruins', aliases: ['Bruins', 'Boston'], rarity: 'uncommon' },
      { value: 'Detroit Red Wings', aliases: ['Red Wings', 'Wings', 'Detroit'], rarity: 'uncommon' },
      { value: 'New York Rangers', aliases: ['Rangers', 'NY Rangers'], rarity: 'rare' },
      { value: 'Chicago Blackhawks', aliases: ['Blackhawks', 'Hawks', 'Chicago'], rarity: 'rare' }
    ],
    detail: 'The Original Six teams competed together from 1942 until the 1967 expansion.'
  },
  {
    id: 'fb-3',
    category: 'History',
    prompt: 'Name a team from the former World Hockey Association (WHA) that joined the NHL in 1979.',
    answers: [
      { value: 'Edmonton Oilers', aliases: ['Oilers', 'Edmonton'], rarity: 'common' },
      { value: 'Quebec Nordiques', aliases: ['Nordiques', 'Quebec'], rarity: 'uncommon' },
      { value: 'Hartford Whalers', aliases: ['Whalers', 'Hartford'], rarity: 'rare' },
      { value: 'Winnipeg Jets', aliases: ['Jets', 'Winnipeg'], rarity: 'rare' }
    ],
    detail: 'Four WHA clubs joined the NHL in 1979: Edmonton, Quebec, Hartford, and Winnipeg.'
  },
  {
    id: 'fb-4',
    category: 'Trophies',
    prompt: 'Name an annual NHL award presented for excellence during the regular season.',
    answers: [
      { value: 'Hart Memorial Trophy', aliases: ['Hart Trophy', 'Hart'], rarity: 'common' },
      { value: 'Art Ross Trophy', aliases: ['Art Ross', 'Ross Trophy'], rarity: 'common' },
      { value: 'Maurice Richard Trophy', aliases: ['Rocket Richard', 'Richard Trophy'], rarity: 'uncommon' },
      { value: 'Vezina Trophy', aliases: ['Vezina'], rarity: 'uncommon' },
      { value: 'Calder Memorial Trophy', aliases: ['Calder Trophy', 'Calder'], rarity: 'rare' },
      { value: 'Lady Byng Memorial Trophy', aliases: ['Lady Byng', 'Byng'], rarity: 'legendary' }
    ],
    detail: 'Regular-season hardware honors top scorers, goalies, rookies, and sportsmanship.'
  },
  {
    id: 'fb-5',
    category: 'Players',
    prompt: 'Name a goaltender who has scored a goal in an NHL regular-season or playoff game.',
    answers: [
      { value: 'Martin Brodeur', aliases: ['Brodeur', 'Marty'], rarity: 'common' },
      { value: 'Ron Hextall', aliases: ['Hextall'], rarity: 'uncommon' },
      { value: 'Pekka Rinne', aliases: ['Rinne'], rarity: 'uncommon' },
      { value: 'Linus Ullmark', aliases: ['Ullmark'], rarity: 'rare' },
      { value: 'Filip Gustavsson', aliases: ['Gustavsson'], rarity: 'rare' },
      { value: 'Tristan Jarry', aliases: ['Jarry'], rarity: 'rare' },
      { value: 'Billy Smith', aliases: ['Smith'], rarity: 'legendary' }
    ],
    detail: 'Goalie goals remain one of hockey’s rarest moments.'
  },
  {
    id: 'fb-6',
    category: 'Teams',
    prompt: 'Name a franchise that has won the Stanley Cup in the salary-cap era (2005–06 or later).',
    answers: [
      { value: 'Pittsburgh Penguins', aliases: ['Penguins', 'Pens', 'Pittsburgh'], rarity: 'common' },
      { value: 'Chicago Blackhawks', aliases: ['Blackhawks', 'Hawks', 'Chicago'], rarity: 'common' },
      { value: 'Tampa Bay Lightning', aliases: ['Lightning', 'Bolts', 'Tampa Bay'], rarity: 'common' },
      { value: 'Boston Bruins', aliases: ['Bruins', 'Boston'], rarity: 'uncommon' },
      { value: 'Colorado Avalanche', aliases: ['Avalanche', 'Avs', 'Colorado'], rarity: 'uncommon' },
      { value: 'Florida Panthers', aliases: ['Panthers', 'Cats', 'Florida'], rarity: 'uncommon' },
      { value: 'Carolina Hurricanes', aliases: ['Hurricanes', 'Canes', 'Carolina'], rarity: 'rare' },
      { value: 'St. Louis Blues', aliases: ['Blues', 'St. Louis'], rarity: 'rare' }
    ],
    detail: 'Twelve franchises have won the Stanley Cup since the salary cap began.'
  }
];

function isScoringOutcome(outcome) {
  return (
    outcome === 'goal' ||
    outcome === 'simple_goal' ||
    outcome === 'filthy_deke' ||
    outcome === 'krillion_dollar_shot'
  );
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors
  }
}

function formatDateLabel(dateKey) {
  const parts = String(dateKey || '').split('-');
  if (parts.length !== 3) return dateKey;
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const monthIdx = Math.max(0, Math.min(11, Number(parts[1]) - 1));
  const day = Number(parts[2]) || 1;
  return `${months[monthIdx]} ${day}`;
}

class TopShelfApp {
  constructor() {
    this.dom = {
      dateLabel: document.getElementById('date-label'),
      streakValue: document.getElementById('streak-value'),
      passBtn: document.getElementById('pass-btn'),
      soundBtn: document.getElementById('sound-btn'),
      roundDots: document.getElementById('round-dots'),
      scoreValue: document.getElementById('score-value'),
      arenaCanvas: document.getElementById('arena-canvas'),
      clockBarFill: document.getElementById('clock-bar-fill'),
      roundLabel: document.getElementById('round-label'),
      categoryPill: document.getElementById('category-pill'),
      clockValue: document.getElementById('clock-value'),
      questionPrompt: document.getElementById('question-prompt'),
      startRoundWrap: document.getElementById('start-round-wrap'),
      startRoundBtn: document.getElementById('start-round-btn'),
      didYouMeanBar: document.getElementById('did-you-mean-bar'),
      guessForm: document.getElementById('guess-form'),
      guessInput: document.getElementById('guess-input'),
      shootBtn: document.getElementById('shoot-btn'),
      whistleBtn: document.getElementById('whistle-btn'),
      statusMessage: document.getElementById('status-message'),
      outcomePanel: document.getElementById('outcome-panel'),
      outcomeBadge: document.getElementById('outcome-badge'),
      outcomePoints: document.getElementById('outcome-points'),
      outcomeHeadline: document.getElementById('outcome-headline'),
      outcomeNote: document.getElementById('outcome-note'),
      outcomeDetail: document.getElementById('outcome-detail'),
      acceptedList: document.getElementById('accepted-list'),
      nextRoundBtn: document.getElementById('next-round-btn'),
      boxScoreBackdrop: document.getElementById('box-score-backdrop'),
      boxScoreCard: document.getElementById('box-score-card'),
      closeBoxBtn: document.getElementById('close-box-btn'),
      roleBadge: document.getElementById('role-badge'),
      roleSummary: document.getElementById('role-summary'),
      finalScoreValue: document.getElementById('final-score-value'),
      finalSummaryMeta: document.getElementById('final-score-meta'),
      boxScoreList: document.getElementById('box-score-list'),
      worldAvgLabel: document.getElementById('world-avg-label'),
      worldChart: document.getElementById('world-chart'),
      worldPercentileText: document.getElementById('world-percentile-text'),
      shareScoreBtn: document.getElementById('share-score-btn'),
      replayBtn: document.getElementById('replay-btn')
    };

    this.soundEnabled = true;
    this.audioCtx = null;
    this.tickInterval = null;
    this.lastTickMs = null;
    this.pendingSuggestion = null;
    this.latestSnapshot = null;
    this.shareResetTimeout = null;

    this.dailyHistory = loadJson(STORAGE_KEYS.dailyHistory, {});
    this.streak = Number(loadJson(STORAGE_KEYS.streak, 0)) || 0;
    this.hasPass = Boolean(loadJson(STORAGE_KEYS.hasPass, false));
    this.practiceCount = Number(loadJson(STORAGE_KEYS.practiceCount, 0)) || 0;

    this.engine = new TopShelfEngine([], {
      totalRounds: TOTAL_ROUNDS,
      shotClockSeconds: SHOT_CLOCK_SECONDS
    });

    this.animator = new ArenaAnimator(this.dom.arenaCanvas);
    this._bindEvents();
  }

  _canReplayNow() {
    return DEV_ALLOW_REPLAY || this.hasPass;
  }

  async init() {
    if (this.dom.dateLabel) {
      this.dom.dateLabel.textContent = formatDateLabel(getTodayKey());
    }
    this._updatePassButton();
    this._updateStreakDisplay();

    const questions = await this._loadQuestions();
    this.engine.setQuestions(questions);

    const todayKey = getTodayKey();
    const completedToday = this.dailyHistory[todayKey];

    if (completedToday && !this._canReplayNow()) {
      this.engine.startShift('daily');
      this.engine.score = completedToday.score;
      this.engine.results = completedToday.results || [];
      this.engine.roundIndex = this.engine.roundQuestions.length;
      this._renderAll();
      this._openBoxScore(this.engine.getSnapshot());
      this._setStatus('Daily Challenge completed for today. Unlimited Pass coming soon!');
    } else {
      this.engine.startShift('daily');
      this._startClockLoop();
      this._renderAll();
    }
  }

  async _loadQuestions() {
    try {
      const manifestRes = await fetch('./data/manifest.json', { cache: 'no-store' });
      if (!manifestRes.ok) throw new Error('Manifest missing');
      const manifest = await manifestRes.json();
      const entries = Array.isArray(manifest.categories) ? manifest.categories : [];

      const loaded = [];
      for (const entry of entries) {
        if (!entry?.file) continue;
        try {
          const res = await fetch(`./data/${entry.file}`, { cache: 'no-store' });
          if (!res.ok) continue;
          const items = await res.json();
          if (Array.isArray(items)) {
            for (const raw of items) {
              const norm = normalizeQuestion(raw, entry.category || 'NHL');
              if (norm) loaded.push(norm);
            }
          }
        } catch {
          // Skip unreadable category file
        }
      }

      if (loaded.length >= TOTAL_ROUNDS) {
        return loaded;
      }
    } catch {
      // Fallback when opened without data manifest
    }

    return FALLBACK_QUESTIONS
      .map((q) => normalizeQuestion(q, q.category))
      .filter(Boolean);
  }

  _bindEvents() {
    this.dom.startRoundBtn?.addEventListener('click', () => {
      if (this.engine.isFinished() || this.engine.roundResolved) return;
      this.engine.startCurrentRound();
      this.lastTickMs = performance.now();
      this._clearDidYouMean();
      this._setStatus('');
      this._renderAll();
      this.dom.guessInput?.focus();
    });

    this.dom.guessInput?.addEventListener('input', () => {
      if (this.pendingSuggestion) {
        this._clearDidYouMean();
      }
    });

    this.dom.guessForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      this._handleGuessSubmit();
    });

    this.dom.whistleBtn?.addEventListener('click', () => {
      if (this.engine.isFinished() || this.engine.roundResolved || !this.engine.roundStarted) return;
      this._clearDidYouMean();
      const res = this.engine.whistle();
      if (res) {
        this._playSound('expired');
        this._onRoundResolved(res);
      }
    });

    this.dom.nextRoundBtn?.addEventListener('click', () => {
      this._clearDidYouMean();
      this.animator.resetIdle();
      const snap = this.engine.nextRound();
      if (snap.finished) {
        this._onShiftFinished(snap);
      } else {
        this.lastTickMs = performance.now();
        this._clearOutcomePanel();
        this._setStatus('');
        this._renderAll();
        this.dom.guessInput?.focus();
      }
    });

    this.dom.shareScoreBtn?.addEventListener('click', () => {
      this._handleShareScore();
    });

    this.dom.replayBtn?.addEventListener('click', () => {
      this._handleReplayRequest();
    });

    this.dom.closeBoxBtn?.addEventListener('click', () => {
      this._closeBoxScore();
    });

    this.dom.boxScoreBackdrop?.addEventListener('click', (e) => {
      if (e.target === this.dom.boxScoreBackdrop) {
        this._closeBoxScore();
      }
    });

    this.dom.passBtn?.addEventListener('click', () => {
      if (this._canReplayNow()) {
        this.practiceCount += 1;
        saveJson(STORAGE_KEYS.practiceCount, this.practiceCount);
        this._closeBoxScore();
        this._clearDidYouMean();
        this.animator.resetIdle();
        this._clearOutcomePanel();
        this.engine.startShift('practice', this.practiceCount);
        this._startClockLoop();
        this._renderAll();
        this._setStatus(DEV_ALLOW_REPLAY ? 'Dev test shift started — press Start.' : 'Unlimited Pass active — press Start.');
      } else {
        this._setStatus(
          '1 Daily shift per day. Unlimited Pass (extra shifts & more questions) coming soon!'
        );
      }
    });

    this.dom.soundBtn?.addEventListener('click', () => {
      this.soundEnabled = !this.soundEnabled;
      this.dom.soundBtn.setAttribute('aria-pressed', String(this.soundEnabled));
      this.dom.soundBtn.textContent = this.soundEnabled ? '🔊' : '🔇';
    });
  }

  _buildShareText(snap) {
    const data = snap || this.latestSnapshot || this.engine.getSnapshot();
    const dateText = formatDateLabel(getTodayKey());
    const maxScore = (data.totalRounds || TOTAL_ROUNDS) * 100;
    const results = Array.isArray(data.results) ? data.results : [];
    const emojis = results
      .map((r) => (isScoringOutcome(r.outcome) ? '🥅' : '❌'))
      .join(' ');
    const url = window.location.origin;

    return [
      `TOP SHELF • ${dateText} 🏒`,
      `${emojis} (${data.score} / ${maxScore})`,
      url
    ].join('\n');
  }

  async _handleShareScore() {
    const text = this._buildShareText(this.latestSnapshot);
    let copied = false;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        copied = document.execCommand('copy');
        document.body.removeChild(area);
      } catch {
        copied = false;
      }
    }

    if (this.dom.shareScoreBtn) {
      this.dom.shareScoreBtn.textContent = copied ? 'Copied! ✅' : 'Copy failed ❌';
      if (this.shareResetTimeout) clearTimeout(this.shareResetTimeout);
      this.shareResetTimeout = setTimeout(() => {
        if (this.dom.shareScoreBtn) {
          this.dom.shareScoreBtn.textContent = 'Share Score 📋';
        }
      }, 2000);
    }
  }

  _handleReplayRequest() {
    if (!this._canReplayNow()) {
      this._setStatus('Daily Challenge complete for today. Unlimited Pass coming soon!');
      return;
    }

    this.practiceCount += 1;
    saveJson(STORAGE_KEYS.practiceCount, this.practiceCount);
    this._closeBoxScore();
    this._clearDidYouMean();
    this.animator.resetIdle();
    this._clearOutcomePanel();
    this.engine.startShift('practice', this.practiceCount);
    this._startClockLoop();
    this._renderAll();
    this._setStatus('New shift ready — press Start.');
  }

  _handleGuessSubmit() {
    if (this.engine.isFinished() || this.engine.roundResolved || !this.engine.roundStarted) return;

    const raw = (this.dom.guessInput?.value || '').trim();

    if (this.pendingSuggestion) {
      const confirmed = this.pendingSuggestion;
      this._clearDidYouMean();
      if (this.dom.guessInput) {
        this.dom.guessInput.value = '';
      }
      const res = this.engine.submitGuess(raw || confirmed.label, confirmed);
      if (res?.resolved) {
        this._playSound(res.outcome);
        this._onRoundResolved(res);
      }
      return;
    }

    if (!raw) {
      this._setStatus('Type an answer and press Enter.');
      this.dom.guessInput?.focus();
      return;
    }

    const res = this.engine.submitGuess(raw);
    if (!res) return;

    if (res.needsConfirm && res.suggestion) {
      this.pendingSuggestion = res.suggestion;
      this._showDidYouMean(res.suggestion.label);
      this._setStatus('');
      return;
    }

    if (this.dom.guessInput) {
      this.dom.guessInput.value = '';
    }

    if (!res.resolved) {
      this._playSound('save');
      this.animator.triggerOutcome('save');
      this._setStatus(res.message || 'Saved! Keep shooting.');
      this._renderHeaderAndClock();
      this.dom.guessInput?.focus();
      return;
    }

    this._playSound(res.outcome);
    this._onRoundResolved(res);
  }

  _showDidYouMean(suggestionLabel) {
    if (!this.dom.didYouMeanBar) return;
    this.dom.didYouMeanBar.hidden = false;
    this.dom.didYouMeanBar.innerHTML =
      `Did you mean <strong>${this._escapeHtml(suggestionLabel)}</strong>? Press Enter to confirm`;
  }

  _clearDidYouMean() {
    this.pendingSuggestion = null;
    if (this.dom.didYouMeanBar) {
      this.dom.didYouMeanBar.hidden = true;
      this.dom.didYouMeanBar.textContent = '';
    }
  }

  _onRoundResolved(res) {
    this._clearDidYouMean();
    this._setStatus('');
    const ptsLabel = res.pointsEarned > 0 ? `+${res.pointsEarned} pts` : '';
    this.animator.triggerOutcome(res.outcome, ptsLabel);
    this._renderHeaderAndClock();
    this._renderOutcomePanel(res);
  }

  _onShiftFinished(snap) {
    if (snap.mode === 'daily') {
      const todayKey = getTodayKey();
      const isNewCompletion = !this.dailyHistory[todayKey];
      this.dailyHistory[todayKey] = {
        score: snap.score,
        results: snap.results
      };
      saveJson(STORAGE_KEYS.dailyHistory, this.dailyHistory);

      if (isNewCompletion) {
        this.streak += 1;
        saveJson(STORAGE_KEYS.streak, this.streak);
        this._updateStreakDisplay();
      }
    }

    this._clearOutcomePanel();
    this._renderAll();
    this._openBoxScore(snap);
  }

  _openBoxScore(snap) {
    this.latestSnapshot = snap;
    this._renderBoxScore(snap);
    if (this.dom.boxScoreBackdrop) {
      this.dom.boxScoreBackdrop.hidden = false;
    }
  }

  _closeBoxScore() {
    if (this.dom.boxScoreBackdrop) {
      this.dom.boxScoreBackdrop.hidden = true;
    }
  }

  _startClockLoop() {
    if (this.tickInterval) clearInterval(this.tickInterval);
    this.lastTickMs = performance.now();

    this.tickInterval = setInterval(() => {
      const now = performance.now();
      const dt = (now - this.lastTickMs) / 1000;
      this.lastTickMs = now;

      if (this.engine.isFinished() || this.engine.roundResolved || !this.engine.roundStarted) {
        this._renderClockOnly();
        return;
      }

      const tickRes = this.engine.tick(dt);
      this._renderClockOnly();

      if (tickRes.expired && tickRes.outcome) {
        this._playSound('expired');
        this._onRoundResolved(tickRes.outcome);
      }
    }, 100);
  }

  _renderAll() {
    const snap = this.engine.getSnapshot();
    this._renderHeaderAndClock(snap);
    this._renderQuestion(snap);
  }

  _renderClockOnly() {
    const snap = this.engine.getSnapshot();
    const ratio = snap.shotClockSeconds > 0
      ? snap.timeRemaining / snap.shotClockSeconds
      : 0;
    this.animator.setClockProgress(ratio);

    if (this.dom.clockValue) {
      this.dom.clockValue.textContent = `${snap.timeRemaining.toFixed(1)}s`;
      this.dom.clockValue.classList.toggle(
        'clock-low',
        snap.roundStarted && snap.timeRemaining <= 5 && !snap.roundResolved
      );
    }
    if (this.dom.clockBarFill) {
      this.dom.clockBarFill.style.width = `${Math.max(0, Math.min(100, ratio * 100))}%`;
    }
  }

  _renderHeaderAndClock(snap = this.engine.getSnapshot()) {
    if (this.dom.scoreValue) {
      this.dom.scoreValue.textContent = String(snap.score);
    }

    if (this.dom.roundDots) {
      this.dom.roundDots.innerHTML = '';
      for (let i = 0; i < snap.totalRounds; i++) {
        const dot = document.createElement('span');
        dot.className = 'round-dot';
        const r = snap.results[i];
        if (r) {
          if (r.outcome === 'krillion_dollar_shot' || r.outcome === 'filthy_deke') dot.classList.add('dot-deke');
          else if (r.outcome === 'goal' || r.outcome === 'simple_goal') dot.classList.add('dot-goal');
          else dot.classList.add('dot-miss');
        } else if (!snap.finished && i === snap.roundIndex) {
          dot.classList.add('dot-active');
        }
        this.dom.roundDots.appendChild(dot);
      }
    }

    this._renderClockOnly();
  }

  _renderQuestion(snap = this.engine.getSnapshot()) {
    if (snap.finished) {
      if (this.dom.roundLabel) this.dom.roundLabel.textContent = 'SHIFT COMPLETE';
      if (this.dom.categoryPill) this.dom.categoryPill.textContent = 'FINAL';
      if (this.dom.questionPrompt) {
        this.dom.questionPrompt.textContent = 'Daily Challenge finished for today.';
      }
      if (this.dom.startRoundWrap) this.dom.startRoundWrap.hidden = true;
      this._setControlsDisabled(true);
      return;
    }

    const q = snap.question;
    if (this.dom.roundLabel) {
      this.dom.roundLabel.textContent = `ROUND ${snap.roundNumber} OF ${snap.totalRounds}`;
    }
    if (this.dom.categoryPill) {
      this.dom.categoryPill.textContent = snap.roundStarted ? (q?.category || 'NHL') : 'READY';
    }

    if (!snap.roundStarted) {
      if (this.dom.questionPrompt) {
        this.dom.questionPrompt.textContent = 'Ready for faceoff — press Start to reveal the question.';
      }
      if (this.dom.startRoundWrap) {
        this.dom.startRoundWrap.hidden = false;
      }
      if (this.dom.startRoundBtn) {
        this.dom.startRoundBtn.textContent = 'Start Shift';
      }
      this._setControlsDisabled(true);
      return;
    }

    if (this.dom.startRoundWrap) {
      this.dom.startRoundWrap.hidden = true;
    }
    if (this.dom.questionPrompt) {
      this.dom.questionPrompt.textContent = q?.prompt || '';
    }
    this._setControlsDisabled(snap.roundResolved);
  }

  _renderOutcomePanel(res) {
    if (!this.dom.outcomePanel) return;
    this.dom.outcomePanel.hidden = false;

    const badgeMap = {
      krillion_dollar_shot: { text: 'KRILLION DOLLAR SHOT', cls: 'badge-krillion' },
      filthy_deke: { text: 'FILTHY DEKE', cls: 'badge-deke' },
      goal: { text: 'GOAL SCORED', cls: 'badge-goal' },
      simple_goal: { text: 'GOAL', cls: 'badge-goal' },
      save: { text: 'SAVED', cls: 'badge-miss' },
      expired: { text: 'NO GOAL', cls: 'badge-miss' }
    };
    const meta = badgeMap[res.outcome] || badgeMap.save;

    if (this.dom.outcomeBadge) {
      this.dom.outcomeBadge.textContent = meta.text;
      this.dom.outcomeBadge.className = `outcome-badge ${meta.cls}`;
    }
    if (this.dom.outcomePoints) {
      this.dom.outcomePoints.textContent = res.pointsEarned > 0 ? `+${res.pointsEarned}` : '+0';
    }
    if (this.dom.outcomeHeadline) {
      const callText = res.callLabel ? ` • ${res.callLabel}` : '';
      this.dom.outcomeHeadline.textContent = res.matchedLabel
        ? `${res.matchedLabel} (${res.rarityLabel})${callText}`
        : res.guess
          ? `Missed: "${res.guess}"`
          : 'Time ran out';
    }
    if (this.dom.outcomeNote) {
      this.dom.outcomeNote.textContent = res.note || '';
    }
    if (this.dom.outcomeDetail) {
      this.dom.outcomeDetail.textContent = res.detail || '';
    }
    if (this.dom.acceptedList) {
      const list = Array.isArray(res.acceptedAnswers) ? res.acceptedAnswers : [];
      this.dom.acceptedList.textContent = list.length
        ? `Valid answers: ${list.join(' • ')}`
        : '';
    }
  }

  _clearOutcomePanel() {
    if (this.dom.outcomePanel) {
      this.dom.outcomePanel.hidden = true;
    }
  }

  _renderBoxScore(snap) {
    if (!this.dom.boxScoreCard) return;

    const maxScore = snap.totalRounds * 100;
    const role = getPlayerRole(snap.score, maxScore);

    if (this.dom.roleBadge) {
      this.dom.roleBadge.textContent = role.title;
    }
    if (this.dom.roleSummary) {
      this.dom.roleSummary.textContent = role.summary;
    }
    if (this.dom.finalScoreValue) {
      this.dom.finalScoreValue.textContent = `${snap.score} / ${maxScore}`;
    }

    const scoredCount = snap.results.filter((r) => isScoringOutcome(r.outcome)).length;
    const krillionCount = snap.results.filter(
      (r) => r.outcome === 'krillion_dollar_shot' || r.rarity === 'legendary'
    ).length;

    if (this.dom.finalSummaryMeta) {
      this.dom.finalSummaryMeta.textContent =
        `${scoredCount} / ${snap.totalRounds} scored • ${krillionCount} Krillion Dollar Shot${krillionCount === 1 ? '' : 's'}`;
    }

    if (this.dom.boxScoreList) {
      this.dom.boxScoreList.innerHTML = '';
      snap.results.forEach((r) => {
        const row = document.createElement('div');
        const isKrillion = r.outcome === 'krillion_dollar_shot' || r.rarity === 'legendary';
        row.className = isKrillion ? 'box-row is-krillion' : 'box-row';
        const hitText = r.matchedLabel
          ? `${r.matchedLabel} (${r.rarityLabel})${isKrillion ? ' • Krillion Dollar Shot' : ''}`
          : r.guess || 'No shot';
        row.innerHTML = `
          <span class="box-round">#${r.round}</span>
          <span class="box-answer">${this._escapeHtml(hitText)}</span>
          <span class="box-pts">${r.pointsEarned > 0 ? `+${r.pointsEarned}` : '0'}</span>
        `;
        this.dom.boxScoreList.appendChild(row);
      });
    }

    const world = getDailyWorldStats(getTodayKey(), snap.score, maxScore);
    if (this.dom.worldAvgLabel) {
      this.dom.worldAvgLabel.textContent = `Daily avg: ${world.avgScore} / ${world.maxScore}`;
    }
    if (this.dom.worldChart) {
      this.dom.worldChart.innerHTML = '';
      const maxBucket = Math.max(...world.buckets, 1);
      world.buckets.forEach((pct, idx) => {
        const bar = document.createElement('div');
        bar.className = 'world-bar';
        if (idx === world.playerBucket) {
          bar.classList.add('is-you');
        }
        const heightPct = Math.max(14, Math.round((pct / maxBucket) * 100));
        bar.style.height = `${heightPct}%`;
        bar.title = `~${pct}% of players`;
        this.dom.worldChart.appendChild(bar);
      });
    }
    if (this.dom.worldPercentileText) {
      this.dom.worldPercentileText.textContent =
        `Your score (${snap.score}) puts you in the ~${world.percentile}th percentile today (green bar = your bracket).`;
    }

    if (this.dom.replayBtn) {
      this.dom.replayBtn.textContent = DEV_ALLOW_REPLAY
        ? 'Play Again (Dev Mode)'
        : 'Continue / Unlimited Pass';
    }
  }

  _setControlsDisabled(disabled) {
    if (this.dom.guessInput) this.dom.guessInput.disabled = disabled;
    if (this.dom.shootBtn) this.dom.shootBtn.disabled = disabled;
    if (this.dom.whistleBtn) this.dom.whistleBtn.disabled = disabled;
  }

  _setStatus(msg) {
    if (this.dom.statusMessage) {
      this.dom.statusMessage.textContent = msg || '';
    }
  }

  _updateStreakDisplay() {
    if (this.dom.streakValue) {
      this.dom.streakValue.textContent = String(this.streak);
    }
  }

  _updatePassButton() {
    if (!this.dom.passBtn) return;
    this.dom.passBtn.textContent = this.hasPass ? '👑 Unlimited Active' : '👑 Unlimited';
  }

  _escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  _playSound(type) {
    if (!this.soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.audioCtx) this.audioCtx = new AudioCtx();
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }

      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      if (type === 'krillion_dollar_shot') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.exponentialRampToValueAtTime(1174.66, now + 0.28);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
        osc.start(now);
        osc.stop(now + 0.33);
      } else if (type === 'filthy_deke') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(1046.5, now + 0.22);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.26);
      } else if (type === 'goal' || type === 'simple_goal') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(type === 'goal' ? 660 : 520, now + 0.14);
        gain.gain.setValueAtTime(type === 'goal' ? 0.11 : 0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
        osc.start(now);
        osc.stop(now + 0.18);
      } else {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.linearRampToValueAtTime(125, now + 0.15);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now);
        osc.stop(now + 0.17);
      }
    } catch {
      // Ignore audio errors
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new TopShelfApp();
  app.init();
});



