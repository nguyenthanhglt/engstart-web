/* EngStart v53 Engagement Boost Pack:
 * 1) Synthesized Web Audio SFX + Rising-Pitch Combo System
 * 2) Mascot Companion + Live 3 Daily Quests + Claimable Daily Reward Chest
 * 3) One-Click "Học nhanh 2 phút" (5-question rapid bilingual warmup)
 * 4) 28-Day Habit Heatmap + 10 Unlockable Badges (cloud-synced inside state.engage)
 */
(function () {
  'use strict';

  const MASCOTS = ['🦉', '🦊', '🐼', '🐻', '🐱', '🦁'];
  const RARE_MASCOTS = [
    { id: 'penguin', emoji: '🐧', name: 'Chim cánh cụt', cost: 60 },
    { id: 'koala', emoji: '🐨', name: 'Gấu Koala', cost: 70 },
    { id: 'butterfly', emoji: '🦋', name: 'Bướm xanh', cost: 80 },
    { id: 'shiba', emoji: '🐕', name: 'Chó Shiba', cost: 90 },
    { id: 'raccoon', emoji: '🦝', name: 'Gấu trúc đỏ', cost: 100 },
    { id: 'dolphin', emoji: '🐬', name: 'Cá heo thông minh', cost: 110 },
    { id: 'dino', emoji: '🦖', name: 'Khủng long nhỏ', cost: 120 },
    { id: 'eagle', emoji: '🦅', name: 'Đại bàng vàng', cost: 140 },
    { id: 'unicorn', emoji: '🦄', name: 'Kỳ lân phép', cost: 150 },
    { id: 'dragon', emoji: '🐉', name: 'Rồng phương Đông', cost: 200 },
    { id: 'phoenix', emoji: '🐦‍🔥', name: 'Phượng hoàng lửa', cost: 240 },
    { id: 'astronaut', emoji: '🧑‍🚀', name: 'Phi hành gia', cost: 300 }
  ];
  const PAPER_THEMES = [
    { id: 'classic', name: 'Giấy kem cổ điển', swatch: '#F6F2E9', cost: 0 },
    { id: 'caro', name: 'Giấy Caro cổ điển', swatch: '#FAF7F0', isCaro: true, line: 'rgba(148,163,184,0.28)', cost: 90 },
    { id: 'caro_mint', name: 'Caro Bạc hà', swatch: '#EAF6EE', isCaro: true, line: 'rgba(52,168,83,0.20)', cost: 110 },
    { id: 'caro_sky', name: 'Caro Xanh trời', swatch: '#EDF5FD', isCaro: true, line: 'rgba(59,130,246,0.20)', cost: 110 },
    { id: 'matcha', name: 'Trà xanh Matcha', swatch: '#DCEFE0', cost: 80 },
    { id: 'sakura', name: 'Hoa anh đào', swatch: '#FADCE5', cost: 100 },
    { id: 'ocean', name: 'Biển dịu mát', swatch: '#D6EBFA', cost: 100 },
    { id: 'lavender', name: 'Oải hương dịu', swatch: '#EFE9FA', cost: 110 },
    { id: 'honey', name: 'Mật ong ấm', swatch: '#FCF0D2', cost: 110 },
    { id: 'sunset', name: 'Hoàng hôn ấm', swatch: '#F9E1CA', cost: 120 }
  ];
  const AVATAR_FRAMES = [
    { id: 'none', name: 'Mặc định', preview: 'border-slate-200 bg-white', cost: 0 },
    { id: 'emerald', name: 'Ngọc Lục Bảo', preview: 'border-emerald-400 bg-emerald-50', cost: 60 },
    { id: 'gold', name: 'Hoàng Kim', preview: 'border-amber-400 bg-amber-50', cost: 120 },
    { id: 'sakura', name: 'Hoa Anh Đào', preview: 'border-pink-400 bg-pink-50', cost: 120 },
    { id: 'aurora', name: 'Cực Quang', preview: 'border-indigo-400 bg-cyan-50', cost: 180 },
    { id: 'royal', name: 'Vương Giả', preview: 'border-purple-500 bg-amber-50', cost: 250 }
  ];
  const RANKS = [
    { min: 0, icon: '🌱', title: 'Người mới khởi động' },
    { min: 100, icon: '✏️', title: 'Học viên chăm chỉ' },
    { min: 300, icon: '🧭', title: 'Lữ khách Song ngữ' },
    { min: 600, icon: '⚡', title: 'Tay phản xạ nhanh' },
    { min: 1000, icon: '🎓', title: 'Chuyên gia Giao tiếp' },
    { min: 2000, icon: '👑', title: 'Bậc thầy Anh – Trung' }
  ];
  const SHIELD_COST = 100;
  const MAX_SHIELDS = 3;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const todayKey = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };

  // ==================== 1. WEB AUDIO SFX & COMBO ====================
  let audioCtx = null;
  let sessionCombo = 0;
  let pillTimer = null;

  function sfxEnabled() {
    return !(typeof state !== 'undefined' && state?.settings?.sfx === false);
  }

  function getCtx() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playTone(freq, startOffset, dur, type = 'sine', peak = 0.08) {
    if (!sfxEnabled()) return;
    try {
      const ctx = getCtx();
      if (!ctx) return;
      const now = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peak, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_) {}
  }

  const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

  function playCorrectSfx(comboCount) {
    const idx = Math.min(PENTATONIC.length - 1, Math.max(0, (comboCount || 1) - 1));
    const base = PENTATONIC[idx];
    playTone(base, 0, 0.14, 'triangle', 0.09);
    playTone(base * 1.25, 0.06, 0.2, 'sine', 0.07);
  }

  function playWrongSfx() {
    playTone(230, 0, 0.12, 'sine', 0.06);
    playTone(180, 0.08, 0.16, 'sine', 0.05);
  }

  function playCelebrateSfx() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, i * 0.075, 0.24, 'triangle', 0.085));
  }

  function playChestSfx() {
    [587.33, 739.99, 880, 1174.66, 1479.98].forEach((f, i) => playTone(f, i * 0.06, 0.28, 'sine', 0.08));
  }

  function showFloatingPill(text, isBadge = false) {
    let el = document.getElementById('nt-combo-pill');
    if (!el) {
      el = document.createElement('div');
      el.id = 'nt-combo-pill';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.classList.toggle('is-badge', isBadge);
    el.classList.add('is-show');
    clearTimeout(pillTimer);
    pillTimer = setTimeout(() => el.classList.remove('is-show'), 2200);
  }

  // ==================== 2. ENGAGEMENT STATE & BADGES ====================
  function ensureEngage() {
    if (typeof state === 'undefined' || !state) return null;
    if (!state.engage || typeof state.engage !== 'object') state.engage = {};
    const eg = state.engage;
    if (!eg.activityDays || typeof eg.activityDays !== 'object') eg.activityDays = {};
    if (!eg.badges || typeof eg.badges !== 'object') eg.badges = {};
    if (!Array.isArray(eg.ownedMascots)) eg.ownedMascots = [];
    if (!Array.isArray(eg.ownedThemes)) eg.ownedThemes = ['classic'];
    if (!eg.paperTheme) eg.paperTheme = 'classic';
    if (!Array.isArray(eg.ownedFrames)) eg.ownedFrames = ['none'];
    if (!eg.avatarFrame) eg.avatarFrame = 'none';
    if (!Number.isFinite(eg.spentXp)) eg.spentXp = 0;
    if (!Number.isFinite(eg.streakShields)) eg.streakShields = 0;
    const today = todayKey();
    if (state.todayDate !== today) {
      state.todayDate = today;
      state.todayXp = 0;
      state.todayXpParts = {};
    }
    if (!eg.daily || eg.daily.date !== today) {
      eg.daily = { date: today, xp: state.todayXp || 0, actions: 0, games: 0, langs: [], chestClaimed: false };
    }
    if (!Array.isArray(eg.daily.langs)) eg.daily.langs = [];
    if (state.todayXp > 0 && !(eg.activityDays[today] > 0)) {
      eg.activityDays[today] = state.todayXp;
    }
    // Trim activityDays to last 60 days
    const keys = Object.keys(eg.activityDays).sort();
    if (keys.length > 60) {
      keys.slice(0, keys.length - 60).forEach(k => delete eg.activityDays[k]);
    }
    return eg;
  }

  const BADGE_DEFS = [
    { id: 'first_step', icon: '🌱', title: 'Bước đầu tiên', desc: 'Tích lũy XP đầu tiên', check: (st, eg) => (st.xp || 0) >= 5 },
    { id: 'quick_spark', icon: '⚡', title: 'Tia chớp 2 phút', desc: 'Xong 1 phiên Học nhanh', check: (st, eg) => (eg.quickRuns || 0) >= 1 },
    { id: 'combo_5', icon: '🔥', title: 'Chuỗi chuẩn x5', desc: 'Đúng 5 câu liên tiếp', check: (st, eg) => (eg.maxCombo || 0) >= 5 },
    { id: 'chest_opener', icon: '🎁', title: 'Mở rương ngày', desc: 'Xong 3/3 nhiệm vụ ngày', check: (st, eg) => (eg.chestsOpened || 0) >= 1 },
    { id: 'bilingual', icon: '🌏', title: 'Song ngữ Anh–Trung', desc: 'Học cả 2 ngôn ngữ 1 ngày', check: (st, eg) => Array.isArray(eg.daily?.langs) && eg.daily.langs.includes('en') && eg.daily.langs.includes('zh') },
    { id: 'streak_3', icon: '📅', title: 'Giữ lửa 3 ngày', desc: 'Chuỗi 3 ngày liên tiếp', check: (st, eg) => (st.streak || 0) >= 3 },
    { id: 'streak_7', icon: '🏆', title: 'Thói quen 7 ngày', desc: 'Chuỗi 7 ngày liên tiếp', check: (st, eg) => (st.streak || 0) >= 7 },
    { id: 'ipa_explorer', icon: '🎙️', title: 'Tai tinh IPA', desc: 'Luyện 5 âm IPA trở lên', check: (st, eg) => (Array.isArray(st.masteredIpa) ? st.masteredIpa.length : 0) + Object.keys(st.ipaPracticeDone || {}).length >= 5 },
    { id: 'tone_master', icon: '🎵', title: 'Bậc thầy 4 Thanh', desc: '≥7/10 game Bắt Thanh Điệu', check: (st, eg) => (eg.toneBest || 0) >= 7 },
    { id: 'bug_hunter', icon: '🔨', title: 'Thợ săn lỗi sai', desc: '≥7/10 game Bắt lỗi Việt-hóa', check: (st, eg) => (eg.bugFixBest || 0) >= 7 }
  ];

  function evaluateBadges(silent = false) {
    const eg = ensureEngage();
    if (!eg || typeof state === 'undefined') return [];
    const newlyUnlocked = [];
    for (const b of BADGE_DEFS) {
      if (!eg.badges[b.id] && b.check(state, eg)) {
        eg.badges[b.id] = Date.now();
        newlyUnlocked.push(b);
      }
    }
    if (newlyUnlocked.length) {
      if (typeof saveState === 'function') saveState();
      if (!silent) {
        playCelebrateSfx();
        showFloatingPill(`🏅 Mở khóa huy hiệu: ${newlyUnlocked[0].icon} ${newlyUnlocked[0].title}!`, true);
        if (typeof confetti === 'function') {
          try { confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } }); } catch (_) {}
        }
      }
    }
    return newlyUnlocked;
  }

  function recordEvent(kind, meta = {}) {
    const eg = ensureEngage();
    if (!eg) return;
    const today = todayKey();
    if (meta.lang && ['en', 'zh'].includes(meta.lang) && !eg.daily.langs.includes(meta.lang)) {
      eg.daily.langs.push(meta.lang);
    }
    if (kind === 'xp') {
      // recordDailyActivity has already added this award to the total.
      eg.daily.xp = state.todayXp || 0;
      eg.activityDays[today] = eg.daily.xp;
    }
    if (kind === 'correct') {
      sessionCombo += 1;
      eg.daily.actions = (eg.daily.actions || 0) + 1;
      bumpPart(eg.daily, 'actionsParts', 1);
      eg.maxCombo = Math.max(eg.maxCombo || 0, sessionCombo);
      playCorrectSfx(sessionCombo);
      if (sessionCombo >= 3) {
        const icon = sessionCombo >= 5 ? '🌟' : '🔥';
        showFloatingPill(`${icon} Combo x${sessionCombo}! Đang vào nhịp!`);
      }
    }
    if (kind === 'wrong') {
      sessionCombo = 0;
      playWrongSfx();
    }
    if (kind === 'action') {
      eg.daily.actions = (eg.daily.actions || 0) + 1;
      bumpPart(eg.daily, 'actionsParts', 1);
    }
    if (kind === 'game') {
      eg.daily.games = (eg.daily.games || 0) + 1;
      bumpPart(eg.daily, 'gamesParts', 1);
      if (meta.game === 'tones') eg.toneBest = Math.max(eg.toneBest || 0, Number(meta.score) || 0);
      if (meta.game === 'fixmistake') eg.bugFixBest = Math.max(eg.bugFixBest || 0, Number(meta.score) || 0);
      playCelebrateSfx();
    }
    if (kind === 'quick_done') {
      eg.quickRuns = (eg.quickRuns || 0) + 1;
      eg.daily.games = (eg.daily.games || 0) + 1;
      bumpPart(eg.daily, 'gamesParts', 1);
      playCelebrateSfx();
    }
    evaluateBadges(false);
    if (typeof saveState === 'function') saveState();
  }

  function getQuests() {
    const eg = ensureEngage() || { daily: { xp: 0, actions: 0, games: 0, chestClaimed: false } };
    const xpNow = Math.max(typeof state !== 'undefined' ? (state.todayXp || 0) : 0, eg.daily.xp || 0);
    const acts = eg.daily.actions || 0;
    const games = eg.daily.games || 0;
    return [
      {
        id: 'q_xp',
        icon: '✨',
        title: 'Khởi động tích lũy 20 XP hôm nay',
        sub: 'Học bất kỳ bài nào để thắp sáng chuỗi ngày',
        cur: Math.min(20, xpNow),
        max: 20,
        done: xpNow >= 20,
        nav: 'quick'
      },
      {
        id: 'q_act',
        icon: '🎯',
        title: 'Hoàn thành 5 lượt luyện tập hoặc hội thoại',
        sub: 'Duy trì phản xạ mỗi ngày không bị quên',
        cur: Math.min(5, acts),
        max: 5,
        done: acts >= 5,
        nav: 'exercises'
      },
      {
        id: 'q_game',
        icon: '🎮',
        title: 'Chơi 1 lượt Mini-game hoặc Học nhanh 2 phút',
        sub: 'Thử Bắt 4 Thanh Điệu hoặc Bắt lỗi Việt-hóa',
        cur: Math.min(1, games),
        max: 1,
        done: games >= 1,
        nav: 'practice-lab'
      }
    ];
  }

  function getMascotSpeech(eg) {
    const hour = new Date().getHours();
    const quests = getQuests();
    const doneCount = quests.filter(q => q.done).length;
    const streak = (typeof state !== 'undefined' && state.streak) || 0;
    const bilingual = Array.isArray(eg?.daily?.langs) && eg.daily.langs.includes('en') && eg.daily.langs.includes('zh');

    if (doneCount === 3 && !eg?.daily?.chestClaimed) {
      return {
        mood: '🎉 Tuyệt đỉnh!',
        line: 'Bạn đã xong cả 3/3 nhiệm vụ hôm nay rồi! Bấm mở Rương thưởng +30 XP ngay kẻo nguội nhé!'
      };
    }
    if (bilingual) {
      return {
        mood: '👑 Cao thủ Song ngữ!',
        line: 'Hôm nay bạn đã chạm cả Tiếng Anh lẫn Tiếng Trung — não bộ thích sự kết hợp này lắm luôn!'
      };
    }
    if (streak >= 3) {
      return {
        mood: `🔥 Chuỗi ${streak} ngày liên tiếp!`,
        line: 'Nhịp học đang rất đẹp. Làm nhanh 2 phút nữa để giữ ngọn lửa cháy đều nhé!'
      };
    }
    if (hour < 11) {
      return {
        mood: '☀️ Chào buổi sáng!',
        line: 'Không cần học nhiều đâu — bấm “Học nhanh 2 phút” để khởi động 5 câu siêu nhẹ nhàng nhé!'
      };
    }
    if (hour >= 21) {
      return {
        mood: '🌙 Học nhẹ trước khi ngủ',
        line: 'Ôn 5 câu ngắn buổi tối giúp não ghi nhớ sâu gấp đôi khi ngủ. Thử ngay 2 phút thôi!'
      };
    }
    return {
      mood: '💪 Bắt đầu lại thật dễ!',
      line: 'Chỉ cần hoàn thành 3 nhiệm vụ nhỏ mỗi ngày là bạn đã tiến xa hơn hôm qua rồi!'
    };
  }

  // ==================== 3. HOME PAGE UPGRADE RENDERER ====================
  let quickLang = 'en';

  function renderHeatmapHtml(eg) {
    const today = new Date();
    const cells = [];
    const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    for (let i = 27; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const xp = Number(eg?.activityDays?.[key] || 0);
      const lv = xp >= 50 ? 'lv3' : xp >= 20 ? 'lv2' : xp > 0 ? 'lv1' : '';
      const isToday = i === 0;
      const label = `${d.getDate()}/${d.getMonth() + 1}`;
      cells.push(`<div class="eg53-day-cell ${lv} ${isToday ? 'is-today' : ''}" title="${label} (${dayNames[d.getDay()]}): ${xp} XP"><span>${d.getDate()}</span></div>`);
    }
    const activeCount = cells.filter(c => c.includes('lv')).length;
    return `
      <div class="eg53-heatmap-card">
        <div class="flex items-center justify-between gap-2">
          <div>
            <div class="font-extrabold text-sm text-slate-900">📅 Lịch thói quen 28 ngày</div>
            <div class="text-[11px] text-slate-500">Đã học <strong>${activeCount}/28 ngày</strong> gần đây · Đừng để đứt chuỗi ô xanh!</div>
          </div>
          <div class="flex items-center gap-1 text-[10px] font-bold text-slate-400">
            <span>Ít</span>
            <span class="w-3 h-3 rounded bg-[#F6F1E6] border border-slate-200 inline-block"></span>
            <span class="w-3 h-3 rounded bg-[#DCFCE7] inline-block"></span>
            <span class="w-3 h-3 rounded bg-[#4ADE80] inline-block"></span>
            <span class="w-3 h-3 rounded bg-[#15803D] inline-block"></span>
            <span>Nhiều</span>
          </div>
        </div>
        <div class="eg53-heatmap-grid">${cells.join('')}</div>
      </div>
    `;
  }

  function renderBadgesHtml(eg) {
    const unlockedCount = BADGE_DEFS.filter(b => eg?.badges?.[b.id]).length;
    return `
      <div class="eg53-badges-card">
        <div class="flex items-center justify-between gap-2">
          <div>
            <div class="font-extrabold text-sm text-slate-900">🏅 Tủ Huy hiệu mở khóa</div>
            <div class="text-[11px] text-slate-500">Đã chinh phục <strong>${unlockedCount}/${BADGE_DEFS.length}</strong> huy hiệu</div>
          </div>
          <button type="button" data-eg53="toggle-sfx" class="px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-extrabold">
            ${sfxEnabled() ? '🔔 Âm thanh game: Bật' : '🔕 Âm thanh game: Tắt'}
          </button>
        </div>
        <div class="eg53-badges-grid">
          ${BADGE_DEFS.map(b => {
            const ok = Boolean(eg?.badges?.[b.id]);
            return `
              <div class="eg53-badge ${ok ? 'is-unlocked' : 'is-locked'}" title="${esc(b.desc)}">
                <span class="eg53-badge-icon">${b.icon}</span>
                <span class="eg53-badge-title">${esc(b.title)}</span>
                <span class="eg53-badge-desc">${ok ? '✓ Đã mở' : esc(b.desc)}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function getWalletXp() {
    const eg = ensureEngage();
    const total = (typeof state !== 'undefined' && state.xp) || 0;
    return Math.max(0, total - ((eg && eg.spentXp) || 0));
  }

  function getRankInfo(totalXp) {
    let cur = RANKS[0], next = RANKS[1] || null;
    for (let i = 0; i < RANKS.length; i++) {
      if (totalXp >= RANKS[i].min) {
        cur = RANKS[i];
        next = RANKS[i + 1] || null;
      }
    }
    return { cur, next };
  }

  function applyPaperTheme() {
    const eg = ensureEngage();
    const theme = (eg && eg.paperTheme) || 'classic';
    if (document.documentElement) {
      if (theme && theme !== 'classic') document.documentElement.setAttribute('data-paper-theme', theme);
      else document.documentElement.removeAttribute('data-paper-theme');
    }
  }

  function getAvailableMascots(eg) {
    const owned = Array.isArray(eg?.ownedMascots) ? eg.ownedMascots : [];
    const extras = RARE_MASCOTS.filter(m => owned.includes(m.id)).map(m => m.emoji);
    return [...MASCOTS, ...extras];
  }

  const allMascots = [...MASCOTS.map((emoji,i) => ({ emoji, id: 'base' + i })), ...RARE_MASCOTS];
  function appearance() {
    const mascot = allMascots.find(m => m.emoji === state.profile?.emojiAvatar) || allMascots[0];
    const frame = AVATAR_FRAMES.find(f => f.id === state.engage?.avatarFrame);
    return { mascot_id: mascot.id, frame_id: frame?.id || 'none' };
  }
  function renderMascot(info = {}, className = '') {
    const m = allMascots.find(m => m.id === info.mascot_id);
    const f = AVATAR_FRAMES.find(f => f.id === info.frame_id) || AVATAR_FRAMES[0];
    return `<span role="img" aria-label="${esc(m?.name || m?.emoji || 'Học viên')} · ${esc(f.name)}" class="nt-mascot ${esc(className)} eg57-frame-${f.id}">${m?.emoji || '👤'}</span>`;
  }
  function itemCost(eg) {
    const sum = (catalog, owned) => catalog.reduce((n,it) => n + (owned?.includes(it.id) ? it.cost : 0),0);
    return sum(PAPER_THEMES,eg.ownedThemes) + sum(RARE_MASCOTS,eg.ownedMascots) + sum(AVATAR_FRAMES,eg.ownedFrames);
  }
  let shopOpen = false;

  function renderShopModal() {
    let modal = document.getElementById('eg54-shop-modal');
    if (!shopOpen) {
      if (modal) modal.remove();
      return;
    }
    const eg = ensureEngage();
    if (!eg) return;
    const wallet = getWalletXp();
    const totalXp = (typeof state !== 'undefined' && state.xp) || 0;
    const { cur: rank, next: nextRank } = getRankInfo(totalXp);
    const activeMascot = (state.profile && state.profile.emojiAvatar) || '🦉';
    const shields = eg.streakShields || 0;

    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'eg54-shop-modal';
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div class="eg54-shop-card" role="dialog" aria-modal="true" aria-label="Cửa hàng đổi XP">
        <div class="flex items-center justify-between gap-2">
          <div>
            <h2 class="text-lg sm:text-xl font-extrabold text-slate-900">🛍️ Cửa hàng đổi XP</h2>
            <p class="text-xs text-slate-500">Tiêu XP đổi phần thưởng vui — <strong>không bao giờ tụt Cấp độ hay Tổng XP!</strong></p>
          </div>
          <button type="button" data-eg54="close-shop" aria-label="Đóng" class="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-lg">×</button>
        </div>

        <div class="eg54-wallet-bar">
          <div>
            <div class="text-[11px] font-bold uppercase tracking-wider text-amber-800">Ví XP khả dụng</div>
            <div class="text-2xl font-black text-amber-950">⚡ ${wallet} XP</div>
          </div>
          <div class="text-right">
            <span class="eg54-rank-pill">${rank.icon} ${esc(rank.title)}</span>
            <div class="text-[11px] text-slate-600 mt-1">
              ${nextRank ? `Còn <strong>${Math.max(0, nextRank.min - totalXp)} XP</strong> lên hạng ${esc(nextRank.title)}` : 'Đã đạt danh hiệu cao nhất!'}
            </div>
          </div>
        </div>

        <!-- 1. Streak Shield -->
        <section class="space-y-2">
          <div class="font-extrabold text-sm text-slate-900">🛡️ Bảo vệ chuỗi ngày (Streak Freeze)</div>
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-sky-50/70 border border-sky-200 eg54-item" style="text-align:left;align-items:stretch;">
            <div class="flex items-center gap-3">
              <span class="text-3xl shrink-0">🛡️</span>
              <div>
                <div class="font-extrabold text-sm text-slate-900">Khiên bảo vệ chuỗi (${shields}/${MAX_SHIELDS})</div>
                <div class="text-xs text-slate-600">Lỡ bận quên học 1 ngày? Khiên tự động đỡ để giữ nguyên chuỗi Streak của bạn!</div>
              </div>
            </div>
            <button type="button" data-eg54="buy-shield" class="eg54-buy-btn shrink-0" style="width:auto;min-width:130px;padding:9px 14px;" ${shields >= MAX_SHIELDS || wallet < SHIELD_COST ? 'disabled' : ''}>
              ${shields >= MAX_SHIELDS ? 'Đã tối đa (3/3)' : `Đổi ${SHIELD_COST} XP`}
            </button>
          </div>
        </section>

        <!-- 2. Rare Mascots -->
        <section class="space-y-2">
          <div class="font-extrabold text-sm text-slate-900">✨ Linh vật hiếm đồng hành</div>
          <div class="eg54-shop-grid">
            ${RARE_MASCOTS.map(m => {
              const owned = eg.ownedMascots.includes(m.id);
              const equipped = activeMascot === m.emoji;
              return `
                <div class="eg54-item ${owned ? 'is-owned' : ''} ${equipped ? 'is-equipped' : ''}">
                  <span style="font-size:32px;line-height:1.1;">${m.emoji}</span>
                  <div class="text-xs font-extrabold text-slate-900">${esc(m.name)}</div>
                  <button type="button" data-eg54="${owned ? 'equip-mascot' : 'buy-mascot'}" data-id="${m.id}" class="eg54-buy-btn ${equipped ? 'is-active' : owned ? 'is-equip' : ''}" ${!owned && wallet < m.cost ? 'disabled' : ''}>
                    ${equipped ? '✓ Đang dùng' : owned ? 'Dùng ngay' : `Mở khóa · ${m.cost} XP`}
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <!-- 3. Notebook Paper Themes (including Caro!) -->
        <section class="space-y-2">
          <div class="font-extrabold text-sm text-slate-900">🎨 Kiểu giấy &amp; màu giấy sổ tay (Chế độ Sáng)</div>
          <div class="eg54-shop-grid">
            ${PAPER_THEMES.map(t => {
              const owned = t.cost === 0 || eg.ownedThemes.includes(t.id);
              const equipped = eg.paperTheme === t.id;
              const swatchStyle = t.isCaro
                ? `background-color:${t.swatch};background-image:linear-gradient(to right,${t.line} 1px,transparent 1px),linear-gradient(to bottom,${t.line} 1px,transparent 1px);background-size:10px 10px;`
                : `background:${t.swatch};`;
              return `
                <div class="eg54-item ${owned ? 'is-owned' : ''} ${equipped ? 'is-equipped' : ''}">
                  <div class="eg54-swatch" style="${swatchStyle}"></div>
                  <div class="text-xs font-extrabold text-slate-900">${esc(t.name)}</div>
                  <button type="button" data-eg54="${owned ? 'equip-theme' : 'buy-theme'}" data-id="${t.id}" class="eg54-buy-btn ${equipped ? 'is-active' : owned ? 'is-equip' : ''}" ${!owned && wallet < t.cost ? 'disabled' : ''}>
                    ${equipped ? '✓ Đang dùng' : owned ? 'Áp dụng' : `Mở khóa · ${t.cost} XP`}
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <!-- 4. Avatar Frames -->
        <section class="space-y-2">
          <div class="font-extrabold text-sm text-slate-900">🎀 Khung viền Linh vật (Trang chủ)</div>
          <div class="eg54-shop-grid">
            ${AVATAR_FRAMES.map(f => {
              const owned = f.cost === 0 || eg.ownedFrames.includes(f.id);
              const equipped = (eg.avatarFrame || 'none') === f.id;
              return `
                <div class="eg54-item ${owned ? 'is-owned' : ''} ${equipped ? 'is-equipped' : ''}">
                  <div class="w-11 h-11 rounded-2xl border-[3px] ${f.preview} flex items-center justify-center text-xl shadow-xs">${esc(activeMascot)}</div>
                  <div class="text-xs font-extrabold text-slate-900">${esc(f.name)}</div>
                  <button type="button" data-eg54="${owned ? 'equip-frame' : 'buy-frame'}" data-id="${f.id}" class="eg54-buy-btn ${equipped ? 'is-active' : owned ? 'is-equip' : ''}" ${!owned && wallet < f.cost ? 'disabled' : ''}>
                    ${equipped ? '✓ Đang dùng' : owned ? 'Áp dụng' : `Mở khóa · ${f.cost} XP`}
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      </div>
    `;
  }

  function renderHomeEnhanced() {
    const el = document.getElementById('page-home');
    if (!el || typeof state === 'undefined') return;
    const eg = ensureEngage();
    applyPaperTheme();
    evaluateBadges(true);

    const { due } = typeof getSrsBuckets === 'function' ? getSrsBuckets() : { due: [] };
    const customName = (state.profile && state.profile.name && state.profile.name.trim()) || '';
    const meta = (typeof currentAuthUser !== 'undefined' && currentAuthUser && currentAuthUser.user_metadata) || {};
    const displayName = customName || meta.full_name || meta.name || 'Nguyễn Thành';
    const mascot = allMascots.find(m => m.id === appearance().mascot_id).emoji;
    const availMascots = getAvailableMascots(eg);
    const bilingual = Array.isArray(eg?.daily?.langs) && eg.daily.langs.includes('en') && eg.daily.langs.includes('zh');
    const speech = getMascotSpeech(eg);
    const quests = getQuests();
    const doneQuests = quests.filter(q => q.done).length;
    const chestReady = doneQuests === quests.length && !eg.daily.chestClaimed;
    const chestClaimed = Boolean(eg.daily.chestClaimed);
    const totalXp = state.xp || 0;
    const walletXp = getWalletXp();
    const { cur: rank } = getRankInfo(totalXp);
    const shields = eg.streakShields || 0;
    const levelNum = Math.floor(totalXp / 100) + 1;
    const nextLvPct = Math.min(100, totalXp % 100);
    const goalXp = state.dailyGoalXp || 50;
    const goalPct = Math.min(100, Math.round(((state.todayXp || 0) / goalXp) * 100));

    el.innerHTML = `
      <!-- 1. Mascot Companion + One-Tap 2-Minute Quick Learn Hero -->
      <section class="eg53-hero">
        <div class="eg53-mascot-row">
          <div class="eg53-mascot-avatar eg57-frame-${esc(eg.avatarFrame || 'none')}" aria-hidden="true">
            <span>${esc(mascot)}</span>
            ${bilingual ? '<span class="eg53-mascot-crown">👑</span>' : ''}
          </div>
          <div class="min-w-0 flex-1">
            <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/85 border border-orange-200 text-orange-800 text-[11px] font-extrabold">
              ${esc(speech.mood)}
            </div>
            <h1 class="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1.5 leading-snug">
              Chào ${esc(displayName)}!
            </h1>
            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed mt-1">${esc(speech.line)}</p>
            <div class="eg53-mascot-pickers" aria-label="Đổi linh vật đồng hành">
              ${availMascots.map(m => `<button type="button" data-eg53="mascot" data-val="${m}" class="eg53-mascot-dot ${mascot === m ? 'is-active' : ''}" title="Chọn linh vật ${m}">${m}</button>`).join('')}
              <button type="button" data-eg54="open-shop" class="eg53-mascot-dot" title="Mở thêm linh vật hiếm trong Cửa hàng XP">＋</button>
            </div>
          </div>
        </div>

        <div class="eg53-quick-box">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-extrabold text-slate-800">Không biết bắt đầu từ đâu?</span>
            <div class="eg53-lang-mini">
              <button type="button" data-eg53="quick-lang" data-val="en" class="${quickLang === 'en' ? 'is-active' : ''}">🇬🇧 Anh</button>
              <button type="button" data-eg53="quick-lang" data-val="zh" class="${quickLang === 'zh' ? 'is-active' : ''}">🇨🇳 Trung</button>
            </div>
          </div>
          <button type="button" data-eg53="start-quick" class="eg53-quick-cta">
            ⚡ Học nhanh 2 phút ngay (5 câu trộn nhẹ) →
          </button>
          <div class="flex items-center justify-between text-[11px] font-semibold text-slate-500">
            <span>Nghe · Chọn nghĩa · Bắt lỗi sai</span>
            <span class="text-emerald-700 font-extrabold">+25 XP · Giữ chuỗi 🔥</span>
          </div>
        </div>
      </section>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <!-- Left Column: Live 3 Daily Quests + Chest + Mini-game shortcuts -->
        <div class="lg:col-span-7 space-y-4">
          <section class="eg53-quests-panel">
            <div class="flex items-center justify-between gap-2">
              <div class="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                <span>🎯</span> Nhiệm vụ hôm nay (${doneQuests}/3)
              </div>
              <span class="px-2.5 py-0.5 rounded-full bg-white text-xs font-extrabold text-amber-900 border border-amber-200">${state.todayXp || 0}/${goalXp} XP</span>
            </div>

            <div class="space-y-2.5">
              ${quests.map(q => {
                const pct = Math.round((q.cur / q.max) * 100);
                return `
                  <button type="button" data-eg53="quest-go" data-nav="${q.nav}" class="eg53-quest-item ${q.done ? 'is-done' : ''}">
                    <span class="eg53-quest-check">${q.done ? '✓' : q.icon}</span>
                    <div class="min-w-0 flex-1">
                      <div class="flex items-center justify-between gap-2">
                        <span class="font-extrabold text-xs sm:text-sm text-slate-900 truncate">${esc(q.title)}</span>
                        <span class="text-[11px] font-extrabold ${q.done ? 'text-emerald-700' : 'text-amber-800'} shrink-0">${q.cur}/${q.max}</span>
                      </div>
                      <div class="text-[11px] text-slate-500 mt-0.5">${esc(q.sub)}</div>
                      <div class="eg53-quest-bar"><i style="width:${pct}%"></i></div>
                    </div>
                  </button>
                `;
              }).join('')}
            </div>

            <!-- Daily Reward Chest -->
            <div class="eg53-chest-box ${chestReady ? 'is-ready' : ''}">
              <div class="flex items-center gap-3 min-w-0">
                <span class="text-2xl shrink-0">${chestClaimed ? '🎊' : '🎁'}</span>
                <div class="min-w-0">
                  <div class="text-xs sm:text-sm font-extrabold text-slate-900">
                    ${chestClaimed ? 'Đã mở Rương thưởng hôm nay!' : chestReady ? 'Rương thưởng ngày đã sẵn sàng!' : 'Rương thưởng ngày (+30 XP)'}
                  </div>
                  <div class="text-[11px] text-slate-600">
                    ${chestClaimed ? 'Quay lại ngày mai để tiếp tục giữ chuỗi nhé.' : chestReady ? 'Bấm mở ngay để nhận thưởng và nổ pháo giấy!' : `Hoàn thành đủ 3/3 nhiệm vụ để mở khóa (còn ${3 - doneQuests}).`}
                  </div>
                </div>
              </div>
              <button type="button" data-eg53="claim-chest" class="eg53-chest-btn" ${chestReady ? '' : 'disabled'}>
                ${chestClaimed ? '✓ Đã nhận' : chestReady ? 'Mở rương 🎁' : `${doneQuests}/3`}
              </button>
            </div>

            <div class="pt-0.5">
              <div class="flex justify-between text-[11px] font-bold text-amber-900/80 mb-1">
                <span>Tiến độ mục tiêu ngày</span><span>${goalPct}%</span>
              </div>
              <div class="h-2 rounded-full bg-white/80 overflow-hidden">
                <div class="h-full bg-amber-600 rounded-full transition-all" style="width:${goalPct}%"></div>
              </div>
            </div>
          </section>

          <!-- Highlight 2 New Fun Mini-Games -->
          <div class="bg-white rounded-3xl border border-[#E6DEC9] p-4 sm:p-5 space-y-3 shadow-2xs">
            <div class="flex items-center justify-between">
              <div class="font-extrabold text-sm text-slate-900">🎮 Mini-game xả stress mà nhớ lâu</div>
              <button type="button" data-main-nav="practice-lab" class="text-xs font-extrabold text-emerald-700 hover:underline">Xem tất cả →</button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button type="button" data-eg53="launch-game" data-game="tones" data-lang="zh" class="p-3.5 rounded-2xl bg-cyan-50/80 hover:bg-cyan-100/70 border border-cyan-200 text-left transition-all">
                <div class="text-xs font-extrabold text-cyan-900">🎵 Bắt 4 Thanh Điệu Trung</div>
                <div class="text-[11px] text-cyan-700 mt-0.5">Nghe âm &amp; chọn đường nét — ↗ ∨ ↘</div>
              </button>
              <button type="button" data-eg53="launch-game" data-game="fixmistake" data-lang="${quickLang}" class="p-3.5 rounded-2xl bg-orange-50/80 hover:bg-orange-100/70 border border-orange-200 text-left transition-all">
                <div class="text-xs font-extrabold text-orange-900">🔨 Bắt lỗi câu Việt-hóa</div>
                <div class="text-[11px] text-orange-700 mt-0.5">Chạm đúng từ sai kinh điển Anh &amp; Trung</div>
              </button>
            </div>
          </div>
        </div>

        <!-- Right Column: Profile Level + Heatmap + Roadmaps -->
        <div class="lg:col-span-5 space-y-4">
          <div class="bg-white rounded-3xl border border-[#E6DEC9] p-5 space-y-4 shadow-2xs">
            <div class="flex items-center gap-3.5">
              <div class="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 font-extrabold text-2xl flex items-center justify-center shrink-0">${esc(mascot)}</div>
              <div class="min-w-0 flex-1">
                <div class="flex flex-wrap items-center gap-1.5">
                  <div class="font-extrabold text-base text-slate-900 truncate">${esc(displayName)}</div>
                  <span class="eg54-rank-pill">${rank.icon} ${esc(rank.title)}</span>
                </div>
                <div class="text-xs font-semibold text-slate-500 mt-0.5">Cấp ${levelNum} · Còn ${100 - nextLvPct} XP lên Cấp ${levelNum + 1}${shields > 0 ? ` · 🛡️ ${shields} Khiên` : ''}</div>
                <div class="h-2 rounded-full bg-slate-100 overflow-hidden mt-2">
                  <div class="h-full bg-indigo-600 rounded-full" style="width:${nextLvPct}%"></div>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-3 gap-2 text-center">
              <div class="p-2.5 rounded-2xl bg-[#FAF6EE] border border-[#EAE2D3]">
                <div class="text-lg font-extrabold text-orange-600">${state.streak || 0}</div>
                <div class="text-[11px] font-semibold text-slate-500">Chuỗi ngày</div>
              </div>
              <div class="p-2.5 rounded-2xl bg-[#FAF6EE] border border-[#EAE2D3]">
                <div class="text-lg font-extrabold text-indigo-600">${totalXp}</div>
                <div class="text-[11px] font-semibold text-slate-500">Tổng XP</div>
              </div>
              <div class="p-2.5 rounded-2xl bg-[#FAF6EE] border border-[#EAE2D3]">
                <div class="text-lg font-extrabold text-amber-600">${typeof getTotalStars === 'function' ? getTotalStars() : 0}</div>
                <div class="text-[11px] font-semibold text-slate-500">Số sao</div>
              </div>
            </div>

            <button type="button" data-eg54="open-shop" class="eg54-shop-btn">
              <span class="text-left leading-tight">
                <span class="block">🛍️ Cửa hàng đổi XP</span>
                <span class="block text-[10px] font-semibold opacity-80">Khiên giữ chuỗi · Linh vật · Màu giấy</span>
              </span>
              <span class="px-2.5 py-1 rounded-lg bg-amber-600 text-white text-[11px] font-black shrink-0">⚡ ${walletXp} XP</span>
            </button>

            <div class="grid grid-cols-2 gap-2">
              <button type="button" data-main-nav="roadmap" class="p-3 rounded-2xl bg-sky-50 hover:bg-sky-100/70 border border-sky-200 text-left">
                <div class="text-xs font-extrabold text-sky-900">🇬🇧 Lộ trình Anh</div>
                <div class="text-[11px] text-sky-700 mt-0.5">24 chủ đề · 240 từ</div>
              </button>
              <button type="button" data-main-nav="chinese" class="p-3 rounded-2xl bg-rose-50 hover:bg-rose-100/70 border border-rose-200 text-left">
                <div class="text-xs font-extrabold text-rose-900">🇨🇳 Lộ trình Trung</div>
                <div class="text-[11px] text-rose-700 mt-0.5">12 chủ đề · HSK 1–2</div>
              </button>
            </div>

            ${due.length > 0 ? `
              <button type="button" data-main-nav="review" class="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">
                🧠 Ôn ngay ${due.length} từ đến hạn SRS →
              </button>
            ` : ''}
          </div>

          ${renderHeatmapHtml(eg)}
        </div>
      </div>

      <!-- Bottom Full-Width Badges Shelf -->
      ${renderBadgesHtml(eg)}
    `;
    if (typeof refreshIcons === 'function') refreshIcons();
  }

  // ==================== 4. ONE-TAP "HỌC NHANH 2 PHÚT" SESSION ====================
  let qSession = null;

  function pickRandom(arr, n) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, n);
  }

  function buildQuickSession(lang) {
    const isZh = lang === 'zh';
    const words = isZh
      ? (typeof ZH_TOPICS !== 'undefined' ? ZH_TOPICS : []).flatMap(t => (t.words || []).map(w => ({ word: w.hanzi, sub: w.pinyin, vi: w.vi })))
      : (typeof ALL_WORDS !== 'undefined' ? ALL_WORDS : []).map(w => ({ word: w.en, sub: w.ipa || '', vi: w.vi }));
    const chosen = pickRandom(words, 5);
    const items = chosen.map((w, idx) => {
      const seen = new Set([w.vi.toLowerCase()]);
      const wrongs = [];
      for (const c of pickRandom(words, 25)) {
        if (c.word !== w.word && !seen.has(c.vi.toLowerCase())) {
          seen.add(c.vi.toLowerCase());
          wrongs.push(c.vi);
          if (wrongs.length === 3) break;
        }
      }
      const opts = pickRandom([w.vi, ...wrongs], 4);
      const isListen = idx === 1 || idx === 3;
      return {
        kind: isListen ? 'listen' : 'meaning',
        word: w.word,
        sub: w.sub,
        vi: w.vi,
        opts,
        ans: opts.indexOf(w.vi)
      };
    });
    return { lang, items, idx: 0, score: 0, picked: null, done: false };
  }

  function speakQuick(text, lang) {
    if (!text) return;
    if (lang === 'zh' && typeof speakChinese === 'function') speakChinese(text);
    else if (typeof speakText === 'function') speakText(text);
  }

  function renderQuickModal() {
    let modal = document.getElementById('eg53-quick-modal');
    if (!qSession) {
      if (modal) modal.remove();
      return;
    }
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'eg53-quick-modal';
      document.body.appendChild(modal);
    }
    const mascot = (typeof state !== 'undefined' && state?.profile?.emojiAvatar) || '🦉';
    const isZh = qSession.lang === 'zh';

    if (qSession.done) {
      modal.innerHTML = `
        <div class="eg53-qcard text-center">
          <div class="text-5xl">${esc(mascot)}</div>
          <h2 class="text-2xl font-extrabold text-slate-900">Tuyệt vời! Xong phiên 2 phút!</h2>
          <p class="text-sm text-slate-600">Bạn trả lời đúng <strong class="text-emerald-700">${qSession.score}/${qSession.items.length}</strong> câu · Đã cộng <strong>+25 XP</strong> vào mục tiêu hôm nay!</p>
          <div class="flex flex-wrap justify-center gap-2 pt-2">
            <button type="button" data-eg53-q="restart" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold">⚡ Làm thêm 5 câu nữa</button>
            <button type="button" data-eg53-q="close" class="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold">Về Trang chủ</button>
          </div>
        </div>
      `;
      return;
    }

    const it = qSession.items[qSession.idx];
    const pct = Math.round(((qSession.idx + (qSession.picked !== null ? 1 : 0)) / qSession.items.length) * 100);
    modal.innerHTML = `
      <div class="eg53-qcard">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="text-xl">${esc(mascot)}</span>
            <strong class="text-sm font-extrabold text-slate-900">⚡ Học nhanh 2 phút (${isZh ? 'Tiếng Trung' : 'Tiếng Anh'})</strong>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xs font-extrabold text-emerald-700">${qSession.idx + 1}/${qSession.items.length}</span>
            <button type="button" data-eg53-q="close" aria-label="Đóng" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold">×</button>
          </div>
        </div>
        <div class="h-2 rounded-full bg-slate-100 overflow-hidden"><div class="h-full bg-emerald-500 transition-all" style="width:${pct}%"></div></div>

        <div class="p-5 rounded-2xl bg-[#FAF6EE] border border-[#E5DEC9] text-center space-y-2">
          <div class="text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
            ${it.kind === 'listen' ? '🎧 Nghe và chọn nghĩa đúng' : '📖 Chọn nghĩa tiếng Việt đúng'}
          </div>
          ${it.kind === 'listen' && qSession.picked === null ? `
            <button type="button" data-eg53-q="speak" class="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-extrabold">🔊 Nghe từ mẫu</button>
          ` : `
            <div class="text-2xl sm:text-3xl font-extrabold text-slate-900">${esc(it.word)}</div>
            ${it.sub ? `<div class="text-xs font-mono text-sky-700">${esc(it.sub)}</div>` : ''}
            <button type="button" data-eg53-q="speak" class="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700">🔊 Nghe phát âm</button>
          `}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${it.opts.map((o, i) => {
            let cls = '';
            if (qSession.picked !== null) {
              if (i === it.ans) cls = 'is-ok';
              else if (i === qSession.picked) cls = 'is-bad';
            }
            return `<button type="button" data-eg53-q="pick" data-i="${i}" ${qSession.picked !== null ? 'disabled' : ''} class="eg53-qopt ${cls}">${['A', 'B', 'C', 'D'][i]}. ${esc(o)}</button>`;
          }).join('')}
        </div>

        ${qSession.picked !== null ? `
          <div class="flex items-center justify-between gap-2 pt-1">
            <span class="text-xs font-extrabold ${qSession.picked === it.ans ? 'text-emerald-700' : 'text-rose-700'}">
              ${qSession.picked === it.ans ? `✓ Chuẩn xác! ${esc(it.word)} = ${esc(it.vi)}` : `✗ Đáp án đúng: ${esc(it.word)} = ${esc(it.vi)}`}
            </span>
            <button type="button" data-eg53-q="next" class="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold shrink-0">
              ${qSession.idx + 1 >= qSession.items.length ? 'Xem kết quả 🏆' : 'Tiếp theo →'}
            </button>
          </div>
        ` : ''}
      </div>
    `;
  }

  function startQuickSession(lang) {
    qSession = buildQuickSession(lang || quickLang);
    renderQuickModal();
    if (qSession.items[0]) setTimeout(() => speakQuick(qSession.items[0].word, qSession.lang), 180);
  }

  // ==================== 5. GLOBAL EVENT LISTENERS ====================
  document.addEventListener('click', e => {
    const qBtn = e.target.closest('[data-eg53-q]');
    if (qBtn && qSession) {
      const act = qBtn.dataset.eg53Q;
      if (act === 'close') {
        qSession = null;
        renderQuickModal();
        if (typeof state !== 'undefined' && state.mainNav === 'home') renderHomeEnhanced();
        return;
      }
      if (act === 'restart') {
        startQuickSession(qSession.lang);
        return;
      }
      if (act === 'speak') {
        const it = qSession.items[qSession.idx];
        if (it) speakQuick(it.word, qSession.lang);
        return;
      }
      if (act === 'pick' && qSession.picked === null) {
        const i = Number(qBtn.dataset.i);
        const it = qSession.items[qSession.idx];
        qSession.picked = i;
        if (i === it.ans) {
          qSession.score += 1;
          recordEvent('correct', { lang: qSession.lang });
        } else {
          recordEvent('wrong', { lang: qSession.lang });
        }
        renderQuickModal();
        return;
      }
      if (act === 'next') {
        if (qSession.idx + 1 >= qSession.items.length) {
          qSession.done = true;
          recordEvent('quick_done', { lang: qSession.lang });
          if (typeof addXp === 'function') addXp(25, '⚡ Hoàn thành Học nhanh 2 phút (+25 XP)');
          if (typeof confetti === 'function') {
            try { confetti({ particleCount: 70, spread: 65, origin: { y: 0.65 } }); } catch (_) {}
          }
          renderQuickModal();
        } else {
          qSession.idx += 1;
          qSession.picked = null;
          renderQuickModal();
          const nextIt = qSession.items[qSession.idx];
          if (nextIt) setTimeout(() => speakQuick(nextIt.word, qSession.lang), 180);
        }
        return;
      }
    }

    const sBtn = e.target.closest('[data-eg54]');
    if (sBtn) {
      const act54 = sBtn.dataset.eg54;
      const eg = ensureEngage();
      if (act54 === 'open-shop') { shopOpen = true; renderShopModal(); return; }
      if (act54 === 'close-shop') { shopOpen = false; renderShopModal(); if (typeof state !== 'undefined' && state.mainNav === 'home') renderHomeEnhanced(); return; }
      if (!eg) return;
      if (act54 === 'buy-shield') {
        if (eg.streakShields >= MAX_SHIELDS || getWalletXp() < SHIELD_COST) return;
        eg.spentXp += SHIELD_COST;
        eg.streakShields += 1;
        touchProgress('streakShields');
        playChestSfx();
        if (typeof saveState === 'function') saveState();
        if (typeof showToast === 'function') showToast(`🛡️ Đã đổi 1 Khiên bảo vệ chuỗi! (Hiện có ${eg.streakShields}/${MAX_SHIELDS})`);
        renderShopModal();
        if (state.mainNav === 'home') renderHomeEnhanced();
        return;
      }
      if (act54 === 'buy-mascot') {
        const item = RARE_MASCOTS.find(m => m.id === sBtn.dataset.id);
        if (!item || eg.ownedMascots.includes(item.id) || getWalletXp() < item.cost) return;
        eg.spentXp += item.cost;
        eg.ownedMascots.push(item.id);
        state.profile = state.profile || {};
        state.profile.emojiAvatar = item.emoji;
        state.profile.customAvatar = '';
        touchProgress('profile');
        updateHeader();
        playChestSfx();
        if (typeof confetti === 'function') try { confetti({ particleCount: 55, spread: 60, origin: { y: 0.65 } }); } catch (_) {}
        if (typeof saveState === 'function') saveState();
        if (typeof showToast === 'function') showToast(`✨ Đã mở khóa & chọn linh vật ${item.emoji} ${item.name}!`);
        renderShopModal();
        if (state.mainNav === 'home') renderHomeEnhanced();
        return;
      }
      if (act54 === 'equip-mascot') {
        const item = RARE_MASCOTS.find(m => m.id === sBtn.dataset.id);
        if (!item || !eg.ownedMascots.includes(item.id)) return;
        state.profile = state.profile || {};
        state.profile.emojiAvatar = item.emoji;
        state.profile.customAvatar = '';
        touchProgress('profile');
        updateHeader();
        playCorrectSfx(2);
        if (typeof saveState === 'function') saveState();
        renderShopModal();
        if (state.mainNav === 'home') renderHomeEnhanced();
        return;
      }
      if (act54 === 'buy-theme') {
        const item = PAPER_THEMES.find(t => t.id === sBtn.dataset.id);
        if (!item || eg.ownedThemes.includes(item.id) || getWalletXp() < item.cost) return;
        eg.spentXp += item.cost;
        eg.ownedThemes.push(item.id);
        eg.paperTheme = item.id;
        touchProgress('paperTheme');
        applyPaperTheme();
        playChestSfx();
        if (typeof saveState === 'function') saveState();
        if (typeof showToast === 'function') showToast(`🎨 Đã mở khóa & áp dụng chủ đề ${item.name}!`);
        renderShopModal();
        return;
      }
      if (act54 === 'equip-theme') {
        const item = PAPER_THEMES.find(t => t.id === sBtn.dataset.id);
        if (!item || (item.cost > 0 && !eg.ownedThemes.includes(item.id))) return;
        eg.paperTheme = item.id;
        touchProgress('paperTheme');
        applyPaperTheme();
        playCorrectSfx(1);
        if (typeof saveState === 'function') saveState();
        renderShopModal();
        return;
      }
      if (act54 === 'buy-frame') {
        const item = AVATAR_FRAMES.find(f => f.id === sBtn.dataset.id);
        if (!item || eg.ownedFrames.includes(item.id) || getWalletXp() < item.cost) return;
        eg.spentXp += item.cost;
        eg.ownedFrames.push(item.id);
        eg.avatarFrame = item.id;
        touchProgress('avatarFrame');
        updateHeader();
        playChestSfx();
        if (typeof saveState === 'function') saveState();
        if (typeof showToast === 'function') showToast(`🎀 Đã mở khóa & đeo khung ${item.name}!`);
        renderShopModal();
        if (state.mainNav === 'home') renderHomeEnhanced();
        return;
      }
      if (act54 === 'equip-frame') {
        const item = AVATAR_FRAMES.find(f => f.id === sBtn.dataset.id);
        if (!item || (item.cost > 0 && !eg.ownedFrames.includes(item.id))) return;
        eg.avatarFrame = item.id;
        touchProgress('avatarFrame');
        updateHeader();
        playCorrectSfx(1);
        if (typeof saveState === 'function') saveState();
        renderShopModal();
        if (state.mainNav === 'home') renderHomeEnhanced();
        return;
      }
    }
    if (e.target.id === 'eg54-shop-modal') {
      shopOpen = false;
      renderShopModal();
      return;
    }

    const egBtn = e.target.closest('[data-eg53]');
    if (!egBtn) return;
    const act = egBtn.dataset.eg53;

    if (act === 'mascot') {
      if (typeof state !== 'undefined') {
        state.profile = state.profile || {};
        state.profile.emojiAvatar = egBtn.dataset.val;
        state.profile.customAvatar = '';
        touchProgress('profile');
        updateHeader();
        if (typeof saveState === 'function') saveState();
        playTone(659.25, 0, 0.12, 'triangle', 0.07);
        renderHomeEnhanced();
      }
      return;
    }
    if (act === 'quick-lang') {
      quickLang = egBtn.dataset.val === 'zh' ? 'zh' : 'en';
      renderHomeEnhanced();
      return;
    }
    if (act === 'start-quick') {
      startQuickSession(quickLang);
      return;
    }
    if (act === 'toggle-sfx') {
      if (typeof state !== 'undefined') {
        state.settings = state.settings || {};
        state.settings.sfx = state.settings.sfx === false;
        if (typeof saveState === 'function') saveState();
        if (state.settings.sfx) playCorrectSfx(2);
        renderHomeEnhanced();
      }
      return;
    }
    if (act === 'quest-go') {
      const nav = egBtn.dataset.nav;
      if (nav === 'quick') { startQuickSession(quickLang); return; }
      if (typeof showMainPage === 'function') showMainPage(nav);
      return;
    }
    if (act === 'claim-chest') {
      const eg = ensureEngage();
      const quests = getQuests();
      if (!eg || eg.daily.chestClaimed || quests.some(q => !q.done)) return;
      eg.daily.chestClaimed = true;
      eg.chestsOpened = (eg.chestsOpened || 0) + 1;
      playChestSfx();
      if (typeof confetti === 'function') {
        try { confetti({ particleCount: 95, spread: 80, origin: { y: 0.65 } }); } catch (_) {}
      }
      if (typeof addXp === 'function') addXp(30, '🎁 Mở Rương thưởng ngày thành công! (+30 XP)', 'chest/' + todayKey());
      evaluateBadges(false);
      renderHomeEnhanced();
      return;
    }
    if (act === 'launch-game') {
      const game = egBtn.dataset.game;
      const lang = egBtn.dataset.lang || 'en';
      if (typeof showMainPage === 'function') showMainPage('practice-lab');
      setTimeout(() => {
        window.EngStartPracticeLab?.launch?.(game, lang);
      }, 30);
      return;
    }
  });

  window.EngStartEngagement = {
    appearance, renderMascot, itemCost,
    availableMascots: () => getAvailableMascots(ensureEngage()),
    renderHome: renderHomeEnhanced,
    record: recordEvent,
    playCorrect: playCorrectSfx,
    playWrong: playWrongSfx,
    playCelebrate: playCelebrateSfx,
    startQuick: startQuickSession,
    evaluateBadges,
    applyPaperTheme
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', () => applyPaperTheme(), { once: true });
  } else {
    applyPaperTheme();
  }
})();
