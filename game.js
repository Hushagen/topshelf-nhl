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

      // Prioriter spørsmål som ikke er brukt i dagens Daily eller nylig i ekstra runder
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
