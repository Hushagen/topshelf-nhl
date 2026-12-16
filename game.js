export const TOTAL_ROUNDS = 6;
export const SHOT_CLOCK_SECONDS = 20;

const RARITY_CONFIG = {
  common: {
    label: 'Common',
    basePoints: 35,
    maxBonus: 5,
    outcome: 'simple_goal',
    callLabel: 'Goal'
  },
  uncommon: {
    label: 'Uncommon',
    basePoints: 55,
    maxBonus: 8,
    outcome: 'goal',
    callLabel: 'Goal Scored'
  },
  rare: {
    label: 'Rare',
    basePoints: 75,
    maxBonus: 10,
    outcome: 'filthy_deke',
    callLabel: 'Filthy Deke'
  },
  legendary: {
    label: 'Legendary',
    basePoints: 88,
    maxBonus: 12,
    outcome: 'krillion_dollar_shot',
    callLabel: 'Krillion Dollar Shot'
  }
};

export function getPlayerRole(score, maxScore = 600) {
  const safeMax = Math.max(1, maxScore);
  const ratio = Math.max(0, score / safeMax);

  if (ratio >= 0.82) {
    return {
      title: 'Franchise Superstar',
      summary: 'Elite top-shelf finish—locking down Krillion Dollar Shots and high-speed snipes.'
    };
  }
  if (ratio >= 0.62) {
    return {
      title: 'First-Line Star',
      summary: 'Consistent scorer driving offense and hunting tougher answers.'
    };
  }
  if (ratio >= 0.4) {
    return {
      title: 'Top-9 Middle-Six',
      summary: 'Reliable shift contributor mixing steady reads with timely goals.'
    };
  }
  if (ratio >= 0.18) {
    return {
      title: '4th Line Grinder',
      summary: 'Hard-working depth shift—dig for rarer answers to climb the lineup.'
    };
  }
  return {
    title: 'Healthy Scratch',
    summary: 'Tough shift in the press box—jump back on the ice for the next one.'
  };
}

export function getDailyWorldStats(dateKey, playerScore, maxScore = 600) {
  const rng = mulberry32(hashString(`world-dist-${dateKey}`));
  const avgScore = Math.round(235 + rng() * 95);

  const bucketCount = 8;
  const rawWeights = Array.from({ length: bucketCount }, (_, idx) => {
    const center = (idx + 0.5) / bucketCount;
    const targetCenter = avgScore / maxScore;
    const dist = Math.abs(center - targetCenter);
    return Math.max(8, Math.round((1 - dist * 1.45) * 100 + rng() * 18));
  });

  const totalWeight = rawWeights.reduce((acc, n) => acc + n, 0);
  const buckets = rawWeights.map((w) => Math.round((w / totalWeight) * 100));

  const clampedScore = Math.max(0, Math.min(maxScore, Number(playerScore) || 0));
  const playerBucket = Math.min(
    bucketCount - 1,
    Math.floor((clampedScore / maxScore) * bucketCount)
  );

  const diffRatio = (clampedScore - avgScore) / maxScore;
  const percentile = Math.max(3, Math.min(99, Math.round(50 + diffRatio * 95)));

  return {
    avgScore,
    maxScore,
    buckets,
    playerBucket,
    percentile
  };
}

export function getTodayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDayNumber(dateKey) {
  const parts = String(dateKey || '').split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return 0;
  const utcMs = Date.UTC(parts[0], parts[1] - 1, parts[2]);
  return Math.floor(utcMs / 86400000);
}

function hashString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng(items, rng) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeRarity(rawRarity, rawPoints) {
  const key = String(rawRarity || '').trim().toLowerCase();
  if (RARITY_CONFIG[key]) return key;

  const pts = Number(rawPoints);
  if (Number.isFinite(pts)) {
    if (pts >= 82) return 'legendary';
    if (pts >= 65) return 'rare';
    if (pts >= 45) return 'uncommon';
  }
  return 'common';
}

export function normalizeText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshteinDistance(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const prev = Array.from({ length: b.length + 1 }, (_, idx) => idx);
  for (let i = 0; i < a.length; i++) {
    let curr0 = i + 1;
    let prevDiag = i;
    for (let j = 0; j < b.length; j++) {
      const temp = prev[j + 1];
      const cost = a[i] === b[j] ? 0 : 1;
      const nextVal = Math.min(
        prev[j + 1] + 1,
        curr0 + 1,
        prevDiag + cost
      );
      prev[j + 1] = nextVal;
      prevDiag = temp;
      curr0 = nextVal;
    }
  }
  return prev[b.length];
}

function getEditThreshold(candNorm, guessNorm) {
  const maxLen = Math.max(candNorm.length, guessNorm.length);
  if (maxLen <= 3) return 0;
  if (maxLen <= 7) return 1;
  if (maxLen <= 13) return 2;
  return 3;
}

export function findClosestMatch(rawGuess, question) {
  const guessNorm = normalizeText(rawGuess);
  if (!guessNorm || !question?.accepted?.length) {
    return { exact: null, suggestion: null };
  }

  let exactMatch = null;
  let bestClose = null;
  let bestScore = Infinity;

  for (const cand of question.accepted) {
    if (guessNorm === cand.normalized) {
      if (!exactMatch || cand.basePoints > exactMatch.basePoints) {
        exactMatch = cand;
      }
      continue;
    }

    const dist = levenshteinDistance(guessNorm, cand.normalized);
    const maxAllowed = getEditThreshold(cand.normalized, guessNorm);
    const lenDiff = Math.abs(cand.normalized.length - guessNorm.length);

    if (maxAllowed > 0 && dist <= maxAllowed && lenDiff <= maxAllowed + 1) {
      const score = dist + lenDiff * 0.25;
      if (score < bestScore) {
        bestScore = score;
        bestClose = cand;
      }
    }
  }

  return {
    exact: exactMatch,
    suggestion: exactMatch ? null : bestClose
  };
}

export function normalizeQuestion(raw, fallbackCategory = 'Hockey') {
  if (!raw || typeof raw !== 'object') return null;

  const prompt = String(raw.prompt ?? raw.question ?? '').trim();
  if (!prompt) return null;

  const category = String(raw.category ?? fallbackCategory).trim() || fallbackCategory;
  const baseRarity = normalizeRarity(raw.rarity, raw.points ?? raw.weight);
  const cfg = RARITY_CONFIG[baseRarity];

  const canonicalAnswers = [];
  const acceptedMatchers = [];

  const registerAnswer = (entry) => {
    if (!entry) return;

    if (typeof entry === 'string' || typeof entry === 'number') {
      const label = String(entry).trim();
      if (!label) return;
      canonicalAnswers.push({
        label,
        rarity: baseRarity,
        basePoints: cfg.basePoints,
        maxBonus: cfg.maxBonus
      });
      acceptedMatchers.push({
        label,
        normalized: normalizeText(label),
        rarity: baseRarity,
        basePoints: cfg.basePoints,
        maxBonus: cfg.maxBonus
      });
      return;
    }

    if (typeof entry === 'object') {
      const label = String(entry.value ?? entry.answer ?? entry.name ?? entry.label ?? '').trim();
      if (!label) return;

      const r = normalizeRarity(entry.rarity ?? baseRarity, entry.points ?? entry.weight);
      const rCfg = RARITY_CONFIG[r];

      canonicalAnswers.push({
        label,
        rarity: r,
        basePoints: rCfg.basePoints,
        maxBonus: rCfg.maxBonus
      });

      const forms = [label];
      if (Array.isArray(entry.aliases)) {
        entry.aliases.forEach((al) => {
          if (al) forms.push(String(al).trim());
        });
      } else if (typeof entry.aliases === 'string') {
        forms.push(entry.aliases.trim());
      }

      const uniqueForms = [...new Set(forms.filter(Boolean))];
      for (const form of uniqueForms) {
        acceptedMatchers.push({
          label,
          normalized: normalizeText(form),
          rarity: r,
          basePoints: rCfg.basePoints,
          maxBonus: rCfg.maxBonus
        });
      }
    }
  };

  if (Array.isArray(raw.answers)) {
    raw.answers.forEach(registerAnswer);
  } else if (raw.answers) {
    registerAnswer(raw.answers);
  } else if (raw.answer) {
    registerAnswer(raw.answer);
  }

  if (canonicalAnswers.length === 0) return null;

  const sortedCanonical = [...canonicalAnswers].sort((a, b) => a.basePoints - b.basePoints);
  const displayAnswers = sortedCanonical.map(
    (item) => `${item.label} (${RARITY_CONFIG[item.rarity]?.label || 'Common'})`
  );

  const detail = String(raw.detail ?? raw.fact ?? raw.explanation ?? '').trim();

  return {
    id: String(raw.id ?? `${category}-${prompt.slice(0, 24)}`),
    category,
    isWjc: Boolean(raw.isWjc || raw.wjc),
    prompt,
    detail,
    displayAnswers,
    accepted: acceptedMatchers
  };
}

export class TopShelfEngine {
  constructor(questions = [], options = {}) {
    this.allQuestions = Array.isArray(questions) ? questions.filter(Boolean) : [];
    this.totalRounds = options.totalRounds || TOTAL_ROUNDS;
    this.shotClockSeconds = options.shotClockSeconds || SHOT_CLOCK_SECONDS;

    this.mode = 'daily';
    this.seedKey = getTodayKey();
    this.roundQuestions = [];
    this.roundIndex = 0;
    this.score = 0;
    this.shotsUsed = 0;
    this.timeRemaining = this.shotClockSeconds;
    this.roundResolved = false;
    this.roundStarted = false;
    this.results = [];
  }

  setQuestions(questions) {
    this.allQuestions = Array.isArray(questions) ? questions.filter(Boolean) : [];
  }

  getDailyQuestionIds(dateKey = getTodayKey()) {
    const pool = this.allQuestions;
    const count = Math.min(this.totalRounds, pool.length);
    if (!pool.length || !count) return new Set();

    const dayNum = getDayNumber(dateKey);
    const cycleSize = Math.max(1, Math.floor(pool.length / count));
    const dayOffsetInCycle = ((dayNum % cycleSize) + cycleSize) % cycleSize;
    const cycleIndex = Math.floor(dayNum / cycleSize);

    const cycleRng = mulberry32(hashString(`top-shelf-cycle-${cycleIndex}-${pool.length}`));
    const orderedPool = shuffleWithRng(pool, cycleRng);
    const startIdx = dayOffsetInCycle * count;
    const dailySet = orderedPool.slice(startIdx, startIdx + count);

    return new Set(dailySet.map((q) => q.id));
  }

  startShift(mode = 'daily', practiceSalt = 0, excludeIds = new Set()) {
    this.mode = mode === 'practice' ? 'practice' : 'daily';
    const todayKey = getTodayKey();
    this.seedKey = this.mode === 'daily'
      ? todayKey
      : `${todayKey}-practice-${practiceSalt}-${Date.now()}`;

    const pool = this.allQuestions;
    const count = Math.min(this.totalRounds, pool.length);

    if (this.mode === 'daily' && pool.length > 0) {
      const dayNum = getDayNumber(todayKey);
      const cycleSize = Math.max(1, Math.floor(pool.length / count));
      const cycleIndex = Math.floor(dayNum / cycleSize);
      const dayOffsetInCycle = ((dayNum % cycleSize) + cycleSize) % cycleSize;

      const cycleRng = mulberry32(hashString(`top-shelf-cycle-${cycleIndex}-${pool.length}`));
      const orderedPool = shuffleWithRng(pool, cycleRng);

      const startIdx = dayOffsetInCycle * count;
      this.roundQuestions = orderedPool.slice(startIdx, startIdx + count);
    } else if (pool.length > 0) {
      const dailyIds = this.getDailyQuestionIds(todayKey);
      const blockedIds = new Set([
        ...dailyIds,
        ...(excludeIds instanceof Set ? excludeIds : [])
      ]);

      const freshPool = pool.filter((q) => !blockedIds.has(q.id));
      const fallbackPool = pool.filter((q) => !dailyIds.has(q.id));

      const rng = mulberry32(hashString(`top-shelf-${this.seedKey}`));
      let candidates = shuffleWithRng(freshPool, rng);

      if (candidates.length < count) {
        const extraFromFallback = shuffleWithRng(
          fallbackPool.filter((q) => !candidates.some((c) => c.id === q.id)),
          rng
        );
        candidates = [...candidates, ...extraFromFallback];
      }

      if (candidates.length < count) {
        const rest = shuffleWithRng(
          pool.filter((q) => !candidates.some((c) => c.id === q.id)),
          rng
        );
        candidates = [...candidates, ...rest];
      }

      this.roundQuestions = candidates.slice(0, count);
    } else {
      this.roundQuestions = [];
    }

    this.roundIndex = 0;
    this.score = 0;
    this.results = [];
    this._setupRound(false);
    return this.getSnapshot();
  }

  _setupRound(autoStart = true) {
    this.shotsUsed = 0;
    this.timeRemaining = this.shotClockSeconds;
    this.roundResolved = false;
    this.roundStarted = Boolean(autoStart);
  }

  startCurrentRound() {
    if (this.isFinished() || this.roundResolved) return this.getSnapshot();
    this.roundStarted = true;
    return this.getSnapshot();
  }

  getCurrentQuestion() {
    return this.roundQuestions[this.roundIndex] || null;
  }

  tick(dtSeconds) {
    if (this.isFinished() || this.roundResolved || !this.roundStarted) {
      return { expired: false, snapshot: this.getSnapshot() };
    }

    this.timeRemaining = Math.max(0, Number((this.timeRemaining - dtSeconds).toFixed(2)));
    if (this.timeRemaining <= 0) {
      this.timeRemaining = 0;
      const outcome = this._resolveRound('expired', null, 'Shot clock expired before the release.');
      return { expired: true, outcome, snapshot: this.getSnapshot() };
    }

    return { expired: false, snapshot: this.getSnapshot() };
  }

  whistle() {
    if (this.isFinished() || this.roundResolved || !this.roundStarted) return null;
    return this._resolveRound('expired', null, 'Blown dead — you called for the whistle.');
  }

  submitGuess(rawGuess, confirmedMatch = null) {
    if (this.isFinished() || this.roundResolved || !this.roundStarted) return null;

    const question = this.getCurrentQuestion();
    if (!question) return null;

    this.shotsUsed += 1;

    let matched = confirmedMatch || null;
    if (!matched) {
      const { exact, suggestion } = findClosestMatch(rawGuess, question);
      if (exact) {
        matched = exact;
      } else if (suggestion) {
        return {
          resolved: false,
          needsConfirm: true,
          guess: String(rawGuess || '').trim(),
          suggestion,
          snapshot: this.getSnapshot()
        };
      }
    }

    if (matched) {
      const rarityMeta = RARITY_CONFIG[matched.rarity] || RARITY_CONFIG.common;
      const speedRatio = Math.max(0, Math.min(1, this.timeRemaining / this.shotClockSeconds));
      const speedBonus = Math.round(speedRatio * rarityMeta.maxBonus);
      const totalPoints = Math.min(100, rarityMeta.basePoints + speedBonus);

      const callLabel = rarityMeta.callLabel;
      const note = speedBonus > 0
        ? `${callLabel} • ${rarityMeta.label} (${rarityMeta.basePoints} pts + ${speedBonus} speed bonus, max 100/round).`
        : `${callLabel} • ${rarityMeta.label} (${rarityMeta.basePoints} pts, max 100/round).`;

      return this._resolveRound(rarityMeta.outcome, {
        guess: String(rawGuess || '').trim(),
        matchedLabel: matched.label,
        rarity: matched.rarity,
        rarityLabel: rarityMeta.label,
        callLabel,
        pointsEarned: totalPoints,
        note
      });
    }

    return {
      resolved: false,
      needsConfirm: false,
      outcome: 'save',
      message: 'Saved by the keeper! Keep shooting while the clock runs.',
      snapshot: this.getSnapshot()
    };
  }

  _resolveRound(outcome, matchInfo, fallbackNote) {
    this.roundResolved = true;
    const question = this.getCurrentQuestion();
    const pointsEarned = matchInfo?.pointsEarned || 0;
    this.score += pointsEarned;

    const record = {
      round: this.roundIndex + 1,
      category: question?.category || 'Hockey',
      prompt: question?.prompt || '',
      outcome,
      pointsEarned,
      guess: matchInfo?.guess || '',
      matchedLabel: matchInfo?.matchedLabel || '',
      rarity: matchInfo?.rarity || '',
      rarityLabel: matchInfo?.rarityLabel || '',
      callLabel: matchInfo?.callLabel || '',
      note: matchInfo?.note || fallbackNote,
      detail: question?.detail || '',
      acceptedAnswers: question?.displayAnswers || []
    };

    this.results.push(record);

    return {
      resolved: true,
      ...record,
      snapshot: this.getSnapshot()
    };
  }

  nextRound() {
    if (this.roundIndex + 1 < this.roundQuestions.length) {
      this.roundIndex += 1;
      this._setupRound(true);
    } else {
      this.roundIndex = this.roundQuestions.length;
    }
    return this.getSnapshot();
  }

  isFinished() {
    return this.roundIndex >= this.roundQuestions.length;
  }

  getSnapshot() {
    const total = this.roundQuestions.length || this.totalRounds;
    const currentRoundNumber = Math.min(this.roundIndex + 1, total);
    return {
      mode: this.mode,
      seedKey: this.seedKey,
      score: this.score,
      roundIndex: this.roundIndex,
      roundNumber: currentRoundNumber,
      totalRounds: total,
      shotsUsed: this.shotsUsed,
      timeRemaining: this.timeRemaining,
      shotClockSeconds: this.shotClockSeconds,
      roundResolved: this.roundResolved,
      roundStarted: this.roundStarted,
      finished: this.isFinished(),
      question: this.getCurrentQuestion(),
      results: [...this.results]
    };
  }
}
