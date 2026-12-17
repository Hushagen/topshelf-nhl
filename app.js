import {
  TopShelfEngine,
  normalizeQuestion,
  getTodayKey,
  getPlayerRole,
  getDailyWorldStats,
  TOTAL_ROUNDS
} from './game.js';
import {
  ArenaAnimator,
  DEFAULT_PLAYER_GEAR,
  drawSkaterGearPreview
} from './animations.js';
import { GAME_CONFIG } from './config.js';
import { ALL_QUESTIONS } from './questions.js';
import { WJC_QUESTIONS } from './wjc-questions.js';

const SHOT_CLOCK_SECONDS = 25;
const GROUPS_API_ENDPOINT = '/api/groups';

// Set to false before release so Daily Challenge is strictly 1 shift per day without Unlimited Pass
const DEV_ALLOW_REPLAY = true;

const STORAGE_KEYS = {
  dailyHistory: 'top_shelf_nhl_daily_v1',
  streak: 'top_shelf_nhl_streak_v1',
  hasPass: 'top_shelf_nhl_pass_v1',
  practiceCount: 'top_shelf_nhl_practice_count_v1',
  playerGear: 'top_shelf_nhl_player_gear_v1',
  groups: 'top_shelf_nhl_groups_v1',
  activeGroupId: 'top_shelf_nhl_active_group_v1'
};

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

function makeGroupCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 6; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function encodeInvitePayload(obj) {
  try {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  } catch {
    return '';
  }
}

function decodeInvitePayload(encoded) {
  try {
    if (!encoded) return null;
    const padded = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(padded);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    return JSON.parse(json);
  } catch {
    return null;
  }
}

class TopShelfApp {
  constructor() {
    this.dom = {
      dateLabel: document.getElementById('date-label'),
      playerNamePill: document.getElementById('player-name-pill'),
      groupsBtn: document.getElementById('groups-btn'),
      playerBtn: document.getElementById('player-btn'),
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
      groupsModalBackdrop: document.getElementById('groups-modal-backdrop'),
      closeGroupsBtn: document.getElementById('close-groups-btn'),
      tabLeaderboardBtn: document.getElementById('tab-leaderboard-btn'),
      tabCreateBtn: document.getElementById('tab-create-btn'),
      tabJoinBtn: document.getElementById('tab-join-btn'),
      groupViewLeaderboard: document.getElementById('group-view-leaderboard'),
      groupViewCreate: document.getElementById('group-view-create'),
      groupViewJoin: document.getElementById('group-view-join'),
      activeGroupSelect: document.getElementById('active-group-select'),
      copyInviteBtn: document.getElementById('copy-invite-btn'),
      groupInviteMeta: document.getElementById('group-invite-meta'),
      groupStatsGrid: document.getElementById('group-stats-grid'),
      groupLeaderboardList: document.getElementById('group-leaderboard-list'),
      leaveGroupBtn: document.getElementById('leave-group-btn'),
      groupNicknameInput: document.getElementById('group-nickname-input'),
      groupNameInput: document.getElementById('group-name-input'),
      createGroupBtn: document.getElementById('create-group-btn'),
      joinNicknameInput: document.getElementById('join-nickname-input'),
      joinCodeInput: document.getElementById('join-code-input'),
      joinGroupBtn: document.getElementById('join-group-btn'),
      groupFeedback: document.getElementById('group-feedback'),
      playerModalBackdrop: document.getElementById('player-modal-backdrop'),
      closePlayerBtn: document.getElementById('close-player-btn'),
      gearPreviewCanvas: document.getElementById('gear-preview-canvas'),
      gearYawSlider: document.getElementById('gear-yaw-slider'),
      gearYawValue: document.getElementById('gear-yaw-value'),
      gearPreviewName: document.getElementById('gear-preview-name'),
      playerNameInput: document.getElementById('player-name-input'),
      jerseyColorSelect: document.getElementById('jersey-color-select'),
      helmetColorSelect: document.getElementById('helmet-color-select'),
      shieldTypeSelect: document.getElementById('shield-type-select'),
      saveGearBtn: document.getElementById('save-gear-btn'),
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
    this.usedPracticeIds = new Set();
    this.remoteSyncAvailable = null;

    this.previewYawDeg = 0;
    this._draggingPreview = false;
    this._dragStartX = 0;
    this._dragStartYaw = 0;

    const savedGear = loadJson(STORAGE_KEYS.playerGear, null);
    this.playerGear = { ...DEFAULT_PLAYER_GEAR, ...(savedGear || {}) };

    this.dailyHistory = loadJson(STORAGE_KEYS.dailyHistory, {});
    this.streak = Number(loadJson(STORAGE_KEYS.streak, 0)) || 0;
    this.hasPass = Boolean(loadJson(STORAGE_KEYS.hasPass, false));
    this.practiceCount = Number(loadJson(STORAGE_KEYS.practiceCount, 0)) || 0;

    this.groups = loadJson(STORAGE_KEYS.groups, []);
    this.activeGroupId = loadJson(STORAGE_KEYS.activeGroupId, null);

    this.engine = new TopShelfEngine([], {
      totalRounds: TOTAL_ROUNDS,
      shotClockSeconds: SHOT_CLOCK_SECONDS
    });

    this.animator = new ArenaAnimator(this.dom.arenaCanvas, this.playerGear);
    this._applyThemes();
    this._syncPlayerDisplay();
    this._bindEvents();
  }

  _setPreviewYaw(deg) {
    let wrapped = Number(deg) || 0;
    while (wrapped > 180) wrapped -= 360;
    while (wrapped < -180) wrapped += 360;
    this.previewYawDeg = Math.round(wrapped);

    if (this.dom.gearYawSlider) {
      this.dom.gearYawSlider.value = String(this.previewYawDeg);
    }
    if (this.dom.gearYawValue) {
      this.dom.gearYawValue.textContent = `${this.previewYawDeg}°`;
    }
    this._refreshGearPreview();
  }

  _getTodayModeKey() {
    const modeSuffix = GAME_CONFIG?.WJC_MODE ? '-wjc' : '';
    return `${getTodayKey()}${modeSuffix}`;
  }

  _getCurrentUserScoreForToday() {
    const entry = this.dailyHistory[this._getTodayModeKey()];
    if (entry && typeof entry.score === 'number') {
      return {
        score: entry.score,
        scoredCount: Array.isArray(entry.results)
          ? entry.results.filter((r) => isScoringOutcome(r.outcome)).length
          : 0
      };
    }
    return { score: 0, scoredCount: 0 };
  }

  async _syncGroupWithRemote(group) {
    if (!group || !group.code) return;
    if (this.remoteSyncAvailable === false) return;

    try {
      const res = await fetch(`${GROUPS_API_ENDPOINT}?code=${encodeURIComponent(group.code)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: group.code,
          name: group.name,
          member: group.members.find((m) => m.isSelf) || null
        })
      });

      if (!res.ok) {
        if (res.status === 404) this.remoteSyncAvailable = false;
        return;
      }

      this.remoteSyncAvailable = true;
      const remoteGroup = await res.json();
      if (remoteGroup && Array.isArray(remoteGroup.members)) {
        const localSelf = group.members.find((m) => m.isSelf);
        const merged = [...remoteGroup.members];
        if (localSelf && !merged.some((m) => m.isSelf || m.name === localSelf.name)) {
          merged.push(localSelf);
        }
        group.name = remoteGroup.name || group.name;
        group.members = merged;
        saveJson(STORAGE_KEYS.groups, this.groups);
      }
    } catch {
      this.remoteSyncAvailable = false;
    }
  }

  async _removeSelfFromRemote(group) {
    if (!group || !group.code || this.remoteSyncAvailable === false) return;
    const me = group.members?.find((m) => m.isSelf);
    const memberName = me?.name || this.playerGear?.username || 'Player';

    try {
      await fetch(
        `${GROUPS_API_ENDPOINT}?code=${encodeURIComponent(group.code)}&member=${encodeURIComponent(memberName)}`,
        { method: 'DELETE' }
      );
    } catch {
      // Ignore network errors when leaving group
    }
  }

  async _fetchRemoteGroup(code) {
    if (!code || this.remoteSyncAvailable === false) return null;
    try {
      const res = await fetch(`${GROUPS_API_ENDPOINT}?code=${encodeURIComponent(code)}`);
      if (!res.ok) {
        if (res.status === 404) this.remoteSyncAvailable = false;
        return null;
      }
      this.remoteSyncAvailable = true;
      return await res.json();
    } catch {
      this.remoteSyncAvailable = false;
      return null;
    }
  }

  _syncUserScoreToGroups() {
    const cleanName = String(this.playerGear?.username || 'Player').trim() || 'Player';
    const todayStats = this._getCurrentUserScoreForToday();
    const todayKey = this._getTodayModeKey();

    let changed = false;
    for (const grp of this.groups) {
      if (!Array.isArray(grp.members)) grp.members = [];
      let me = grp.members.find((m) => m.isSelf);
      if (!me) {
        me = { id: 'self', isSelf: true, name: cleanName, score: 0, scoredCount: 0, dateKey: todayKey };
        grp.members.push(me);
        changed = true;
      }
      if (me.name !== cleanName || me.score !== todayStats.score || me.scoredCount !== todayStats.scoredCount || me.dateKey !== todayKey) {
        me.name = cleanName;
        me.score = todayStats.score;
        me.scoredCount = todayStats.scoredCount;
        me.dateKey = todayKey;
        changed = true;
      }
      this._syncGroupWithRemote(grp);
    }

    if (changed) {
      saveJson(STORAGE_KEYS.groups, this.groups);
    }
  }

  _buildInviteLink(group) {
    const url = new URL(window.location.href);
    const payload = encodeInvitePayload({
      code: group.code,
      name: group.name
    });
    url.searchParams.set('group', group.code);
    url.searchParams.set('gname', group.name);
    if (payload) {
      url.searchParams.set('gdata', payload);
    }
    return url.toString();
  }

  _extractInviteCode(rawInput) {
    const trimmed = String(rawInput || '').trim();
    if (!trimmed) return { code: '', name: '' };

    try {
      const parsed = new URL(trimmed);
      const qCode = parsed.searchParams.get('group');
      const qName = parsed.searchParams.get('gname');
      const qData = decodeInvitePayload(parsed.searchParams.get('gdata') || '');
      const resolvedCode = (qData?.code || qCode || '').trim().toUpperCase();
      const resolvedName = (qData?.name || qName || '').trim();
      if (resolvedCode) {
        return { code: resolvedCode, name: resolvedName };
      }
    } catch {
      // Ikke en full URL – sjekk om det er en kodesnutt eller ren kode
    }

    const match = trimmed.match(/\b[A-Za-z0-9]{4,10}\b/);
    return {
      code: (match ? match[0] : trimmed).toUpperCase(),
      name: ''
    };
  }

  async _createGroup(groupNameRaw, nicknameRaw) {
    const nickname = String(nicknameRaw || this.playerGear.username || 'Player').trim() || 'Player';
    const groupName = String(groupNameRaw || '').trim() || `${nickname}'s Crew`;
    const code = makeGroupCode();
    const todayStats = this._getCurrentUserScoreForToday();

    this.playerGear = { ...this.playerGear, username: nickname };
    saveJson(STORAGE_KEYS.playerGear, this.playerGear);
    this._syncPlayerDisplay();

    const newGroup = {
      id: `${code}-${Date.now()}`,
      code,
      name: groupName,
      createdAt: getTodayKey(),
      members: [
        {
          id: 'self',
          isSelf: true,
          name: nickname,
          score: todayStats.score,
          scoredCount: todayStats.scoredCount,
          dateKey: this._getTodayModeKey()
        }
      ]
    };

    this.groups.unshift(newGroup);
    this.activeGroupId = newGroup.id;
    saveJson(STORAGE_KEYS.groups, this.groups);
    saveJson(STORAGE_KEYS.activeGroupId, this.activeGroupId);

    await this._syncGroupWithRemote(newGroup);
    return newGroup;
  }

  async _joinGroupByCode(rawCodeOrLink, nicknameRaw, explicitName = '') {
    const { code, name: parsedName } = this._extractInviteCode(rawCodeOrLink);
    if (!code) return { error: 'Enter an invite code or link.' };

    const nickname = String(nicknameRaw || this.playerGear.username || 'Player').trim() || 'Player';
    const todayStats = this._getCurrentUserScoreForToday();

    this.playerGear = { ...this.playerGear, username: nickname };
    saveJson(STORAGE_KEYS.playerGear, this.playerGear);
    this._syncPlayerDisplay();

    const remote = await this._fetchRemoteGroup(code);

    let grp = this.groups.find((g) => g.code === code);
    if (!grp) {
      grp = {
        id: `${code}-${Date.now()}`,
        code,
        name: remote?.name || explicitName || parsedName || `Group ${code}`,
        createdAt: getTodayKey(),
        members: Array.isArray(remote?.members) ? [...remote.members] : []
      };
      this.groups.unshift(grp);
    } else if (remote) {
      grp.name = remote.name || grp.name;
      if (Array.isArray(remote.members)) {
        grp.members = remote.members.map((m) => ({ ...m, isSelf: m.name === nickname }));
      }
    }

    let me = grp.members.find((m) => m.isSelf);
    if (!me) {
      me = { id: 'self', isSelf: true };
      grp.members.push(me);
    }
    me.name = nickname;
    me.score = todayStats.score;
    me.scoredCount = todayStats.scoredCount;
    me.dateKey = this._getTodayModeKey();

    this.activeGroupId = grp.id;
    saveJson(STORAGE_KEYS.groups, this.groups);
    saveJson(STORAGE_KEYS.activeGroupId, this.activeGroupId);

    await this._syncGroupWithRemote(grp);

    const syncedWithoutBackend = this.remoteSyncAvailable === false && !explicitName && !parsedName;
    return { group: grp, localOnlyWarning: syncedWithoutBackend };
  }

  async _leaveActiveGroup() {
    if (!this.groups.length) return;
    const idx = this.groups.findIndex((g) => g.id === this.activeGroupId);
    const targetIdx = idx >= 0 ? idx : 0;
    const targetGroup = this.groups[targetIdx];
    if (!targetGroup) return;

    await this._removeSelfFromRemote(targetGroup);

    this.groups.splice(targetIdx, 1);
    this.activeGroupId = this.groups[0]?.id || null;
    saveJson(STORAGE_KEYS.groups, this.groups);
    saveJson(STORAGE_KEYS.activeGroupId, this.activeGroupId);

    this._renderGroupsModal();
    if (this.dom.groupFeedback) {
      this.dom.groupFeedback.textContent = `Left "${targetGroup.name}".`;
    }
  }

  _setGroupTab(tabName) {
    const isBoard = tabName === 'leaderboard';
    const isCreate = tabName === 'create';
    const isJoin = tabName === 'join';

    this.dom.tabLeaderboardBtn?.classList.toggle('is-active', isBoard);
    this.dom.tabCreateBtn?.classList.toggle('is-active', isCreate);
    this.dom.tabJoinBtn?.classList.toggle('is-active', isJoin);

    if (this.dom.groupViewLeaderboard) this.dom.groupViewLeaderboard.hidden = !isBoard;
    if (this.dom.groupViewCreate) this.dom.groupViewCreate.hidden = !isCreate;
    if (this.dom.groupViewJoin) this.dom.groupViewJoin.hidden = !isJoin;

    if (this.dom.groupFeedback) this.dom.groupFeedback.textContent = '';
  }

  _openGroupsModal(initialTab = 'leaderboard', prefillCode = '') {
    this._syncUserScoreToGroups();

    if (this.dom.groupNicknameInput) {
      this.dom.groupNicknameInput.value = this.playerGear.username || 'Player';
    }
    if (this.dom.joinNicknameInput) {
      this.dom.joinNicknameInput.value = this.playerGear.username || 'Player';
    }
    if (prefillCode && this.dom.joinCodeInput) {
      this.dom.joinCodeInput.value = prefillCode;
    }

    if (!this.groups.length && initialTab === 'leaderboard') {
      this._setGroupTab('create');
    } else {
      this._setGroupTab(initialTab);
    }

    this._renderGroupsModal();
    if (this.dom.groupsModalBackdrop) {
      this.dom.groupsModalBackdrop.hidden = false;
    }
  }

  _closeGroupsModal() {
    if (this.dom.groupsModalBackdrop) {
      this.dom.groupsModalBackdrop.hidden = true;
    }
  }

  _renderGroupsModal() {
    this._syncUserScoreToGroups();

    if (!this.groups.length) {
      if (this.dom.activeGroupSelect) {
        this.dom.activeGroupSelect.innerHTML = '<option value="">No groups yet</option>';
      }
      if (this.dom.groupInviteMeta) {
        this.dom.groupInviteMeta.textContent = 'Create a group or join with a code to start.';
      }
      if (this.dom.groupStatsGrid) {
        this.dom.groupStatsGrid.innerHTML = '';
      }
      if (this.dom.groupLeaderboardList) {
        this.dom.groupLeaderboardList.innerHTML = '';
      }
      if (this.dom.leaveGroupBtn) {
        this.dom.leaveGroupBtn.hidden = true;
      }
      return;
    }

    if (this.dom.leaveGroupBtn) {
      this.dom.leaveGroupBtn.hidden = false;
    }

    if (!this.activeGroupId || !this.groups.some((g) => g.id === this.activeGroupId)) {
      this.activeGroupId = this.groups[0].id;
    }

    if (this.dom.activeGroupSelect) {
      this.dom.activeGroupSelect.innerHTML = '';
      this.groups.forEach((g) => {
        const opt = document.createElement('option');
        opt.value = g.id;
        opt.textContent = `${g.name} (${g.code})`;
        if (g.id === this.activeGroupId) opt.selected = true;
        this.dom.activeGroupSelect.appendChild(opt);
      });
    }

    const activeGroup = this.groups.find((g) => g.id === this.activeGroupId) || this.groups[0];
    if (this.dom.groupInviteMeta) {
      const modeNote = this.remoteSyncAvailable === false
        ? ' • Browser-only (no backend synced)'
        : '';
      this.dom.groupInviteMeta.textContent =
        `Invite code: ${activeGroup.code} • Today's standings (${formatDateLabel(getTodayKey())})${modeNote}`;
    }

    const sortedMembers = [...(activeGroup.members || [])].sort((a, b) => (b.score || 0) - (a.score || 0));

    if (this.dom.groupStatsGrid) {
      const memberCount = sortedMembers.length;
      const topScore = memberCount ? Math.max(...sortedMembers.map((m) => Number(m.score) || 0)) : 0;
      const avgScore = memberCount
        ? Math.round(sortedMembers.reduce((sum, m) => sum + (Number(m.score) || 0), 0) / memberCount)
        : 0;

      this.dom.groupStatsGrid.innerHTML = `
        <div class="group-stat-card">
          <div class="group-stat-val">${memberCount}</div>
          <div class="group-stat-lbl">PLAYERS</div>
        </div>
        <div class="group-stat-card">
          <div class="group-stat-val">${avgScore}</div>
          <div class="group-stat-lbl">AVG PTS</div>
        </div>
        <div class="group-stat-card">
          <div class="group-stat-val">${topScore}</div>
          <div class="group-stat-lbl">TOP PTS</div>
        </div>
      `;
    }

    if (this.dom.groupLeaderboardList) {
      this.dom.groupLeaderboardList.innerHTML = '';
      sortedMembers.forEach((m, idx) => {
        const row = document.createElement('div');
        row.className = 'box-row';
        const tag = m.isSelf ? ' (You)' : '';
        const goalsText = typeof m.scoredCount === 'number' ? `${m.scoredCount}/${TOTAL_ROUNDS} goals` : '';
        row.innerHTML = `
          <span class="box-round">#${idx + 1}</span>
          <span class="box-answer">${this._escapeHtml(m.name || 'Player')}${tag}</span>
          <span class="box-submeta">${this._escapeHtml(goalsText)}</span>
          <span class="box-pts">${Number(m.score) || 0} pts</span>
        `;
        this.dom.groupLeaderboardList.appendChild(row);
      });
    }
  }

  _syncPlayerDisplay() {
    const cleanName = String(this.playerGear?.username || 'Player').trim() || 'Player';
    if (this.dom.playerNamePill) {
      this.dom.playerNamePill.textContent = cleanName;
    }
    this.animator.setPlayerGear(this.playerGear);
    this._syncUserScoreToGroups();
  }

  _getDraftGearFromForm() {
    const rawName = String(this.dom.playerNameInput?.value || '').trim();
    return {
      username: rawName || 'Player',
      jerseyColor: this.dom.jerseyColorSelect?.value || DEFAULT_PLAYER_GEAR.jerseyColor,
      helmetColor: this.dom.helmetColorSelect?.value || DEFAULT_PLAYER_GEAR.helmetColor,
      shieldType: this.dom.shieldTypeSelect?.value || DEFAULT_PLAYER_GEAR.shieldType
    };
  }

  _refreshGearPreview() {
    const draft = this._getDraftGearFromForm();
    if (this.dom.gearPreviewName) {
      this.dom.gearPreviewName.textContent = draft.username;
    }
    drawSkaterGearPreview(this.dom.gearPreviewCanvas, draft, this.previewYawDeg);
  }

  _openPlayerModal() {
    if (this.dom.playerNameInput) {
      this.dom.playerNameInput.value = this.playerGear.username || 'Player';
    }
    if (this.dom.jerseyColorSelect) {
      this.dom.jerseyColorSelect.value = this.playerGear.jerseyColor || 'crimson';
    }
    if (this.dom.helmetColorSelect) {
      this.dom.helmetColorSelect.value = this.playerGear.helmetColor || 'white';
    }
    if (this.dom.shieldTypeSelect) {
      this.dom.shieldTypeSelect.value = this.playerGear.shieldType || 'visor';
    }
    this._setPreviewYaw(0);
    if (this.dom.playerModalBackdrop) {
      this.dom.playerModalBackdrop.hidden = false;
    }
  }

  _closePlayerModal() {
    this._draggingPreview = false;
    if (this.dom.playerModalBackdrop) {
      this.dom.playerModalBackdrop.hidden = true;
    }
  }

  _applyThemes() {
    document.body.classList.toggle('theme-christmas', Boolean(GAME_CONFIG?.CHRISTMAS_THEME));
    document.body.classList.toggle('theme-wjc', Boolean(GAME_CONFIG?.WJC_THEME || GAME_CONFIG?.WJC_MODE));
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
    this._syncUserScoreToGroups();

    const questions = this._loadQuestions();
    this.engine.setQuestions(questions);

    const todayKey = this._getTodayModeKey();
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

    const params = new URLSearchParams(window.location.search);
    const inviteCode = params.get('group');
    const inviteData = decodeInvitePayload(params.get('gdata') || '');
    const inviteName = inviteData?.name || params.get('gname') || '';
    if (inviteCode || inviteData?.code) {
      const codeToUse = (inviteData?.code || inviteCode || '').toUpperCase();
      this._openGroupsModal('join', codeToUse);
      if (this.dom.groupFeedback) {
        this.dom.groupFeedback.textContent =
          `Invite detected for ${inviteName || codeToUse} — confirm your name and tap Join Group.`;
      }
    }
  }

  _loadQuestions() {
    const sourceList = GAME_CONFIG?.WJC_MODE ? WJC_QUESTIONS : ALL_QUESTIONS;
    return (Array.isArray(sourceList) ? sourceList : [])
      .map((q) => normalizeQuestion(q, q?.category || (GAME_CONFIG?.WJC_MODE ? 'World Juniors' : 'Hockey')))
      .filter(Boolean);
  }

  _startPracticeShift() {
    this.practiceCount += 1;
    saveJson(STORAGE_KEYS.practiceCount, this.practiceCount);

    if (this.usedPracticeIds.size >= Math.max(12, this.engine.allQuestions.length - 12)) {
      this.usedPracticeIds.clear();
    }

    this._closeBoxScore();
    this._clearDidYouMean();
    this.animator.resetIdle();
    this._clearOutcomePanel();

    this.engine.startShift('practice', this.practiceCount, this.usedPracticeIds);
    (this.engine.roundQuestions || []).forEach((q) => {
      if (q?.id) this.usedPracticeIds.add(q.id);
    });

    this._startClockLoop();
    this._renderAll();
    this._setStatus('New shift ready — press Start.');
  }

  _bindEvents() {
    this.dom.groupsBtn?.addEventListener('click', () => {
      this._openGroupsModal('leaderboard');
    });

    this.dom.closeGroupsBtn?.addEventListener('click', () => {
      this._closeGroupsModal();
    });

    this.dom.groupsModalBackdrop?.addEventListener('click', (e) => {
      if (e.target === this.dom.groupsModalBackdrop) {
        this._closeGroupsModal();
      }
    });

    this.dom.tabLeaderboardBtn?.addEventListener('click', () => {
      this._setGroupTab('leaderboard');
      this._renderGroupsModal();
    });

    this.dom.tabCreateBtn?.addEventListener('click', () => {
      this._setGroupTab('create');
    });

    this.dom.tabJoinBtn?.addEventListener('click', () => {
      this._setGroupTab('join');
    });

    this.dom.activeGroupSelect?.addEventListener('change', (e) => {
      this.activeGroupId = e.target.value;
      saveJson(STORAGE_KEYS.activeGroupId, this.activeGroupId);
      this._renderGroupsModal();
    });

    this.dom.leaveGroupBtn?.addEventListener('click', async () => {
      await this._leaveActiveGroup();
    });

    this.dom.createGroupBtn?.addEventListener('click', async () => {
      const grp = await this._createGroup(
        this.dom.groupNameInput?.value,
        this.dom.groupNicknameInput?.value
      );
      if (this.dom.groupNameInput) this.dom.groupNameInput.value = '';
      this._setGroupTab('leaderboard');
      this._renderGroupsModal();
      if (this.dom.groupFeedback) {
        this.dom.groupFeedback.textContent = `Created "${grp.name}" (Code: ${grp.code}).`;
      }
    });

    this.dom.joinGroupBtn?.addEventListener('click', async () => {
      const params = new URLSearchParams(window.location.search);
      const inviteData = decodeInvitePayload(params.get('gdata') || '');
      const explicitName = inviteData?.name || params.get('gname') || '';

      const result = await this._joinGroupByCode(
        this.dom.joinCodeInput?.value,
        this.dom.joinNicknameInput?.value,
        explicitName
      );
      if (result.error) {
        if (this.dom.groupFeedback) this.dom.groupFeedback.textContent = result.error;
        return;
      }
      if (this.dom.joinCodeInput) this.dom.joinCodeInput.value = '';
      this._setGroupTab('leaderboard');
      this._renderGroupsModal();
      if (this.dom.groupFeedback) {
        this.dom.groupFeedback.textContent = result.localOnlyWarning
          ? `Added "${result.group.name}" locally. Note: without a shared server (/api/groups), codes made by others on another device won't sync automatically.`
          : `Joined "${result.group.name}".`;
      }
    });

    this.dom.copyInviteBtn?.addEventListener('click', async () => {
      const activeGroup = this.groups.find((g) => g.id === this.activeGroupId) || this.groups[0];
      if (!activeGroup) return;
      const link = this._buildInviteLink(activeGroup);
      try {
        await navigator.clipboard?.writeText(link);
        if (this.dom.groupFeedback) {
          this.dom.groupFeedback.textContent = `Invite link copied (${activeGroup.code}).`;
        }
      } catch {
        if (this.dom.groupFeedback) {
          this.dom.groupFeedback.textContent = `Invite code: ${activeGroup.code}`;
        }
      }
    });

    this.dom.playerBtn?.addEventListener('click', () => {
      this._openPlayerModal();
    });

    this.dom.closePlayerBtn?.addEventListener('click', () => {
      this._closePlayerModal();
    });

    this.dom.playerModalBackdrop?.addEventListener('click', (e) => {
      if (e.target === this.dom.playerModalBackdrop) {
        this._closePlayerModal();
      }
    });

    this.dom.gearYawSlider?.addEventListener('input', (e) => {
      this._setPreviewYaw(Number(e.target.value));
    });

    this.dom.gearPreviewCanvas?.addEventListener('pointerdown', (e) => {
      this._draggingPreview = true;
      this._dragStartX = e.clientX;
      this._dragStartYaw = this.previewYawDeg;
      this.dom.gearPreviewCanvas.setPointerCapture?.(e.pointerId);
    });

    this.dom.gearPreviewCanvas?.addEventListener('pointermove', (e) => {
      if (!this._draggingPreview) return;
      const dx = e.clientX - this._dragStartX;
      this._setPreviewYaw(this._dragStartYaw + dx * 1.6);
    });

    const stopPreviewDrag = () => {
      this._draggingPreview = false;
    };
    this.dom.gearPreviewCanvas?.addEventListener('pointerup', stopPreviewDrag);
    this.dom.gearPreviewCanvas?.addEventListener('pointercancel', stopPreviewDrag);

    [
      this.dom.playerNameInput,
      this.dom.jerseyColorSelect,
      this.dom.helmetColorSelect,
      this.dom.shieldTypeSelect
    ].forEach((el) => {
      el?.addEventListener('input', () => this._refreshGearPreview());
      el?.addEventListener('change', () => this._refreshGearPreview());
    });

    this.dom.saveGearBtn?.addEventListener('click', () => {
      this.playerGear = this._getDraftGearFromForm();
      saveJson(STORAGE_KEYS.playerGear, this.playerGear);
      this._syncPlayerDisplay();
      this._closePlayerModal();
      this._setStatus(`Saved ${this.playerGear.username}'s skater gear.`);
    });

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
        this._startPracticeShift();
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
    const titleTag = GAME_CONFIG?.WJC_MODE ? `TOP SHELF (WJC) • ${dateText}` : `TOP SHELF • ${dateText}`;

    return [
      titleTag,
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
      this.dom.shareScoreBtn.textContent = copied ? 'Copied' : 'Copy failed';
      if (this.shareResetTimeout) clearTimeout(this.shareResetTimeout);
      this.shareResetTimeout = setTimeout(() => {
        if (this.dom.shareScoreBtn) {
          this.dom.shareScoreBtn.textContent = 'Share Score';
        }
      }, 2000);
    }
  }

  _handleReplayRequest() {
    if (!this._canReplayNow()) {
      this._setStatus('Daily Challenge complete for today. Unlimited Pass coming soon!');
      return;
    }

    this._startPracticeShift();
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
      const todayKey = this._getTodayModeKey();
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

      this._syncUserScoreToGroups();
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
    const clockMax = snap.shotClockSeconds || SHOT_CLOCK_SECONDS;
    const ratio = clockMax > 0
      ? snap.timeRemaining / clockMax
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
          if (r.outcome === 'krillion_dollar_shot') dot.classList.add('dot-krillion');
          else if (r.outcome === 'filthy_deke') dot.classList.add('dot-deke');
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
      this.dom.categoryPill.textContent = snap.roundStarted ? (q?.category || 'Hockey') : 'READY';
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
    this.dom.passBtn.textContent = this.hasPass ? 'Unlimited Active' : 'Unlimited';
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
                                 
